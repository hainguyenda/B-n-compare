// ===================== Four hosts of the worst party in town =====================
// ---------- 1. BALLOON HOUND: a parade dog twisted out of balloons that nobody took home ----------
const HB=['#ff8ac8','#ff4fa6','#b8246e']
function bub(x,y,u,v,r,co=HB,hl=1){const a=atan2(v-y,u-x),l=hypot(u-x,v-y);push((x+u)/2,(y+v)/2,a);c.beginPath();c.ellipse(0,0,l/2+r*.62,r,0,0,TAU);paint(vert(-r,2*r,...co),K,6);if(hl){c.beginPath();c.ellipse(-l*.12,-r*.52,l*.26+r*.2,r*.17,0,0,TAU);paint('#ffffffb8');dot(l*.3,-r*.4,r*.1,'#ffffffb8')}pop()}
const knotAt=(x,y,r=9)=>dot(x,y,r,HB[2],K,4)
// w: walk phase · j: jaw 0..1 · air: 1 full .. 0 empty · look
function hound(x,y,s=1,o={}){const w=o.w??0,j=o.j??0,d=o.d??1,air=o.air??1,b=5*sin(w*2);push(x,y,o.a??0,s*d,s*(.35+.65*air));const leg=(lx,ph,co)=>{const a=.32*sin(w+ph),kx=lx+90*sin(a),ky=-205+b+92*cos(a),fx=kx+84*sin(a*.4-.12*max(0,sin(w+ph+1))),fy=min(-26,ky+84);bub(lx,-205+b,kx,ky,34,co);bub(kx,ky,fx,fy,31,co);knotAt(kx,ky,8);bub(fx-4,fy+4,fx+34,fy+8,22,co)}
 const F=HB.map(q=>lit(q,-.22));leg(-128,PI,F);leg(112,0,F)
 // tail with the knot that keeps the air in
 const tw=.24*sin(w*2+1);bub(-176,-244+b,-232+20*tw,-316+b,25);bub(-232+20*tw,-316+b,-250+60*tw,-396+b,31);knotAt(-232+20*tw,-316+b);const kx=-254+74*tw,ky=-436+b;poly([kx-13,ky-16,kx+13,ky-16,kx+4,ky+6,kx-4,ky+6],GL,K,4);dot(kx,ky+6,8,GD,K,4)
 bub(-150,-226+b,-20,-232+b,62);bub(-4,-232+b,120,-226+b,60);knotAt(-12,-232+b,12);for(let i=0;i<4;i++)line(-122+i*16,-196+b-6,-116+i*16,-180+b-6,K,4);line(-128,-190+b,-66,-190+b,K,4)
 leg(-150,.2,HB);leg(134,PI+.2,HB)
 bub(140,-262+b,176,-340+b,36);knotAt(136,-256+b)
 const hx=188,hy=-396+b;push(hx,hy,(o.ha??0)+.05*sin(w));bub(-34,-34,-62,-130,27);bub(2,-44,10,-142,27);knotAt(-28,-26);knotAt(4,-36)
 push(8,18,.62*j);bub(0,12,118,20,25,F);for(let i=0;i<4;i++)poly([34+i*24,2,52+i*24,2,43+i*24,-20],'#fffbe0',K,3.4);pop()
 bub(-34,-6,18,-6,52);push(12,0,-.26*j);bub(22,-10,136,-6,34);for(let i=0;i<5;i++)poly([44+i*21,16,60+i*21,15,52+i*21,36],'#fffbe0',K,3.4);dot(150,-24,15,'#2a1440',K,4);pop()
 const L=o.look??0;dot(-14,-24,23,'#fff',K,5,26);dot(-8+7*L,-20,8,'#7a1f4a');pathL([-38,-46,6,-38],K,8);dot(30,-26,17,'#fff',K,5,20);dot(34+5*L,-22,6.4,'#7a1f4a');pathL([18,-46,46,-50],K,7);pop();pop();return[x+d*s*kx,y+s*(.35+.65*air)*ky]}
