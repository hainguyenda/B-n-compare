// ---------- 7 ----------
const LAMP7=t=>[t<9.8?0:t<17.2?1:t<17.3?0:t<31?2:1,t<10.6?0:t<18.6?1:2]
const raftZ=(x,y,n,sd,a=0)=>{push(x,y+5*sin(T*2+sd),a+.04*sin(T*1.7+sd));for(let i=0;i<n;i++){push(-62+i*124/Math.max(1,n-1),-12);c.scale(-1,1);zed([0,1,2,5][(i+sd)%4],i+sd,112,T*40,{still:0});pop()}for(let i=0;i<6;i++)log(-104,-8+0,208,11);for(let i=0;i<7;i++){dot(-96+i*32,4,17,'#a8743e',K,4);dot(-96+i*32,4,9,'#e0b078')}line(-60,-12,-60,-160,K,9);line(-60,-12,-60,-160,'#c98a4e',5);poly([-58,-158,10+8*sin(T*3+sd),-140,-58,-108],'#5a4a5a',K,4);dot(-36,-134,9,'#e8e0d0');pop()}
const RAFT7=[[21,-1500,-420,23.6],[22,-1700,-560,25.4],[24.5,-1800,-450,28],[26,-1800,-640,29.6],[28,-1900,-430,32]]
LV.push({num:'7',title:'TWO PIERS',L:7,dur:43,pal:'lilac',news:['us','kr'],join:{us:8.2,kr:8.4},guns:guns(7),busy:['lowL','upL'],
 cam:[[0,60,-90,1.15],[3.2,120,-90,1.0],[6.4,280,-40,.95],[9,390,-10,1.25],[13.6,400,-10,1.3],[18.8,380,-60,1.15],[21.4,-420,-60,.9],[29,-380,-80,.9],[31.4,330,0,.95],[35.6,200,-120,.9],[38.4,240,-160,.85],[43,260,-190,.85]],
 build:{shed:6.4,low:6.8,up:7.2},lampsP:LAMP7,
 crew:team({us:[[8.1,'low',50,'wave',3,0,1,-1],[10,'low',74,'point',3,0,0,-1],[12.4,'low',44,'cheer',3],[15,'shed',150,0,3],[19,'shed',120,'crate']],kr:[[8.1,'low',110,'cheer',3,0,1,-1],[9.8,'lowL'],[14.4,'low',60,0,3],[15.2,'upL'],[20,'up',100,'cheer',3]],gb:[[-3,'walk',210,'tea'],[8.6,'up',30,'tea',0,0,0,-1],[15.4,'up',30,'cheer',3,0,0,1],[33,'up',60,'point',0,0,0,1]],it:[[-3,'med',150,0,3],[9,'up',70,'point',3,0,0,1],[12,'up',66,'cheer',3],[20,'med',60,0,0]],mx:[[-3,'med',100,'tea'],[36.4,'up',120,'scope',1,0,0,1]],eg:[[-3,'spy']],de:[[-3,'turb']]}),
 hide:(n,t)=>(n==='us'||n==='kr')&&t<8.1,
 horde:[{side:'R',from:-9,to:39,gap:.42,mix:[0,1,2,3,5],rate:[[4,1.2],[13,.9],[24,1.8]],kill:3.4},{side:'L',from:8,to:34,gap:.55,mix:[0,1,2,4],rate:[[21,1.6]],kill:20.5}],
 bossShots:[[21.8,31.6,.62,['mort']]],aim:t=>{const r=RAFT7.find(r=>t<r[3]+.2)||RAFT7[4];return[mix(r[1],r[2],sat((r[3]-r[0])/8+.2)),WL-30,60]},
 sweeps:[...RAFT7.map(r=>[r[3],r[2]-200,WLT[7],260,'boom',900]),[33,330,60,900,'wash',430]],ups:t=>({gate:E(32.6,33,t)*(1-E(37,37.5,t))}),
 show:[[9.4,'LOW PIER & HIGH PIER','one is for boats, one is for later',[292,-280,200,430]]],warn:[[20.6,'A WHOLE FLEET!',0,300]],
 lines:[[3,'th','More friends? More beds!',1.7],[8.8,'us','One pier down here...',1.6],[10.7,'it','...and one up HERE?',1.7],[12.7,'gb','Where do the boats land?',1.9],[14.9,'us','Trust me. For later.',1.8],[17.4,'kr','Red: somebody is below.',1.9],[19.5,'kr','Green: nobody left.',1.8],[23.8,'jp','Barrels! Bigger barrels!',1.8],[29.4,'eg','We sank a whole navy.',1.9],[34.4,'us','And WASH.',1.5],[37.2,'mx','That was a big cloud.',1.8],[39.6,'gb','Clouds do not flap.',2]],
 shake:[[7.7,12],[8.1,12],[8.5,14],...RAFT7.map(r=>[r[3],16]),[33.4,12],[38.4,10]],
 afloat(t){for(const [i,r] of RAFT7.entries()){if(t<r[0]||t>r[3])continue;const u=(t-r[0])/(r[3]-r[0]);raftZ(mix(r[1],r[2],u),WL,4,i)}},
 mid(t){for(const [i,r] of RAFT7.entries()){const q=t-r[3];if(q>-.1&&q<1.8){blast(r[2],WL-40,q,130,i*3);chips(r[3],r[2],WL-30,18,['#a8743e','#e0b078','#5a4a5a'],{v:460,w:80});splash(r[3]+.05,r[2],WL,2.4)}}
  flush(33,37,330,196,{to:660,arc:.8});if(t>36.8&&t<41){const u=(t-36.8)/3.4;push(0,0);alpha(.9);gulp(mix(1700,-1500,u),-640+60*sin(u*3),{d:-1,s:.85,open:0,pouch:.15});pop()}},
 front(t){if(t>37.2&&t<40.6){const u=(t-37.2)/3;push(mix(1300,-900,u),ROADY-60,0,1,.4);alpha(.34);blob([-460,0,-200,-160,0,-60,200,-160,460,0,120,60,-120,60],'#0a0620',null,0,.6);pop()}},
 sfx:[[6.4,'engine'],[7.7,'thud'],[8.1,'thud'],[8.5,'thud'],[9.8,'poweron'],[17.3,'bell'],[18.6,'bell'],[20.6,'horn'],[20.8,'drum'],...RAFT7.map(r=>[r[3],'mega']),[33,'rain'],[33.4,'splash'],[37.4,'chop'],[38.2,'chop'],[39,'chop'],[40.4,'eerie']]})
