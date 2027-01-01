// ===================== What keeps the tunnels shut: every layer has its own door, made of what was found there =====================
const CC=['#ff5f6d','#f2b33a','#57e6f2','#8fd36a','#c88af0','#ffffff'],wide=()=>620
let GT={} // 'mud1' -> {op 0 shut..1 open, hp 1..0, t: last blow}
const gst=(k,s)=>GT[k+(s>0?'+':'-')]||{},gateX=k=>FW[k]+34
const jolt=(k,s)=>{let a=0;for(const q of S?.touch||[])if(q[4]===k&&q[5]===s){const w=T-q[0];if(w>0&&w<.5)a+=exp(-9*w)*sin(w*44)}for(const q of S?.lv.zap||[])if(q[1]===k&&q[2]===s){const w=T-q[0];if(w>-.3&&w<.6)a+=w<0?-.8*E(-.3,0,w):2.2*exp(-7*w)*cos(w*30)}const g=gst(k,s);if(g.t!==undefined&&T>g.t&&T<g.t+.7)a+=1.8*exp(-7*(T-g.t))*sin((T-g.t)*40);return a}
const gateAge=(k,s)=>{const lv=S?.lv;if(!lv)return 9;let a=9;const g=lv.dig?.[k];if(g)a=T-g[0]-(g[1]??2)*.94;if(lv.nogate)for(let d=.02;d<.36;d+=.02)if(T-d>=0&&lv.nogate(k,s,T-d)){a=min(a,d);break}return max(0,a)}
const gate=(k,s)=>{if(!has(k)||!seeY(FY[k]-240,FY[k]+40)||(LOST[k+(s>0?'+':'-')]||0)>=1)return;if(S?.lv.nogate?.(k,s,T))return;const g=gst(k,s),j=jolt(k,s),r=gateAge(k,s)/.34,up=r>=1?1:max(.04,1+2.2*(r-1)**3+1.2*(r-1)**2);push(s*FW[k]+s*-5*abs(j),FY[k],0,s,up);GATE[k]?.(g.op||0,g.hp??1,j,s);pop()}
const GATE={
 mud(op,hp,j){ // two old mattresses on springs behind planks: whoever pushes, flies
  push(0,0,.02*j);for(const u of [-22,22])for(const v of [-36,-78,-120]){const P=[];for(let i=0;i<9;i++)P.push(-44+i*5-3*j,v+(i%2?-8:8));pathL(P,K,7);pathL(P,SV,3)}
  for(let i=0;i<2;i++){const y=-8-i*72;push(4+4*j*(i?1:.4),y,0);blob([-12,0,-16,-34,-10,-68,16,-70,24,-34,18,2],i?'#f0e0d0':'#a8d4dc',K,5,.35);for(let u=-1;u<2;u++)pathL([-12,-34+u*18,20,-34+u*18],i?'#e0606a':'#4f8ea0',4);for(const v of [-50,-20])dot(5,v,3,K);pop()}
  if(hp>.3)for(const [y,a] of [[-40,.1],[-98,-.12]]){push(28,y,PI/2+a);box(-50,-9,100,18,vert(-9,18,WL,WD,WDN),K,4.6,3);for(const u of [-38,38])dot(u,0,3.6,SK,K,2);pop()}pop()},
 rail(op,hp,j){ // CHOMPY: a friendly enamel rock muncher
  const ch=.5+.5*sin(T*(abs(j)>.05?26:5)),q=10*ch;box(-66,-150,92,150,vert(-150,150,'#f0705a','#d8483e','#9a2c2e'),K,5.4,16);box(-58,-142,76,36,'#ffe3a0',K,4,10)
  for(const [x,r] of [[-38,14],[0,14]]){dot(x,-124,r,'#fff',K,4);const a=-2.2+1.6*abs(j)+.3*sin(T*2+x);line(x,-124,x+9*cos(a),-124+9*sin(a),'#d8302e',4);dot(x,-124,3,K)}
  for(let i=0;i<5;i++)dot(-56+i*18,-92,3.4,GL,K,2)
  poly([22,-100,70,-112-q*.3,74,-76-q*.5,22,-66],'#e85a4a',K,5);poly([22,-10,76,-8+q*.2,72,-44+q*.6,22,-52],'#c83e38',K,5);for(let i=0;i<4;i++){poly([26+i*12,-68-q*.4,38+i*12,-70-q*.4,32+i*12,-54-q*.3],CREAM,K,3);poly([26+i*12,-46+q*.5,38+i*12,-45+q*.5,32+i*12,-60+q*.4],CREAM,K,3)}
  push(-50,-158);box(-8,-26,16,28,SK,K,4);puff(0,-34-10*ch,22,1,.5);pop()},
 bone(op,hp,j){ // the head of something that died here long ago. it still bites
  const q=.1+.16*(.5+.5*sin(T*2.4))+.4*max(0,j)+op;push(-34,-52,-q*.55);blob([-52,-6,-64,-60,-30,-100,20,-104,54,-74,96,-60,104,-30,60,-20,0,-10],vert(-104,100,'#fff6dc','#ecd6a4','#b8935a'),K,6,.5);dot(8,-66,18,'#3a2418',K,5);dot(10,-64,7,'#ffb03a');lite(10,-64,60,'#ffb03a',.8);dot(84,-48,6,K,null,0,4);for(let i=0;i<5;i++)poly([22+i*17,-22,36+i*17,-25,30+i*17,-2],'#fffbe8',K,3.4);pathL([-40,-66,-22,-76],'#b8935a',5);pop()
  push(-34,-44,q*.5);blob([-50,0,-40,34,10,42,66,34,92,10,60,14,0,12],vert(0,42,'#ecd6a4','#b8935a'),K,6,.45);for(let i=0;i<4;i++)poly([20+i*17,16,34+i*17,14,28+i*17,-8],'#fffbe8',K,3.4);pop();dot(-62,-48,13,GD,K,5);dot(-62,-48,5,K)},
 ice(op,hp,j){ // three blocks of ice and a trumpet that plays snow
  for(let i=0;i<3;i++){push(3*j*(i-1),-i*52);box(-30,-52,58,52,grad(-30,-52,58,52,'#f4fdff','#a8e0f4','#5aa8d8'),K,5,7);poly([-22,-46,8,-46,-16,-22],'#ffffffaa');pathL([-8,-10,18,-34],'#ffffff99',4);pop()}
  if(hp<.7)pathL([-26,-118,-4,-96,-14,-74,16,-58,2,-30],K,4);push(-58,-104,-.1+.03*sin(T*3));line(0,20,0,104,K,12);line(0,20,0,104,SK,7);poly([-34,-12,20,-16,64,-36,64,36,20,16,-34,12],vert(-36,72,'#8fe0f0','#3f9ac0'),K,5);dot(64,0,9,'#eafcff',K,4.4,35);for(let i=0;i<5;i++){const q=(T*1.6+i/5)%1;dot(76+90*q,(rand(i+9)-.5)*50*q,6*(1-q*.4),'#fff',K,1.6)}pop()},
 gem(op,hp,j,s){ // light caught between two crystals
  gems(0,0,86,4,['#57e6f2','#c8fbff'],-PI/2,.9,3,4.6);gems(0,-TH-6,70,4,['#57e6f2','#c8fbff'],PI/2,.9,5,4.6);const k=(.5+.12*sin(T*6)+.4*abs(j))*hp;adding(()=>{for(let y=-20;y>-TH+10;y-=27)for(let x=0;x<2;x++){const P=[],r=17;for(let i=0;i<6;i++){const a=i*PI/3+PI/6;P.push(-8+x*28+(floor(-y/27)%2?14:0)+r*cos(a),y+r*sin(a))}c.globalAlpha=k*.75;poly(P,'#5ae8ff66','#c8fbff',4)}});lite(6,-80,130,'#5ae8ff',.5*hp)},
 glow(op,hp,j){ // the bouncer: a mushroom as wide as the tunnel
  push(-30,-74,PI/2+.03*sin(T*1.6),1+.1*j,1-.12*j);curve([0,70,0,30,0,0],K,64);curve([0,70,0,30,0,0],'#f4ead0',50);blob([-84,8,-72,-52,-20,-80,30,-78,78,-48,86,8,0,-8],radial(-10,-40,100,'#ffc0dc','#ff6aa8','#b8306e'),K,6.4,.5);for(const [u,v,r] of [[-44,-34,13],[4,-58,14],[46,-32,12],[-8,-22,8]])dot(u,v,r,'#fff0f6',null,0,r*.7);pop();lite(10,-74,130,'#ff8ac8',.45)},
 ember(op,hp,j){ // the sun door: a round plate of brass that shuts like an eye
  const q=op;box(-34,-TH-14,62,TH+14,vert(-TH,TH,'#c8823a','#8a4f22','#5a3018'),K,6,8);for(let i=0;i<5;i++)for(const u of [-26,20])dot(u,-14-i*32,4,GL,K,2);dot(-3,-80,58,GK,K,6);dot(-3,-80,47,radial(-3,-80,47,'#fff8c8','#ffc43a','#f07a2a'),K,4.6);for(let i=0;i<8;i++){const a=i*PI/4+T*.3,r0=20,r1=47;push(-3,-80,a);poly([r0,-7,r1,-15*(1-q),r1,15*(1-q),r0,7],GD,K,3.4);pop()}dot(-3,-80,17,'#8a4f22',K,4);lite(-3,-80,170,'#ffb03a',.6+.2*abs(j))}}
