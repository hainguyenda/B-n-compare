/*
 * City Blackout V6.8: the opening and Storm Giant.
 * All poses and consequences depend on absolute episode time. No render-time
 * state or sound triggers: seeking, playback and export see the same frames.
 */
(function (root) {
 'use strict';
 const {sin,cos,PI,abs,min,max,hypot}=Math, TAU=PI*2;
 const OFF=[.54,1.20,1.88,2.57,3.36];
 const OFF_X=[123,350,603,872,1120];

 function avenueFormation(A,st){
  const {ball,between}=A;
  const t=st.ct, forward=between(t,2.9,59.0)*621;
  // Two staggered groups. Front three look back when the power fails.
  const origin=[[242,519],[311,548],[383,519],[486,556],[556,527],[628,559]];
  origin.forEach(([x,y],i)=>{
   let hesitate=between(t,1.4+i*.11,2.15+i*.11)*(1-between(t,2.65+i*.11,3.19+i*.11));
   const reaction=i%2?-1:1, dodge=sin(PI*between(t,3.05+i*.12,3.86+i*.11));
   const running=t<1.35+i*.11||t>2.9+i*.09;
   ball(i,x+forward+hesitate*reaction*8+dodge*13,y+dodge*reaction*8,.94,st.t,hesitate>.46?-1:1,
    (st.id<2&&running)||st.id>6?'run':i===1&&st.id===3?'repair':'idle');
  });
 }

 function lamp(A,x,t,i){
  const {c,edgeLine,edged,rect,glow,poly,grad,circ,line,gold,yellow}=A;
  const out=OFF[i], on=t<out, spark=t>out&&t<out+.38;
  const y=517, head=413-i%2*15;
  edgeLine(x,y,x,head,6,'#4b5c74');
  edgeLine(x,head,x+31,head,5,'#64778e');
  edged(x+23,head-5,30,13,'#5d697d',4,3);
  rect(x+26,head+1,24,5,on?yellow:'#28374d',2);
  if(on){
   c.save();c.globalAlpha=.83;
   const wash=grad(x+36,head,x+36,y,[[0,'#fde0a46a'],[1,'#fde0a400']]);
   poly([[x+26,head+6],[x+50,head+6],[x+98,y+2],[x-18,y+2]],wash);glow(x+37,head+6,58,'#ffda887a');c.restore();
  }
  if(spark){
   const q=(t-out)/.38;glow(x+40,head+5,39,'#fff5c18f');
   for(let j=0;j<5;j++){
    const dx=(j-2)*12*q,dy=q*29+sin(j*3)*9*q;
    line(x+39+dx,head+dy,x+43+dx*1.35,head+dy+4,1.5,j%2?gold:'#fff7c3');
   }
  }
  if(i===4&&!on)circ(x+38,head+3,2,'#546482');
 }

 function skylineLights(A,t){
  const {c,skyline,rect,W,H}=A;
  // Crossfade the existing sky palettes while extinguishing light banks in order.
  c.drawImage(skyline(0,false),0,0);
  // Darken the sky as a whole, not in bands so the moon stays intact.
  c.save();
  c.globalAlpha=A.between(t,.50,3.70)*.9;
  c.drawImage(skyline(0,true),0,0);
  c.restore();
  for(let i=0;i<OFF.length;i++){
   const x=i*W/OFF.length, w=W/OFF.length+1, fill=A.between(t,OFF[i]-.06,OFF[i]+.32);
   if(!fill)continue;
   c.save();c.globalAlpha=fill;
   c.drawImage(skyline(0,true),x,355,w,139,x,355,w,139);
   c.restore();
  }
  rect(0,332,W,115,'#1b284735');
 }

 function elevated(A,t){
  const {c,edgeLine,poly,line,edged,rect,circ,glow,label,grad,between,lerp,yellow,pink,aqua,gold}=A;
  const track=[[610,340],[776,293],[1009,251],[1228,221]];
  for(let i=1;i<track.length;i++){
   const [x,y]=track[i-1],[X,Y]=track[i];
   edgeLine(x,y+10,X,Y+10,12,'#484968');edgeLine(x,y,X,Y,7,'#808299');
   for(let j=1;j<7;j++){
    const u=j/7,a=lerp(x,X,u),b=lerp(y,Y,u);
    line(a,b,a+3,b+12,3,'#191e36');
   }
  }
  const q=between(t,.10,6.9), x=lerp(697,1308,q), y=lerp(307,205,q), s=lerp(1.06,.20,q);
  c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.20);
  edged(-46,-23,105,39,'#34536b',6,4);
  rect(-43,5,96,5,gold,2);
  for(let i=0;i<4;i++)rect(-35+i*23,-17,14,11,'#637586',3);
  for(const v of [-29,-13]){
   glow(v,10,45,'#fb536aba');circ(v,9,4.4,pink);circ(v,9,1.7,'#fff1d2');
  }
  c.restore();
 }
 function departureBoard(A,t){
  const {c,edged,rect,label,edgeLine,glow,poly,grad,between,yellow,pink}=A;
  // Separate boards vertically and horizontally. Both are in front of street furniture.
  edgeLine(948,407,948,501,7,'#525f74');
  edged(861,369,183,40,'#16243b',6,4);
  rect(865,375,4,29,pink,2);
  label('LAST TRAIN  ↗',878,395,18,t<3.49?yellow:'#e1a794');
  if(t>3.25){
   c.save();c.globalAlpha=between(t,3.25,3.75);
   poly([[878,408],[1036,408],[1078,439],[844,439]],grad(0,405,0,441,[[0,'#e78a9d2b'],[1,'#e78a9d00']]));
   c.restore();
  }
 }

 function avenueBackdrop(A,st){
  const {c,rect,street,between}=A,t=st.ct;
  skylineLights(A,t);elevated(A,t);street(t,true);
  departureBoard(A,t);
  const windowBlocks=[[52,204,.4],[1004,207,2.9]];
  for(const [x,w,out] of windowBlocks){
   const lit=1-between(t,out,out+.30);
   if(lit>0){c.save();c.globalAlpha=lit*.50;rect(x,370,w,100,'#b4767a',4);c.restore()}
  }
  for(let i=0;i<OFF_X.length;i++)lamp(A,OFF_X[i],t,i);
 }
 function avenueThreat(A,st){
  const {zombie,between}=A,t=st.ct;
  const forward=between(t,2.9,59)*621, approach=between(t,.5,6.8);
  // Threat advances more slowly than the formation and enters lower than all faces.
  for(let i=0;i<7;i++){
   const x=-119+i*26+approach*(115+i*3)+forward*.76,y=583+i%3*11;
   if(x>-55)zombie(x,y,.64+i%2*.12,t,16+i);
  }
 }
 function hook(A,st){
  if(st.ch!==0||st.ct>=6)return false;
  const {c,between,rain,ellipse}=A,t=st.ct;
  avenueBackdrop(A,st);avenueThreat(A,st);avenueFormation(A,st);
  if(t>1.2){
   c.save();c.globalAlpha=.6*between(t,1.2,2.5);
   for(let i=0;i<3;i++)ellipse(615+i*76,591+i%2*6,30+i*8,2.1,'#f48a9b54');
   c.restore();
  }
  rain(t,true);
  return true;
 }

 function scar(A,st){
  if(st.t<347.0||(st.ch!==5&&st.ch!==6&&st.ch!==7))return;
  const {rect,line,poly,ellipse,glow,between,rng}=A;
  const y=st.ch===5?506:501, heat=1-between(st.t,350,358), start=between(st.t,347.0,350.1);
  if(start<.01)return;
  const from=744,to=744+166*start;
  line(from,y+12,to,y+12,2,'#b38b90');line(from,y+11,to,y+16,5,'#1c1c2b');
  line(from+14,y+38,to-3,y+49,8,'#161b2b');
  for(let i=0;i<12*start;i++){
   const x=from+rng(i+272)*166,h=2+rng(i+397)*9,Y=y+20+rng(i+281)*26;
   poly([[x-h,Y+2],[x,Y-h],[x+h,Y],[x+2,Y+3]],i%3?'#695768':'#e2aa8b',1);
  }
  if(heat>.05){
   glow(815,y+25,81,'#ff9d674f');rect(780,y+29,63*start,2,'#df8d68',1);
   ellipse(831,y+38,31*start,3,'#d28a6760');
  }
 }

 function giantPose(A,ct){
  const {between,lerp}=A;
  const emerge=between(ct,.25,1.45);
  const drag=between(ct,29.5,39.8), drop=between(ct,42.6,47.6), skid=between(ct,46,53.6);
  const exit=between(ct,54,58.75);
  return {
   emerge,x:lerp(1235,936,emerge)-drag*160+drop*40-skid*143-exit*40,
   y:548+drop*23+skid*65+exit*30,drag,drop,skid,exit,
   lock:1-between(ct,41.45,42.20),turn:between(ct,29.2,32.7),wave:between(ct,16.8,23.7)
  };
 }

 function torso(A,st,m){
  const {c,rect,edged,poly,line,circ,ellipse,edgeLine,grad,glow,star,between,sparks,aqua,pink,gold}=A;
  const t=st.ct,f=st.t,e=m.emerge;if(e<.012)return;
  const pulse=sin(t*6.3),shim=t<42.4?sin(t*6.6)*2.8:sin(t*37)*6*(1-m.drop);
  const core=m.lock>.03?aqua:t<45.8?gold:'#6d6474';
  c.save();c.globalAlpha=min(1,e*1.5);
  ellipse(m.x,m.y+4,88-17*m.drop,12+5*m.drop,'#10162b9e');
  c.translate(m.x+(m.skid>0?(sin(t*39)*2.2*(1-m.skid)):0),m.y+shim);
  c.rotate(m.drop*.15-m.drop*.28*m.skid-m.drop*.92);
  c.scale(.94-(m.exit*.11),.94-(m.drop*.12));
  // The shield is a separate object: switch powers it down before the armor buckles.
  if(m.lock>.015){
   c.save();c.globalAlpha=m.lock*(.56+.10*pulse);
   glow(0,-120,162,'#75f8cf61');
   c.strokeStyle=t>17&&t<22?pink:aqua;c.lineWidth=5;
   c.beginPath();c.ellipse(0,-111,112+m.lock*16,119,0,0,TAU);c.stroke();
   for(let n=0;n<8;n++){
    const a=t*.45+n*TAU/8,rad=115+m.lock*9;
    const x=cos(a)*rad,y=sin(a)*106-113;
    edgeLine(x,y,x+sin(a)*29,y-cos(a)*22,7,'#53afa9');circ(x,y,3.5,'#c6ffe3');
   }
   c.restore();
  }
  const approach=sin(t*5)*min(1,m.drag*5)*(1-m.drop);
  const crouch=m.drop*44;
  for(const d of [-1,1]){
   const wobble=d*approach*10, knee=d*(49+wobble);
   edgeLine(d*36,-73+crouch,knee,-25+crouch*.31,23,'#654b78');
   edged(knee-20,-18+abs(wobble)*-.2,44,17,'#435172',5,4);
   if(m.drag>.02&&m.drag<.99&&approach*d>.75){ 
    c.save();c.globalAlpha=.55;for(let j=0;j<4;j++)ellipse(knee+d*(10+j*5),-1-j*1.7,6+j,2,'#a59aa065');c.restore();
   }
  }
  c.translate(m.turn*-12,-119+crouch);
  const punch=between(t,17.1,18.8)*(1-between(t,19.35,20.5));
  for(const d of [-1,1]){
   const waveArm=d===-1?punch*48:0;
   const hang=m.drop*36, lure=m.turn*16*(1-m.drop)*(d===-1?1:-1);
   const fx=d*(98+waveArm)+lure,fy=7+hang+punch*39+d*approach*7;
   edgeLine(d*65,-37,d*81+lure,-7,24,'#6e5a83');edgeLine(d*81+lure,-7,fx,fy,22,'#6a567a');
   edged(fx-17,fy-9,35,28,t>17.2&&t<20.0?'#b65275':'#657f82',6,4);
  }
  edged(-69,-70,138,119,'#694d76',23,7);
  poly([[-64,-56],[-31,-72],[38,-67],[66,-51],[54,16],[-54,16]],grad(0,-70,0,16,[[0,'#52617c'],[1,'#38425c']]),4);
  c.save();c.translate(m.turn*-13,m.drop*22);c.rotate(m.turn*-.10);
  edged(-53,-113,106,60,'#688d8a',12,5);edged(-63,-120,126,23,'#536e85',6,4);
  for(const d of [-1,1]){
   circ(d*22,-87,11,'#1a2131');circ(d*22-3*m.turn,-87,6.6,m.drop>.67?'#585966':t>17&&t<20?pink:'#b2f965');
   if(m.drop<.67)circ(d*22-3*m.turn-1,-89,2,'#e2fadd');
  }
  edged(-21,-69,43,12,'#28354f',3,3);for(let i=0;i<4;i++)rect(-15+i*9,-66,4,5,'#cfdbd1');
  c.restore();
  circ(0,-22,35,'#1a2033');circ(0,-22,27,core);circ(0,-22,20,'#344967');
  star(0,-22,14*(1-m.drop*.58),m.drop>.65?'#7d7580':'#edf0e0',6);
  if(m.lock>.02)glow(0,-22,49,'#75f8cf64');
  if(t>42.45&&t<47.75){
   c.save();c.globalAlpha=1-between(t,45.5,47.7);
   sparks(-2,-16,st.t,gold,13);
   line(-35,-45,-20,-23,3,'#ffb665');line(-20,-23,-27,2,2,'#f49d70');c.restore();
  }
  c.restore();
 }

 const LEVER={x:1111,y:494};
 function leverTip(q){
  const a=-(.49+q*1.04);
  return [LEVER.x+cos(a)*31,LEVER.y+sin(a)*31];
 }
 function relay(A,st){
  const {c,edged,rect,edgeLine,line,circ,glow,poly,between,lerp,bolt,bolts,gold,aqua,sparks}=A,t=st.ct;
  const q=between(t,40.85,41.45),power=1-between(t,41.45,41.60);
  const [x,y]=leverTip(q);
  edged(1081,475,64,52,'#53677c',5,4);
  bolts(1081,475,64,52);
  rect(1087,481,12,26,'#26354b',3);
  for(let j=0;j<3;j++)circ(1093,485+j*8,2.5,j===0?(power>.1?aqua:'#515767'):'#42475d');
  edged(1099,488,37,19,'#293049',6,2);
  edgeLine(LEVER.x,LEVER.y,x,y,6,'#9fadb5');circ(LEVER.x,LEVER.y,7,'#5a6680');
  circ(x,y,7,gold);circ(x-1,y-1,2.7,'#f9deab');
  if(t>41.3&&t<41.72){
   c.save();c.globalAlpha=1-between(t,41.55,41.72);sparks(x,y,st.t,aqua,8);c.restore();
  }
 }
 function circuit(A,st,m){
  const {c,edgeLine,line,lerp,between,circ,glow}=A,t=st.ct;
  const points=[[1113,526],[1113,544],[1036,544],[1036,534],[962,534],[915,523],[m.x+34,523],[m.x+31,m.y-110]];
  const off=between(t,41.45,42.18);
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[X,Y]=points[i];
   const left=(i-1)/(points.length-1),right=i/(points.length-1);
   if(i<7||m.lock>.03)edgeLine(x,y,X,Y,5,'#48546c');
   const show=max(0,min(1,(off-left)/(right-left)));
   if(show<1){
    c.save();c.globalAlpha=.72+.26*sin(t*11-i*1.2);
    const xx=lerp(x,X,show),yy=lerp(y,Y,show);
    line(xx,yy,X,Y,3,'#75f8cf');circ(X,Y,4,'#b2f9d9');
    if(show>0){circ(xx,yy,4,'#fff4a7');glow(xx,yy,36,'#ffd48583')}
    c.restore();
   }
  }
 }
 function shockwave(A,st){
  const {c,line,poly,circ,between,lerp,glow,ellipse,pink}=A,t=st.ct;
  if(t<18.6||t>25.65)return;
  const f=between(t,18.6,24.9), x=lerp(961,46,f);
  const alpha=between(t,18.6,19.1)*(1-between(t,23.2,25.65));
  c.save();c.globalAlpha=alpha;
  const chain=Array.from({length:8},(_,i)=>[x+i*19,541-abs(sin(t*35-i*1.35))*(11+i*2)]);
  for(let j=1;j<chain.length;j++){
   const [a,b]=chain[j-1],[d,e]=chain[j];line(a,b,d,e,10,'#d6548465');line(a,b,d,e,3,'#ff8caa');
  }
  glow(x+44,540,75,'#ee436471');
  for(let i=0;i<10;i++){const X=x+30+i*21,Y=536-abs(sin(t*20+i))*17;circ(X,Y,2,pink)}
  c.restore();
 }
 function deck(A,st){
  const {c,skyline,rails,floorDeck,edgeLine,glow,edged,rect,tile,gold,steel,between,lerp,W,H}=A,t=st.ct;
  c.drawImage(skyline(2,true),0,0);rails(506,t,false);floorDeck(553);
  // Physical safe space above the electrified surface, with rungs connecting it.
  edged(108,435,449,17,'#596d88',5,4);
  rect(114,437,438,5,'#865d78',3);
  for(const x of [135,530]){
   edgeLine(x,531,x,251,10,steel);
   edgeLine(x-25,529,x-25,453,5,'#7387a0');
   for(let j=0;j<5;j++)edgeLine(x-24,465+j*13,x,465+j*13,3,'#74849c');
  }
  edgeLine(1154,549,1154,239,10,steel);
  for(const x of [127,552,1154]){
   const on=t>42.0&&t<42.3?(x>700):t>=42.3;
   glow(x+28,235,91,on?'#75f8cf43':'#b48cff40');
   edged(x-6,224,72,13,on?'#8cbab3':'#a58bc8',4,3);
  }
  tile(1070,407,116,29,'SERVICE GATE',gold);
 }
 function actors(A,st,m,behind){
  const {c,ball,between,lerp,line,edgeLine,circ,glow,sparks,star,ellipse,rect,gold,pink,paper}=A,t=st.ct;
  const climb=between(t,15.2,21.5)*(1-between(t,26.4,30.9));
  const exit=between(t,52.75,59.6);
  const offLeft=[410,0,605,332,244,489], lineLeft=[364,0,503,288,211,440];
  if(behind){
   // JP splits behind the Giant. The hand cannot rotate the switch until it reaches the actual handle.
   const go=between(t,26.3,39.95),touch=between(t,39.92,40.30)*(1-between(t,42.08,42.5));
   const away=between(t,48.1,59.3), q=between(t,40.85,41.45);
   const x=lerp(775,1092,go)+away*35,y=lerp(540,522,go)+away*18;
   const dir=t<40.0||t>48.9?1:-1;
   ball(1,x,y,.96,st.t,touch>.01?1:dir,t>25.9&&t<39.95||away>.008?'run':'idle');
   if(touch>0){
    const [hx,hy]=leverTip(q), shoulderX=x+14,shoulderY=y-20;
    const tx=lerp(x+22,hx,touch),ty=lerp(y-18,hy,touch);
    edgeLine(shoulderX,shoulderY,lerp(shoulderX,tx,.53),ty+6,5,'#f2eeee');
    edgeLine(lerp(shoulderX,tx,.53),ty+6,tx,ty,5,'#f2eeee');
    circ(tx,ty,6,'#171d32');circ(tx,ty,4,'#ecedd9');
   }
   return;
  }
  const diversion=between(t,28.75,39.5),fallback=between(t,38.2,41.25),brake=between(t,41.4,42.4);
  const dx=-92*diversion-47*fallback+brake*28;
  for(const i of [0,3,4,5,2]){
   const toLeft=i===2?dx:0;
   const x=lerp(offLeft[i]+toLeft,lineLeft[i],exit) + (i!==2?climb*((i%2?1:-1)*18):0);
   const y= (i===5?546:i===4?538:550) - climb*(i===2?9:(i===4?106:101)) - (i===2?5*sin(PI*diversion):0);
   const face=i===2&&t<41&&t>29?-1:1;
   const running=(i===2&&t>28.7&&t<41.9)||t>52.9||([0,3,4,5].includes(i)&&t>15.2&&t<21.5);
   if(i===2&&t>29.5&&t<40.1){
    // BR waves a conspicuous signal flare and runs the Giant away from JP's route.
    const f=between(t,29.34,30)* (1-between(t,39.6,40.15));
    const rx=x+12+sin(t*8)*4,ry=y-57+sin(t*7)*4;
    c.save();c.globalAlpha=f;
    edgeLine(x+11,y-29,rx,ry+3,5,'#dfdfbf');
    glow(rx,ry,48,'#ff88647f');star(rx,ry,8+abs(sin(t*11))*4,'#ffbe86',7);
    sparks(rx,ry,st.t,'#ffbc7e',7);c.restore();
   }
   ball(i,x,y,i===2?1.0:.94,st.t,face,running?'run':'idle');
   if(i===2&&t>41.5&&t<43.3){
    const a=1-between(t,41.52,43.3);
    c.save();c.globalAlpha=a;for(let k=0;k<4;k++)ellipse(x+19+k*8,y-4-k*2,7+k,2,'#d2b5a77f');c.restore();
   }
  }
 }
 function giant(A,st){
  if(st.ch!==5)return false;
  const {c,glow,rect,rain,between,ellipse,poly,line,sparks,rng,gold,aqua,train}=A,t=st.ct,m=giantPose(A,t);
  deck(A,st);
  scar(A,st);
  circuit(A,st,m);
  relay(A,st);
  actors(A,st,m,true);
  shockwave(A,st);
  torso(A,st,m);
  if(m.skid>0&&m.skid<.999){
   c.save();c.globalAlpha=1-between(t,51.6,53.9);
   for(let i=0;i<12;i++){
    const u=(t*1.14+i*.31)%1;
    const x=m.x+31+i*10+u*33,y=m.y-3-u*(18+i);
    ellipse(x,y,10+u*12,4+u*3,'#9a818448');
   }
   c.restore();
  }
  actors(A,st,m,false);
  if(t>55.75){
   const u=between(t,55.75,60);
   c.save();c.globalAlpha=between(t,55.75,56.67);
   glow(48+u*123,477,105,'#fff09968');
   poly([[0,469],[0,486],[123+154*u,542],[114+156*u,436]],'#ffe7a92b');
   // Headlight-only foreshadow, then reveal the same coach on the next shot.
   c.restore();
  }
  rain(t,true);
  return true;
 }
 function camera(st){
  if(st.ch===0&&st.ct<6){
   // Keep action and the two signs above the caption bar and give the upper
   // rail enough room for the red train lights to disappear in perspective.
   const z=1.002+.018*min(1,st.ct/6);
   return [640,432,z];
  }
  if(st.ch===5){
   // Small tracking move, never cut away from the actual reach and contact.
   const smooth=q=>{q=min(1,max(0,q));return q*q*(3-2*q)};
   const push=smooth((st.ct-36.9)/2.2)*(1-smooth((st.ct-41.33)/1.7));
   // Push in until hand meets lever; pull back as the power ripple crosses the rail.
   return [640+push*320,453+push*35,1+push*.49];
  }
  return null;
 }

 root.V68_ACTION=Object.freeze({hook,avenueBackdrop,avenueThreat,avenueFormation,giant,scar,camera});
})(typeof window==='undefined'?globalThis:window);
