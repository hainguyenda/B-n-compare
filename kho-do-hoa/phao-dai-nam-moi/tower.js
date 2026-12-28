// ===================== The Midnight Clock: a street clock that is only the tip of a buried tower =====================
const FLS=['clock','works','bell','kit','conf','pend','gate']
const FH={clock:392,works:172,bell:186,kit:176,conf:186,pend:336,gate:214},FW={clock:112,works:196,bell:252,kit:300,conf:336,pend:470,gate:640}
let PR={},TILTT=0 // PR[k] 0..1: how far floor k has come out of the ground
const fi=k=>FLS.indexOf(k),pk=k=>k==='clock'?1:PR[k]??0
const baseY=k=>{let y=0;for(let i=fi(k)+1;i<FLS.length;i++)y-=FH[FLS[i]]*pk(FLS[i]);return y+(k==='clock'?0:FH[k]*(1-pk(k)))}
const bottomK=()=>{for(let i=FLS.length-1;i>0;i--)if(pk(FLS[i])>.5)return FLS[i];return'clock'}
const wide=()=>{let w=84;for(const k of FLS)if(k!=='clock')w=max(w,mix(84,FW[k]+(k==='gate'?56:12),sat(pk(k)*3)));return w}
const towerH=()=>-baseY('clock')+FH.clock
const at=(k,x,y=0)=>k==='street'?[x,y]:[x,baseY(k)+y]
const FL=()=>0,roofY=k=>-FH[k],pod=()=>[0,0,0],has=k=>k==='street'||pk(k)>.98
// state of the machines, set by the level
let GA=0,CLK=-15,CLKON=1,KA=0,BELLQ=9,PA=0,DOORK=0,RNG=0,DOMEK=0,MASTK=0,XB=1,CURT=[0,0],FLG=0,DJ=0,SHRED=1,HORNX=1,HANDPULL=0,CRACKK=0,SECH=null
const arch=(x,w,h,y0=-4)=>{const r=w/2,k=min(r,h*.6);c.moveTo(x-r,y0);c.lineTo(x-r,y0-h+k);c.ellipse(x,y0-h+k,r,k,0,PI,TAU);c.lineTo(x+r,y0);c.closePath()}
const rrect=(x,y,w,h,r)=>{c.moveTo(x+r,y);c.roundRect(x,y,w,h,r)}
const circ=(x,y,r)=>{c.moveTo(x+r,y);c.arc(x,y,r,0,TAU);c.closePath()}
const HOLE={ // openings of every floor, each floor its own pattern
 works:()=>{rrect(-172,-146,344,142,40)},
 bell:()=>{c.moveTo(-104,-4);c.bezierCurveTo(-86,-60,-104,-110,-60,-150);c.lineTo(60,-150);c.bezierCurveTo(104,-110,86,-60,104,-4);c.closePath();arch(-170,104,124);arch(170,104,124)},
 kit:()=>{arch(-198,164,140);arch(0,196,146);arch(198,164,140)},
 conf:()=>{rrect(-310,-154,192,150,26);rrect(-96,-154,192,150,26);rrect(118,-154,192,150,26)},
 pend:()=>{arch(-322,226,282);arch(0,360,306);arch(322,226,282)},
 gate:()=>{arch(-420,300,176);arch(0,392,160);arch(420,300,176)}}
const OUT={
 works:()=>{rrect(-196,-172,392,172,10)},
 bell:()=>{c.moveTo(-252,0);c.bezierCurveTo(-232,-60,-228,-110,-250,-186);c.lineTo(250,-186);c.bezierCurveTo(228,-110,232,-60,252,0);c.closePath()},
 kit:()=>{c.moveTo(-284,0);c.bezierCurveTo(-312,-50,-312,-120,-290,-176);c.lineTo(290,-176);c.bezierCurveTo(312,-120,312,-50,284,0);c.closePath()},
 conf:()=>{c.moveTo(-336,0);for(let i=1;i<=6;i++)c.lineTo(-336+(i%2?13:0),-31*i);c.lineTo(336,-186);for(let i=5;i>=0;i--)c.lineTo(336-(i%2?13:0),-31*i);c.closePath()},
 pend:()=>{rrect(-470,-336,940,336,6)},
 gate:()=>{c.moveTo(-694,0);c.lineTo(-694,-20);c.lineTo(-666,-20);c.lineTo(-666,-44);c.lineTo(-640,-60);c.lineTo(-640,-214);c.lineTo(640,-214);c.lineTo(640,-60);c.lineTo(666,-44);c.lineTo(666,-20);c.lineTo(694,-20);c.lineTo(694,0);c.closePath()}}
