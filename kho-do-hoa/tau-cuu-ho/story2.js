// ---------- 4 · STUMPKIN ----------
const stumpX=t=>{const tail=at('kitch',-120,0)[0];return t<11?mix(tail-900,tail-190,E(2,10.4,t)):t<34?tail-190+(t>19&&t<25?-120*sin((t-19)/6*PI):0):tail-184-34*E(34,36.6,t)}
const stumpHold=t=>E(10.6,11.2,t)*(1-E(16.6,17.2,t))+E(24.8,25.4,t)*(1-E(36.5,36.6,t))
LV.push({num:'4',title:'STUMPKIN',L:4,dur:50,pal:'rust',scene:'wood',news:['it','fr'],join:{it:4,fr:4.3},xfire:[15.45,18.05,19.65,21.05,22.45,23.65].map(t=>[t,'f0']),boss:{name:'STUMPKIN',hp:[[3.4,1],[16,1],[24,.94],[30.6,.86],[33.6,.5],[36.6,.18],[38.2,0]]},
 v:[[-4,420],[9.6,360],[11.4,210],[17,330],[24.6,400],[26,170],[30,120],[36.5,110],[38.4,470],[50,430]],
 cam:[[0,-260,-130,1.3],[3,-1100,-190,1.05],[8.8,-820,-190,1.05],[12.4,-760,-150,1.35],[16,-900,-180,1.3],[20,-800,-170,1.15],[25.4,-860,-150,1.45],[30,-860,-140,1.5],[34,-960,-170,1.15],[37.4,-1000,-190,1.0],[40,-700,-160,1.2],[41.6,-480,-130,1.75],[50,-440,-125,1.95]],
 pst:t=>({kitch:{dx:roll(t,1,9.4,-1300)+8*sin(t*17)*stumpHold(t),loose:t<9.4,rot:-.05*stumpHold(t)}}),
 crew:{us:[[-3,'drive'],[11.4,'drive',0,1],[37,'drive',0,3]],in:[[-3,'stoke'],[38,['hosp',-90],'cheer',3,-1],[41,['kitch',-40],'tray',3,1]],ca:[[-3,['cart2',-30],'point',1,-1],[5,['^hosp',30],'wave',3,-1],[11.4,['^hosp',-20],'scared',1,-1],[20,['^kitch',86],'cheer',3,-1],[26,['^kitch',80],'scared',1,-1],[38.4,['kitch',-86],'tea',3,1]],de:[[-3,'bed',0,0],[25.4,['hosp',-80],'scared',1,-1],[38,['hosp',0],'cheer',3,-1]],jp:[[-3,'cabin'],[30,['^kitch',-20],0,2,-1],[37.6,['^kitch',-88],'cheer',3,-1],[41,['kitch',8],'tea',3,1]],
  it:[[-3,['kitch',30],'scared',1,-1],[9.6,'stove'],[25.4,['kitch',-20],'point',2,-1],[28,['kitch',-70],'push',2,-1],[31,['kitch',-70],'cheer',2,-1],[38.6,'stove']],fr:[[-3,['^kitch',0],'wave',1,1],[6,['^kitch',40],'scared',1,-1],[12.4,'f0',0,2],[37.6,'f0',0,3],[44,['^kitch',30],'tea',3,1]]},
 fight:[[36.55,'bonk','kitch',-118,-1,'jp',{prop:1,hy:-158,fb:-58,w:'mallet',hits:[33.8,34.5,35.2,35.9,36.55],close:1.5,cy:40,lead:1.5,tail:.35}],[44,'bonk','kitch',24,-1,['jp','ca'],{k:1,close:2.1,rest:1.1}]],
 horde:[{from:38.6,to:47,gap:.8,mix:[0,1,2,4],on:['kitch'],orb:1,v:330,far:800}],
 show:[[13.6,'PANCAKE FLIPPER','breakfast, very fast',[-840,-270,120,90]]],warn:[[10.9,'IT HAS THE KITCHEN!',0,890],[25.1,'IT WANTS SECONDS!',0,890]],
 lines:[[3.6,'fr','A TREE is chasing us!',1.8],[6.6,'it','Do not let it in my kitchen!',1.9],[12.6,'fr','Hungry? Then EAT!',1.6],[17.4,'fr','Oh no. He likes it.',1.7],[20.8,'ca','That is his ninth pancake.',1.9],[28,'it','Syrup. ALL of the syrup!',2],[33,'jp','Let! Go! Of! The! Train!',2.1],[39.4,'it','Now. Who is hungry?',1.7],[42.4,'in','Nine for me, please.',1.7],[46.2,'us','Folks? The fire is going out.',2]],
 shake:[[9.4,10],[11,14],[13,6],[25.2,16],[27.4,8],[36.6,20],[38,14]],
 back(t){if(t<2||t>39)return;const x=stumpX(t),y=gy(x),h=stumpHold(t),ow=t<36.5?[33.8,34.5,35.2,35.9].reduce((a,k)=>a+(t>k?exp(-7*(t-k))*(1-exp(-60*(t-k))):0),0):0,e=[at('kitch',-118-46*ow,-150-34*ow),at('kitch',-118,-70)],s=.86,off=t>36.6?t-36.6:0,mk=(p,dx,dy)=>[mix(dx,(p[0]-x)/s,h),mix(dy,(p[1]-y)/s,h)];const eat=t>16&&t<25,stick=E(30.4,33,t);
  const o={s,ph:t*mix(2.3,.7,stick),jaw:eat?abs(sin(t*7))*.8:h>.5?.35+.3*sin(t*9):.45+.3*sin(t*3),a:[mk(e[1],120,-80+20*sin(t*5)),mk(e[0],210,-240+24*sin(t*4))],sticky:stick,look:[.9,-.1],hurt:off||ow>.2?1:0,rot:-.05*ow};
  if(!off){// syrup threads between its roots and the rails
   if(stick>0)for(let i=0;i<9;i++){const u=x-120+i*30,l=40+50*rand(i);line(u,gy(u)+4,u+10*sin(t*6+i),gy(u)-l*abs(sin(t*3+i)),'#c8641e',9);line(u,gy(u)+4,u+10*sin(t*6+i),gy(u)-l*abs(sin(t*3+i)),'#ffb04a',3)}stumpkin(x,y,o)}
  else if(off<1.9){stumpkin(x-(SPD*.8+260)*off,min(y,y-420*off+620*off*off),{...o,rot:-off*5.4,still:1,s:s*(1-.12*off),up:0})}
  dust(36.6,x,y,8,1.6,200);dust(38,x-900,y,8,1.6,300)},
 mid(t){// pancakes that go straight into its mouth
  for(const k of [16,18.6,20.2,21.6,23,24.2]){const u=(t-k+.55)/.55;if(u<0||u>1)continue;const a=stAt('f0'),x=stumpX(k)+50,y=gy(x)-130;push(mix(a[0]-40,x,u),mix(a[1]-60,y,u)-120*sin(u*PI),t*13);dot(0,0,24,'#f0b04a',K,4,11);dot(-3,-3,12,'#ffd88a',null,0,5);pop()}
  for(const k of [16,18.6,20.2,21.6,23,24.2])bits(k,stumpX(k)+60,gy(stumpX(k))-130,7,['#f0b04a','#ffd88a'],{v:200,drag:160});tooth(16.1,stumpX(t),-420,'YUM?');tooth(21.7,stumpX(t),-420,'YUM!');
  // the syrup barrel empties over the rails
  if(t>28.2&&t<35){const p=at('kitch',-92,-66),q=E(28.6,29.2,t)*(1-E(33.6,34.4,t));push(p[0],p[1]-14,-1.35*E(28.2,28.8,t));box(-24,-30,48,56,hor(-24,48,'#c87f48','#8a4c28'),K,5,8);box(-26,-20,52,7,'#4a4a5a',K,2);box(-26,10,52,7,'#4a4a5a',K,2);pop();if(q>0)curve([p[0]-34,p[1]-10,p[0]-66,p[1]+16,p[0]-70-SPD*.08,gy(p[0])+6],K,30*q),curve([p[0]-34,p[1]-10,p[0]-66,p[1]+16,p[0]-70-SPD*.08,gy(p[0])+6],'#d87a24',21*q),curve([p[0]-36,p[1]-13,p[0]-60,p[1]+8,p[0]-68-SPD*.08,gy(p[0])],'#ffb85a',6*q);
   const l=(DISTat(t)-DISTat(max(28.8,0)));for(let i=0;i<10;i++){const x=p[0]-80-l*i/10;if(x<cam.x-1300)break;dot(x,gy(x)+7,34+14*rand(i),'#c8641e',K,3,9);dot(x-6,gy(x)+4,16,'#ffb04a',null,0,3)}}
  if(t>33.6&&t<36.6&&sin(t*13)>.7){const p=at('kitch',-124,-150);star(p[0],p[1]-20,16,t)}sparks(36.6,...at('kitch',-120,-120),14)},
 sfx:[[2.4,'roar'],[5,'thud'],[6.4,'thud'],[7.8,'thud'],[9.4,'crash'],[10.9,'grind'],[12,'creak'],[16.1,'drip'],[18.7,'drip'],[20.3,'drip'],[21.7,'drip'],[23.1,'drip'],[25.1,'roar'],[27.4,'creak'],[28.7,'splash'],[31,'pfft'],[33.8,'hammer'],[34.5,'hammer'],[35.2,'hammer'],[35.9,'hammer'],[36.6,'n_snap'],[37,'roar2'],[38.2,'boom'],[39,'win'],[47.6,'pfft']]})
