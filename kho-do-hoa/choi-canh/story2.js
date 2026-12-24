// ---------- 6 ----------
LV.push({num:'6',title:"DON'T LOOK DOWN",L:6,dur:39,pal:'autumn',news:['it','fr'],join:{it:7.4,fr:7.9},
 cam:[[0,520,-250,1.25],[3.4,500,-240,1.6],[6,480,-250,1.45],[7.6,-420,-170,1.25],[10,-160,-240,1.2],[12.4,40,-420,1.05],[15.6,700,-330,1.05],[18.2,420,-280,1.45],[24,560,-280,1.4],[27,700,-230,1.25],[30.5,420,-300,1.0],[39,300,-420,.98]],
 build:{kitchen:11.6,cellar:14.8},bridge:(id,t)=>({sway:mix(30,4,E(24,29,t)),dip:[.52,14*(1-E(24,28,t))*(1+.6*sin(t*5))]}),
 crew:{jp:[[-3,480,-2*RH-7,'plank',1],[4.6,470,-2*RH-7,'cheer',1],[8.4,'shop',250,0,1],[13,'shop',210,'saw']],gb:[[-3,610,-2*RH-7,'crate',1],[2.6,'bunk',50,0,1],[16.6,'cellar',56,'barrel']],
  it:[[8.6,-190,0,0,3],[9,'gate',60,0,2],[12.6,'kitchen',120,'pot'],[16.4,236,-2*RH-7,0,2]],fr:[[8.8,-240,0,0,3],[9,'gate',90,0,2],[16.2,'cellar',40,'barrel'],[27.6,'cellar',60,'cheer']],vn:[[-3,'hut',60,0,1],[17.6,'hut',80,'scope'],[29,'hut',70,'cheer'],[32,'hut',30,'lantern']],mx:[[-3,'bunk',30,0,1],[28.4,'bunk',150,'cheer']],kr:[]},
 hide:(n,t)=>(n==='it'&&(t<8.6||t>17.4&&t<29))||(n==='fr'&&t<8.8),
 guns:[{k:'mg',n:'us',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'rifle',n:'id',x:-196,y:-RH-7,d:-1,ledge:1},{k:'ar',n:'br',x:1114,y:-RH-7,d:1,ledge:1},{k:'gb',x:-206,y:-2*RH-7,d:-1,from:19}],
 horde:[{d:-1,wall:-152,from:-9,to:33,gap:.6,mix:[0,1,2,3,7],top:120,rate:[[3,1.5],[20,2.4]],spread:80},{d:1,wall:1082,from:-9,to:32,gap:.55,mix:[0,1,2,3,4],top:210,far:760,rate:[[3,1.7],[30,2.2]],by:['ar'],spread:90},
  {d:1,path:[[RAV1-8,0],[834,0],[834,-170],[170,-170,'h']],from:-13,to:25,gap:.48,mix:[0,1,2],vc:1.7,dir:1,rate:[[3,.35],[18,0]],by:['mg'],reach:2000},{d:1,wall:152,cliff:RAV0+8,from:-8,to:30,gap:1.1,mix:[0,1,2],top:118,vc:1.2,rate:[[3,.8]],by:['mg'],spread:40}],
 sweeps:[[7.2,-900,-170,'knock',640]],
 pours:[[18.9,2.1,330,-2*RH+2],[21.7,2.1,470,-2*RH+10],[24.6,2.4,610,-2*RH+8]],drops:[[17.4,830,-2*RH-50],[19.6,828,-2*RH-50],[22,832,-2*RH-50],[24,829,-2*RH-50],[26.4,830,-2*RH-50],[20.6,1096,-2*RH-50],[25.2,1098,-2*RH-50]],
 show:[[12.5,'KITCHEN','soup of the day: LAVA',[-150,-544,300,136]],[15.7,'BARREL CELLAR','look out below',[840,-408,240,136]]],
 warn:[[3.4,'UNDER YOUR FEET!']],
 lines:[[2.8,'jp','Do not. Look. Down.',2.2],[5,'jp','I LOOKED DOWN!',1.8],[8.2,'it','Who ordered soup?',2],[10,'fr','And barrels. Many barrels.',2.2],[17.2,'gb','Mind your head!',1.9],[21.9,'it','Extra spicy!',2],[28.4,'mx','The bridge is clean!',2.1],[32.2,'vn','It is getting dark...',2.2],[35.2,'th','How dark?',1.5]],
 spots:{it:t=>t<8.6?[mix(-1500,-190,E(6.4,8.6,t))-22,-40]:t>17.4&&t<29?[itX(t)-70,-300]:null,fr:t=>t<8.8?[mix(-1700,-240,E(6.6,8.8,t)),-60]:null},
 shake:[[3.4,8],[5,8],[12.5,8],[15.7,8]],air:t=>({leaf:1}),
 dark:t=>.62*E(31,38,t),lamps:t=>lampRow(),beacons:i=>.6+.4*E(32,36,T),
 front(t){if(t>5.8&&t<9)scooter(mix(-1500,-190,E(6.4,8.6,t)),1,t<8.6?'it':'it',{dist:mix(-1500,-190,E(6.4,8.6,t)),gear:'chef',tilt:t<7?-.12:0,back:()=>{push(-96,-8);box(-34,-22,62,9,'#a8703e',K,3);dot(-8,-8,12,'#2c2744',K,3);cauldron(-4,-22,.62);pop()}})
  if(t>5.8&&t<8.8){const x=mix(-1700,-240,E(6.6,8.8,t));push(x,-24,x/28);dot(0,0,28,'#a8672f',K,3.4);line(-26,0,26,0,'#5a3018',3);dot(0,0,18,null,'#5a3018',3);pop();ball('fr',x,-54,21,1,{run:1,mood:3})}},
 mid(t){for(let i=0;i<7;i++){const t0=1+i*1.35,q=t-t0;if(q>0&&q<1.7){push(360+((i*97)%330),-2*RH+700*q*q,q*6);box(-13,-4,26,9,'#c98a4e',K,2.2,2);pop()}}
  if(t>17.4&&t<29){const x=itX(t),o=(S.lv.pours).some(p=>t>p[0]-.1&&t<p[0]+p[1]);soupCart(x,'it',o,t<27.2?1:-1)}},
 sfx:[[3.4,'creak'],[5,'creak'],[6.4,'engine'],[11.7,'grind'],[14.9,'grind'],[18.9,'fire'],[21.7,'fire'],[24.6,'fire']]})
