// ---------- STAGE M1: three moments, drawn with the real engine of the film ----------
// 1 · the smallest mine in the world
const tubY=t=>t<2.75?-52+3*sin(t*2.2):t<3.75?mix(-52,250,((t-2.75)/1)**1.7):250-26*abs(sin((t-3.75)*9))*exp(-5*(t-3.75))
const POPS=[[-430,1.55,1,0],[-560,1.8,1,1],[-300,2.05,1,2],[420,1.65,-1,1],[560,1.95,-1,0],[690,2.2,-1,3],[-700,2.3,1,0]]
const popper=(i,t)=>{const [x0,t0,d,k]=POPS[i],q=t-t0;if(q<0)return;const up=E(0,.5,q),x1=-d*(150+i%4*52),w=sat((q-.75)/(abs(x0-x1)/300)),x=mix(x0,x1,w),sq=SQ>.2&&w>=1;if(q<1.6){for(let j=0;j<4;j++)blob([x0-54+j*26,4,x0-42+j*26,-16-9*rand(j+i),x0-24+j*26,-18,x0-12+j*26,4],lit('#a9653a',(j%2?.1:-.1)),K,4)}
 c.save();c.beginPath();c.rect(x-200,-400,400,402);c.clip();push(x,q<.5?mix(112,-26*sin(up*PI),up):0);zom(k,i,t*(w<1?2.5:1.2)+i*.3,q<.6?'hop':w<1?'run':sq?'ears':'laugh',{d});pop();c.restore();if(w<1&&q>.7)stepDust(x,0,d,t+i);if(q<.7)for(let j=0;j<7;j++)dot(x0+(rand(j+i)-.5)*130*q*2,-10-150*q*rand(j+3)+230*q*q,7*(1-q),'#a9653a',K,2)}
const burrow=(s,t)=>{const x1=mix(330,108,E(.4,5.7,t)),y=300;push(0,0,0,s,1);blob([760,y-150,520,y-170,x1+80,y-150,x1,y-112,x1-4,y-40,x1+10,y+2,520,y+10,760,y+8],'#3a2114',K,13,.3);pop();for(let i=0;i<3;i++){const x=s*(x1+52+i*74);push(x,y);zom([0,1,3][(i+(s>0?1:0))%3],i+(s>0?4:0),t*1.3+i*.27,i<2?'hack':'push',{d:-s});pop();if(i===0){const ph=(t*1.3)%1;if(ph>.47&&ph<.66){const w=(ph-.47)/.19;sparkle(s*(x1+4),y-66,w*.4,8,'#ffe08a',1);for(let j=0;j<4;j++)rubble(s*(x1+10+40*w*rand(j)),y-70-60*w+120*w*w+10*j,8,j,'mud',w*5)}}}lite(s*(x1+130),y-90,150,'#ffd070',.5)}
LV.push({num:'1',title:'THIS MINE IS MINE',L:1,dur:7.0,nocard:1,noopen:1,hudT:.2,only:['za'],count:1,has:0,shaft:330,dark:t=>.04,card:6,
 cam:[[0,10,-105,1.3],[1.3,10,-105,1.38],[2.6,0,-70,1.28],[3.9,0,120,1.42],[5.4,0,190,1.62],[7.2,0,205,1.86]],lift:t=>tubY(t),sq:t=>E(2.85,3.0,t)*(1-E(4.3,4.8,t)),hide:()=>true,
 lines:[[.35,'za','This mine is mine.',1.7],[2.1,'za','...Hello?',.9],[5.15,'za','Occupied!',1.6]],warn:[[3.0,'SQUEEEAK!',0,196]],shake:[[1.5,7],[3.75,13],[5.6,5],[6.4,8]],
 spots:{za:t=>[0,tubY(t)-79,60]},
 behind(t){burrow(-1,t);burrow(1,t)},
 mid(t){const y=tubY(t),a=t<2.75?.05*sin(t*1.9):t<3.9?.1*sin(t*15):.03*sin(t*3)*exp(-(t-3.9)),m=t<1.5?0:t<2.7?1:t<4.3?1:t<5?0:1;for(const s of [-1,1])line(s*64,y-66,0,-232,K,7),line(s*64,y-66,0,-232,'#e8d2a0',3);push(0,y,a);tub(0,0,{},1);crewAt('za',-6,-52+(t>3&&t<4?9:0),{m,d:t<1.4?1:t<2.5?-1:t<5?1:sin(t*9)>0?1:-1,act:t>2.8&&t<4?'hang':t>5?'shovel':0});tub(0,0,{roll:t>2.75&&t<4.2?t*16:0},2);pop();if(t>3.5)dust(3.75,0,258,6,1,90);
  wallCrack(-96,232,E(4.6,6.9,t),1,3);wallCrack(96,226,E(4.9,7,t),-1,5);if(t>6.3){const w=E(6.3,6.5,t);for(const s of [-1,1]){push(s*(100-34*w),s>0?214:226,s>0?PI:0);curve([-10,-30,10,-12,13,2,10,16,-6,32],K,16,.6);curve([-10,-30,10,-12,13,2,10,16,-6,32],SV,8.6,.6);pop()}}},
 front(t){for(let i=0;i<POPS.length;i++)popper(i,t);squeal(-40,tubY(t)-2,SQ,330,4)},
 sfx:[[.1,'winch'],[1.5,'thud'],[1.6,'n_snap'],[1.85,'n_snap'],[2.2,'n_snap'],[2.75,'zip'],[2.9,'screech'],[3.3,'creak'],[3.75,'crash'],[4.6,'chop'],[5.1,'chop'],[5.6,'chop2'],[6,'chop'],[6.4,'n_glass'],[6.7,'drumfist']]})
