// ===================== Deep water =====================
// a glass raft that brings new friends: ns = who sits in it
const raft=(x,y,ns,d=1,co='#8a5a34')=>{push(x,y,.08*sin(T*5));dot(0,4,82,co,K,6,46);for(let i=-2;i<3;i++)line(i*28,8,i*24,44,'#00000033',5);dot(0,-14,68,'#2a4a5a',K,4,36);ns.forEach((n,i)=>crewBall(n,{x:(i-(ns.length-1)/2)*50,y:20,k:'act',act:i?'cheer':'wave',mood:3,d}));dot(0,-22,74,'#cfefff2e','#ffffffcc',4,54);dot(-30,-48,11,'#ffffffbb');propeller(-d*80,8,18,T*26,{v:0});for(let i=0;i<6;i++){const e=(T*2+i/6)%1;bub(-d*(86+140*e),10+8*sin(i),6*(1-e)+2,1-e)}pop()}
// the two rooms that are let go
function wreck(x,y,a,s=1){const rs=[RM('aft'),RM('eng')],g=c.createLinearGradient(0,-170,0,40);g.addColorStop(0,'#c98a5a');g.addColorStop(1,'#6a3434');push(x,y,a,s);c.translate(378,68);fin([-552,-RH-10,-632,-RH-74,-638,-RH+30]);fin([-552,10,-632,70,-638,-24]);line(-582,-64,-638,-64,K,24);line(-582,-64,-638,-64,'#8b97b0',16);propeller(-638,-64,62,.6,{ring:1,v:0})
 c.beginPath();c.roundRect(-596,-RH-30,436,RH+60,52);paint(K);c.beginPath();c.roundRect(-590.5,-RH-24.5,425,RH+49,46);paint(g);for(const r of rs)c.drawImage(roomPic(r),r[1],-RH,r[2]-r[1],RH);box(-566,-RH,376,RH,'#081a3aa8',K,5);box(-384,-RH,10,RH,'#8b97b0',K,3);crackArt(-262,-84,.7,1,3);crackArt(-450,-60,.5,1,5);pop()}
