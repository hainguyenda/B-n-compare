// ===================== The story =====================
const LV=[],JOIN={eg:1,th:2,in:2,gb:3,fr:3,de:4,tr:4,jp:5,ph:5,it:6,mx:6,us:7,kr:7,se:8,pl:8,br:9,vn:9,au:10,id:10,ca:11,sa:11,ng:12,za:12,co:13,ar:13}
const JOBS=[['gateW'],['spy'],['turb'],['turb2'],['stove'],['prep'],['pumpS'],['nurse'],['shedB'],['shedW'],['lowL'],['upL'],['radioD'],['radioV'],['grow'],['coilL'],['coilR'],['topV'],['topL'],['hutB'],['walkD'],['walk',150,'crate'],['walk',90,'plank'],['walk',196,'bucket'],['med',100,'tray'],['med',36,'tea'],['up',60,'crate'],['up',30,'scope'],['low',50,'crate'],['hut',60,'crate'],['shed',30,'hammer'],['shed',96,'log'],['kit',40,'tray'],['store',84,'bucket'],['mach',112,'wrench'],['mach',30,'bucket'],['gate',30,'crate'],['radio',96,'phone'],['loft',34,'bucket'],['coil',104,'wrench'],['coil',30,'crate'],['top',80,'scope'],['walk',62,'hammer'],['up',96,'wave']]
const HOME={eg:['spy','hutB'],th:['gateW','upL'],in:['turb2','walkD'],de:['turb','coilR'],tr:['prep'],jp:['stove','nurse'],ph:['pumpS','radioV'],it:['shedB'],us:['shedW','topL'],kr:['lowL'],se:['nurse'],br:['radioD'],au:['grow'],ca:['coilL'],sa:['coilR'],ng:['topV']}
// guns of every level: [kind, x, y, resting angle]
const G=(k,x,y,a,o={})=>({k,x,y,a,d:abs(a)>PI/2?-1:1,...o})
const guns=l=>l<=2?[G('harp',128,-28,-.1)]:l===3?[G('harp',84,-2*RH-104,.4),G('flak',-140,-2*RH-56,-2.8)]:[
 G('harp',l>=10?-128:l>=9?-80:-20,l>=10?-3*RH-56:l>=9?-2*RH-56:-2*RH-100,l>=9?-2.6:.2),G('flak',l>=6?286:290,l>=11?-3*RH-56:l>=6?-2*RH-56:-RH-56,.4),G('flak',l>=10?-236:-150,l>=10?TOPW[l]-46:-2*RH-56,-2.8,{co:'#ff7a5a'}),
 ...(l>=7?[G('mort',l>=11?140:190,l>=11?-3*RH-58:-2*RH-58,-1.2),G('harp',356,-RH-148,.5)]:[]),...(l>=9?[G('mort',-160,l>=10?-3*RH-58:-2*RH-58,-2,{co:'#ff7a5a'})]:[]),...(l>=11?[G('zap',160,-3*RH-106,-1.2),G('zap',250,-3*RH-106,-.4)]:[])]
