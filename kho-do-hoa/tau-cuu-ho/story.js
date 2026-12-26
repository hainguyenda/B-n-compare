// ===================== The story =====================
const LV=[],JOIN={};for(const n of ALL)JOIN[n]=99
const plate=(t,a,b,s,x=960,y=950,col)=>{const k=E(a,a+.25,t)*(1-E(b-.25,b,t));if(k<=0)return;c.font='54px '+F1;const w=c.measureText(s).width+120;push(x,y+60*(1-k));alpha(k);plaque(-w/2,-50,w,96,col);label(s,0,2,54,'#fff',K,10,'center',F1);pop()}
// a place in the wood, seen from the train: X counted from where the level begins
const wx=X=>X+S.lv.X0-DIST
const stand=(X,dy=0)=>()=>[wx(X),gy(wx(X))+dy]
const roll=(t,t0,t1,from)=>from*(1-E(t0,t1,t))+(t>t1-.02?9*sin((t-t1)*22)*exp(-(t-t1)*5):0)*(from<0?-1:1)
const tooth=(t0,x,y,s,col='#ffe08a')=>{const q=T-t0;if(q<0||q>1.1)return;push(x,y-60*q,.06*sin(q*20),(.7+.5*E(0,.15,q)));alpha(1-E(.8,1.1,q));label(s,0,0,56,col,K,12,'center',F1);pop()}
const stars=(x,y,n=4,r=34)=>{for(let i=0;i<n;i++){const a=T*4+i*TAU/n;star(x+r*cos(a),y+r*.36*sin(a),8,0,0)}}
// steam bursts out of the whistle and rolls over everybody
const toot=(t0,x,y)=>{wave(t0,x,y,'#fff6d8',900,1.2);const q=T-t0;if(q>=0&&q<1.5)for(let i=0;i<12;i++){const a=i*TAU/12+.2;puff(x+cos(a)*560*(1-exp(-2.4*q)),y+sin(a)*300*(1-exp(-2.4*q)),60+150*q,i,.7*(1-q/1.5))}}
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'ember',cam:[[0,0,0,1]],hook:[
 [9,17.4,2.2,{cam:q=>[-1590+2.6*sin(q*41),-60+2.2*sin(q*53+1),mix(1.35,1.75,E(.1,2.1,q))]}],
 [9,24.6,1.95,{cam:q=>[-1930,mix(70,130,E(0,.7,q)),mix(1.9,2.2,E(0,1.6,q))]}],
 [1,3,2,{sil:'#ffb04a',cam:q=>[-10,-90,2.4+.06*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,37,2,{sil:'#5af0d8',cam:q=>[-560-20*q,-130,1.02+.03*q],title:'LEVEL 10 ?',ask:[980,590]}],
 [14,5,2.2,{sil:'#ff8a5a',cam:q=>[-800-20*q,-140,.9-.02*q],title:'LEVEL 14 ?',ask:[980,590]}],
 [15,14,1.95,{sil:'#201018',cam:q=>[60,-170,.9],title:'LEVEL MAX ?',eyes:(q,op)=>{hookEye(700-8*q,430,118+8*q,op*.9,['#ffffff','#a8ffc8','#2a9a6a'],.22,[.16,.12]);hookEye(1210+8*q,430,96+8*q,op*.9,['#ffffff','#a8ffc8','#2a9a6a'],-.2,[-.1,.12])}}]],
 sfx:[[.05,'creak'],[.3,'alarmx'],[.8,'grind'],[1.6,'creak'],[2.2,'whoosh'],[2.6,'n_heart'],[3.2,'chop2'],[4.15,'thud'],[4.4,'drumfist'],[6.15,'thud'],[6.4,'drumfist'],[8.15,'thud'],[8.4,'drumfist'],[10.35,'eerie'],[10.5,'whistle'],[11.3,'drumfist']]})
