// ===================== The mine: one round shaft, seven layers of the earth, a chamber of its own shape in every layer =====================
// World units: the grass is y=0, down is plus. The shaft stands at x=0. Floors never move: a place on a floor is the same place in the whole film.
const W=1920,H=1080,{ceil}=Math
const F1='Lilita'
let L=1,cam={x:0,y:0,z:1}
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
const lit=(co,k)=>{const n=parseInt(co.slice(1,7),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
const LAYER={},USED={};let DRAWN=0,HELD=0;const HOLDMAX=130*1048576
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=HOLDMAX)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=HOLDMAX||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// colours of things people made: brass, old wood, enamel
const GD='#f2b33a',GL='#ffe3a0',GK='#a8661f',SV='#d3dbe4',SK='#7f8c9c',WD='#c07f45',WDN='#7a4726',WL='#e3ac6e',PK='#ff5f6d',CY='#57e6f2',CREAM='#fff3d8',TUB='#fdf6ec'
const sign=v=>v<0?-1:1
const edgeX=(m=60)=>[cam.x-960/cam.z-m,cam.x+960/cam.z+m],seeY=(a,b)=>b>cam.y-560/cam.z&&a<cam.y+560/cam.z
// ---------- the layers ----------
const FLS=['top','mud','rail','bone','ice','gem','glow','ember']
const FY={top:0,mud:420,rail:850,bone:1345,ice:1795,gem:2285,glow:2805,ember:3370,deep:4150}
const BAND=[['mud',0,505],['rail',505,935],['bone',935,1428],['ice',1428,1880],['gem',1880,2370],['glow',2370,2890],['ember',2890,3470],['deep',3470,5600]]
const ROCK={mud:['#d08a52','#a9653a','#77432a','#54301f'],rail:['#8296b4','#5d7392','#3e506c','#27354a'],bone:['#f0cf8c','#d3a762','#a4783f','#6e4a2a'],ice:['#cdf3fb','#8fd3ea','#549fca','#2c6590'],gem:['#b583e6','#8450be','#56308f','#351a5e'],glow:['#62c29c','#37907c','#1f625f','#103c42'],ember:['#a65a58','#783a44','#4c2431','#2e1420'],deep:['#3a3f78','#272a58','#181a3c','#0c0d22']}
const DEPTH=[[0,0],[420,40],[850,120],[1345,300],[1795,650],[2285,1200],[2805,2000],[3370,3000],[4150,4444]]
const depthAt=y=>{if(y<=0)return 0;for(let i=1;i<DEPTH.length;i++)if(y<=DEPTH[i][0])return round(mix(DEPTH[i-1][1],DEPTH[i][1],(y-DEPTH[i-1][0])/(DEPTH[i][0]-DEPTH[i-1][0])));return 4444+round((y-4150)*1.1)}
let BUILT={top:1},SHAFT=260,LIFTY=0,TUBAT=null,DARK=.3,LOST={} // BUILT[k] 0..1 how far a chamber is dug out · SHAFT how deep the hole is · LOST branches under rubble
const fi=k=>FLS.indexOf(k),pk=k=>BUILT[k]??0,has=k=>k==='street'||pk(k)>.98,reveal=(k,fn)=>{const q=pk(k);if(q<.03)return;c.save();if(q<.999){c.beginPath();c.rect(-1800*q-60,FY[k]-460,3600*q+120,560);c.clip()}fn();c.restore()}
const at=(k,x,y=0)=>[x,(FY[k==='street'?'top':k]??0)+y],FL=()=>0,pod=()=>[0,0,0]
const FH={top:200,mud:215,rail:235,bone:300,ice:250,gem:290,glow:315,ember:360},FW={top:200,mud:470,rail:560,bone:640,ice:560,gem:610,glow:670,ember:740},roofY=k=>-FH[k]
const SW=92,TH=158 // half the shaft · height of the side tunnels
// outline of one half of a chamber: [x, height] from the shaft to the tunnel
const PROF={mud:[[92,208],[150,228],[240,222],[330,236],[410,205],[470,160]],rail:[[92,196],[130,226],[215,250],[300,226],[330,206],[360,226],[440,250],[520,222],[560,160]],bone:[[92,236],[170,296],[300,326],[430,312],[560,246],[640,160]],ice:[[92,210],[150,262],[268,236],[330,276],[452,250],[520,196],[560,160]],gem:[[92,232],[176,310],[352,310],[420,262],[540,270],[610,160]],glow:[[92,232],[170,306],[320,342],[480,322],[600,250],[670,160]],ember:[[92,262],[190,350],[370,390],[550,362],[680,270],[740,160]]}
const SHARP={ice:1,gem:1}
function halfCave(k,s,g=0){ // g: grow the outline by g px (for the rim)
 const y=FY[k],p=PROF[k];c.moveTo(s*(SW-2),y+g);c.lineTo(s*(SW-2),y-p[0][1]-g)
 if(SHARP[k])for(const [x,h] of p)c.lineTo(s*x,y-h-g);else for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],z=p[i+2]||[b[0]+80,TH];c.quadraticCurveTo(s*b[0],y-b[1]-g,s*(i<p.length-2?(b[0]+z[0])/2:b[0]+30),y-(i<p.length-2?(b[1]+z[1])/2:TH)-g)}
 const e=p.at(-1)[0];for(let i=1;i<=18;i++){const x=e+i*150;c.lineTo(s*x,y-TH-g+10*sin(i*2.1+k.length))}c.lineTo(s*(e+2760),y+g);c.closePath()}
