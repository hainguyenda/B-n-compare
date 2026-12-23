// ---------- 6 ----------
const F1Y=-RH-7,F2Y=-2*RH-7
LV.push({num:'6',title:'GIFT FACTORY',L:6,dur:42,pal:'green',news:['it','kr','fr'],join:{it:2.4,kr:2.6,fr:2.8},
 cam:[[0,-120,-250,.98],[3,-160,-230,1.05],[4.6,0,-330,1.05],[10.6,0,-300,1.08],[13.6,210,-330,1.3],[16,120,-230,1.45],[19,-120,-230,1.7],[23.4,-20,-230,1.75],[26.8,-60,-230,1.6],[29.4,-420,-210,1.3],[33,-420,-230,1.15],[36,0,-270,1],[42,80,-300,.98]],
 build:{sort:6,pack:8,load:10},sideways:{pack:-1},lift:t=>t<8.9?(RH+70)*E(4,6.6,t):72*(1-E(9,10,t)),
 crew:{it:[[1.6,-1100,0,'tray'],[2.2,-440,0,'tray'],[10.6,'sort',40,'gift'],[21.8,'sort',170,'tray',2],[33,'pack',60,'tray']],kr:[[1.8,-1160,0,'wrench'],[2.4,-500,0,'wrench'],[9.6,'load',40,'wrench'],[13,300,'x',0],[13.1,'load',40,'wrench']].filter(q=>q[2]!=='x'),fr:[[2,-1220,0,'gift'],[2.6,-560,0,'gift'],[10.4,'pack',214,'giftf'],[21.6,'pack',262,'wave',1],[27,'pack',262,'crank',2],[31.4,'pack',214,'giftf']],vn:[[-3,'workshop',150,'giftf'],[10.8,'pack',60,'giftf'],[21.6,'load',30,'wave',1],[31,'pack',100,'giftf']],us:[[-3,'workshop',60,'hammer'],[20.4,'pack',36,'hammer',2],[31.6,'workshop',60,'hammer']],de:[[-3,'hearth',60,'log'],[21,'pack',90,'wrench',2],[31.4,'hearth',60,'log']]},
 guns:[{k:'snow',n:'ca',x:330,y:'r1',d:1},{k:'heat',n:'jp',x:-470,y:'r-2',d:-1},{k:'lamp',n:'gb',x:190,y:'r1',d:1,to:12.6},{k:'candy',n:'kr',x:230,y:'r1',d:1,from:13.4,s:1.1}],
 horde:[{d:1,wall:535,from:-7,to:41,gap:.34,mix:[0,1,2,3,7,5,0],h:138,rate:[[0,1.5],[13.6,1.5],[14.4,3],[42,3]],kill:.5},{d:-1,wall:-645,from:-7,to:41,gap:.38,mix:[0,2,1,7,5,4],h:138,rate:[[0,2.2],[42,2.4]],kill:.5}],
 sweeps:[[29.6,-720,-420,'sonic'],[30.6,-820,-420,'sonic']],
 show:[[8.9,'GIFT FACTORY','a million letters, one night',[-360,-272,720,136]],[13.9,'CANDY CANNON','peppermint, very fresh',[180,-350,110,86]]],
 warn:[[19.6,'WHO WRAPPED THAT?'],[22,'ZOMBIES INSIDE!'],[27.6,'RETURN TO SENDER!',1],[39,'S.O.S. IN THE FOREST']],
 lines:[[3,'fr','One million letters?!',2],[5,'it','Lift the roof, prego.',2.4],[11.4,'us','We build UP.',2],[17.4,'kr','This box has a pulse.',2.4],[23.6,'it','Get out of my factory!',2.4],[26,'fr','Reverse the belt!',2],[32,'vn','No refunds!',2],[37,'gb','A red light… out there.',2.4]],
 shake:[[8.9,8],[10.9,8],[21.6,10],[29.6,12]],look:(n,t)=>null,
 back(t){pines([-1100,-860,680,860,1040]);if(t>37.6){const q=t-37.6;const x=1080,y=-120-420*E(0,1.6,q);for(let i=0;i<9;i++)dot(x+3*sin(i),y+i*14,5-i*.45,'#ff7a5a');lite(x,y,130,'#ff3a3a',1);dot(x,y,7,'#fff')}},
 mid(t){
  if(t>3.4&&t<11.4)balloons(0,-(t<8.9?1:2)*RH-117-(t<8.9?(RH+70)*E(4,6.6,t):72*(1-E(9,10,t)))-(t>9.9?500*(t-9.9)**2:0),1.25)
  if(t>17.4&&t<34)for(let i=0;i<4;i++){ // presents that breathe
   const tb=21.4+i*.35,x0=-330+i*62+(t-17.4)*42,xb=-330+i*62+(tb-17.4)*42,y=F1Y-23
   if(t<tb)gift(x0,y+sin(t*30+i)*(t>tb-1.4?2.4:.6),46,i*2+1,.09*sin(t*21+i*2)*(t>tb-1.4?1:.4))
   else{const a=t-tb,rev=t>27.4?430*(t-27.4)**1.4*.55:0,x=xb+26*sin(a*1.7+i)-rev,k=[0,1,2,0][i];if(a<.6){for(let j=0;j<8;j++){const b=j*.8,e=1-exp(-6*a);push(xb+cos(b)*70*e,y-20+sin(b)*56*e+120*a*a,b+a*9);poly([-9,-6,9,-4,7,7,-8,5],PAPER[(i*2+1)%7][0],K,1.6);pop()}sparkle(xb,y-20,a,9)}
    if(x>-372){push(x,y+4,0,i%2?1:-1,1);zed(k,80+i,104,t*60,{lean:.05*sin(t*9+i)});pop()}
    else{const f=(t-27.4)-((xb+26*sin((27.4+1.2-tb)*1.7+i)+372)/ (430*.55))**(1/1.4),X=-380-190*max(0,f),Yy=min(0,y+620*max(0,f)**2);push(X,Yy,-3*max(0,f));if(f<2.4){alpha(1-E(1.4,2.2,f));zed(k,80+i,104,0,{still:1})}pop();if(Yy>=0&&f<1.4)puff(X,-10,50+50*f,i,.6*(1-f/1.4))}}}
  if(t>28.4&&t<32)for(let i=0;i<12;i++){const f=(t-28.4-i*.16);if(f<0||f>1.3)continue;gift(-372-(150+80*rand(i))*f,min(4,F1Y-20+540*f*f),26,i,f*5)}},
 walls(){iceWall(-600,138,-1);iceWall(470,138,1)},
 sfx:[[4,'crank'],[13.5,'gunplace'],[19.6,'eerie'],[21.4,'pop'],[21.8,'pop'],[22.1,'pop'],[22.4,'pop'],[27.4,'crank'],[29.6,'crash'],[37.6,'rocket']]})
