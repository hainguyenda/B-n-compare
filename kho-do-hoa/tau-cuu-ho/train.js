// ===================== The rescue train: one lime cart grows into an engine with seven working cars =====================
// Toy-like and round, drawn for this film. Every car has its own outline and its own job. (0,0) of a car = middle, on the rail.
const TL='#219a92',TD='#0f5f62',TK='#0a3f46',CR='#fdeecb',CD='#dcc08e',BS='#f4b731',BD='#b8741c',RD='#dc2f34',RK='#8e1a26',WD='#b4713c',WK='#74421f'
let PST={},DRV=0,SIG='g',CRN={},PUMP=1,FIRE=1,STM=1,WHI=0
let STG=null
const STAGE=()=>STG||(L<2?'cart':L<10?'pot':'big')
const SEQ=[['cart2',2,4],['hosp',3,99],['kitch',4,99],['store',5,99],['crane',6,99],['map',7,99],['bunk',9,99],['sig',11,99],['cab',7,8]]
let CARS=[]
const carsOf=(l,add=[],cut=[])=>SEQ.filter(q=>(l>=q[1]&&l<=q[2]||add.includes(q[0]))&&!cut.includes(q[0])).map(q=>q[0])
const CW=k=>k==='cart2'?158:240
const baseX=k=>{if(k==='loco')return 0;let x=-130;for(const q of CARS){if(q===k)return x-CW(q)/2;x-=CW(q)+10}return x-120}
const has=k=>(k==='loco'||CARS.includes(k))&&!PST[k]?.gone
function pod(k){const s=PST[k]||{},x=baseX(k)+(s.dx||0),w=k==='loco'?(STAGE()==='big'?110:60):76,o=k==='loco'&&STAGE()==='big'?106:0;const y0=gy(x+o-w),y1=gy(x+o+w);return[x,(y0+y1)/2+(s.dy||0)-(o?o*(y1-y0)/(2*w):0),atan2(y1-y0,2*w)+(s.rot||0)]}
const FL=k=>k==='loco'?(STAGE()==='cart'?-47:-52):k==='cart2'?-47:-50
const RF={hosp:-212,kitch:-206,store:-188,crane:-50,map:-216,bunk:-206,sig:-176,cab:-196,cart2:-47}
const roofY=k=>k==='loco'?(STAGE()==='big'?-226:-206):k==='store'&&PST.store?.open?-50:RF[k]
// a point of a car, carried along by its rocking
const at=(k,x,y)=>{const p=pod(k),C=cos(p[2]),Z=sin(p[2]);return[p[0]+x*C-y*Z,p[1]+x*Z+y*C]}
// ---------- wheels and frames ----------
function wheel(x,y,r,o={}){const a=(DIST+(o.d??0))/r,n=o.n??6;push(x,y);dot(0,0,r,o.rim??'#3c3a4c',K,o.w??4.4);dot(0,0,r*.8,o.in??'#1f1c2c',K,2);c.rotate(a);for(let i=0;i<n;i++){const q=i*TAU/n;line(0,0,r*.78*cos(q),r*.78*sin(q),K,r*.24);line(0,0,r*.76*cos(q),r*.76*sin(q),o.sp??'#8b97ab',r*.13)}dot(0,0,r*.27,o.hub??BS,K,2.6);if(o.cw){c.beginPath();c.arc(0,0,r*.78,.6,2.54);c.closePath();paint(o.sp??'#8b97ab',K,2.6)}pop()}
function under(w=236,co=TD,o={}){const h=w/2;box(-h,-50,w,17,vert(-50,17,lit(co,.12),lit(co,-.35)),K,5,4);for(const s of [-1,1]){const x=s*(h-46);box(x-38,-34,76,13,'#3b3748',K,4,4);wheel(x-21,-9,16);wheel(x+21,-9,16);dot(x,-27,5.5,BS,K,2.4)}for(const s of [-1,1]){box(s>0?h-3:-h-9,-44,12,9,'#57536a',K,3,2)}}
const frame=(ox,oy,ow,oh,or,ix,iy,iw,ih,ir,f,b=5)=>{c.beginPath();c.roundRect(ox,oy,ow,oh,or);c.roundRect(ix,iy,iw,ih,ir);c.fillStyle=f;c.fill('evenodd');c.strokeStyle=K;c.lineWidth=b;c.stroke()}
const shine=(x,y,w,h)=>{c.save();c.beginPath();c.roundRect(x,y,w,h,14);c.clip();c.globalAlpha=.2;poly([x+w*.06,y,x+w*.2,y,x+w*.04,y+h,x-w*.1,y+h],'#fff');poly([x+w*.27,y,x+w*.32,y,x+w*.16,y+h,x+w*.11,y+h],'#fff');c.restore()}
const rivets=(x0,x1,y,n,co=BS,r=2.6)=>{for(let i=0;i<n;i++)dot(mix(x0,x1,i/(n-1)),y,r,co,K,1.3)}
const lampPost=(x,y,co,on=1)=>{box(x-3,y-14,6,16,'#4b5468',K,2.6);box(x-9,y-36,18,23,on?co:'#4a4658',K,3.4,4);poly([x-12,y-35,x,y-46,x+12,y-35],lit(co,-.55),K,3);if(on)lite(x,y-25,54,co,.55);box(x-4,y-32,4,14,'#ffffff99',null,0,2)}
function smoke(x,y,k=1,s=1,dark=0){if(k<=0)return;for(let i=0;i<11;i++){const q=(T*1.05+i/11)%1,v=SPD*.55;puff(x-v*q*1.1-26*q,y-104*q*s-24*sin(q*2),(26+104*q)*s,i+q*.6,.95*k*(1-q)**.7,dark)}}
const jet=(x,y,a,k=1,l=120)=>{if(k<=.03)return;push(x,y,a);for(let i=0;i<9;i++){const q=(T*2.8+i/9)%1;puff(8+l*q*k,(rand(i*3)-.5)*46*q*k,(16+58*q)*k,i+q,.8*(1-q)*min(1,k*2))}pop()}
// ---------- LEVEL 1: the pump cart ----------
const CS=.72,small=fn=>{push(0,7,0,CS);c.translate(0,-7);fn();pop()}
const pumpA=()=>.3*sin(T*7.2)*PUMP
function cart(o={}){const G='#a8dc26',g2='#5f9412';for(const x of [-62,62])wheel(x,-16,23,{rim:G,in:'#2a3a18',sp:'#c8f04a',hub:'#5f9412',n:6});box(-96,-62,192,38,vert(-62,38,'#c2f03c',G,'#7fb41a'),K,5.4,6);box(-102,-68,204,11,'#cdf55a',K,4.4,4);push(0,-42,0,.62);mapleLeaf(24,RD);pop();rivets(-86,-40,-34,3,'#e8ffa0');rivets(40,86,-34,3,'#e8ffa0');box(94,-52,13,13,'#57536a',K,3,3);box(-107,-52,13,13,'#57536a',K,3,3)
 box(56,-104,10,38,hor(56,10,'#ffd86a','#b8741c'),K,3.4,3);dot(61,-106,8,'#ffd86a',K,3);lantern2(84,-68,1.1)}