// ---------- rock ----------
const chip=(x,y,r,f,sd,w=3)=>{const p=[];for(let i=0;i<7;i++){const a=i*TAU/7+rand(sd+i)*.5,q=r*(.75+.4*rand(sd*3+i));p.push(x+q*cos(a),y+q*.72*sin(a))}blob(p,f,w?K+'55':null,w,.25)}
function gems(x,y,s,n,cols,a0=-PI/2,sp=1.5,sd=1,ink=4){for(let i=0;i<n;i++){const a=a0+(n>1?i/(n-1)-.5:0)*sp,l=s*(.6+.6*rand(sd+i*3)),w=s*(.15+.1*rand(sd+i)),co=cols[i%cols.length];push(x+6*(i-n/2),y,a+PI/2);poly([-w,4,-w*.9,-l*.72,0,-l,w*.9,-l*.72,w,4],co,K,ink);poly([-w,4,-w*.9,-l*.72,-w*.1,-l*.6,0,4],lit(co,.45));poly([w*.35,4,w*.3,-l*.55,w*.9,-l*.72,w,4],lit(co,-.25));pop()}}
const shroom=(x,y,s,co,sd=0,sw=0)=>{push(x,y,.05*sin(T*1.2+sd)*(sw?1:0)+.16*(rand(sd)-.5),s);curve([0,2,-5,-28,2,-56],K,25);curve([0,2,-5,-28,2,-56],'#f4ead0',16);curve([-5,2,-9,-28,-3,-52],'#ffffff',4);blob([-50,-50,-38,-88,2,-106,42,-88,54,-50,2,-60],radial(0,-80,62,lit(co,.35),co,lit(co,-.3)),K,5,.5);for(const [u,v,r] of [[-24,-72,9],[6,-90,8],[28,-70,10]])dot(u,v,r,lit(co,.7),null,0,r*.7);pop()}
const TILE=1500
const rockPic=i=>{const [k,y0,y1]=BAND[i],h=min(1500,y1-y0),[a,m,d]=ROCK[k];return layer('rock'+k,TILE,h,()=>{
 box(0,0,TILE,h,vert(0,h,a,m,d));const R=j=>rand(i*977+j)
 // big soft plates, seamless left to right
 for(let j=0;j<46;j++){const x=R(j)*TILE,y=R(j+50)*h,r=34+70*R(j+99);for(const o of [-TILE,0,TILE])chip(x+o,y,r,j%3?lit(m,.1+.14*R(j+7)):lit(d,.12),j*13+i,2.6)}
 if(k==='mud'){for(let j=0;j<15;j++){const x=R(j+200)*TILE,l=70+190*R(j+220),b=(R(j+230)-.5)*130;for(const [w,q] of [[17,K],[10,'#6a3c22'],[3,'#a06a3e']])curve([x,-6,x+b*.3,l*.4,x+b*.7,l*.7,x+b,l],q,w*(1-.4*R(j)));}
  for(let j=0;j<5;j++){const x=100+R(j+260)*1300,y=150+R(j+270)*260;push(x,y,R(j)*2);curve([-26,0,-9,-10,9,9,26,0],K,15);curve([-26,0,-9,-10,9,9,26,0],'#ff9a9a',8);dot(25,-1,2,K);pop()}
  for(const [x,y] of [[330,330],[1180,240]]){push(x,y,.4);poly([-18,-26,8,-26,10,2,32,8,32,24,-18,24],'#5d6b7c',K,4.4);pop()}}
 if(k==='rail'){for(let j=0;j<16;j++){const y=R(j+200)*h,x=R(j+210)*TILE;for(const o of [-TILE,0])pathL([x+o,y,x+o+260,y-60,x+o+520,y-66],lit(d,-.1)+'88',5)}for(let j=0;j<9;j++){const x=R(j+300)*TILE,y=60+R(j+310)*(h-120);gems(x,y,30,3,['#ffcf5a','#ffe08a'],-PI/2+R(j)*6,1.6,j,3.4)}}
 if(k==='bone'){for(let j=0;j<6;j++)pathL([0,h*(j+.5)/6,400,h*(j+.5)/6+16,900,h*(j+.5)/6-10,TILE,h*(j+.5)/6],lit(d,.1)+'77',7)
  for(const [x,y,s] of [[190,90,1],[1290,390,.8]]){push(x,y,0,s);for(const [w,q] of [[19,K],[10,CREAM]]){const P=[];for(let u=0;u<34;u++){const b=u*.38,z=5+u*1.5;P.push(z*cos(b),z*sin(b))}pathL(P,q,w)}pop()}
  push(760,420,.1);for(const [w,q] of [[24,K],[14,CREAM]]){curve([-180,0,-60,-20,60,-16,170,10],q,w);for(let j=0;j<7;j++)curve([-120+j*40,-14,-132+j*40,24,-112+j*40,56],q,w*.66)}pop()}
 if(k==='ice'){for(let j=0;j<12;j++){const x=R(j+200)*TILE,y=R(j+210)*h;poly([x,y,x+90,y-44,x+150,y+6,x+70,y+60],'#ffffff2e');pathL([x-40,y+50,x+30,y,x+120,y-70],'#ffffff66',4)}
  for(const [x,y,f] of [[240,110,1],[1180,350,-1]]){push(x,y,0,f*1.5,1.5);blob([-34,0,-8,-17,24,-10,34,0,24,10,-8,17],'#3f86b4',K+'99',3.4);poly([-30,0,-54,-17,-50,0,-54,17],'#3f86b4',K+'99',3.4);dot(20,-3,5,'#fff',K,2);pop()}}
 if(k==='gem')for(let j=0;j<20;j++){const x=R(j+200)*TILE,y=R(j+210)*h;gems(x,y,34+34*R(j),3+j%3,[['#ff7ad8','#ffb0ea'],['#5af0e0','#b0fff4'],['#ffd45a','#fff0b0']][j%3],-PI/2+(R(j+3)-.5)*5,1.5,j,3.6)}
 if(k==='glow'){for(let j=0;j<18;j++){const x=R(j+200)*TILE,y=R(j+210)*h;for(const o of [0])curve([x,y,x+60,y+34,x+130,y+10,x+200,y+46],'#a8ffd055',5);dot(x,y,6+8*R(j),'#b0ffdc')}for(let j=0;j<11;j++)shroom(R(j+300)*TILE,40+R(j+310)*(h-60),.34+.3*R(j),['#ff8ab8','#8ad8ff','#ffd06a'][j%3],j)}
 if(k==='ember')for(let j=0;j<15;j++){const x=R(j+200)*TILE,y=R(j+210)*h,P=[x,y,x+44,y+30,x+66,y+90,x+130,y+120];pathL(P,K,15);pathL(P,'#f0a030',8);pathL(P,'#fff0a8',3)}
 if(k==='deep'){for(let j=0;j<22;j++){const x=R(j+200)*TILE,y=R(j+210)*h;gems(x,y,50+50*R(j),3,['#3f5cb8','#5a8ae0'],-PI/2+(R(j+3)-.5)*6,1.3,j,4)}for(let j=0;j<8;j++){const x=R(j+400)*TILE,y=300+R(j+410)*1100;dot(x,y,46,null,'#5a68b866',8);dot(x,y,22,null,'#5a68b866',6)}}
 },.8)}
