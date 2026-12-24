// ---------- 11 ----------
const RIDE=t=>{ // the nose of the train: [x, y, angle]
 if(t<14.6)return[2700-760*(t-7),0,0]
 if(t<25)return[4000,0,0]
 if(t<28)return[1180+ (28-t)*760,0,0]
 const q=(t-28)/2.9;if(q<.24)return[mix(1180,800,q/.24),-150*(q/.24)**1.5,.42*sat(q/.12)] // up the ramp
 const u=(q-.24)/.76;if(u<1)return[mix(800,-1500,u),-150-760*4*u*(1-u)*1.02+150*u,mix(.42,-.72,E(0,1,u))]
 return[-1500-40*E(0,1.6,t-30.9),120*E(0,2.6,t-31.4)*3,-.72+.3*E(0,2,t-31)]}
const FORTGUNS=(x={})=>[{k:'candy',n:'kr',x:400,y:'r2',d:1},{k:'heat',n:'de',x:480,y:'r2',d:1},{k:'snow',n:'us',x:-400,y:'r-2',d:-1},{k:'rang',n:'au',x:550,y:'r2',d:1},{k:'bell',n:'ph',x:-500,y:'r-2',d:-1},{k:'snow',n:'jp',x:-220,y:'r-1',d:-1}].map(g=>({...g,...x}))
LV.push({num:'11',title:'THE GRAVE EXPRESS',L:11,dur:48,pal:'clear',news:['za','co'],join:{za:2.4,co:2.6},wind:.4,
 cam:[[0,60,-430,.72],[3,420,-330,.86],[7,900,-300,.82],[9.2,760,-300,.95],[11.6,240,-280,.85],[14.4,-200,-300,.8],[16.4,700,-190,1.25],[22.4,900,-200,1.15],[25.4,1050,-260,.9],[28,960,-330,.85],[29.4,200,-560,.66],[30.9,-1150,-330,.8],[34,-1300,-230,.95],[37,-1250,-230,.95],[40.4,240,-380,.8],[48,0,-440,.74]],
 crew:{za:[[1.8,1500,0,0],[2.2,700,0,'wrench'],[8.4,560,0,'wave',1],[15.6,1020,0,'hammer'],[23.4,1240,0,'pull',2],[29,1200,0,'cheer'],[39,700,0,'hammer']],co:[[2,1560,0,0],[2.4,760,0,'hammer'],[8.2,520,0,'wave',1],[15.8,1090,0,'hammer'],[23.6,1290,0,'pull',2],[29,1250,0,'cheer'],[39,760,0,'hammer']],mx:[[-3,'garage',150,'hammer'],[8.4,'garage',60,0,1],[16,950,0,'hammer'],[24,'garage',100,'hammer']],br:[[-3,'garage',60,'wrench'],[8.4,'garage',40,0,1],[16.4,1150,0,'hammer'],[24,'garage',60,'wrench'],[39,640,0,'wrench']]},
 guns:FORTGUNS(),
 horde:[{d:-1,wall:-790,from:-8,to:26,gap:.3,mix:[0,2,1,7,3,5],h:150,rate:[[0,3],[48,3.2]],kill:.5},{d:1,wall:800,from:-8,to:6.4,gap:.4,mix:[0,1,2,7],hold:1,rate:[[0,3],[48,3]],kill:.5},{d:1,wall:800,from:35,to:47,gap:.4,mix:[0,1,2,7],hold:1,rate:[[0,3],[48,3]],kill:36}],
 sweeps:[[8.4,1700,640,'sonic',760],[11.6,-640,-1900,'sonic',760],[30.95,-1150,-2200,'sonic',2500]],
 boss:{name:'THE GRAVE EXPRESS',hp:[[7.4,1],[28,1],[30.9,.5],[33.4,0]]},aim:t=>{const r=RIDE(t);return[r[0]+190,-140]},bossShots:[[8,10,.25]],
 show:[[3.8,'TWIN TOWERS','so we see them coming',[560,-470,150,470]],[21.6,'THE RAMP','trains hate this',[800,-160,400,170]]],
 warn:[[7.4,'A TRAIN?!'],[10.1,'WE LOST THE TOWER!'],[25,'IT’S COMING BACK!'],[33.6,'ALL ABOARD… THE LAKE!',1]],
 lines:[[5.4,'za','There are no rails here…',2.2],[8.9,'co','THEN WHAT IS THAT?!',2],[13,'us','It went through EVERYTHING.',2.4],[17,'za','It can’t steer.',2],[19.2,'co','So we steer it.',2.2],[26,'za','Wait for it… wait…',1.8],[27.9,'co','PULL!',1.4],[37.4,'mx','That was the 9:15.',2.4],[41.6,'br','New tower, same view.',2.4]],
 shake:[[9.4,22],[10,24],[10.7,18],[11.4,16],[12.4,14],[28.1,10],[31,26],[31.6,14]],
 back(t){pines([-1700,-1100,1300,1500,1750]);bigTree(0,treeAt()+14,500,{star:2,lit:t>9.5&&t<13?(sin(t*40)>0?1:.6):1})
  blob([-2000,8,-1960,-16,-1600,-24,-1180,-16,-1150,8,-1250,60,-1900,64],vert(-20,90,'#6a95dc','#22367c'),'#dcf0ff',6);if(t<31)for(let i=0;i<4;i++)line(-1880+i*150,4+rand(i)*20,-1800+i*150,2+rand(i+2)*22,'#ffffff77',3)
  for(let x=-1100;x<3000;x+=44)if(t>7){push();alpha(E(6.6,7.6,t));box(x,2,14,22,'#4a2f28',K,2);pop()}if(t>6.6){push();alpha(E(6.6,7.6,t));for(const y of [3,17]){line(-1120,y,3200,y,K,7);line(-1120,y,3200,y,'#8b97b0',3.4)}pop()}},
 mid(t){const u=E(2.8,4.6,t),fallr=E(10,11.4,t),re=E(38.6,40.8,t);
  tower(-634,430*u,-1);if(fallr<1){push(690,0,.9*fallr*fallr);c.translate(-690,0);if(u>.03)tower(634,430*u,1);pop()}else if(re>0)tower(634,430*re,1)
  if(t>10.2&&t<13)for(let i=0;i<16;i++){const q=(t-10.2-.05*i);if(q<0||q>1.8)continue;const a=-PI*rand(i),v=260+300*rand(i*3);push(660+cos(a)*v*q,min(0,-200+sin(a)*v*q+620*q*q),q*7);box(-16,-10,32,20,i%3?'#b84a40':'#e6ecf6',K,3,2);pop()}
  push(470,-2*RH-20,0,-1,1);stag(3,140,0,{gold:1,still:1});pop()
  if(t>11.4&&t<39)for(let i=0;i<9;i++){const x=600+i*22,k=i%3;push(x,-6-9*k,(rand(i)-.5));box(-16,-10,32,20,i%3?'#b84a40':'#e6ecf6',K,3,2);pop()}},
 walls(t){const ok=t<9.3||t>42;if(t<11.7||t>41.6)iceWall(-740,150,-1);else for(let i=0;i<7;i++)shard(-790+i*18,4,30+20*rand(i),20,(rand(i)-.5)*1.6,i%2);if(ok)gateDoor(740,0);else for(let i=0;i<7;i++)shard(690+i*18,4,30+20*rand(i),20,(rand(i)-.5)*1.6,i%2)
  // the ramp
  const r=E(17,22,t);if(r>.02&&t<41){push(800,8);const h=170*r;poly([0,0,0,-h,14,-h-6,400,-6,400,4],'#c98a4e',K,5);for(let i=1;i<6;i++)line(i*62,0,i*62,-h*(1-i*62/400),'#6d3f24',7);for(let i=1;i<5;i++)line(i*62,0,(i+1)*62,-h*(1-(i+1)*62/400),'#6d3f24',4);for(const [q,w] of [[K,13],['#e8263a',7]])curve([0,-h-4,130,-h*.62-4,270,-h*.24-4,400,-6],q,w);pop()}
  if(t>15.4){const a=t>27.9?.6:-.6;push(1330,0);line(0,0,46*sin(a),-70*cos(a),K,13);line(0,0,46*sin(a),-70*cos(a),'#8b97b0',7);dot(46*sin(a),-70*cos(a),11,'#e8263a',K,3);box(-20,-14,40,16,'#5d6a86',K,3,3);pop()}},
 front(t){const [x,y,a]=RIDE(t);if(t>7&&t<14.6||t>25&&t<35.4){const sink=t>31.2;c.save();if(sink){c.beginPath();c.rect(-2600,-1400,2400,1420);c.clip()}for(let k=t>25?1:2;k>=0;k--){const v=RIDE(max(t<20?0:25.01,t-(360+k*250)/760));let [wx,wy,wa]=v;if(t>30.9){const e=E(30.9,31.6,t);wx=mix(wx,x+(360+k*250)*cos(a),e);wy=mix(wy,y+(360+k*250)*sin(a),e);wa=mix(wa,a,e)}if(t<14.6){wx=x+360+k*250;wy=0}else if(t<28.2&&wx>1180){wx=x+360+k*250>wx?wx:wx}push(wx,14+wy,wa);wagon(k,sink?0:x/36);pop()}push(x,14+y,a);express({dist:sink?0:-x,cars:0,mouth:.3+.7*pulse(8.6,9,11,12)+.6*pulse(26.6,27.4,31,32),hit:t>8&&t<10.4?.4:0});pop();c.restore()
   if(t<14.6||t<28)for(let i=0;i<8;i++){const e=(t*2.2+i/8)%1;puff(x+40-60*e,10-60*e*rand(i),30+60*e,i,.7*(1-e))}}
  if(t>30.9){const q=t-31;for(let i=0;i<24;i++){const b=-PI*(.15+.7*rand(i)),v=380+380*rand(i*3),d=.05*(i%5);if(q>d&&q-d<1.9){const e=q-d;dot(-1500+90*(rand(i*7)-.5)*3+cos(b)*v*e,cos(0)*sin(b)*v*e+560*e*e,17*(1-e/2),'#bfeaff','#4a9fd0',2)}}
   if(q<6)for(let i=0;i<9;i++){const a2=i*TAU/9;push(-1500+min(q,1)*150*cos(a2)*1.5,8+min(q,1)*24*sin(a2),.14*sin(t*2+i));blob([-34,0,-14,-12,20,-11,38,2,10,12,-20,11],'#eafaff',K,3);pop()}
   if(q>3.2){const b=E(3.2,4,q);push(-1440,8+6*sin(t*2),.12*sin(t*1.6));hat(0,-4*b+30*(1-b),92,1,.2,1,.08);pop();for(let i=0;i<5;i++){const e=(t*.8+i/5)%1;ring(-1540+i*30,4-20*e,4+5*e,'#eafaff',2)}}}},
 sfx:[[6.4,'whistle'],[7.6,'train'],[9.4,'crash'],[10,'crash'],[11.6,'crash'],[17.2,'hammer'],[24.6,'whistle'],[25.2,'train'],[27.9,'switch'],[28.3,'whoosh'],[31,'mega'],[33.4,'splash'],[34,'win']]})
