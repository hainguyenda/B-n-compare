
// ===================== The fortress =====================
// One fort that grows from a single bunker to 25 crews. Every structure stays once it is built.
// Local units: ground line y=0, up is negative, x=0 is the keep.
const FORTFLOORS=[0,112,104], fortS=()=>L===1?1:L===2?1.02:[3,6,9,12].includes(L)?.84:.92
const inkGrad=(y0,h,a=['#ffffff','#dfe7f2','#aebcd2','#7d8cab'])=>vert(y0,h,...a)
function rivets(x0,x1,y,step=17){for(let x=x0;x<=x1;x+=step)bolt(x,y,1.9)}
function grime(x,y,w,h,sd,n=9){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();for(let i=0;i<n;i++){const u=x+rand(sd+i*3)*w,v=y+rand(sd+i*7)*h*.6,l=10+rand(sd+i)*h*.5;box(u,v,1.4+rand(sd+i*5)*3,l,'#3b456322')}for(let i=0;i<n/2;i++){const u=x+rand(sd+i*13)*w,v=y+rand(sd+i*17)*h;pathL([u,v,u+5,v+4,u+3,v+10,u+9,v+14],'#3b456355',1.2)}c.restore()}
function sandbags(x,y,n,sd=0){for(let r=0;r<2;r++)for(let i=0;i<n-r;i++){const u=x+(i-(n-r-1)/2)*21+(rand(sd+i+r*9)-.5)*4,v=y-7-r*11;box(u-11,v-7,22,13,vert(v-7,13,'#d8c08c','#9a7c4c'),K,2,6);line(u-6,v-2,u+5,v-3,'#7d6238',1.2)}}
function slit(x,y,w,h=13){box(x-w/2-4,y-4,w+8,h+8,'#6c7994',K,2.4,3);box(x-w/2,y,w,h,'#140f1c',K,2,2);box(x-w/2+3,y+h-5,w-6,3,'#ff9a35');glow(x,y+h/2,w*.62,'#ffa13a',.4,15)}
function litWin(x,y,w,h,col='#ffd77a'){box(x-3,y-3,w+6,h+6,'#5d6a86',K,2,3);box(x,y,w,h,vert(y,h,'#fff2c4',col,'#d98a34'),K,1.6,2);line(x+w/2,y,x+w/2,y+h,K,2);poly([x+2,y+2,x+w*.4,y+2,x+w*.16,y+h-2,x+2,y+h-2],'#ffffff55')}
function roundel(x,y,r=13){dot(x,y,r,'#46536f',K,2.6);dot(x,y,r*.68,'#0d2036',K,1.8);dot(x,y,r*.4,teal);line(x-r*.6,y,x+r*.6,y,K,1.6);line(x,y-r*.6,x,y+r*.6,K,1.6)}
function parapet(x0,x1,y,step=26){box(x0,y,x1-x0,9,vert(y,9,'#f4f7fd','#8796b3'),K,2.6);for(let x=x0;x<x1-6;x+=step)box(x,y-13,Math.min(step*.6,x1-x),15,vert(y-13,15,'#ffffff','#9fb0cb'),K,2.4,2)}
// ---------- Painted once, then stamped ----------
const FORTART={}
function art(key,w,h,fn){let a=FORTART[key];if(!a){a=FORTART[key]=cache(w,h,fn,-w/2,-h+30,1.5);a.w=w;a.h=h}return a}
function stamp(key,w,h,fn,x=0,flip=1){const a=art(key,w,h,fn);if(flip<0){push(x,0,0,-1,1);c.drawImage(a,-w/2,-h+30,w,h);pop()}else c.drawImage(a,x-w/2,-h+30,w,h)}
function pillboxArt(){
 const w=150,h=84
 poly([-w/2-16,0,-w/2-2,-h+16,w/2+2,-h+16,w/2+16,0],inkGrad(-h,h),K,4)
 poly([-w/2-16,0,-w/2-10,-22,w/2+10,-22,w/2+16,0],'#566480',K,2.6);rivets(-w/2-2,w/2,-11)
 line(-w/2+2,-46,w/2-2,-46,'#7f8eab',2);for(const x of [-34,34])line(x,-46,x,-22,'#7f8eab',2)
 grime(-w/2,-h+16,w,h-20,3)
 slit(0,-60,w-64);box(-15,-44,30,44,vert(-44,44,'#7a879f','#3f4b66'),K,3,3);box(-10,-39,20,12,'#1a2740',K,1.6,2);dot(9,-18,2.4,gold,K,1)
 for(const d of [-1,1]){box(d*54-11,-40,22,14,'#2a3550',K,2,2);for(let i=0;i<3;i++)line(d*54-8,-36+i*4,d*54+8,-36+i*4,'#8b9ab8',1.4)}
 box(-w/2-14,-h,w+28,18,inkGrad(-h,18),K,3.6,4);stripe(-w/2-7,-h+7,w+14,8)
 sandbags(-w/2-10,2,3,1);sandbags(w/2+12,2,3,5)
}
function towerArt(){
 const h=176
 poly([-52,0,-38,-h+18,38,-h+18,52,0],hor(-52,104,'#7c8aa8','#eef3fb','#ffffff','#c2cfe2','#7383a2'),K,4)
 for(let i=1;i<4;i++){const y=-i*40;line(-51+i*3.5,y,51-i*3.5,y,'#7f8eab',2.4);rivets(-40+i*3,40-i*3,y+7,19)}
 grime(-44,-h+20,88,h-20,31,12)
 poly([-52,0,-49,-26,49,-26,52,0],'#4d5a77',K,2.6)
 roundel(0,-136,14);litWin(-23,-104,18,20);litWin(6,-104,18,20);litWin(-9,-68,18,16,'#8cf2ff')
 box(-14,-44,28,44,vert(-44,44,'#7a879f','#3f4b66'),K,3,3);stripe(-11,-40,22,7)
 for(const s of [-1,1])poly([s*36,-h+34,s*62,-h+14,s*36,-h+14],'#6d7b98',K,2.6)
 box(-66,-h,132,17,inkGrad(-h,17),K,3.6,4);stripe(-60,-h+7,120,8)
 box(56,-h+18,14,h-18,null,K,2.4);for(let y=-h+26;y<-4;y+=12)line(57,y,69,y,'#cdd8ea',3)
}
function bastionArt(){
 const h=140
 poly([-64,0,-48,-h+20,48,-h+20,64,0],hor(-64,128,'#6d7b99','#e6edf7','#ffffff','#b8c6dc','#66759a'),K,4.4)
 poly([-64,0,-60,-34,60,-34,64,0],'#46536f',K,3);rivets(-48,48,-17,16)
 for(const y of [-70,-104])line(-58-y*.1-10,y,58+y*.1+10,y,'#7f8eab',2.4)
 grime(-54,-h+20,108,h-20,77,12)
 slit(0,-94,46,12);roundel(0,-58,12)
 for(const s of [-1,1]){poly([s*30,-34,s*44,-34,s*50,0,s*34,0],'#94a4c1',K,2.4)}
 for(const s of [-1,1])poly([s*46,-h+38,s*72,-h+18,s*46,-h+18],'#5f6d8b',K,2.6)
 box(-76,-h+10,152,13,inkGrad(-h+10,13),K,3.4,3);stripe(-70,-h+13,140,7);parapet(-76,76,-h+2,27)
}
function wallArt(){ // between two towers, 150 wide
 box(-78,-62,156,62,inkGrad(-62,62),K,3.6)
 for(let x=-52;x<=52;x+=52){line(x,-62,x,0,'#7f8eab',2.4);rivets(x-18,x+20,-54,19)}
 box(-78,-18,156,18,'#4d5a77',K,2.6);grime(-76,-60,152,44,19,14)
 box(-34,-46,68,20,'#24304c',K,2.4,3);stripe(-30,-42,60,12)
 pipe(-78,-24,156,8);parapet(-78,78,-70,26)
 for(const s of [-1,1])lampLED(s*64,-38,'#ffb347',3)
}
function keep1Art(w){return()=>{
 const h=112
 poly([-w/2-14,0,-w/2,-h+18,w/2,-h+18,w/2+14,0],inkGrad(-h,h,['#ffffff','#e6ecf6','#b6c4d9','#8494b3']),K,4.4)
 poly([-w/2-14,0,-w/2-9,-26,w/2+9,-26,w/2+14,0],'#4d5a77',K,3);rivets(-w/2+4,w/2-4,-13,18)
 line(-w/2,-62,w/2,-62,'#7f8eab',2.4);grime(-w/2,-h+18,w,h-20,53,20)
 // blast door
 box(-44,-76,88,76,'#36425e',K,4,4);for(const s of [-1,1]){box(s*20-19,-71,38,69,vert(-71,69,'#c9d5e8','#7e8dab'),K,2.8,2);stripe(s*20-15,-18,30,9);box(s*20-9,-60,18,10,'#122338',K,1.6,2);dot(s*5,-34,3,gold,K,1)}
 stripe(-46,-84,92,9)
 for(let x=66;x<w/2-22;x+=52)for(const s of [-1,1]){litWin(s*x+(s<0?-30:0),-54,30,21);box(s*x+(s<0?-30:0),-92,30,12,'#2a3550',K,2,2);for(let i=0;i<3;i++)line(s*x+(s<0?-27:3),-89+i*3,s*x+(s<0?-3:27),-89+i*3,'#8b9ab8',1.2)}
 box(-w/2-14,-h,w+28,19,inkGrad(-h,19),K,3.8,4);stripe(-w/2-7,-h+8,w+14,8)
}}
function keep2Art(){
 const h=104
 poly([-84,0,-76,-h+16,76,-h+16,84,0],hor(-84,168,'#8494b3','#f3f7fd','#ffffff','#c8d4e6','#7a8aaa'),K,4)
 box(-66,-76,132,34,'#0c2138',K,3.4,4);clip(-66,-76,132,34);for(let x=-66;x<80;x+=33){poly([x,-76,x+12,-76,x-10,-42,x-22,-42],'#9fe8ff33')}pop();box(-60,-49,120,4,teal)
 line(-82,-34,82,-34,'#7f8eab',2.4);rivets(-68,68,-26,17);grime(-76,-40,152,38,91,8);slit(-40,-22,40,9);slit(40,-22,40,9)
 for(const s of [-1,1])poly([s*74,-h+32,s*92,-h+14,s*74,-h+14],'#6d7b98',K,2.6)
 box(-94,-h,188,17,inkGrad(-h,17),K,3.6,4);stripe(-88,-h+7,176,8)
}
function crateStack(x,sd=0){for(const [u,v] of [[-15,0],[15,0],[0,-24]]){box(x+u-14,v-25,28,24,vert(v-25,24,'#8aa05e','#53663a'),K,2.4,2);line(x+u-14,v-25,x+u+14,v-1,'#3c4a2a',2);line(x+u+14,v-25,x+u-14,v-1,'#3c4a2a',2)}}
// ---------- Rooms under the ground ----------
const ROOMW=122,ROOMH=88
// col, row, level, crew, what it is
const ROOMS=[[-1,0,1,'us','COMMAND'],[0,0,1,'us','AMMO'],[-2,0,2,'id','SUPPLIES'],[1,0,2,'vn','DRUM SHOP'],[2,0,3,'jp','ARMORY'],[-3,0,3,'kr','BARRACKS'],[0,1,4,'de','LIFT'],[-1,1,4,'gb','WORKSHOP'],[1,1,5,'br','GARDEN'],[-2,1,6,'mx','KITCHEN'],[2,1,7,'ca','SHIELD'],[-3,1,8,'in','REACTOR']]
// Rooms change hands when a later crew needs the space.
const TAKEOVER=[[-2,0,6,'fr','CLINIC'],[1,0,9,'tr','RADAR'],[-3,0,9,'ph','HOSPITAL'],[2,0,10,'ar','FORGE'],[1,1,11,'co','GARDEN'],[0,0,12,'pl','AMMO'],[2,1,12,'ng','BATTERIES'],[-2,0,13,'sa','FUEL']]
function roomAt(q){let r=q;for(const t of TAKEOVER)if(t[0]===q[0]&&t[1]===q[1]&&t[2]<=L)r=[q[0],q[1],q[2],t[3],t[4],t[2]];return r}
function roomInside(kind,id,n){
 const dark=charge<.12,co=dark?hot:teal,u=T+n*1.7,W2=ROOMW/2-9
 const crew=(x,y,d,run=0,hat=1)=>body(id,x,y,14.5,d,hat,run)
 const table=(x,w)=>{box(x-w/2,-24,w,6,'#8a98b4',K,2);line(x-w/2+5,-18,x-w/2+5,-4,K,3);line(x+w/2-5,-18,x+w/2-5,-4,K,3)}
 if(kind==='COMMAND'){box(-W2,-66,60,30,'#0a2138',K,2.4,3);for(let i=0;i<9;i++)line(-W2+4+i*6,-41,-W2+4+i*6,-44-14*abs(sin(u*2+i)),co,3);table(-22,58);box(-34,-34,20,10,'#24304c',K,1.6,2);crew(12+4*sin(u),-4,-1);dot(38,-48,13,'#0a2a3a',K,2);line(38,-48,38+11*cos(u*2),-48+11*sin(u*2),co,2)}
 else if(kind==='AMMO'){for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=-44+i*13,y=-10-r*26;poly([x-4,y,x-4,y-15,x,y-22,x+4,y-15,x+4,y],'#e0a63c',K,1.6)}for(let r=0;r<2;r++)box(-52,-8-r*26,68,4,'#6c7994',K,1.4);const q=(u*.32)%1,x=-4+44*abs(q*2-1);crew(x,-4,q<.5?1:-1,1);box(x-9,-46,18,10,'#53663a',K,1.8,2)}
 else if(kind==='SUPPLIES'){crateStack(-30);crateStack(22);crew(46-6*abs(sin(u*2)),-4,-1,.5)}
 else if(kind==='DRUM SHOP'){for(const x of [-34,-4]){dot(x,-26,19,'#b8862c',K,2.6);for(const r of [13,8,3])ring(x,-26,r,'#ffe08a',1.4)}crew(32,-4,-1);line(22,-22,8-7*abs(sin(u*7)),-28,'#7a4a24',4)}
 else if(kind==='ARMORY'){for(let i=0;i<6;i++){const x=-46+i*12;line(x,-14,x+6,-52,'#2b3044',5);line(x,-14,x+6,-52,'#8fa0be',2)}box(-54,-12,76,6,'#6c7994',K,1.6);crew(38,-4,-1,.4)}
 else if(kind==='BARRACKS'){for(let r=0;r<2;r++){box(-54,-22-r*28,64,8,'#8a98b4',K,2);box(-52,-28-r*28,58,7,r?'#c94b5b':'#4f7fd0',K,1.6,3);box(-52,-33-r*28,14,8,'#fff',K,1.4,3)}push(-20,-28);body(id,0,0,11,1,0);pop();const z=(u*.6)%1;push();alpha(1-z);label('Z',-2+9*z,-52-16*z,12,white,K,2);pop();crew(36,-4,-1)}
 else if(kind==='WORKSHOP'){table(-20,66);for(let i=0;i<4;i++){line(-46+i*13,-66,-46+i*13,-54,'#ffb347',3)}crew(28,-4,-1);if(sin(u*3)>-.2)sparks(-2,-28,T+n,6,.32);push(-22,-32,u*2);for(let i=0;i<6;i++){c.rotate(PI/3);box(-3,-13,6,7,'#8fa0be',K,1)}dot(0,0,9,'#8fa0be',K,1.8);pop()}
 else if(kind==='GARDEN'){for(let i=0;i<6;i++){const x=-46+i*17,s=2*sin(u*1.6+i);line(x,-14,x+s,-34-6*(i%2),'#3f9a3a',4);dot(x+s-4,-34-6*(i%2),6,'#58c24a',K,1.4,4);dot(x+s+4,-38-6*(i%2),6,'#7bdc5a',K,1.4,4);if(i%2)dot(x+s,-30,3.4,'#ff5945',K,1)}box(-54,-15,104,11,'#7a4f2c',K,2,2);glow(0,-60,60,'#ff8af0',.35,16);box(-46,-68,92,4,'#ff8af0');crew(52-6,-4,-1)}
 else if(kind==='KITCHEN'){box(-54,-30,66,26,'#a9b6cc',K,2.4,2);box(-50,-24,16,14,'#ff8a2a',K,1.6,2);dot(-14,-34,13,'#3a4358',K,2.4,9);for(let i=0;i<3;i++){const e=(u*.8+i/3)%1;puff(-14+5*sin(e*6+i),-42-20*e,8+12*e,i,.5*(1-e))}crew(34,-4,-1);poly([24,-32,26,-44,42,-44,44,-32],white,K,2);line(24,-20,-4+5*sin(u*6),-36,'#8a98b4',3)}
 else if(kind==='CLINIC'||kind==='HOSPITAL'){box(-52,-20,60,9,'#e8eef8',K,2,3);box(-52,-27,16,9,white,K,1.4,3);push(-30,-20);body('gb',0,0,12,1,0);pop();box(-48,-64,26,26,white,K,2.2,3);box(-38,-60,6,18,hot);box(-44,-54,18,6,hot);line(20,-60,20,-22,'#8a98b4',3);box(15,-64,10,14,'#9be8ff',K,1.4,3);crew(38,-4,-1)}
 else if(kind==='LIFT'){for(const s of [-1,1]){box(s*24-3,-ROOMH+12,6,ROOMH-14,'#6c7994',K,1.6)}const v=-26-22*sin(u*1.4);line(0,-ROOMH+10,0,v-22,K,3);box(-26,v,52,7,gold,K,2);for(let i=0;i<3;i++)box(-21+i*15,v-15,13,15,'#d2622a',K,1.6,2);crew(42,-4,-1);crew(-42,-4,1,.6)}
 else if(kind==='SHIELD'){dot(-14,-34,23,'#0d2c44',K,3);for(let i=0;i<3;i++)ring(-14,-34,7+i*6+2*sin(u*4+i),dark?hot:'#7ff4ff',2);lite(-14,-34,34,co,.7);crew(34,-4,-1)}
 else if(kind==='REACTOR'){box(-46,-62,56,58,'#24304c',K,3,6);const g=.6+.4*sin(u*5);box(-36,-54,36,42,vert(-54,42,dark?'#6a1020':'#d8ffe0',dark?hot:'#46ff8a',dark?'#3a0810':'#0f7a48'),K,2,4);if(!dark)lite(-18,-33,40,'#46ff8a',.7*g);for(let i=0;i<3;i++)line(-28+i*10,-52,-28+i*10,-14,'#0b3a2a',2.4);crew(34,-4,-1)}
 else if(kind==='RADAR'){dot(-14,-36,25,'#04272d',ice,3);for(let j=1;j<3;j++)ring(-14,-36,8*j,'#307962',1);line(-14,-36,-14+23*cos(u*2.4),-36+23*sin(u*2.4),teal,3);dot(-14+12*cos(u),-36+9*sin(u*1.7),2.6,hot);crew(34,-4,-1)}
 else if(kind==='FORGE'){box(-52,-44,40,40,'#4a3a44',K,3,4);box(-44,-28,24,18,'#ff7a1c',K,2,3);lite(-32,-20,40,'#ff7a1c',.9);box(0,-20,24,8,'#3a4358',K,2);box(8,-12,8,10,'#3a4358',K,1.6);const hit=abs(sin(u*5));crew(40,-4,-1);line(32,-20,16,-24-16*hit,'#8fa0be',5);if(hit<.25)sparks(12,-22,T+n,7,.34)}
 else if(kind==='FUEL'){for(let i=0;i<3;i++){const x=-42+i*22,l=.35+.6*abs(sin(u*.7+i));box(x-9,-62,18,58,'#dfe7f2',K,2.4,8);box(x-4,-54,8,42,'#1b2640',K,1.4,3);box(x-3,-13-40*l,6,40*l,'#ff9a35');poly([x-8,-60,x,-70,x+8,-60],hot,K,1.8)}pipe(-52,-8,74);crew(38,-4,-1)}
 else if(kind==='BATTERIES'){for(let i=0;i<4;i++){const x=-44+i*20;box(x-8,-46,16,42,'#24304c',K,2.2,3);box(x-3,-50,6,5,'#8fa0be',K,1.4);for(let j=0;j<5;j++)box(x-5,-12-j*7,10,5,j<round(charge*5)?(dark?hot:'#46ff8a'):'#3a4358')}crew(40,-4,-1)}
}
function rockCut(x0,x1,bot){
 const p=[x0-34,2];for(let i=0;i<5;i++)p.push(x0-40+22*rand(i+3)-6*(i%2),20+i*(bot-10)/4)
 for(let i=0;i<=16;i++)p.push(mix(x0-26,x1+26,i/16),bot+20+20*rand(i*7+2))
 for(let i=4;i>=0;i--)p.push(x1+22+22*rand(i+31),20+i*(bot-10)/4)
 p.push(x1+34,2);poly(p,vert(0,bot+30,'#5b4f7c','#3a3159','#2a2244'),'#1d1636',5)
 for(let i=0;i<26;i++){const e=i%3,u=e?(e===1?x0-22+9*rand(i):x1+10+9*rand(i)):mix(x0,x1,rand(i*3)),v=e?16+rand(i*5)*bot:bot+16+9*rand(i);dot(u,v,3+4*rand(i*9),'#7a6c9e','#241b3e',1.6)}
}
function emptyCell(x,y,n){
 box(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,ROOMH-10,vert(y-ROOMH,ROOMH,'#2c2547','#453a66'),K,3.4,5)
 for(let i=0;i<7;i++)dot(x-46+92*rand(n*7+i),y-68+62*rand(n*11+i),5+7*rand(n+i),'#5b4f7c','#241b3e',1.6)
 for(const d of [-1,1]){line(x-d*50,y-6,x+d*50,y-ROOMH+14,K,9);line(x-d*50,y-6,x+d*50,y-ROOMH+14,'#c98f3a',5)}
}
function basement(){
 const list=ROOMS.filter(q=>q[2]<=L),cols=list.map(q=>q[0]),lo=min(...cols),hi=max(...cols),rows=list.some(q=>q[1]&&buildOf(q[2],q[3])>.02)?2:1
 const grow=E(-pre()+2,-pre()+3.2),was=ROOMS.filter(q=>q[2]<L).map(q=>q[0]),lo0=was.length?min(...was):0,hi0=was.length?max(...was):-1
 const x0=mix(L>1?lo0:lo,lo,grow)*ROOMW-14,x1=(mix(L>1?hi0:hi,hi,grow)+1)*ROOMW+14,dy=6
 const bot=dy+ROOMH*(rows>1?mix(L===4?1:2,2,grow):1)+22
 if(L<14)rockCut(x0-8,x1+8,bot)
 box(x0-8,dy-6,x1-x0+16,bot+6,'#1b2340',K,6,20);box(x0,dy,x1-x0,bot-6,vert(dy,bot,'#93a3c0','#5d6b88','#3f4b68'),K,3.4,14)
 rivets(x0+16,x1-14,bot-1,30)
 for(let j=0;j<rows;j++)for(const i of new Set(cols))if(!ROOMS.some(q=>q[0]===i&&q[1]===j&&(q[2]<L||q[2]===L&&buildOf(q[2],q[3])>.01)))emptyCell((i+.5)*ROOMW,dy+8+(j+1)*ROOMH-4,i*3+j)
 for(const q0 of list){
  const q=roomAt(q0),b=buildOf(q[5]??q[2],q[3]),x=(q[0]+.5)*ROOMW,y=dy+8+(q[1]+1)*ROOMH-4,n=q[0]*3+q[1]*7+9
  if((q[5]??q[2])===L&&q[5]===undefined&&b<.01)continue
  c.save();c.beginPath();c.roundRect(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,(ROOMH-10)*(q[5]===undefined?b:1),5);c.clip()
  box(x-ROOMW/2,y-ROOMH,ROOMW,ROOMH+8,vert(y-ROOMH,ROOMH,'#22324f','#3d5478','#26395a'))
  for(let i=0;i<4;i++)line(x-ROOMW/2,y-ROOMH+26+i*18,x+ROOMW/2,y-ROOMH+26+i*18,'#ffffff12',1.4)
  if(charge>.12)glow(x,y-ROOMH+10,66,'#ffe3a0',.5,58);else glow(x,y-ROOMH+16,54,hot,.35+.25*sin(T*8),40)
  box(x-ROOMW/2,y-5,ROOMW,14,'#566480',K,2)
  push(x,y);roomInside(q[4],q[3],n);pop()
  c.restore()
  c.beginPath();c.roundRect(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,(ROOMH-10)*(q[5]===undefined?b:1),5);paint(null,K,3.4)
  box(x-17,y-ROOMH+9,34,5,charge>.12?'#fff6cf':'#6a2030',K,1.2,2)
  if((q[5]??q[2])===L&&b<1)for(const s of [-1,1])sparks(x+s*30,y-ROOMH+8+(ROOMH-10)*b,T+n+s,10,.55)
 }
}
// ---------- What each crew brings ----------
const pre=()=>PRE[L],PRE=[0]
const NEWS={
 1:[['us','COMMAND BUNKER','the last wall between them and Earth',[-140,-250,280,256]]],
 2:[['vn','EAST BUNKER','bronze drum cannon',[176,-196,172,204]],['id','WEST BUNKER','wavy blade laser',[-348,-196,172,204]]],
 3:[['jp','OUTER WALL','and the ground hammer',[330,-150,290,158]],['kr','ROCKET TOWER','turtle shell launcher',[-460,-300,150,308]]],
 4:[['de','AMMO LIFT','plus a tank gun on the east tower',[310,-300,150,308]],['gb','CORNER FORT','heavy mortar',[-612,-262,164,270]]],
 5:[['br','UPPER DECK','jungle cannon and a garden',[-220,-246,440,140]]],
 6:[['mx','KITCHEN','nobody fights hungry',[-244,96,122,92],1],['fr','CLINIC','patch them up, send them back',[-244,8,122,92],1],['it','GIANT CROSSBOW','one bolt, one hole',[70,-246,136,140]]],
 7:[['ca','SHIELD GENERATOR','an energy dome',[-600,-420,600,430]],['au','SHIELD GENERATOR','the other half of the dome',[0,-420,600,430]]],
 8:[['in','REACTOR','and a ring of beams',[-530,-170,150,178]]],
 9:[['eg','SUN PRISM','burns whatever it looks at',[452,-262,164,270]],['tr','RADAR MAST','no more surprises',[-116,-430,100,200]],['ph','HOSPITAL','ten new beds',[-366,8,122,92],1]],
 10:[['ar','STEEL PLATING','double thick walls',[-600,-150,1200,158]]],
 11:[['co','REPAIR BAY','fix planes under fire',[270,-176,300,184]]],
 12:[['se','SOLAR MIRRORS','light is a weapon',[-560,-240,1120,170]],['pl','SHELL FACTORY','ammo that never ends',[0,8,122,92],1],['ng','BATTERY HALL','power for one last hit',[244,96,122,92],1]],
 13:[['za','WEST CRANE','time to lift this whole thing',[-775,-440,250,450]],['th','EAST CRANE','five engines to hang',[525,-440,250,450]],['sa','ROCKET FUEL','next stop: the sky',[-244,8,122,92],1]]
}
for(let l=1;l<=13;l++)PRE[l]=2.5+2.3*NEWS[l].length+.3
const newAt=k=>-PRE[L]+2.5+2.3*k
// 0 = not there, 1 = standing. Older structures are always 1.
function buildOf(lv,id){if(lv<L)return 1;if(lv>L)return 0;const k=NEWS[L].findIndex(n=>n[0]===id);return E(newAt(max(0,k))+.15,newAt(max(0,k))+1)}
// A structure arrives by cargo rocket: it falls, brakes, lands hard and throws dust.
function deliver(lv,id,x,w,fn){
 if(lv<L){push(x,0);fn(1);pop();return}
 if(lv>L)return
 const k=max(0,NEWS[L].findIndex(n=>n[0]===id)),t=T-newAt(k)-.1,fall=.62
 if(t<0)return
 const q=sat(t/fall),y=-900*(1-q)**1.6,land=t-fall,sq=land>0?.085*exp(-9*land)*cos(land*30):0
 push(x,y,0,1+sq*.7,1-sq)
 if(land<0)for(const s of [-1,1])flash(s*w*.32,4,PI/2,1.2+rand(F+s)*.6)
 fn(land>0?1:.99);pop()
 if(land>0&&land<1.1){for(let i=0;i<14;i++){const s=i%2?1:-1,e=1-exp(-4*land);puff(x+s*(w*.3+(40+90*rand(i))*e),-6-26*rand(i+3)*e,34+70*e,i,.75*(1-land/1.1))}if(land<.5)for(const s of [-1,1])sparks(x+s*w*.34,-8,T+s,12,.8)}
}
// ---------- Slots for the big guns ----------
// name: x, roof height, level, gun, crew
const LATE={'E+':[458,157]}
const SLOTS=[['D-',-530,138,4,6,'gb'],['E-',-458,70,8,13,'in'],['C-',-385,176,3,4,'kr'],['B-',-262,84,2,2,'id'],['U-',-134,112,5,7,'br'],['A',0,112,1,0,'us'],['U+',134,112,6,10,'it'],['B+',262,84,2,1,'vn'],['C+',385,176,4,5,'de'],['E+',458,0,3,16,'jp'],['D+',530,138,9,14,'eg']]
const keepTop=()=>L<5?112:L>5?216:mix(112,216,E(newAt(0)+.5,newAt(0)+1.2))
const towerDrop=()=>L===10?107*(move(8,8.71)-move(13.2,16)):0
function fortLine(){return L===1?150:L===2?350:612}
function flagPole(n,x,y,h,d){pole(n,x,y,h,44)}
function gunner(n,x,y,d,k){ // rifle crew on the wall: ducks, aims, fires
 const list=shooters[k]||[];let hit=null;for(const z of list)if(z.tk>T-.12){hit=z;break}
 const soon=hit&&hit.tk-T<.5,[tx,ty]=hit?hordeAt(hit,min(T,hit.tk)):[x+d*400,Y-40],p=fortXY(x,y-16),a=clamp(atan2(ty-p[1],(tx-p[0])*d)||0,-.5,.7),kick=hit&&T>hit.tk-.16?rand(F)*3:0,hop=soon?0:abs(sin(T*3+x*.7))*5
 body(n,x-kick*d,y-hop,17,d,2);push(x+d*7-kick*d,y-17-hop,0,d,1);c.rotate(a);box(-10,-4,16,7,'#6b4a2c',K,1.8,2);box(4,-3,26,5,'#46506a',K,1.8,1);line(28,-1,37,-1,K,4);if(hit&&T>hit.tk-.16&&T<hit.tk&&F%4<2)flash(38,-1,0,.42);pop()
}
function nest(x,y,d,k,id){ // twin machine gun behind a shield
 const list=shooters[k]||[];let hit=null;for(const z of list)if(z.tk>T-.1){hit=z;break}
 const fireOn=hit&&hit.tk-T<.42&&T>-.4,[tx,ty]=hit?hordeAt(hit,min(T,hit.tk)):[x+d*500,Y],p=fortXY(x+d*14,y-22),a=clamp(atan2(ty-p[1],(tx-p[0])*d)||0,-.35,.8)
 body(id,x-d*14,y+2,17,d,2);push(x+d*14,y-22,0,d,1);poly([-9,22,0,0,9,22],'#4d5a77',K,2.4);c.rotate(a);const kick=fireOn?3*rand(F):0;box(-18-kick,-8,26,16,'#5d6a86',K,2.4,3);for(const s of [-1,1]){box(6-kick,s*4-2.5,38,5,'#c6d2e6',K,1.8,1)}poly([0,-18,9,-20,11,18,1,16],vert(-20,38,'#dfe7f2','#7d8cab'),K,2.6);if(fireOn&&F%4<2)for(const s of [-1,1])flash(45,s*4,0,.5);pop()
}
const fortXY=(x,y)=>[centre+x*fortS(),Y+y*fortS()]
// ---------- The whole fort ----------
function underground(){basement();const edgeX=fortLine();box(-edgeX,-3,edgeX*2,12,vert(-3,12,'#e9eff8','#7b8aa8'),K,3.4,3);stripe(-edgeX+6,1,edgeX*2-12,6)}
function fortress(){
 const muz=[],s=fortS(),mast=keepTop()
 push(centre,Y,0,s)
 if(L<3)underground()
 const edgeX=fortLine()
 // outer wall and corner forts
 for(const d of [-1,1]){
  deliver(3,'jp',d*458,156,()=>{stamp('wall',170,130,wallArt)});deliver(3,'jp',d*324,130,()=>{c.save();c.beginPath();c.rect(-46,-120,92,130);c.clip();stamp('wall',170,130,wallArt);c.restore()})
 }
 // walls thicken when Argentina brings steel
 if(L>=10)for(const d of [-1,1])deliver(10,'ar',d*458,156,()=>{for(let i=-1;i<2;i++){box(i*50-23,-50,46,48,vert(-50,48,'#c08a4a','#7a4d28'),K,3,3);line(i*50-19,-46,i*50+19,-6,'#5a361c',2.4);rivets(i*50-16,i*50+18,-44,16);rivets(i*50-16,i*50+18,-9,16)}})
 for(const d of [-1,1]){
  if(d<0)deliver(3,'kr',-385,132,()=>stamp('tower',170,240,towerArt))
  else if(L===10){const v=towerDrop();push(385,0);c.save();c.beginPath();c.rect(-120,-400,240,400);c.clip();push(v>2&&v<100?3*sin(F*2):0,v,v>2?.05*sin(v*.05):0);stamp('tower',170,240,towerArt);pop();c.restore();if(v>4){for(let i=0;i<9;i++)chunk(-60+i*15,-6-12*rand(i),12+9*rand(i+4),i,i);if(T<10)for(let i=0;i<8;i++)puff(-70+i*20,-20-60*((T-8)*.5),60+60*(T-8),i,.7*(1-sat((T-8)/2)),1)}pop()}
  else deliver(4,'de',385,132,()=>stamp('tower',170,240,towerArt))
  deliver(3,'jp',d*530,160,()=>stamp('bastion',190,200,bastionArt,0,d));if(L>=11&&d>0)c.globalAlpha=1
  deliver(2,d<0?'id':'vn',d*262,170,()=>stamp('pillbox',230,140,pillboxArt))
 }
 if(L>=11)deliver(11,'co',0,300,()=>{push(deckX,0);c.translate(-deckX,0);bayBack();pop()})
 // keep
 if(L===1)deliver(1,'us',0,260,()=>stamp('keepS',290,170,keep1Art(230)));else stamp(L<5?'keepS':'keepL',L<5?290:440,170,keep1Art(L<5?230:380))
 if(L===5){}
 deliver(5,'br',0,190,()=>{push(0,-112);stamp('keep2',210,150,keep2Art);pop()})
 // galleries that tie keep and towers together
 if(L>=5){const g=buildOf(5,'br');for(const d of [-1,1]){push();alpha(g);truss(d*318,-150,d*196,-118,17,'#cfdcf0');pop()}}
 // radar mast
 deliver(9,'tr',-66,60,()=>{push(0,-216);truss(0,0,0,-122,20,'#cfdcf0');dish(0,-138,sin(T*1.3)>0?1:-1);lampLED(0,-184,hot,4+2*sin(T*6));pop()})
 // shield pylons
 for(const d of [-1,1])deliver(7,d<0?'ca':'au',d*324,60,()=>{poly([-20,-62,-9,-118,9,-118,20,-62],vert(-118,56,'#e6fbff','#5d8fb0'),K,3);const g=charge>.12?teal:hot;dot(0,-132,15,'#0d2c44',K,3);dot(0,-132,9+1.5*sin(T*7),g);lite(0,-132,46,g,.8);ring(0,-132,21+3*sin(T*4),g,2)})
 // crews on the wall
 const guests=wallCrew();guests.forEach((n,i)=>{const d=i%2?1:-1,q=floor(i/2),x=d*(q<2?436+q*42:q<4?300+(q-2)*34:q===4?-170*d:0);if(L>=3&&q<4&&buildOf(3,'jp')>.9){const g=L>=11&&d>0&&q<2;gunner(n,g?486+q*46:x,g?-2:-70,d,'w'+(d<0?'L':'R')+q)}})
 if(L>=3&&buildOf(3,'jp')>.9)for(const d of [-1,1])if(!(d<0&&L>=4)&&!(d>0&&L>=9))nest(d*530,-138,d,d<0?'nL':'nR',d<0?'kr':'jp');else nest(d*588,-20,d,d<0?'nL':'nR',d<0?'gb':'eg')
 if(L===2)for(const d of [-1,1])if(buildOf(2,d<0?'id':'vn')>.9)gunner(d<0?'id':'vn',d*326,0,d,'w'+(d<0?'L':'R')+'0')
 // flags
 if(L===1){if(buildOf(1,'us')>.9)pole('us',-104,-112,92,56)}
 else{const top=mast+170,ends=L===2?[326,150]:[596,250];const n=strength[L]
  if(L>2||buildOf(2,'vn')>.9){for(const d of [-1,1]){line(d*ends[0],-20,d*ends[0],-ends[1],K,6);line(d*ends[0]-1,-20,d*ends[0]-1,-ends[1],ice,2.4);lampLED(d*ends[0],-ends[1],sun);wire(0,-top,d*ends[0],-ends[1],26,K,2.6)}
  line(-24,-mast-20,-24,-top,K,6);line(-25,-mast-20,-25,-top,ice,2.4)
  for(let j=0;j<n;j++){const a=n===1?0:j*2/(n-1)-1,k=NEWS[L].findIndex(q=>q[0]===fleet[j]);if(k>=0&&T<newAt(k)+.8)continue;const x=a*ends[0]*.97,t=abs(a),yy=mix(-top,-ends[1],t)+26*2*t*(1-t)+4,w=min(44,1.6*ends[0]/n);push(x,yy+w*.36,.05*sin(T*4.4+j));ensign(fleet[j],0,0,w,1,true);pop()}}}
 pop()
 // big guns
 for(const [j,r] of roofs.entries()){
  let {x,y,g,h,d,lv,idx}=r,k=lv<L?-1:NEWS[L].findIndex(n=>n[0]===fleet[idx])
  if(r.slot==='A')y=Y-keepTop()*s
  if(r.slot==='E+'&&L===11&&T<newAt(0)+.75)y=Y
  if(r.slot==='C+')y+=towerDrop()*s
  const at=k<0?-99:newAt(k)+.75,age=T-at
  if(age<-.45){muz.push([x,y]);continue}
  const v=y-420*(1-sat((age+.45)/.45))**1.7
  let q=10;for(const e of aims[j])if(T>=e.a)q=min(q,T-e.a)
  gunSide=d;push(x,v,0,d,1);const [a,b]=turret(g,0,0,h,q,age<0?0:swing(aims[j],x+d*h*.2,v-h*.45,d,e=>e.b?target(e.end,e.id):[e.x+(follows(g)&&T<e.end?e.d*(e.end-max(T,e.a))*(e.air?222:164):0),e.y]));pop()
  if(age>0&&age<.6)for(const z of [-1,1])sparks(x+z*40,y,T+z,12,.7)
  muz.push([x+d*a,v+b])
 }
 return muz
}
const WALLMEN=['mx','fr','it','ca','au','in','tr','ph','ar','co','se','pl','ng','za','th','sa']
function wallCrew(){const o=[];if(L<3)return o;o.push('vn','id');for(const n of WALLMEN)if(fleet.indexOf(n)<count)o.push(n);return o.slice(-8)}