const mapleLeaf=(r,co)=>poly([0,-r*1.2,r*.2,-r*.6,r*.52,-r*.78,r*.42,-r*.2,r*.84,-r*.46,r*.92,-r*.2,r*1.25,-r*.1,r*.7,r*.4,r*.8,r*.62,r*.1,r*.52,r*.1,r*1.1,-r*.1,r*1.1,-r*.1,r*.52,-r*.8,r*.62,-r*.7,r*.4,-r*1.25,-r*.1,-r*.92,-r*.2,-r*.84,-r*.46,-r*.42,-r*.2,-r*.52,-r*.78,-r*.2,-r*.6],co,lit(co,-.5),3)
function cartPump(){ // the rocking handle, in front of the driver. The grip is where his hands are
 const a=pumpA();poly([2,-68,-10,-112,4,-112,24,-68],'#8cc41c',K,4.4);poly([22,-68,2,-112,14,-114,40,-68],'#b6e832',K,4.4);push(3,-114,a);box(-36,-6,82,12,'#c2f03c',K,4.4,5);box(-42,-9,17,18,'#5f9412',K,3.6,5);dot(0,0,8,BS,K,3.4);pop()}
function lantern2(x,y,s=1,on=1){push(x,y,.04*sin(T*6+x),s);box(-13,-9,26,9,'#4b5468',K,3.4,3);box(-11,-38,22,30,on?'#ffd75a':'#6a6478',K,3.6,3);line(-4,-38,-4,-8,K,2);line(5,-38,5,-8,K,2);poly([-15,-37,-8,-50,8,-50,15,-37],'#4b5468',K,3.4);dot(0,-54,5,null,K,3);pop();if(on)lite(x,y-24*s,96*s,'#ffb63a',.7)}
// ---------- the teapot engine: LEVEL 2 to 9 ----------
function pot(o={}){const L5=L>=5&&!PST.loco?.nocow;smoke(133,-226,FIRE,.9);
 box(-122,-54,244,20,vert(-54,20,'#e4474a',RK),K,5.4,5);wheel(-74,-15,22,{sp:'#ffce5a',n:8});wheel(-4,-21,28,{sp:'#ffce5a',cw:1,n:8});wheel(70,-21,28,{sp:'#ffce5a',cw:1,n:8});const q=(DIST/28),rx=15*cos(q),ry=15*sin(q);line(-4+rx,-21+ry,70+rx,-21+ry,K,12);line(-4+rx,-21+ry,70+rx,-21+ry,'#c4cede',6);for(const x of [-4,70])dot(x+rx,-21+ry,5,BS,K,2.4)
 // canopy
 for(const x of [-114,-24])box(x,-186,8,134,BS,K,3.4,3)
 // spout and handle, a pot on wheels
 c.lineCap='round';curve([80,-94,118,-108,120,-164,134,-208],K,42,.6);curve([80,-94,118,-108,120,-164,134,-208],TL,31,.6);curve([74,-104,110,-118,111,-166,125,-206],lit(TL,.4),7,.6);push(135,-212,.14);box(-25,-13,50,18,BS,K,4.4,6);pop()
 curve([4,-152,-16,-170,-18,-104,4,-88],K,20,.6);curve([4,-152,-16,-170,-18,-104,4,-88],BS,11,.6)
 blob([42,-184,96,-162,108,-112,90,-64,42,-52,-6,-64,-24,-112,-12,-162],radial(42,-118,74,lit(TL,.42),TL,TD),K,6,.55);curve([-12,-86,16,-72,42,-68,70,-72,97,-88],CR,11,.5);curve([-12,-86,16,-72,42,-68,70,-72,97,-88],'#0002',3,.5);blob([6,-150,30,-168,40,-160,18,-138,4,-128],'#ffffff66')
 dot(42,-116,25,BS,K,4.4);dot(42,-116,18,FIRE?radial(42,-116,18,'#fff2a0','#ff9a2e','#d8421e'):'#2a2030',K,3);if(FIRE){lite(42,-116,60,'#ff9a3a',.7);for(let i=0;i<3;i++)line(30+i*12,-132,30+i*12,-100,K,3.4)}
 poly([8,-174,18,-196,66,-196,76,-174],BS,K,4.6);dot(42,-203,10,RD,K,4)
 // whistle
 box(84,-196,9,26,BS,K,3,2);poly([79,-196,98,-196,94,-210,83,-210],BS,K,3)
 box(-132,-204,124,16,vert(-204,16,CR,CD),K,5,7);for(let i=0;i<6;i++)poly([-130+i*20.4,-190,-109.6+i*20.4,-190,-111.6+i*20.4,-176,-120+i*20.4,-172,-128+i*20.4,-176],i%2?CR:RD,K,3)
 lantern2(112,-54,1.05);if(L5){for(let i=0;i<6;i++){const u=i/5;poly([118+4*u,-46+4*u,128+4*u,-46+4*u,138+36*u,4,122+34*u,4],i%2?CR:TL,K,3.4)}box(112,-50,24,9,BS,K,3.4,3)}else box(118,-50,14,14,'#57536a',K,3.4,3)
 if(WHI)jet(90,-212,-1.1,WHI,190)}