// ---------- 12 ----------
const X12=t=>620*(t-7.5),AR12=t=>[X12(t)+140+190*sin(t*.8),-470+60*sin(t*1.7)-190*E(24.4,25.4,t)*-1*(1-E(27,28.4,t))]
const BOMBS=[[11.4,-430],[13.4,-640],[15.6,-380],[18.2,-560],[20.4,-420]]
LV.push({num:'12',title:'THE LAST CONVOY',gusts:[7.5,29],L:12,dur:46,pal:'ember',news:['ar','id'],join:{ar:1,id:12},wind:.5,storm:t=>.18+.32*E(18,24,t)-.3*E(29,31,t),
 cam:[[0,-60,-440,.74],[2.6,-240,-560,.95],[5.4,300,-700,.8],[7.5,0,0,1],[29,900,-300,.8],[34,900,-260,.95],[36.4,860,-230,1.15],[40.6,860,-210,1.3],[43,200,-380,.8],[46,0,-460,.72]],
 away:['id'],crew:{vn:[[-3,'pack',110,'giftf'],[30,640,0,'wave',1],[37,1010,0,0,2],[38.1,1090,0,'gift'],[38.5,660,0,'gift',2,'gift'],[41.4,640,0,'cheer']],id:[[35.6,560,0,'cheer'],[42.4,480,0,'cheer']],br:[[-3,'garage',60,'wrench'],[29.6,690,0,'crank',2],[41,690,0,'cheer']],mx:[[-3,'garage',150,'hammer'],[29.6,600,0,'crank',2],[41,600,0,'cheer']],ca:[[-3,'hearth',150,'log'],[29,560,0,'wave',1],[41,560,0,'cheer']],eg:[[-3,'decor',50,'lantern'],[28,'decor',50,'lantern'],[41,'decor',120,'cheer']]},
 hide:(n,t)=>n==='ar'||n==='id'&&t<35.7,
 guns:FORTGUNS(),
 horde:[{d:-1,wall:-790,from:-8,to:45,gap:.3,mix:[0,2,1,7,3,5],h:150,rate:[[0,3],[42,3],[46,1]],kill:.5},{d:1,wall:800,from:-8,to:42,gap:.2,mix:[0,1,2,7,3,0,7],hold:1,spread:210,rate:[[0,2.6],[28,2],[46,3]],kill:.5}],
 sweeps:[[32.2,1900,820,'sonic',640],[42.6,150,1700,'zap',1200],[42.6,-150,-1700,'zap',1200]],
 show:[[30.2,'CANDY GATE','opens for ten seconds',[670,-230,140,232]]],
 warn:[[2.9,'ONE SLEIGH IS MISSING!'],[19.6,'AVALANCHE!'],[23,'THE ROPE IS BREAKING!'],[31,'OPEN THE GATE!',1],[36.4,'ONE GIFT LEFT BEHIND!'],[40.6,'GOT IT!',1]],
 lines:[[4,'ar','I’ll find it. Fuel is optional.',2.4],[9.4,'id','Anyone?! I have 9,000 gifts!',2.4],[12.2,'ar','Candy bombs away!',2],[16.4,'id','They have SLEDS now?!',2.2],[21,'id','Faster, faster, FASTER!',2.2],[25.6,'ar','I’ve got your rope!',2],[34.2,'br','Closing in five!',2],[37,'vn','Not leaving that one.',1.8],[43.6,'id','Why is it so quiet?',2.2]],
 spots:{ar:t=>t<7.5?[-240+230*max(0,t-4.6)**1.4,-620,60]:t<29?[AR12(t)[0],AR12(t)[1],60]:null,id:t=>t<7.5?null:t<29?[X12(t)-10,-92,20]:null},
 shake:[[19.6,8],[21,10],[22.4,12],[24,12],[26,12],[40.5,16]],
 cuts(t){if(t<7.5||t>=29)return null;const X=X12(t),av=E(19.4,23,t);return{pal:'storm',cam:{x:X-150*(1-E(26,29,t))-120*av,y:-255,z:.98-.06*av},draw:t=>{
  ground('storm',4200+X);for(let i=floor((X-1500)/240);i<(X+1500)/240;i++){const x=i*240+100*rand(i*3);pine(x,-18-20*rand(i),260+150*rand(i*7),i)}
  // avalanche behind them
  if(t>18.6){const ax=X-1500+640*av-420*E(26.4,29,t);for(let j=0;j<3;j++)for(let i=0;i<13;i++){const y=-20-i*46,r=120+60*rand(i*3+j)+18*sin(t*7+i+j);puff(ax-j*110+130*sin(i*1.7+t*2)-i*22,y+30*sin(t*5+i),r*1.5,i+j,.95)}for(let i=0;i<16;i++){const e=(t*1.7+i/16)%1,b=i*2.4;const x=ax+60+150*e,y=-60-260*rand(i)*(1-e)-40*sin(e*PI);blob([x-20,y,x-9,y-19,x+13,y-16,x+21,y+3,x,y+15],'#fff','#9cc4e8',3)}}
  // zombies on sledges
  for(let i=0;i<7;i++){const a=BOMBS.map(b=>t-b[0]-.62).find((q,j)=>q>0&&j%7===i%5&&q<9)??-1,w=X-330-i*118+44*sin(t*1.1+i)+260*(1-E(7.5,10+i*.7,t))*-1;if(a>1.4||t>24.6)continue;const y=-6+(i%3)*11;push(w,y,0,-1,1);if(a<0){box(-44,-12,88,9,'#8a5228',K,3,4);curve([-56,2,40,2,54,-10],K,7);curve([-56,2,40,2,54,-10],'#c9243c',3.4);push(0,-12);zed([0,7,1,2,5,1,7][i],i+3,104,0,{lean:-.1+.05*sin(t*8+i)});pop()}else fall('boom',a,104,o=>zed(i%3,i,104,0,o),i);pop();if(a<0)for(let k=0;k<3;k++){const e=(t*2.4+k/3)%1;puff(w-50-60*e,-6-20*e,16+34*e,k,.6*(1-e))}}
  // convoy: the golden stag, one big sleigh, two trailers
  const by=x=>-6*abs(sin((X+x)*.011));push(X+350,4,0,-1,1);stag(5,176,-X*1.2,{gold:1});pop();for(const [q,w] of [[K,6],['#ffcf5a',3]])wire(X+70,-46,X+290,-98,14,q,w)
  push(X,4+by(0));sleigh(0,0,{n:14,s:1.25});drawBall('id',{x:-2,y:-62,k:'act',act:0,mood:t>18?1:2,d:1},{r:24});pop()
  for(let k=0;k<2;k++){const br=k===1?E(23,24.2,t)*(1-E(26,28,t)):0,x=X-230-k*215-150*br,y=4+by(-230-k*215);push(x,y,.05*sin(t*7+k)*(1+3*br));sleigh(0,0,{n:12,sd:4+k*5,s:1.05});pop();const w=br>.05?3*sin(t*50):0;if(br<.6||t>25.6)for(const [q,z] of [[K,5],['#e8c890',2.4]])wire(x+88,y-40,X-98-k*215,y-34+w,8+16*br,q,z);else{wire(X-98-k*215,-34,X-150-k*215,-10+10*sin(t*20),10,'#e8c890',3)}}
  const [ax,ay]=AR12(t);if(t>25&&t<28.6)for(const [q,z] of [[K,5],['#ffcf5a',2.6]])wire(ax-20,ay+34,X-350-150*E(23,24.2,t)*(1-E(26,28,t)),-50,14,q,z)
  biplane(ax,ay,{n:'ar',tilt:.08*cos(t*1.7),s:1.15})
  for(const [t0,dx] of BOMBS){const q=(t-t0)/.62,p=AR12(t0),x1=X12(t0+.62)+dx;if(q>0&&q<1){push(mix(p[0],x1,q),mix(p[1]+30,-20,q*q),q*9);dot(0,0,17,'#fff',K,3);for(let i=0;i<4;i++){c.rotate(PI/2);blob([0,0,7,-6,13,-10,4,-16],'#e8263a')}pop()}else if(q>=1)boom(x1,-34,t-t0-.62,96,floor(t0))}
  for(let i=0;i<10;i++){const e=(t*2.6+i/10)%1;puff(X-60-i*50-60*e,-4-34*e*rand(i),18+40*e,i,.6*(1-e))}
 }}},
 back(t){pines([-1300,-1000,1300,1560]);bigTree(0,treeAt()+14,500,{star:2,lit:t>43.4?(sin(t*31)>-.3?1:.5):1})},
 mid(t){outworks();if(t<7.6){const x=-240+230*max(0,t-4.6)**1.4,y=-620-60*sin(t*1.4)-40*max(0,t-4.6);if(t>1.6)biplane(mix(-1500,x,E(1.6,3.4,t)),y,{n:'ar',tilt:-.1})}},
 walls(t){iceWall(-790,150,-1);iceWall(880,150,1,{hole:0});const o=E(30.6,31.4,t)-E(37.6,40.5,t);gateDoor(740,o)},
 front(t){if(t>29){const x=t<36?mix(2700,430,E(29.4,35.6,t)):430,go=t<35.6;push(0,0);const D=(dx,f)=>{const X=x+dx;c.save();if(X<900){c.globalAlpha=1}push(X,4);f();pop();c.restore()}
   for(let k=1;k>=0;k--)if(x+230+k*215<2600&&(go||1))D(230+k*215-(go?0:120),()=>sleigh(0,0,{d:-1,n:k===1&&t>35?9:12,sd:4+k*5,s:.95}));D(0,()=>{sleigh(0,0,{d:-1,n:14,s:1.12});if(t<35.8)drawBall('id',{x:0,y:-54,k:'act',act:0,mood:1,d:-1})});push(x-300,4);stag(5,160,go?x:0,{gold:1,still:!go});pop();wire(x-70,-40,x-240,-84,12,'#ffcf5a',4);pop()
   const [ax,ay]=[mix(2500,-300,E(30,35,t)),-560];if(t<35.4)biplane(ax,ay,{n:'ar',d:-1})}
  if(t>35&&t<38.15)gift(1120,2+(t<35.5?-60*(1-(t-35)*2)**2:0),40,1,.1)
  if(t>42.4&&t<44.4){const q=(t-42.6)/1.4;if(q>0&&q<1){push(0,treeAt()-240);alpha(1-q);ring(0,0,1700*q,'#fff0b0',22*(1-q)+4,1300*q);pop()}}},
 dark:t=>.3*E(44,46,t),lamps:()=>[[0,-300,900,1]],
 sfx:[[4.6,'plane'],[7.6,'bells'],[19.4,'avalanche'],[23.4,'snap'],[25.4,'crank'],[30.7,'crank'],[32.4,'plow'],[36.2,'gasp'],[38.1,'pop'],[40.5,'thud'],[41,'win'],[43.6,'wind']]})