function itX(t){return keyed([[17.4,236],[18.7,330],[21,330],[21.7,470],[23.8,470],[24.5,610],[27,610],[29,236]],t,1)}
// ---------- 7 ----------
const beamE=t=>keyed([[18.4,900,-700],[19.4,1200,-60],[21.6,1500,-50],[24,1120,-120],[26,760,-40],[28.4,1250,-60],[30.2,1700,-560],[31.6,1880,-640],[38,1890,-650]],t,1)
const beamEy=t=>keyed([[18.4,900,-700],[19.4,1200,-60],[21.6,1500,-50],[24,1120,-120],[26,760,-40],[28.4,1250,-60],[30.2,1700,-560],[31.6,1880,-640],[38,1890,-650]],t,2)
const beamW=t=>keyed([[21,-900],[23,-420],[25.4,-760],[28,-330],[31,-620],[34,-420],[38,-700]],t,1)
LV.push({num:'7',title:'NIGHT WATCH',L:7,dur:39,pal:'night',news:['kr','eg'],join:{kr:7.6,eg:8},
 cam:[[0,60,-380,1.3],[4,500,-420,1.0],[6,1200,-240,1.15],[10.6,1040,-240,1.3],[12.8,120,-480,1.1],[16.6,160,-560,1.35],[19.4,700,-330,.95],[23,860,-260,1.0],[25,-160,-300,.95],[28.6,300,-340,.85],[31,1250,-560,.85],[39,1330,-600,.9]],
 build:{radio:13.2},
 crew:{kr:[[-3,2100,0,'lantern',1],[4.4,1990,0,'lantern',1],[6,'dock',170,'lantern',1],[10.8,'radio',285,0,2,'lantern']],eg:[[-3,2200,0,0,1],[4.6,2070,0,0,1],[6.2,'dock',120,0,1],[11.2,'radio',90,'phone',2]],vn:[[-3,'hut',60,'scope',1],[14,'hut',30,'cheer'],[17,'hut',90,'scope']],fr:[[-3,'cellar',60,0,1],[8,'dock',60,0,1],[12,'cellar',70,'barrel']],it:[[-3,'kitchen',130,'pot'],[31,'kitchen',210,0,1]]},
 guns:[{k:'mg',n:'us',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'rifle',n:'id',x:-196,y:-RH-7,d:-1,ledge:1},{k:'ar',n:'br',x:1114,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'mx',x:1106,y:-7,d:1,from:7},{k:'gb',n:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',x:206,y:-2*RH-7,d:1,from:20}],
 horde:[{d:-1,wall:-152,from:-9,to:36,gap:.36,mix:[0,1,2,3,7],top:230,far:1000,rate:[[5,.5],[20,.6],[23,3.2],[36,2.4]],spread:120},{d:1,wall:1082,from:-6,to:34,gap:.32,mix:[0,1,2,3,4],top:250,far:900,rate:[[3,.4],[9,1.2],[18,.5],[19.6,4],[34,2.4]],spread:120},{d:1,wall:152,cliff:RAV0+8,from:-9,to:34,gap:.7,mix:[0,1,2],top:118,vc:1.2,rate:[[3,.5],[19,1.4]],by:['mg'],spread:40}],
 sweeps:[[8,1090,1500,'shot',900]],
 show:[[14.2,'RADIO ROOM','who else is out there?',[-150,-680,300,136]],[19,'SEARCHLIGHTS','saved from the east tower',[150,-690,110,140]]],
 warn:[[5.2,'A LIGHT WENT OUT!'],[31.7,'WHAT IS THAT?']],
 lines:[[2.9,'vn','I can not see a thing.',2],[6.4,'kr','OPEN THE DOOR!',1.7],[9,'eg','Our tower... it is gone.',2.3],[11.6,'kr','But I saved the lamp!',2.2],[16.6,'kr','Eyes shut, everyone.',1.8],[20.6,'us','Oh. There they are.',2],[25,'gb','Smile, gentlemen!',2],[29.4,'eg','I hear a bell... do you?',2.3],[34.6,'it','Tell me that is a hill.',2.4]],
 shake:[[8,6],[13.9,8],[33.8,14],[36,16]],air:t=>({fly:.4}),
 beacons:i=>i===2?1-E(4.9,5.3,T)*(rand(floor(T*14))<.5&&T<5.5?.4:1):1,
 dark:t=>mix(.64,.42,E(18.6,20,t)),power:()=>S&&T<18.5?.6:1,
 lamps(t){const o=lampRow(t<18.5?.7:1);const k=where('kr'),q=S.tracks.kr&&k;if(q&&t<18.4)o.push([q.x+16,q.y-26,210,1]);if(t>18.4)for(let i=1;i<9;i++){const u=i/8;o.push([mix(214,beamE(t),u),mix(-640,beamEy(t),u),60+190*u,.95,''])}if(t>21)for(let i=1;i<9;i++){const u=i/8;o.push([mix(-214,beamW(t),u),mix(-640,-50,u),60+180*u,.95,''])}for(const s of S.shots)if(t>s.t0&&t<s.t+.18)o.push([s.x,s.y,130,.9]);return o},
 far(t){},
 behind(t){if(t>29){const k=E(29,31,t),x=1900,y=-560;push();alpha(k);poly([1500,60,1560,-150,1700,-300,1840,-330,2010,-320,2180,-190,2300,60],'#101a3a',K,5);silhouette('#16204a',()=>knuckles(x,y,{s:1,hL:[x-2,y-20-60*abs(sin(t*7))],hR:[x+2,y-20-60*abs(cos(t*7))],fL:[x-80,y+250],fR:[x+80,y+250],mouth:t>33.6?1:.2}),.98);const f=E(31,31.6,t);if(f>0){eyeGlow(x-23,y-178,10,'#ff4a2a');eyeGlow(x+23,y-178,10,'#ff4a2a')}pop()}},
 mid(t){for(let i=0;i<16;i++){const x=[1250,1330,1410,1490,1580,1660,-300,-380,-470,-560,-640,-720,-820,1180,1740,-900][i];if(t<19||x<0&&t<22)eyesIn(x+12*sin(t*.7+i),-70-26*rand(i),1.1,'#d9ff6a',i*.7)}
  if(t>18.2)searchlight(206,-4*RH-7,atan2(beamEy(t)+640,beamE(t)-206),E(18.4,18.6,t),hypot(beamE(t)-206,beamEy(t)+640)+60,.9);if(t>20.8)searchlight(-206,-4*RH-7,atan2(590,beamW(t)+206),E(21,21.2,t),hypot(beamW(t)+206,590)+60,.9)},
 sfx:[[5,'zap'],[13.3,'grind'],[18.4,'thud'],[21,'thud'],[29.2,'bell'],[31.6,'bell'],[33.6,'roar']]})
// ---------- 8 ----------
const AS=1.05
function ape8(t){ // chest and limbs of Old Knuckles on tower B
 const deck=-3*RH-4;let x=960,y=deck-250*AS+8,o={s:AS,mouth:.25+.2*sin(t*3),front:'L'}
 if(t<10.7){const q=sat((t-9.3)/1.4);x=mix(2100,960,q);y=mix(-600,deck-255*AS,q)-420*4*q*(1-q);return{x,y,o:{...o,hL:[x-190,y-160],hR:[x+190,y-160],fL:[x-90,y+190],fR:[x+90,y+190],mouth:1,lean:-.2}}}
 const cr=E(17,18.6,t)*(1-E(24.3,24.7,t));x=mix(960,868,cr);y+=100*cr+30*exp(-4*(t-10.7))*cos((t-10.7)*9)
 const fL=[896,deck],fR=[1034,deck],bt=t>11.6&&t<16.6?1:0
 const SL=[x-109,y-74],SR=[x+109,y-74],ld=E(10.7,11.1,t);let hL=swing(SL,[x-190,y-160],[x-150,y+130],ld),hR=swing(SR,[x+190,y-160],[x+155,y+130],ld);if(bt){const u=E(11.6,11.85,t)*(1-E(16.3,16.6,t));hL=swing(SL,hL,[x-2,y+12-66*abs(sin(t*8))],u);hR=swing(SR,hR,[x+2,y+12-66*abs(cos(t*8))],u);o.mouth=.9}
 if(t>=17&&t<24.4){const g=E(17,18.4,t),p=E(18.6,24.3,t);hL=[mix(x-150,706,g),mix(y+130,-292-90*p-10*sin(t*13)*p,g)];hR=[mix(x+155,772,g),mix(y+130,-300-86*p,g)];o.lean=-.28*g;o.mouth=.3+.7*p;o.look=-.7}
 if(t>=24.4){const a=E(24.4,24.8,t),wh=E(25.7,26.15,t)-E(26.5,27.4,t),th=E(27.6,28,t);hL=swing(SL,swing(SL,[706,-390],[x-90,y-300],a),[x-290,y-40],wh);hR=swing(SR,[780,-390],[x+110,y-250],a);if(th>0)hL=swing(SL,hL,[x-260,y+60],th);o.mouth=1;o.look=-.6;o.lean=-.12*wh
  const st=E(28.6,29.4,t)*(1-E(31.2,31.5,t));if(st>0){const b=abs(sin((t-29)*4.2));hR=swing(SR,hR,[x+235,y+200-250*(1-b)],st);hL=swing(SL,hL,[x-235,y+200-250*b],st)}
  const bl=E(31.3,31.7,t);if(bl>0){hL=swing(SL,hL,[x-20,y-216],bl,-PI/2);hR=swing(SR,hR,[x+230,y-140+30*sin(t*9)],bl);o.lean=.1*sin(t*7)*bl-.25*E(32.6,33.4,t);o.front='L'}}
 if(t>=33.4){const q=t-33.4;x=mix(960,540,sat(q/1.3));y=deck-250*AS-260*q+720*q*q;o.lean=-3.4*q;const r=(a,l)=>[x+l*cos(a+o.lean),y+l*sin(a+o.lean)];const z=E(0,.3,q);return{x,y,o:{...o,hL:swing([x-109,y-74],[x-20,y-216],r(-2.4,300),z),hR:swing([x+109,y-74],[x+230,y-140],r(-.7,300),z),fL:r(2,240),fR:r(1.1,240),mouth:1}}}
 return{x,y,o:{...o,hL,hR,fL,fR}}
}
LV.push({ownLight:1,num:'8',title:'OLD KNUCKLES',L:8,dur:47,pal:'storm',news:['tr','ng'],join:{tr:5.8,ng:6},wind:.9,
 boss:{name:'OLD KNUCKLES',hp:[[10.9,1],[12,1],[16.8,.86],[31,.8],[33.4,.42],[45.4,.42]]},
 cam:[[0,1200,-230,1.15],[3.6,1450,-180,1.1],[7,1080,-260,1.15],[9.2,1240,-560,.85],[11,900,-500,.8],[14.4,960,-640,1.05],[17,760,-500,.9],[20,650,-460,.98],[24.2,650,-500,.98],[24.5,600,-540,.86],[27.4,540,-520,.84],[29,900,-520,.9],[31.4,640,-540,.84],[33.4,700,-520,.86],[35.2,600,-60,.72],[37.4,480,-300,.82],[40.4,960,-320,1.35],[43.4,120,-400,1.3],[47,480,-340,.86]],
 noroof:t=>t>10.7,noflags:t=>t>10.7,
 twist:t=>({B:{rot:.05*E(29,31,t)+.004*sin(t*9)*(t>11&&t<33?1:0),px:120,dy:10*exp(-5*max(0,t-10.7))*(t>10.7?1:0)}}),
 bridge:(id,t)=>t>=24.4?0:{sway:4+20*E(17.6,24,t),dip:[.82,-110*E(18.6,24.3,t)*(1+.08*sin(t*13))]},
 crew:{tr:[[6.4,1170,0,0,2],[7.4,'dock',180,0,2]],ng:[[6.6,1200,0,0,3],[7.8,'bunk',60,0,2],[11.4,'bunk',60,0,1],[25,'bunk',90,'cheer',1]],jp:[[-3,'shop',220,'saw'],[12,'shop',250,'plank'],[15.6,'bunk',30,0,1,'plank'],[20.6,'bunk',50,0,1],[36,'bunk',40,'wave',1]],fr:[[-3,'cellar',60,'barrel'],[10.9,'bunk',160,0,1],[36,'bunk',150,'wave',1]],kr:[[-3,'radio',230,'wrench'],[30.4,'radio',285,0,2]],eg:[[-3,'radio',90,'phone'],[36.4,'radio',110,'phone',1]],vn:[[-3,'hut',60,'scope',1],[25,'hut',118,'cheer',1],[37,'hut',124,'wave',1]],it:[[-3,'kitchen',130,'pot'],[24.8,'kitchen',250,0,1]],de:[[-3,'gate',120,'wrench'],[24.8,'shop',262,0,1]]},
 hide:(n,t)=>(n==='tr'||n==='ng')&&t<6.4,
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:200,y:-4*RH-7,d:1},{k:'ar',n:'br',x:1114,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'mx',x:1106,y:-7,d:1,to:6.8},{k:'tr',n:'tr',x:1130,y:-7,d:1,from:7.6}],
 horde:[{d:-1,wall:-152,from:-9,to:44,gap:.6,mix:[0,1,2,3,7],top:200,far:1000,rate:[[3,1.6],[44,2]],by:['gb','rifle'],spread:100},{d:1,wall:1170,from:-6,to:46,gap:.4,mix:[0,1,2,3,4],far:900,hold:1,rate:[[3,1],[8.6,3],[33,2.6],[36,1]],by:['tr','ar','rifle'],spread:130},{d:1,wall:1084,from:33,to:46,gap:.3,mix:[0,1,2],top:160,far:760,spread:50}],
 sweeps:[[4.2,1900,1180,'knock',560]],
 bossShots:[[11.6,17,.34,['gb','us','mg']],[18.8,24,.5,['mg']],[31.6,33.4,.16,['gb','us','mg']]],aim:t=>{const a=ape8(t);return[a.x,a.y-20,130]},
 show:[[6.9,'FLAME CANNON','roast zombie, extra crispy',[1080,-90,190,110]]],
 warn:[[11.3,'HE IS ON THE ROOF!',0,930],[20.4,'NOT THE BRIDGE!',0,930],[29.6,'THE STAIRS!',0,930],[37.6,'THE TEAM IS SPLIT!']],
 lines:[[6.4,'ng','Last stop! Everybody out!',2.2],[8.6,'eg','The bell. It is HERE.',1.8],[13.4,'br','Get off my roof!',1.9],[17.6,'jp','Why is he smiling?',2],[31.4,'kr','Look at me, ugly!',1.9],[35.6,'us','Down he goes!',1.8],[40,'mx','No bridge. No stairs.',2.2],[43,'vn','HOLD ON! WE ARE COMING!',2.6]],
 shake:[[9.2,6],[10.7,26],[12,8],[13,8],[14,8],[15,8],[16,8],[20,7],[22,9],[24.4,28],[26.15,22],[29.2,16],[29.95,16],[30.7,18],[33.4,16],[35.6,14]],flashes:[2.6,9.1,24.5,33.4,39],air:t=>({rain:1}),storm:1,
 beacons:i=>i===2?0:1,
 front(t){const bx=mix(2300,1210,E(3,5.8,t));if(t>2.6&&t<33.5){const away=t>29?0:0;truck(bx,8,{dist:-bx,d:-1,c0:'#ffd23a',c1:'#d98a1e',n:t<6.4?'ng':0,load:()=>{blob([-100,-36,-100,-96,20,-96,26,-36],vert(-96,60,'#ffd23a','#d98a1e'),K,3.6,.12);for(let i=0;i<3;i++)box(-90+i*36,-84,28,24,'#bfe6ff',K,2.4,3);box(-100,-54,126,9,'#2a2436');if(t<6.4)ball('tr',-54,-112,19,1,{mood:3});flame(-20,-98,16,22)}})}},
 back(t){if(t>9.2&&t<10.7){const a=ape8(t);knuckles(a.x,a.y,a.o)}},
 mid(t){  // the old bridge, in two pieces
  if(t>=24.4){torn(150,-2*RH-2,1,t-24.4,13);if(t<28.05){const a=ape8(t),h=a.o.hL,q=t-24.4,wh=E(25.7,26.15,t)-E(26.4,27.2,t);let X=h[0],Y=h[1];for(let i=0;i<13;i++){const an=mix(PI/2+.5*sin(t*6-i*.4),PI-.08+.02*i,wh),u=X+27*cos(an),v=Y+27*sin(an);line(X,Y,u,v,K,6);line(X,Y,u,v,'#d9b06a',3);push((X+u)/2,(Y+v)/2,an);box(-12,-4,24,10,i%3?'#c98a4e':'#a96d38',K,2.2,2);box(-2,-34,4,32,'#d9b06a',K,1.6);pop();X=u;Y=v}}
   else if(t<29.4){const q=t-28.05;push(mix(690,500,q/1.3),mix(-560,BED,sat(q/1.25)**1.7),q*3);for(let i=0;i<13;i++){push((i-6)*26,10*sin(i*.6+t*5));box(-12,-4,24,10,i%3?'#c98a4e':'#a96d38',K,2.2,2);pop()}pop()}splash(29.3,500,.8)}
  chips(24.4,560,-300,22,['#c98a4e','#a96d38','#d9b06a'],{v:420});chips(26.15,206,-330,12,['#8a5228','#c98a4e'],{v:300});chips(10.7,960,-460,26,['#6f8fd0','#3a5296','#8fa6c4'],{v:460,w:110});for(const s of [29.2,29.95,30.7])chips(s,1050,-300,10,['#d9a55a','#8a5228'],{v:300,w:50})
  if(t>=26.15&&t<26.8)shock(206,-330,t-26.15,240,'#ffe0a0')
  if(t>=10.7&&t<36){const a=ape8(t);if(a.y<BED+200)knuckles(a.x,a.y,a.o)}splash(35.05,560,1.7)
  searchlight(-206,-5*RH-9,PI-.5+.3*sin(t*.6),.5,1100,.85);if(t>30.6&&t<33.6){const a=ape8(t);searchlight(206,-5*RH-9,atan2(a.y-180+5*RH+70,a.x-206),E(31.1,31.3,t),hypot(a.x-200,a.y+500)-20,.85);lite(a.x,a.y-180,190,'#fff6cc',E(31.2,31.4,t))}else searchlight(206,-5*RH-9,.6+.3*sin(t*.5),.55,1100,.85)},
 sfx:[[3,'engine'],[8.2,'bell'],[9.4,'roar'],[10.7,'crash'],[12.2,'drumfist'],[17,'roar'],[24.4,'mega'],[26.15,'crash'],[29.2,'crash'],[30.7,'crash'],[31.2,'thud'],[33.4,'roar'],[35.05,'splash']]})