function strata(){const [x0,x1]=edgeX();for(let i=0;i<BAND.length;i++){const [k,y0,y1]=BAND[i];if(!seeY(y0-30,y1+30))continue;const v=rockPic(i),h=min(1500,y1-y0);for(let y=y0;y<y1;y+=h)for(let j=floor((x0-i*370)/TILE);j*TILE+i*370<x1;j++)c.drawImage(v,j*TILE+i*370,y,TILE+1,h+1)}
 for(let i=1;i<BAND.length;i++){const y=BAND[i][1];if(!seeY(y-40,y+40))continue;const P=[x0,y-64],Q=[];for(let x=floor(x0/60)*60;x<=x1+60;x+=60){const u=y+12*sin(x*.011+i*2)+7*sin(x*.031+i);P.push(x,u);Q.push(x,u)}P.push(x1+60,y-64);{const co=ROCK[BAND[i-1][0]][2],g=c.createLinearGradient(0,y-64,0,y-4);g.addColorStop(0,co+'00');g.addColorStop(1,co);poly(P,g)}pathL(Q,K,7);pathL(Q.map((v,j)=>j%2?v+7:v),lit(ROCK[BAND[i][0]][0],.25),5)}}
// ---------- chambers ----------
const inCave=(k,fn)=>{c.save();c.beginPath();halfCave(k,-1);halfCave(k,1);c.rect(-SW-4,FY[k]-PROF[k][0][1],2*SW+8,PROF[k][0][1]);c.clip();fn();c.restore()}
function cave(k){const q=pk(k);if(q<=0||!seeY(FY[k]-420,FY[k]+60))return;const y=FY[k],[a,m,d,b]=ROCK[k];c.save();if(q<1){c.beginPath();c.rect(-1800*q-60,y-460,3600*q+120,560);c.clip()}
 c.beginPath();halfCave(k,-1);halfCave(k,1);c.lineJoin='round';paint(null,K,15);paint(null,lit(a,.2),8)
 inCave(k,()=>{const g=c.createRadialGradient(0,y-120,60,0,y-120,1000);g.addColorStop(0,lit(b,.16));g.addColorStop(.5,b);g.addColorStop(1,lit(b,-.55));c.fillStyle=g;c.fillRect(-3600,y-430,7200,440);BACK[k]?.(y);box(-3600,y-16,7200,20,lit(d,-.1));box(-3600,y-16,7200,5,lit(m,.2))});c.restore()}