// ---------- 8 ----------
const TAKE8=['it','mx','kr','gb'],NEST=[1560,-560]
const G8=t=>[keyed([[0,1900],[3.4,1500],[6.2,830],[7,800],[14.6,800],[16.6,980],[19,620],[21,-240],[24,-760],[26.4,-200],[28.4,820],[29.2,900],[32,1500],[60,1560]],t,1),keyed([[0,-900],[3.4,-560],[6.2,60],[7,38],[14.6,38],[16.6,-520],[19,-700],[21,-640],[24,-560],[26.4,-640],[28.4,-560],[29.2,-600],[32,-590],[60,-596]],t,1)]
const scoop=t=>E(9.2,9.75,t)*(1-E(10.2,11.4,t))
LV.push({num:'8',title:'BIG GULP',L:8,dur:48,pal:'squall',news:['se','pl'],join:{se:5.6,pl:5.8},guns:guns(8),busy:['lowL','upL'],away:[],
 boss:{name:'BIG GULP',hp:[[2.6,1],[8,.94],[47,.94]]},
 cam:[[0,300,-120,.9],[2.8,760,-260,.8],[6.4,560,-60,.95],[9.8,500,30,1.1],[12.6,560,-30,1.0],[16,600,-260,.8],[20.4,60,-330,.78],[24,-160,-300,.78],[27.6,380,-330,.78],[31,700,-360,.8],[34,60,-110,1.0],[38.6,100,-120,1.1],[41,980,-380,.8],[43.3,1400,-520,1.1],[48,1400,-520,1.15]],
 lampsP:t=>[t<9.7?1:t<10.4?2:t<14.5?1:2,1],
 crew:team({it:[[-3,'low',30,'crate',0,0,0,1]],mx:[[-3,'low',66,'tea',3,0,0,1]],kr:[[-3,'low',104,'scope',0,0,0,1],[6.8,'low',104,'scared',1,0,0,1]],gb:[[-3,'shed',150,'tea',0,0,0,1],[7.8,'low',14,'point',1,0,0,1]],us:[[-3,'shed',100,'log'],[10.4,'low',30,0,1,0,0,1],[11.6,'low',60,'point',1,0,0,1],[14,'up',60,'point',1,0,0,1]],
   se:[[5.5,-400,WLT[8]-12,0,3,0,1],[5.6,'gate',40,'wave',3],[8,'med',90,'tray'],[12,'med',150,0,1]],pl:[[5.5,-330,WLT[8]-12,0,3,0,1],[5.62,'hut',30,'cheer',3],[8,'mach',40,'crate'],[13,'walk',220,0,1]],eg:[[-3,'spy'],[13,'walk',120,'point',1,0,0,1]],th:[[-3,'gateW']],de:[[-3,'turb']]},
  [20.8,'us eg de tr in pl','walk',262,-40,'pull',2,1],[29.4,'us eg de tr in pl','walk',262,-40,'lie',1,1],[31.4,'us eg de tr in pl','walk',262,-40,0,1,1],[36.4,'pl','med',60,0,'crate',1,0],[36.2,'us','up',60,0,'scope',1,1],[36.5,'de','mach',110,0,'wrench',0,1]),
 hide:(n,t)=>(n==='se'||n==='pl')&&t<5.5||TAKE8.includes(n)&&t>9.82,
 horde:[{side:'R',from:-9,to:44,gap:.5,mix:[0,1,2,3],stay:[640,33],rate:[[3,.8],[8,.2],[33,2.2]],kill:3},{side:'L',from:-6,to:44,gap:.6,mix:[0,1,4],rate:[[3,.9],[20,.6],[33,1.6]],kill:3}],
 bossShots:[[4.4,7.6,.42,['harp','flak']]],aim:t=>{const g=G8(t);return[g[0],g[1],110]},
 warn:[[9.9,'IT SWALLOWED THEM!',0,300],[17,'STOP SHOOTING!',0,300]],
 lines:[[2.8,'mx','Nice day for the low pier.',1.8],[5.2,'se','We brought bandages!',1.7],[7.1,'kr','That is a very big bird.',1.6],[8.7,'gb','KOREA! RUN!',.9],[11.4,'us','It ate FOUR of us!',1.8],[14,'eg','Shoot it!',1.2],[15.6,'us','NO! They are IN there!',1.9],[21.4,'pl','We have its leg! PULL!',2],[27.4,'de','Too... strong...',1.6],[32.6,'in','Eleven. We are eleven.',2.2],[37,'eg','We will get them back.',2.1]],
 alarm:t=>E(9.8,10.1,t)*(1-E(16,17,t)),shake:[[7,16],[9.75,24],[16,8],[29.2,14],[21.2,8]],
 spots:Object.fromEntries(TAKE8.map((n,i)=>[n,t=>{if(t<9.82)return null;const g=G8(t);return[g[0]-300,g[1]-60]}])),
 back(t){},
 mid(t){const [x,y]=G8(t),land=t>6.6&&t<14.8,d=t<20?-1:t<25?-1:1,k=scoop(t),full=t>9.8;const nest=t>31.4
  // the dead tree with the nest
  {const [a,b]=NEST;for(const [q,w] of [[K,70],['#6a5648',56]])curve([a-20,bedAt(a),a+16,b+330,a-6,b+130],q,w);for(const [u,v] of [[-190,40],[180,20],[120,-40]])for(const [q,w] of [[K,32],['#6a5648',20]])curve([a,b+260,a+u*.5,b+190,a+u,b+130+v],q,w)}
  if(t<9)skiff(t<5.5?arrive(t,0,5.2,-1400,-360):-360-700*E(6,9,t)**1.5,WL,{crew:t<5.5?[['se',-40,'wave',3,1],['pl',30,'point',3,1]]:[]});
  const head=land?[mix(150,196,k),mix(-150,8,k)]:nest?[150,-150]:undefined;gulp(x,y,{d:nest?-1:d,fan:sin(t*6.4),fold:max(E(6.5,7.1,t)*(1-E(14.4,15,t)),E(31,31.7,t)),feet:land?[[-40,ROADY+30-y],[14,ROADY+36-y]]:nest?[[-50,112],[0,112]]:t>20.6&&t<29.2?[[-70+10*sin(t*9),170],[-10,140]]:null,head,ha:land?.06+.1*k:nest?.12:.08+.05*sin(t*3),open:k>.05?.25+.45*k:t<9?.12:.04,pouch:full?.72+.05*sin(t*5):.12,
   inside:full?(a,b)=>{ARMK='·p';TAKE8.forEach((n,i)=>{const u=a-70+i*46+8*sin(t*3+i),v=b-6-14*(i%2)+9*sin(t*5+i*2);push(u,v,.4*sin(t*4+i));crewBall(n,{x:0,y:24,k:'act',act:'scared',mood:1,d:i%2?1:-1,t0:undefined},{r:26});pop()});ARMK=''}:null})
  if(nest){const [a,b]=NEST;for(let j=0;j<3;j++)for(let i=0;i<9;i++){const u=a-190+i*46+(j%2)*20,v=b+98+j*17;line(u-34,v+8*(i%2?1:-1),u+34,v-8*(i%2?1:-1),K,15);line(u-34,v+8*(i%2?1:-1),u+34,v-8*(i%2?1:-1),i%3?'#a8835a':'#c9a470',9)}}
  if(t>20.6&&t<29.2){const [fx,fy]=[x+(d>0?1:-1)*(-10),y+150],P=S.spot('us'),u=sat((t-20.6)/.5);const X=mix(P.x+30,fx,u),Y=mix(P.y-24,fy,u);ropeTo(P.x+26,P.y-22,X,Y,u<1?-30:14*sin(t*13),8)}else if(t>=29.2&&t<30.4){const q=t-29.2,P=S.spot('us');ropeTo(P.x+20,P.y-10,P.x+220-60*q,P.y-120+300*q*q,50,8);const g=G8(t);ropeTo(g[0]-10,g[1]+150,g[0]-90,g[1]+330,20*sin(t*9),8)}
  splash(9.72,430,WR-30,2);for(let i=0;i<4;i++)dust(9.7,380+i*30,RH,1,5)},
 over(t){plate(t,12.2,16.2,'4 FRIENDS SWALLOWED',960,960,['#a83a3a','#5a1a24']);plate(t,43.6,47.4,'STILL IN THERE. STILL TALKING.',960,960,['#c9762e','#6a3018'])},
 sfx:[[2.6,'roar'],[3.6,'chop'],[4.4,'chop'],[5.2,'chop'],[7,'thud'],[9.3,'whoosh'],[9.75,'mega'],[10,'splash'],[15,'chop'],[15.8,'chop'],[20.6,'rocket'],[21.2,'winch'],[24,'winch'],[27,'creak'],[29.2,'n_snap'],[31.6,'thud'],[41,'eerie'],[44,'n_heart'],[45.4,'n_heart']]})
