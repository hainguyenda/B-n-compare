// ===================== Inside the cabins. Every one has its own wall, its own furniture and its own light =====================
const wall=(w,a,b,m)=>box(-20,-RH-20,w+40,RH+30,m?vert(-RH,RH,a,m,b):vert(-RH,RH,a,b))
const ribs=(w,co,n=9,lw=5)=>{for(let i=0;i<=n;i++){const x=w*i/n;curve([w/2+(x-w/2)*.35,8,x,-60,w/2+(x-w/2)*.62,-RH-8],co,lw)}}
const foam=(w,co,n=26,sd=1)=>{for(let i=0;i<n;i++)dot(w*rand(i*3+sd),-RH*rand(i*7+sd),4+11*rand(i*5+sd),co,'#ffffff22',1.4)}
const hexes=(w,co,s=17)=>{for(let j=0;j<7;j++)for(let i=-1;i<w/(s*1.7)+1;i++){const x=i*s*1.74+(j%2)*s*.87,y=-j*s*1.5,p=[];for(let k=0;k<6;k++)p.push(x+s*sin(k*PI/3),y-s*cos(k*PI/3));poly(p,null,co,2.4)}}
const jar=(x,y,co,h=17)=>{blob([x-7,y,x-8,y-h*.6,x-4,y-h,x+4,y-h,x+8,y-h*.6,x+7,y],hor(x-8,16,'#ffffffdd',co,co),K,2,.4);dot(x,y-h-1,4.6,'#ffcaa6',K,1.6,2.4)}
const ledge=(x,y,w,co=CORAL)=>{blob([x,y-3,x+w*.5,y-5,x+w,y-3,x+w-3,y+5,x+w*.5,y+3,x+3,y+5],vert(y-5,11,...co),K,2,.4);for(const u of [.2,.8])curve([x+w*u,y+4,x+w*u+(u<.5?-4:4),y+11,x+w*(u<.5?.04:.96),y+15],K,4.4)}
Object.assign(ROOM,{
 // the pilot's bubble: sand-gold glass, shell shelves, a star chart scratched on a big scale
 cab(w){wall(w,'#ffdca0','#c7763f','#f0a860');ribs(w,'#b8622a44',8,7);foam(w,'#fff3d022',14,4);
  dot(112,-84,30,radial(112,-84,31,'#fff6da','#ffb98a','#b04a5a'),K,3.4);dot(112,-84,20,vert(-104,40,'#c8fbff','#2f9ac8'),K,2.8);curve([100,-90,106,-98,116,-100],'#ffffffcc',4);for(let i=0;i<8;i++)dot(112+25*cos(i*PI/4),-84+25*sin(i*PI/4),2.6,'#fff',K,1);
  fan(42,-72,38,0,['#fff6e4','#f8dcb8','#d9a878'],5,1.05);poly([24,-86,34,-98,44,-90,56,-102],null,'#d8405a',3);dot(56,-102,3,'#d8405a');ledge(12,-52,60);for(let i=0;i<3;i++)jar(24+i*18,-56,['#ff8aa0','#7ae0d0','#ffd070'][i],15);
  blob([12,-7,10,-28,22,-36,50,-36,62,-28,60,-7],vert(-36,30,...CORAL),K,2.6,.3);for(const u of [24,36,48])line(u,-33,u,-9,'#8a2250aa',2);pearl(36,-21,4.4,0);branch(178,-104,26,['#ffd8b0','#ff9a5a','#b84a2a'],5,.2,2)},
 dome(w){0},
 // the airlock: inside of a mussel, blue-black and silver
 lock(w){wall(w,'#5a6ad0','#151a4a');for(let i=0;i<7;i++){c.beginPath();c.ellipse(w/2,4,10+i*8,26+i*19,0,PI,TAU);paint(null,i%2?'#aab8ff66':'#0a0e3066',3.4)}curve([14,-20,8,-66,22,-108],'#dfe8ff66',5);pearl(w/2,-94,9,0);dot(w/2,-94,13,null,'#aab8ff',2.4)},
 // the pump room: a conch full of blue-green water pipes that are living tubes
 aft(w){wall(w,'#7af0dc','#176a80','#2fb0b0');foam(w,'#ffffff1e',20,2);
  for(const [p,q,co] of [[[14,-128,20,-74,8,-40,40,-34],14,'#ff8a8a'],[[w-12,-96,w-22,-60,w-12,-30,w-20,0],14,'#ffd07a'],[[30,-120,56,-108,50,-70,70,-60],9,'#b48aff']]){curve(p,K,q+6);curve(p,co,q);curve(p.map((v,i)=>i%2?v:v-q*.2),'#ffffff77',q*.24)}
  conch(98,-88,.68,.12,['#fff0d8','#ffb08a','#c25068']);tube(74,-7,22,24,CORAL,-.1);tube(98,-7,26,34,['#ffe6a8','#ffae5a','#c2602e']);tube(122,-7,20,20,CORAL,.12);starfish(156,-72,13,.3,VIO)},
 // the engine: a nautilus, warm orange with a spiral that turns
 eng(w){wall(w,'#ffb07a','#8a2a4a','#f0624e');for(let i=0;i<9;i++){const a=PI+i*PI/8;line(w/2,-54,w/2+140*cos(a),-54+140*sin(a),'#7a1f3a55',5)}for(const r of [104,84])dot(w/2,-54,r,null,'#ffd9a055',4)},
 // the galley: a sunny scallop with ribs, shell pots, hanging kelp and a clay vent for a stove
 gal(w){wall(w,'#fff0b8','#f08a5a','#ffc27a');for(let i=0;i<=10;i++){const a=PI*1.03+i*PI*.94/10;line(w/2,20,w/2+190*cos(a),20+190*sin(a),i%2?'#ffffff55':'#d9603a44',9)}
  poly([20,0,30,-22,84,-22,94,0],hor(20,74,'#8a5a78','#5a3458','#341c40'),K,3);dot(58,-24,25,'#2a1230',K,2.4,5);for(const u of [32,84])barna(u,-3,8);
  ledge(136,-92,84,['#ffe0c8','#ff9a88','#b8405a']);for(let i=0;i<4;i++)fan(148+i*20,-95,14,0,[['#fff','#ffd0e0','#e0709a'],['#fff8d8','#ffd070','#c9803a'],['#e8fff8','#8ae8d8','#2f9a98'],['#fff','#d8c8ff','#8a68d8']][i],5);
  blob([128,-34,132,-42,176,-45,222,-42,226,-34,176,-30],vert(-45,15,...PEARL),K,2.8,.3);tube(150,-4,17,28,['#ffd0b0','#ff8a70','#a83a58']);tube(204,-4,17,28,['#ffd0b0','#ff8a70','#a83a58']);dot(170,-47,8,'#ff9a5a',K,2,5);urchin(194,-48,4.6,0,VIO,9)},
 // the lookout: a purple sponge tower with round holes
 tow(w){wall(w,'#c8a0ff','#4a2a98','#8a5ae0');for(let i=0;i<20;i++){const x=w*rand(i*3+2),y=-RH*rand(i*7+1),r=3+6*rand(i*5);dot(x,y,r,'#2a1468aa','#d8c0ff55',2)}cushion(22,-7,14,['#ffc8e8','#ff7ab8','#a82a78']);barna(100,-7,8);starfish(88,-104,10,.4,['#fff0b0','#ffc04a','#c2702a'])},
 // the pearl room: racks of glowing pearls on a velvet clam
 torp(w){wall(w,'#ff9ad0','#54186a','#b03a98');for(let i=0;i<8;i++){const x=16+i*33;curve([x,4,x+10,-60,x-4,-140],'#ffd0f044',7)}for(let j=0;j<2;j++){ledge(22,-46-j*36,112,VIO);for(let i=0;i<4;i++)pearl(36+i*27,-61-j*36,9.6,.25)}
  for(const [y,co] of [[-84,CORAL],[-36,AQUA]]){fan(w-24,y,27,-PI/2,co,6,1.2);dot(w-28,y,9,'#2a0f3a',K,2.4)}cushion(150,-7,15,AQUA)},
 // the dock: a cluster of bubbles with a moon pool
 dock(w){wall(w,'#c8fff4','#1a6a9a','#52c8d8');foam(w,'#ffffff2e',30,7);for(const [x,y,r] of [[34,-52,18],[172,-98,26]])dot(x,y,r,'#ffffff18','#ffffff66',2.4);
  dot(72,-92,27,radial(72,-92,28,'#8affd0','#1f7a78','#0c2f4a'),K,4);for(let i=0;i<10;i++)dot(72+27*cos(i*.628),-92+27*sin(i*.628),3.4,'#ffcaa6',K,1.6);branch(196,-44,56,['#ffc0d8','#ff6a9a','#a02a68'],4,0,3);for(let i=0;i<3;i++)pearl(w-40+i*0,-38+0*i,0.01,0);ledge(w-62,-40,48)},
 // the sick bay: mother-of-pearl oyster, beds are soft clams with mantle pillows
 med(w){wall(w,'#ffffff','#a8c8f0','#ffe4f2');for(let i=0;i<9;i++)curve([-6,-14-i*17,w*.3,-26-i*17,w*.7,-8-i*17,w+6,-20-i*17],['#ffc8e055','#b8e8ff66','#d8c8ff66'][i%3],8);
  for(const x of [10,110]){const co=x<50?['#dffff6','#6ad8c0','#2a8a8a']:['#ffe6ec','#ff9ab0','#c04a78'];blob([x,-14,x+8,-28,x+44,-31,x+80,-28,x+88,-14,x+66,-5,x+22,-5],vert(-31,27,...co),K,2.8,.45);for(let i=1;i<6;i++)line(x+12+i*11,-28,x+18+i*9,-8,co[2]+'88',2.2);blob([x+6,-28,x+20,-34,x+44,-31,x+70,-34,x+84,-27,x+44,-24],'#ffffff',K,2.2,.6);dot(x+17,-36,11,'#ffffff',K,2,6)}
  dot(104,-84,22,radial(104,-84,23,'#ffffff','#ffeef6','#d8b8e8'),K,3);box(99,-97,10,26,'#ff4a68',K,1.6,4);box(91,-89,26,10,'#ff4a68',null,0,4);box(100.6,-95,7,22,'#ff4a68');ledge(20,-66,44,['#ffffff','#d8c8ff','#8a78c8']);for(let i=0;i<3;i++)jar(29+i*13,-70,['#8ae8d8','#ff9ab8','#ffd890'][i],13);tube(186,-6,15,30,['#fff','#c8b0ff','#7a5ac8'],.1)},
 // the garden: a green anemone bulb
 gard(w){wall(w,'#d8ffa0','#12604a','#4cc07a');for(let i=0;i<7;i++){const x=w*(i+.5)/7;blob([x-15,6,x-20,-60,x,-128,x+20,-60,x+15,6],'#ffffff12','#c8ffb044',2.4,.5)}for(let i=0;i<3;i++){const x=37+i*52;blob([x-22,-6,x-24,-24,x-15,-31,x+15,-31,x+24,-24,x+22,-6],vert(-31,26,...[CORAL,SHELL,VIO][i]),K,2.8,.35);dot(x,-30,17,'#4a2a3a',K,1.8,4)}},
 // the crystal grotto: facets that catch the storm
 coil(w){wall(w,'#6a4ae8','#160a4a','#4428b0');for(const [p,co] of [[[0,-50,24,-106,70,-70,40,-20],'#a88aff44'],[[66,-136,w-66,-136,w/2,-84],'#e0c8ff44'],[[w,-50,w-24,-106,w-70,-70,w-40,-20],'#6ae0ff33'],[[70,-70,w/2,-84,w-70,-70,w/2,-34],'#ffffff18']])poly(p,co,'#c8b0ff66',2);
  for(const x of [44,w-44])for(const [u,h,q] of [[-14,40,-.3],[14,46,.26],[0,72,0]]){push(x+u,-6,q);poly([-9,0,-10,-h*.72,0,-h,10,-h*.72,9,0],hor(-10,20,'#e8ffff','#6ae8ff','#5a4ae0'),K,2.8);poly([-5,-3,-5,-h*.7,0,-h*.86,0,-3],'#ffffff88');pop()}},
 // the fishing bay: a wave of kelp green, a giant spool made of a snail shell
 bay(w){wall(w,'#b8f0a8','#0f5a5a','#3fa87a');for(let i=0;i<6;i++)curve([-10,-20-i*22,60,-40-i*22,140,-10-i*22,w+10,-34-i*22],'#ffffff22',7);
  blob([20,-6,30,-22,102,-22,112,-6],vert(-22,16,...CORAL),K,2.8,.3);ledge(142,-84,74,['#e8fff0','#8ad8a0','#2a7a68']);for(let i=0;i<4;i++)starfish(152+i*18,-93,8,i,[CORAL,AQUA,VIO,SHELL][i]);curve([206,-80,216,-56,204,-34],K,7);curve([206,-80,216,-56,204,-34],'#e8d090',3.6)},
 // the heart: a sun urchin, night blue wall
 core(w){wall(w,'#3a6ae8','#0a0a3a','#1c2f98');for(let i=0;i<14;i++){const a=i*TAU/14;poly([w/2+30*cos(a-.1),-62+30*sin(a-.1),w/2+150*cos(a),-62+150*sin(a),w/2+30*cos(a+.1),-62+30*sin(a+.1)],i%2?'#6affe822':'#ffffff10')}for(const d of [-1,1]){branch(w/2+d*76,-6,64,['#ffd0f0','#ff70c0','#9a2a90'],d+4,0,3)}},
 // the chart room: back of a turtle, hex plates, a map drawn on a ray skin
 map(w){wall(w,'#ffd890','#5a3a28','#b8803a');hexes(w,'#5a331866',19);dot(60,-76,44,'#0a2f2a',K,4);dot(60,-76,48,null,'#ffb07a',5);dot(60,-76,51,null,K,2.4);
  blob([116,-96,146,-116,176,-94,168,-62,148,-46,124,-62],vert(-116,70,'#fff6d8','#e8c088'),K,2.8,.3);poly([124,-72,138,-92,150,-80,166,-94],null,'#2f8ac0',4);starfish(140,-68,6,0,CORAL);cushion(147,-7,29,AQUA)}
})
Object.assign(ROOMLIVE,{
 cab(w){hangLamp(160,-RH+12,8);for(let i=0;i<2;i++)bub(26+5*sin(T*2+i),-40-60*((T*.35+i*.5)%1),3+i,.8)},
 lock(w){const on=o_alarm>0&&sin(T*14)>0,co=on?'#ff3a5a':'#6affc8';lite(w/2,-94,50,co,.8);dot(w/2,-94,9,on?'#ff6a7a':'#b8ffe8',K,2.4)},
 aft(w){hangLamp(44,-RH,10);const q=.5+.5*sin(T*5);for(const [x,y] of [[74,-32],[98,-42],[122,-28]])bubbles(x,y,2,{h:50,w:8,r:3.4,sp:.9,drift:0});lite(98,-88,60,'#ffd0a0',.3*q)},
 eng(w){const X=w/2,Y=-62;push(X,Y,T*1.6);lite(0,0,110,'#ffd27a',.45);nauti(0,0,43,0,['#fff6d8','#ffbe6a','#d9583e']);pop();pearl(X,Y,9,.7);for(let i=0;i<3;i++){const s=sin(T*7+i*2.1);tube(24+i*22+(i>0?66:0),-6,17,26+7*s,[CORAL,VIO,AQUA][i])}},
 gal(w){lite(58,-26,70,'#ff9a4a',.6);for(let i=0;i<3;i++){const u=46+i*12,l=9+4*sin(T*9+i*2);blob([u-5,-23,u-4,-23-l*.6,u,-23-l,u+4,-23-l*.6,u+5,-23],['#ff7a4a','#ffd05a','#ff7a4a'][i])}
  blob([28,-60,30,-40,40,-30,76,-30,86,-40,88,-60],vert(-60,30,'#ffe0f0','#e87aa8','#8a2f78'),K,3.2,.4);for(let i=1;i<6;i++)line(30+i*9.6,-57,36+i*7,-33,'#8a2f7888',2.2);dot(58,-60,31,'#8affb0',K,2.6,6);for(let i=0;i<3;i++)dot(42+i*15,-60+1.4*sin(T*4+i),4,['#ff9a5a','#fff3d8','#ff6a8a'][i],K,1.4,2.6);
  for(let i=0;i<3;i++)puff(44+i*12+5*sin(T*2+i),-70-40*((T*.8+i/3)%1),14,i,.35*(1-(T*.8+i/3)%1));for(let i=0;i<3;i++)weed(104+i*12,-122,30+6*i,['#5ac070','#3f9a6a','#8ad06a'][i],i,-1);hangLamp(184,-RH+4,6)},
 tow(w){const X=w/2,s=2*sin(T*1.4);curve([X,-RH-10,X+s,-90,X,-50],K,20);curve([X,-RH-10,X+s,-90,X,-50],'#ff8ab0',13);curve([X-3,-RH-10,X-3+s,-90,X-3,-50],'#ffd0e0',4);dot(X,-34,15,'#ff8ab0',K,3,10)},
 torp(w){hangLamp(150,-RH+16,6);for(let j=0;j<2;j++)for(let i=0;i<4;i++)lite(36+i*27,-61-j*36,26,['#bff6ff','#ffd0f0','#d8c8ff','#fff0b8'][(i+j)%4],.35+.25*sin(T*2.4+i+j*2));for(const [y,q] of [[-84,0],[-36,1.6]])pearl(w-28,y,6.4,.4+.4*sin(T*3+q))},
 dock(w){const a=T*1.8;push(72,-92);dot(0,0,8+14*((T*.6)%1),null,'#aaffe0'+(((T*.6)%1)<.6?'cc':'55'),2.4);c.beginPath();c.moveTo(0,0);c.arc(0,0,21,a,a+.7);c.closePath();paint('#aaffd877',null);for(let i=0;i<3;i++)dot(14*cos(i*2.2+1),12*sin(i*2.7+1),2.6,'#fff6b0');pop();dot(w/2,-6,56,CORAL[1],K,3,10);dot(w/2,-5,46,'#3fc4e8',null,0,6.4);for(let i=0;i<5;i++)dot(w/2-30+i*15,-5+1.4*sin(T*4+i),6,'#dffbff99',null,0,1.6);for(let i=0;i<3;i++){const x=w-52+i*14;pearl(x,-46,5,.3+.5*(sin(T*3+i*2)>0?1:0))}},
 med(w){hangLamp(62,-RH+4,4);hangLamp(152,-RH+4,4);lite(104,-84,48,'#ffd0e8',.4+.2*sin(T*2))},
 gard(w){for(let i=0;i<3;i++){const x=37+i*52;if(i===1){anem(x,-32,24,52,6,['#ffb0e0','#e0509a'],'#fff6b0',i);}else for(const u of [-8,8])weed(x+u,-32,58-Math.abs(u)+6*i,u<0?'#8ae06a':'#3fb87a',i+u);lite(x,-70,58,['#c8ff8a','#ffb0e0','#8affd0'][i],.4);bubbles(x,-40,3,{h:76,w:22,r:3.6,sp:.6,drift:0})}},
 coil(w){const on=.4+.6*PULSE;for(const x of [44,w-44]){lite(x,-74,64,'#8af0ff',on);dot(x,-78,4+3*on,'#ffffff')}if(rand(floor(F/5))<.3+.6*PULSE)lightning(44,-78,w-44,-78,'#c8f4ff',.7,floor(F/5),3)},
 bay(w){push(66,-56,rock.reel||0);nauti(0,0,40,0,['#fff6e0','#ffc48a','#c86a5a']);for(let i=0;i<5;i++)dot(31*cos(i*1.257),31*sin(i*1.257),4,'#6ae8d8',K,1.6);pop();dot(66,-56,24,null,'#e8d090',5);dot(66,-56,17,null,'#c9a860',4);hangLamp(150,-RH+18,2)},
 core(w){const X=w/2,Y=-66,q=.6+.4*sin(T*3);lite(X,Y,130,'#5affe0',.6+.25*q);urchin(X,Y,25+2*q,T*.4,['#ffffff','#7affe8','#1fa8d0'],14);dot(X,Y,17,radial(X,Y,18,'#ffffff','#fff6b0','#ffb04a'),K,2.4);for(let i=0;i<3;i++){const a=T*(1+.3*i)+i*2.1;pearl(X+50*cos(a),Y+20*sin(a+i),5,.6)}},
 map(w){const X=60,Y=-76;push();c.beginPath();c.arc(X,Y,42,0,TAU);c.clip();for(let i=1;i<4;i++)dot(X,Y,i*13,null,'#5affc055',2);push(X,Y,T*1.6);c.beginPath();c.moveTo(0,0);c.arc(0,0,42,-.7,0);c.closePath();paint('#5affc055',null);line(0,0,42,0,'#c8ffe8',2.6);pop();for(let i=0;i<(rock.pings??3);i++){const a=i*2.3+1,r=12+22*rand(i*3),k=((T*1.6-a)%TAU+TAU)%TAU;starfish(X+r*cos(a),Y+r*sin(a),5,i,['#fff','#8affd0','#2a9a80']);lite(X+r*cos(a),Y+r*sin(a),14*(1-k/TAU),'#7affc0',1-k/TAU)}pop();hangLamp(128,-RH,2)}
})
// ---------- Things people work at: same places for the hands, new bodies ----------
Object.assign(THING,{
 wheel(){const a=.45*sin(T*1.3);branch(0,0,30,CORAL,2,0,1);push(0,-27,a);starfish(0,0,21,0,['#fff0b8','#ffb04a','#c2582e'],{n:6});dot(0,0,13,null,K,6.4);dot(0,0,13,null,'#ff8aa0',3.4);pearl(0,0,4.6,0);pop()},
 lever(){const a=.02+.28*sin(T*1.7),X=2+34*sin(a),Y=-6-34*cos(a);cushion(2,0,13,AQUA);curve([2,-8,2+20*sin(a)-3,-6-18*cos(a),X,Y],K,8.6);curve([2,-8,2+20*sin(a)-3,-6-18*cos(a),X,Y],'#ff9a7a',5);pearl(X,Y,6.4,.35)},
 crank(){tube(7,0,16,30,VIO);const u=T*6;nauti(5,-25,12,u,SHELL);line(4,-25,4+8*cos(u),-25+8*sin(u),K,5.4);line(4,-25,4+8*cos(u),-25+8*sin(u),'#fff0d8',2.6);pearl(4+8*cos(u),-25+8*sin(u),4,0)},
 valve(){const a=.7*sin(T*2);tube(6,0,13,54,SEAG);push(-2,-30,a,.7,1);starfish(0,0,16,0,CORAL,{n:6});dot(0,0,4,'#fff6e0',K,1.4);pop()},
 peri(){for(const x of [-9,7]){curve([0,-34,x*.6,-34,x,-30],K,8.4);curve([0,-34,x*.6,-34,x,-30],'#ffd0e0',4.8)}},
 desk(){tube(4,0,18,17,CORAL);fan(4,-15,22,PI/2*0,AQUA,7,1.35);blob([-14,-18,2,-23,22,-18,18,-13,-10,-13],vert(-23,10,...PEARL),K,2.4,.4);for(let i=0;i<3;i++)dot(-4+i*8,-19,2.6,['#ff6a80','#ffd05a','#6affb8'][(i+floor(T*3))%3],K,1)},
 stove(){const x=-3+5*cos(T*4),y=-41+2*sin(T*4);line(x,y,6+x*.4,-58,K,5);line(x,y,6+x*.4,-58,'#ffe8c8',2.6);fan(6+x*.4,-58,7,PI,SHELL,3)},plants(){0},
 bench(){blob([-16,0,-14,-15,-18,-21,4,-24,24,-21,20,-15,22,0],vert(-24,24,...VIO),K,2.6,.35);for(let i=0;i<4;i++)dot(-9+i*9,-10+3*(i%2),2.4,'#2a1468aa');for(let i=0;i<3;i++)i===1?pearl(4,-26,4.6,0):starfish(-6+i*10,-26,5.4,i,i?AQUA:CORAL)}
})
