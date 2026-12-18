((g)=>{
'use strict';
const duration=48;
const marks=[[0.25,'hook','Cold open'],[5.5,'level1','Level 1 · One helicopter'],[14.5,'level2','Level 2 · Side platform'],[24.5,'level3','Level 3 · Rope rescue'],[36.5,'level4','Level 4 · Armored cabin']];
const cues=[[0,'DON’T LET GO!'],[5,'EARLIER THAT FLIGHT'],[6.8,'LEVEL 1 · ONE HELICOPTER'],[12,'THEY’RE ON THE SKID'],[14,'LEVEL 2 · SIDE PLATFORM'],[21.5,'THEY CAME FROM BELOW'],[24,'LEVEL 3 · ROPE RESCUE'],[31,'PULL NOW!'],[36,'LEVEL 4 · ARMORED CABIN'],[43.2,'CREW SAFE · OUTER RAIL LOST']];
const fires=[9,11.2,16.8,18.65,20.45,27.3,29.5,31.55,38.8,40.45,42.1];
const cl=x=>Math.max(0,Math.min(1,x)),s=x=>{x=cl(x);return x*x*(3-2*x)},l=(a,b,p)=>a+(b-a)*p;
const seed=i=>{const u=Math.sin(i*47.27+11.6)*43758.54;return u-Math.floor(u)};
function state(input){const t=Math.max(0,Math.min(duration,Number(input)||0));
 const raw=t<5?29.1+t*.75:t;
 const stage=raw<14?1:raw<24?2:raw<36?3:4;
 return {t,raw,stage,rig:s((raw-14)/1.55),wing:s((raw-36)/1.8),
   rip:s((raw-22.1)/.8),climb:s((raw-29.85)/4.2),
   hanging:raw>=22.4&&raw<34.05, rescued:raw>=34.05,
   shock:fires.filter(f=>raw>=f && raw<=f+1.28)};}
function paint(c,seconds,caption=true){const o=state(seconds),t=o.raw,W=1280,H=720;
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
  c.save();c.translate(x,y);c.rotate(fall*(j%2?1.05:-.91));const leg=Math.sin(t*15+j)*7;
  if(carry){path([[3,4],[6,-57],[-22,-92],[18,-92],[6,-57]],'#393f50',3);path([[-50,-88],[-32,-115],[18,-119],[45,-91],[30,-84],[-33,-85]],['#996376','#858e69','#817495'][j%3],4,true,dark);path([[-18,-112],[-6,-87],[12,-96],[24,-90]],'#cab98987',2);}
  path([[-8,10],[-9+leg,27]],dark,8);path([[8,10],[12-leg,27]],dark,8);
  box(-16,-1,31,20,5,['#525b70','#6d563f','#655c77'][j%3],dark,4);
  path([[6,5],[19,-1],[22,4]],'#a5ba73',7);path([[-8,2],[-20,0],[-24,7]],'#a5ba73',7);
  box(-18,-r-12,r*1.7,r*1.55,8,['#9fbd6f','#88a65c','#a5af70'][j%3],dark,4);
  path([[-10,-r-8],[-5,-r-11],[1,-r-8]],'#cbd094',2.7);ellipse(-7,-11,5,5.8,'#f8d48d');ellipse(5,-10,4.5,5.2,'#f6d080');path([[-8,1],[2,2]],dark,3);
  if(fall>.25)star(16,-40,7,gold);c.restore();
 }
 c.setTransform(c.canvas.width/W,0,0,c.canvas.height/H,0,0);c.lineJoin=c.lineCap='round';
 let grad=c.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#2a5570');grad.addColorStop(.6,'#82aaa8');grad.addColorStop(1,'#e2b483');box(0,0,W,H,0,grad);
 ellipse(1042,126,74,72,'#f8d89c');
 for(let k=0;k<3;k++){const pts=[[0,H]];for(let j=0;j<27;j++){const x=j*56-75,y=552+k*40-(60+k*23)*seed(j*7+k*29);pts.push([x,y])}pts.push([W,H]);path(pts,['#779799','#557983','#376075'][k],0,true)}
 for(let j=0;j<34;j++){let x=((j*74-t*52+10000)%1380)-46,y=560+seed(j)*153;const h=16+seed(j+8)*23;path([[x-14,y],[x,y-h],[x+13,y]],'#2c525a',1,true)}
 for(let j=0;j<5;j++){const x=((j*292-t*(12+j*.8)+5000)%1570)-190,y=153+j*85;ellipse(x,y,115,22,'#e7f1e443');ellipse(x-24,y-14,62,21,'#f6f4e45b')}
 // Cartoony air wake and perspective; reserved clear band below the cabin for the cable.
 for(let j=0;j<18;j++){let yy=95+j*25,xx=((j*241-t*(90+j%3*46)+20000)%1530)-90;path([[xx,yy],[xx+21+seed(j)*52,yy]],'#e1f3ed3d',2.7)}
 const yaw=o.stage===4?s((t-40.4)/2.6):0;
 const bob=Math.sin(t*3.8)*6;
 const hx=442+bob-40*yaw,hy=292+Math.sin(t*2.6)*4-18*yaw;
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
 // Heli silhouette, tails stay left and the moving rotor reads from the very first frame.
 c.save();c.translate(hx,hy);c.rotate(Math.sin(t*2.9)*.021-.03*yaw);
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
 const roll=Math.sin(t*31);path([[-28-222*Math.cos(t*31),-119+13*roll],[-28+223*Math.cos(t*31),-119-13*roll]],'#47626d',7);
 ellipse(-28,-119,15,7,'#a4cfc3',dark,4);
 // Cabin windows, VN keeps control while BR moves the pulse machine.
 box(-133,-49,65,42,12,'#315466',dark,4);path([[-120,-42],[-102,-42],[-118,-26]],'#9fe9e1',2.5);
 box(-53,-54,97,79,10,'#243643',dark,4);box(57,-53,74+o.wing*17,60,13,'#366c7d',dark,4);
 path([[69,-43],[108+o.wing*14,-43],[79,-18]],'#79ccd4',2);
 crew('VN',96,-14,25,1,t>21&&t<33);
 if(t<22.4||o.rescued)crew('JP',l(-16,-8,s((t-21.85)/.55)),t<22.4?l(4,72,s((t-21.85)/.55)):l(72,4,s((t-34.05)/.97)),22,1,t>21.85&&t<22.4);
 if(o.rig>.25){const deckL=143, deckW=l(0,145,o.rig);box(deckL,40,deckW,16,4,'#af9b68',dark,4);path([[deckL+13,50],[deckL+65,71],[deckL+deckW-9,53]],'#d7b481',4);
   if(t<22.1){box(deckL+deckW-15,13,17,29,3,'#80a8a4',dark,4)}
   if(o.rip>.02&&t<26.2){const d=(t-22.1);c.save();c.translate(deckL+deckW-7+25*o.rip,15+35*d*d);c.rotate(d*1.6);box(-7,0,14,28,3,'#80a8a4',dark,4);c.restore();}
   crew('BR',132,18,21,1,t<33&&t>22);
 }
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
 // Escort silhouette enters during the rescue and peels away with the threat.
 if(t>=26&&t<=43.8){const k=s((t-26)/2),exit=s((t-42)/1.8);c.save();c.translate(l(1194,1030,k)+261*exit,145+Math.sin(t*3)*7);c.scale(.49,.49);
  path([[-30,0],[-179,-11],[-177,11],[-45,35]],'#4c7975',7,true,dark);box(-58,-37,125,72,23,'#68998d',dark,7);box(9,-24,45,31,8,'#365e65',dark,4);
  path([[-24,-36],[-24,-58]],dark,10);ellipse(-24,-63,112,12,'#c1ebe768',null);path([[-24-117*Math.cos(t*27),-63],[-24+117*Math.cos(t*27),-63]],'#345869',7);
  path([[-51,42],[62,42],[73,36]],dark,8);crew('CA',19,-3,20,1);c.restore();
 }
 if(caption){const cue=cues.findLast(([at])=>at<=o.t);const win=t>=43.1;
  box(32,25,236,40,8,'#183142d6');text('COUNTRY SURVIVAL',150,51,18,sea);
  box(1045,25,202,40,8,'#183142d6');text(o.t<5?'COLD OPEN':'LEVEL '+o.stage+(win?'  CLEARED':''),1147,51,18,lime);
  const cap=cue[1],w=Math.max(310,cap.length*16+60);box((W-w)/2,634,w,57,11,'#162a38ef',null);text(cap,W/2,671,25,white);
 }
}
function makeAudio(){
 const sampleRate=24000,N=Math.round(duration*sampleRate),left=new Float32Array(N),right=new Float32Array(N);
 for(let i=0;i<N;i++){
  const t=i/sampleRate,T=state(t).raw,fade=s(t/.1)*s((duration-t)/.45);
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