// ---------- 9 ----------
const P9=t=>{const k=[[0,...POD],[3.2,...POD],[5,-240,310],[8.4,-473,106],[15,-473,106],[17.4,-330,290],[19,-190,290],[20,...POD],[99,...POD]];return[keyed(k,t,1),keyed(k,t,2)]},IN9=[['br',10],['ng',11.1],['it',12.2],['de',13.3]],OUT9=[['br',20.6],['ng',21.4],['it',22.2],['de',23]]
const W9=t=>[keyed([[27.4,-378],[30,-760],[31.4,-1010]],t,1),keyed([[27.4,-68],[30,-40],[31.4,-30]],t,1)],M9=t=>[keyed([[15,-1900],[17.6,-820],[18.6,-900],[20.4,-1700],[24.2,-1500],[25,-930],[27.4,-930],[28,-1500],[31.2,-1230],[34,-1190],[36.4,-1100]],t,1),keyed([[15,500],[17.6,330],[18.6,360],[20.4,300],[24.2,0],[25,-70],[27.4,-70],[28,-40],[31.2,-20],[34,-120],[36.4,-2300]],t,1)]
LV.push({num:'9',title:'BRING THEM BACK',L:9,dur:46,pal:'glow',news:['vn','th'],busy:['aft','pump','valve','throttle','stoke'],join:{vn:37,th:37.2},guns:guns(9).filter(g=>g.x!==-160),
 boss:{name:'MADAME GLOW',hp:[[16.4,.6],[25,.6],[31,.45],[34,.2],[36.2,0]]},
 cam:[[0,-470,-40,2.0],[3,-260,100,1.5],[8.4,-420,20,1.6],[15,-440,40,1.55],[17.6,-480,120,.95],[20,-160,80,1.5],[23.6,-160,60,1.5],[25.2,-440,-20,.95],[28,-560,-20,.9],[31,-760,-40,.9],[34.2,-820,-160,.9],[36.4,-500,-260,.8],[39.4,-200,-160,.95],[43,-180,-60,1.05],[46,60,-90,.9]],
 ups:t=>({tail:t<40?0:min(1,(t-40)/1.2)}),lost:t=>t>=27.4?{aft:1,eng:1}:{},gone:[],
 sub:t=>[(t>25&&t<27.4?-16+9*sin(t*17):0)+70*E(27.4,28,t)*(1-E(29,33,t)),50*E(29,39,t)*(1-E(41,45,t)),(t>25&&t<27.4?-.05+.02*sin(t*19):0)+.06*E(31,38,t)*(1-E(40,41.4,t))],
 thr:t=>t<40.6?0:1.3*E(40.6,41.6,t),scroll:t=>40*min(t,40.6)+Math.max(0,t-40.6)*330,podAway:t=>t>3.2&&t<20,noPod:t=>t>3.2&&t<20,
 crew:{br:[[-3,'eng',90,'lantern',1,0,0,1],[8.6,'eng',90,0,3],[9.6,'eng',93,0,0],[10.6,-473,96,0,0],[20.6,-149,RH+70,0,3,0,1],[20.61,'dock',114,0,3],[21.5,'dock',206,'cheer',3],[25.2,'dock',200,'brace',1],[28,'dock',206,0,0]],
  ng:[[-3,'eng',130,0,1],[8.8,'eng',130,'cheer',3],[10.7,'eng',93,0,0],[11.5,-473,96,0,0],[21.4,-149,RH+70,0,3,0,1],[21.41,'dock',114,0,3],[22.3,'dock',30,'cheer',3],[25.2,'dock',34,'brace',1],[28,'dock',30,0,0]],
  it:[[-3,'eng',50,0,1],[8.8,'eng',50,'wave',3],[11.8,'eng',93,0,0],[12.6,-473,96,0,0],[22.2,-149,RH+70,0,3,0,1],[22.21,'dock',114,0,3],[23.1,'dock',150,0,3],[25.2,'dock',156,'brace',1],[36,'dock',60,0,1,0,0,-1],[41,'dock',60,'cheer',3]],
  de:[[-3,'eng',22,'wrench',1],[8.9,'eng',22,0,3],[12.9,'eng',93,0,0],[13.7,-473,96,0,0],[23,-149,RH+70,0,3,0,1],[23.01,'dock',114,0,3],[25.2,'dock',80,'brace',1],[36,'dock',30,0,1,0,0,-1],[41,'dock',34,'cheer',3]],
  au:[[-3,'cab',26,0,1,0,0,-1],[22,'cab',26,0,3,0,0,-1],[24.8,'cab',30,'brace',1,0,0,-1],[27,'lock',48,'pull',2,0,0,-1],[28.6,'cab',26,'cheer',3,0,0,-1],[38,'helm']],
  kr:[[-3,'dock',114,0,0],[20.2,'dock',114,0,3,0,1],[20.3,'sonarD']],se:[[-3,'dock',140,0,0],[23.6,'dock',120,0,3,0,1],[23.7,'hatch']],
  vn:[[39.4,-10,-3*RH-34,0,3],[39.8,'tow',78,0,3],[41.6,'gal',60,'cheer',3]],th:[[39.4,20,-3*RH-34,0,3],[40.2,'tow',100,0,3],[42,'gal',150,'cheer',3]]},
 hide(n,t){if(n==='kr'||n==='se')return t>2.6&&t<(n==='kr'?20.2:23.6);const i=IN9.find(q=>q[0]===n),o=OUT9.find(q=>q[0]===n);if(i)return t>i[1]+1.05&&t<o[1];return(n==='vn'||n==='th')&&t<39.4},
 power:(k,t)=>k==='aft'?.12:k==='eng'?.5+.15*sin(t*17)*(rand(floor(t*8))<.3?1:0):1,flood:t=>({aft:.92,eng:.05+.32*E(2,14,t)}),doors:t=>({engaft:1,aftlock:1,lockcab:t>26.6&&t<28.4?0:1}),
 alarm:t=>E(25,25.3,t)*(1-E(27.6,28.4,t)),dark:t=>.62*(1-.25*E(40,43,t)),
 lamps(t){const o=subLamps(),[x,y]=P9(t),m=M9(t);if(t>3&&t<20.4)for(let i=0;i<5;i++)o.push([x+(t<8.6?-1:1)*i*70,y+i*8,150-i*8,.95,'']);if(t>15&&t<36.6)o.push([m[0]+140,m[1]-60,430,.95,'']);if(t>27.4&&t<31.4){const w=W9(t);o.push([w[0],w[1],280,.8,''])}if(t>37&&t<40)o.push([...raft9(t),150,1]);return o},
 horde:[{side:'L',from:-6,to:14,gap:.6,mix:[0,1,2,4],rate:[[3,1.1],[9,2]],kill:3},{side:'U',from:-6,to:20,gap:.7,mix:[0,1,4],rate:[[2,.9]],kill:2},{side:'U',from:24,to:39,gap:.6,mix:[0,1,4],rate:[[28,1.4],[41,3]],kill:28,no:['aft','eng']},{side:'R',from:3,to:39,gap:.7,mix:[0,2,6],rate:[[6,1],[28,1.5],[41,3]],kill:6}],
 sweeps:[[27.4,-380,-120,290,'knock',700]],
 bossShots:[[25.2,27.2,.4,['harp','bub']]],aim:t=>{const m=M9(t);return[m[0]+80,m[1],80]},
 show:[[41,'LONG-TAIL MOTORS','two of them, both loud',[-420,-150,250,260]]],
 warn:[[24.8,'SHE WANTS THE TAIL!',0,300]],
 lines:[[1.6,'br','Knock if you can hear us...',1.9],[4.2,'kr','Hold on. Taxi is coming.',2],[8.8,'it','A TAXI!',1.4],[10.9,'se','One at a time, please.',2],[17.8,'kr','Do not look back.',1.7],[21,'br','Hello! We are not dead!',1.9],[23.4,'au','That is EVERYBODY.',1.5],[26.4,'au','Then let her HAVE it!',1.7],[29.6,'de','My beautiful engine...',2],[33,'gb','There was air in that.',2.1],[37.2,'it','So... who can row?',1.8],[39.3,'vn','Did somebody say engine?',1.6],[42.6,'th','It is loud. It is FAST!',2.2]],
 spots:{kr:t=>t>2.6&&t<20.2?[P9(t)[0]+30,P9(t)[1]-20]:null,se:t=>t>2.6&&t<23.6?[P9(t)[0]-10,P9(t)[1]-20]:null,vn:t=>t<39.4?[raft9(t)[0],raft9(t)[1]-30]:null},
 shake:[[8.4,8],[17.7,22],[20,8],[25,24],[26,14],[27.4,20],[31.3,18],[34.4,16],[41,10]],
 back(t){const [x,y]=M9(t);if(t>27.4&&t<31.7){const w=W9(t);wreck(w[0],w[1],-.12*E(27.4,31,t)+.05*sin(t*3),1-.45*E(30.4,31.6,t))}
  if(t>15&&t<36.7){const f=E(31.4,34,t),up=t>34.2;madame(x,y,{d:1,s:.95,fat:f*(1+.04*sin(t*15)),bite:t<18.6?(t<17.62?.95:.1):t<25?.7:t<27.4?.14+.06*sin(t*9):t<31.2?1:t<34.2?.05:.35,lure:[330,-240],a:up?-.9*E(34.2,35,t)+.2*sin(t*14):0,lamp:t<34?1:.4+.6*(F%8<4)});
   if(up)for(let i=0;i<26;i++){const e=((t-34.2)*2.4+i/26)%1;bub(x-120+90*(rand(i)-.5)-60*e,y+170+560*e,(9+16*rand(i*3))*(.5+e),1-e)}}},
 mid(t){const [x,y]=P9(t);if(t>2.6&&t<20.05){const N=IN9.filter(([,q])=>t>q+1.05).map(q=>q[0]);pod(x,y,.05*sin(t*3)-.12*E(3.4,5,t)*(1-E(7,8.4,t)),{out:E(3.2,3.7,t)*(1-E(19.5,20,t)),d:t<15?-1:1,crew:['kr',...(N.length<4?['se']:[]),...N].slice(0,6),mood:3,v:t>8.4&&t<15?.2:1.4})}
  if(t>17.6&&t<18.3)shock(-640,330,t-17.6,300,'#ffe27a');if(t>37&&t<39.4)raft(...raft9(t),['vn','th'],1);if(t>=39.4&&t<44){const e=E(39.8,44,t);raft(raft9(39.4)[0]-900*e*e,raft9(39.4)[1]-500*e,[],-1)}
  for(let i=0;i<2;i++)chips(27.4,-200,-90+i*70,16,['#ffb06a','#ec5a34','#a9b6cc'],{v:420});splashBub(27.4,-200,-60,3,40)},
 over(t){const n=IN9.filter(([,q])=>t>q+1.05).length,m=OUT9.filter(([,q])=>t>q+.4).length;if(t<20.2)plate(t,9,17,`IN THE LITTLE BOAT  ${n} / 4`);else plate(t,20.2,25,`SAFE  ${4+m} / 8`,960,960,m===4?['#35a86a','#17603f']:undefined);plate(t,28,32.4,'TWO ROOMS LOST. NOBODY LOST.',960,960,['#35a86a','#17603f'])},
 sfx:[[.5,'drip'],[1.4,'drip'],[2.4,'drip'],[3.2,'engine'],[8.4,'thud'],[10.6,'hammer2'],[11.7,'hammer2'],[12.8,'hammer2'],[13.9,'hammer2'],[15.2,'eerie'],[16.4,'roar'],[17.7,'crash'],[20,'thud'],[20.8,'bell'],[21.6,'bell'],[22.4,'bell'],[23.2,'bell'],[23.6,'win'],[25,'crash'],[25.6,'creak'],[27.4,'mega'],[31.2,'thud'],[33.4,'grind'],[34.2,'rocket'],[35,'screech'],[40,'engine'],[40.8,'engine']]})