// ---------- machines in the chambers ----------
const nugget=(x,y,o={})=>{ // NUGGET, a small robot somebody left in the crystal layer
 const a=sin(T*9)*(o.run??0);push(x,y-abs(a)*4,0,(o.d??1)*(o.s??1),o.s??1);for(const u of [-15,15]){line(u,-26,u+8*a*sign(u),-5,K,12);line(u,-26,u+8*a*sign(u),-5,SK,6);box(u-10+8*a*sign(u),-9,24,10,'#3f4f66',K,3.4,4)}
 box(-32,-78,64,54,vert(-78,54,'#7ae0d8','#3fa8a8','#28706e'),K,5,14);box(-20,-64,42,20,'#15303a',K,3.4,6);for(const u of [-8,10])dot(u+2*sin(T),-54,5,'#ffe86a');lite(0,-54,40,'#ffe86a',.6);dot(0,-34,5,'#ff5f6d',K,2.4);line(0,-78,0,-96,K,6);dot(0,-99,7,'#ffd24a',K,3.4);lite(0,-99,40,'#ffd24a',.5+.4*sin(T*6));const g=o.dr??0;push(28,-52,-.1+.06*sin(T*30)*g);box(0,-9,22,18,SK,K,4,4);poly([22,-13,56+3*sin(T*40)*g,0,22,13],GD,K,4.4);for(let i=0;i<3;i++)line(27+i*9,-9+i*3,31+i*9,10-i*3,GK,3);pop();pop()}