// the empty balloon whizzes about like every balloon that slips out of your fingers
const zipAt=q=>{const a=q*4.4;return[620*sin(a*.9)*exp(-.12*q)+300*sin(a*2.1),-560+330*cos(a*1.27)-60*q,a*1.6]}
// ---------- 2. TANGLE: every string of lights ever thrown into a box ----------
const TG=['#6a4ab8','#43307e']
function tangle(x,y,s=1,o={}){const u=o.un??0,R=230*(1-.8*u),n=ceil(34*(1-u*.7)),t=o.t??T,rl=o.roll??0;push(x,y,0,s);if(u<.98){lite(0,0,R*2.2,'#ffd070',.5*(1-u*.6));
 const arms=o.arms??1;for(let i=0;i<4;i++){const sd=i%2?1:-1,a=(i<2?-.55:.35)+.2*sin(t*1.6+i*2),L=(o.reach?.[i]??(230+40*sin(t*1.1+i)))*arms*(1-u*.6);if(L<30)continue;const q=[];for(let j=0;j<=8;j++){const v=j/8,r=R*.8+L*v;q.push(sd*r*cos(a+.18*sin(t*3+j*.9+i)*v),r*sin(a+.18*sin(t*3+j*.9+i)*v))}pathL(q,K,20);pathL(q,TG[0],12);for(let j=1;j<8;j++){const k=(i*3+j)%6;dot(q[j*2],q[j*2+1]+10,9,CC[k],K,3);lite(q[j*2],q[j*2+1]+10,40,CC[k],.5)}
  const e=[q[16],q[17]],b=atan2(q[17]-q[15],q[16]-q[14]);push(e[0],e[1],b);box(0,-24,44,48,'#2a3170',K,5,10);line(44,-11,68,-11,K,11);line(44,11,68,11,K,11);line(44,-11,68,-11,SV,5);line(44,11,68,11,SV,5);pop()}
 dot(0,0,R*.96,'#1d1440',K,6);push(0,0,rl);for(let i=0;i<n;i++){const a=rand(i+3)*TAU,b=a+1.2+1.8*rand(i+40),r1=R*(.72+.34*rand(i+70)),r2=R*(.72+.34*rand(i+90)),m=R*(.15+.7*rand(i+110)),am=(a+b)/2,q=[r1*cos(a),r1*sin(a),m*cos(am),m*sin(am),r2*cos(b),r2*sin(b)];curve(q,K,13,.9);curve(q,i%3?TG[0]:TG[1],7,.9)}for(let i=0;i<n;i++){const a=rand(i+13)*TAU,r=R*Math.sqrt(rand(i+31)),o1=(i+floor(t*3))%4>0,cl=CC[i%6];dot(r*cos(a),r*sin(a),11,o1?cl:lit(cl,-.5),K,3,14);if(o1)lite(r*cos(a),r*sin(a),52,cl,.6)}pop()
 const k=R/230,L=o.look||[0,0];for(const [ex,er] of [[-78,54],[78,46]]){push(ex*k,-46*k,0,k);dot(0,0,er,'#fff6d0',K,8);for(let i=-1;i<2;i++){c.beginPath();c.ellipse(0,0,er*abs(i*.55),er,0,0,TAU);if(i)paint(null,'#e8c88a',3)}dot(L[0]*er*.4,L[1]*er*.4,er*.38,'#7a1f4a',K,4);pathL([-er*1.1,-er*.95+(ex<0?-4:26),er*1.1,-er*.95+(ex<0?26:-4)],K,15);pop()}
 const jw=o.jaw??.5;push(0,70*k,0,k);blob([-110,-16,0,-30,110,-16,92,30+44*jw,0,54+60*jw,-92,30+44*jw],'#2a0f20',K,8,.6);for(let i=0;i<6;i++){box(-88+i*32,-26,15,30,SV,K,4,2)}for(let i=0;i<5;i++)box(-70+i*32,24+48*jw-(i===0||i===4?14:0),15,28,SV,K,4,2);pop()}pop();return R*s}
