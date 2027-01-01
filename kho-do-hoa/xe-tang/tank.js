// ===================== The tank: a shopping trolley that grows =====================
// Origin = middle of the tracks on the road, facing right. Nothing here is a real weapon: a leaf blower, a plough of
// snow shovels, pool floats, tyres, pallets and duct tape. ROLL = how far the tracks have turned (drives the belt).
let ROLL=0
const CHROME=['#eef3fa','#b9c4d4','#6e7a8e']
function wireL(x,y,u,v,w=3){line(x,y,u,v,K,w+3);line(x,y,u,v,'#c4ceda',w);line(x,y-w*.3,u,v-w*.3,'#ffffff88',w*.35)}
// o: {ghost: parked in the rack, locked: chain still on, coin: 0..1 going in, box: cardboard shield 0..1, spin}
function trolley(x,y,s=1,o={}){
 push(x,y,o.tilt||0,s);if(o.hero){line(-88,-132,-92,-196,K,4);line(-88,-132,-92,-196,'#e8d8b0',2);push(-92,-196,.04*sin(T*5));c.drawImage(flags.jp,0,0,34,24);box(0,0,34,24,null,K,2);pop()}const sp=o.spin??ROLL
 // casters
 for(const wx of [-52,48]){wireL(wx,-26,wx+3,-14,3);dot(wx+3,-11,11,'#2a2630',K,3);dot(wx+3,-11,4,'#8a94a8',K,1.6);line(wx+3,-11,wx+3+8*cos(sp*.09),-11+8*sin(sp*.09),'#5a5468',2)}
 wireL(-66,-28,62,-28,4);wireL(-60,-28,-58,-52,3);wireL(54,-28,52,-52,3)
 // basket: the side grid, then its rim
 const B=[-72,-116,74,-108,54,-52,-58,-52]
 if(!o.ghost){poly(B,'#c4ceda22')}
 c.save();poly(B,null);c.clip();for(let gx=-80;gx<80;gx+=11)line(gx,-120,gx-6,-48,'#8692a6',1.6);for(let gy=-112;gy<-50;gy+=12)line(-80,gy,80,gy+3,'#8692a6',1.6);c.restore()
 pathL([-72,-116,74,-108,54,-52,-58,-52,-72,-116],K,5);pathL([-72,-116,74,-108,54,-52,-58,-52,-72,-116],'#c4ceda',2.4)
 // handle with the red grip and the coin lock
 wireL(-72,-116,-88,-132,3.4);box(-100,-142,24,14,'#d8342c',K,2.6,5);box(-98,-140,20,4,'#ff8a7a')
 if(!o.plain){push(-84,-122);cel([-11,-9,11,-9,11,9,-11,9],['#ffd45a','#f2b21e','#b0720e'],{r:3,ink:2.4,sh:4,hi:2});if(!INKP){box(-6,-3,12,3,K)}pop()}
 if(o.locked){const k=o.locked;wire(-84,-113,-84-40,-113+10,18*k,'#9aa4b4',3);for(let i=0;i<5;i++)ring(-84-i*9,-110+i*3+6*k*sin(i),4,'#9aa4b4',2)}
 if(o.coin!==undefined&&o.coin<1){const u=o.coin;push(-84,-140+22*u,0,1,1-u*.6);dot(0,0,8,'#ffd84a',K,2.2,8);dot(0,0,4.6,null,'#c8901a',1.6);pop();if(u<.2)lite(-84,-140,30,'#fff2a0',.6)}
 if(o.box){const k=o.box;push(58,-52,0,1,k);cel([-6,0,-10,-86,52,-92,58,0],['#e8b878','#c8904e','#8a5a2a'],{r:4,ink:3,sh:10,hi:4});if(!INKP){box(-4,-60,58,9,'#d8c8a0aa');box(20,-92,9,92,'#d8c8a0aa');poly([12,-30,22,-42,32,-30],'#5a3a1a');box(19,-30,6,10,'#5a3a1a')}pop()}
 pop()}