// ---------- the big engine: LEVEL 10 to MAX ----------
function big(o={}){smoke(196,-254,FIRE,1.25);smoke(122,-226,FIRE*.7,.9)
 box(-118,-54,330,19,vert(-54,19,TD,TK),K,5,4)
 wheel(-78,-13,20,{rim:TD,sp:CD});for(const x of [2,88,174])wheel(x,-29,36,{rim:'#4a3a3c',in:'#211a24',sp:'#d8a24a',hub:BS,cw:1,n:10,w:5});wheel(248,-11,18,{rim:TD,sp:CD})
 // boiler
 c.beginPath();c.moveTo(-8,-60);c.lineTo(-8,-186);c.lineTo(214,-186);c.bezierCurveTo(272,-186,300,-150,300,-112);c.bezierCurveTo(300,-84,290,-66,270,-56);c.closePath();paint(vert(-186,130,lit(TL,.34),TL,TD),K,6)
 for(const x of [40,96])box(x,-187,9,134,BS,K,3)
 // cream swoop
 c.beginPath();c.moveTo(-8,-84);c.lineTo(108,-84);c.bezierCurveTo(168,-86,170,-150,226,-162);c.bezierCurveTo(268,-170,302,-140,306,-104);c.bezierCurveTo(310,-76,300,-60,284,-52);c.lineTo(-8,-52);c.closePath();paint(vert(-160,110,lit(CR,.3),CR,CD),K,5)
 curve([112,-92,162,-98,176,-146,226,-158],BS,5,.5);box(6,-170,26,48,TD,K,3.6,4);box(58,-170,30,48,TD,K,3.6,4);box(110,-170,26,42,TD,K,3.6,4);for(const x of [11,63,115])box(x,-165,16,8,lit(TL,.5)+'88',null,0,3)
 // chimneys and dome
 box(178,-222,36,40,hor(178,36,'#ffe08a',BS,BD),K,5,4);poly([170,-222,222,-222,230,-248,162,-248],hor(162,68,'#ffe08a',BS,BD),K,5);box(172,-196,48,9,BD,K,3,3);blob([118,-184,112,-206,130,-220,148,-206,142,-184],hor(112,36,'#ffe08a',BS,BD),K,4.6);box(62,-206,24,24,'#4b5468',K,4,4);box(56,-212,36,9,'#4b5468',K,3.6,3)
 box(152,-206,8,24,BS,K,3,2);poly([147,-206,165,-206,161,-218,151,-218],BS,K,3);if(WHI)jet(156,-220,-1.2,WHI,230)
 // face lamp
 dot(262,-172,35,BS,K,5.6);dot(262,-172,28,CR,K,3.4);dot(264,-172,23,radial(264,-172,24,'#ffffff','#fff09a','#ffc23a'),K,3);adding(()=>{c.globalAlpha=.24*(o.beam??1);poly([288,-184,760,-300,760,-10,288,-160],hor(288,470,'#ffe9a0','#ffe9a000'))})
 // badge
 dot(232,-106,23,BS,K,4);dot(232,-106,17,'#fff',K,2.6);box(228,-118,8,24,RD);box(220,-110,24,8,RD)
 rivets(-2,268,-60,13)
 // cowcatcher
 for(let i=0;i<9;i++){const u=i/8;poly([222+66*u,-58+6*u,232+66*u,-58+6*u,262+94*u,4,244+92*u,4],i%2?CR:TL,K,3.6)}pathL([214,-60,304,-52],K,15);pathL([214,-60,304,-52],BS,8);pathL([240,5,362,5],K,11);pathL([240,5,362,5],BS,5)
 // rods
 const q=DIST/36,rx=19*cos(q),ry=19*sin(q);line(2+rx,-29+ry,174+rx,-29+ry,K,15);line(2+rx,-29+ry,174+rx,-29+ry,'#e8c67a',8);line(88+rx,-29+ry,226,-44,K,12);line(88+rx,-29+ry,226,-44,'#c4cede',6);box(208,-56,46,20,TD,K,4,4);for(const x of [2,88,174])dot(x+rx,-29+ry,6.4,BS,K,2.6)}
