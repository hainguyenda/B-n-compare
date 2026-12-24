// ===================== The bottom =====================
// ---------- 14 ----------
const bonesX=t=>4300-SCROLL14(t),SCROLL14=t=>t<30?118*t:3540+20*(t-30)
LV.push({num:'14',title:'TOO DEEP',L:14,dur:42,pal:'hadal',news:[],guns:guns(14),
 cam:[[0,-100,-120,.95],[6,-100,-60,.8],[11,-60,100,.72],[15,-40,-140,1.2],[19.6,-60,-140,1.1],[22.4,0,-60,.7],[27,120,60,.7],[30,420,180,.72],[33,500,230,.72],[36,300,60,.6],[42,160,60,.56]],
 ups:t=>({tail:1}),thr:t=>t<29.4?.7:t<37?.15:1.8,scroll:t=>SCROLL14(t),floor:t=>700,depth:t=>2600+400*E(0,34,t),
 sub:t=>[0,20*sin(t*.5)-60*E(36,40,t),.02*sin(t*.7)-.08*E(36,39,t)],
 dark:t=>.66-.24*E(19.6,21,t)*(1-E(27,28.6,t)),lamps(t){const o=subLamps(),x=bonesX(t);if(t>28.6){o.push([x+70,480,(260+260*E(33.6,35,t))*E(29,29.6,t),1,''])}if(t>36)o.push([x+300,480,900*E(36,38,t),.6,'']);return o},
 flood:t=>({}),alarm:t=>E(36,36.4,t),power:(k,t)=>t>14.4&&t<15&&F%7<3?.3:1,
 crew:{au:[[-3,'helm']],id:[[-3,'dome',100,0,0,0,0,1],[11.4,'dome',104,'point',1,0,0,1],[15,'dome',90,'scared',1,0,0,1],[28,'dome',100,0,1,0,0,1]],de:[[-3,'coreR'],[13.6,'core',170,'push',2,0,0,1],[19.6,'core',170,'wrench',0,0,0,1],[23,'coreR']],it:[[-3,'med',40,0,0],[13.8,'med',30,'push',1,0,0,-1],[19.6,'med',34,'patch',0,0,0,-1],[24,'med',60,0,0]],us:[[-3,'tubeA'],[14.4,'torp',200,'push',1,0,0,1],[20,'tubeA']],jp:[[-3,'cab',40,'hammer',0,0,0,-1],[24,'cab',60,0,0]],vn:[[-3,'bay',30,0,0],[14,'bay',24,'push',1,0,0,-1],[20,'bay',40,0,0]],fr:[[-3,'prep'],[21,'gal',130,'tray',3]],pl:[[-3,'coilR']],eg:[[-3,'coilL']]},
 horde:[{side:'D',at:[[-900,-1100,0],[-500,-1150,0],[0,-1200,0],[500,-1150,0],[900,-1100,0]],src:[200,1000],from:20.4,to:26,gap:.13,mix:[0,1,2,4,6,0,1],v:520,pass:(q,z)=>[z.s[0]*.9+60*(rand(z.i*3)-.5)*q+50*sin(q*2+z.i),1000-300*q,-1.57],skin:['stone','drown']}],
 warn:[[36.2,'IT IS NOT A CAVE!',0,300]],
 lines:[[2.8,'au','No zombies.',1.4],[4.6,'id','I do not like it.',1.7],[8.4,'eg','So quiet...',1.5],[11.2,'id','Those are very big ribs.',2],[14.4,'de','The sea is pushing in!',1.8],[17,'it','Then push BACK!',1.6],[21.4,'us','Zombies! Hundreds!',1.7],[23.8,'tr','They are not stopping.',1.9],[26.2,'gb','They are running AWAY.',2],[30.6,'id','That rock just blinked.',2.1],[33.6,'au','Everybody be very quiet.',2.1],[38,'au','GO! GO! GO!',1.7]],
 shake:[[14.4,18],[15.6,12],[16.8,14],[18,10],[29.2,6],[36,28],[37,20],[38.4,20],[40,16]],
 inside(t){for(const [q,x,y,i] of [[14.4,-528,-RH-84,1],[15.6,236,-RH*0-80,2],[16.8,-488,RH-90,4],[18,220,RH-50,5]]){if(t>q)crackArt(x,y,.3*E(q,q+.2,t),1,i);if(t>q&&t<q+4)leak(x,y,x<0?0:PI,.45*(1-E(q+3,q+4,t)));const e=t-q;if(e>0&&e<.7){dot(x+(x<0?1:-1)*620*e,y+240*e*e,4,'#ffd9a0',K,2)}}},
 behind(t){const x=bonesX(t),r=E(36,40,t);moby(x-60*r,540-330*r+10*sin(t*26)*E(33.6,36,t)*(t<36.4?1:0),{d:1,s:1.35,part:'back',heart:t>36?1:0,hi:10,wave:r,eye:'#7affe8',hB:[-300+80*sin(t*2)*r,330]})},
 back(t){const x=bonesX(t),r=E(36,40,t),o=E(29,29.5,t);moby(x-60*r,540-330*r+10*sin(t*26)*E(33.6,36,t)*(t<36.4?1:0),{d:1,s:1.35,part:'front',life:t<29.1?0:1,wave:r,jaw:.05+.8*E(37,38.4,t),hF:[-250+120*sin(t*2)*r,430]});if(o<=0)return},
 mid(t){if(t>34&&t<40)for(let i=0;i<16;i++){const x=-300+i*110,e=((t-34)*.7+rand(i))%1;dot(x+40*sin(i+t),660-260*e,(26+30*rand(i))*(1-e),'#24345a',null)}},
 sfx:[[1,'eerie'],[6,'creak'],[9.4,'creak'],[12.4,'n_heart'],[14.4,'crash'],[15.6,'bolt'],[16.8,'bolt'],[18,'bolt'],[20.6,'n_swarm'],[29.1,'eerie'],[29.2,'boom'],[31.4,'n_heart'],[33,'n_heart'],[34.4,'grind'],[36,'mega'],[36.6,'roar'],[38,'roar2'],[38.4,'rocket']]})