// a countryball with a job. d: facing, a: tool name from cast.js
function crew(n,x,y,d=1,a=null,o={}){push(x,y);ball(n,0,0,o.r??20,d,o);if(a){push(0,-(o.r??20),0,d*(o.r??20)/19,(o.r??20)/19);tool(a,o.q,ALL.indexOf(n));pop()}pop()}
// ---------- parts of the grown tank ----------
function belt(x0,x1,h,r,cols=['#2a2630','#16131c']){ // a treadmill belt turned into tank tracks
 const w=x1-x0;box(x0,-h,w,h,vert(-h,h,...cols),K,5,r)
 c.save();c.beginPath();c.roundRect(x0,-h,w,h,r);c.clip();const off=(-ROLL%26+26)%26
 for(let x=x0-26+off;x<x1+26;x+=26){line(x,-h,x-6,-h+10,'#4a4656',5);line(x,0,x+6,-10,'#4a4656',5)}c.restore()
 const n=max(3,round(w/95));for(let i=0;i<n;i++){const wx=mix(x0+r*.9,x1-r*.9,i/(n-1)),rr=h*.33;dot(wx,-h/2,rr,'#4a4656',K,3);dot(wx,-h/2,rr*.45,'#a8b0c0',K,2);const a=ROLL/rr;line(wx,-h/2,wx+rr*.8*cos(a),-h/2+rr*.8*sin(a),'#2a2630',3)}}
function room(x,y,w,h,lamp='#ffd47a',fn){ // a cut-open room: warm inside, one lamp, things and people in it
 box(x,y,w,h,vert(y,h,'#4a3040','#22161e'),null);if(lamp){lite(x+w/2,y+14,w*.7,lamp,.38);dot(x+w/2,y+9,5,lamp,K,1.6)}
 box(x,y+h-10,w,10,'#3a2a2a');c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn?.();c.restore();box(x,y,w,h,null,K,5)}
function shovels(x,y,n,h){for(let i=0;i<n;i++){const u=i/(n-1);push(x+8*sin(u*PI),y-h*u,-.25+.1*u);poly([-6,-18,20,-24,28,16,-2,20],'#aab6c8',K,3);line(8,-2,-24,-6,'#a0622e',6);line(8,-2,-24,-6,K,1.2);pop()}}
function tyre(x,y,r,rot=0){dot(x,y,r,'#22202a',K,3.4);dot(x,y,r*.58,'#3a3644',K,2.4);dot(x,y,r*.38,'#b8c0cc',K,2);for(let i=0;i<5;i++){const a=rot+i*TAU/5;line(x+r*.62*cos(a),y+r*.62*sin(a),x+r*.92*cos(a),y+r*.92*sin(a),'#4a4656',2.6)}}
function tape(x,y,w,rot=0){push(x,y,rot);box(-w/2,-7,w,14,'#b8bcc4',K,2);for(let i=-w/2+4;i<w/2;i+=9)line(i,-6,i+3,6,'#9aa0aa',1);pop()}
function poolFloat(x,y,w,col='#ff7a3a',duck=0){push(x,y);box(-w/2,-17,w,34,vert(-17,34,'#ffb07a',col,'#c0481a'),K,3.4,17);for(let i=-w/2+22;i<w/2-10;i+=40)box(i,-17,12,34,'#fff4e0aa');box(-w/2+10,-13,w-20,6,'#ffffff66',null,0,3);if(duck){push(w/2+6,-14);dot(0,-10,13,'#ffd83a',K,2.6);poly([10,-12,24,-8,10,-4],'#ff8a1e',K,2);dot(3,-14,2.2,K);pop()}pop()}
function caravan(x,y,o={}){ // the back room, pulled on a towbar. o.who: balls in the windows, o.mood
 push(x,y,o.tilt||0);const w=300,h=170
 tyre(0,-26,26,-ROLL/26)
 cel([-w/2,-40,-w/2,-h+30,-w/2+40,-h,w/2-30,-h,w/2,-h+40,w/2,-40],['#fff2d6','#ecdcb6','#b8a07a'],{r:22,ink:5,sh:14,hi:6})
 if(!INKP){box(-w/2+6,-96,w-12,22,'#2aa8a0');box(-w/2+6,-74,w-12,6,'#ffd45a');(o.who||[]).forEach((n,i)=>{const wx=-w/2+60+i*62;dot(wx,-128,24,'#2a3a48',K,4);c.save();c.beginPath();c.arc(wx,-128,22,0,TAU);c.clip();ball(n,wx,-106,17,-1,{mood:o.mood??0,ns:1});c.restore();dot(wx,-128,24,null,'#ffffff55',2)});box(w/2-52,-140,34,96,'#c8b48c',K,3,6);dot(w/2-24,-92,3,K)}
 // towbar with the ring that can be hooked
 if(o.bar!==0){poly([w/2,-58,w/2+70,-50,w/2,-42],'#5a5a66',K,3);ring(w/2+76,-50,8,K,6);ring(w/2+76,-50,8,'#b8c0cc',3)}
 pop()}