// ---------- Props ----------
const ropeTo=(x,y,u,v,s=0,w=5)=>{wire(x,y,u,v,s,K,w+3);wire(x,y,u,v,s,'#d9b06a',w-1)}
const chips=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??1.5;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=rand(i*3+t0)*TAU,v=(o.v??260)*(.4+.8*rand(i*7+t0)),e=(1-exp(-2.6*q))/2.6,Y=y+sin(a)*v*e-120*q+420*q*q;push(x+(o.w??30)*(rand(i)-.5)*2+cos(a)*v*e,Y,q*(3+4*rand(i))*(i%2?1:-1));alpha(1-E(D*.6,D,q));const s=.7+.8*rand(i*5);poly([-13*s,-8*s,5*s,-13*s,14*s,2*s,-2*s,12*s],co[i%co.length],K,2.4);pop()}}
const dust=(t0,x,y,s=1,n=9)=>{const q=T-t0;if(q<0||q>1.2)return;for(let i=0;i<n;i++){const u=i/(n-1)*2-1;puff(x+u*(40+150*q)*s,y-10-30*q*(1-abs(u)),(40+70*q)*s,i,.6*(1-E(.5,1.2,q)))}}
const leak=(x,y,a,k=1)=>{if(k<=.03)return;const S=VAL[pal],m=min(k,2),P=[];push(x,y,a);for(let i=0;i<=6;i++){const u=i/6;P.push((8+78*u)*m,58*u*u+2*sin(T*23+i*2)*u)}curve(P,K,5+6*m);curve(P,S.w[1],1+6*m);curve(P.map((v,i)=>i%2?v-1.4*m:v),'#ffffff',1+2.2*m);for(let i=0;i<9;i++){const q=(T*2.2+i/9)%1;dot((86+34*q*(rand(i)-.3))*m,56-26*sin(q*PI)*rand(i*3)+26*q*q,(3.6-2.4*q)*m,'#ffffff',K,1.4)}pop()}
const plate=(t,a,b,s,x=960,y=950,col)=>{const k=E(a,a+.25,t)*(1-E(b-.25,b,t));if(k<=0)return;c.font='54px '+F1;const w=c.measureText(s).width+120;push(x,y+60*(1-k));alpha(k);plaque(-w/2,-50,w,96,col||['#2f7f9e','#17415c']);label(s,0,2,54,'#fff',K,10,'center',F1);pop()}
const eyesIn=(x,y,s=1,col='#ffb01e',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
// a log that rolls down and away. t0 pushed, from (x,y), to the side d
const rollLog=(t0,x,y,d,sd=0)=>{const q=T-t0;if(q<0||q>2.2)return;const Y=min((d>0?min(WR+10,ROADY):WL)-16,y+30*q+470*q*q),l=Y>=(d>0?min(WR+10,ROADY):WL)-17,X=x+d*(60*q+(l?160*(q-.6):0));push(X,Y,d*q*7);alpha(1-E(1.7,2.2,q));dot(0,0,25,'#8a5a34',K,5);dot(0,0,18,'#e0b078',K,2);dot(0,0,10,null,'#a8703e',3);dot(0,0,4,'#a8703e');line(0,0,16,4,'#a8703e',3);pop()}
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'dew',cam:[[0,0,0,1]],hook:[
 [13,30.3,2.1,{cam:q=>[-62+4*q,-64,2.95-.07*q]}],
 [6,16.75,1.95,{cam:q=>[470-26*q,-120,1.22+.05*q]}],
 [1,33.4,2,{sil:'#ffd76a',cam:q=>[-8,-50,1.75+.05*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,36,2,{sil:'#3fefff',cam:q=>[70,-110,1.12+.02*q],title:'LEVEL 10 ?',ask:[1010,600]}],
 [14,5,2.25,{sil:'#ff9a2e',cam:q=>[70,-170,.98-.02*q],title:'LEVEL 14 ?',ask:[1010,590]}],
 [15,14,1.95,{sil:'#201018',cam:q=>[60,-170,.9],title:'LEVEL MAX ?',eyes:(q,op)=>{for(const d of [-1,1]){hookEye(960+d*(330+10*q),440,84+8*q,op,['#ffffff','#8affd8','#1f8a6a'],0,[d*-.06,.04])}}}]],
 sfx:[[.05,'rain'],[.3,'creak'],[1.1,'creak'],[2.1,'creak'],[2.95,'mega'],[3.1,'n_snap'],[4.1,'thud'],[4.4,'drumfist'],[6.1,'thud'],[6.4,'drumfist'],[8.1,'thud'],[8.4,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'THE FISHING HUT',L:1,dur:36,pal:'dew',news:['eg'],guns:[G('harp',128,-28,-.1,{from:9.2})],
 cam:[[0,40,-60,2.2],[4.4,20,-50,2.15],[6.6,-20,-40,2.0],[9.6,300,-20,1.25],[17,240,-30,1.35],[19.4,-60,-40,1.9],[25.4,0,-50,1.95],[28.6,10,-80,1.8],[33,-60,-60,1.15],[36,-120,-50,1.05]],
 crew:{eg:[[-3,-60,0,'pull',0,0,0,-1],[6.4,'hut',44,'scared',1,0,0,-1],[8.2,'hut',150,0,1,0,0,1],[9.3,'hut',172,'hold2',2,0,0,1],[18.8,'hut',34,'patch',1,0,0,-1],[25.6,'hut',60,'hammer',1,0,0,-1],[28.6,'hut',100,'lantern',1,0,0,1],[31,'hut',118,'wave',1,0,0,-1]]},
 horde:[{side:'L',from:6.4,to:35,gap:1.5,mix:[0,1,4],rate:[[20,.35]],kill:12},{side:'R',from:3,to:34,gap:.62,mix:[0,1,2,4,2],rate:[[10,1],[18,1.4],[27,.7]],kill:10.2}],
 wl:t=>mix(120,106,sat(t/20))-22*E(22,30,t),flood:t=>({hut:.05*E(23,25,t)+.17*E(26,35,t)}),alarm:t=>E(27,27.6,t),
 warn:[[19.6,'THE LAKE IS RISING!',0,300],[31.4,'S.O.S.!',0,300]],
 lines:[[2.9,'eg','Quiet lake. Big fish.',2],[5.5,'eg','That is NOT a fish.',1.8],[10.6,'eg','Shop is closed!',1.8],[14.8,'eg','Closed, I said!',1.7],[21,'eg','Now the floor is wet too.',2.1],[25.8,'eg','I only have two hands!',2],[29.4,'eg','HELLO? ANYBODY?',2]],
 shake:[[5.4,8],[6.4,12],[19.4,13],[24,10]],
 mid(t){ // the fishing line and what comes up on it
  if(t<6.4){const px=-236,py=-66+4*sin(t*8);line(-90,-22,px,py,K,8);line(-90,-22,px,py,'#c98a4e',4);const k=E(4.4,5.4,t),y=mix(WL+6,WL-66,k)+3*sin(t*11);line(px,py,-242,y,'#fff',2.4);if(k<=0){dot(-242,WL+wave(-242)-2+(t>3.4?8*abs(sin(t*9)):0),7,'#ff4a3a',K,3)}else{push(-242,y+8,.25*sin(t*9));curve([0,0,4,34,-3,70],K,26);curve([0,0,4,34,-3,70],'#7f9a58',17);dot(0,-2,15,'#8aa862',K,4);for(let i=0;i<4;i++){const a=-PI/2+(i-1.5)*.5+.12*sin(t*12+i);line(0,-2,24*cos(a),-2+24*sin(a),K,11);line(0,-2,24*cos(a),-2+24*sin(a),'#8aa862',6)}pop()}}
  splash(4.5,-242,WL,.9);splash(6.4,-226,WL,1.3);if(t>29.4)for(let i=0;i<3;i++){const e=((t-29.4)*1.2+i/3)%1;dot(24,-60,30+240*e,null,'#fff6c0',5*(1-e))}
  if(t>33){const k=E(33,36,t);lite(mix(-900,-760,k),WL-60,150,'#ffe27a',k);skiff(mix(-980,-760,k),WL,{crew:[['th',-40,'wave',3,1],['in',30,'cheer',3,1]],lamp:1,v:1})}},
 inside(t){leak(-76,-30,.2,E(19.4,19.8,t)*(t>19.8&&t<25?.4:1))},
 sfx:[[1,'drip'],[4.5,'n_heart'],[5.4,'splash'],[6.4,'splash'],[6.7,'screech'],[19.4,'crash'],[23,'splash'],[26,'hammer'],[27,'alarmx'],[29.6,'horn'],[31.4,'horn'],[33.2,'bell']]})
// ---------- 2 ----------
const arrive=(t,t0,t1,x0,x1)=>x1+(x0-x1)*(1-E(t0,t1,t))
LV.push({num:'2',title:'THE WATER GATE',L:2,dur:37,pal:'noon',news:['th','in'],join:{th:7,in:7.2},guns:guns(2),
 cam:[[0,-300,-40,1.1],[3.4,-330,-30,1.15],[7,-160,-50,1.3],[10.6,40,-50,1.35],[13.6,60,-50,1.4],[15,225,-30,.93],[27,225,-40,.93],[29.4,20,-60,1.4],[33,10,-80,1.6],[37,20,-110,1.25]],
 build:{gate:7.4},qr:[16.4,27.4,-1],
 crew:{eg:[[-3,'hut',40,'patch',1,0,0,-1],[8.4,'hut',60,'cheer',3],[10,'hut',172,'hold2',2,0,0,1],[28.4,'hut',120,'push',1,0,0,1],[33,'hut',100,0,1]],th:[[6.6,-376,62,0,3,0,1],[6.7,'gate',40,'cheer',3],[9,'gateW'],[22,'gate',44,'cheer',3],[24.5,'gateW'],[28.6,'hut',60,'hammer',1,0,0,1]],in:[[6.6,-320,62,0,3,0,1],[6.72,'hut',30,0,3],[9,'hut',60,'crate'],[12,'gate',26,'wrench',0,0,0,-1],[14.4,'hut',90,'point',3,0,0,1],[28,'hut',44,'plank',1,0,0,1],[31,'hut',80,'hold',1]]},
 hide:(n,t)=>n!=='eg'&&t<6.6,flood:t=>({hut:.2*(1-E(9,13,t))}),wl:t=>84-10*E(0,6,t)+24*E(15,21,t)-6*E(30,37,t),
 horde:[{side:'R',from:-9,to:13.8,gap:.34,mix:[0,1,2,4,1,3],rate:[[4,1.3],[14,.4],[24,1],[30,1.2]],kill:3.6},{side:'R',from:20.5,to:33,gap:.4,mix:[0,1,2,4,3],rate:[[26,1.5]],kill:26},{side:'L',from:10,to:36,gap:1.3,mix:[0,2,4],rate:[[12,.4]],kill:14},{side:'P',from:23,to:35,gap:.7,mix:[0],rate:[[28,.4]],kill:29}],
 sweeps:[[15.6,250,60,330,'boom',700],[15.4,200,60,1200,'wash',430],[18.4,900,60,400,'wash',430]],ups:t=>({gate:E(14.8,15.2,t)*(1-E(21,21.5,t))}),
 show:[[9.2,'WATER GATE','open with care',[-300,-140,220,170]]],warn:[[29,'THEY ARE ON THE ROOF!',0,300]],
 lines:[[2.9,'th','Did you call for help?',1.8],[5,'eg','Yes! Yesterday!',1.6],[8.2,'in','We brought a gate.',1.7],[11.8,'eg','What does it do?',1.6],[13.6,'th','Watch the road.',1.6],[18.4,'eg','I LOVE this gate!',2],[22,'in','They will be back.',1.8],[30.6,'eg','No, no, not my roof!',1.9],[33.6,'in','Then we go UP.',1.9]],
 shake:[[8.7,14],[15.2,16],[16,10],[29,10],[31,9]],
 mid(t){if(t<9.6){const x=t<6.6?arrive(t,0,6.6,-1250,-330):-330-900*E(7.6,10,t)**1.6;if(t<7)skiff(x,WL,{crew:t<6.6?[['th',-50,'wave',3,1],['in',10,'point',3,1]]:[],lamp:1,v:1})}flush(15.2,21,t<99?200:0,160,{to:470,arc:.7})},
 sfx:[[2.4,'engine'],[7.4,'engine'],[8.7,'thud'],[12,'hammer'],[14.6,'winch'],[15.2,'rain'],[15.4,'splash'],[16.2,'mega'],[18,'splash'],[28.8,'whoosh'],[29.4,'thud'],[31,'chop'],[33,'chop']]})
// ---------- 3 ----------
LV.push({num:'3',title:'THE HIGH WALKWAY',L:3,dur:38,pal:'reed',news:['gb','fr'],join:{gb:7.6,fr:7.8},guns:guns(3).map(g=>({...g,from:12.5})),
 cam:[[0,-120,-40,1.5],[3.6,-160,-50,1.35],[6.6,-40,-180,1.0],[10,-30,-150,1.45],[13.4,-30,-160,1.4],[16.4,60,-120,1.05],[24,40,-130,1.0],[27,0,-200,1.15],[33,-420,-20,1.05],[38,-620,40,1.35]],
 build:{walk:7.2},wl:t=>t<3.4?92:t<7?mix(92,-14,E(3.4,4,t)):mix(-14,78,E(7,12,t)),
 crew:{eg:[[-3,'hut',60,0,0],[3.4,'hut',120,'scared',1,0,0,-1],[8.6,'walk',90,'cheer',3],[13,'walk',240,'plank'],[17,'walk',262,'push',2,0,0,1],[24,'spy']],th:[[-3,'gateW'],[3.6,'gate',60,'scared',1,0,0,-1],[6,'hut',60,'bucket',1],[8.8,'walk',120,0,3],[17,'walk',40,'push',2,0,0,-1],[25,'walk',60,'scope',0,0,0,-1]],in:[[-3,'hut',100,'crate'],[3.8,'hut',140,'crate',1],[9,'walk',170,'crate'],[14,'walk',220,'log'],[20,'walk',200,'log'],[24,'gateW']],gb:[[8.4,'walk',210,'wave',3,0,1],[13,'walk',228,'log'],[16.8,'walk',230,'push',2,0,0,1],[25,'walk',150,'tea']],fr:[[8.4,'walk',250,'cheer',3,0,1],[13,'walk',70,'log'],[16.8,'walk',74,'push',2,0,0,-1],[25,'walk',190,'tray']]},
 hide:(n,t)=>(n==='gb'||n==='fr')&&t<8.4,flood:t=>({hut:.42*E(3.8,5,t)*(1-E(9,15,t)),gate:.5*E(3.6,4.4,t)*(1-E(9,15,t))}),alarm:t=>E(3.4,3.8,t)*(1-E(9,10.4,t)),
 horde:[{side:'R',from:-9,to:33,gap:.36,mix:[0,1,2,5,3],rate:[[4,.7],[14,1],[24,1.4]],kill:14},{side:'L',from:4,to:30,gap:.6,mix:[0,1,4],v:150,rate:[[14,.8]],kill:14},{side:'U',from:20,to:31,gap:.4,mix:[6],rate:[[23,1.6]],kill:22.6}],
 sweeps:[[17.9,140,-60,260,'knock',420],[19.9,140,-60,260,'knock',420],[21.7,140,-60,260,'knock',420],[18.4,-300,-20,260,'knock',420],[20.6,-300,-20,260,'knock',420]],
 show:[[13.4,'HIGH WALKWAY','feet stay dry up here',[-215,-300,350,170]]],warn:[[3.5,'BIG WAVE!',0,300]],
 lines:[[2.7,'in','Why is the lake standing up?',1.6],[6.2,'th','Up! Everybody UP!',1.8],[8.8,'gb','Lift going down!',1.7],[11,'fr','Mind the paint.',1.7],[14.6,'gb','Logs ready?',1.4],[16.8,'fr','Logs... GO!',1.6],[21.6,'eg','Bowling!',1.6],[25.6,'gb','Tea?',1.4],[29,'eg','That log is coming back.',2],[32.8,'th','Logs do not swim UP.',2.1]],
 shake:[[3.6,24],[4.4,12],[8.5,16],[17.9,8],[19.9,8],[21.7,8]],
 afloat(t){if(t>26){const k=E(26,38,t);logjaw(mix(-1350,-640,k),WL+20,{sleep:1,eyes:E(34.6,35,t),d:1})}},
 mid(t){const w=t-3.2;if(w>0&&w<1.5){const x=-1250+990*sat(w/.8),h=250*(1-E(.82,1.4,w)),S=VAL[pal],y0=92;push();c.beginPath();c.rect(-2400,-600,2136,600+y0+4);c.clip();blob([x-760,y0+90,x-520,y0-h*.12,x-260,y0-h*.52,x-60,y0-h*.98,x+80,y0-h*1.05,x+128,y0-h*.74,x+58,y0-h*.66,x+34,y0-h*.36,x+90,y0+20,x+60,y0+110],vert(y0-h,h+30,S.w[0],S.w[1],S.w[1]),K,7,.5);for(let i=0;i<4;i++)curve([x-420+i*70,y0-h*(.16+.1*i),x-190+i*56,y0-h*(.46+.09*i),x-40+i*30,y0-h*(.76+.05*i)],'#ffffff88',7);pop();for(let i=0;i<8;i++)dot(x+70+16*sin(i*2),y0-h*(1.04-.05*i),(15-i)*sat(h/90),'#ffffff',S.w[1],2)}splash(3.96,-262,0,2.6);splash(4.06,-150,-126,1.5);splash(4.2,-20,-126,1.1);
  for(const [q,x,d] of [[17.4,150,1],[19.4,150,1],[21.2,150,1],[18,-262,-1],[20.2,-262,-1]])rollLog(q,x,-RH-20,d);dust(8.5,-40,-RH-10,1.6,13)},
 sfx:[[2.6,'eerie'],[3.4,'whoosh'],[3.7,'mega'],[4,'splash'],[7.2,'engine'],[8.5,'thud'],[17.4,'chop2'],[17.9,'thud'],[19.4,'chop2'],[19.9,'thud'],[21.2,'chop2'],[23,'screech'],[33,'eerie'],[34.8,'n_heart']]})