function bigCabBack(){box(-110,-196,106,148,vert(-196,148,'#5a2e2a','#7a4030','#3a2024'),K,4);box(-100,-184,52,60,VAL[pal].s[1],K,4,6);box(-30,-160,28,108,'#3b3748',K,4,6);dot(-16,-98,13,FIRE?radial(-16,-98,13,'#fff2a0','#ff9a2e','#d8421e'):'#2a2030',K,3);if(FIRE)lite(-16,-98,56,'#ff9a3a',.8);for(let i=0;i<3;i++)dot(-16,-150+i*15,4.6,'#fff',K,2)}
function bigCabFront(){c.beginPath();c.roundRect(-118,-202,122,154,10);c.roundRect(-104,-184,94,92,12);c.fillStyle=vert(-202,154,TL,TD);c.fill('evenodd');c.strokeStyle=K;c.lineWidth=5;c.stroke();c.beginPath();c.roundRect(-108,-188,102,100,14);paint(null,BS,4);box(-104,-82,94,26,CR,K,3.6,5);label('RESCUE',-57,-68,20,TD,null,0,'center','Lilita')
 c.beginPath();c.moveTo(-138,-196);c.bezierCurveTo(-120,-232,-30,-236,24,-198);c.lineTo(20,-190);c.lineTo(-136,-188);c.closePath();paint(vert(-230,40,lit(TL,.3),TL,TD),K,5.4);curve([-118,-206,-80,-220,-30,-220],'#ffffff77',5)}
