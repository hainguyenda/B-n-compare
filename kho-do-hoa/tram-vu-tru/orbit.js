// ===================== High orbit: no ground anywhere, only the Earth turning far below =====================
const W=1920,H=1080,{ceil}=Math
let L=1,cam={x:0,y:0,z:1},pal='dawn',EUP=0 // EUP: how far the Earth has come up (a fall towards it)
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
const lit=(co,k)=>{const n=parseInt(co.slice(1,7),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
// Stored still pictures: only the ones in use are kept. Past 120 MB the picture not drawn for the longest time is given back.
const LAYER={},USED={};let DRAWN=0,HELD=0;const HOLDMAX=120*1048576
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=HOLDMAX)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=HOLDMAX||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// s sky · n nebula · o ocean light>dark · g land · k cloud · r air rim · sun [x,y,r,colour] · night: city lights
const VAL={
 dawn:{s:['#120c3c','#3a1f74','#a8487e'],n:['#ff8a6a','#7a4aff'],o:['#3f8fe0','#2458b0','#142c74'],g:['#5fae7a','#3a7a6a'],k:'#ffe3d6',r:'#ffb08a',sun:[1560,250,62,'#fff0c8']},
 day:{s:['#0a1a52','#1b4a9a','#3f8fd0'],n:['#5ad0ff','#7a7aff'],o:['#4ab8f4','#2a7fd8','#1a4aa0'],g:['#7fce6a','#4a9a5a'],k:'#ffffff',r:'#a8ecff',sun:[330,200,58,'#fffbe0']},
 dusk:{s:['#1c0f3a','#6a2a6a','#ff7a4a'],n:['#ffb04a','#ff4a8a'],o:['#7a6ad0','#4a3a98','#241c5a'],g:['#a87a6a','#6a4a62'],k:'#ffc89a',r:'#ff9a4a',sun:[1480,430,84,'#ffe6a0']},
 teal:{s:['#04243a','#0c5a6a','#2fa89a'],n:['#4affd0','#2a8aff'],o:['#3fd0c8','#1f8a9a','#0f4a62'],g:['#c8c86a','#8a8a4a'],k:'#f0fff4',r:'#8affe0',sun:[420,240,56,'#f8ffd8']},
 night:{s:['#040618','#0a1236','#1a2a62'],n:['#3a5aff','#8a3aff'],o:['#1a2f6a','#0f1c48','#080e2a'],g:['#22345a','#182548'],k:'#4a62a0',r:'#5a8aff',city:1},
 gold:{s:['#2a1640','#a04a4a','#ffb45a'],n:['#ffe07a','#ff7a5a'],o:['#5ab0d8','#3a78b0','#24487e'],g:['#d8b45a','#9a7a44'],k:'#fff0d0',r:'#ffe08a',sun:[1240,240,62,'#fffbe0']},
 royal:{s:['#140a4a','#3a2ab0','#7a6aff'],n:['#ff7ae0','#4ad0ff'],o:['#4aa0ff','#2a62e0','#1a34a0'],g:['#6ad09a','#3a8a7a'],k:'#f4f0ff',r:'#c0b0ff',sun:[1600,220,54,'#fff4ff']},
 frost:{s:['#062038','#145a86','#7ac8e8'],n:['#8affff','#aab8ff'],o:['#8ad8f4','#4a98cc','#2a5a94'],g:['#dff4ff','#a0c8e0'],k:'#ffffff',r:'#dffaff',sun:[380,180,50,'#ffffff'],aur:1},
 burn:{s:['#260a14','#8a2a1c','#ff8a3a'],n:['#ffc04a','#ff4a2a'],o:['#d87a5a','#9a4444','#5a2440'],g:['#e0a05a','#a0643a'],k:'#ffd8a8',r:'#ffb04a',sun:[1500,300,50,'#fff0c0']},
 flare:{s:['#2a0630','#8a1a6a','#ff5a7a'],n:['#ffd04a','#ff4ad0'],o:['#8a5ac8','#5a3490','#30205a'],g:['#c06a8a','#7a4468'],k:'#ffc0e0',r:'#ff8ad0',sun:[1560,300,96,'#fff0a0'],aur:1},
 violet:{s:['#0c0622','#24104a','#4a2a8a'],n:['#8a4aff','#ff4ab0'],o:['#3a3a98','#24246a','#141440'],g:['#4a4a8a','#30306a'],k:'#8a80d0',r:'#a080ff',city:1},
 toxic:{s:['#0a1a1c','#1a4a3a','#7ab04a'],n:['#c0ff4a','#4affb0'],o:['#4aa88a','#2a6e66','#184444'],g:['#a8b84a','#6a7a3a'],k:'#eaffc8',r:'#c8ff7a',sun:[360,260,48,'#f4ffc0']},
 wreck:{s:['#14060e','#4a141e','#b03a2a'],n:['#ff7a3a','#c02a4a'],o:['#6a4a78','#44305a','#241a3a'],g:['#8a5a52','#5a3a40'],k:'#d8a898',r:'#ff6a4a',sun:[1580,260,46,'#ffd0a0']},
 deep:{s:['#02030c','#060a1c','#0e1636'],n:['#1a2a6a','#2a1a5a'],o:['#12204a','#0a1430','#050a1c'],g:['#16264a','#101c38'],k:'#24345e',r:'#3a5ab0',city:1},
 eclipse:{s:['#090310','#24081e','#7a1a2e'],n:['#ff4a3a','#8a1a6a'],o:['#4a2a4a','#2c1a34','#160c1e'],g:['#5a3040','#3a2030'],k:'#8a5a62',r:'#ff7a4a',ecl:[960,300,150]},
 clear:{s:['#1a3aa0','#4a94e4','#bfeaff'],n:['#ffffff','#ffd0f0'],o:['#5ac8ff','#2f90e8','#1f58b8'],g:['#8ada6a','#54aa58'],k:'#ffffff',r:'#e0faff',sun:[1500,190,70,'#fffbe0']}}
const ER=1240
function skyPic(p){const S=VAL[p];return layer('sky'+p,480,270,()=>{box(0,0,480,270,vert(0,215,...S.s));for(let i=0;i<34;i++){const u=rand(i*3+7),x=480*u,y=150-150*u+(rand(i*7)-.5)*70,r=34+52*rand(i*5);glow(x,y,r,S.n[i%2],.13,r*.62)}for(let i=0;i<12;i++)glow(70+rand(i*9)*340,40+rand(i*4)*120,24+30*rand(i),S.n[1],.12)})}
const starPic=k=>layer('stars'+k,1920,1080,()=>{const n=[300,90][k];for(let i=0;i<n;i++){const x=rand(i*3+k*999)*1920,y=rand(i*7+k*555)*1080,r=(k?1.5:.6)+1.4*rand(i*11)**3;dot(x,y,r,['#ffffff','#ffffff','#ffe6b0','#bfe6ff'][i%4]);if(r>2.1){glow(x,y,r*7,'#cfe6ff',.6);line(x-r*4,y,x+r*4,y,'#ffffffaa',1);line(x,y-r*4,x,y+r*4,'#ffffffaa',1)}}})
// the face of the Earth, painted once per light and turned about its middle; clouds are a second sheet that slides over it
const earthPic=p=>{const S=VAL[p],R=ER;return layer('earth'+p,2*R,2*R,()=>{
 const g=c.createRadialGradient(R,R,R*.55,R,R,R);g.addColorStop(0,S.o[2]);g.addColorStop(.55,S.o[2]);g.addColorStop(.82,S.o[1]);g.addColorStop(1,S.o[0]);dot(R,R,R-1,g);c.save();c.beginPath();c.arc(R,R,R-1,0,TAU);c.clip()
 for(let i=0;i<11;i++){const a=i*TAU/11+.3*rand(i),r0=R*(.72+.2*rand(i*3)),n=16,P=[],m=[];const w=.13+.13*rand(i*5),h=R*(.07+.1*rand(i*7));for(let j=0;j<n;j++){const q=j*TAU/n,z=.62+.62*rand(i*31+j*3),aa=a+w*cos(q)*z,rr=r0+h*sin(q)*z;P.push(R+rr*cos(aa),R+rr*sin(aa));m.push(R+(rr*.985)*cos(aa),R+(rr*.985)*sin(aa))}blob(P,lit(S.o[0],.25),null,0,.6);blob(m,S.g[0],null,0,.6)
  for(let j=0;j<5;j++){const aa=a+w*(rand(i*9+j)-.5)*.9,rr=r0+h*(rand(i*13+j)-.5)*.9;blob([0,1,2,3,4,5,6].flatMap(q=>{const z=26+26*rand(i+j*7+q);return[R+rr*cos(aa)+z*cos(q*.9)*1.5,R+rr*sin(aa)+z*sin(q*.9)*.8]}),S.g[1],null,0,.6)}
  if(S.city)for(let j=0;j<60;j++){const aa=a+w*(rand(i*9+j*3)-.5)*1.5,rr=r0+h*(rand(i*13+j*5)-.5)*1.5,x=R+rr*cos(aa),y=R+rr*sin(aa);dot(x,y,1.5+2.4*rand(j),j%3?'#ffd98a':'#fff4d0');if(j%4===0)glow(x,y,20,'#ffb84a',.6)}}
 c.restore()},.72)}
const cloudPic=p=>{const S=VAL[p],R=ER;return layer('cloud'+p,2*R,2*R,()=>{c.save();c.beginPath();c.arc(R,R,R-1,0,TAU);c.clip();const sh=lit(S.o[2],-.1)
 const puffs=(a,r,l,w,n,sd)=>{const Q=[];for(let j=0;j<n;j++){const q=n>1?j/(n-1)*2-1:0,aa=a+l*q,rr=r+w*(rand(sd+j*3)-.5)*.7,z=w*(1-q*q*.8)*(.6+.55*rand(sd+j*7));Q.push([R+rr*cos(aa),R+rr*sin(aa),z,aa])}
  for(const [dx,co,al,k] of [[-9,sh,.35,1.04],[0,S.k,.96,1]]){c.globalAlpha=al;for(const [x,y,z,b] of Q){push(x+dx*cos(b),y+dx*sin(b),b+PI/2);dot(0,0,z*1.7*k,co,null,0,z*.62*k);pop()}}c.globalAlpha=.5;for(const [x,y,z,b] of Q){push(x-z*.24*cos(b),y-z*.24*sin(b),b+PI/2);dot(0,0,z*1.2,lit(S.k,-.14),null,0,z*.24);pop()}c.globalAlpha=1}
 for(let i=0;i<60;i++){const a=i*TAU/60+.08*rand(i*3),r=R*(.68+.31*rand(i*7));puffs(a,r,.035+.075*rand(i*5),15+22*rand(i*11),6+floor(6*rand(i)),i*41);if(i%3===0)puffs(a+.03,r-34,.03+.04*rand(i),10,5,i*17)}
 for(let i=0;i<3;i++){const a=i*TAU/3+.7,r=R*.84,x=R+r*cos(a),y=R+r*sin(a);push(x,y,a+PI/2,1,.6);for(const [w,co,al] of [[26,sh,.3],[17,S.k,.95]])for(let k=0;k<3;k++){c.globalAlpha=al;c.beginPath();for(let q=0;q<30;q++){const z=q*.13,d=8+z*22;c.lineTo(d*cos(z+k*TAU/3),d*sin(z+k*TAU/3))}c.strokeStyle=co;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}c.globalAlpha=1;dot(0,0,9,sh);pop()}c.restore()},.72)}
const LIMB=()=>[960-cam.x*.05,1080+795-EUP-cam.y*.06,ER*(.97+.03*cam.z)]
function sky(p,o={}){
 pal=p;const S=VAL[p],t=T+(S0T??0);c.drawImage(skyPic(p),0,0,W,H)
 for(const k of [0,1]){const v=[2.2,5][k],x=((-cam.x*[.03,.07][k]-t*v)%1920+1920)%1920,y=-cam.y*[.02,.05][k]%1080;push();alpha((S.city||S.ecl?1:.62)*(o.stars??1));for(const u of [x-1920,x])for(const w of y>0?[y-1080,y]:[y,y+1080])c.drawImage(starPic(k),u,w);pop()}
 if(S.aur)adding(()=>{for(let j=0;j<3;j++)for(let i=0;i<14;i++){const x=i*150-60+40*sin(t*.3+j),y=250+j*70+50*sin(i*.7+t*.5+j*2);glow(x,y,120,j%2?S.n[0]:S.n[1],.16,190)}})
 if(S.sun){const [x,y,r,co]=S.sun,X=x-cam.x*.03,Y=y-cam.y*.03;lite(X,Y,r*7,co,.62);lite(X,Y,r*3,co,.9);for(let i=0;i<10;i++){const a=i*TAU/10+t*.03,l=r*(2+.5*sin(t*1.7+i*2));adding(()=>{c.globalAlpha=.22;poly([X+cos(a-.09)*r,Y+sin(a-.09)*r,X+cos(a)*l,Y+sin(a)*l,X+cos(a+.09)*r,Y+sin(a+.09)*r],co)})}dot(X,Y,r,'#ffffff')}
 if(S.ecl){const [x,y,r]=S.ecl,X=x-cam.x*.03,Y=y-cam.y*.03;lite(X,Y,r*4,'#ff5a2a',.8);for(let i=0;i<18;i++){const a=i*TAU/18+t*.02,l=r*(1.5+.5*rand(i)+.12*sin(t*2+i));adding(()=>{c.globalAlpha=.3;poly([X+cos(a-.1)*r,Y+sin(a-.1)*r,X+cos(a)*l,Y+sin(a)*l,X+cos(a+.1)*r,Y+sin(a+.1)*r],'#ffb06a')})}dot(X,Y,r*1.05,'#ffd0a0');dot(X,Y,r,'#0a0410')}
 // one shooting star now and then
 {const q=(t%7.3)/.8;if(q<1&&!o.quiet){const x=300+1300*rand(floor(t/7.3)*3),y=60+240*rand(floor(t/7.3)*7);const u=E(0,1,q);push();alpha(sin(q*PI));line(x+u*330-150*sin(q*PI),y+u*90-41*sin(q*PI),x+u*330,y+u*90,'#ffffff',3);pop()}}
 const [X,Y,R]=LIMB(),k=R/ER;if(Y-R<1100){
  const g=c.createRadialGradient(X,Y,R*.985,X,Y,R*1.13);g.addColorStop(0,S.r+'ee');g.addColorStop(.12,S.r+'88');g.addColorStop(.45,S.r+'2c');g.addColorStop(1,S.r+'00');c.fillStyle=g;c.beginPath();c.rect(0,max(0,Y-R*1.14),W,1080);c.fill()
  push(X,Y,-t*.011,k);c.drawImage(earthPic(p),-ER,-ER,2*ER,2*ER);pop();push(X,Y,-t*.0165+1,k);c.drawImage(cloudPic(p),-ER,-ER,2*ER,2*ER);pop()
  dot(X,Y,R-3,null,S.r+'cc',7);dot(X,Y,R-14,null,S.r+'55',16);const h=c.createLinearGradient(0,Y-R,0,Y-R+520);h.addColorStop(0,S.o[2]+'00');h.addColorStop(1,S.o[2]+'aa');c.fillStyle=h;c.beginPath();c.arc(X,Y,R,PI*1.05,PI*1.95);c.lineTo(X+R,1080);c.lineTo(X-R,1080);c.fill()}
}
let S0T=0
// far junk that slides past at its own speed: gives depth when the camera moves
function driftBack(n=9){const S=VAL[pal];for(let i=0;i<n;i++){const z=.16+.2*rand(i*3+1),x=((rand(i*7)*2600-(T+S0T)*(7+22*z)-cam.x*z)%2600+2600)%2600-340,y=90+rand(i*11)*560-cam.y*z,s=.5+1.4*z;push(x,y,(T+S0T)*(.1+.2*rand(i))*(i%2?1:-1),s);alpha(.6);const co=lit(S.s[1],.12),d=lit(S.s[1],-.25);if(i%3===0){box(-12,-9,24,18,co,d,2,3);for(const e of [-1,1]){box(e>0?14:-44,-8,30,16,lit(S.n[0],-.45),d,2);line(e*29,-8,e*29,8,d,1.5)}}else if(i%3===1){blob([-16,-8,-4,-17,13,-12,18,3,8,15,-11,13,-19,4],co,d,2)}else{box(-3,-20,6,40,co,d,2);dot(0,-22,12,co,d,2,6)}pop()}}
function air2(o={}){ // near dust, ice, sparks and streaks in front of everything
 const S=VAL[pal],t=T+S0T;for(let i=0;i<26*(o.dust??1);i++){const z=1.3+rand(i*3),x=((rand(i*7)*2400-t*18*z-cam.x*z*.8)%2400+2400)%2400-240,y=((rand(i*11)*1300-t*4-cam.y*z*.8)%1300+1300)%1300-110;push();alpha(.35);dot(x,y,1.3*z,i%4?'#ffffff':S.n[0]);pop()}
 if(o.ice>0)for(let i=0;i<120*o.ice;i++){const z=.6+rand(i*3),x=((rand(i*7)*2500-t*(700+500*wind)*z)%2500+2500)%2500-300,y=((rand(i*11)*1400+t*130*z)%1400)-160;line(x,y,x+44*z,y-8*z,'#dff8ff99',2*z);if(i%7===0){push(x,y,t*3+i);poly([-7,-4,4,-8,9,3,-3,8],'#eafcff','#5a9ac8',1.6);pop()}}
 if(o.ember>0)for(let i=0;i<110*o.ember;i++){const z=.5+rand(i*3),x=((rand(i*7)*2300+t*90*z)%2300)-190,y=1160-((rand(i*11)*1300+t*(520+420*z))%1300);lite(x,y,12*z,'#ff8a2a',.8);line(x,y,x-4*z,y+34*z,i%3?'#ffb04a':'#fff0b0',2.4*z)}
 if(o.flare>0)for(let j=0;j<4;j++){const q=((t*.42+j/4)%1),x=2150-2500*q;adding(()=>{for(let i=0;i<12;i++)glow(x+60*sin(i*.8+j),i*100-10,120,j%2?'#ff7ae0':'#ffb04a',.2*o.flare*sin(q*PI),120)})}
}
let wind=.3
// ===================== Small loose things =====================
function rock(x,y,r,a=0,sd=0,co=['#a88a9a','#6a5270','#3a2c4a']){push(x,y,a);const n=9,P=[];for(let i=0;i<n;i++){const q=i*TAU/n,z=r*(.78+.34*rand(sd*7+i*3));P.push(z*cos(q),z*sin(q))}blob(P,radial(-r*.3,-r*.3,r*1.3,...co),K,max(2.4,r*.09),.42);for(let i=0;i<3;i++)dot(r*(rand(i*5+sd)-.5)*.9,r*(rand(i*9+sd)-.5)*.9,r*(.1+.09*rand(i)),co[2]+'99',null,0,r*(.08+.06*rand(i)));pop()}
const bubbleBall=(x,y,r,o={})=>{ // a ball of water that floats and wobbles
 const n=14,P=[];for(let i=0;i<n;i++){const q=i*TAU/n,z=r*(1+(o.w??.05)*sin(T*3.1+i*2.2+(o.sd??0))+(o.w??.05)*.6*sin(T*4.7-i*1.3));P.push(x+z*cos(q),y+z*sin(q))}blob(P,o.col??radial(x,y,r,'#c8f6ff','#5ac8f0','#2a86c8'),K,max(1.6,r*.08),.6);dot(x-r*.36,y-r*.4,r*.2,'#ffffffdd',null,0,r*.13);curve([x+r*.2,y+r*.72,x+r*.55,y+r*.5,x+r*.72,y+r*.12],'#ffffff88',max(1.4,r*.07))}
const sparks=(t0,x,y,n=10,co='#ffe07a',o={})=>{const q=T-t0,D=o.d??.8;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=(o.a??0)+(rand(i*3+t0)-.5)*(o.sp??TAU),v=(o.v??240)*(.4+.8*rand(i*7+t0)),e=(1-exp(-3*q))/3,l=16*(1-q/D);line(x+cos(a)*(v*e*3),y+sin(a)*v*e*3,x+cos(a)*(v*e*3+l),y+sin(a)*(v*e*3+l),co,3.4*(1-q/D)+.5)}if(q<.12)lite(x,y,70,co,1-q/.12)}
const bits=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??2;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=(o.a??0)+(rand(i*3+t0)-.5)*(o.sp??TAU),v=(o.v??190)*(.4+.8*rand(i*7+t0));push(x+cos(a)*v*q,y+sin(a)*v*q,q*(2+3*rand(i))*(i%2?1:-1)+i);alpha(1-E(D*.6,D,q));const s=(o.s??1)*(.7+.8*rand(i*5));poly([-13*s,-8*s,5*s,-13*s,14*s,2*s,-2*s,12*s],co[i%co.length],K,2.4);pop()}}
// air rushing out through a hole. a: direction, k: how hard
const leak=(x,y,a,k=1)=>{if(k<=.03)return;push(x,y,a);for(let i=0;i<9;i++){const q=(T*2.6+i/9)%1;puff(10+120*q*k,(rand(i*3)-.5)*46*q*k,(14+54*q)*k,i+q,.55*(1-q)*min(1,k*2))}for(let i=0;i<5;i++){const q=(T*3.4+i/5)%1;line(8+110*q*k,(i-2)*(3+16*q)*k,8+150*q*k,(i-2)*(3+22*q)*k,'#ffffffcc',3*(1-q))}pop()}
const lightRope=(P,o={})=>{ // a glowing safety line through points
 curve(P,K,(o.w??5)+4,.6);curve(P,o.col??'#ff9a3a',o.w??5,.6);curve(P,'#fff2b8',(o.w??5)*.36,.6)}