// ---------- 9 ----------
const cab9=t=>{const s=136*E(19.8,20.5,t);return{ax:270,ay:-3*RH-94,bx:856,by:-3*RH-64+s,s}}
const bas9=t=>{const k=cab9(t),u=keyed([[12.6,1],[13.6,0],[14.6,0],[18.4,1],[19.2,1],[21.4,0],[24.6,0],[27.6,.32],[33.4,.62],[35.2,1],[44,1]],t,1),x=mix(k.bx-24,k.ax+34,u);return[x,mix(k.by,k.ay,(k.bx-x)/(k.bx-k.ax))+34*4*u*(1-u)+4*sin(t*2)]}
function ape9(t){ // out of the ravine, up the wreck, and down again
 const up=E(25.2,28.6,t),o={s:AS,mouth:.6+.4*sin(t*4),front:'L',look:-.5}
 let x=mix(690,640,up),y=mix(760,40,up)
 let hL=[mix(690,560,up),mix(560,-230,up)],hR=[mix(730,796,up),mix(500,-150,up)],fL=[x-60,y+240],fR=[x+80,y+230]
 if(t>25.2&&t<33.6)o.front='R';
 if(t>28.6){const b=bas9(t),g=max(0,sin((t-28.8)*2.55))**2;hL=[mix(x-80,b[0]+20,g),mix(y-190,b[1]+128,g)];y+=-26*g;o.mouth=.4+.6*g;o.lean=-.12*g}
 const on=E(33.4,34.8,t);if(on>0){x=mix(x,900,on);y=mix(y,-2*RH-250*AS+136-20,on);hL=swing([x-109,y-74],hL,[720,-400],on);hR=swing([x+109,y-74],hR,[800,-392],on,-PI/2);fL=[mix(fL[0],880,on),mix(fL[1],-2*RH+136-6,on)];fR=[mix(fR[0],1010,on),mix(fR[1],-2*RH+136-6,on)];const p=t>34.8?.5+.5*sin((t-34.8)*7):0;x+=18*p;hL[0]+=26*p;hR[0]+=26*p;o.lean=.16*on+.06*p;o.mouth=1}
 if(t>37.5){const q=t-37.5;x=mix(918,1000,sat(q/.5))-560*max(0,q-.5);y=-2*RH-250*AS+116-60*q+560*max(0,q-.25)**2;const l=mix(.2,-2.8,sat(q/1.7));o.lean=l;const r=(a,d)=>[x+d*cos(a+l),y+d*sin(a+l)];const b=ape9(37.5),z=E(0,.4,q),f=(n,sx,w)=>swing([x+sx,y+(sx%2?120:-74)],[x+b.o[n][0]-b.x,y+b.o[n][1]-b.y],w,z);return{x,y,o:{...o,hL:f('hL',-110,r(-2.5,310)),hR:f('hR',110,r(-.6,310)),fL:f('fL',-55,r(2.1,240)),fR:f('fR',55,r(1,240)),mouth:1}}}
 return{x,y,o:{...o,hL,hR,fL,fR}}
}
const BSIX=['fr','jp','ng','mx','tr','br'],land9=(n,x)=>[x,-3*RH-7]
LV.push({num:'9',title:'THE STAIRS ARE GONE',L:9,dur:45,pal:'rain',news:['ph','co'],join:{ph:6.4,co:6.6},wind:.6,noflags:1,
 boss:{name:'OLD KNUCKLES',hp:[[27.6,.42],[29,.42],[33,.28],[37.5,.24],[39.4,0]]},
 cam:[[0,960,-340,1.35],[3.4,700,-320,1.0],[5.6,-420,-180,1.15],[8.6,-60,-300,1.1],[10.8,230,-440,1.25],[12.4,560,-420,1.05],[14.8,640,-430,1.25],[18.4,340,-430,1.3],[20.2,940,-260,1.1],[23.4,880,-300,1.2],[26,660,-120,.85],[29,520,-330,1.15],[33.2,480,-330,1.15],[35.6,620,-380,.95],[37.3,560,-400,1.0],[39,640,40,.72],[41.4,120,-430,1.35],[45,90,-450,1.45]],
 parts:{winch:9.8},noroof:()=>1,noTower:['B'],
 twist:t=>({B:{rot:.05+.03*E(20,21,t)+.004*sin(t*8),px:120,dy:136*E(19.8,20.5,t)},A:{rot:.045*E(34.6,35.6,t)*(1-E(37.5,37.8,t))*(1+.3*sin(t*7))-.02*exp(-4*max(0,t-37.5))*(t>37.5?sin((t-37.5)*12):0),px:150}}),
 lost:t=>({B0:E(19.8,20.6,t)*.98,B2:E(37.5,39.2,t),B1:E(37.7,39.5,t)}),
 crew:{fr:[[-3,900,-3*RH-7,'wave',1],[14.7,900,-3*RH-7],[18.9,236,-3*RH-7,0,3,0,1],[20.6,'kitchen',240,'cheer'],[27,'kitchen',250,0,1],[39.4,'kitchen',240,'cheer']],jp:[[-3,930,-3*RH-7,'cheer',1],[14.7,900,-3*RH-7],[18.9,214,-3*RH-7,0,3,0,1],[20.4,'kitchen',200,0,3],[33,'kitchen',282,'pull',1],[37.6,'kitchen',260,'cheer']],ng:[[-3,960,-3*RH-7,'wave',1],[14.7,900,-3*RH-7],[18.9,196,-3*RH-7,0,3,0,1],[20.6,'kitchen',160,0,3],[33,'kitchen',262,'pull',1],[37.6,'kitchen',230,'cheer']],
  mx:[[-3,990,-3*RH-7,0,1],[24.8,900,-3*RH-7],[35.4,232,-3*RH-7,0,3,0,1],[36.4,'kitchen',210,0,1],[39.4,'kitchen',200,'cheer']],tr:[[-3,1020,-3*RH-7,0,1],[24.8,900,-3*RH-7],[35.4,200,-3*RH-7,0,3,0,1],[36.4,'kitchen',180,0,1],[39.4,'kitchen',170,'cheer']],br:[[-3,1050,-3*RH-7,0,2],[10.4,900,-3*RH-7,0,2],[39.2,230,-3*RH-7,0,3,0,1],[40,'kitchen',258,'cheer']],
  ph:[[6.6,-250,0,0,2],[7,'gate',50,0,2],[9.4,'kitchen',285,'crank',2]],co:[[6.8,-290,0,'rope',2],[7.2,'gate',90,'rope',2],[9.8,'kitchen',255,'rope',2],[39.4,'kitchen',130,'cheer']],vn:[[-3,'hut',118,'cheer',1],[34.4,'hut',90,0,2],[35.2,238,-3*RH-7,'saw',2],[37.6,238,-3*RH-7,0,2],[40.4,'kitchen',290,'cheer']],kr:[[-3,'radio',285,0,1]],eg:[[-3,'radio',110,'phone',1]],it:[[-3,'kitchen',130,'pot'],[41,'kitchen',100,'cheer']],de:[[-3,'shop',240,'wrench',1]]},
 hide:(n,t)=>((n==='ph'||n==='co')&&t<6.6)||(['fr','jp','ng'].includes(n)&&t>14.7&&t<18.9)||(['mx','tr'].includes(n)&&t>24.8&&t<35.4)||(n==='br'&&t>36.2&&t<39.2),
 look:(n,t)=>BSIX.includes(n)&&t<36.2&&where(n)?.x>800?{}:{},
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:200,y:-4*RH-7,d:1}],
 horde:[{d:-1,wall:-152,from:-9,to:42,gap:.7,mix:[0,1,2,3,7],top:200,far:1000,rate:[[3,1.6],[44,2]],by:['gb','rifle'],spread:100},{d:1,wall:1084,from:-14,to:32,gap:.3,mix:[0,1,2,3],top:240,far:760,rate:[[3,1.1],[34,1.4]],by:['us','gb'],reach:4000,spread:120},{d:1,path:[[1700,0],[836,0],[836,-250]],from:-16,to:18,gap:.55,mix:[0,1,2],rate:[[3,1.5],[19,1.5]],by:['mg','gb'],reach:4000}],
 sweeps:[[5.4,-900,-240,'knock',620],[20.2,820,1200,'knock',900],[38,780,1300,'knock',700]],
 bossShots:[[28.8,33.2,.36,['mg','gb','us']],[35,37.3,.5,['gb','us']]],aim:t=>{const a=ape9(t);return[a.x,a.y-20,120]},
 show:[[10.4,'RESCUE WINCH','one basket, one cable',[150,-520,170,130]]],
 warn:[[19.9,'THE FLOOR IS GOING!'],[27.4,'HE IS BACK!',0,300],[35.4,'HE HAS THE CABLE!',0,930]],
 lines:[[2.9,'fr','They are on the stairs!',2],[5.2,'jp','We HAVE no stairs!',1.8],[7.2,'ph','Somebody call a winch?',2.1],[11.7,'br','Same trick, other way!',2.1],[14.6,'ph','Three at a time!',1.9],[20.9,'br','GO! I will be last!',2.2],[29.4,'mx','FASTER! FASTER!',2],[33.6,'br','Come here, monkey.',1.6],[36.4,'vn','Jump, Brazil! NOW!',1.7],[40.6,'br','Six of six.',2],[42.8,'vn','Nobody gets left behind.',2.2]],
 spots:{ph:t=>t<6.6?[mix(-1700,-300,E(4,6.4,t)),-70]:null,br:t=>t>36.2&&t<39.2?swing9(t):null,mx:t=>t>24.8&&t<35.4?[bas9(t)[0],bas9(t)[1]+70]:null},
 shake:[[6.2,6],[19.9,20],[20.5,16],[27.8,10],[30.8,9],[34.8,14],[35.7,9],[36.6,9],[37.5,22],[39.3,18]],flashes:[3.6,27.6,37.5],air:t=>({rain:1}),storm:.6,beacons:i=>i===2?0:1,
 back(t){if(t>24.6&&t<28.7){const a=ape9(t);knuckles(a.x,a.y,a.o)}},
 mid(t){torn(150,-2*RH-2,1,20+t,13,{wild:0});
  const x=mix(-1700,-330,E(4,6.4,t));if(t>3.6&&t<41)truck(x,8,{dist:x,d:1,c0:'#e8f0f8',c1:'#8fa6c4',n:t<6.6?'ph':0,load:()=>{blob([-104,-36,-104,-92,18,-92,24,-36],vert(-92,56,'#ff5a7a','#b0203a'),K,3.6,.1);for(let i=0;i<4;i++)box(-96+i*29,-80,21,20,'#bfe6ff',K,2.2,3);stripes(-104,-52,128,10,'#ffd23a','#3c7ff0');if(t<6.6){ball('co',-40,-108,18,1,{mood:3})}if(t<9){for(let i=0;i<3;i++)dot(-84+i*6,-108,15,null,i%2?'#d9a55a':K,6)}}})
  const k=cab9(t);
  if(t>11.4){const q=E(11.4,12,t);if(t<37.5){pole(k.bx,k.by-14,k.by+70,6,['#c9a06a','#8a6236','#5a3a22'],0);const b=bas9(t);if(q<1){const X=mix(k.bx,k.ax,q),Y=mix(k.by,k.ay,q);ropeTo(k.bx,k.by,X,Y,20,5);push(X,Y,PI+.05);c.drawImage(I.x_bolt,-60,-9,100,14);pop()}else if(t<12.6)ropeTo(k.bx,k.by,k.ax,k.ay,30,5);else{const tp=onTower(k.ax,k.ay),pull=t>34.8;if(pull){const a=ape9(t);ropeTo(tp[0],tp[1],a.o.hL[0],a.o.hL[1],4,6)}else{ropeTo(tp[0],tp[1],b[0],b[1],0,5);ropeTo(b[0],b[1],k.bx,k.by,0,5)}
     basket(b[0],b[1]+98,t>14.7&&t<18.9?['fr','jp','ng']:t>24.8&&t<35.4?['mx','tr']:[],{mood:t>24.8?1:3,a:t>28.6&&t<33.4?.22*sin(t*5):.06*sin(t*2)})}}
   else{const e=t-37.5,tp=onTower(k.ax,k.ay);for(let i=0;i<1;i++){curve([tp[0],tp[1],tp[0]+10+50*exp(-3*e),tp[1]+80,tp[0]+30*sin(e*5)*exp(-e),tp[1]+170],K,8);curve([tp[0],tp[1],tp[0]+10+50*exp(-3*e),tp[1]+80,tp[0]+30*sin(e*5)*exp(-e),tp[1]+170],'#d9b06a',4)}}}
  chips(19.8,960,-60,26,['#6a86a8','#d2a05a','#8a5228'],{v:380,w:110});chips(37.6,960,-200,26,['#6a86a8','#a8672f','#8a5228'],{v:420,w:120});if(t>19.8&&t<21.6)for(let i=0;i<14;i++)puff(840+i*18,-20-30*rand(i)*(t-19.8),60+70*(t-19.8),i,.7*(1-(t-19.8)/1.8))
  if(t>=28.7&&t<40){const a=ape9(t);if(a.y<BED+260)knuckles(a.x,a.y,a.o)}splash(39.3,700,1.8);splash(39.6,560,1.2)
  if(t>36.2&&t<39.2){const p=swing9(t),tp=onTower(270,-3*RH-94);ropeTo(tp[0],tp[1],p[0],p[1]-20,0,5);ball('br',p[0],p[1],21,-1,{mood:3})}
  if(t>37.35&&t<37.7)sparkle(262,-3*RH-90,t-37.35,14,'#fff0c0',2)},
 sfx:[[4,'engine'],[10,'grind'],[11.4,'bolt'],[14.8,'winch'],[19.8,'crash'],[24.9,'winch'],[27.4,'roar'],[31,'roar2'],[34.8,'creak'],[37.45,'bolt'],[37.7,'roar'],[39.3,'splash'],[42,'bell']]})