function raft9(t){return[keyed([[37,-900],[39.4,6]],t,1),keyed([[37,-700],[39.4,-3*RH-70]],t,1)]}
// ---------- 10 ----------
const icicle=(x,y,h,s,col=0)=>{push(x,y);poly([-h*.2,0,-h*.12,h*.5,-h*.03,h,h*.05,h*.55,h*.2,0],hor(-h*.2,h*.4,'#f4ffff','#a8e0f4','#5aa8d0'),K,5);line(-h*.08,8,-h*.03,h*.7,'#ffffffbb',5);pop()}
const iceCube=(x,y,s,i,k)=>{push(x,y,.12*sin(T*.8+i)+i);if(k<1){push(0,0,0,.8);swimmer(i%3,i,140,{coat:'drown'});pop();alpha(.9);poly([-86,-62,-20,-84,74,-66,92,10,64,72,-30,80,-92,34],'#c8f2ffaa','#ffffff',6);poly([-86,-62,-20,-84,74,-66,92,10,64,72,-30,80,-92,34],null,K,3);line(-60,-40,-10,-62,'#fff',7);line(-66,20,-40,44,'#ffffffaa',5);if(k>0)for(let j=0;j<4;j++)line(0,0,90*k*cos(j*1.7+i),80*k*sin(j*1.7+i),'#2a5a7a',4)}pop()}
LV.push({num:'10',title:'PATCHED UP',L:10,dur:40,pal:'ice',news:['ca','in'],join:{ca:8.4,in:8.6},guns:guns(10).map(g=>g.y<-200?{...g,from:12}:g),
 cam:[[0,-120,-60,1.5],[3.4,-200,-70,1.55],[6.6,0,-220,.95],[9.8,20,-200,1.1],[13,-120,-200,1.5],[16.6,120,-200,1.5],[19.4,40,-160,.95],[27,0,-190,.85],[31,-100,-170,1.35],[34,0,-130,.9],[40,300,-160,.8]],
 build:{med:7.4,gard:8},ups:()=>({tail:1}),thr:t=>1,
 crew:{ca:[[-3,'gard',60,0,3],[9.6,'gard',120,'bucket',3],[13,'garden']],in:[[-3,'med',150,0,3],[9.6,'nurse'],[30,'med',150,'tray',3]],it:[[-3,'lock',30,0,1,0,0,-1],[11.6,'med',20,'lie',0],[30,'med',60,'cheer']],de:[[-3,'cab',60,'patch',1,0,0,-1],[12,'cab',40,'wrench',0,0,0,-1]],br:[[-3,'cab',100,0,1],[11.8,'med',128,'lie',0],[32,'gal',60,'cheer']],ng:[[-3,'cab',140,0,1],[14,'garden2']],au:[[-3,'helm']]},
 horde:[{side:'U',from:17,to:36,gap:.45,mix:[0,1,2,4],rate:[[19,2.2],[28,3]],kill:19,v:330},{side:'L',from:17,to:36,gap:.5,mix:[0,1,2,3],rate:[[19,1.8]],kill:19},{side:'R',from:18,to:36,gap:.5,mix:[0,2,6,4],rate:[[20,2]],kill:20}],
 show:[[10,'MED BAY & GARDEN','fresh air, fresh bandages',[-350,-290,690,170]]],
 warn:[[17.4,'THE ICE IS WAKING UP!',0,300]],
 lines:[[2.8,'gb','Our air pump was back there.',2.1],[5.2,'it','So nobody breathe. Easy.',1.9],[8.6,'ca','Sorry we are late! Plants!',2],[11.4,'in','You. Lie down. Now.',1.8],[13.8,'ca','Plants make air. Eh?',1.9],[16,'ng','I can breathe my own name!',2],[21,'au','Were those... always there?',2],[25.4,'in','Next patient!',1.6],[31.4,'de','The red wall stays.',1.8],[33.6,'de','So we remember.',1.8],[36.6,'jp','What is that flashing?',2]],
 shake:[[9.2,14],[17.4,14],[23,12],[26.2,12]],
 inside(t){leak(-112,-96,PI,.25*(1-E(12,13,t)))},
 far(t){for(let i=0;i<9;i++){const X=((i*560-SCR*.35)%5000+5000)%5000-1900;push(X,-920);icicle(0,0,560+240*rand(i*3),i);pop()}},
 back(t){for(let i=0;i<7;i++){const x=[-760,-430,560,860,320,-620,1180][i],y=[-330,-460,-380,-120,300,240,220][i],k=E(16.4+i*.25,17.6+i*.25,t);if(k<1)iceCube(x+60*sin(t*.2+i),y+14*sin(t+i),1,i,k);chips(17.6+i*.25,x,y,14,['#e8fbff','#a8e0f4','#ffffff'],{v:300})}},
 mid(t){for(const [q,x] of [[22.4,-340],[25.6,330],[28.4,-60]]){const e=t-q;if(e>-1&&e<.85){icicle(x+(e<0?4*sin(t*50):0),-1000+(e>0?900*e*e+100*e:0),210,1)}chips(q+.8,x,-330,16,['#e8fbff','#a8e0f4'],{v:380})}},
 over(t){if(t<2.4||t>19)return;const v=t<13?mix(23,11,E(2,12,t)):mix(11,100,E(13,18.4,t)),k=E(2.4,2.8,t)*(1-E(18.6,19,t));push(290,1000+60*(1-k));alpha(k);plaque(-250,-44,500,84,v<20?['#a83a3a','#5a1a24']:['#2f7f9e','#17415c']);label('AIR',-172,0,42,'#fff',K,8,'center',F1);box(-110,-20,300,36,'#0c1a30',K,4,8);box(-105,-15,290*v/100,26,v<20?'#ff5a40':'#5affb0',null,0,6);pop()},
 sfx:[[2,'n_cough'],[5.4,'n_cough'],[7.4,'engine'],[9.1,'thud'],[13.4,'poweron'],[16.6,'creak'],[17.6,'n_glass'],[18.4,'n_glass'],[19,'n_glass'],[23.2,'n_glass'],[26.4,'n_glass'],[29.2,'n_glass'],[36,'thunder'],[38.4,'thunder']]})
