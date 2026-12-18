(()=>{
'use strict';
const $=id=>document.getElementById(id);
const canvas=$('cityFilm'), c=canvas.getContext('2d',{alpha:false});
const W=1280,H=720,D=44,TAU=Math.PI*2;
const ink='#0b1428', steel='#58738b', aqua='#75f8cf', acid='#b2f965', yellow='#ffd583', gold='#ffb665', pink='#ff6684', paper='#f4fcff';
const {sin,cos,abs,min,max,floor}=Math;
const clamp=x=>max(0,min(1,x)), smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const lerp=(a,b,u)=>a+(b-a)*u;
const between=(t,a,b)=>smooth((t-a)/(b-a));
const rng=(i)=>{const a=sin(i*98.1383+19.885)*43758.5453;return a-floor(a)};
const cue=[
 ['BLACKOUT AT THE CROSSROADS','CROSS THE STREET · REACH THE STATION'],
 ['ELEVATED STATION','RESTORE POWER · OPEN THE GATE'],
 ['THE ESCAPE ROUTE','GET EVERYONE ON THE TRAIN']
];
const roster=[
 ['VN','#e64a55'],['JP','#f7f6f1'],['BR','#36a26d'],['US','#d45967'],['DE','#ffcb58'],['KR','#f4f3ee']
];
let version=54,T=0,handle=0,playing=false,start=0,busy=false,stopExport=false,lastPaint=0,ac,source,audioCache;
function rect(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);c.fill()}
function edged(x,y,w,h,col,r=8,b=4){rect(x,y,w,h,col,r);c.strokeStyle=ink;c.lineWidth=b;c.stroke()}
function ellipse(x,y,a,b,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()}
function circ(x,y,r,col){ellipse(x,y,r,r,col)}
function line(x,y,X,Y,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function poly(arr,col,stroke=0){c.fillStyle=col;c.beginPath();arr.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();if(stroke){c.lineWidth=stroke;c.strokeStyle=ink;c.stroke()}}
function label(str,x,y,z,col=paper,align='left',weight=850){c.font=weight+' '+z+'px system-ui,sans-serif';c.textAlign=align;c.fillStyle=col;c.fillText(str,x,y)}
function grad(x,y,X,Y,stops){const g=c.createLinearGradient(x,y,X,Y);stops.forEach(([v,k])=>g.addColorStop(v,k));return g}
const halos=new Map();
function glow(x,y,r,color){
 let p=halos.get(color);
 if(!p){p=document.createElement('canvas');p.width=p.height=160;const b=p.getContext('2d'),g=b.createRadialGradient(80,80,0,80,80,80);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');b.fillStyle=g;b.fillRect(0,0,160,160);halos.set(color,p)}
 c.drawImage(p,x-r,y-r,r*2,r*2);
}
function star(x,y,r,col,n=5){const p=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n,s=i%2?r*.43:r;p.push([x+s*sin(a),y-s*cos(a)])}poly(p,col)}
function edgeLine(x,y,X,Y,w,col){line(x,y,X,Y,w+6,ink);line(x,y,X,Y,w,col)}
function tile(x,y,w,h,msg,color=aqua){edged(x,y,w,h,'#142a43',7,2);label(msg,x+w/2,y+h*.71,min(18,w/(msg.length*.58)),color,'center')}
function bolts(x,y,w,h){for(const X of [x+8,x+w-8])for(const Y of [y+7,y+h-7])circ(X,Y,2.2,'#bdd5db')}
function caution(x,y,w){rect(x,y,w,12,ink);for(let p=4;p<w-14;p+=22)poly([[x+p,y+12],[x+p+8,y],[x+p+17,y],[x+p+9,y+12]],gold)}
const atlas=new Map();
function skyline(theme,dark){
 const key=theme+'-'+dark;if(atlas.has(key))return atlas.get(key);
 const a=document.createElement('canvas');a.width=W;a.height=H;
 // Paint static skyline using simple local primitives. Each atmosphere is cached.
 const ctx=a.getContext('2d');
 function box(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
 const g=ctx.createLinearGradient(0,0,0,558);
 for(const [i,color] of (dark?[[0,'#08152f'],[.6,'#233362'],[1,'#68436c']]:theme===2?[[0,'#151c47'],[.6,'#674278'],[1,'#ba6472']]:[[0,'#1b2854'],[.6,'#565387'],[1,'#f57d81']]))g.addColorStop(i,color);
 box(0,0,W,H,g);
 ctx.beginPath();ctx.arc(997,165,85,0,TAU);ctx.fillStyle=dark?'#aba4e1':'#ffcbad';ctx.fill();
 for(let i=0;i<56;i++){const x=rng(i+400)*W,y=18+rng(i+900)*303;if((x-997)**2+(y-165)**2>88**2){ctx.globalAlpha=.17+rng(i+80)*.32;box(x,y,i%6===0?3:1.6,i%6===0?3:1.6,'#ecf5ff')}}
 ctx.globalAlpha=1;
 for(let layer=0;layer<3;layer++){
  let x=-42;
  for(let i=0;x<W;i++){const n=i+layer*91,w=40+rng(n+200)*78,h=62+rng(n+285)*(152+layer*15),y=485-h+layer*16;
   box(x,y,w,h+190,['#654c79','#413655','#242943'][layer]);box(x+4,y-5,w-8,6,['#886084','#594666','#48425f'][layer]);
   if(n%4===0)box(x+w*.6,y-34,2,30,'#34324c');
   for(let yy=y+12;yy<502;yy+=14)for(let xx=x+8;xx<x+w-8;xx+=13){
    const v=rng(n*61+floor(xx)*3+floor(yy)*7);
    if(v>.37)box(xx,yy,5,8,v>(dark?.93:.63)?(v>.87?'#ffaf8f':'#da9baf'):'#322d49');
   }
   x+=w+5+rng(n+40)*12;
  }
 }
 atlas.set(key,a);return a;
}
function rain(t,dark){
 c.save();c.globalAlpha=dark?.21:.12;
 for(let i=0;i<62;i++){const x=(rng(i+130)*1380+1460-t*70%1380+1380)%1380-48,y=(rng(i+820)*H+t*(410+60*(i%3)))%H;line(x,y,x-12,y+27,1.3,'#a1cbea')}
 c.restore();
}
function streetLamp(x,y,t,on){
 edgeLine(x,y-112,x,y,7,'#54647f');edgeLine(x,y-108,x+31,y-108,6,'#667896');
 edged(x+24,y-116,30,13,'#617592',4,2);rect(x+27,y-108,24,5,on?yellow:'#344961',2);
 if(on){c.save();c.globalAlpha=.32;poly([[x+28,y-106],[x+50,y-106],[x+100,y],[x-23,y]],grad(x,y-106,x,y,[[0,'#ffde9299'],[1,'#ffde9200']]));c.restore();glow(x+42,y-105,44,'#ffe0a07a')}
}
function sedan(x,y,color){
 c.save();c.translate(x,y);
 ellipse(60,8,77,9,'#11192b');
 poly([[-18,0],[-19,-27],[3,-39],[23,-65],[78,-64],[109,-37],[129,-30],[134,-7],[125,0]],color,5);
 poly([[14,-37],[31,-59],[56,-59],[56,-38]],'#6884ab',2);poly([[62,-58],[78,-58],[99,-38],[62,-38]],'#90a2c2',2);
 edged(-16,-15,147,16,'#423850',4,3);rect(-17,-27,15,8,pink,2);rect(119,-26,14,9,yellow,2);
 for(const a of [8,105]){circ(a,1,16,ink);circ(a,1,8,steel);circ(a,1,3,'#bbc4d3')}
 c.restore();
}
function signal(x,y,on,t){
 edgeLine(x,y-70,x,y+72,7,steel);edged(x-14,y-79,28,73,'#1d2c45',7,3);
 [pink,yellow,aqua].forEach((p,i)=>{const q=on?(i===2?p:'#363648'):(i===0&&sin(t*11)>-.4?p:'#332c49');circ(x,y-65+i*20,6,q);if(q===p)glow(x,y-65+i*20,26,p+'8a')});
}
function street(t,dark){
 for(const [x,sign,neon] of [[32,'KAI DINER',pink],[985,'SKYLINE',aqua]]){
  edged(x,285,247,230,'#4b3658',4,5);
  rect(x+10,313,227,24,'#795473');edged(x+14,359,218,126,'#22283f',3);
  for(let j=0;j<3;j++){rect(x+21+j*71,370,61,100,dark?'#21304d':'#824765',4);line(x+25+j*71,417,x+76+j*71,385,2,'#d5a3ab42')}
  edged(x+25,289,196,37,'#28223d',7,3);label(sign,x+122,314,23,dark?'#b093a8':neon,'center');
  for(let j=0;j<8;j++)poly([[x+14+j*27,344],[x+40+j*27,344],[x+48+j*27,362],[x+16+j*27,362]],j%2?'#32263b':'#a05473');
  if(!dark)glow(x+122,307,79,neon+'32');
 }
 rect(0,500,W,37,'#798397');rect(0,529,W,10,'#dad1be');rect(0,539,W,181,grad(0,539,0,H,[[0,'#473b57'],[1,'#141d32']]));
 rect(0,615,W,3,'#96929d55');rect(0,625,W,2,'#96929d33');
 for(let j=0;j<7;j++){line(35+j*189,619,94+j*189,619,4,'#f9cc977a');poly([[511+j*27,539],[525+j*27,539],[562+j*33,698],[542+j*33,698]],'#cbd2d04f')}
 for(let i=0;i<12;i++)ellipse(rng(i+27)*W,561+i*13,37+i%4*15,3+i%3,'#7c7ba766');
 sedan(104,568,'#984675');sedan(1015,571,'#367b8f');
 streetLamp(315,536,t,!dark);streetLamp(922,536,t,!dark);signal(416,458,!dark,t);
 tile(694,444,134,30,'SKYRAIL →',aqua);
}
function train(x,y,t,powered,opened=false,passengers=0){
 c.save();c.translate(x,y);
 for(let j=0;j<2;j++){
  const z=j*270;edged(z,0,267,110,'#263852',14,6);
  poly([[z+4,85],[z+4,30],[z+27,9],[z+235,9],[z+264,34],[z+264,89]],'#5399a3',3);
  rect(z+5,66,255,13,'#fab36e',3);rect(z+5,83,255,10,'#314e6e',3);
  for(let k=0;k<3;k++){
   const u=z+24+k*76;edged(u,24,k===2?58:60,38,powered?'#234566':'#202e48',7,3);
   if(powered){poly([[u+5,55],[u+21,28],[u+34,28],[u+17,55]],'#9af6d32e');rect(u+4,50,50,5,'#79ddb733',2)}
   const i=j*3+k;
   if(i<passengers){c.save();c.translate(u+29,45);c.scale(.36,.36);circ(0,0,26,ink);circ(0,0,23,roster[i][1]);drawFlag(roster[i][0],23);for(const d of [-1,1]){circ(d*8,0,5,paper);circ(d*8+1,0,2.4,ink)}c.restore()}
  }
  if(opened&&j===0){edged(z+100,22,66,68,'#0f213b',8);rect(z+106,81,54,8,'#f8b95e',2);rect(z+112,28,43,9,'#d2f1c0',2)}
  for(const u of [z+51,z+217]){circ(u,104,17,ink);circ(u,104,9,'#536b84');circ(u,104,4,'#b9c5c0')}
  tile(z+187,73,52,15,j?'C02':'C01',paper);
 }
 if(powered){
  glow(532,51,64,'#fff49a65');edged(523,43,16,13,yellow,3,2);
  if(t>39){c.save();c.globalAlpha=.6;poly([[533,48],[533,56],[690,88],[690,26]],grad(533,53,690,53,[[0,'#fff3ab83'],[1,'#fff3ab00']]));c.restore()}
 }
 c.restore();
}
function rails(y,t,moving){
 rect(0,y,W,61,'#2f3147');rect(0,y+25,W,10,'#0e1830');rect(0,y+8,W,5,'#90a0af');rect(0,y+48,W,4,'#5e6d86');
 for(let i=-3;i<36;i++){const x=i*47-(moving?t*108%47:0);poly([[x,y+15],[x+15,y+15],[x+5,y+54],[x-14,y+54]],'#50607c');line(x+1,y+21,x-8,y+47,2,'#33435e')}
 rect(0,y+54,W,10,'#8292a5');rect(0,y+63,W,5,'#16263f');
}
function floorDeck(y){
 rect(0,y,W,27,'#67788e');rect(0,y+6,W,7,'#9babb2');caution(0,y+14,W);
 for(let i=0;i<11;i++){
  const x=i*145-18;edged(x,y+26,117,25,'#455c75',3,3);bolts(x,y+26,117,25);
  edgeLine(x+6,y+53,x+90,y+114,5,'#47617a');edgeLine(x+104,y+53,x+16,y+114,5,'#47617a');
 }
 rect(0,y+113,W,64,'#142441');
}
function stationRoof(power,t,platform){
 edged(63,170,1118,55,'#34465e',5,5);rect(71,171,1099,11,'#718696');
 for(let i=0;i<8;i++){
  const x=111+i*143;
  edgeLine(x,222,x,platform,9,'#4b6985');
  edgeLine(x,224,x+34,261,5,'#465971');
  rect(x+11,209,112,5,power?'#adffd877':'#6d67af55',2);
  if(power)glow(x+53,224,68,'#75f8cf41');
 }
 edged(487,180,316,37,'#142236',4);label('SKYRAIL    •    CENTRAL',645,207,23,power?aqua:'#b8b1c4','center');
 for(const x of [242,929]){
  edged(x,258,125,51,'#142641',6,3);label(power?'POWER ON':'BLACKOUT',x+62,281,13,power?aqua:pink,'center');
  rect(x+11,287,104,8,'#213955',4);const n=power?104:15+10*abs(sin(t*7));rect(x+11,287,n,8,power?aqua:pink,4);
 }
}
function station(t,power){
 rails(458,t,false);train(785,334,t,power,power&&t>20.5);
 stationRoof(power,t,498);floorDeck(500);
 for(const x of [141,969]){edged(x,457,118,13,'#344a63',4);for(let j=0;j<3;j++)edgeLine(x+11+j*46,465,x+11+j*46,498,4,'#688399')}
}
function shed(t,power,aboard){
 rails(504,t,t>=39);
 if(t>=39){
  const shift=between(t,39,43.8);train(450+shift*1060,403,t,true,false,aboard);
 }else train(676,402,t,power,power&&t>=37.6,aboard);
 for(const x of [78,552,1120]){edgeLine(x,542,x,243,13,'#527087');edgeLine(x,244,x+109,197,10,'#55738c');edgeLine(x+109,197,x+109,232,4,'#6c8a9d');edged(x+83,228,49,12,power?aqua:gold,3,3);glow(x+107,234,90,power?'#75f8cf3a':'#ffb66542')}
 floorDeck(553);tile(69,265,184,31,'ESCAPE ROUTE',yellow);
}
function drawFlag(id,r){
 if(id==='VN'){star(0,0,r*.51,'#ffe66a')}
 if(id==='JP'){circ(0,0,r*.5,'#db5370')}
 if(id==='BR'){poly([[0,-r*.72],[r*.88,0],[0,r*.72],[-r*.88,0]],'#ffe07a');circ(0,0,r*.40,'#2b5293');line(-r*.32,-r*.07,r*.32,r*.07,3,paper)}
 if(id==='DE'){rect(-r,-r,2*r,r*.67,'#272437');rect(-r,-r*.33,2*r,r*.67,'#db5460')}
 if(id==='US'){for(let i=0;i<7;i++)rect(-r,-r+i*r*2/7,2*r,r/7,paper);rect(-r,-r,r*.98,r,'#465d9d');for(let i=0;i<7;i++)circ(-r*.7+i%3*r*.21,-r*.74+floor(i/3)*r*.23,1.4,paper)}
 if(id==='KR'){circ(0,0,r*.43,'#517ece');c.fillStyle='#d65870';c.beginPath();c.arc(0,0,r*.43,Math.PI,TAU);c.fill();for(const d of [-1,1])for(const e of [-1,1])for(let j=0;j<2;j++)line(d*r*.51+j*3,e*r*.54,d*r*.73+j*3,e*r*.67,2.5,ink)}
}
function ball(i,x,y,scale,t,dir=1,mode='run'){
 const [id,color]=roster[i],r=26;const step=t*12+i*1.3;
 const bob=mode==='run'?abs(sin(step))*9:mode==='repair'?sin(step)*1.5:sin(t*3+i)*2;
 ellipse(x,y+3,27*scale,6*scale,'#0b132971');c.save();c.translate(x,y-bob*scale);c.scale(scale,scale);
 const stride=mode==='run'?sin(step)*10:2;
 for(const d of [-1,1]){edgeLine(d*10,-7,d*(13+stride),-2-abs(stride)*.3,5,'#75899b')}
 c.translate(0,-r);c.rotate(mode==='run'?dir*.14:0);c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();
 rect(-r,-r,2*r,2*r,color);drawFlag(id,r);
 const g=grad(0,-22,0,24,[[0,'#fff8eb44'],[.4,'#ffffff00'],[1,'#10183288']]);rect(-r,-r,2*r,2*r,g);
 ellipse(-10,-17,11,4,'#ffffff66');
 c.restore();c.beginPath();c.arc(0,0,r,0,TAU);c.lineWidth=4;c.strokeStyle=ink;c.stroke();
 for(const d of [-1,1]){const ex=d*9+dir*4;ellipse(ex,-2,6,7,paper);c.strokeStyle=ink;c.lineWidth=2.2;c.stroke();circ(ex+dir*2,-1,2.3,ink);line(ex-5,-10,ex+4,-8+(dir===d?2:-2),2,ink)}
 if(mode==='repair'){edgeLine(20,8,35,4+sin(step)*8,5,paper);circ(36,4+sin(step)*8,6,yellow)}
 else{circ(dir*24+sin(step)*3,10,6,ink);circ(dir*24+sin(step)*3,9,4,paper)}
 tile(-15,26,30,16,id,paper);c.restore();
}
function zombie(x,y,s,t,i){
 const b=sin(t*(5+i%5)+i*2),a=abs(b);
 ellipse(x,y+2,24*s,5*s,'#0b14298f');c.save();c.translate(x,y-a*3*s);c.scale(s,s);c.rotate(-.07+.12*b);
 const skin=['#a5b980','#76aa93','#9f94bc'][i%3],coat=['#78568a','#844f64','#3a7884'][i%3];
 for(const d of [-1,1]){edgeLine(d*10,-27,d*10+b*12,-12,8,coat);edgeLine(d*10+b*12,-12,d*(12+b*13),-2,7,'#41516a')}
 edged(-18,-50,35,30,coat,7,4);edgeLine(13,-42,29,-40+b*8,7,skin);edgeLine(29,-40+b*8,37,-46+b*7,6,skin);
 edged(-16,-75,35,30,skin,8,4);
 edged(-20,-79,42,11,i%3===0?gold:'#424c69',4,3);
 for(const u of [-5,9]){circ(u,-61,5,ink);circ(u+1,-61,3,acid)}
 rect(2,-52,14,5,ink,2);for(let k=0;k<2;k++)rect(4+5*k,-52,3,3,paper);
 c.restore();
}
function sparks(x,y,t,color,n=10){
 for(let i=0;i<n;i++){const u=(t*(1.2+rng(i)*.5)+rng(i+91))%1,a=rng(i+16)*Math.PI*2;
  const X=x+cos(a)*54*u,Y=y+sin(a)*44*u+13*u*u;c.save();c.globalAlpha=1-u;line(X,Y,X+cos(a)*12*(1-u),Y+sin(a)*13*(1-u),2.7,color);c.restore()}
}
function bolt(x,y,X,Y,t,col=aqua){
 let px=x,py=y;
 for(let i=1;i<=8;i++){const u=i/8,a=lerp(x,X,u),b=lerp(y,Y,u)+(i===8?0:sin(i*35+t*35)*11);line(px,py,a,b,7,col+'52');line(px,py,a,b,2,col);px=a;py=b;}
}
const scenes=[0,10,21.8], powerAt=20.25, depart=39;
const timed=[
 [4.85,'BLACKOUT','Get to the elevated station.',pink],
 [12.9,'PLATFORM COLLAPSE','Clear the way before the train arrives.',pink,52],
 [17.15,'SPARE PARTS FOUND','DE and JP patch the gap. BR restores power.',yellow,52],
 [20.27,'POWER RESTORED','The signals are back online.',aqua],
 [23,'FIELD UPGRADE','Build the frame, fit the cables, then test the lift.',yellow,53],
 [28.95,'THE STORM GIANT ARRIVES','Three phases stand between the crew and the train.',pink,54],
 [39.12,'TRAIN DEPARTED','Everyone made it aboard.',aqua]
];
function timeline(t,v){
 t=max(0,min(D,Number(t)||0));
 const scene=t<scenes[1]?0:t<scenes[2]?1:2;
 const dark=t>=4.85&&t<powerAt, power=!dark;
 const broken=v>=52&&t>=12.9;
 const repair=broken?between(t,16.8,20.25):1;
 const build=v>=53?between(t,22.65,28.2):0;
 const up=v>=53?between(t,25.95,29.2):0;
 const phase=t<29.1?0:t<32.75?1:t<36.1?2:t<38.55?3:0;
 const aboard=max(0,min(roster.length,floor((t-37.6)/.21)+1));
 const rescued=t>=depart?roster.length:aboard;
 return {t,v,scene,dark,power,broken,repair,build,up,phase,aboard:rescued,leaving:t>=depart};
}
function gauge(x,y,w,p,fg,labelText){
 edged(x,y,w,36,'#192d48',7,3);label(labelText,x+11,y+15,11,fg);rect(x+11,y+21,w-22,6,'#45546c',3);
 if(p>0)rect(x+11,y+21,(w-22)*p,6,fg,3);
}
function gap(st){
 if(!st.broken||st.t>=21.8)return;
 const {t,repair}=st,damage=(1-repair)*between(t,12.9,13.45),x=697,y=501;
 if(damage>.02){
  const g=72*damage;
  poly([[x-g,y],[x-8,y-3],[x+9,y+5],[x+g,y],[x+g*.8,y+26],[x+g*.34,y+34],[x-g*.47,y+27]],ink,3);
  line(x-g-28,y-6,x-g*.46,y+4,4,'#242436');line(x+g+31,y-5,x+g*.48,y+6,3,'#242436');
  bolt(x-11,y+9,x+8,y+31,t,pink);glow(x,y+8,64,'#ff668454');
  for(let i=0;i<7;i++){
   const u=clamp((t-12.9)*2-i*.04),X=x+(rng(i+30)-.5)*165*u,Y=y+max(-36,110*u*u-55*u);
   c.save();c.globalAlpha=1-u;poly([[X,Y],[X+12,Y+2],[X+4,Y+11]],steel,2);c.restore();
  }
 }
 if(t>=16.8){
  const q=between(t,16.8,18.1);edged(x-63+(1-q)*110,y+2,126,17,repair>.98?'#a3ddd1':'#967c78',3,3);
  bolts(x-63+(1-q)*110,y+2,126,17);
  if(repair<.98){sparks(x-7,y-4,t,yellow,9);glow(x-7,y-4,44,'#ffc77954')}
 }
 gauge(542,560,308,repair,repair>.999?aqua:pink,repair>.999?'PLATFORM REPAIRED':'REPAIRING PLATFORM '+floor(repair*100)+'%');
}
function gantry(st){
 const {t,build,up}=st,x=409,y=553;
 const packed=build<.36,legs=between(t,22.65,24.3),arm=between(t,24.2,25.45),rewire=between(t,25,26.54),on=up>.15;
 if(build<=0)return;
 for(const d of [-1,1]){
  const X=x+d*83;edged(X-26,y-15,52,18,'#5f758b',3);
  edgeLine(X,y-15,X,y-18-171*legs,9,'#839bac');
  if(legs>.35)edgeLine(X,y-53,X-d*24,y-19,5,'#557887');
  if(legs>.6)for(let j=1;j<5;j++)rect(X-3,y-25-j*24,6,12,j%2?gold:'#536d85');
 }
 if(arm>0){
  edged(x-84,y-194,172*arm,20,'#66879d',4,4);caution(x-77,y-190,155*arm);
  if(rewire>0){
   const h=20+up*76;
   for(const d of [-1,1])edgeLine(x+d*44,y-171,x+d*44,y-45-h,3,'#9cacbb');
   edged(x-55,y-39-h,110,18,on?'#62968d':'#5d7088',4,4);rect(x-48,y-36-h,96,7,on?aqua:gold,2);
   for(const d of [-1,1])edgeLine(x+d*55,y-44-h,x+d*55,y-75-h,4,'#94b1bd');
   if(on)glow(x,y-43-h,66,'#75f8cf54');
  }
 }
 if(packed){edged(x-54,y-42,108,26,'#6e655e',3);caution(x-46,y-39,92);}
 if(!on&&t<26.2)sparks(x+78*(1-arm),y-22-170*legs,t,yellow,7);
 gauge(271,580,276,build,on?aqua:yellow,on?'LIFT ONLINE':t<24.3?'01 · BUILD THE FRAME':t<26?'02 · FIT THE CABLES':'03 · TEST THE LIFT');
}
function boss(st){
 const {t,v,phase}=st;if(t<28.75||t>=39.1)return;
 const wave=between(t,28.75,29.48)*(1-between(t,38.46,39.1));
 const x=lerp(1156,1018,wave),y=479,s=wave*(v>=54?1:.66);
 if(s<.02)return;
 ellipse(x,550,94*wave,15*wave,'#0a122e75');
 c.save();c.translate(x,y+sin(t*3)*7);c.scale(s,s);
 const p=v>=54?phase:0, ring=p===1?aqua:p===2?pink:yellow;
 if(p===1){
  for(let j=0;j<9;j++){const a=t*.84+j*TAU/9,X=cos(a)*111,Y=sin(a)*128-34;
   edgeLine(X,Y,X+cos(a+.85)*22,Y+sin(a+.85)*22,10,'#62bcb9');circ(X,Y,5,aqua)}
  glow(0,-22,158,'#75f8cf48');
 }
 if(p===2){
  glow(0,-8,192,'#ff66844f');
  for(let j=0;j<6;j++){const a=t*4+j*TAU/6,r=121+(j%2)*25;bolt(cos(a)*83,sin(a)*64-27,cos(a)*r,sin(a)*r-27,t+j,pink)}
 }
 if(p===3){
  glow(0,-15,160,'#ffb66555');
  for(let j=0;j<6;j++){const a=j*TAU/6;poly([[cos(a)*67,sin(a)*68-80],[cos(a+.42)*77,sin(a+.42)*81-82],[cos(a+.26)*110,sin(a+.26)*110-83]],gold,3)}
  const j=between(t,37.6,38.5);for(let i=0;i<3;i++)bolt(-159,-48+i*33,4,-40+i*21,t+i,aqua);
  if(j>.22)sparks(10,-43,t,yellow,16);
 }
 for(const d of [-1,1]){
  const k=sin(t*5+d)*11+(p===2?d*16:0);
  edgeLine(d*38,37,d*(55+k),61,22,'#654b78');edged(d*54-24,57,45,14,'#435172',4);
  edgeLine(d*64,-50,d*(81+k),-15+p*3,24,'#6e5a83');
  edged(d*(82+k)-18,-17+p*3,36,23,p===2?'#b65275':'#657f82',6,4);
 }
 edged(-69,-75,138,121,'#694d76',23,7);
 poly([[-64,-60],[-30,-75],[37,-72],[65,-54],[54,13],[-54,13]],'#404b66',4);
 edged(-53,-110,106,56,'#688d8a',12,5);edged(-63,-115,126,21,'#536e85',6,4);
 for(const a of [-1,1]){
  circ(a*23,-83,12,ink);circ(a*23,-83,7,p===2?pink:acid);circ(a*23+2,-85,2,paper);
 }
 edged(-21,-66,43,12,'#28354f',3,3);
 for(let i=0;i<4;i++)rect(-15+i*9,-65,4,5,'#ceebda');
 circ(0,-29,34,ink);circ(0,-29,26,ring);circ(0,-29,18,'#324964');star(0,-29,15,paper,6);
 glow(0,-29,42,ring+'49');
 c.restore();
 if(v>=54&&phase){
  const mark=['','01 · ELECTRIC SHIELD','02 · SHOCKWAVE','03 · EXPOSED CORE'][phase];
  const detail=['','Split up and flank it.','Stay off the electrified floor.','Throw the switch. Clear a path to the train.'][phase];
  edged(828,106,403,71,'#14243b',12,3);rect(828,111,6,61,ring,2);
  label(mark,852,136,23,ring);label(detail,852,162,16,'#e3f5fb');
 }
}
function actors(st){
 const {t,scene,v,repair,up,phase,aboard,leaving}=st;
 if(scene===0){
  for(let i=0;i<11;i++){
   const x=-146+i*38+t*(61+i%3*3),y=555+i%5*22;
   if(x> -50)zombie(x,y,.64+i%4*.09,t,i);
  }
  for(let i=0;i<3;i++)ball(i,lerp(217+i*75,980+i*82,clamp((t-i*.19)/10)),611-i%2*29,1.04,t,1);
  return;
 }
 if(scene===1){
  for(let i=0;i<7;i++){
   const x=1229+i*27-(t-10)*(25+i%3*3),y=497-(i%2)*17;
   zombie(x,y,.72+i%4*.08,t,i+15);
  }
  // The first runner lands on the marked weak span, then recoils before the crew moves in.
  if(v>=52&&t>=11.8&&t<16.2){
   const a=between(t,11.8,12.9), b=between(t,12.9,14.65);
   const x=lerp(944,700,a)+b*208,y=497-63*sin(a*Math.PI);
   zombie(x,y,1.05,t,49);
   if(t>=12.90&&t<13.41){const w=1-between(t,12.9,13.41);star(700,482,w*32+5,yellow,7);sparks(700,491,t,pink,12)}
  }
  for(let i=0;i<roster.length;i++){
   let x=455+i*47,mode='idle';
   if(t<12.7){x=lerp(-80+i*32,x,between(t,10+i*.15,12.3+i*.19));mode='run'}
   if(v>=52&&t>=13&&t<20.4){if(i>=1&&i<=4){x=lerp(x,594+(i-1)*44,between(t,13.1,16.2));mode=t>=16.5?'repair':'idle'} else x-=58*between(t,13,14.4)}
   if(t>20.45){x=lerp(x,900+i*68,between(t,20.45,21.8));mode='run'}
   ball(i,x,496-(i%2)*15,.86,t,1,mode);
  }
  return;
 }
 if(t<35.5)for(let i=0;i<5;i++){
  const u=clamp((t-22-i*.21)/(12+i%2)),x=lerp(1255+i*31,850+i*24,u);
  zombie(x,548-i%2*21,.63+i%3*.09,t,30+i);
 }
 if(leaving)return;
 for(let i=0;i<roster.length;i++){
  if(i<aboard)continue;
  let x=305+i*63,y=552-i%2*15,mode='idle';
  if(t<23.35){x=lerp(-80+i*42,x,between(t,21.8,23.3));mode='run'}
  if(v>=53&&i<2&&t>23.1&&t<29.4){
   x=369+i*61;mode=up<.18?'repair':'idle';
   y=524-20-76*up;
  }
  if(v>=54&&phase===1){const s=between(t,29.1,31.7);x+=i%2?s*33:-s*36}
  if(v>=54&&phase===2){const s=sin((t-32.75)*2.04); x+= (i%2?1:-1)*max(0,s)*59;y-=max(0,s)*33;mode='run'}
  if(t>=36.45){
   x=lerp(x,804+i*11,between(t,36.45+i*.17,37.6+i*.21));
   mode='run';
   y-=sin(Math.PI*between(t,36.45+i*.17,37.6+i*.21))*16;
  }
  ball(i,x,y,.88,t,i%2===0?1:-1,mode);
 }
}
function titlebar(st){
 const {t,scene,power,v,aboard,leaving}=st, [name,goal]=cue[scene];
 edged(24,20,461,76,'#13243e',14,3);rect(24,27,7,62,scene===0?pink:scene===1?yellow:aqua,3);
 label(name,48,51,26);label(goal,49,76,15,'#a9c6d7');
 edged(966,20,288,76,'#13243e',14,3);
 const text=leaving?'SAFE · 6/6':scene===2?'ABOARD · '+aboard+'/6':power?'POWER ON':'POWER OFF';
 label(text,988,53,21,power?aqua:pink);label('CREW · '+(scene===0?'ON THE MOVE':scene===1?'HOLD THE PLATFORM':'LAST TRAIN OUT'),988,76,12,'#b0c9e1');
 const beat=timed.findLast(e=>t>=e[0]&&t<e[0]+2.2&&v>=(e[4]??51));
 if(beat){
  const u=smooth((t-beat[0])/.26)*smooth((beat[0]+2.2-t)/.26);
  c.save();c.globalAlpha=u;c.translate(0,16*(1-u));
  edged(376,625,528,66,'#14213c',12,4);rect(379,628,7,60,beat[3],3);label(beat[1],640,653,24,beat[3],'center');label(beat[2],640,676,16,paper,'center');
  c.restore();
 }
 if(t<3.3){
  c.save();c.globalAlpha=1-smooth((t-2.4)/.9);
  rect(24,633,394,62,'#0b1637d9',9);label('COUNTRY SURVIVAL',42,658,17,aqua);label('CITY BLACKOUT',42,683,24,paper);c.restore();
 }
}
function draw(t,v=version){
 const st=timeline(t,v);
 c.drawImage(skyline(st.scene,st.dark),0,0);
 c.save();
 const drift=st.scene===0?sin(st.t*.29)*8:st.scene===1?sin(st.t*.24)*6:sin(st.t*.25)*4;
 const shake=st.broken&&st.t<13.5?sin((st.t-12.9)*53)*4*(1-between(st.t,13,13.5)):0;
 c.translate(drift+shake,0);
 if(st.scene===0)street(st.t,st.dark);else if(st.scene===1)station(st.t,st.power);else shed(st.t,st.power,st.aboard);
 if(st.scene===1)gap(st);
 if(st.scene===2&&st.v>=53)gantry(st);
 if(st.scene===2&&st.v>=54&&st.phase===2){
  const u=sin(st.t*7);
  c.save();c.globalAlpha=.14+.13*(u*.5+.5);rect(0,543,1280,12,pink);c.restore();
  for(let i=0;i<5;i++)bolt(566+i*102,542,632+i*103,545,st.t+i,pink)
 }
 actors(st);
 if(st.scene===2)boss(st);
 c.restore();
 rain(st.t,st.dark);
 if(st.t>=4.85&&st.t<5.09){const u=(1-between(st.t,4.85,5.09))*.21;rect(0,0,W,H,'rgba(235,198,240,'+u+')')}
 for(const cut of [10,21.8]){const q=abs(cut-st.t);if(q<.12)rect(0,0,W,H,'rgba(11,17,39,'+(.48*(1-q/.12))+')')}
 titlebar(st);
 return st;
}
const descriptions={
 51:'Map mới: từ ngã tư mất điện đến sân ga và tàu thoát hiểm.',
 52:'Sàn ga chỉ nứt sau khi zombie tiếp cận; đội mang phụ tùng đến hàn lại trước khi cấp điện.',
 53:'Thang tời được dựng khung, nối cáp và chạy thử; đưa người lên cao trong lúc đàn áp sát.',
 54:'Boss ba pha: khiên điện, xung điện dưới sàn, lộ lõi. Đội đổi đội hình rồi lên tàu.'
};
function soundData(v){
 if(audioCache?.v===v)return audioCache.buf;
 const sr=48000,buf=new AudioBuffer({length:D*sr,sampleRate:sr,numberOfChannels:2}),L=buf.getChannelData(0),R=buf.getChannelData(1);
 function event(at,d,f,sweep,volume,noise=0,pan=0){
  const start=floor(at*sr),end=min(L.length,start+floor(d*sr));let seed=13709+start,low=0;
  for(let i=start;i<end;i++){
   const u=(i-start)/sr,a=sin(TAU*(f*u+sweep*u*u/2));seed=(Math.imul(seed,1664525)+1013904223)>>>0;low+=.23*(seed/2147483648-1-low);
   const fade=min(1,u*100)*Math.exp(-4*u/d),s=(a*(1-noise)+low*noise)*fade*volume;
   L[i]+=s*(1-pan*.32);R[i]+=s*(1+pan*.32);
  }
 }
 for(let t=0;t<D;t+=.5){
  const i=round(t*2),scale=[55,65.4,73.4,82.4],f=scale[floor(i/8)%4];
  if(t>4.65&&t<5.8)continue;
  event(t,.43,f,0,.09*(t>29&&t<39?1.32:1));event(t+.23,.17,f*(i%3?3:2),-11,.037,.06,(i%3-1)*.55);
  if(i%2===0)event(t,.23,81,-155,.09,.34);
  if(t<9.55)event(t+.11,.07,140,-280,.065,.46,.35);
 }
 for(const [t,d,f,bump,a,m,need] of [
  [4.85,.79,195,-211,.27,.59,51],[9.9,.72,144,36,.13,.34,51],
  [12.9,.57,82,-54,.25,.76,52],[16.88,.22,840,-531,.14,.62,52],[17.9,.23,650,-239,.12,.49,52],
  [20.24,.69,210,230,.14,.09,51],[21.7,.72,119,95,.14,.56,51],
  [23.6,.27,480,-250,.135,.45,53],[25.24,.51,332,110,.12,.26,53],[26.4,.66,96,100,.19,.55,53],
  [29.1,1.35,82,-41,.29,.44,54],[32.75,1.03,440,-202,.22,.59,54],[36.1,.83,228,190,.22,.28,54],
  [38.46,.77,126,-55,.26,.64,54],[39,2.5,75,90,.11,.70,51]
 ])if(v>=need)event(t,d,f,bump,a,m);
 for(let i=0;i<6;i++)event(37.6+i*.21,.22,420+i*55,37,.048,.03,(i%2?1:-1)*.4);
 for(const [i,f] of [220,277.2,329.6,440].entries())event(40.15+i*.24,.9,f,0,.088,.04);
 for(let i=0;i<L.length;i++){L[i]=max(-.94,min(.94,L[i]));R[i]=max(-.94,min(.94,R[i]));}
 audioCache={v,buf};return buf;
}
const round=Math.round;
function silence(){if(source){try{source.stop()}catch{}source.disconnect();source=null}}
async function soundAt(){
 silence();if(!$('citySound').checked||!playing||T>=D)return;
 try{
  ac??=new AudioContext();await ac.resume();
  if(!playing||!$('citySound').checked)return;
  silence();const buf=soundData(version),position=min(D-.002,max(0,(performance.now()-start)/1000));
  source=ac.createBufferSource();source.buffer=buf;
  const gain=ac.createGain();gain.gain.value=.53;source.connect(gain);gain.connect(ac.destination);source.onended=()=>gain.disconnect();source.start(0,position);
 }catch{}
}
function sync(){
 $('citySeek').value=T;
 const whole=floor(T);$('cityTime').textContent='00:'+String(whole).padStart(2,'0')+' / 00:44';
}
function jump(t,seekSound=true){
 T=max(0,min(D,Number(t)||0)); if(playing){start=performance.now()-T*1000;if(seekSound)soundAt()}
 draw(T);sync();
}
function pause(){playing=false;cancelAnimationFrame(handle);silence();$('cityPlay').textContent='▶ Phát';}
function play(){
 if(busy||playing)return;
 if(T>=D)T=0;
 playing=true;start=performance.now()-T*1000;lastPaint=0;$('cityPlay').textContent='Ⅱ Dừng';soundAt();handle=requestAnimationFrame(step);
}
function step(now){
 if(!playing)return;
 if(now-lastPaint>=26){
  T=min(D,max(0,(now-start)/1000));draw(T);sync();lastPaint=now;
  if(T===D){pause();return}
 }
 handle=requestAnimationFrame(step);
}
function selectVersion(n){
 version=[51,52,53,54].includes(n)?n:54;
 $('cityVersion').value=version;$('cityVersionInfo').textContent=descriptions[version];
 jump(T);
}
$('citySeek').addEventListener('input',e=>{if(!busy)jump(e.target.value,false)});
$('citySeek').addEventListener('change',()=>{if(playing)soundAt()});
$('cityPlay').onclick=()=>playing?pause():play();
$('cityRestart').onclick=()=>{if(!busy){jump(0);play()}};
$('cityVersion').onchange=e=>{if(!busy)selectVersion(Number(e.target.value))};
$('citySound').onchange=()=>soundAt();
document.querySelectorAll('[data-cue]').forEach(b=>b.onclick=()=>{if(!busy){jump(b.dataset.cue);if(!playing)play()}});
$('cityStopExport').onclick=()=>{stopExport=true};
$('cityExport').onclick=async()=>{
 if(busy)return;
 pause();busy=true;stopExport=false;const v=version;
 const controls=[$('cityExport'),$('cityVersion'),$('cityPlay'),$('cityRestart'),$('citySeek'),$('citySound'),...document.querySelectorAll('[data-cue]')];
 controls.forEach(e=>e.disabled=true);const p=$('cityProgress');p.value=0;p.hidden=false;$('cityStopExport').hidden=false;
 const note=$('exportNote');note.textContent='Đang chuẩn bị xuất…';
 try{
  const FPS=30,N=D*FPS, track=$('citySound').checked?soundData(v):null;
  const {blob,warn}=await window.renderSurvival({cv:canvas,FPS,N,draw:t=>draw(t,v),track,vol:72,chk:()=>{if(stopExport)throw new Error('Đã hủy xuất.')},prog:(fraction,msg)=>{p.value=fraction;note.textContent=msg+' · '+round(fraction*100)+'%'}});
  const file=URL.createObjectURL(blob),a=document.createElement('a');a.href=file;a.download='Country-Survival-City-Blackout-v5.'+(v-50)+'.mp4';a.click();setTimeout(()=>URL.revokeObjectURL(file),30000);
  p.value=1;note.textContent='Đã tạo MP4 '+(blob.size/1048576).toFixed(1)+' MB'+warn;
 }catch(e){note.textContent=e?.message||'Không xuất được MP4.'}
 finally{busy=false;controls.forEach(e=>e.disabled=false);$('cityStopExport').hidden=true;draw(T)}
};
selectVersion(Number(new URLSearchParams(location.search).get('v'))||54);
if(new URLSearchParams(location.search).get('stage')==='1')window.SurvivalStage=Object.freeze({canvas:canvas,draw:(t)=>draw(t,54),audio:()=>soundData(54)});
const FORK=24, DECISION=6.5, forkAudioCache=new Map();
function forkState(t,choice){
 t=max(0,min(FORK,Number(t)||0));
 const selected=choice==='rescue'||choice==='depart'?choice:null;
 const active=selected&&t>=DECISION?selected:null;
 const departure=active==='rescue'?18.4:11.7;
 return {t,active,departure,onboard:active==='rescue'&&t>=17.55?6:active==='rescue'&&t>=7.3&&t<17.15?4:t>=5?5:3+floor(t*.42),
  gate:active==='rescue'?between(t,11.4,13.8):0,
  moving:!!active&&t>=departure,ended:!!active&&t>=21.3};
}
function forkFence(st){
 const x=1068,y=552,g=st.gate;
 rect(x-40,y-30,204,33,'#394c63',4);
 for(let i=0;i<5;i++)edgeLine(x-21+i*39,y-11,x-5+i*39,y+13,5,'#788fa0');
 c.save();c.translate(x,y);c.translate(0,-g*118);
 for(const d of [-1,1])edgeLine(d*63,-168,d*63,0,10,'#6492a5');
 for(let i=0;i<6;i++)edgeLine(-63,-9-i*29,63,-9-i*29,5,i%2?'#708b9e':'#65748f');
 c.restore();
 for(const d of [-1,1])edgeLine(x+d*68,y,x+d*68,y-179,10,'#8197a5');
 edgeLine(x-71,y-180,x+71,y-180,12,'#67899b');
 tile(x-58,y-217,116,25,'SERVICE GATE',st.gate>.97?aqua:gold);
 const q=st.gate>.97?aqua:pink;edged(x+75,y-84,22,32,'#3e5874',5,2);circ(x+86,y-70,5,q);glow(x+86,y-70,49,q+'64');
 if(st.active==='rescue'&&st.t>11.4&&st.t<13.8)sparks(x+82,y-69,st.t,aqua,12);
}
function forkDraw(t,choice){
 const st=forkState(t,choice),active=st.active;
 if(st.t<2.05){draw(34.6+st.t*.75,54);return st}
 c.drawImage(skyline(2,st.t<5.4),0,0);rails(500,st.t,st.moving);
 for(const x of [80,477,1190]){
  edgeLine(x,534,x,218,10,'#5d7b94');edgeLine(x,218,x+95,179,8,'#5c7f94');edged(x+76,183,52,14,st.moving?gold:aqua,3,3);
  glow(x+102,193,83,st.moving?'#ffcb994d':'#75f8cf35');
 }
 const motion=st.moving?between(st.t,st.departure,st.departure+4.9):0;
 train(307+motion*1190,401,41+motion,true,!st.moving,st.onboard);
 floorDeck(552);forkFence(st);
 const jp=active==='rescue'?between(st.t,13.7,17.55):0;
 const vn=active==='rescue'?between(st.t,7,11.8)*(1-between(st.t,13.92,17.6)):0;
 if(jp<.999)ball(1,1138-jp*625,548-20*sin(jp*Math.PI),.93,st.t,-1,jp?'run':'idle');
 if(active==='rescue'&&st.t<17.55)ball(0,664+vn*324,547-12*sin(vn*Math.PI),.93,st.t,vn>.2?-1:1,st.t>11.55&&st.t<13.8?'repair':'run');
 if(!active&&st.t<5)ball(0,lerp(647,445,between(st.t,2.1,4.8)),549,.9,st.t,-1,'run');
 if(active?'depart'===active&&st.t>=13.1:st.t>5.5){
  glow(1136,470,70,'#ffcb8275');tile(1076,458,148,26,active?'JP · AWAITING RESCUE':'JP · TRAPPED',gold);
 }
 const hordeGate=active==='rescue'?16.9:13.3;
 for(let j=0;j<6;j++){
  const z=between(st.t,3.5+j*.2,hordeGate+j*.81),x=lerp(1265+j*35,864+j*22,z);
  if(x<1284)zombie(x,582+j%3*16,.66+j%3*.08,st.t,j+52);
 }
 rain(st.t,st.t<6.45);
 const h=st.t<DECISION?'LAST TRAIN OUT':!active?'CHOOSE AN ESCAPE PLAN':active==='rescue'?'HOLD THE TRAIN · SAVE JP':'DEPART NOW';
 const sub=!active?'ONE CREW MEMBER IS TRAPPED':active==='rescue'?(st.moving?'THE WHOLE CREW MADE IT':'VN JUMPS OFF TO RESCUE JP'):(st.moving?'JP IS WAITING FOR RESCUE':'CLOSE THE DOORS BEFORE THE HORDE ARRIVES');
 edged(24,20,554,76,'#14233e',13,4);rect(26,27,7,62,active==='rescue'?aqua:gold,3);
 label(h,49,52,27,paper);label(sub,49,76,15,active==='rescue'?aqua:gold);
 edged(956,20,297,76,'#13233b',13,4);label('ABOARD · '+st.onboard+'/6',975,54,22,st.onboard===6?aqua:yellow);
 label(st.moving?'TRAIN DEPARTED':'TRAIN HOLDING',976,78,14,'#b6cadc');
 const story=active==='rescue'?[
  [7,10.1,'VN: Hold the doors! I\'m going back for JP.'],[11.4,13.8,'VN opens the service gate as the horde closes in.'],[15,18.35,'JP: I can see the train!'],[19.05,24.2,'ENDING A · ALL SIX ESCAPE.']
 ]:active==='depart'?[
  [7,10.6,'VN: Lock the gate, JP! We\'ll send help.'],[11.7,16.9,'The train leaves. JP keeps the rescue beacon lit.'],[18.2,24.2,'ENDING B · FIVE OUT. JP IS WAITING FOR RESCUE.']
 ]:[[2.05,5,'BR: The train\'s here! Get aboard!'],[5,7.3,'VN: Wait! JP\'s still behind the service gate.']];
 const beat=story.find(([a,b])=>st.t>=a&&st.t<b);
 if(beat){edged(268,638,744,56,'#12233c',12,4);label(beat[2],640,675,22,active==='rescue'?aqua:paper,'center')}
 return st;
}
function forkAudio(choice){
 const key=choice==='rescue'?'rescue':choice==='depart'?'depart':'intro';
 if(forkAudioCache.has(key))return forkAudioCache.get(key);
 const original=soundData(54),sr=original.sampleRate,buf=new AudioBuffer({length:FORK*sr,sampleRate:sr,numberOfChannels:2});
 const L=buf.getChannelData(0),R=buf.getChannelData(1);
 for(let n=0;n<2;n++){
  const a=n?R:L,src=original.getChannelData(n);
  for(let i=0;i<a.length;i++){const t=i/sr,source=floor((t<DECISION?29+t:16+(t-DECISION))*sr);a[i]=(src[source]??0)*.68}
 }
 function note(t,d,f,up,gain){
  const start=floor(t*sr),end=min(L.length,start+floor(d*sr));
  for(let i=start;i<end;i++){
   const u=(i-start)/sr,s=sin(TAU*(f*u+up*u*u*.5))*Math.exp(-4*u/d)*min(1,u*122)*gain;
   L[i]+=s;R[i]+=s;
  }
 }
 [5.65,5.95,6.25].forEach(t=>note(t,.18,436,-26,.115));
 if(choice==='rescue'){
  for(let j=0;j<5;j++)note(11.45+j*.41,.35,125+j*30,138,.15);
  for(let j=0;j<4;j++)note(18.7+j*.23,1,[220,277.2,329.6,440][j],0,.156);
 }else if(choice==='depart'){
  for(let j=0;j<4;j++)note(11.6+j*.4,.44,158-j*15,-64,.15);
  for(let j=0;j<4;j++)note(18.69+j*.42,.34,521,-16,.13);
 }
 forkAudioCache.set(key,buf);return buf;
}

const branchMode=new URLSearchParams(location.search).get('stage');
if(branchMode==='story')window.SurvivalStoryStage=Object.freeze({canvas,draw:forkDraw,state:forkState,audio:forkAudio,duration:FORK,decision:DECISION});
if(branchMode==='rescue'||branchMode==='depart')window.SurvivalStage=Object.freeze({canvas,draw:t=>forkDraw(t,branchMode),audio:()=>forkAudio(branchMode)});

if(new URLSearchParams(location.search).get('feature')==='1'){
 const loadPart=name=>new Promise((resolve,reject)=>{const js=document.createElement('script');js.src=name+'?v=69';js.onload=resolve;js.onerror=()=>reject(Error('Không tải được bộ dựng City Blackout: '+name));document.head.append(js)});
 const module=Promise.all(['city-blackout-v69-cut.js','city-blackout-v68-state.js','city-blackout-v68-action.js','city-blackout-v68-rescue.js'].map(loadPart)).then(()=>loadPart('city-blackout-feature.js'));
 window.CityFeatureReady=Promise.all([module,fetch('city-blackout-episode.json?v=68').then(r=>{if(!r.ok)throw Error('Không tải được kịch bản City Blackout.');return r.json()})]).then(([,show])=>window.makeCityBlackoutFeature({c,canvas,W,H,ink,steel,aqua,gold,yellow,pink,paper,clamp,smooth,lerp,between,rng,rect,edged,ellipse,circ,line,poly,label,grad,glow,star,edgeLine,tile,bolts,caution,skyline,rain,street,station,stationRoof,rails,train,floorDeck,ball,zombie,gap,gantry,boss,sparks,bolt},show));
}
})();
