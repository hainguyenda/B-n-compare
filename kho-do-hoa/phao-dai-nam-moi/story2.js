// ---------- the opening: real pictures from later, never the last host and never midnight ----------
const INTRO=3.6 // seconds of the comment and the hearts, before the hook
LV.push({num:'?',title:'',L:11,intro:INTRO,dur:INTRO+11.5,nohud:1,hook:[
 [11,9.6,2.1,{cam:q=>[mix(1060,770,q/2.1),-165,mix(1.5,1.62,q/2.1)],badge:['RUN!',960,150,.9]}],[5,14.62,1.95,{cam:q=>[1690+10*sin(q*50)*(1-E(.2,.7,q)),mix(-880,-650,E(.2,.85,q)),mix(1.32,1.5,q/2)],badge:['THE ROPE!',960,130,.25]}],
 [1,3,2,{sil:'#ffb84a',cam:q=>[10,-190,1.9+.05*q],title:'LEVEL 1 ?',ask:[1290,560]}],
 [9,34,2,{sil:'#5af0e8',cam:q=>[0,-560,.86+.02*q],title:'LEVEL 9 ?',ask:[1420,590]}],
 [13,38,2,{sil:'#ff6ab0',cam:q=>[0,-780,.62+.012*q],title:'LEVEL 13 ?',ask:[1440,600]}],
 [15,2.6,1.45,{sil:'#201018',cam:q=>[0,-400,.9],title:'LEVEL MAX ?',year:'2026',eyes:(q,op)=>{hookEye(720-8*q,430,112+8*q,op*.9,['#ffffff','#ffe0a0','#c8801a'],.16,[.1,.1]);hookEye(1200+8*q,430,112+8*q,op*.9,['#ffffff','#ffe0a0','#c8801a'],-.16,[-.1,.1])}}]],
 intro_sfx:[[.02,'n_good'],[.3,'whoosh'],[.9,'whoosh'],[1.32,'n_stomp'],[1.62,'whoosh'],[1.78,'n_pop2'],[1.84,'win'],[1.95,'n_pop2'],[2.12,'n_pop2'],[2.3,'n_pop2'],[2.5,'magic'],[2.62,'harp']],
 sfx:[[.05,'n_crash'],[.4,'roll'],[1,'alarmx'],[1.5,'thud'],[2.28,'n_snap'],[2.5,'creak'],[3.2,'screech'],[4.1,'thud'],[4.4,'drumfist'],[6.1,'thud'],[6.4,'drumfist'],[8.1,'thud'],[8.4,'drumfist'],[10.1,'eerie'],[10.2,'bell']]})
const ez=(a,b,u)=>mix(a,b,sat(u)*sat(u)*(3-2*sat(u)))
// ---------- 1 · 11:45 ----------
LV.push({num:'1',title:'THE LITTLE STREET CLOCK',L:1,dur:42,min0:-15,news:['gb'],has:0,rise:{works:[33.4,2.8]},lp:t=>1-E(6.6,10.2,t),
 key:t=>sumK([[0,1.4],[6,1.4],[8,0],[11.2,0],[12,1.6],[14.6,1.6],[15,0],[24.2,0],[25,3],[29,7],[33.4,12],[36.4,2],[42,1.2]],t),
 cam:[[0,40,-190,1.5],[4,60,-170,1.75],[6.4,0,-300,.86],[10.4,0,-300,.86],[12,-560,-150,1.35],[14.6,-300,-150,1.5],[20,40,-150,1.55],[24,60,-170,1.5],[28,40,-190,1.25],[32.6,20,-190,1.3],[36,0,-280,1.05],[42,30,-330,1.2]],
 crew:{gb:[[-3,'key',0,0],[8.6,'key',0,1],[11,'key',0,0],[15,'key',0,1],[24.4,'key',0,1],[36.6,'key',0,1],[38,['works',178,172],'lookup',1,1]]},
 fight:[[18,'bop','street',-1,'gb',{x:-215,close:1.75,far:1700}],[22.6,'bop','street',1,'gb',{x:290,k:1,close:1.75,far:900}]],
 crowd:[{n:7,from:10.6,gap:.7,x0:-900,stairs:1,x:[-560,-190],act:'stand',until:33.6,how:'fling',vx:-330,vy:-560,spr:.35,mix:[0,2,1,0,3,1,0],v:120},{n:6,from:17,gap:.6,x:[200,560],side:1,far:1100,act:'stand',until:33.6,how:'fling',vx:330,vy:-560,spr:.35,mix:[1,0,2,0,1,3],v:150},{n:4,from:-9,x:[-1500,-1250],act:'dance'}],
 lines:[[3,'gb','Fifteen minutes. Plenty of time.',2.3],[9.4,'gb','Who switched off the year?',2.2],[12.6,'gb','Oh. Guests.',1.7],[19.8,'gb','You are NOT on the list!',1.9],[25.4,'gb','Wind, wind, wind...',2],[29.6,'gb','Why is the ground humming?',2.2],[37.8,'gb','It is only the TOP!',2.4]],
 warn:[[7.4,'BLACKOUT!'],[24.2,'THEY WANT THE LIGHT!']],shake:[[33.4,14],[36.3,9]],
 sfx:[[.6,'winch'],[2.6,'winch'],[5,'bell'],[6.6,'poweroff'],[7.6,'poweroff'],[8.6,'poweroff'],[10.4,'eerie'],[12,'winch'],[25,'winch'],[27,'winch'],[29,'engine'],[31,'engine'],[33.4,'grind'],[36.2,'thud'],[37.4,'poweron']]})
