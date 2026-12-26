// ===================== The sea =====================
const W=1920,H=1080,{ceil}=Math
let cam={x:0,y:0,z:1},SCR=0,FLOOR=620,pal='reef',DEEP=30 // SCR: how far the boat has travelled, FLOOR: height of the seabed, DEEP: metres
// Stored still pictures. Only the ones in use are kept: past 128 MB the picture not drawn for the longest time is given back
// (it is drawn again, the same, when a later level needs it). Without this a full export filled the memory of the graphics card.
const LAYER={},USED={};let DRAWN=0,HELD=0
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=128*1048576)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=128*1048576||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// s water from top to bottom · m three far ridges · g seabed · d what grows there · a accents · ray sunlight · low glow from below
const SEA={
 reef:{s:['#d8fff0','#5fdcdc','#2299c0','#12608f'],m:['#46b2cc','#2f8fb4','#21709a'],g:['#fbe6ac','#dcae70','#8a6a5a'],d:'coral',a:['#ff7a8a','#ff9a3a','#c95ad0','#ffd24a'],ray:.75},
 lagoon:{s:['#f6f4b4','#9adca4','#3fa294','#1f6070'],m:['#76bc9e','#4c958e','#327074'],g:['#ecd896','#bd9a5e','#6a5a48'],d:'urn',a:['#e8824a','#f2c46a','#5ab08a','#e85a6a'],ray:.7},
 blue:{s:['#9fe0ff','#3796e6','#1b5cb8','#112f78'],m:['#2f78c4','#2460a4','#1a4480'],g:['#7aa0c4','#4c6c98','#27406a'],d:'rock',a:['#4affd0','#ffd24a','#8ad0ff','#ff8a6a'],ray:.5},
 rust:{s:['#ffe2a8','#f0905a','#a84e5a','#4c2a50'],m:['#c06a5c','#8c4a5a','#5e324e'],g:['#d8985e','#965a40','#4e2e34'],d:'wreck',a:['#d9682e','#8a93a8','#ffb04a','#6ab0a0'],ray:.35},
 kelp:{s:['#f8faa8','#98cc50','#46904c','#1c4a3c'],m:['#74a44c','#4a8242','#2f5e3a'],g:['#a4a44e','#666e3a','#343f2c'],d:'kelp',a:['#b8d84a','#6aa83a','#e8c24a','#ff9a5a'],ray:.8},
 ruins:{s:['#b8f6e6','#46b0a6','#22707c','#123c50'],m:['#4a9c9c','#30747e','#205260'],g:['#d4caa6','#928a74','#4c4c50'],d:'column',a:['#f2ead0','#e85a4a','#4ab0d0','#ffd24a'],ray:.4},
 night:{s:['#1a2c74','#0f1b50','#0a1236','#060a24'],m:['#22347a','#182660','#101a44'],g:['#44509a','#2c3570','#161c40'],d:'rock',a:['#6ff0ff','#b88aff','#4a6ae0','#ff8ad0'],ray:0,star:1},
 glow:{s:['#12626a','#0c4048','#082a34','#051620'],m:['#17666c','#104a54','#0a323e'],g:['#3a7a76','#22504e','#0f2a2e'],d:'shroom',a:['#ffe27a','#8dff9a','#ffb04a','#6ff0ff'],ray:0,star:1},
 ice:{s:['#ffffff','#b8ecf8','#66b8e2','#2c78b4'],m:['#8accea','#62aad4','#4486b4'],g:['#f2fbff','#b0d4e8','#648fb6'],d:'crystal',a:['#e8fbff','#9fe0fa','#c9b8ff','#ffd9ec'],ray:.7},
 jelly:{s:['#ffa8d4','#c052d0','#62289a','#280f52'],m:['#a043b4','#74309a','#4c2074'],g:['#c06ab0','#7a3c88','#3c1e56'],d:'shroom',a:['#ff8ae0','#ffd24a','#6ff0ff','#b88aff'],ray:.25,star:1},
 mud:{s:['#efe49a','#a8a254','#626238','#2e3226'],m:['#8e8a4c','#6a6a3e','#474a30'],g:['#c2b06a','#7e7444','#3e3c2a'],d:'anchor',a:['#d9b04a','#8a93a8','#c9682e','#5a8a5a'],ray:.4},
 grave:{s:['#ffbe84','#cc4e4c','#701f46','#2c1030'],m:['#a04452','#742f4c','#4c1f3e'],g:['#a8685e','#6e404a','#38222e'],d:'vent',a:['#ff7a2a','#ffd24a','#8a93a8','#e8463a'],ray:.1,low:'#ff5a1e'},
 hadal:{s:['#16263a','#0c1826','#070f1a','#03070e'],m:['#1c3046','#132234','#0b1624'],g:['#3e5268','#26364a','#101a28'],d:'bone',a:['#cfe0e8','#8fb0c0','#5a7a90','#e8f4f8'],ray:0},
 dread:{s:['#1a0f38','#30124a','#561440','#1c0a20'],m:['#3a1c50','#2a143e','#1a0c2a'],g:['#5e4668','#3a2a48','#1a1226'],d:'bone',a:['#d8c8e0','#a08ab0','#ff5a7a','#8dffe0'],ray:0,low:'#e0205a',star:.7},
 dawn:{s:['#fff8d0','#a8f0dc','#46c0d4','#2484b4'],m:['#6accd4','#46aac4','#3088ae'],g:['#fff0c0','#e8bc80','#9a7660'],d:'coral',a:['#ff7a8a','#ffb03a','#d86ae0','#7ae0a0'],ray:.9}
}
const lit=(co,k)=>{const n=parseInt(co.slice(1),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
// one thing on the seabed. (0,0) = where it stands, h = height, flat: silhouette colour
function grow(d,sd,h,a,flat){
 const R=i=>rand(sd*7+i),A=i=>flat||a[floor(R(i)*a.length)],ink=flat?null:K,lw=3
 if(d==='coral'){const k=floor(R(1)*4)
  if(k===0){const co=A(2),br=(x,y,an,l,w,n)=>{const u=x+cos(an)*l,v=y+sin(an)*l;if(!flat)line(x,y,u,v,K,w+5);TODO.push([x,y,u,v,w,co]);if(n>0)for(const s of [-1,1])br(u,v,an+s*(.35+.25*R(n+s+4)),l*.74,w*.72,n-1);else TODO.push([u,v,u,v,w*1.35,co])};TODO=[];br(0,6,-PI/2+.2*(R(3)-.5),h*.36,h*.1,3);for(const [x,y,u,v,w,q] of TODO)line(x,y,u,v+.1,q,w);if(!flat)for(const [x,y,u,v,w] of TODO)line(x-w*.18,y,u-w*.18,v+.1,'#ffffff33',w*.3)}
  else if(k===1){for(let i=0;i<5;i++){const x=(i-2)*h*.15,l=h*(.5+.5*R(i+5)),w=h*.12,co=A(9);box(x-w/2,-l,w,l+6,flat||hor(x-w/2,w,lit(co,.25),co,lit(co,-.35)),ink,lw,w*.4);dot(x,-l+3,w*.42,flat||lit(co,-.55),ink,2,w*.2)}}
  else if(k===2){const co=A(2),r=h*.42;c.beginPath();c.arc(0,-r*.5,r,PI*.92,TAU+.08*PI);c.closePath();paint(flat||radial(0,-r*.6,r*1.1,lit(co,.35),co,lit(co,-.4)),ink,lw);if(!flat)for(let i=0;i<7;i++)curve([-r*.8+i*r*.26,-r*.3,-r*.7+i*r*.24,-r*.8,-r*.4+i*r*.14,-r*1.3],lit(co,-.35)+'99',3)}
  else{const co=A(2);for(let i=-3;i<=3;i++){const q=i*.24;poly([0,4,sin(q-.1)*h,-cos(q-.1)*h,sin(q+.1)*h,-cos(q+.1)*h],flat||(i%2?co:lit(co,.2)),ink,lw)}if(!flat)for(const r of [.5,.75]){c.beginPath();c.arc(0,0,h*r,-PI/2-.8,-PI/2+.8);paint(null,lit(co,-.3)+'88',3)}}}
 else if(d==='urn'){if(R(1)<.5){const co=A(2),r=h*.3;push(0,-r*.7,(R(3)-.5)*1.6);blob([-r*.45,-r*1.5,-r*.4,-r*.9,-r,-r*.1,-r*.5,r*.9,r*.5,r*.9,r,-r*.1,r*.4,-r*.9,r*.45,-r*1.5],flat||hor(-r,2*r,lit(co,.3),co,lit(co,-.45)),ink,lw);if(!flat){for(const y of [-.35,.25])curve([-r*.92,r*y,0,r*(y+.16),r*.92,r*y],'#fff3d088',4);for(const s of [-1,1])curve([s*r*.42,-r*1.2,s*r*1.02,-r*1.05,s*r*.86,-r*.42],K,7),curve([s*r*.42,-r*1.2,s*r*1.02,-r*1.05,s*r*.86,-r*.42],co,3)}pop()}else grow('rock',sd,h*.6,a,flat)}
 else if(d==='rock'){const w=h*(.9+.7*R(1)),co=flat||'#7a86b0';poly([-w/2,8,-w*.42,-h*.5,-w*.16,-h*(.8+.2*R(2)),w*.12,-h,w*.36,-h*.62,w/2,8],flat||grad(-w/2,-h,w,h,lit(a[2],.15),lit(a[2],-.4),lit(a[2],-.7)),ink,lw);if(!flat)poly([-w*.42,-h*.5,-w*.16,-h*.85,-w*.05,-h*.5,-w*.2,8,-w/2,8],'#ffffff22')}
 else if(d==='wreck'){if(R(1)<.55){const w=h*2.1;poly([-w/2,8,-w*.56,-h*.62,-w*.2,-h*.5,w*.44,-h*.86,w*.38,8],flat||vert(-h,h,'#a8603e','#6a3a34','#3a2028'),ink,lw+1);if(!flat){for(let i=0;i<4;i++)dot(-w*.32+i*w*.2,-h*.3-i*h*.05,h*.06,'#2a1420',K,3);line(-w*.5,-h*.2,w*.4,-h*.34,'#e8d0a055',5);line(-w*.1,-h*.55,-w*.02,-h*1.3,K,9);line(-w*.1,-h*.55,-w*.02,-h*1.3,'#8a5a3a',4)}}else{for(let i=0;i<5;i++){const x=(i-2)*h*.3;for(const [q,l] of flat?[[flat,h*.08]]:[[K,h*.12],['#8a5a3a',h*.07]])curve([x,8,x-h*.16,-h*.5,x+h*.1,-h*(1-.1*abs(i-2))],q,l)}for(const [q,l] of flat?[[flat,h*.08]]:[[K,h*.13],['#6a4230',h*.08]])line(-h*.7,0,h*.72,-4,q,l)}}
 else if(d==='kelp'){for(let i=0;i<3;i++){const x=(i-1)*h*.09,l=h*(.7+.3*R(i)),co=A(i+4),p=[];for(let j=0;j<=7;j++)p.push(x+sin(j*1.1+R(i)*6)*h*.035*(j/3),-l*j/7);if(!flat)curve(p,K,13);curve(p,co,8);for(let j=1;j<14;j++){const u=j/14*(p.length/2-1),q=floor(u),X=mix(p[q*2],p[min(p.length-2,q*2+2)],u-q),Y=mix(p[q*2+1],p[min(p.length-1,q*2+3)],u-q),s=j%2?1:-1;blob([X,Y,X+s*26,Y-16,X+s*48,Y-8,X+s*24,Y+5],co,ink,2.2,.4)}}}
 else if(d==='column'){const w=h*.2,k=R(1);if(k<.6){const l=k<.3?h:h*.6;box(-w/2,-l,w,l+6,flat||hor(-w/2,w,'#fffbe8','#d9ceb0','#8a8272'),ink,lw);if(!flat)for(let i=1;i<4;i++)line(-w/2+i*w/4,-l+6,-w/2+i*w/4,0,'#6a625588',3);box(-w*.8,-12,w*1.6,18,flat||'#d9ceb0',ink,lw,3);if(k<.3)box(-w*.8,-l-14,w*1.6,18,flat||'#f2ead0',ink,lw,3);else if(!flat)poly([-w/2,-l,-w*.2,-l-16,w*.1,-l+2,w*.3,-l-10,w/2,-l],'#d9ceb0',K,lw)}else{for(const s of [-1,1])box(s*h*.36-w/2,-h*.8,w,h*.8+6,flat||hor(s*h*.36-w/2,w,'#fffbe8','#d9ceb0','#8a8272'),ink,lw);box(-h*.52,-h*.92,h*1.04,h*.13,flat||'#f2ead0',ink,lw);poly([-h*.56,-h*.92,0,-h*1.18,h*.56,-h*.92],flat||'#e4dabc',ink,lw)}}
 else if(d==='shroom'){for(let i=0;i<3;i++){const x=(i-1)*h*.3,l=h*(.45+.55*R(i)),co=A(i+3),p=[x,6,x+h*.05,-l*.5,x-h*.02,-l];if(!flat)curve(p,K,13);curve(p,flat||lit(co,-.45),7);c.beginPath();c.ellipse(x-h*.02,-l,h*.17,h*.13,0,PI,TAU);c.closePath();paint(flat||vert(-l-h*.13,h*.15,lit(co,.4),co),ink,lw);if(!flat)lite(x-h*.02,-l,h*.4,co,.7)}}
 else if(d==='crystal'){for(let i=0;i<4;i++){const q=(i-1.5)*.3+.1*(R(i)-.5),l=h*(.55+.45*R(i+3)),w=h*.13;push((i-1.5)*h*.13,6,q);poly([-w/2,0,-w/2,-l*.82,0,-l,w/2,-l*.82,w/2,0],flat||grad(-w/2,-l,w,l,'#ffffff','#a8e4fa','#5a9cd0'),ink,lw);if(!flat)poly([-w*.3,-8,-w*.3,-l*.8,-w*.02,-l*.9,-w*.02,-8],'#ffffff77');pop()}}
 else if(d==='anchor'){if(R(1)<.45){push(0,0,.3+.4*R(2),h/200);for(const [q,l] of flat?[[flat,20]]:[[K,32],['#8a93a8',20]]){line(0,-20,0,-170,q,l);line(-50,-140,50,-140,q,l*.8);curve([-80,-60,-50,0,0,10,50,0,80,-60],q,l)}dot(0,-186,18,null,flat||K,flat?10:14);if(!flat)dot(0,-186,18,null,'#8a93a8',7);pop()}else if(R(1)<.7){box(-h*.4,-h*.44,h*.8,h*.5,flat||hor(-h*.4,h*.8,'#c97a4a','#8a4a34','#4a2a2c'),ink,lw,h*.1);if(!flat)for(const x of [-.2,.2])box(h*x-5,-h*.44,10,h*.5,'#5a3a34',K,2)}else grow('rock',sd,h*.5,['#a89a5a','#a89a5a','#a89a5a'],flat)}
 else if(d==='vent'){const w=h*.34;poly([-w,8,-w*.5,-h*.7,-w*.34,-h,w*.3,-h*.96,w*.5,-h*.6,w,8],flat||hor(-w,2*w,'#8a5a5e','#5a3644','#2c1a28'),ink,lw);if(!flat){curve([-w*.1,-h*.95,0,-h*.5,-w*.2,0],'#ff7a1e',6);curve([-w*.1,-h*.95,0,-h*.5,-w*.2,0],'#ffd24a',2.4);lite(0,-h,h*.45,'#ff7a1e',.8)}}
 else if(d==='bone'){if(R(1)<.6){for(let i=0;i<4;i++){const x=(i-1.5)*h*.3;for(const [q,l] of flat?[[flat,h*.07]]:[[K,h*.12],['#e8dcc8',h*.075]])curve([x,8,x-h*.2,-h*.45,x+h*.14,-h*(1-.08*i)],q,l)}}else{push(0,-h*.2);dot(0,0,h*.26,flat||radial(0,0,h*.27,'#fff8e8','#d9cbb4','#8a7a78'),ink,lw,h*.21);if(!flat){dot(-h*.1,0,h*.06,'#2a1a2a');dot(h*.09,0,h*.06,'#2a1a2a')}box(-h*.13,h*.12,h*.26,h*.1,flat||'#d9cbb4',ink,lw,4);pop()}}
}
let TODO=[]
const TW0=2600
const ridge=(p,k)=>layer('rg'+p+k,TW0,620,()=>{const S=SEA[p],co=S.m[k],n=[7,9,11][k],base=[250,190,130][k];
 const yy=x=>620-base-[70,54,40][k]*(sin(x/TW0*TAU*2+k*2)+.5*sin(x/TW0*TAU*5+k));for(let i=0;i<n;i++){const x=(i+.3+.5*rand(i+k*9))*TW0/n,h=[230,200,160][k]*(.6+.7*rand(i*3+k));for(const o of [0,-TW0,TW0])if(x+o>-400&&x+o<TW0+400){push(x+o,yy(x)+12,.06*(rand(i)-.5),rand(i*5)<.5?-1:1,1);grow(S.d,i*3+k*31,h,S.a,co);pop()}}
 const P=[0,620];for(let x=0;x<=TW0;x+=40)P.push(x,yy(x));P.push(TW0,620);poly(P,vert(620-base-90,base+90,lit(co,.12),co))})
const bedPic=p=>layer('bed'+p,TW0,760,()=>{const S=SEA[p],yy=x=>470-20*sin(x/TW0*TAU*3)-9*sin(x/TW0*TAU*7+1),n=15
 for(let i=0;i<n;i++){const x=(i+.2+.6*rand(i*3))*TW0/n,h=(S.d==='kelp'?380:S.d==='column'?250:130)*(.6+.7*rand(i*7));for(const o of [0,-TW0,TW0])if(x+o>-350&&x+o<TW0+350){push(x+o,yy(x)+10,0,rand(i*5)<.5?-1:1,1);grow(S.d,i*11+5,h,S.a);pop()}}
 const P=[-10,760];for(let x=-10;x<=TW0+10;x+=20)P.push(x,yy(x));P.push(TW0+10,760);poly(P,vert(440,320,...S.g),K,5);const Q=[];for(let x=-10;x<=TW0+10;x+=20)Q.push(x,yy(x)+9);curve(Q,'#ffffff44',5)
 for(let i=0;i<70;i++){const x=rand(i*3)*TW0,y=yy(x)+20+200*rand(i*7),r=4+15*rand(i*11);blob([x-r,y,x-r*.4,y-r*.6,x+r*.7,y-r*.5,x+r,y+r*.2,x,y+r*.5],i%3?lit(S.g[1],-.18):lit(S.g[0],.1),i%2?K+'66':null,2)}
 for(let i=0;i<26;i++){const x=rand(i*5+2)*TW0,y=yy(x)+30+90*rand(i*9);curve([x-40,y,x,y-6,x+40,y+1],'#ffffff22',4)}})
const tileX=(sc,w)=>-(((sc%w)+w)%w)
function haze(y,h,col,a){box(0,y,1920,h,(()=>{const g=c.createLinearGradient(0,y,0,y+h),k=round(a*255).toString(16).padStart(2,'0');g.addColorStop(0,col+'00');g.addColorStop(1,col+k);return g})())}
function fish(x,y,s,co,d=1,ph=0){push(x,y,0,s*d,s);const w=.35*sin(T*11+ph);poly([-13,0,-24,-8+8*w,-21,0+4*w,-24,8+8*w],lit(co,-.2),K,1.8);blob([-15,0,-6,-9,8,-7,16,0,8,7,-6,9],co,K,2,.5);dot(8,-2,2.4,'#fff',K,1);dot(8.6,-2,1.1,K);line(-1,-6,-1,6,'#ffffff66',2);pop()}
function bubbles(x,y,n,o={}){const h=o.h??260,w=o.w??30,sp=o.sp??.45,r=o.r??7,a=o.a??1;for(let i=0;i<n;i++){const e=(T*sp*(.7+.6*rand(i*3))+rand(i*7+floor(x)))%1,X=x+(rand(i+floor(x))-.5)*w+10*sin(e*12+i)-(o.drift??50)*e*e;bub(X,y-h*e,r*(.4+.9*rand(i*5))*(.5+.6*e),a*(1-E(.75,1,e)))}}
function bub(x,y,r,a=1){if(a<=.02||r<.6)return;dot(x,y,r,'#e8fbff'+(a>.6?'44':'22'),r>4?'#dff8ff':'#dff8ffcc',max(1.1,r*.16));if(r>3)dot(x-r*.35,y-r*.38,r*.24,'#ffffff')}
function water(p,o={}){ // everything behind the boat
 pal=p;const S=SEA[p],z=cam.z,dy=clamp(-(cam.y)*.12,-90,90)
 c.drawImage(layer('sea'+p,64,1080,()=>{const g=c.createLinearGradient(0,0,0,1080);S.s.forEach((q,i)=>g.addColorStop([0,.3,.66,1][i],q));box(0,0,64,1080,g)}),0,0,W,H)
 const ray=o.ray??S.ray;if(ray>0){adding(()=>{for(let i=0;i<8;i++){const x=((i*290-SCR*.05-cam.x*.05)%2320+2320)%2320-200,q=.5+.5*sin(T*.5+i*1.7),w=60+60*rand(i);alpha(ray*(.08+.13*q));poly([x,-20,x+w,-20,x+w*2.3-240,980,x-w*.6-240,980],vert(0,960,S.s[0],S.s[0]+'00'))}});lite(960-cam.x*.03,-160+dy,900,S.s[0],.45*ray)}
 if(S.star)for(let i=0;i<70;i++){const x=((rand(i*3)*2100-SCR*(.03+.05*rand(i))-cam.x*.08)%2100+2100)%2100-90,y=rand(i*7)*1000+dy+12*sin(T*.6+i),q=.4+.6*sin(T*1.6+i*2);if(q>0)lite(x,y,7+16*rand(i*5),S.a[i%4],q*.8*S.star)}
 const hz=540+(min(FLOOR,1200)-cam.y)*z
 for(let k=0;k<3;k++){const f=[.09,.17,.3][k],s=(.82+.2*z)*(1+k*.06),w=TW0*s,y=mix(960+dy*.6,hz+60,o.open?0:.35+.2*k)+(o.open?[60,110,170][k]:0),im=ridge(p,k),sc=(SCR*f+cam.x*f*z)*1;let x=tileX(sc,w);for(;x<W;x+=w)c.drawImage(im,x,y-620*s,w,620*s);box(0,y-1,W,max(0,H-y+2),S.m[k]);haze(y-300*s,300*s,S.s[2],.34)
  if(k===1)for(let g=0;g<3;g++){const co=S.a[(g+1)%4],bx=((g*900+400-SCR*.12+T*(g%2?26:-18)-cam.x*.2)%2700+2700)%2700-380,by=250+g*170+dy;if(!(o.nofish||['hadal','dread','night'].includes(p)))for(let i=0;i<9;i++)fish(bx+(i%3)*54+30*(rand(i)-.5)+(i*17),by+(i%4)*30+10*sin(T*1.6+i),.62+.2*rand(i),co,g%2?1:-1,i)}}
 if(S.low)haze(560,520,S.low,.4+.08*sin(T*2))
}
function seabed(p){if(FLOOR>2000)return;const im=bedPic(p),x0=cam.x-960/cam.z,x1=cam.x+960/cam.z;let x=tileX(SCR,TW0)+floor(x0/TW0)*TW0;for(;x<x1;x+=TW0)if(x+TW0>x0)c.drawImage(im,x,FLOOR-470,TW0,760);box(x0-10,FLOOR+288,x1-x0+20,1600,SEA[p].g[2])}
// long live kelp in front of and behind the boat
function kelpForest(front,n=9,co=['#5f9a3a','#3f7a34']){const sp=front?1.35:.72;for(let i=0;i<n;i++){const w=3400,x=((i*w/n+190*rand(i*3)-SCR*sp)%w+w)%w-1700+(front?0:80)+cam.x*(1-(front?1.35:.72))*.5,h=1500,q=front?1.3:.9,p=[];for(let j=0;j<=10;j++)p.push(x+sin(T*.9-j*.55+i)*j*7*q,FLOOR+30-h*j/10);curve(p,K,17*q);curve(p,co[front?1:0],11*q);for(let j=1;j<22;j++){const u=j/22*10,a=min(9,floor(u)),X=mix(p[a*2],p[a*2+2],u-a),Y=mix(p[a*2+1],p[a*2+3],u-a),s=j%2?1:-1,f=8*sin(T*1.4-j*.5+i);blob([X,Y,X+s*38*q,Y-22+f,X+s*74*q,Y-6+f,X+s*36*q,Y+9+f*.4],co[(j+i)%2],K,2.6,.4)}}}
function jellyfish(x,y,s,co,ph=0){const q=.5+.5*sin(T*2.4+ph);push(x,y-14*q*s,.1*sin(T+ph),s);lite(0,-10,120,co,.7);for(let i=0;i<5;i++)curve([-28+i*14,6,-30+i*15+10*sin(T*2+i+ph),50,-26+i*13-10*sin(T*2+i+ph),100+10*i%3],lit(co,.3)+'cc',5);c.beginPath();c.ellipse(0,0,46-7*q,38+9*q,0,PI,TAU);c.quadraticCurveTo(30,14,20,4);c.quadraticCurveTo(8,14,0,4);c.quadraticCurveTo(-8,14,-20,4);c.quadraticCurveTo(-30,14,-46+7*q,0);c.closePath();paint(vert(-46,60,lit(co,.55),co)+'',K,3.4);for(let i=0;i<3;i++)dot(-20+i*20,-20-8*(i%2),5,'#ffffff99');pop()}
function weather(o={}){ // marine snow and near bubbles, in screen space
 const n=o.snow??60,S=SEA[pal];for(let i=0;i<n;i++){const z=.5+rand(i*3),x=((rand(i*7)*2200-SCR*(.4+.7*z)*cam.z-cam.x*z*.4)%2200+2200)%2200-140,y=((rand(i*11)*1250+T*14*z-cam.y*z*.3)%1250+1250)%1250-80;dot(x,y,1.3+1.8*z,'#ffffff'+(z>1?'88':'55'))}
 if(o.fore!==0){const S=SEA[pal],im=ridge(pal,2),w=TW0*2.2,x=tileX(SCR*1.7*cam.z,w*1.9);if(o.fore)c.save(),alpha(.9),c.drawImage(im,x,820,w,1000),c.restore()}
}
// underwater blast: flash, rolling bubbles, torn scraps
const splashBub=(t0,x,y,s=1,n=16)=>{const q=T-t0;if(q<0||q>1.5)return;for(let i=0;i<n;i++){const a=rand(i+t0)*TAU,d=(40+130*rand(i*3+t0))*s*(1-exp(-4*q));bub(x+cos(a)*d,y+sin(a)*d*.7-110*q-90*q*q,(4+11*rand(i*7))*s,1-E(.7,1.5,q))}}
