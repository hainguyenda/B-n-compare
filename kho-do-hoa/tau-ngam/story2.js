// ===================== Inside the glass =====================
// a picture from the pilot's seat. o.faces: [t0, x, y, size, seed, tOff]; off = blown away in a bubble at tOff
function cockpit(t,o={}){
 cam={x:0,y:-60,z:1};water(pal,{open:1});push(960,540);c.translate(0,60);S.lv.outside?.(t);pop()
 const on=o.on??1;if(on>.02)for(const d of [-1,1]){push(960+d*330,930,-PI/2-d*(.22+.05*sin(t*.8)));adding(()=>{alpha(.34*on);poly([0,-30,1100,-300,1100,300,0,30],grad(0,0,1100,0,'#fff6cc','#ffeeb055','#ffeeb000'))});pop()}
 for(let i=0;i<16;i++){const e=(t*.35+rand(i*3))%1,a=rand(i*7)*TAU,r=80+1000*e*e;bub(960+cos(a)*r,470+sin(a)*r*.7,2+13*e*e,sin(e*PI))}
 for(const [t0,x,y,s,sd,off] of o.faces||[]){const q=t-t0;if(off&&t>off){const a=t-off;if(a<1.6){const X=x+(x-960)*.9*a,Y=y-120*a*a-40*a,k=s*(1-.35*a);push(X,Y,a*(sd%2?1.4:-1.4));glassFace(0,0,k,sd,.2,1);pop();dot(X,Y,190*k,'#bff4ff33','#e8fdff',7);dot(X-70*k,Y-80*k,26*k,'#ffffffcc')}continue}
  if(q<-1.6)continue;if(q<0){const u=1+q/1.6,k=.12+.8*u*u*u;push(mix(960+(x-960)*.25,x,u*u),mix(420,y,u*u)+10*sin(t*9),.2*sin(t*5+sd));glassFace(0,0,s*k,sd,.1,sat(u*3));pop();continue}
  const sq=q<.25?1.18-.7*q:1+.015*sin(t*6+sd);push(x+3*sin(t*22+sd)*(q<.5?1:.2),y);glassFace(0,0,s*sq,sd,q<.3?1:.5);pop();if(q<.3&&sd===0){const r=1-q/.3;push(960,540);c.translate(-960,-540);alpha(.3*r);box(0,0,1920,1080,'#fff');pop()}
  if(q<.5)splashBub(t0,x,y,2.6,18)}
 for(const [t0,x,y,s,sd] of o.cracks||[]){if(t>=t0)crackArt(x,y,s*(.55+.45*E(t0,t0+.18,t)),1,sd)}
 // the frame of the dome: steel ring, ribs, console
 const RX=1010,RY=770,CY=560,ring=()=>{c.beginPath();c.rect(-20,-20,1960,1120);c.ellipse(960,CY,RX,RY,0,0,TAU,true)};for(const a of [-.62,-.22,.22,.62]){const X=960+a*RX*1.55;for(const [q,w] of [[K,34],['#e0608a',24],['#ffd0e0',6]]){c.beginPath();c.moveTo(960+a*560,-30);c.quadraticCurveTo(X+a*250,420,X,1100);c.strokeStyle=q;c.lineWidth=w;c.stroke()}}
 for(const [q,w] of [[K,26],['#e0608a',17]]){c.beginPath();c.ellipse(960,-420,RX*1.12,760,0,.1,PI-.1);c.strokeStyle=q;c.lineWidth=w;c.stroke()}
 poly([210,-20,420,-20,130,760,20,640],'#ffffff16');poly([500,-20,560,-20,300,800,250,780],'#ffffff12');ring();c.fillStyle='#2a1450';c.fill('evenodd');c.beginPath();c.ellipse(960,CY,RX,RY,0,0,TAU);paint(null,K,40);c.beginPath();c.ellipse(960,CY,RX,RY,0,0,TAU);paint(null,'#ff8ab0',22);for(let i=0;i<30;i++){const a=i*TAU/30;dot(960+RX*cos(a),CY+RY*sin(a),9,'#fff4fa',K,3)}
 const al=o.alarm??0,bl=al*(.5+.5*sin(t*14));box(-20,900,1960,220,vert(900,200,'#b0508a','#3a1450'),K,9);box(-20,884,1960,30,vert(884,30,'#ffe6d8','#ff9ab0'),K,7);for(let i=0;i<9;i++){const x=120+i*210;if(i===4)continue;fan(x,1046,112,0,i%2?AQUA:VIO,7,.86);if(i%2)for(let j=0;j<6;j++)dot(x-34+j%3*34,966+floor(j/3)*30,9,bl>.3?'#ff3a2a':['#5ad07a','#ffc93a','#4ab8ff'][(j+i)%3],K,3);else{dot(x,980,31,'#f4f0e0',K,4);line(x,980,x+24*cos(-2+sin(t*2+i)+al),980+24*sin(-2+sin(t*2+i)+al),'#e8323c',6)}}
 // the crew at the console
 ARMK='·in';for(const [n,x,act,m,d,air,was,t0] of o.crew||[]){push(x,935);crewBall(n,{x:0,y:0,k:'act',act,mood:m,d,air:(air||0)/4.63,t0:was===undefined?undefined:t0,prev:was===undefined?undefined:{k:'act',act:was,d}},{r:88});pop()}ARMK=''
 if(o.wheel!==0){push(960,960,.35*sin(t*1.7)+(o.jolt||0));dot(0,0,120,null,K,34);dot(0,0,120,null,'#ff9a8a',20);for(let i=0;i<6;i++){push(0,0,i*PI/3);line(0,-150,0,0,K,22);line(0,-150,0,0,'#ffe0b0',11);dot(0,-152,15,'#ffb04a',K,5);pop()}starfish(0,0,58,0,['#fff0b8','#ffb04a','#c2582e'],{n:6});pearl(0,0,20,.4);pop()}
 if(bl>0){push();alpha(.24*bl);box(0,0,1920,1080,'#ff2a1a');pop()}const dk=o.dark??0;if(dk>0){push();alpha(dk);box(0,0,1920,1080,'#02040f');pop()}}