const post=(x,y,h,w=22,co=WD)=>{box(x-w/2,y-h,w,h,hor(x-w/2,w,lit(co,.18),co,lit(co,-.3)),K,4.4,3);line(x-w*.2,y-h+14,x-w*.2,y-16,lit(co,-.35),2.6)}
const beam=(x0,x1,y,w=22,co=WD)=>{box(x0,y-w/2,x1-x0,w,vert(y-w/2,w,lit(co,.25),co,lit(co,-.3)),K,4.4,3);for(let x=x0+16;x<x1;x+=90)dot(x,y,3.6,SK,K,2)}
let LOFF=null
const hangLamp=(x,y,l,col='#ffcf6a',s=1)=>{const off=LOFF&&LOFF(x,y);if(off)col='#4a4454';const a=.07*sin(T*1.5+x);push(x,y,a);line(0,0,0,l,K,4);push(0,l,0,s);poly([-17,8,17,8,9,-8,-9,-8],'#4a5668',K,4);dot(0,12,10,col,K,3.4);pop();pop();if(!off)lite(x-sin(a)*l,y+l+16,128*s,col,.62)}
const BACK={ // what stands at the back of every chamber: nothing here moves from its place
 mud(y){for(const s of [-1,1]){for(const x of [150,300,440]){post(s*x,y-10,200)}beam(Math.min(s*130,s*460),Math.max(s*130,s*460),y-206);for(let i=0;i<4;i++){const x=s*(200+i*60);curve([x,y-214,x+8,y-196+8*i,x-5,y-176+9*i],'#8a5a34',6)}}
  for(const [x,w] of [[-374,74],[226,66]]){box(x-w/2,y-120,w,8,WL,K,3.4);for(let i=0;i<3;i++){const u=x-w/2+14+i*21;box(u-7,y-142,14,22,['#d8584a','#5a9a8a','#e8b84a'][i],K,3,3)}}
  hangLamp(-226,y-204,34);hangLamp(372,y-204,34)},
 rail(y){for(const s of [-1,1])for(const x of [215,440]){const q=s*x;c.beginPath();c.moveTo(q-84,y-16);c.lineTo(q-84,y-120);c.arc(q,y-120,84,PI,TAU);c.lineTo(q+84,y-16);c.closePath();paint('#1c2838',K,5);for(let i=0;i<9;i++){const a=PI+i*PI/8;push(q+96*cos(a),y-120+96*sin(a),a+PI/2);box(-15,-12,30,24,i%2?'#8ea2c0':'#6f84a4',K,3.4,3);pop()}for(const e of [-1,1])for(let i=0;i<4;i++)box(q+e*96-12,y-112+i*25,24,24,i%2?'#8ea2c0':'#6f84a4',K,3.4,3)}
  hangLamp(-328,y-208,26,'#a8f0ff');hangLamp(328,y-208,26,'#a8f0ff')},
 bone(y){for(const s of [-1,1])for(let i=0;i<5;i++){const x=150+i*112,h=262+40*sin((i+.5)/5*PI);for(const [w,q] of [[35,K],[24,'#f6e6c2'],[7,'#ffffffaa']])curve([s*(x-40),y-h-40,s*(x+22),y-h*.72,s*(x+30),y-h*.34,s*(x+4),y-10],q,w,.6)}
  for(const s of [-1,1])for(let i=0;i<4;i++){const x=s*(205+i*112);dot(x,y-58,5,'#ffd070')}
  hangLamp(-300,y-318,70,'#ffdc8a',1.2);hangLamp(300,y-318,70,'#ffdc8a',1.2)},
 ice(y){for(const s of [-1,1]){for(let i=0;i<7;i++){const x=s*(140+i*62);icicles(Math.min(x,x+s*50),Math.max(x,x+s*50),y-PROF.ice.reduce((a,p)=>p[0]<abs(x)+30?p[1]:a,210)+(i%2?8:-6),54,i*9)}for(let i=0;i<4;i++)poly([s*(150+i*110),y-16,s*(190+i*110),y-120-30*(i%2),s*(240+i*110),y-16],'#7cc4e444',null)}
  hangLamp(-250,y-226,44,'#dffaff',1.1);hangLamp(260,y-226,44,'#dffaff',1.1)},
 gem(y){for(const s of [-1,1])for(let i=0;i<5;i++){const x=s*(165+i*98);gems(x,y-12,80+46*(i%2),4,[['#ff7ad8','#c85ae8'],['#4fe0d8','#8affee']][(i+(s>0?1:0))%2],-PI/2,1.1,i*7+s+2);lite(x,y-60,100,i%2?'#ff8ae0':'#6affee',.3)}
  for(const s of [-1,1])gems(s*350,y-322,62,5,['#ffd45a','#fff0b0','#ffb04a'],PI/2,1.5,4);lite(-350,y-280,150,'#ffe08a',.45);lite(350,y-280,150,'#ffe08a',.45)},
 glow(y){for(const s of [-1,1]){shroom(s*470,y-10,2.1,s>0?'#ff7ab0':'#5ac8ff',s+3,1);shroom(s*590,y-10,1.3,'#ffc85a',s+7,1);shroom(s*190,y-10,1.35,s>0?'#5ac8ff':'#ff7ab0',s+5,1);lite(s*470,y-190,190,s>0?'#ff8ac0':'#7ad8ff',.5);for(let i=0;i<7;i++){const x=s*(120+i*84);curve([x,y-360,x+6,y-310+10*(i%3),x-4,y-262+22*(i%3)],'#7affc8aa',4);dot(x-4,y-258+22*(i%3),6,'#d0ffec');lite(x-4,y-258+22*(i%3),34,'#8affd8',.6)}}},
 ember(y){for(const s of [-1,1]){for(const x of [180,420,660]){box(s*x-20,y-PROF.ember.reduce((a,p)=>p[0]<=x+20?p[1]:a,262)-30,40,460,hor(s*x-20,40,'#d8964a','#a8622c','#6a381c'),K,5);for(let i=0;i<5;i++)dot(s*x,y-50-i*62,5,GL,K,2.4)}
   dot(s*540,y-120,64,'#3a1a24',K,7);dot(s*540,y-120,50,radial(s*540,y-120,50,'#fff4b0','#ffb03a','#e0582a'),K,4);for(let i=-1;i<2;i++)line(s*540+i*22,y-166,s*540+i*22,y-74,K,7);lite(s*540,y-120,200,'#ffa03a',.55+.1*sin(T*5+s))}}}
