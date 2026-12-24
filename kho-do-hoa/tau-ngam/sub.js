// ===================== The submarine =====================
// Units: the floor of the first cabin is y=0, up is negative. The boat always swims to the right; the sea moves.
const RH=136
let L=1,power=()=>1,stage=()=>1,lost={},flood={},doors={},rock={},SX=0,SY=0,PIT=0,UPS={}
// key, x0, x1, floor, from level, to level, where the module docks from
const PL=[['cab',-110,110,0,1,99,[0,1]],['dome',116,268,0,2,99,[1,0]],['lock',-184,-116,0,3,99,[-1,0]],['aft',-374,-190,0,3,9,[-1,0]],['eng',-566,-380,0,4,9,[-1,0]],
 ['gal',-120,120,-RH,5,99,[0,-1]],['tow',-58,58,-2*RH,5,99,[0,-1]],['torp',-28,234,RH,6,99,[0,1]],['dock',-264,-34,RH,7,99,[0,1]],
 ['med',-334,-126,-RH,10,99,[-1,-.4]],['gard',126,318,-RH,10,99,[1,-.4]],['coil',-262,-64,-2*RH,11,99,[-.3,-1]],['bay',-506,-270,RH,12,99,[-1,.3]],
 ['core',-548,-340,-RH,13,99,[-1,-.3]],['map',64,254,-2*RH,13,99,[.4,-1]]]