// ---------- 6 ----------
const MIN6=[[17.2,900,-40],[17.7,1080,80],[18.1,1210,-150],[18.5,1330,40],[18.9,1500,-60],[29.4,620,-160]]
LV.push({num:'6',title:'DO NOT TOUCH',L:6,dur:40,pal:'ruins',news:['us','tr'],join:{us:9.4,tr:9.6},guns:guns(6).map(g=>g.k==='torp'?{...g,from:11.6}:g),
 cam:[[0,60,-110,1.0],[3.4,420,-90,1.0],[6.6,120,-90,1.3],[9.6,120,60,1.1],[12.4,150,60,1.55],[16,420,-40,1.0],[19.6,520,-60,.85],[23,60,-90,.95],[28,240,-120,1.05],[31,0,-90,1.0],[40,0,60,.9]],
 build:{torp:8.6},sub:t=>[0,-70*E(3,5.6,t)*(1-E(8,12,t))+30*E(33,40,t),-.07*E(3,4,t)*(1-E(5,6,t))+.09*E(33,36,t)+.06*sin(t*24)*exp(-3*max(0,t-6.2))*(t>6.2?1:0)],
 thr:t=>mix(.35,1,E(18,21,t)),scroll:t=>70*min(t,19)+Math.max(0,t-19)*200,floor:t=>420+260*E(33,40,t),
 crew:{jp:[[-3,'cab',150,'point',1,0,0,1],[6.4,'cab',110,'brace',1,0,0,1],[14,'pump']],us:[[-3,'torp',150,'wave',3,0,0,1],[11.4,'tubeA'],[31,'torp',170,'cheer'],[34,'tubeA']],tr:[[-3,'torp',90,'cheer',3],[11.2,'rackT'],[13,'torp',150,'tube',2],[19,'torp',176,'cheer'],[21,'rackT'],[24,'torp',160,'tube',2]],au:[[-3,'helm']]},
 horde:[{side:'U',from:12,to:34,gap:.6,mix:[0,1,2,4],rate:[[14,1.2],[28,2]],kill:14},{side:'R',from:18,to:34,gap:.5,mix:[0,2,3,6,1],rate:[[20,1.6],[30,2.4]],kill:20},{side:'D',from:14,to:33,gap:.8,mix:[1,2,4],rate:[[18,1]],kill:18}],
 sweeps:[[17.3,900,-40,300,'boom',900],[18.6,1330,0,340,'boom',900],[29.4,620,-160,260,'boom']],
 bossShots:[[17.1,17.4,.4,['torp']]],aim:t=>[900,-40,10],
 show:[[12.8,'PEARL ROOM','please knock first',[-40,-10,320,160]]],
 warn:[[25.4,'THEY ARE THROWING URCHINS!',0,300]],
 lines:[[2.8,'au','Nobody. Touch. Anything.',2],[6.7,'jp','I did not touch it!',1.8],[9.2,'us','Somebody order BOOM?',2],[11.4,'tr','Pearls! Nice and fresh!',2],[15,'us','Big pearl... GO!',1.8],[19.8,'tr','It was a CHAIN of them!',2.1],[27.2,'us','Give that back!',1.7],[31.4,'gb','Clear. Take us deeper.',2],[35,'au','It gets dark down there.',2.2]],
 shake:[[6.2,24],[10,14],[17.2,18],[17.7,14],[18.1,14],[18.5,16],[18.9,20],[29.4,20]],flashes:[6.2,18.9],
 behind(t){for(let i=0;i<6;i++){const X=((i*620+300-SCR*1)%3700+3700)%3700-1200;push(X,FLOOR+30);grow('column',i*7+3,430+70*(i%2),SEA.ruins.a);pop()}},
 far(t){},
 mid(t){const mv=-70*min(t,19);for(const [q,x,y] of MIN6){const X=x-min(0,q-t)*-70*0+(q-t>0?(q-t)*70:0);if(t<q&&q<20)mine(X,y,1.1,900);if(q>20&&t>25.2&&t<q){const u=E(25.2,26.8,t),px=mix(1250,x+90*sin(t*2),u),py=mix(-420,y,u);mine(px,py,1.3,70);for(const d of [-1,1]){push(px+d*62,py+10,0,-d,1);clinger(1,d+3,118,{coat:'drown'});pop()}}uboom(x,y,t-q,150,x)}if(t<6.2)mine(420+(6.2-t)*70,60,1,700);uboom(400,40,t-6.2,150,3);chips(6.2,330,0,14,['#8a6cf4','#ff9ab8','#ffd9c0']);splashBub(10,90,170,2,24)},
 sfx:[[2.6,'eerie'],[6.2,'mega'],[8.6,'engine'],[10,'thud'],[16.8,'rocket'],[17.2,'mega'],[17.7,'boom'],[18.1,'boom'],[18.5,'boom'],[18.9,'mega'],[25.4,'horn'],[29.4,'mega'],[34,'creak'],[37,'creak']]})