// 8 · the pillar with a nose
const kx=t=>300-150*E(5.9,7.2,t),KT=3.05
const knA=t=>{const w=E(3.5,4.2,t),sn=E(4.35,4.75,t)*(1-E(4.95,5.1,t)),out=E(5.05,5.3,t);const r=[[-62,-96],[62,-96]],u=[[-60,-286],[70,-280]],p=[[-176,-250+20*sin(t*6)],[150,-300+14*sin(t*5)]],s=[[-190,-90],[170,-120]];return r.map((v,i)=>v.map((q,j)=>mix(mix(mix(q,u[i][j],w),s[i][j],out),p[i][j],E(5.9,6.6,t))))}
const FALL=[[360,5.35,54,-56],[452,5.5,62,-52],[530,5.62,46,-40],[382,5.7,46,-140],[466,5.82,52,-148],[530,5.95,40,-118],[424,6.05,46,-214],[500,6.15,40,-208],[330,6.2,34,-26],[462,6.25,36,-262]]
LV.push({num:'8',title:'MISTER KNOCKS',L:8,at:'bone',dur:9.2,nocard:1,hudT:.3,count:16,has:4,dark:t=>.36-.12*E(5,5.4,t)+.16*E(6,6.6,t),only:['za','vn','us','gb','pl','de','in','eg','it','ca','jp','kr','br','mx','ph','id'],knk:1,
 boss:{name:'MISTER KNOCKS',hp:[[3.9,1],[9.2,1]]},lost:t=>({'bone+':.9*E(5.5,6,t)}),
 cam:[[0,0,640,1.1],[.5,0,720,1.12],[2.1,90,1215,1.42],[3.3,190,1195,1.9],[4.3,190,1180,1.95],[5.2,200,1180,1.3],[6.4,330,1190,1.24],[7.5,440,1220,1.6],[9.2,500,1240,1.95]],
 crew:{za:[[-3,'crank']],vn:[[-3,['mud',-200],'lamp',0,1]],us:[[-3,'loop']],gb:[[-3,['rail',60+60],'tea',0,1],[1.5,['rail',180],'tea',0,1]],pl:[[-3,['bone',520],'hammer',0,1],[5.25,['bone',546],'scared',1,-1]],de:[[-3,['bone',462],'wrench',0,1],[5.1,['bone',496],'scared',1,-1]],kr:[[-3,['bone',568],'hammer',0,1],[5.4,['bone',596],'push',1,1]],
  in:[[-3,['bone',150],'scope',0,1],[3.6,['bone',140],'scared',1,1],[4.95,t=>[150-250*(1-exp(-3*(t-4.95))),FY.bone],0,1,1],[6.6,['bone',-180],'scared',1,1]],eg:[[-3,['x',226,FY.bone-138],'brush',0,1],[3.3,['x',226,FY.bone-138],'scared',1,1],[4.95,t=>[226-400*(1-exp(-2.6*(t-4.95))),FY.bone-max(0,138+180*(t-4.95)-900*(t-4.95)**2)],0,1,1],[6.6,['bone',-240],'scared',1,1]],
  br:[[-3,['bone',-330],'plank',0,1]],mx:[[-3,['bone',-470],'hammer',0,-1]],it:[[-3,'pot']],ca:[[-3,['ice',300],'ice',0,1]],jp:[[-3,['ice',-360],'hammer',0,-1]],ph:[[-3,['rail',-400],'crate',0,-1]],id:[[-3,['rail',400],'bucket',0,1]]},
 raid:[{f:'rail',s:1,n:6,from:-14,gap:.2},{f:'rail',s:-1,n:6,from:-14,gap:.2,mix:[1,0,3,2]},{f:'bone',s:-1,n:5,from:-14,gap:.2,mix:[0,3,1,2]},{f:'bone',s:1,n:7,from:-14,gap:.2,mix:[3,0,1,2,0]},{f:'mud',s:1,n:4,from:-14,gap:.2},{f:'mud',s:-1,n:4,from:-14,gap:.2},{f:'ice',s:1,n:4,from:-14,gap:.2},{f:'ice',s:-1,n:4,from:-14,gap:.2}],
 lines:[[1.75,'eg','This pillar has a nose.',1.5],[3.35,'in','Pillars do not blink.',1.25],[7.1,'kr','We are in the small part!',2.1]],warn:[[4.72,'ACHOO!',0,930]],shake:[[3.1,5],[4.85,22],[5.5,16],[5.9,20],[6.2,16],[8.6,6]],
 back(t){const q9=t-4.9;for(const [i,[u,v]] of [[196,0],[240,0],[218,-46],[218,-92]].entries()){const q=max(0,q9-i*.03),vx=-(260+90*i);if(q>1.6)continue;push(u+vx*(1-exp(-2*q))/1.4,min(FY.bone+v-150*q+700*q*q*(q>0?1:0),FY.bone-(q>0?0:-0)),-q*5*(q<.8?1:.8/q));crate(0,0,46);pop()}const x=kx(t),j=t>4.3&&t<4.85?.9*E(4.3,4.7,t):t>=4.85&&t<5.2?1:t>6?.5+.3*sin(t*7):0;knocks(x,FY.bone,{wake:E(3.0,3.4,t),a:knA(t),jaw:j,ph:max(0,t-5.9)*1.6,walk:t>5.9&&t<7.2,rot:t>4.3&&t<4.85?.07*E(4.3,4.75,t):t>=4.85&&t<5.4?-.16*(1-E(5,5.4,t)):0,cap:1,look:t<4.3?[-.7,.5]:[-.7,0]})},
 mid(t){const x=kx(t);
  const q=t-4.85;if(q>0&&q<.9){for(let i=0;i<16;i++){const u=rand(i)*.5-.25,d=560*(1-exp(-4*q))*(.5+.6*rand(i+4));puff(x-60-d*cos(u),FY.bone-170+d*sin(u)+40*q,50+130*q,i,.9*(1-q/.9))}for(let i=0;i<7;i++){const r=90+620*q-i*26;if(r>40){c.beginPath();c.arc(x-40,FY.bone-170,r,PI-.5,PI+.5);push();alpha(1-q/.9);paint(null,'#fff',9);pop()}}}
  // the roof he was holding
  const y0=FY.bone;if(t>5.1){for(let i=0;i<8;i++){const k=E(5.1+i*.03,5.5+i*.03,t),P=[290+i*46,y0-318+rand(i)*18];for(let q=1;q<5;q++)P.push(P[q*2-2]+(rand(i*3+q)-.5)*46*k,P[q*2-1]-(18+10*rand(i+q))*k);if(k>0)crackLine(P,8,k)}}
  for(const [i,[fx,t0,r,ly]] of FALL.entries()){const q=t-t0;if(q<0)continue;const h=330+ly,tl=.42,y=q<tl?y0-340+h*(q/tl)**2:y0+ly-8*abs(sin((q-tl)*12))*exp(-7*(q-tl));rubble(fx-100,y,r*1.15,i*7+2,'bone',q<tl?q*5:tl*5)}
  for(const [i,[fx,t0]] of FALL.entries())if(i%2)dust(t0+.42,fx-100,y0-30,4,1.2,120)},
 front(t){ // the pocket behind the stones: three friends and one lamp
  if(t>6){push();alpha(E(6,6.5,t));lite(540,FY.bone-96,120,'#ffd070',.4+.08*sin(t*9));pop()}},
 lamps:t=>t>5.6?[[545,FY.bone-50,150,1,''],[kx(t),FY.bone-200,260,.95,'']]:[[300,FY.bone-180,240,.9,'']],
 sfx:[[.1,'winch'],[.9,'chop'],[1.3,'chop'],[2.2,'shaker'],[2.6,'shaker'],[3.05,'eerie'],[3.4,'creak'],[4.3,'charge'],[4.85,'mega'],[5.4,'grind'],[5.6,'crash'],[5.95,'boom'],[6.25,'crash'],[7,'chop'],[7.5,'chop'],[8.2,'n_heart'],[8.7,'n_heart']]})