const TONE={works:['#1f6f78','#124650'],bell:['#8a3f6a','#54244a'],kit:['#e08a5a','#a85440'],conf:['#c04a90','#7a2a66'],pend:['#3a48a8','#1f2766'],gate:['#a8344a','#641c34']}
const wall=k=>layer('wall'+k,2*FW[k]+140,FH[k]+10,()=>{const w=FW[k],h=FH[k],[a,b]=TONE[k];push(w+70,h+5);box(-w+12,-h+8,2*w-24,h-8,vert(-h,h,a,b));c.save();c.beginPath();c.rect(-w+12,-h+8,2*w-24,h-8);c.clip()
 if(k==='works'){for(let i=-8;i<9;i++)line(i*24,-h,i*24,0,'#ffffff12',2);for(let i=1;i<7;i++)line(-w,-i*24,w,-i*24,'#ffffff12',2);for(const [x,y,r] of [[-120,-118,30],[128,-60,24]])dot(x,y,r,null,'#ffffff30',3);box(56,-140,60,44,'#0f3c44',K,3,3);pathL([64,-108,78,-126,92,-112,108,-132],CY,3)}
 if(k==='bell'){for(let i=0;i<14;i++){const x=-250+i*38;box(x,-h,3,h,'#3a1838')}for(const x of [-206,-150,146,202]){box(x-22,-136,44,86,'#fff0d0',K,3);line(x,-136,x,-50,K,2);line(x-22,-93,x+22,-93,K,2)}for(const x of [-176,176]){dot(x,-150,14,'#ff6a5a',K,3);box(x-6,-138,12,5,GD,K,2)}}
 if(k==='kit'){for(let j=0;j<8;j++)for(let i=-15;i<15;i++)box(i*24+(j%2)*12,-h+8+j*24,23,23,(i+j)%3?'#ffffff14':'#ffffff26');for(const x of [-232,-172,168,232])for(let i=0;i<3;i++){box(x-30,-120+i*0,60,6,'#7a3a2a',K,2.4);dot(x-18+i*18,-130,8,[CY,PK,GD][i],K,2.4)}}
 if(k==='conf')for(let i=-18;i<19;i++)poly([i*46,-h,i*46+23,-h,i*46+3,0,i*46-20,0],'#ffffff16')
 if(k==='pend'){for(let i=0;i<46;i++){const x=rand(i+60)*960-480,y=-rand(i+90)*320;star(x,y,3+5*rand(i),rand(i)*3,0)}for(let i=0;i<7;i++){const a=PI+(i+.5)*PI/7,x=165*cos(a),y=-70+215*sin(a);dot(x,y,15,'#dfe6ff',K,2.6);if(i!==3){c.save();c.beginPath();c.arc(x,y,14,0,TAU);c.clip();dot(x+(i-3)*9,y,14,'#2a3478');c.restore()}}}
 if(k==='gate'){for(let i=-13;i<14;i++)poly([i*48,-h,i*48+24,-h-0,i*48+24,0,i*48,0],'#ffffff10');for(const x of [-300,300]){box(x-40,-150,80,70,GD,K,4,4);box(x-32,-142,64,54,'#2a1440',K,2.4);star(x,-114,20,0,0)}}
 c.restore();box(-w+12,-14,2*w-24,14,k==='gate'?'#3a1428':'#5a3a2a',K,3);pop()},1.25)