// ---------- 11 ----------
const JEL=[[-620,-300,1.5],[640,-260,1.7],[-840,60,1.2],[860,120,1.35],[300,-520,1.1],[-260,-560,1.25],[60,330,1.0]]
const BOLT11=[[3.4,1],[5.2,0],[7,1],[17.4,5],[19.2,4],[21.4,1],[23.6,0],[26,5],[28.4,1],[30.4,0]]
LV.push({num:'11',title:'JELLY STORM',L:11,dur:40,pal:'jelly',news:['pl','eg'],join:{pl:11.6,eg:11.8},guns:guns(11).map(g=>g.k==='zap'?{...g,from:17.6}:g),
 cam:[[0,0,-160,.85],[3.6,40,-170,.8],[7.4,0,-130,1.1],[10.6,-60,-260,.9],[14,-140,-300,1.35],[17,-140,-260,1.0],[22,0,-200,.75],[31,0,-200,.78],[35,-100,-240,1.1],[40,0,-60,.85]],
 build:{coil:10.4},ups:()=>({tail:1}),power:(k,t)=>t>7&&t<17.4?(k==='coil'?1:.12+(rand(floor(t*9)+k.length)<.12?.4:0)):1,thr:t=>mix(1,.15,E(7,7.6,t))+1.1*E(17.4,18.4,t),scroll:t=>t<7?200*t:t<17.4?1400+60*(t-7):2024+260*(t-17.4),
 head:t=>t>7&&t<17.4?0:.85,pulse:t=>BOLT11.reduce((m,[q])=>max(m,q>17?E(q-.06,q,t)*(1-E(q,q+.7,t)):0),0),dark:t=>.3+.38*E(7,7.4,t)*(1-E(17.4,17.9,t)),
 lamps(t){const o=subLamps();for(const [x,y,s] of JEL)o.push([...jelAt(x,y,t),240*s,.75,'']);if(t>10&&t<17.4)o.push([-160,-3*RH+60,200,1]);return o},
 crew:{pl:[[-3,'coil',150,0,3],[12.4,'coilR']],eg:[[-3,'coil',50,0,3],[12.4,'coilL']],gb:[[-3,'peri']],au:[[-3,'helm']]},
 horde:[{side:'U',from:1,to:33,gap:.42,mix:[0,1,2,4],rate:[[18,1.6]],kill:18},{side:'R',from:2,to:33,gap:.4,mix:[0,2,4,6],rate:[[18,1.6]],kill:18},{side:'L',from:2,to:33,gap:.45,mix:[0,1,2,3],rate:[[18,1.4]],kill:18},{side:'D',from:4,to:32,gap:.7,mix:[1,2,4],rate:[[20,1]],kill:20}],
 sweeps:[[17.5,-160,-420,900,'zap',900],[23.7,0,-200,1200,'zap',1300],[30.5,0,-200,1500,'zap',1500]],
 show:[[14,'COIL ROOM','eats lightning for lunch',[-280,-430,230,170]]],
 warn:[[7.2,'POWER IS OUT!',0,300]],
 lines:[[2.8,'fr','Ooh. Pretty.',1.6],[4.4,'se','Pretty and ANGRY.',1.8],[8.8,'kr','No lights. No guns.',1.8],[11.6,'pl','We brought a big plug!',1.9],[15.6,'eg','Now... let it hit us.',1.7],[18.2,'pl','YES! Again! AGAIN!',1.9],[24.6,'eg','Free electricity!',1.8],[32,'us','I like jellyfish now.',1.9],[35,'jp','Deeper. Into the mud.',1.9]],
 flashes:BOLT11.map(q=>q[0]),shake:[...BOLT11.map(q=>[q[0],q[0]<8?20:12]),[12.2,14]],
 far(t){for(let i=0;i<5;i++)jellyfish(((i*430-SCR*.2)%2300+2300)%2300-1100,-300+130*sin(i*2.2)+20*sin(t+i),.55+.2*(i%3),['#ff8ad0','#8ad8ff','#c98aff'][i%3],i)},
 back(t){JEL.forEach(([x,y,s],i)=>{const [X,Y]=jelAt(x,y,t),h=BOLT11.reduce((m,[q,j])=>j===i?max(m,E(q-.8,q,t)*(1-E(q,q+.3,t))):m,0);jellyfish(X,Y,s*(1+.12*h),['#ff8ad0','#8ad8ff','#c98aff','#ffb06a'][i%4],i);if(h>0){lite(X,Y,260*s,'#ffffff',h);for(let k=0;k<3;k++)lightning(X-60*s,Y-20,X+60*s,Y+30*s,'#e8c8ff',h,(F>>2)+k,3)}})},
 mid(t){for(const [q,j] of BOLT11){const e=t-q;if(e>=0&&e<.34){const p=jelAt(JEL[j][0],JEL[j][1],t),tip=toW(-164,-3*RH-82),to=q<10?toW(q===5.2?-100:80,-2*RH-20):tip;lightning(p[0],p[1]+40,to[0],to[1],'#d9a8ff',1-e*2,F>>2,6);lightning(p[0],p[1]+40,to[0],to[1],'#ffffff',1-e*2.4,(F>>2)+7,3);lite(to[0],to[1],200,'#d9a8ff',1-e*2.6)}
   if(q>17&&e>=0&&e<1.1)ringWave(q,SX-60,SY-240,q===23.6||q===30.4?1300:800,{d:1})}},
 sfx:[[1.4,'eerie'],...BOLT11.map(q=>[q[0],'thunder']),...BOLT11.filter(q=>q[0]>17).map(q=>[q[0]+.05,'zap']),[7.1,'poweroff'],[10.4,'engine'],[12.1,'thud'],[17.5,'poweron']]})
