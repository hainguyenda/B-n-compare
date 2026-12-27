// ---------- 7 ----------
const signZ=(x,o={})=>{const y=gy(x)-26;push(x,y);line(18,-30,18,-150,K,13);line(18,-30,18,-150,WD,7);box(-86,-214,208,72,'#fff0c4',K,5,6);label('SAFE STATION',18,-190,25,'#1a7a4a',null,0,'center',F1);label('THIS WAY  →',18,-162,22,'#c8322a',null,0,'center',F1);zom(1,2,.1,'stand',{s:1.1,d:-1});push(70,0);zom(0,1,.4,'stand',{s:1.1,d:-1});pop();pop();lantern2(x+118,y-20,1.5)}
const swX=4812 // where the switch stands
LV.push({num:'7',title:'LOST IN THE FOG',L:7,dur:42,pal:t=>t<29.8?'fog':'gold',scene:'high',news:['gb','eg'],join:{gb:4.6,eg:4.9},v:[[-4,330],[1,330],[5,240],[9,230],[16.5,230],[20,0],[25.2,0],[29,420],[42,470]],xfire:[[22.35,'f1'],[23.6,'f1']],
 fix:[['sign',820,1.2],['sign',2130,1.2],['sign',3300,1.2],['rock',4900,1.5]],
 cam:[[0,-700,-170,1.05],[3.4,-1250,-160,1.3],[7.6,-1150,-150,1.6],[11,-500,-170,1.1],[14,-1240,-190,1.7],[17.8,160,-160,1.25],[20.4,330,-170,1.25],[25,250,-170,1.25],[28.6,-300,-180,1.0],[32,-900,-170,1.0],[36,-1330,-140,1.7],[42,-1280,-150,1.45]],
 pst:t=>({map:{dx:roll(t,.8,6.6,-1200),loose:t<6.6},cab:{dx:roll(t,.8,6.6,-1200)+(t>6.6?7*sin((t-6.6)*20)*exp(-(t-6.6)*4):0)},loco:{}}),
 skyO:t=>({fog:t<29.8?1:0}),wx:t=>({fog:t<29.8?1.4:0,leaves:.5}),
 over(t){const k=E(28.2,29.7,t)*(1-E(29.9,31.4,t));if(k>0){push();alpha(k);box(0,0,1920,1080,'#dfe5df');for(let i=0;i<14;i++){const x=((i*397+t*(190+i%4*70))%2700)-390,y=90+(i*233)%900;dot(x,y,330+i%3*70,i%2?'#eef2ec':'#d2dad4',null,0,95+i%4*22)}pop()}},
 crew:{gb:[[-3,['map',-20],'lantern',1,1],[7.4,'mapw'],[17.4,['map',80],'point',1,1],[25.4,'mapw',0,3]],eg:[[-3,['map',46],'wave',3,1],[9.6,'globe'],[12.2,['^map',12],'point',0,1],[14,['^map',12],'point',1,1],[26,['^map',12],'cheer',3,1],[31,'globe']],
  pl:[[-3,'shelf'],[31.4,['cab',-46],'cheer',3,1],[35,['cab',-40],'tea',3,1]],ph:[[-3,'chest'],[30.6,['cab',36],'cheer',3,-1],[34.6,['cab',40],'wave',3,-1]],tr:[[-3,'winch']],fr:[[-3,'f1'],[18.4,'f1',0,1],[20.6,'f1',0,2],[24.2,'f1',0,3]],ca:[[-3,['^loco',-74],0,0,1],[17.8,['^loco',-74],'scared',1,1],[24.2,['^loco',-74],'cheer',3,1]],kr:[[-3,['crane',50,150],0,0,1],[25,['crane',50,150],'cheer',3,1]],us:[[-3,'drive'],[17.4,'drive',0,1],[25,'drive',0,3]]},
 horde:[{from:-2,to:16,gap:1.2,mix:[0,1,2],on:['cab','map'],orb:.7,hold:3},{from:24.6,to:36,gap:.34,mix:[0,1,2,0,4],on:['cab','map','crane'],orb:.75,v:240,far:800}],
 fight:[[11.3,'bonk','map',26,-1,['tr','kr','mx'],{k:1,close:2,lead:2.2,tail:1.1}],[39.2,'bonk','cab',18,-1,['ph','pl'],{k:0,two:1,close:2.1}]],
 quiet:[[14.6,32]],
 show:[[7.6,'MAP CAR','no more guessing',[-1366,-226,250,220]]],warn:[[18.4,'WRONG WAY! CLIFF!',0,320]],
 lines:[[2.9,'gb','Hello? You are going in circles.',2],[5.4,'us','We are not lost!',1.6],[8.6,'gb','You passed that sign three times.',2.1],[14.2,'eg','That station has TEETH.',1.9],[17,'eg','LEFT! Go LEFT!',1.4],[20.2,'fr','One switch. Two pancakes.',1.8],[22.75,'fr','...One pancake.',1.1],[25.2,'gb','Left it is. Splendid.',1.7],[32.4,'pl','Red car! We call the red car!',1.9],[36.6,'ph','It has a tiny balcony.',1.8]],
 shake:[[6.6,12],[18.6,6],[24.05,14]],
 behind(t){const a=wx(swX+520);if(a<1700){// the wrong line bends away to the right and ends in the air
   const q=[];for(let i=0;i<=12;i++){const u=i/12;q.push(wx(swX+240+u*900),gy(wx(swX+240+u*900))-30-78*u*u-10*u)}for(const [dy,w] of [[-9,4],[9,6]]){const p=q.map((v,i)=>i%2?v+dy*(1-.3*i/24):v);pathL(p,K,w+5);pathL(p,'#949eac',w)}for(let i=0;i<20;i++){const u=i/20,x=wx(swX+240+u*900),y=gy(x)-30-78*u*u-10*u;line(x-6,y+14,x+8,y-14,K,12);line(x-6,y+14,x+8,y-14,'#7a5034',6)}
   signZ(wx(swX+640));for(const u of [800,900])obj('lampG',wx(swX+u),gy(wx(swX+u))-90,1.1)}
  // the switch: a post with a lamp that turns from green to red
  const x=wx(swX),y=gy(x)-20,k=E(24,24.3,t);if(abs(x)<1900){box(x-16,y-14,32,16,'#4b5468',K,4,3);line(x,y-8,x+mix(44,-44,k),y-70,K,13);line(x,y-8,x+mix(44,-44,k),y-70,'#c4cede',7);dot(x+mix(44,-44,k),y-72,11,RD,K,4);box(x-13,y-118,26,36,k<.5?'#ff5a4a':'#4fe89a',K,4.4,5);lite(x,y-100,70,k<.5?'#ff5a4a':'#4fe89a',.8)}},
 mid(t){const X=wx(swX),L0=[X-40,gy(X)-92],a=stAt('f1');sparks(24.05,X-30,gy(X)-90,16,'#ffe07a',{v:300});tooth(24.05,X+20,-280,'CLANG!');
  if(t>17&&t<20.4)for(const k of ['loco',...CARS])for(const dx of [-70,70]){const p=at(k,dx,4);for(let i=0;i<3;i++){const q=rand(F+i*7+dx);line(p[0]-10-80*q,p[1]-34*q*rand(F+i),p[0]-28-110*q,p[1]-44*q*rand(F+i),i%2?'#ffe07a':'#ff9a3a',4)}}
  // the ones with the sign come running down the wrong line. The first pancake stops one of them, the second hits the switch
  for(let i=0;i<4;i++){const q=t-19-i*.3;if(q<0||t>34)continue;const st=t>22.9&&i===0,x=wx(swX+(st?430:max(290+i*70,600+i*40-130*q))),y=gy(x)-44;push(x,y);zom(i&1,i,st?.1:t*2.6+i*.3,st||x<=wx(swX+292+i*70)?'stand':'run',{d:-1,cake:st});pop()}
  for(const [k,u,v] of [[22.9,wx(swX+430),gy(wx(swX+430))-100],[24.05,L0[0]+84,L0[1]+10]]){const q=(t-k+.6)/.6;if(q<0||q>1)continue;push(mix(a[0]+30,u,q),mix(a[1]-70,v,q)-150*sin(q*PI),t*13);dot(0,0,20,'#f0b04a',K,4,9);dot(-3,-3,9,'#ffd88a',null,0,4);pop()}bits(22.9,wx(swX+430),-130,7,['#f0b04a','#ffd88a'],{v:220});bits(24.05,X+30,gy(X)-90,7,['#f0b04a','#ffd88a'],{v:220})},
 sfx:[[2.4,'bell'],[6.6,'crash'],[8.4,'n_door'],[12,'eerie'],[14,'screech'],[18.4,'alarmx'],[17.2,'grind'],[18.4,'grind'],[22.3,'whoosh'],[22.9,'n_hit'],[23.5,'whoosh'],[24.05,'crash'],[24.3,'n_switch'],[25,'horn'],[28,'whistle'],[33,'win']]})
