
// ===================== The workshop that becomes a fortress =====================
// World units: ground y=0, up is negative, x=0 is the middle of the first cabin.
const COL={'-2':[-570,-360],'-1':[-360,-150],0:[-150,150],1:[150,360],2:[360,570]},RH=136
let L=1,power=()=>1,stage=()=>1 // power(x,y) 0..1; stage(id) 0..1 how far a new part is built
const BULB=['#ff4a4a','#ffd23a','#4affa0','#4ab8ff','#ff7ae0']
function lights(x0,y0,x1,y1,sag=16,n=0,sd=0){
 const l=hypot(x1-x0,y1-y0);n=n||max(3,round(l/19));wire(x0,y0,x1,y1,sag,'#12301f',2.4)
 for(let i=0;i<=n;i++){const u=i/n,x=mix(x0,x1,u),y=mix(y0,y1,u)+2*sag*u*(1-u)+4,k=(i+sd)%5,p=power(x,y),on=p>.04?p*(.62+.38*sin(T*3.1+k*1.3+(i%2)*PI)):0
  dot(x,y+1,3.7,on>.05?BULB[k]:'#3a4566',K,1.3,4.7);if(on>.05){dot(x-1,y-.4,1.3,'#ffffffcc');lite(x,y+1,16,BULB[k],.75*on)}}
}
function garland(x0,x1,y,sag=13){const n=max(6,round((x1-x0)/8));for(let i=0;i<=n;i++){const u=i/n,x=mix(x0,x1,u),v=y+4*sag*u*(1-u);dot(x,v,5.4,i%2?'#23764c':'#2f9460',K,1.3,4.4)}for(let i=1;i<n;i+=3){const u=i/n;dot(mix(x0,x1,u),y+4*sag*u*(1-u)+2,2.2,'#ff4a4a')}}
function planks(x,y,w,h,a='#9a6238',b='#6d3f24',s=17){box(x,y,w,h,vert(y,h,a,b));for(let i=y+s;i<y+h;i+=s)line(x,i,x+w,i,'#3a1e1455',1.6);for(let i=0;i<w*h/2600;i++){const u=x+rand(i*7+w)*w,v=y+4+floor(rand(i*11)*h/s)*s;line(u,v,u,v+s-5,'#3a1e1444',1.5)}}
function bricks(x,y,w,h,a='#b0443a',b='#7c2a30'){box(x,y,w,h,vert(y,h,a,b));for(let j=0,v=y;v<y+h;v+=11,j++){line(x,v,x+w,v,'#ffd8c033',1.4);for(let u=x+(j%2?9:20);u<x+w;u+=22)line(u,v,u,v+11,'#ffd8c02b',1.4)}for(let i=0;i<w*h/900;i++){const j=floor(rand(i*5+w)*h/11),u=x+floor(rand(i*3)*w/22)*22+(j%2?9:20)-22;if(u>x&&u+20<x+w)box(u+1,y+j*11+1,20,9,i%2?'#d3604a44':'#5a182444')}}
const doorway=(x,y,w=34,h=58)=>{box(x-w/2-4,y-h-4,w+8,h+4,'#5a3320',K,2.6,4);box(x-w/2,y-h,w,h,'#2a1626',K,2,3)}
function frame(x,y,w,h,fn){box(x-4,y-4,w+8,h+8,'#5a3320',K,2.4,3);clip(x,y,w,h);fn();pop();line(x+w/2,y,x+w/2,y+h,'#5a3320',4);line(x,y+h/2,x+w,y+h/2,'#5a3320',4);box(x,y,w,h,null,K,2);snowcap(x+2,x+w-2,y+h+3,6,x)}
const nightWin=(x,y,w,h)=>frame(x,y,w,h,()=>{box(x,y,w,h,vert(y,h,'#0e1a4a','#2a5a9a'));glow(x+w*.4,y+h*.2,w*.7,'#4dffb0',.6,h*.3);for(let i=0;i<5;i++)dot(x+rand(i+x)*w,y+rand(i*3+x)*h*.6,1,'#fff');poly([x,y+h,x+w*.3,y+h*.6,x+w*.55,y+h*.8,x+w*.8,y+h*.55,x+w,y+h],'#cfe2f8')})
function hangLamp(x,y,l=16){line(x,y,x,y+l,K,2.4);poly([x-13,y+l+9,x+13,y+l+9,x+6,y+l,x-6,y+l],'#2f8a55',K,2.2);dot(x,y+l+10,4.4,'#fff3c0',K,1.4)}
function barrel(x,y,s=1,co='#8a5228'){push(x,y,0,s);blob([-13,0,-16,-15,-13,-30,13,-30,16,-15,13,0],hor(-16,32,'#c98a4e',co,'#5a3018'),K,2.4,.4);line(-15,-9,15,-9,'#4a4358',3);line(-15,-22,15,-22,'#4a4358',3);pop()}
function teddy(x,y,s,co='#b5753c'){push(x,y,0,s/20);for(const d of [-1,1]){dot(d*6,-27,3.6,co,K,1.6);dot(d*8,-3,4.4,co,K,1.8);dot(d*9,-13,3.8,co,K,1.8)}dot(0,-9,8.6,co,K,2,9.4);dot(0,-8,5,'#e6bd86');dot(0,-22,7.8,co,K,2);dot(-2.6,-23,1.2,K);dot(2.6,-23,1.2,K);dot(0,-19.6,2.6,'#e6bd86');dot(0,-20.6,1.1,K);pop()}
function robot(x,y,s){push(x,y,0,s/22);box(-8,-14,16,12,'#8fb6d8',K,2,2);box(-6,-25,12,10,'#c9dcee',K,2,2);dot(-2.6,-20,1.6,'#e8323c');dot(2.6,-20,1.6,'#e8323c');line(0,-25,0,-30,K,2);dot(0,-31,2,'#ffd24a',K,1);for(const d of [-1,1]){line(d*9,-12,d*13,-5,K,3.4);box(d*5-2.4,-3,5,3,'#4a5a80',K,1.4)}pop()}
function toyTrain(x,y,s=1){push(x,y,0,s);for(const [u,co] of [[0,'#e8323c'],[-26,'#2fa866'],[-50,'#3c7ff0']]){box(u-11,-15,22,11,co,K,2,2);for(const w of [-6,6])dot(u+w,-3,3.6,'#ffd24a',K,1.6)}box(-10,-25,9,11,'#e8323c',K,2,1);box(4,-22,5,8,'#2c2744',K,1.6,1);pop()}
function gifts(x,y,n,s=24,sd=0,wd=0){ // a pile; higher rows sit on lower ones
 let k=0,row=0,per=max(1,ceil(sqrt(n*2.2)));if(wd)per=floor(wd/s);while(k<n&&per>0){for(let i=0;i<per&&k<n;i++,k++)gift(x+(i-(per-1)/2)*s*1.02+(rand(k+sd)-.5)*4,y-row*s*.86,s*(.86+.2*rand(k*3+sd)),k+sd,(rand(k+sd*2)-.5)*.1);row++;per--}
}
const FLOORCO=['#a9713f','#74461f']
function shell(w,co){ // room backdrop with floor and beam
 box(0,-RH,w,RH,vert(-RH,RH,...co));box(0,-26,w,26,'#00000022');for(let x=13;x<w;x+=26)line(x,-26,x,-6,'#00000022',2);line(0,-26,w,-26,'#ffffff1c',2.4)
 box(0,-7,w,7,vert(-7,7,...FLOORCO),K,1.6)
}
// Things that never move are painted once
const ROOM={
 workshop(w){planks(0,-RH,w,RH,'#a86c3f','#7a4828');nightWin(118,-112,62,44)
  box(14,-116,84,52,'#7d4a29',K,2.4,3);for(const [x,h,k] of [[24,30,0],[40,34,1],[58,28,2],[76,32,0]]){line(x,-108,x,-108+h,'#e0b070',4);line(x,-108,x,-108+h,K,1);if(k===0)box(x-8,-111,16,8,'#a9b6cc',K,1.8,1);else if(k===1){dot(x,-108,6,'#a9b6cc',K,1.8);dot(x,-111,2.4,K)}else poly([x-7,-112,x+7,-108,x+5,-98,x-5,-98],'#a9b6cc',K,1.8)}
  box(196,-112,92,7,'#8a5228',K,2);box(196,-82,92,7,'#8a5228',K,2);teddy(212,-112,18);robot(236,-112,20);teddy(262,-112,16,'#e8e2d8');gift(280,-112,15,1);toyTrain(256,-82,.62);teddy(278,-82,15,'#8a5228');gift(208,-82,16,4)
  box(24,-44,116,9,'#c98a4e',K,2.6,2);for(const x of [34,128])box(x-5,-35,10,29,'#8a5228',K,2.2);box(40,-26,82,16,'#7d4a29',K,2,1);dot(60,-18,2,gold);dot(100,-18,2,gold);toyTrain(108,-44,.9);box(38,-54,16,10,'#2fa866',K,1.6,1);garland(6,w-6,-RH+8,9)},
 hearth(w){bricks(0,-RH,w,RH,'#8a4a44','#5c2c34');box(52,-RH,104,RH-6,'#a65648',K,3);for(let v=-RH;v<-10;v+=12)line(52,v,156,v,'#ffd8c02f',1.4);box(44,-88,120,12,'#c98a4e',K,2.8,2);box(66,-66,76,60,'#1c0e1c',K,3,18)
  for(let i=0;i<5;i++){const x=56+i*24;poly([x-5,-77,x+5,-77,x+5,-64,x+12,-60,x+11,-54,x-4,-56],['#e8323c','#2fa866','#ffffff','#3c7ff0','#e8323c'][i],K,1.8);box(x-6.5,-79,13,5,'#fff',K,1.4,2)}candle(64,-88,14,0);candle(144,-88,14,0);star(104,-100,9,0,0)
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){const x=172+i*13+j*6.5,y=-13-j*11;dot(x,y,6.4,'#e0b070',K,2);dot(x,y,3,null,'#a0622e',1.4)}
  blob([10,-8,8,-40,14,-58,30,-58,34,-34,44,-28,44,-8],'#2f8a55',K,2.6,.4);box(10,-12,34,8,'#8a5228',K,1.8)},
 armory(w){planks(0,-RH,w,RH,'#6f86a8','#45567c');box(12,-112,80,62,'#33425f',K,2.4,2);for(let r=0;r<2;r++){box(12,-84+r*32,80,5,'#8a5228',K,1.6);for(let i=0;i<4;i++){const x=24+i*19;box(x-6,-98+r*32,12,14,'#e8263a',K,1.8,3);box(x-6,-94+r*32,12,4,'#fff')}}
  for(let r=0;r<4;r++)for(let i=0;i<5-r;i++)dot(24+i*17+r*8.5,-15-r*14,8.6,radial(24+i*17+r*8.5,-15-r*14,9,'#ffffff','#e3effb','#9dbbe0'),K,2)
  box(128,-70,64,64,'#5d6a86',K,3,5);box(136,-62,48,26,'#1a2740',K,2,3);dot(146,-22,7,'#e8323c',K,2);dot(172,-22,7,'#ffd24a',K,2);box(150,-RH,20,40,'#8b97b0',K,2.4)},
 generator(w){planks(0,-RH,w,RH,'#4d6a78','#2f4458');dot(74,-58,50,'#39344f',K,4);dot(74,-58,41,'#6a6288',K,2.4);box(30,-14,90,10,'#3a3550',K,2.4,2);box(136,-104,60,92,'#8a3a3a',K,3,5);for(let i=0;i<3;i++)dot(152+i*14,-90,5,'#f8f0d8',K,1.8);box(144,-76,44,20,'#1a2740',K,2,2);for(let i=0;i<4;i++)line(150+i*11,-46,150+i*11,-22,K,5);wire(110,-86,150,-104,-14,'#e8323c',4);wire(74,-108,20,-RH,6,'#ffd24a',4)},
 sort(w){planks(0,-RH,w,RH,'#8a6a9a','#5a4070');box(14,-RH,46,66,'#c9a03e',K,3);poly([14,-70,60,-70,52,-52,22,-52],'#a87f28',K,3);label('SANTA',37,-104,12,'#7a1326',null,0);label('MAIL',37,-90,14,'#7a1326',null,0);for(let j=0;j<3;j++)for(let i=0;i<4;i++)box(98+i*25,-118+j*22,22,18,'#4a3060',K,1.8);for(let i=0;i<9;i++)box(102+(i%4)*25,-108+floor(i/4)*22,13,8,'#fff8e8',K,1.1)},
 pack(w){planks(0,-RH,w,RH,'#7a9a8a','#486a68');nightWin(16,-116,50,38);nightWin(234,-116,50,38);garland(6,w-6,-RH+8,9)},
 load(w){planks(0,-RH,w,RH,'#a8785a','#744a40');box(120,-118,74,8,'#8a5228',K,2);gifts(157,-118,3,17,2);box(16,-116,64,38,'#fff8e8',K,2.4,2);label('GIFTS',48,-104,13,'#c9243c',null,0);garland(6,w-6,-RH+8,9)},
 garage(w){bricks(0,-RH,w,RH,'#77839c','#4a5570');box(14,-116,66,40,'#33425f',K,2.4,2);for(let i=0;i<4;i++){const x=24+i*15;line(x,-110,x,-86,'#cfd8ea',4);dot(x,-109,4,'#cfd8ea',K,1.4)}for(let i=0;i<3;i++){dot(186,-18-i*22,15,'#2c2744',K,3,10);dot(186,-18-i*22,6,'#8b97b0',K,1.6,4)}barrel(24,-7,1,'#8a2a34');stripes(90,-RH+6,104,10)},
 radio(w){planks(0,-RH,w,RH,'#5a6a9a','#354270');box(14,-122,128,72,'#123a5a',K,3,3);for(const p of [[24,-104,40,-112,58,-108,60,-92,46,-86,44,-72,34,-82],[70,-110,96,-116,124,-108,128,-94,108,-88,96,-94,84,-86,74,-96],[80,-82,94,-82,96,-68,86,-58,78,-70],[114,-72,130,-72,128,-62,114,-62]])blob(p,'#3f9a6a','#0d2438',1.4,.4);box(14,-40,122,8,'#c98a4e',K,2.2);for(const x of [24,124])box(x-4,-32,8,26,'#8a5228',K,2);box(36,-64,46,24,'#8a3a3a',K,2.4,3);dot(48,-52,7,'#f8f0d8',K,1.6);for(let i=0;i<3;i++)line(62,-58+i*5,76,-58+i*5,K,1.8)},
 bells(w){planks(0,-RH,w,RH,'#6a4a8a','#40285e');box(10,-RH+8,w-20,12,'#8a5228',K,3,2);for(let i=0;i<3;i++)star(40+i*110,-34,8,0,1);garland(6,w-6,-RH+24,8)},
 decor(w){planks(0,-RH,w,RH,'#a86a7a','#6f3f56');box(12,-112,86,6,'#8a5228',K,1.8);box(12,-80,86,6,'#8a5228',K,1.8);for(let j=0;j<2;j++)for(let i=0;i<5;i++)dot(22+i*17,-120+j*32,7,radial(22+i*17,-120+j*32,8,'#fff',BULB[(i+j*2)%5],'#3a1430'),K,1.8);box(114,-44,84,8,'#c98a4e',K,2.2);box(120,-36,8,30,'#8a5228',K,2);box(184,-36,8,30,'#8a5228',K,2);dot(140,-54,10,'#ffd24a',K,2.2);dot(140,-54,4,'#8a5228',K,1.4);dot(166,-54,10,'#e8323c',K,2.2);dot(166,-54,4,'#8a5228',K,1.4);for(let i=0;i<3;i++)box(16+i*28,-32,24,24,['#e8323c','#2fa866','#3c7ff0'][i],K,2,2)},
 infirmary(w){planks(0,-RH,w,RH,'#b9d6e0','#7fa3b8');for(const x of [18,112]){box(x,-28,80,10,'#fff',K,2.2,3);box(x,-36,22,12,'#e6f0fa',K,1.8,4);box(x+24,-34,56,13,x<50?'#e8323c':'#2fa866',K,2,4);for(const q of [x+4,x+74])line(q,-18,q,-7,K,4)}box(86,-120,38,38,'#fff',K,2.6,4);box(100,-114,10,26,'#e8323c');box(92,-106,26,10,'#e8323c');nightWin(152,-116,42,34)},
 kitchen(w){bricks(0,-RH,w,RH,'#c08a5a','#8a5a40');box(16,-78,72,71,'#8a2a34',K,3,6);box(26,-60,52,34,'#ff9a35',K,2.6,3);for(let i=0;i<4;i++)dot(28+i*16,-70,3.6,'#f8f0d8',K,1.3);box(44,-RH,18,58,'#5d6a86',K,2.4);box(110,-44,88,8,'#f2f6fc',K,2.2,2);box(114,-36,80,29,'#c98a4e',K,2.2);for(let i=0;i<4;i++)ginger(122+i*18,-44,17);box(112,-112,84,6,'#8a5228',K,1.8);for(let i=0;i<5;i++)box(116+i*16,-126,11,14,['#e8323c','#fff','#2fa866'][i%3],K,1.6,2)},
 vaultL(w){vaultArt(w);gifts(w/2-4,-7,17,30,3,176)},vaultR(w){vaultArt(w);gifts(w/2+4,-7,17,30,9,176)},vault(w){vaultArt(w);gifts(60,-7,6,27,5,84);gifts(240,-7,6,27,8,84);dot(150,-62,50,'#c9a03e',K,4);dot(150,-62,40,'#8a93b0',K,3);for(let i=0;i<8;i++){const a=i*PI/4;dot(150+45*cos(a),-62+45*sin(a),3,'#5a4010')}}
}
function vaultArt(w){box(0,-RH,w,RH,vert(-RH,RH,'#5a6890','#333d64'));for(let j=0,v=-RH;v<0;v+=24,j++)for(let u=(j%2)*-24;u<w;u+=48)box(u+1,v+1,46,22,j%2?'#5f6f98':'#54628a','#262d50',2,3);for(let i=0;i<10;i++)dot(rand(i*3+w)*w,-RH+rand(i*7)*40,3,'#cfe6ff88');box(0,-7,w,7,'#6a5a3a',K,1.6)}
function stripes(x,y,w,h){box(x,y,w,h,'#fff',K,2);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.7)poly([x+i,y+h,x+i+h*.85,y+h,x+i+h*1.7,y,x+i+h*.85,y],'#e8263a');pop()}
function fire(x,y,w,h,sd=0){ // living flames
 lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}
}
function belt(x,w,y,t,items=1,v=42){box(x,y,w,10,'#3a3550',K,2.4,5);for(let i=0;i<w/20;i++)dot(x+10+i*20,y+5,3.6,'#8b97b0',K,1.3);for(let i=0;i<w/12;i++){const u=(i*12+t*v)%w;line(x+u,y+.5,x+u+4,y+.5,'#8b97b0',2)}}
const ROOMLIVE={
 workshop(w){hangLamp(150,-RH,12);lite(150,-104,110,'#ffc46a',.5);const u=(T*.5)%1;if(L<6){push(66,-44);box(-7,-10*sat(u*2),14,10*sat(u*2),'#e8323c');pop()}},
 hearth(w){fire(104,-9,58,46);for(const x of [64,144])candle(x,-88,14)},
 armory(w){const q=(T*1.1)%1,p=q<.3?E(0,.3,q):1-E(.35,.8,q);box(153,-RH+34,14,16+20*p,'#c6d2e6',K,2);box(142,-RH+48+20*p,36,10,'#8b97b0',K,2.4,2);dot(160,-42,9,'#fff',K,2);if(q>.35){const e=(q-.35)/.65;dot(160-80*e,-20-26*sin(e*PI),8,'#fff',K,2)}},
 generator(w){const p=power(0,0),a=T*7*min(1,p*1.2+.02);for(let i=0;i<6;i++){const q=a+i*PI/3;line(74,-58,74+38*cos(q),-58+38*sin(q),K,8);line(74,-58,74+38*cos(q),-58+38*sin(q),'#c9a03e',4)}dot(74,-58,11,'#c9a03e',K,2.6);if(p>.3){lite(74,-58,60,'#ffd24a',.4*p);if(rand(floor(F/4))>.6)lightning(40,-90,108,-90,'#8ff0ff',.3,3,1)}const l=p*36;box(148,-72,l,12,p>.4?'#52e08a':'#ff5a4a');for(let i=0;i<3;i++){const g=-PI*.75+PI*.5*p+.1*sin(T*9+i);line(152+i*14,-90,152+i*14+4*cos(g),-90+4*sin(g),'#e8323c',1.8)}},
 sort(w){belt(10,w-10,-30,T);for(let i=0;i<3;i++){const u=((T*42+i*74)%222);if(u<196)gift(8+u,-30,22,i+floor((T*42+i*74)/222)*3)}const q=(T*1.4)%1;box(28,-54+16*q,16,10,'#fff8e8',K,1.4)},
 pack(w){belt(0,w,-30,T);for(let i=0;i<5;i++){const s=T*42+i*74,u=s%370-30;if(u>-20&&u<316)gift(u,-30,u<130?20:24,i+floor(s/370)*5)}const q=abs(sin(T*3));box(116,-104,70,40,'#c9243c',K,3,6);label('WRAP',151,-85,17,'#fff3d8',K,3);box(138,-64,26,8+8*q,'#ffd24a',K,2.2,2);for(const d of [0,1]){dot(128+d*46,-60,8,'#fff3e0',K,2.2);dot(128+d*46,-60,3,'#c9243c')}if(q>.95)sparkle(151,-48,.08,7)},
 load(w){belt(0,120,-30,T);for(let i=0;i<2;i++){const s=T*42+i*74,u=s%148;if(u<118)gift(u,-30,23,i+floor(s/148)*2);else{const e=(u-118)/30;gift(118+24*e,-30+16*e*e,23,i+floor(s/148)*2,e*.4)}}gifts(160,-7,3,22,4)},
 garage(w){hangLamp(105,-RH,10)},
 radio(w){for(let i=0;i<6;i++){const p=power(0,-200)>.3;dot([36,54,90,112,88,122][i],[-98,-94,-102,-98,-72,-67][i],2.6,p?(sin(T*4+i)>0?'#ffd24a':'#ff5a4a'):'#5a6a8a',K,1)}const b=sin(T*6)>0&&(o_alarm>0);dot(176,-112,9,b?'#ff3a3a':'#7a2a34',K,2.4);box(166,-106,20,6,'#5d6a86',K,1.8);if(b)lite(176,-112,70,'#ff3a3a',.8)},
 bells(w){for(let i=0;i<3;i++){const s=[34,46,34][i],a=.26*sin(T*3.2+i*1.1)*bellSwing;push(56+i*94,-RH+20,a);line(0,0,0,16,K,5);bell(0,16+s*.8,s*1.5);pop()}},
 decor(w){hangLamp(155,-RH,12);const a=T*3;for(let i=0;i<5;i++)dot(140+7*cos(a+i),-54+7*sin(a+i),1.4,BULB[i])},
 infirmary(w){},
 kitchen(w){lite(52,-44,46,'#ff9a35',.6);for(let i=0;i<4;i++){const e=(T*.7+i/4)%1;puff(150+6*sin(e*7+i),-50-46*e,10+18*e,i,.34*(1-e))}dot(156,-52,15,'#5d6a86',K,2.6,12);dot(156,-60,13,'#6a3a22',K,2,4)},
 vaultL(){},vaultR(){},vault(w){const a=vaultTurn;push(150,-62,a);for(let i=0;i<4;i++){c.rotate(PI/2);line(0,0,30,0,K,9);line(0,0,30,0,'#ffd24a',5);dot(30,0,6,'#ffd24a',K,2)}pop();dot(150,-62,9,'#c9a03e',K,2.4);lantern(26,-RH+34,1,1);lantern(274,-RH+34,1,1)}
}
let o_alarm=0,bellSwing=.4,vaultTurn=0
// room: column, floor, kind, level it arrives
const PLAN=[[0,0,'workshop',1],[-1,0,'hearth',2],[1,0,'armory',3],[-2,0,'generator',5],[-1,1,'sort',6],[0,1,'pack',6],[1,1,'load',6],[2,0,'garage',7],[-1,2,'radio',7],[0,2,'bells',8],[2,1,'infirmary',8],[1,2,'decor',9],[-2,1,'kitchen',9],[-1,-1,'vaultL',10],[0,-1,'vault',10],[1,-1,'vaultR',10]]
const roomPic=k=>{const w=k==='workshop'||k==='pack'||k==='bells'||k==='vault'?300:210;return layer('room_'+k,w,RH,()=>{c.translate(0,RH);shell(w,['#777','#555']);ROOM[k](w);box(0,-7,w,7,vert(-7,7,...FLOORCO),K,1.6);const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#1a0f3a66');g.addColorStop(.3,'#1a0f3a00');box(0,-RH,w,RH,g)},2.1)}
let burnt={} // room kind -> 0..1 scorched, iced -> frozen
let frozen={}
function room(col,f,k){
 const [x0,x1]=COL[col],w=x1-x0,y=-f*RH,p=power((x0+x1)/2,y-RH/2)
 push(x0,y);c.beginPath();c.rect(0,-RH,w,RH);c.clip()
 c.drawImage(roomPic(k),0,-RH,w,RH);ROOMLIVE[k](w)
 if(burnt[k]>0){box(0,-RH,w,RH,'#1a0a12');c.globalAlpha=1;push();alpha(1-.75*burnt[k]);c.drawImage(roomPic(k),0,-RH,w,RH);pop()}
 pop()
 return p
}
function roomDark(col,f){const [x0,x1]=COL[col],y=-f*RH,p=power((x0+x1)/2,y-RH/2);if(p<.98){push();alpha(.66*(1-p));box(x0,y-RH,x1-x0,RH,'#060a28');pop()}else lite((x0+x1)/2,y-RH*.6,(x1-x0)*.62,'#ffc06a',.2,RH*.8)
 const z=frozen[col+'_'+f]??0;if(z>0){push();alpha(z*.75);c.beginPath();c.rect(x0,y-RH,x1-x0,RH);c.clip();box(x0,y-RH,x1-x0,RH,'#9fdcff77');for(let i=0;i<9;i++)shard(x0+(x1-x0)*(i+.5)/9,y+4,30+44*rand(i+col*3+f),24,(rand(i)-.5)*.5,i%2);icicles(x0,x1,y-RH+6,46,col*3+f);pop()}}
// Structure around the rooms ------------------------------------------------
function posts(x,y0,y1){box(x-7,y0,14,y1-y0,L<6?hor(x-7,14,'#a86c3f','#6d3f24'):hor(x-7,14,'#d8dfee','#8b97b0'),K,2.6);for(let v=y0+16;v<y1-8;v+=34)if(L<6)line(x-4,v,x+4,v+6,'#3a1e1466',1.6);else dot(x,v,2.2,'#5d6a86')}
function slab(x0,x1,y){box(x0,y-5,x1-x0,11,L<6?vert(y-5,11,'#b87a48','#6d3f24'):vert(y-5,11,'#f2f6fc','#9aa9c4'),K,2.6,2);if(L>=6)clip(x0,y-2,x1-x0,5),poly([x0,y-2,x1,y-2,x1,y+3,x0,y+3],'#e8263a'),(()=>{for(let x=x0-6;x<x1;x+=18)poly([x,y+3,x+9,y+3,x+14,y-2,x+5,y-2],'#fff')})(),pop()}
function gable(x0,x1,y,h){ // pitched snow roof, attic window, chimney
 const m=(x0+x1)/2,w=x1-x0
 box(x1-78,y-h-16,34,h*.8,null);push();bricks(x1-80,y-h*.98,34,h*.8,'#b0443a','#7c2a30');box(x1-80,y-h*.98,34,h*.8,null,K,3);box(x1-86,y-h*1.02,46,12,'#8a3a3a',K,2.8,2);snowcap(x1-86,x1-40,y-h*1.02+1,11,3);pop()
 for(let i=0;i<6;i++){const e=(T*.34+i/6)%1;puff(x1-63+60*e*(.6+wind*2)+8*sin(e*7+i),y-h*1.05-120*e,18+50*e,i,.42*(1-e)*min(1,power(0,0)+.3))}
 poly([x0-8,y,m,y-h,x1+8,y],'#7a4828',K,4);for(let i=1;i<6;i++){const v=y-h*i/6,q=w/2*(1-i/6);line(m-q,v,m+q,v,'#3a1e1455',2)}
 dot(m,y-h*.42,21,'#5a3320',K,3);dot(m,y-h*.42,16,power(0,y)>.2?'#ffd77a':'#2a3558',K,2);line(m,y-h*.42-16,m,y-h*.42+16,'#5a3320',4);line(m-16,y-h*.42,m+16,y-h*.42,'#5a3320',4);if(power(0,y)>.2)lite(m,y-h*.42,60,'#ffb347',.6)
 const t=16;blob([x0-26,y+7,x0-22,y-9,m-w*.25,y-h*.56-t,m,y-h-t-4,m+w*.25,y-h*.56-t,x1+22,y-9,x1+26,y+7,x1+8,y+3,m+w*.24,y-h*.46,m,y-h+9,m-w*.24,y-h*.46,x0-8,y+3],vert(y-h-t,h+t,'#ffffff','#e8f2fd','#b4d0ee'),K,3,.45);icicles(x0-20,x0+8,y+6,15,1);icicles(x1-6,x1+22,y+6,15,4)
 lights(x0-20,y+2,m,y-h+6,8,0,1);lights(m,y-h+6,x1+20,y+2,8,0,3)
}
function flatRoof(x0,x1,y,sd=0){box(x0-8,y-11,x1-x0+16,13,L<6?'#7a4828':'#c4cfe2',K,2.8,2);for(let x=x0-4;x<x1-10;x+=32)box(x,y-26,19,17,L<6?'#a86c3f':'#e6ecf6',K,2.4,2);for(let x=x0-4,i=0;x<x1-10;x+=32,i++)snowcap(x,x+19,y-25,7,i+sd);lights(x0-6,y+4,x1+6,y+4,12,0,sd)}
function iceWall(x,h,d=1,o={}){ // o.crack 0..1, o.hole 0..1; walkway behind the crenels
 const w=o.w??116,B=[['#e9fbff','#9fdcf8','#4f9fdc'],['#d6f3ff','#8accf2','#3f8ccc']]
 push(x,0);if(o.fallen)c.translate(0,h*o.fallen)
 for(let r=0;r*30<h;r++)for(let i=-1;i<3;i++){const u=-w/2+i*w/2+(r%2?w/4:0)-w/4,a=max(-w/2,u),b=min(w/2,u+w/2);if(b-a<4)continue;const y=-r*30-30,C=B[(r+i+4)%2];if(o.hole&&hypot((a+b)/2,(y+15)+h*.42)<h*.48*o.hole)continue
  box(a,y,b-a,30,grad(a,y,b-a,30,...C),K,2.4,4);poly([a+5,y+5,b-8,y+5,a+9,y+18],'#ffffff77');line(a+6,y+24,b-6,y+24,'#2f78b055',2)}
 if(!o.hole)for(let i=0;i<3;i++){const u=-w/2+i*(w/3);box(u+3,-h-19,w/3-8,20,vert(-h-19,20,'#ffffff','#a9dcf6'),K,2.4,3);snowcap(u+3,u+w/3-5,-h-18,7,i)}
 if(o.crack>0){push();alpha(o.crack);for(const p of [[-10,-h*.5,-26,-h*.66,-22,-h*.8,-38,-h*.92],[-10,-h*.5,8,-h*.6,20,-h*.84],[-10,-h*.5,-24,-h*.3,-16,-h*.1],[-10,-h*.5,18,-h*.38,34,-h*.2]]){curve(p,'#1f4f8a',5);curve(p,'#f4feff',2)}pop()}
 for(let i=0;i<5;i++)shard(-w/2+w*(i+.5)/5+4*(rand(i)-.5),5,20+16*rand(i*3),14,(rand(i)-.5)*.7,i%2)
 pop();if(!o.nolight)lights(x-w/2,-h-6,x+w/2,-h-6,8,5,2)
}
function tower(x,h,d=1){ // round brick tower with a striped roof; gun platform at −h
 push(x,0);bricks(-54,-h,108,h,'#b84a40','#7a2832');box(-54,-h,108,h,null,K,4);box(-54,-h,30,h,'#ffffff1c');box(26,-h,28,h,'#1a0a2a44')
 for(let v=-h+58;v<-50;v+=92){box(-15,v,30,40,'#5a3320',K,2.6,15);box(-10,v+5,20,30,power(x,v)>.2?'#ffd77a':'#25305a',K,2,10);line(0,v+5,0,v+35,'#5a3320',3);line(-10,v+20,10,v+20,'#5a3320',3);if(power(x,v)>.2)lite(0,v+20,46,'#ffb347',.55);snowcap(-17,17,v+42,6,v)}
 poly([-54,-h+22,-72,-h,72,-h,54,-h+22],'#8a3a3a',K,3.4);box(-74,-h-10,148,12,'#e6ecf6',K,3,3);for(let u=-70;u<62;u+=29)box(u,-h-28,18,19,'#e6ecf6',K,2.6,2),snowcap(u,u+18,-h-27,7,u);pop()
 lights(x-72,-h+6,x+72,-h+6,10,0,d+2);candy(x-d*66,0,96,11,d)
}
function gate(x,h=150){for(const d of [-1,1]){box(x+d*62-13,-h,26,h,'#fff',K,3.4,4);clip(x+d*62-13,-h,26,h);for(let v=-h-20;v<0;v+=30)poly([x+d*62-13,v+18,x+d*62+13,v,x+d*62+13,v+15,x+d*62-13,v+33],'#e8263a');pop();box(x+d*62-13,-h,26,h,null,K,3.4,4);dot(x+d*62,-h-10,15,radial(x+d*62,-h-10,16,'#fff','#ffd24a','#b9720e'),K,3)}
 c.beginPath();c.arc(x,-h,62,PI,TAU);paint(null,K,20);c.beginPath();c.arc(x,-h,62,PI,TAU);paint(null,'#2f9460',13);for(let i=0;i<=8;i++){const a=PI+i*PI/8,p=power(x,-h);dot(x+62*cos(a),-h+62*sin(a),5,p>.1?BULB[i%5]:'#3a4566',K,1.4);if(p>.1)lite(x+62*cos(a),-h+62*sin(a),20,BULB[i%5],.7*p)}star(x,-h-66,17,0,power(x,-h))}
// The great tree. lit: 0..1 from the lowest branch up; dec: ornaments 0..1; star 0 none, 1 dark, 2 lit
function bigTree(x,y,h,o={}){
 const lit=o.lit??1,dec=o.dec??1,n=8,W=q=>h*(.36-.33*q)*(1+.0*q)
 push(x,y,(o.tilt??0)+.004*sin(T*.9))
 if(lit>.02)lite(0,-h*.42*lit,h*.62,'#ffd27a',.3*lit,h*.66*lit)
 const pic=layer('tree',800,1000,()=>{c.translate(400,985);const h=960,W=q=>h*(.36-.33*q);box(-34,-90,68,94,hor(-34,68,'#8a5228','#4a2818'),K,6);
  for(let i=0;i<n;i++){const q=i/n,b=-h*(.075+.85*q*(1-.1*q)),w=W(q),t=h*(.25-.09*q),p=[],m=9;for(let j=0;j<=m;j++)p.push(mix(-w,w,j/m),b+(j%2?-10:18)*(1-q*.5)-abs(j/m-.5)*-14);p.push(w*.16,b-t,-w*.16,b-t)
   poly(p,hor(-w,2*w,'#49a878','#23805a','#155044','#0f3340'),K,6);for(let j=0;j<16;j++){const u=(rand(j*7+i)-.5)*1.6*w*.8,v=b-14-rand(j*3+i)*t*.6*(1-abs(u)/w);curve([u-16,v,u,v+10,u+16,v],j%2?'#5fc28e88':'#0f403a88',4)}
   for(let j=0;j<m;j++)if(rand(i*13+j)>.25){const a=mix(-w,w,(j+.1)/m),e=mix(-w,w,(j+.9)/m);blob([a,b+2,a+6,b-12*(1-q*.4),e-6,b-14*(1-q*.4),e,b+2,(a+e)/2,b+5],vert(b-16,22,'#fff','#cfe2f7'),null)}}},1)
 c.drawImage(pic,-h*400/960,-h*985/960,h*800/960,h*1000/960)
 // ornaments and light strings
 for(let i=0;i<n;i++){const q=i/n,b=-h*(.075+.85*q*(1-.1*q)),w=W(q)*.9,on=lit>=q+.06?1:0,m=max(4,round(13*(1-q*.75)))
  if(dec>q){for(let j=0;j<=m;j++){const u=j/m,X=mix(-w,w,u),Yy=b-h*.034+h*.03*sin(u*PI)-h*.02,k=(j+i*2)%5,tw=.6+.4*sin(T*3+j*1.7+i);dot(X,Yy,h*.0085,on?BULB[k]:'#34506a',K,1.2,h*.011);if(on)lite(X,Yy,h*.042,BULB[k],.85*tw)}
   for(let j=0;j<max(2,5-floor(i/2));j++){const X=mix(-w*.76,w*.76,(j+.5)/max(2,5-floor(i/2)))+h*.012*(i%2?1:-1),Yy=b-h*.075,r=h*.0165,co=['#ff4a4a','#ffd23a','#5a8aff','#ff7ae0','#ffffff'][(j+i*3)%5];line(X,Yy-r*1.8,X,Yy-r,K,1.6);dot(X,Yy,r,radial(X,Yy,r*1.05,'#ffffff',on?co:'#4a5a86','#1f1040'),K,max(1.4,h*.004))}}}
 if(o.star)star(0,-h*1.0,h*(o.star>1?.062:.055),o.star>1?.06*sin(T*2):0,o.star>1?1:0)
 if(o.star>1){const s=o.beam??0;adding(()=>{for(let i=0;i<8;i++){push(0,-h,i*PI/4+T*.12);alpha(.2+.1*sin(T*2+i));poly([0,-4,h*.5,-14,h*.5,14,0,4],grad(0,0,h*.5,0,'#ffe9a0','#ffe9a000'));pop()}})}
 pop()
}
// Everything standing at level L. up(kind) gives the build-in state 0..1 of this level's new parts
let sideways={}
const slide=(r,s)=>s>=1||r[1]<0?[0,0]:sideways[r[2]]?[sideways[r[2]]*1100*(1-s)**2,-16*(1-s)]:[0,-900*(1-s)**2]
function structure(o={}){
 const have=PLAN.filter(r=>r[3]<L||r[3]===L&&stage(r[2])>0),top={}
 for(const r of have)top[r[0]]=max(top[r[0]]??-1,r[1])
 // basement rock
 if(have.some(r=>r[1]<0)){const q=max(...have.filter(r=>r[1]<0).map(r=>r[3]<L?1:stage(r[2])));blob([-392,2,-398,70,-384,RH*q+28,-200,RH*q+40,0,RH*q+34,200,RH*q+42,386,RH*q+28,398,70,392,2],vert(0,RH+40,'#8fb4dc','#5a7cb0','#32508a'),K,4,.4);for(let i=0;i<12;i++)poly([-380+i*66,RH*q+20,-364+i*66,RH*q+8,-350+i*66,RH*q+22],'#cfe6ff66')}
 const tf=L>=9?null:0,cy=-(max(top[0]??0,0)+1)*RH
 for(const r of have){const [x0,x1]=COL[r[0]],s=r[3]<L?1:stage(r[2]),y=-r[1]*RH;push(...slide(r,s));if(r[1]<0&&s<1){c.beginPath();c.rect(x0,y-RH,x1-x0,RH*s);c.clip()}room(r[0],r[1],r[2]);pop()}
}
function structureFront(o={}){ // beams, roofs and outside lights, in front of the rooms but behind the crew outside
 const have=PLAN.filter(r=>r[3]<L||r[3]===L&&stage(r[2])>0),top={}
 for(const r of have){const s=r[3]<L?1:stage(r[2]);if(s>=1)top[r[0]]=max(top[r[0]]??-1,r[1]);const [x0,x1]=COL[r[0]],y=-r[1]*RH,dy=0;push(...slide(r,s));if(!(r[1]<0&&s<1)){roomDark(r[0],r[1]);posts(x0,y-RH,y);posts(x1,y-RH,y);slab(x0-7,x1+7,y-RH);slab(x0-7,x1+7,y)}pop()}
 for(const k of [-2,-1,1,2])if(top[k]!==undefined&&top[k]>=0){const [x0,x1]=COL[k];flatRoof(x0+(k>0?6:-6),x1+(k>0?6:-6),-(top[k]+1)*RH-5,k+4)}
 const lift=o.lift??0,ry=-(max(0,top[0]??0)+1)*RH-5
 if(L<9||L===9&&stage('tree')<=0){push(0,-lift);gable(COL[0][0],COL[0][1],ry,112);pop()}else flatRoof(COL[0][0],COL[0][1],ry,9)
}
function ladder(x,y0,y1){for(const [q,z] of [[K,6],['#ffcf5a',3]]){line(x-9,y0,x-9,y1,q,z);line(x+9,y0,x+9,y1,q,z)}for(let v=min(y0,y1)+8;v<max(y0,y1);v+=13){line(x-9,v,x+9,v,K,5);line(x-9,v,x+9,v,'#c98a4e',2.6)}}
function ladders(){const f=PLAN.filter(r=>r[0]===0&&(r[3]<L||r[3]===L&&stage(r[2])>=1)).map(r=>r[1]);for(const q of f)if(f.includes(q+1))ladder(-126,-q*RH-6,-(q+1)*RH-12)}
// Rooms arrive hanging from three huge baubles
function balloons(x,y,k=1){for(const [u,v,co] of [[-62,-176,'#ff5a4a'],[0,-214,'#ffd23a'],[62,-176,'#4ab8ff']]){line(x,y,x+u*k,y+v*k+44,K,2.4);dot(x+u*k,y+v*k,44*k,radial(x+u*k,y+v*k,46*k,'#ffffff',co,'#4a1038'),K,3.4);box(x+u*k-8,y+v*k+40*k,16,10,'#ffcf5a',K,2.2,2)}}
function gateDoor(x,open,h=150){box(x-50,-h+4,100,h-4,'#0a0a24cc');c.save();c.beginPath();c.rect(x-50,-h-2,100,h+4);c.clip();push(0,-h*open);for(let r=0;r<5;r++)for(let i=0;i<2;i++)box(x-50+i*50,-h+r*31,50,31,grad(x-50+i*50,-h+r*31,50,31,'#e9fbff','#9fdcf8','#4f9fdc'),K,2.6,4);star(x,-h*.52,19,0,1);pop();c.restore();gate(x,h)}
const roofY=k=>{const t=PLAN.filter(r=>r[0]===k&&r[1]>=0&&(r[3]<L||r[3]===L&&stage(r[2])>=1)).map(r=>r[1]);return t.length?-(max(...t)+1)*RH-16:0}
// ===================== Vehicles =====================
function sleigh(x,y,o={}){ // red sleigh facing right
 push(x,y,o.tilt??0,(o.d??1)*(o.s??1),o.s??1);for(const [q,z] of [[K,8],['#ffcf5a',4]])curve([-78,-4,-40,-3,52,-3,84,-8,96,-28,84,-38],q,z);for(const u of [-44,30])for(const [q,z] of [[K,7],['#ffcf5a',3.4]])line(u,-4,u+4,-24,q,z)
 if(o.n!==0)gifts(-22,-40,o.n??9,24,o.sd??1)
 blob([-78,-24,-86,-66,-70,-74,-56,-52,20,-46,46,-58,66,-78,80,-64,66,-26,0,-20],grad(-80,-70,40,60,'#ff5a4a','#c9142c','#7a0f2c'),K,4,.45);curve([-74,-62,-60,-42,20,-36,54,-48,70,-66],'#ffd24a',4);star(-28,-32,0,0,0);for(let i=0;i<4;i++)dot(-46+i*26,-30,3.4,'#ffd24a',K,1.4);pop()}
function snowcat(x,y,o={}){ // the rescue car on tracks, facing right
 const a=(o.dist??0)/14,j=(o.run??0)*1.6*sin(T*34);push(x,y,o.tilt??0,(o.d??1)*(o.s??1),o.s??1);
 blob([-104,-20,-96,-42,-60,-46,64,-46,100,-40,108,-20,96,-3,0,-1,-92,-3],'#2c2744',K,4,.5);for(let i=0;i<22;i++){const u=((i*10+a*14)%220+220)%220-110;if(abs(u)<100)line(u,-2,u+3,-7,'#8b97b0',3.4),line(-u,-45,-u-3,-40,'#8b97b0',3)}for(const u of [-76,-38,0,38,76]){dot(u,-23,15,'#6a7596',K,3);for(let k=0;k<3;k++)line(u,-23,u+11*cos(a+k*2.1),-23+11*sin(a+k*2.1),'#2c2744',3);dot(u,-23,4,'#ffd24a',K,1.4)}
 push(0,j);blob([-104,-46,-104,-104,-84,-112,14,-112,34,-106,58,-76,100,-68,106,-46],grad(-100,-112,60,70,'#ff5a4a','#d01a30','#8a1030'),K,4,.3);box(-90,-104,60,34,'#ffe9b0',K,3,5);blob([-18,-104,10,-104,46,-72,-18,-72],'#a9e8ff',K,3,.2);poly([-12,-100,0,-100,14,-76,-12,-76],'#ffffff66');dot(-64,-58,0,K);box(-6,-66,26,10,'#fff');for(const [u,v,w,q] of [[-60,-68,7,22],[-68,-60,22,7]])0
 box(-66,-68,8,24,'#fff');box(-74,-60,24,8,'#fff');box(-60,-124,40,12,'#ffb52e',K,3,4);if(sin(T*12)>0){lite(-40,-120,70,'#ffb52e',.9)}dot(98,-60,8,'#fff6c4',K,3);lite(100,-60,46,'#ffe9a0',.8);if(o.beam!==0)adding(()=>{alpha(.22);poly([100,-64,430,-150,430,30,100,-54],grad(100,0,330,0,'#fff0b0','#fff0b000'))});snowcap(-100,20,-110,10,6)
 if(o.plow){poly([104,-66,142,-74,132,-34,146,0,108,-6],hor(100,46,'#ffcf5a','#c98a1e'),K,4);for(let i=0;i<3;i++)line(108,-54+i*17,136,-60+i*19,'#fff',3)}
 if(o.crew)o.crew.forEach((n,i)=>{c.save();if(i<2){box(0,0,0,0,'#000');ball(n,[8,-60,-36][i],[-78,-72,-72][i]+6,15,1,{mood:o.mood??2})}c.restore()})
 pop();pop()}
function biplane(x,y,o={}){push(x,y,(o.tilt??0)+.03*sin(T*3),(o.d??1)*(o.s??1),o.s??1);const p=T*40;curve([-40,34,-10,30,30,30,52,24],K,8);curve([-40,34,-10,30,30,30,52,24],'#ffcf5a',4);line(-14,8,-16,30,K,5);line(18,8,20,30,K,5)
 for(const u of [-26,30]){line(u,-46,u+4,2,K,5)}blob([-110,-16,-118,-44,-98,-46,-80,-20,40,-24,66,-14,68,8,40,18,-60,10],grad(-100,-30,40,60,'#ff5a4a','#d01a30','#8a1030'),K,4,.35);stripes(-74,-16,34,22);box(-50,-56,112,12,'#fff3e0',K,3.4,5);box(-46,-2,112,12,'#fff3e0',K,3.4,5);for(let i=0;i<5;i++)box(-44+i*22,-54,10,8,'#e8263a');if(o.n)ball(o.n,-6,-14,17,1,{mood:o.mood??2,run:.2});poly([4,-24,20,-24,12,-36],'#a9e8ff',K,2.4);dot(70,-4,10,'#ffd24a',K,3);push(74,-4);for(const s of [0,1]){c.save();c.scale(1,cos(p+s*1.6));poly([-3,0,-5,-46,5,-46,3,0,5,46,-5,46],'#8a5228',K,2.4);c.restore()}pop();pop()}
// ===================== Weapons. Origin: floor under the mount; returns the muzzle =====================
function gun(k,x,y,d,a,q,n,o={}){ // k kind, d side, a aim (up is negative), q seconds since the last shot
 const kick=q>=0&&q<.6?exp(-9*q):0,s=o.s??1;push(x,y,0,d*s,s);let mz=[60,-40]
 if(n&&k!=='star')ball(n,k==='lamp'?-34:-36-kick*3,0,20,1,{mood:o.mood??2,tilt:-.06*kick})
 const lx=4,ly=-34;for(const u of [-14,14])for(const [w,z] of [[K,9],['#8a5228',5]])line(lx,ly+4,lx+u,0,w,z);push(lx,ly,a);c.translate(-kick*(k==='candy'||k==='mortar'?13:5),0)
 if(k==='snow'){box(-22,-10,34,20,'#c9243c',K,3,5);for(let i=0;i<3;i++){const v=-7+7*i+(q<.3?2*sin(T*60+i*2):0);box(10,v-3,42,6,'#eef4fc',K,2,2);for(let j=0;j<3;j++)box(15+j*12,v-2,5,4,'#e8263a')}box(48,-11,7,22,'#ffcf5a',K,2.4,2);poly([-20,-10,6,-10,14,-34,-28,-34],'#a9b6cc',K,2.8);for(let i=0;i<4;i++)dot(-18+i*9,-35,6,'#fff',K,1.8);mz=[58,0]}
 else if(k==='candy'){blob([-34,-15,-40,0,-34,15,54,19,60,0,54,-19],hor(-40,100,'#fff','#fff'),K,3.4,.3);c.save();c.beginPath();c.rect(-34,-16,86,33);c.clip();for(let i=0;i<6;i++)poly([-38+i*19,18,-28+i*19,18,-18+i*19,-18,-28+i*19,-18],'#e8263a');c.restore();box(50,-22,13,44,'#ffcf5a',K,3,4);dot(-38,0,8,'#ffcf5a',K,2.6);mz=[66,0]}
 else if(k==='heat'){dot(-20,0,24,radial(-20,0,25,'#ffd8a0','#d2742c','#6a2a1a'),K,3.4);ring(-20,0,15,'#ffcf5a',3);box(2,-9,38,18,hor(2,38,'#d2742c','#8a3a1a'),K,3,3);poly([38,-10,60,-19,60,19,38,10],'#5d6a86',K,3);lite(56,0,34,'#ff7a1e',.8+.2*sin(T*20));for(let i=0;i<3;i++){const e=(T*1.3+i/3)%1;puff(-22-10*e,-26-40*e,8+18*e,i,.4*(1-e))}mz=[62,0]}
 else if(k==='lamp'){blob([-16,-22,-24,0,-16,22,20,28,20,-28],hor(-24,46,'#8a93b0','#39344f'),K,3.4,.35);dot(21,0,8,'#fffbe0',K,3,27);if(o.on!==0)lite(22,0,80,'#fff2b0',.9);mz=[24,0]}
 else if(k==='bell'){poly([-26,-8,10,-12,46,-32,46,32,10,12,-26,8],hor(-26,72,'#b9720e','#ffd24a','#fff0a8'),K,3.4);dot(46,0,9,'#7a4a0a',K,3,32);bell(-24,-18,20);mz=[54,0]}
 else if(k==='mortar'){box(-22,-19,64,38,hor(-22,64,'#3f8a62','#1f5a44'),K,3.4,7);box(36,-23,12,46,'#ffcf5a',K,3,4);for(let i=0;i<3;i++)dot(-10+i*17,0,6,BULB[i*2%5],K,2);mz=[50,0]}
 else if(k==='hose'){box(-36,-14,40,30,'#c9243c',K,3.2,5);dot(-26,18,8,'#5d6a86',K,2.6);dot(-6,18,8,'#5d6a86',K,2.6);box(-28,-24,20,12,'#ffcf5a',K,2.4,3);poly([4,-7,44,-5,44,5,4,7],'#d8a030',K,3);box(40,-9,14,18,'#ffcf5a',K,2.6,3);mz=[54,0]}
 else if(k==='rang'){box(-24,-5,62,10,'#8a5228',K,2.8,3);curve([28,-34,40,-16,40,16,28,34],K,8);curve([28,-34,40,-16,40,16,28,34],'#c9243c',4.4);line(28,-34,q<.2?22:-6,0,'#fff',2);line(28,34,q<.2?22:-6,0,'#fff',2);if(q>.3)candy(10,8,28,5,1,1.57);mz=[44,0]}
 pop();pop();const C=cos(a),S=sin(a);return[x+d*s*(lx+mz[0]*C-mz[1]*S),y+s*(ly+mz[0]*S+mz[1]*C)]
}