const shell=k=>layer('shell'+k,2*FW[k]+160,FH[k]+60,()=>{const w=FW[k],h=FH[k];push(w+80,h+44)
 c.beginPath();OUT[k]();HOLE[k]();c.save();c.clip('evenodd');box(-w-80,-h-4,2*w+160,h+8,vert(-h,h,'#3d49a0','#232b6c','#171c4c'));for(let i=-14;i<15;i++)line(i*48,-h,i*48,0,'#ffffff10',3);if(k==='conf')for(let i=0;i<7;i++)box(-w-10,-h+i*31,2*w+20,15,'#ffffff12');if(k==='pend')for(let i=-20;i<21;i++)for(let j=0;j<8;j++)if((i+j)%2)dot(i*26,-20-j*42,3,'#ffffff1c');c.restore()
 c.beginPath();OUT[k]();paint(null,K,6)
 for(const [q,z] of [[K,15],[GD,9],[GL,2.6]]){c.beginPath();HOLE[k]();c.save();paint(null,q,z);c.restore()}
 // cornice: every floor has its own edge
 const cw=w+6;box(-cw,-h-6,2*cw,20,vert(-h-6,20,GL,GD,GK),K,4.4,5)
 if(k==='works')for(let i=-9;i<=9;i++)poly([i*20-7,-h-6,i*20-5,-h-17,i*20+5,-h-17,i*20+7,-h-6],GD,K,3)
 if(k==='bell')for(const s of [-1,1])curve([s*cw,-h+4,s*(cw+22),-h-4,s*(cw+26),-h-22],K,11,.6),curve([s*cw,-h+4,s*(cw+22),-h-4,s*(cw+26),-h-22],GD,5.5,.6)
 if(k==='kit')for(let i=-12;i<=12;i++){c.beginPath();c.arc(i*27.4,-h+14,13.7,0,PI);c.closePath();paint(i%2?CREAM:'#e8506a',K,2.8)}
 if(k==='conf')for(let i=-14;i<=14;i++)poly([i*29-14,-h+14,i*29+14,-h+14,i*29,-h+34],CC[(i+20)%6],K,2.6)
 if(k==='pend')for(const x of [-207,207,-456,456]){box(x-14,-h+14,28,h-14,vert(-h,h,GL,GD,GK),K,4);for(const y of [-h+16,-24])box(x-20,y,40,14,GD,K,3.4,3)}
 if(k==='gate'){for(const x of [-236,236,-606,606]){box(x-16,-h+14,32,h-14,vert(-h,h,GL,GD,GK),K,4.4);box(x-22,-24,44,24,GD,K,3.6,3)}for(const s of [-1,1])for(let i=0;i<3;i++)0
  box(-150,-h+18,300,38,GL,K,5,10);box(-143,-h+24,286,26,'#7a1440',K,2.4,6);label('MIDNIGHT',0,-h+38,25,GL,null,0,'center',F1)}
 pop()},1.25)