// The L8 tank (mid-season look). k: how much of the caravan is still attached (1 yes, 0 gone)
function tankMid(x,y,o={}){
 push(x,y,o.tilt||0)
 // snorkel (drainpipe) behind everything
 box(-176,-400,26,230,vert(-400,230,'#9aa6b6','#5a6678'),K,4,6);box(-186,-420,64,28,'#9aa6b6',K,4,10);puff(-150,-420-20*(T*2%1),26+20*(T*2%1),T,.5*(1-(T*2%1)),1)
 // tracks
 belt(-250,250,82,40)
 box(-238,-98,476,24,vert(-98,24,'#c0c6cc','#80868c'),K,4,8);for(let i=-220;i<230;i+=60)dot(i,-86,4,'#5a6068',K,1.4)
 // hull: the old ride-on mower, armoured with cardboard and a stop-sign plate
 cel([-236,-98,-236,-170,-200,-196,150,-196,212,-160,232,-98],['#7ad06a','#4aa84a','#2a6a30'],{r:18,ink:5,sh:16,hi:7})
 if(!INKP){
  room(-204,-186,150,84,'#ffb86a',()=>{box(-190,-150,60,44,'#5a5a66',K,3,6);dot(-160,-128,12,'#ff8a3a',K,2);crew('ca',-100,-104,-1,'shovel');})
  room(56,-186,140,84,'#bfe8ff',()=>{crew('us',110,-104,1,'crank');box(150,-160,30,26,'#2a3a48',K,3,4);box(154,-156,22,10,'#6affb0')})
  tape(-30,-190,70,-.1);tape(20,-176,50,.3);push(-20,-140);cel([-26,-20,26,-20,30,22,-30,22],['#e8b878','#c8904e','#8a5a2a'],{r:3,ink:3,sh:6,hi:3});pop()
  push(214,-140);const p=[];for(let i=0;i<8;i++){const a=PI/8+i*PI/4;p.push(30*cos(a),30*sin(a))}poly(p,'#d8342c',K,3.4);poly(p.map(v=>v*.84),null,'#fff',2.4);label('STOP',0,1,17,'#fff',null,0,'center',F1);pop()}
 // plough of snow shovels
 shovels(262,-14,5,150);line(232,-60,262,-40,K,8);line(232,-60,262,-40,'#6a7078',4);line(232,-140,262,-118,K,8);line(232,-140,262,-118,'#6a7078',4)
 // treadmill console: the driver's handlebars
 line(200,-196,236,-262,K,9);line(200,-196,236,-262,'#5a6068',5);box(212,-290,60,30,'#2a2e36',K,3,6);box(218,-284,48,14,'#3affa0');label('12.0',242,-277,14,'#0a3a20',null,0,'center',F1)
 // pool floats strapped to the sides
 poolFloat(-120,-122,130,'#ff7a3a',1);poolFloat(40,-122,110,'#3ac8ff')
 // deck 2: the kitchen
 cel([-170,-196,-170,-300,96,-300,110,-196],['#f0c890','#d8a868','#9a6a3a'],{r:8,ink:5,sh:12,hi:5})
 if(!INKP){room(-150,-286,150,80,'#ffb04a',()=>{box(-140,-250,50,44,'#8a4a3a',K,3,8);dot(-115,-232,12,'#ff7a2a',K,2);crew('it',-50,-206,-1,'pot')});box(20,-280,60,40,'#2a3a48',K,3,6);box(24,-276,52,32,'#5a8aa8')
  box(-90,-344,22,50,'#5a5a66',K,3,3);puff(-79,-360-24*((T*1.3)%1),22+24*((T*1.3)%1),T*.7,.55*(1-((T*1.3)%1)),1)}
 // turret: a wheelie-bin lid with the leaf blower
 push(40,-300);c.beginPath();c.ellipse(0,0,70,44,0,PI,TAU);c.closePath();paint(vert(-44,44,'#5a9a5a','#2a5a30'),K,5);box(-76,-6,152,12,'#2a5a30',K,4,5)
 const bl=o.blow??0;push(30,-24,-.08-.06*bl);box(0,-14,120,28,vert(-14,28,'#ffb04a','#e06a1a'),K,4,12);box(112,-20,26,40,'#e06a1a',K,4,8);box(-34,-20,40,40,'#ffd45a',K,4,10);pop();crew('gb',-30,-38,1,null,{r:17});pop()
 // lookout: the very first trolley, still on top
 trolley(-110,-300,.82,{spin:0,hero:1});crew('jp',-112,-356,1,'scope',{r:17})
 // rear hitch
 line(-250,-50,-300,-50,K,10);line(-250,-50,-300,-50,'#8a929a',6)
 pop()}