// ---------- 5 ----------
const runner=(t)=>{const p=at('store',-150,0);return[p[0],gy(p[0])+8]}
LV.push({num:'5',title:'RUNNING ON EMPTY',L:5,dur:40,pal:'gold',scene:'mill',news:['pl','ph'],join:{pl:8.4,ph:8.7},v:[[-4,300],[2,260],[7.6,24],[12.2,30],[14,150],[21,170],[24,560],[40,520]],fire:t=>1-E(2.6,4.4,t)+E(20.8,21.6,t),
 cam:[[0,-60,-140,1.7],[4,-20,-120,2.4],[7,-420,-140,1.25],[9.6,-900,-140,1.35],[13.4,-700,-150,1.2],[16.6,-420,-125,1.6],[20.4,-60,-120,2.1],[23,-300,-150,1.2],[27,60,-140,1.45],[33,80,-150,1.3],[37,-420,-160,1.1],[40,-420,-160,1.05]],
 pst:t=>({store:{dx:roll(t,6,13.2,-1700),loose:t<13.2,nocart:t<34?1:0},loco:{nocow:t<26.6}}),
 crew:{us:[[-3,'drive'],[4.4,'drive',0,1],[21,'drive',0,3]],in:[[-3,'stoke',0,0],[3.4,['loco',-92],0,1,1],[7.6,['loco',-92],'reachout',1,-1],[21.6,'stoke',0,3]],ca:[[-3,['^hosp',0],'wave',3,1],[4.6,['^hosp',-40],'point',1,-1],[14,['hosp',88],'reachout',0,-1],[22,['^hosp',40],'cheer',3,1],[30,['^hosp',40],'cheer',3,1]],
  de:[[-3,'bed'],[13.6,['hosp',10],'reachout',0,-1],[22,'bed',0,3]],jp:[[-3,'cabin'],[13.4,['hosp',-76],'reachout',0,-1],[22,'cabin',0,3]],it:[[-3,'stove'],[13.2,['kitch',44],'reachout',0,-1],[22,'stove',0,3]],fr:[[-3,'f1'],[13,['kitch',-50],'reachout',0,-1],[22,'f0',0,3]],
  pl:[[-3,runner,'push',2,1,{ns:0}],[13.8,['store',-30],'log',2,1],[21.6,['store',-20],'cheer',3,1],[26,'shelf']],ph:[[-3,['store',10],'wave',3,1],[9,['store',-70],'scared',1,-1],[13,['store',60],'reachout',3,1],[21.6,'chest',0,3]]},
 horde:[{from:1.5,to:8,gap:.7,mix:[0,1,2],on:['hosp','kitch'],orb:.75,hold:5,v:230,far:800,stop:21.4},{from:3,to:18,gap:.55,mix:[0,1,2,4,3],lane:0,on:['store'],orb:.5,hold:8,v:190,far:760,stop:21.4,spr:1.4},{from:23.4,to:33.4,gap:.36,way:'ahead',mix:[0,1,0,2,3],far:1500}],
 fight:[[37,'bonk','store',18,-1,['ph','pl'],{k:2,two:1,close:2,lead:2.3}]],
 show:[[14.2,'STORE CAR','wood, apples, one spare hat',[-870,-200,240,170]],[27,'COWCATCHER','not for cows',[110,-60,80,70]]],warn:[[4.2,'NO WOOD! NO STEAM!',0,320]],
 lines:[[2.8,'in','This was the last log.',1.8],[6.6,'us','Come on, little pot...',1.7],[8.9,'pl','Need a push? I PUSH!',1.7],[11.4,'ph','We have forty logs!',1.6],[16.6,'it','Pass it on! Pass it on!',1.7],[20.2,'in','Eat, little pot. EAT!',1.6],[24.2,'us','Now we are COOKING!',1.7],[30.6,'ca','STRIKE!',1.5],[35,'pl','I like this train.',1.6]],
 shake:[[13.2,16],[21.4,10],[29,6],[30,6],[31,8],[32,6],[33,8]],
 inside(t){// logs go from hand to hand, all the way to the fire
  if(t>14.6&&t<22){const P=['pl','ph','fr','it','jp','de','ca','in'].map(n=>S.spot(n)).filter(Boolean);for(let j=0;j<7;j++){const u=(t-14.6)*1.15-j*.95;if(u<0||u>=P.length-1)continue;const i=floor(u),q=u-i,a=P[i],b=P[i+1];push(mix(a.x,b.x,q)+20,mix(a.y,b.y,q)-46-34*sin(q*PI),t*5+j);box(-20,-8,40,16,WD,K,3.6,6);dot(20,0,6,'#e8bf84',K,2.6,8);pop()}}},
 mid(t){if(t>21&&t<23.4)jet(0,-205,-PI/2,1-E(22.6,23.4,t),180);toot(21.4,90,-230);tooth(30.7,420,-330,'STRIKE!','#ff8a5a')},
 sfx:[[2.6,'poweroff'],[4.2,'alarmx'],[7.4,'pfft'],[9.4,'winch'],[13.2,'crash'],[15,'n_hit'],[16.2,'n_hit'],[17.4,'n_hit'],[18.6,'n_hit'],[19.8,'n_hit'],[21,'fire'],[21.4,'horn'],[22,'engine'],[26.6,'hammer'],[29,'n_hit'],[30.4,'win'],[34,'n_door']]})