const LX={works:-136,bell:190,kit:-254,conf:276,pend:-412,gate:552} // ladders
const ladder=(x,h)=>{for(const u of [-13,13]){line(x+u,0,x+u,-h-8,K,9);line(x+u,0,x+u,-h-8,SV,4)}for(let y=-14;y>-h;y-=20){line(x-13,y,x+13,y,K,7);line(x-13,y,x+13,y,SV,3)}}
function gearW(x,y,r,n,a,co=GD){push(x,y,a);c.beginPath();for(let i=0;i<n;i++){const b=i*TAU/n,w=TAU/n;for(const [u,z] of [[-.3,.86],[-.2,1.06],[.2,1.06],[.3,.86]])c.lineTo(r*z*cos(b+u*w),r*z*sin(b+u*w))}c.closePath();paint(co,K,4.4);dot(0,0,r*.62,lit(co,-.3),K,3);for(let i=0;i<4;i++){const b=i*PI/2;line(0,0,r*.6*cos(b),r*.6*sin(b),K,9);line(0,0,r*.6*cos(b),r*.6*sin(b),co,4.6)}dot(0,0,r*.2,SV,K,3);pop()}
function bigBell(x,y,a=0,s=1){push(x,y,a,s);line(0,-16,0,8,K,10);c.beginPath();c.moveTo(-46,92);c.bezierCurveTo(-46,60,-40,8,0,4);c.bezierCurveTo(40,8,46,60,46,92);c.closePath();paint(hor(-46,92,'#8ab89a','#5a9a84','#2f6a60'),K,5);box(-50,84,100,14,'#6fae94',K,4,5);line(-41,50,41,50,'#2f6a60',4);line(-34,28,34,28,'#2f6a60',3);for(let i=-3;i<4;i++)dot(i*11,39,3,'#bfe6c8');dot(0,66,13,'#8ab89a',K,3);dot(-20,30,7,'#ffffff44',null,0,18);pop()}
const BACK={
 works(){const a=GA;gearW(-58,-84,46,12,a);gearW(22,-52,30,8,-a*1.5+.2,'#d9785a');gearW(76,-100,34,9,a*1.36,SV);gearW(128,-52,26,7,-a*1.75,GD);line(0,-172,0,-120,K,14);line(0,-172,0,-120,SV,7)},
 bell(){line(-70,-150,70,-150,K,14);line(-70,-150,70,-150,'#c8323a',8);const q=BELLQ,a=q<4?.2*exp(-.8*q)*sin(q*7):0;bigBell(0,-146,a,1.06);if(L<3||L===3&&T<33.6)return;const s=q<.5?0:.5+.5*sin(T*.9);push(-70-26*s,-74);line(-22,-60,-22,0,K,4);line(22,-60,22,0,K,4);box(-46,-9,92,18,WDN,K,4,8);pop()},
 kit(){box(-270,-58,130,46,'#c84a5a',K,4,6);box(-270,-64,130,12,CREAM,K,3.4,4);push(-206,-64);for(let i=0;i<4;i++)dot(0,-9-i*15,28-i*5,['#ff9ac4','#ffd88a','#a8ecff','#fff'][i],K,3.2,8);dot(0,-68,7,'#e8323c',K,2.6);pop();for(let i=0;i<5;i++){const x=-64+i*32,y=-126+4*sin(T*2+i);line(x,-150,x,y,K,3);dot(x,y+13,13,['#8492b8',GD,'#8492b8','#d9785a','#8492b8'][i],K,3);dot(x,y+13,7,'#5a6488')}},
 conf(){for(const x of [-236,10]){const a=T*3*SHRED;box(x-66,-52,132,40,'#6a2a8a',K,4,6);push(x,-86,a);dot(0,0,38,'#ff7ab8',K,4.4);for(let i=0;i<6;i++)poly([0,0,36*cos(i*PI/3),36*sin(i*PI/3),36*cos(i*PI/3+.5),36*sin(i*PI/3+.5)],CC[i],null);dot(0,0,9,GD,K,3);pop();if(SHRED)for(let i=0;i<9;i++){const q=(T*1.2+i/9)%1;push(x+44+36*q+6*sin(i),-92+76*q*q,T*5+i);box(-5,-3,10,6,CC[i%6],K,1.4);pop()}}for(const x of [-152,84,170]){poly([x-30,-12,x-36,-46,x+36,-46,x+30,-12],NL,K,4);for(let i=0;i<8;i++)box(x-32+i*8,-56-7*rand(i+x),9,11,CC[i%6],K,1.6)}},
 pend(){hourglass(-352,-14,1);for(const [x,l] of [[300,.5],[336,.8],[372,.62]]){const y=-330+230*(l+.1*sin(T*.3+x));line(x,-336,x,y,K,6);line(x,-336,x,y,GL,2.6);box(x-13,y,26,54,vert(y,54,GL,GD,GK),K,4,6)}},
 gate(){for(let i=0;i<24;i++){const x=-612+i*52,o=DJ&&(i*7+floor(T*4))%5<3;box(x,-14,51,14,o?CC[(i+floor(T*4))%6]:'#4a2050',K,2.6);if(o)lite(x+24,-10,46,CC[(i+floor(T*4))%6],.4*DJ)}push(-440,-14);box(-74,-58,148,58,'#2a1a66',K,5,8);for(let i=0;i<9;i++){const h=8+30*DJ*abs(sin(T*7+i*1.3));box(-62+i*14,-8-h,10,h,CC[i%6])}for(const u of [-36,36]){dot(u,-66,26,'#10132f',K,4,8);dot(u,-66,8,PK,K,2,3)}pop();for(const x of [-560,-330,330,596])speakers(x,.62);push(0,-200);line(0,0,0,18,K,6);mirrorBall(0,46,28);pop()}}