// ---------- MAX ----------
const MS=2.15,mbX=t=>keyed([[0,-2900],[4,-2350],[7,-2050],[8.2,-1700],[9.4,-2100],[11.4,-1760],[12.4,-1960],[13.6,-1600],[16.6,1280],[45,1280],[46.6,900],[51,-1500],[54,-2300],[60,-2700]],t,1),mbY=t=>keyed([[0,-300],[13.4,-240],[16.4,-540],[45,-540],[49,-330],[51,-160],[53,60],[56.6,420],[60,440]],t,1)
const hrt=t=>{const u=10*96;return[mbX(t)-u*MS,mbY(t)+(-30+34*sin(T*1.1-3.4)*mbW(t)+160)*MS]},mbW=t=>1-E(44,50,t)
const podM=t=>{const h=hrt(min(t,44.6)),k=[[26,...POD],[27.4,-149,420],[30,h[0]+330,h[1]+240],[31.6,h[0]+150,h[1]+20],[43.2,h[0]+150,h[1]+20],[44.4,h[0]+260,h[1]+30],[46.4,-900,100],[49,-1050,60],[52.4,-900,260],[55,-420,330],[56.4,...POD],[99,...POD]];return[keyed(k,t,1),keyed(k,t,2)]}
const heartM=t=>{const h=hrt(min(t,43.2)),p=podM(t),k=E(43.2,43.9,t),q=[p[0]-120-20*sin(t*3),p[1]+70+10*sin(t*2)];return t<43.2?h:t<56.4?go(h,q,k):go(q,[-149,RH+210],E(56.4,57.6,t))}
const heartLamp=(x,y,s,on=1)=>{lite(x,y,300*s,'#ff5a7a',.7*on);push(x,y,.08*sin(T*2),s*(1+.05*sin(T*5)));poly([-38,-54,38,-54,52,-30,46,50,-46,50,-52,-30],'#3a2a40',K,7);dot(0,2,33,radial(0,2,36,'#ffffff','#ff9ab0','#e02a5a'),K,4);for(const u of [-26,0,26])line(u,-50,u,48,K,6);box(-52,-66,104,18,'#c9a03e',K,5,5);dot(0,-74,12,null,K,8);dot(0,-74,12,null,'#c9a03e',4);pop()}
LV.push({num:'MAX',title:'MOBY DREAD',L:15,dur:69,pal:t=>t<50?'dread':'dread',news:[],guns:guns(15),
 boss:{name:'MOBY DREAD',hp:[[2.6,1],[13,.97],[24,.95],[37,.9],[42.8,.35],[44.2,0]]},
 cam:[[0,-700,-60,.5],[4,-640,-60,.52],[8,-560,-60,.55],[12.4,-560,-60,.52],[14.6,-200,-100,.5],[17.4,-60,-140,.62],[22,-60,-140,.6],[25,-100,40,.9],[27.6,-260,100,.8],[31.4,-640,-160,.8],[34.4,60,-300,1.5],[37.2,60,-300,1.5],[38.6,-420,-140,.68],[43,-420,-140,.68],[45,-460,-100,.62],[47,-260,-60,.55],[51,-440,-40,.5],[55,-300,60,.72],[57.6,-140,20,.9],[60,-60,-80,.62],[64,20,-140,.72],[66,120,-340,1.5],[69,130,-350,1.6]],
 ups:t=>({tail:1}),thr:t=>t<16?1.7:t<44.6?.3:t<54?1.9:.4,scroll:t=>t<16?420*t:t<45?6720+30*(t-16):t<54?7590+480*(t-45):11910+40*(t-54),floor:t=>900-360*E(50,57,t),depth:t=>3000-100*E(50,69,t),
 sub:t=>[t<14?30*sin(t*1.3):0,t<14?40*sin(t*1.7):0,(t<14?.05*sin(t*1.7):0)+.05*sin(t*18)*exp(-1.6*abs(t-14.6))+.02*sin(t*23)*E(21,22,t)*(1-E(43,44,t))],
 calm:1,dark:t=>.5*E(0,.5,t)+.16*E(15,16.4,t)-.3*E(52,58,t),
 lamps(t){const o=subLamps(),x=mbX(t),y=mbY(t);if(t<44)o.push([x+150,y-150,620,1,'']);if(t<44.6||t>46)o.push([...heartM(t),t>56?260:420,.95,'']);if(t>26&&t<56.4){const p=podM(t);o.push([p[0],p[1],190,1,''])}if(t<15)o.push([x+700,y-60,900,.7,'']);if(t>52)o.push([mbX(t)+600,mbY(t),1200*E(52,57,t),.55,'']);return o},
 alarm:t=>E(13.6,14,t)*(1-E(17,18,t))*.8+E(21,21.6,t)*(1-E(24.4,25,t))+E(47,47.4,t)*(1-E(51,52,t)),
 power(k,t){if(k==='map')return t<36.6?1:0;return t>33&&t<36.6?(rand(floor(t*8)+k.length)<.3?.35:.75):1},
 crew:{au:[[-3,'helm'],[23.6,'dock',114,0,2],[56.6,'dock',114,'cheer',3,0,1],[58.6,'cab',150,'cheer',3],[63.6,'gal',30,0,0]],ph:[[-3,'noseL'],[23.6,'helm']],kr:[[-3,'sonarD'],[24,'dock',150,0,0],[56.8,'dock',130,0,3,0,1],[57.6,'sonarD']],vn:[[-3,'torp',60,'tube',2],[22.6,'dock',90,0,2],[57,'dock',96,'cheer',3,0,1],[60,'dock',60,'cheer',3]],
  za:[[-3,'reel2']],sa:[[-3,'reel']],ar:[[-3,'chart'],[34.6,'map',160,0,1,0,0,-1],[35.8,'tow',40,0,1,0,0,1],[62,'map',70,0,0,0,0,-1]],co:[[-3,'coreL']],ng:[[-3,'coreR']],de:[[-3,'tow',84,'wrench',0,0,0,1],[34.4,'tow',96,0,2,0,0,1],[36,'tow',98,'pull',2,0,0,-1],[38,'tow',84,0,0]],pl:[[-3,'coilR']],eg:[[-3,'coilL']],
  id:[[-3,'dome',100,'scared',1,0,0,-1],[16,'dome',96,'point',1],[24,'dome',90,0,0,0,0,1],[56,'dome',90,'cheer',3]],gb:[[-3,'peri'],[33,'gal',150,0,1],[56,'gal',150,'cheer',3],[62,'tow',96,0,0,0,0,1]],fr:[[-3,'gal',90,'hold2',1,0,0,1],[58,'gal',90,'cheer',3]],
  tr:[[-3,'rackT']],us:[[-3,'tubeA'],[57,'torp',180,'cheer',3]]},
 hide:(n,t)=>['au','kr','vn'].includes(n)&&t>25.6&&t<({au:56.6,kr:56.8,vn:57})[n],podAway:t=>t>26&&t<56.4,noPod:t=>t>26&&t<56.4,
 horde:[{side:'L',from:-4,to:12,gap:.4,mix:[0,2,6,6],rate:[[3,2]],kill:3,v:380},{side:'U',from:17,to:44,gap:.36,mix:[0,1,2,4],rate:[[19,2]],kill:19,src:[-100,-760],v:200},{side:'D',from:18,to:44,gap:.5,mix:[1,2,4],rate:[[20,1.6]],kill:20,src:[0,560],v:200},{side:'R',from:18,to:43,gap:.5,mix:[0,2,3,6],rate:[[20,1.6]],kill:20,src:[1250,-100]}],
 sweeps:[[44.2,0,0,2400,'knock',2200]],
 bossShots:[[2.8,12.6,.28,['torp','harp','flak']]],aim:t=>[mbX(t)+500,mbY(t)+20,420],
 warn:[[2.8,'IT IS ALL HOLES!',0,300],[13.7,'IT IS EATING US!',0,300],[21.2,'THE RIBS ARE CLOSING!',0,300],[33.2,'NOT ENOUGH POWER!',0,300],[47,'THE MOUTH IS CLOSING!',0,300]],
 lines:[[5,'us','We are shooting through it!',2],[8.4,'th','Faster! FASTER!',1.7],[17.4,'id','We are in its belly.',1.8],[19.4,'fr','It HAS no belly!',1.7],[23,'kr','That light! That is its heart!',2.2],[25.2,'au','Little boat. With me.',1.6],[28.4,'sa','Line is out!',1.6],[31.6,'au','Hooked! PULL!',1.6],[34.9,'de','Then one room goes dark.',1.7],[36.8,'ar','My maps...',1.2],[39,'za','More! It is moving!',1.8],[42.2,'co','GIVE IT EVERYTHING!',1.7],[45.2,'ph','Leave the way we came!',1.9],[49.4,'gb','Where is the little boat?!',1.8],[53.4,'vn','Wait for us!',1.6],[57.6,'jp','Twenty-five. All of them.',2.1],[63.2,'gb','Who turned off this light?',2.1],[66,'ar','...I live here now.',2.2]],
 spots:Object.fromEntries(['au','kr','vn'].map(n=>[n,t=>t>25.6&&t<56.5?[podM(t)[0]+20,podM(t)[1]-24]:null])),
 shake:[[1.4,14],[8.2,24],[11.4,22],[14.2,30],[16,24],[21.2,18],[22.6,14],[24,12],[31.6,10],[39,12],[40.6,14],[42.4,16],[43.2,28],[44.2,24],[47.6,18],[49.6,24],[53.6,26],[55,18],[56.4,8]],
 back(t){moby(mbX(t),mbY(t),mbO(t,'back'));},
 mid(t){moby(mbX(t),mbY(t),mbO(t,'front'));
  const [px,py]=podM(t),h=heartM(t);
  if(t>28&&t<44.4){const a=toW(-500,40),k=E(28,31.4,t),b=k<1?[px-90,py+20]:[h[0]+20,h[1]+60];ropeTo(a[0],a[1],b[0],b[1],t<33?60*(1-E(31.4,33,t))+8:5*sin(t*34),8)}
  if(t>=43.2)heartLamp(h[0],h[1],MS*mix(1,.52,E(43.4,45,t)));if(t>43.4&&t<56.6)ropeTo(px-60,py+22,h[0],h[1]-60*MS*.6,10,5);if(t>=56.4)ropeTo(...toW(-149,RH+20),h[0],h[1]-70,4,5)
  if(t>26&&t<56.4){const pull=t>31.4&&t<43.6;pod(px+(pull?8*sin(t*25):0),py,.06*sin(t*3),{d:t<44?-1:1,s:1.15,out:E(26,26.5,t)*(1-E(55.8,56.35,t)),crew:['kr','au','vn'],mood:pull?2:3,v:t>33?1.7:1.2,reach:go2([[104,34],[96,50]],[[104,20],[100,44]],E(31.4,31.9,t)*(1-E(43.2,43.6,t))),grip:pull?.1:.4})}
  if(pullOn(t))for(let i=0;i<5;i++)if(rand(i+(F>>2))<.4)sparkle(h[0]+60*(rand(i*3)-.5),h[1]-130,(t*3+i*.2)%.5,8,'#ffb0c0',1.6);
  if(t>43.2)shock(...hrt(43.2),t-43.2,900,'#ff9ab0');for(const q of [50.6,52,53.6,55])for(let i=0;i<12;i++){const e=t-q;if(e>0&&e<2.4){const x=mbX(t)-1800+i*220;dot(x+120*(rand(i+q)-.5),560-220*e+60*sin(i),(50+50*rand(i*3+q))*(1-e/2.4),'#4a5a86',null)}}
  if(t>54){const k=E(57,62,t),R=mbX(60);for(let i=0;i<18;i++){const x=mbX(t)-1700+i*150,g=E(56.6+i*.14,58.6+i*.14,t);if(g>0){push(x,mbY(t)+(i<12?-60:-150)*1,0,g);grow('coral',i*7+2,150+60*rand(i),['#ff6fa0','#ffb03a','#5ad0c0','#c98aff']);pop()}}if(k>0)for(let i=0;i<4;i++)fish(mbX(t)-900+i*420+60*sin(t*.8+i),mbY(t)-330-60*(i%3),2*k,['#ffb03a','#ff6fa0','#5ad0ff','#ffe27a'][i],1,i)}},
 fit(t){if(t>61.5){const e=E(62.4,63,t);if(e>0)for(const d of [-1,1]){const x=64+70,y=-2*RH-28;const b=(t+.4)%2.7<.12?0:1;dot(x+d*8,y,6.4,'#fff',K,2,6.4*b);if(b)dot(x+d*8-1.5,y,2.8,K)}}},
 over(t){plate(t,34.6,38,'ONE ROOM GOES DARK',960,960);plate(t,57,61,'25 / 25 ON BOARD',960,960,['#35a86a','#17603f']);const w=E(43.2,43.3,t)*(1-E(43.3,44.2,t));if(w>0){push();alpha(w*.8);box(0,0,1920,1080,'#ffe0ea');pop()}},
 sfx:[[.3,'roar'],[1.4,'mega'],[4.6,'grind'],[8.2,'n_snap'],[9.6,'roar2'],[11.4,'n_snap'],[13.6,'roar'],[14.2,'mega'],[16,'boom'],[18,'n_heart'],[19.4,'n_heart'],[21.2,'grind'],[22.8,'grind'],[26,'thud'],[26.4,'engine'],[28,'harp'],[31.4,'thud'],[32,'winch'],[33.2,'poweroff'],[36.6,'n_switch'],[37.4,'charge'],[38.2,'winch'],[39.6,'winch'],[41,'winch'],[42.4,'winch'],[43.2,'mega'],[43.6,'n_glass'],[44.2,'sonic'],[45.4,'rocket'],[47.4,'grind'],[49.6,'n_snap'],[50.6,'boom'],[52,'boom'],[53.6,'mega'],[55,'boom'],[56.4,'thud'],[57,'win'],[63,'drip'],[65.4,'drip']]})