// ---------- 6 ----------
const LEDGE=[-836,392] // where Korea sits, from the train when it has stopped
const kSpot=t=>[LEDGE[0]+3705-(DIST-S.lv.X0),LEDGE[1]+gy(-836)+(t>27?900*(t-27)**2:0)]
const bask=t=>{const p=at('crane',34,-196),x0=p[0]+126,y0=p[1]+6;return[x0+16*sin(t*1.5)*E(13,15,t)*(1-E(30,32,t)),t<12.6?y0:t<31?mix(y0,LEDGE[1]-148,E(12.8,18.4,t))-420*(E(22.4,24.6,t)*.34+E(26.6,28,t)*.33+E(28.6,30.4,t)*.33):mix(LEDGE[1]-148-420,y0+90,E(31,33,t))]}
LV.push({num:'6',title:'THE BIG HOOK',L:6,dur:46,pal:'river',scene:'high',news:['tr','mx','kr'],join:{tr:5,mx:5.3,kr:21},v:[[-4,380],[8,380],[11.5,0],[36,0],[39.4,440],[46,430]],br:[[2350,5700]],
 cam:[[0,-500,-170,1.05],[3.4,-1100,-190,1.2],[7,-900,-190,1.15],[9.4,-700,-60,1.0],[12.4,-860,-20,1.05],[17,-830,190,1.3],[20.4,-830,250,1.75],[24.6,-850,60,1.25],[28,-860,0,1.4],[32.4,-900,-120,1.65],[37,-760,-190,1.0],[46,-560,-190,1.0]],
 pst:t=>({crane:{dx:roll(t,1.4,7.2,-1300),loose:t<7.2}}),
 crn:t=>{const h=bask(t);return{a:t<8?-.62+.3*sin(t*3)*(1-E(6,8,t)):-.58,hook:t<9?null:[h[0],h[1]],sw:.05*sin(t*1.5),turn:-E(12.8,18.4,t)*5+(E(22.4,24.6,t)+E(26.6,28,t)+E(28.6,30.4,t))*2,idle:t>12&&t<33?0:.7,load:t<9?null:H=>{const fr=E(24.4,25,t)*(1-E(29,30,t));basket(H[0],H[1]+4,1,.05*sin(t*1.5)+.1*fr*sin(t*17),()=>{});if(fr>0)for(let i=0;i<6;i++){const a=i*1.05;line(H[0]+4,H[1]-60,H[0]+4+16*cos(a),H[1]-60+16*sin(a),K,5);line(H[0]+4,H[1]-60,H[0]+4+16*cos(a),H[1]-60+16*sin(a),'#e0b472',2.6)}}}},
 crew:{tr:[[-3,['crane',-92],'wave',3,1],[7.8,'winch'],[23.6,'winch',0,1],[31,'winch',0,3],[38,'winch',0,0]],mx:[[-3,['crane',50,150],'cheer',3,1],[9.6,['crane',50,150],'point',1,1],[24.8,['crane',60,150],'tug',2,1],[30.6,['crane',50,150],'cheer',3,1],[38.4,'f2']],
  kr:[[-3,kSpot,'wave',1,1],[18.8,kSpot,'cheer',3,1],[20.6,t=>[bask(t)[0],bask(t)[1]+106],0,1,1,{jump:60,dt:.5,ns:1}],[23,t=>[bask(t)[0],bask(t)[1]+106],0,1,1,{ns:1}],[33,['crane',-76],'cheer',3,-1,{jump:70,dt:.7}],[38,['crane',-88],'wave',3,-1]],
  ca:[[-3,['^store',-20],'wave',3,-1],[8.4,['^store',-80],'point',1,-1],[14,['^store',-80],'scared',1,-1],[31,['^store',-80],'cheer',3,-1]],pl:[[-3,'shelf'],[8.6,['store',-84],'scared',1,-1],[31,['store',-84],'cheer',3,-1]],us:[[-3,'drive'],[8.6,'drive',0,1],[31,'drive',0,3]]},
 hide:(n,t)=>false,
 horde:[{from:-3,to:7,gap:.7,mix:[0,1,2],on:['store','crane'],orb:.7,hold:2.6},{from:13,to:29,gap:1.0,way:'glide',on:['crane','store','crane'],orb:.6},{from:37.6,to:45,gap:.8,mix:[0,1,2,4],lane:0,on:['crane'],orb:.9,v:360,far:900}],
 fight:[[26.9,'swat','store',-146,-1,'ca',{close:1.9,lead:1.5,tail:.9,up:44}],[41.8,'bonk','crane',-30,-1,['tr','kr'],{k:0,two:1,close:2.1}]],
 show:[[33.4,'CRANE CAR','it reaches where hands can not',[-1110,-210,230,200]]],warn:[[8.6,'HELP! DOWN HERE!',0,320],[24.6,'THE ROPE!',0,300]],
 lines:[[3.4,'tr','Room for one crane?',1.6],[5.8,'mx','We heard the whistle!',1.7],[10.6,'kr','Hello? It is very wet here.',1.9],[13.4,'us','How did you get down there?',1.8],[17,'kr','I only wanted a photo.',1.8],[21.4,'tr','Hold on to the basket!',1.8],[25.2,'mx','They are eating the ROPE!',1.8],[28.4,'tr','Up! Up! UP!',1.6],[34,'kr','Thank you. Good photo, too.',2]],
 shake:[[7.2,12],[27,12],[24.6,6]],
 behind(t){// the last dry stone in the waterfall
  const p=kSpot(min(t,26.9)),x=p[0],y=p[1];const q=max(0,t-27),d=900*q*q;if(t>6.5){push(x,y);poly([-70,0,-52,-14,54,-12,74,4,60,120,86,420,-90,420,-56,130].map((v,i)=>i%2&&i<9?v+min(d,900):i%2?v+min(d,900):v),vert(0,420,'#8a93a4','#5a6274','#343c50'),K,6);pop();const Y=y+250;push(x,Y);poly([-1500,10,-900,-6,-300,8,0,-4,320,8,900,-8,1500,6,1500,500,-1500,500],vert(0,300,'#9fe4f4','#4aa8d0','#2a6a98'),K,6);for(let i=0;i<26;i++){const k=((i*131-t*150)%2600+2600)%2600-1300;line(k,34+(i%5)*38,k+70+40*rand(i),34+(i%5)*38,'#ffffffaa',6)}for(let i=0;i<9;i++){const k=(t*1.1+i/9)%1;dot((i-4)*30,6-26*k,20+20*k,'#ffffffcc',null,0,(20+20*k)*.6)}pop()}},
 mid(t){const h=bask(t);bits(27,h[0],LEDGE[1],10,['#8a93a4','#5a6274'],{v:300});if(t>33&&t<33.8)sparks(33,...at('crane',-76,-60),10)},
 sfx:[[.6,'winch'],[7.2,'crash'],[8.6,'alarmx'],[9,'grind'],[10.4,'grind'],[12.8,'winch'],[14.4,'winch'],[16,'winch'],[18.6,'n_hit'],[20.8,'whoosh'],[22.4,'winch'],[24.6,'chop2'],[25.6,'chop2'],[26.6,'winch'],[27,'crash'],[28.6,'winch'],[30.4,'winch'],[33,'thud'],[33.4,'win'],[37,'whistle']]})