const WDN='#a86a3a'
function mirrorBall(x,y,r,o=1){push(x,y);dot(0,0,r,radial(0,0,r,'#ffffff','#a8c4f0','#5a68a8'),K,max(3,r*.1));c.save();c.beginPath();c.arc(0,0,r-2,0,TAU);c.clip();const a=T*.8;for(let j=-3;j<=3;j++)line(-r,j*r/3.4,r,j*r/3.4,'#2f3a7a77',1.8);for(let i=0;i<8;i++){const b=(i*PI/8+a)%PI,u=cos(b)*r;c.beginPath();c.ellipse(0,0,abs(u),r,0,u>0?-PI/2:PI/2,u>0?PI/2:PI*1.5);paint(null,'#2f3a7a77',1.8)}for(let i=0;i<5;i++){const u=rand(i+floor(T*3))*1.6-.8,v=rand(i*3+floor(T*3))*1.4-.7;dot(u*r,v*r,r*.13,'#fff')}c.restore();pop();if(o>0)lite(x,y,r*3.4,'#cfe0ff',.5*o)}
function hourglass(x,y,s=1,q=(T*.05)%1){push(x,y,0,s);for(const v of [-120,-6])box(-42,v-8,84,16,GD,K,4,5);for(const u of [-34,34]){line(u,-114,u,-10,K,8);line(u,-114,u,-10,GK,4)}c.beginPath();c.moveTo(-26,-112);c.bezierCurveTo(-28,-70,-4,-70,-4,-60);c.bezierCurveTo(-4,-50,-28,-50,-26,-12);c.lineTo(26,-12);c.bezierCurveTo(28,-50,4,-50,4,-60);c.bezierCurveTo(4,-70,28,-70,26,-112);c.closePath();paint('#cfeaff55',K,4);poly([-20*(1-q)-3,-104+30*q,20*(1-q)+3,-104+30*q,3,-64,-3,-64],'#f0b64a');line(0,-62,0,-14,'#f0b64a',2.6);poly([-22,-14,0,-18-24*q,22,-14],'#f0b64a');pop()}
function pendulum(){push(0,-318,PA);line(0,0,0,212,K,15);line(0,0,0,212,GD,8);dot(0,232,52,radial(0,232,52,'#fff2b8',GD,GK),K,5.4);dot(0,232,36,null,GK,3.4);star(0,232,26,0,1);pop();dot(0,-318,13,SV,K,4)}
// ---------- the clock itself ----------
function dial(x,y,r,m,o={}){const on=o.on??CLKON;push(x,y);if(on>0)lite(0,0,r*2.1,'#ffd88a',.55*on);dot(0,0,r*1.17,vert(-r,2*r,GL,GD,GK),K,6);dot(0,0,r*1.02,mixc('#7a7ea8','#fff6dc',on),K,4.4);for(let i=0;i<60;i++){const a=i*TAU/60,b=i%5===0;line(r*(b?.84:.92)*sin(a),-r*(b?.84:.92)*cos(a),r*.97*sin(a),-r*.97*cos(a),K,b?5:2)}
 if(r>70)for(let i=1;i<=12;i++){const a=i*TAU/12;label(i,r*.68*sin(a),-r*.68*cos(a)+2,r*.23,i===12?'#d02a6a':'#2a2450',null,0,'center',F1)}
 const ha=m/720*TAU,ma=m/60*TAU,hd=(a,l,w,co)=>{push(0,0,a);poly([-w,r*.12,-w*1.3,-l*.55,0,-l,w*1.3,-l*.55,w,r*.12],co,K,4);pop()};hd(ha,r*.52,r*.055,'#2a2450');hd(ma+(o.jit??0),r*.86,r*.045,o.hc||'#d02a6a');if(o.sec!=null){push(0,0,o.sec/60*TAU);line(0,r*.2,0,-r*.9,K,6);line(0,r*.2,0,-r*.9,'#ff8a2a',3);pop()}dot(0,0,r*.09,GD,K,4)
 if(CRACKK>0)pathL([-r*.7,-r*.5,-r*.4,-r*.2,-r*.45,r*.1,-r*.1,r*.3,-r*.15,r*.8],K,3)
 c.beginPath();c.ellipse(-r*.34,-r*.4,r*.4,r*.22,-.7,0,TAU);paint('#ffffff30');pop()}
