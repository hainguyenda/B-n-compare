// ===================== The story =====================
const LV=[],JOIN={id:1,jp:2,ph:2,it:3,mx:3,us:4,tr:4,se:5,ca:5,gb:6,de:6,fr:7,au:7,br:8,co:8,kr:9,in:9,ng:10,eg:10,th:11,vn:11,za:12,sa:12,pl:13,ar:13}
const JOBS=[['hearth',70,'pot'],['hearth',230,'tea'],['forge',190,'hammer'],['forge',90,'shovel'],['armory',76,'wrench'],['armory',200,'crate'],['lab',90,'scope'],['lab',236,'wrench'],['core',70,'wrench'],['core',236,'crank'],['gate',60,'crate'],['gate',160,'barrel'],['clinic',60,'tray'],['clinic',150,'bucket'],['canteen',110,'pot'],['canteen',160,'tray'],['pump',54,'crank'],['pump',150,'wrench'],['ice',80,'ice'],['ice',150,'shovel'],['fan',60,'wrench'],['fan',180,'bucket'],['tank',60,'bucket'],['tank',200,'wrench']]
const HOME={it:['forge'],mx:['gate'],us:['armory'],tr:['armory'],se:['ice'],ca:['pump'],gb:['lab'],de:['fan'],fr:['clinic'],au:['clinic'],ng:['core'],eg:['core'],co:['canteen'],kr:['lab'],in:['canteen'],jp:['hearth'],ph:['gate']}
// ---------- Props ----------
const ropeTo=(x,y,u,v,s=0,w=5)=>{wire(x,y,u,v,s,K,w+3);wire(x,y,u,v,s,'#d9b06a',w-1)}
const chips=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??1.4;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=-PI*(.05+.9*rand(i*3+t0)),v=(o.v??320)*(.5+.8*rand(i*7+t0));push(x+(o.w??30)*(rand(i)-.5)*2+cos(a)*v*q,y+sin(a)*v*q+480*q*q,q*(7+6*rand(i))*(i%2?1:-1));alpha(1-E(D*.65,D,q));const s=.7+.8*rand(i*5);if(o.stone)poly([-13*s,-8*s,5*s,-13*s,14*s,2*s,-2*s,12*s],co[i%co.length],K,2.4);else box(-18*s,-5*s,36*s,10*s,co[i%co.length],K,2.2,2);pop()}}
const eyesIn=(x,y,s=1,col='#ffb01e',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
const lampRow=(a=1)=>[[-20,realY(HY)-40,190,.9*a],...PLAN.filter(r=>alive(r)&&S1(r)>=1).map(r=>[TW[r[0]].x,-(r[1]+.5)*RH,150,.85*a])]
const fireworks=(x,y,q,co,r=170)=>{if(q<0||q>1.7)return;const e=1-exp(-3.4*q);lite(x,y,r*2.2*(1-q/1.7),co,.5);for(let i=0;i<30;i++){const a=i*TAU/30,z=r*(i%2?1:.66)*e;for(let j=0;j<3;j++){const w=z*(1-j*.09);dot(x+cos(a)*w,y+sin(a)*w+60*q*q,(5-j*1.4)*(1-q/1.7),i%2?co:'#fff')}}}
function cart(x,d,o={}){push(x,o.y??6,o.tilt??0,d,1);for(const u of [-34,34]){dot(u,-15,17,'#7a4e2c',K,3.4);dot(u,-15,5,'#d9b06a',K,2);const a=(o.dist??x)/16;line(u,-15,u+13*cos(a),-15+13*sin(a),K,3)}box(-58,-44,116,18,'#a8703e',K,3.4,3);o.load?.();pop()}
function mule(x,y,d,n,o={}){const q=(o.dist??T*70)*.16;push(x,y-6*abs(sin(q*.5)),.03*sin(q),d,1);const leg=(u,p)=>{const a=.6*sin(q+p);for(const [k,w] of [[K,12],['#7a6a60',7]]){line(u,-42,u+22*sin(a),-20,k,w);line(u+22*sin(a),-20,u+26*sin(a)+6*cos(q+p),0,k,w-1)}};leg(-32,0);leg(32,2);blob([-52,-44,-48,-72,-6,-70,34,-76,56,-108,72,-118,102,-96,96,-84,74,-88,62,-58,46,-38,0,-34],grad(-50,-110,100,80,'#a89890','#6f6058'),K,4,.4);for(const u of [58,70])blob([u-5,-112,u-3,-146,u+6,-148,u+8,-114],'#a89890',K,3);dot(80,-102,3.4,K);leg(-20,3.2);leg(42,5.1);if(n)ball(n,-4,-70,20,1,{mood:3});pop()}
const ventBlast=(t0,x,h=360)=>{const q=T-t0;if(q<0||q>1.8)return;const k=sin(sat(q/1.8)*PI);lite(x,LAV-h*k*.5,220*k,'#ff8a2a',.9);for(let i=0;i<30;i++){const e=(T*2.4+i/30)%1;dot(x+(rand(i*3)-.5)*70*e,LAV-h*k*1.5*(e-e*e*.55),(15-9*e)*k,i%3?'#ff8a1e':'#ffd24a','#a82a0a',2)}}
const BASALT=['#8a7f98','#5a5070','#2f2844']
// ---------- 0 · Opening ----------
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'king',cam:[[0,0,0,1]],hook:[
 [9,27,2,{cam:q=>[keyed(LV[9].cam,27+q,1)-110+50*q,keyed(LV[9].cam,27+q,2)+40,keyed(LV[9].cam,27+q,3)*1.45],badge:['DO NOT STOP HOPPING!',960,130,.1]}],
 [13,22.6,2,{badge:['LAVA PIRATES?!',960,130,.1]}],
 [1,31,2.05,{sil:'#ffd76a',horde:1,cam:q=>[0,-120,1.45+.05*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,36,2,{sil:'#3fefff',cam:q=>[60,-420,.8+.02*q],title:'LEVEL 10 ?',ask:[960,640]}],
 [14,8,2.3,{sil:'#ff9a2e',cam:q=>[60,-470,.74-.02*q],title:'LEVEL 14 ?',ask:[960,640]}],
 [15,6,1.95,{sil:'#201018',cam:q=>[60,-380,.8],title:'LEVEL MAX ?',eyes:(q,op)=>{for(const d of [-1,1])hookEye(960+d*(215+10*q),470,104+10*q,op,['#ffffff','#ffcf4a','#e8481a'],d*-.24)}}]],
 sfx:[[0,'roar'],[.9,'whoosh'],[2,'thud'],[2.2,'horn'],[4,'thud'],[4.3,'drumfist'],[6.05,'thud'],[6.35,'drumfist'],[8.05,'thud'],[8.35,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'HOT KITCHEN',L:1,dur:36,pal:'dusk',news:['id'],
 cam:[[0,-10,-142,2.05],[4.8,0,-150,2.05],[7.6,-430,-162,1.35],[10.4,-170,-182,1.55],[18.6,-190,-192,1.45],[20.4,300,-190,0.95],[23.4,240,-190,0.95],[25.6,-90,-182,1.5],[30,-20,-242,1.3],[36,-60,-260,0.92]],
 lava:t=>330-14*E(20.6,24,t),erupt:t=>.3+.9*E(19.6,20.4,t)*(1-E(23,25,t))+.2*E(31,33,t),
 crew:{id:[[-3,'hearth',98,'pot',3],[5.2,'hut',-70,'scope'],[9.8,'hut',-122,0,2],[25.7,'hut',-30,0,1],[27.6,'hut',20,'drum',1]]},
 guns:[{k:'rifle',n:'id',x:-124,y:'0',d:-1,from:10.4,to:25.5}],
 horde:[{d:-1,wall:-172,from:4.2,to:35,gap:.55,mix:[0,1,2],skin:'ash',top:104,far:1050,rate:[[17,1.1],[25,1.3]],kill:11,killTo:25.4,spread:60},{d:1,path:[[ISL1-20,250],[ISL1-30,0],[172,0],[172,-110]],from:20.5,to:35,gap:.7,mix:[0,1,2],skin:'ash',vc:1.3,spread:40}],
 warn:[[20.4,'THE LAVA IS RISING!',0,300],[31.6,'HELP!',0,300]],
 lines:[[2.9,'id','Noodles on lava. Best kitchen ever.',2.3],[6.2,'id','Guests? At dinner time?',2],[11.4,'id','The kitchen is CLOSED!',2],[15.6,'id','Ha! They turn to dust.',2.1],[22.6,'id','That was not my cooking.',2.2],[26.2,'id','Too many guests!',1.8],[29,'id','Drum! Call everybody!',2]],
 shake:[[19.8,14],[20.6,12],[21.8,10],[23,8]],air:()=>({ember:.35}),
 back(t){for(let i=0;i<7;i++){const a=E(4.6+i*.25,5.2+i*.25,t)*(1-E(12,14,t));if(a>0){push();alpha(a);eyesIn(-1330+i*44+20*rand(i),-60-46*rand(i*3),1.2,'#ffb01e',i);pop()}}for(let i=0;i<3;i++){const x=-1360-i*170,k=E(32+i*.8,32.5+i*.8,t);if(k>0)flame(x,-6,40*k,70*k,i)}},
 mid(t){ventBlast(20.3,820,420);ventBlast(21.4,1010,330);ventBlast(22.4,760,300);if(t>27.6)for(let i=0;i<3;i++){const e=((t-27.6)*1.3+i/3)%1;dot(20,hutY()-40,40+260*e,null,'#ffe08a',5*(1-e))}},
 sfx:[[5,'eerie'],[19.8,'thunder'],[20.4,'fire'],[27.8,'drumfist'],[28.8,'drumfist'],[29.8,'drumfist'],[30.8,'drumfist'],[31.8,'drumfist'],[33,'fire']]})
// ---------- 2 ----------
LV.push({num:'2',title:'THE FIRST WALL',L:2,dur:36,pal:'peach',news:['jp','ph'],join:{jp:5.6,ph:5.8},
 cam:[[0,-90,-182,1.55],[3.4,-120,-182,1.5],[4.4,-760,-140,1.05],[7,-360,-182,1.3],[10,-330,-152,1.55],[14.6,-330,-182,1.4],[18,-380,-182,1.3],[27,-330,-192,1.2],[29.6,-430,-172,1.5],[36,-430,-192,1.35]],
 parts:{wall:12.4},cta:[20,'MORE FORTRESSES COMING','SUBSCRIBE & STAY COOL!'],
 crew:{id:[[-3,'hut',-110,0,2],[7.6,'hut',-60,'cheer'],[9.2,-220,0,0,3],[10.4,-300,0,'crate'],[15,'hut',-110,0,2]],jp:[[6.6,-330,0,0,2],[8.4,-360,0,'hammer'],[13.6,-330,0,'cheer'],[15.2,-330,-RH+8,0,2]],ph:[[6.9,-270,0,0,3],[8.6,-420,0,'hammer'],[13.4,-290,0,'cheer'],[16,-250,0,'crate'],[18,-320,0,'hammer']]},
 hide:(n,t)=>(n==='jp'||n==='ph')&&t<6.6,
 guns:[{k:'rifle',n:'id',x:-124,y:'0',d:-1,from:-9,to:7},{k:'rifle',n:'id',x:-124,y:'0',d:-1,from:16.4},{k:'rang',n:'jp',x:-398,y:-RH+2,d:-1,from:16.8}],
 horde:[{d:-1,wall:-172,from:-9,to:5.2,gap:.5,mix:[0,1,2],skin:'ash',top:104,far:1050,spread:70,rate:[[6,1]]},{d:-1,wall:-496,from:5,to:34,gap:.4,mix:[0,1,2,0,4],skin:'ash',top:0,far:1000,rate:[[17,1.4],[28,2]],kill:17,spread:110}],
 sweeps:[[5,-1200,-180,'flat',560],[13,-620,-380,'knock',900]],
 show:[[13.2,'BASALT WALL','rocks, logs, attitude',[-496,-170,150,170]]],
 warn:[[29.4,'THEY ARE EATING THE WALL!',0,300]],
 lines:[[3,'id','Off my roof!',1.6],[6.2,'ph','STRIIIIKE!',1.7],[8,'jp','You need a wall. A big one.',2.3],[14,'jp','Good stones. Free heating.',2.2],[17.6,'id','Now THAT is a kitchen door.',2.2],[26.2,'ph','The brutes are coming!',2],[31.6,'jp','Wood was a mistake.',2]],
 spots:{ph:t=>t<6.9?[bou2(t)-92,-70]:null},
 shake:[[5.2,10],[6.4,10],[13.3,14],[29.6,7],[30.8,8],[32,9],[33.2,11],[34.4,13]],air:()=>({ember:.2}),
 front(t){const x=bou2(t);if(t>3.6&&t<13){const y=t>12.2?-70-80*E(12.2,13,t):-70;rock(x,y,76,x/76,BASALT,4,.5);if(t<6.9){ball('jp',x-104,0,21,1,{run:1,mood:2});ball('ph',x-150,0,21,1,{run:1,mood:3});for(let i=0;i<6;i++){const e=(t*2.4+i/6)%1;puff(x-90-90*e,-12-30*e,30+50*e,i,.5*(1-e))}}}},
 mid(t){
  if(t>28.6)for(let i=0;i<4;i++){const u=mix(-1000-60*i,-540-46*(i%2)-60*floor(i/2),E(27.2,29.2,t)),s=max(0,sin(t*5.2+i*1.7));push(u,6+4*(i%2),.02,-1,1);c.scale(-1,1);push(0,0,-.12*s);zed(3,i,152,t<29.2?t*46:0,{coat:'rock'});pop();pop();if(t>29.4&&s>.97)sparkle(-496,-80,.08,8,'#ffb04a',1.3)}chips(31,-470,-90,8,['#c98a4e','#8d8494']);chips(33.4,-470,-70,10,['#c98a4e','#8d8494'])},
 sfx:[[4,'engine'],[5.4,'crash'],[12.6,'grind'],[13.4,'thud'],[29.6,'chop'],[31,'crash'],[33.4,'crash']]})
function bou2(t){return keyed([[3.4,-1700],[6.4,-250],[7,-232],[11.8,-232],[12.6,-398]],t,1)}
// ---------- 3 ----------
LV.push({num:'3',title:'MADE OF FIRE',L:3,dur:38,pal:'teal',news:['it','mx'],join:{it:6,mx:6.2},
 cam:[[0,-360,-172,1.5],[3.4,-420,-172,1.35],[5,-760,-150,1.1],[7.4,-250,-212,1.2],[10.6,-60,-262,1.3],[14.6,20,-262,1.75],[18.6,-200,-222,1.35],[21.6,-420,-162,1.6],[25.4,-420,-182,1.35],[31,-560,-170,1.1],[38,-700,-190,1]],
 build:{forge:10.6,gate:19},
 crew:{id:[[-3,'hut',-110,0,2],[8,'hut',-40,'cheer'],[14.4,'hut',-60,0]],jp:[[-3,-290,0,0,1],[8,-250,0,0,1],[13,'forge',220,'hammer'],[19.4,-280,0,'hammer'],[22,'gate',170,'cheer']],ph:[[-3,-250,0,'hammer',1],[12.6,'forge',250,'crate'],[20,'gate',190,'hammer'],[24,-486,-RH-7,0,2]],it:[[7,-190,0,0,3],[9,'hearth',60,0,2],[12,'forge',150,'hammer',2],[20.4,'forge',176,'hammer',2]],mx:[[7.4,-240,0,0,3],[9.4,'hearth',120,0],[12.4,'forge',90,'shovel'],[18,-250,0,'hammer'],[21,'gate',110,'pull',2],[25,'gate',150,'cheer']]},
 hide:(n,t)=>(n==='it'||n==='mx')&&t<7,
 guns:[{k:'rifle',n:'id',x:-124,y:'0',d:-1,from:16},{k:'rifle',n:'ph',x:-502,y:-RH-7,d:-1,from:25.4},{k:'rang',n:'jp',x:-452,y:-RH-7,d:-1,from:26.4}],
 horde:[{d:-1,wall:-496,from:-9,to:20.2,gap:.5,mix:[0,1,2,3],skin:['ash','ash','rock'],far:1000,rate:[[3,.8],[16,1.4]],kill:3,killTo:20,spread:120},{d:-1,wall:-560,from:19,to:37,gap:.4,mix:[0,1,2,3],skin:['ash','ash','rock'],top:96,far:1000,rate:[[26,2.2],[37,2.8]],kill:25.6,spread:110}],
 sweeps:[[5.4,-1300,-520,'knock',640],[19.6,-620,-330,'knock',900],[23.6,-640,-556,'flat']],
 show:[[11.8,'LAVA FORGE','free fuel, forever',[-150,-272,300,136]],[20.2,'IRON GATE','mind your fingers',[-540,-136,220,136]]],
 warn:[[32.6,'THE GROUND IS WALKING!',0,300]],
 lines:[[2.8,'jp','The wall is falling apart!',2],[5.8,'mx','ANDALE! Pizza delivery!',2],[8.6,'it','This oven melts iron.',2.1],[13.4,'it','Lava, hammer, magnifico!',2.2],[21.4,'mx','Gate goes... DOWN!',1.9],[24.8,'mx','Flat as a tortilla.',2.1],[33.6,'ph','Is that hill moving?',2.1],[35.8,'id','That hill has a face.',2]],
 spots:{mx:t=>t<7.4?[cart3(t)+8,-86]:null,it:t=>t<7?[cart3(t)-110,-70]:null},
 shake:[[3,7],[4.2,8],[11.6,10],[19.9,14],[23.6,18],[31,6],[32.2,8],[33.4,9],[34.6,11],[35.8,12]],air:()=>({ember:.35}),
 back(t){if(t>30){const x=mix(-2100,-1650,E(30,38,t));push(x,4);boulderback({walk:t*1.2,head:.2,mouth:.2});pop()}},
 mid(t){chips(6.35,-400,-70,26,['#8d8494','#5a5166','#c98a4e'],{v:420,w:40,stone:1});const x=cart3(t);if(t>4){const gone=0;if(t<60)cart(x-110+gone,1,{dist:x+gone,tilt:t<7?.02*sin(t*20):0,load:()=>{blob([-46,-44,-50,-86,-30,-112,30,-112,50,-86,46,-44],vert(-112,68,'#d9785a','#7a3a30'),K,3.6,.3);box(-20,-78,40,30,'#1a0a0e',K,2.8,12);flame(0,-50,30,26);line(24,-112,24,-138,K,13);line(24,-112,24,-138,'#8a4a3a',8);puff(24,-150-20*((t*1.2)%1),30,1,.5*(1-(t*1.2)%1));if(t<7)ball('it',-66,-44,20,1,{mood:3,gear:'chef'})}});if(t<60)mule(x+gone,8,1,t<7.4?'mx':0,{dist:x+gone})}
  if(t>13&&t<19){const q=(t*1.5)%1;if(q>.5&&q<.62)sparkle(34,-RH-58,.08,14,'#ffd24a',2)}
  if(t>=22.6&&t<25){const y=t<23.6?-220*E(22.6,23,t):mix(-220,0,sat((t-23.6)/.09));push(-586,y);for(let i=0;i<4;i++){box(-34+i*18,-150,12,150,hor(-34+i*18,12,'#a9b6cc','#5d6a86'),K,3,2);poly([-34+i*18,0,-22+i*18,0,-28+i*18,16],'#a9b6cc',K,2.4)}for(const v of [-120,-60])box(-42,v,84,11,'#e8842a',K,2.8,2);pop();if(t>23.6&&t<24.1)shock(-586,0,t-23.6,220,'#ffe0a0')}},
 sfx:[[4.6,'engine'],[10.7,'grind'],[13.2,'hammer'],[14.4,'hammer'],[15.6,'hammer'],[16.8,'hammer'],[19.1,'grind'],[23.6,'crash'],[31,'thud'],[33.4,'thud'],[35.8,'thud']]})
function cart3(t){return keyed([[4,-2000],[6.8,-262],[7.2,-250],[13.6,-250],[17.6,440],[60,440]],t,1)}
// ---------- 4 ----------
const RAM=[8.6,11.2,13.8],bbX=t=>{const b=RAM.reduce((s,h)=>{const q=t-h;return s+(q>-.7&&q<0?-70*sin((q+.7)/.7*PI*.5)*0+70*E(-.25,0,q)-90*E(-.7,-.3,q)*(1-E(-.25,0,q)):q>=0&&q<1?70*(1-E(0,.8,q)):0)},0);return mix(-1650,-1010,E(2.6,7.4,t))+(t<27.7?b:0)+(t>28&&t<31.7?8*sin(t*46)*E(28,31,t):0)}
LV.push({num:'4',title:'BOULDERBACK',L:4,dur:43,pal:'blaze',news:['us','tr'],join:{us:10.2,tr:10.6},
 boss:{name:'BOULDERBACK',hp:[[3.4,1],[27.7,1],[28.6,.7],[31.6,.5],[32,.2],[35.2,0]]},
 cam:[[0,-700,-190,1.15],[3.4,-1080,-190,1.15],[7.6,-820,-190,1.2],[9.6,-640,-200,1.25],[10.4,-300,-330,.95],[13,-560,-230,1.15],[16.6,-60,-330,1.2],[19.4,-520,-270,1.0],[23.4,-760,-230,1.25],[26,-420,-330,1.0],[28,-960,-260,1.35],[31.4,-960,-260,1.35],[32.4,-500,-640,.7],[34.4,420,-330,.72],[36.2,640,-60,.85],[43,120,-220,.85]],
 build:{armory:16.2},lava:t=>300-54*E(35.4,39,t),erupt:t=>.35+.5*E(35,36,t)*(1-E(38,40,t)),
 twist:t=>({C:{rot:-.03*E(8.6,8.8,t)*0+.05*RAM.reduce((s,h)=>s+(t>h&&t<h+.9?sin((t-h)*14)*exp(-4*(t-h)):0),0)+.018*E(8.6,8.7,t)+.014*E(11.2,11.3,t)-.032*E(22,24,t),px:110}}),
 crew:{id:[[-3,'hut',-110,0,1],[15,'hut',-30,0,1],[32,'hut',-50,'cheer']],jp:[[-3,'gate',150,0,1],[8.7,'gate',190,'push',1],[16,-250,0,'hammer'],[32,-240,0,'cheer']],ph:[[-3,'gate',110,'push',1],[16,'gate',150,'hammer'],[32,'gate',150,'cheer']],mx:[[-3,'gate',180,'push',1],[16,-200,0,'crate'],[33,-200,0,'cheer']],it:[[-3,'forge',170,'hammer'],[24.6,'forge',200,0,2],[32,'forge',150,'cheer']],us:[[11.6,'hut',-60,'cheer'],[13.6,'hut',30,0,2],[17.4,'armory',240,'crate'],[20,'hut',10,'crate',2,'crate'],[24,'hut',-40,0,2],[32,'hut',20,'cheer']],tr:[[12,'hut',60,'cheer'],[13.8,'hut',90,0,2]]},
 hide:(n,t)=>(n==='us'&&t<11.6)||(n==='tr'&&t<12),
 guns:[{k:'rifle',n:'id',x:-124,y:'0',d:-1,to:14.6},{k:'gb',n:'tr',x:-96,y:'0',d:-1,from:18.6}],
 bossShots:[[4.6,14,.6,['rifle']],[19.2,24.4,1.1,['gb']]],aim:t=>[bbX(t)+20,-170,130],
 horde:[],
 show:[[17.4,'ARMORY','a cannon with opinions',[-150,-408,300,136]]],
 warn:[[8.7,'IT IS AT THE GATE!',0,300],[31.7,'LIFT OFF!',1,300],[38.6,'THE SPLASH RAISED THE LAVA!',0,300]],
 lines:[[3.8,'id','A tortoise. With a volcano.',2.1],[9.6,'mx','HOLD THE GATE!',1.7],[12.2,'us','Hello from up here!',1.8],[14.6,'tr','Teşekkürler for the ride!',1.8],[20.8,'us','It just bounces off!',2],[23.4,'tr','Its back is a volcano...',1.9],[25.4,'tr','...so put a LID on it.',1.9],[29.2,'jp','Why is it whistling?',2],[33.4,'us','Turtle has left the building!',2.2],[36.4,'it','Splash! Bellissimo!',1.8],[40.6,'id','Uh... closer than before.',2.2]],
 spots:{us:t=>t<11.6?fly4(t,10.1,-60):null,tr:t=>t<12?fly4(t,10.5,60):null},
 shake:[[4,6],[5.4,8],[6.8,9],[8.6,20],[11.2,20],[13.8,22],[17,8],[26.9,12],[27.7,14],[30,10],[31,14],[31.65,30],[35.2,26],[38.8,8]],air:()=>({ember:.6}),
 mid(t){const x=bbX(t),q=t-31.65;if(t<31.65){const near=RAM.reduce((m,h)=>max(m,1-abs(t-h)/.5),0),sw=E(27.8,31.4,t);push(x,6);c.scale(1+.13*sw+.02*sin(t*40)*sw,1+.17*sw+.02*cos(t*37)*sw);boulderback({walk:t<7.6?t*1.6:0,head:max(0,near),mouth:.2+.7*max(0,near)+.4*sw,blow:t>27.7?0:.4,nod:t>28?-.25*sw:0});pop();if(t>27.7){rock(x+12*1.1,-268-46*sw,44,.3,BASALT,8,0);for(let i=0;i<8;i++){const e=(t*3+i/8)%1,d=i%2?1:-1;puff(x+d*(60+160*e),-250-40*sw-30*e,26+50*e,i,.8*sw*(1-e))}lite(x,-160,260*sw,'#ff6a1e',.8)}}
  else if(q<3.7){const X=x+430*q,Y=-980*q+290*q*q;push(X,Y-110,q*1.9);c.translate(0,110);boulderback({mouth:1,head:.8,blow:1});pop();const fx=X,fy=Y;for(let i=1;i<14;i++){const e=max(0,q-i*.05),a=x+430*e,b=-980*e+290*e*e;puff(a,b+60,70+26*i,i,.7*(1-i/14));if(i<6)lite(a,b+60,150-14*i,'#ff8a2a',.9)}}
  if(t>=31.65&&t<32.5)boom(x,-30,t-31.65,190,5)
  if(t>26.9&&t<27.72){const u=(t-26.9)/.8,X=mix(-120,x+12,u),Y=mix(hutY()-60,-268,u)-190*4*u*(1-u);rock(X,Y,44,u*8,BASALT,8,0)}else if(t>25.4&&t<=26.9)rock(-66,hutY()-46,34,0,BASALT,8,0)
  for(const h of RAM){chips(h,-545,-90,10,['#c9a486','#7d5a50','#a9b6cc'],{v:300});if(t>=h&&t<h+.5)shock(-560,-90,t-h,240,'#ffe0a0')}
  for(const [n,s,x1] of [['us',10.1,-60],['tr',10.5,60]])if(t>s&&t<s+1.5){const p=fly4(t,s,x1);push(p[0],p[1]-20,t*9);ball(n,0,20,21,1,{mood:3,air:31});pop();for(let i=1;i<8;i++){const b=fly4(t-i*.04,s,x1);puff(b[0],b[1]-20,34-3*i,i,.5*(1-i/8))}}
  if(t>9.4&&t<11.4){push(-1720,0);dot(-34,-20,22,'#7a4e2c',K,3.6);push(0,-54,-.7);box(-44,-26,120,52,hor(-44,120,'#5d6a86','#2f3a54'),K,4,9);box(66,-31,16,62,gold,K,3.6,3);pop();pop();for(const s of [10.1,10.5])if(t>s&&t<s+.5)boom(-1660,-120,t-s,60,s*7)}},
 under(t){lavaSplash(35.35,800,2.4);lavaSplash(35.5,700,1.6);lavaSplash(35.6,930,1.8)},
 sfx:[[3.2,'roar'],[8.6,'crash'],[10.1,'boom'],[10.5,'boom'],[11.2,'crash'],[13.8,'crash'],[26.9,'boom'],[27.7,'thud'],[28.4,'whistle'],[31.65,'mega'],[35.35,'splash'],[35.5,'fire']]})
function fly4(t,s,x1){const u=sat((t-s)/1.5);return[mix(-1660,x1,u),mix(-120,-2*RH-8,u)-430*4*u*(1-u)]}
// ---------- 5 ----------
LV.push({num:'5',title:'COOL IT DOWN',L:5,dur:40,pal:'frost',news:['se','ca'],join:{se:8.4,ca:8.6},
 cam:[[0,60,-260,1.1],[3.6,470,-100,1.25],[6.6,300,-170,1.1],[8,-420,-190,1.0],[10.8,240,-190,1.05],[14,440,-190,1.25],[18.4,440,-220,1.25],[21.4,620,-140,1.35],[26,560,-170,1.15],[30,0,-250,.9],[35,-420,-190,1.05],[40,0,-300,.8]],
 build:{pump:11.4,ice:15},lava:()=>246,
 crew:{id:[[-3,'hut',60,0,1],[12,'hut',40,'cheer'],[30,'hut',0,'cheer']],jp:[[-3,'hearth',240,0,1],[12,230,0,'hammer'],[18,'pump',60,'crank']],ph:[[-3,'gate',150,'crate'],[13,280,0,'crate'],[19,'pump',150,'wrench']],mx:[[-3,'armory',200,'crate'],[30,'armory',200,'cheer']],it:[[-3,'forge',176,'hammer'],[31,'forge',150,'cheer']],se:[[9.8,240,0,0,3],[12.4,300,0,'hammer'],[16.4,'ice',80,'ice'],[19,'ice',160,0,2]],ca:[[10,190,0,0,3],[12.8,340,0,'hammer'],[16.8,'ice',160,'ice'],[19.2,'hut',90,0,2]]},
 hide:(n,t)=>(n==='se'||n==='ca')&&t<9.8,
 guns:[{k:'mg',n:'us',x:-572,y:-RH-7,d:-1,ledge:1},{k:'gb',n:'tr',x:-96,y:'0',d:-1},{k:'rifle',n:'us',x:0,y:0,d:1,from:99},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1,from:20},{k:'ca',n:'ca',x:104,y:'0',d:1,both:1,from:24}],
 horde:[{d:1,path:[[ISL1+14,340],[ISL1-22,0],[172,0]],from:-3,to:6.4,gap:.42,mix:[0,1,2],skin:'lava',vc:1.5,spread:140},{d:1,path:[[ISL1+14,340],[ISL1-22,0],[580,0],[580,-100]],from:10,to:38,gap:.4,mix:[0,1,2,3],skin:'lava',vc:1.5,rate:[[20.8,1.6],[38,2.6]],kill:20.8,by:['ca'],spread:44},{d:-1,wall:-560,from:-6,to:38,gap:.6,mix:[0,1,2,3],skin:['ash','lava'],top:90,far:1000,rate:[[3,1.4],[24.6,1.6],[38,2.4]],by:['mg','gb','ca'],spread:100}],
 sweeps:[[10.6,170,660,'knock',800],[12,170,560,'knock',900]],
 bossShots:[[3,8,.34,['gb','mg']]],aim:t=>[500,-60,150],
 show:[[12.4,'PUMP HOUSE','very, very cold water',[320,-136,240,136]],[20.4,'ICE CANNON','lava in, statue out',[540,-240,140,120]]],
 warn:[[3.2,'THEY CAME OUT OF THE LAVA!',0,300]],
 lines:[[5,'tr','The bullets just MELT!',2],[8.4,'se','ICE DELIVERY!',1.7],[10.4,'ca','Who ordered winter?',2],[16.4,'se','Water. Ice. Pressure.',2.1],[21.6,'se','Chill.',1.4],[24.4,'us','He is a statue!',1.8],[27.4,'ca','Sorry! Sorry! Sorry!',2],[33.4,'it','The forge is jealous.',2],[36.8,'id','First cold drink in years.',2.3]],
 spots:{se:t=>t<9.8?[tr5(t)-50,-110]:null,ca:t=>t<10?[tr5(t)+60,-80]:null},
 shake:[[3.2,8],[8.6,6],[10.8,12],[12.4,8],[16,8],[20.6,5]],air:t=>({ember:.5*(1-E(20,26,t))}),
 front(t){const x=tr5(t);if(t>6&&t<30){const gone=1500*E(17,20,t);truck(x-gone,8,{dist:x-gone,d:1,c0:'#f2f8ff',c1:'#7fb8dc',tilt:t>9.6&&t<10?-.05:0,n:t<10?'ca':0,load:()=>{for(let j=0;j<2;j++)for(let i=0;i<4-j;i++)if(t<11+j*2+i*.7||t<10)box(-100+i*31+j*15,-66-j*31,30,31,grad(-100+i*31,-66-j*31,30,31,'#f4feff','#9fe0fa','#5fa8dc'),K,2.8,4);steam(-40,-90,90,4,.6,90);if(t<9.8)ball('se',-44,-98,20,1,{mood:3})}})}},
 mid(t){if(t>20.4)steam(620,LAV-10,300,7,.5*E(20.4,22,t),300)},
 sfx:[[3,'fire'],[6.6,'engine'],[10.8,'crash'],[11.5,'grind'],[15.1,'grind'],[20.6,'steam'],[24,'steam'],[30,'steam']]})
function tr5(t){return keyed([[6,-2100],[9.6,190],[10,210],[60,210]],t,1)}