function jelAt(x,y,t){return[x+40*sin(t*.5+x),y+46*sin(t*.8+y)]}
// ---------- 12 ----------
const brX=t=>keyed([[0,1500],[4.6,1500],[6.2,1240],[7.8,980],[9.4,720],[10.6,520],[22.8,520],[25.6,470],[34,480],[36,540],[42,820]],t,1)
const walk12=(t,ph)=>{const q=(t-4.6)/1.6;if(t<4.6||t>10.6)return 0;const u=(q+ph)%2;return u<1?sin(u*PI)*70:0}
LV.push({num:'12',title:'OLD BRASS',L:12,dur:47,pal:'mud',news:['za','sa'],join:{za:17,sa:17.2},guns:guns(12),
 boss:{name:'OLD BRASS',hp:[[4.6,1],[10.6,1],[16,.94],[25,.82],[32.6,.7],[36,.2],[38.4,0]]},
 cam:[[0,560,60,.72],[4.4,900,60,.8],[7,560,40,.7],[10.4,260,0,.82],[14,120,-60,.85],[17.6,-200,20,.85],[21,-160,100,.85],[25,160,120,.8],[27.6,160,60,.85],[31.4,420,-140,.95],[34.6,400,-120,.95],[38,420,-160,.72],[42,100,-140,.75],[47,60,-100,.85]],
 build:{bay:16.2},ups:()=>({tail:1}),floor:t=>470,scroll:t=>t<4.6?90*t:414+200*Math.max(0,t-40),thr:t=>t<10.6?.5:t<37?.9:1.1,
 sub(t){const g=t>10.8&&t<33.6?1:0,sh=E(11,12,t)*(1-E(16,17,t)),li=E(12.6,14.6,t)*(1-E(23.6,25,t));return[g*(20*sin(t*5.2)*sh),-70*li+30*sin(t*6.1)*sh,g*(.13*sin(t*5.2)*sh-.13*li)]},
 alarm:t=>E(11,11.4,t)*(1-E(34,35,t)),
 crew:{za:[[-3,'bay',60,0,3],[18,'reel2']],sa:[[-3,'bay',150,0,3],[18,'reel']],kr:[[-3,'sonarD'],[24.4,'dock',114,0,0],[43.4,'dock',114,0,3,0,1],[43.6,'sonarD']],se:[[-3,'hatch'],[24.6,'dock',130,0,0],[43.8,'dock',130,0,3,0,1],[44,'hatch']],au:[[-3,'helm']],fr:[[-3,'dome',70,0,0,0,0,1],[10.6,'dome',40,'scared',1,0,0,1],[17,'gal',120,'brace',1]]},
 hide:(n,t)=>(n==='kr'||n==='se')&&t>25.4&&t<(n==='kr'?43.4:43.8),podAway:t=>t>26&&t<43,noPod:t=>t>26&&t<43,
 horde:[{side:'L',from:12,to:38,gap:.55,mix:[0,1,2,3],rate:[[14,1.6]],kill:14},{side:'U',from:12,to:40,gap:.5,mix:[0,1,2,4],rate:[[14,1.8]],kill:14}],
 bossShots:[[8,24,.5,['harp','torp','flak']]],aim:t=>[brX(t),-60,90],
 show:[[19,'HARPOON BAY','fishing for giants',[-520,-10,270,170]]],
 warn:[[5,'THE STATUE IS WALKING!',0,300],[11.2,'HE HAS THE NOSE!',0,300]],
 lines:[[2.8,'fr','Nice statue.',1.5],[7.4,'fr','Bad statue! BAD!',1.8],[13.2,'jp','He is SHAKING us!',1.9],[17.6,'za','Fishing time.',1.6],[20.4,'sa','Got his boot!',1.7],[23,'za','PULL! PULL!',1.7],[26.8,'se','He breathes through a hose.',2],[29.4,'kr','Not for long.',1.6],[33.4,'se','Snip.',1.2],[38.4,'us','He is... flying?',1.9],[41,'sa','Goodbye, big man!',1.9],[44,'gb','Shipwrecks ahead. Many.',2.1]],
 spots:{kr:t=>t>25.4&&t<43.4?[pod12(t)[0]+30,pod12(t)[1]-20]:null,se:t=>t>25.4&&t<43.8?[pod12(t)[0]-10,pod12(t)[1]-20]:null},
 shake:[[6.2,14],[7.8,16],[9.4,18],[10.8,26],[12,14],[13.2,14],[14.4,14],[15.6,14],[17.8,14],[20.2,12],[24,14],[33,16]],
 mid(t){const x=brX(t),fl=E(35.4,42.6,t),y=132-1500*fl*fl-60*E(35,36,t),wk=t>4.6&&t<10.6,hold=E(10,10.8,t)*(1-E(33.6,34.2,t)),tug=E(23,25.4,t),nose=toW(236,-128),chin=toW(262,34),fallL=[x-170+40*sin(t*9),y-330+40*sin(t*7)],fallR=[x+190+40*sin(t*8),y-330+30*sin(t*6)],idL=[x-190+18*sin(t*2),y+40],idR=[x+190,y+50+14*sin(t*2)]
  let hL=swing([x-120,y-230],idL,nose,E(9.9,10.7,t),-2.3),hR=swing([x+120,y-230],idR,chin,E(9.9,10.7,t),-2.3);if(t>25)hR=swing([x+120,y-230],chin,[x+230,y-60+20*sin(t*7)],E(24.4,25.4,t));if(t>33.5){hL=swing([x-120,y-230],nose,fallL,E(33.6,34.5,t),-1.9);hR=swing([x+120,y-230],[x+230,y-60+20*sin(t*7)],fallR,E(33.6,34.5,t),-1)}
  const st=(ph,o)=>{if(t<4.6||t>10.6)return x+o;const q=(t-4.6)/1.6+ph,k=floor(q),u=q-k,a=k%2===0;const X=n=>brX(clamp(4.6+n*1.6,4.6,10.6));return a?mix(X(k-1-ph+0),X(k+1-ph),E(.0,1,u))+o:X(k-ph)+o}
  const fL=fl>0?[x-100+30*sin(t*5),y+320]:[x-90-120*tug*(1-E(33,34.5,t)),470-walk12(t,0)],fR=fl>0?[x+90+30*sin(t*5+2),y+330]:[x+92,470-walk12(t,1)]
  if(t<43)brass(x,y,{d:-1,s:1,hL,hR,fL,fR,gL:t<9.9?.3:hold>0?.8:.2,gR:t<9.9?.3:t<24.6?.8:.2,dead:t<4.3?1:0,eye:t>36?'#7affe8':undefined,cut:t>32.6?1:0,fill:E(32.8,36,t),mouth:t>10.6&&t<24?.8:t>33?1:.2,lean:(wk?.05*sin((t-4.6)*PI/1.6):0)-.1*tug*(1-E(33,34,t))+.12*sin(t*4)*fl,tilt:t>33?.2*sin(t*6):.04*sin(t*2)})
  // the harpoon line round his boot
  if(t>19.4&&t<34){const a=toW(-506,40),k=E(19.4,20.2,t),b=[mix(a[0],fL[0]+10,k),mix(a[1],fL[1]-70,k)];ropeTo(a[0],a[1],b[0],b[1],t<23?70*(1-E(20.2,23,t))+16:4+4*sin(t*30),7);if(k>=1){dot(fL[0]+4,fL[1]-72,48,null,K,14,14);dot(fL[0]+4,fL[1]-72,48,null,'#d9b06a',8,14)}else{push(b[0],b[1],atan2(b[1]-a[1],b[0]-a[0]));poly([-6,-12,30,0,-6,12],'#cfd8ea',K,4);pop()}}
  if(t>=26&&t<43){const [px,py]=pod12(t),cut=t>31.4&&t<33;pod(px,py,-.25*E(28.6,30.6,t)*(1-E(33.4,34.6,t))+.05*sin(t*3),{out:E(26,26.5,t)*(1-E(42.4,42.95,t)),d:t<34?1:-1,crew:['kr','se'],mood:3,v:1.3,reach:go2([[104,34],[96,50]],[[118,6+8*sin(t*8)],[112,26-8*sin(t*8)]],E(31.2,31.7,t)*(1-E(33,33.5,t))),grip:cut?.5+.5*sin(t*12):.4});if(cut&&F%6<3)sparkle(px+130,py-10,(t*4)%.4,9,'#ffd24a',1.4)}
  splashBub(32.6,x+230,-400,3,34);for(const [q,o] of [[6.2,-90],[7.8,92],[9.4,-90]]){const e=t-q;if(e>0&&e<1.2)for(let i=0;i<7;i++)dot(brX(q)+o+(i-3)*60*(.5+e),470-30*e+8*(i%2),34*(1-e/1.2)*(1+e),'#9a7a5a',K,3)}},
 sfx:[[4.3,'poweron'],[6.2,'mega'],[7.8,'mega'],[9.4,'mega'],[10.8,'crash'],[12,'creak'],[13.4,'creak'],[14.8,'creak'],[16.2,'engine'],[17.8,'thud'],[19.4,'harp'],[20.2,'thud'],[22.8,'winch'],[24.4,'winch'],[31.4,'saw'],[32.6,'pfft'],[33,'steam'],[34.8,'pfft'],[36.4,'rocket'],[43,'thud']]})