PRE[14]=PRE[15]=PRE[16]=1000
// The same fort seen from the flying levels and the opening: everything is standing.
function fortSolid(bx=575,hangar=true){
 for(const d of [-1,1]){
  push(d*468,0,0,1.12,1);stamp('wall',170,130,wallArt);pop();push(d*324,0);c.save();c.beginPath();c.rect(-46,-120,92,130);c.clip();stamp('wall',170,130,wallArt);c.restore();pop()
  push(d*385,0);stamp('tower',170,240,towerArt);pop();push(d*bx,0);stamp('bastion',190,200,bastionArt,0,d);pop();push(d*262,0);stamp('pillbox',230,140,pillboxArt);pop()
 }
 if(hangar)bayBack()
 for(const d of [-1,1])truss(d*318,-150,d*196,-118,17,'#cfdcf0')
}
function fortKeep(){
 stamp('keepL',440,170,keep1Art(380));push(0,-112);stamp('keep2',210,150,keep2Art);pop()
 for(const d of [-1,1]){push(d*324,0);poly([-20,-62,-9,-118,9,-118,20,-62],vert(-118,56,'#e6fbff','#5d8fb0'),K,3);const g=charge>.12?teal:hot;dot(0,-132,15,'#0d2c44',K,3);dot(0,-132,9+1.5*sin(T*7),g);lite(0,-132,46,g,.8);ring(0,-132,21+3*sin(T*4),g,2);pop()}
}
function flyHull(){ // the buried hull comes along: rail tunnel on top, living rooms below
 const dy=150
 box(-392,-8,784,dy+ROOMH+24,'#1b2340',K,6,20);box(-384,-2,768,dy+ROOMH+12,vert(0,dy+ROOMH,'#93a3c0','#5d6b88','#3f4b68'),K,3.4,14);rivets(-368,370,dy+ROOMH+3,30)
 const l0=L;L=13
 for(const q0 of ROOMS)if(q0[1]===1){const q=roomAt(q0),x=(q[0]+.5)*ROOMW,y=dy+ROOMH-6,n=q[0]*3+16
  c.save();c.beginPath();c.roundRect(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,ROOMH-10,5);c.clip();box(x-ROOMW/2,y-ROOMH,ROOMW,ROOMH+8,vert(y-ROOMH,ROOMH,'#22324f','#3d5478','#26395a'))
  if(charge>.12)glow(x,y-ROOMH+10,66,'#ffe3a0',.5,58);else glow(x,y-ROOMH+16,54,hot,.35+.25*sin(T*8),40)
  box(x-ROOMW/2,y-5,ROOMW,14,'#566480',K,2);push(x,y);roomInside(q[4],q[3],n);pop();c.restore()
  c.beginPath();c.roundRect(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,ROOMH-10,5);paint(null,K,3.4);box(x-17,y-ROOMH+9,34,5,charge>.12?'#fff6cf':'#6a2030',K,1.2,2)}
 L=l0
}
const RIDERS=[['br',-470,-1],['de',-430,-1],['it',-324,-1],['tr',-182,-1],['eg',182,1],['mx',324,1],['ar',-505,-1],['sa',505,1]]
function riders(){shooters={};for(const [i,[n,x,d]] of RIDERS.entries())if(!(x>340&&x<540))gunner(n,x,abs(x)<200?-112:abs(x)<400?-62:-70,d,'z'+i);for(const d of [-1,1])nest(d*640,-20,d,'z',d<0?'za':'se')}