const RM=k=>PL.find(r=>r[0]===k),alive=r=>L>=r[4]&&L<=r[5]&&!(lost[r[0]]>=1),S1=r=>r[4]<L?1:stage(r[0])
const PX=-20,PY=-40 // the boat turns round this point
let SP=[0,0,0]
const toW=(x,y,P=[SX,SY,PIT])=>{const u=x-PX,v=y-PY,a=P[2];return[P[0]+PX+u*cos(a)-v*sin(a),P[1]+PY+u*sin(a)+v*cos(a)]}
const toS=(x,y,P=[SX,SY,PIT])=>{const u=x-P[0]-PX,v=y-P[1]-PY,a=-P[2];return[PX+u*cos(a)-v*sin(a),PY+u*sin(a)+v*cos(a)]}
const subPose=(lv,t)=>{const p=lv.sub?.(t)||[0,0,0],b=lv.calm??1;return[p[0]+7*b*sin(t*.6+lv.i),p[1]+10*b*sin(t*1.05+lv.i*2),(p[2]||0)+.013*b*sin(t*.8+lv.i)]}
const subPush=()=>{push(SX+PX,SY+PY,PIT);c.translate(-PX,-PY)}
const slideOf=r=>{const s=S1(r);if(s>=1)return[0,0];const e=(1-s)**2,d=r[6];return[d[0]*1150*e,d[1]*900*e]}
// ---------- Rooms ----------
const FLOORS={cab:['#c98a4e','#7a4a2c'],def:['#aab6cc','#56627e']}
const tiles=(w,a,b,n=26)=>{box(0,-RH,w,RH,vert(-RH,RH,a,b));for(let x=n;x<w;x+=n)line(x,-RH,x,-7,'#ffffff1c',2);for(let y=-RH+30;y<-8;y+=30)line(0,y,w,y,'#0a103a22',2)}
const gauge=(x,y,r,v=.5)=>{dot(x,y,r,'#f4f0e0',K,2.4);for(let i=0;i<5;i++){const a=PI*.8+i*PI*.35;line(x+cos(a)*r*.6,y+sin(a)*r*.6,x+cos(a)*r*.82,y+sin(a)*r*.82,K,1.4)}}
const pipe=(p,w=10,co='#e8a04a')=>{pathL(p,K,w+5);pathL(p,co,w);pathL(p.map((v,i)=>v-(i%2?w*.2:0)),'#ffffff55',w*.25)}
const port=(x,y,r)=>{dot(x,y,r+6,radial(x,y,r+7,'#ffe08a','#d9962e','#8a5a1e'),K,3);dot(x,y,r,'#2a86b8',K,2.6);for(let i=0;i<8;i++)dot(x+(r+3)*cos(i*PI/4),y+(r+3)*sin(i*PI/4),1.6,K)}
const ROOM={
 cab(w){planks(0,-RH,w,RH,'#b9763e','#6d3f24',22);box(10,-RH+8,w-20,10,'#e8a04a',K,2,3);port(112,-86,21);box(14,-112,58,42,'#f4e6c8',K,2.6,3);poly([18,-84,30,-98,42,-92,54,-104,68,-94,68,-74,18,-74],'#8ad0c0');line(22,-80,58,-100,'#e8323c',2);shelf(12,-52,62);for(let i=0;i<4;i++)box(16+i*14,-66,10,14,['#e8463a','#ffc93a','#3f9ac0','#e8dcc0'][i],K,1.6,2);box(16,-30,46,23,'#8a5228',K,2.4,3);dot(39,-19,3,gold,K,1.4)},
 dome(w){0},
 lock(w){tiles(w,'#f4b04a','#a8602a',17);stripes(4,-RH+6,w-8,11);stripes(4,-22,w-8,11);gauge(w/2,-94,12);box(w/2-14,-74,28,18,'#2a2440',K,2.2,3)},
 aft(w){tiles(w,'#5fa8c0','#2f6484');pipe([10,-RH,10,-40,60,-40],12);pipe([w-14,-RH,w-14,-7],12,'#6ad09a');box(66,-108,66,40,'#26324a',K,2.6,4);for(let i=0;i<4;i++){box(72+i*15,-102,5,24,'#a9b6cc',K,1.5,1);box(70+i*15,-84,9,10,'#e8463a',K,1.5,1)}box(74,-34,60,27,'#8a5228',K,2.6,3);box(70,-42,68,9,'#c98a4e',K,2.4,2)},
 eng(w){tiles(w,'#e8925a','#8a3f34');for(let i=0;i<3;i++){box(18+i*42,-66,34,59,hor(18+i*42,34,'#a9b6cc','#5d6a86','#3a4460'),K,3,5);box(14+i*42,-74,42,11,'#ffc93a',K,2.4,3)}pipe([20,-112,w-20,-112,w-20,-60],14,'#e8463a');gauge(166,-86,13)},
 gal(w){box(0,-RH,w,RH,vert(-RH,RH,'#ffdc92','#cc8c4c'));for(let j=0;j<4;j++)for(let i=0;i<9;i++)if((i+j)%2)box(i*28,-RH+j*20,28,20,'#ffffff30');box(18,-26,74,19,'#4a4358',K,2.6,3);shelf(126,-100,94);for(let i=0;i<5;i++)box(130+i*18,-114,12,14,['#e8323c','#fff3d8','#5aa84a','#ffb52e'][i%4],K,1.6,2);box(134,-40,84,9,'#f2ead8',K,2.2,2);for(const x of [142,204])box(x,-31,8,24,'#8a5228',K,2)},
 tow(w){tiles(w,'#8a7ac8','#443a7a',19);box(8,-112,30,40,'#26204a',K,2.4,4);for(let i=0;i<3;i++)dot(23,-102+i*12,4,['#e8463a','#ffc93a','#5ad07a'][i],K,1.6)},
 torp(w){tiles(w,'#6a7fa8','#36446a');for(let j=0;j<2;j++){box(16,-112+j*34,116,8,'#8a5228',K,2,2);for(let i=0;i<2;i++)torpedo(48+i*56,-124+j*34+1,.5,j?'#ffc93a':'#e8463a')}for(const y of [-92,-40]){box(w-34,y-20,40,40,hor(w-34,40,'#cfd8ea','#7d88a4'),K,3,8);dot(w-16,y,13,'#26324a',K,3);dot(w-16,y,6,'#e8463a',K,2)}},
 dock(w){tiles(w,'#4ab0b8','#1f5a78');stripes(30,-16,w-60,10);box(12,-114,60,54,'#143042',K,2.6,4);dot(42,-88,17,'#1f5a4a',K,2);box(w-62,-108,46,64,'#e8842a',K,2.6,5);for(let i=0;i<3;i++)dot(w-39,-94+i*18,6,['#5ad07a','#ffc93a','#e8463a'][i],K,1.8)},
 med(w){box(0,-RH,w,RH,vert(-RH,RH,'#e4f6f4','#94bcc8'));for(let i=0;i<8;i++)line(i*28,-RH,i*28,-7,'#ffffff66',2);for(const x of [12,112]){box(x,-30,82,10,'#fff',K,2.2,3);box(x,-39,22,12,'#e6f0fa',K,1.8,4);box(x+24,-37,56,14,x<50?'#4ab0a0':'#e8705a',K,2,4);for(const q of [x+4,x+76])line(q,-20,q,-7,K,4)}box(86,-122,38,38,'#fff',K,2.6,5);box(100,-116,10,26,'#e8323c');box(92,-108,26,10,'#e8323c')},
 gard(w){tiles(w,'#7ac08a','#2f6a5a');for(let i=0;i<3;i++){box(16+i*52,-116,42,86,'#d8fff0',K,2.8,12);box(16+i*52,-32,42,25,'#8a5a34',K,2.6,4)}},
 coil(w){tiles(w,'#7a5ac0','#33246a');for(const x of [44,w-44]){box(x-20,-26,40,19,'#5d6a86',K,2.6,3);for(let i=0;i<5;i++)dot(x,-34-i*11,17-i*1.6,'#e8923a',K,2.4,5)}},
 bay(w){tiles(w,'#c0705a','#5f2f3e');box(20,-RH+8,w-40,12,'#ffc93a',K,2.6,2);dot(66,-46,38,'#5d6a86',K,3.4);dot(66,-46,26,'#d9b06a',K,2.6);for(let i=0;i<3;i++)dot(66,-46,10+i*7,null,'#8a5a2a',2.4);box(34,-14,64,7,'#3a4460',K,2.4)},
 core(w){box(0,-RH,w,RH,vert(-RH,RH,'#3f5a9a','#1f2450'));for(let i=0;i<7;i++)line(i*36+14,-RH,i*36-8,-7,'#ffffff12',4);for(const d of [-1,1]){box(w/2+d*64-11,-RH,22,RH-7,hor(w/2+d*64-11,22,'#8ab0e0','#3f5a90'),K,3,3);for(let i=0;i<4;i++)box(w/2+d*64-15,-118+i*30,30,8,gold,K,2,2)}stripes(20,-18,w-40,11)},
 map(w){tiles(w,'#3f8078','#1f4a50');box(14,-120,92,82,'#0c2a24',K,3,8);box(116,-112,60,42,'#e8dcc0',K,2.6,3);poly([122,-80,138,-98,150,-88,170,-100,170,-76,122,-76],'#5aa8c0');box(116,-34,62,27,'#5d6a86',K,2.6,3)}
}
let PULSE=0
const ROOMLIVE={
 cab(w){hangLamp(160,-RH+18,8);puff(24,-56-14*((T*.6)%1),12,1,.35)},
 lock(w){const on=o_alarm>0&&sin(T*14)>0;dot(w/2,-116,8,on?'#ff3a2a':'#5ad07a',K,2.4);lite(w/2,-116,46,on?'#ff3a2a':'#5ad07a',.7);gaugeLive(w/2,-94,12,.5+.3*sin(T))},
 aft(w){hangLamp(38,-RH,8)},
 eng(w){for(let i=0;i<3;i++){const y=-84-13*sin(T*9+i*2.1);box(27+i*42,y,16,-68-y,'#d9e2f0',K,2);box(23+i*42,y-9,24,11,'#e8463a',K,2.2,2)}gaugeLive(166,-86,13,.6+.2*sin(T*4));gear2(150,-28,20,T*4)},
 gal(w){flame(56,-24,48,18);blob([24,-60,28,-34,42,-24,72,-24,84,-34,88,-60],vert(-60,40,'#7d88a4','#3d4660'),K,3.2,.3);dot(56,-60,32,'#ff9a4a',K,2.4,6);for(let i=0;i<3;i++)puff(44+i*12+5*sin(T*2+i),-68-46*((T*.8+i/3)%1),14,i,.35*(1-(T*.8+i/3)%1));hangLamp(170,-RH,8)},
 tow(w){const p=1;box(w/2-7,-RH-4,14,RH-26,hor(w/2-7,14,'#e8eef8','#8a97b4'),K,2.6);box(w/2-14,-40,28,20,'#5d6a86',K,2.4,4)},
 torp(w){hangLamp(150,-RH,8)},
 dock(w){const a=T*1.8;push(42,-88);c.beginPath();c.moveTo(0,0);c.arc(0,0,16,a,a+.7);c.closePath();paint('#6affb0aa',null);pop();const y=-20;dot(w/2,-7,54,'#0c2a40',K,3,9);dot(w/2,-6,45,'#3fb4d8',null,0,6);for(let i=0;i<5;i++)dot(w/2-30+i*15,-6+1.4*sin(T*4+i),6,'#bff2ff88',null,0,1.6)},
 med(w){hangLamp(64,-RH,6)},
 gard(w){for(let i=0;i<3;i++){const x=37+i*52;box(x-17,-112,34,78,'#7af0c044');for(let j=0;j<4;j++){const y=-40-j*18,s=j%2?1:-1;curve([x,-34,x+2*sin(T+i),y],'#2f8a4a',3);blob([x,y,x+s*13,y-10,x+s*17,y-1,x+s*8,y+4],'#5ad06a',K,1.8,.4)}if(i%2)dot(x+4,-104,6,'#ff7ac0',K,1.8);lite(x,-76,60,'#7affc0',.35);bubbles(x,-40,4,{h:66,w:20,r:3.4,sp:.6,drift:0})}},
 coil(w){const on=.4+.6*PULSE;for(const x of [44,w-44])lite(x,-92,46,'#c98aff',on);if(rand(floor(F/5))<.3+.6*PULSE)lightning(44,-92,w-44,-92,'#d9a8ff',.7,floor(F/5),3);for(const x of [44,w-44])dot(x,-92,11,'#ffd8a0',K,2.6)},
 bay(w){push(66,-46,rock.reel||0);for(let i=0;i<4;i++){push(0,0,i*PI/2);box(-4,-38,8,20,'#a9b6cc',K,1.8,2);pop()}pop();hangLamp(160,-RH+20,6)},
 core(w){const X=w/2,Y=-72,q=.6+.4*sin(T*3);lite(X,Y,120,'#4affd8',.6+.2*q);dot(X,Y,36,'#101a38',K,4);dot(X,Y,29,radial(X,Y,30,'#ffffff','#7affe0','#1fa8c0'),K,2);for(let i=0;i<3;i++){push(X,Y,T*(1+i*.4)*(i%2?1:-1)+i,1,.36+.2*i);dot(0,0,44+i*4,null,i%2?'#ffd24a':'#8ad8ff',4);pop()}},
 map(w){const X=60,Y=-79;clip(18,-116,84,74);for(let i=1;i<4;i++)dot(X,Y,i*13,null,'#3affa055',2);line(X-42,Y,X+42,Y,'#3affa044',1.6);line(X,Y-38,X,Y+38,'#3affa044',1.6);push(X,Y,T*1.6);c.beginPath();c.moveTo(0,0);c.arc(0,0,40,-.7,0);c.closePath();paint('#3affa055',null);line(0,0,40,0,'#aaffd8',2.6);pop();for(let i=0;i<(rock.pings??3);i++){const a=i*2.3+1,r=12+22*rand(i*3),k=((T*1.6-a)%TAU+TAU)%TAU;dot(X+r*cos(a),Y+r*sin(a),3.6,'#7affc0');lite(X+r*cos(a),Y+r*sin(a),14*(1-k/TAU),'#7affc0',1-k/TAU)}pop()}
}
let o_alarm=0
const gaugeLive=(x,y,r,v)=>{const a=PI*.8+v*PI*1.4;line(x,y,x+cos(a)*r*.75,y+sin(a)*r*.75,'#e8323c',2.4);dot(x,y,2,K)}
const roomPic=r=>{const w=r[2]-r[1];return layer('room_'+r[0],w,RH,()=>{c.translate(0,RH);ROOM[r[0]](w);box(0,-7,w,7,vert(-7,7,...(FLOORS[r[0]]||FLOORS.def)),K,1.6);const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#0a143470');g.addColorStop(.34,'#0a143400');box(0,-RH,w,RH,g)},2.1)}
// ---------- Stations: [room, x of the thing, kind, side the thing is on seen from the ball] ----------
const STN={helm:['cab',182,'wheel',1],lamp:['cab',84,'lever',-1],noseL:['dome',84,'lever',1],pump:['aft',60,'crank',-1],valve:['aft',150,'valve',1],throttle:['eng',170,'lever',1],stoke:['eng',150,'crank',-1],
 stove:['gal',92,'stove',-1],prep:['gal',150,'bench',1],peri:['tow',58,'peri',1],tubeA:['torp',222,'lever',1],rackT:['torp',30,'crank',-1],sonarD:['dock',84,'desk',-1],hatch:['dock',164,'valve',1],
 nurse:['med',104,'bench',1],garden:['gard',94,'plants',1],garden2:['gard',42,'plants',-1],coilL:['coil',70,'lever',-1],coilR:['coil',140,'crank',1],reel:['bay',112,'crank',-1],reel2:['bay',190,'lever',1],coreL:['core',30,'valve',-1],coreR:['core',178,'desk',1],sonar:['map',112,'desk',-1],chart:['map',122,'bench',1],lockV:['lock',52,'valve',1]}
const stAt=k=>{const s=STN[k],r=RM(s[0]);return[r[1]+s[1],r[3]-7]},stBall=k=>{const [x,y]=stAt(k);return[x-31*STN[k][3],y]}
const THING={
 wheel(){const a=.45*sin(T*1.3);box(-4,-26,12,26,'#5d6a86',K,2.4,2);push(0,-27,a);dot(0,0,15,null,K,7.4);dot(0,0,15,null,'#e8a04a',3.8);for(let i=0;i<4;i++){const q=i*PI/2+.4;line(0,0,20*cos(q),20*sin(q),K,5);line(0,0,20*cos(q),20*sin(q),'#ffd27a',2.4)}dot(0,0,4,gold,K,1.8);pop()},
 lever(){const a=.02+.28*sin(T*1.7);box(-10,-13,24,13,'#5d6a86',K,2.4,3);line(2,-6,2+34*sin(a),-6-34*cos(a),K,8);line(2,-6,2+34*sin(a),-6-34*cos(a),'#cfd8ea',4);dot(2+34*sin(a),-6-34*cos(a),6,'#e8463a',K,2.2)},
 crank(){box(-2,-32,18,32,'#5d6a86',K,2.4,3);dot(6,-25,11,'#8b97b0',K,2.4);const u=T*6;line(4,-25,4+8*cos(u),-25+8*sin(u),K,6);line(4,-25,4+8*cos(u),-25+8*sin(u),'#cfd8ea',3);dot(4+8*cos(u),-25+8*sin(u),4,'#e8463a',K,1.7)},
 valve(){const a=.7*sin(T*2);box(0,-56,12,56,'#6ad09a',K,2.4,3);push(-2,-30,a,.62,1);dot(0,0,13,null,K,7);dot(0,0,13,null,'#e8463a',3.6);for(let i=0;i<3;i++){push(0,0,i*PI/3);line(-13,0,13,0,K,4.4);line(-13,0,13,0,'#e8463a',2);pop()}pop()},
 peri(){for(const x of [-9,7]){line(0,-30,x,-30,K,8);line(0,-30,x,-30,'#3a4460',4.6)}},desk(){box(-12,-18,32,18,'#5d6a86',K,2.6,3);poly([-14,-18,20,-18,16,-26,-6,-26],'#a9b6cc',K,2.4);for(let i=0;i<3;i++)dot(-3+i*7,-22,2,['#e8463a','#ffc93a','#5ad07a'][(i+floor(T*3))%3])},
 stove(){const x=-3+5*cos(T*4);line(x,-41+2*sin(T*4),6+x*.4,-58,K,5);line(x,-41+2*sin(T*4),6+x*.4,-58,'#d9b06a',2.6)},plants(){0},bench(){box(-14,-20,36,20,'#a8703e',K,2.6,3);for(let i=0;i<3;i++)box(-9+i*9,-26,7,7,['#e8463a','#fff3d8','#5aa84a'][i],K,1.5,1)}
}
// ---------- Hull ----------
const HUL={tin:['#c4d0b0','#7f9a86','#3f5a58'],red:['#ffb06a','#ec5a34','#8a2434'],trim:'#fff0cc'}
const hasAt=(x,f)=>PL.some(r=>alive(r)&&S1(r)>=1&&r[3]===f&&x>=r[1]-9&&x<=r[2]+9)
function radii(r,R){const a=hasAt(r[1]-14,r[3]),b=hasAt(r[2]+14,r[3]),up=x=>hasAt(x,r[3]-RH),dn=x=>hasAt(x,r[3]+RH);return[a||up(r[1]+4)?6:R,b||up(r[2]-4)?6:R,b||dn(r[2]-4)?6:R,a||dn(r[1]+4)?6:R]}
const domePath=(e=0)=>{c.beginPath();c.moveTo(110,-RH-10-e);c.bezierCurveTo(222,-RH-18-e,306+e,-122-e*.4,306+e,-62);c.bezierCurveTo(306+e,-8+e*.4,240,18+e,110,18+e);c.closePath()}
function shells(rs,e,f,R,rim){for(const r of rs){if(r[0]==='dome')continue;const [dx,dy]=slideOf(r);push(dx,dy);c.beginPath();c.roundRect(r[1]-e,r[3]-RH-e,r[2]-r[1]+2*e,RH+2*e,radii(r,R));paint(f);pop()}}
function hull(){
 const rs=PL.filter(r=>alive(r)&&S1(r)>0),tin=L===1||L===2&&S1(RM('dome'))<1,C=tin?HUL.tin:HUL.red,g=()=>{const q=c.createLinearGradient(0,-3*RH-30,0,RH+40);q.addColorStop(0,C[0]);q.addColorStop(.62,C[1]);q.addColorStop(1,C[2]);return q}
 outsideBack(tin)
 shells(rs,30,K,52);shells(rs,24.5,g(),46)
 for(const r of rs){if(r[0]==='dome')continue;const [dx,dy]=slideOf(r);push(dx,dy) // cream band and rivets on free edges
  if(!hasAt(r[1]+20,r[3]-RH)){line(r[1]+16,r[3]-RH-16,r[2]-16,r[3]-RH-16,'#ffffff66',5);for(let x=r[1]+14;x<r[2]-8;x+=26)dot(x,r[3]-RH-9,2.4,'#00000055')}if(!hasAt(r[1]+20,r[3]+RH)){line(r[1]+16,r[3]+15,r[2]-16,r[3]+15,HUL.trim,6);for(let x=r[1]+14;x<r[2]-8;x+=26)dot(x,r[3]+8,2.4,'#00000055')}pop()}
 for(const r of rs)roomAt(r)
}
function roomAt(r){const w=r[2]-r[1],[dx,dy]=slideOf(r);push(dx,dy)
 if(r[0]==='dome'){domeBack();pop();return}
 push(r[1],r[3]);box(-7,-RH-5,w+14,RH+10,'#2a2440',K,5,5);c.save();c.beginPath();c.rect(0,-RH,w,RH);c.clip();c.drawImage(roomPic(r),0,-RH,w,RH);ROOMLIVE[r[0]]?.(w);c.restore();pop();pop()}
const lampCol={med:'#e8fff8',gard:'#7affc0',coil:'#c98aff',core:'#7affe0',map:'#7affc0',dock:'#8ae8ff'}
function shade2(){ // darkness of a room without power, alarm light, over furniture and people
 for(const r of PL){if(!alive(r)||S1(r)<1||r[0]==='dome')continue;const p=power(r[0]),w=r[2]-r[1];if(p<.98){push();alpha(p<=0?.95:.8*(1-p));box(r[1],r[3]-RH,w,RH,'#050a24');pop()}else lite(r[1]+w/2,r[3]-RH*.62,w*.62,lampCol[r[0]]||'#ffc06a',.17,RH*.8)
  if(o_alarm>0){const q=.5+.5*sin(T*9);push();alpha(.3*o_alarm*q);box(r[1],r[3]-RH,w,RH,'#ff2a1a');pop()}
  const f=flood[r[0]]??0;if(f>0.005){const h=RH*f;c.save();c.beginPath();c.rect(r[1],r[3]-RH,w,RH);c.clip();const y=r[3]-h,P=[r[1],r[3]];for(let i=0;i<=8;i++)P.push(r[1]+w*i/8,y+4*sin(T*5+i*1.3)*(f>.97?0:1));P.push(r[2],r[3]);poly(P,'#2fa8dcaa');const Q=[];for(let i=0;i<=8;i++)Q.push(r[1]+w*i/8,y+4*sin(T*5+i*1.3));curve(Q,'#e8fbffcc',4);for(let i=0;i<5;i++)bub(r[1]+w*rand(i*3),r[3]-h*((T*.6+i/5)%1),4,.7);c.restore()}}}
function bulkheads(){ // steel between two rooms: an open doorway, or a shut door
 const seen=[];for(const r of PL){if(!alive(r)||S1(r)<1)continue;const n=PL.find(q=>q!==r&&alive(q)&&S1(q)>=1&&q[3]===r[3]&&abs(q[1]-r[2])<9);if(!n)continue;const x=(r[2]+n[1])/2,y=r[3],id=r[0]+n[0],k=doors[id]??0
  box(x-6,y-RH,12,RH-86,hor(x-6,12,'#dfe6f2','#8a97b4','#4d5a78'),K,2.6);box(x-9,y-90,18,9,'#ffc93a',K,2.4,2);box(x-8,y-9,16,9,'#8a97b4',K,2.4,2)
  if(k>0){const Y=-RH*0;box(x-7,y-84+0*(1-k)-84*(1-k)*0,14,75*k,hor(x-7,14,'#ffe08a','#e8842a','#8a4a1e'),K,3,3);if(k>.9){dot(x,y-46,11,null,K,6);dot(x,y-46,11,null,'#e8463a',3)}}}
 // sealed ends: the wall where rooms used to be
 if(L>=9&&(L>9||lost.aft>=1)){box(-196,-RH-4,13,RH+8,hor(-196,13,'#ff8a5a','#c92a24','#6a1420'),K,3.4,3);for(let i=0;i<4;i++)dot(-190,-118+i*34,3.6,'#ffd9a0',K,1.6)}}
function ladders(){const l=(x,a,b)=>{const w=10;for(const [q,z] of [[K,6.4],['#ffc93a',3.2]]){line(x-w,a,x-w,b,q,z);line(x+w,a,x+w,b,q,z)}for(let v=a+10;v<b-2;v+=15){line(x-w,v,x+w,v,K,5);line(x-w,v,x+w,v,'#ffe08a',2.4)}};const ok=k=>alive(RM(k))&&S1(RM(k))>=1
 if(ok('gal'))l(-46,-RH-44,-7);if(ok('tow'))l(-46,-2*RH-44,-RH-7);if(ok('dock')||ok('torp'))l(-10,-44,RH-7)}
function domeBack(){domePath(8);paint(K);domePath(3);paint(L===2&&S1(RM('dome'))<1?'#cfd8ea':HUL.red[1]);c.save();domePath(-3);c.clip();const S=SEA[pal];box(100,-160,230,190,vert(-150,180,S.s[1],S.s[2],S.s[3]));for(let i=0;i<5;i++)bub(150+i*30+10*sin(T+i),-20-110*((T*.12+i*.23)%1),3+i%3,.6);box(100,-160,230,190,'#e8fbff1c');lite(180,-90,130,'#ffcf7a',.3)
 box(100,0,230,40,vert(0,30,'#ec5a34','#8a2434'),K,3);box(104,-7,190,8,'#c98a4e',K,2.4);c.restore()}
function domeFront(o={}){if(!alive(RM('dome'))||S1(RM('dome'))<=0)return;const [dx,dy]=slideOf(RM('dome'));push(dx,dy);c.save();domePath(-3);c.clip();for(const u of [.33,.68]){const x=116+190*u;for(const [q,w] of [[K,11],['#e8a04a',6]])curve([x-14,-160,x+10,-66,x-14,30],q,w)}poly([140,-150,176,-150,150,8,120,8],'#ffffff26');poly([196,-150,208,-150,184,8,172,8],'#ffffff22');for(const [x,y,s,k,sd] of rock.cracks||[])crackArt(x,y,s,k,sd);if(L>=9)crackArt(262,-104,.24,1,5);c.restore();domePath(-1);paint(null,K,9);domePath(-1);paint(null,'#ffc93a',4.4);pop()}
// ---------- What sits outside ----------
function propeller(x,y,r,a,o={}){push(x,y);if(o.ring){box(-15,-r-8,30,2*r+16,hor(-15,30,'#ffd27a','#e8842a','#8a4a1e'),K,3.6,8);}
 const w=abs(cos(a))*r+3;for(const s of [-1,1]){blob([0,0,-7,s*w*.5,-10,s*w,6,s*w*.96,8,s*w*.4],hor(-10,20,'#ffe58a','#c98a2e'),K,3)}dot(0,0,9,gold,K,3);pop();
 const v=o.v??1;if(v>.05)for(let i=0;i<10*v;i++){const e=(T*2.2+i/10)%1;bub(x-20-190*v*e,y+(rand(i)-.5)*r*1.5+8*sin(T*9+i),(3+6*rand(i*3))*(.5+e),(1-e)*.9)}}
function fin(p,co='#ffc93a'){poly(p,co,K,4.4);}
let THR=1 // thrust 0..1.6
function outsideBack(tin){
 const ok=k=>alive(RM(k))&&S1(RM(k))>=1,v=THR
 if(L<=2||L===3&&!ok('aft')){fin([-128,-40,-190,-84,-196,-34],tin?'#a9b88a':'#ffc93a');fin([-128,-60,-190,4,-150,10],tin?'#a9b88a':'#ffc93a');line(-120,-64,-172,-64,K,15);line(-120,-64,-172,-64,'#8b97b0',9);propeller(-172,-64,34,T*22,{v:.6*v});if(tin)for(let i=0;i<3;i++){const x=[-60,20,70][i];box(x-16,18,32,9,'#8a9a7a',K,3,3)}}
 else if(ok('aft')){const x=ok('eng')?-592:-400;fin([x+40,-RH-10,x-40,-RH-74,x-46,-RH+30]);fin([x+40,10,x-40,70,x-46,-24]);line(x+10,-64,x-46,-64,K,24);line(x+10,-64,x-46,-64,'#8b97b0',16);propeller(x-46,-64,ok('eng')?62:44,T*24,{ring:ok('eng'),v:(ok('eng')?1.3:.8)*v})}
 if(L>=9&&(L>9||UPS.tail>0)&&L<13){const k=L>9?1:E(0,1,UPS.tail);for(const [x,y] of [[-196,-60],[ok('bay')?-520:-284,RH-50]]){push(x-300*(1-k),y,.03*sin(T*31));alpha(k);line(0,0,-96,34,K,13);line(0,0,-96,34,'#a9b6cc',7);box(-34,-26,48,34,hor(-34,48,'#ffc93a','#d9622e'),K,3.4,6);dot(-10,-9,8,'#5d6a86',K,2.4);pop();if(k>.98)propeller(x-98,y+34,30,T*30,{v:.9*v})}}
 if(L>=13){for(const [k,x,y] of [['core',-572,-RH-68],['bay',-530,RH-68]])if(ok(k)){fin([x+30,y-72,x-44,y-120,x-52,y-14]);fin([x+30,y+72,x-44,y+120,x-52,y+14]);line(x+10,y,x-40,y,K,26);line(x+10,y,x-40,y,'#8b97b0',18);propeller(x-42,y,58,T*24,{ring:1,v:1.2*v})}}
 // conning tower: mast, periscope, flags
 const top=ok('tow')?-3*RH:ok('gal')?-2*RH:-RH;if(ok('tow')){line(0,top-20,0,top-86,K,14);line(0,top-20,0,top-86,'#8b97b0',8);box(-9,top-102,38,20,'#5d6a86',K,3.4,6);dot(28,top-92,7,'#8ff0ff',K,2.4);lite(28,top-92,30,'#8ff0ff',.6)}else if(L===1){line(30,top-20,30,top-48,K,9);line(30,top-20,30,top-48,'#8a9a7a',5);dot(30,top-52,9,'#8a9a7a',K,3)}
 if(L>=5&&ok('tow')&&!rock.noflags){const N=crewFlags(),q=ceil(N.length/2);flagLine(-26,top-60,L>=13?-560:L>=10?-330:ok('eng')?-560:-180,L>=10?-2*RH-34:-RH-32,26,N.slice(0,q).reverse(),27);flagLine(34,top-60,L>=10?322:300,L>=13?-3*RH-28:L>=10?-2*RH-30:-RH-22,18,N.slice(q),27)}
 flagOf('au',top<-RH*2?-40:-70,top-24,40,{pole:52,d:-1})
}
function headlight(on=1,a=.1,len=900){if(L<2||S1(RM('dome'))<1)return;const x=250,y=26;box(x-24,y-8,46,28,hor(x-24,46,'#8b97b0','#5d6a86'),K,3.6,7);dot(x+24,y+6,14,on>.05?'#fffbe0':'#4a5470',K,3.4,16);if(on>.02){lite(x+26,y+6,90,'#fff2b0',on);push(x+24,y+6,a);adding(()=>{alpha(.5*on);poly([0,-13,len,-len*.24,len,len*.24,0,13],grad(0,0,len,0,'#fff6cc','#ffeeb077','#ffeeb000'))});pop()}}
function lampUp(x,y,a,on=1,len=1000,wd=.17){push(x,y,a);box(-18,-15,32,30,'#5d6a86',K,3.4,7);dot(15,0,9,on>.05?'#f4ffff':'#4a5470',K,3,15);if(on>.02){lite(18,0,80,'#d8f8ff',on);adding(()=>{alpha(.5*on);poly([12,-12,len,-len*wd,len,len*wd,12,12],grad(0,0,len,0,'#e0fbff','#bff0ff66','#bff0ff00'))})}pop()}
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
// weapons on the hull. a = aim, q = seconds since the last shot
function turret(k,x,y,d,a,q,co='#ffc93a'){const kick=q<.4?exp(-9*q)*10:0;push(x,y);
 if(k==='torp'){push(0,0,a);dot(4,0,15,'#26324a',K,4,17);dot(6,0,9,q<.3?'#ffd27a':'#101a30');pop()}
 else{push(0,0,a);const im=k==='harp'?1:0;if(k==='harp'){box(-20-kick,-7,64,14,vert(-7,14,'#cfd8ea','#6a7894'),K,3.4,3);line(44-kick,-22,30-kick,0,K,8);line(44-kick,22,30-kick,0,K,8);line(44-kick,-22,30-kick,0,'#d9b06a',4);line(44-kick,22,30-kick,0,'#d9b06a',4);if(q>.5)line(20,0,62,0,'#fff',4)}
  else if(k==='flak'){for(const v of [-8,8])box(-6-kick,v-5,56,10,vert(v-5,10,'#cfd8ea','#5d6a86'),K,3,3)}
  else if(k==='bub'){box(-14-kick,-13,40,26,vert(-13,26,'#8ff0ff','#2a86b8'),K,3.4,5);poly([26-kick,-13,46-kick,-22,46-kick,22,26-kick,13],'#ffc93a',K,3.4)}
  else if(k==='zap'){for(let i=0;i<4;i++)dot(4+i*10,0,6,'#e8923a',K,2.4,15-i*2);dot(46,0,9,'#8ff0ff',K,3);lite(46,0,40,'#8ff0ff',.6)}pop();dot(0,0,18,co,K,4);dot(0,0,7,'#5d6a86',K,2.4)}
 pop();const m=k==='torp'?30:58;return[x+m*cos(a),y+m*sin(a)]}
// ---------- The little boat ----------
const POD=[-149,RH+92]
function pod(x,y,a=0,o={}){push(x,y,a,(o.d??1)*(o.s??1),o.s??1)
 if(o.claw!==0){const C=['#e8eef8','#a9b6cc','#5d6a86'],f=o.out??1,h=(o.reach||[[104,34],[96,50]]).map((q,i)=>go([[70,44],[62,52]][i],q,f));h.forEach((q,i)=>{rigKey='pod'+i;const e=limb(44-i*14,24,q[0],q[1],44,44,[.2,1],[8,7,6],C,{ink:4});rigKey=null;push(e[2],e[3],e.a);const g=o.grip??.4;for(const s of [-1,1])poly([0,s*3,16,s*(6+12*g),28,s*(2+8*g),18,s*(1+4*g)],'#ffc93a',K,3);dot(0,0,6,'#5d6a86',K,2.4);pop()})}
 fin([-52,-14,-88,-40,-90,20,-52,16],'#ff7a3a');propeller(-86,-8,20,T*26,{v:o.v??.7})
 c.beginPath();c.roundRect(-62,-36,126,72,36);paint(vert(-36,72,'#ffe58a','#ffc22e','#c9781e'),K,5);c.save();c.beginPath();c.arc(20,-8,34,0,TAU);c.clip();box(-20,-50,90,90,'#1f5a80');lite(20,-20,50,'#ffd27a',.5);const N=o.crew||[];N.forEach((n,i)=>podBall(n,N.length>1?4+i*(40/(N.length-1))-4*(i%2):18,14-(i%2)*13,N.length>2?11.5:14,i,o.mood));c.restore();dot(20,-8,34,null,K,8);dot(20,-8,34,null,'#fff0cc',3.6);curve([4,-32,-4,-20,-6,-8],'#ffffff99',5)
 box(-46,-10,26,16,'#ff7a3a',K,2.6,4);label('2',-33,-1,16,'#fff',K,3,'center',F1);dot(58,16,8,'#fffbe0',K,3);if(o.lamp!==0){lite(60,16,50,'#fff2b0',.9);push(60,16,o.la??0);adding(()=>{alpha(.42);poly([0,-6,420,-84,420,84,0,6],grad(0,0,420,0,'#fff6cc','#ffeeb055','#ffeeb000'))});pop()}pop()}
function podBall(n,x,y,r,i,m){ball(n,x,y,r,1,{mood:m??3})}
function clampArm(){ // the cradle under the dock
 for(const d of [-1,1]){line(POD[0]+d*58,RH+20,POD[0]+d*66,RH+64,K,14);line(POD[0]+d*58,RH+20,POD[0]+d*66,RH+64,'#ffc93a',8)}}