// ---------- 13 ----------
const KS13=1.32,KX=t=>1900-760*E(2.8,8.4,t)
const rowOf=n=>n==='vn'?0:floor(((ALL.indexOf(n)*7+3)%25)/9),TIGHT=n=>{const i=(ALL.indexOf(n)*7+3)%25,r=rowOf(n),k=i%9;return['workshop',26+k*31+(r===1?15:r===2?16:0),r]}
const CABIN=(n,t)=>{const p=where(n);return p&&p.k==='act'&&abs(p.y+7)<3&&abs(p.x)<150?{r:14.5,dy:rowOf(n)*34}:{}}
const kingEyes=0
LV.push({num:'13',title:'BLACKOUT',L:13,dur:46,pal:t=>t>10.6?'dark':'storm',wind:.7,storm:t=>.3+.4*E(8,11,t),lights:t=>1-E(10,12.4,t),
 cam:[[0,60,-440,.72],[3,500,-500,.74],[8.4,620,-520,.78],[10.2,300,-520,.74],[13,0,-420,.8],[16,-420,-330,.95],[20,-120,-260,1.05],[25,60,-200,1.2],[29,420,-640,.82],[33.4,420,-660,.86],[36,0,-120,1.7],[40,0,-92,2.35],[46,0,-88,2.6]],
 power:(x,y)=>{const t0=10+(y+960)/960*2.1;return 1-sat((T-t0)*4)},gunsFrozen:t=>t>12.6,
 crew:Object.fromEntries(ALL.map((n,i)=>{const s=TIGHT(n),q=[s[0],s[1]],home=HOME[n];if(n==='vn')return[n,[[-3,'pack',110,'giftf'],[14,'pack',110,'lantern',1],[21,'workshop',150,'candle',1]]];if(n==='id')return[n,[[-3,480,0,'gift'],[12.4,'sort',150,'lantern',1],[20,...q,'lantern',1]]];const g={kr:[400,-2*RH-22],de:[480,-2*RH-22],us:[-400,-2*RH-22],au:[550,-2*RH-22],ph:[-500,-2*RH-22],jp:[-220,-3*RH-22]}[n];return[n,[g?[-3,g[0],g[1],0]:[-3,home[0],home[1],home[2]],[(g?13.6:14.4)+(i*.41)%5,...q,i%6===0?'lantern':0,i%2?1:4]]]})),
 guns:FORTGUNS({to:13.2}),
 horde:[{d:-1,wall:-790,from:-8,to:34,gap:.26,mix:[0,2,1,7,3],h:150,rate:[[0,3.4],[11,3.4],[13,0]],kill:.5},{d:1,wall:800,from:-8,to:34,gap:.26,mix:[0,1,2,7,3],hold:1,rate:[[0,3.4],[11,3.4],[13,0]],kill:.5}],
 frozen(t){const o={};for(const r of PLAN){if(r[0]===0&&r[1]===0)continue;const d=abs(r[0])*1.7+abs(r[1])*1.3+(r[0]===0?1.6:0),t0=26-d*2.2;o[r[0]+'_'+r[1]]=E(t0,t0+1.2,t)}return o},
 boss:{name:'THE FROST KING',hp:[[4,1],[45,1]]},aim:t=>[KX(t)-60,-330],bossShots:[[6,11.6,.3]],
 warn:[[4,'THE FROST KING'],[10.4,'LIGHTS OUT'],[16.8,'FALL BACK! FALL BACK!'],[31.4,'HE TOOK THE STAR']],
 lines:[[6.6,'us','That is not a mountain.',2.2],[12.6,'tr','The generator is frozen!',2.2],[14.2,'jp','Water cannot help. Water is HIM.',2.4],[19.2,'se','Not the hearth…',2],[23.6,'gb','Everyone to the old cabin!',2.4],[37.2,'id','Is this… all that’s left?',2.6],[41,'us','This is where we started.',2.6]],
 shake:[[4.4,12],[5.8,12],[7.2,14],[10,26],[16.4,20],[17.4,14],[30.6,14],[35.4,10]],
 back(t){pines([-1300,-1000]);bigTree(0,treeAt()+14,500,{star:t<10.4?2:t<31?1:0,lit:1-E(10.2,12,t)})},
 behind(t){const x=KX(t);push(x,30,0,KS13);frostKing({arm:.15+.85*E(8.6,9.6,t)-1.1*E(9.85,10.05,t)+.3*E(11,12,t),hand:.3+1.2*E(28,30.6,t)-.9*E(32,34,t),mouth:.25+.6*pulse(4,4.5,6,6.6)+.6*pulse(9.8,10,11.4,12)+.5*pulse(32,32.6,34,35)});pop()},
 mid(t){const f=E(16.2,17.6,t);push(-690,0,-.95*f*f);c.translate(690,0);if(f<1)tower(-634,430,-1);pop();tower(634,430,1)
  if(t>16.4&&t<18.6)for(let i=0;i<16;i++){const q=t-16.6-.04*i;if(q<0||q>1.8)continue;const a=-PI*rand(i),v=260+300*rand(i*3);push(-660+cos(a)*v*q,min(0,-200+sin(a)*v*q+620*q*q),q*7);box(-16,-10,32,20,i%3?'#b84a40':'#cfeeff',K,3,2);pop()}
  if(t>10&&t<13.4){const q=(t-10.05)/1.6;if(q>0&&q<1.4)for(let k=0;k<3;k++){push(KX(t)-250,-40);alpha((1-q/1.4)*.9);ring(0,0,1900*q*(1-k*.12),'#8ff0ff',30*(1-q/1.4)+4,900*q*(1-k*.12));pop()}for(let i=0;i<26;i++){const x=1100-i*88,a=E(10+i*.07,10.3+i*.07,t);if(a>0)shard(x,8,(70+60*rand(i))*a,34,(rand(i)-.5)*.5,i%2)}}
  if(t>=13.4)for(let i=0;i<26;i++)if(abs(1100-i*88)>620)shard(1100-i*88,8,70+60*rand(i),34,(rand(i)-.5)*.5,i%2)
  // zombies walking the dark floors
  if(t>18)for(let i=0;i<14;i++){const fl=i%3,s=i%2?1:-1,x=s*(620-62*max(0,t-18-i*.45)*1.1),lim=fl===0?176:20,a=max(lim,abs(x))*s;if(t<18+i*.45||abs(x)>640&&0)continue;push(a,-fl*RH-6,0,s,1);zed([0,2,1,7][i%4],i+90,104,abs(a)>lim+1?t*60:0,{lean:.04*sin(t*6+i)});pop()}},
 walls(t){iceWall(-790,150,-1,{crack:E(10,12,t),fallen:E(15,16.6,t)*1.1,nolight:t>14});iceWall(880,150,1,{crack:E(10,12,t),fallen:E(13.4,15,t)*1.1,nolight:t>13});gateDoor(740,0)},
 front(t){const x=KX(t);if(t>30&&t<37){const q=E(30.8,33.6,t),sx=mix(0,x-300*KS13,q),sy=mix(treeAt()-486,-560,q)-90*sin(q*PI);star(sx,sy,34,t*2*q,1-E(33,34.4,t));if(q<1)for(let i=0;i<7;i++)dot(sx-i*22*q,sy+8*sin(i+t*9),5-i*.6,'#ffe08a')}},
 dark:t=>.4*E(11,13,t)+.24*E(20,26,t),
 lamps(t){const o=[];for(const n of ALL){const p=S.tracks[n]&&where(n);if(p&&p.act==='lantern'||n==='vn'&&t>14)if(p)o.push([p.x+20,p.y-20,150,.95,abs(p.x)<150&&t>20?'':undefined])}if(t>21)o.push([20,-60,230,1]);if(t>29.8&&t<34.4){const q=E(30.8,33.6,t);o.push([mix(0,KX(t)-300*KS13,q),mix(treeAt()-486,-560,q)-90*sin(q*PI),330,1,'#ffd86a'])}o.push([KX(t)-60,-560,260,.75,'#4fe0ff'],[KX(t)-30,-290,190,.6,'#4fe0ff']);return o},
 rows:1,candleGlow:.5,look:(n,t)=>t>10.4?{mood:t>30?(ALL.indexOf(n)%2?4:1):1,...(t>18?CABIN(n,t):{})}:null,
 sfx:[[2.6,'growl'],[4,'kingroar'],[4.4,'stomp'],[5.8,'stomp'],[7.2,'stomp'],[10,'staff'],[10.3,'poweroff'],[16.4,'crash'],[17.4,'crash'],[31,'kingroar'],[33.6,'poweroff'],[36.4,'door'],[38,'heartbeat'],[40,'heartbeat'],[42,'heartbeat'],[44,'heartbeat']]})
