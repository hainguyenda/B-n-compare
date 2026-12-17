/* Scene blocking is authored in v68-state. This renderer never owns the count. */
window.V68_RESCUE=(()=>{
 'use strict';
 function draw(A,st){
 const {c,W,H,ink,steel,aqua,gold,pink,paper,between,lerp,rng,rect,edged,ellipse,circ,line,poly,label,grad,glow,edgeLine,tile,bolts,caution,skyline,rain,rails,floorDeck,ball,zombie,sparks}=A;
 const {sin,cos,PI,min,max}=Math;
 const w=st.crew,t=st.t,q=t-360, end=between(t,473,477.3), pull=between(t,469.35,475);
 const {trainHome,floorY,door}=window.V68_STATE.cues;
 const bodyY=w.trainY, worldOffset=w.travel*pull;
 const trainX=w.trainX+worldOffset+14*end;
 const leverStroke=between(t,429.3,434.4),tipX=1041-29*leverStroke,tipY=503-13*leverStroke;
 const roof=(x,y,s)=>{edgeLine(x,y,x+s,y,12,'#293e51');line(x+3,y-5,x+s-4,y-5,2,'#8ab8c2')};
 const dusk=skyline(2,true),day=skyline(2,false);
 // Move the city and sleepers at separate speeds after the camera locks to the train.
 const bgOff=w.travel*.14%W;
 c.drawImage(dusk,bgOff-W,0);c.drawImage(dusk,bgOff,0);
 if(end>0){
  c.save();c.globalAlpha=end*.86;c.drawImage(day,bgOff-W,0);c.drawImage(day,bgOff,0);c.restore();
  rect(0,103,W,318,grad(0,103,0,427,[[0,'#814e9620'],[.61,'#ed867e48'],[1,'#ffd79606']]));
  const solarX=(997+bgOff)%W;
  glow(solarX,165,175,'#ffbf6489');
  for(let i=0;i<10;i++)line(i*146-20,309+(i%3)*14,i*146+62,309+(i%3)*14,2,'#ffcb9e32');
 }
 rails(500,t,pull>0);floorDeck(550);
 if(w.travel<460){
  c.save();c.translate(worldOffset,0);
  window.V68_ACTION?.scar(A,st);
  // Fixed environment: amber guide strips point to the locked service cage.
  for(const x of [31,945,1217]){
   edgeLine(x,554,x,214,10,'#58687b');edgeLine(x,214,x+69,185,7,'#6e8494');
   glow(x+66,194,64,x===945?'#ffcb6f45':'#75f8cf38');edged(x+49,183,40,12,x===945?gold:aqua,3,3);
  }
  roof(47,237,371);roof(912,215,337);
  const gateX=1087, gx=gateX+15, gy=384, gw=143, gh=159;
  edged(gateX,gy-16,gw+29,gh+28,'#222839',9,5);
  rect(gx,gy,gw,gh,'#121a2c');
  for(let i=0;i<3;i++){line(gx+i*52,gy,gx+i*52,gy+gh,2,'#40516b');rect(gx+4+i*43,gy+101,33,13,'#5b28554a',2)}
  tile(gateX+7,gy-42,158,23,'SERVICE GATE',w.gate>.88?aqua:gold);
  for(let i=0;i<5;i++)line(891+i*29,546,905+i*29,550,4,'#ffb86d83');
  edged(1022,482,38,72,'#3d4d5d',5,4);bolts(1022,482,38,72);
  circ(1041,491,5,w.gate>.82?aqua:pink);glow(1041,491,22,w.gate>.82?'#80ffd39e':'#fa648252');
  edgeLine(1041,513,tipX,tipY,5,w.gate>.2?aqua:steel);circ(tipX,tipY,5,gold);
  // The trapped character is drawn behind the moving bars, never a second copy.
  const jp=w.people.find(p=>p.code==='JP');
  if(jp.zone==='platform'&&jp.x>gx+15&&t<441.15) actor(jp);
  c.save();c.beginPath();c.rect(gx,gy,gw,gh);c.clip();
  const sheet=-w.gate*(gh+12);
  for(let i=0;i<5;i++)edgeLine(gx+3+i*35,gy+sheet,gx+3+i*35,gy+gh+sheet,4.5,'#5c7184');
  for(const j of [31,91,155])edgeLine(gx,gy+j+sheet,gx+gw,gy+j+sheet,6,'#6f8296');
  c.restore();
  for(const x of [gx,gx+gw])edgeLine(x,gy-4,x,gy+gh+3,8,'#778c9b');
  if(t>430&&t<440){
   glow(1030,503,34,'#ffe47a46');
   if(t>433.6&&t<435.8)sparks(1028,504,t,gold,7);
  }
  // Keep the opposing horde out of the cast's silhouettes.
  for(let i=0;i<5;i++){
   const x=1291+i*58-(t<442?(t-360)*.52:42+(t-442)*3.7);
   if(x>1063)zombie(x,605+(i%3)*12,.75+(i%3)*.06,t,i+72);
  }
  c.restore();
 }
 function actor(p){
  const {x,y,dir,action}=p;
  const run=['run','support','duck'].includes(action),reach=['reach','brace','release','trapped','decide'].includes(action),flight=['step','jump','stumble'].includes(action);
  const lift=action==='jump'?15:action==='stumble'?4:0;
  if(run){
   for(let i=0;i<3;i++){
    const a=(t*4+i*.33)%1;
    ellipse(x-dir*(6+35*a),y+3,3+7*a,1.5,'#92dce14d');
   }
  }
  if(action==='jump'&&t<464.76){
   const hook=between(t,463.78,464.15),gripX=trainX+771,gripY=bodyY+145;
   const hx=lerp(x-27,gripX,hook),hy=lerp(y-42,gripY,hook);
   edgeLine(x+7,y-36,hx,hy,4,paper);circ(hx,hy,5,ink);circ(hx,hy,3.7,gold);
   if(t>=464.11&&t<=464.24)for(let i=0;i<3;i++)line(hx+7,hy-5+6*i,hx+14,hy-9+9*i,1.4,'#ffd58ba2');
  }
  if(action==='trapped'){
   edgeLine(x-14,y-25,x-32,y-42,5,paper);circ(x-32,y-42,4,gold);
  }
  if(action==='stumble'){
   for(let i=0;i<3;i++)line(x+27+i*7,y-2,x+36+i*7,y-8,2,'#ffc2738c');
  }
  ball(p.index,x,y-lift,action==='duck'?.91:1.03,t,dir,run?'run':reach?'repair':flight?'run':'idle');
  if(['reach','release','brace'].includes(action)&&p.code==='VN'&&x>995&&t>420&&t<440){
   const hand=between(t,423,428)*(1-between(t,434.55,436.5));
   const hx=lerp(x+25,tipX,hand),hy=lerp(y-18,tipY,hand);
   edgeLine(x+17,y-22,hx,hy,5,paper);circ(hx,hy,4,gold);
  }
 }
 // Draw dedicated coach, so short previews still use their original train().
 c.save();c.translate(trainX,bodyY);
 const width=831;
 ellipse(415,203,421,23,'#0c172751');
 if(q<9||pull>0){
  glow(11,140,85,'#fff0a755');
  poly([[12,136],[12,151],[-109,188],[-109,101]],grad(-109,142,12,142,[[0,'#ffe2a000'],[1,'#ffe2a070']]));
  for(let i=0;i<8;i++)line(87+i*110,202+(i%3)*6,42+i*110-32*(1-w.arrive),202+(i%3)*6,2,'#c3d7c451');
 }
 edged(6,19,822,168,'#18263b',22,6);
 poly([[7,149],[7,68],[49,36],[792,36],[821,62],[821,151]],grad(0,33,0,151,[[0,'#9bbcb8'],[.36,'#4f8794'],[1,'#305473']]),4);
 rect(36,119,777,15,'#e5a474',2);rect(31,138,785,8,'#2e3e5a',2);
 for(const x of [65,251,564,744]){circ(x,177,19,ink);circ(x,177,11,'#4b637f');circ(x,177,5,'#95a9ae')}
 edged(55,46,180,14,'#263957',2,2);label('NORTHBOUND    •    C01',145,57,10,'#dbf4eb','center');
 for(let s=0;s<6;s++){
  const cx=59+s*100, b=w.people.find(p=>p.seat===s&&p.zone==='train'&&p.action!=='aisle');
  edged(cx-37,66,74,63,'#102538',8,3);
  rect(cx-33,71,66,52,grad(0,70,0,123,[[0,end>.25?'#ffcc917b':'#57738d'],[1,'#25405a']]),5);
  if(b){
   c.save();c.beginPath();c.rect(cx-33,69,66,55);c.clip();
   const lean=b.action==='decide'?6*between(t,396.35,397.85):0;
   ball(b.index,cx+lean,122,1.01+end*.035,t,b.action==='decide'?1:b.code==='JP'?-1:1,'idle');
   c.restore();
  }else{
   edgeLine(cx-19,103,cx+18,103,3,'#58798d');
   edgeLine(cx-17,104,cx-17,119,3,'#537b83');
  }
  poly([[cx+17,72],[cx+30,72],[cx+8,106],[cx+1,106]],'#fff7d827');
  if(b){
   tile(cx-18,125,36,16,b.code,end>.3?'#ffdfac':paper);
   if(b.action==='decide'){
    glow(cx,94,44,'#ffe18165'); edgeLine(cx+1,103,cx+14,112,4,paper);circ(cx+14,112,4,gold);
    c.save();c.globalAlpha=.64;edgeLine(cx-53,133,cx-32,133,2,gold);c.restore();
   }
  }
 }
 const dx=723, amount=w.doorOpen;
 edged(dx-55,59,110,134,'#13263c',8,4);
 rect(dx-49,63,98,117,'#25344a',3);
 rect(dx-44,69,87,8,amount>.45?'#f2be74':'#81bfb5',3);
 rect(dx-49,178,98,9,'#f6c478',2);
 for(const d of [-1,1]){
  const panel=(1-amount)*48;
  if(panel>1){
   const x=d<0?dx-49:dx+49-panel;
   edged(x,65,panel,113,'#4a6e85',3,2);
   if(panel>10)rect(x+3,79,panel-6,44,'#203952',3);
  }
  edgeLine(dx+d*48,80,dx+d*48,171,4,'#f4ba79');
 }
 tile(13,145,37,16,'01',paper);
 rect(width-25,108,13,8,'#ff4d67',2);
 c.restore();
 if(w.travel<460){
  for(const p of w.people){
   if(p.zone==='train'){
    if(p.action!=='aisle')continue;
    // Side cutaway follows the moving character from the well into the lit aisle.
    // Keep their flag visible between windows without drawing a second passenger.
    const ax=p.x+worldOffset, head=p.y-21;
    c.save();
    c.beginPath();c.rect(trainX+20,bodyY+66,791,112);c.clip();
    glow(ax,head,47,'#7ffed266');
    edged(ax-27,p.y-48,54,52,'#244762',7,2);
    rect(ax-23,p.y-45,46,42,'#305778',5);
    ball(p.index,ax,p.y,.83,t,p.dir,'walk');
    c.restore();continue;
   }
   if(p.code==='JP'&&p.x>1102&&t<441.15)continue;
   const moved={...p,x:p.x+worldOffset};
   if(p.zone==='threshold'&&p.x<door-3){
    c.save();c.beginPath();c.rect(trainX+675,bodyY+68,98,floorY+40-(bodyY+68));c.clip();actor(moved);c.restore();
   }else actor(moved);
  }
  if(t>445.4&&t<449.2){
   const v=w.people[0],j=w.people[1];
   if(Math.abs(v.x-j.x)<73){
    const k=(v.x+j.x)/2,hy=(v.y+j.y)/2-27;
    edgeLine(v.x+18,v.y-19,k,hy,4,'#efd2a6');edgeLine(j.x-16,j.y-24,k,hy,4,paper);circ(k,hy,4,gold);
   }
  }
 }
 // The platform passes out of frame, the camera stays with the six windows.
 if(t<474){c.save();c.globalAlpha=1-between(t,471.2,474);rain(t,t<469);c.restore();}
 if(end>.25){
  const a=between(t,474.25,475.5);
  c.save();c.globalAlpha=a;
  edged(806,277,412,67,'#13273d',12,4);
  rect(821,289,5,37,'#ffd594',3);
  label('ALL SIX ABOARD',845,316,29,'#ffe1ae');
  label('COUNTRY SURVIVAL',846,333,10,'#c3e8e1');
  c.restore();
 }
 }
 return Object.freeze({draw});
})();