// ---------- 7 ----------
const X7=t=>t<21?500*(t-10.5):t<23?5250+500*(t-21)-125*(t-21)**2:t<28.6?5750:t<29.6?5750+280*(t-28.6)**2:6030+560*(t-29.6)
const JMP=8620,Y7=t=>{const x=X7(t),q=(x-JMP)/420;return q>0&&q<1?-190*4*q*(1-q):0}
LV.push({num:'7',title:'RESCUE RUN',gusts:[10.5,38.5],L:7,dur:46,pal:t=>'clear',news:['br','mx'],join:{br:2.4,mx:2.6},
 cam:[[0,60,-260,1],[2.6,420,-190,1.25],[7.4,460,-190,1.25],[10.5,900,-230,1.05],[38.5,900,-230,1.05],[41.4,440,-240,1.1],[46,640,-290,1]],
 build:{garage:3,radio:4.8},storm:t=>t>10&&t<38.6?.18:0,wind:.4,away:['ph','au'],
 crew:{br:[[1.4,1300,0,0],[2,470,0,'wrench'],[6.6,470,0,0]],mx:[[1.6,1380,0,0],[2.2,530,0,'hammer'],[6.6,520,0,0]],ph:[[40.7,500,0,'cheer'],[43,'workshop',200,0]],au:[[40.7,560,0,'cheer'],[43.2,'hearth',120,0]]},
 hide:(n,t)=>['br','mx'].includes(n)&&t>7&&t<40.8,
 guns:[{k:'candy',n:'kr',x:230,y:'r1',d:1},{k:'snow',n:'ca',x:-250,y:'r-1',d:-1},{k:'snow',n:'us',x:330,y:'r1',d:1}],
 horde:[{d:1,wall:800,from:-6,to:45,gap:.45,mix:[0,1,2,7,3],hold:1,rate:[[0,2.2],[46,2.6]],kill:.5},{d:-1,wall:-645,from:-6,to:45,gap:.5,mix:[0,2,1,7],h:138,rate:[[0,1.9],[46,2]],kill:.5}],
 sweeps:[[8.7,640,1700,'sonic',620],[38.6,640,1500,'sonic']],
 show:[[3.9,'RESCUE GARAGE','one car, two drivers',[360,-136,210,136]]],
 warn:[[12.2,'GHOST REINDEER!'],[17.4,'NOTHING HITS THEM!'],[23.4,'HOLD ON!'],[31.2,'THE ICE IS BREAKING!'],[43.6,'THEY FOLLOWED US!']],
 lines:[[5.6,'br','Who needs roads?',2],[14,'mx','Special delivery!',2],[18.4,'mx','It went right THROUGH!',2.4],[23.8,'ph','OVER HERE!',2],[26.4,'au','G’day. Bit chilly.',2.2],[33.2,'br','Everybody hold a neighbour!',2.2],[40.9,'ph','They hate my bell…',2.4]],
 shake:[[15,8],[17,8],[19.6,8],[31.4,10],[35.4,14]],
 spots:{br:t=>t<10.5||t>38.5?null:[X7(t)+10,Y7(t)-80,20],mx:t=>t<10.5||t>38.5?null:[X7(t)-60,Y7(t)-80,20],ph:t=>t>38.5&&t<43?[500,0]:t>38.5?null:t<27.2?[6070,-20]:[X7(t)-90,Y7(t)-120],au:t=>t>38.5?null:t<27.8?[6130,-20]:[X7(t)-130,Y7(t)-110]},
 cuts(t){if(t<10.5||t>=38.5)return null;const X=X7(t),stop=E(21,23,t)-E(28.6,30,t);return{pal:'green',cam:{x:X+mix(120,170,stop),y:-215-40*E(33.4,34.4,t),z:mix(1.12,1.32,stop)},draw:t=>{
  ground('green',3400+X);for(let i=floor((X-1300)/210);i<(X+1400)/210;i++){const x=i*210+90*rand(i*3);if(x>5800&&x<6560||x>JMP-60&&x<JMP+440)continue;pine(x,-18-20*rand(i),270+150*rand(i*7),i)}
  // the lake, its cracks and the ravine
  blob([5880,4,5930,-14,6200,-22,6500,-14,6560,6,6460,60,6000,64],vert(-20,90,'#6a95dc','#22367c'),'#dcf0ff',6);for(let i=0;i<5;i++)line(5960+i*110,10+rand(i)*24,6010+i*110,6+rand(i+3)*26,'#ffffff77',3)
  if(t>30)for(let i=0;i<14;i++){const x=6100+i*170,a=sat((X-120-x)/80);if(a>0)pathL([x,2,x+30*a,14,x+16,30*a+4,x+60*a,54*a+6],'#17306e',7*a),pathL([x,2,x+30*a,14,x+16,30*a+4,x+60*a,54*a+6],'#8fd0ff',2.4)}
  poly([JMP+30,-8,JMP+70,70,JMP+40,190,JMP+90,900,JMP+350,900,JMP+390,190,JMP+350,70,JMP+392,-8],vert(-8,500,'#2a4a8e','#0a0f34'),K,5);for(const d of [0,1])for(let i=0;i<4;i++)shard(JMP+(d?360:62)+(d?-1:1)*i*7,60+i*90,70,30,PI+(d?.3:-.3),i%2)
  // AU and PH on their floe
  if(t<28.6){blob([5990,6,6010,-22,6100,-30,6190,-22,6212,6,6100,20],vert(-30,44,'#ffffff','#b9e2fb'),K,3.4);push(6170,-20,.5);sleigh(0,0,{s:.6,n:2});pop();line(6015,-24,6015,-110,K,5);push(6015,-110);poly([0,0,46+6*sin(t*6),8,0,24],'#e8263a',K,2.6);pop()}
  for(const [n,x,t1] of [['ph',6070,26.4],['au',6130,27]]){if(t<t1)drawBall(n,{x,y:-22,k:'act',act:n==='ph'?'bell':'wave',mood:1,d:-1});else{const q=sat((t-t1)/.8),bx=X-[92,128][n==='au'?1:0],p={x:mix(x,bx,q),y:mix(-22,Y7(t)-112,q),k:'act',act:q<1?0:n==='ph'?'bell':0,mood:q<1?1:2,d:1,air:90*sin(q*PI)};drawBall(n,p,{r:17})}}
  // zombies around the lake
  for(let i=0;i<9;i++){const x=i%2?6330+i*34-min(70,14*max(0,t-20)):5870-i*20+0*t,a=t-24.6-i*.22;if(t<20||a>1.5)continue;const y=10+i*4;push(x,y,0,i%2?1:-1,1);if(a<0)zed([0,7,1,2,7][i%5],i+5,112,t*40);else fall('sonic',a,112,o=>zed([0,7,1,2,7][i%5],i+5,112,0,o),i);pop()}
  // rope
  if(t>24.4&&t<27.9){const q=E(24.4,24.9,t);wire(X+60,Y7(t)-60,mix(X+60,6040,q),-30,-20*(1-q),K,6);wire(X+60,-60,mix(X+60,6040,q),-30,-20*(1-q),'#ffcf5a',3)}
  push(X,6+Y7(t),clamp((Y7(t+.05)-Y7(t))*.012,-.3,.3));snowcat(0,0,{dist:X,run:abs(X7(t+.05)-X)>2?1:.2,crew:['br','mx'],plow:0});if(X7(t+.05)-X>4&&Y7(t)===0)for(let i=0;i<8;i++){const e=(t*2.4+i/8)%1;puff(-110-90*e,-10-60*e*rand(i),20+46*e,i,.7*(1-e))}pop()
  // the herd
  for(let i=0;i<4;i++){const on=t>12+i*.5&&t<36.2,near=t<21?1:t<29?0:1,x=min(X-330-i*170+60*sin(t*1.3+i)-500*(1-E(12+i*.5,14+i*.5,t))-700*E(20.4,22,t)+700*E(28.8,30.6,t),t>34?JMP-20-i*120:1e9);if(!on)continue;push(x,-4-20*(i%2),0,-1,1);alpha(.72);stag(i,150+14*(i%2),t>34.6?0:x,{still:t>35});pop()}
  for(const [t0,k] of [[14.6,0],[16.6,1],[19.2,2]]){const x0=X7(t0)-60,q=(t-t0)/.7,x1=X7(t0+.7)-430-k*60;if(q>0&&q<1)gift(mix(x0,x1,q),mix(-110,-60,q)-150*4*q*(1-q),30,k,q*9);else if(q>=1)boom(x1,-50,t-t0-.7,84,k)}
 }}},
 mid(t){if(t>4.4&&t<11){const x=465+E(7.4,8,t)*0+560*max(0,t-7.8)**1.6;snowcat(x,-7*(x<560?1:0),{dist:x,run:t>7.6?1:0,s:.86,crew:t>7?['br','mx']:[]})}},
 walls(t){iceWall(-600,138,-1);gateDoor(740,E(7.6,8.2,t)-E(9.6,10.4,t)+E(38.4,38.5,t)-E(41.2,42,t))},
 back(t){pines([-1100,-860,1020,1200])},
 front(t){if(t>38.4){const x=mix(1500,500,E(38.4,40.6,t));if(t<46)snowcat(x,4,{d:-1,s:.92,dist:x,run:t<40.6?1:0,crew:t<40.8?['br','mx']:[],beam:1})}if(t>43)for(let i=0;i<4;i++){push(1340-i*110+20*i,-26-14*(i%2),0,1,1);alpha(.75*E(43,44+i*.2,t));stag(i,150,0,{still:1});pop()}},
 sfx:[[7.6,'engine'],[8.8,'plow'],[12.2,'neigh'],[24.4,'crank'],[28.6,'engine'],[31.2,'icecrack'],[34.2,'whoosh'],[35.4,'crash'],[40.6,'win'],[43.4,'neigh']]})
