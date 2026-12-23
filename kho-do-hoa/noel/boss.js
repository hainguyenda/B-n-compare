
// ===================== Bosses. All face left, feet at (0,0) =====================
function shard(x,y,l,w,a,k=0){push(x,y,a);const C=k?['#eafcff','#7fd2f5','#2f78c4']:['#ffffff','#a9e4ff','#4d9fe0'];poly([-w/2,0,-w*.34,-l*.62,0,-l,w*.38,-l*.55,w/2,0],C[1],K,max(2,w*.09));poly([-w/2,0,-w*.34,-l*.62,0,-l,-w*.04,0],C[0]);poly([w*.14,0,0,-l,w*.38,-l*.55,w/2,0],C[2]);line(-w*.2,-l*.1,-w*.1,-l*.6,'#ffffffbb',max(1.4,w*.05));poly([-w/2,0,-w*.34,-l*.62,0,-l,w*.38,-l*.55,w/2,0],null,K,max(2,w*.09));pop()}
function hurtTint(hit){if(hit>0)adding(()=>{alpha(.5*hit)})}
// 1 · SNOWMAUL: a mountain of dirty snow that swallowed a village
// o {t, arm 0..1 (raise), mouth 0..1, melt 0..1, hit, walk}
function snowmaul(o={}){
 const w=o.walk??0,st=T*2.6,ph=sin(st)*w,m=o.melt??0,mouth=o.mouth??.4,S=['#ffffff','#dbe9fb','#86a6d4'],hit=o.hit??0
 push(3*hit*sin(T*70),0,.018*ph,1+.25*m,1-.62*m)
 const treeArm=(x,y,a,b,far)=>{push(x,y,a);for(const [q,z] of [[K,42],[far?'#4a2c1e':'#6e4429',33]]){line(0,0,-110,0,q,z)}line(-10,-8,-104,-8,'#9a6a40',5);for(let i=0;i<4;i++)line(-20-i*24,8,-32-i*24,11,'#3d2416',3);for(const e of [-1,1])for(let i=0;i<2;i++){poly([-40-i*34,e*16,-66-i*30,e*(40-i*8),-56-i*34,e*14],'#2f7a50',K,2.6)}
  push(-110,0,b);for(const [q,z] of [[K,34],[far?'#4a2c1e':'#6e4429',26]])line(0,0,-86,0,q,z);line(-6,-6,-78,-6,'#9a6a40',4);for(const [v,l] of [[-.62,60],[-.1,74],[.42,60]]){push(-84,0,v);for(const [q,z] of [[K,20],['#6e4429',13]])line(0,0,-l*.6,0,q,z);shard(-l*.6,0,30,15,-PI/2);pop()}pop();pop()}
 const up=o.arm??0
 treeArm(78,-250+4*ph,-.15-1.9*up+.08*sin(T*2),-.5+.9*up,1)
 // lower lump
 blob([-128,-6,-152,-62,-128,-122,-60,-150,30,-152,118,-124,150,-60,130,-6,0,6],radial(0,-80,175,...S),K,5)
 for(let i=0;i<9;i++)curve([-120+i*28,-30-20*rand(i),-108+i*28,-20-20*rand(i),-94+i*28,-32-20*rand(i)],'#7f9fcf88',3)
 // swallowed things: a sledge, a road sign, a cabin window
 push(74,-52,.3);poly([-40,0,34,0,44,-12,38,-20,-40,-14],'#c9243c',K,3);for(const x of [-26,12])line(x,0,x,12,K,5);line(-46,12,34,12,K,6);line(-46,12,34,12,'#ffcf5a',2.6);pop()
 push(-88,-60,-.25);box(-22,-24,44,40,'#8a5228',K,3,2);box(-15,-18,30,28,'#ffd77a',K,2.4);line(0,-18,0,10,K,2.4);line(-15,-4,15,-4,K,2.4);lite(0,-4,34,'#ffb347',.5);pop();snowcap(-116,-62,-82,9,4)
 // middle lump with the maw
 blob([-104,-128,-124,-184,-100,-240,-40,-264,30,-264,96,-238,120,-182,100,-128,0,-112],radial(0,-196,140,...S),K,5)
 const o2=12+36*mouth;blob([-104,-190,-62,-202,-6,-200,34,-186,14,-176+o2*.9,-34,-168+o2,-84,-176+o2*.8],'#1b0c26',K,4);blob([-84,-170+o2*.5,-40,-166+o2*.7,0,-172+o2*.55,-20,-164+o2,-66,-170+o2*.86],'#5a1a4a');lite(-40,-180+o2*.5,52,'#48d6ff',.55)
 for(let i=0;i<7;i++){const x=-98+i*19;push(x+8,-196+3*sin(i),PI+.08*sin(i));shard(0,0,18+8*rand(i),13,0);pop()}for(let i=0;i<6;i++)shard(-84+i*17,-170+o2*.95-3*sin(i*.6*PI/2),16+8*rand(i+4),12,.05)
 for(const [x,y] of [[70,-150],[76,-182],[70,-214]]){dot(x,y,10,'#2c2744',K,3);dot(x-3,y-3,3,'#6a6590')}
 poly([-86,-262,76,-262,88,-238,-92,-240],'#23704a',K,4);for(let i=0;i<8;i++)poly([-80+i*21,-262,-70+i*21,-262,-72+i*21,-239,-84+i*21,-240],'#e0503c');push(56,-240,.3+.1*sin(T*2.4));poly([-16,0,18,0,16,70,4,58,-10,74],'#23704a',K,3.6);box(-13,18,28,10,'#e0503c');box(-12,42,26,10,'#e0503c');pop()
 // head
 push(-14,-258+3*ph,.05*sin(T*1.7)-.05*up)
 blob([-66,0,-84,-44,-62,-92,-6,-108,54,-92,74,-44,56,0,0,12],radial(0,-50,92,...S),K,5)
 for(const [x,r] of [[-46,17],[8,20]]){dot(x,-54,r,'#17102e',K,4);dot(x-3,-53,r*.55,'#5fe8ff');dot(x-4,-55,r*.24,'#fff');lite(x-2,-54,r*3.2,'#46d2ff',.95)}
 poly([-78,-82,-30,-66,-34,-56,-74,-68],'#2c2744',K,2);poly([-8,-68,36,-88,34,-74,-2,-56],'#2c2744',K,2)
 poly([-20,-44,-106,-24,-26,-26],'#ff8420',K,4);for(let i=0;i<4;i++)line(-40-i*15,-40+i*4,-42-i*15,-31+i*2,'#a84a10',2.6);line(-24,-42,-84,-29,'#ffc07a',3)
 curve([-62,-10,-40,-16,-10,-12,20,-18,42,-10],K,5);for(let i=0;i<6;i++)shard(-54+i*17,-13,11,9,PI)
 hat(-2,-94,132,1,.5*sin(T*1.8)+.4*ph,1,.04);pop()
 treeArm(-74,-226+4*ph,.35-2.1*up+.09*sin(T*2+1),.5-1.1*up,0)
 if(m>0)for(let i=0;i<8;i++){const q=(T*.8+i/8)%1;dot(-120+i*34,-150+150*q*q,7*(1-q)+2,'#9fe0ff',K,1.6,10*(1-q)+2)}
 pop()
}
// 2 · HOLLOW STAG: leader of the ghost herd
function hollowStag(o={}){
 const g=o.dist??T*160,rear=o.rear??0
 push(3*(o.hit??0)*sin(T*70),0,.42*rear)
 for(let i=0;i<16;i++){const e=(T*.9+i/16)%1;push();alpha(.36*(1-e)*(o.fade??1));dot(90+150*e,-190+60*sin(i*4+T*3)-20*e,46-22*e,o.gold?'#ffd86a':'#4fc8ff',null,0,20-9*e);pop()}
 if(o.solid<1)alpha(.62+.38*(o.solid??1));stag(7,390,g*.45,{gold:o.gold,still:o.still})
 // crown of extra antlers with stolen baubles and chains
 push(-136,-322+3*sin(g*.05*2+1));for(const [d,s,x] of [[1,1.25,26],[-1,1.05,-10]]){antler(x,0,d,s,'#cfe9f5');for(const [a,b,k] of [[34,-56,0],[4,-60,1],[42,-36,2]]){const X=x+a*s*d,Y=b*s,w=.18*sin(T*3+k+d);push(X,Y,w);line(0,0,0,16,K,2);dot(0,24,9,radial(0,24,9,'#fff',['#ff5a4a','#ffd24a','#52e08a'][k],'#5a1a3a'),K,2.4);pop()}}pop()
 if(!o.gold)for(let i=0;i<7;i++){const a=PI*.18*i;ring(-86+40*cos(a),-236+30*sin(a)+8*sin(T*4+i),7,'#a9b6cc',4)}
 pop()
}
// 3 · GRAVE EXPRESS: skull engine and three coffin wagons. x=0 is the nose, body to the right.
function wheel(x,y,r,a){dot(x,y,r,'#3a3150',K,4);ring(x,y,r*.76,'#8d86a8',3);for(let i=0;i<6;i++){const q=a+i*PI/3;line(x,y,x+cos(q)*r*.74,y+sin(q)*r*.74,'#8d86a8',4)}dot(x,y,r*.22,'#d8b04a',K,2.4)}
function wagon(k,a){
 const x=0,b=1.8*sin(T*27+k*2);line(x-30,-34,x+20,-34,K,14);line(x-30,-34,x+20,-34,'#6a6288',7)
  poly([x,-40+b,x+18,-150+b,x+196,-150+b,x+214,-40+b],vert(-150,110,'#6b4358','#46293f','#2c1830'),K,5);for(let i=0;i<5;i++)line(x+30+i*38,-146+b,x+24+i*41,-44+b,'#22122a',4)
  box(x+4,-166+b,206,18,'#8a5a6e',K,4,5);snowcap(x+8,x+206,-164+b,12,k*7)
  if(k===0){box(x+40,-128+b,134,70,'#ffd98a',K,4,4);for(let i=0;i<3;i++)gift(x+64+i*42,-60+b,34,i+2);for(let i=0;i<7;i++)line(x+46+i*20,-128+b,x+46+i*20,-58+b,K,5);lite(x+106,-94,90,'#ffb347',.35)}
  else{poly([x+106,-134+b,x+128,-112+b,x+118,-62+b,x+94,-62+b,x+84,-112+b],'#93708a',K,4);line(x+106,-124+b,x+106,-74+b,K,5);line(x+92,-108+b,x+120,-108+b,K,5)}
  for(const w of [x+48,x+166])wheel(w,-26,25,a)
  push(x+70+k*20,-172+b);zed(k%3,k+9,96,0,{still:1});pop()
}
function express(o={}){
 const a=-(o.dist??T*400)/36,j=2.4*sin(T*31)*(o.shake??1),hit=o.hit??0
 push(4*hit*sin(T*70),0)
 const cars=o.cars??3
 for(let k=cars-1;k>=0;k--){push(360+k*250);wagon(k,a);pop()}
 // engine
 push(0,j*.6)
 box(78,-176,240,120,vert(-176,120,'#7d86aa','#4a4f78','#262848'),K,5,18);for(const x of [130,186,242])box(x,-178,13,124,'#c9a03e',K,3);line(92,-160,306,-160,'#c8d2ee88',5)
 box(236,-262,110,206,vert(-262,206,'#a02a3e','#6d1830','#3d0d22'),K,5,6);box(256,-236,64,56,'#ff9a3a',K,4,4);lite(288,-208,80,'#ff7a2a',.7);line(288,-236,288,-180,K,4);box(222,-280,140,22,'#3b2846',K,5,5);snowcap(226,358,-278,16,3)
 // chimney with its hat and green steam
 for(let i=0;i<7;i++){const e=(T*1.1+i/7)%1;puff(140+190*e,-270-90*e,34+90*e,i,.6*(1-e),1);push();alpha(.35*(1-e));dot(140+190*e,-268-90*e,20+30*e,'#54e0ff');pop()}
 poly([116,-176,108,-250,172,-250,164,-176],'#39345a',K,5);box(98,-262,84,20,'#c9a03e',K,4,4);hat(140,-262,92,1,.9+.1*sin(T*20),1,.06)
 dot(206,-184,17,'#c9a03e',K,4)
 // skull nose
 blob([-6,-130,14,-184,64,-204,112,-184,116,-96,84,-66,30,-72],radial(50,-140,80,'#ffffff','#dcecf4','#8fa9c4'),K,5)
 for(const [x,r] of [[22,17],[74,22]]){dot(x,-142,r,'#170b26',K,4);dot(x-3,-141,r*.5,'#ff5a2a');lite(x-3,-141,r*4,'#ff6a2a',1)}
 poly([42,-124,54,-104,34,-104],'#170b26',K,3);curve([86,-184,96,-166,88,-150],'#6d88a6',3.4)
 const mo=o.mouth??.4;poly([-2,-92,110,-92,118,-66,4,-66],'#170b26',K,4);for(let i=0;i<7;i++)poly([2+i*16,-93,16+i*16,-93,9+i*16,-74],'#f4fbff',K,2)
 push(4,-60+14*mo,.02);poly([-34,34-14*mo,-6,-4,118,-4,124,34-14*mo],'#8a92b8',K,5);for(let i=0;i<8;i++)poly([-4+i*15,-4,8+i*15,-4,2+i*15,-21],'#e6f2fa',K,2);for(let i=0;i<7;i++)line(2+i*17,2,-18+i*20,30-14*mo,K,5);pop()
 for(const w of [104,170,236,302])wheel(w,-30,29,a);const q=[104+18*cos(a),-30+18*sin(a)];box(q[0],q[1]-6,198,12,'#c9d2ea',K,3.4,5)
 lite(-30,-110,120,'#bff4ff',.35);poly([-10,-132,-420,-220,-420,-20,-10,-98],'#bff0ff14')
 pop();pop()
}
// 4 · FROST KING. o {arm: staff raise 0..1, hand: left hand reach 0..1, mouth, hit, crack 0..1, sil: silhouette colour, eyes 0..1}
function frostKing(o={}){
 const br=sin(T*1.5),up=o.arm??.15,re=o.hand??.2,mo=o.mouth??.25,hit=o.hit??0,cr=o.crack??0,ey=o.eyes??1
 push(5*hit*sin(T*70),0,.012*br)
 // cloak
 const cl=[-190,10,-232,-120,-206,-270,-150,-392,-40,-440,80,-440,190,-390,248,-264,276,-120,250,10,120,24,-60,24];for(let i=0;i<5;i++)0
 blob(cl,grad(-230,-440,480,460,'#2b3f86','#1b2560','#0f1238'),K,7)
 for(let i=0;i<8;i++)curve([-150+i*46,-360+26*abs(i-3.5),-176+i*52+6*sin(T*1.3+i),-190,-190+i*56+10*sin(T*1.3+i+1),2],'#0a0c2c99',7)
 for(let i=0;i<8;i++)curve([-140+i*46,-352+26*abs(i-3.5),-166+i*52+6*sin(T*1.3+i),-190,-180+i*56+10*sin(T*1.3+i+1),2],'#5f82d855',3)
 for(let i=0;i<15;i++){const x=-196+i*31;blob([x-22,14,x-14,-20-8*(i%2),x+10,-24-8*(i%3),x+22,10,x,26],vert(-30,56,'#ffffff','#cfe2f7','#8fb0da'),K,3)}
 // staff arm (behind)
 const bone=(x,y,a,l,w,C)=>{const u=x+cos(a)*l,v=y+sin(a)*l;for(const [q,z] of [[K,w+9],[C[1],w]])line(x,y,u,v,q,z);const nx=-sin(a)*w*.26,ny=cos(a)*w*.26;line(x-nx,y-ny,u-nx,v-ny,C[0],w*.24);return[u,v]}
 const AR=['#8ecbf0','#3e6cb8']
 // torso armour
 blob([-112,-70,-140,-200,-128,-318,-40,-356,60,-356,136,-316,144,-200,112,-70,0,-54],grad(-130,-350,260,300,'#7fb8ea','#3b62b4','#1b2c6e'),K,6)
 poly([-104,-300,-14,-250,-24,-170,-112,-196],'#a9defa',K,4);poly([112,-300,-14,-250,-24,-170,118,-196],'#5a94d8',K,4);poly([-112,-196,-24,-170,-30,-110,-100,-120],'#7fbcec',K,4);poly([118,-196,-24,-170,-30,-110,104,-118],'#3f70bc',K,4)
 line(-90,-286,-28,-250,'#ffffffaa',4);line(-100,-204,-40,-184,'#ffffff77',3)
 const heart=.6+.4*sin(T*3.4);dot(-22,-214,27,'#0c1440',K,5);poly([-22,-238,-4,-214,-22,-190,-40,-214],cr>.5?'#ffb24a':'#7ff4ff',K,3);lite(-22,-214,80,cr>.5?'#ff9a3a':'#52dcff',(.55+.3*heart)*ey)
 box(-108,-96,218,26,'#241d50',K,5,6);for(let i=0;i<6;i++){if(i===2)continue;push(-86+i*38,-70,.1*sin(T*2+i));line(0,0,0,12,K,3);dot(0,24,12,radial(0,24,12,'#d8f4ff',['#b8405a','#4a6fc0','#c08a3a'][i%3],'#1a1238'),K,3);pop()}
 blob([-34,-104,-10,-112,16,-104,20,-80,4,-60,-22,-60,-36,-80],'#dcecf4',K,4);dot(-18,-86,6,'#170b26');dot(4,-86,6,'#170b26')
 if(cr>0){push();alpha(min(1,cr*1.6));for(const p of [[-22,-214,-60,-260,-50,-300,-84,-330],[-22,-214,30,-240,44,-290,90,-300],[-22,-214,-50,-150,-90,-130],[-22,-214,24,-160,60,-120,66,-84]]){curve(p,'#ff8a2a',7);curve(p,'#fff0b0',3)}pop();lite(-22,-214,170,'#ffa03a',.55*cr)}
 // far shoulder and staff
 const sx=132,sy=-300,a1=PI*.28-1.55*up+.03*br,e1=bone(sx,sy,a1,92,46,AR),a2=-PI*.42-.35*up,h1=[e1[0]+cos(a2)*92,e1[1]+sin(a2)*92]
 push(h1[0],h1[1],.14-.5*up)
 for(const [q,z] of [[K,30],['#dff4ff',20]]){c.beginPath();c.moveTo(0,190);c.lineTo(0,-150);c.arc(-52,-150,52,0,-PI*1.06,true);paint(null,q,z)}
 c.save();c.setLineDash([22,24]);c.lineCap='butt';c.beginPath();c.moveTo(0,190);c.lineTo(0,-150);c.arc(-52,-150,52,0,-PI*1.06,true);paint(null,'#3f86d8',19);c.restore()
 for(const [x,y,a,l] of [[14,-60,.9,34],[-14,-20,-.9,30],[16,40,1.1,28],[8,-170,.6,46],[-52,-206,0,48],[-90,-186,-.6,38]])shard(x,y,l,20,a)
 lite(-52,-150,120,'#5fe4ff',.65*ey);dot(-52,-150,19,'#e8fdff',K,4);lite(-52,-150,52,'#ffffff',.6*ey);pop()
 bone(e1[0],e1[1],a2,86,40,AR);dot(e1[0],e1[1],28,'#7fc0ee',K,5);shard(e1[0]+8,e1[1]+6,44,24,1.9)
 for(let i=0;i<4;i++){push(h1[0],h1[1],-.5+i*.02);box(-24,-26+i*13,42,14,'#bfe6fb',K,3,6);pop()}
 for(const [x,l,a] of [[96,74,.1],[126,100,.42],[158,82,.78],[176,50,1.2]])shard(x,-318,l,36,a,1);blob([84,-344,130,-352,176,-318,178,-276,134,-262,92,-284],grad(90,-350,80,90,'#c6eeff','#5a9ade','#28489a'),K,5)
 // fur collar
 for(let i=0;i<9;i++){const x=-118+i*30,y=-338-26*sin(i/8*PI);blob([x-26,y+20,x-20,y-16,x+8,y-22,x+27,y+4,x+14,y+30],vert(y-24,56,'#ffffff','#dbe9fa','#97b6de'),K,3.4)}
 // head
 push(-26,-352+3*br,-.03+.04*sin(T*1.1)-.06*up)
 // beard of icicles
 for(let i=0;i<9;i++){const x=-66+i*17,l=58+52*sin((i+1)/10*PI)+10*mo,s=.05*sin(T*1.8+i*.7)+(i-4)*.045;push(x,-6+18*mo,PI-s);shard(0,0,l,25,0,i%2);pop()}
 blob([-76,-14,-90,-58,-74,-116,-20,-140,44,-132,72,-90,66,-34,30,-6,-30,2],grad(-80,-130,150,130,'#f4fdff','#a6dcf6','#4c86cc'),K,6)
 poly([-86,-60,-58,-52,-52,-26,-72,-16],'#7fb8e4');poly([8,-52,56,-60,58,-24,24,-12],'#5f9ad4')
 blob([-60,-24,-20,-34,24,-26,14,-6+30*mo,-22,2+34*mo,-52,-6+28*mo],'#10082a',K,4);for(let i=0;i<6;i++)poly([-52+i*12,-28,-41+i*12,-29,-46+i*12,-14],'#fff',K,1.8);for(let i=0;i<5;i++)poly([-44+i*12,-2+28*mo,-34+i*12,-2+28*mo,-39+i*12,-14+26*mo],'#e6f6ff',K,1.8);if(mo>.4)lite(-20,-6,60,'#5fe4ff',mo*.7)
 poly([-30,-68,-52,-36,-18,-34],'#d6f2ff',K,4)
 for(const [x,r] of [[-54,17],[12,21]]){poly([x-r,-76,x+r*.9,-80,x+r*1.05,-60,x,-52,x-r,-58],'#0c0628',K,4);if(ey>.02){dot(x-2,-67,r*.5,'#8ff6ff');dot(x-3,-68,r*.22,'#fff');lite(x-2,-67,r*4.2,cr>.5?'#ff7a3a':'#4fe0ff',ey)}}
 poly([-88,-96,-32,-76,-36,-62,-84,-78],'#e9faff',K,4);poly([-14,-76,58,-104,56,-84,-8,-60],'#e9faff',K,4)
 for(const [x,l,a] of [[-74,46,-.42],[-44,64,-.2],[-10,74,0],[26,64,.2],[58,46,.42]])shard(x,-116,l,30,a,1)
 hat(-6,-132,168,1,.5*sin(T*1.2)+.6*up,2,-.02);pop()
 // near arm, reaching claw
 const bx=-118,by=-292,b1=PI*.72+.42*re+.03*br,f1=bone(bx,by,b1,98,50,AR),b2=PI*.86+.55*re,k2=bone(f1[0],f1[1],b2,96,42,AR);dot(f1[0],f1[1],30,'#7fc0ee',K,5);shard(f1[0]+4,f1[1]+4,46,26,2.3)
 push(k2[0],k2[1],b2-PI);blob([20,-24,-14,-28,-34,-8,-30,18,6,28,24,14],'#8ecbf0',K,5);for(const [y,a,l] of [[-22,.34,60],[-6,.1,72],[12,-.14,66]]){push(-26,y,a+.1*sin(T*2+y));for(const [q,z] of [[K,22],['#6aa8e0',14]])line(0,0,-l*.45,0,q,z);shard(-l*.45,0,l*.62,19,-PI/2);pop()}push(4,24,-1.1);shard(0,0,44,18,PI);pop();pop()
 for(const [x,l,a] of [[-92,70,-.1],[-122,98,-.42],[-154,82,-.78],[-172,50,-1.2]])shard(x,-314,l,36,a,1);blob([-80,-342,-126,-352,-174,-316,-176,-272,-132,-258,-88,-280],grad(-170,-350,90,90,'#dcf6ff','#6fb0ea','#2f56a8'),K,5)
 pop()
}