// ---------- 2 · 11:46 ----------
LV.push({num:'2',title:'SOMEBODY LIVES INSIDE',L:2,dur:42,min0:-14,news:['in','us'],join:{in:3.2,us:10.4},has:1,rise:{bell:[37.6,2.6]},
 ga:t=>sumK([[0,.6],[27.6,.6],[28,0],[34.4,0],[35.2,1.6],[43,1.2]],t),key:t=>sumK([[0,1.2],[13,1.2],[13.2,0],[34.4,0],[35.2,2.6],[43,1.4]],t),
 cam:[[0,30,-280,1.25],[3.4,-60,-110,1.9],[6.2,-40,-120,1.8],[7.4,640,-150,1.3],[10,330,-160,1.4],[13,120,-170,1.45],[20,-60,-190,1.4],[24.6,60,-190,1.45],[28,-20,-110,1.9],[34,-10,-110,1.95],[37.4,0,-260,1.05],[43,0,-330,1.05]],
 crew:{gb:[[-3,'key',0,0],[13.4,['works',178,172],'lookup',1,1],[34.4,'key',0,0]],in:[[-3,['works',-64],'wrench',0,1],[3.2,['works',-20],'wave',3,1],[6.4,['works',-64],'wrench',0,1],[28.2,['works',-10],0,1,1],[30,['works',0],'tug',2,1],[33.4,['works',-14],'cheer',3,1],[35.4,['works',-64],'hammer',0,1]],us:[[-3,['street',1700,0],0,1,-1],[4.4,['street',250,0],0,1,-1,{v:275}],[9.7,['works',110],'cheer',3,-1,{v:275}]]},
 fight:[[16.4,'horn','works',1,'us',{close:1.75}],[20.4,'horn','works',-1,'us',{k:1}],[23.6,'bonk','works',1,'gb',{k:0,close:1.65}],[26.4,'bonk','works',-1,'us',{k:2}]],
 crowd:[{n:7,from:4.6,gap:.32,x0:2050,x:[320,640],act:'bang',until:36.6,how:'go',out:1,mix:[0,1,2,3,0,1,2],v:262},{n:5,from:9,gap:.5,x:[-620,-330],act:'bang',until:36.6,how:'go',mix:[1,0,3,0,2]}],
 lines:[[3.3,'in','You finally wound it!',2],[5.5,'in','I oil these gears every day.',2],[7.6,'us','Party behind me! BAD party!',2.1],[11.4,'us','Is this thing a house?',2],[14,'gb','Every turn, one more floor.',2.1],[17.2,'us','Happy new... GET OFF!',1.8],[28.6,'in','The gears are stuck!',2],[32,'in','Who drops a HAT in a clock?',2.3],[40.2,'us','And what is under THIS one?',2.4]],
 warn:[[29,'NO GEARS! NO FLOORS!']],show:[[14.6,'PARTY HORN','UNROLLS IN YOUR FACE']],shake:[[37.6,9],[40.1,8]],
 inside(t){if(t>27.6&&t<35.4){const y=at('works',0,0)[1],q=E(33.2,33.7,t);push(mix(24,-14,q),y-66-46*q,-.3+q*.3);poly([-20,14,0,-34,20,14],PK,K,4);pathL([-12,-4,10,-12],'#fff',4);dot(0,-36,6,'#fff',K,2.4);pop()}},
 sfx:[[3.1,'n_snap'],[5,'hammer'],[9.8,'thud'],[27.7,'grind'],[28,'creak'],[31,'creak'],[33.3,'n_pop2'],[34.6,'winch'],[35.4,'engine'],[37.6,'grind'],[40.2,'thud']]})
