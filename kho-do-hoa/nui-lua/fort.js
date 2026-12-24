
// ===================== The volcano fortress =====================
// World units: the floor of the fort is y=0, up is negative. A is the keep, C the gatehouse in the west, B the cooling station in the east.
const RH=136,TW={A:{x:0,w:300,ld:-122},B:{x:440,w:240,ld:-92},C:{x:-430,w:220,ld:82}}
let L=1,power=()=>1,stage=()=>1,twist={},lost={},burnt={}
const PLAN=[['A',0,'hearth',1],['A',1,'forge',3],['A',2,'armory',4],['A',3,'lab',6],['A',4,'core',10],
 ['B',0,'pump',5],['B',1,'ice',5],['B',2,'fan',6],['B',3,'tank',10],
 ['C',0,'gate',3],['C',1,'clinic',7],['C',2,'canteen',9]]
const alive=r=>L>=r[3]&&L<=(r[4]??99),S1=r=>r[3]<L?1:stage(r[2])
const find=k=>PLAN.find(r=>r[2]===k&&alive(r))||PLAN.find(r=>r[2]===k)
const BR=[{id:'AB',a:'A',b:'B',f:1,x0:150,x1:320,from:5,to:99,sag:0},{id:'AC',a:'A',b:'C',f:1,x0:-150,x1:-320,from:7,to:99,sag:0}]
const sagAt=(b,u)=>0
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
const FLOORCO=['#8a7f92','#4d4560']
const shelf=(x,y,w,co='#8a5228')=>box(x,y,w,7,co,K,2)
function boulders(x,y,w,h,a='#8d8494',b='#5a5166',sd=0){box(x,y,w,h,vert(y,h,b,'#3a3346'));c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const s=34;for(let j=0;j*26<h+20;j++)for(let i=-1;i*s<w+s;i++){const X=x+i*s+(j%2?s*.5:0)+6*(rand(i*3+j*17+sd)-.5),Y=y+j*26,r=s*.5,q=.86+.2*rand(i+j*7+sd);blob([X-r,Y+13,X-r*.8,Y+2,X,Y-1+3*rand(i*5+j),X+r*.85,Y+3,X+r,Y+14,X+r*.7,Y+25,X-r*.6,Y+25],vert(Y,26,i%3?a:'#9d93a2',b),'#2a233899',2.2);curve([X-r*.6,Y+6,X,Y+3,X+r*.5,Y+6],'#ffffff2a',2)}c.restore()}
const ROOM={
 hearth(w){boulders(0,-RH,w,RH,'#a08a80','#66545a',3);box(w/2-32,-92,64,92,'#2a1a20',K,3,28);planks(w/2-27,-87,54,87,'#a8703e','#6d4024');box(w/2-27,-87,54,87,null,K,2.4,24);dot(w/2+16,-44,4,gold,K,1.6);box(26,-26,66,19,'#4a4050',K,2.6,4);for(const [x,y,u,v] of [[204,-86,286,-86]]){line(x-8,-RH,x,y,'#e8d8b0',2.6);line(u+6,-RH,u,v,'#e8d8b0',2.6);curve([x,y,(x+u)/2,y+30,u,v],K,17);curve([x,y,(x+u)/2,y+30,u,v],'#e8463a',12);curve([x+6,y+4,(x+u)/2,y+31,u-6,v+4],'#ffffff',3)}box(212,-42,64,8,'#a8703e',K,2.2,2);for(const x of [218,264])box(x,-34,7,27,'#8a5228',K,2);shelf(20,-96,76);for(let i=0;i<4;i++)box(26+i*17,-110,12,14,['#e8463a','#ffc93a','#5aa84a','#e8dcc0'][i],K,1.6,2)},
 forge(w){bricks(0,-RH,w,RH,'#a85a48','#5f2a30',26,14);box(16,-104,110,97,'#4a3a48',K,3.4,8);box(30,-70,82,56,'#1a0a0e',K,3,16);box(44,-RH,52,40,'#5a4a58',K,3);box(150,-40,70,12,'#8b97b0',K,3,3);poly([160,-28,210,-28,200,-7,170,-7],'#5d6a86',K,3);poly([220,-40,244,-36,220,-30],'#8b97b0',K,3);box(150,-120,132,40,'#3a2430',K,2.4,3);for(let i=0;i<6;i++){const x=162+i*22;line(x,-114,x,-90,'#c98a4e',4);box(x-7,-94+(i%2?0:-22),14,10,'#a9b6cc',K,1.8,1)}for(let i=0;i<3;i++)box(252+i*12-i*2,-20-i*9,34-i*4,9,'#c9732e',K,2,1)},
 armory(w){planks(0,-RH,w,RH,'#6a7f9c','#3a4a68');box(12,-118,116,70,'#26324a',K,2.4,3);for(let i=0;i<5;i++){const x=26+i*22;box(x-3,-112,6,54,'#8a5228',K,1.7,2);box(x-2,-116,4,32,'#cfd8ea',K,1.6,1)}box(12,-42,116,9,'#c98a4e',K,2.2);box(20,-33,8,26,'#8a5228',K,2);box(112,-33,8,26,'#8a5228',K,2);dot(186,-80,32,'#f4e6c8',K,3);for(const [r,q] of [[23,'#e8323c'],[15,'#f4e6c8'],[8,'#e8323c']])dot(186,-80,r,q);line(186,-80,203,-95,K,3);for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)dot(170+i*20+j*10,-17-j*17,10,radial(170+i*20+j*10,-17-j*17,11,'#8a93a8','#3a4058'),K,2.4);box(240,-118,48,44,'#33425f',K,2.2,3);label('AMMO',264,-96,15,'#ffd97a',null,0);for(let i=0;i<2;i++){box(246+i*22,-36,17,29,'#d9622e',K,2,2);poly([246+i*22,-36,263+i*22,-36,254+i*22,-49],gold,K,1.8)}},
 lab(w){planks(0,-RH,w,RH,'#3f8078','#1f4a50');box(12,-124,150,80,'#12303c',K,3,3);poly([26,-56,60,-100,74,-100,84,-108,96,-98,112,-60,148,-54,148,-50,26,-50],'#7a4a3a','#0d2438',2);poly([64,-98,74,-100,84,-108,92,-98,84,-60,70,-60],'#ff7a1e');curve([78,-100,72,-80,80,-56],'#ffd24a',3);for(let i=0;i<3;i++)dot(44+i*40,-114,3.4,i%2?'#ffc93a':'#e8463a',K,1.3);box(12,-36,150,8,'#c98a4e',K,2.2);for(const x of [24,148])box(x-4,-28,8,22,'#8a5228',K,2);box(186,-104,100,64,'#e8dcc0',K,3,4);box(186,-36,100,29,'#5d6a86',K,3,3);for(let i=0;i<4;i++)dot(200+i*22,-21,6,['#e8463a','#ffc93a','#5ad07a','#4ab8ff'][i],K,1.8);for(let i=0;i<3;i++)poly([30+i*26,-36,34+i*26,-52,40+i*26,-58,47+i*26,-50,50+i*26,-36],['#d94aff','#4affd0','#ffb52e'][i],K,2)},
 core(w){box(0,-RH,w,RH,vert(-RH,RH,'#4a3a6a','#241a3e'));for(let i=0;i<8;i++)line(i*40+14,-RH,i*40-8,-7,'#ffffff12',4);for(const d of [-1,1]){box(w/2+d*70-12,-RH,24,RH-7,hor(w/2+d*70-12,24,'#8a7ab0','#3f3360'),K,3,3);for(let i=0;i<4;i++)box(w/2+d*70-16,-118+i*30,32,8,gold,K,2,2)}box(12,-112,48,60,'#33284f',K,2.6,4);for(let i=0;i<3;i++)box(18,-104+i*17,36,10,'#140c26',K,1.8,2);box(w-60,-112,48,60,'#33284f',K,2.6,4);dot(w-36,-92,13,'#f4f0e0',K,2.4);dot(w-36,-64,8,'#e8463a',K,2.2);stripes(20,-18,w-40,11)},
 gate(w){bricks(0,-RH,w,RH,'#c9a486','#7d5a50');box(w/2-56,-104,112,104,'#2a1a20',K,3.4,46);for(let i=0;i<5;i++)box(w/2-50+i*21,-100+8*abs(i-2),16,96,hor(w/2-50+i*21,16,'#a9b6cc','#5d6a86'),K,2.4,2);for(const y of [-76,-36])box(w/2-54,y,108,10,'#e8842a',K,2.4,2);for(let i=0;i<5;i++)poly([w/2-48+i*21,-7,w/2-34+i*21,-7,w/2-41+i*21,3],'#a9b6cc',K,2);sack(26,-7,.95);sack(18,-28,.8);crate(w-24,-7,30)},
 clinic(w){box(0,-RH,w,RH,vert(-RH,RH,'#d6ecec','#8fb8c4'));for(let i=0;i<9;i++)line(i*30,-RH,i*30,-7,'#ffffff55',2);for(const x of [12,118]){box(x,-30,88,10,'#fff',K,2.2,3);box(x,-39,24,12,'#e6f0fa',K,1.8,4);box(x+26,-37,60,14,x<50?'#4ab0a0':'#e8705a',K,2,4);for(const q of [x+4,x+82])line(q,-20,q,-7,K,4)}box(92,-122,38,38,'#fff',K,2.6,5);box(106,-116,10,26,'#e8323c');box(98,-108,26,10,'#e8323c');shelf(14,-88,56);for(let i=0;i<4;i++)box(18+i*13,-100,9,12,['#4ab0a0','#e8323c','#ffb52e'][i%3],K,1.5,2)},
 canteen(w){box(0,-RH,w,RH,vert(-RH,RH,'#ffd98a','#c98a4a'));for(let j=0;j<4;j++)for(let i=0;i<8;i++)if((i+j)%2)box(i*28,-RH+j*20,28,20,'#ffffff30');box(16,-24,80,17,'#4a4358',K,2.6,3);shelf(112,-104,96);for(let i=0;i<5;i++)box(116+i*18,-118,12,14,['#e8323c','#fff3d8','#5aa84a','#ffb52e'][i%4],K,1.6,2);box(114,-40,94,9,'#f2ead8',K,2.2,2);for(const x of [122,194])box(x,-31,8,24,'#8a5228',K,2);for(let i=0;i<8;i++)poly([98+4*(i%2),-104+i*8,105+4*(i%2),-102+i*8,100+4*(i%2),-94+i*8],'#e8323c',K,1.2)},
 pump(w){box(0,-RH,w,RH,vert(-RH,RH,'#5fb0c8','#2f6484'));for(let i=0;i<5;i++)line(i*48+24,-RH,i*48+24,-7,'#ffffff18',2);box(18,-60,92,53,'#e8842a',K,3,5);box(30,-50,40,20,'#1a2740',K,2,3);for(const [x,y,u,v] of [[110,-40,150,-40],[150,-40,150,-RH],[176,-7,176,-RH],[206,-7,206,-RH]]){line(x,y,u,v,K,17);line(x,y,u,v,'#bfeaf8',12);line(x-2,y-2,u-2,v-2,'#ffffff66',3)}for(const y of [-100,-40])for(const x of [176,206])box(x-11,y,22,8,'#e8f4f8',K,2,2)},
 ice(w){box(0,-RH,w,RH,vert(-RH,RH,'#c4ecfa','#5f9cc8'));for(let i=0;i<6;i++)line(i*42+20,-RH,i*42+20,-7,'#ffffff4d',3);for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){const x=20+i*34+j*17,y=-7-j*29;box(x,y-28,32,28,grad(x,y-28,32,28,'#f4feff','#9fe0fa','#5fa8dc'),K,2.4,4);poly([x+4,y-24,x+18,y-24,x+4,y-10],'#ffffff99')}box(168,-108,56,101,'#e8f4fa',K,3,6);box(176,-100,40,40,'#8fd0f0',K,2.4,4);for(let i=0;i<3;i++)line(180+i*13,-52,180+i*13,-20,'#7f9ab8',4);icicles(6,w-6,-RH+2,20,2)},
 fan(w){box(0,-RH,w,RH,vert(-RH,RH,'#6f86a4','#37486a'));dot(w/2,-70,62,'#26324e',K,4);dot(w/2,-70,55,'#141c30',K,2);for(const x of [12,w-46]){box(x,-46,34,39,'#e8842a',K,2.6,4);for(let i=0;i<3;i++)line(x+6,-38+i*10,x+28,-38+i*10,'#7a3a12',3)}stripes(10,-RH+6,w-20,9)},
 tank(w){box(0,-RH,w,RH,vert(-RH,RH,'#7aa0b8','#3f6480'));box(22,-122,150,108,'#24405a',K,4,12);box(182,-112,44,98,'#e8842a',K,3,5);for(let i=0;i<3;i++)dot(204,-94+i*28,10,'#f4f0e0',K,2)}
}
function flame(x,y,w,h,sd=0){lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}}
const ROOMLIVE={
 hearth(){flame(59,-24,42,30);if(L<3){box(36,-36,46,7,'#3a3346',K,2.4,2);dot(59,-40,6,'#fff',K,1.6);dot(59,-41,3,'#ffb52e')}else blob([38,-52,40,-36,50,-30,68,-30,78,-36,80,-52],'#4a4358',K,2.6,.3);puff(59+6*sin(T),-70-20*((T*.6)%1),26,1,.4*(1-(T*.6)%1))},
 forge(w){box(36,-24,70,10,'#ff7a14');flame(71,-16,66,52);lite(71,-40,130,'#ff8a2a',.6);const s=max(0,sin(T*6));box(166,-48,36,8,s>.6?'#fff2a0':'#ff8a2a',K,2,2);if(s>.93)sparkle(184,-50,.08,9,'#ffd24a',1.2);for(let i=0;i<3;i++){const e=(T*.9+i/3)%1;dot(60+i*10,-100-34*e,2.4*(1-e),'#ffd24a')}},
 armory(w){hangLamp(150,-RH,12);if((T*.7)%1<.5)sparkle(262,-50,(T*2.8)%1*.5,4)},
 lab(w){hangLamp(174,-RH,8);clip(190,-100,92,56);const P=[];for(let i=0;i<=30;i++){const u=i/30,q=T*2.2-u*6;P.push(190+u*92,-72+(5+18*erupt)*sin(q*3.1)*sin(q*1.3)*(rand(floor(q*4)+i)*.6+.4))}curve(P,'#c9283a',2.6);pop();const a=.4*sin(T*9)*(.3+erupt);line(286,-100,266+10*a,-72,K,4)},
 core(w){const X=w/2,Y=-72,q=.6+.4*sin(T*3);lite(X,Y,120,'#ff8a3a',.7+.2*q);dot(X,Y,36,'#1a1030',K,4);dot(X,Y,29,radial(X,Y,30,'#fff6c0','#ffb02e','#e8461e'),K,2);for(let i=0;i<3;i++){push(X,Y,T*(1+i*.4)*(i%2?1:-1)+i,1,.36+.2*i);dot(0,0,44+i*4,null,i%2?'#4affe0':'#ffd24a',4);pop()}if(rand(floor(F/6))>.6)lightning(X-58,-110,X+58,-110,'#d98aff',.5,3,1)},
 gate(w){const q=sin(T*5);flame(20,-104,14,24,1);box(14,-104,12,12,'#4a4358',K,2);flame(w-20,-104,14,24,4);box(w-26,-104,12,12,'#4a4358',K,2)},
 clinic(){hangLamp(68,-RH,6)},
 canteen(w){flame(56,-22,54,20);blob([20,-62,24,-32,40,-22,74,-22,88,-32,92,-62],vert(-62,42,'#7d88a4','#3d4660'),K,3.2,.3);dot(56,-62,36,'#8b97b0',K,3,8);dot(56,-62,30,'#c9281e',K,2,5.6);for(let i=0;i<4;i++){const e=(T*1.1+i/4)%1;dot(38+i*13,-63,2.6+3.4*e,'#ff8a5a','#8a1a10',1.3,1.6+2*e);puff(42+i*11+5*sin(T*2+i),-70-48*e,14+22*e,i,.4*(1-e))}},
 pump(w){const q=sin(T*6);box(78,-92+9*q,14,34,'#cfd8ea',K,2);box(68,-98+9*q,34,10,'#8b97b0',K,2.4,3);line(50,-40,50+13*cos(T*3),-40+8*sin(T*3),'#ff5a4a',2.6)},
 ice(w){for(let i=0;i<4;i++){const e=(T*.3+i/4)%1;puff(30+i*50+30*e,-14-10*e,50,i,.5*sin(e*PI))}for(let i=0;i<5;i++)if(sin(T*3+i*2)>.8)sparkle(30+i*30,-30-20*(i%3),.1,4,'#ffffff')},
 fan(w){push(w/2,-70);for(let i=0;i<6;i++){push(0,0,T*9+i*PI/3);poly([4,-6,46,-19,52,2,8,8],grad(0,-18,50,24,'#e8f0f8','#8fa6c4'),K,2.4);pop()}dot(0,0,11,'#e8842a',K,2.8);pop();for(let i=0;i<8;i++){const a=i*PI/4;dot(w/2+58*cos(a),-70+58*sin(a),3,'#cfd8ea',K,1.4)}},
 tank(w){const y=-20-76*(lv0().water?.(T)??1);clip(27,-117,140,98);box(27,y,140,90,vert(y,90,'#7fe0ff','#2a86c4'));blob([20,y+2,50,y-4+3*sin(T*2),90,y+3*sin(T*2+2),130,y-3+3*sin(T*2+4),175,y+2,175,y+14,20,y+14],'#bff2ff');for(let i=0;i<7;i++){const e=(T*.5+i/7)%1;dot(44+i*17,-18-70*e,2.4+2*rand(i),'#ffffff99')}pop();for(let i=0;i<3;i++)line(204,-94+i*28,204+8*cos(T+i),-94+i*28-8*abs(sin(T*1.3+i)),'#e8323c',2)}
}
let liftA=0,o_alarm=0
const roomPic=r=>{const w=TW[r[0]].w;return layer('room_'+r[2],w,RH,()=>{c.translate(0,RH);ROOM[r[2]](w);box(0,-7,w,7,vert(-7,7,...FLOORCO),K,1.6);const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#140a2470');g.addColorStop(.34,'#140a2400');box(0,-RH,w,RH,g)},2.1)}
// new rooms are hoisted in from above on a rope; the ground floors rise out of the scaffold
function slide(r,s){if(s>=1)return[0,0,0];const e=1-s;return r[1]===0?[0,RH*e*.0,0]:[0,-560*e*e,.05*sin(e*9)*e]}
const twOf=t=>twist[t]||{}
function pushTower(t){const q=twOf(t),X=TW[t].x;push(X+(q.dx??0)+(q.px??0),(q.dy??0));c.rotate(q.rot??0);c.translate(-(q.px??0),0)}
// The same lean for a person standing on that tower
function onTower(x,y){for(const t of ['A','B','C']){const q=twist[t];if(!q||abs(x-TW[t].x)>TW[t].w/2+90||y>-6)continue;const p=q.px??0,u=x-TW[t].x-p,a=q.rot??0;return[TW[t].x+(q.dx??0)+p+u*cos(a)-y*sin(a),(q.dy??0)+u*sin(a)+y*cos(a),a]}return[x,y,0]}
function roomAt(r){ // drawn with x=0 at the middle of its tower
 const w=TW[r[0]].w,s=S1(r),y=-r[1]*RH,g=lost[r[0]+r[1]]??0;if(s<=0)return
 const [sx,sy,sr]=slide(r,s),low=r[1]===0&&g>0,B=0;push(sx+(g&&!low?(B?-(320+20*r[1]):r[1]%2?90:-60)*g:0),sy+(g&&!low?(r[1]*RH+420)*g*g:low?-(twOf(r[0]).dy||0):0),sr+(g&&!low?(B?-1.1:.7*(r[1]%2?1:-1))*g:0));if(low)c.scale(1+.1*g,1-.97*g);if(g)alpha(1-E(.75,1,g))
 c.beginPath();if(r[1]===0&&s<1)c.rect(-w/2-20,y-RH*s,w+40,RH*s+10);else c.rect(-w/2-20,y-RH-10,w+40,RH+20);c.clip()
 push(-w/2,y);c.save();c.beginPath();c.rect(0,-RH,w,RH);c.clip();c.drawImage(roomPic(r),0,-RH,w,RH);ROOMLIVE[r[2]]?.(w);const b=burnt[r[2]]??0;if(b>0){box(0,-RH,w,RH,`rgba(20,8,14,${.75*b})`)}c.restore()
 const p=power(TW[r[0]].x,y-RH/2);if(p<.98){push();alpha(.68*(1-p));box(0,-RH,w,RH,'#070a24');pop()}else lite(w/2,-RH*.6,w*.6,'#ffc06a',.16,RH*.8)
 pop();frameOf(r);pop()}
const TINTS={A:['#a89cb4','#5d5270','#e8842a'],B:['#b4d8ea','#5f86a8','#2f9ae0'],C:['#dcb890','#946a50','#e8463a']}
function frameOf(r){ // stone pillars with copper collars, thick stone floors
 const t=r[0],w=TW[t].w,y=-r[1]*RH,co=TINTS[t]
 for(const d of [-1,1]){const x=d*w/2;box(x-11,y-RH,22,RH,hor(x-11,22,co[0],co[1],'#2f2840'),K,2.8);for(let v=y-RH+26;v<y-10;v+=27)line(x-11,v,x+11,v,'#1a142a77',2.2);box(x-15,y-RH+2,30,13,co[2],K,2.6,2);box(x-15,y-17,30,13,co[2],K,2.6,2);rivets(x-9,x+10,y-RH+8,18);rivets(x-9,x+10,y-11,18)}
 for(const v of [y,y-RH]){box(-w/2-17,v-8,w+34,16,vert(v-8,16,'#d9d0e0',co[0],co[1]),K,3,2);for(let i=0;i<w/40;i++)line(-w/2+18+i*40,v-7,-w/2+18+i*40,v+7,'#1a142a55',2)}
}
// The roof terrace: battlements behind and in front, the flag of the first guard in the middle
function merlons(x0,x1,y,h,co,step=34){const n=round((x1-x0)/step),s=(x1-x0)/n;box(x0,y-h*.55,x1-x0,h*.55,vert(y-h*.55,h*.55,co[0],co[1]),K,3);for(let i=0;i<n;i+=1)if(i%2===0)box(x0+i*s,y-h,s,h*.5,vert(y-h,h*.5,co[0],co[1]),K,3,2)}
function hut(y,o={}){const w=TW.A.w;merlons(-w/2-14,w/2+14,y-5,44,['#8a7f98','#544a66'],33)}
function hutFront(y,o={}){const w=TW.A.w;if(o.flag!==0)flagOf('id',L<3?-w/2+16:0,y-6,L<3?46:56,{pole:L<3?92:118});merlons(-w/2-18,-w/2+34,y-5,30,['#b8aec4','#6a5f7c'],26);merlons(w/2-34,w/2+18,y-5,30,['#b8aec4','#6a5f7c'],26);box(-w/2-20,y-8,w+40,14,vert(y-8,14,'#dcd4e4','#9a8fa8','#5d5270'),K,3,2)}
const topOf=t=>{let m=0;for(const r of PLAN)if(r[0]===t&&alive(r)&&!(lost[t+r[1]]>0)){const s=S1(r);if(s>0)m=max(m,r[1]+(r[1]===0?s:E(0,1,s)))}return m}
const hutH=()=>max(1,topOf('A'))
const hutY=()=>-hutH()*RH
function ladder(x,y0,y1,o={}){const w=o.w??11;for(const [q,z] of [[K,6.4],['#d9a55a',3.4]]){line(x-w,y0,x-w,y1,q,z);line(x+w,y0,x+w,y1,q,z)}for(let v=min(y0,y1)+8;v<max(y0,y1);v+=14){line(x-w,v,x+w,v,K,5);line(x-w,v,x+w,v,'#e8c278',2.6)}}
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
function pointRoof(w,y,co,h=92,o={}){ // slate cone for tower B
 poly([-w/2-24,y+2,-8,y-h,8,y-h,w/2+24,y+2],vert(y-h,h,co[0],co[1]),K,4);for(let j=1;j<5;j++){const v=y-h+j*h/5,q=(w/2+22)*(j/5);const p=[];for(let i=0;i<=10;i++)p.push(mix(-q,q,i/10),v+(i%2?4:-2));curve(p,'#1a142a55',2.4)}poly([-w/2-24,y+2,-w/2-24,y+11,w/2+24,y+11,w/2+24,y+2],co[2],K,3)}
function rail2(x0,x1,y,co='#6d7a92'){for(let x=x0;x<=x1+.1;x+=(x1-x0)/max(2,round((x1-x0)/40)))line(x,y,x,y-30,K,6),line(x,y,x,y-30,co,3);for(const v of [-30,-15]){line(x0,y+v,x1,y+v,K,6);line(x0,y+v,x1,y+v,co,3)}}
function curtain(x0,x1,o={}){const h=RH*(o.k??1);if(h<4)return;c.save();c.beginPath();c.rect(x0-20,-RH-60,x1-x0+40,RH+70);c.clip();push(0,RH-h);bricks(x0,-RH,x1-x0,RH,'#8d8398','#4d4460',34,19);for(let i=0;i<2;i++){const x=mix(x0,x1,.3+.4*i);box(x-8,-92,16,34,'#2a1420',K,2.6,8);lite(x,-74,26,'#ff9a3a',.5)}box(x0-4,-RH-6,x1-x0+8,14,vert(-RH-6,14,'#dcd4e4','#8a7f98','#5d5270'),K,3);pop();c.restore()}
function curtainTop(x0,x1){merlons(x0,x1,-RH-5,30,['#a89cb4','#5d5270'],24)}
// the steel platform on its pistons
function deckArt(k){if(k<=0)return;const y0=lerpY(k);for(const x of [-520,-330,-130,130,330,540]){const y1=LAV+70;box(x-17,y0+30,34,max(0,y1-y0-30),hor(x-17,34,'#eef2fa','#8fa0bc','#46546e'),K,3.4);box(x-29,mix(y0+40,y1,.45),58,max(0,(y1-y0)*.62),hor(x-29,58,'#f2a04a','#c9622a','#6a2f1e'),K,3.6,4);for(let i=0;i<2;i++)box(x-34,mix(y0+40,y1,.45)+i*46,68,13,'#5d6a86',K,3,3)}
 for(let i=0;i<5;i++){const a=[-520,-330,-130,130,330,540];if(LAV-y0>120){beam2(a[i]+20,y0+40,a[i+1]-20,LAV+30,8,'#7d88a4');beam2(a[i+1]-20,y0+40,a[i]+20,LAV+30,8,'#7d88a4')}}
 box(-586,y0,1250,36,vert(y0,36,'#dfe6f0','#8b98b4','#4d5a78'),K,4.4,5);stripes(-580,y0+12,1238,13);for(let i=0;i<31;i++)dot(-566+i*40,y0+30,3,'#cfd8ea',K,1.4)}
const lerpY=k=>mix(420,4,E(0,1,k))
function structure(o={}){
 const lv=lv0(),w1=L>3?1:L===3?S1(find('gate')):0,w2=L>5?1:L===5?S1(find('pump')):0
 deckArt(DECK);if(L===2&&lv.parts?.wall!==undefined&&T>=lv.parts.wall||L===3&&T<6.35)barrier(L===3?1:E(lv.parts.wall,lv.parts.wall+1,T))
 if(w1>0)curtain(-322,-148,{k:w1});if(w2>0)curtain(148,322,{k:w2})
 for(const t of ['C','B','A']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>0);if(!R.length)continue;pushTower(t);for(const r of R.sort((a,b)=>a[1]-b[1]))roomAt(r);if(t==='A')hut(hutY(),o.hut||{});pop()}}
function barrier(k){ // the first wall: rough basalt blocks and sharpened logs
 push(0,RH*1.1*(1-k));c.save();c.beginPath();c.rect(-520,-260,220,262-RH*1.1*(1-k));c.clip();boulders(-440,-128,84,128,'#8d8494','#5a5166',11);box(-440,-128,84,128,null,K,3.4,4);merlons(-446,-350,-124,34,['#a89cb4','#5d5270'],24);for(let i=0;i<5;i++)poly([-440,-24-i*22,-440,-10-i*22,-494,-34-i*24],'#c98a4e',K,2.8);c.restore();pop()}
function coolStack(x,y,s=1){push(x,y,0,s);c.beginPath();c.moveTo(-52,0);c.quadraticCurveTo(-26,-70,-38,-128);c.lineTo(38,-128);c.quadraticCurveTo(26,-70,52,0);c.closePath();paint(hor(-50,100,'#f2f6fa','#b8c8d8','#6a7f98'),K,4);for(const v of [-24,-108]){const q=v<-60?37:44;box(-q,v-8,2*q,13,'#2f9ae0',K,2.6,2)}c.beginPath();c.ellipse(0,-128,38,8,0,0,TAU);paint('#24324a',K,3);pop();steam(x,y-134*s,60*s,6,.62,300)}
function structureFront(o={}){
 for(const t of ['C','B']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)),w=TW[t].w;if(!R.length)continue;pushTower(t);const y=-topOf(t)*RH
  if(t==='B'&&L>=6)coolStack(62,y-6,L>=10?.96:.74);merlons(-w/2-14,w/2+14,y-5,34,[TINTS[t][0],TINTS[t][1]],27);box(-w/2-20,y-8,w+40,14,vert(y-8,14,'#eee6f0',TINTS[t][0],TINTS[t][1]),K,3,2)
  if(t==='C')flagOf(L>=9?'mx':'mx',-w/2+14,y-34,40,{pole:62,sd:4});else flagOf('se',-w/2+16,y-34,40,{pole:62,sd:2});pop()}
 if(L>3||L===3&&S1(find('gate'))>=1)curtainTop(-318,-152);if(L>5||L===5&&S1(find('pump'))>=1)curtainTop(152,318)
 pushTower('A');hutFront(hutY(),o.hut||{});pop()}
