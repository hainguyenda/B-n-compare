// ===================== Inside the hanging rooms. Centre x=0, floor y=0, ceiling about -128 =====================
const TERRA=['#f0a46a','#c0623a','#6e2c1e']
const rodH=(x,y,w,r=4)=>cane(x,y,x+w,y,r,BAM,{ink:2,seg:26})
const hang=(x,y,y2,co='#e0c890')=>{line(x,y,x,y2,K,3.6);line(x,y,x,y2,co,1.8)}
const legs=(x,w,y,h)=>{for(const u of [x+6,x+w-6]){line(u,y,u+(u<x+w/2?-5:5),y+h,K,8);line(u,y,u+(u<x+w/2?-5:5),y+h,'#c2843f',4.6)}}
const bench=(x,w,h=34,co=BAM)=>{legs(x,w,-h+5,h-8);cane(x-4,-h,x+w+4,-h,6,co,{seg:28})}
function basketB(x,y,w,h,o={}){const n=o.n??10;push(x,y);c.beginPath();c.moveTo(-w*.42,0);c.quadraticCurveTo(-w*.56,-h*.6,-w*.5,-h);c.lineTo(w*.5,-h);c.quadraticCurveTo(w*.56,-h*.6,w*.42,0);c.closePath();c.save();c.clip();weave(-w*.6,-h,w*1.2,h,o.co||WICK,n,n*.72);c.restore();paint(null,K,o.ink??2.6);box(-w*.54,-h-3,w*1.08,6.5,o.rim??'#f0d08a',K,o.ink??2.4,3);if(o.lid){c.beginPath();c.ellipse(0,-h-2,w*.52,h*.26,0,PI,TAU);c.closePath();paint(vert(-h*1.3,h*.3,'#f0c27c','#a8662f'),K,o.ink??2.4);dot(0,-h*1.27,w*.07,'#d9322e',K,1.8)}pop()}
function jarB(x,y,w,h,co=TERRA,lid='#d9322e'){push(x,y);blob([-w*.28,0,-w*.52,-h*.42,-w*.42,-h*.78,-w*.24,-h*.9,w*.24,-h*.9,w*.42,-h*.78,w*.52,-h*.42,w*.28,0],hor(-w/2,w,...co),K,2.8,.5);curve([-w*.46,-h*.5,0,-h*.42,w*.46,-h*.5],'#fff0c888',3);curve([-w*.44,-h*.34,0,-h*.26,w*.44,-h*.34],'#fff0c855',2);if(lid){blob([-w*.32,-h*.86,-w*.22,-h*1.06,w*.22,-h*1.06,w*.32,-h*.86,0,-h*.8],lid,K,2.4,.5);line(-w*.3,-h*.88,w*.3,-h*.88,'#f4dca0',3)}pop()}
function coil(x,y,r,n=4,co='#e0b870'){for(let i=0;i<n;i++){dot(x,y-i*4,r,null,K,7.5,r*.42);dot(x,y-i*4,r,null,co,4.4,r*.42)}}
function lampB(x,y,s=1,on=1,co=SILK){push(x,y,.06*sin(T*1.8+x),s);line(0,-24,0,-16,K,2.6);if(on>.1)lite(0,0,46,'#ffb347',.55*on);c.beginPath();c.ellipse(0,0,13,16,0,0,TAU);paint(on>.1?radial(0,0,17,'#fff2b0',co[0],co[1]):'#5a4a5a',K,2.3);for(const u of [-6,0,6])curve([u*.5,-15,u*1.25,0,u*.5,15],on>.1?'#8a1a2266':'#2a203055',1.5);box(-7,-19,14,5,'#e8b84a',K,1.8,2);box(-6,14,12,4,'#e8b84a',K,1.8,2);for(const u of [-3,0,3])line(u,18,u*1.3,27,'#ffce5a',1.8);pop()}
const paperWall=(a,b,ribs=9)=>{box(-190,-RH-8,380,RH+10,vert(-RH,RH,a,b));for(let i=-ribs;i<=ribs;i++)curve([i*8,-RH,i*20,-RH*.5,i*12,4],'#6a3a1a44',2.2);for(const v of [-34,-68,-102])line(-190,v,190,v,'#6a3a1a33',2)}
const POD={
 gate:{sh:'stone',m:['stone',['#c4c0aa','#8e8d80','#4c4e4c']],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#4c5a52','#26302e'));for(let i=0;i<40;i++){const x=-170+rand(i*3)*340,y=-120*rand(i*7);blob([x-14,y,x-9,y-10,x+8,y-9,x+14,y,x+3,y+7],i%2?'#5a6a60':'#3f4c46','#1c2422',1.8)}
   // the round moon door
   dot(-4,-52,49,'#2a1a16',K,4);dot(-4,-52,42,radial(-4,-52,44,'#e0a860','#a8662f','#5f3218'),K,3);for(let i=0;i<8;i++){const a=i*PI/4;push(-4,-52,a);blob([0,0,9,-13,0,-36,-9,-13],i%2?'#d9322e':'#f0c060',K,2);pop()}dot(-4,-52,8,'#ffe08a',K,2.4)
   basketB(82,0,42,30,{lid:1});basketB(112,0,34,25);basketB(-96,0,46,34,{lid:1,co:DARKW})},
  live(){lampB(56,-92,.9);lampB(-68,-98,.9)}},
 armory:{sh:'nest',m:['twig',['#c8945a','#94602f','#5f3a1e']],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#7a5230','#3c2414'));for(let i=0;i<60;i++){const a=(rand(i)-.5)*.9;push(-160+rand(i*3)*320,-128*rand(i*7),a);line(-24,0,24,0,'#2a160c77',4);line(-24,-1,24,-1,'#b8824888',1.6);pop()}
   // a fan of long poles with ribbons
   for(let i=0;i<7;i++){const a=(i-3)*.17;push(-78,-8,a);cane(0,0,0,-98,3.6,i%2?BAM:JADE,{ink:2,seg:22});poly([0,-98,14,-104,11,-92,20,-88,0,-86],SILK[0],K,1.6);pop()}basketB(-78,0,56,26,{co:DARKW})
   // three drums
   for(const [x,y,r] of [[22,0,24],[70,0,24],[46,-34,22]]){box(x-r,y-30,2*r,28,hor(x-r,2*r,'#ff7a52','#c8302a','#7a1620'),K,2.6,8);dot(x,y-30,r,'#fbeccb',K,2.6,r*.34);dot(x,y-30,r*.4,'#e0a060',null,0,r*.14);for(let i=0;i<5;i++)dot(x-r+5+i*(2*r-10)/4,y-21,2.4,'#ffd97a',K,1)}
   coil(114,-4,20,4)},
  live(){push(112,-116,.12*sin(T*1.4));hang(0,0,18);dot(0,34,17,radial(0,34,18,'#ffe9a0','#e0a030','#8a5214'),K,2.6);dot(0,34,6,'#f6cf6a',K,1.8);pop()}},
 shop:{sh:'lantern',m:['slat',BAM,'#c8302a'],
  in(W){paperWall('#ffe6ae','#e8a45a');
   for(let j=0;j<3;j++)cane(-138,-12-j*13,-52,-12-j*13,6.5,j%2?JADE:BAM,{seg:30});
   bench(12,112,38);legs(12,112,-34,30)
   for(const [x,k] of [[-96,0],[-70,1],[-44,2],[-18,0]]){hang(x,-120,-96);if(k===0){line(x,-98,x,-68,K,7);line(x,-98,x,-68,'#c2843f',4);box(x-11,-104,22,13,'#a8662f',K,2.2,3)}else if(k===1){blob([x-9,-96,x+9,-96,x+7,-64,x,-56,x-7,-64],'#d8dfe4',K,2);box(x-5,-104,10,12,'#a8662f',K,2)}else coil(x,-82,12,2)}
   // a half woven basket on the bench
   basketB(92,-44,50,26);for(let i=0;i<8;i++){const x=70+i*6.4;line(x,-70,x+(i-3.5)*2.4,-94-6*(i%3),K,3.8);line(x,-70,x+(i-3.5)*2.4,-94-6*(i%3),'#f0d08a',2)}},
  live(){lampB(28,-104,.95);for(let i=0;i<4;i++){const e=(T*1.6+i/4)%1;push(40+26*e*(i%2?1:-1),-46-26*sin(e*PI),T*7+i);curve([-6,0,0,-4,6,0],'#ffe9a8',2.4);pop()}}},
 kitchen:{sh:'onion',m:['glaze',TERRA],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#ffd9a0','#c87a4a'));for(let i=0;i<9;i++)curve([-170,-10-i*15,0,-18-i*15,170,-10-i*15],'#9a4a2a33',3)
   // clay stove with three mouths
   blob([-128,2,-126,-26,-108,-40,-34,-40,-18,-26,-16,2],vert(-42,44,'#d98652','#8f4228'),K,3,.35);for(const x of [-98,-46]){dot(x,-15,13,'#3a1410',K,2.6)}
   // a tower of bamboo steamers
   for(let j=0;j<4;j++){box(-70,-62-j*19,56,19,hor(-70,56,'#f8dfa0','#d2a050','#9a6a2c'),K,2.4,4);line(-68,-52-j*19,-16,-52-j*19,'#8a5a2466',2);for(let i=0;i<7;i++)line(-66+i*8,-60-j*19,-66+i*8,-46-j*19,'#8a5a2433',1.6)}c.beginPath();c.ellipse(-42,-120,30,9,0,PI,TAU);c.closePath();paint('#e0b060',K,2.4)
   bench(22,104,36);for(const [x,co] of [[42,'#7fb84a'],[64,'#94c95a'],[86,'#7fb84a']]){poly([x-10,-42,x+10,-42,x+7,-58,x-7,-58],co,K,2);line(x,-42,x,-58,'#f4e0a0',2.4);line(x-9,-50,x+9,-50,'#f4e0a0',2.4)}jarB(114,-41,24,28,['#8fd0c0','#3f8a80','#1f4a4a'],0)
   // gourds, corn and ladles on a bent rod
   curve([0,-104,56,-116,126,-88],K,9);curve([0,-104,56,-116,126,-88],'#d8a84c',5.4);for(const [i,x] of [14,34,54,76,98,116].entries()){const y=-107-(i===2?5:i===1||i===3?3:-6*(i>3)*(i-3));if(i%3===0){hang(x,y,y+9);dot(x,y+17,6,'#f0a04a',K,1.8);dot(x,y+29,9,'#f0a04a',K,2)}else if(i%3===1){hang(x,y,y+8);blob([x-6,y+8,x+6,y+8,x+5,y+28,x,y+34,x-5,y+28],'#ffd24a',K,2);poly([x-7,y+10,x,y+2,x+7,y+10,x,y+16],'#7fb84a',K,1.5)}else{hang(x,y,y+22);dot(x,y+29,8,'#8a5228',K,2)}}},
  live(){for(const x of [-98,-46])flame(x,-7,17,17,x);blob([-122,-68,-124,-52,-114,-40,-84,-40,-74,-52,-76,-68],vert(-68,28,'#b8623a','#5f2618'),K,2.8,.4);dot(-99,-68,24,'#8f4228',K,2.8,6.5);dot(-99,-68,20,'#ff7a2a',K,1.8,4.6);for(let i=0;i<3;i++){const e=(T*1.1+i/3)%1;dot(-110+i*11,-69,2.6+3*e,'#ffb46a','#c94a1a',1.2,1.5+1.6*e);puff(-108+i*9+4*sin(T*2+i),-76-44*e,13+20*e,i,.4*(1-e))}for(let i=0;i<4;i++){const e=(T*.7+i/4)%1;puff(-52+i*8,-124-20*e,14+16*e,i,.4*(1-e))}}},
 radio:{sh:'cage',m:['weave',['#ffd97a','#dca03a','#8a5a1c'],'#2f8a78'],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#2f7a78','#143c44'));for(let i=-6;i<=6;i++)curve([i*8,-RH-2,i*21,-RH*.68,i*21,4],'#e8b84a99',3.4)
   // the painted silk map
   rodH(-120,-112,112,5);box(-114,-108,100,72,vert(-108,72,'#fbf0d0','#ecd6a0'),K,2.4);for(const [x,h] of [[-96,26],[-74,38],[-50,30],[-30,20]])blob([x-14,-44,x-10,-44-h*.7,x,-44-h,x+10,-44-h*.7,x+14,-44],'#7fae92','#3f6a5a',1.6);curve([-64,-38,-58,-52,-68,-66,-54,-84],'#4aa0c8',4);for(const [x,y] of [[-96,-76],[-74,-88],[-42,-80],[-28,-66]])dot(x,y,3.6,'#ff6a3a',K,1.2);rodH(-120,-34,112,5);for(const x of [-116,-12])line(x,-30,x,-18,'#d9322e',3)
   // speaking tubes: canes that end in flowers
   for(let i=0;i<5;i++){const x=28+i*20,h=44+[18,34,46,30,12][i];cane(x,0,x,-h,5,i%2?JADE:BAM,{seg:26,ink:2.2});for(let j=0;j<5;j++){push(x,-h-4,-PI/2+(j-2)*.55);blob([0,0,7,-6,17,0,7,6],['#ff8a5a','#ffd24a','#ff7aa0'][i%3],K,1.6);pop()}dot(x,-h-4,4.4,'#5a2a1a',K,1.4)}box(16,-20,112,11,'#a8662f',K,2.4,4)},
  live(){ // two message birds on the perch
   for(const [i,x] of [52,96].entries()){const y=-112+2*sin(T*2+i),f=(T+i*1.7)%4<.4?1:0;push(x,y,0,i?-1:1,1);blob([-12,0,-8,-9,4,-10,11,-4,8,5,-4,6],i?'#ff9a4a':'#5ac0e8',K,2);poly([-12,-1,-23,3,-11,5],i?'#d9622e':'#2f80b0',K,1.6);dot(6,-10,6.5,i?'#ffb46a':'#8fdcf4',K,1.9);poly([11,-11,18,-9,11,-7],'#ffd24a',K,1.4);dot(8,-11,1.5,K);if(f)blob([-4,-6,-14,-20,4,-9],i?'#d9622e':'#2f80b0',K,1.6);pop()}cane(30,-106,118,-106,3,BAM,{ink:1.8});for(let i=0;i<4;i++)lite([-96,-74,-42,-28][i],[-76,-88,-80,-66][i],9,'#ff8a3a',.5+.5*sin(T*4+i*2))}},
 battery:{sh:'acorn',m:['scale',['#ffb95a','#df6a34','#7c2a1c']],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#4a2a6a','#8a3a5a'));for(let i=0;i<26;i++)dot(-150+rand(i*3)*300,-124*rand(i*7),1.6,'#ffe9b088')
   // kites rolled and standing, one spread open
   poly([-104,-112,-66,-76,-104,-34,-142,-76],'#ffcf4a',K,3);poly([-104,-112,-66,-76,-104,-76],'#ff7a4a',K,2);poly([-104,-34,-142,-76,-104,-76],'#ff7a4a',K,2);curve([-104,-34,-94,-20,-108,-8],'#d9322e',3)
   for(let i=0;i<4;i++){push(-46+i*13,-4,(i-1.5)*.1);box(-5,-66,10,66,['#ff6a5a','#5ac0e8','#ffd24a','#8fdc6a'][i],K,2,4);line(-5,-46,5,-46,'#fff8',3);line(-5,-20,5,-20,'#fff8',3);pop()}basketB(-27,0,60,26)
   bench(26,92,30);jarB(44,-35,24,30,['#ffd97a','#c88a2a','#7a4a14'],'#d9322e');for(let i=0;i<3;i++)basketB(74+i*18,-35,16,16,{n:6,ink:2})},
  live(){for(const [i,x] of [10,38,66,94].entries())lampB(x,-104+6*(i%2),.78,1,i%2?['#ffd24a','#e8902a','#8a4a14']:SILK)}},
 dock:{sh:'boat',m:['weave',WICK,'#2f7fb0'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#4a90a8','#1f4a62'));for(let i=0;i<6;i++)curve([-140,-16-i*20,-70,-22-i*20,0,-16-i*20,70,-22-i*20,140,-16-i*20],'#ffffff1c',3)
   for(let j=0;j<3;j++){c.beginPath();c.ellipse(-52,-16-j*17,48-j*4,18,0,0,PI);c.closePath();c.save();c.clip();weave(-104,-18-j*17,104,24,j%2?DARKW:WICK,9,6);c.restore();paint(null,K,2.8);line(-100+j*4,-16-j*17,-4-j*4,-16-j*17,K,7);line(-100+j*4,-16-j*17,-4-j*4,-16-j*17,'#f0d08a',3.8)}
   for(const [x,a] of [[24,-.12],[42,.06]]){push(x,0,a);line(0,0,0,-86,K,7);line(0,0,0,-86,'#d8a84c',4);blob([-8,-82,8,-82,9,-104,0,-114,-9,-104],'#e0b060',K,2.2);pop()}coil(76,-5,20,5);coil(78,-60,11,2,'#fbeccb')},
  live(){lampB(60,-98,.85,power(960,-60))}},
 bunk:{sh:'cocoon',m:['leaf',JADE],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#c8e08a','#5f8f4a'));for(let i=0;i<9;i++)curve([-140+i*34,-RH,-128+i*32,-60,-140+i*34,0],'#3f6a3055',2.4)
   for(const [x,y,co,s] of [[-58,-14,'#4a90d0',1],[52,-14,'#ff8a4a',1],[-2,-74,'#d96aa0',.86]]){push(x,y,0,s);for(const d of [-1,1])line(d*30,-10,d*6,-60,K,4),line(d*30,-10,d*6,-60,'#e8d090',2);blob([-42,-20,-38,2,-18,12,18,12,38,2,42,-20],vert(-20,32,...WICK),K,2.8,.4);for(let i=0;i<6;i++)line(-34+i*13,-14,-30+i*12,8,'#5a301877',2);blob([-34,-20,-20,-29,20,-29,36,-20,30,-10,-30,-10],co,K,2.4,.5);dot(-26,-25,9,'#fff6e0',K,2,6);pop()}},
  live(){lampB(62,-96,.8,power(960,-200))}},
 cellar:{sh:'jar',m:['glaze',['#b8926a','#80583a','#43291c'],'#c88a2a'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#6a5a6e','#33283c'));jarB(-74,0,48,58);jarB(-26,0,44,50,['#8fc0a0','#4a806a','#264438'],'#ffd24a');jarB(-50,-54,38,44,['#ffd08a','#c88a3a','#7a4a1c'],'#3f8a80')
   // big kegs of split cane, lying down
   for(const [x,y] of [[36,-22],[80,-22],[58,-60]]){dot(x,y,21,'#c2843f',K,3);for(let i=0;i<8;i++){const a=i*PI/4;line(x+6*cos(a),y+6*sin(a),x+18*cos(a),y+18*sin(a),'#5a301866',2)}dot(x,y,14.5,null,'#f0d08a',3.4);dot(x,y,4.6,'#ffe08a',K,1.8)}},
  live(){lampB(0,-104,.85,power(960,-300))}},
 pump:{sh:'wheel',m:['slat',JADE],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#8fd8d0','#3a7f8a'));cane(-110,-104,-30,-94,7,BAM);cane(56,0,56,-120,7,JADE);cane(84,0,84,-120,7,JADE);for(const y of [-30,-84])tie(56,y),tie(84,y);box(-104,-16,90,16,'#2f80b0',K,2.6,4);line(-100,-12,-18,-12,'#bff2ff',3)},
  live(){const a=T*1.5;push(-22,-60,a);for(let i=0;i<8;i++){const q=i*PI/4;line(0,0,44*cos(q),44*sin(q),K,7);line(0,0,44*cos(q),44*sin(q),'#d8a84c',4)}dot(0,0,44,null,K,9);dot(0,0,44,null,'#e8c068',5);for(let i=0;i<8;i++){push(46*cos(i*PI/4),46*sin(i*PI/4),i*PI/4);box(-7,-8,13,16,'#a8662f',K,2,2);pop()}dot(0,0,8,'#d9322e',K,2.4);pop();for(let i=0;i<5;i++){const e=(T*1.4+i/5)%1;dot(-32-10*e,-94+80*e*e,3.4,'#cff4ff','#3f8fd0',1)}}},
 bunk2:{sh:'cocoon',m:['weave',WICK,'#5f9a3c'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#ffe0b0','#d08a5a'));for(let i=0;i<7;i++)curve([-140,-120+i*18,0,-112+i*18,140,-120+i*18],'#8a4a2a33',2.6)
   for(const [x,co] of [[-54,'#ff8aa4'],[52,'#8fb8ff']]){for(let i=-3;i<=3;i++){push(x+i*12,-8,i*.24);blob([-10,2,-12,-26,0,-44,12,-26,10,2],i%2?co:'#fff0e8',K,2.2);pop()}blob([x-46,2,x-42,-18,x,-24,x+42,-18,x+46,2],co,K,2.8,.4);dot(x-22,-21,11,'#fff6e0',K,2,7)}hang(0,-128,-96);dot(0,-84,14,'#fff0c0',K,2.4)},
  live(){lampB(0,-92,.9)}},
 tank:{sh:'cup',m:['slat',BAM,'#2f7fb0'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#5a9ab0','#23506a'));for(const x of [70,92]){hang(x,-124,-86);blob([x-9,-88,x+9,-88,x+7,-68,x-7,-68],'#c2843f',K,2.2);line(x+8,-84,x+12,-108,K,4)}},
  live(){const y=-104;c.save();c.beginPath();c.roundRect(-96,y-6,150,102,34);c.clip();box(-96,y+6,150,96,vert(y,96,'#8ff0f0','#1f7ab0'));blob([-104,y+8,-70,y+2+3*sin(T*2),-30,y+8+3*sin(T*2+2),10,y+3+3*sin(T*2+4),60,y+8,60,y+20,-104,y+20],'#d9fffb');for(let i=0;i<7;i++){const e=(T*.5+i/7)%1;dot(-80+i*19,-10-78*e,2.6+2.4*rand(i),'#ffffffaa')}for(const [i,x] of [-60,-10,28].entries()){push(x+6*sin(T+i),-46-14*i+4*sin(T*1.4+i),0,i%2?-1:1,1);blob([-13,0,-4,-7,11,0,-4,7],['#ff8a4a','#ffd24a','#ff6a7a'][i],K,1.8);poly([-12,0,-21,-6,-21,6],['#ff8a4a','#ffd24a','#ff6a7a'][i],K,1.6);dot(5,-1.4,1.6,K);pop()}c.restore();c.beginPath();c.roundRect(-96,y-6,150,102,34);paint(null,K,9);c.beginPath();c.roundRect(-96,y-6,150,102,34);paint(null,'#e8c068',4.6)}},
 garage:{sh:'shell',m:['scale',['#a8c868','#6a9a4a','#34552f']],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#5a7a4a','#2c4230'));for(const [x,y,r] of [[-84,-22,23],[-52,-14,15],[96,-20,20]]){dot(x,y,r,null,K,10);dot(x,y,r,null,'#e0b060',6);for(let i=0;i<6;i++){const a=i*PI/3;line(x,y,x+r*cos(a),y+r*sin(a),'#a8662f',3)}dot(x,y,5,'#d9322e',K,2)}bench(-26,92,34);basketB(-8,-39,30,18);basketB(26,-39,26,22,{co:DARKW});push(52,-46,-.5);line(0,0,0,-24,K,6);line(0,0,0,-24,'#c2843f',3.4);box(-9,-32,18,11,'#a8662f',K,2,3);pop()
   curve([-60,-92,0,-112,60,-92],K,8);curve([-60,-92,0,-112,60,-92],'#d8a84c',4.6);for(const x of [-34,-8,20,44]){hang(x,-103,-84);coil(x,-78,8,1)}},
  live(){lampB(0,-86,.85)}},
 clinic:{sh:'lotus',m:['leaf',['#ffd9e0','#f29ab0','#b04a72']],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#fff2dc','#f0c8b0'));
   // drawers full of herbs
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=-112+i*21,y=-88+j*21;box(x,y,20,20,(i+j)%2?'#c2843f':'#d89a52',K,2,2);dot(x+10,y+12,2.2,'#ffe08a',K,1);leaf(x+4,y+7,-.3,12,['#6fae44','#e8705a','#ffce5a'][(i*2+j)%3],1)}
   // a rocking bed of rattan
   push(-8,-5,0,.9);curve([8,-4,34,3,76,3,104,-6],K,9);curve([8,-4,34,3,76,3,104,-6],'#c2843f',5);blob([4,-34,16,-14,60,-10,92,-14,108,-28,102,-8,60,2,14,-4],vert(-34,36,...WICK),K,2.8,.4);blob([28,-18,50,-26,92,-20,96,-10,30,-8],'#5fc0a0',K,2.4,.5);dot(20,-27,10,'#fff',K,2,7);pop()
   // the sign: a leaf cross on a paper moon
   dot(34,-86,24,'#fffdf0',K,3);for(let i=0;i<4;i++){push(34,-86,i*PI/2);blob([0,0,7,-8,0,-19,-7,-8],'#5fae4a',K,1.8);pop()}dot(34,-86,4,'#ffd24a',K,1.4)
   for(const [i,x] of [-84,-64,72,92].entries()){hang(x,-122,-108);for(let k=0;k<3;k++)leaf(x,-108,PI/2+(k-1)*.4,24,i%2?'#8fb84a':'#c88ad0',1.4)}},
  live(){const q=.35*sin(T*3);blob([-34,-14,-30,0,-6,0,-2,-14],'#9aa8a0',K,2.4,.4);push(-18,-12,q);line(0,0,8,-26,K,7);line(0,0,8,-26,'#e0d8c0',4);pop()}},
 lift:{sh:'bell',m:['weave',['#f0c27c','#c2843f','#7c4a22'],'#c8302a'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#a8744a','#5a3620'));for(let i=0;i<6;i++)line(-120,-10-i*22,120,-10-i*22,'#2a120a33',3);box(-92,-26,56,26,hor(-92,56,'#e0b060','#a8662f','#6a3a1a'),K,2.6,6);for(let i=0;i<6;i++)line(-84+i*8,-25,-84+i*8,-1,'#fbeccb',3)
   hang(-64,-124,-26);box(-34,-92,44,28,'#fbf0d0',K,2.4,4);poly([-22,-72,-12,-88,-2,-72],'#5fae4a',K,1.8)},
  live(){const a=liftA*.05,peg=(x,y,r,a,n,co)=>{push(x,y,a);for(let i=0;i<n;i++){const q=i*TAU/n;line(r*.8*cos(q),r*.8*sin(q),(r+6)*cos(q),(r+6)*sin(q),K,8);line(r*.8*cos(q),r*.8*sin(q),(r+5)*cos(q),(r+5)*sin(q),'#f0d08a',4.6)}dot(0,0,r,co,K,3);for(let i=0;i<4;i++)line(0,0,r*.8*cos(i*PI/2),r*.8*sin(i*PI/2),'#5a301888',4);dot(0,0,r*.26,'#d9322e',K,2);pop()};peg(28,-58,26,a,9,'#c2843f');peg(66,-32,17,-a*1.5,6,'#e0b060');lampB(-14,-112,.7)}},
 green:{sh:'leafy',m:['leaf',['#b8e070','#6fb04a','#33692f']],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#e8f8b8','#8fc46a'));for(let i=-4;i<=4;i++)curve([i*6,-RH,i*26,-60,i*20,0],'#5f8f3a66',3);for(const y of [-44,-80])line(-130,y,130,y,'#c89a4488',4)
   for(const [i,x] of [-86,-46,-6,34,74].entries()){basketB(x,0,32,20,{n:8});vine([x,-20,x+8*(i%2?1:-1),-48,x,-78,x+10,-104],4,7,i*5);for(let k=0;k<3;k++)dot(x+(k%2?12:-11),-38-k*22,6.4,['#ff5a3a','#ffb52e','#ff5a3a'][k],K,1.8)}},
  live(){for(let i=0;i<4;i++){const e=(T*.8+i/4)%1;for(let j=0;j<3;j++)line(-78+i*48+j*8,-118+44*e,-78+i*48+j*8,-110+44*e,'#bfeeff',2)}for(let i=0;i<2;i++){const a=T*1.2+i*3;push(60*sin(a*.7),-70+20*cos(a),0,.5+.5*abs(sin(T*12)),1);blob([0,0,-9,-8,-8,6],i?'#ff9ad0':'#ffe06a',K,1.4);blob([0,0,9,-8,8,6],i?'#ff9ad0':'#ffe06a',K,1.4);pop()}}}
}
const podW=r=>TW[r[0]].w/2
const PM=[300,60] // room picture: margin at the sides and above
function podTrim(k,W){ // what sticks out of the outline: twigs, collars, rings, tassels
 const S=P2=>halfAt(k,W,P2)
 if(k==='nest')for(let i=0;i<46;i++){const u=rand(i*3)*.95,d=i%2?1:-1,x=d*S(u),a=(d>0?0:PI)+(rand(i*7)-.5)*1.5,l=16+22*rand(i*5);push(x-d*8,-u*PH,a);line(0,0,l,0,K,6);line(0,0,l,0,['#c8945a','#94602f','#e0b878'][i%3],3.4);pop()}
 if(k==='lantern'){for(const [v,h] of [[-PH-4,13],[-9,13]]){box(-W*.46,v,W*.92,h,'#d9322e',K,3.4,3);for(let i=0;i<9;i++)dot(-W*.4+i*W*.1,v+h/2,2.4,'#ffd97a')}}
 if(k==='cage'){for(let i=-4;i<=4;i++)curve([i*W*.2,0,i*W*.205,-PH*.5,i*W*.17,-PH*.76,i*W*.02,-PH*1.02],Math.abs(i)===4?'#8a5a1c':'#8a5a1c00',4);dot(0,-PH-12,11,null,K,8);dot(0,-PH-12,11,null,'#e8c068',4.6)}
 if(k==='onion'){box(-W*.24,-PH*1.1,W*.48,10,'#d9322e',K,3,4)}
 if(k==='acorn'){line(0,-PH,16,-PH-18,K,13);line(0,-PH,16,-PH-18,'#8a5228',8);for(const d of [-1,1])leaf(d*4,-PH-2,d>0?-.3:PI+.3,42,'#8cbc4a',2.4)}
 if(k==='jar'){box(-W*.68,-PH-5,W*1.36,12,'#f0d08a',K,3.2,5)}
 if(k==='shell')for(const d of [-1,1])blob([d*W*1.02,-4,d*W*1.3,-10,d*W*1.36,2,d*W*1.1,6],'#a8c868',K,3,.4)
 if(k==='boat')for(const d of [-1,1])curve([d*W*.86,-PH*.42,d*W*1.12,-PH*.4,d*W*1.3,-PH*.56],K,12),curve([d*W*.86,-PH*.42,d*W*1.12,-PH*.4,d*W*1.3,-PH*.56],'#f0d08a',7)
 if(k==='bell'){dot(0,-PH-4,11,'#d9322e',K,3)}
 if(k==='leafy'){curve([0,-PH*1.02,8,-PH*1.12,22,-PH*1.16],K,10);curve([0,-PH*1.02,8,-PH*1.12,22,-PH*1.16],'#6fb04a',5.6)}
 if(k==='cup'){poly([-W*1.02,-PH,W*1.02,-PH,W*1.02,-PH-9,-W*1.02,-PH-9],'#f6dc88',K,3.2)}
 if(k==='stone')for(const [x,u] of [[-.92,.16],[.9,.24],[-.6,.72],[.42,.88]]){for(let i=0;i<5;i++)dot(x*W+(i-2)*9,-u*PH-5+4*abs(i-2),8,i%2?'#6f9a3f':'#8fbc52',K,1.8)}
}
function podPic(r){const P=POD[r[2]],W=podW(r),w=W*2.7,h=RH+46;return layer('pod_'+r[2],w,h,()=>{c.translate(w/2,RH+26)
 if(P.sh==='nest')podTrim('nest',W);shellOf(P.sh,W,P.m);if(P.sh!=='nest')podTrim(P.sh,W);if(SHAPE[P.sh].petal)for(const d of [-1,1])for(const [x,a,l] of [[.98,.5,58],[1.06,.95,46]]){push(d*W*x,-34,d*a);blob([-16,0,-19,-l*.6,0,-l,19,-l*.6,16,0],vert(-l,l,'#ffe6ea','#f29ab0'),K,3);pop()}
 outline(P.sh,W,RIM);c.save();c.clip();push(0,0,0,.93,.93);P.in(W);pop();const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#1a0a1e80');g.addColorStop(.32,'#1a0a1e00');box(-W*1.3,-RH-8,W*2.6,RH+10,g);outline(P.sh,W,RIM);paint(null,'#1a0a1e55',14);c.restore();outline(P.sh,W,RIM);paint(null,K,4.4);outline(P.sh,W,RIM-3.4);paint(null,'#ffe9b077',2)
 },2)}