// ---------- 1 ----------
const potAt=(x,o={})=>{const y=(gy(x-60)+gy(x+60))/2;push(x,y,atan2(gy(x+60)-gy(x-60),120));pot();ball('in',-96,-52,27,o.d??-1,{mood:o.m??0});ball('us',-52,-52,27,o.d??-1,{mood:o.m??0,gear:'cap'});if(o.wave){const a=arm('us',0,-52,-79,1.42,[-52-34,-79-34],[-.3,1]);hand(a[2],a[3],a.a,1.42)}pop()}
LV.push({num:'1',title:'ONE SMALL CART',L:1,dur:38,pal:'ember',scene:'mill',noflip:1,news:['ca'],v:[[-4,250],[5,250],[6.5,380],[15,360],[19.5,70],[25,0],[60,0]],sheer:t=>-.13*E(13.6,19,t),pump:t=>(1-E(7.3,7.6,t)*(1-E(8.7,9,t)))*(1-E(10.6,10.9,t)*(1-E(13.5,13.9,t)))*(1-E(15.2,15.5,t)*(1-E(16.5,16.8,t)))*(t<5.4?.7:t<15?1.1:t<24?.8:.12),
 fix:[['shed',-260,1.1,0],['crane',700,1,0],['sign',1130,1],['mill',1700,1.1]],
 cam:[[0,40,-120,1.9],[4.4,-30,-90,2.5],[7.4,-150,-90,2.0],[12,-60,-90,2.4],[16,-120,-110,1.7],[21,-40,-90,2.4],[26,60,-100,2.0],[29.6,130,-120,1.55],[38,150,-120,1.7]],
 crew:{ca:[[-3,'pump',0,3],[5.2,'pump',0,1],[9.4,'pump',0,2],[19,'pump',0,1],[27,['loco',-46],0,1,1],[30.8,['loco',-46],'cheer',3,1]]},
 throws:['cone','can'],fight:[[8.4,'toss','loco',-46,-1,'ca',{ey:-47,to:-250,k:0}],[12.6,'bonk','loco',-100,-1,'ca',{ey:-52,two:1.05,k:1,lane:48,lead:2.6}],[16.2,'toss','loco',-46,-1,'ca',{ey:-47,to:-240,k:0}]],
 horde:[{from:3.4,to:12,gap:1.5,mix:[0,1,0,4],orb:1,v:190,far:700},{from:14.6,to:27,gap:.52,mix:[0,1,2,4,0,3],lane:0,orb:.12,hold:30,v:230,far:760,stop:31.2,spr:.5}],
 lines:[[2.9,'ca','Last one out. Lights off!',1.9],[6,'ca','Oh no. They work here too.',2],[10.6,'ca','This cart seats ONE!',1.8],[17,'ca','Not a hill. Not NOW!',1.8],[21.6,'ca','My arms are noodles.',1.8],[26.4,'ca','Is that... a TEAPOT?',2],[32.6,'us','Need a push, buddy?',1.9],[35.2,'ca','Yes, please!',1.6]],
 warn:[[18.8,'TOO SLOW!',0,300]],spots:{us:t=>t>26?[potX1(t)-52,gy(potX1(t)-52)-52-27,34]:null},
 shake:[[5.6,4],[31,14]],look:(n,t)=>t<5?{}:{},whi:0,
 mid(t){const x=potX1(t);if(t>26){potAt(x,{m:t<31?2:3,wave:t>31.6});if(t>30.9&&t<33)jet(x+90,gy(x+90)-212,-1.4,1-E(32,33,t),200)}toot(31,x+90,-230);tooth(31,x-10,-330,'TOOOT!')},
 sfx:[[.5,'winch'],[2,'winch'],[5.4,'n_heart'],[5.6,'screech'],[9.8,'thud'],[14,'winch'],[18.6,'creak'],[21,'creak'],[25,'pfft'],[27.4,'whistle'],[29,'steam'],[31,'horn'],[31.1,'sonic']]})