// The great parasol of level 11: k 0 closed .. 1 open
function parasol(k,y){if(k<=0)return;const R=690*E(0,1,k)+20,h=300*E(0,1,k)+60*(1-k),n=12;push(0,y);line(0,170,0,-h-40,K,20);line(0,170,0,-h-40,'#c9a04a',13);line(-3,170,-3,-h-40,'#ffe0a0',3)
 const mer=(X,m=9)=>{const p=[];for(let i=0;i<=m;i++){const f=i/m*PI/2;p.push(X*sin(f),-h*cos(f))}return p},xs=[];for(let i=0;i<=n;i++)xs.push(-R*cos(PI*i/n))
 // the dark inside, the ribs, then the striped cloth
 c.beginPath();c.moveTo(-R,0);c.quadraticCurveTo(0,64,R,0);c.lineTo(R,-6);c.lineTo(-R,-6);c.closePath();paint('#6a1a34',K,4);for(let i=1;i<n;i++)line(0,-24,xs[i]*.98,20*sin(PI*i/n),'#c9a04a',4);lite(0,20,420,'#ffb05a',.25)
 for(let i=0;i<n;i++){const a=mer(xs[i]),b=mer(xs[i+1]);c.beginPath();c.moveTo(a[0],a[1]);for(let q=2;q<a.length;q+=2)c.lineTo(a[q],a[q+1]);const mx=(xs[i]+xs[i+1])/2;c.quadraticCurveTo(mx,-30,xs[i+1],0);for(let q=b.length-2;q>=0;q-=2)c.lineTo(b[q],b[q+1]);c.closePath();paint(vert(-h,h,...(i%2?['#ff8a6a','#e23a48','#9a1f38']:['#fff0b8','#ffd24a','#d98a26'])),K,3.8)}
 for(let i=0;i<=n;i++){dot(xs[i],2,8,gold,K,2.6);if(i<n){const mx=(xs[i]+xs[i+1])/2;line(mx,-14,mx,8,K,3);dot(mx,10,5,'#e23a48',K,2)}}
 for(const f of [.45,.8]){c.beginPath();c.ellipse(0,0,R*sin(f*PI/2),h*cos(f*PI/2)*0+1,0,0,.01);}
 dot(0,-h-8,18,gold,K,3.4);poly([-8,-h-22,8,-h-22,0,-h-58],gold,K,3);pop()}