// ---------- 14 ----------
const LITO=i=>6.2+.26*i
const RELIT={'-1_0':14.4,'-2_0':19.4,'1_0':20.6,'0_1':21.6,'-1_1':22.2,'1_1':22.8,'2_0':23.4,'0_-1':23.8,'-1_-1':24.2,'1_-1':24.6,'0_2':25,'-1_2':25.4,'-2_1':25.8,'2_1':26.2,'1_2':26.6}
const colAt=x=>x<-360?-2:x<-150?-1:x<150?0:x<360?1:2
LV.push({num:'14',title:'ONE SPARK',L:14,dur:44,pal:t=>'dark',wind:.2,storm:t=>.25*(1-E(30,38,t)),lights:t=>.6*E(19.4,27,t)+.4*E(37,39.4,t),
 cam:[[0,0,-88,2.5],[4,40,-86,2.7],[7,0,-88,2.4],[13,-60,-90,2],[15.6,-200,-90,1.7],[19,-330,-100,1.5],[21.4,-80,-180,1.15],[26.8,0,-260,.95],[28.6,0,-100,2.1],[31.8,0,-110,2],[34,-60,-300,1.2],[36.8,0,-760,1.05],[39.6,0,-560,.8],[44,100,-470,.72]],
 power:(x,y)=>{if(T>39.4)return 1;const c0=colAt(x),f=round((-y-RH/2)/RH);if(c0===0&&f===0)return .25+.75*E(6,14,T);const t0=RELIT[c0+'_'+f];return y<-3*RH?E(26.6,28,T)*.8:t0?E(t0,t0+.5,T):E(25,27,T)},gunsFrozen:t=>t<27.4,
 frozen(t){const o={};for(const k in RELIT)o[k]=1-E(RELIT[k],RELIT[k]+.9,t);return o},
 crew:Object.fromEntries(ALL.map((n,i)=>{const s=TIGHT(n),q=[s[0],s[1]],h=HOME[n],a=[[-3,...q,0,i%2?4:1],[LITO(i),...q,'candle',0]];if(n==='vn')return[n,[[-3,'workshop',150,'candle',1],[33,'workshop',150,'cheer']]];if(['de','se','ca'].includes(n))a.push([13.2+.3*i%1,'hearth',60+40*(i%3),'torch',2],[17,'hearth',60+40*(i%3),'log',2],[27.4,...q,'candle',3]);if(['tr','za','br'].includes(n))a.push([15+.2*(i%3),'generator',[122,40,170][i%3],'crank',2],[27.4,...q,'candle',3]);if(['us','kr','au','ph','jp'].includes(n))a.push([33+.2*(i%4),...({us:[-436,-2*RH-22],kr:[364,-2*RH-22],au:[514,-2*RH-22],ph:[-464,-2*RH-22],jp:[-184,-3*RH-22]}[n]),0,2]);if(n==='de')a.push([33.2,444,-2*RH-22,0,2]);if(n==='eg')a.push([32.4,-120,-3*RH-22,'star',2],[33.8,34,-3*RH-240,'star',2],[35.4,16,-3*RH-440,'star',2],[37.4,60,-3*RH-22,'cheer',3]);else if(i%3===0)a.push([34,(i-12)*9,-3*RH-22,'cheer',3]);return[n,a]})),
 guns:FORTGUNS({from:35.4}).map((g,i)=>({...g,from:36.6+i*.12})),
 horde:[{d:1,wall:800,from:-14,to:43,gap:.3,mix:[0,1,2,7,3],hold:1,spread:240,rate:[[37,3],[44,4]],kill:37.4},{d:-1,wall:-700,from:-14,to:43,gap:.3,mix:[0,2,1,7,3],hold:1,spread:240,rate:[[37,3],[44,4]],kill:37.4}],
 sweeps:[[38.8,150,1800,'zap',900],[38.8,-150,-1800,'zap',900]],
 show:[[28.9,'A NEW STAR','made of twenty-five candles',null]],
 warn:[[12.6,'25 CANDLES',1],[19.4,'POWER IS BACK!',1],[37,'LIGHT IT UP!',1]],
 lines:[[3.2,'vn','One candle. Still warm.',2.4],[6,'us','Then pass it on.',2],[9.4,'fr','From me to you.',2],[13.4,'se','Enough for a hearth!',2.2],[17.2,'tr','Turn. Turn. TURN!',2],[21.6,'it','Get out of my factory!',2],[26.4,'id','But he has our star…',2.2],[29,'jp','So we make a better one.',2.4],[34.6,'eg','I know the way up.',2.2]],
 shake:[[19.4,8],[22,6],[31,12],[37,14],[38.8,18]],
 rows:1,candleGlow:.16,look:(n,t)=>{const i=ALL.indexOf(n);return{...(t<LITO(i)?{mood:i%2?4:1}:t>30.8&&t<33?{mood:3}:{}),...CABIN(n,t)}},
 behind(t){const x=1140;push(x,30,0,KS13);frostKing({arm:.2+.5*E(38.6,39.4,t),hand:.3+.9*E(38.8,39.4,t),mouth:.2+.7*pulse(39,39.4,42,43),hit:t>38.9?.4*(1-E(41,43,t)):0});pop()},
 back(t){pines([-1300,-1000]);bigTree(0,treeAt()+14,500,{star:t<36.6?0:2,lit:E(37,39.2,t)})},
 mid(t){tower(634,430,1);const re=E(27,31,t);if(re>.02)tower(-634,430*re,-1)
  for(let i=0;i<14;i++){const fl=i%3,s=i%2?1:-1,x=s*(fl===0?176+i*30:40+i*34),t0=(RELIT[colAt(x)+'_'+fl]??24)+.25+.02*i,a=t-t0;if(a>1.4)continue;push(x,-fl*RH-6,0,s,1);if(a<0)zed([0,2,1,7][i%4],i+90,104,0,{lean:.04*sin(t*6+i)});else fall('zap',a,104,o=>zed([0,2,1,7][i%4],i+90,104,0,o),i);pop()}
  // sparks of all candles become one star
  if(t>29&&t<33){const X=0,Y=-104,q=E(29.2,31,t);for(const n of ALL){const p=where(n);for(let k=0;k<3;k++){const u=sat((t-29.1-.05*(ALL.indexOf(n)%8)-k*.12)/1.5);if(u>0&&u<1){const a=u*5+k,r=60*(1-u);dot(mix(p.x+22,X,u)+cos(a)*r*.4,mix(p.y-30,Y,u)+sin(a)*r*.4,4*(1-u*.4),'#ffe08a');lite(mix(p.x+22,X,u),mix(p.y-30,Y,u),20,'#ffc04a',.6)}}}star(X,Y,34*E(30.2,31.2,t)*(1+.12*sin(t*5)),.1*sin(t*3),1);if(t>31&&t<31.6)shock(X,Y,t-31,260,'#ffe08a')}},
 walls(t){for(const s of [-1,1]){const h=E(27.4,30.6,t);iceWall(s<0?-790:880,150*max(.12,h),s,{nolight:h<1})}gateDoor(740,0)},
 front(t){if(t>38.6&&t<41){for(let i=0;i<3;i++){const q=(t-38.8-i*.22)/1.7;if(q>0&&q<1){push(0,treeAt()-240);alpha(1-q);ring(0,0,1800*q,'#fff0b0',30*(1-q)+4,1350*q);pop();lite(0,-400,1600*q,'#ffd86a',.35*(1-q))}}}},
 dark:t=>.72*(1-E(18,27,t)*.55)*(1-E(37,39.4,t)),
 lamps(t){const o=[];for(const n of ALL){const p=where(n);if(p&&(p.act==='candle'||p.act==='torch'))o.push([p.x+20,p.y-26-rowOf(n)*34,95,.6,''])}o.push([20,-60,200+130*E(6,13,t),1,'#ffa94a']);if(t>14.4)o.push([-250,-60,260,1]);for(const k in RELIT)if(t>RELIT[k]){const [a,b]=k.split('_').map(Number);o.push([(COL[a][0]+COL[a][1])/2,-(b+.5)*RH,190,E(RELIT[k],RELIT[k]+.5,t)])}o.push([1080,-560,260,.75,'#4fe0ff']);if(t>31&&t<37){const p=where('eg');o.push([p.x,p.y-60,220,1])}if(t>36.6)o.push([0,treeAt()-486,500*E(36.6,38,t),1]);return o},
 sfx:[[1,'heartbeat'],[3,'heartbeat'],[5,'heartbeat'],[13,'chime'],[14.5,'fireup'],[17,'crank'],[19.4,'switch'],[21,'zapgold'],[23,'zapgold'],[25,'zapgold'],[30.8,'chime'],[36.7,'switch'],[38.8,'choir'],[39.2,'kingroar']]})