// ---------- the shaft ----------
function shaft(){const y1=SHAFT,y0=max(0,cam.y-560/cam.z),y2=min(y1,cam.y+560/cam.z);if(y2<=y0)return
 for(const [k,a,b] of BAND){const u=max(a,y0),v=min(b,y2);if(v<=u)continue;const [,,d,bk]=ROCK[k];box(-SW,u,2*SW,v-u+1,hor(-SW,2*SW,lit(bk,-.4),lit(bk,.1),lit(bk,-.4)))}
 for(let y=floor(y0/118)*118+40;y<y2;y+=118){if(y>y1-20||y<12)continue;box(-SW+4,y,2*SW-8,13,vert(y,13,'#b87a44','#6a3e22'),K,3.6);for(const s of [-1,1])dot(s*(SW-14),y+6,3.4,SK,K,2)}
 for(const s of [-1,1]){let P=[];for(let y=y0;y<=y2+30;y+=30){const o=FLS.some(k=>k!=='top'&&has(k)&&y>FY[k]-PROF[k][0][1]&&y<FY[k]+4);if(o){if(P.length>3){pathL(P,K,12);pathL(P,'#ffffff44',3)}P=[];continue}P.push(s*(SW+3*sin(y*.07+s)),min(y,y1))}if(P.length>3){pathL(P,K,12);pathL(P,'#ffffff44',3)}}
 if(y1<cam.y+600/cam.z&&!HOLLOW){const P=[-SW,y1];for(let i=0;i<=8;i++)P.push(-SW+i*2*SW/8,y1-9*rand(i+3));P.push(SW,y1+22,-SW,y1+22);poly(P,ROCK[(BAND.find(b=>y1<b[2])||BAND[7])[0]][1],K,5)}}