// ---------- 8 ----------
const HERD=[[8,0],[9.1,1],[10.2,0],[11.2,1],[12.6,0],[13.6,2],[15,1]],HX=(t,h)=>1300-640*(t-h[0])
const STAGX=t=>t<4?1700:mix(1700,900,E(4,8,t))-1900*E(18.6,21,t)*(t<21?1:0)+(t>21&&t<24?0:0)-60*E(34,36,t)
LV.push({num:'8',title:'THE HOLLOW STAG',L:8,dur:46,pal:'green',news:['ph','au'],join:{ph:.9,au:1.04},
 cam:[[0,60,-280,.98],[2.6,420,-250,1.15],[6.4,60,-330,1.1],[8.6,200,-220,1],[12.4,-20,-230,1.12],[15.6,-80,-240,1.1],[18.4,300,-250,.95],[21.4,0,-250,1],[23.2,0,-350,1.5],[26,0,-350,1.35],[27.8,560,-260,.98],[34,600,-250,1.02],[37,700,-220,1.15],[41,720,-200,1.25],[46,560,-240,1.05]],
 build:{infirmary:3,bells:5.6},bells:t=>t>23.6&&t<30?3.2*(1-E(27,30,t)):.25,
 crew:{ph:[[-3,'workshop',210,'bell'],[4.4,'infirmary',150,'bell'],[21.6,'bells',150,'bell',2],[40.6,'bells',150,'cheer']],au:[[-3,'hearth',120,0],[4.2,'infirmary',50,'tray']],tr:[[-3,'generator',122,'crank'],[22,'bells',60,'pull',2],[31,'bells',60,'cheer']],it:[[-3,'pack',60,'tray'],[22.2,'bells',240,'pull',2],[31,'bells',240,'cheer']],fr:[[-3,'pack',214,'giftf'],[22.4,'bells',206,'pull',2],[31,'load',60,'gift']],vn:[[-3,'pack',110,'giftf'],[22,'bells',100,'pull',2],[31.4,'pack',110,'giftf']]},
 guns:[{k:'candy',n:'kr',x:230,y:'r1',d:1},{k:'snow',n:'ca',x:-250,y:'r-1',d:-1},{k:'heat',n:'de',x:470,y:'r2',d:1},{k:'snow',n:'us',x:330,y:'r1',d:1},{k:'rang',n:'au',x:540,y:'r2',d:1,from:15.4}],
 horde:[{d:-1,wall:-645,from:-6,to:45,gap:.5,mix:[0,2,1,7,3],h:138,rate:[[0,1.9],[46,2]],kill:.5},{d:1,wall:800,from:-6,to:34,gap:.8,mix:[0,1,2,7],hold:1,rate:[[0,1.2],[46,1.8]],kill:.5}],
 frozen(t){const o={};for(const r of PLAN){if(r[1]<0||r[3]>8)continue;const xm=(COL[r[0]][0]+COL[r[0]][1])/2;let f=0;for(const h of HERD)if(h[1]===r[1])f=max(f,E(0,.5,t-(h[0]+(1300-xm)/640)));if(r[2]!=='bells')o[r[0]+'_'+r[1]]=.8*f*(1-E(25,29,t))}return o},
 look(n,t){const p=where(n),f=round(-(p.y+7)/RH);for(const h of HERD)if(h[1]===f&&t>h[0]+(1300-p.x)/640&&t<25.5&&t>8)return{mood:4};return t>39.4?{mood:3}:null},
 boss:{name:'THE HOLLOW STAG',hp:[[8,1],[26.6,1],[38.6,.06],[39.4,0]]},aim:t=>[STAGX(t)-90,-210],
 bossShots:[[13,18,.7,['snow','candy','rang']],[27,38.4,.3]],
 show:[[3.9,'INFIRMARY','warm beds, warmer cocoa',[360,-272,210,136]],[6.5,'BELL ROOM','it is LOUD',[-150,-408,300,136]],[15.6,'CANDY RANG','always comes back',[486,-368,110,90]]],
 warn:[[8.6,'THEY RUN THROUGH WALLS!'],[17,'SHOTS PASS THROUGH'],[24.2,'RING THE BELLS!',1],[27.2,'NOW THEY’RE SOLID!',1],[39.6,'THE CURSE IS BROKEN!',1]],
 lines:[[4.6,'au','Ta for the lift, mates.',2.2],[10.8,'vn','B-b-brrr!',1.8],[13.4,'us','I hit it! I DID!',2],[20.4,'ph','Bells! They hate BELLS!',2.4],[29.4,'au','Now THAT’S a boomerang.',2.4],[35.4,'de','He is only frightened.',2.4],[42.4,'ph','Good boy. Good boy!',2.6]],
 shake:[[24.6,9],[25.5,9],[26.4,9],[33,9],[38.8,14]],
 back(t){pines([-1100,-860,1080,1260])},
 mid(t){for(const [j,h] of HERD.entries()){const x=HX(t,h);if(t<h[0]||x<-1300)continue;push(x,-h[1]*RH-8+18*sin(t*7+j)*0,0,1,1);alpha(.66);stag(j,136,-x);pop();if(x>-620&&x<620)for(let i=0;i<5;i++)dot(x+90+i*26,-h[1]*RH-60+22*sin(i*2+t*8),7-i,'#dff8ff')}
  if(t>24.2&&t<30)for(let i=0;i<5;i++){const q=((t-24.2)*.9+i/5)%1;push(0,-RH*2.6);alpha((1-q)*.8*(1-E(28,30,t)));ring(0,0,60+900*q,'#ffe58a',9*(1-q)+2,(60+900*q)*.72);pop()}},
 walls(){iceWall(-600,138,-1);gateDoor(740,0)},
 front(t){const x=STAGX(t),gold=t>39.6,sol=t<18?.2:t<26?.2:1,run=t<8||t>18.6&&t<21;
  if(t>4&&!(t>21.2&&t<21.3)){const kn=E(38.4,39.2,t)-E(40.6,41.4,t),X=t>21&&t<26?mix(1700,900,E(21.4,24.4,t)):x;push(X,8+26*kn,0,1,1);hollowStag({dist:run||t>21.4&&t<24.4?-X:t*30,solid:sol,rear:pulse(26.6,27.1,27.6,28.2)+.8*pulse(33.4,33.9,34.4,35),hit:t>27&&t<38.4?.5:0,gold,still:t>38.4});pop()
   if(t>36&&t<39){const g=gunAt({x:540,y:'r2'});for(const [q,w] of [[K,7],['#ff5a6a',3.6]])wire(g[0]+40,g[1]-36,X-140,-330,20,q,w)}
   if(gold&&t<42.4){lite(X-20,-190,460*(1-E(39.6,42.4,t))+80,'#ffd86a',.9);for(let i=0;i<30;i++){const e=(t-39.6)*(.5+.6*rand(i));dot(X-40+cos(i*2.4)*200*e,-190+sin(i*2.4)*170*e-60*e,5*(1-e/2.6),i%2?'#ffd86a':'#fff')}for(let i=0;i<6;i++){const e=t-39.6;push(X-86+(i-3)*70*e,min(0,-236-120*e+400*e*e),e*7);ring(0,0,8,'#a9b6cc',5);pop()}}}},
 sfx:[[4.4,'neigh'],[8.4,'ghost'],[11.4,'ghost'],[14,'ghost'],[18.8,'ghost'],[24.2,'bigbell'],[25.1,'bigbell'],[26,'bigbell'],[26.9,'bigbell'],[27,'neigh'],[33.6,'neigh'],[38.6,'crash'],[39.7,'chime'],[40.4,'win']]})