// ---------- 3 · 11:47 ----------
const CB0=[-1900,-820],CB1=[-60,-590],cbY=(x,sg=0)=>mix(CB0[1],CB1[1],(x-CB0[0])/(CB1[0]-CB0[0]))+sg*sin((x-CB0[0])/(CB1[0]-CB0[0])*PI)
const g3x=t=>t<20?-1290:mix(-1290,-372,E(20,29.4,t)),g3sag=t=>40-34*E(17.4,17.7,t)+16*exp(-3*max(0,t-17.6))*sin(max(0,t-17.6)*17)*(t>17.6?1:0),g3at=t=>{const x=g3x(t),k=E(28,29.6,t);return[x,mix(cbY(x,g3sag(t))+190,at('bell',0,-FH.bell)[1],k),.05*sin(t*1.3)*(1-k)+(t>17.6&&t<22?.12*exp(-1.4*(t-17.6))*sin((t-17.6)*8):0)]}
function gondola(x,y,a,front){push(x,y,a);if(!front){line(0,-190,0,-140,K,11);line(0,-190,0,-140,SV,5);dot(0,-190,15,GD,K,4.4);box(-84,-140,168,134,'#3a2a6a',K,5,20);box(-66,-40,132,14,WDN,K,3.4,4)}else{c.beginPath();c.roundRect(-92,-146,184,146,24);c.roundRect(-76,-128,68,96,14);c.roundRect(8,-128,68,96,14);c.fillStyle='#e8465a';c.fill('evenodd');paint(null,K,5);box(-92,-26,184,12,GD,K,3.4);box(-92,-150,184,16,'#a82a48',K,4.4,8)}pop()}
const g3z=(i,x0,v,sd)=>({k:i%2,way:'at',row:1,t0:2,tk:17.72+.1*i,how:'fling',vx:-70-30*i,vy:-190,spin:-5,sd,at:t=>{const x=min(-1420-i*95,x0+v*(t-2)),y=cbY(x,g3sag(t));return{x,y:y+100,pose:'grab',a:.1*sin(t*5+i),d:1,ph:t*2}}})
LV.push({num:'3',title:'THE LAST CABLE CAR',L:3,dur:45,min0:-13,news:['jp','kr'],join:{jp:29.6,kr:29.6},has:2,
 key:t=>sumK([[0,1.2],[16.6,1.2],[17.4,1],[20,4],[29,4],[30,1],[46,1]],t),ga:t=>sumK([[0,.6],[19,.6],[20,2.2],[29,2.2],[30,.6],[46,.6]],t),rings:[37.4,41.2],
 cam:[[0,0,-330,1],[2.9,-1240,-640,1.35],[7.6,-1300,-640,1.45],[9,-160,-420,1.15],[12.6,-60,-430,1.4],[16.2,-60,-430,1.4],[17.2,-1380,-650,1.25],[19.6,-1290,-620,1.25],[23,-760,-560,1.0],[28.6,-330,-420,1.25],[32,-120,-300,1.6],[36.6,-20,-290,1.6],[38.4,0,-230,.92],[46,0,-330,.95]],
 crew:{gb:[[-3,'key',0,0]],us:[[-3,['bell',-60],'lookup',0,-1],[8.6,['^bell',-226],'point',1,-1],[12.8,['^bell',-150],'tug',2,-1],[20,['^bell',-214],'cheer',3,-1],[31,['works',60],'clap',3,1]],in:[[-3,['works',-64],'wrench',0,1],[9.4,['^bell',-216,0],0,1,-1],[11.4,['^bell',-216],'hammer',0,1],[17.2,['works',-64],'wrench',0,1]],
  jp:[[-3,t=>{const g=g3at(t);return[g[0]-34,g[1]-10]},'scared',1,-1,{in:1}],[29.8,['^bell',-226],0,3,1,{direct:1}],[31.2,'log',0,0]],kr:[[-3,t=>{const g=g3at(t);return[g[0]+36,g[1]-10]},'scared',1,-1,{in:1}],[30.2,['^bell',-214],0,3,1,{direct:1}],[32.2,'drum',0,3]]},
 hide:(n,t)=>(n==='jp'||n==='kr')&&t<29.8,
 zeds:()=>[g3z(0,-1890,46,5),g3z(1,-1960,44,18),g3z(2,-2040,43,31)],
 fight:[[25.4,'bonk','bell',1,'us',{k:0}],[35.4,'horn','bell',1,['in','us'],{}]],
 crowd:[{n:6,from:-9,x:[300,640],act:'bang',until:37.5,how:'ears',spr:.25,mix:[0,1,2,0,3,1]},{n:7,from:-9,x:[-660,-290],act:'bang',until:37.5,how:'ears',spr:.25,mix:[2,0,1,3,0,1,0]},{n:5,from:33,gap:.3,x:[340,560],act:'bang',until:41.3,how:'ears',mix:[1,0,2,0,1]}],
 lines:[[3.2,'kr','Is it moving?',1.6],[4.9,'jp','No. But THEY are.',1.9],[9.6,'us','Two friends on a string!',2],[12.6,'in','Our gears can pull it.',1.9],[17.9,'jp','WHOA!',1.3],[21.4,'us','Reel them in!',1.8],[29.9,'jp','Lovely ride. Never again.',2],[32.6,'jp','This bell has no voice.',1.9],[35.4,'jp','May I?',1.4],[42.4,'kr','I felt that in my teeth.',2.1]],
 warn:[[6.2,'THEY ARE ON THE CABLE!'],[37.5,'BONG!',1,330]],show:[[33.4,'MIDNIGHT BELL','ZOMBIES HATE IT']],shake:[[17.5,6],[37.4,15],[41.2,12]],
 spots:{jp:t=>t<29.8?[g3at(t)[0]-34,g3at(t)[1]-27,120]:null,kr:t=>t<29.8?[g3at(t)[0]+36,g3at(t)[1]-27,120]:null},
 behind(t){const q=[];for(let i=0;i<=24;i++){const x=mix(CB0[0],CB1[0],i/24);q.push(x,cbY(x,g3sag(t)))}line(-1900,0,-1900,-840,K,26);line(-1900,0,-1900,-840,'#3d489a',16);for(let i=0;i<7;i++)pathL([-1912,-110*i-40,-1888,-110*i-100],GD,5);box(-1950,-856,100,24,GD,K,5,6);pathL(q,K,9);pathL(q,SV,4)},
 back2(t){if(t<34){const g=g3at(t),v=t>30.4?-700*E(30.6,34,t):0;gondola(g[0]+v,g[1]+(t>30.4?-60*E(30.6,34,t):0),g[2],0);if(t<29.8)for(const [n,u] of [['jp',-34],['kr',36]])crewAt(n,g[0]+u*1.16,g[1]-30,{act:t<17?0:'scared',m:t<17.4?1:t<20?1:3,d:-1});gondola(g[0]+v,g[1]+(t>30.4?-60*E(30.6,34,t):0),g[2],1)}},
 front(t){const y=at('bell',0,-100)[1];for(const r of [37.4,41.2]){const q=t-r;if(q>0&&q<1.3)for(let i=0;i<3;i++){const R=(q-i*.12)*1150;if(R>0){c.beginPath();c.ellipse(0,y,R,R*.62,0,0,TAU);push();alpha((1-q/1.3)*.8);paint(null,i?'#ffe9a8':'#ffffff',12-i*3);pop()}}}},
 sfx:[[2.9,'wind'],[6,'creak'],[11.6,'hammer'],[14,'hammer'],[17.4,'zip'],[17.6,'thud'],[20,'winch'],[23,'winch'],[26,'winch'],[29.4,'thud'],[31.6,'horn'],[37.4,'bell'],[41.2,'bell']]})