// The MAX tank: tyres instead of steel, pallets, solar wings, forklift arms, a scissor lift with the trolley on top
function tankMax(x,y,o={}){
 push(x,y,o.tilt||0);const lift=o.lift??0
 // solar wings behind
 for(const s of [-1,1]){push(-60,-430,s*-.42);line(0,0,s*40,-10,K,12);poly([s*30,-30,s*340,-70,s*330,20,s*30,30],'#1a3a6a',K,5);for(let i=1;i<6;i++)line(s*(30+i*52),-34-i*7,s*(30+i*52),28-i*1.5,'#6a9ad8',2.4);poly([s*40,-24,s*200,-46,s*196,-30,s*40,-12],'#ffffff22');pop()}
 // tracks: two belts, big
 belt(-400,-20,120,56);belt(20,400,120,56)
 box(-410,-140,820,26,vert(-140,26,'#c0c6cc','#80868c'),K,4,8)
 // hull of tyres and pallets
 cel([-400,-140,-400,-330,-350,-420,330,-420,400,-330,410,-140],['#aabb6a','#7a8a44','#44502a'],{r:26,ink:6,sh:18,hi:8})
 if(!INKP){
  for(let i=0;i<9;i++)tyre(-360+i*90,-160,26,i)
  room(-370,-400,160,110,'#ffb86a',()=>{for(let i=0;i<2;i++){const bx=-340+i*70;dot(bx,-306,16,null,'#8a94a8',4);crew(['ng','sa'][i],bx,-300,1,null,{r:17,run:1})}})
  room(-200,-400,150,110,'#ff9a9a',()=>{box(-190,-340,70,20,'#fff',K,3,4);crew('in',-90,-300,-1,'bucket',{r:17});box(-150,-390,20,20,'#fff');box(-144,-388,8,16,'#d8342c');box(-148,-384,16,8,'#d8342c')})
  room(-40,-400,150,110,'#ffb04a',()=>{box(-30,-350,50,44,'#8a4a3a',K,3,8);dot(-5,-330,12,'#ff7a2a',K,2);crew('it',60,-300,-1,'pot',{r:17})})
  room(120,-400,150,110,'#bfe8ff',()=>{crew('us',200,-300,1,'crank',{r:17});box(236,-370,26,30,'#2a3a48',K,3,4);box(240,-366,18,12,'#6affb0')})
  for(let i=0;i<5;i++)box(280,-300+i*28,110,20,'#c8904e',K,3,3)
  tape(-395,-250,90,1.2);tape(-395,-250,90,-1.2)
  // the broken hitch: the caravan never came back
  line(-400,-150,-440,-150,K,10);line(-400,-150,-440,-150,'#8a929a',6);for(let i=0;i<4;i++)ring(-448-i*10,-142+i*6,5,'#9aa4b4',2.4)}
 // forklift mast at the front: the forks hold the very first trolley, with Japan in it
 box(424,-780,14,640,'#ffc23a',K,4,3);box(452,-780,14,640,'#ffc23a',K,4,3);for(let yy=-760;yy<-160;yy+=60)line(430,yy,460,yy+30,'#b07a1a',3)
 const fy=-230-lift*470;line(440,fy,560,fy,K,12);line(440,fy,560,fy,'#8a929a',6);box(436,fy-40,34,48,'#ffc23a',K,4,4)
 trolley(500,fy-4,1,{spin:0,coin:o.coin,hero:1});crew('jp',478,fy-66,1,null,{r:19,mood:o.jpm??0})
 if(!o.crushed)cel([560,-360,600,-366,606,-170,560,-164],['#5aa8e0','#2a78b8','#1a4a78'],{r:12,ink:5,sh:10,hi:5});else{push(620,-14,1.35);cel([-30,-30,40,-44,46,6,-24,14],['#5aa8e0','#2a78b8','#1a4a78'],{r:8,ink:5});pop()}
 shovels(430,-20,6,170)
 // turret with the leaf blower, and flags on the antennas
 push(60,-420);c.beginPath();c.ellipse(0,0,90,54,0,PI,TAU);c.closePath();paint(vert(-54,54,'#5a9a5a','#2a5a30'),K,5);push(40,-28,-.1);box(0,-16,150,32,vert(-16,32,'#ffb04a','#e06a1a'),K,4,12);box(140,-24,30,48,'#e06a1a',K,4,8);pop();crew('gb',-20,-46,1,null,{r:17});pop()
 ;(o.flags||[]).forEach((n,i)=>{const fx=-380+i*33,fy=-420-(i%3)*12;line(fx,-400,fx,fy-70,K,4);line(fx,-400,fx,fy-70,'#c8ccd4',2);push(fx+1,fy-70,.04*sin(T*4+i));c.drawImage(flags[n],0,0,30,21);box(0,0,30,21,null,K,2);pop()})
 pop()}