// ---------- 3. LAYER CAKE: ordered for midnight, baked much too early ----------
let CKL=null
function cakeBoss(x,y,s=1,o={}){const B=o.bite??0,j=o.jaw??.3,w=o.w??0,W0=760,H0=860;if(!CKL)CKL=createCanvas(W0,H0);const keep=c,g=CKL.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W0,H0);c=g;init();push(W0/2,H0-40)
 const st=30*sin(w);for(const d of [-1,1]){const f=max(0,sin(w+(d>0?0:PI)))*22;blob([d*110-54,-70,d*110+54,-70,d*110+64,-8-f,d*110-60,-8-f],'#ffe6f2',K,7,.5)}
 const drip=(W,y,co,sd)=>{const n=round(W/30),q=[-W-6,y-8];for(let i=0;i<=n*2;i++){const u=-W+i*W/n;q.push(u,y+(i%2?14:30+26*rand(i+sd)))}q.push(W+6,y-8);blob(q,co,K,6,.5)}
 const tier=(W,y,h,co,fr,sd)=>{box(-W,y-h,2*W,h,hor(-W,2*W,lit(co,.12),co,lit(co,-.2)),K,7,14);box(-W+4,y-h*.42,2*W-8,h*.16,lit(co,-.3));for(let i=0;i<9;i++)dot(-W+20+i*(2*W-40)/8,y-h*.7+18*rand(i+sd),7,CC[(i+sd)%6],K,3);c.beginPath();c.ellipse(0,y-h,W,W*.13,0,0,TAU);paint(fr,K,7);drip(W,y-h+4,fr,sd);for(let i=0;i<=6;i++){const u=-W+i*W/3;dot(u,y+2,19,'#fff',K,5,15)}}
 tier(250,-52,190,'#e8a06a','#ff9ac8',3);
 // the mouth is where the first two tiers do not quite meet
 const o1=74*j;blob([-196,-252,0,-268,196,-252,200,-236+4,0,-214,-200,-232],'#4a1530',K,6,.5);push(0,-o1,-.05*j+.03*sin(w));poly([-190,-244,190,-244,196,-240+o1,-196,-240+o1],'#4a1530',K,6);for(let i=0;i<8;i++)poly([-176+i*46,-246,-140+i*46,-246,-158+i*46,-246+30*sat(j*2.4)],'#fffbe0',K,4);tier(190,-244,170,'#8a4a34','#fff0dc',21)
 for(const [u,r] of [[-74,42],[66,36]]){dot(u,-330,r,radial(u,-330,r,'#ff8a9a','#e8324a','#8a1028'),K,6);dot(u+8,-326,r*.42,'#fff',K,4);dot(u+12,-324,r*.2,K);curve([u,-330-r,u+6,-330-r-24,u+22,-330-r-34],K,7);pathL([u-r*1.1,-330-r*(u<0?1.15:.75),u+r*1.1,-330-r*(u<0?.75:1.15)],K,11)}
 tier(122,-420,140,'#ffc4de','#9ae8ff',37);for(let i=0;i<5;i++){const u=-84+i*42,f=1+.2*sin(T*17+i*2);box(u-7,-640,14,72,CC[i%6],K,4,3);line(u-7,-624,u+7,-632,'#fff',4);blob([u-10,-642,u-12,-656*1,u,-676-8*f,u+12,-656,u+10,-642],'#ffb03a',K,4,.6)}pop();pop()
 // spoonfuls that are gone
 if(B>0){g.setTransform(1,0,0,1,W0/2,H0-40);const P=[];for(let i=0;i<70;i++){const v=rand(i+300),sd=i%2?1:-1;P.push([sd*(305-250*(i/70)-24*rand(i)),-90-560*v,34+22*rand(i+20)])}const n=B*70;for(let i=0;i<n;i++){const [u,v,r]=P[i],z=r*sat(n-i);g.globalCompositeOperation='destination-out';for(const q of [0,1,2]){g.beginPath();g.arc(u+(q-1)*r*.6,v+(q%2)*r*.4,z,0,TAU);g.fill()}}}
 c=keep;push(x,y,o.a??0,s*(1+.02*sin(w*2)),s*(1-.02*sin(w*2))*(1-.5*E(.5,1,B)));c.translate(st*.3,0);for(let i=0;i<3&&B<.95;i++)lite(-60+i*60,-690,150,'#ffb03a',.4*(1-E(.6,.94,B)));
 // arms of cream
 for(const d of [-1,1]){const r=[...(o.arm?.[d>0?1:0]||[d*(330+20*sin(T*2+d)),-250+30*sin(T*1.6+d)])];const ak=1-E(.6,.76,B);if(ak>.02){const r1=[mix(d*190,r[0],ak),mix(-330,r[1],ak)];r[0]=r1[0];r[1]=r1[1];curve([d*180,-330,d*290,-360,r[0],r[1]],K,56,.7);curve([d*180,-330,d*290,-360,r[0],r[1]],'#fff0dc',44,.7);dot(r[0],r[1],36,'#fff0dc',K,6);for(let i=-1;i<2;i++)dot(r[0]+d*22,r[1]+i*22,15,'#fff0dc',K,5)}}
 c.drawImage(CKL,-W0/2,-H0+40);pop()}
