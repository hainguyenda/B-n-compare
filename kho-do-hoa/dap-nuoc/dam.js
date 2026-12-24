// ===================== The dam with two levels =====================
let L=1,power=()=>1,stage=()=>1,lost={},flood={},doors={},rock={},UPS={},INW=999,LAMPS=[0,0],WHEEL=1,THR=1 // INW: height of the water inside the lower level · LAMPS: low pier, high pier (0 off, 1 red, 2 green)
// key, x0, x1, floor, from level, to level, where the module comes from
const PL=[['hut',-80,104,0,1,99,[0,1]],['gate',-190,-86,0,2,99,[-1,0]],['walk',-190,104,-RH,3,99,[0,-1]],['mach',110,300,0,4,99,[1,-.2]],['kit',-80,104,RH,5,99,[0,1]],['med',110,300,-RH,6,99,[1,-.5]],['store',-190,-86,RH,6,99,[-1,.3]],
 ['shed',110,300,RH,7,99,[0,1]],['low',306,470,RH,7,99,[1,0]],['up',306,470,-RH,7,99,[1,-.4]],['radio',-60,104,-2*RH,9,99,[0,-1]],['loft',-190,-66,-2*RH,10,99,[-1,-.6]],['coil',110,300,-2*RH,11,99,[1,-.6]],['top',-60,104,-3*RH,12,99,[0,-1]]]