function pullOn(t){return t>31.6&&t<43.2}
function mbO(t,part){const alive=t<44.2,snap=(q)=>E(q-.9,q-.15,t)*(1-E(q-.12,q,t)),J=max(snap(8.2),snap(11.4),E(12.6,13.6,t)*(1-E(15.4,16.2,t)),t>45.4?.95*(1-E(46.8,50.4,t)):0,.12+.05*sin(t*3)*(alive?1:0)),row=t<44?1:0
 return{d:1,s:MS,part,jaw:J,life:alive?1:0,heart:t<43.2?1:0,hi:10,wave:mbW(t),close:.5*E(21.2,30,t)+.3*sin(t*4)*.2*E(21,22,t)-.3*E(44,46,t),rib:1,a:.05*sin(t*.9)*row*(t<16?1:.2)+.0,hF:[-250+150*sin(t*1.9)*row,430+70*cos(t*1.9)*row],hB:[-300+150*sin(t*1.9+.8)*row,330+60*cos(t*1.9+.8)*row]}}
// ---------- Outro ----------
const O1=8.2,O2=12.4,O3=15.2,O4=18.2
function runs(parts,x,y,s,a,rise=0){if(a<=0)return;push(x,y+rise*(1-a));alpha(a);c.font=s+'px '+F1;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';const w=parts.map(([t])=>c.measureText(t).width);let k=-w.reduce((p,q)=>p+q,0)/2;for(const [i,[t,col]] of parts.entries()){c.lineWidth=s*.22;c.strokeStyle='#0c1a30';c.strokeText(t,k,3);c.fillStyle=col;c.fillText(t,k,0);k+=w[i]}pop()}
function subButton(x,y,k,t){push(x,y,0,k*(1+.018*sin(t*4)));const w=480,h=110;lite(0,0,330,'#ffb347',.45,150);box(-w/2,-h/2+9,w,h,'#5a0c26',K,6,h/2);box(-w/2,-h/2,w,h,vert(-h/2,h,'#ff4a55','#d5172c'),K,6,h/2);box(-w/2+30,-h/2+11,w-60,15,'#ffffff40',null,0,8);c.font='66px '+F1;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#7a0f22';c.strokeText('SUBSCRIBE',0,5);c.fillStyle='#fff';c.fillText('SUBSCRIBE',0,2);pop()}
const OUTPOS=ALL.map((n,i)=>i<13?[-1010+i*180,330]:[-920+(i-13)*180,500])
LV.push({num:'25',tag:'ALL',title:'REEF MORNING',L:15,dur:24,pal:'dawn',nohud:1,nocard:1,wrap:0,
 cam:[[0,70,-160,.62],[4.6,70,-40,.7],[24,70,-46,.69]],guns:[],ups:()=>({tail:1}),thr:()=>.15,scroll:()=>400,floor:()=>420,power:k=>k==='map'?0:1,head:()=>.4,sub:t=>[40,-90,0],calm:.6,podAway:()=>false,
 crew:Object.fromEntries(ALL.map((n,i)=>[n,[[-3,'cab',100,0,0]]])),hide:()=>true,
 behind(t){moby(1080,330,{d:1,s:1.05,part:'back',heart:0,life:0,wave:0,flip:0,n:13});moby(1080,330,{d:1,s:1.05,part:'front',life:0,jaw:.02,wave:0,flip:0,n:13});for(let i=0;i<13;i++){push(-60+i*140,330-(i<8?60:190),0);grow('coral',i*7+2,130+60*rand(i),['#ff6fa0','#ffb03a','#5ad0c0','#c98aff']);pop()}heartLamp(1010,120,.62)},
 mid(t){const slab=(x,y,w)=>{box(x,y,w,30,vert(y,30,'#ffe0b0','#c98a5a'),K,4.4,14);for(let i=1;i<w/70;i++)dot(x+i*70,y+15+6*(i%2),5,'#a8683a')};slab(-1100,330,2370);slab(-1020,500,2220)
  for(const [i,n] of ALL.entries()){const [x,y]=OUTPOS[i];const m=floor((t+i*.7)/2.6),ac=j=>(j+i)%3?'wave':'cheer',d=i%2?1:-1;crewBall(n,{x,y,k:'act',act:ac(m),mood:3,d,t0:m*2.6-i*.7,prev:{k:'act',act:ac(m-1),d}},{r:54})}
  for(let i=0;i<8;i++)bubbles(-1000+i*290,560,4,{h:900,w:40,r:9})},
 over(t){
  const a=sat((t-.6)/.35)*(1-E(O1-.5,O1-.1,t));if(a>0){push(960,112,-.012+.008*sin(t*1.4),1+.7*(1-sat((t-.6)/.35))**2);alpha(a);label('EVERYBODY MADE IT!',0,0,126,'#ffd24a',K,26,'center',F1);pop()}
  const b=E(2.4,2.9,t)*(1-E(O1-.5,O1-.1,t));if(b>0){push(960,214);alpha(b);label('25 COUNTRIES. ONE SUBMARINE. ONE LIGHT STILL OFF.',0,0,44,'#fff',K,11,'center',F1);pop()}
  const nm=E(1.2,1.8,t)*(1-E(O1-.4,O1,t));if(nm>0){push();alpha(nm);for(const [i,n] of ALL.entries()){const [x,y]=OUTPOS[i];label(NAME[n].toUpperCase().replace('UNITED STATES','USA').replace('UNITED KINGDOM','UK'),960+(x-cam.x)*cam.z,540+(y+26-cam.y)*cam.z,NAME[n].length>11?16.5:20,'#fff',K,5.5,'center',F1)}pop()}
  if(t<O1)return
  // thank-you board: the text stays high, both lower corners are free for end-screen videos
  // the board and the button step aside for the QR card; the lower left corner stays free for an end-screen video
  const as=E(O2-.1,O2+.5,t);push(mix(960,646,as),56,0,mix(1,.84,as));push(-960,-56)
  const g=E(O1,O1+.5,t),h=mix(236,330,E(O2-.1,O2+.4,t));push(960,56+h/2,0,.94+.06*g);push(-960,-56-h/2);alpha(g*.94);box(250,63,1420,h,'#061a2f66',null,0,30);box(250,56,1420,h,vert(56,h,'#2a6a8ae8','#12304aee'),K,6,28);box(260,66,1400,h-20,null,'#ffd98a',2.6,20);pop();pop()
  const f1=1-E(O2-.4,O2-.05,t);runs([['Thank you for ','#fff'],['diving with us.','#ffe08a']],960,132,82,E(O1+.2,O1+.6,t)*f1,18);runs([['It means more than you know.','#c8f0ff']],960,232,62,E(O1+1.1,O1+1.5,t)*f1,18)
  runs([["We're a small channel, and every subscriber",'#fff']],960,126,62,E(O2+.2,O2+.6,t),18);runs([['is ','#fff'],['one more light in the dark.','#ffe08a']],960,206,72,E(O2+.7,O2+1.1,t),18);runs([['Subscribe to ','#fff'],['Countries by Kai','#ffe08a'],[' and turn yours on?','#fff']],960,308,60,E(O3+.1,O3+.5,t),18)
  // a bubble with a light inside floats up and becomes the button
  if(t>O2-.6&&t<O3+.5){const e=E(O2-.6,O3-.4,t),X=mix(1500,960,e)+16*sin(t*2)*(1-e),Y=mix(1160,520,e);push();alpha(1-E(O3+.1,O3+.45,t));lite(X,Y,200,'#ffe08a',.9);dot(X,Y,66,'#fff2b066','#ffffff',6);dot(X-24,Y-26,13,'#ffffffdd');dot(X,Y,20,'#fff6cc');pop()}
  if(t>O3){const q=t-O3,k=sat(q/.5),z=k>=1?1:1+2.4*(k-1)**3+1.4*(k-1)**2,al=1-sat(q/.9);if(al>0){lite(960,520,520*(.4+q),'#ffe08a',.85*al);for(let i=0;i<26;i++){const u=i*TAU/26,d=(160+320*rand(i+4))*(1-exp(-4.2*q));bub(960+cos(u)*d*1.3,520+sin(u)*d*.5-60*q*q,12*al+2,al)}}subButton(960,mix(520,476,E(0,.5,q)),max(.05,z),t);if(t>O4){push();alpha(E(O4,O4+.4,t)*.86);box(560,560,800,80,'#12304a',K,4,22);pop();runs([['Next time: ','#ffe08a'],['who left the water running?','#fff']],960,600,46,E(O4,O4+.4,t),14)}}
  pop();pop();qrCard(1424,16,E(O2,O2+.45,t),12)},
 sfx:[[.6,'win'],[8.3,'card'],[15.2,'bell'],[15.4,'win']]})