// ---------- cars ----------
const wallpaper=(x,y,w,h,...co)=>box(x,y,w,h,vert(y,h,...co),K,4,12)
const CAR={
 cart2:{back(){small(cart)},front(){small(cartPump)}},
 hosp:{back(){under(236,TD);wallpaper(-106,-178,212,132,'#d8f6f8','#9fdde4','#74bcc8');for(let i=0;i<5;i++)line(-100+i*48,-176,-100+i*48,-50,'#ffffff55',3);
   box(66,-164,34,70,'#f4fdff',K,3.4,4);for(let i=0;i<3;i++){line(68,-142+i*22,98,-142+i*22,K,2.6);for(let j=0;j<3;j++)box(71+j*9,-153+i*22,6,10,['#ff6a6a','#ffd24a','#6ad08a','#7ab8ff'][(i+j*2)%4],K,1.6,1)}
   box(-34,-166,38,30,'#f4fdff',K,3.4,3);pathL([-30,-150,-22,-150,-18,-160,-12,-142,-8,-150,0,-150],RD,3);dot(-72,-160,15,'#fff6c0',K,3.4);lite(-72,-156,90,'#fffbd0',.5)},
  front(){frame(-118,-190,236,142,24,-102,-174,204,122,18,vert(-190,142,TL,TL,TD));box(-104,-54,208,9,CR,K,3.4,3);c.beginPath();c.moveTo(-126,-184);c.bezierCurveTo(-110,-222,110,-222,126,-184);c.closePath();paint(vert(-214,32,lit(TL,.32),TL),K,5.4);curve([-96,-202,-50,-210,-10,-210],'#ffffff88',5);dot(0,-214,30,CR,K,5);dot(0,-214,23,'#fff',K,3);box(-6,-230,12,32,RD);box(-16,-220,32,12,RD);frame(-107,-179,214,132,20,-102,-174,204,122,18,BS,2.4);shine(-102,-174,204,122)}},
 kitch:{back(){under(236,'#a8642c');wallpaper(-106,-178,212,132,'#ffcf7a','#f09a3e','#c8662a');for(let i=0;i<4;i++)for(let j=0;j<9;j++)box(-104+j*24,-108+i*15,22,13,(i+j)%2?'#ffe6b0':'#f4b45a',null);line(-92,-138,-14,-138,K,5);line(-92,-138,-14,-138,'#8b97a8',2.4);for(const [x,k] of [[-84,0],[-60,1],[-36,0]]){push(x,-137,.12*sin(T*2.4+x));if(k)line(0,0,0,18,K,4),dot(0,25,9,'#5d6478',K,3);else box(-3,0,6,14,'#5d6478',K,2),dot(0,21,8,'#8b97a8',K,3);pop()}box(20,-166,40,34,VAL[pal].s[1],K,4,4);line(40,-166,40,-132,K,3)},
  front(){frame(-118,-186,236,140,28,-102,-164,204,112,20,vert(-186,140,lit(CR,.3),CR,CD));box(-110,-54,220,10,'#c8662a',K,3.4,3);rivets(-96,96,-49,9);c.beginPath();c.moveTo(-122,-188);c.bezierCurveTo(-100,-214,100,-214,122,-188);c.closePath();paint(vert(-208,26,'#ffd98a','#d8903a'),K,5.2);for(let i=0;i<10;i++){const x=-112+i*22.4;c.beginPath();c.moveTo(x,-190);c.lineTo(x+22.4,-190);c.lineTo(x+22.4,-166);c.arc(x+11.2,-166,11.2,0,PI);c.closePath();paint(i%2?'#fff6e8':RD,K,3.4)}box(68,-238,20,40,'#4b5468',K,4,3);box(62,-244,32,9,'#4b5468',K,3.6,3);shine(-102,-150,204,98)}},
 store:{back(){const o=PST.store?.open;under(236,'#6a4424');if(!o)wallpaper(-108,-172,216,126,'#8a5a36','#6a4028','#452a20');else box(-108,-96,216,50,'#6a4028',K,4,4);const X=PST.store?.empty;for(let r=o?2:0;r<3;r++){const y=-134+r*36;box(-102,y,58,7,WD,K,3);for(let i=0;i<3&&!X;i++){const x=-92+i*19;if((r+i)%3===0)crate(x,y,17);else if((r+i)%3===1)dot(x,y-8,8,['#d8432e','#4aa04a','#f0b02e'][r],K,2.6);else box(x-6,y-17,12,17,['#7ab8ff','#ffe08a','#e87a4a'][r],K,2.4,2)}}if(!X)for(let i=0;i<6;i++){const x=58+(i%3)*17,y=-58-floor(i/3)*17;dot(x,y,9,WK,K,3);dot(x,y,5.4,'#e8bf84')}if(!o)lantern(4,-142,1.2)},
  front(){const o=PST.store?.open;if(!o){frame(-118,-178,236,132,8,-100,-160,200,108,6,vert(-178,132,WD,'#8a5230',WK));for(const s of [-1,1]){poly([s*118,-178,s*96,-178,s*96,-46,s*118,-46],'#8a5230',K,4);line(s*116,-172,s*98,-52,K,8);line(s*116,-172,s*98,-52,'#d8985a',4)}box(-126,-190,252,15,'#4b7a4a',K,5,5);
     // the luggage on the roof, with Canada's old cart on top
     box(-104,-222,56,34,'#c8442e',K,4.4,5);line(-76,-222,-76,-188,K,4);box(-46,-212,40,24,'#4a86c8',K,4.4,4);poly([-116,-190,-108,-226,-2,-216,4,-190],null,'#e8d8a8',3);if(!PST.store?.nocart){push(62,-190,0,.52);cart();push(3,-114,.12);box(-58,-6,100,12,'#c2f03c',K,4.4,5);dot(0,0,8,BS,K,3.4);pop();pop();line(10,-190,20,-226,'#e8d8a8',3);line(114,-190,104,-226,'#e8d8a8',3)}}
   else{poly([-118,-92,-96,-104,-82,-88,-60,-98,-40,-84,40,-84,58,-96,80,-86,102,-102,118,-90,118,-46,-118,-46],vert(-100,54,WD,WK),K,5);for(const x of [-100,-62,62,100]){box(x-6,-94,12,48,'#8a5230',K,3)}curve([-110,-96,-40,-78,40,-78,110,-96],'#e8d8a8',5)}
   if(o&&!PST.store?.nocart){push(66,-52,0,.6);cart();push(3,-114,.12);box(-36,-6,82,12,'#c2f03c',K,4.4,5);dot(0,0,8,BS,K,3.4);pop();pop()}
   box(-112,-54,224,9,'#4b7a4a',K,3.4,2)}},
 crane:{back(){under(236,RK);box(-118,-60,236,12,vert(-60,12,'#ffc93a','#d8901e'),K,4.4,3);c.save();c.beginPath();c.rect(-116,-58,232,8);c.clip();for(let i=0;i<14;i++)poly([-126+i*20,-50,-116+i*20,-60,-106+i*20,-60,-116+i*20,-50],'#2a2030');c.restore()
   box(-34,-190,128,132,vert(-190,132,RK,'#5a1220'),K,5,6)},
  front(){// rope drum between two red cheeks
   const w=CRN.turn??0;box(-26,-168,112,100,'#7a4a2a',K,4,8);for(let i=0;i<11;i++){const y=-164+((i*9.4+w*30)%103+103)%103;if(y<-72){line(-22,y,82,y+3,'#5e3a20',7);line(-22,y-1,82,y+2,i%2?'#e0b472':'#c8965a',5)}}box(-26,-168,112,100,null,K,4,8)
   for(const x of [-44,82]){poly([x,-56,x+4,-190,x+22,-190,x+26,-56],hor(x,26,lit(RD,.18),RD,RK),K,5);rivets(x+13,x+13.1,-74,2);dot(x+13,-118,14,BS,K,4);dot(x+13,-118,5,K)}box(-52,-78,168,20,RD,K,4.4,4);box(-48,-200,160,17,RD,K,5,5);rivets(-36,100,-191,6)}},
 map:{back(){under(236,'#6a4424');c.beginPath();c.moveTo(-106,-48);c.lineTo(-106,-150);c.bezierCurveTo(-90,-196,90,-196,106,-150);c.lineTo(106,-48);c.closePath();paint(vert(-190,140,'#e8b064','#c07a3a','#7e4a26'),K,4);for(let i=0;i<9;i++)line(-92+i*23,-178+abs(i-4)*3,-92+i*23,-50,'#7e4a2666',3)
   box(-34,-164,112,82,'#7e4a26',K,4.4,3);box(-28,-158,100,70,'#fff0c4',K,2.6);blob([-20,-120,-6,-148,24,-150,30,-126,8,-104,-14,-104],'#a8d8a0',null);blob([38,-150,64,-148,62,-110,44,-100,34,-126],'#a8d8a0',null);const q=(T*.5)%1;pathL([-18,-98,-4,-120,16,-114,30,-134,48,-126],'#d8432e',3.4);dot(-18,-98,4,TL,K,2);push(56,-138);line(-7,-7,7,7,RD,5);line(7,-7,-7,7,RD,5);pop()
   for(let i=0;i<5;i++)box(-98+i*10,-104-(i%2)*4,9,30+(i%2)*4,['#c8442e','#3a7ab0','#4a9a5a','#e0a83a','#8a4aa0'][i],K,2.4,1);box(-102,-74,58,7,WK,K,3);lantern(-66,-146,1.15)},
  front(){const torn=PST.map?.torn;c.beginPath();if(torn){c.moveTo(118,-48);c.lineTo(118,-152);c.bezierCurveTo(98,-206,20,-210,-34,-202);for(const [x,y] of [[-46,-178],[-62,-192],[-70,-166],[-88,-170],[-84,-142],[-104,-136],[-92,-112],[-112,-98],[-98,-78],[-118,-66],[-118,-48]])c.lineTo(x,y);c.closePath();c.moveTo(100,-56);c.lineTo(100,-148);c.bezierCurveTo(84,-186,20,-190,-28,-184);for(const [x,y] of [[-40,-160],[-58,-170],[-66,-146],[-76,-150],[-72,-126],[-90,-118],[-78,-98],[-96,-88],[-86,-56]])c.lineTo(x,y);c.closePath()}
   else{c.moveTo(-118,-48);c.lineTo(-118,-152);c.bezierCurveTo(-98,-210,98,-210,118,-152);c.lineTo(118,-48);c.closePath();c.roundRect(-100,-148,200,92,8);c.moveTo(-100,-148)}
   c.fillStyle=vert(-200,150,'#c8843e',WD,WK);if(!torn){c.beginPath();c.moveTo(-118,-48);c.lineTo(-118,-152);c.bezierCurveTo(-98,-210,98,-210,118,-152);c.lineTo(118,-48);c.closePath();c.moveTo(-100,-56);c.lineTo(-100,-148);c.bezierCurveTo(-84,-190,84,-190,100,-148);c.lineTo(100,-56);c.closePath()}c.fill('evenodd');c.strokeStyle=K;c.lineWidth=5;c.stroke()
   c.beginPath();if(torn){c.moveTo(126,-154);c.bezierCurveTo(104,-222,20,-226,-30,-218);c.lineTo(-40,-200);c.lineTo(-24,-198);c.bezierCurveTo(20,-206,90,-200,112,-150);c.closePath()}else{c.moveTo(-126,-154);c.bezierCurveTo(-104,-226,104,-226,126,-154);c.lineTo(112,-150);c.bezierCurveTo(92,-206,-92,-206,-112,-150);c.closePath()}paint(vert(-216,66,lit(TL,.3),TL,TD),K,5)
   if(torn===2){ // planks, a blue sheet and rope: it stays like this to the last picture
    poly([-120,-186,-28,-222,-20,-196,-52,-176,-70,-120,-118,-92],'#3f7fd0',K,4.6);for(const [a,b,u,v] of [[-112,-160,-36,-206],[-116,-128,-62,-160]])line(a,b,u,v,'#7ab0f0',4);for(const [x,y,a,w] of [[-92,-92,-.12,58],[-94,-70,.08,62]]){push(x,y,a);box(-w/2,-8,w,15,'#d8a066',K,4,2);dot(-w/2+7,0,2.4,K);dot(w/2-7,0,2.4,K);pop()}rope([-122,-176,-106,-140,-120,-104],5)}
   push(44,-216);box(-9,-16,18,18,BS,K,4,3);c.save();c.rotate(-.5+.25*sin(T*.7));box(-6,-27,52,17,'#3a7ab0',K,4,4);box(40,-31,12,25,BS,K,4,3);c.restore();pop()}},
 bunk:{back(){under(236,TD);wallpaper(-106,-176,212,130,'#ffe3a0','#ffb85a','#c8783a');box(-98,-118,86,9,WD,K,3.4,2);box(-98,-128,24,11,'#fff',K,2.6,4);line(-98,-164,-98,-50,K,6);line(-10,-164,-10,-50,K,6);line(-10,-164,-10,-50,WD,2.6);for(let i=0;i<4;i++)line(-10,-64-i*24,6,-64-i*24,K,5);box(28,-160,62,46,VAL[pal].s[1],K,4,5);poly([26,-162,52,-162,40,-138,26,-112],RD,K,3);poly([92,-162,66,-162,78,-138,92,-112],RD,K,3);lantern(10,-150,1.1)},
  front(){frame(-118,-188,236,142,22,-102,-172,204,120,14,vert(-188,142,lit(TL,.12),TL,TD));box(-118,-66,236,10,BS,K,3);c.beginPath();c.moveTo(-124,-184);c.bezierCurveTo(-110,-212,110,-212,124,-184);c.closePath();paint(vert(-208,26,CR,CD),K,5.2);push(-46,-206);for(let i=0;i<2;i++){dot(i*30,-12,14,'#fff',K,4);dot(i*30,-12,14,null,RD,5);dot(i*30,-12,6,CD,K,3)}pop();box(26,-216,78,9,'#c4cede',K,3.4,2);for(let i=0;i<6;i++)line(32+i*13,-216,32+i*13,-207,K,2.6);poly([-102,-172,-82,-172,-92,-130,-102,-96],RD,K,3.4);poly([102,-172,82,-172,92,-130,102,-96],RD,K,3.4);shine(-102,-172,204,120)}},
 sig:{back(){under(236,'#3a4a78');wallpaper(-92,-150,184,104,'#3f5a9a','#2c3f74','#1c2850');for(let i=0;i<8;i++)dot(-76+(i%4)*16,-130+floor(i/4)*16,4.6,['#ff5a4a','#ffd24a','#4fe89a','#7ab8ff'][(i+floor(T*3))%4],K,2);box(50,-138,34,42,VAL[pal].s[1],K,4,4)
   // the tall mast
   box(-8,-330,16,190,hor(-8,16,'#ffffff','#c4cede','#7a86a0'),K,4.6,3);for(let i=0;i<5;i++)box(-8,-320+i*38,16,17,RD,K,3)},
  front(){frame(-104,-162,208,116,12,-88,-146,176,94,10,vert(-162,116,'#5a78c0','#3f5a9a','#2a3c70'));box(-114,-174,228,17,'#ffd24a',K,5,5);box(-96,-54,192,9,'#ffd24a',K,3.4,2);
   const r=SIG==='r',g=SIG==='g';box(-27,-318,54,96,'#2a2c3c',K,5,12);for(const [y,on,co] of [[-294,r,'#ff3a34'],[-246,g,'#3aff9a']]){dot(0,y,20,on?radial(0,y,20,'#ffffff',co,lit(co,-.3)):mixc(co,'#1a1a28',.74),K,4);if(on)lite(0,y,130,co,.75);c.beginPath();c.arc(0,y,22,PI*1.05,PI*1.95);paint(null,K,7)}
   push(8,-206,r?0:.75);box(0,-9,82,18,RD,K,4,3);box(56,-9,10,18,'#fff');pop();for(const s of [-1,1]){push(s*84,-174);box(-6,-22,12,24,'#4b5468',K,3);dot(0,-30,11,s>0?(r?'#ff5a4a':'#5a2a34'):(g?'#4fe89a':'#2a5a48'),K,3.6);pop()}}},
 cab:{back(){under(222,RK);wallpaper(-98,-166,196,120,'#7a4030','#5a2e2a','#3a2024');box(38,-150,46,46,VAL[pal].s[1],K,4,4);lantern(-70,-134,1.2);lantern(70,-138,1.1)},
  front(){frame(-108,-176,216,130,8,-92,-156,184,104,8,vert(-176,130,'#c83a3a','#a02630',RK));for(let i=0;i<8;i++)line(-104+i*30,-56,-104+i*30,-47,'#0004',3);box(-120,-190,240,17,'#6a2028',K,5,5);box(-38,-224,76,36,'#b02c34',K,4.6,4);box(-28,-216,24,20,'#ffc04a',K,3.4,2);box(4,-216,24,20,'#ffc04a',K,3.4,2);box(-48,-234,96,13,'#6a2028',K,4.4,4);line(-128,-106,-108,-106,K,8);line(-128,-106,-108,-106,BS,4);line(-126,-106,-126,-48,K,8);line(-126,-106,-126,-48,BS,4);line(-118,-52,-138,-48,K,8)}}}