const LDX=-58 // the ladder that everybody uses, one from top to bottom
function ladderAll(){const y0=max(-6,cam.y-560/cam.z),y2=min(SHAFT-4,cam.y+560/cam.z);if(y2<=y0||L<2)return;for(const u of [-13,13]){line(LDX+u,y0,LDX+u,y2,K,8);line(LDX+u,y0,LDX+u,y2,WL,3.6)}for(let y=ceil(y0/22)*22;y<y2;y+=22){line(LDX-13,y,LDX+13,y,K,6);line(LDX-13,y,LDX+13,y,WL,2.8)}}
function floorsFront(){ // the walkway over the shaft on every built floor: a wooden bridge with a hole for the lift
 for(const k of FLS){if(k==='top'||!has(k)||!seeY(FY[k]-30,FY[k]+60)||S?.lv.nobridge?.(k,T))continue;const y=FY[k],d=ROCK[k][2];box(-SW-18,y-6,2*SW+36,13,vert(y-6,13,WL,WD,WDN),K,4,3);for(let i=-3;i<4;i++)line(i*28,y-4,i*28,y+5,'#5a331888',2.6);for(const u of [-SW+6,SW-6])poly([u-10,y+8,u+10,y+8,u+(u<0?-10:10),y+30],SK,K,3.4)}}
