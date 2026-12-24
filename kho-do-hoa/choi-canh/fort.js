
// ===================== The watchtowers =====================
// World units: ground y=0, up is negative. Tower A stands left of the ravine, B on the far side, C to the west.
const RH=136,TW={A:{x:0,w:300,ld:-122},B:{x:960,w:240,ld:92},C:{x:-620,w:240,ld:92}}
let L=1,power=()=>1,stage=()=>1,twist={},lost={},burnt={} // twist: tower -> {rot,dx,dy}; lost: "B2" -> 0..1 fallen away
// room: tower, floor, kind, level it arrives, last level it stands
const PLAN=[['A',0,'gate',3],['A',1,'armory',3],['A',2,'shop',4],['A',3,'kitchen',6],['A',4,'radio',7],['A',5,'battery',11],
 ['B',0,'dock',5,9],['B',1,'bunk',5,9],['B',2,'cellar',6,9],['B',0,'pump',13],['B',1,'bunk2',13],['B',2,'tank',13],
 ['C',0,'garage',10],['C',1,'clinic',10],['C',2,'lift',10],['C',3,'green',13]]
const alive=r=>L>=r[3]&&L<=(r[4]??99),S1=r=>r[3]<L?1:stage(r[2])
const find=k=>PLAN.find(r=>r[2]===k&&alive(r))||PLAN.find(r=>r[2]===k)
const BR=[{id:'AB',a:'A',b:'B',f:2,x0:150,x1:840,from:5,to:8},{id:'AC',a:'A',b:'C',f:2,x0:-150,x1:-500,from:10,to:99},{id:'AB2',a:'A',b:'B',f:2,x0:150,x1:840,from:13,to:99}]
const sagAt=(b,u)=>4*(b.sag??(b.id==='AB'?34:b.id==='AC'?12:6))*u*(1-u)
function lights(){}
const lv0=()=>S?.lv||{}
// ---------- Materials ----------
function planks(x,y,w,h,a='#9a6238',b='#6d3f24',s=17){box(x,y,w,h,vert(y,h,a,b));for(let i=y+s;i<y+h;i+=s)line(x,i,x+w,i,'#2a141255',1.6);for(let i=0;i<w*h/2600;i++){const u=x+rand(i*7+w)*w,v=y+4+floor(rand(i*11)*h/s)*s;line(u,v,u,v+s-5,'#2a141244',1.5)}}
function bricks(x,y,w,h,a='#8d94a8',b='#5a6078',bw=26,bh=15){box(x,y,w,h,vert(y,h,a,b));for(let j=0,v=y;v<y+h;v+=bh,j++){line(x,v,x+w,v,'#ffffff26',1.4);for(let u=x+(j%2?bw*.4:bw);u<x+w;u+=bw)line(u,v,u,v+bh,'#1a142a55',1.6)}for(let i=0;i<w*h/1100;i++){const j=floor(rand(i*5+w)*h/bh),u=x+floor(rand(i*3)*w/bw)*bw+(j%2?bw*.4:bw)-bw;if(u>x&&u+bw<x+w&&y+j*bh+bh<y+h)box(u+1,y+j*bh+1,bw-3,bh-2,i%2?'#ffffff1c':'#1a142a2c')}}
function log(x,y,w,r,col=['#c08a52','#8a5a34','#5a3622']){box(x,y-r,w,2*r,vert(y-r,2*r,...col),K,2.4,r*.6);for(let i=0;i<w/34;i++)line(x+10+i*34+8*rand(i),y-r*.3,x+26+i*34,y-r*.2,'#3a201688',1.5)}
function pole(x,y0,y1,r,col=['#e0c070','#b98f44','#7a5a2a'],bamboo=1){const h=y1-y0;box(x-r,y0,2*r,h,hor(x-r,2*r,...col),K,2.3,r*.5);if(bamboo)for(let v=y0+20;v<y1-6;v+=34){line(x-r,v,x+r,v,'#5a4018',2.4);line(x-r,v-2.4,x+r,v-2.4,'#fff0b066',1.3)}}
function beam2(x,y,u,v,w,col='#a8703e'){line(x,y,u,v,K,w+4.4);line(x,y,u,v,col,w);line(x,y-w*.22,u,v-w*.22,'#ffffff26',w*.22)}
function lash(x,y,r=8){for(let i=-1;i<2;i++)line(x-r,y+i*4+2,x+r,y+i*4-2,'#e8d8a8',2.6);dot(x,y,r+1,null,'#3a201655',1.5)}
function rivets(x0,x1,y,s=16){for(let x=x0;x<=x1;x+=s)dot(x,y,1.9,'#ffffff77',K,.8)}
function stripes(x,y,w,h,a='#ffcf3a',b='#2a2436'){box(x,y,w,h,a,K,2);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.7)poly([x+i,y+h,x+i+h*.85,y+h,x+i+h*1.7,y,x+i+h*.85,y],b);pop()}
function barrel(x,y,s=1,co='#a8672f'){push(x,y,0,s);blob([-13,0,-16,-15,-13,-30,13,-30,16,-15,13,0],hor(-16,32,'#d99a55',co,'#5a3018'),K,2.4,.4);line(-15,-9,15,-9,'#4a4358',3);line(-15,-22,15,-22,'#4a4358',3);pop()}
function sack(x,y,s=1,co='#cdb283'){push(x,y,0,s);blob([-14,0,-17,-12,-9,-23,9,-23,17,-12,14,0],co,K,2.2,.6);curve([-6,-22,0,-27,6,-22],K,2);line(-7,-10,6,-8,'#7a5a3a88',1.6);pop()}
function window2(x,y,w,h){const p=power(x,y);box(x-4,y-4,w+8,h+8,'#5a3626',K,2.4,3);box(x,y,w,h,vert(y,h,'#6fb0d8','#d9ecf4'),K,2);poly([x+3,y+h-3,x+w*.5,y+3,x+w*.75,y+3,x+w*.28,y+h-3],'#ffffff55');line(x+w/2,y,x+w/2,y+h,'#5a3626',3.4);line(x,y+h/2,x+w,y+h/2,'#5a3626',3.4)}
function hangLamp(x,y,l=16){line(x,y,x,y+l,K,2.4);poly([x-13,y+l+9,x+13,y+l+9,x+6,y+l,x-6,y+l],'#e8842a',K,2.2);dot(x,y+l+10,4.4,'#fff3c0',K,1.4)}
function gear2(x,y,r,a,col='#c9a03e',n=9){push(x,y,a);c.beginPath();for(let i=0;i<n*4;i++){const q=i*TAU/(n*4),z=i%4<2?r:r*.8;c.lineTo(z*cos(q),z*sin(q))}c.closePath();paint(col,K,2.6);dot(0,0,r*.5,'#8a93a8',K,2);dot(0,0,r*.16,K);pop()}
// a country's own flag, waving
function flagOf(n,x,y,w,o={}){const im=flags[n],m=7,h=w*.68;push(x,y);if(o.pole)line(0,4,0,-(o.pole),K,4.4),line(0,4,0,-o.pole,'#e0d0a8',2.2);const Y0=o.pole?-o.pole+1:0,d=o.d??1;c.scale(d,1)
 const P=i=>2.6*sin(T*5+(o.sd??0)-i*.8)*(i/m)*(w/34);c.beginPath();c.moveTo(0,Y0);for(let i=1;i<=m;i++)c.lineTo(i*w/m,Y0+P(i));for(let i=m;i>=0;i--)c.lineTo(i*w/m,Y0+h+P(i));c.closePath();paint('#fff',K,Math.max(1.8,w*.07));for(let i=0;i<m;i++){c.save();c.transform(1,(P(i+1)-P(i))/(w/m),0,1,0,0);const x0=i*w/m;c.drawImage(im,i*im.width/m,0,im.width/m,im.height,x0-.3,Y0+P(i)-x0*(P(i+1)-P(i))/(w/m),w/m+.6,h);c.restore()}pop()}