// ---------- 4. OLD 2026: the year itself, and it does not want to go ----------
const page=(x,y,a,s,n,cl='#e8324a')=>{push(x,y,a,s);box(-24,-28,48,56,'#fffaf0',K,4,3);box(-24,-28,48,15,cl,K,3);label(n,0,10,28,'#2a2450',null,0,'center',F1);pop()}
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']
const SKO=['#d8d2f0','#aea6d2','#7a72a8'],COAT=['#5a4f9a','#3a3272','#231d4e']
// m: 0 stubborn · 1 sad · 2 smiling. j: jaw. hat: 0 its own top hat, 1 also a paper party hat
function oldHead(x,y,s,o={}){const m=o.m??0,j=o.j??0,t=T;push(x,y,o.a??0,s)
 // beard: a year of calendar pages
 for(let r=5;r>=0;r--){const n=6-abs(r-2)*.6|0||1,w=[150,172,164,136,96,46][r];for(let i=0;i<n;i++){const u=n>1?-w+2*w*i/(n-1):0,sw=.12*sin(t*1.8+r*.6+i*1.3);page(u+6*sin(t*1.5+r),118+r*52,sw+u*.0014,1.18,(r*7+i*5)%31+1,['#e8324a','#4a7ad8','#2f9a78','#c88a1a'][(r+i)%4])}}
 blob([-150,-96,-120,-196,0,-226,120,-196,150,-96,158,20,120,96,0,122,-120,96,-158,20],radial(0,-60,230,...SKO),K,9,.55);for(const d of [-1,1]){blob([d*150,-50,d*196,-70,d*200,-10,d*158,20],SKO[1],K,7,.6);dot(d*96,40,34,m===2?'#ff9ac0':'#c89ac8',null,0,22)}
 for(let i=0;i<3;i++)curve([-70,-150+i*15,0,-160+i*15,70,-150+i*15],SKO[2],4)
 // eyes are two stopped clocks
 for(const d of [-1,1]){const ex=d*62,ey=-60;dot(ex,ey,46,'#fffbe8',K,7);for(let i=0;i<12;i++){const a=i*TAU/12;line(ex+37*cos(a),ey+37*sin(a),ex+42*cos(a),ey+42*sin(a),K,3)}const g=o.go?t*3:0;line(ex,ey,ex+26*sin(-.1+g),ey-26*cos(-.1+g),K,7);line(ex,ey,ex+17*sin(-.35+g*.1),ey-17*cos(-.35+g*.1),'#d0246a',7);dot(ex,ey,6,K)
  if(m===2){c.beginPath();c.arc(ex,ey+30,46,PI*1.15,PI*1.85);c.lineTo(ex+60,ey+70);c.lineTo(ex-60,ey+70);c.closePath();c.save();c.beginPath();c.arc(ex,ey,49,0,TAU);c.clip();dot(ex,ey+76,54,SKO[1],K,6);c.restore()}else{c.save();c.beginPath();c.arc(ex,ey,49,0,TAU);c.clip();push(ex,ey,m===1?d*.34:d*-.3);box(-70,-90,140,m===1?62:58,SKO[1],K,6);pop();c.restore()}
  const by=m===1?[-130,-112]:m===2?[-128,-128]:[-104,-130];blob([d*20,ey+by[0]+60-6,d*66,ey-74,d*118,ey+by[1]+66,d*112,ey+by[1]+84,d*64,ey-54,d*24,ey+by[0]+78],'#f0ecff',K,6,.5)
  if(m===1&&o.tear){const q=(t*.5+(d>0?.5:0))%1;blob([ex+d*20,ey+44+110*q,ex+d*20+11,ey+66+110*q,ex+d*20,ey+78+110*q,ex+d*20-11,ey+66+110*q],'#9fe8ff',K,4,.6)}}
 blob([-34,-30,0,-52,34,-30,44,24,0,46,-44,24],lit(SKO[1],.06),K,7,.6);dot(-10,-8,10,'#ffffff55')
 // mouth and moustache of torn paper
 if(m!==2) dot(0,86+8*j,34,'#4a1530',K,6,8+30*j)
 blob([0,48,60,34,130,54,176,34,150,84,70,88,0,68,-70,88,-150,84,-176,34,-130,54,-60,34],'#f0ecff',K,7,.5);for(const d of [-1,1])for(let i=0;i<3;i++)curve([d*(24+i*30),58,d*(50+i*30),72,d*(74+i*28),70],SKO[2],3.4)
 if(m===2){c.beginPath();c.arc(0,84,52+6*j,.12,PI-.12);c.closePath();paint('#4a1530',K,7);c.save();c.clip();dot(0,140,34,'#ff7a9a',null,0,20);box(-40,84,80,14,'#fff');c.restore()}
 // top hat with its number
 push(0,-190,-.09+(o.tip??0));box(-196,-26,392,40,'#1d1a44',K,8,18);poly([-126,-22,-146,-250,146,-250,126,-22],hor(-146,292,'#3a3272','#4d4494','#231d4e'),K,8);box(-134,-86,268,62,GD,K,6);label('2026',0,-54,62,'#7a1440',K,0,'center',F1);poly([-146,-250,-90,-262,-40,-244,20,-266,80,-246,146,-250,120,-232,-120,-232],'#1d1a44',K,6);if(o.hat>0){push(70,-262,.24,o.hat);poly([-54,8,0,-140,54,8],PK,K,7);pathL([-36,-40,30,-60],'#fff',10);pathL([-46,-12,44,-26],'#fff',10);dot(0,-144,20,GL,K,6);pop()}pop();pop()}
