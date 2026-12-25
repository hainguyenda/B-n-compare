// ===================== The story =====================
const LV=[],JOIN={vn:1,th:2,id:2,us:3,gb:3,jp:4,de:4,br:5,mx:5,it:6,fr:6,kr:7,eg:7,tr:8,ng:8,ph:9,co:9,ca:10,au:10,in:11,sa:11,za:12,ar:12,pl:13,se:13}
// everyday jobs: room, x in the room, tool
const JOBS=[['gate',60,'crate'],['gate',230,'barrel'],['armory',76,'wrench'],['armory',236,'crate'],['shop',210,'saw'],['shop',80,'log'],['kitchen',122,'pot'],['kitchen',214,'tray'],['radio',90,'phone'],['radio',236,'wrench'],['battery',70,'crate'],['battery',216,'wrench'],['dock',60,'crate'],['dock',180,'rope'],['bunk',60,'lantern'],['bunk',170,'log'],['cellar',56,'barrel'],['cellar',150,'barrel'],['pump',54,'crank'],['pump',150,'wrench'],['bunk2',60,'lantern'],['bunk2',170,'crate'],['tank',60,'bucket'],['tank',200,'wrench'],['garage',66,'hammer'],['garage',160,'wrench'],['clinic',60,'tray'],['clinic',150,'bucket'],['lift',90,'crank'],['lift',170,'wrench'],['green',60,'bucket'],['green',170,'crate']]
const HOME={it:['kitchen'],us:['armory'],jp:['shop'],de:['shop'],kr:['radio'],gb:['gate'],fr:['cellar','green'],mx:['dock','garage'],br:['dock','bunk2'],au:['clinic'],ca:['lift'],pl:['pump'],se:['tank'],in:['battery'],sa:['radio'],co:['cellar','green'],ph:['clinic']}
// ---------- Props of single scenes ----------
function pile(x,y,n,o={}){ // zombies standing on each other's shoulders; n rows built; o.fall seconds since it was hit
 let k=0;const R=[5,4,3,2,1],hh=52;for(let r=0;r<R.length;r++)for(let i=0;i<R[r];i++,k++){const a=sat((n-r-i/R[r])*1.2);if(a<=0)continue;let X=x+(i-(R[r]-1)/2)*54+6*sin(T*3+k)*(r+1)*.5,Y=y-r*hh-(1-a)*0
  if(o.fall>0){const q=max(0,o.fall-.05*(R.length-r)),v=(170+90*rand(k))*(1+r*.35);X+=-v*q;Y=min(4,Y-(120+60*rand(k*3)+r*30)*q+560*q*q);push(X,Y,Y<4?-q*5*(1+rand(k)):-1.5,1,1);alpha(1-E(1.5,2,o.fall));zed(k%3,k,112,0,{still:1});pop();continue}
  push(X,Y+(1-a)*60,.05*sin(T*4+k)*(1+r*.4),-1,1);if(r===R.length-1&&a>=1)zed(1,k,112,T*70,{climb:1});else zed(k%3,k,112,0,{still:1,shake:1});pop()}
}
function chopper(x,d,i,o={}){push(x,o.y??6+4*(i%2),0,d,1);const s=max(0,sin(T*5.4+i*1.9));push(0,0,-.16*s);zed(7,i,136,0,{chop:0});pop();pop();if(s>.96)sparkle(x-d*56,-52,.1,6,'#ffe0a0');if(o.chips!==0)for(let j=0;j<3;j++){const e=((T*5.4+i*1.9)/TAU+j*.05)%1;if(e<.5)dot(x-d*(56-50*e),-50-60*e+160*e*e,3.6,'#e0b070',K,1.2)}}
const flareUp=(t0,x,y0,y1,co='#ff5a3a')=>{const q=(T-t0)/1.3;if(q<0)return;if(q<1){const y=mix(y0,y1,E(0,1,q)**.8);for(let i=1;i<16;i++)dot(x+5*sin(i*2+T*9),y+i*15,6-i*.34,i%2?'#ffd24a':'#ff7a3a');lite(x,y,70,co,1);dot(x,y,8,'#fff',co,3)}
 else{const e=T-t0-1.3;if(e<4.5){const f=1-e/4.5,r=230*(1-exp(-3*e));lite(x,y1,r*2.4,co,.75*f);for(let i=0;i<54;i++){const a=i*TAU/54,z=r*(.55+.45*rand(i));dot(x+cos(a)*z,y1+sin(a)*z+42*e*e,5*f,i%2?co:'#fff')}}}}
const ropeTo=(x,y,u,v,s=0,w=5)=>{wire(x,y,u,v,s,K,w+3);wire(x,y,u,v,s,'#d9b06a',w-1)}
const forest=(xs,o={})=>{for(const [i,x] of xs.entries()){const h=250+110*rand(i*7+x);pine(x,2+(i%3)*3,h,i,SKY[pal].f)}}
const eyesIn=(x,y,s=1,col='#d9ff6a',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
const SIL=createCanvas(1920,1080)
function silhouette(col,fn,a=1){const o=c,m=c.getTransform(),x=SIL.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,1920,1080);c=x;init();const k=1920/o.canvas.width;x.setTransform(m.a*k,m.b*k,m.c*k,m.d*k,m.e*k,m.f*k);fn();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.globalAlpha=1;x.fillStyle=col;x.fillRect(0,0,1920,1080);c=o;c.save();c.setTransform(1/k,0,0,1/k,0,0);c.globalAlpha=a;c.drawImage(SIL,0,0);c.restore()}
const swingA=(hits,amp=1.15)=>{ // angle of a swinging log that is back at its low point exactly on every hit
 let a=.0;for(const h of hits){const q=T-h;if(q>-1.5&&q<1.5)a=q<0?amp*sin((q+1.5)/1.5*PI)*(q>-1.5?1:0):-.32*amp*sin(q/1.5*PI)}return a}
