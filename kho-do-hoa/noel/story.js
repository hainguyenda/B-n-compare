
// ===================== The story =====================
const HOME={us:['workshop',52,'hammer','pack',250,'giftf'],vn:['workshop',96,'giftf','load',92,'gift'],ca:['hearth',152,'log','garage',120,'wrench'],se:['hearth',58,'log','workshop',150,'hammer'],jp:['armory',104,'crank','workshop',215,'wrench'],pl:['armory',30,'bucket','hearth',120,'log'],de:['hearth',40,'wrench','generator',60,'wrench'],gb:['workshop',250,'phone','radio',60,'phone'],tr:['generator',122,'crank','generator',26,'wrench'],it:['kitchen',130,'tray','infirmary',60,'tray'],kr:['pack',70,'wrench','load',30,'gift'],fr:['pack',214,'giftf','sort',150,'gift'],br:['garage',60,'wrench','load',70,'gift'],mx:['garage',150,'hammer','pack',30,'gift'],ph:['infirmary',160,'bell','bells',150,'bell'],au:['infirmary',30,'tray','garage',100,'wrench'],in:['decor',150,'star','bells',60,'hammer'],eg:['decor',50,'lantern','bells',240,'wrench'],th:['sort',96,'gift','vaultL',100,'gift'],ng:['vault',80,'gift','vaultL',60,'gift'],sa:['vault',226,'gift','vaultR',120,'gift'],za:['radio',120,'phone','radio',180,'lantern'],co:['kitchen',176,'tray','decor',110,'giftf'],ar:['garage',180,'wrench','radio',30,'phone'],id:['decor',96,'candle','sort',170,'gift']}
const LV=[],JOIN={us:1,vn:1,ca:2,se:2,jp:3,pl:3,de:4,gb:5,tr:5,it:6,kr:6,fr:6,br:7,mx:7,ph:8,au:8,in:9,eg:9,th:9,ng:10,sa:10,za:11,co:11,ar:12,id:12}
const pines=(xs,s=1)=>{for(const [i,x] of xs.entries())pine(x,-14+(i%3)*3,(250+90*rand(i*7+x))*s,i)}
const SIL=createCanvas(1920,1080)
function silhouette(col,fn,a=1){const o=c,m=c.getTransform(),x=SIL.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,1920,1080);c=x;init();const k=1920/o.canvas.width;x.setTransform(m.a*k,m.b*k,m.c*k,m.d*k,m.e*k,m.f*k);fn();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.globalAlpha=1;x.fillStyle=col;x.fillRect(0,0,1920,1080);c=o;c.save();c.setTransform(1/k,0,0,1/k,0,0);c.globalAlpha=a;c.drawImage(SIL,0,0);c.restore()}
const eyesIn=(x,y,s=1,col='#6ff0ff',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
function lob(t0,d,x0,y0,x1,y1,r,H=160){ // the boss throws a snow boulder
 const q=(T-t0)/d;if(q<0)return;if(q<1){const x=mix(x0,x1,q),y=mix(y0,y1,q)-H*4*q*(1-q);for(let i=1;i<6;i++){const e=max(0,q-i*.04);puff(mix(x0,x1,e),mix(y0,y1,e)-H*4*e*(1-e),r*1.3,i,.4)}push(x,y,T*7);blob([-r,0,-r*.7,-r*.75,0,-r,r*.75,-r*.7,r,0,r*.7,r*.7,0,r,-r*.7,r*.75],radial(0,0,r*1.1,'#fff','#dcebfa','#86a8d4'),K,4);twig(r*.4,-r*.5,r*.8,-.7,1,4);pop()}
 else{const a=T-t0-d;if(a<1.5){for(let i=0;i<18;i++){const b=-PI*rand(i+t0),v=r*(5+7*rand(i*3)),e=(1-exp(-2*a))/2;dot(x1+cos(b)*v*e,y1+sin(b)*v*e+330*a*a,r*.24*(1-a/1.5)*(.6+rand(i)),'#fff','#9cc4e8',1.6)}for(let i=0;i<8;i++)puff(x1+(i-3.5)*r*.5*(1+a),y1-r*.4*a*(i%3),r*(1.2+1.6*a),i,.8*(1-a/1.4))}}
}
const spin=(a,b)=>(T-a)/(b-a)
const treeAt=()=>-3*RH-20
// Everything outside that belongs to the late fort
function outworks(o={}){ // walls, towers, gate
 const h=o.h??430
 if(o.tl!==0)tower(-634,h*(o.tl??1),-1);if(o.tr!==0)tower(634,h*(o.tr??1),1)
}
function wallsAt(x,h,o={}){if(o.l!==0)iceWall(-x,h,-1,o.lo);if(o.r!==0)iceWall(x,h,1,o.ro)}
// ---------- 0 · Opening: the last night, already in progress ----------
LV.push({num:'?',title:'',L:12,dur:9,pal:t=>t>5?'dark':'ember',nohud:1,nocard:1,wind:.5,storm:t=>.25+.3*E(3,5.6,t),away:[],
 cam:[[0,-120,-470,.7],[3.2,60,-500,.78],[4.6,120,-560,.86],[6.2,520,-560,1.02],[9,620,-600,1.16]],
 guns:[['snow','us','r-1',-1,-250],['candy','kr','r1',1,260],['heat','de','r2',1,470],['mortar','in','r-2',-1,-460],['bell','ph','r1',1,320]].map(q=>({k:q[0],n:q[1],y:q[2],d:q[3],x:q[4]})),
 horde:[{d:1,wall:880,from:-12,to:5,gap:.16,mix:[0,1,2,3,7,0,5,1],h:170,far:900,rate:[[0,3.4],[4,3.4],[5,0]]},{d:-1,wall:-880,from:-12,to:5,gap:.2,mix:[0,2,1,7,4,3,0],h:170,rate:[[0,3],[4.4,3],[5,0]]}],
 shake:[[3.9,22],[5,8]],lights:t=>1-E(3.9,5.3,t),power:(x,y)=>1-E(3.9,5.4,T-(y+1000)*-.0*T)*1*sat((T-3.9-(y+980)/980*1.25)*5),
 behind(t){const s=1.42,x=1020-150*E(0,4,t);if(t<5.2){silhouette('#140c34',()=>{push(x,40,0,s);frostKing({arm:E(2.6,3.6,t)-.9*E(3.75,3.95,t),hand:.5,mouth:.6});pop()},.93)}else{const g=E(5.2,6,t);lite(x+30,-620,1050,'#3f8fe8',.95*g);lite(x+30,-700,560,'#8fe6ff',.6*g);silhouette('#0a0f33',()=>{push(x,40,0,s);frostKing({arm:.2+.75*E(6.2,8,t),hand:.5+.4*E(5.6,8,t),mouth:.7});pop()},1)}const y0=40+(-419)*s;for(const [u,r] of [[-80,17],[-14,21]]){const X=x+u*s,Y=y0+3*s*sin(T*1.5);dot(X,Y,r*.62*s,'#8ff6ff');lite(X,Y,r*(4+2*E(5,7,t))*s,'#4fe0ff',.95)}if(t>3.7&&t<5.2){const q=t-3.85;if(q>0)shock(x+150,-60,q*.6,900,'#8ff0ff')}},
 back(t){bigTree(0,treeAt(),500,{lit:1-E(4,5.2,t),star:t<4?2:1})},
 mid(t){outworks()},walls(){wallsAt(810,170)},
 dark:t=>.52*E(4.6,5.6,t),lamps:t=>[[-460,-300,130,.5],[0,-60,150,.6],[860,-470,980*E(5,5.8,t)+1,1,'']],
 over(t){const a=E(.3,.7,t)*(1-E(3.3,3.7,t));if(a>0){push(960,130,0,1);alpha(a);label('THE NIGHT BEFORE CHRISTMAS',0,0,70,'#fff',K,16,'center',F1);pop()}const b=E(6,6.5,t);if(b>0){push(960,880,0,1+.03*t*.3);alpha(b);label('CAN 25 COUNTRIES',0,-46,86,'#fff',K,18,'center',F1);label('SAVE CHRISTMAS?',0,58,112,'#ffd24a',K,22,'center',F1);pop()}},
 sfx:[[3.75,'staff'],[4,'poweroff'],[5.6,'growl'],[6,'hit']]})
// ---------- 1 ----------
LV.push({num:'1',title:'TOY WORKSHOP',L:1,dur:38,pal:'clear',news:['us','vn'],
 cam:[[0,90,-190,1.55],[3,90,-190,1.55],[7,30,-140,2],[9.4,60,-150,1.9],[11,330,-150,1.55],[15,260,-160,1.5],[23,220,-170,1.45],[27,420,-170,1.35],[30.2,120,-190,1.5],[32,60,-420,1.15],[38,40,-420,1.05]],
 crew:{us:[[-3,'workshop',52,'hammer'],[12.6,192,0,'wave',1]],vn:[[-3,'workshop',112,'giftf'],[3.2,268,0,0,0,'gift'],[4.9,'workshop',112,'giftf'],[6.4,268,0,0,0,'gift'],[8.2,'workshop',150,'giftf'],[9.8,290,0,'wave',1,'gift'],[13,'workshop',170,0,1],[27,'workshop',214,'candle',1]]},
 guns:[{k:'rifle',n:'us',x:192,y:0,d:1,from:14.2,to:27.4},{k:'rifle',n:'us',x:118,y:-7,d:1,from:27.8}],
 horde:[{d:1,wall:425,from:9,to:22,gap:.85,mix:[0,1,5,2],hold:1,far:620,rate:[[14,1],[20,1.1],[26,.5]],kill:14.9,reach:500},{d:1,wall:226,from:17,to:37,gap:.7,mix:[0,1,2,4],hold:1,far:900,rate:[[18,.7],[26,.55],[38,.4]],spread:120},{d:-1,wall:-172,from:16,to:37,gap:.75,mix:[0,1,2,4],hold:1,far:800,spread:130}],
 warn:[[23.4,'THE SLEIGH IS GONE!'],[32.6,'S.O.S.!']],
 lines:[[4,'vn','Last box for tonight!'],[7.1,'us','Kids will love these.'],[10.2,'vn','Who is out there?',2.2],[13.2,'vn','MY PRESENTS!',1.8],[17,'us','Get off my lawn!'],[27.6,'us','There are too many!'],[30.2,'vn','Light the signal!',2]],
 shake:[[24,6],[28,5],[32.5,8]],
 back(t){pines([-820,-560,620,800,980,1120]);for(let i=0;i<7;i++){const a=E(8.6+i*.35,9.2+i*.35,t)*(1-E(15,18,t));if(a>0){push();alpha(a);eyesIn(560+i*78+20*rand(i),-70-46*rand(i*3),1.2,'#6ff0ff',i);pop()}}},
 mid(t){const u=E(23.5,30,t),x=330+980*u*u+3*sin(T*20)*(t>23.5&&t<30?1:0);if(x<1300){sleigh(x,2,{n:5+(t>4.6)+(t>7.8)+(t>11)-(t>19)*1,tilt:-.02*u});if(t>21)for(let i=0;i<3;i++){push(x-112-i*52,3,0,-1,1);zed([0,2,1][i],70+i,112,t*70,{lean:.16});pop()}}
  if(t>30.8){const q=(t-31)/1.35;if(q<1&&q>0){const y=mix(-250,-760,E(0,1,q));for(let i=1;i<14;i++)dot(86+5*sin(i*2),y+i*16,6-i*.36,i%2?'#ffd24a':'#ff7a3a');lite(86,y,60,'#ffd24a',1);push(86,y);box(-5,-16,10,30,'#e8263a',K,2.4,3);poly([-7,-16,7,-16,0,-30],'#ffd24a',K,2.4);pop()}
   if(t>32.4)for(const [k,dx,dy,co] of [[0,0,0,'#ffd24a'],[1.3,-240,60,'#4affa0'],[2.5,230,40,'#ff5a4a'],[3.8,0,-20,'#ffd24a']]){const e=t-32.4-k;if(e<0||e>2.4)continue;const f=1-e/2.4,r=190*(1-exp(-3*e));lite(86+dx,-760+dy,r*2,co,.7*f);for(let i=0;i<40;i++){const a=i*TAU/40,z=r*(k===0||k===3.8?(i%8<4?.62+.38*abs(cos(i*PI/8)):1):.6+.4*rand(i));dot(86+dx+cos(a)*z,-760+dy+sin(a)*z+50*e*e,5*f,i%2?co:'#fff')}}}},
 front(t){if(t>27.6)for(let i=0;i<3;i++){const s=(t*2.1+i*.33)%1;if(s<.2){sparkle(160,-60-20*i,s,5,'#e0b070')}}},
 lights:t=>1,sfx:[[8.8,'eerie'],[13,'gasp'],[23.6,'sleighoff'],[31,'rocket'],[32.4,'firework'],[33.7,'firework'],[34.9,'firework'],[36.2,'firework']]})
// ---------- 2 ----------
LV.push({num:'2',title:'FIRST FRIENDS',L:2,dur:34,pal:'clear',news:['ca','se'],wind:.4,join:{ca:6.4,se:6.7},
 cam:[[0,20,-200,1.4],[3.4,0,-150,1.75],[5.6,-60,-170,1.4],[7,-330,-170,1.3],[10.6,160,-170,1.3],[12.2,-190,-190,1.45],[16,-160,-140,1.8],[19.5,-100,-190,1.3],[24,-100,-210,1.3],[27,-100,-210,1.25],[34,-100,-230,1.15]],
 build:{hearth:12},power:()=>1,frozen:t=>({'0_0':.75*(1-E(13.6,17,t))}),
 look:(n,t)=>(n==='us'||n==='vn')&&t<16?{mood:4}:null,hide:(n,t)=>(n==='ca'&&t<11)||(n==='se'&&t<8.4),
 crew:{us:[[-3,'workshop',60,0,4],[15.4,'hearth',150,'cheer'],[18,'workshop',52,'hammer']],vn:[[-3,'workshop',100,0,4],[15.2,'hearth',100,'cheer'],[18.4,'workshop',110,'giftf'],[24.4,'workshop',200,'wave',3]],ca:[[11,420,0,'wave'],[12,175,0,'shovel'],[14,175,0,0]],se:[[8.4,-400,0,'log'],[9.4,-300,0,'hammer'],[12.6,'hearth',60,'log'],[20,'hearth',150,'giftf'],[23,'hearth',60,'log']]},
 guns:[{k:'rifle',n:'ca',x:176,y:0,d:1,from:15},{k:'rifle',n:'us',x:-250,y:'r-1',d:-1,from:20.4}],
 horde:[{d:-1,wall:-172,from:-9,to:4,gap:.55,mix:[0,1,2,4,7],hold:1,far:560,spread:170},{d:1,wall:176,from:-9,to:5,gap:.6,mix:[0,2,1,7],hold:1,far:560,spread:170},{d:-1,wall:-384,from:9.5,to:33,gap:.42,mix:[0,1,2,7,4],h:132,far:760,rate:[[20.8,1.2],[34,1.2]],kill:21},{d:1,wall:240,from:11.5,to:33,gap:.5,mix:[0,1,2,7],h:0,hold:1,far:800,rate:[[15.6,1.2],[34,1]],kill:15.8,spread:110}],
 sweeps:[[6.3,-1060,560,'sonic',330],[24.75,-560,-370,'sonic'],[24.75,150,330,'sonic']],
 show:[[12.7,'HEARTH ROOM','a real fire at last',[-360,-136,210,136]]],
 warn:[[2.9,'THE STOVE IS OUT'],[24.6,'SNOW SLIDE!',1],[29.6,'THEY CAN CLIMB IT!']],
 lines:[[3.4,'vn','I can’t feel my flag…'],[7.4,'ca','Sorry! Coming through!',2.2],[13.6,'se','I brought the firewood.'],[16.2,'us','Oh, that’s nice.',2],[20.6,'ca','Hey. Roof’s getting heavy.',2.6],[26.2,'vn','The roof helped us!',2.2],[31,'us','Then we need a wall.',2.4]],
 shake:[[24.6,14],[7.4,5]],
 spots:{ca:t=>t<11?[-1060+330*(clamp(t,6.3,10.9)-6.3)-10,0,130]:null},
 back(){pines([-900,-700,640,820,1000])},
 mid(t){},
 walls(t){const d=E(24.9,25.6,t);if(d>0){drift(-420,6,120,86*d,3);drift(208,6,95,70*d,5)}},
 front(t){
  const x=-1060+330*(clamp(t,4,10.2)-6.3)+(t>10.2?130*(1-exp(-2.6*(t-10.2))):0);if(t>4&&t<33){push(x,4);snowcat(0,0,{plow:1,dist:x,run:t<11?1:0,crew:t<11?(t<8.4?['ca','se']:['ca']):[],beam:t<12?1:0});if(t<11)for(let i=0;i<9;i++){const e=(t*2.4+i/9)%1;puff(150+80*e,-20-90*e*rand(i),26+50*e,i,.7*(1-e))}pop()}
  if(t>24.2&&t<26.4)for(let s=-1;s<2;s+=2)for(let i=0;i<34;i++){const q=(t-24.2-.5*rand(i))/1;if(q<0||q>1.5)continue;const x0=s<0?-370+120*rand(i*3):40+110*rand(i*3),X=x0+s*(170*q+60*rand(i)*q),y=min(-4,(s<0?-150:-190)-60*rand(i*5)+620*q*q-120*q);blob([X-22,y,X-12,y-19,X+12,y-17,X+22,y,X,y+12],'#fff','#9cc4e8',2.4)}},
 sfx:[[4.8,'engine'],[7.6,'plow'],[16,'fireup'],[24.4,'avalanche']]})
// ---------- 3 ----------
LV.push({num:'3',title:'ICE WALL',L:3,dur:36,pal:'violet',news:['jp','pl'],join:{jp:2.6,pl:2.8},
 cam:[[0,-60,-210,1.2],[3,-420,-160,1.35],[6.6,-560,-150,1.45],[9,330,-160,1.35],[13,320,-170,1.35],[16.4,-300,-170,1.3],[18,220,-190,1.4],[21.5,60,-210,1.12],[29,120,-220,1.1],[32,620,-280,1.05],[36,720,-330,1.1]],
 build:{armory:17.4},
 crew:{jp:[[1.6,-1000,0,'saw'],[2.2,-700,0,'saw'],[7.2,-700,0,0,0,'ice'],[8.6,420,0,'hammer']],pl:[[1.8,-1060,0,0],[2.4,-640,0,'ice'],[6,330,0,'hammer',0,'ice'],[11.4,-640,0,'ice'],[13,-400,0,'hammer',0,'ice'],[18,'armory',40,'bucket']],vn:[[-3,'workshop',110,'giftf'],[5,-600,0,'ice'],[7,340,0,'hammer',0,'ice'],[11,-600,0,'ice'],[13,-390,0,'hammer',0,'ice'],[17,'workshop',180,'giftf']],se:[[-3,'hearth',60,'log'],[9,-420,0,'shovel'],[18,'hearth',60,'log']]},
 guns:[{k:'rifle',n:'ca',x:-250,y:'r-1',d:-1},{k:'rifle',n:'us',x:170,y:0,d:1,to:18.6},{k:'hose',n:'jp',x:462,y:-138,d:1,from:12.6},{k:'snow',n:'us',x:262,y:'r1',d:1,from:19}],
 horde:[{d:1,wall:240,from:-9,to:3,gap:.6,mix:[0,1,2,7],hold:1,far:700,spread:80,rate:[[0,1.6],[9,2.2]],kill:.6,killTo:10},{d:1,wall:535,from:4,to:35,gap:.36,mix:[0,1,2,7,3,4],h:132,rate:[[13,1.2],[20,2.6],[31,2.2]],kill:13},{d:-1,wall:-535,from:9,to:35,gap:.4,mix:[0,1,2,7,4],h:132,far:1100,rate:[[17,1.9],[36,1.9]],kill:16}],
 sweeps:[[10.6,150,470,'ice']],
 show:[[9.4,'ICE WALL','cut from the lake',[412,-140,116,140]],[17.9,'ARMORY','snowballs, freshly pressed',[150,-136,210,136]]],
 warn:[[32.4,'WHAT IS THAT?']],
 lines:[[3.4,'jp','Good ice. Thick ice.'],[10.6,'pl','Stack it! Higher!',2.2],[13.6,'jp','Water. Cold. Wall.',2.2],[19.6,'us','NOW we’re talking!',2.2],[24.6,'pl','They just slide off.',2.4],[33,'ca','That tree is moving.',2.6]],
 shake:[[29.6,7],[31,10],[32.4,14],[33.8,16],[35.2,18]],
 behind(t){if(t>30.5){const x=1240-240*E(31,36,t);silhouette('#1a1448',()=>{push(x,10+60*(1-E(30.5,33,t)),0,1.5);snowmaul({walk:1,arm:.3});pop()});const p=[[-60,-54],[-6,-54]];for(const [u,v] of p){dot(x+u*1.5,-468-24+60*(1-E(30.5,33,t)),12,'#5fe8ff');lite(x+u*1.5,-492+60*(1-E(30.5,33,t)),74,'#46d2ff',.95)}}},
 back(t){pines([-980,640,780,900,1050,1180]);blob([-900,6,-880,-14,-700,-22,-560,-14,-530,8,-600,30,-760,34],vert(-20,50,'#5a7fd0','#23377e'),'#dcebff',5);line(-860,4,-640,10,'#ffffff66',3);if(t<13)for(let i=0;i<3;i++)box(-790+i*52,-26-(i%2)*4,42,30,grad(-790+i*52,-26,42,30,'#f2fdff','#9fdcf8','#4f9fdc'),K,3,4)},
 walls(t){const a=E(7,12,t),b=E(11.6,16,t);if(a>.02)iceWall(470,138*a,1,{nolight:a<1,crack:E(31,35,t)*.8});if(b>.02)iceWall(-470,138*b,-1,{nolight:b<1})},
 sfx:[[2.6,'saw'],[4,'saw'],[8,'ice'],[9.2,'ice'],[10.6,'ice'],[12.4,'ice'],[14,'ice'],[31,'stomp'],[32.4,'stomp'],[33.8,'stomp'],[35.2,'stomp']]})
// ---------- 4 ----------
const MAUL=t=>1080-330*E(2.6,7,t)+20*sin(t*.9)*(t<41?1:0),MAULS=t=>1+.3*E(9.5,17,t)
LV.push({num:'4',title:'SNOWMAUL',L:4,dur:46,pal:'violet',news:['de'],join:{de:18.4},wind:.35,
 cam:[[0,200,-240,1],[3,520,-280,1.02],[7.4,560,-260,1.05],[9.4,480,-230,1.15],[13,120,-260,1.1],[16.6,460,-270,.98],[18.4,250,-190,1.25],[22,380,-250,1.06],[24.6,520,-250,1.05],[29.6,460,-240,1.1],[31,380,-240,1.1],[35.4,390,-240,1.12],[37,560,-250,1.05],[42,640,-180,1.2],[46,300,-230,1]],
 crew:{de:[[17.6,-900,0,0],[18,120,0,'wrench']],vn:[[-3,'workshop',110,'giftf'],[30.6,'hearth',160,'log'],[31.6,350,0,'cheer',2,'log'],[33.4,'hearth',160,'log'],[34.6,340,0,0,2,'log'],[41.6,330,0,'cheer']],se:[[-3,'hearth',60,'log'],[30.4,310,0,0,2,'log'],[32.6,'hearth',150,'log'],[33.9,300,0,'cheer',2,'log']],pl:[[-3,'armory',60,'bucket'],[8.4,430,0,'hammer',2],[13.6,'armory',60,'bucket'],[31,360,0,0,2,'log'],[41.6,370,0,'cheer']],jp:[[-3,430,0,'hammer'],[8,'armory',110,0,1],[31.4,390,0,'bucket'],[41.8,400,0,'cheer']]},
 guns:[{k:'snow',n:'us',x:262,y:'r1',d:1},{k:'rifle',n:'ca',x:-250,y:'r-1',d:-1},{k:'heat',n:'de',x:420,y:0,d:1,from:19.4,s:1.25}],
 horde:[{d:-1,wall:-535,from:-8,to:44,gap:.6,mix:[0,1,2,7,4],h:138,rate:[[0,1.5],[46,1.5]],kill:.5},{d:1,wall:545,from:-6,to:40,gap:1.05,mix:[0,1,2,4],h:138,rate:[[20,.7],[46,.7]],kill:22}],
 sweeps:[[38.5,520,1600,'melt',500]],
 boss:{name:'SNOWMAUL',hp:[[3,1],[9.6,1],[17,1],[23.6,1],[29,.62],[36,.6],[41,0]]},
 aim:t=>[MAUL(t)-60,-230*MAULS(t)],bossShots:[[9.4,17.2,.42,['snow']],[23.6,29.4,.24,['heat']],[36,40.8,.12,['heat']]],
 show:[[19.6,'HEAT CANNON','runs on firewood',[370,-90,120,96]]],
 warn:[[3,'SNOWMAUL'],[15,'SNOW MAKES IT BIGGER!'],[30,'THE BOILER IS DYING!'],[41.4,'IT MELTED!',1]],
 lines:[[10.2,'us','Eat snow!',1.8],[16.9,'us','Oops.',1.6],[20.6,'de','Snow was a bad idea.',2.6],[30.6,'de','Wood! More wood!',2.2],[34.4,'vn','That was my chair!',2],[43.4,'jp','Free skating rink.',2.4]],
 shake:[[4,10],[5.4,10],[6.8,12],[8.3,20],[13.5,18],[27.4,10],[40.6,10]],
 back(t){pines([-980,-760,1010,1180])},
 mid(t){},walls(t){iceWall(-470,138,-1);iceWall(470,138,1,{hole:E(8.2,8.5,t),crack:1})},
 front(t){const s=MAULS(t),x=MAUL(t),m=.22*E(24,29.4,t)+.78*E(36.4,41,t),th=pulse(7.2,7.8,8.0,8.2)+pulse(12,12.6,12.8,13)+pulse(26,26.6,27.2,27.5);
  if(m<.995){push(x,14,0,s);snowmaul({walk:t<7?1:.25,arm:.1+.8*th,mouth:.35+.6*max(th,E(24,24.6,t)-E(40,41,t)),melt:m,hit:t>23.6&&t<29.4||t>36&&t<41?.5:0});pop()}
  if(t>40){const q=E(40,41.6,t);dot(700,14,260*q,'#a9e4ff',K,4,26*q);dot(660,10,130*q,'#ffffff88',null,0,9*q);hat(700+3*sin(t*2),2,120*s,1,.2*sin(t*2),1,.12);if(t>42.4){push();alpha(E(42.4,44,t));for(let i=0;i<7;i++)line(500+i*60,6+rand(i)*14,540+i*60,4+rand(i*3)*16,'#fff',2.6);pop()}}
  lob(7.95,.4,x-150,-330*s,470,-70,46,40);lob(12.75,.75,x-140,-360*s,20,-250,44,120)
  if(t>27.2&&t<29.6){const q=(t-27.2)/.8;lob(27.2,.6,x-150,-300*s,440,-20,40,60)}
  if(t>29&&t<36)for(let i=0;i<4;i++){const e=(t*1.4+i/4)%1;puff(392-20*e,-60-90*e,20+44*e,i,.6*(1-e),1)}
  if(t>23.4&&t<42)for(let i=0;i<8;i++){const e=(t*.9+i/8)%1;puff(x-120+i*34,-160-280*e,50+90*e,i,.5*(1-e)*(t>29.6&&t<36?.3:1))}},
 sfx:[[3,'roar'],[4,'stomp'],[5.4,'stomp'],[6.8,'stomp'],[8.3,'crash'],[13.5,'crash'],[15,'roar'],[24,'roar'],[27.8,'crash'],[30,'alarm'],[36.2,'fireup'],[39.6,'roar'],[41.3,'splash'],[41.6,'win']]})
// ---------- 5 ----------
LV.push({num:'5',title:'WHITEOUT',L:5,dur:38,pal:'storm',news:['gb','tr'],join:{gb:11.6,tr:11.8},wind:.9,storm:t=>.35+.6*E(1,3.4,t)-.55*E(33,37,t),flakes:210,
 cam:[[0,-40,-230,1.05],[3,-40,-210,1.15],[6.6,330,-140,1.5],[10,120,-80,1.7],[13.6,30,-90,2],[16,-460,-140,1.6],[19.4,-440,-160,1.4],[21,180,-200,1.2],[24.6,240,-230,1.02],[30,240,-230,1.02],[33,-300,-240,1],[38,-100,-240,1]],
 build:{generator:15.6},
 crew:{gb:[[11,-1000,0,'lantern'],[11.4,-420,0,'lantern'],[14,'workshop',250,'lantern'],[18.4,'armory',60,'wrench']],tr:[[11.2,-1060,0,'wrench'],[11.6,-520,0,'wrench'],[15,-470,0,'hammer'],[16.8,'generator',122,'crank',2]],us:[[-3,'workshop',60,'hammer'],[12.7,'workshop',120,'hammer',2],[17,'workshop',52,'hammer']],vn:[[-3,'workshop',150,'giftf'],[12.2,'workshop',220,'wave',1],[17,'workshop',180,'giftf']],de:[[-3,'hearth',60,'wrench'],[13,'workshop',60,'wrench',2],[17.4,'hearth',60,'log']]},
 guns:[{k:'snow',n:'ca',x:262,y:'r1',d:1},{k:'heat',n:'jp',x:-250,y:'r-1',d:-1},{k:'lamp',n:'gb',x:330,y:'r1',d:1,from:20.6,len:1200,sweep:t=>t<30?.08+.34*sin((t-20.6)*1.1):.1-.2*E(30,32,t)}],
 power:(x,y)=>.42*(1-E(3,6,T))+.05+.95*E(17,19.4,T),lights:t=>.4*(1-E(3,6,t))+E(17,19.4,t),alarm:t=>0,
 horde:[{d:1,wall:535,from:-6,to:36,gap:.3,mix:[0,1,2,3,7,0],h:138,rate:[[0,.5],[21.6,.5],[22.6,4],[30,4],[38,2]],kill:1},{d:-1,wall:-645,from:-6,to:36,gap:.42,mix:[0,1,2,7],h:138,rate:[[0,.6],[21,1],[23,2.6],[38,2.4]],kill:1}],
 show:[[16.4,'GENERATOR','coffee for the lights',[-570,-136,210,136]],[21,'LIGHTHOUSE LAMP','now we can see them',[290,-230,110,90]]],
 warn:[[2.9,'CAN’T SEE A THING'],[10.2,'THEY’RE UNDER US!'],[22.6,'THERE THEY ARE!']],
 lines:[[4.6,'ca','Is it snowing, or is it us?',2.4],[7.4,'jp','The snow is moving.',2.2],[12.4,'vn','NOT MY FLOOR!',2],[17.6,'tr','One coffee and it runs.',2.4],[21.4,'gb','Let there be tea. And light.',2.6],[33.4,'gb','Is that… a mail truck?',2.4]],
 shake:[[10.4,8],[12,10],[13,7]],
 back(t){pines([-1000,-820,700,880,1040])},walls(){iceWall(-600,138,-1);iceWall(470,138,1)},
 mid(t){ // diggers come up through the floor
  if(t>12&&t<17.6)for(let i=0;i<3;i++){const x=-60+i*62,q=E(12+i*.4,12.4+i*.4,t),out=E(14+i*.7,14.2+i*.7,t),a=t-14.1-i*.7;push(x,-7);if(a<1.4){if(a<0){c.save();c.beginPath();c.rect(-60,-140,120,140);c.clip();push(0,78*(1-q)+34);zed(9,60+i,92,0);pop();c.restore()}else fall('sonic',a,92,o=>zed(0,60+i,92,0,o),i)}for(let j=0;j<6;j++)poly([(j-2.5)*13-6,2,(j-2.5)*13+5,3,(j-2.5)*17,-12-9*rand(i+j)*q],'#c98a4e',K,2);pop()}
  if(t>17)for(let i=0;i<3;i++){box(-84+i*62,-13,48,8,'#c98a4e',K,2);line(-76+i*62,-9,-44+i*62,-9,'#6d3f24',1.6)}},
 front(t){ // moving mounds, then the mail truck
  for(let i=0;i<3;i++){const u=E(5+i*.6,12+i*.4,t),x=900-(900+60-i*62)*u;if(t>5&&u<.98&&x>390){drift(x,14+i*6,64,36+6*sin(t*9+i),i);for(let j=0;j<3;j++)puff(x+60+j*22,-6,20+j*6,j,.5)}}
  const q=E(31.6,35.6,t);if(t>31){const x=-1250+520*q;push(x,4);snowcat(0,0,{dist:x,run:q<1?1:0,s:1,crew:[]});pop();for(let i=0;i<26;i++){const e=t-34.4-.05*i;push(x-150+rand(i)*70+(e>0?e*160*rand(i*3):0),e>0?min(-4,-90-20*rand(i)-160*e+260*e*e):-40-rand(i*5)*70,rand(i)*3+(e>0&&e<.9?e*6:0));box(-13,-9,26,18,'#fff8e8',K,2,1);line(-13,-9,0,2,'#b0a080',1.6);line(13,-9,0,2,'#b0a080',1.6);dot(0,2,3,'#e8263a');pop()}}},
 dark:t=>.34*(1-E(18,21,t)),lamps:t=>[[-250,-60,190,.9],[0,-60,170,.7]],
 sfx:[[2,'wind'],[10.4,'dig'],[12,'crash'],[13.6,'bonk'],[14.3,'bonk'],[15,'bonk'],[17.4,'engine'],[21,'lampon'],[34.4,'paper']]})