// ---------- 9 ----------
const G9=t=>[keyed([[0,1560],[12.4,1560],[14,1300],[16.8,946],[17.4,930],[30.4,930],[32,700],[35,-560],[37,-760],[46,-1500]],t,1),keyed([[0,-596],[12.4,-596],[14,-760],[16.8,-160],[17.4,-196],[30.4,-196],[32,-520],[35,-330],[37,-150],[46,-130]],t,1)]
const SPIT=[24.6,25.4,26.2,27],spitP=(i,t)=>{const u=sat((t-SPIT[i])/.95);return[mix(640,402,u),mix(-190,-RH-16,u)-300*u*(1-u)*2,u]}
const pouchView=t=>{push();const g=c.createRadialGradient(960,600,60,960,560,1100);g.addColorStop(0,'#ffc46a');g.addColorStop(.45,'#ee7030');g.addColorStop(1,'#5a1428');c.fillStyle=g;c.fillRect(0,0,1920,1080);for(let i=0;i<11;i++){const x=i*200-60;curve([x,-20,x+60*sin(i)+20*sin(t*2+i),300,x*.8+190,760,x*.7+260,1110],'#8a2a2a77',26);curve([x+12,-20,x+72*sin(i)+20*sin(t*2+i),300,x*.8+202,760,x*.7+272,1110],'#ffb06a44',8)}
 blob([-60,-60,-60,150,300,110,700,170,1100,120,1500,180,1980,130,1980,-60],'#5a1428',K,12,.5);for(let i=0;i<13;i++)poly([i*150+20,110+20*(i%2),i*150+110,110+20*(i%2),i*150+64,230+30*(i%2)],'#fff3d8',K,7);
 const w=[];for(let i=0;i<=24;i++)w.push(i*84-40,900+16*sin(t*2+i*.7));poly([-40,1120,...w,1980,1120],'#c9e07acc',K,9);curve(w,'#f4ffc0',8);for(let i=0;i<9;i++)bub(120+i*210,930-60*((t*.5+i*.3)%1),12+6*(i%3));fish(300+120*sin(t*.6),960,4.6,'#ff8a5a',cos(t*.6)>0?1:-1,1);fish(1520+90*sin(t*.7+2),1000,4,'#6ab8e8',cos(t*.7+2)>0?1:-1,3);pop()}