const potX1=t=>mix(1250,250,E(26,30.4,t))
// ---------- 2 ----------
LV.push({num:'2',title:'THE TEAPOT ENGINE',L:2,dur:41,pal:'maple',scene:'wood',noflip:1,news:['us','in'],v:[[-4,120],[1,140],[6,430],[29,430],[31.4,300],[41,320]],whi:t=>E(15,15.2,t)*(1-E(16.6,17.6,t))+E(27.6,27.8,t)*(1-E(28.6,29.2,t)),
 cam:[[0,-60,-150,1.5],[4,-90,-110,2.1],[7.4,120,-130,1.6],[12,40,-130,1.9],[15,40,-170,1.25],[18.6,-10,-130,1.5],[27,-40,-140,1.35],[30.4,-200,-110,2.0],[35,-190,-105,2.3],[41,-120,-120,1.7]],
 crew:{us:[[-3,'drive'],[14.4,'drive',0,2],[18.4,'drive',0,3],[33.6,'drive',0,0]],ca:[[-3,['loco',-100],'cheer',3,1],[4.6,['^loco',-74,0],'wave',3,1],[9,['^loco',-74,0],'point',1,1],[17,['^loco',-74,0],'cheer',3,1],[21,['^loco',-74,0],0,0,-1],[30.8,['loco',-100],'point',1,-1]],
  in:[[-3,['cart2',-20],'log',0,1],[6.6,['cart2',40],'log',0,1],[8.4,['cart2',-36],'log',3,-1],[13,['cart2',20],'log',0,1],[17.4,['cart2',0],'cheer',3,1],[21,['cart2',-30],'log',0,1],[24,['cart2',36],'log',0,1],[27,['cart2',-10],0,1,-1],[30.4,['cart2',-10],0,4,-1,{tilt:-.25,gear:0}]]},
 throws:['can','boot'],fight:[[11.2,'bonk','cart2',-96,-1,'in',{ey:-47,k:1,close:2.3,lead:2.4,tail:1.3}],[22.9,'bonk','cart2',-96,-1,'in',{ey:-47,k:2,close:2.2,lead:2.3,tail:1.3}]],
 horde:[{from:-3,to:13.6,gap:.9,mix:[0,1,0,4],on:['cart2'],lane:0,orb:.6,hold:5,v:240,far:760,stop:15.3,spr:.8,max:3},{from:6,to:13,gap:1.5,way:'ahead',mix:[0,1,2],far:1300},{from:19,to:27,gap:.8,mix:[3,0,1,3],on:['cart2'],lane:0,orb:.35,hold:9,v:300,far:760,stop:27.8,spr:.4,max:4}],
 qr:[17.6,28.4],show:[[15.6,'STEAM WHISTLE','one toot moves everybody',[60,-240,90,80]]],warn:[[28.8,'LOG!',0,300]],
 lines:[[2.8,'us','Hold on to your hat!',1.7],[6.2,'in','More wood? More wood!',1.7],[9.8,'ca','They are ON the track!',1.7],[13,'us','Then I will say hello.',1.6],[20.6,'in','What a kind little pot.',1.8],[24.4,'ca','Nothing can stop us now.',1.9],[32.6,'in','I see three Canadas.',1.9],[36.4,'us','Doctor? DOCTOR!',2]],
 shake:[[6.2,4],[8,8],[10,8],[12,8],[15.2,14],[30.3,14]],
 mid(t){toot(15.1,90,-230);tooth(15.1,330,-300,'TOOOOT!');toot(27.7,90,-230);
  // the lumberjack's last log flies after them
  if(t>28.6&&t<31.6){const k=(t-28.6)/1.7,e=at('cart2',-10,-104);if(k<1){push(mix(-900,e[0],k),mix(-60,e[1],k)-330*sin(k*PI),t*9);box(-50,-13,100,26,WD,K,5,8);dot(50,0,9,'#e8bf84',K,3.6,13);pop()}else{const q=t-30.3;push(e[0]-260*q,e[1]-200*q+700*q*q,q*11);box(-50,-13,100,26,WD,K,5,8);dot(50,0,9,'#e8bf84',K,3.6,13);pop()}}
  sparks(30.3,...at('cart2',-10,-104),12,'#ffe07a',{v:300});if(t>30.4){const p=S.spot('in');if(p)stars(p.x,p.y-66)}},
 sfx:[[.6,'steam'],[3,'engine'],[8,'n_hit'],[10,'n_hit'],[12,'n_hit'],[15,'horn'],[15.2,'sonic'],[27.6,'horn'],[27.8,'sonic'],[28.8,'whoosh'],[30.3,'thud'],[31,'bell'],[36,'bell']]})