// ---------- 15 ----------
const K15=t=>1120-30*E(6,10,t)+160*E(48,50,t)*(1-E(50,52,t))
const TOPX=0,TOPY=()=>treeAt()+14-500
LV.push({num:'MAX',tag:'LEVEL',title:'THE FROST KING',L:15,dur:66,pal:t=>t>56.4?'dawn':t>32&&t<44?'storm':'ember',wind:.4,storm:t=>.2+.65*E(31,33.4,t)*(1-E(42,45,t))-.2*E(56,57,t),flakes:180,
 cam:[[0,200,-470,.72],[3,620,-430,.86],[8,520,-460,.78],[12.6,760,-300,.95],[16.4,240,-560,.8],[20.6,360,-520,.8],[25,700,-480,.86],[30,620,-430,.8],[33.4,140,-420,.82],[38,0,-400,.95],[42,0,-560,.9],[46,400,-560,.74],[52,520,-520,.76],[54.6,820,-460,.92],[57,860,-330,.95],[61,900,-200,1.4],[66,0,-440,.72]],
 lights:t=>1-.45*E(16,18,t)+.45*E(38,42,t),power:(x,y)=>T>32&&T<40?.55+.2*sin(T*9+x*.02):1,gunsFrozen:t=>t>33.4&&t<40.6,
 crew:Object.fromEntries(ALL.map((n,i)=>{const h=HOME[n],roof=[-120+((i*37)%240),-3*RH-22];const a=[[-3,h[0],h[1],h[2],2]];if(i%2===0)a.push([12+(i*.3)%3,...roof,'rifle',2],[37.6+(i*.13)%1.6,...roof,'candle',2],[56,...roof,'cheer',3]);else a.push([37.4+(i*.17)%1.8,-140+((i*53)%280),-3*RH-22,'candle',2],[56,-140+((i*53)%280),-3*RH-22,'cheer',3]);return[n,a]})),
 guns:[...FORTGUNS(),{k:'mortar',n:'in',x:-560,y:'r-2',d:-1},{k:'heat',n:'jp',x:290,y:'r1',d:1},{k:'mortar',n:'co',x:634,y:-440,d:1},{k:'snow',n:'ca',x:-634,y:-440,d:-1}].filter((g,i,a)=>a.findLastIndex(q=>q.n===g.n)===i),
 horde:[{d:1,wall:800,from:-9,to:52,gap:.18,mix:[0,1,2,7,3,5,8,0],hold:1,spread:120,rate:[[0,4.4],[33,4.4],[34,.2],[41,.2],[42,5]],kill:.4,killTo:54},{d:-1,wall:-790,from:-9,to:52,gap:.2,mix:[0,2,1,7,3,8,4],h:150,rate:[[0,4.2],[33,4.2],[34,.2],[41,.2],[42,5]],kill:.4,killTo:54},{d:1,wall:640,from:4,to:50,gap:1.1,mix:[6],hold:1,rate:[[5,1],[33,1],[34,0],[42,1.4]],kill:6,reach:900}],
 sweeps:[[54.4,2600,-2400,'zap',2600]],
 boss:{name:'THE FROST KING',hp:[[2.8,1],[4,1],[14,.86],[24,.7],[30,.5],[42,.5],[49,.28],[53,.05],[54.2,0]]},aim:t=>[K15(t)-60,-330],bossShots:[[3.4,15,.2],[20,31.6,.16],[41.4,44,.2]],
 warn:[[3,'LEVEL MAX'],[12.4,'ICE SPIKES!'],[16.6,'HE’S GOT THE TREE!'],[27.4,'HIS ARMOUR CRACKED!',1],[33.4,'EVERY GUN IS FROZEN!'],[42.4,'ALL 25. TOGETHER!',1],[50.4,'HOLD THE LIGHT!'],[56.8,'CHRISTMAS IS SAVED!',1]],
 lines:[[5.4,'us','That’s OUR star, buddy!',2.2],[9.4,'de','Aim for the chest!',2],[17.6,'ph','Go get him, boy!',2],[21.4,'ar','Merry Christmas, your highness!',2.4],[25.2,'jp','More heat. MORE.',2],[35.4,'kr','Cannon frozen!',1.8],[37.4,'vn','We still have candles.',2.4],[40,'fr','Then lend it yours.',2],[46.4,'tr','Give it EVERYTHING!',2],[51,'vn','Don’t let go!',1.8],[62.4,'vn','Oh. He was just cold.',2.8]],
 shake:[[3,12],[6,10],[12.6,22],[13,16],[16.4,14],[18,10],[19.4,10],[27.4,18],[32.4,14],[45,10],[47,10],[49,14],[51,16],[53,18],[54.2,26],[55,20]],
 back(t){pines([-1300,-1000]);const sh=pulse(16.4,17,19.6,20.4);bigTree(0,treeAt()+14,500,{star:2,lit:1,tilt:sh*(.13+.05*sin(t*11))})},
 behind(t){const x=K15(t),gone=t>54.4;if(gone)return;push(x,30,0,KS13);frostKing({arm:.2+.8*pulse(11.6,12.4,12.5,12.7)+.8*pulse(31,32,38,40)+.55*E(43.4,44.4,t),hand:.3+.7*pulse(16,16.6,19.6,20.4)+.3*sin(t*1.4)*.3,mouth:.3+.6*pulse(3,3.4,5,5.6)+.6*pulse(31.6,32.2,37,38)+.7*E(49,51,t),crack:E(27.2,28.6,t)*.35+.65*E(49.6,53.6,t),hit:t>20&&t<31?.35:t>49?.9:t>4&&t<15?.2:0});pop()},
 mid(t){outworks();if(t>32&&t<43)for(let i=0;i<8;i++)if(i%2)shard(-620+i*176,-2*RH-16,40+20*rand(i),26,(rand(i)-.5)*.5,1)},
 walls(t){iceWall(-790,150,-1);const br=E(12.6,13,t)-E(38,41,t);if(br<1)iceWall(880,150*(1-br)+4,1,{nolight:br>0});gateDoor(740,0)},
 front(t){const x=K15(t);
  // ice spikes run along the ground
  if(t>12.4&&t<21)for(let i=0;i<16;i++){const a=E(12.4+i*.05,12.6+i*.05,t)*(1-E(18,20,t));if(a>0)shard(1050-i*34,14,(110+90*rand(i))*a,46,-.35+.2*rand(i),i%2)}
  // his claw shakes the tree: baubles rain
  if(t>16.6&&t<22)for(let i=0;i<16;i++){const q=t-16.8-i*.17;if(q<0||q>1.6)continue;const X=-140+280*rand(i*3)+60*q,y=min(-3*RH-24,treeAt()-100-330*rand(i)+560*q*q);dot(X,y,11,radial(X,y,12,'#fff',BULB[i%5],'#3a1040'),K,2.4)}
  // the stag charges and the plane circles
  if(t>17.8&&t<22.6){const q=(t-17.8)/1.5,u=E(20.3,22.6,t),X=(q<1?mix(300,x-190,q):x-190)-2500*u*u;push(X,-60-150*sin(min(1,q)*PI)-1150*u,q<1?-.2:t>20.35?.24*sat((t-20.35)*3):0,t>20.35?1:-1,1);if(t>20.35)for(let i=0;i<26;i++){const e=(t*1.3+i/26)%1;dot(120+420*e,-170+34*sin(e*9+i)+60*e,8*(1-e),i%2?'#ffe08a':'#fff')}hollowStag({gold:1,dist:X,rear:pulse(19,19.3,19.6,20)});pop();if(t>19.2&&t<20.4)snowhit(x-190,-260,(t-19.2)*.4,5)}
  if(t>19.6&&t<31.6){const a=(t-19.6)*.95,X=x-60+640*cos(a+PI),Yy=-640+120*sin(a*1.7);biplane(X,Yy,{n:'ar',d:-sin(a+PI)>0?1:-1,tilt:.12*sin(a)});for(let i=0;i<5;i++){const t0=20.4+i*2.1,p=(t-t0)/.6;if(p>0&&p<1){const b=(t0-19.6)*.95;const sx=x-60+640*cos(b+PI),sy=-640+120*sin(b*1.7);push(mix(sx,x-40,p),mix(sy,-430,p),p*9);dot(0,0,16,'#fff',K,3);for(let k=0;k<4;k++){c.rotate(PI/2);blob([0,0,7,-6,12,-10,4,-15],'#e8263a')}pop()}else if(p>=1)boom(x-40+30*(i%3-1),-420,t-t0-.6,96,i)}}
  // blizzard breath
  if(t>32&&t<38.6){for(let i=0;i<34;i++){const e=(t*1.5+i/34)%1,a=.1+.3*(rand(i)-.5);const X=x-190-1500*e,Yy=-500+260*e+Math.tan(a)*900*e*(i%2?1:-1)*.6;puff(X,Yy,70+190*e,i,.6*(1-e)*(1-E(37.4,38.6,t)));if(i%3===0)shard(X,Yy,34,14,-1.7)}}
  // 25 candles feed the star
  if(t>41&&t<54.4){for(const n of ALL){const p=S.tracks[n]?where(n):S.spot(n);if(!p)continue;const i=ALL.indexOf(n);for(let k=0;k<2;k++){const u=((t*.9+i*.13+k*.5)%1);const X=mix(p.x,0,u*u),Yy=mix(p.y-40,TOPY(),u)+20*sin(u*9+i);dot(X,Yy,4.4,'#ffe08a');lite(X,Yy,22,'#ffb84a',.5)}}lite(0,TOPY(),300+60*sin(t*7),'#ffd86a',.9)}
  if(t>44&&t<54.3){const tx=x-22*KS13,ty=-214*KS13+30,sx=x+150,sy=-700,push2=clamp(.52+.16*sin((t-44)*1.5)*(1-E(49,50,t))-.32*E(47,48.6,t)*(1-E(50,52,t))+.48*E(50.4,53.4,t),0,1),mxx=mix(0,tx,push2),myy=mix(TOPY(),ty,push2);beam(0,TOPY(),mxx,myy,54+8*sin(t*31),'#ffd24a');if(push2<.99)beam(sx-90*KS13+40,-640,mxx,myy,44+6*sin(t*37),'#5fe0ff');lite(mxx,myy,300+40*sin(t*40),'#ffffff',.9);for(let i=0;i<14;i++){const b=rand(F+i)*TAU,l=60+130*rand(F*3+i);line(mxx,myy,mxx+cos(b)*l,myy+sin(b)*l,i%2?'#ffe9a0':'#bff4ff',3)}}
  // he breaks, and what is left is very small
  if(t>54.2){const q=t-54.2;if(q<3){for(let i=0;i<58;i++){const b=-PI*rand(i)-.0,v=300+620*rand(i*3),X=x-20+cos(b)*v*q+(rand(i*7)-.5)*240,Yy=-330+(rand(i*5)-.5)*560+sin(b)*v*.6*q+520*q*q;if(Yy>30)continue;push(X,Yy,q*(4+6*rand(i))*(i%2?1:-1));alpha(1-E(2,3,q));shard(0,20,40+60*rand(i*9),30,0,i%2);pop()}if(q<.6)shock(x-20,-330,q,1400,'#fff0c0');lite(x-20,-330,1700*E(0,.4,q),'#fff2c8',1-E(.3,1.8,q));for(let i=0;i<8;i++)puff(x-200+i*60,-60-90*q-40*rand(i),160+130*q,i,.8*(1-E(.6,2.8,q)))}
   const L2=E(55,59.4,t),sw=sin((t-55)*2.6)*(1-L2);if(t<59.4&&t>54.4)hat(x-10+130*sw,mix(-860,-66,L2),mix(210,60,L2),1,.4*sw,2,.3*sw);if(t>58){const a=E(58,59,t);push(x-10,6,0,.62*(a),.62*a);snowmanSmall(t);pop()}
   if(t>60){const X=mix(860,1010,E(60,61.6,t));drawBall('vn',{x:X,y:8,k:t<61.6?'run':'act',act:'gift',mood:3,d:1});if(t>62)drawBall('us',{x:X-64,y:8,k:'act',act:'wave',mood:3,d:1})}}
  if(t>54.2&&t<55.4){push();alpha(1-E(54.2,55.4,t));c.setTransform(1,0,0,1,0,0);box(0,0,c.canvas.width,c.canvas.height,'#fffaf0');pop()}},
 hide:(n,t)=>n==='ar'&&t>19&&t<32||(n==='vn'&&t>60)||(n==='us'&&t>62),
 spots:{ar:t=>t>19.6&&t<31.6?[K15(t)-60+640*cos((t-19.6)*.95+PI),-640+120*sin((t-19.6)*1.6),70]:null,vn:t=>t>60?[mix(860,1010,E(60,61.6,t)),8]:where('vn')&&[where('vn').x,where('vn').y]},
 sfx:[[3,'kingroar'],[12.4,'staff'],[13,'crash'],[16.4,'creak'],[18,'neigh'],[19.4,'crash'],[20,'plane'],[27.4,'icecrack'],[31.8,'kingroar'],[32.6,'wind'],[34,'poweroff'],[41,'chime'],[44,'choir'],[44.2,'beam'],[47,'beam'],[50.4,'beam'],[49.4,'kingroar'],[52,'icecrack'],[53,'icecrack'],[54.2,'mega'],[54.4,'choir'],[57,'win'],[59.4,'pop']]})