// MAX · what was under the last floor
const bY=t=>mix(4760,4120,E(1.9,4.2,t))-26*sin(max(0,t-4.2)*1.7),bS=.98
const bA=t=>{const y=bY(t),g=(d,t0)=>{const k=E(t0,t0+.55,t);return[mix(d*720,d*330,k),mix(-430,(3492-y)/bS,k)]};return[g(-1,3.5),g(1,4.1)]}
LV.push({num:'MAX',title:'THE BIG BELOW',L:15,at:'deep',dur:8.8,nocard:1,hudT:.2,count:25,has:7,hollow:1,shaft:3500,dark:t=>.3+.1*E(1.2,2.2,t),
 only:ALL.slice(),boss:{name:'THE BIG BELOW',hp:[[4.3,1],[8.8,.97]]},sun:t=>.3+.7*E(4.6,5.2,t),suna:t=>-.1+.11*E(4.3,5,t),
 cam:[[0,0,2000,1.12],[.25,0,2050,1.1],[1.75,0,3230,1.0],[2.6,0,3880,.78],[3.6,0,3880,.7],[5.1,0,3770,.68],[6.4,0,3750,.7],[7.3,-20,3440,1.3],[8.8,-46,3372,1.85]],rise:{za:96},
 crew:{za:[[-3,['ember',-112],0,1,1],[6.4,['ember',-98],'push',2,1]],vn:[[-3,['ember',-196],'lamp',0,1],[4,['ember',-184],'point',1,1],[6.4,['ember',-176],'cheer',2,1]],us:[[-3,['ember',110],'crate',1,1],[4,['ember',150],'scared',1,-1],[6.2,['ember',140],'hammer',2,-1]],gb:[[-3,['gem',120],'tea',0,1]],de:[[-3,['ember',640],'wrench',2,1]],kr:[[-3,'robo']],jp:[[-3,'prism']]},
 raid:['gem','glow','ember','ice'].flatMap((f,i)=>[1,-1].map(s=>({f,s,n:f==='ember'?9:8,from:-14,gap:.15,sd:i*3+(s>0?1:0),mix:f==='gem'?[4,0,4,3,1]:f==='glow'?[4,1,3,0,2]:f==='ember'?[3,4,0,3,2,1,4]:[0,1,2,3]}))),
 lines:[[4.7,'vn','That is not a floor.',1.7],[7.2,'za','Squeaky. Do your worst.',1.9]],warn:[[3.55,'IT CLIMBS!',0,950]],shake:[[1.9,8],[4.05,20],[4.65,20],[5.6,10],[6.3,12]],
 back(t){const y=FY.ember;rope(0,FY.glow-420,y-96);gems(0,y-100,58,3,['#8affee','#ffffff','#5ae0e8'],PI/2,.7,3,4);rails('ember',-250,-90);if(t>1.1){const o=E(1.4,1.9,t);if(t<2.4)for(const d of [-1,1])EYE(d*165,mix(4460,bY(t)-86,E(1.9,2.4,t)),76,'#ffb52e',[0,-.5],o*(1-E(2.2,2.4,t)))}if(t>1.9){below(0,bY(t),{s:bS,a:bA(t),jaw:.35+.5*E(4.3,5,t)+.15*sin(t*6),mill:1+2*E(4.6,5.4,t),look:[.1*sin(t),-.6]})}box(-120,y-6,240,16,vert(y-6,16,WL,WDN),K,4.6,4);rails('ember',-118,118);for(const q of [1,2])tub(4,y-12,{roll:t>7?t*9:0},q)},
 glowing(t){},
 sq:t=>E(7.3,7.6,t),
 mid(t){
  if(t>4.2){const a=bA(t);for(const [i,t0] of [[0,4.05],[1,4.65]])for(let j=0;j<5;j++){const q=t-t0-j*.05;if(q>0&&q<1.3)rubble((i?1:-1)*(300+j*40),3500+700*q*q,26-j*3,j+i*9,'ember',q*4)}wallCrack(-330,3474,E(4.1,4.8,t),1.5,4);wallCrack(330,3474,E(4.7,5.4,t),1.5,8)}
  // crates that did not hold on
  for(let i=0;i<4;i++){const q=t-5-i*.28;if(q>0&&q<1.15){push((i%2?60:-50)+i*10,3420+560*q*q,q*5+i);crate(0,18,44);pop()}}},
 front(t){const k=E(4.9,5.2,t)*(1-E(6.5,6.9,t));if(k>0){const y=bY(t)-500,g=E(5.05,5.2,t);beamLight(-292,FY.ember-62,0,FY.ember-66,k,30);beamLight(0,FY.ember-60,0,y,k*g,46);if(g>.5)for(let i=0;i<5;i++){const a=-2.7+i*.56+.1*sin(t*9+i);line(40*cos(a),y+40*sin(a),(120+90*(t*4%1))*cos(a),y+(120+90*(t*4%1))*sin(a),'#fff6c0',7*k)}}squeal(-36,FY.ember-16,SQ,420,4)},
 lamps:t=>[[0,bY(t)-60,760,t>2?.85:0,''],[0,3400,420,.9,''],[0,bY(t)-480,300,E(4.9,5.2,t),'']],
 last(t){const k=E(8.35,8.75,t);if(k>0){push();alpha(k);box(0,0,1920,1080,'#0a0612');pop()}},wrap:0,
 sfx:[[0,'zip'],[1.2,'n_heart'],[1.75,'n_heart'],[1.95,'eerie'],[2.2,'roar'],[3.3,'grind'],[4.05,'boom'],[4.65,'boom'],[5,'harp'],[5.5,'n_glass'],[6,'roar2'],[6.5,'creak'],[7.4,'screech'],[7.9,'creak'],[8.3,'screech']]})