// ---------- the lift and Squeaky, the bathtub on wheels ----------
function winchTop(x,y,a,s=1){push(x,y,a,s);dot(0,0,34,GK,K,5);dot(0,0,25,GD,K,3);for(let i=0;i<5;i++){const b=i*TAU/5;line(0,0,25*cos(b),25*sin(b),K,6)}dot(0,0,8,SV,K,3);pop()}
let SQ=0 // 0..1 how loud the wheel is
// (0,0) = top of the rail under the middle. o.a tilt, o.roll wheel angle, o.hide front
const TUBP=[-74,-62,-66,-34,-52,-14,52,-14,68,-36,80,-70]
function tub(x,y,o={},part=2){push(x,y,o.a??0,o.s??1)
 if(part!==1){blob([-78,-62,-58,-70,60,-76,84,-72,64,-62,-60,-54],'#b8ada0',K,4,.4)}
 if(part!==0){blob(TUBP,vert(-72,62,'#ffffff',TUB,'#d8cfc4'),K,5.4,.32);curve([-82,-62,-60,-57,56,-63,88,-76],K,16);curve([-82,-62,-60,-57,56,-63,88,-76],'#ffffff',8);
  poly([-60,-40,-38,-47,-29,-30,-52,-22],'#d8602e99');poly([30,-26,54,-44,60,-32,44,-18],'#d8602e88');curve([-20,-47,12,-50,34,-50],'#ffffff',5)
  curve([70,-68,76,-104,98,-104,98,-90],K,13);curve([70,-68,76,-104,98,-104,98,-90],GD,6.5);dot(75,-87,6,'#e8404a',K,2.6)
  for(const u of [-40,42]){push(u,-10);poly([-9,-8,9,-8,5,8,-5,8],GD,K,3.4);pop()}
  for(const [i,u] of [[0,-40],[1,42]]){const sq=i===0?SQ:0;push(u+(sq?1.6*sin(T*61):0),-4,(o.roll??0)+i);dot(0,0,19,SK,K,5);dot(0,0,11.5,'#c8702e',K,3);for(let j=0;j<4;j++)line(0,0,15*cos(j*PI/2),15*sin(j*PI/2),K,4);pop()}}
 pop()}
// the squeal: jagged rings that leave the bad wheel. Crystal and glass can't stand it
function squeal(x,y,k,R=260,n=4){if(k<=0)return;for(let i=0;i<n;i++){const q=(T*1.7+i/n)%1,r=30+R*q,P=[];for(let j=0;j<=44;j++){const a=j*TAU/44,z=r+(j%2?9:-9)*(1+q);P.push(x+z*cos(a),y+z*sin(a))}push();alpha(k*(1-q)**1.2);pathL(P,K,10*(1-q)+4);pathL(P,i%2?'#fff27a':'#ff8ad0',6*(1-q)+2);pop()}}
function cage(x,y,o={}){push(x,y,o.a??0);line(-50,-150,0,-196,K,7);line(50,-150,0,-196,K,7);line(-50,-150,0,-196,GD,3);line(50,-150,0,-196,GD,3);box(-62,-156,124,15,vert(-156,15,GL,GK),K,4.4,4);for(const u of [-54,54]){line(u,-142,u,0,K,11);line(u,-142,u,0,GD,5)}box(-66,-4,132,16,vert(-4,16,WL,WDN),K,4.6,4);hangLamp(0,-142,10,'#ffe08a',.6);pop()}
const rope=(x,y0,y1)=>{line(x,y0,x,y1,K,7);line(x,y0,x,y1,'#e8d2a0',3);for(let y=ceil(y0/16)*16;y<y1;y+=16)line(x-2,y,x+2,y+5,'#a8804a',2)}
// ---------- morning over the grass ----------
const skyPic=()=>layer('sky',960,540,()=>{box(0,0,960,540,vert(0,430,'#6fc8c8','#a8dcc8','#ffe6b0','#ffbf8a'));glow(690,330,300,'#fff6d0',.9,190);dot(690,330,44,'#fffbe6')
 poly([0,400,120,372,150,300,186,290,420,292,452,304,490,374,640,398,960,404,960,540,0,540],'#7fa8b0');poly([0,420,200,400,420,414,700,396,960,420,960,540,0,540],'#9cbc98')
 for(const [x,y,s] of [[90,404,.7],[560,392,.55],[880,412,.8]]){push(x,y,0,s);line(0,10,0,-50,'#5a7a6a',9);line(0,-34,-24,-62,'#5a7a6a',6);line(0,-34,26,-60,'#5a7a6a',6);dot(-4,-70,64,'#5a8a70',null,0,15);dot(24,-80,40,'#6a9a7a',null,0,11);pop()}})