function snowmanSmall(t){ // the king was a lost little snowman
 const s=1+.03*sin(t*3);push(0,0,.05*sin(t*2),1,s);blob([-40,-2,-46,-30,-30,-58,0,-64,30,-58,46,-30,40,-2,0,5],radial(0,-30,54,'#fff','#e3effb','#9dbbe0'),K,5);blob([-27,-56,-34,-80,-22,-102,0,-108,22,-102,34,-80,27,-56,0,-50],radial(0,-80,38,'#fff','#eaf4fd','#a9c6e8'),K,5);dot(-12,-84,4.6,K);dot(9,-84,4.6,K);dot(-13.4,-86,1.6,'#fff');dot(7.6,-86,1.6,'#fff');poly([-3,-77,-30,-72,-3,-70],'#ff8a26',K,2.6);dot(-20,-72,5,'#ff9aa066');dot(17,-72,5,'#ff9aa066');c.beginPath();c.arc(-1,-68,8,.3,PI-.5);paint(null,K,3);dot(0,-30,4.4,'#3a3550');dot(0,-16,4.4,'#3a3550');twig(30,-44,30,-.5+.4*sin(t*7),2,5);twig(-30,-44,28,PI+.4,3,5);hat(0,-103,56,1,.4*sin(t*2),0,.05);pop()}