function swing9(t){const q=sat((t-36.2)/2.9),k=[270,-3*RH-94];if(q<.18){const u=q/.18;return[mix(890,700,u),mix(-3*RH+110,-3*RH+60,u)-60*u*(1-u)*4]}const a=mix(1.12,-.06,E(.18,1,q)),l=mix(480,80,E(.55,1,q));return[k[0]+l*sin(a),k[1]+l*cos(a)]}
// ---------- 10 ----------
LV.push({num:'10',title:'UP AND RUNNING',L:10,dur:41,pal:'dawn',news:['ca','au'],join:{ca:5.6,au:9.4},
 cam:[[0,40,-420,1.25],[3.4,-520,-200,1.1],[6.6,-560,-190,1.2],[9.2,-560,-420,1.0],[11,-560,-240,1.15],[16,-540,-330,1.1],[19.2,-330,-380,1.0],[23,-560,-240,1.35],[26,-260,-420,1.05],[30,-900,-230,1.0],[33.4,-720,-240,1.1],[36.4,-300,-420,.85],[41,-120,-500,.78]],
 build:{garage:7.4,clinic:12.2,lift:15.4},parts:{shaft:19},noTower:['C'],lift:t=>t<20?0:(t-20)*90,liftCrew:t=>t>21?['de','sa'].slice(0,1):[],
 bridge:(id,t)=>id==='AC'?(t<17.4?0:{extend:E(17.4,19,t),sway:2}):0,
 crew:{ca:[[5.8,-560,0,'log',2],[8.4,'garage',60,'hammer'],[15.8,'garage',60,0,3],[17,'lift',90,'crank',2],[36,'lift',60,'cheer']],au:[[10.4,-540,0,'cheer',3],[13.2,'clinic',130,'tray',2]],br:[[-3,'kitchen',240,'lie',1],[8,'kitchen',240,'lie',1],[19.4,'clinic',62,'lie',1],[25.4,'clinic',80,'cheer'],[35,'clinic',80,'cheer']],jp:[[-3,'kitchen',190,'lie',1],[19.8,'clinic',172,'lie',1],[25.8,'clinic',170,'cheer']],de:[[-3,'gate',100,'wrench'],[35.4,'gate',60,'cheer']],tr:[[-3,'shop',100,'hammer'],[19.4,'garage',120,'hammer'],[27.4,-760,0,0,2]],ng:[[-3,'shop',60,0,1],[18,'garage',170,'wrench'],[36,'garage',170,'cheer']],vn:[[-3,'hut',-60,0,1],[4,'hut',-118,'scope'],[36,'hut',-110,'cheer']],ph:[[-3,'kitchen',285,'crank']]},
 hide:(n,t)=>(n==='ca'&&t<5.8)||(n==='au'&&t<10.4)||(n==='de'&&t>21),
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:-200,y:-4*RH-7,d:-1},{k:'tr',x:-800,y:-7,d:-1,from:28.4},{k:'ar',x:-776,y:-2*RH-7,d:-1,ledge:1,from:20.6}],
 horde:[{d:-1,wall:-820,from:-3,to:39,gap:.42,mix:[0,1,2,3,4],hold:1,far:800,rate:[[3,1.5],[20.6,2.4],[28.6,3.6],[40,3.6]],spread:100},{d:1,wall:152,cliff:RAV0+8,from:-8,to:38,gap:.9,mix:[0,1,2],top:118,vc:1.2,rate:[[3,1.2],[40,1.4]],by:['mg','gb'],spread:40}],
 sweeps:[[5.2,-1400,-760,'knock',800],[33.7,-1300,-820,'boom',2200]],
 show:[[8.3,'REPAIR GARAGE','tower number three',[-740,-136,240,136]],[13.1,'CLINIC','patch up the heroes',[-740,-272,240,136]],[20,'CARGO LIFT','no more ladders',[-250,-560,90,560]]],
 warn:[[28,'BATTERING RAM!']],
 lines:[[2.8,'it','Everybody hurts...',2],[6,'ca','Morning! I brought trees.',2.2],[9.8,'au',"G'day! Doctor is in!",2],[17.6,'ca','Now you get a lift.',2],[21.6,'br','Is it bad, doctor?',1.9],[23.8,'au','You need a new hat.',2],[29.6,'ca','That door is NEW!',1.9],[34.4,'tr','Toasted.',1.6],[37.4,'vn','Two towers again!',2.2]],
 shake:[[5.4,8],[8.2,8],[13,7],[16.2,7],[30.8,10],[32,12],[33.7,20]],air:t=>({leaf:.2}),beacons:i=>i===2?0:1,
 mid(t){const x=mix(-2100,-470,E(3.2,5.6,t));if(t>3&&t<30)truck(x+(t>19?0:0),8,{dist:x,d:1,c0:'#ff6a5a',c1:'#b0202a',n:t<5.8?'ca':0,load:()=>{for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)if(t<9+j*3||i>j){dot(-86+i*34+j*17,-52-j*28,15,'#c98a4e',K,3);dot(-86+i*34+j*17,-52-j*28,7,null,'#8a5228',2)}}})
  // the flying doctor
  if(t>7.2&&t<11){const q=(t-7.2)/3.8,X=mix(1100,-2400,q);push(X,-900,-.04,-1.5,1.5);blob([-90,-10,-60,-26,30,-28,60,-10,30,6,-70,2],vert(-28,34,'#ffffff','#a9b6cc'),K,3.4);poly([-10,-14,30,-14,10,4,-30,4],'#e8323c',K,3);poly([-84,-14,-100,-46,-76,-46,-62,-18],'#e8323c',K,3);dot(28,-18,7,'#6fd4ff',K,2.4);box(66,-34,4,46,'#8b97b0aa',K,1.4);box(-34,-20,14,5,'#e8323c');box(-30,-24,5,14,'#e8323c');pop()}
  if(t>8.6&&t<10.4){const q=(t-8.6)/1.8,X=mix(-420,-540,q)+20*sin(t*3),Y=mix(-880,-10,q);canopy(X,Y,['#ffd23a','#2f9a5a'],1.1);ball('au',X,Y-20,21,-1,{mood:3,gear:'medic'})}
  // the ram: brutes under one long log with an iron head
  if(t>25.6&&t<33.8){const go=E(26,30.4,t),hit=max(0,sin((t-30.4)*5.2))*(t>30.4?1:0),X=mix(-1700,-1010,go)+44*hit;for(let i=0;i<4;i++){push(X-190+i*110,8+4*(i%2),0,1,1);zed(3,i+3,168,X);pop()}push(X,-112);log(-250,0,470,26);poly([216,-34,286,-22,300,0,286,22,216,34],'#8b97b0',K,4);for(const u of [-160,0,150])box(u,-29,18,58,'#5d6a86',K,3,2);pop();for(const s of [30.7,31.95])if(t>s&&t<s+.4)sparkle(-740,-110,t-s,14,'#ffe0a0',2)}
  if(t>=33.7)boom(-1010,-90,t-33.7,150,4);chips(33.7,-1010,-110,22,['#c08a52','#8a5a34'],{v:480,w:200});flareUp(32.3,-770,-420,-380)
  if(t>32.6&&t<33.7){const q=(t-32.6)/1.1,X=mix(-800,-1010,q),Y=mix(-300,-80,q)-150*4*q*(1-q);push(X,Y,-q*9);barrel(0,16,1.2);pop();flame(X,Y-10,16,26)}},
 sfx:[[3.2,'engine'],[7.4,'grind'],[8,'engine'],[12.3,'grind'],[15.5,'grind'],[19,'winch'],[30.7,'thud'],[31.95,'thud'],[33.7,'mega']]})