// the crane arm and its rope are drawn above everything: CRN={a: angle of the arm, hook:[x,y] in the frame of the train, load: fn}
const craneTip=()=>{const a=CRN.a??-.62,p=at('crane',34,-196),l=CRN.l??150,z=pod('crane')[2];return[p[0]+l*cos(a+z),p[1]+l*sin(a+z)]}
function craneArm(){if(!has('crane'))return;const p=at('crane',34,-196),t=craneTip(),b=at('crane',-10,-196),h=CRN.hook||[t[0],t[1]+58+4*sin(T*2)];const top=[mix(p[0],t[0],.3)-6,mix(p[1],t[1],.3)-30];line(...b,...top,K,10);line(...b,...top,'#8b97a8',4);pathL([...at('crane',26,-150),...top,...t],K,6);pathL([...at('crane',26,-150),...top,...t],'#e0b472',3)
 const a=atan2(t[1]-p[1],t[0]-p[0]),l=hypot(t[0]-p[0],t[1]-p[1]);push(...p,a);for(const s of [-1,1]){poly([-14,s*13-4,l,s*8-4,l,s*8+4,-14,s*13+4],s<0?lit(RD,.2):RK,K,4)}for(let i=0;i<6;i++){const u=i*l/6;line(u,i%2?11:-11,u+l/6,i%2?-10:10,K,9);line(u,i%2?11:-11,u+l/6,i%2?-10:10,RD,4.4)}dot(0,0,13,BS,K,4.4);pop();dot(t[0],t[1],17,'#4b5468',K,5);dot(t[0],t[1],7,BS,K,3)
 line(t[0]+4,t[1],h[0],h[1]-20,K,9);line(t[0]+4,t[1],h[0],h[1]-20,'#e0b472',5);push(h[0],h[1],CRN.sw??0);box(-11,-24,22,20,RD,K,4,5);c.beginPath();c.arc(0,8,12,-1.2,PI*.95);paint(null,K,11);c.beginPath();c.arc(0,8,12,-1.2,PI*.95);paint(null,'#c4cede',5);pop();CRN.load?.(h)}