// ---------- 8 · OLD BURROW ----------
const D8=3100
LV.push({num:'8',title:'OLD BURROW',L:8,dur:50,pal:'storm',scene:'wood',news:['br','vn'],boss:{name:'OLD BURROW',hp:[[3.4,1],[12.8,1],[13.4,.8],[26,.8],[28.6,.66],[31.4,.2],[33.4,0]]},
 v:[[-4,400],[6,400],[9.5,0],[41,0],[43.5,-190],[50,-210]],br:[[-1500,60]],gap:t=>t>2.9?[-900,-200]:null,
 cam:[[0,-900,-130,1.0],[4,-1200,-90,1.1],[6.4,-300,-120,1.05],[8.4,360,-160,1.1],[13,340,-160,1.15],[15.4,-300,-130,1.0],[18.6,-1300,-130,1.25],[24,-1420,-140,1.35],[27.6,-1500,-180,1.2],[31,-1660,-170,1.1],[33.4,-2100,-130,1.0],[36.4,-3120,-90,1.25],[40,-3230,-60,1.35],[42.4,-1200,-160,1.1],[45.4,-1300,-150,1.1]].map(k=>k),
 pst:t=>{const b=E(19.4,20.2,t)*(1-E(24,24.6,t)),go=E(31.6,37.6,t)**1.5;return{map:{torn:t>22.4?1:0,rot:.07*b*sin(t*13),dy:-10*b},cab:{loose:t>24,rot:-.12*b+.05*b*sin(t*17)-.32*E(36.6,37.6,t)+(t>37.6?.02*sin(t*2.4):0),dy:-26*b,dx:-90*E(24,26,t)-1670*go+(t>41?-(DISTat(t)-S.lv.X0-D8):0)}}},
 crew:{br:[[-3,['kitch',6],'cheer',3,1],[8.6,['^kitch',0],'scared',1,1],[16,['kitch',6],0,1,-1],[33,['^crane',-90,0],0,1,-1],[36.6,['map',-30],'point',2,-1]],vn:[[-3,'f3'],[17,'f3',0,1],[25,['^map',30],'point',2,-1],[26.6,['^map',10],'crate',2,-1],[28,['^map',-20],'cheer',2,-1],[33.4,['^map',-20],'scared',1,-1]],
  pl:[[-3,['cab',-46],'tea',3,1],[18.6,['cab',-46],'scared',1,-1],[33,['cab',-50],'scared',1,1],[38,['cab',30],'wave',1,1]],ph:[[-3,['cab',40],'wave',3,1],[18.6,['cab',40],'scared',1,-1],[33,['cab',46],'reachout',1,1],[38,['cab',-30],'scared',1,-1]],
  gb:[[-3,'mapw'],[19.6,['map',10],'scared',1,-1],[25.4,['map',50],'scared',1,-1],[36,['map',30],'scared',1,-1]],eg:[[-3,'globe'],[19.6,['map',70],'scared',1,-1]],us:[[-3,'drive'],[8.4,'drive',0,1],[12.4,'drive',0,2],[41,'drive',0,2]],ca:[[-3,['^loco',-74],'wave',3,-1],[7.6,['^loco',-74],'scared',1,1],[16,['^hosp',30],'scared',1,-1],[36,['^store',0],'point',1,-1]],fr:[[-3,'f1']]},
 whi:t=>E(12.4,12.6,t)*(1-E(13.4,13.8,t)),
 horde:[{from:-3,to:6,gap:.8,on:['map','cab'],orb:.8,hold:2,v:240},{from:14,to:22,gap:1.4,way:'glide',on:['store','kitch','hosp'],orb:.8,hold:3},{from:27,to:33,gap:1.3,way:'glide',on:['store','kitch'],orb:.8,hold:2}],
 warn:[[3,'THE BRIDGE!',0,320],[22.5,'IT BITES!',0,890],[33.2,'THE RED CAR!',0,320]],
 lines:[[3.8,'br','Good thing we already crossed.',1.9],[6.8,'ca','The ground is MOVING!',1.6],[10,'us','Sir? You are on our track.',1.8],[14.4,'ca','Where did it go?',1.5],[17,'vn','Under. It is UNDER us!',1.7],[20,'gb','Not my maps!',1.4],[24.9,'vn','A nose that big...',1.5],[26.8,'vn','...hates PEPPER.',1.5],[29,'ph','It is going to sneeze.',1.7],[34.8,'pl','We are going the WRONG way!',1.9],[38.6,'ph','Nobody. Move.',1.8],[43.4,'us','Hold on! We are coming back!',2]],
 shake:[[3,16],[8.2,22],[10.6,12],[12,12],[19.6,20],[22.4,22],[24,12],[31.2,24],[37.6,18]],
 behind(t){// planks of the broken bridge fall
  if(t>2.9&&t<5)for(let i=0;i<14;i++){const q=t-2.9-i*.03;if(q<0)continue;const x=wx(-850+i*48);push(x,gy(x)+20+900*q*q,q*(3+2*rand(i))*(i%2?1:-1));box(-50,-9,100,18,'#7a4a30',K,5,3);pop()}},
 back(t){if(t>19&&t<34){const x=-1396,out=330*E(19.4,20.2,t)*(1-E(32,33,t)),nz=t>28.5&&t<31.2,sn=t>=31.2,k=nz?E(28.5,31,t):0;if(out>2){const e=[at('map',-86,-206),at('cab',84,-200)];const g=E(20.2,21,t)*(1-E(24,24.8,t));
   const b=(p,dx,dy)=>[mix(dx,-(p[0]-x),g),mix(dy,(p[1]-gy(x))+out-330,g)];burrow(x,gy(x)-14,{d:-1,s:1.04,up:out+60*g,jaw:t>21.4&&t<22.6?1-abs(sin((t-21.4)*2.6)):nz?.2+.8*k:sn?1-E(31.2,31.9,t):.3+.15*sin(t*6),rot:nz?-.22*k+.03*sin(t*40)*k:sn?.3*(1-E(31.2,32.4,t)):.05*sin(t*3),lamp:1,a:[b(e[1],170,-70+20*sin(t*5)),b(e[0],-150,-60+20*sin(t*5+1))],hurt:nz||sn?1:0})}}},
 mid(t){
  if(t>3.2&&t<8.2){const x=t<7.4?mix(-2300,560,(t-3.2)/4.2):560;mound(x,gy(x)+58,E(3.2,3.6,t)*(1-E(8,8.3,t)),1)}
  if(t>=8.1&&t<14.8){const x=560,out=360*E(8.1,8.7,t)*(1-E(14,14.8,t)),hit=[10.6,12].map(h=>exp(-(((t-h)*5)**2))),w=max(...hit),toot1=t>12.5,cv=E(12.5,12.95,t);burrow(x,gy(x)+40,{d:-1,s:1.05,up:out,jaw:toot1?.9:.35+.3*sin(t*5),rot:toot1?.16*sin(t*24):-.04-.1*w,hurt:toot1?1:0,a:[[mix(mix(180,330,w),70,cv),mix(mix(-200+20*sin(t*4),-120,w),-255,cv)],[mix(-120,-70,cv),mix(-30+14*sin(t*4),-265,cv)]],pr:[mix(.5,-1.4,cv),mix(2.4,-1.7,cv)]})}
  if(t>15&&t<19.6){const x=mix(520,-1396,E(15.2,19.2,t));mound(x,gy(x)+58,E(15,15.4,t)*(1-E(19.3,19.6,t)),-1)}
  toot(12.5,90,-230);tooth(12.5,60,-330,'TOOOT!');sparks(10.6,170,-120,12);sparks(12,170,-120,12);
  // the pepper bag
  if(t>27.7&&t<28.5){const p=at('map',-20,-300),k=(t-27.7)/.8;push(mix(p[0],-1540,k),mix(p[1],-250,k)-110*sin(k*PI),t*7);blob([-18,-14,14,-18,22,8,8,24,-16,20],'#e8dcc4',K,5);label('PEPPER',2,4,9,'#3a2a20',null,0,'center',F1);pop()}
  if(t>28.4&&t<31.4)for(let i=0;i<30;i++){const q=(t*.7+rand(i*3))%1;dot(-1560+(rand(i)-.5)*240+30*sin(t*3+i),-330+160*q+(rand(i*7)-.5)*80,3.4+3*rand(i*5),i%2?'#3a2a24':'#8a6a4a')}
  tooth(28.7,-1660,-420,'Ah...');tooth(29.7,-1700,-440,'AAAH...');if(t>31.1){tooth(31.2,-1800,-420,'CHOOO!','#ff9ab4');wave(31.2,-1580,-220,'#dff6ff',1100,1.3,2.2,4.1);const q=t-31.2;if(q<1.8)for(let i=0;i<26;i++){const u=(q*1.3+rand(i))%1;const x=-1600-900*u,y=-210+(rand(i*3)-.5)*300*u;puff(x,y,50+110*u,i,.7*(1-u)*(1-E(1.1,1.8,q)))}}
  bits(22.4,...at('map',-110,-130),14,[WD,'#8a5230',TL,'#fff0c4'],{plank:1,v:420});sparks(24,...at('map',-126,-40),16);tooth(24,-1400,-300,'SNAP!');dust(37.6,wx(-160)-90,20,8,1.4)},
 sfx:[[2.9,'crash'],[3.2,'boom'],[4,'grind'],[5.6,'grind'],[8.1,'mega'],[8.4,'roar'],[9,'grind'],[10.6,'crash'],[12,'crash'],[12.5,'horn'],[12.6,'screech'],[14.6,'thud'],[15.6,'grind'],[17.4,'grind'],[19.5,'mega'],[20,'roar2'],[22.4,'crash'],[24,'n_snap'],[27.7,'whoosh'],[28.6,'n_cough'],[29.7,'eerie'],[31.2,'rocket'],[31.3,'sonic'],[33,'thud'],[34,'winch'],[36.4,'creak'],[37.6,'crash'],[39,'creak'],[42.6,'whistle']]})