// ---------- 0 · Opening: three real moments of the film ----------
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'red',cam:[[0,0,0,1]],hook:[
 [9,19.35,2,{cam:q=>[900-10*q,-330,1.42+.05*q],badge:['THE FLOOR IS GOING!',960,130,.5]}],
 [11,27.15,2,{cam:q=>[430+20*q,-960,1.0+.03*q],badge:['WHO GAVE THEM A BLIMP?!',960,950,.1]}],
 [1,26,2.05,{sil:'#ffd76a',horde:1,cam:q=>[0,-292,1.12+.04*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,34,2,{sil:'#3fefff',cam:q=>[-300,-525,.76+.02*q],title:'LEVEL 10 ?',ask:[1190,640]}],
 [14,4,2.3,{sil:'#ff9a2e',cam:q=>[90,-560,.7-.02*q],title:'LEVEL 14 ?',ask:[960,640]}],
 [15,10,1.95,{sil:'#201018',cam:q=>[90,-460,.7],title:'LEVEL MAX ?',eyes:(q,op)=>hookEye(960,450,150+16*q,op,['#f4ffd0','#8dff5a','#1f7a2a'],0,[.16*sin(q*3.4),.2])}]],
 sfx:[[0,'roar'],[.55,'crash'],[2,'whoosh'],[2.2,'screech'],[4,'thud'],[4.3,'drumfist'],[6.05,'thud'],[6.35,'drumfist'],[8.05,'thud'],[8.35,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'THE LOOKOUT',L:1,dur:37,pal:'dusk',news:['vn'],
 cam:[[0,10,-330,2.05],[5.4,20,-330,2.05],[8.4,-300,-210,1.4],[11.2,40,-220,1.5],[17,-10,-190,1.5],[22.8,-90,-190,1.42],[29,-90,-230,1.6],[31.6,0,-400,1.15],[37,0,-470,.98]],
 lad:t=>280*E(14.6,16.2,t),
 crew:{vn:[[-3,'hut',-30,'tea',3],[5.9,'hut',-120,'scope'],[9.8,'hut',-120,0,1],[10.4,'hut',118,0,1],[14.4,'hut',10,'pull',2],[16.4,'hut',-110,0,2],[29.4,'hut',-60,0,1],[30.8,'hut',60,'torch',1]]},
 guns:[{k:'rifle',n:'vn',x:138,y:'0',d:1,from:11.3,to:14.3},{k:'rifle',n:'vn',x:-138,y:'0',d:-1,from:17.2,to:29.2}],
 horde:[{d:-1,wall:-134,from:5.4,to:35,gap:.62,mix:[0,1,2],top:150,far:700,rate:[[17,1.15],[29,1.3]],kill:17.4,killTo:29,spread:60},{d:1,wall:134,cliff:RAV0+8,from:-1.5,to:34,gap:1.1,mix:[0,1,2],top:150,vc:1.25,rate:[[11,1.2],[14.6,1.2]],kill:11.6,killTo:14.6,spread:50}],
 warn:[[23.8,'THEY ARE STACKING UP!'],[32.2,'S.O.S.!']],
 lines:[[3.1,'vn','Quiet evening. Good tea.',2.3],[6.3,'vn','Hm? Who is out there?',2.2],[11.6,'vn','Stop right there!',2],[14.7,'vn','No ladder for you!',2.1],[19.2,'vn','Ha! Nobody climbs this.',2.4],[25.6,'vn','That is cheating!',2.2],[30.9,'vn','HELP! ANYBODY!',1.8]],
 shake:[[29,5],[30.4,7]],air:t=>({fly:.9,leaf:.3}),
 back(t){forest([-1300,-1180,-1040,-930,-800,-700]);for(let i=0;i<9;i++){const a=E(5+i*.25,5.6+i*.25,t)*(1-E(12,14,t));if(a>0){push();alpha(a);eyesIn(-1010+i*44+20*rand(i),-60-46*rand(i*3),1.2,'#d9ff6a',i);pop()}}
  for(let i=0;i<9;i++){const q=(t-5-i*.08)/3.4;if(q>0&&q<1){const x=-900+i*34+500*q,y=-260-i*14-420*q;const w=9*sin(t*17+i);curve([x-15,y-w,x-6,y-3,x,y,x+6,y-3,x+15,y-w],'#1a1024',4)}}},
 mid(t){const n=5*E(23,30,t);if(n>0)pile(-262,6,n);flareUp(32,70,-420,-860);if(t>29.6){const q=E(29.6,30.4,t);push(-172,-282+70*(1-q));for(const d of [0,26]){line(-10+d,20,-4+d,-6,K,13);line(-10+d,20,-4+d,-6,'#8aa85a',8);for(let i=0;i<3;i++)line(-8+d+i*5,-6,-6+d+i*6,-16,K,7),line(-8+d+i*5,-6,-6+d+i*6,-16,'#8aa85a',3.6)}pop()}},
 beacons:i=>.55+.45*E(33.6+i*.3,34+i*.3,T),lights:1,sfx:[[5,'eerie'],[14.7,'grind'],[32,'rocket'],[33.3,'boom']]})
// ---------- 2 ----------
LV.push({num:'2',title:'BAMBOO TEETH',L:2,dur:36,pal:'night',news:['th','id'],join:{th:6.1,id:7.6},
 cam:[[0,-120,-250,1.6],[4,-120,-250,1.55],[5.8,-60,-260,1.3],[8.4,-40,-250,1.45],[12.2,0,-170,1.6],[16.4,0,-190,1.4],[26,0,-190,1.3],[28.6,0,-110,1.75],[36,0,-130,1.55]],
 parts:{collar:12.8},qr:[16.6,28.3],
 crew:{vn:[[-3,'hut',-108,'hammer',2],[7,'hut',-60,'cheer'],[9.4,'hut',-30,0,3],[10.6,'hut',-40,'rope'],[14,'hut',-120,0,2]],th:[[6.3,'hut',-96,'cheer'],[8.8,'hut',40,'plank'],[12.6,'hut',60,'hammer'],[16,'hut',90,0,2]],id:[[7.7,'hut',60,'cheer'],[9.6,'hut',110,'plank'],[12.4,'hut',110,'hammer'],[14.2,'hut',120,0,2]]},
 hide:(n,t)=>(n==='th'&&t<6.3)||(n==='id'&&t<7.7),
 guns:[{k:'rifle',n:'vn',x:-142,y:'0',d:-1,from:14.6},{k:'rifle',n:'id',x:142,y:'0',d:1,from:15},{k:'rang',n:'th',x:100,y:'0',d:1,from:17}],
 horde:[{d:-1,wall:-134,from:-9,to:33,gap:.55,mix:[0,1,2,0,4],top:104,far:760,rate:[[14,1.5],[27,1.6]],kill:14.8,spread:90},{d:1,wall:134,cliff:RAV0+8,from:-12,to:32,gap:.8,mix:[0,1,2],top:104,vc:1.3,rate:[[14,1.4],[27,1.6]],kill:15.2,spread:60}],
 sweeps:[[6.3,-520,-130,'knock',900],[13.3,-190,190,'knock',0,-400,-20],[20.4,-190,190,'knock',0,-400,-20],[24.6,-190,190,'knock',0,-400,-20]],
 show:[[13.1,'BAMBOO SPIKES','nobody climbs past these',[-176,-166,352,70]]],
 warn:[[28.4,'THEY ARE CHOPPING THE LEGS!']],
 lines:[[3.1,'vn','Off my porch! Off!',2.2],[6.7,'th','Sorry we are late!',2],[9.1,'id','You need bamboo. Lots.',2.3],[14.2,'id','Climb THAT.',1.9],[17.6,'vn','They slide right off!',2.2],[29.6,'th','Why is the floor moving?',2.3],[32.4,'vn','The legs. THE LEGS!',2.4]],
 shake:[[6.2,14],[12.9,9],[28.6,6],[30,7],[31.4,8],[32.8,10],[34.2,12]],air:t=>({fly:.8}),
 twist:t=>({A:{rot:-.012*sin(t*3)*E(28,30,t)-.05*E(33.4,35.6,t),px:-130}}),
 back(){forest([-1250,-1120,-960,-840])},
 mid(t){if(t<8.4)pile(-262,6,5,{fall:t-6.2});
  if(t<6.3&&t>3.6){const q=E(3.6,6.3,t),a=mix(-1.25,.42,q),L0=760,X=-100-sin(a)*L0*-1,ax=-420,ay=-1010,x=ax-sin(a)*L0*-1*-1,y=ay+cos(a)*L0;ropeTo(ax,ay,x,y-30,0,5);push(x,y,a*.5);box(-120,-24,250,13,'#e8c878',K,2.8,5);for(let i=0;i<7;i++)line(-104+i*36,-24,-104+i*36,-11,'#7a5a2a',2.4);ball('th',0,0,21,-1,{mood:2,gear:'band'});pop()}
  if(t>4.6&&t<7.7){const q=E(4.6,7.6,t),x=mix(760,60,q),y=mix(-760,-280,q)-40*sin(q*PI);ropeTo(900,-820,-20,-470,40,5);push(x,y);line(0,-40,0,-64,K,5);ball('id',0,0,21,-1,{mood:3,air:0});pop();box(x-30,y-70,60,8,'#8b97b0',K,2.4,3)}
  if(t>27.2)for(let i=0;i<6;i++){const d=i%2?1:-1,x0=d*(520+i*60),x1=d*(196+26*floor(i/2)),u=E(26.6,28.6,t);if(u<1){push(mix(x0,x1,u),6,0,d,1);zed(7,i,136,t*60);pop()}else chopper(x1,d,i)}},
 sfx:[[3.8,'whoosh'],[6.2,'crash'],[12.8,'thud'],[28.4,'chop'],[33.4,'creak']]})
// ---------- 3 ----------
LV.push({num:'3',title:'STONE FEET',L:3,dur:37,pal:'mist',news:['us','gb'],join:{us:5.4,gb:5.6},
 cam:[[0,0,-140,1.6],[3,-60,-140,1.5],[4.4,-420,-150,1.25],[7,-240,-150,1.35],[10,0,-150,1.45],[15,0,-190,1.35],[19.4,60,-210,1.45],[24,0,-220,1.25],[29,-300,-220,1.12],[37,-560,-240,1.05]],
 build:{gate:10.6,armory:16.6},metres:()=>8,
 twist:t=>({A:{rot:(-.05-.012*sin(t*4))*(1-E(10.6,11.6,t)),px:-130}}),
 crew:{vn:[[-3,'hut',-60,0,1],[11.8,'hut',-110,'cheer']],th:[[-3,'hut',30,0,1],[11.8,'hut',0,'cheer'],[14,'hut',40,0]],id:[[-3,'hut',90,0,1],[11.8,'hut',60,'cheer']],gb:[[6.6,-300,0,'crate'],[8.4,-196,0,'hammer'],[10.4,-196,0,'cheer'],[12.4,-300,0,0],[13.6,-206,0,'crate'],[15,'gate',230,'crate',0,'crate'],[23,'gate',70,'hammer']],us:[[6.6,-250,0,0,2],[14.8,'gate',120,'crate',2,'crate'],[17.6,'armory',150,'crate',2,'crate'],[19.4,'armory',262,0,2]]},
 hide:(n,t)=>(n==='us'||n==='gb')&&t<6.6,
 guns:[{k:'rifle',n:'us',x:-236,y:0,d:-1,from:7,to:14.7},{k:'rifle',n:'vn',x:-142,y:'0',d:-1,from:14},{k:'rifle',n:'id',x:142,y:'0',d:1,from:14.4},{k:'mg',n:'us',x:196,y:-RH-7,d:1,ledge:1,from:20.4},{k:'rang',n:'th',x:-100,y:'0',d:-1,from:17}],
 horde:[{d:-1,wall:-330,from:4,to:14.6,gap:.6,mix:[0,1,2],far:700,rate:[[7,1.5],[14,1.5]],kill:7.6,killTo:14.6,hold:1,spread:80},{d:-1,wall:-152,from:12,to:35,gap:.42,mix:[0,1,2,7,3],top:118,far:900,rate:[[17,1.6],[28,2.4]],kill:17,spread:90},{d:1,wall:152,cliff:RAV0+8,from:-10,to:33,gap:.62,mix:[0,1,2],top:118,vc:1.4,rate:[[14,1.2],[21,3.2],[34,3.2]],kill:15,spread:50}],
 show:[[11.4,'STONE BASE','chop this, zombies',[-150,-136,300,136]],[17.8,'THE NEST','drums, poles, a bamboo piano',[-150,-272,300,136]]],
 warn:[[31,'WHO EATS A FOREST?']],
 lines:[[2.9,'vn','We are going to fall!',2],[5.6,'us','DELIVERY!',1.8],[8,'gb','Wood? You need stone.',2.2],[12.8,'gb','There. Solid.',1.8],[20.8,'us','My kind of window.',2.2],[26,'vn','They broke their axes!',2.3],[32,'th','The trees are falling...',2.4],[34.6,'gb','What is THAT?',2]],
 shake:[[5.2,14],[10.7,12],[17.6,9],[29.4,6],[30.6,7],[31.8,9],[33,11],[34.2,13],[35.4,15]],air:t=>({}),
 back(t){forest([-1500,-1400,-1180,-1060,-940].filter((x,i)=>t<29));if(t>=29)[-1500,-1400,-1180,-1060,-940].forEach((x,i)=>{const q=max(0,t-29.2-i*1.2);push(x,6,1.5*min(1,q*1.1)**2);pine(0,0,300+40*i,i,SKY[pal].f);pop();if(q>.8&&q<1.7)for(let j=0;j<8;j++)puff(x+j*36,-10,40+60*(q-.8),j,.6*(1.7-q))});if(t>31){const x=mix(-1750,-1120,E(31,37,t));silhouette('#2f5a50',()=>{push(x,10,0,1.02);timberjaw({jaw:.4+.4*sin(t*9)});pop()},.94);lite(x+82,-240,60,'#ff9a1e',.9);lite(x+114,-246,50,'#ff9a1e',.9)}},
 mid(t){for(let i=0;i<6;i++){const d=i%2?1:-1,x=d*(196+26*floor(i/2)),k=d<0?5.2+.1*i:10.9;if(t<k)chopper(x,d,i);else if(t<k+1.5){push(x,6,0,d,1);fall('knock',t-k,136,e=>zed(7,i,136,0,e),i);pop()}}},
 front(t){const x=-1500+1180*E(3,6,t);if(t>2.6&&t<30){const gone=E(26,29,t);truck(x-900*gone,8,{dist:x-900*gone,d:1,tilt:t>5&&t<5.5?-.06:0,n:t<6.6?'us':0,load:()=>{for(let j=0;j<3;j++)for(let i=0;i<4-j;i++)if(t<8+j*1.6||t<6)box(-98+i*30+j*14,-60-j*24,28,23,i%2?'#9aa0b0':'#7f8598',K,2.6,3);if(t<6.6)ball('gb',-10,-38,17,1,{mood:3})}});if(t<6.4)for(let i=0;i<7;i++){const e=(t*2.4+i/7)%1;puff(x-110-80*e,-10-30*e,26+50*e,i,.6*(1-e))}}},
 sfx:[[3,'engine'],[5.2,'crash'],[8.6,'hammer2'],[10.6,'grind'],[29.6,'crash'],[31.8,'crash'],[34.2,'crash'],[35,'roar']]})
// ---------- 4 ----------
const BITES=[6.4,9.4,12.4],SWINGS=[23.2,26.2,29.2,34.4]
LV.push({num:'4',title:'TIMBERJAW',L:4,dur:45,pal:'sunset',news:['jp','de'],join:{jp:12.6,de:12.8},
 boss:{name:'TIMBERJAW',hp:[[3.4,1],[23,1],[23.6,.78],[26.2,.78],[26.8,.52],[29.2,.52],[29.8,.3],[34.4,.3],[35,0]]},
 cam:[[0,-200,-170,1.35],[3,-420,-170,1.35],[6.2,-250,-170,1.6],[10.6,-120,-260,1.3],[13.4,-60,-330,1.25],[16,-150,-150,1.55],[19,-60,-270,1.25],[21.6,-230,-230,1.4],[31,-260,-210,1.4],[34.2,-200,-240,1.3],[35.6,160,-420,.85],[38.2,260,-200,.9],[40.4,60,-360,1.1],[45,260,-330,.95]],
 build:{shop:18.4},
 twist:t=>{let r=0;for(const b of BITES)r-=.034*E(b,b+.35,t);return{A:{rot:r*(1-E(15.8,18,t))+.006*sin(t*13)*(t>6&&t<18?1:0),px:-150}}},
 crew:{us:[[-3,'armory',30,0,1],[7,'armory',40,0,1],[35,'armory',60,'cheer']],vn:[[-3,'hut',-40,0,1],[19.8,'hut',-60,0,2],[36,'hut',-40,'cheer']],th:[[-3,'hut',40,0,1],[36,'hut',30,'cheer']],gb:[[-3,'gate',150,0,1],[19.6,'gate',60,'hammer'],[36,'gate',120,'cheer']],id:[[-3,'armory',100,0,1],[20,'armory',80,'crate'],[36,'armory',110,'cheer']],jp:[[12.8,'hut',90,'cheer'],[14.4,'hut',-90,'rope'],[20.6,'shop',44,'pull',2],[36,'shop',60,'cheer']],de:[[12.8,'hut',120,0,2],[13.4,'gate',40,'wrench'],[15.6,'gate',26,'crank',2],[18.6,'gate',40,'wrench'],[36,'gate',200,'cheer']]},
 hide:(n,t)=>(n==='jp'||n==='de')&&t<12.8,
 guns:[{k:'mg',n:'us',x:-196,y:-RH-7,d:-1,ledge:1,to:6.42},{k:'rifle',n:'us',x:-122,y:-RH-7,d:-1,from:8,to:35},{k:'rifle',n:'vn',x:-142,y:'0',d:-1,from:20.4,to:36}],
 horde:[{d:1,wall:152,cliff:RAV0+8,from:-10,to:32,gap:1.2,mix:[0,1,2],top:118,vc:1.2,spread:40}],
 bossShots:[[5,34,.3,['mg','rifle']]],aim:t=>[bvX(t)+70,-190,120],
 sweeps:[[36.4,100,320,'knock',0]],
 show:[[16.4,'BAMBOO JACK','straight again',[-226,-120,90,120]],[21,'SWINGING LOG','one very big hammer',[-330,-330,190,150]]],
 warn:[[6.6,'IT EATS TOWERS!'],[36.6,'TIMBER!',1,930],[41.6,'INCOMING!']],
 lines:[[4.2,'gb','It is a beaver. A BIG one.',2.2],[6.9,'us','It ate my window!',1.8],[9.1,'vn','We are tipping!',2],[13,'de','Who built this crooked?',2.2],[16.6,'de','Up. Up. Perfect.',2.2],[20,'jp','I brought a log.',2],[24.2,'us','Right in the teeth!',2],[31.6,'gb','No teeth? Try the stone.',2.3],[37.4,'th','Bye bye!',1.8],[42.6,'jp','Did a zombie just FLY?',2.4]],
 shake:[[4.6,8],[6.4,14],[9.4,14],[12.4,14],[17.6,6],[23.2,17],[26.2,17],[29.2,20],[32,8],[34.4,24],[38.6,12],[41.4,10]],air:t=>({leaf:.7}),
 back(t){},
 mid(t){ // the beaver, the jack and the log
  const x=bvX(t),fly=t-34.45;if(fly<4.4){if(fly>0){const X=x+230*fly,Y=-760*fly+0+260*fly*fly*1.0;push(X,min(BED,Y-120),fly*7.4);c.translate(0,120);timberjaw({toothless:1,jaw:.9});pop()}else{let near=0;for(const b of BITES)near=max(near,1-abs(t-b)/.6);push(x,8,hitRock(t));timberjaw({jaw:t<22?.25+.5*abs(sin(t*6)):.3+.25*sin(t*4),saw:t<22?26:6,toothless:t>29.2,reach:near});pop();for(const b of BITES)if(t>b&&t<b+1)for(let i=0;i<14;i++){const q=t-b,a=-PI*(.1+.8*rand(i+b)),v=230+240*rand(i*3);push(-160+cos(a)*v*q,-90+sin(a)*v*q+420*q*q,q*9+i);alpha(1-E(.6,1,q));box(-9,-3.5,18,7,i%2?'#e0b070':'#a8703e',K,1.6);pop()}}}
  chips(6.42,-200,-150,16,['#e0b070','#cdb283','#8b97b0'],{v:360});
  if(t>38.5&&t<40)for(let i=0;i<16;i++){const q=t-38.5,a=-PI*(.2+.6*rand(i)),v=300+300*rand(i*3);dot(490+cos(a)*v*q,BED+sin(a)*v*q+500*q*q,9*(1-q/1.5),'#cfeeff','#4a9fd0',2)}
  if(t>15&&t<45){const u=E(15.4,17.8,t);push(-190,0);for(const d of [-1,1])cane(d*24,4,d*15,-26-84*u,6.4,JADE,{seg:22,ink:2.8});box(-32,-24,64,25,'#a8662f',K,3.4,6);for(let i=0;i<5;i++)line(-26+i*13,-23,-26+i*13,0,'#5a301888',2.4);cane(0,-16,0,-28-84*u,10.5,BAM,{seg:22,ink:3.2});cane(-36,-32-86*u,36,-32-86*u,8,['#ff9a6a','#d9322e','#7a1620'],{seg:18,ink:3});tie(0,-24,10);pop();if(u>0&&u<1)sparkle(-190,-60,(t*3)%1*.5,6)}
  if(t>20.4&&t<44){const a=swingA(SWINGS,1.0),e=E(20.4,21.2,t);crane(-150,-2*RH-60,-1,{l:130});swingLog(-280,-2*RH-140,196*e,a)}
  for(const s of SWINGS)if(t>s&&t<s+.6){shock(-330,-196,t-s,260,'#ffe0a0');sparkle(-330,-196,t-s,16,'#fff0c0',3);if(s===29.2)for(let i=0;i<8;i++){const q=t-s,a=-PI*(.2+.6*rand(i)),v=300+200*rand(i*3);push(-330+cos(a)*v*q*-1,-180+sin(a)*v*q+500*q*q,q*14+i);poly([-9,-12,9,-12,4,14],'#f4f8ff',K,2.4);pop()}}
  if(t>8.4&&t<16){const q=E(8.4,12.6,t),o=E(13.6,16,t);balloon(mix(520,176,q)+500*o,mix(-1150,-2*RH-30,q)-700*o,.9,['#e8323c','#ffffff',gold],{crew:t<12.8?['jp','de']:[]})}
  // the first flung zombie, out of the east
  if(t>40.2&&t<43){const q=(t-40.2)/1.25;if(q<1){push(mix(1300,40,q),-300-1000*q*(1-q)-240*q,-q*11);zed(1,3,112,0,{climb:1});pop()}else{push(44,hutY()-104,.25);alpha(1-E(42.4,43,t));zed(1,3,112,0,{climb:1});pop()}}},
 far(t){},sfx:[[3.2,'roar'],[6.4,'chop2'],[9.4,'chop2'],[12.4,'chop2'],[16,'grind'],[23.2,'mega'],[26.2,'mega'],[29.2,'mega'],[30.4,'roar'],[34.4,'mega'],[38.5,'splash'],[40.3,'whoosh']]})
function bvX(t){const q=E(3,4.9,t),b=[23.2,26.2,29.2].reduce((s,h)=>s-(t>h?70*exp(-2.2*(t-h))*(1-exp(-9*(t-h)))*2.2:0),0),bk=E(30,31,t)-E(31.6,32.6,t);return mix(-1250,-300,q)+b-200*bk+(t>32.6&&t<34.4?14*sin(t*20):0)}
function hitRock(t){let a=0;for(const h of [23.2,26.2,29.2]){const q=t-h;if(q>0&&q<1.4)a-=.35*exp(-3*q)*sin(q*6)}return a}
// ---------- 5 ----------
const FLING=[3.3,4.8,6.2,7.7,9,10.4,11.6]
LV.push({num:'5',title:'THE OTHER SIDE',L:5,dur:43,pal:'noon',news:['br','mx'],join:{br:7.4,mx:7.7},
 cam:[[0,430,-260,.92],[3,960,-160,1.4],[4.6,300,-420,.95],[7,120,-330,1.2],[10,200,-330,1.2],[11.4,520,-330,1.15],[13.6,960,-200,1.35],[16.4,960,-190,1.3],[21,960,-280,1.15],[23.4,500,-300,1.05],[28,500,-320,1.0],[34,430,-300,.98],[37,560,-240,1.35],[43,520,-240,1.2]],
 build:{dock:16.4,bunk:19.6},parts:{gal:21.6},noTower:['B'],bridge:(id,t)=>t<22.6?0:{extend:E(22.6,25.6,t),sway:4},
 crew:{br:[[7.4,-560,0,0,2],[7.6,'shop',250,0,2,0,1],[11.2,206,-2*RH-7,0,2],[14.6,920,0,'hammer',0,0,1],[18,1010,0,'hammer'],[20.8,'bunk',170,'hammer',0,0,1],[24,'bunk',120,'cheer'],[27,'bunk',200,0,2]],mx:[[7.8,-600,0,0,2],[8,'shop',200,0,2,0,1],[12,206,-2*RH-7,0,2],[14.4,1010,0,'cheer',3,0,1],[16.4,870,0,'plank'],[21,'bunk',60,'hammer',0,0,1],[26,'dock',160,'rope']],jp:[[-3,'shop',220,'saw'],[8.6,'shop',120,0,1],[26.4,'shop',260,'plank'],[27.6,'bunk',60,'hammer',0,'plank'],[33,'bunk',40,'lantern']],gb:[[-3,'gate',70,'crate'],[27,'shop',200,'crate'],[29,'dock',70,'crate',0,'crate']],vn:[[-3,'hut',20,0,1],[12.6,'hut',-40,'cheer'],[25.8,'hut',30,'cheer'],[28.6,'hut',100,'scope']]},
 hide:(n,t)=>(n==='br'&&(t<7.4||t>11.8&&t<14.6))||(n==='mx'&&(t<7.7||t>12.4&&t<14.4)),
 guns:[{k:'mg',n:'us',x:196,y:-RH-7,d:1,ledge:1},{k:'ar',x:200,y:-2*RH-7,d:1,ledge:1,from:8.6,to:14},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'rifle',n:'id',x:-196,y:-RH-7,d:-1,ledge:1},{k:'ar',n:'br',x:1114,y:-RH-7,d:1,ledge:1,from:28},{k:'rifle',n:'mx',x:1106,y:-7,d:1,from:30.4}],
 horde:[{d:-1,wall:-152,from:-6,to:41,gap:.6,mix:[0,1,2,3,4],top:118,rate:[[4,1.6],[42,2]],spread:80},{d:1,wall:152,cliff:RAV0+8,from:-10,to:36,gap:1,mix:[0,1,2],top:118,vc:1.2,rate:[[4,1.4],[42,1.2]],by:['mg'],spread:40},{d:1,wall:1082,from:14.5,to:42,gap:.42,mix:[0,1,2,3],top:200,far:760,rate:[[28.4,2.2],[42,2.4]],kill:28.6,by:['ar','rifle'],spread:90},{d:1,path:[[RAV1-8,BED],[RAV1-8,0],[834,0],[834,-170],[430,-170,'h']],from:22,to:42,gap:.7,mix:[0,1,2],vc:1.7,dir:1}],
 show:[[17.6,'EAST TOWER','a nest on their side',[840,-272,240,272]],[25.8,'HANGING BRIDGE','do not look down',[150,-330,690,90]]],
 warn:[[3.6,'FLYING ZOMBIES!'],[37.2,'UNDER THE BRIDGE!']],
 lines:[[5.6,'th','They are THROWING them!',2.2],[8,'mx','Too far to shoot?',2],[10.2,'br','Not for my dragonfly.',2],[12.5,'mx','WOOOHOOO!',1.7],[14.7,'mx','Knock knock!',1.8],[18.4,'br','We build here now.',2.2],[27,'jp','It wobbles. A lot.',2.2],[31.6,'gb','One tower each side!',2.3],[38.6,'br','They are under my feet!',2.4]],
 shake:[[4.4,5],[5.9,5],[7.3,5],[8.8,5],[11,8],[14,18],[17.2,8],[20.5,8],[25.6,6]],air:t=>({leaf:.2}),
 back(t){},
 mid(t){ // the catapult and its passengers
  const cx=1060;if(t<14.1){let a=-.95;for(const f of FLING){const q=t-f;if(q>-.6&&q<1)a=q<0?mix(-.95,-1.1,sat((q+.6)/.5)):q<.12?mix(-1.1,.55,q/.12):mix(.55,-.95,E(.12,1,q))}push(cx,0);for(const d of [-46,46]){dot(d,-22,24,'#7a5030',K,4);dot(d,-22,7,'#d9a55a',K,2)}box(-80,-50,160,18,'#a8703e',K,3.6,3);beam2(-40,-46,0,-130,13,'#8a5a34');beam2(40,-46,0,-130,13,'#8a5a34');push(0,-112,a);beam2(-120,0,70,0,13,'#c98a4e');blob([-150,-8,-140,14,-112,14,-108,-8],'#c98a4e',K,3.4);dot(74,0,25,'#8a8f7a',K);dot(68,-8,8,'#aab09a');pop();for(const d of [-1,1]){push(d*110,4,0,d,1);zed(d<0?3:0,d+2,d<0?150:112,0,{shake:.6});pop()}pop()}
  else if(t<15.6){boom(cx,-60,t-14.05,120,3);for(let i=0;i<9;i++){const q=t-14.05,a=-PI*(.1+.8*rand(i*3)),v=260+320*rand(i);push(cx+cos(a)*v*q,-60+sin(a)*v*q+460*q*q,q*8+i);alpha(1-E(1,1.5,q));box(-34,-6,68,12,'#a8703e',K,3,3);pop()}}
  FLING.forEach((f,i)=>{const q=(t-f-.08)/1.35;if(q<0||q>1.5)return;const x1=[140,60,-60,150,20,120,-40][i],y1=[-330,-560,-600,-200,-560,-420,-590][i];if(q<1){push(mix(990,x1,q),mix(-200,y1,q)-560*4*q*(1-q)*.8,-q*13);zed(i%3,i,112,0,{climb:1});pop()}else{const e=(q-1)*1.35;sparkle(x1,y1,e,10,'#ffe0a0',2);push(x1-20*e,y1+560*e*e,e*5);zed(i%3,i,112,0,{climb:1});pop()}});
  // the rope, the ride
  if(t>10.95&&t<27){const q=E(10.95,11.25,t),x=mix(260,884,q),y=mix(-330,-150,q);ropeTo(214,-330,x,y,30*q,5);if(q<1){push(x,y,.28);dragonfly(1.25,T);pop()}else{push(884,0);pole(0,-160,6,8,['#c9a06a','#8a6236','#5a3a22'],0);pop()}
   for(const [n,t0,x1] of [['br',11.8,900],['mx',12.4,980]])if(t>t0&&t<t0+2){const u=((t-t0)/2)**1.25,X=mix(214,880,u),Y=mix(-330,-150,u)+30*2*u*(1-u)+34;push(X,Y,-.25);line(0,-30,0,-44,K,5);ball(n,0,8,21,1,{mood:n==='mx'?3:2});pop();box(X-14,Y-46,28,8,'#8b97b0',K,2.4,3)}}
 },
 spots:{mx:t=>t>12.4&&t<14.4?[mix(214,880,((t-12.4)/2)**1.25),mix(-330,-150,((t-12.4)/2)**1.25)+44]:null},
 sfx:[...FLING.map(f=>[f,'whoosh']),[10.9,'bolt'],[12,'zip'],[14.05,'boom'],[22.8,'grind']]})
// ---------- More props ----------
function scooter(x,d,n,o={}){push(x,o.y??6,o.tilt??0,d,1);const a=(o.dist??x)/14;for(const u of [-38,40]){dot(u,-14,15,'#2c2744',K,3.2);dot(u,-14,6,'#cfd8ea',K,1.8);line(u,-14,u+9*cos(a),-14+9*sin(a),K,2.2)}blob([-54,-22,-52,-48,-20,-54,-8,-26,22,-24,34,-64,44,-62,46,-18],grad(-50,-60,96,44,o.c0??'#ff5a4a',o.c1??'#b0202a'),K,3.8,.3);line(34,-62,26,-76,K,6);line(20,-76,34,-78,K,5);dot(46,-52,6,'#fff6c4',K,2.2);ball(n,-22,-52,19,1,{mood:3,gear:o.gear});if(o.back)o.back();pop()}
function cauldron(x,y,s=1){push(x,y,0,s);blob([-34,-56,-50,-40,-46,-14,-24,0,24,0,46,-14,50,-40,34,-56],vert(-56,56,'#d9764a','#7a3220'),K,4,.4);for(let i=0;i<8;i++)poly([-44+i*11,-28,-38.5+i*11,-36,-33+i*11,-28,-38.5+i*11,-20],'#ffd9a0aa');for(const d of [-1,1])curve([d*48,-40,d*62,-34,d*50,-22],K,9),curve([d*48,-40,d*62,-34,d*50,-22],'#b8552e',5);dot(0,-55,38,'#b8552e',K,3.4,9);dot(0,-55,32,'#ff7a2a',K,2,6.4);for(let i=0;i<5;i++){const e=(T*1.1+i/5)%1;dot(-22+i*11,-56,3+4*e,'#ffb46a','#c94a1a',1.3,1.6+2*e);puff(-20+i*11+5*sin(T*2+i),-62-54*e,18+28*e,i,.45*(1-e))}pop()}
function soupCart(x,n,open,d=1){const y=bridgeY(BR[0],x)+3;push(x,y);box(-46,-20,92,12,'#a8703e',K,3.2,3);for(const u of [-30,30]){dot(u,-7,10,'#8a5a34',K,3);dot(u,-7,3,'#e0b070')}cauldron(0,-18,.8);if(open){poly([-14,-10,14,-10,18,8,-18,8],'#5d6a86',K,3)}pop();if(n)ball(n,x-d*70,y-4,21,d,{gear:'chef',mood:2,run:open?0:.6})}
function torn(x,y,d,q,n=13,o={}){ // half of the hanging bridge, swinging down from where it is still tied
 let X=x,Y=y;for(let i=0;i<n;i++){const flat=d>0?0:PI,a=mix(flat,PI/2,E(0,.9,q-i*.02))+(o.wild??.3)*exp(-q*.8)*sin(q*5-i*.32)+.03*sin(T*1.6+i*.4),u=X+27*cos(a),v=Y+27*sin(a),nx=-sin(a)*-d,ny=cos(a)*-d;line(X+nx*40,Y+ny*40,u+nx*40,v+ny*40,K,6);line(X+nx*40,Y+ny*40,u+nx*40,v+ny*40,'#d9b06a',3);if(i%2===0){line(X,Y,X+nx*40,Y+ny*40,K,4);line(X,Y,X+nx*40,Y+ny*40,'#d9b06a',2)}if(i%5!==3||i===0){push((X+u)/2,(Y+v)/2,a);box(-12,-4.6,24,9.4,vert(-4.6,9.4,...(i%3?BAM:JADE)),K,2.2,4);pop()}X=u;Y=v}return[X,Y]}
const chips=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??1.4;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=-PI*(.05+.9*rand(i*3+t0)),v=(o.v??320)*(.5+.8*rand(i*7+t0));push(x+(o.w??30)*(rand(i)-.5)*2+cos(a)*v*q,y+sin(a)*v*q+480*q*q,q*(7+6*rand(i))*(i%2?1:-1));alpha(1-E(D*.65,D,q));const s=.7+.8*rand(i*5);box(-18*s,-5*s,36*s,10*s,co[i%co.length],K,2.2,2);pop()}}
const splash=(t0,x,s=1)=>{const q=T-t0;if(q<0||q>1.5)return;for(let i=0;i<18;i++){const a=-PI*(.18+.64*rand(i+x)),v=(300+330*rand(i*3))*s;dot(x+cos(a)*v*q,BED+sin(a)*v*q+520*q*q,(10-3*q)*s*(1-q/1.6),'#cfeeff','#4a9fd0',2)}}
const lampRow=(a=1)=>[[-20,realY(HY)-40,190,.9*a],...PLAN.filter(r=>alive(r)&&S1(r)>=1&&!(lost[r[0]+r[1]]>0)).map(r=>[TW[r[0]].x,-(r[1]+.5)*RH,150,.85*a])]