// ---------- Thank-you card: a parachuted present opens into the SUBSCRIBE button (last 12 s, no new sound) ----------
const CTA=8,CTA2=11.1,OPENS=13.5,THANKS=16;
function runs(parts,x,y,s,a,rise=0){ // one centred line in several colours; '@' is a small present
 if(a<=0)return;push(x,y+rise*(1-a));alpha(a);c.font=s+'px '+F1;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';
 const w=parts.map(([t])=>t==='@'?s*1.25:c.measureText(t).width);let k=-w.reduce((p,q)=>p+q,0)/2;
 for(const [i,[t,col]] of parts.entries()){if(t==='@')gift(k+s*.72,s*.36,s*.8,0,.07*sin(T*3),.8);else{c.font=s+'px '+F1;c.lineWidth=s*.2;c.strokeStyle='#0d1238';c.strokeText(t,k,3);c.fillStyle=col;c.fillText(t,k,0)}k+=w[i]}
 pop()}
function bow(x,y,s,rot=0){push(x,y,rot);for(const d of [-1,1]){poly([0,0,d*s*.62,s*.62,d*s*.3,s*.78],'#f2b52a',K,3);blob([0,0,d*s*.5,-s*.62,d*s*.95,-s*.3,d*s*.6,s*.16],vert(-s*.6,s*.8,'#fff0a8','#f7b92e'),K,3.4)}dot(0,-s*.04,s*.2,'#ffd94f',K,3.2);pop()}
function heart(x,y,s,rot,col){push(x,y,rot,s);c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-16,-3,-10,-14,0,-6);c.bezierCurveTo(10,-14,16,-3,0,9);paint(col,K,2);dot(-4.6,-5,1.9,'#ffffffaa');pop()}
function subscribeButton(x,y,k,t){
 push(x,y,0,k*(1+.018*sin(t*4)));const w=500,h=112;lite(0,0,360,'#ffb347',.4,150);box(-w/2,-h/2+9,w,h,'#5a0c26',K,6,h/2);box(-w/2,-h/2,w,h,vert(-h/2,h,'#ff4a55','#d5172c'),K,6,h/2);
 c.save();c.beginPath();c.roundRect(-w/2+4,-h/2+4,w-8,h-8,h/2-4);c.clip();box(-w/2+30,-h/2+11,w-60,15,'#ffffff40',null,0,8);for(const at of [14.9,17.6]){const q=(t-at)/.8;if(q>0&&q<1){const X=mix(-w/2-90,w/2+90,q);poly([X-10,-60,X+44,-60,X+6,60,X-48,60],'#ffffff4d')}}c.restore();
 c.font='68px '+F1;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#7a0f22';c.strokeText('SUBSCRIBE',0,5);c.fillStyle='#fff';c.fillText('SUBSCRIBE',0,2);bow(-w/2+30,-h/2+8,46,-.32+.04*sin(t*3));pop()}
function thankYou(t){
 if(t<CTA)return;const inA=E(CTA,CTA+.5,t),g=E(CTA2-.15,CTA2+.55,t),w=mix(1130,1400,g),y=mix(300,268,g),h=mix(282,508,g),x=960-w/2,slot=526;
 // the card: night glass, so the tree keeps glowing behind it
 push(960,y+h/2,0,.94+.06*inA);push(-960,-y-h/2);alpha(inA);box(x,y+7,w,h,'#0a061f66',null,0,30);box(x,y,w,h,vert(y,h,'#141d5ca3','#24134ac2'),K,6,30);box(x+9,y+9,w-18,h-18,null,'#ffd98a',2.6,23);
 for(let i=0,n=round(w/58);i<n;i++){const a=x+18+(w-36)*i/n;if(rand(i*7+3)>.2)snowcap(a,a+(w-36)/n*(.75+.4*rand(i)),y+2,12+6*rand(i+9),i)}
 for(let i=0,n=17;i<n;i++){const X=x+40+(w-80)*i/(n-1),on=.55+.45*sin(t*3+i*1.7);dot(X,y+h+1,7.5,BULB[i%5],K,2.6);lite(X,y+h+1,30,BULB[i%5],.55*on)}
 pop();pop();
 // first beat
 const b1=1-E(CTA2-.35,CTA2,t);runs([['If you enjoyed our','#fff']],960,392,94,E(CTA+.2,CTA+.6,t)*b1,22);runs([['Christmas adventure…','#ffe08a']],960,496,94,E(CTA+.55,CTA+.95,t)*b1,22);
 // second beat
 runs([['Would you give our small channel','#fff']],960,328,76,E(CTA2+.3,CTA2+.65,t),20);runs([['a little ','#fff'],['Christmas gift? ','#ffe08a'],['@','']],960,408,76,E(CTA2+.65,CTA2+1,t),20);
 runs([['Subscribe to ','#fff'],['Countries by Kai.','#ffe08a']],960,644,68,E(OPENS+.35,OPENS+.7,t),20);
 {const q=E(THANKS,THANKS+.35,t);runs([['It means the world to us!','#ffd3d8']],960,722,68,q,20)}
 // the present: dropped by the sleigh, waits beside the card, glides in under the words, shakes, opens
 const land=CTA2+.85,by=742;
 if(t>CTA-.6&&t<OPENS+.6){const f=sat((t-CTA+.6)/(CTA2-CTA+.6)),e=E(CTA2-.05,land,t),px=mix(mix(1716,1650,f)+22*sin(t*2.1),960,e),py=mix(mix(360,640,f),by,e)-46*sin(e*PI),sway=.13*sin(t*2.1)*(1-e),bump=t>land?.16*exp(-(t-land)*6)*cos((t-land)*20):0,sh=E(OPENS-.75,OPENS-.1,t)*(t<OPENS?1:0),o=sat((t-OPENS)/.5),s=mix(84,168,e),fade=1-.4*E(OPENS+.1,OPENS+.45,t);
  push(px,py,sway+.07*sh*sin(t*46),(1+bump+.05*sh)*fade,(1-bump-.05*sh)*fade);alpha(sat((t-CTA+.6)*4)*(1-E(OPENS+.15,OPENS+.5,t)));
  const ch=1-E(CTA2,CTA2+.3,t);if(ch>0){push(0,-s*.86);alpha(ch);const a=s*1.05;line(-a*.7,-a*.86,0,0,K,2.6);line(a*.7,-a*.86,0,0,K,2.6);blob([-a*.76,-a*.84,-a*.6,-a*1.45,0,-a*1.7,a*.6,-a*1.45,a*.76,-a*.84,0,-a*1.02],'#2fa866',K,4);blob([-a*.26,-a*.96,-a*.2,-a*1.5,0,-a*1.7,a*.2,-a*1.5,a*.26,-a*.96,0,-a*1.02],'#fff3d8',K,2.4);pop()}
  if(e>0)lite(0,-s*.5,s*(1.3+1.8*o),'#ffd76a',max(.28*e,.7*sh,o?1-o:0));
  box(-s/2,-s*.78,s,s*.78,vert(-s*.78,s*.78,'#ff4a55','#c9182c'),K,5.5,8);box(-s*.1,-s*.78+3,s*.2,s*.78-6,'#ffd24a');box(-s*.42,-s*.52,s*.08,s*.38,'#ffffff3d',null,0,4);
  push(330*o,-s*.78-170*o+260*o*o,1.7*o);box(-s*.57,-s*.2,s*1.14,s*.24,vert(-s*.2,s*.24,'#ff5a62','#d5202f'),K,5.5,7);box(-s*.1,-s*.2+3,s*.2,s*.24-6,'#ffd24a');bow(0,-s*.22,s*.42);pop();pop()}
 if(t>OPENS){const q=t-OPENS,a=1-sat(q/.9),k=sat((q-.08)/.5),z=k>=1?1:1+2.4*(k-1)**3+1.4*(k-1)**2,cy=mix(660,slot,1-(1-k)**3);if(a>0){lite(960,cy,560*(.4+q),'#ffe08a',.85*a);for(let i=0;i<30;i++){const u=i*TAU/30+rand(i),d=(170+360*rand(i+4))*(1-exp(-4.2*q));push(960+cos(u)*d*1.3,640+sin(u)*d*.4+110*q*q,q*6+i);alpha(a);if(i%3)poly([0,-10,3,-3,10,0,3,3,0,10,-3,3,-10,0,-3,-3],'#ffe58a');else box(-7,-4,14,8,BULB[i%5]);pop()}}
  if(k>0){push();alpha(sat(k*4));subscribeButton(960,cy,max(.05,z),t);pop()}}
 for(let i=0;i<10;i++){const q=(t-THANKS-.1-i*.26)/2.6;if(q>0&&q<1){const d=i%2?1:-1;heart(960+d*(590+44*rand(i)+16*sin(q*7+i)),742-400*q,1.5+.9*rand(i+5),.2*sin(q*8+i),['#ff5a68','#ffd24a','#ff8fa0'][i%3])}}
}
// ---------- The morning ----------
LV.push({num:'25',tag:'ALL',title:'CHRISTMAS MORNING',L:15,dur:20,pal:'dawn',nohud:1,nocard:1,wrap:0,wind:.12,flakes:120,
 zoom:1,cam:[[0,0,-470,.78],[5,0,-505,.7],[20,0,-506,.68]],guns:[],
 crew:Object.fromEntries(ALL.map((n,i)=>{const p=i<13?[-906+i*151,-4]:[-830+(i-13)*151,104];return[n,[[-3,p[0],p[1],'wave',3],[3+(i*.37)%2,p[0],p[1],'cheer',3]]]})),
 bells:()=>1.6,
 back(t){pines([-1400,-1100,1100,1400]);bigTree(0,treeAt()+14,500,{star:2})},
 mid(t){outworks();gateDoor(740,1)},walls(){},look:(n,t)=>({r:50,mood:3}),
 front(t){for(const [i,x] of [-1090,1180,1290].entries())gifts(x,20,6,40,i*3);push(1060,40,0,1.02);snowmanSmall(t);pop();
  {const X=mix(-1700,1900,sat((t-1.4)/8)),y=-640-120*sin(sat((t-1.4)/8)*PI);if(t>1.4&&t<9.6){push(X,y,-.12+.24*sat((t-1.4)/8));for(let i=0;i<30;i++){const e=(t*1.2+i/30)%1;dot(-130-620*e,30*sin(e*9+i)+40*e,6*(1-e),i%2?'#ffe08a':'#fff')}push(330,30,0,-1,1);stag(5,176,t*330,{gold:1});pop();for(const [q,w] of [[K,6],['#ffcf5a',3]])wire(80,-46,270,-70,14,q,w);sleigh(0,0,{n:13,s:1.3});pop();for(let i=0;i<9;i++){const q=t-2.3-i*.72;if(q<0||q>3.4)continue;const sx=mix(-1700,1900,(2.3+i*.72-1.4)/8),gy=-620+130*q+34*q*q;push(sx+30*sin(q*3),gy,.2*sin(q*4));blob([-34,-34,-26,-62,0,-72,26,-62,34,-34,0,-42],['#e8323c','#2fa866','#ffd23a'][i%3],K,3);line(-32,-36,-10,-10,K,2);line(32,-36,10,-10,K,2);gift(0,16,30,i);pop()}}}},
 over(t){const a=sat((t-.7)/.35),k=1+.9*(1-a)**2;if(t>.7){push(960,140,-.02+.012*sin(t*1.4),k);alpha(a);const s='MERRY CHRISTMAS!';c.font='150px '+F1;let w=c.measureText(s).width,x=-w/2;for(const [i,ch] of [...s].entries()){const cw=c.measureText(ch).width,y=9*sin(t*2.6+i*.6);c.textAlign='left';c.textBaseline='middle';c.lineWidth=34;c.strokeStyle='#5a0c26';c.strokeText(ch,x,y+7);c.lineWidth=20;c.strokeStyle='#fff';c.strokeText(ch,x,y);c.fillStyle=i%2?'#23a05c':'#e8263a';c.fillText(ch,x,y);x+=cw}pop()}
  const b=E(2.4,2.9,t)*(1-E(CTA-.5,CTA-.1,t));if(b>0){push(960,1036);alpha(b);label('25 COUNTRIES. ONE NIGHT. EVERY GIFT DELIVERED.',0,0,46,'#fff',K,11,'center',F1);pop()}
  for(let i=0;i<26;i++){const y=((t*120*(.6+.6*rand(i))+rand(i*3)*1100)%1150)-30;push(rand(i*7)*1920+30*sin(t+i),y,t*3+i);alpha(.9);box(-7,-4,14,8,BULB[i%5]);pop()}
  thankYou(t)},
 sfx:[[.7,'bigbell'],[2,'choir'],[3,'bells'],[6,'bells'],[9,'bells'],[16,'win']]})