function flagLine(x0,y0,x1,y1,sag,list,w=26){wire(x0,y0,x1,y1,sag*2,K,2.6);const n=list.length;list.forEach((k,i)=>{const u=(i+.5)/n,x=mix(x0,x1,u),y=mix(y0,y1,u)+4*sag*u*(1-u);push(x,y,.08*sin(T*3+i));box(-w/2-1.4,-1,w+2.8,w*.68+2.8,K);c.drawImage(flags[k],-w/2,.4,w,w*.68);pop()})}
// ---------- Rooms ----------
const FLOORCO=['#b87c46','#74461f']
const shelf=(x,y,w,co='#8a5228')=>box(x,y,w,7,co,K,2)
const ROOM={
 gate(w){bricks(0,-RH,w,RH,'#9aa0b0','#5d6478');box(w/2-42,-94,84,94,'#3a2620',K,3,20);planks(w/2-36,-88,72,88,'#a8703e','#6d4024');box(w/2-36,-88,72,88,null,K,2.4,14);for(const y of [-70,-30]){box(w/2-40,y,80,8,'#5d6478',K,2);rivets(w/2-34,w/2+36,y+4)}dot(w/2+22,-46,4,gold,K,1.6);for(let j=0;j<2;j++)for(let i=0;i<2-j;i++)crate(34+i*34+j*17,-7-j*29,32);for(let i=0;i<3;i++)sack(w-28-i*24,-7,.95);sack(w-40,-28,.9);sack(w-64,-27,.9);box(18,-118,50,26,'#33425f',K,2.4,3);label('GATE',43,-105,16,'#ffd97a',null,0);box(w-74,-120,56,40,'#6fb0d8',K,3,3);for(let i=1;i<4;i++)line(w-74+i*14,-120,w-74+i*14,-80,K,3)},
 armory(w){planks(0,-RH,w,RH,'#7a8a6a','#4a5a48');box(12,-118,116,70,'#3a4438',K,2.4,3);for(let i=0;i<5;i++){const x=26+i*22;box(x-3,-112,6,54,'#8a5228',K,1.7,2);box(x-2,-116,4,32,'#8b97b0',K,1.6,1)}box(12,-42,116,9,'#c98a4e',K,2.2);box(20,-33,8,26,'#8a5228',K,2);box(112,-33,8,26,'#8a5228',K,2);for(let i=0;i<4;i++)box(36+i*18,-56,13,14,'#5a7a44',K,1.7,2);dot(186,-76,34,'#f4e6c8',K,3);for(const [r,q] of [[25,'#e8323c'],[17,'#f4e6c8'],[9,'#e8323c']])dot(186,-76,r,q);line(186,-76,204,-92,K,3);for(let i=0;i<3;i++){box(228+i*20,-34,16,27,'#6d7a92',K,2,2);poly([228+i*20,-34,244+i*20,-34,236+i*20,-46],gold,K,1.8)}box(232,-116,50,46,'#4a5a48',K,2.2,3);label('AMMO',257,-93,15,'#ffd97a',null,0)},
 shop(w){planks(0,-RH,w,RH,'#b07a48','#75492c');window2(196,-114,72,44);box(16,-118,112,48,'#7d4a29',K,2.4,3);for(const [x,h,k] of [[28,30,0],[48,34,1],[68,26,2],[88,32,0],[110,28,1]]){line(x,-110,x,-110+h,'#e0b070',4);if(k===0)box(x-8,-113,16,8,'#a9b6cc',K,1.8,1);else if(k===1)dot(x,-110,6,'#a9b6cc',K,1.8);else poly([x-7,-114,x+7,-110,x+5,-100,x-5,-100],'#a9b6cc',K,1.8)}box(150,-42,130,10,'#c98a4e',K,2.6,2);for(const x of [160,262])box(x-5,-32,10,26,'#8a5228',K,2.2);for(let j=0;j<3;j++)log(18,-14-j*15,96-j*14,7)},
 kitchen(w){bricks(0,-RH,w,RH,'#c98a5e','#8a5542',22,12);box(24,-22,86,15,'#4a4358',K,2.6,3);shelf(136,-108,150);shelf(200,-74,86);for(let i=0;i<7;i++)box(140+i*20,-122,12,14,['#e8323c','#fff3d8','#5aa84a','#ffb52e'][i%4],K,1.6,2);for(let i=0;i<4;i++)dot(212+i*20,-82,8,['#e8323c','#ffb52e','#5aa84a','#e8323c'][i],K,1.8);box(150,-42,136,9,'#f2ead8',K,2.2,2);box(156,-33,124,26,'#a9713f',K,2.2);for(let i=0;i<3;i++)dot(180+i*38,-20,3,gold,K,1);for(let i=0;i<9;i++)poly([120+4*(i%2),-104+i*8,127+4*(i%2),-102+i*8,122+4*(i%2),-94+i*8],'#e8323c',K,1.2);box(54,-RH,26,46,'#5d6a86',K,2.4)},
 radio(w){planks(0,-RH,w,RH,'#4f6a94','#2f4468');box(14,-124,150,78,'#173a56',K,3,3);poly([30,-60,52,-98,74,-78,100,-112,130,-84,150,-62],'#3f8a6a','#0d2438',1.6);curve([88,-60,92,-84,84,-104],'#4ab8ff',4);dot(56,-74,4,'#e8323c',K,1.4);dot(118,-76,4,gold,K,1.4);box(14,-38,150,8,'#c98a4e',K,2.2);for(const x of [26,150])box(x-4,-30,8,24,'#8a5228',K,2);box(186,-104,98,97,'#3d4a66',K,3,4);box(196,-96,44,34,'#0d2030',K,2.4,3);box(248,-96,28,14,'#0d2030',K,2,2);for(let i=0;i<5;i++)dot(202+i*17,-48,5,'#e8e2d0',K,1.6);for(let i=0;i<3;i++)box(196+i*28,-32,22,16,'#2a3550',K,1.8,2);box(38,-60,42,22,'#8a3a3a',K,2.2,3)},
 battery(w){planks(0,-RH,w,RH,'#8a4a58','#532a40');box(12,-120,120,60,'#3a2030',K,2.4,3);for(let i=0;i<6;i++){const x=26+i*18,q=['#e8323c','#ffb52e','#4ab8ff','#5ad07a','#e87ad0','#ffe27a'][i];box(x-5,-104,10,34,q,K,1.8,2);poly([x-7,-104,x+7,-104,x,-117],'#fff',K,1.6);line(x,-70,x,-60,'#e0b070',2)}box(150,-90,60,83,'#5d6a86',K,3,5);box(222,-90,60,83,'#5d6a86',K,3,5);for(const x of [180,252]){for(let i=0;i<4;i++)box(x-16,-80+i*12,32,8,'#d2742c',K,1.7,4);dot(x,-98,10,'#d98a4e',K,2.4)}for(let i=0;i<3;i++)crate(34+i*34,-7,30,'#d9622e')},
 dock(w){planks(0,-RH,w,RH,'#6a86a8','#3d5474');for(let j=0;j<2;j++)for(let i=0;i<3-j;i++)crate(30+i*33+j*16,-7-j*28,31,'#d2a05a');for(let i=0;i<3;i++){const x=150+i*28;line(x,-RH,x,-98,'#e8d8a8',3);for(let j=0;j<3;j++)dot(x,-84+j*3,12,null,j?'#d9a55a':K,j?3:7)}window2(18,-114,54,36);box(150,-38,76,31,'#8a5228',K,2.4,3);dot(188,-23,8,'#c9a03e',K,2)},
 bunk(w){bunkArt(w,'#4a7ab0')},bunk2(w){bunkArt(w,'#3f9a7a')},
 cellar(w){bricks(0,-RH,w,RH,'#8a7a90','#554a62',24,14);for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){const x=34+i*46+j*23,y=-26-j*36;dot(x,y,20,'#a8672f',K,3);dot(x,y,14,null,'#5a3018',2);line(x-15,y,x+15,y,'#5a301888',2);dot(x,y+8,2.6,gold,K,1)}box(200,-RH,28,RH-6,'#5a4a6a',K,2.4);poly([196,-40,236,-28,236,-20,196,-32],'#c98a4e',K,2)},
 pump(w){box(0,-RH,w,RH,vert(-RH,RH,'#5a9aa8','#2f5a70'));for(let i=0;i<5;i++)line(i*48+24,-RH,i*48+24,-7,'#ffffff18',2);box(18,-60,92,53,'#e8842a',K,3,5);box(30,-50,40,20,'#1a2740',K,2,3);for(const [x,y,u,v] of [[110,-40,150,-40],[150,-40,150,-RH],[176,-7,176,-RH],[206,-7,206,-RH]]){line(x,y,u,v,K,17);line(x,y,u,v,'#8fd0e0',12);line(x-2,y-2,u-2,v-2,'#ffffff66',3)}for(const y of [-100,-40])for(const x of [176,206])box(x-11,y,22,8,'#e8f4f8',K,2,2)},
 tank(w){box(0,-RH,w,RH,vert(-RH,RH,'#7aa0b8','#3f6480'));box(22,-122,150,108,'#24405a',K,4,12);box(182,-112,44,98,'#e8842a',K,3,5);for(let i=0;i<3;i++)dot(204,-94+i*28,10,'#f4f0e0',K,2)},
 garage(w){bricks(0,-RH,w,RH,'#7f9a7a','#4d6650',24,14);box(14,-118,84,44,'#33452f',K,2.4,3);for(let i=0;i<5;i++){const x=26+i*15;line(x,-110,x,-86,'#cfd8ea',4);dot(x,-109,4,'#cfd8ea',K,1.4)}for(let i=0;i<3;i++){dot(206,-18-i*22,16,'#2c2744',K,3,10);dot(206,-18-i*22,6,'#8b97b0',K,1.6,4)}box(16,-42,100,9,'#c98a4e',K,2.4);box(24,-33,84,26,'#d9423a',K,2.4,2);for(let i=0;i<3;i++)box(32+i*25,-28,19,8,'#a5282e',K,1.4);stripes(120,-RH+6,104,10)},
 clinic(w){box(0,-RH,w,RH,vert(-RH,RH,'#d6ecec','#8fb8c4'));for(let i=0;i<9;i++)line(i*30,-RH,i*30,-7,'#ffffff55',2);for(const x of [14,126]){box(x,-30,92,10,'#fff',K,2.2,3);box(x,-39,24,12,'#e6f0fa',K,1.8,4);box(x+26,-37,64,14,x<50?'#4ab0a0':'#e8705a',K,2,4);for(const q of [x+4,x+86])line(q,-20,q,-7,K,4)}box(100,-122,40,40,'#fff',K,2.6,5);box(115,-116,10,28,'#e8323c');box(106,-107,28,10,'#e8323c');shelf(16,-88,60);for(let i=0;i<4;i++)box(20+i*14,-100,9,12,['#4ab0a0','#e8323c','#ffb52e'][i%3],K,1.5,2)},
 lift(w){planks(0,-RH,w,RH,'#a8844a','#6a4c2e');box(120,-40,104,33,'#5d6a86',K,3,4);box(24,-112,64,40,'#3a2a24',K,2.4,3);label('UP',42,-92,17,'#5ad07a',null,0);label('DOWN',68,-92,12,'#ff8a5a',null,0);stripes(8,-18,86,11)},
 green(w){box(0,-RH,w,RH,vert(-RH,RH,'#a8d8c0','#5a9a78'));for(let i=0;i<5;i++)line(i*56+10,-RH,i*56+10,-40,'#ffffff77',3);for(const y of [-66,-20])box(8,y,w-16,13,'#8a5228',K,2.4,2);for(let j=0;j<2;j++)for(let i=0;i<8;i++){const x=22+i*28,y=-66+j*46;blob([x-9,y,x-12,y-14,x,y-24-8*rand(i+j),x+12,y-14,x+9,y],i%2?'#4a9a4a':'#6ac050',K,1.8);if(i%3!==1)dot(x+3,y-12,4.4,['#e8323c','#ffb52e','#ff7ad0'][(i+j)%3],K,1.3)}}
}
function bunkArt(w,co){planks(0,-RH,w,RH,'#9a7a58','#604834');for(const [x,y] of [[12,-30],[12,-84],[130,-30],[130,-84]]){box(x,y,96,8,'#8a5228',K,2.2);box(x+2,y-9,24,10,'#f4f0e0',K,1.8,4);box(x+26,y-10,66,11,x<50?co:'#d9622e',K,1.9,4)}for(const x of [12,104,130,222])line(x,-100,x,-7,K,7),line(x,-100,x,-7,'#a8703e',4)}
function flame(x,y,w,h,sd=0){lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}}
const ROOMLIVE={
 gate(){hangLamp(108,-RH,14)},
 armory(w){hangLamp(150,-RH,12);if((T*.7)%1<.5)sparkle(258,-46,(T*2.8)%1*.5,4)},
 shop(w){hangLamp(150,-RH,12);spr('esaw',214,-46,46,0,T*14);box(188,-42,52,10,'#c98a4e',K,2.2);for(let i=0;i<4;i++){const e=(T*2.4+i/4)%1;dot(222+34*e,-46-22*sin(e*PI),2.2,'#ffd9a0')}},
 kitchen(w){flame(67,-22,60,22);blob([26,-66,30,-34,46,-24,88,-24,104,-34,108,-66],vert(-66,44,'#7d88a4','#3d4660'),K,3.2,.3);dot(67,-66,43,'#8b97b0',K,3,9);dot(67,-66,37,'#ff7a2a',K,2,6.4);for(let i=0;i<4;i++){const e=(T*1.1+i/4)%1;dot(42+i*17,-67,3+4*e,'#ffb46a','#c94a1a',1.3,1.6+2*e);puff(50+i*12+5*sin(T*2+i),-74-52*e,15+26*e,i,.4*(1-e))}},
 radio(w){hangLamp(230,-RH,6);for(let i=0;i<10;i++)line(200+i*4,-79,200+i*4,-79-14*abs(sin(T*7+i*1.7)),'#5affa0',2.4);for(let i=0;i<6;i++)dot(254+(i%3)*8,-92+floor(i/3)*7,2.2,sin(T*4+i*2)>0?'#ffd24a':'#ff5a4a');const a=T*1.6;line(218,-79,218+18*cos(a),-79+13*sin(a),'#5affa077',2)},
 battery(w){for(const x of [180,252])lite(x,-98,30,'#6fd4ff',.5+.4*sin(T*9+x));if(rand(floor(F/5))>.45)lightning(180,-98,252,-98,'#8fe4ff',.6,3,1)},
 dock(w){hangLamp(112,-RH,10);push(188,-60);gear2(0,0,15,T*.8);pop()},
 bunk(w){lantern(118,-104,.8,power(960,-200))},bunk2(w){lantern(118,-104,.8)},cellar(w){lantern(100,-RH+30,.8,power(960,-300))},
 pump(w){const q=sin(T*6);box(78,-92+9*q,14,34,'#cfd8ea',K,2);box(68,-98+9*q,34,10,'#8b97b0',K,2.4,3);line(50,-40,50+13*cos(T*3),-40+8*sin(T*3),'#ff5a4a',2.6)},
 tank(w){const y=-96;clip(27,-117,140,98);box(27,y,140,90,vert(y,90,'#7fe0ff','#2a86c4'));blob([20,y+2,50,y-4+3*sin(T*2),90,y+3*sin(T*2+2),130,y-3+3*sin(T*2+4),175,y+2,175,y+14,20,y+14],'#bff2ff');for(let i=0;i<7;i++){const e=(T*.5+i/7)%1;dot(44+i*17,-18-70*e,2.4+2*rand(i),'#ffffff99')}pop();for(let i=0;i<3;i++)line(204,-94+i*28,204+8*cos(T+i),-94+i*28-8*abs(sin(T*1.3+i)),'#e8323c',2)},
 garage(){hangLamp(112,-RH+16,10)},clinic(){hangLamp(70,-RH,6)},
 lift(w){const a=liftA*.05;gear2(148,-64,24,a);gear2(192,-60,18,-a*1.33,'#d98a4e');line(148,-88,148,-RH,'#e8d8a8',3)},
 green(){for(let i=0;i<3;i++){const e=(T*.8+i/3)%1;for(let j=0;j<3;j++)line(50+i*70+j*8,-122+40*e,50+i*70+j*8,-114+40*e,'#d9f7ff',1.8)}}
}
let liftA=0,o_alarm=0
const roomPic=r=>{const w=TW[r[0]].w;return layer('room_'+r[2],w,RH,()=>{c.translate(0,RH);ROOM[r[2]](w);box(0,-7,w,7,vert(-7,7,...FLOORCO),K,1.6);const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#140a2470');g.addColorStop(.34,'#140a2400');box(0,-RH,w,RH,g)},2.1)}
// new rooms are hoisted in from above on a rope; the ground floors rise out of the scaffold
function slide(r,s){if(s>=1)return[0,0,0];const e=1-s;return r[2]==='gate'||r[1]===0?[0,RH*e*.0,0]:[0,-560*e*e,.05*sin(e*9)*e]}
const twOf=t=>twist[t]||{}
function pushTower(t){const q=twOf(t),X=TW[t].x;push(X+(q.dx??0)+(q.px??0),(q.dy??0));c.rotate(q.rot??0);c.translate(-(q.px??0),0)}
// The same lean for a person standing on that tower
function onTower(x,y){for(const t of ['A','B','C']){const q=twist[t];if(!q||abs(x-TW[t].x)>TW[t].w/2+90||y>-6)continue;const p=q.px??0,u=x-TW[t].x-p,a=q.rot??0;return[TW[t].x+(q.dx??0)+p+u*cos(a)-y*sin(a),(q.dy??0)+u*sin(a)+y*cos(a),a]}return[x,y,0]}
function roomAt(r){ // drawn with x=0 at the middle of its tower
 const w=TW[r[0]].w,s=S1(r),y=-r[1]*RH,g=lost[r[0]+r[1]]??0;if(s<=0)return
 const [sx,sy,sr]=slide(r,s),low=r[1]===0&&g>0,B=r[0]==='B';push(sx+(g&&!low?(B?-(320+20*r[1]):r[1]%2?90:-60)*g:0),sy+(g&&!low?(r[1]*RH+420)*g*g:low?-(twOf(r[0]).dy||0):0),sr+(g&&!low?(B?-1.1:.7*(r[1]%2?1:-1))*g:0));if(low)c.scale(1+.1*g,1-.97*g);if(g)alpha(1-E(.75,1,g))
 c.beginPath();if(r[1]===0&&s<1)c.rect(-w/2-20,y-RH*s,w+40,RH*s+10);else c.rect(-w/2-20,y-RH-10,w+40,RH+20);c.clip()
 push(-w/2,y);c.save();c.beginPath();c.rect(0,-RH,w,RH);c.clip();c.drawImage(roomPic(r),0,-RH,w,RH);ROOMLIVE[r[2]]?.(w);const b=burnt[r[2]]??0;if(b>0){box(0,-RH,w,RH,`rgba(20,8,14,${.75*b})`)}c.restore()
 const p=power(TW[r[0]].x,y-RH/2);if(p<.98){push();alpha(.68*(1-p));box(0,-RH,w,RH,'#070a24');pop()}else lite(w/2,-RH*.6,w*.6,'#ffc06a',.16,RH*.8)
 pop();frameOf(r);pop()}
const TINTS={A:['#c98a4e','#8a5530','#d9422e'],B:['#8fa6c4','#566a8e','#3c7fd0'],C:['#9ab87a','#5d7a4e','#2f9a5a']}
function frameOf(r){ // posts and floors around one room
 const t=r[0],w=TW[t].w,y=-r[1]*RH,late=L>=10||t==='C'||t==='B'&&L>=13,co=TINTS[t]
 for(const d of [-1,1]){const x=d*w/2;if(late){box(x-9,y-RH,18,RH,hor(x-9,18,'#eef2fa',co[0],co[1]),K,2.8);for(let v=y-RH+14;v<y-6;v+=26)dot(x,v,2.3,'#3a3a55')}else{pole(x,y-RH,y,9,[co[0],co[1],'#4a2a1c'],0);for(let v=y-RH+20;v<y-10;v+=30)line(x-5,v,x+4,v+8,'#2a141255',1.8)}
  if(L>=4&&r[1]>0){poly([x-13,y-14,x+13,y-14,x+13,y+12,x-13,y+12],late?co[2]:'#6d7a92',K,2.4);rivets(x-7,x+8,y-6,14);rivets(x-7,x+8,y+5,14)}}
 const s=(yy)=>{if(late){box(-w/2-12,yy-6,w+24,12,vert(yy-6,12,'#f2f6fc',co[0],co[1]),K,2.8,2);box(-w/2-8,yy-2,w+16,4,co[2])}else{log(-w/2-16,yy,w+32,7,[co[0],co[1],'#5a3622'])}}
 s(y);s(y-RH)
}
function stilts(h,w,o={}){ // bamboo legs with crossed braces
 const B=['#e8c878','#c09a4c','#7f5f2c'];for(const d of [-1,1]){pole(d*(w*.32),-h,6,6,['#c0a060','#94743a','#5f4622'])}
 for(let v=0;v<h-30;v+=h/2){beam2(-w*.5,-v-8,w*.5,-v-h/2+14,8,'#b98f4c');beam2(w*.5,-v-8,-w*.5,-v-h/2+14,8,'#a07a3c')}
 for(const d of [-1,1]){const x=d*w*.5;pole(x,-h-4,12,9.5,B);for(const v of [h*.02+12,h/2+4,h-16])lash(x,-v,11);blob([x-22,14,x-16,-4,x,-8,x+16,-4,x+22,14],'#8d8b96',K,2.6)}
}
function ladder(x,y0,y1,o={}){const w=o.w??11;for(const [q,z] of [[K,6.4],['#d9a55a',3.4]]){line(x-w,y0,x-w,y1,q,z);line(x+w,y0,x+w,y1,q,z)}for(let v=min(y0,y1)+8;v<max(y0,y1);v+=14){line(x-w,v,x+w,v,K,5);line(x-w,v,x+w,v,'#e8c278',2.6)}}
// The first bamboo hut. It is carried up to the very top each time the tower grows.
function hut(y,o={}){
 const w=196,D=o.deck??336;push(0,y)
 for(const d of [-1,1])beam2(d*D*.32,8,d*150,46,8,'#b98f4c')
 // back wall, room inside
 for(let i=0;i<16;i++)box(-w/2+i*w/16,-104,w/16,98,hor(-w/2+i*w/16,w/16,'#c9a85a','#8a6a34'),'#3a281688',1.4);box(-w/2,-104,w,98,'#1a0e2438');box(-34,-90,68,46,vert(-90,46,...SKY[pal].s.slice(1)),K,3,3);line(0,-90,0,-44,'#8a6a34',4)
 lantern(-66,-62,1.05,o.dark?0:1);for(let i=0;i<3;i++)dot(74,-44-i*9,6,null,i%2?'#d9a55a':K,3)
 log(-D/2,0,D,8,['#e0c070','#b98f44','#7a5a2a']);for(let i=0;i<14;i++)line(-D/2+8+i*24.6,-7,-D/2+8+i*24.6,7,'#5a4018aa',2)
 pop()}
function hutFront(y,o={}){
 const w=196,D=o.deck??336;push(0,y)
 for(const x of [-w/2,w/2])pole(x,-112,-2,7)
 // thatched cone roof
 const rh=88;push(o.fly?.[0]??0,-104+(o.fly?.[1]??0),(o.roof??0)+(o.fly?.[2]??0));poly([-150,8,-142,-6,-14,-rh,14,-rh,142,-6,150,8],vert(-rh,rh+10,'#f0cf7a','#c99440','#8a5a28'),K,4);for(let j=0;j<4;j++){const v=-6-j*20,q=142*(1-(j*20)/(rh+4));const p=[];for(let i=0;i<=14;i++)p.push(mix(-q,q,i/14),v+(i%2?5:-2));curve(p,'#6d431c88',3)}for(let i=0;i<22;i++){const u=-140+i*13.4;poly([u,2,u+8,2,u+3,13+4*rand(i)],'#a8762e',K,1.4)}for(let i=0;i<18;i++){const a=rand(i*3)*2-1,q=rand(i*7);line(a*130*q,-rh+rh*q,a*130*(q+.14),-rh+rh*(q+.16),'#fff0b055',2)}
 poly([-17,-rh+6,17,-rh+6,8,-rh-13,-8,-rh-13],'#b8803a',K,3);pop()
 // rail
 for(const d of [-1,1]){for(let i=0;i<3;i++)pole(d*(w/2+18+i*((D-w)/2-20)/2),-34,-4,3.6);const a=d*(w/2+4),b=d*(D/2-2);line(a,-32,b,-32,K,9);line(a,-32,b,-32,'#d9b45a',5.4)}
 if(o.flag!==0){if(o.fly)flagOf('vn',-w/2+2,-112,46,{pole:62});else flagOf('vn',0,-190,46,{pole:58})}
 pop()}
const topOf=t=>{let m=0;for(const r of PLAN)if(r[0]===t&&alive(r)&&!(lost[t+r[1]]>0)){const s=S1(r);if(s>0)m=max(m,r[1]+(r[1]===0?s:E(0,1,s)))}return m}
const hutH=()=>max(2,topOf('A')) // in floors
const hutY=()=>-hutH()*RH-(L<3?0:2)
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
function pointRoof(w,y,co,h=92,o={}){ // slate cone for tower B
 poly([-w/2-24,y+2,-8,y-h,8,y-h,w/2+24,y+2],vert(y-h,h,co[0],co[1]),K,4);for(let j=1;j<5;j++){const v=y-h+j*h/5,q=(w/2+22)*(j/5);const p=[];for(let i=0;i<=10;i++)p.push(mix(-q,q,i/10),v+(i%2?4:-2));curve(p,'#1a142a55',2.4)}poly([-w/2-24,y+2,-w/2-24,y+11,w/2+24,y+11,w/2+24,y+2],co[2],K,3)}
function rail2(x0,x1,y,co='#6d7a92'){for(let x=x0;x<=x1+.1;x+=(x1-x0)/max(2,round((x1-x0)/40)))line(x,y,x,y-30,K,6),line(x,y,x,y-30,co,3);for(const v of [-30,-15]){line(x0,y+v,x1,y+v,K,6);line(x0,y+v,x1,y+v,co,3)}}
const tw_o={} // per level switches for the outside parts
function structure(o={}){
 for(const t of ['C','B','A']){
  const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>0),w=TW[t].w;if(t==='A'||R.length||t==='B'&&L>=9&&L<13){pushTower(t)
   if(t==='A'&&L<4){const h=2*RH;push();if(R.length){c.beginPath();c.rect(-400,-900,800,900-RH*(R.find(r=>r[1]===0)?S1(R.find(r=>r[1]===0)):0)-RH*(R.find(r=>r[1]===1)&&S1(R.find(r=>r[1]===1))>=1?1:0));c.clip()}stilts(h,w*.86);if((lv0().lad?.(T)??0)<h-30)ladder(0,-2-(lv0().lad?.(T)??0),-h);pop()}
   if(t==='B'&&L>=9&&L<13){push(0,-(twOf('B').dy||0));ruin(o);pop()}
   for(const r of R.sort((a,b)=>a[1]-b[1]))roomAt(r)
   if(t==='A')hut(hutY(),{dark:power(0,hutY())<.2,...(o.hut||{})})
   pop()}}
}
function ruin(o){ // what is left of tower B: legs and one torn floor
 const w=240;for(const d of [-1,1]){push(d*w/2,8,d*.03);pole(0,-RH*(d<0?1.9:1.15),0,10,['#7d8aa4','#4d5a78','#2c3350'],0);pop();blob([d*w/2-26,14,d*w/2-18,-8,d*w/2,-14,d*w/2+18,-8,d*w/2+26,14],'#5a5a68',K,2.6)}
 beam2(-w/2,-20,w/2,-RH+10,9,'#5a6886');push(-w/2,-RH,.13);log(0,0,150,7,['#7d8aa4','#4d5a78','#2c3350']);pop();for(let i=0;i<9;i++){push(-100+i*25,-4-(i%3)*6,(rand(i)-.5)*1.6);box(-22,-5,44,10,['#6a5040','#4d5a78','#8a6a4a'][i%3],K,2,2);pop()}spr('rubble',20,-20,150,0,0,1)
}
function structureFront(o={}){
 for(const t of ['C','B']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)),w=TW[t].w;if(!R.length)continue;pushTower(t)
  const f=topOf(t),y=-f*RH-4,all=PLAN.filter(r=>r[0]===t&&alive(r)).every(r=>S1(r)>=1);if(t==='B'){if(all||L<9||L>=13){if(!lv0().noroof?.(T))for(const x of [-w/2,w/2]){pole(x,y-74,y,7,['#c4d0e4','#7d8fb0','#3f4c70'],0)}rail2(-w/2-4,w/2+4,y,'#8fa6c4');if(!lv0().noroof?.(T))pointRoof(w,y-70,L>=13?['#6fd0b0','#2f8a78','#ffcf3a']:['#6f8fd0','#3a5296','#c9d6ee']);if(!lv0().noroof?.(T))flagOf(L>=13?'pl':'br',0,y-158,40,{pole:46,sd:2})}}
  else{rail2(-w/2-4,w/2+4,y,'#7dbf6a');box(-w/2-14,y-6,w+28,12,vert(y-6,12,'#f2f6fc','#9ab87a','#5d7a4e'),K,2.8,2);flagOf('ca',-w/2+8,y-20,40,{pole:64,sd:4})}pop()}
 pushTower('A');if(L>=4||L===3&&S1(find('armory'))>=1)aLadders();hutFront(hutY(),o.hut||{});pop()
}
function aLadders(){}
function innerLadders(){for(const t of ['A','B','C']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)).map(r=>r[1]);if(!R.length)continue;pushTower(t);for(const f of R)ladder(TW[t].ld,-f*RH-6,-(f+1)*RH-10,{w:10});pop()}}
// A ledge for a gun on the outside wall
function ledge(x,y,d,co='#a8703e'){beam2(x-d*46,y+34,x+d*20,y+4,7,co);box(x-46,y,92,9,vert(y,9,'#e0b070','#8a5228'),K,2.6,2)}
// Hanging bridge. br: 0 whole … 1 broken; sway in px
function bridge(b,o={}){
 const {x0,x1}=b,y=-b.f*RH-2,n=26,sw=(o.sway??3)*sin(T*1.7),steel=b.id!=='AB',P=u=>[mix(x0,x1,u),y+sagAt(b,u)*(1+.12*sin(T*1.1))+sw*sin(u*PI)*sin(u*9+T*2)*.5+(o.dip?o.dip[1]*exp(-(((u-o.dip[0])*7)**2)):0)]
 const ex=o.extend??1;if(ex<=0)return
 const top=(u,k)=>{const [x,v]=P(u);return[x,v-44+k]}
 for(const k of [0]){c.beginPath();for(let i=0;i<=n*ex;i++){const [x,v]=top(i/n,k);i?c.lineTo(x,v):c.moveTo(x,v)}paint(null,K,7);c.beginPath();for(let i=0;i<=n*ex;i++){const [x,v]=top(i/n,k);i?c.lineTo(x,v):c.moveTo(x,v)}paint(null,steel?'#cfd8ea':'#d9b06a',3.6)}
 for(let i=0;i<=n*ex;i++){const [x,v]=P(i/n);if(i%2===0){line(x,v,x,v-44,K,4);line(x,v,x,v-44,steel?'#cfd8ea':'#d9b06a',2)}}
 for(let i=0;i<n*ex;i++){const [x,v]=P(i/n),[u,q]=P((i+1)/n),w=abs(u-x)*(b.x1<b.x0?-1:1),a=atan2(q-v,u-x);push(x,v,w<0?a+PI:a);if(steel){box(w<0?-abs(u-x):0,-1,abs(u-x)+1,11,vert(-1,11,'#eef2fa','#8fa6c4'),K,2.4);if(i%2)box((w<0?-abs(u-x):0)+4,2.5,abs(u-x)-7,4,'#ffcf3a')}else{box(1,-2,abs(u-x)-3,10,i%3?'#c98a4e':'#a96d38',K,2.2,2)}pop()}
}
const bridgeY=(b,x)=>{const u=sat((x-b.x0)/(b.x1-b.x0));return -b.f*RH-7+sagAt(b,u)}
// Hoisting rope and hook for the rooms that arrive
function deliveries(lv){for(const k in lv.build||{}){const r=find(k);if(!r)continue;const t=T-lv.build[k];if(t<0||t>1.9)continue;const s=S1(r),w=TW[r[0]].w,X=TW[r[0]].x,y=-(r[1]+1)*RH;if(r[1]>0&&s<1){const o=slide(r,s);for(const d of [-1,1])line(X+d*w*.45,y+o[1],X,y+o[1]-120,K,5),line(X+d*w*.45,y+o[1],X,y+o[1]-120,'#d9b06a',2.6);line(X,y+o[1]-120,X,y-2200,K,6);line(X,y+o[1]-120,X,y-2200,'#d9b06a',3);dot(X,y+o[1]-120,9,gold,K,3)}
  if(r[1]===0&&s<1)for(let i=0;i<8;i++)puff(X+(rand(i*3+floor(t*9))-.5)*w*1.1,-RH*s-10,40,i,.6);if(s>=1&&t<1.7){const q=t-.9;for(let i=0;i<14;i++){const u=X+(i%2?1:-1)*(w/2+90*rand(i)*(1-exp(-4*q)));puff(u,-r[1]*RH-10-24*rand(i+3)*q,34+60*q,i,.7*(1-q/.8))}sparkle(X,-(r[1]+.5)*RH,q*.7,16,'#ffe08a',3)}}}