// ---------- 7 ----------
const PULSE7=[25.4,34.4],pod7=t=>t<11?[1700,-260,PI]:[keyed([[11,1700],[13.6,520],[15.2,120],[16.4,POD[0]]],t,1),keyed([[11,-420],[13.6,150],[15.2,300],[16.4,POD[1]]],t,1),0]
const FACES=[[6.1,980,410,1.5,0,25.55],[6.45,480,500,1.15,1,25.6],[6.75,1450,470,1.2,2,25.62],[7.3,250,250,.95,3,25.7],[7.6,1690,270,.95,5,25.72]]
LV.push({num:'7',title:'ON THE GLASS',L:7,dur:43,pal:'night',news:['kr','se'],join:{kr:12.6,se:12.8},guns:guns(7).map(g=>g.k==='bub'?{...g,from:27.4}:g),
 cam:[[0,170,-70,1.9],[4,190,-70,2.1],[8.6,0,-120,1.0],[11.4,220,-60,.9],[16.6,-60,60,1.3],[19.2,-40,-120,1.05],[24.4,40,-120,1.0],[26.6,0,-120,.78],[30,0,-130,.95],[34,0,-130,.85],[38,240,-120,.8],[43,520,-160,.72]],
 build:{dock:11.6},podAway:t=>t<16.4,noPod:t=>t<16.4,thr:t=>mix(.8,1,E(28,30,t)),
 inner:t=>t>4.3&&t<8.6||t>24.9&&t<26.6,
 insideView(t){const a=t<10,hit=a?t-6.1:-1,j=hit>0?exp(-4*hit)*sin(hit*30):0;cockpit(t,{faces:FACES.map(f=>a?f.slice(0,5):[1,...f.slice(1)]),cracks:a?[[6.12,1090,520,1.6,2],[6.48,420,620,1,5]]:[[0,1090,520,1.6,2],[0,420,620,1,5],[0,1500,560,1,7]],on:a?(hit>0&&hit<.8&&(hit*2.6)%1<.45?.1:1):1,dark:a?(hit>0?.12+.4*max(0,sin(min(1,hit/.8)*PI*2)):.12):0,alarm:a?E(6.6,7,t):0,jolt:j,
   crew:[['ph',560,hit>0?'brace':'point',hit>0?1:0,1,hit>0?70*Math.max(0,sin(min(1,hit*2.2)*PI)):0,'point',a?6.1:-9],['au',760,hit>0?'brace':'hold2',hit>0?1:0,1,hit>0?96*Math.max(0,sin(min(1,hit*2)*PI)):0,'hold2',a?6.1:-9],['id',1190,hit>0?'brace':'tea',hit>0?1:3,-1,hit>0?80*Math.max(0,sin(min(1,hit*2.4)*PI)):0,'tea',a?6.1:-9],['gb',1390,hit>0?'brace':0,hit>0?1:0,-1,hit>0?64*Math.max(0,sin(min(1,hit*2.1)*PI)):0,0,a?6.1:-9]]})
  if(!a){const q=t-25.4;if(q>0&&q<1){dot(960,470,200+1500*q,null,'#e8fdff',60*(1-q));dot(960,470,140+1200*q,null,'#ffffff',26*(1-q))}}},
 crew:{au:[[-3,'helm'],[9,'helm']],ph:[[-3,'dome',60,0,0,0,0,1],[9,'dome',50,'scared',1,0,0,1],[17.6,'noseL']],id:[[-3,'dome',110,'tea',3,0,0,1],[9,'dome',100,'scared',1,0,0,1],[17.4,'cab',150,0,1],[37.4,'dome',104,'point',3,0,0,1]],gb:[[-3,'peri']],kr:[[17.4,'dock',150,'wave',3],[19,'sonarD'],[23,'sonarD']],se:[[17.6,'dock',190,'cheer',3],[19.6,'hatch']]},
 hide:(n,t)=>(n==='kr'||n==='se')&&t<17.4,
 dark:t=>.8*(1-.3*E(37,40,t)),pulse:t=>PULSE7.reduce((m,p)=>max(m,E(p-1.6,p-.1,t)*(1-E(p,p+.6,t))),0),head:t=>t<9?.7:.9,headA:t=>.05+.12*sin(t*.5),
 lamps:t=>{const o=subLamps();for(const p of PULSE7){const q=t-p;if(q>0&&q<1.4)o.push([0,-120,900*E(0,.5,q),.95*(1-E(.7,1.4,q)),''])}if(t>11&&t<17){const [x,y]=pod7(t);o.push([x,y,150,1]);for(let i=1;i<5;i++)o.push([x+(t<13.6?-1:1)*i*90,y+i*12,50+30*i,.9,''])}if(t>18.6)for(const [x,y,a] of LAMP7(t))for(let i=1;i<8;i++)o.push([x+cos(a)*i*95,y+sin(a)*i*95,46+24*i,.95,'']);if(t>36)o.push([1250,-250,420*E(36,40,t),1,'']);return o},
 horde:[{side:'R',from:4,to:23,gap:.34,mix:[0,1,2,4],v:330,wide:1200},{side:'U',from:3,to:23,gap:.3,mix:[0,1,2,4],v:330},{side:'L',from:3,to:23,gap:.4,mix:[0,1,4],v:300},{side:'D',from:4,to:22,gap:.45,mix:[1,2,4],v:320},{side:'R',from:26.6,to:33.4,gap:.24,mix:[0,1,2,4,6],v:430,rate:[[28,1.6]],kill:28},{side:'L',from:26.6,to:33.4,gap:.26,mix:[0,1,2,4,6],v:430,rate:[[28,1.2]],kill:28},{side:'U',from:27,to:33,gap:.4,mix:[0,2,4],v:420}],
 sweeps:[[25.4,0,-60,1500,'bubble',1700],[34.4,0,-60,1600,'bubble',1900]],
 show:[[17.8,'LITTLE BOAT & SEARCHLIGHTS','it bites back',[-270,-10,250,330]],[27.4,'BUBBLE PULSE','personal space, please',[-160,-430,320,230]]],
 warn:[[8.8,'THEY ARE ON THE GLASS!',0,300]],
 lines:[[10,'gb','They are ALL over us!',1.8],[12.8,'kr','Hold the lamp, Sweden.',1.9],[15,'se','Little boat. Big battery.',2],[19.4,'kr','Let us count them.',1.8],[21.4,'se','Let us NOT.',1.6],[23.4,'kr','Cover your ears.',1.5],[28.8,'au','Do that AGAIN!',1.8],[31.4,'kr','It needs a minute!',1.9],[38,'id','Look! A friendly light!',2.1],[40.6,'au','It is waving us over.',2]],
 spots:{kr:t=>t<17.4?[pod7(t)[0]+30,pod7(t)[1]-20]:null,se:t=>t<17.4?[pod7(t)[0]-10,pod7(t)[1]-20]:null},
 shake:[[6.1,26],[6.5,14],[6.8,14],[16.5,12],[25.4,24],[34.4,24]],
 fit(t){for(const [x,y,a,k] of LAMP7S(t))lampUp(x,y,a,k,900)},
 mid(t){if(t>10.9&&t<16.4){const [x,y]=pod7(t);pod(x,y,.06*sin(t*3),{out:1-E(15.8,16.35,t),d:t<13.6?-1:1,crew:['kr','se'],mood:3,v:1.4})}if(t>=15.2&&t<18.4){}for(const p of PULSE7)ringWave(p,SX,SY-60,1500,{d:1.3});const q=max(...PULSE7.map(p=>E(p-1.6,p-.1,t)*(t<p?1:0)));if(q>0)for(let i=0;i<3;i++)dot(SX-20,SY-70,(700-220*i)*(1-q*.75),null,'#8ff0ff',7*q);
  if(t>36){const k=E(36,39,t);lite(1300,-250,420*k,'#ffe27a',1);push(1300+10*sin(t*2),-250+12*sin(t*1.4));alpha(k);box(-24,-30,48,52,'#fff6c0',K,5,12);poly([-30,-28,0,-50,30,-28],'#c98a2e',K,4);box(-30,20,60,11,'#c98a2e',K,4,4);pop()}},
 sfx:[[1,'eerie'],[4.6,'drumfist'],[5.4,'drumfist'],[6.1,'mega'],[6.2,'screech'],[6.5,'crash'],[6.8,'crash'],[7.4,'crash'],[11.6,'engine'],[16.4,'thud'],[18.6,'poweron'],[24,'charge'],[25.4,'sonic'],[25.5,'mega'],[33,'charge'],[34.4,'sonic'],[34.5,'mega'],[37,'bell'],[39.4,'bell'],[41.6,'bell']]})