const DIALY=-238,DR=136
function clockHead(sil){ // (0,0) = its foot
 poly([-84,0,-74,-34,-58,-46,-58,-104,58,-104,58,-46,74,-34,84,0],vert(-104,104,'#3d49a0','#1d245e'),K,5.4);box(-90,-10,180,12,GD,K,4,4);box(-64,-52,128,10,GD,K,3.4,3)
 // cuckoo doors
 const o=CUCK;box(-26,-46,52,0,GD);c.beginPath();c.moveTo(-26,-12);c.lineTo(-26,-34);c.arc(0,-34,26,PI,TAU);c.lineTo(26,-12);c.closePath();paint(o>.05?'#ffcf6a':'#0f1538',K,3.6);for(const s of [-1,1]){push(s*26,-12,0,s*-(1-.8*o),1);poly([0,0,0,-24,26,-46,26,0],'#c8323a',K,3);dot(19,-20,3,GD,K,1.6);pop()}
 for(const s of [-1,1]){curve([s*58,-100,s*108,-92,s*128,-126,s*106,-144,s*94,-126],K,15,.6);curve([s*58,-100,s*108,-92,s*128,-126,s*106,-144,s*94,-126],GD,8,.6)}
 dial(0,DIALY,DR,CLK,{jit:HANDPULL,sec:SECH})
 // crown: a small copper dome with a lantern
 poly([-50,DIALY-DR-6,-40,DIALY-DR-22,40,DIALY-DR-22,50,DIALY-DR-6],GD,K,4.4);{const q=DIALY-DR-22;c.beginPath();c.moveTo(-34,q);c.bezierCurveTo(-34,q-34,-12,q-36,0,q-52);c.bezierCurveTo(12,q-36,34,q-34,34,q);c.closePath();paint(vert(q-52,52,'#7fe0c4','#2f9a88'),K,4.4)}
 const top=DIALY-DR-70-190*MASTK;line(0,DIALY-DR-68,0,top,K,12);line(0,DIALY-DR-68,0,top,SV,6);if(MASTK<=0||sil)dot(0,top-6,9,GD,K,3.6)}