// ---------- 9 · HOLD THE ROPE ----------
const D9=-1150
const slide=t=>-46*E(14.6,15.2,t)-60*E(19.8,20.4,t)
const fallC=t=>max(0,t-32.4)
// points along the living chain, from the edge (u=0) down to the one hanging on the railing (u=1)
const EDGE=()=>at('bunk',-132,-50)
const railP=t=>{const p=at('cab',-128,-100);return p}
const LINKS=['br','vn','kr','au']
// they come up the legs of the bridge, hand over hand; somebody on the roof drops something on each of them
const climb9=(i,tk,t)=>{const x=-1692+((i*47)%130),y0=[250,215,190,240,205][i],n=5.5,q=[4.6,4.6,7.3,5,8.2][i],e=[0,0,2.7,.6,3.3][i],u=(t-tk+q)/(q-e),y=y0+n*62*(1-stairs(u*(e?1:.94),6));return{x,y:max(y0,y),pose:u<1?'climb':'grab',a:.05*sin(t*5+i),d:i%2?1:-1,ph:t*1.1+i*.3}}
const chain=(i,t)=>{const a=EDGE(),up=E(26.4,31,t),e0=t<23.6?[a[0]-190,a[1]+120]:t<24.9?[mix(a[0]-190,phAt(t)[0]+44,E(23.6,24.9,t)),mix(a[1]+120,phAt(t)[1]-34,E(23.6,24.9,t))]:[phAt(t)[0]+44,phAt(t)[1]-34],u=(i+.4)/3.4,sag=26*sin(u*PI)*(1-up);return[mix(a[0]+10,e0[0],u),mix(a[1]-4,e0[1],u)+sag+5*sin(t*3+i)]}
const phAt=t=>{const r=railP(min(t,24.6)),f=t>24.6&&t<24.95?700*(t-24.6)**2:86*(t>=24.95?1:0),up=E(26.4,31,t),a=EDGE(),x0=r[0]-4,y0=r[1]+66+f;return[mix(x0+(t>24.95?60*sin((t-24.95)*2.2)*exp(-(t-24.95)*.5)*(1-up):0),a[0]-40,up),mix(y0,a[1],up)]}
LV.push({num:'9',title:'HOLD THE ROPE',L:9,dur:50,pal:'dusk',scene:'wood',addCars:['cab'],news:['se','au'],join:{se:3.4,au:3.7},v:[[-4,-230],[3.6,-230],[6.4,0],[38.4,0],[42,450],[50,460]],br:[[-4700,-2690]],gap:[-3700,-2960],
 cam:[[0,-1100,-150,1.05],[3.2,-1500,-140,1.25],[7,-1640,-90,1.2],[9.6,-1780,-50,1.5],[13,-1640,-70,1.35],[16.4,-1760,-10,1.3],[20.6,-1790,10,1.45],[24.2,-1800,60,1.75],[26.4,-1740,60,1.45],[31,-1640,-60,1.6],[32.4,-1760,120,1.05],[35.6,-1560,-110,1.6],[39.4,-1300,-140,1.35],[43,-1240,-150,1.5],[50,-1120,-170,1.15]],
 pst:t=>{const d=DISTat(t)-S.lv.X0,q=fallC(t);return{bunk:{dx:t<6.4?-(d-D9):t<8?7*sin((t-6.4)*22)*exp(-(t-6.4)*4):0,loose:t<6.4},cab:{dx:(t<6.4?-(d-D9):0)+slide(t)-120*q,dy:32*E(14.6,15.2,t)+40*E(19.8,20.4,t)+800*q*q,loose:1,gone:q>1.6,rot:-.3-.12*E(14.6,15.2,t)-.14*E(19.8,20.4,t)+.018*sin(t*2.3)-1.1*q},map:{torn:t>39.6?2:1}}},
 crew:{se:[[-3,['bunk',-50],'wave',3,1],[8,['bunk',-80],'point',1,-1],[13.4,['bunk',-96],'tug',2,-1],[31.6,['bunk',-60],'cheer',3,-1],[36.4,['bunk',-54],'tea',3,1]],au:[[-3,['^bunk',0],'wave',3,1],[8.4,['^bunk',-100],'point',1,-1],[12.6,t=>chain(3,t),'reachout',2,-1,{dt:1.2,ns:1,tilt:-.5}],[24.9,t=>chain(3,t),0,2,-1,{ns:1,tilt:-.6,hands:t=>chainH(3,t)}],[31.2,['bunk',10],'cheer',3,-1,{dt:.7,jump:40}]],
  br:[[-3,['map',-20],'point',1,-1],[8.6,t=>chain(0,t),0,2,-1,{ns:1,hands:t=>chainH(0,t),v:300}],[31.4,['bunk',-20],'cheer',3,-1]],vn:[[-3,['^map',10],'scared',1,-1],[8.8,t=>chain(1,t),0,2,-1,{ns:1,hands:t=>chainH(1,t),v:330}],[31.5,['bunk',50],'cheer',3,-1]],kr:[[-3,['crane',50,150],'point',1,-1],[8.9,t=>chain(2,t),0,2,-1,{ns:1,hands:t=>chainH(2,t),v:380}],[31.6,['bunk',80],'cheer',3,-1]],
  pl:[[-3,['cab',30],'wave',1,1],[8.4,['cab',50],'reachout',1,1],[15.6,['cab',70],'scared',1,1],[17.4,t=>{const a=EDGE();return[a[0]+30,a[1]]},'cheer',3,-1,{jump:90,dt:.9}],[19.4,['bunk',-70],'tug',2,-1],[36,['bunk',30],0,1,-1]],
  ph:[[-3,['cab',-40],'scared',1,1],[14.8,['cab',-90],'scared',1,1],[16.2,t=>phAt(t),'hang',1,1,{dt:.5,ns:1}],[24.95,t=>phAt(t),0,1,1,{dt:.05,ns:1,hands:t=>{const p=chain(3,t);return[[p[0]-22,p[1]-24],[p[0]-12,p[1]-16]]}}],[31.4,['bunk',-6],'scared',1,-1,{dt:.5}],[33.4,['bunk',-6],'cheer',3,-1]],
  tr:[[-3,'winch']],gb:[[-3,['map',30],'scared',1,-1],[31,['map',-20],'cheer',3,-1],[37.4,['map',-50],'hammer',2,-1],[41,['map',-46],'cheer',3,-1]],eg:[[-3,['map',70],'scared',1,-1],[31,['map',60],'cheer',3,-1],[37,['map',-6],'plank',2,-1],[40,['map',20],'tea',3,1]],us:[[-3,'drive',0,1],[31,'drive',0,3]],ca:[[-3,['^map',-10],'point',1,-1],[12,['bunk',-64],'tug',2,-1],[31.6,['^bunk',-40],'cheer',3,-1]]},
 horde:[{from:11,to:30,gap:1.7,way:'glide',on:['bunk','map','crane'],orb:.85,hold:3},{from:41,to:49,gap:.7,mix:[0,1,2,3],lane:0,on:['bunk'],orb:.9,v:300,far:760}],
 fight:[...[[12.4,['it','mx'],'pot',0],[16.3,['mx','de'],'melon',1],[21.3,['jp','fr'],'boot',2],[23.4,['de','it'],'pot',3],[28.7,['fr','de'],'melon',4]].map(([t,n,w,i])=>[t,'toss','bunk',-84,-1,n,{w,k:[0,1,2,1,0][i],big:1.45,...(i<2||i===4?{close:1.62,cam:[[-1668,-1690,0,0,-1684][i],[14,20,0,0,24][i]],lead:1.7,tail:.75}:{}),at:q=>climb9(i,t,q),fall:(q,p)=>({x:p.x-46*q,y:p.y+40*q+750*q*q,pose:q<.12?'daze':'fall',a:-2.2*q,d:1,ph:q*2,sq:q<.1?.8:1}),i}]),[46.6,'bonk','bunk',16,-1,['au','se'],{k:1,two:1,close:2.1}]],
 quiet:[[16.6,20.4],[23.8,27.4]],
 show:[[36.6,'RESCUE CAR','two beds, one very long rope',[-1616,-214,240,210]]],warn:[[8.4,'THE BRIDGE IS OUT!',0,320],[14.7,'IT IS SLIDING!',0,320],[24.7,'THE RAIL BROKE!',0,300]],
 lines:[[3.8,'au','Rescue team! Both of us!',1.8],[6.8,'pl','We are fine. We are NOT fine!',1.8],[10.2,'br','Everybody, hold hands!',1.7],[12.6,'se','I have the rope.',1.5],[16.6,'pl','Now I jump!',1.2],[19.4,'ph','Is it my turn?',1.6],[22.2,'au','Reach, mate. REACH!',1.8],[25.4,'au','GOTCHA!',1.4],[27.4,'br','PULL! Everybody PULL!',1.8],[34,'pl','My lunch was in there.',1.9],[37.8,'gb','A little draughty. Homely.',1.9],[43.6,'ph','I am never leaving this train.',2]],
 shake:[[6.4,12],[14.7,14],[19.9,14],[24.6,8],[34.4,20]],
 mid(t){// rope from the rescue car round everybody
  if(t>12.4&&t<31.4){const k=E(12.4,13.4,t),a=at('bunk',-112,-86),P=[a[0]+6,a[1]];for(let i=0;i<4;i++){const p=chain(i,t);P.push(p[0],p[1]-20)}const n=max(4,ceil(P.length*k/2)*2);rope(P.slice(0,n),7)}
  if(t>33.8&&t<36.4){const q=t-33.9;for(let i=0;i<10;i++){const a=-PI/2+(i-4.5)*.17;const v=520+160*rand(i);if(q>0)dot(-1980+cos(a)*v*q*.6,700+sin(a)*v*q+620*q*q,20*(1-q/2.6),'#c8f0ff',K,3)}}
  sparks(24.6,...railP(24.6),14);if(t>38&&t<40.6)sparks(38+floor((t-38)*2.2)/2.2,...at('map',-100,-90),7)},
 sfx:[[1,'grind'],[6.4,'crash'],[8,'creak'],[10,'creak'],[12.4,'whoosh'],[14.7,'grind'],[15,'creak'],[17.4,'whoosh'],[19.9,'grind'],[21.4,'n_heart'],[22.4,'n_heart'],[23.4,'n_heart'],[24.6,'n_snap'],[25,'n_hit'],[27.4,'winch'],[29,'winch'],[30.4,'winch'],[32.4,'creak'],[34.2,'crash'],[34.5,'splash'],[38,'hammer'],[38.6,'hammer'],[39.2,'hammer'],[41,'horn']]})
// each one holds the neighbour's hand on either side
const chainH=(i,t)=>{const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2-27],me=chain(i,t),up=i?chain(i-1,t):[EDGE()[0]+50,EDGE()[1]-26],dn=i<3?chain(i+1,t):[phAt(t)[0]+6,phAt(t)[1]-26];return[i<3?m(me,dn):[dn[0]+12,dn[1]-18],i?m(me,up):[up[0]-14,up[1]]]}