// the red rescue basket. (0,0) = the hook above it
function basket(x,y,s=1,a=0,who){push(x,y,a,s);for(const u of [-52,52]){line(0,18,u,96,K,8);line(0,18,u,96,'#ffce5a',4)}who?.();poly([-62,92,62,92,48,142,-48,142],vert(92,50,lit(RD,.16),RD,RK),K,5);for(let i=0;i<7;i++)line(-50+i*16.6,96,-40+i*13.3,140,'#8e1a26',3);line(-56,116,56,116,'#8e1a26',3);box(-67,86,134,13,'#ff6a5a',K,4.4,5);pop()}
// ---------- the whole train, back to front ----------
const podOrder=()=>[...CARS].reverse().concat('loco').filter(has)
function inPod(k,fn){const p=pod(k),s=PST[k]?.k??1;push(p[0],p[1],p[2],s);fn();pop()}
function podBack(k){inPod(k,()=>{if(k==='loco'){const s=STAGE();if(s==='cart')small(cart);else if(s==='pot')pot();else bigCabBack()}else CAR[k].back()})}
function podFront(k){inPod(k,()=>{if(k==='loco'){const s=STAGE();if(s==='cart')small(cartPump);else if(s==='big'){big({beam:PST.loco?.beam});bigCabFront()}}else CAR[k].front()})}
function links(){const q=['loco',...CARS].filter(has);for(let i=1;i<q.length;i++){if(PST[q[i]]?.loose)continue;const a=at(q[i-1],q[i-1]==='loco'?(STAGE()==='cart'?-76:-118):-120,-40),b=at(q[i],q[i]==='cart2'?76:q[i]==='cab'?112:120,-40);line(...a,...b,K,14);line(...a,...b,'#8b97a8',7);if(q[i]!=='cart2'&&q[i-1]!=='loco'&&q[i]!=='crane'&&q[i-1]!=='crane'&&!PST[q[i-1]]?.open&&!PST[q[i]]?.open){const u=at(q[i-1],-114,-150),v=at(q[i],114,-54);poly([u[0],u[1],v[0],u[1],v[0],v[1],u[0],v[1]],'#2a2436',K,3.4)}}}
function toplamps(){const q=CARS.filter(k=>has(k)&&!['cart2','crane','cab','sig'].includes(k));q.forEach((k,i)=>inPod(k,()=>{if(k==='store'&&PST.store?.open)return;lampPost(108,(RF[k]??-200)+14,i%2?'#3aff9a':'#ff9a3a',PST.nolight?0:1)}))}