function pod12(t){const k=[[25.4,...POD],[26.4,-149,330],[28.4,250,380],[29.4,330,120],[31.2,480,-330],[33.4,480,-330],[35.6,250,-560],[38,-460,-330],[41,-500,260],[43,...POD]];return[keyed(k,t,1),keyed(k,t,2)]}
// ---------- 13 ----------
// a dead submarine with somebody at the wheel. nose to the right
function zsub(x,y,d,s,i,o={}){push(x,y,o.a??.03*sin(T*1.1+i),d*s,s);const on=o.on??1,C=['#8a9a7a','#4f6a5c','#22323a'];fin([-300,-50,-390,-120,-400,0],'#6a5a4a');fin([-300,40,-390,110,-400,0],'#6a5a4a');propeller(-392,0,60,T*(on>.1?20:0),{v:on*.8})
 poly([-70,-110,-50,-190,60,-190,86,-110],vert(-190,90,...C),K,9);line(20,-190,20,-250,K,13);line(20,-190,20,-250,'#5d6a66',7);blob([-330,-10,-290,-86,-120,-124,120,-124,300,-88,384,-10,330,70,160,112,-140,112,-290,78],vert(-124,240,...C),K,10,.5)
 for(const [u,v,r] of [[-230,20,40],[90,60,34],[200,-70,28]])blob([u-r,v,u-r*.3,v-r*.7,u+r,v-r*.2,u+r*.6,v+r*.6,u-r*.4,v+r*.7],'#7a3f2a',null,0);for(let u=-280;u<330;u+=44)dot(u,-74+abs(u)*.06,4,'#00000055');curve([-300,40,-80,66,140,62,320,24],'#ffffff18',9)
 for(const u of [-190,-80,30]){dot(u,-20,34,'#2a3430',K,6);dot(u,-20,24,on>.05?'#b8ff5a':'#101a1c',K,4);if(on>.05){lite(u,-20,90,'#b8ff5a',.8*on);dot(u-7,-22,5,'#1a2a14');dot(u+8,-22,5,'#1a2a14')}}
 {const j=o.jaw??.3;poly([200,30,390,-6,384,40+60*j,300,82+70*j,210,86+40*j],'#140a14',K,7);for(let k=0;k<6;k++){poly([212+k*30,24-k*4,238+k*30,20-k*4,226+k*30,56-k*3],'#f4ecc8',K,3.6);poly([214+k*28,84+42*j-k*4,240+k*28,82+44*j-k*5,226+k*28,50+46*j-k*4],'#e4dcb8',K,3.6)}dot(262,-52,26,on>.05?'#ffce3a':'#2a3430',K,6);if(on>.05){dot(268,-50,10,'#c92a1a');lite(262,-52,90,'#ffce3a',.8*on)}line(232,-88,296,-70,K,12)}
 for(let k=0;k<3;k++){push(-150+k*110,-126,0,1);clinger(k%2,k+i,110,{coat:'drown'});pop()}pop()}