function innerLadders(){for(const t of ['A','B','C']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)).map(r=>r[1]);if(!R.length)continue;pushTower(t);for(const f of R)ladder(TW[t].ld,-f*RH-6,-(f+1)*RH-10,{w:10});pop()}}
// A ledge for a gun on the outside wall
function ledge(x,y,d,co='#a8703e'){beam2(x-d*46,y+34,x+d*20,y+4,7,co);box(x-46,y,92,9,vert(y,9,'#e0b070','#8a5228'),K,2.6,2)}
function bridge(){} // the walks between the towers run on top of the curtain walls
const bridgeY=(b,x)=>{const u=sat((x-b.x0)/(b.x1-b.x0));return -b.f*RH-7+sagAt(b,u)}
// Hoisting rope and hook for the rooms that arrive
function deliveries(lv){for(const k in lv.build||{}){const r=find(k);if(!r)continue;const t=T-lv.build[k];if(t<0||t>1.9)continue;const s=S1(r),w=TW[r[0]].w,X=TW[r[0]].x,y=-(r[1]+1)*RH;if(r[1]>0&&s<1){const o=slide(r,s);for(const d of [-1,1])line(X+d*w*.45,y+o[1],X,y+o[1]-120,K,5),line(X+d*w*.45,y+o[1],X,y+o[1]-120,'#d9b06a',2.6);line(X,y+o[1]-120,X,y-2200,K,6);line(X,y+o[1]-120,X,y-2200,'#d9b06a',3);dot(X,y+o[1]-120,9,gold,K,3)}
  if(r[1]===0&&s<1)for(let i=0;i<8;i++)puff(X+(rand(i*3+floor(t*9))-.5)*w*1.1,-RH*s-10,40,i,.6);if(s>=1&&t<1.7){const q=t-.9;for(let i=0;i<14;i++){const u=X+(i%2?1:-1)*(w/2+90*rand(i)*(1-exp(-4*q)));puff(u,-r[1]*RH-10-24*rand(i+3)*q,34+60*q,i,.7*(1-q/.8))}sparkle(X,-(r[1]+.5)*RH,q*.7,16,'#ffe08a',3)}}}