// ---------- Parts that hang on the outside ----------
function collar(y,w,k=1){for(const d of [-1,1])for(let i=0;i<5;i++){push(d*(w/2),y+i*9-18,0,d,1);const l=(46+8*(i%2))*k;poly([0,-6,l,6+i*3,0,6],grad(0,0,l,0,'#c9a85a','#f4e0a0'),K,2.2);pop()}box(-w/2-10,y-22,w+20,13,'#b98f4c',K,2.6,3);for(let i=0;i<w/30;i++)lash(-w/2+8+i*30,y-15,5)}
function swingLog(x,y,l,a,o={}){push(x,y,a);for(const d of [-1,1]){line(d*10,0,d*62,l-10,K,6);line(d*10,0,d*62,l-10,'#d9b06a',3)}push(0,l,-a*.0);log(-120,0,240,24);for(const u of [-86,0,86])box(u-8,-26,16,52,'#6d7a92',K,2.6,2);poly([-120,-25,-152,0,-120,25],'#8b97b0',K,3);poly([120,-25,152,0,120,25],'#8b97b0',K,3);pop();pop()}
function crane(x,y,d,o={}){const l=o.l??190;box(x-9,y-96,18,96,'#6d7a92',K,3);beam2(x,y-90,x+d*l,y-90,12,'#ffb52e');beam2(x,y-20,x+d*l*.55,y-86,6,'#e08a1e');dot(x+d*l,y-86,11,'#8b97b0',K,3);if(o.rope){line(x+d*l,y-76,x+d*l,y-76+o.rope,K,5);line(x+d*l,y-76,x+d*l,y-76+o.rope,'#e8d8a8',2.6)}}
function basket(x,y,crew=[],o={}){push(x,y,o.a??.05*sin(T*2+x*.01),1);c.translate(0,-98);c.scale(1.25,1.25);c.translate(0,98);for(const d of [-1,1])line(d*46,-28,0,-96,K,5),line(d*46,-28,0,-96,'#e8d8a8',2.6);dot(0,-98,9,'#8b97b0',K,2.6);crew.forEach((n,i)=>ball(n,(i-(crew.length-1)/2)*(crew.length>3?24:33),-17-3*abs(sin(T*7+i*2)),20,i%2?-1:1,{mood:o.mood??1}));blob([-52,-30,-46,2,46,2,52,-30],vert(-30,32,'#e0a868','#8a5228'),K,3.4,.2);for(let i=0;i<8;i++)line(-44+i*12,-28,-41+i*11.6,0,'#5a331877',2.4);line(-52,-30,52,-30,K,8);line(-52,-30,52,-30,'#e0b070',4.4);pop()}
function gallery(f,o={}){const w=TW.A.w,D=o.D??470,y=-f*RH,k=o.k??1;if(k<=0)return;const q=mix(w,D,E(0,1,k))/2;for(const d of [-1,1]){beam2(d*w*.5,y+64,d*(q-14),y+8,10,'#8a93a8');poly([d*w*.5,y-6,d*q,y-6,d*q,y+7,d*w*.5,y+7],vert(y-6,13,'#e0b070','#8a5228'),K,2.8);stripes(min(d*w*.5,d*q),y+1,q-w*.5,7);const a=d*(w*.5+6),b=d*(q-3);for(let x=a,i=0;i<4;i++,x=mix(a,b,i/3))line(x,y-6,x,y-34,K,6),line(x,y-6,x,y-34,'#ffcf5a',3);line(a,y-34,b,y-34,K,6.4);line(a,y-34,b,y-34,'#ffcf5a',3.4)}}
function antenna(x,y,h,on=1){beam2(x,y,x,y-h,6,'#cfd8ea');for(let i=1;i<5;i++)line(x-16+i*2,y-h*i/5,x+16-i*2,y-h*i/5,K,5),line(x-16+i*2,y-h*i/5,x+16-i*2,y-h*i/5,'#cfd8ea',2.4);const b=on&&sin(T*6)>0;dot(x,y-h,6,b?'#ff4a3a':'#8a2a2a',K,2);if(b)lite(x,y-h,46,'#ff4a3a',.8)}
function dish(x,y,s,a){push(x,y,a,s);line(0,0,0,30,K,10);line(0,0,0,30,'#cfd8ea',6);c.beginPath();c.ellipse(0,-6,13,38,-.7,0,TAU);paint(grad(-30,-40,50,70,'#ffffff','#a9b6cc'),K,3.4);line(2,-8,30,-30,K,5);dot(30,-30,6,'#ff5a4a',K,2);pop()}
function chimney(x,y,h){box(x-13,y-h,26,h,hor(x-13,26,'#c98a5e','#7a4a3a'),K,3);box(x-17,y-h-8,34,11,'#5d6a86',K,2.6,2);for(let i=0;i<6;i++){const e=(T*.4+i/6)%1;puff(x+60*e*wind*2+8*sin(e*7+i),y-h-16-110*e,18+46*e,i,.42*(1-e))}}
function liftShaft(h,q,crew){const x=-TW.A.w/2-40;for(const d of [-24,24]){box(x+d-4,-h,8,h,'#8fa6c4',K,2.4)}for(let v=-h+20;v<-10;v+=44){line(x-22,v,x+22,v+34,K,5);line(x-22,v,x+22,v+34,'#cfd8ea',2.6)}const y=mix(0,-h+RH*.6,q);line(x,y-66,x,-h-20,'#e8d8a8',3);box(x-27,y-66,54,66,'#ffcf3a55',K,3.4,3);box(x-27,y-8,54,10,'#e8842a',K,3,2);if(crew)crew.forEach((n,i)=>typeof n==='string'?ball(n,x+(i-.5)*18*(crew.length>1?1:0),y-8,16,1,{}):0);box(x-30,y-72,60,9,'#e8842a',K,3,3);dot(x,-h-20,12,'#8b97b0',K,3)}
function searchlight(x,y,a,on=1,len=1500,s=1,n){push(x,y);const im=I.light,h=104*s,w=h*im.width/im.height;push(0,0,0,a>PI/2||a<-PI/2?-1:1,1);c.drawImage(im,-w*.5,-h,w,h);pop();if(on>.02){push(0,-h*.72,a);adding(()=>{alpha(.42*on);poly([10,-20*s,len,-len*.2,len,len*.2,10,20*s],grad(10,0,len,0,'#fff6cc','#ffeeb088','#ffeeb000'))});lite(16,0,70*s,'#fff6cc',on);pop()}pop()}
function tesla(x,y,s=1,on=1){const im=I.tesla,h=150*s,w=h*im.width/im.height;c.drawImage(im,x-w/2,y-h,w,h);if(on>0){lite(x,y-h*.9,60*s,'#6fd4ff',.5+.4*sin(T*11));for(let i=0;i<2;i++)if(rand(floor(F/4)+i*7)>.5)lightning(x,y-h*.9,x+(rand(floor(F/4)+i)-.5)*120*s,y-h*(.7+.6*rand(floor(F/4)+i*3)),'#8fe4ff',.6,i,2)}}
function truck(x,y,o={}){ // small blue truck, facing right
 push(x,y+abs(sin((o.dist??0)*.05))*-2,o.tilt??0,(o.d??1)*(o.s??1),o.s??1);const a=(o.dist??0)/18;blob([24,-24,24,-84,40,-92,78,-92,96,-62,118,-56,120,-24],grad(20,-92,90,60,o.c0??'#5aa0f0',o.c1??'#2a5cc0'),K,4,.25);blob([44,-82,74,-82,88,-60,44,-60],'#c9f0ff',K,2.6,.15);box(-104,-36,132,14,'#4a4358',K,3.4,3);if(o.load)o.load();for(const u of [-70,-24,84]){dot(u,-18,18,'#2c2744',K,3.4);dot(u,-18,8,'#cfd8ea',K,2);line(u,-18,u+7*cos(a),-18+7*sin(a),K,2.4)}dot(117,-46,6,'#fff6c4',K,2.4);if(o.n)ball(o.n,60,-54,14,1,{mood:o.mood??2});pop()}