function surface(){if(cam.y-540/cam.z>30)return;const px=.1*cam.x;c.drawImage(skyPic(),-40-px*.4,min(0,60-.25*(cam.y+150)),2000,1125);for(let i=0;i<5;i++){const x=((i*520+T*7-cam.x*.2)%2500+2500)%2500-260,y=110+i*67%230;push(x,y,0,1+.3*(i%3));alpha(.9);blob([-80,10,-50,-18,-12,-14,14,-36,54,-22,90,8],'#fffaf0',null);pop()}}
// the hollow under the last floor: nobody dug it
let HOLLOW=0
function abyss(k=1){if(!HOLLOW||!seeY(3440,5300))return;const P=[-240,3486,-620,3530,-1180,3680,-1650,3960,-1800,4400,-1700,4900,-900,5240,0,5300,900,5240,1700,4900,1800,4400,1650,3960,1180,3680,620,3530,240,3486,0,3478];blob(P,radial(0,4050,1700,'#3a3a86','#1b1c4c','#0a0a22'),K,16,.4);for(let i=0;i<15;i++){const a=PI+(i+.5)*PI/15,x=1640*cos(a),y=4300+770*sin(a);if(abs(x)<230)continue;gems(x,y,120+70*rand(i),4,[['#3f6ad0','#7ab0ff'],['#57e6f2','#b0f6ff'],['#8a5ad8','#c8a0ff']][i%3],a+PI,1.2,i,6);if(i%3===1)lite(x,y+50,200,'#57e6f2',.35)}}
function grass(){if(!seeY(-120,60))return;const [x0,x1]=edgeX();for(const [u,v] of [[x0,-SW-4],[SW+4,x1]]){poly([u,-4,v,-4,v,24,u,24],'#77b45a');line(u,24,v,24,'#4f8a42',6)}const P=[x0,16];for(let x=floor(x0/40)*40;x<=x1+40;x+=40)P.push(x,-10+4*sin(x*.02)),P.push(x+20,18+6*sin(x*.05));P.push(x1+40,-30,x0,-30);for(let x=floor(x0/34)*34;x<x1;x+=34){if(abs(x)<SW+10)continue;const h=12+10*rand(abs(x)|0);poly([x-7,0,x-2,-h,x+2,-4,x+6,-h*.8,x+10,0],'#8cc86a',K,2.6)}line(x0,0,-SW-6,0,K,5);line(SW+6,0,x1,0,K,5)}
function headframe(){if(!seeY(-320,20))return;for(const s of [-1,1]){push(s*96,0,-s*.2);post(0,0,262,20);pop()}beam(-82,82,-96,18);beam(-62,62,-204,18);for(const s of [-1,1]){line(s*80,-92,-s*52,-200,K,12);line(s*80,-92,-s*52,-200,WD,6)}box(-52,-264,104,14,WD,K,4.4,3);winchTop(0,-238,-LIFTY*.03,.82);
 push(-214,0,-.05);post(0,0,86,13);poly([-76,-132,70,-138,92,-112,72,-84,-74,-80],WL,K,5);label('MINE',-8,-108,48,'#7a3a1c',null,0,'center',F1);pop()
 push(206,0);box(-46,-58,92,58,vert(-58,58,'#e88a5a','#b85a38'),K,5,3);poly([-60,-54,-46,-92,48,-92,60,-54],'#4f9a94',K,5);box(-14,-40,28,40,'#5a3020',K,4,3);dot(8,-20,3,GD);pop()}
function darkness(d,L0){if(d<=.01)return
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(8,6,26,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));if(X<-R||X>480+R||Y<-R||Y>270+R)continue;const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.5,`rgba(0,0,0,${(a??1)*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'}
let DK=null