// ---------- 3 ----------
LV.push({num:'3',title:'IS THERE A DOCTOR?',L:3,dur:42,pal:'day',scene:'line',noflip:1,news:['de','jp'],join:{de:5,jp:5.3},v:[[-4,300],[2,300],[7,210],[13,230],[17,420],[42,430]],
 cam:[[0,-120,-130,1.6],[3.6,-420,-140,1.3],[8.6,-460,-130,1.45],[12.4,-380,-115,2.2],[17,-420,-120,1.8],[20.6,-560,-140,1.35],[26,-520,-120,1.9],[31,-600,-130,1.5],[35.6,-300,-120,1.7],[42,-260,-120,1.9]],
 pst:t=>({hosp:{dx:roll(t,1,8.6,-1150),loose:t<8.6}}),
 crew:{us:[[-3,'drive']],in:[[-3,['cart2',0],0,4,1,{tilt:-.2}],[9.6,['hosp',58,16],0,4,-1],[13.4,['hosp',58,16],0,3,-1,{gear:'bandage'}],[36.4,['hosp',10],'cheer',3,-1,{gear:'bandage'}]],
  ca:[[-3,['cart2',-44],'point',1,-1],[8.8,['cart2',-40],'cheer',3,-1],[18,['^hosp',-20],'point',1,-1],[22.6,['^hosp',40],'cheer',3,-1],[33,['hosp',-40],'tea',3,1]],
  de:[[-3,['hosp',-70],'wave',3,1],[9,['hosp',-14],'point',2,1],[12.6,'bed',0,2],[19.4,'bed',0,1],[23.4,'bed',0,3]],
  jp:[[-3,['hosp',20],'scared',1,-1],[8.8,'cabin'],[17.6,['hosp',-60],'bucket',2,-1],[20.6,['^hosp',-92],'bucket',2,-1],[31.4,['hosp',-60],'tea',3,1]]},
 horde:[{from:-4,to:8,gap:.7,mix:[0,1,2],on:['hosp'],lane:48,orb:.55,hold:4,v:260,far:620},{from:10,to:22,gap:.42,mix:[0,1,2,0,4,3],on:['hosp'],lane:0,orb:.1,hold:14,v:300,far:900,stop:22.2,stopHow:'slip',spr:2.4},{from:21,to:33,gap:.5,mix:[0,1,2,3],lane:0,on:['hosp'],orb:1,how:'slip',v:300,far:900}],
 fight:[[15.8,'bonk','hosp',-22,1,'ca',{k:1,two:1,close:2.1,lead:2.4,rest:1.7}]],noduel:1,
 show:[[9.6,'HOSPITAL CAR','bandages and tea',[-540,-216,270,220]]],warn:[[18.2,'THEY WANT IN!',0,320]],
 lines:[[3.4,'de','Wait for us, please!',1.7],[6.2,'jp','They want free medicine!',1.7],[10.8,'de','Which head hurts?',1.6],[14.6,'in','All three.',1.5],[17.2,'ca','No visitors today!',1.6],[20.8,'jp','Floor is wet. Be careful.',1.9],[27.4,'ca','They did say it was wet.',1.8],[32.4,'de','Healthy patient, clean rails.',1.9],[37,'in','I am hungry. Very hungry.',1.9]],
 shake:[[8.6,12],[39.4,8],[40.6,12]],
 mid(t){const p=at('hosp',-118,-30);if(t>21&&t<33){ // soap water runs out over the rails
   for(let i=0;i<10;i++){const q=(t*2.2+i/10)%1;const w=S.spot('jp')||{x:p[0],y:p[1]-170};dot(mix(w.x-40,p[0]-60-SPD*.3*q,q),mix(w.y-20,gy(p[0]-60),q*q),8,'#bff0ff',K,2.4)}
   for(let i=0;i<26;i++){const X=-((DIST*1+i*61)%1500),x=p[0]-20+X;if(x<cam.x-1200)continue;dot(x,gy(x)+8-4*rand(i),13+15*rand(i*3),['#ffffffdd','#cdf4ffdd','#ffe0f4dd'][i%3],'#6aa8c8',2,(9+8*rand(i)))}
   for(let i=0;i<8;i++){const q=(t*.5+i/8)%1;const x=p[0]-120-SPD*.5*q-60*rand(i);dot(x,gy(x)-30-190*q,12+10*rand(i*3),'#ffffff44','#ffffffcc',2.6)}}},
 sfx:[[1,'n_door'],[3,'bell'],[8.6,'crash'],[13,'harp'],[18.4,'screech'],[21.2,'splash'],[22.4,'n_door'],[23.4,'pfft'],[25,'pfft'],[27,'pfft'],[37,'drip'],[39.4,'thud'],[40.6,'boom']]})