function swingLog(x,y,l,a,o={}){push(x,y,a);for(const d of [-1,1]){line(d*10,0,d*62,l-10,K,6);line(d*10,0,d*62,l-10,'#d9b06a',3)}push(0,l,-a*.0);log(-120,0,240,24);for(const u of [-86,0,86])box(u-8,-26,16,52,'#6d7a92',K,2.6,2);poly([-120,-25,-152,0,-120,25],'#8b97b0',K,3);poly([120,-25,152,0,120,25],'#8b97b0',K,3);pop();pop()}
function crane(x,y,d,o={}){const l=o.l??190;box(x-9,y-96,18,96,'#6d7a92',K,3);beam2(x,y-90,x+d*l,y-90,12,'#ffb52e');beam2(x,y-20,x+d*l*.55,y-86,6,'#e08a1e');dot(x+d*l,y-86,11,'#8b97b0',K,3);if(o.rope){line(x+d*l,y-76,x+d*l,y-76+o.rope,K,5);line(x+d*l,y-76,x+d*l,y-76+o.rope,'#e8d8a8',2.6)}}
function basket(x,y,crew=[],o={}){push(x,y,o.a??.05*sin(T*2+x*.01),1);c.translate(0,-98);c.scale(1.25,1.25);c.translate(0,98);for(const d of [-1,1])line(d*46,-28,0,-96,K,5),line(d*46,-28,0,-96,'#e8d8a8',2.6);dot(0,-98,9,'#8b97b0',K,2.6);crew.forEach((n,i)=>ball(n,(i-(crew.length-1)/2)*(crew.length>3?24:33),-17-3*abs(sin(T*7+i*2)),20,i%2?-1:1,{mood:o.mood??1}));blob([-52,-30,-46,2,46,2,52,-30],vert(-30,32,'#e0a868','#8a5228'),K,3.4,.2);for(let i=0;i<8;i++)line(-44+i*12,-28,-41+i*11.6,0,'#5a331877',2.4);line(-52,-30,52,-30,K,8);line(-52,-30,52,-30,'#e0b070',4.4);pop()}
function antenna(x,y,h,on=1){beam2(x,y,x,y-h,6,'#cfd8ea');for(let i=1;i<5;i++)line(x-16+i*2,y-h*i/5,x+16-i*2,y-h*i/5,K,5),line(x-16+i*2,y-h*i/5,x+16-i*2,y-h*i/5,'#cfd8ea',2.4);const b=on&&sin(T*6)>0;dot(x,y-h,6,b?'#ff4a3a':'#8a2a2a',K,2);if(b)lite(x,y-h,46,'#ff4a3a',.8)}
function dish(x,y,s,a){push(x,y,a,s);line(0,0,0,30,K,10);line(0,0,0,30,'#cfd8ea',6);c.beginPath();c.ellipse(0,-6,13,38,-.7,0,TAU);paint(grad(-30,-40,50,70,'#ffffff','#a9b6cc'),K,3.4);line(2,-8,30,-30,K,5);dot(30,-30,6,'#ff5a4a',K,2);pop()}
function chimney(x,y,h){box(x-13,y-h,26,h,hor(x-13,26,'#c98a5e','#7a4a3a'),K,3);box(x-17,y-h-8,34,11,'#5d6a86',K,2.6,2);for(let i=0;i<6;i++){const e=(T*.4+i/6)%1;puff(x+60*e*wind*2+8*sin(e*7+i),y-h-16-110*e,18+46*e,i,.42*(1-e))}}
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