LV.push({num:'9',title:'GIVE THEM BACK!',L:9,dur:46,pal:'gold',news:['br','vn'],join:{br:7.4,vn:7.6},guns:guns(9).map(g=>g.k==='mort'?g:g),busy:['lowL','upL'],
 boss:{name:'BIG GULP',hp:[[12.8,.94],[20.4,.94],[21,.7],[27,.5],[31,.44],[36.8,0]]},
 cam:[[0,960,540,1],[5.6,120,-120,1.1],[8.8,60,-150,1.15],[12.6,900,-420,.75],[15.6,620,-280,.85],[19.6,600,-220,.95],[24.2,590,-190,1.08],[28.6,440,-170,1.25],[31,320,-240,.9],[34,-160,-260,.8],[37.6,-420,-150,.85],[41,200,-140,.95],[46,420,-60,1.0]],
 inner:t=>t<5.6,insideView(t){ARMK='·in';pouchView(t);lite(960,650,420,'#ffe27a',.7);[['it',520,0,3],['mx',800,'lantern',3],['kr',1120,'phone',0],['gb',1400,'tea',0]].forEach(([n,x,a,m],i)=>{push(x,905+12*sin(t*2+i*1.4),.05*sin(t*1.7+i));crewBall(n,{x:0,y:0,k:'act',act:a,mood:m,d:i<2?1:-1,t0:undefined},{r:84});pop()});ARMK=''},
 build:{radio:8.4},lampsP:t=>[2,1],
 crew:team({br:[[7.3,-420,WLT[9]-12,0,3,0,1],[7.4,'walk',130,'cheer',3],[10.6,'radio',60,0,3],[13,'walk',240,'bucket']],vn:[[7.3,-350,WLT[9]-12,'pot',3,0,1],[7.42,'walk',180,'pot',3],[14,204,-2*RH-18,'pot',2,0,0,1],[19,204,-2*RH-18,'point',2,0,0,1],[31,'med',60,'cheer',3]],se:[[-3,'med',150,0,1],[17.6,'up',40,'hold2',1,0,0,1],[31,'med',130,0,3]],pl:[[-3,'med',90,'crate',1],[17.4,'up',142,'hold2',1,0,0,-1],[31,'med',170,'tea',3]],us:[[-3,'walk',262,0,1],[8.2,'walk',262,'point',2],[10.4,'radioD'],[18,'up',10,'point',2,0,0,1],[30,'up',30,'cheer',3]],
  it:[[25.55,'up',96,'cheer',3,0,1,-1],[26.1,'med',160,'cheer',3]],mx:[[26.35,'up',96,'cheer',3,0,1,-1],[26.9,'med',110,'cheer',3]],kr:[[27.15,'up',96,'cheer',3,0,1,-1],[27.7,'med',60,'cheer',3]],gb:[[27.95,'up',96,'cheer',3,0,1,-1],[29.4,'up',86,'tea',3,0,0,-1]],eg:[[-3,'spy'],[8,'walk',130,0,1],[28.6,'walk',250,'cheer',3]]}),
 hide:(n,t)=>(n==='br'||n==='vn')&&t<7.3||TAKE8.includes(n)&&t<SPIT[TAKE8.indexOf(n)]+.95,
 horde:[{side:'R',from:5,to:43,gap:.5,mix:[0,1,2,3],stay:[660,31],rate:[[7,.9],[16,.4],[31,2.2]],kill:7},{side:'L',from:4,to:43,gap:.6,mix:[0,1,4],rate:[[7,1],[31,1.5]],kill:7}],
 bossShots:[[31.4,36.6,.3,['flak','harp','mort']]],aim:t=>{const g=G9(t);return[g[0],g[1],110]},
 sweeps:[[36.9,-760,-60,500,'boom',800]],
 show:[[10.2,'RADIO ROOM','can you hear the beak?',[-76,-430,196,170]]],warn:[[20.9,'EXTRA HOT!',1,300]],
 lines:[[.8,'mx','It smells like fish in here.',1.7],[2.7,'gb','WE are the fish.',1.5],[4.2,'kr','Wait. I have signal!',1.3],[8,'vn','We heard. We cooked.',1.8],[11,'us','Korea says: feed the bird.',1.9],[13.6,'br','Lunch time, big guy!',1.7],[18.2,'vn','One bowl. All the chilli.',2],[22.4,'us','Three... two...',1.4],[29,'gb','That was undignified.',1.9],[31.8,'us','NOW you may shoot!',1.8],[37.8,'eg','It is going for a drink.',1.9],[41.4,'vn','Seventeen. Everybody eats.',2.3]],
 shake:[[9.7,12],[17.2,18],[21,10],...SPIT.map(q=>[q,14]),[36.9,26]],
 spots:Object.fromEntries(TAKE8.map((n,i)=>[n,t=>t<5.6?[[520,800,1120,1400][i],905,150]:t<SPIT[i]?[1200,-500]:t<SPIT[i]+.95?spitP(i,t):null])),
 mid(t){if(t<5.6)return;const [x,y]=G9(t),nest=t<12.4,land=t>17&&t<30.6,hot=E(21,21.8,t)*(1-E(31,37,t)),spit=SPIT.reduce((m,q)=>max(m,E(q-.22,q,t)*(1-E(q+.1,q+.4,t))),0),n=SPIT.filter(q=>t>q).length,eat=E(18.4,19,t)*(1-E(20.7,21,t)),dead=E(36.9,38,t);
  {const [a,b]=NEST;for(const [q,w] of [[K,70],['#6a5648',56]])curve([a-20,bedAt(a),a+16,b+330,a-6,b+130],q,w);for(const [u,v] of [[-190,40],[180,20],[120,-40]])for(const [q,w] of [[K,32],['#6a5648',20]])curve([a,b+260,a+u*.5,b+190,a+u,b+130+v],q,w)}
  if(land){for(const [u,v] of [[956,30]]){for(const [q,w] of [[K,46],['#6a5648',32]])curve([u-34,ROADY+2,u-20,60,u-10,-56],q,w)}}
  gulp(x,y+(land?6*sin(t*22)*hot:0),{d:t<31.4?-1:-1,fan:mix(sin(t*7),-.6,E(36.9,37.6,t)),fold:max(1-E(12.3,12.9,t),E(16.7,17.3,t)*(1-E(30.3,30.9,t)),E(37.6,38.6,t)),feet:land||nest?[[-40,118],[10,118]]:null,a:dead*.5,head:land?[mix(170,216,max(eat,spit)),mix(-130,-60,max(eat,spit))-26*sin(t*20)*hot*(t<24.4?1:.2)]:[170,-140],ha:land?.05+.22*eat-.32*(t>23.4&&t<24.4?1:0)*sin((t-23.4)*PI)+.1*spit:dead?.3:.06,open:max(eat*.9,spit*.9,t>31.4&&t<36?.5:.06),pouch:max(.12,.72-.15*n)*(1-dead*.6),
   inside:n<4&&t<27?(a,b)=>{ARMK='·p';TAKE8.forEach((q,i)=>{if(i<n)return;const u=a-70+i*46+8*sin(t*3+i),v=b-6-14*(i%2)+9*sin(t*5+i*2);push(u,v,.4*sin(t*4+i));crewBall(q,{x:0,y:24,k:'act',act:'scared',mood:1,d:1,t0:undefined},{r:26});pop()});ARMK=''}:null})
  if(hot>.05&&t<37){const hx=x-(land?200:150),hy=y-190;for(let i=0;i<6;i++){const e=(t*1.6+i/6)%1;puff(hx+30*(i%3-1),hy-40-170*e,40+80*e,i,.6*(1-e)*hot)}lite(hx,hy+60,170,'#ff4a2a',.6*hot);if(t>31.4&&t<36.4)for(let i=0;i<14;i++){const e=(t*2.4+i/14)%1;lite(hx-120-420*e,hy+60+120*e*(rand(i)-.2),50+110*e,i%2?'#ff7a1e':'#ffd24a',.9*(1-e))}}
  if(nest){const [a,b]=NEST;for(let j=0;j<3;j++)for(let i=0;i<9;i++){const u=a-190+i*46+(j%2)*20,v=b+98+j*17;line(u-34,v+8*(i%2?1:-1),u+34,v-8*(i%2?1:-1),K,15);line(u-34,v+8*(i%2?1:-1),u+34,v-8*(i%2?1:-1),i%3?'#a8835a':'#c9a470',9)}}
  // the hot bowl
  if(t>19.6&&t<20.72){const u=(t-19.6)/1.1,X=mix(204,640,u),Y=mix(-2*RH-70,-170,u)-620*u*(1-u);push(X,Y,u*6);blob([-34,-10,-26,22,26,22,34,-10],vert(-10,32,'#f4f8ff','#a9b6cc'),K,5,.3);dot(0,-10,34,'#ff4a2a',K,4,9);pop();for(let i=0;i<5;i++){const e=max(0,u-i*.04);puff(mix(204,640,e),mix(-2*RH-70,-170,e)-620*e*(1-e),30+6*i,i,.5)}}
  if(t>20.7&&t<21.4)sparkle(650,-190,t-20.7,16,'#ff7a1e',2)
  // the blanket and the four coming home
  if(t>18.4&&t<29.6){const dip=SPIT.reduce((m,q)=>max(m,E(q+.85,q+.98,t)*(1-E(q+.98,q+1.3,t))),0);const Y=-RH-46,P=[366,Y,384,Y+13+14*dip,400,Y+17+26*dip,416,Y+13+14*dip,434,Y];curve(P,K,20);curve(P,'#ff7a9a',13);curve(P.map((v,i)=>i%2?v-3:v),'#ffffffaa',3)}
  TAKE8.forEach((q,i)=>{if(t<SPIT[i]||t>=SPIT[i]+.95)return;const [a,b,u]=spitP(i,t);push(a,b-20,u*TAU*1.5);ARMK='·x';crewBall(q,{x:0,y:22,k:'act',act:'cheer',mood:1,d:1,t0:undefined},{r:23});ARMK='';pop();for(let j=0;j<5;j++)dot(a+16*sin(j*3)+14*j,b-20+12*cos(j*5),7-j,'#e8f4a0',K,1.6)})
  splash(36.9,-760,WL,4);if(t>36.9&&t<41)for(let i=0;i<9;i++){const e=(t*.7+i/9)%1;puff(-760-60*(t-37)+90*(rand(i)-.5),WL-60-300*e,60+130*e,i,.6*(1-e))}
  if(t>5.6&&t<11){skiff(t<7.3?arrive(t,5.6,7.2,-900,-380):-380-700*E(8,11,t)**1.5,WL,{crew:t<7.3?[['br',-40,'cheer',3,1],['vn',30,'pot',3,1]]:[]})}},
 over(t){const n=SPIT.filter(q=>t>q+.95).length;plate(t,24.4,30.8,`BACK HOME  ${n} / 4`,960,960,n===4?['#35a86a','#17603f']:undefined)},
 sfx:[[.6,'n_heart'],[2,'n_heart'],[4,'zip'],[8.4,'engine'],[9.7,'thud'],[13,'chop'],[13.8,'chop'],[15,'chop'],[17.2,'thud'],[19.6,'rocket'],[20.8,'chop2'],[21.2,'steam'],[22.4,'steam'],...SPIT.map(q=>[q,'pfft']),...SPIT.map(q=>[q+.95,'bell']),[28.6,'win'],[31.4,'roar'],[32.6,'fire'],[34.4,'fire'],[36.9,'mega'],[37.2,'steam'],[43.6,'thunder']]})
