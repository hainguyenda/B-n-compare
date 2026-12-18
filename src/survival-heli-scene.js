((g)=>{
'use strict';
const duration=84;
const pacing=[[0,0],[5,5],[22,14],[42,24],[62,36],[84,48]];
function sceneClock(t){const n=pacing.findIndex(([at])=>at>t);if(n<1)return 48;const [a,x]=pacing[n-1],[b,y]=pacing[n];return x+(y-x)*(t-a)/(b-a)}
const marks=[[0.25,'hook','Cold open'],[6.0,'level1','Level 1 · One helicopter'],[23.1,'level2','Level 2 · Side platform'],[43.0,'level3','Level 3 · Rope rescue'],[63.0,'level4','Level 4 · Flying fortress']];
const cues=[[0,'DON’T LET GO!'],[5,'EARLIER THAT FLIGHT'],[6.8,'LEVEL 1 · ONE HELICOPTER'],[12,'THEY’RE ON THE SKID'],[14,'LEVEL 2 · SIDE PLATFORM'],[21.5,'THEY CAME FROM BELOW'],[24,'LEVEL 3 · ROPE RESCUE'],[31,'PULL NOW!'],[36,'LEVEL 4 · FLYING FORTRESS'],[43.2,'CREW SAFE · OUTER RAIL LOST']];
const fires=[9,11.2,16.8,18.65,20.45,27.3,29.5,31.55,38.8,40.45,42.1];
const cl=x=>Math.max(0,Math.min(1,x)),s=x=>{x=cl(x);return x*x*(3-2*x)},l=(a,b,p)=>a+(b-a)*p;
const seed=i=>{const u=Math.sin(i*47.27+11.6)*43758.54;return u-Math.floor(u)};
function state(input){const t=Math.max(0,Math.min(duration,Number(input)||0));
 const raw=t<5?29.1+t*.75:sceneClock(t);
 const stage=raw<14?1:raw<24?2:raw<36?3:4;
 return {t,raw,stage,rig:s((raw-14)/1.55),wing:s((raw-36)/1.8),
   rip:s((raw-22.1)/.8),climb:s((raw-29.85)/4.2),
   hanging:raw>=22.4&&raw<34.05, rescued:raw>=34.05,
   shock:fires.filter(f=>raw>=f && raw<=f+1.28)};}
function paint(c,seconds,caption=true){const o=state(seconds),t=o.raw,realtime=o.t,W=1280,H=720;
 const dark='#152231',white='#fcfaea',lime='#cfed93',sea='#8ef1de',gold='#f7d489';
 function box(x,y,w,h,r,q,e=null,n=4){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=q;c.fill();if(e){c.strokeStyle=e;c.lineWidth=n;c.stroke()}}
 function ellipse(x,y,rx,ry,q,edge=null,n=4){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=q;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=n;c.stroke()}}
 function path(pts,q,n=4,closed=false,edge=null){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(closed){c.closePath();c.fillStyle=q;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=n;c.stroke()}}else{c.strokeStyle=q;c.lineWidth=n;c.stroke()}}
 function text(str,x,y,n,q,align='center'){c.textAlign=align;c.font='900 '+n+'px system-ui';c.fillStyle=q;c.fillText(str,x,y)}
 function star(x,y,r,q){path(Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,d=r*(i%2?.42:1);return [x+Math.cos(a)*d,y+Math.sin(a)*d]}),q,0,true)}
 function crew(id,x,y,r,face=1,shock=false){
  const [q,p]=({VN:['#db414a','#ffe06d'],JP:['#f4eddd','#da4552'],BR:['#27966c','#ffdc73'],US:['#bf4a59','#425675'],CA:['#efe9dc','#e35550']})[id];
  c.save();c.translate(x,y);c.scale(face,1);
  ellipse(0,0,r,r,q,dark,4);
  c.save();c.beginPath();c.arc(0,0,r-2,0,7);c.clip();
  if(id==='VN')star(-.14*r,-.21*r,r*.56,p);
  if(id==='JP')ellipse(-.17*r,-.14*r,.42*r,.42*r,p);
  if(id==='BR'){path([[-.9*r,0],[0,-.65*r],[.9*r,0],[0,r*.65]],p,0,true);ellipse(0,0,.34*r,.34*r,'#435c88')}
  if(id==='CA'){box(-r,-r,r*.4,r*2,0,p);box(r*.61,-r,r*.39,r*2,0,p);star(-r*.07,-r*.1,r*.38,p)}
  if(id==='US'){for(let k=-3;k<=3;k++)box(-r,k*r*.29,r*2,r*.125,0,'#fff9f1');box(-r,-r,r*.95,r*.94,0,p);for(let i=0;i<5;i++)ellipse(-.74*r+i%3*.22*r,-.61*r+Math.floor(i/3)*.24*r,2,2,white)}
  const gg=c.createLinearGradient(0,-r,0,r);gg.addColorStop(0,'#ffffff55');gg.addColorStop(.48,'#ffffff00');gg.addColorStop(1,'#0b10215f');ellipse(0,0,r,r,gg);c.restore();
  for(const a of [.09,.55]){ellipse(a*r,-.12*r,.18*r,.25*r,'#fffdea');ellipse((a+.07)*r,-.1*r,.064*r,.11*r,dark)}
  if(shock)ellipse(r*.37,r*.42,r*.12,r*.15,dark);else path([[r*.19,r*.42],[r*.48,r*.37]],dark,2.7);
  c.restore();
 }
 function z(x,y,j,r,fall=0,carry=true){
  c.save();c.translate(x,y);c.rotate(fall*(j%2?1.05:-.91));const leg=Math.sin(realtime*12+j)*7;
  if(carry){path([[3,4],[6,-57],[-22,-92],[18,-92],[6,-57]],'#393f50',3);path([[-50,-88],[-32,-115],[18,-119],[45,-91],[30,-84],[-33,-85]],['#996376','#858e69','#817495'][j%3],4,true,dark);path([[-18,-112],[-6,-87],[12,-96],[24,-90]],'#cab98987',2);}
  path([[-8,10],[-9+leg,27]],dark,8);path([[8,10],[12-leg,27]],dark,8);
  box(-16,-1,31,20,5,['#525b70','#6d563f','#655c77'][j%3],dark,4);
  path([[6,5],[19,-1],[22,4]],'#a5ba73',7);path([[-8,2],[-20,0],[-24,7]],'#a5ba73',7);
  box(-18,-r-12,r*1.7,r*1.55,8,['#9fbd6f','#88a65c','#a5af70'][j%3],dark,4);
  path([[-10,-r-8],[-5,-r-11],[1,-r-8]],'#cbd094',2.7);ellipse(-7,-11,5,5.8,'#f8d48d');ellipse(5,-10,4.5,5.2,'#f6d080');path([[-8,1],[2,2]],dark,3);
  if(fall>.25)star(16,-40,7,gold);c.restore();
 }
 c.setTransform(c.canvas.width/W,0,0,c.canvas.height/H,0,0);c.lineJoin=c.lineCap='round';
 const night=s((t-24)/16);
 const fadeRGB=(a,b)=>'rgb('+a.map((v,i)=>Math.round(l(v,b[i],night))).join(',')+')';
 let grad=c.createLinearGradient(0,0,0,H);grad.addColorStop(0,fadeRGB([41,83,109],[16,34,57]));grad.addColorStop(.65,fadeRGB([131,169,169],[54,102,116]));grad.addColorStop(1,fadeRGB([226,180,131],[112,154,156]));box(0,0,W,H,0,grad);
 if(night>0){c.save();c.globalAlpha=night*.72;
  for(let j=0;j<94;j++){const x=seed(j*7+120)*W,y=seed(j*8+82)*315;ellipse(x,y,.75+seed(j+6)*1.65,.75+seed(j+6)*1.65,j%8?'#c8e7e6':'#ffe9a2');}
  c.shadowColor='#46acb0';c.shadowBlur=23;
  for(let j=0;j<5;j++){const pts=[];for(let x=-30;x<=W+30;x+=45)pts.push([x,203+21*j+33*Math.sin(x/220+t*.075+j*.33)]);path(pts,j%2?'#74d8bd24':'#37c5a13a',9);}
  c.restore();
 }
 ellipse(1042,126,night>.45?55:74,night>.45?54:72,night>.45?'#ccead7':'#f8d89c');
 for(let k=0;k<3;k++){const pts=[[0,H]];for(let j=0;j<27;j++){const x=j*56-75,y=552+k*40-(60+k*23)*seed(j*7+k*29);pts.push([x,y])}pts.push([W,H]);path(pts,['#779799','#557983','#376075'][k],0,true)}
 for(let j=0;j<49;j++){let x=((j*69-t*(42+j%3*12)+10000)%1380)-46,y=548+seed(j)*176;const h=21+seed(j+8)*37;
  const tone=j%2?'#294e59':'#2d5461';path([[x-19,y],[x-13,y-8],[x-7,y-19],[x,y-h],[x+9,y-17],[x+14,y-7],[x+20,y]],tone,1,true);
  if(night>.42)path([[x-8,y-h*.59],[x,y-h],[x+8,y-h*.56],[x+2,y-h*.64],[x-2,y-h*.62]],'#a9c9c1',1,true);
 }
 for(let j=0;j<5;j++){const x=((j*292-t*(12+j*.8)+5000)%1570)-190,y=153+j*85;ellipse(x,y,115,22,'#e7f1e443');ellipse(x-24,y-14,62,21,'#f6f4e45b')}
 // A second moving ground layer distinguishes the slow early flight from the night chase.
 if(t<34){
  for(let j=0;j<17;j++){
   const x=((j*111-realtime*24+18000)%1600)-110, y=650+seed(j*29)*48;
   if(j%3===0){box(x-12,y-38,42,38,3,'#405e64',dark,2.2);path([[x-20,y-39],[x+9,y-57],[x+38,y-39]],'#725b5a',2.6,true,dark);box(x+5,y-21,9,10,2,gold);path([[x+1,y],[x+1,y+9]],'#324955',3);path([[x+19,y],[x+19,y+9]],'#324955',3);}
   else{path([[x,y],[x+4,y-47],[x-4,y-66]],'#6a5d4c',5);for(let a=-2;a<=2;a++){c.save();c.translate(x-4,y-64);c.rotate((a-2)*.48);ellipse(9,0,16,3.8,'#456b58');c.restore()}}
  }
 }else{
  for(let j=0;j<12;j++){const x=((j*131-realtime*24+18000)%1590)-110,y=687+seed(j)*16,n=22+seed(j*5)*43;box(x-18,y-n,38,n,2,'#264450',null);for(let k=4;k<n;k+=10)for(let a=0;a<3;a++)if(seed(k+a+j)>.34)box(x-13+a*12,y-k,5,3,1,'#e7ad72')}
 }
 // Cartoony air wake and perspective; reserved clear band below the cabin for the cable.
 for(let j=0;j<18;j++){let yy=95+j*25,xx=((j*241-t*(90+j%3*46)+20000)%1530)-90;path([[xx,yy],[xx+21+seed(j)*52,yy]],'#e1f3ed3d',2.7)}
 const yaw=o.stage===4?s((t-40.4)/2.6):0;
 const bob=Math.sin(t*3.8)*6;
 const hx=442+bob-34*yaw,hy=292+Math.sin(t*2.6)*4-18*yaw;
 const gust=Math.sin(t*4.2)*3+(o.rip*(1-o.climb))*8;
 // Enemies move from a distinct right-hand air lane; no overlap with the rescue rope.
 for(let j=0;j<9;j++){const f0=6.1+j*.54;const inA=s((t-f0)/2.85);if(t<f0||t>=43.5)continue;
  let x=l(1280+j*36,790+j%3*63,inA),y=252+j%3*57+Math.sin(t*4+j)*10;
  if(j%3===1 && t>=19){y+=s((t-19)/2)*100}
  if(t>=35 && j>4){x-=s((t-35.3)/1.4)*60}
  let fall=0,out=0,release=0;
  for(const f of fires){if(f<15&&j>1||f>=15&&f<23&&j>4)continue;const d=t-f-.50-j%3*.15;if(d>0 && d<2.25){const n=s(d/.42);out=Math.max(out,n*(62+j*8));release=Math.max(release,s((d-.34)/1.15));fall=Math.max(fall,n);y+=n*22+release*172}}
  x+=out;if(x<1350&&y<748)z(x,y,j,20+j%3,fall,release<.61);
 }
 // A distinct dark swarm uses the rear approach. Wisps follow each attacker and
 // remain behind on screen; hit members visibly tumble down without teleporting.
 function rearZombie(x,y,j,fall){
  const swing=Math.sin(realtime*13+j)*4;
  c.save();c.translate(x,y);c.rotate(fall*(-.68-j%2*.22));
  for(let k=0;k<8;k++){const aa=(1-k/8)*(1-fall*.65);c.save();c.globalAlpha=aa*.35;ellipse(-22-k*8,y*.0+19+k*2+seed(j*7+k)*13,4+2*k,4+k,'#35465b');c.restore()}
  path([[-8,6],[-14+swing,30]],dark,10);path([[7,5],[12-swing,31]],dark,10);
  box(-24,-21,16,40,6,'#6d625d',dark,4);
  const plume=17+8* Math.sin(realtime*27+j);
  c.save();c.shadowColor='#ffbd81';c.shadowBlur=8;path([[-24,15],[-10,15],[-17,20+plume],[-30,19+plume*.47]],j%2?'#fabf80':'#8ee1d6',1,true);c.restore();
  box(-14,-15,34,35,9,'#55596c',dark,4);for(const y0 of [-5,4,13])path([[-10,y0],[16,y0]],'#787e8f',2);
  path([[9,-2],[20,1],[31,-4]],'#858475',9);path([[14,5],[23,11],[35,8]],'#9f9e86',7);
  ellipse(-1,-24,17,18,'#777970',dark,4);path([[-15,-22],[-12,-34],[-3,-39],[10,-37],[16,-28],[15,-22]],'#494d56',3,true,dark);
  box(1,-28,13,7,2,j%2?'#f5cf8a':'#adb38a',dark,2);
  if(fall>.35)star(-3,-46,7,gold);
  c.restore();
 }
 if(t>13.8){
  for(let j=0;j<15;j++){
   const enter=13.8+j*.41;const u=s((t-enter)/(3.6+j%4*.25));if(t<=enter)continue;
   const cyc=j%5,baseY=207+cyc*39+Math.sin(realtime*3.25+j)*19;
   let x=l(-55-j*18,289+j%3*47,u),y=baseY;let impact=0;
   for(const f of [19.6,29.5,41.12]){const d=t-f-.40-j%4*.1;if(d>0&&d<2.95){const k=s(d/.6);impact=Math.max(impact,k);x-=68*k;y+=k*116+s((d-.67)/1.48)*103;}}
   if(t>43.6){y+=s((t-43.6)/1.2)*310;}
   if(y<755)rearZombie(x,y,j,impact);
  }
 }
 // Original heavy creature: damaged asymmetric wings, segmented mask, torn trail.
 // It attacks from above the enemy lane and its shoulder drops on a visible impact.
 function wingBeast(x,y,k,hit){
  c.save();c.translate(x,y);c.rotate(-.14+hit*.38);c.scale(k,k);
  const flap=Math.sin(t*8)*14;
  path([[-22,3],[-59,-37-flap],[-135,-49-flap],[-119,15],[-101,8],[-89,36],[-72,27],[-55,41],[-23,24]],'#52627b',5,true,dark);
  path([[10,2],[64,-43+flap],[136,-64+flap],[125,-13],[105,-19],[101,11],[82,6],[64,32],[24,28]],'#617590',5,true,dark);
  path([[15,0],[67,-30+flap],[123,-54+flap]],'#a09baf',4);path([[-17,4],[-68,-26-flap],[-119,-39-flap]],'#7d94aa',4);
  for(let j=0;j<3;j++){ellipse(75+j*9,-17+flap-j*5,4+j,3+j,'#324658');ellipse(-84-j*9,-15-flap-j*4,3+j,4+j,'#304458')}
  path([[19,4],[44,30],[66,48],[49,43],[38,64],[12,36]],'#53606d',4,true,dark);
  box(-33,-15,70,41,12,'#7a9864',dark,5);box(-44,-20,62,22,7,'#4f6574',dark,4);
  ellipse(-25,-5,11,8,'#cbe373','#46545c',2);ellipse(-2,-5,7,7,'#b7d56c','#4f545c',2);
  path([[-38,7],[-77,11],[-64,21],[-37,27],[-13,18]],'#5b675a',4,true,dark);
  for(let j=0;j<4;j++)path([[-65+j*9,15],[-61+j*8,22],[-58+j*9,17]],'#e1e7c7',1,true);
  if(hit>.25){for(let j=0;j<8;j++)path([[45+j*20,seed(j)*63-24],[55+j*20,seed(j)*63-22]],j%2?sea:'#f4cc92',2.5);}
  c.restore();
 }
 if(t>=37.0&&t<45){const p=s((t-37)/1.15),r=s((t-41.15)/1.8);wingBeast(l(1200,939,p)+r*262,221+Math.sin(t*3)*10+r*109,1.14,r);}
 // Heli silhouette, tails stay left and the moving rotor reads from the very first frame.
 c.save();c.translate(hx,hy);c.rotate(Math.sin(t*2.9)*.021-.03*yaw);c.scale(1+.095*o.wing,1+.095*o.wing);
 const body=193+o.wing*84;
 for(let k=0;k<2;k++)path([[-body-24,77+k*12],[body+7+k*4,77+k*12],[body+30,66+k*13]],k?'#6d9a9b':dark,k?6:10);
 for(const x of [-100,87+o.wing*32])path([[x,38],[x-14,76]],dark,12);
 path([[-80,0],[-315,-31],[-321,5],[-122,44]],'#548c8e',6,true,dark);
 path([[-292,-25],[-317,-83],[-355,-73],[-336,3]],'#91bbbb',6,true,dark);
 let rearT=.24+Math.abs(Math.cos(t*29))*.8;
 ellipse(-339,-16,30,30,'#284e5a5a','#b7dcd685',3);path([[-344,-44*rearT],[-332,13*rearT]],'#341f37',6);
 path([[-137,-42],[-102,-77],[body-84,-79],[body-28,-57],[body+6,-15],[body+6,36],[body-36,63],[-135,62],[-163,39],[-161,-18]],'#5b99a0',7,true,dark);
 path([[-144,19],[-126,32],[body,32],[body-16,49],[-143,51]],'#e8ae68',0,true);
 path([[-101,-70],[-84,-91],[79+o.wing*35,-91],[95+o.wing*35,-70]],'#447887',5,true,dark);
 // Main rotor with a thin blur disc and a readable moving leading edge.
 path([[-28,-88],[-28,-114]],dark,12);ellipse(-28,-119,233,15,'#bdeded52','#dbf9ed8f',2);
 const roll=Math.sin(realtime*31);path([[-28-222*Math.cos(realtime*31),-119+13*roll],[-28+223*Math.cos(realtime*31),-119-13*roll]],'#47626d',7);
 ellipse(-28,-119,15,7,'#a4cfc3',dark,4);
 // Cabin windows, VN keeps control while BR moves the pulse machine.
 box(-133,-49,65,42,12,'#315466',dark,4);path([[-120,-42],[-102,-42],[-118,-26]],'#9fe9e1',2.5);
 box(-53,-54,97,79,10,'#243643',dark,4);box(57,-53,74+o.wing*17,60,13,'#366c7d',dark,4);
 path([[69,-43],[108+o.wing*14,-43],[79,-18]],'#79ccd4',2);
 crew('VN',96,-14,25,1,t>21&&t<33);
 if(t<36&&(t<22.4||o.rescued))crew('JP',l(-16,-8,s((t-21.85)/.55)),t<22.4?l(4,72,s((t-21.85)/.55)):l(72,4,s((t-34.05)/.97)),22,1,t>21.85&&t<22.4);
 if(o.rig>.25){const deckL=143, deckW=l(0,145,o.rig);box(deckL,40,deckW,16,4,'#af9b68',dark,4);path([[deckL+13,50],[deckL+65,71],[deckL+deckW-9,53]],'#d7b481',4);
   if(t<22.1){box(deckL+deckW-15,13,17,29,3,'#80a8a4',dark,4)}
   if(o.rip>.02&&t<26.2){const d=(t-22.1);c.save();c.translate(deckL+deckW-7+25*o.rip,15+35*d*d);c.rotate(d*1.6);box(-7,0,14,28,3,'#80a8a4',dark,4);c.restore();}
   if(t<36)crew('BR',132,18,21,1,t<33&&t>22);
 }
 // Cutaway upgrade: a workshop, lower rescue pod and an exposed pulse module.
 if(o.wing>.001){
  c.save();c.globalAlpha=o.wing;
  const hull=c.createLinearGradient(0,26,0,126);hull.addColorStop(0,'#c3d2ba');hull.addColorStop(.45,'#879f93');hull.addColorStop(.75,'#5a8183');hull.addColorStop(1,'#365d6b');
  path([[-204,39],[-163,12],[258,12],[276,49],[260,77],[162,83],[103,136],[-21,136],[-78,89],[-194,85]],hull,6,true,dark);
  path([[-186,42],[-163,31],[237,31],[250,52],[233,67],[-183,69]],'#203d4c',5,true,dark);
  for(let x=-163;x<239;x+=22){box(x,45,16,19,2,'#415e65',dark,1.5);path([[x+3,48],[x+3,60]],'#90aa9d',1.1)}
  path([[-62,87],[161,80],[103,128],[-19,128]],'#bfad75',4,true,dark);
  box(-16,91,117,30,7,'#283b46',dark,3);box(-8,96,39,15,3,'#51b9a4',dark,2);
  for(let j=0;j<7;j++)ellipse(37+j*8.3,104,2.5,2.5,j%2?gold:sea,dark,1);
  path([[3,120],[13,145],[53,149],[91,142],[102,119]],'#4a7683',4,true,dark);
  path([[7,146],[48,152],[92,146]],sea,3.5);
  // Upper deck dividers and working machine details.
  path([[-162,-42],[-126,-58],[-52,-58],[-30,-40],[-25,13],[-165,14]],'#739393',4,true,dark);
  box(-151,-30,93,35,5,'#283e49',dark,3);
  for(let j=0;j<3;j++){box(-144+j*26,-19,19,12,3,j===1?'#61917b':'#465d65',dark,1.5);ellipse(-138+j*26,-13,2.6,2.6,sea);}
  box(-43,-44,73,55,5,'#2b454c',dark,3);for(let i=0;i<4;i++)path([[-40,-35+i*10],[25,-35+i*10]],'#506d72',1.6);
  c.save();c.translate(50,-53);c.rotate(t*.65);ellipse(0,0,17,17,'#3a655d',dark,4);path([[-15,1],[15,1]],sea,2.6);path([[1,-15],[1,15]],sea,2.6);c.restore();
  for(const j of [0,1]){const x=-143+j*33;box(x,-69,15,14,2,'#4e6b68',dark,3);ellipse(x+7,-61,3.3,3.3,j?gold:sea);}
  for(let j=0;j<23;j++){const x=-187+j*19;ellipse(x,74,1.8,1.8,'#202f39');}
  path([[-161,-69],[-106,-74],[-38,-78],[20,-75],[111,-72],[178,-66]],'#b8bf9a',1.7);
  const pen=['#d64d53','#fff1d4','#349465','#5d83a8','#cf9a5c','#6f9b7d'];
  for(let i=0;i<pen.length;i++){const x=-155+i*59,y=-69-Math.sin(i)*5;box(x,y,17,9,1,pen[i],dark,1.5);}
  // The orange ladder is the visual route out; crescent on the right is a pulse emitter.
  for(let y=22;y<110;y+=11)path([[116,y],[133,y]],'#735b44',2.5);
  path([[116,19],[116,111]],'#b59a5f',3);path([[133,20],[133,103]],'#b59a5f',3);
  c.save();c.shadowColor='#25f5d7';c.shadowBlur=15;ellipse(254,47,8,13,sea,dark,3);c.restore();
  crew('CA',55,105,16,1,false);
  c.restore();
 }
 if(t>=36){crew('JP',l(-16,-105,o.wing),l(4,-12,o.wing),21,1,false);crew('BR',l(132,10,o.wing),l(18,-14,o.wing),20,1,false);}
 // A pair of side panels become an armored cabin only after the earlier exposed platform fails.
 if(o.wing>0){c.save();c.globalAlpha=o.wing;box(139,-44,130,63,12,'#56868a',dark,5);box(149,-35,105,25,6,'#345d70',dark,4);for(let x=151;x<250;x+=24)path([[x,-29],[x+14,-19]],sea,3);for(let x=145;x<262;x+=27)ellipse(x+6,13,3,3,gold);c.restore();crew('US',227,0,23,1,false);}
 const fxX=o.rig>0?181:143,fxY=o.rig>0?14:8;
 c.save();c.translate(fxX,fxY);if(o.stage===3)c.rotate(.19);
 box(-15,-11,51,22,7,o.rig?'#458b89':'#aa8a5c',dark,4);box(32,-16,12,30,4,'#81cfc1',dark,4);ellipse(3,0,4,4,gold);c.restore();
 const slideX=-8;
 if(o.hanging){
  const drop=s((t-22.4)/.72), amt=drop*(1-o.climb);const endX=slideX-66*amt+Math.sin(t*6)*14*amt,endY=52+amt*235;
  box(-25,28,38,22,6,'#9b7962',dark,4);ellipse(-8,39,9,9,'#efc888',dark,3);
  path([[slideX,38],[slideX-28*amt+gust,54+amt*88],[endX,endY]],dark,9);
  path([[slideX,38],[slideX-28*amt+gust,54+amt*88],[endX,endY]],gold,4.5);
  crew('JP',endX,endY+20,24,1,true);
  path([[endX+8,endY+19],[endX+5,endY+3]],'#f2e7d8',6);
 }
 if(t>11.55&&t<15.65){const j=t-11.55;z(196+52*s((j-2.8)/.7),76+32*s((j-2.8)/.7),1,18,s((j-2.83)/.72),false);}
 if(t>20.25&&t<23.05){const d=t-20.25;z(229-d*15,83+d*12,3,18,s((d-1.12)/.65),false);}
 if(t>23&&t<26.3){const d=t-23;c.save();c.translate(268+d*23,66+d*d*18);c.rotate(d);box(-11,-5,22,17,3,'#bc986e',dark,4);c.restore();}
 c.restore();
 for(const f of o.shock){const d=t-f,wide=o.stage>1;const x0=hx+(wide?225:182),x=l(x0,1027,cl(d/.64)),y=l(hy+11,hy+11+(o.stage===3?63:26),cl(d/.64));
  c.save();c.globalAlpha=Math.min(1,1.45*(1.28-d));if(!wide){ellipse(x,y,10,8,gold,dark,2)}
  else for(let j=0;j<3;j++){c.beginPath();c.ellipse(x-j*23,y,9+j*4,l(8,27,cl(d))+j*3,0,0,7);c.lineWidth=4;c.strokeStyle=j===0?'#e5ffce':'#8ff0db';c.stroke()}
  if(d>.5){for(let j=0;j<12;j++)ellipse(x+seed(j*2)*66-33,y+seed(j)*81-41,2.7,2.5,j%2?sea:gold)}
  c.restore();
 }
 // A little scout on the second plane proves there is another aircraft
 // before the rope scene. It has an independent approach and falls behind on impact.
 if(t>7.4&&t<21.8){
  const a=s((t-7.4)/2.1),b=s((t-18.4)/2.8),x=l(1110,788,a)+225*b,y=175+Math.sin(realtime*2.9)*8;
  c.save();c.translate(x,y);c.scale(.50,.50);
  path([[-71,-10],[-153,-30],[-150,17],[-53,25],[69,25],[99,11],[99,-17],[67,-33],[-27,-37]],'#8c9d70',6,true,dark);
  path([[-15,3],[-22,47],[29,47],[76,7]],'#56766e',5,true,dark);path([[-130,-18],[-150,-52],[-167,-47],[-151,9]],'#799a7e',5,true,dark);
  box(34,-40,36,27,7,'#335764',dark,4);ellipse(56,-24,10,9,'#a8dbc4',dark,3);path([[100,-38*Math.cos(realtime*34)],[100,37*Math.cos(realtime*34)]],dark,7);
  c.restore();
 }
 // Rear/canopy contrast: a short shield pulse originating on the tail module,
 // explicitly aimed away from the dangling character.
 for(const f of [19.6,29.5,41.12]){
  const d=t-f;if(d<0||d>1.08)continue;const x=hx-143-d*237,yy=hy+17-d*48;
  c.save();c.globalAlpha=Math.min(1,1.4*(1.08-d));for(let j=0;j<3;j++){c.beginPath();c.ellipse(x+j*22,yy+j*4,8,16+14*j+12*d,0,0,7);c.strokeStyle=j?'#a5d8fa':'#fff6bf';c.lineWidth=3;c.stroke();}
  if(d>.4){for(let j=0;j<9;j++)ellipse(x+seed(j*3)*77-36,yy+seed(j)*70-35,2+seed(j+8)*3,2.7,j%2?sea:gold)}
  c.restore();
 }
 // Escort silhouette enters during the rescue and peels away with the threat.
 if(t>=26&&t<=43.8){const k=s((t-26)/2),exit=s((t-42)/1.8);c.save();c.translate(l(1194,1030,k)+261*exit,145+Math.sin(t*3)*7);c.scale(.49,.49);
  path([[-30,0],[-179,-11],[-177,11],[-45,35]],'#4c7975',7,true,dark);box(-58,-37,125,72,23,'#68998d',dark,7);box(9,-24,45,31,8,'#365e65',dark,4);
  path([[-24,-36],[-24,-58]],dark,10);ellipse(-24,-63,112,12,'#c1ebe768',null);path([[-24-117*Math.cos(t*27),-63],[-24+117*Math.cos(t*27),-63]],'#345869',7);
  path([[-51,42],[62,42],[73,36]],dark,8);ellipse(21,-4,9,9,sea,dark,3);c.restore();
 }
 if(t>=38.4&&t<=43.8){
  c.save();const progress=s((t-38.4)/.73);c.globalAlpha=.52*progress*(1-s((t-43.2)/.6));
  c.beginPath();c.ellipse(hx+172,hy+1,315,183,0,-1.11,1.07);c.lineWidth=3;c.strokeStyle=sea;c.shadowColor=sea;c.shadowBlur=10;c.stroke();c.restore();
 }
 if(caption){const cue=o.t<5?cues[0]:cues.findLast(([at])=>at<=t);const win=t>=43.1;
  box(32,25,236,40,8,'#183142d6');text('COUNTRY SURVIVAL',150,51,18,sea);
  box(1045,25,202,40,8,'#183142d6');text(o.t<5?'COLD OPEN':'LEVEL '+o.stage+(win?'  CLEARED':''),1147,51,18,lime);
  const cap=cue[1],w=Math.max(310,cap.length*16+60);box((W-w)/2,634,w,57,11,'#162a38ef',null);text(cap,W/2,671,25,white);
 }
}
function makeAudio(){
 const sampleRate=24000,N=Math.round(duration*sampleRate),left=new Float32Array(N),right=new Float32Array(N);
 for(let i=0;i<N;i++){
  const t=i/sampleRate,T=t<5?29.1+t*.75:sceneClock(t),fade=s(t/.1)*s((duration-t)/.45);
  const hz=[58.27,65.41,49,55][Math.floor(t/4)%4];
  const air=Math.sin(T*17)*Math.sin(T*124)*.021;
  const wave=air+.029*Math.sin(2*Math.PI*hz*t)*(.64+.36*Math.sin(t*3.6))+.012*Math.sin(Math.PI*4*hz*t+Math.sin(t*1.7));
  let hit=0;
  for(const e of fires){const d=T-e;if(d>=0&&d<.36)hit+=.125*Math.exp(-d*12)*Math.sin(2*Math.PI*(140*d+330*d*d));}
  for(const [e,a] of [[14,.13],[22.1,.27],[29.8,.14],[34.05,.12],[36,.15]]){
   const d=T-e;if(d>=0&&d<.76)hit+=a*Math.exp(-d*8)*(.55*Math.sin(2*Math.PI*54*d)+.45*(seed(i)-.5));}
  left[i]=fade*(wave+hit*.85);right[i]=fade*(wave+hit*.98);
 }
 return {length:N,sampleRate,getChannelData:(i)=>i?right:left};
}
g.HeliDefense=Object.freeze({duration,marks,cues,state,paint,makeAudio});
if(typeof module==='object')module.exports=g.HeliDefense;
})(globalThis);