const Z13=t=>[[keyed([[0,1150],[9,1100],[12,1500],[16.6,800],[24.4,690],[26,980],[34,2600]],t,1),keyed([[0,240],[9,240],[12,-60],[24.4,-60],[26,-80]],t,1),-1],[keyed([[0,-1150],[6,-1500],[12,-1700],[16.6,-1010],[24.4,-930],[26.4,-1200],[31,-1250],[40,-1500]],t,1),keyed([[0,220],[6,100],[16.6,0],[24.4,0]],t,1),1]]
LV.push({num:'13',title:'THE DEAD FLEET',L:13,dur:43,pal:'grave',news:['co','ar'],join:{co:9.8,ar:10},guns:guns(13),
 cam:[[0,-60,60,.7],[4.4,-60,30,.72],[8.4,-120,-80,.8],[12.4,-200,-120,1.05],[15,-60,-60,.72],[19,-100,-60,.72],[23.6,-60,-80,.8],[25.6,-100,-60,.7],[31,-200,-100,.72],[36,0,40,.8],[43,60,200,.75]],
 build:{core:8.8,map:9.6},ups:t=>({tail:1}),thr:t=>t<11?.5:mix(.8,1.8,E(24.6,26,t)),scroll:t=>t<24.6?90*t:2214+520*(t-24.6),floor:t=>560+500*E(33,42,t),depth:t=>1900+100*t/33+600*E(33,43,t),
 sub:t=>[t>16.6&&t<24.6?8*sin(t*21):0,60*E(34,42,t),(t>16.6&&t<24.6?.012*sin(t*25):0)+.1*E(33,36,t)],alarm:t=>E(16.6,17,t)*(1-E(25,26,t)),pulse:t=>E(23,24.5,t)*(1-E(24.6,25.2,t)),
 crew:{co:[[-3,'core',150,0,3],[11,'coreL']],ar:[[-3,'map',60,0,3],[11.4,'chart']],au:[[-3,'helm']],ng:[[-3,'pump0']].slice(1).concat([[-3,'gal',60,0,0],[11.6,'coreR']]),tr:[[-3,'rackT'],[18,'torp',150,'tube',1],[24,'rackT']]},
 power:(k,t)=>t>17&&t<24.4&&(rand(floor(t*7)+k.length*3)<.2)?.4:1,
 horde:[{side:'U',from:5,to:36,gap:.36,mix:[0,1,2,4],rate:[[11,2.2]],kill:11},{side:'R',from:6,to:36,gap:.4,mix:[0,2,6,4],rate:[[11,2]],kill:11},{side:'L',from:6,to:36,gap:.4,mix:[0,1,2,3],rate:[[11,2]],kill:11},{side:'D',from:9,to:35,gap:.6,mix:[1,2,4],rate:[[13,1.4]],kill:13}],
 bossShots:[[17,24,.5,['torp','harp']],[27,33,.45,['flak']]],aim:t=>{const z=Z13(t);return t<26?[z[0][0]-200,z[0][1],80]:[z[1][0]+200,z[1][1],80]},
 sweeps:[[24.7,-100,-60,1500,'bubble',1500]],
 show:[[12.4,'REACTOR & MAP ROOM','please do not lick it',[-570,-430,840,300]]],
 warn:[[5,'THEY ARE NOT EMPTY!',0,300],[16.8,'THEY ARE SQUEEZING US!',0,300]],
 lines:[[2.6,'eg','So many submarines...',1.8],[7.4,'co','Pick us up! We have a sun!',2],[10,'ar','And a map! Mostly right!',1.9],[14,'gb','Two of them. Both sides!',1.9],[19,'id','The walls are talking!',1.9],[21.6,'co','Reactor at... all of it.',2],[24.9,'au','PUNCH IT!',1.4],[28,'tr','One is still behind us!',1.9],[33.2,'ar','A hole. A very deep hole.',2.1],[36,'au','Good. They will not follow.',2],[39.4,'gb','Why will they not follow?',2.2]],
 shake:[[10.2,14],[11,12],[16.6,26],[18,14],[19.4,16],[20.8,18],[22.2,18],[23.4,18],[24.7,28],[26.4,24],[32,24]],flashes:[24.7,26.4,32],
 far(t){for(let i=0;i<4;i++){const X=((i*980-SCR*.45)%3920+3920)%3920-1900;zsub(X,-60+150*(i%2)-90,i%2?1:-1,.42,i+5,{on:t>5+i*.3?.7:0,jaw:.1})}},
 inside(t){if(t>16.6&&t<25){crackArt(-520,-RH-60,.4*E(16.6,17.4,t),1,2);crackArt(230,-60,.4*E(17.6,18.4,t),1,6);leak(-536,-RH-90,0,.4*E(17,18,t));leak(-490,RH-90,0,.4*E(19,20,t))}},
 back(t){const [a,b]=Z13(t),on=E(4.6,5.2,t);if(t<26.4)zsub(a[0],a[1],a[2],1.08,1,{on,jaw:t>15?.4+.3*sin(t*7):.1,a:t>16.6?.03*sin(t*19):undefined});if(t<32)zsub(b[0],b[1],b[2],1.08,2,{on,jaw:t>15?.4+.3*sin(t*6):.1})},
 mid(t){const z=Z13(26.4)[0],w=Z13(32)[1];uboom(z[0]-60,z[1],t-26.4,330,4);uboom(w[0]+100,w[1],t-32,330,8);chips(26.4,z[0],z[1],26,['#4f6a5c','#7a3f2a','#8a9a7a'],{v:620,w:160});chips(32,w[0],w[1],26,['#4f6a5c','#7a3f2a','#8a9a7a'],{v:620,w:160});ringWave(24.7,SX-60,SY-60,1500,{d:1.2});if(t>16.6&&t<24.6)for(const p of [[326,-60],[-566,-140]])if(sin(t*31+p[0])>.1){const q=toW(...p);sparkle(q[0],q[1]+30*sin(t*17),(t*4)%.4,10,'#ffd24a',1.6)}},
 sfx:[[1,'creak'],[4.8,'horn'],[8.6,'engine'],[10.1,'thud'],[10.9,'thud'],[15,'engine'],[16.6,'mega'],[18,'creak'],[19.4,'creak'],[20.8,'creak'],[22.2,'creak'],[23,'charge'],[24.7,'sonic'],[24.8,'rocket'],[26.4,'mega'],[32,'mega'],[38,'eerie'],[41,'creak']]})