function oldBody(x,y,s,o={}){push(x,y,o.a??0,s);blob([-420,900,-400,260,-300,90,-120,40,120,40,300,90,400,260,420,900],vert(0,900,...COAT),K,10,.4);for(const d of [-1,1]){poly([d*30,60,d*220,110,d*150,420,d*20,520],lit(COAT[0],.08),K,7);for(let i=0;i<4;i++)page(d*(250+30*(i%2)),220+i*120,d*.1+.05*sin(T+i),1.5,MON[(i*3+(d>0?1:0))%12],'#8a72d8')}pop()}
// one arm: shoulder -> hand, in front of the tower
function oldArm(sx,sy,hx,hy,d,o={}){const e=limb(sx,sy,hx,hy,o.l1??330,o.l2??330,[d,.5],[74,60,44],COAT,{ink:6});push(e[2],e[3],e.a+(o.r??0),1,d<0?-1:1);box(-34,-52,34,104,'#fffaf0',K,6,8);blob([-6,-50,60,-56,92,-20,88,34,40,56,-6,48],GLOVE[0],K,7,.5);const g=o.grip??1;for(let i=0;i<4;i++){const v=-42+i*27;curve([66,v,110,v,mix(140,98,g),v+mix(4,20,g),mix(150,66,g),v+mix(6,20,g)],K,34,.6);curve([66,v,110,v,mix(140,98,g),v+mix(4,20,g),mix(150,66,g),v+mix(6,20,g)],'#ffffff',22,.6)}pop();return e}