// ---------- 9 ----------
const TT9=t=>t<9.6?0:t<12?0:-0,TILT9=t=>-1.38+.86*E(12,15,t)-.72*E(15.2,15.8,t)*(t<17?1:1)+1.24*E(17.6,21.6,t)
LV.push({num:'9',title:'RAISE THE TREE',L:9,dur:44,pal:'violet',news:['in','eg','th'],join:{in:3,eg:3.2,th:3.4},
 cam:[[0,-260,-330,.86],[3.4,-800,-260,.95],[7.4,-620,-270,.92],[10,-40,-430,.84],[14.6,60,-460,.9],[16.6,120,-450,1.02],[21.6,40,-480,.86],[24,0,-600,1.05],[29,0,-600,1.05],[31.4,0,-480,.76],[36,0,-470,.72],[44,160,-480,.72]],
 hide:(n,t)=>['in','eg','th'].includes(n)&&t<9.6,spots:{in:t=>t<9.6?[mix(-1750,-1000,E(3,8.6,t))+520,0]:[where('in').x,where('in').y],eg:t=>[where('eg').x,where('eg').y],th:t=>t<9.6?[mix(-1750,-1000,E(3,8.6,t))+650,0]:[where('th').x,where('th').y]},
 build:{decor:3,kitchen:4.2,tree:9.4},wind:.35,lights:t=>.35+.65*E(30.6,32,t),
 power:(x,y)=>y<-RH*3?0*T+E(30.4,30.8,T):1,
 crew:{in:[[2,-1900,0,0],[2.4,-1330,0,'pull'],[3,-560,0,'pull'],[10,220,-3*RH-22,'pull'],[22,130,-3*RH-22,'cheer']],eg:[[2,-1960,0,0],[2.4,-1390,0,'pull'],[3.05,-620,0,'pull'],[10,260,-3*RH-22,'pull'],[23.6,60,-3*RH-22,'star'],[25.4,34,-3*RH-240,'star'],[27,16,-3*RH-430,'star'],[28.6,60,-3*RH-22,'cheer']],th:[[2,-2020,0,0],[2.4,-1450,0,'pull'],[3.1,-680,0,'pull'],[10,300,-3*RH-22,'pull'],[22,-90,-3*RH-22,'gift'],[31,-90,-3*RH-22,'cheer']],vn:[[-3,'pack',110,'giftf'],[10,340,-3*RH-22,'pull'],[22,-130,-3*RH-22,'lantern'],[31,-130,-3*RH-22,'cheer']],it:[[-3,'pack',60,'tray'],[10,180,-3*RH-22,'pull'],[22,170,-3*RH-22,'gift'],[31,170,-3*RH-22,'cheer']],se:[[-3,'hearth',60,'log'],[17,180,-3*RH-22,'pull'],[22,200,-3*RH-22,'cheer']],pl:[[-3,'armory',60,'bucket'],[17,150,-3*RH-22,'pull'],[22,240,-3*RH-22,'cheer']],tr:[[-3,'generator',122,'crank'],[29.4,'generator',110,'crank',2]]},
 guns:[{k:'candy',n:'kr',x:400,y:'r2',d:1},{k:'snow',n:'ca',x:-310,y:'r-1',d:-1},{k:'heat',n:'de',x:480,y:'r2',d:1},{k:'snow',n:'us',x:-400,y:'r-2',d:-1},{k:'rang',n:'au',x:550,y:'r2',d:1},{k:'bell',n:'ph',x:-500,y:'r-2',d:-1},{k:'heat',n:'jp',x:-220,y:'r-1',d:-1}],
 horde:[{d:-1,wall:-790,from:8,to:43,gap:.26,mix:[0,2,1,7,3,5],h:150,far:1100,rate:[[8,2],[30,2.4],[44,1.4]],kill:10},{d:1,wall:800,from:-7,to:43,gap:.26,mix:[0,1,2,7,3,0],hold:1,far:1000,rate:[[0,2],[30,2.6],[44,1.4]],kill:.5}],
 sweeps:[[31.8,150,1700,'zap',760],[31.8,-150,-1700,'zap',760]],
 show:[[4,'KITCHEN + STUDIO','cookies in, decorations out',[-570,-272,210,136]],[22.4,'THE GREAT TREE','you can see it from space',[-190,-930,380,500]]],
 warn:[[15.2,'THE ROPE SNAPPED!'],[30.4,'SWITCH IT ON!',1],[39.4,'SOMETHING WOKE UP']],
 lines:[[4.6,'in','One tree. Extra large.',2.2],[8,'th','Push! It’s only a forest!',2.2],[12.8,'eg','We know how to lift things.',2.6],[16.4,'vn','Everybody on the rope!',2],[19.6,'ph','Good boy! PULL!',2],[27.2,'eg','Star… is… up!',2],[33.6,'us','Best. Tree. Ever.',2.4],[40.8,'de','Did the mountain blink?',2.4]],
 shake:[[15.3,14],[21.6,16],[31.8,12],[39.6,9],[41,9]],
 far(t){if(t>38.4){const a=E(38.6,39.6,t);push(1450,520);for(const d of [-1,1]){push(d*46,0,d*.18);alpha(a);const o=1-.9*((t%2.4)<.12);dot(0,0,24,'#8ff6ff',null,0,11*o);lite(0,0,150,'#4fe0ff',1);pop()}pop()}},
 behind(t){},
 back(t){pines([-1300,-1000,1040,1260]);
  if(t>9.4){const u=E(9.6,11.8,t),ty=mix(0,treeAt()+14,u),tx=mix(-600,0,u);if(t<12)balloons(tx-190,ty-60,1.3);bigTree(tx,ty,500,{tilt:TILT9(t)+.02*sin(t*9)*(t<21?1:0),dec:E(22,28,t),lit:E(30.4,32.2,t),star:t<27.4?0:t<31?1:2})}},
 mid(t){
  if(t>9.4&&t<12){const q=t-9.4;push(200*q,-3*RH-5-300*q*q,.1*q);gable(-150,150,0,112);pop();balloons(200*q,-3*RH-110-300*q*q,1)}
  if(t>3&&t<9.7){const x=mix(-1750,-1000,E(3,8.6,t));push(x,-96);bigTree(-60,0,500,{tilt:1.5,dec:0,lit:0,star:0});pop();for(const [i,n] of ['in','eg','th'].entries())drawBall(n,{x:x+520+i*64,y:0,k:t<8.8?'run':'act',act:'pull',d:1});for(const u of [60,300]){box(x+u-60,-22,150,12,'#8a5228',K,3,4);curve([x+u-80,-2,x+u+80,-2,x+u+100,-16],K,8);curve([x+u-80,-2,x+u+80,-2,x+u+100,-16],'#ffcf5a',4)}
   push(x+800,6,0,-1,1);stag(3,170,x,{gold:1});pop();wire(x+400,-60,x+760,-90,14,K,5);wire(x+400,-60,x+760,-90,14,'#e8c890',2.4)}
  if(t>10.4&&t<21.8){const a=TILT9(t)-PI/2,px=330*cos(a),py=treeAt()+14+330*sin(a),snap=t>15.2&&t<17;for(const x of snap?[]:[180,250,320])wire(px,py,x,-3*RH-44,t<17?10:4,K,5),wire(px,py,x,-3*RH-44,t<17?10:4,'#e8c890',2.4);if(snap)for(let i=0;i<3;i++)wire(200+i*50,-3*RH-40,120+i*30+40*sin(t*9+i),-3*RH-110-30*i,30,'#e8c890',3)
   if(t>17){push(460,-2*RH-20,0,-1,1);stag(3,150,0,{gold:1,lean:.12+.03*sin(t*9)});pop();wire(px,py,420,-2*RH-110,6,K,5);wire(px,py,420,-2*RH-110,6,'#e8c890',2.4)}}
  if(t>=21.8&&t<44){push(470,-2*RH-20,0,-1,1);stag(3,140,0,{gold:1,still:1});pop()}
  if(t>31.7&&t<34.4)for(let i=0;i<3;i++){const q=(t-31.8-i*.25)/1.9;if(q>0&&q<1){push(0,treeAt()-240);alpha(1-q);ring(0,0,1700*q,'#fff0b0',26*(1-q)+4,1300*q);pop();lite(0,-300,1500*q,'#ffd86a',.35*(1-q))}}},
 walls(){iceWall(-740,150,-1);gateDoor(740,0)},
 sfx:[[3.2,'neigh'],[9.6,'crank'],[13,'creak'],[15.2,'snap'],[15.8,'crash'],[18,'creak'],[21.6,'thud'],[22,'chime'],[30.4,'switch'],[31.8,'choir'],[39.4,'growl'],[41,'growl']]})