function balloon(x,y,s,col,o={}){push(x,y+6*sin(T*1.3+x*.01),.03*sin(T),s);const r=112;for(const d of [-1,1])line(d*34,-26,d*68,-178,K,4),line(d*34,-26,d*68,-178,'#e8d8a8',2);c.beginPath();c.moveTo(-34,-160);c.bezierCurveTo(-150,-240,-120,-400,0,-400);c.bezierCurveTo(120,-400,150,-240,34,-160);c.closePath();paint(col[0],K,5);c.save();c.clip();for(let i=-2;i<3;i++)if(i%2===0){c.beginPath();c.ellipse(i*46,-280,22,150,0,0,TAU);paint(col[1],null)}lite(-40,-340,90,'#ffffff',.35);c.restore();box(-38,-166,76,12,col[2]??gold,K,3,3);flame(0,-128,22,34);if(o.crew)o.crew.forEach((n,i)=>ball(n,(i-(o.crew.length-1)/2)*32,-10,16,i%2?-1:1,{mood:3}));box(-46,-34,92,38,'#c98a4e',K,3.6,6);for(let i=0;i<7;i++)line(-38+i*13,-32,-38+i*13,2,'#5a331866',2.4);line(-48,-34,48,-34,K,8);line(-48,-34,48,-34,'#e0b070',4.6);pop()}
function canopy(x,y,co=['#ff8a3a','#ffffff'],s=1){push(x,y,.08*sin(T*2.4+x*.01),s);for(const u of [-58,-22,22,58])line(u,-128,0,-30,K,2.6);c.beginPath();c.moveTo(-72,-126);c.bezierCurveTo(-64,-206,64,-206,72,-126);c.quadraticCurveTo(54,-138,36,-126);c.quadraticCurveTo(18,-138,0,-126);c.quadraticCurveTo(-18,-138,-36,-126);c.quadraticCurveTo(-54,-138,-72,-126);c.closePath();paint(co[0],K,3.6);c.save();c.clip();poly([-36,-120,-26,-190,0,-196,0,-120],co[1]);poly([36,-120,44,-190,80,-150,72,-120],co[1]);lite(-30,-176,50,'#ffffff',.4);c.restore();pop()}
// ===================== Weapons. Origin: floor under the mount; returns the muzzle =====================
function gun(k,x,y,d,a,q,n,o={}){ // k kind, d side, a aim (up is negative), q seconds since the last shot
 const kick=q>=0&&q<.6?exp(-9*q):0,s=(o.s??1)
 if(n)ball(n,x-d*46-d*kick*2,y,20,d,{mood:o.mood??2,tilt:-.07*kick*d,gear:o.gear})
 if(k==='mg'){const im=I.nest1,w=112*s,h=w*im.height/im.width;push(x+d*8-d*kick*3,y,0,d,1);c.drawImage(im,-w*.5,-h+6,w,h);pop();return[x+d*66*s,y-h*.66]}
 const G=GEM[k];if(!G)return[x,y-40]
 const z=.34*s,gi=I['g_'+k],bi=I['b_'+k],py=y-(G.bot-G.pv[1])*z,A0=atan2(G.mz[1]-G.lug[1],G.mz[0]-G.lug[0]),ang=a+.22
 push(x,py,0,d*z,z);push(-kick*14,0,ang);c.drawImage(gi,-G.lug[0],-G.lug[1]);pop();c.drawImage(bi,-G.pv[0],-G.pv[1]);pop()
 const mx=G.mz[0]-G.lug[0]-kick*14,my=G.mz[1]-G.lug[1];return[x+d*z*(mx*cos(ang)-my*sin(ang)),py+z*(mx*sin(ang)+my*cos(ang))]}