const LOW={hut:1,gate:1,mach:1,kit:1,store:1,shed:1,low:1},PIER={low:1,up:1}
const RM=k=>PL.find(r=>r[0]===k),alive=r=>L>=r[4]&&L<=r[5]&&!(lost[r[0]]>=1),S1=r=>r[4]<L?1:stage(r[0]),ok=k=>alive(RM(k))&&S1(RM(k))>=1
const toW=(x,y)=>[x,y],toS=toW
const slideOf=r=>{const s=S1(r);if(s>=1)return[0,0];const e=(1-s)**2,d=r[6];return[d[0]*1150*e,d[1]*900*e]}
const TOPW=[0,0,-34,-92,-158,-170,-186,-200,-226,-252,-296,-330,-352,-352,-352,-352],wallTop=()=>{const k=L===2?S1(RM('gate')):1,a=TOPW[L];return UPS.wall!==undefined?mix(TOPW[L-1],a,UPS.wall):mix(120,a,k)}
// ---------- Rooms ----------
const FLOORS={hut:['#d9a45e','#8a5a34'],walk:['#d9a45e','#8a5a34'],med:['#d9a45e','#8a5a34'],radio:['#d9a45e','#8a5a34'],loft:['#d9a45e','#8a5a34'],coil:['#d9a45e','#8a5a34'],top:['#d9a45e','#8a5a34'],def:['#aab6cc','#56627e']}
const tiles=(w,a,b,n=26)=>{box(0,-RH,w,RH,vert(-RH,RH,a,b));for(let x=n;x<w;x+=n)line(x,-RH,x,-7,'#ffffff1c',2);for(let y=-RH+30;y<-8;y+=30)line(0,y,w,y,'#0a103a22',2)}
const boards=(w,a,b,n=24)=>{box(0,-RH,w,RH,vert(-RH,RH,a,b));for(let x=n;x<w;x+=n){line(x,-RH,x,-7,'#2a141244',2.4);line(x+2,-RH,x+2,-7,'#ffffff1a',2)}line(0,-RH*.5,w,-RH*.5,'#2a141233',5)}
const gauge=(x,y,r)=>{dot(x,y,r,'#f4f0e0',K,2.4);for(let i=0;i<5;i++){const a=PI*.8+i*PI*.35;line(x+cos(a)*r*.6,y+sin(a)*r*.6,x+cos(a)*r*.82,y+sin(a)*r*.82,K,1.4)}}
const gaugeLive=(x,y,r,v)=>{const a=PI*.8+v*PI*1.4;line(x,y,x+cos(a)*r*.75,y+sin(a)*r*.75,'#e8323c',2.4);dot(x,y,2,K)}
const pipe=(p,w=10,co='#e8a04a')=>{pathL(p,K,w+5);pathL(p,co,w);pathL(p.map((v,i)=>v-(i%2?w*.2:0)),'#ffffff55',w*.25)}
const win=(x,y,w,h,co='#8ad0f0')=>{box(x-5,y-5,w+10,h+10,'#8a5228',K,2.8,4);box(x,y,w,h,vert(y,h,lit(co,.4),co),K,2.2,2);line(x+w/2,y,x+w/2,y+h,'#8a5228',4);line(x,y+h/2,x+w,y+h/2,'#8a5228',4);poly([x+4,y+h-4,x+w*.4,y+3,x+w*.55,y+3,x+14,y+h-4],'#ffffff44')}
const jar=(x,y,co)=>{box(x,y-15,11,15,co,K,1.7,3);box(x+1,y-18,9,4,'#8a5228',K,1.3,1)}
const bunk=(x,y,co)=>{box(x,y-9,78,8,'#8a5228',K,2.2,2);box(x+2,y-17,20,9,'#fff',K,1.8,4);box(x+20,y-17,56,10,co,K,2,4);for(const q of [x,x+72])box(q,y-22,6,30,'#a8703e',K,2,2)}
const ROOM={
 hut(w){box(0,-RH,w,RH,vert(-RH,RH,'#f2c878','#b9793e'));for(let i=0;i<14;i++)pole(6+i*13.4,-RH,-6,6.2,i%2?['#f0d080','#d0a04a','#8a6428']:['#e8c46a','#c09038','#7a5620']);line(0,-88,w,-88,'#7a4a22',5);line(0,-34,w,-34,'#7a4a22',5);win(58,-104,52,42);for(const [x,l] of [[18,30],[30,22],[42,34]]){line(x,-RH,x,-RH+l,K,2);fish(x,-RH+l+8,.62,['#ff8a5a','#6ab8e8','#ffd24a'][x%3],1,x)}shelf(124,-70,50);for(let i=0;i<4;i++)jar(128+i*12,-70,['#e8463a','#ffc93a','#5aa84a','#f0e0c0'][i]);sack(24,-6,.9);box(120,-22,40,15,'#c98a4e',K,2.4,3)},
 gate(w){bricks(0,-RH,w,RH,'#8fb0c4','#4a6a88',26,17);pipe([w-14,-RH,w-14,-88,30,-88],13,'#5ad0b0');gauge(24,-112,12);box(8,-20,w-16,14,'#3a4a68',K,2.4,2);stripes(8,-20,w-16,6)},
 walk(w){boards(w,'#ffb86a','#b8623a');for(let i=0;i<3;i++)win(22+i*92,-108,56,44,'#8adcf4');for(let i=0;i<3;i++){box(12+i*92,-128,4,121,'#7a3f24',K,2);}shelf(174,-46,60);box(180,-64,16,18,'#e8463a',K,2,2);box(200,-60,24,14,'#5ab0d8',K,2,2);for(let i=0;i<10;i++)line(4+i*30,-20,20+i*30,-20,'#ffd9a0',3)},
 mach(w){tiles(w,'#6fa0b8','#2c4a68');box(20,-78,96,71,hor(20,96,'#e8edf6','#8794b0','#46526e'),K,3.4,12);box(32,-66,72,26,'#26324a',K,2.6,5);for(let i=0;i<5;i++)box(28+i*17,-30,9,20,'#3a4460',K,1.8,2);pipe([w-14,-RH,w-14,-46,116,-46],14,'#ffb03a');gauge(140,-98,15);gauge(172,-98,11);stripes(12,-14,w-24,7)},
 kit(w){box(0,-RH,w,RH,vert(-RH,RH,'#ffdf9a','#c98a52'));for(let j=0;j<4;j++)for(let i=0;i<8;i++)if((i+j)%2)box(i*24,-RH+j*20,24,20,'#ffffff34');box(14,-28,72,21,'#4a4358',K,2.6,3);shelf(106,-92,72);for(let i=0;i<5;i++)jar(110+i*13,-92,['#e8323c','#fff3d8','#5aa84a','#ffb52e','#8a5ac0'][i]);box(112,-42,66,9,'#f2ead8',K,2.2,2);for(const x of [118,166])box(x,-33,7,26,'#8a5228',K,2)},
 store(w){bricks(0,-RH,w,RH,'#8f9ab0','#4c566e',26,17);for(const y of [-94,-50]){box(8,y,60,6,'#8a5228',K,2);for(let i=0;i<2;i++)barrel(24+i*28,y,.86,i?'#4a90b8':'#c9582e')}barrel(22,-7,1.05);box(74,-RH+8,10,90,'#5ad0b0',K,2.4,3)},
 shed(w){tiles(w,'#a88a6a','#54402f');for(let i=0;i<3;i++){push(30+i*62,-108,0);box(-24,-12,48,24,'#7a5236',K,2.4,3);pop()}box(118,-34,62,8,'#c98a4e',K,2.4,2);for(const x of [124,170])box(x,-26,6,19,'#8a5228',K,1.8);push(92,-60);dot(0,0,24,'#d9b06a',K,3);dot(0,0,15,null,'#8a5a2a',3);dot(0,0,7,'#5d6a86',K,2);pop();for(let i=0;i<3;i++)line(14+i*13,-40,18+i*13,-9,K,7),line(14+i*13,-40,18+i*13,-9,'#c98a4e',4)},
 med(w){box(0,-RH,w,RH,vert(-RH,RH,'#f4fbf4','#a0ccc8'));for(let i=0;i<8;i++)line(i*28,-RH,i*28,-7,'#ffffff77',2);bunk(10,-14,'#4ab0a0');bunk(10,-62,'#e8705a');box(110,-116,40,40,'#fff',K,2.6,5);box(125,-110,10,28,'#e8323c');box(116,-101,28,10,'#e8323c');win(158,-112,22,36);box(106,-34,40,27,'#e8eef8',K,2.4,3);line(108,-22,144,-22,K,1.6)},
 radio(w){boards(w,'#e88a7a','#8a3a4a');box(12,-60,58,34,'#3a4460',K,3,5);for(let i=0;i<4;i++)dot(22+i*13,-34,4,['#5ad07a','#ffc93a','#e8463a','#8ad8ff'][i],K,1.6);box(12,-26,58,19,'#8a5228',K,2.4,2);box(86,-118,66,50,'#f4e6c8',K,2.8,3);poly([92,-78,104,-98,118,-86,132,-106,146,-90,146,-74,92,-74],'#7ac0a0');line(96,-82,140,-104,'#e8323c',2.2);dot(140,-104,4,'#e8323c',K,1.4)},
 loft(w){box(0,-RH,w,RH,vert(-RH,RH,'#c8f0c0','#5aa07a'));for(let i=0;i<5;i++)line(i*28,-RH,i*28,-7,'#ffffff66',3);for(const y of [-74,-30]){box(10,y,w-20,14,'#a8683a',K,2.4,3)}box(10,-16,w-20,9,'#8a5228',K,2,2)},
 coil(w){tiles(w,'#8a6ad0','#38286e');for(const x of [44,w-44]){box(x-20,-26,40,19,'#5d6a86',K,2.6,3);for(let i=0;i<5;i++)dot(x,-34-i*11,17-i*1.6,'#e8923a',K,2.4,5)}box(w/2-18,-116,36,28,'#26204a',K,2.4,4)},
 top(w){boards(w,'#5fb8d0','#2a6484');for(let i=0;i<2;i++)win(16+i*92,-112,40,52,'#ffe8a0');stripes(6,-18,w-12,11)},
 low(){0},up(){0}
}
const swayLamp=(x,y,l=12)=>{push(x,y,.07*sin(T*2+x));hangLamp(0,0,l);pop()}
const ROOMLIVE={
 hut(w){swayLamp(44,-RH,20);flame(140,-22,16,13,2)},
 gate(w){gaugeLive(24,-112,12,sat((140-WL)/480)+.02*sin(T*9));swayLamp(66,-RH,6)},
 walk(w){for(const x of [104,196])swayLamp(x,-RH,8)},
 mach(w){const v=WHEEL;gear2(68,-53,24,T*3*v,'#e8a04a',10);gear2(44,-44,13,-T*5*v,'#c9d2e4',8);gear2(94,-60,14,-T*5*v+.3,'#c9d2e4',8);gaugeLive(140,-98,15,.15+.55*v+.05*sin(T*8)*v);gaugeLive(172,-98,11,.2+.5*v);for(let i=0;i<3;i++){const y=-84-9*v*sin(T*8+i*2);box(34+i*26,y,12,-76-y,'#d9e2f0',K,1.8,2)}const on=v>.3;dot(172,-66,7,on?'#5ad07a':'#ff4a3a',K,2);lite(172,-66,40,on?'#5ad07a':'#ff4a3a',.7)},
 kit(w){flame(50,-26,42,16);blob([20,-60,24,-36,38,-27,64,-27,78,-36,82,-60],vert(-60,36,'#8d98b4','#3d4660'),K,3.2,.3);dot(51,-60,31,'#ff9a4a',K,2.4,6);for(let i=0;i<3;i++)puff(40+i*11+5*sin(T*2+i),-68-46*((T*.8+i/3)%1),14,i,.35*(1-(T*.8+i/3)%1));swayLamp(140,-RH,8)},
 store(w){for(let i=0;i<3;i++){const e=(T*.9+i/3)%1;dot(79,-40+30*e*e,3,'#8ae4ff',K,1.2)}},
 shed(w){swayLamp(92,-RH,6);push(92,-60,rock.reel||0);for(let i=0;i<4;i++){push(0,0,i*PI/2);box(-3,-24,6,14,'#a9b6cc',K,1.6,2);pop()}pop()},
 med(w){swayLamp(98,-RH,4)},
 radio(w){const a=T*2.4;dot(41,-46,8,'#1a3a2a',K,2);line(41,-46,41+7*cos(a),-46+7*sin(a),'#7affb0',2);for(let i=0;i<3;i++)box(18+i*4,-52+3*sin(T*9+i),3,8,'#7affb0');swayLamp(78,-RH,4)},
 loft(w){for(const [y,n] of [[-74,4],[-30,4]])for(let i=0;i<n;i++){const x=22+i*27,s=.8+.1*sin(T*1.4+i+y);curve([x,y,x+2*sin(T+i),y-22*s],'#2f8a4a',3);for(const d of [-1,1])blob([x,y-12*s,x+d*11,y-22*s,x+d*14,y-13*s,x+d*6,y-8*s],'#5ad06a',K,1.7,.4);if((i+(y<-50?1:0))%2)dot(x,y-24*s,5.4,i%3?'#ff5a4a':'#ffb03a',K,1.7)}lite(w/2,-80,110,'#b8ffb0',.2)},
 coil(w){const on=.4+.6*PULSE;for(const x of [44,w-44])lite(x,-92,46,'#c98aff',on);if(rand(floor(F/5))<.3+.6*PULSE)lightning(44,-92,w-44,-92,'#d9a8ff',.7,floor(F/5),3);for(const x of [44,w-44])dot(x,-92,11,'#ffd8a0',K,2.6)},
 top(w){const a=T*.9;lite(w/2,-60,90,'#ffe27a',.5);gear2(w/2,-30,15,a,'#c9a03e',9)}
}
let o_alarm=0,PULSE=0
const roomPic=r=>{const w=r[2]-r[1];return layer('room_'+r[0],w,RH,()=>{c.translate(0,RH);ROOM[r[0]](w);box(0,-7,w,7,vert(-7,7,...(FLOORS[r[0]]||FLOORS.def)),K,1.6);const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#1a0f2470');g.addColorStop(.34,'#1a0f2400');box(0,-RH,w,RH,g)},2)}
// ---------- Stations: [room, x of the thing, kind, side the thing is on seen from the ball] ----------
const STN={gateW:['gate',72,'valve',1],hutB:['hut',150,'bench',1],turb:['mach',150,'lever',1],turb2:['mach',60,'crank',-1],stove:['kit',84,'stove',-1],prep:['kit',132,'bench',1],pumpS:['store',36,'crank',-1],shedB:['shed',134,'bench',1],shedW:['shed',62,'crank',-1],
 lowL:['low',128,'lever',1],upL:['up',128,'lever',1],spy:['walk',30,'peri',-1],walkD:['walk',250,'desk',1],nurse:['med',128,'bench',1],radioD:['radio',56,'desk',-1],radioV:['radio',134,'lever',1],grow:['loft',92,'plants',1],coilL:['coil',70,'lever',-1],coilR:['coil',140,'crank',1],topV:['top',36,'wheel',-1],topL:['top',126,'lever',1],hatch:['hut',46,'valve',-1]}
const stAt=k=>{const s=STN[k],r=RM(s[0]);return[r[1]+s[1],r[3]-7]},stBall=k=>{const [x,y]=stAt(k);return[x-31*STN[k][3],y]}
const THING={
 wheel(){const a=.45*sin(T*1.3);box(-4,-26,12,26,'#5d6a86',K,2.4,2);push(0,-27,a);dot(0,0,15,null,K,7.4);dot(0,0,15,null,'#e8a04a',3.8);for(let i=0;i<4;i++){const q=i*PI/2+.4;line(0,0,20*cos(q),20*sin(q),K,5);line(0,0,20*cos(q),20*sin(q),'#ffd27a',2.4)}dot(0,0,4,gold,K,1.8);pop()},
 lever(){const a=.02+.28*sin(T*1.7);box(-10,-13,24,13,'#5d6a86',K,2.4,3);line(2,-6,2+34*sin(a),-6-34*cos(a),K,8);line(2,-6,2+34*sin(a),-6-34*cos(a),'#cfd8ea',4);dot(2+34*sin(a),-6-34*cos(a),6,'#e8463a',K,2.2)},
 crank(){box(-2,-32,18,32,'#5d6a86',K,2.4,3);dot(6,-25,11,'#8b97b0',K,2.4);const u=T*6;line(4,-25,4+8*cos(u),-25+8*sin(u),K,6);line(4,-25,4+8*cos(u),-25+8*sin(u),'#cfd8ea',3);dot(4+8*cos(u),-25+8*sin(u),4,'#e8463a',K,1.7)},
 valve(){const a=.7*sin(T*2);box(0,-56,12,56,'#5ad0b0',K,2.4,3);push(-2,-30,a,.62,1);dot(0,0,13,null,K,7);dot(0,0,13,null,'#e8463a',3.6);for(let i=0;i<3;i++){push(0,0,i*PI/3);line(-13,0,13,0,K,4.4);line(-13,0,13,0,'#e8463a',2);pop()}pop()},
 peri(){line(-1,0,-1,-26,K,8);line(-1,0,-1,-26,'#8a5228',4);push(0,-31,.06*sin(T));box(-20,-6,40,12,hor(-20,40,'#ffd27a','#c98a2e'),K,2.6,4);box(14,-8,9,16,'#5d6a86',K,2.4,3);pop()},desk(){box(-12,-18,32,18,'#5d6a86',K,2.6,3);poly([-14,-18,20,-18,16,-26,-6,-26],'#a9b6cc',K,2.4);for(let i=0;i<3;i++)dot(-3+i*7,-22,2,['#e8463a','#ffc93a','#5ad07a'][(i+floor(T*3))%3])},
 stove(){const x=-3+5*cos(T*4);line(x,-41+2*sin(T*4),6+x*.4,-58,K,5);line(x,-41+2*sin(T*4),6+x*.4,-58,'#d9b06a',2.6)},plants(){0},bench(){box(-14,-20,36,20,'#a8703e',K,2.6,3);for(let i=0;i<3;i++)box(-9+i*9,-26,7,7,['#e8463a','#fff3d8','#5aa84a'][i],K,1.5,1)}
}
// ---------- Walls ----------
const STONE=['#a4bccc','#6f8aa6','#46597a'],WARM=['#ffc070','#ee6a3c','#9a2c36']
let PATS={}
const patt=(k)=>PATS[k]??=(()=>{const o=c,v=createCanvas(156,102);c=v.getContext('2d');if(k==='stone'){for(let j=0;j<3;j++)for(let i=-1;i<3;i++){const x=i*78+(j%2?39:0),y=j*34;box(x+2,y+2,74,30,(i+j)%2?'#ffffff1f':'#0a102a18',null,0,6);c.strokeStyle='#1b143355';c.lineWidth=3;c.strokeRect(x,y,78,34)}}else{for(let i=0;i<6;i++){line(i*26,0,i*26,102,'#1b14333a',3);line(i*26+3,0,i*26+3,102,'#ffffff22',2)}for(let i=0;i<6;i++)for(const y of [16,84])dot(i*26+13,y,2.2,'#1b143366')}c=o;return v})()
const hasAt=(x,f)=>PL.some(r=>!PIER[r[0]]&&alive(r)&&S1(r)>=1&&r[3]===f&&x>=r[1]-9&&x<=r[2]+9)
function radii(r,R){const a=hasAt(r[1]-14,r[3]),b=hasAt(r[2]+14,r[3]),up=x=>hasAt(x,r[3]-RH),dn=x=>hasAt(x,r[3]+RH);return[a||up(r[1]+4)?4:R,b||up(r[2]-4)?4:R,b||dn(r[2]-4)?4:R,a||dn(r[1]+4)?4:R]}
function shells(rs,e,f,R){for(const r of rs){const [dx,dy]=slideOf(r);push(dx,dy);c.beginPath();c.roundRect(r[1]-e,r[3]-RH-e,r[2]-r[1]+2*e,RH+2*e,radii(r,R));paint(f);pop()}}
const eaves=(x0,x1,y,col=['#4ac0b8','#1f7a86'],h=50)=>{poly([x0-40,y,x0+16,y-h,x1-16,y-h,x1+40,y],vert(y-h,h,...col),K,6);const n=round((x1-x0)/26);for(let i=0;i<=n;i++){const u=i/n;line(mix(x0+16,x1-16,u),y-h+4,mix(x0-34,x1+34,u),y-3,'#0a102a33',4)}for(const v of [.35,.68]){const q=y-h*(1-v);line(x0+16-56*v+4,q,x1-16+56*v-4,q,'#ffffff2e',4)}box(x0+8,y-h-9,x1-x0-16,12,lit(col[0],.25),K,4,5)}
function thatch(x0,x1,y,s=1){const mx=(x0+x1)/2;poly([x0-44,y+16,x0-6,y-22*s,mx,y-86*s,x1+6,y-22*s,x1+44,y+16],vert(y-86*s,100,'#ffe08a','#d9a03e','#a86c24'),K,6);for(let i=0;i<=22;i++){const u=i/22,x=mix(x0-38,x1+38,u);line(mix(mx,x,.12),y-80*s+6,x,y+12+5*(i%2),i%2?'#8a5a1e77':'#fff2b066',4)}for(const v of [.45,.8])curve([mix(mx,x0-40,v),y-84*s+96*s*v,mx,y-84*s+80*s*v,mix(mx,x1+40,v),y-84*s+96*s*v],'#8a5a1e88',4);box(mx-26,y-95*s,52,14,'#c98a4e',K,4,6)}
function deckRail(x0,x1,y,back){for(let x=x0;x<=x1+1;x+=(x1-x0)/max(1,round((x1-x0)/40)))box(x-3,y-34,6,34,'#e0b070',K,2.4,2);line(x0-4,y-34,x1+4,y-34,K,9);line(x0-4,y-34,x1+4,y-34,'#ffd890',5)}
function damWall(){if(L<2)return;const y=wallTop();if(y>110)return
 const P=[-352,470,-318,260,-284,60,-268,y,-206,y,-206,470];poly(P,grad(-330,y,130,470-y,...STONE),K,8);c.save();c.beginPath();for(let i=0;i<P.length;i+=2)i?c.lineTo(P[i],P[i+1]):c.moveTo(P[i],P[i+1]);c.closePath();c.fillStyle=c.createPattern(patt('stone'),'repeat');c.fill();c.restore()
 for(let i=0;i<9;i++){const v=mix(y+60,400,rand(i*3)),x=-268-(v-y)*.17+20*rand(i);blob([x,v,x+16,v-8,x+34,v,x+18,v+9],'#5a9a5a88',null,0,.6)}
 box(-280,y-14,86,20,vert(y-14,20,'#dfe8f2','#8a98b4'),K,5,5);for(let i=0;i<3;i++)dot(-262+i*25,y-4,3.4,'#5d6a86',K,1.6)
 if(L>=3){for(let i=0;i<3;i++)box(-278+i*30,y-34,20,22,'#aebfd0',K,4,3)}
 // the water gate in the wall
 const k=UPS.gate??0;if(y>-22)return;for(const q of [-300,-274]){line(q,0,q,-206,K,11);line(q,0,q,-206,'#8b97b0',5.4)}box(-310,-216,46,14,'#5d6a86',K,4,4);line(-287,-206,-287,-106-76*k,K,4);box(-300,-112,30,116,'#5d6a86',K,4.4,3);box(-296,-106-76*k,22,104,vert(-106-76*k,104,'#ffd24a','#d98a2a'),K,3.6,3);stripes(-296,-24-76*k,22,16)
 for(const [x,v,s,kk,sd] of rock.wall||[])stoneCrack(x+30,v,s*2.4,sd)}
function stoneCrack(x,y,s,sd){push(x,y,0,s);for(let i=0;i<4;i++){const a=[-1.75,1.4,-.7,2.4][i]+.4*(rand(i+sd)-.5),l=i<2?62:34,P=[0,0];for(let j=1;j<=5;j++)P.push(cos(a)*l*j/5+11*(rand(i*7+j*3+sd)-.5),sin(a)*l*j/5+9*(rand(i*5+j+sd)-.5));curve(P.map((v,k)=>k%2?v+2.5:v+2.5),'#dfeaf455',6);for(let j=1;j<=5;j++)line(P[j*2-2],P[j*2-1],P[j*2],P[j*2+1],'#141024',max(1.6,7-j*1.1));const m=4;line(P[m],P[m+1],P[m]+15*cos(a+1.1),P[m+1]+15*sin(a+1.1),'#141024',2.4)}pop()}
function hull(){
 const rs=PL.filter(r=>alive(r)&&S1(r)>0&&!PIER[r[0]]),hutOnly=L<=2,lo=rs.filter(r=>LOW[r[0]]&&!(hutOnly&&r[0]==='hut')),hi=rs.filter(r=>!LOW[r[0]])
 // the rock and the pipe under the dam
 if(L>=2&&!SILO){const k=L===2?S1(RM('gate')):1;if(k>=1){pipe([-300,ok('kit')?204:160,L>=4?330:128,ok('kit')?204:L>=4?204:160],30,'#7d93ae');if(L<4)pipe([128,160,200,128],30,'#7d93ae')}}
 damWall()
 if(hutOnly){const h=RM('hut');box(h[1]-14,-RH-8,h[2]-h[1]+28,RH+20,'#8a5a34',K,7,8);for(let i=0;i<8;i++)box(h[1]-14,-RH+i*17,h[2]-h[1]+28,8,'#ffffff14');for(const x of [h[1]-22,h[2]+22])pole(x,-RH-10,70,9);box(h[1]-40,4,h[2]-h[1]+80,16,vert(4,16,'#d9a45e','#8a5a34'),K,5,4)}
 if(lo.length){const g=vert(-RH-30,2*RH+60,...STONE);shells(lo,31,K,16);shells(lo,25,g,11);shells(lo,25,c.createPattern(patt('stone'),'repeat'),11)}
 if(hi.length){const g=vert(-4*RH-30,3*RH+30,...WARM);if(!ok('radio')&&ok('walk')){const r=RM('walk')}
  shells(hi,31,K,16);shells(hi,25,g,11);shells(hi,25,c.createPattern(patt('warm'),'repeat'),11)}
 // the ledge between the two levels: everything above it is the high level
 if(ok('walk')){const x1=ok('mach')?330:134;box(-212,-RH-16,x1+212,26,vert(-RH-16,26,'#f4f8ff','#a4b2cc'),K,5,6);stripes(-204,-RH-8,x1+196,10)}
 roofs()
 for(const r of rs)roomAt(r)
 if(hutOnly){const h=RM('hut');thatch(h[1],h[2],-RH-6)}
}
function roofs(){const top=k=>ok(k)&&!hasAt((RM(k)[1]+RM(k)[2])/2,RM(k)[3]-RH)
 if(top('walk')){eaves(-60,104,-2*RH-24,['#4ac0b8','#1f7a86'],46);deckRail(-196,-84,-2*RH-24)}else if(ok('walk')&&!ok('loft'))deckRail(-196,-90,-2*RH-24)
 if(top('mach')&&L>=4)deckRail(122,320,-RH-24);if(top('med'))deckRail(122,318,-2*RH-24);if(top('coil'))deckRail(122,318,-3*RH-24);if(top('loft'))deckRail(-206,-92,-3*RH-24)
 if(top('radio')){eaves(-60,104,-3*RH-24,['#ffcf5a','#d9762e'],48)}
 if(ok('radio')&&L<12)antenna(70,-3*RH-70,92)
 if(ok('coil'))for(const x of [160,250]){const y=-3*RH-24;box(x-15,y-16,30,18,'#5d6a86',K,4,4);for(let i=0;i<4;i++)dot(x,y-24-i*13,17-i*2.4,'#e8923a',K,3,6);dot(x,y-82,13,radial(x,y-82,14,'#ffffff','#c9b0ff','#6a4ac0'),K,3.4);lite(x,y-82,60,'#b88aff',.4+.6*PULSE)}
 if(top('top')){const y=-4*RH-24;eaves(-60,104,y+4,['#4ac0b8','#1f7a86'],34);box(-14,y-96,72,68,vert(y-96,68,'#fff8d0','#ffd86a'),K,5,5);for(const x of [10,34])line(x,y-94,x,y-30,'#8a5a1e',4);poly([-30,y-94,22,y-146,74,y-94],vert(y-146,54,'#ff7a5a','#b02a3a'),K,6);dot(22,y-148,8,gold,K,4);lite(22,y-62,170,'#ffe89a',.8*(UPS.beam??1));beam()}}
let BEAMA=0
function beam(){const k=UPS.beam??1;if(k<=.02)return;const y=-4*RH-86,a=UPS.beamA??(.12+.34*sin(T*.45)),d=UPS.beamD??1;push(22,y,0,d,1);c.rotate(a);adding(()=>{alpha(.38*k);poly([30,-18,1500,-190,1500,190,30,18],grad(0,0,1500,0,'#fff6cc','#ffeeb055','#ffeeb000'))});pop()}
function roomAt(r){const w=r[2]-r[1],[dx,dy]=slideOf(r);push(dx,dy);push(r[1],r[3]);box(-7,-RH-5,w+14,RH+10,'#2a2036',K,5,5);c.save();c.beginPath();c.rect(0,-RH,w,RH);c.clip();c.drawImage(roomPic(r),0,-RH,w,RH);ROOMLIVE[r[0]]?.(w);c.restore();pop();pop()}
const lampCol={med:'#fff4e0',loft:'#c0ffb0',coil:'#c98aff',mach:'#ffd08a',gate:'#a8e8ff',store:'#a8e8ff'}
function shade2(){ // a room without power, alarm light, and the water inside it: all of it over furniture and people
 const S=VAL[pal];for(const r of PL){if(!alive(r)||S1(r)<1)continue;const k=r[0],p=power(k),w=r[2]-r[1],x0=PIER[k]?r[1]-14:r[1],w0=PIER[k]?0:w
  if(w0){if(p<.98){push();alpha(p<=0?.78:.72*(1-p));box(r[1],r[3]-RH,w,RH,'#060a22');pop()}else lite(r[1]+w/2,r[3]-RH*.62,w*.62,lampCol[k]||'#ffc06a',.17,RH*.8)
   if(o_alarm>0){const q=.5+.5*sin(T*9);push();alpha(.28*o_alarm*q);box(r[1],r[3]-RH,w,RH,'#ff2a1a');pop()}
   const f=flood[k]??(LOW[k]?sat((r[3]-INW)/RH):0);if(f>.005){const h=RH*f,y=r[3]-h,full=f>.985,A=full?0:3.4;c.save();c.beginPath();c.rect(r[1],r[3]-RH,w,RH);c.clip();const P=[r[1],r[3]],Q=[];for(let i=0;i<=8;i++){const x=r[1]+w*i/8,v=y+A*sin(T*5+i*1.3+r[1]);P.push(x,v);Q.push(x,v)}P.push(r[2],r[3]);poly(P,vert(y,max(h,60),S.w[1]+'b0',S.w[2]+'d0'));if(!full){curve(Q,K,7);curve(Q,S.w[0],4.4)}
    for(let i=0;i<5;i++)bub(r[1]+w*rand(i*3+r[1]),r[3]-h*((T*.4+i/5)%1),3+2*rand(i),.7)
    if(f>.8)for(let i=0;i<2;i++){const u=((T*(.05+.03*i)*(i%2?1:-1)+rand(r[1]+i*7))%1+1)%1;fish(r[1]+w*u,r[3]-30-60*rand(i*5+r[1])*f,.8,['#ffb03a','#7ae0d0','#ff8aa0','#b8e04a'][abs(round(r[1]/10)+i)%4],i%2?1:-1,i)}
    if(f>.2){for(let i=0;i<2;i++){const u=r[1]+w*(.25+.45*i)+8*sin(T*.7+i*2),v=max(y,r[3]-RH+18);push(u,v+4+3*sin(T*1.7+i),.16*sin(T*1.1+i));i?barrel(0,14,.7):crate(0,12,24);pop()}}c.restore()}}}}
function bulkheads(){ // a post between two rooms: an open doorway, or a shut door
 for(const r of PL){if(!alive(r)||S1(r)<1||PIER[r[0]])continue;const n=PL.find(q=>q!==r&&alive(q)&&S1(q)>=1&&q[3]===r[3]&&abs(q[1]-r[2])<9);if(!n)continue;const x=(r[2]+n[1])/2,y=r[3],k=doors[r[0]+n[0]]??0,st=LOW[r[0]]
  box(x-6,y-RH,12,RH-84,hor(x-6,12,...(st?['#dfe6f2','#8a97b4','#4d5a78']:['#ffd8a0','#c9702e','#7a3024'])),K,2.6);box(x-9,y-88,18,9,'#ffc93a',K,2.4,2);box(x-8,y-9,16,9,'#8a97b4',K,2.4,2)
  if(k>0){box(x-7,y-84,14,75*k,hor(x-7,14,'#ffe08a','#e8842a','#8a4a1e'),K,3,3);if(k>.9){dot(x,y-46,11,null,K,6);dot(x,y-46,11,null,'#e8463a',3)}}}}
function ladders(){const l=(x,a,b)=>{const w=10;for(const [q,z] of [[K,6.4],['#ffc93a',3.2]]){line(x-w,a,x-w,b,q,z);line(x+w,a,x+w,b,q,z)}for(let v=a+10;v<b-2;v+=15){line(x-w,v,x+w,v,K,5);line(x-w,v,x+w,v,'#ffe08a',2.4)}}
 if(ok('kit'))l(-62,-44,RH-7);if(ok('walk'))l(-62,-RH-44,-7);if(ok('radio'))l(-44,-2*RH-44,-RH-7);if(ok('top'))l(-44,-3*RH-44,-2*RH-7);if(L>=7&&ok('low')&&ok('up'))l(336,-RH-38,RH-7)}
// ---------- The two piers ----------
const PIERX=462
function pierLamp(x,y,s,k=1){line(x,y,x,y-92,K,12);line(x,y,x,y-92,'#cfd8ea',6);const co=['#5a5f70','#ff4a3a','#4affa0'][s]||'#5a5f70',on=s>0?1:0;poly([x-21,y-92,x+21,y-92,x+14,y-104,x-14,y-104],'#5d6a86',K,4);box(x-17,y-130,34,38,on?radial(x,y-111,26,'#ffffff',co,lit(co,-.35)):co,K,5,8);poly([x-24,y-128,x,y-152,x+24,y-128],'#ffc93a',K,5);if(on){const q=s===1?.7+.3*sin(T*8):1;lite(x,y-111,150*k,co,.95*q);lite(x,y-111,46,'#ffffff',.7*q)}}
function pierBack(k){const r=RM(k);if(!alive(r)||S1(r)<=0)return;const [dx,dy]=slideOf(r),y=r[3],hi=k==='up';push(dx,dy)
 for(const x of hi?[342,452]:[330,398,456]){const y1=hi?268:268;box(x-7,y,14,y1-y,hor(x-7,14,'#d9a45e','#7a4a28'),K,4,3);if(hi)for(let v=y+44;v<ROADY-30;v+=66)line(x-7,v,x+7,v-8,'#e8d8a8',4)}
 if(hi){beam2(342,y+118,452,y+20,8);beam2(452,y+118,342,y+20,8)}
 for(const x of [312,398])box(x-3,y-106,7,106,'#a8703e',K,3,2);for(let i=0;i<4;i++)poly([300+i*28,y-112,328+i*28,y-112,330+i*28,y-92,316+i*28,y-84,302+i*28,y-92],i%2?'#fff3e0':hi?'#ff6a4a':'#4ab0c8',K,3.4);box(298,y-120,116,12,hi?'#c9382e':'#2a7a9a',K,4,4)
 deckRail(408,452,y-8);pop()}
function pierDeck(k){const r=RM(k);if(!alive(r)||S1(r)<=0)return;const [dx,dy]=slideOf(r),y=r[3];push(dx,dy);box(300,y-9,178,18,vert(y-9,18,'#e8b870','#9a6238'),K,5,4);for(let x=318;x<474;x+=20)line(x,y-7,x,y+7,'#5a2f1866',2.6);for(const x of [316,470])dot(x,y+13,8,'#3a3448',K,3);pierLamp(PIERX,y-9,LAMPS[k==='low'?0:1]);pop()}
function waterWheel(x,y,r,a,v){for(const d of [-1,1]){line(x,y,x+d*44,ROADY+80,K,17);line(x,y,x+d*44,ROADY+80,'#8a5a34',10)}
 push(x,y,a);dot(0,0,r,null,K,17);dot(0,0,r,null,'#c98a4e',10);dot(0,0,r*.62,null,K,11);dot(0,0,r*.62,null,'#a8703e',6);for(let i=0;i<10;i++){push(0,0,i*TAU/10);line(0,0,0,-r,K,9);line(0,0,0,-r,'#d9a45e',5);poly([-17,-r-10,17,-r-10,13,-r+15,-13,-r+15],'#e0b070',K,3.4);pop()}dot(0,0,17,'#8a93a8',K,4);dot(0,0,6,'#ffc93a',K,2.4);pop()
 if(v>.05){const S=VAL[pal];for(let i=0;i<9;i++){const e=(T*1.5+i/9)%1;dot(x-r*.8-6+14*sin(i*3)+20*e,y-r*.6+(r*2.1)*e*e,(8-4*e)*v,S.w[0],K,1.8)}curve([330,y-r*1.1,x-r*.8,y-r*1.12,x-r*.5,y-r*.7],K,24*v+4);curve([330,y-r*1.1,x-r*.8,y-r*1.12,x-r*.5,y-r*.7],S.w[1],20*v);curve([330,y-r*1.14,x-r*.8,y-r*1.16,x-r*.5,y-r*.74],S.w[0],7*v)}}
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
function bunting(){if(rock.noflags)return;const N=crewFlags();if(L<=2){flagOf('eg',128,-RH-14,38,{pole:78});return}
 const tx=ok('top')?22:L>=9?22:20,ty=ok('top')?-4*RH-168:ok('radio')?-3*RH-84:-2*RH-90,q=ceil(N.length/2);line(tx,ty+46,tx,ty-16,K,9);line(tx,ty+46,tx,ty-16,'#e0d0a8',5);flagLine(tx,ty,-262,wallTop()-12,24,N.slice(0,q).reverse(),27);flagLine(tx,ty,L>=7?430:L>=4?316:120,L>=7?-RH-128:L>=6?-2*RH-40:L>=4?-RH-40:-RH-30,22,N.slice(q),27);flagOf('eg',tx,ty-14,40,{pole:30})}
// weapons. a = aim, q = seconds since the last shot
function turret(k,x,y,d,a,q,co='#ffc93a'){const kick=q<.4?exp(-9*q)*10:0;push(x,y)
 if(k==='mort'){box(-26,4,52,24,vert(4,24,'#8b97b0','#4a5672'),K,4.4,6);push(0,2,a);box(-12-kick,-19,66,38,vert(-19,38,'#6ad0c0','#1f7a86'),K,4.4,7);box(44-kick,-24,16,48,'#ffc93a',K,4,4);box(-14-kick,-14,10,28,'#26324a',K,3,3);pop();dot(0,8,11,co,K,3.6)}
 else{line(0,0,-13,30,K,12);line(0,0,13,30,K,12);line(0,0,-13,30,'#8a5a34',6);line(0,0,13,30,'#8a5a34',6);push(0,0,a)
  if(k==='harp'){box(-22-kick,-7,68,14,vert(-7,14,'#e8b870','#8a5a34'),K,3.4,3);curve([40-kick,-40,56-kick,0,40-kick,40],K,12);curve([40-kick,-40,56-kick,0,40-kick,40],'#cfd8ea',6);const b=q<.5?48-kick:-4;line(40-kick,-38,b,0,K,4);line(40-kick,38,b,0,K,4);line(40-kick,-38,b,0,'#fff',1.8);line(40-kick,38,b,0,'#fff',1.8);if(q>.5)c.drawImage(I.x_bolt,-14,-9,90,14)}
  else if(k==='flak'){box(-24,-13,34,26,'#5d6a86',K,3.4,5);for(const v of [-8,8])box(2-kick,v-5,56,10,vert(v-5,10,'#cfd8ea','#5d6a86'),K,3,3);for(const v of [-8,8])box(50-kick,v-6,8,12,'#ffc93a',K,2.4,2);if(q<.09)lite(66,0,60,'#ffd27a',1)}
  else if(k==='zap'){for(let i=0;i<4;i++)dot(4+i*10,0,6,'#e8923a',K,2.4,15-i*2);dot(46,0,9,'#d9b0ff',K,3);lite(46,0,40,'#b88aff',.6)}pop();dot(0,0,13,co,K,4);dot(0,0,5,'#5d6a86',K,2)}
 pop();const m=k==='mort'?56:58;return[x+m*cos(a),y+m*sin(a)]}
// ---------- Boats ----------
// a long rescue boat. (x,y) = its middle on the water line; crew: [[country, x, act, mood, facing], …]
function skiff(x,y,o={}){const d=o.d??1,co=o.co||['#ffce5a','#e8762e','#8a3a24'],b=5*sin(T*2.2+x*.004)*(1+GUST);push(x,y+b,(o.a??0)+.025*sin(T*1.8+x*.01)*(1+GUST*1.6))
 ARMK='·b';for(const [n,u,act,mood,f,air] of o.crew||[])crewBall(n,{x:u,y:-6,k:'act',act,mood,d:f??d,air:air||0});ARMK=''
 push(0,0,0,d,1);blob([-122,-26,-104,18,-60,30,60,30,112,10,140,-40,96,-16,-90,-14],vert(-40,72,...co),K,6,.35);curve([-112,-13,0,-4,122,-24],'#fff3d0',6);line(-84,10,88,8,'#ffffff44',5)
 if(o.motor!==0){box(-138,-46,30,24,'#e8463a',K,4,5);dot(-122,-34,6,'#cfd8ea',K,2);line(-136,-28,-196,24,K,9);line(-136,-28,-196,24,'#a9b6cc',4.4);if((o.v??1)>.05)for(let i=0;i<9;i++){const e=(T*2.6+i/9)%1;dot(-200-90*e*(o.v??1),22-40*sin(e*PI)*rand(i)+4,8-6*e,'#ffffff',VAL[pal].w[1],1.6)}}
 if(o.lamp){line(118,-34,126,-66,K,6);line(118,-34,126,-66,'#8a5a34',3);dot(127,-72,10,'#fff3b0',K,3);lite(127,-72,120,'#ffe27a',.9)}pop();pop();return b}