const sunLamp=(x,y,o={})=>{ // the SUN LAMP: a brass daisy on wheels that throws warm light
 push(x,y);for(const u of [-34,34])dot(u,-15,16,SK,K,5),dot(u,-15,6,GD,K,3);box(-50,-40,100,20,vert(-40,20,GL,GK),K,5,5);push(0,-74,o.a??0);box(-62,-24,62,48,vert(-24,48,'#e8a04a','#a85f28'),K,5,10);for(let i=0;i<8;i++){const b=-1.25+i*.357;push(8,0,b);blob([6,-9,40,-17,56,0,40,17,6,9],i%2?'#ffd24a':'#ffb02e',K,4.4,.4);pop()}dot(10,0,26,radial(10,0,26,'#ffffff','#fff0a0','#ffb03a'),K,5);lite(16,0,150,'#ffe07a',.5+.5*(o.k??.3));pop();pop()}
const beamLight=(x,y,u,v,k,w=30,col='#ffe07a')=>{if(k<=0)return;const a=atan2(v-y,u-x),l=hypot(u-x,v-y);push(x,y,a);adding(()=>{for(const [q,z] of [[2.3,.25],[1.35,.4],[.7,.9]]){c.globalAlpha=z*k;box(0,-w*q/2,l,w*q,vert(-w*q/2,w*q,col+'00',q<1?'#ffffff':col,col+'00'))}});for(let i=0;i<9;i++){const q=(T*1.9+i/9)%1;star(l*q,(rand(i+5)-.5)*w*1.4,5+5*rand(i),T*3+i,0)}pop();lite(u,v,w*5,col,.8*k)}
const rails=(k,x0,x1)=>{const y=FY[k];for(let x=ceil(x0/38)*38;x<x1;x+=38)box(x-5,y-7,11,9,WDN,K,2.6);line(x0,y-9,x1,y-9,K,8);line(x0,y-9,x1,y-9,SV,3.4)}
const DECO={ // stands on the floor, behind the crew
 mud(){},rail(){if(L>4)hole4(1);rails('rail',-FW.rail+80,FW.rail-80)},
 bone(){if(L>8)ruin();if(!KNK&&L<9){knocks(258,FY.bone,{s:.74,wake:0,lid:S?.lv.peek?.(T)});realPillar()}},
 ice(){const y=FY.ice;for(const [x,co] of [[330,'#8fd3ea'],[410,'#cdf3fb']]){box(x-34,y-96,68,96,vert(y-96,96,'#eafcff',co),K,5,8);box(x-24,y-86,48,34,'#3f7fa8',K,3.4,4);dot(x-8,y-66,8,['#ff8a5a','#ffd24a'][x%3?1:0],K,2.6);dot(x+10,y-64,7,'#ff8ac0',K,2.6);line(x+24,y-44,x+24,y-22,K,5)}},
 gem(){if(L>8&&(L>9||T>2.6))knocks(-500,FY.gem,{s:.62,wake:0,lid:S?.lv.peek9?.(T)??1.05,look:[.5,-.2]});if(L!==10&&L!==12)nugget(430,FY.gem,{d:1,dr:.4,run:0})},
 glow(){const y=FY.glow;box(-330,y-58,70,58,WL,K,4.6,4);box(-322,y-82,54,26,'#fff',K,4,8);box(-300,y-78,10,18,'#e8404a');box(-306,y-74,22,10,'#e8404a')},
 ember(){const y=FY.ember;push(0,0);for(const s of [-1,1]){gearBig(s*330,y-250,62,T*.5*s);gearBig(s*420,y-300,40,-T*.78*s+.2)}pop();sunLamp(-330,y,{a:SUNA,k:SUNP})}}
let SUNA=-.1,KNK=0
function gearBig(x,y,r,a){push(x,y,a);const q=[];for(let i=0;i<12;i++){const b=i*PI/6;for(const [u,z] of [[-.13,1],[-.09,1.2],[.09,1.2],[.13,1]])q.push(r*z*cos(b+u),r*z*sin(b+u))}poly(q,GK,K,5);dot(0,0,r*.68,'#6a381c',K,4);for(let i=0;i<4;i++)line(0,0,r*.7*cos(i*PI/2),r*.7*sin(i*PI/2),K,13),line(0,0,r*.7*cos(i*PI/2),r*.7*sin(i*PI/2),GD,6);dot(0,0,r*.22,SV,K,4);pop()}