function LAMP7S(t){const k=E(18.6,18.8,t);return k<=0?[]:[[-14,-3*RH-44,-1.2+.7*sin(t*.8),k],[-380,RH*0-RH-46,-2.5+.4*sin(t*.7),k],[180,RH+36,.9+.4*sin(t*.9),k]]}
const LAMP7=t=>LAMP7S(t).map(([x,y,a])=>[...toW(x,y),a+PIT])
// ---------- 8 ----------
const PASS8=[['fr',21],['mx',23],['jp',25],['tr',27]],mad8=t=>[keyed([[0,1350],[7.6,1050],[9,1180],[11.6,820],[14,1300],[15.6,1500],[16.4,-1500],[17.6,-700],[18.2,-560],[33,-560],[34.4,-900],[37,-2400]],t,1),keyed([[0,-260],[7.6,-160],[9,-60],[11.6,-60],[14,-260],[16.4,40],[17.6,-80],[33,-70],[34.4,-20],[37,300]],t,1)]
LV.push({num:'8',title:'MADAME GLOW',L:8,dur:48,pal:'glow',news:['ng','br'],busy:['aft','pump','valve','throttle','stoke'],join:{ng:6.6,br:6.8},guns:guns(8),
 boss:{name:'MADAME GLOW',hp:[[9.2,1],[12,.96],[16,.88],[33,.86],[34,.6],[47,.6]]},
 cam:[[0,420,-150,.8],[4,620,-160,.82],[7.6,700,-130,.85],[9.4,760,-100,.8],[13.6,420,-120,.75],[16,-100,-110,.75],[18.4,-440,-80,1.0],[20.4,-250,-70,1.75],[28.6,-300,-70,1.7],[31,-420,-70,1.5],[34,-300,-80,1.0],[37.4,-100,-90,1.15],[41,-440,-60,1.7],[44.6,-200,20,1.35],[48,-160,60,1.2]],
 sub:t=>[0,0,.05*sin(t*22)*exp(-2.4*max(0,t-18.2))*(t>18.2?1:0)-.05*E(18.2,19,t)*(1-E(33,35,t))+.05*sin(t*17)*E(29,29.6,t)*(1-E(32.6,33,t))],
 thr:t=>1-.75*E(18.2,19,t)+.0*t,scroll:t=>200*min(t,18.2)+60*max(0,t-18.2),
 crew:{au:[[-3,'helm'],[19,'lock',40,'valve0',2,0,0,-1],[30.4,'cab',30,0,1,0,0,-1],[46,'cab',60,0,2,0,0,-1]],ng:[[4,'dome',110,0,1,0,0,-1],[9.6,'cab',100,'scared',1],[11.4,'aft',150,'crate',1],[20,'aft',60,'patch',1,0,0,-1],[28.8,'eng',150,'push',1,0,0,1],[33,'eng',120,0,1],[41,'eng',130,0,0]],br:[[4,'dome',80,0,1,0,0,-1],[9.4,'cab',150,'scared',1],[11,'aft',110,'crate',1],[20,'aft',34,'patch',1,0,0,-1],[28.6,'eng',110,0,1],[41,'eng',90,'lantern',0,0,0,1]],
  fr:[[-3,'aft',120,'crate'],[18.4,'aft',160,0,1,0,0,1],[21,'lock',34,0,1],[22.1,'cab',40,0,1],[24,'gal',150,0,1]],mx:[[-3,'aft',90,0],[18.4,'aft',140,0,1,0,0,1],[23,'lock',34,0,1],[24.1,'cab',70,0,1],[26,'gal',190,0,1]],jp:[[-3,'pump'],[18.8,'aft',118,0,1,0,0,1],[25,'lock',34,0,1],[26.1,'cab',100,0,1]],tr:[[-3,'aft',150,'tube'],[18.6,'aft',96,0,1,0,0,1],[27,'lock',34,0,1],[28.1,'cab',56,0,1]],
  de:[[-3,'throttle'],[18.8,'eng',150,0,1],[20,'aft',30,0,1],[28.4,'eng',60,'wrench',1,0,0,-1],[36,'eng',60,0,1]],it:[[-3,'stoke'],[18.8,'eng',120,'scared',1],[20,'aft',76,'bucket',1],[28.3,'eng',30,0,1],[41,'eng',40,0,0]],kr:[[-3,'sonarD']],se:[[-3,'hatch']],gb:[[-3,'peri'],[36.4,'cab',120,0,1,0,0,-1]]},
 hide:(n,t)=>(n==='ng'||n==='br')&&t<9.2,
 flood:t=>({aft:.9*E(18.6,31,t),lock:.28*PASS8.reduce((m,[n,p])=>max(m,E(p,p+.3,t)*(1-E(p+.7,p+1.05,t))),0),eng:.05*E(29,31,t)}),
 doors(t){let o=t<18.4?0:1,i=t<18.4?0:1;for(const [n,p] of PASS8){o=min(o,1-E(p-.25,p-.05,t)*(1-E(p+.42,p+.6,t)));i=min(i,1-E(p+.85,p+1.02,t)*(1-E(p+1.45,p+1.62,t)))}if(t>30)i=0;return{aftlock:o,lockcab:i,engaft:E(29.2,29.5,t)}},
 alarm:t=>E(18.3,18.6,t)*(1-E(35,37,t)),power:(k,t)=>k==='aft'?1-.9*E(29,31,t):k==='eng'?(t>18.2&&t<19?.4:1-.5*E(33,34,t)):1,
 rock:t=>({cracks:[]}),dark:t=>.5+.18*E(9,10,t),lamps:t=>{const o=subLamps(),[x,y]=mad8(t);if(t<7.8||t>9&&t<37)o.push([x+(t<16?-1:1)*250,y-190,t<7.8?520:330,1,'']);o.push([x,y,t>9?380:0.1,.75,'']);if(t>4&&t<9.2)o.push([boat8(t)[0],boat8(t)[1],120,1]);return o},
 horde:[{side:'U',from:-8,to:15,gap:.7,mix:[0,1,4],rate:[[4,1.4]],kill:3},{side:'R',from:9,to:16,gap:.6,mix:[0,2,6],rate:[[12,1.4]],kill:12},{side:'U',from:22,to:44,gap:.8,mix:[0,1,2,4],rate:[[26,1.3]],kill:26},{side:'R',from:22,to:44,gap:.8,mix:[0,1,2,6],rate:[[26,1.4]],kill:26}],
 bossShots:[[10.4,14.6,.4,['torp','harp']],[18.8,32,1.2,['flak']]],aim:t=>{const m=mad8(t);return[m[0],m[1],150]},
 warn:[[9.2,'THAT IS NOT A BOAT!',0,300],[18.4,'HULL BREACH!',0,300],[29.6,'THE DOOR IS JAMMED!',0,300]],
 lines:[[2.8,'id','Hello, friendly boat!',1.9],[5.2,'ng','DO NOT GO TO THE LIGHT!',2.1],[7.2,'br','Open the door! OPEN IT!',1.8],[11.6,'ng','She ate our ship!',1.8],[14.4,'us','Did we scare her?',1.6],[19.4,'au','Everybody out of there!',1.7],[22.2,'fr','One!',1],[24.2,'mx','Two!',1],[26.2,'jp','Three!',1],[28.2,'tr','Four!',1],[31.2,'de','Shut it! Save the boat!',2],[37.4,'gb','Seventeen... no. Eleven.',2.2],[39.6,'au','Who is missing?',1.7],[41.6,'br','We have air. For now.',2.3],[45.6,'au','We have a little boat.',2.2]],
 spots:{ng:t=>t<9.2?[boat8(t)[0]-30,boat8(t)[1]-20]:null,br:t=>t<9.2?[boat8(t)[0]+30,boat8(t)[1]-20]:null},
 shake:[[9.2,16],[11.6,20],[18.2,30],[19.6,12],[21,8],[24,10],[27,12],[29.4,20],[31,14],[33,24]],flashes:[18.2],
 back(t){const [x,y]=mad8(t);if(t<16.2){if(t>7.6)madame(x,y,{d:-1,s:.95,bite:t<9?.1:t<13?.35+.65*E(11,11.6,t)*(1-E(11.7,12.2,t)):.2,lure:[330,-150]})}},
 mid(t){const [x,y]=mad8(t);if(t<7.9){lite(x-300,y-100,330,'#ffe27a',.9);push(x-313,y-140+8*sin(t*2));box(-24,-30,48,52,'#fff6c0',K,5,12);poly([-30,-28,0,-50,30,-28],'#c98a2e',K,4);box(-30,20,60,11,'#c98a2e',K,4,4);pop()}
  if(t>=16.2&&t<37.2)madame(x,y,{d:1,s:.95,bite:t<18?.6+.4*E(17,18,t):t<33?.16+.06*sin(t*9):.9,lure:[330,-250],a:t>18.2&&t<33?.05*sin(t*7):0,lamp:1});
  if(t>4&&t<9.2){const [a,b]=boat8(t);push(a,b,.1*sin(t*6));fan(0,46,92,0,CORAL,9,1.25);dot(0,-10,64,'#2a4a5a',K,4,34);for(const [n,u] of [['ng',-24],['br',26]])crewBall(n,{x:u,y:22,k:'act',act:'scared',mood:1,d:-1,t0:undefined});dot(0,-18,70,'#cfefff33','#ffffffbb',4,52);propeller(74,4,18,t*26,{v:0});for(let i=0;i<6;i++){const e=(t*2+i/6)%1;bub(80+150*e,10*sin(i),6*(1-e)+2,1-e)}pop()}
  if(t>18.2&&t<33){for(const [u,v] of [[-250,-96],[-210,-40],[-300,-30]]){const p=toW(u,v);bubbles(p[0],p[1],6,{h:320,w:50,r:11,sp:.9})}}
  for(const q of [18.2,29.4])chips(q,-330,-60,18,['#8a6cf4','#ff9ab8','#ffd9c0'],{v:380});ringWave(33,SX,SY-60,900);if(t>9.2&&t<9.9)shock(x-150,y,t-9.2,460,'#ffe27a')},
 inside(t){if(t>18.2){const k=E(18.2,18.6,t);crackArt(-262,-84,.62*k,1,3);crackArt(-330,-40,.4*k,1,6);leak(-210,-90,PI*.9,k*(1-E(30,32,t)));leak(-352,-70,PI*1.05-PI,k*(1-E(30,32,t)));leak(-280,-118,-PI/2,k*(1-E(30,32,t)))}},
 over(t){const n=PASS8.filter(([,p])=>t>p+1.2).length;plate(t,20,31,`THROUGH THE AIRLOCK  ${n} / 8`,960,960);plate(t,38.8,44.2,'4 FRIENDS LEFT BEHIND',960,960,['#a83a3a','#5a1a24'])},
 sfx:[[1,'bell'],[3,'bell'],[5,'bell'],[9.2,'roar'],[11.6,'crash'],[15.8,'whoosh'],[17.4,'roar'],[18.2,'mega'],[18.6,'rain'],[21,'n_door'],[22,'n_door'],[23,'n_door'],[24,'n_door'],[25,'n_door'],[26,'n_door'],[27,'n_door'],[28,'n_door'],[29.4,'crash'],[31.8,'charge'],[33,'sonic'],[33.2,'roar'],[34,'poweroff'],[41,'drip'],[43,'drip']]})
function boat8(t){return[keyed([[4,980],[8.6,330],[9.2,290]],t,1),keyed([[4,-150],[8.6,-90],[9.2,-70]],t,1)+10*sin(t*4)]}