let CUCK=0
function crystal(x,y,r=46,g=1,a=T*.6){push(x,y,a);const P=n=>Array.from({length:n},(_,i)=>[r*cos(i*TAU/n),r*sin(i*TAU/n)]),A=P(10);poly(A.flat(),radial(0,0,r,'#ffffff','#a8f0ff','#6a8aff','#b06aff'),K,5);for(let i=0;i<10;i++){const p=A[i],q=A[(i+3)%10];line(p[0],p[1],q[0],q[1],'#ffffffaa',2.4)}for(let i=0;i<10;i++)poly([A[i][0],A[i][1],A[(i+1)%10][0],A[(i+1)%10][1],A[i][0]*.55,A[i][1]*.55],['#ffffff55','#ff8ad044','#8affea44'][i%3]);pop();if(g>0){lite(x,y,r*4.6,'#a8e8ff',.6*g);for(let i=0;i<8;i++){const b=i*PI/4+T*.35;push(x,y,b);alpha(.22*g);poly([-5,-r,5,-r,22,-r*3.6,-22,-r*3.6],'#dff8ff');pop()}}}
const mastTop=()=>[0,baseY('clock')+DIALY-DR-70-190*MASTK]
function starRing(front){if(RNG<=0)return;const y=baseY('clock')+DIALY+6,n=14;push(0,y,-.09);c.beginPath();c.ellipse(0,0,300*RNG,70*RNG,0,front?0:PI,front?PI:TAU);paint(null,'#ffe08a55',13);c.beginPath();c.ellipse(0,0,300*RNG,70*RNG,0,front?0:PI,front?PI:TAU);paint(null,'#fff6cc',3);for(let i=0;i<n;i++){const a=i*TAU/n+T*1.5,s=sin(a);if((s>=0)!==!!front)continue;star(300*RNG*cos(a),70*RNG*s,(15+6*s)*RNG,T*3+i,1)}pop()}
const ringAt=a=>{const u=300*cos(a),v=70*sin(a),z=-.09;return[u*cos(z)-v*sin(z),baseY('clock')+DIALY+6+u*sin(z)+v*cos(z)]}
// a dome of light from the mirror ball: things slide off it like rain off an umbrella
function dome(){if(DOMEK<=0)return;const k=DOMEK,R=(wide()+230)*k,Q=(towerH()+110)*k;push();alpha(.9*sat(k*2));c.beginPath();c.ellipse(0,6,R,Q,0,PI,TAU);c.closePath();const g=c.createRadialGradient(0,0,Q*.5,0,0,Q*1.05);g.addColorStop(0,'#a8d8ff00');g.addColorStop(.75,'#a8d8ff12');g.addColorStop(1,'#d8c8ff55');c.fillStyle=g;c.fill();paint(null,'#f0f4ff',5);for(let j=1;j<5;j++){c.beginPath();c.ellipse(0,6,R,Q*j/5,0,PI,TAU);paint(null,'#ffffff30',2.6)}for(let i=1;i<9;i++){c.beginPath();c.ellipse(0,6,R*abs(cos(i*PI/9)),Q,0,i<5?-PI/2:PI,i<5?0:PI*1.5);paint(null,'#ffffff30',2.6)}for(let i=0;i<34;i++){const a=PI+rand(i+7)*PI,q=.5+.5*rand(i+80),tw=sat(sin(T*4+i*2));if(tw>0){push(R*cos(a)*q,6+Q*sin(a)*q,.4);alpha(tw*.8);box(-9,-7,18,14,CC[i%6]);pop()}}pop()}
function rainbow(a,b,h,k=1,w=13){if(k<=0)return;const co=['#ff5a6a','#ff9a3a','#ffe14a','#6ae07a','#4ab8ff','#a07aff'];const N=40;for(let j=-1;j<6;j++){const q=[];for(let i=0;i<=N*k;i++){const u=i/N,x=mix(a[0],b[0],u),y=mix(a[1],b[1],u)-h*4*u*(1-u),dx=b[0]-a[0],dy=b[1]-a[1]-h*4*(1-2*u),l=hypot(dx,dy),o=(j-2.5)*w;q.push(x-dy/l*o,y+dx/l*o)}if(q.length<4)continue;if(j<0){const m=[];for(let i=0;i<=N*k;i++){const u=i/N;m.push(mix(a[0],b[0],u),mix(a[1],b[1],u)-h*4*u*(1-u))}c.lineCap='butt';pathL(m,K,w*6+11);pathL(m,'#fff',w*6+3)}else{c.lineCap='butt';pathL(q,co[j],w+.8)}}c.lineCap='round'}
const rainAt=(a,b,h,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-h*4*u*(1-u)]
// paper pours over the edge of a floor
function curtain(s,k){if(k<=0)return;const y0=baseY('conf')-FH.conf+4,x=s*FW.conf,y1=mix(y0,0,sat(k*1.6));push();alpha(sat(k*3));for(let i=0;i<150;i++){const q=(rand(i)+T*(1.1+.5*rand(i+9)))%1,X=x+s*(6+74*rand(i*3))+10*sin(T*3+i),Y=mix(y0,0,q);if(Y>y1)continue;push(X,Y,T*4+i,1,abs(cos(T*5+i))*.8+.2);box(-9,-6,18,12,CC[i%6],K,1.8);pop()}pop();const h=66*sat((k-.35)*1.6);if(h>2){blob([x-s*30,2,x+s*10,-h,x+s*90,-h*.8,x+s*190,2],'#ffd8ec',K,4,.5);for(let i=0;i<34;i++)box(x+s*(-6+170*rand(i))-7,-h*.8*rand(i+4),14,9,CC[i%6],K,1.6)}}
// ---------- the whole tower ----------
const vis=k=>pk(k)>.01
const rising=()=>FLS.some(k=>k!=='clock'&&PR[k]>.001&&PR[k]<.999)
function floorBack(k){const im=wall(k);c.drawImage(im,-FW[k]-70,-FH[k]-5,2*FW[k]+140,FH[k]+10);push();BACK[k]();pop();ladder(LX[k],FH[k]);if(GLOWT<1){push();alpha(.62*(1-GLOWT));box(-FW[k]+12,-FH[k]+8,2*FW[k]-24,FH[k]-8,'#0a0d30');pop()}else if(GLOWT>0){lite(0,-FH[k]*.55,FW[k]*.9,'#ffcf7a',.17*GLOWT,FH[k]*.6)}}
function floorFront(k){c.drawImage(shell(k),-FW[k]-80,-FH[k]-44,2*FW[k]+160,FH[k]+60);const n=round(FW[k]/19);for(let i=-n;i<=n;i++){const x=i*FW[k]/n,o=GLOWT>0&&(i+n+floor(T*4))%3?GLOWT:0;dot(x,-FH[k]+4,4.6,o?'#fffbe0':'#7a6a4a',K,1.8);if(o&&i%2===0)lite(x,-FH[k]+4,20,'#ffd070',.5*o)}if(k==='gate')doors()}
function doors(){const k=DOORK;for(const s of [-1,1]){push(s*196,-4,0,-s*(1-.86*k),1);c.beginPath();c.moveTo(0,0);c.lineTo(0,-66);c.bezierCurveTo(30,-128,110,-158,196,-160);c.lineTo(196,0);c.closePath();paint(vert(-160,160,'#b8405a','#7a2038'),K,5);for(let i=0;i<3;i++)dot(48+i*52,-52-i*20,11,GD,K,3.4);dot(180,-70,8,GL,K,3);pop()}}
function towerBack(){starRing(0);heralds();for(let i=FLS.length-1;i>0;i--){const k=FLS[i];if(!vis(k))continue;push(0,baseY(k));floorBack(k);if(k==='pend')pendulum();pop()}}
function towerFront(){for(let i=FLS.length-1;i>0;i--){const k=FLS[i];if(!vis(k))continue;push(0,baseY(k));floorFront(k);pop()}}
function clockAll(){push(0,baseY('clock'));clockHead();pop();if(MASTK>0&&XB){const [x,y]=mastTop();crystal(x,y-34,46,GLOWT)}starRing(1)}
const collar=()=>{const w=wide()+34;for(const s of [-1,1]){box(s>0?w-34:-w-12,-12,46,16,GD,K,4,5)}if(rising()){for(let i=0;i<10;i++){const s=i%2?1:-1,q=(T*1.4+i*.37)%1;puff(s*(w-20+90*q),-10-50*q,60+60*q,i,.6*(1-q))}}}
// flags and lights run across the square, from the tower to its neighbours
const flagLine=(k=1,b=1)=>{if(k<=0)return;const e=has('conf')?at('conf',0,-FH.conf):at(bottomK()==='clock'?'clock':bottomK(),0,-150),w=has('conf')?FW.conf:FW.kit;bunting([-w,e[1]+6],[-1500,-330],e[1]>-300?46:150,ALL.slice(0,13),{k,bulb:b,s:1.3});bunting([w,e[1]+6],[CX-300,CTOP-20],110,ALL.slice(13),{k,bulb:b,s:1.3})}
const flagPole=o=>{if(FLG<=0&&!o)return;line(-1500,0,-1500,-340,K,14);line(-1500,0,-1500,-340,SV,7);dot(-1500,-346,12,GD,K,4)}
// two golden trumpets, the arms of the tower, and two little pavilions on the wide floor
const heralds=()=>{if(!vis('conf'))return;push(0,baseY('conf')-FH.conf*.52);for(const s of [-1,1]){push(s*(FW.conf-8),0,0,s,1);curve([0,26,60,30,96,0,140,-46],K,24,.6);curve([0,26,60,30,96,0,140,-46],GD,15,.6);curve([4,22,60,25,92,-3,134,-46],GL,4,.6);push(140,-46,-.82);poly([-6,-9,34,-16,72,-46,72,46,34,16,-6,9],vert(-46,92,GL,GD,GK),K,5.4);c.beginPath();c.ellipse(72,0,15,46,0,0,TAU);paint('#a8307a',K,5);c.beginPath();c.ellipse(72,0,8,30,0,0,TAU);paint('#5a1444');pop();poly([54,36,94,14,88,74,70,62,56,82],PK,K,4);pop()}pop()}
const pavilions=()=>{if(!vis('gate'))return;push(0,baseY('gate')-FH.gate);for(const s of [-1,1]){push(s*520,0);for(const u of [-34,34]){box(u-7,-96,14,90,CREAM,K,4)}box(-24,-90,48,84,GLOWT>.1?'#ffcf6a':'#20265e',K,3);box(-46,-10,92,12,GD,K,4,3);box(-48,-104,96,14,GD,K,4,3);c.beginPath();c.moveTo(-42,-104);c.bezierCurveTo(-50,-150,-14,-158,0,-190);c.bezierCurveTo(14,-158,50,-150,42,-104);c.closePath();paint(hor(-42,84,'#7fe0c4','#4ab8a0','#2f8a7a'),K,5);star(0,-200,13,0,1);pop()}pop()}