// ---------- 10 ----------
const FIRE=t=>({pack:E(4.6,8,t)*(1-E(26,29.4,t)),sort:E(8,11.4,t)*(1-E(26.6,30,t)),load:E(10,13.4,t)*(1-E(27,30.4,t))})
LV.push({num:'10',title:'FACTORY FIRE',L:10,dur:44,pal:'ember',news:['ng','sa'],join:{ng:5.4,sa:5.7},alarm:t=>t>4?1:0,
 cam:[[0,0,-420,.76],[3,0,-250,1.3],[5.4,0,-230,1.65],[8.6,-60,-230,1.4],[12.4,20,-80,1.25],[17,40,20,1.45],[20.6,20,-120,1.2],[24.4,0,-290,1.25],[27.4,0,-250,1.45],[31.4,0,-180,1.05],[37,0,-300,.86],[44,0,-420,.74]],
 build:{vaultL:12.6,vault:12.2,vaultR:13},vaultTurn:t=>4*E(13.6,16,t)-4*E(33.6,36,t),lights:t=>1-.7*E(3.6,4.2,t)+.7*E(32,34,t),
 power:(x,y)=>{const o=T>3.6&&T<32?.5+.3*(sin(T*27+x)>.2?1:0):1;return y<-RH*3?o*.6+.0:o},
 burnt:t=>{const f=E(6,12,t);return{pack:.9*f-.62*E(33,38,t),sort:.8*E(9,14,t)-.6*E(34,39,t),load:.8*E(11,15,t)-.6*E(34.6,39.6,t)}},
 crew:{ng:[[4.6,-1300,0,0],[5,-640,0,0],[8.4,'pack',110,0,2]],sa:[[4.8,-1360,0,0],[5.2,-700,0,'shovel'],[9.6,'workshop',90,'shovel'],[13.2,'vault',110,'crank',2],[17,'vault',226,'gift']],ca:[[-3,'hearth',60,'log'],[7,'hearth',150,'bucket',1],[9.4,'sort',150,'bucket',1],[12,'hearth',120,'bucket',1],[15,'sort',150,'bucket',1],[18,'hearth',120,'bucket',1],[21,'sort',150,'bucket',1],[30,'sort',120,'cheer']],se:[[-3,'hearth',100,'log'],[7,'workshop',60,'bucket',1],[9,'pack',50,'bucket',1],[12,'workshop',60,'bucket',1],[14.6,'pack',50,'bucket',1],[17.4,'workshop',60,'bucket',1],[20,'pack',50,'bucket',1],[30,'pack',50,'cheer']],pl:[[-3,'armory',60,'bucket'],[8,'load',30,'bucket',1],[11,'armory',60,'bucket',1],[14,'load',30,'bucket',1],[17,'armory',60,'bucket',1],[20,'load',30,'bucket',1],[30.4,'load',40,'cheer']],vn:[[-3,'pack',120,'giftf'],[5.4,'pack',230,'gift',1],[12.8,'pack',274,'gift',1],[30,'pack',240,'cheer'],[34,'vault',80,'cheer']],fr:[[-3,'pack',214,'giftf'],[5.2,'pack',262,'gift',1],[12.8,'load',20,'gift',1],[30,'load',100,'cheer'],[34,'vault',250,'cheer']],it:[[-3,'pack',60,'tray'],[5,'pack',30,'wave',1],[12.6,'pack',250,'gift',1],[30,'pack',150,'cheer']],th:[[-3,'sort',96,'gift'],[8.6,'bells',150,'wave',1],[22.4,'bells',150,'shovel',2],[30,'bells',150,'cheer']],in:[[-3,'decor',150,'star'],[8.8,'bells',90,'bell',1],[22.6,'bells',90,'shovel',2],[30,'bells',90,'cheer']],eg:[[-3,'decor',50,'lantern'],[9,'bells',220,'wave',1],[22.8,'bells',220,'shovel',2],[30,'bells',220,'cheer']]},
 guns:[{k:'candy',n:'kr',x:400,y:'r2',d:1},{k:'heat',n:'de',x:480,y:'r2',d:1},{k:'snow',n:'us',x:-400,y:'r-2',d:-1},{k:'rang',n:'au',x:550,y:'r2',d:1},{k:'bell',n:'ph',x:-500,y:'r-2',d:-1},{k:'heat',n:'jp',x:-220,y:'r-1',d:-1}],
 horde:[{d:-1,wall:-790,from:-8,to:43,gap:.26,mix:[0,2,1,7,3,5],h:150,rate:[[0,3],[8,2.2],[24,2.2],[32,3.6]],kill:.5},{d:1,wall:800,from:-8,to:43,gap:.27,mix:[0,1,2,7,3,0],hold:1,rate:[[0,3],[8,2.4],[32,3.6]],kill:.5}],
 show:[[13.2,'GIFT VAULT','fire can’t reach it here',[-360,0,720,136]]],
 warn:[[4.4,'TOO MANY LIGHTS!'],[8.2,'THE FACTORY IS BURNING!'],[24.4,'SNOW! DROP THE ROOF SNOW!',1],[30.4,'FIRE IS OUT!',1]],
 lines:[[3,'tr','That is a lot of plugs…',2],[6,'fr','SAVE THE PRESENTS!',2],[10.6,'ng','Hose! Move, move!',2],[14.2,'sa','Down here! It is safe!',2.4],[18.2,'vn','Slide! SLIDE!',1.8],[22.4,'th','There’s snow on the roof!',2.2],[31.4,'us','Is anything still smoking?',2.2],[35.2,'sa','Every gift is safe.',2.6],[39.8,'tr','I’ll use fewer plugs.',2.4]],
 shake:[[4.4,8],[8.2,8],[25.2,12]],
 back(t){pines([-1300,-1000,1040,1260]);bigTree(0,treeAt()+14,500,{lit:t>3.6&&t<32?(sin(t*23)>-.2?.8:.3):1,star:2})},
 mid(t){const f=FIRE(t);
  if(t>3.4&&t<6)for(let i=0;i<4;i++){const s=(t*2.2+i*.27)%1;sparkle(-110+i*74,-2*RH+16,s*.6,9,'#fff2a0',1.6);if(s<.2)lite(-110+i*74,-2*RH+16,60,'#fff2a0',.9)}
  for(const k in f){const r=PLAN.find(q=>q[2]===k),[x0,x1]=COL[r[0]],w=x1-x0,a=f[k];if(a<.02)continue;c.save();c.beginPath();c.rect(x0,-2*RH,w,RH);c.clip();const n=k==='pack'?6:4;for(let i=0;i<n;i++){const x=x0+w*(i+.5)/n,h=(56+52*rand(i+w))*a*(1+.12*sin(t*7+i));fire(x,F1Y+2,58*a+12,h,i*3+w)}for(let i=0;i<9;i++){const e=(t*.7+i/9)%1;puff(x0+w*rand(i*7),F1Y-50-70*e,40+50*e,i,.5*a*(1-e*.4),1)}c.restore();lite((x0+x1)/2,F1Y-50,w*.9,'#ff7a1e',.5*a)
   for(let i=0;i<5;i++){const e=(t*.35+i/5)%1;puff((k==='sort'?-370:k==='load'?370:-20)+(k==='sort'?-1:1)*50*e+20*sin(e*6+i),-2*RH-20-330*e*(k==='pack'?0:1),50+120*e,i,(k==='pack'?0:.5)*a*(1-e),1)}}
  if(t>8.8&&t<29.6){const tx=-30+40*sin(t*1.4)+(t>18?70:0);push(-150+110+24,F1Y-22);pop();const nx=COL[0][0]+110;stream(nx+26,F1Y-24,tx+130,F1Y-40,.1,'water');box(nx+10,F1Y-30,24,10,'#ffcf5a',K,2.4,2);curve([nx-6,F1Y-12,nx-60,F1Y-2,ladderX+4,F1Y-10,ladderX+4,-20,-180,-10,-300,-12],K,10);curve([nx-6,F1Y-12,nx-60,F1Y-2,ladderX+4,F1Y-10,ladderX+4,-20,-180,-10,-300,-12],'#e8263a',5.4)}
  // chute to the vault
  if(t>13.4&&t<30){const cx=112;for(const d of [-18,18]){line(cx+d,F1Y+4,cx+d,RH*.55,K,7);line(cx+d,F1Y+4,cx+d,RH*.55,'#ffcf5a',3.4)}for(let i=0;i<5;i++){const e=((t-13.4)*1.05+i/5)%1;gift(cx,mix(F1Y,RH-16,e*e),28,floor((t-13.4)*1.05+i/5)*3+i,e*5)}}
  // roof snow through the hatches
  if(t>24.8&&t<30.4)for(let i=0;i<70;i++){const q=(t-24.8-2.4*rand(i*3))/.55;if(q<0||q>2)continue;const x=-350+700*rand(i*7),y=min(F1Y+2,-2*RH+10+RH*q*q),r=15+13*rand(i);if(q<1.3)blob([x-r,y,x-r*.5,y-r,x+r*.6,y-r*.9,x+r,y,x,y+r*.5],'#fff','#9cc4e8',2.2);else puff(x,y-60*(q-1.3),46+60*(q-1.3),i,.7*(1-(q-1.3)/.7))}
  if(t>27)for(let i=0;i<3;i++){const [x0,x1]=COL[i-1];drift((x0+x1)/2,F1Y+5,(x1-x0)*.4,24*E(25.6,28,t)*(1-E(34,38,t)*.9),i)}
  if(t>28&&t<34)for(let i=0;i<10;i++){const e=(t*.5+i/10)%1;puff(-330+i*72,-1.3*RH-150*e,40+80*e,i,.5*(1-e)*(1-E(32,34,t)))}
  push(470,-2*RH-20,0,-1,1);stag(3,140,0,{gold:1,still:1});pop()},
 walls(){iceWall(-740,150,-1);gateDoor(740,0)},
 sfx:[[3.6,'zap'],[4.4,'poweroff'],[4.8,'fireup'],[8.2,'alarm'],[9.4,'water'],[13.4,'crank'],[16,'thud'],[24.9,'avalanche'],[27,'steam'],[30.4,'win'],[33.8,'switch']]})
