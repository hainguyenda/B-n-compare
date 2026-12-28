// ===================== The city square on the last night of the year =====================
// World units: the pavement is y=0, up is minus. The clock tower stands at x=0.
const W=1920,H=1080,{ceil}=Math
let L=1,cam={x:0,y:0,z:1}
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
const lit=(co,k)=>{const n=parseInt(co.slice(1,7),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
const mixc=(a,b,k)=>{const p=s=>{const n=parseInt(s.slice(1,7),16);return[n>>16,n>>8&255,n&255]},A=p(a),B=p(b);return'#'+A.map((v,i)=>round(mix(v,B[i],sat(k))).toString(16).padStart(2,'0')).join('')}
const LAYER={},USED={};let DRAWN=0,HELD=0;const HOLDMAX=130*1048576
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=HOLDMAX)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=HOLDMAX||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// colours of this film: midnight, gold, silver and two neons
const NV='#1b2358',ND='#0f1538',NL='#2f3c8a',GD='#f4b93a',GL='#ffe08a',GK='#b5741c',SV='#cfd9ee',SK='#8492b8',PK='#ff4f9a',CY='#4fe3ff',CREAM='#fff4d6'
let LP=1,GLOWT=1,BACKT=0,DAWN=0,SHOWN=1 // LP city power 0..1 · GLOWT light of the tower · BACKT time runs backwards · DAWN
const on=(i,sd=0)=>LP>=1?1:LP<=0?0:(rand(i*7+sd)*.96+.02<LP?1:0) // one block after another goes dark
const flick=i=>LP>0&&LP<1&&rand(floor(T*14)+i*31)>.8?.4:1
const edgeX=(m=60)=>[cam.x-960/cam.z-m,cam.x+960/cam.z+m]
const span=(x0,x1,step,fn)=>{for(let i=floor(x0/step);i<=ceil(x1/step);i++)fn(i,i*step)}
// ---------- sky ----------
const skyPic=(v=L<6?0:L<11?1:2)=>layer('sky'+v,960,540,()=>{box(0,0,960,540,vert(0,540,...[['#070a26','#141750','#33277a','#7a3a8e','#c25a86'],['#05112e','#0c2152','#1d3f86','#2f7a9e','#7ac0a8'],['#0c0626','#231048','#4a1a6a','#9a3a62','#f09a4a']][v]));for(let i=0;i<150;i++){const x=rand(i)*960,y=rand(i+200)**1.5*380,r=.4+1.3*rand(i+400)**3;dot(x,y,r,i%7?'#dfe6ff':'#ffe6a8')}})
const dawnPic=()=>layer('dawn',960,540,()=>{box(0,0,960,540,vert(0,540,'#3a4fa8','#8a78c8','#f0a0a8','#ffd08a','#ffe9b8'));glow(480,500,420,'#fff0b0',.9,260)})
function sky(o={}){c.drawImage(skyPic(),0,0,W,H);if(DAWN>0){push();alpha(DAWN);c.drawImage(dawnPic(),0,0,W,H);pop()}
 if(DAWN<1){for(let i=0;i<26;i++){const x=(rand(i+900)*2100-cam.x*.012+4e4)%2100-90,y=rand(i+950)**1.4*560,q=.5+.5*sin(T*(1+rand(i))+i);push(x,y,0,(.6+.9*q)*(1+rand(i+3)));alpha((1-DAWN)*(.35+.6*q));poly([0,-7,1.6,-1.6,7,0,1.6,1.6,0,7,-1.6,1.6,-7,0,-1.6,-1.6],i%4?'#eaf0ff':'#ffe08a');pop()}}
 if(o.beams!==0)for(const [x,a0,s,co] of [[260,-.5,.31,'#8fb4ff'],[1610,.45,.27,'#ff9ad0'],[980,.05,.22,'#ffe08a']]){const a=a0+.34*sin(T*s+x),A=.16*LP*(1-DAWN);if(A<.01)continue;adding(()=>{push(x-cam.x*.05,930,a);alpha(A);poly([-9,0,-120,-1250,120,-1250,9,0],vert(-1250,1250,co+'00',co+'66',co));pop()})}
}
// ---------- the skyline: stepped towers, spires and domes ----------
const TILE=2400
const bld=(x,w,h,k,base,co,ink)=>{ // k: roof
 const y=base-h,r=[];if(k===0){for(let i=0;i<3;i++)r.push([x+w*.13*i,y-h*.09*i,w*(1-.26*i)])
  for(const q of r)box(q[0],q[1],q[2],base-q[1],co,ink,3);line(x+w/2,y-h*.18,x+w/2,y-h*.42,ink,8);line(x+w/2,y-h*.18,x+w/2,y-h*.42,co,3)}
 else if(k===1){box(x,y,w,h,co,ink,3);c.beginPath();c.ellipse(x+w/2,y,w*.5,w*.42,0,PI,TAU);paint(co,ink,3);line(x+w/2,y-w*.42,x+w/2,y-w*.72,ink,6)}
 else if(k===2){box(x,y,w,h,co,ink,3);poly([x,y,x+w/2,y-h*.32,x+w,y],co,ink,3);dot(x+w/2,y-h*.32-6,6,co,ink,3)}
 else if(k===3){poly([x,base,x,y,x+w*.6,y-h*.12,x+w,y,x+w,base],co,ink,3)}
 else{box(x,y,w,h,co,ink,3);box(x+w*.2,y-22,w*.6,22,co,ink,3);for(let i=0;i<3;i++)line(x+w*(.3+.2*i),y-22,x+w*(.3+.2*i),y-46,ink,4)}}
const skySet=(sd,n,h0,h1)=>{const q=[];for(let i=0;i<n;i++)q.push([i*TILE/n+rand(sd+i)*36,TILE/n*mix(.74,1.04,rand(sd+i*3)),mix(h0,h1,rand(sd+i*5)),floor(rand(sd+i*9)*4.99)]);return q}
const SKY1=skySet(11,17,150,430),SKY2=skySet(67,12,120,330)
const linePic=(id,Q,co,ink,h)=>layer('line'+id,TILE,h,()=>{for(const [x,w,b,k] of Q)for(const o of [-TILE,0,TILE])bld(x+o,w,b,k,h,co,ink)})
const winPic=(id,Q,h,g)=>layer('win'+id+g,TILE,h,()=>{Q.forEach(([x,w,b,k],bi)=>{if(bi%4!==g)return;for(const o of [-TILE,0,TILE]){const nx=max(2,floor(w/21));for(let j=0;j<floor(b/26)-1;j++)for(let i=0;i<nx;i++){const r=rand(bi*91+i*7+j*13);if(r<.36)continue;box(x+o+12+i*(w-20)/nx,h-b+18+j*26,9,13,r<.8?'#ffd98a':r<.92?'#ffb0d8':'#a8ecff')}}})})
function sheet(im,par,yb,z,w=TILE,al=1){const s=z*w/im.width,h=im.height*s,X=((-cam.x*par*z)%(w*z)+w*z)%(w*z);push();alpha(al);for(let x=X-w*z;x<W;x+=w*z)c.drawImage(im,x,yb-h,w*z+1,h);pop()}
function skyline(){const z=.55+.45*cam.z**.55,hy=540-cam.y*cam.z;for(const [id,Q,co,ink,h,par,up,k] of [['a',SKY1,'#2b2766','#1c1a4a',620,.10,64,.82],['b',SKY2,'#1d2058','#10123a',480,.22,26,1]]){const y=mix(560,hy,.62+par)+up*.2,zz=z*k,dw=DAWN*.5
  sheet(linePic(id,Q,mixc(co,'#c890b8',dw),mixc(ink,'#7a5a98',dw),h),par,y,zz);for(let g=0;g<4;g++){const a=(LP>=1?1:sat((LP-g*.22)/.2))*(LP<1&&rand(floor(T*11)+g)>.86?.45:1)*(1-DAWN*.8);if(a>.02)sheet(winPic(id,Q,h,g),par,y,zz,TILE,a)}
  if(y<H)box(0,y-1,W,H-y+1,mixc(co,'#c890b8',dw))}
}
// ---------- the pavement ----------
const paveT=()=>layer('pave',480,520,()=>{box(0,0,480,520,vert(0,520,'#4a4c92','#34366f','#1e2050'));for(let j=0;j<6;j++){const y=[0,26,66,128,222,360][j],h=[26,40,62,94,138,160][j],n=[8,6,4,3,2,2][j],w=480/n;for(let i=0;i<n;i++)if((i+j)%2)box(i*w,y,w,h,'#ffffff0c');line(0,y,480,y,'#15173f',2.4+j*.5);for(let i=0;i<=n;i++)line(i*w,y,i*w,y+h,'#15173f99',2+j*.4)}box(0,0,480,8,GD);box(0,8,480,4,'#15173f')})
let HOLES=[] // [x0,x1]: open pavement (the metro level)
function ground(){const [x0,x1]=edgeX(20),im=paveT();span(x0,x1,480,(i,x)=>c.drawImage(im,x,0,481,520));if(cam.y+560/cam.z>515)box(x0,515,x1-x0,cam.y+600/cam.z-500,'#1e2050');line(x0,0,x1,0,K,4)
 // light of the tower lies on the wet stones
 if(GLOWT>0){const w=wide();lite(0,70,w*1.7,'#ffb84a',.30*GLOWT,150)}if(LP>0&&DAWN<1)span(x0,x1,640,(i,x)=>lite(x+210,60,260,i%2?'#ff6ab0':'#6ad8ff',.16*LP*on(i,5),80))
 if(DAWN>0){push();alpha(DAWN*.35);box(x0,0,x1-x0,520,'#ffd9a0');pop()}}
// ---------- street furniture ----------
const lampOn=i=>on(i,3)*flick(i)
function lamp(x,i=0){push(x,0);box(-9,-12,18,12,'#2a3170',K,4,3);line(0,-12,0,-236,K,13);line(0,-12,0,-236,'#3d489a',7);for(const y of [-70,-160])box(-8,y,16,8,GD,K,3,3);curve([0,-232,-30,-262,-46,-236],K,10,.6);curve([0,-232,30,-262,46,-236],K,10,.6);curve([0,-232,-30,-262,-46,-236],GD,5,.6);curve([0,-232,30,-262,46,-236],GD,5,.6);const q=lampOn(i);for(const u of [-46,46]){dot(u,-216,19,q?'#fff2b8':'#4a5590',K,4);if(q)lite(u,-216,120,'#ffd070',.55*q)}dot(0,-246,8,GD,K,3.4);pop()}
function cart(x,co=PK,w='POPCORN'){push(x,0);for(const u of [-46,46]){dot(u,-20,20,'#2a2f5c',K,4.4);dot(u,-20,8,GD,K,2.6)}box(-72,-92,144,62,co,K,5,8);box(-72,-74,144,12,CREAM,K,3);for(const u of [-62,62]){line(u,-92,u,-178,K,9);line(u,-92,u,-178,GL,4.4)}for(let i=0;i<6;i++){c.beginPath();c.moveTo(-84+i*28,-178);c.lineTo(-56+i*28,-178);c.lineTo(-56+i*28,-160);c.arc(-70+i*28,-160,14,0,PI);c.closePath();paint(i%2?CREAM:co,K,3)}box(-88,-190,176,14,GD,K,4,5);label(w,0,-52,24,'#fff',K,5,'center',F1);for(let i=0;i<7;i++)dot(-42+i*14,-98-6*rand(i),10,'#fff6d8',K,2.6);pop()}
function booth(x){push(x,0);box(-66,-196,132,196,'#6a3aa8',K,5,10);box(-54,-150,66,150,'#2a1450',K,4);for(let i=0;i<5;i++)poly([-54+i*13,-150,-41+i*13,-150,-43+i*13,-34,-52+i*13,-34],i%2?PK:'#c8307a',K,2.4);box(20,-150,34,48,'#a8ecff',K,3.4,4);box(20,-90,34,60,CREAM,K,3,3);for(let i=0;i<3;i++)box(25,-85+i*18,24,14,[CY,GD,PK][i],K,2);box(-70,-210,140,34,GD,K,4.4,8);label('PHOTOS',0,-192,24,'#5a1a6a',null,0,'center',F1);pop()}
function bench(x){push(x,0);for(const u of [-48,48])box(u-5,-34,10,34,GK,K,3.4);box(-66,-44,132,12,'#3f8f9a',K,4,4);box(-66,-78,132,12,'#3f8f9a',K,4,4);for(const u of [-48,48])line(u,-44,u,-78,K,6);pop()}
function planter(x,co='#3aa88a'){push(x,0);poly([-44,0,-52,-40,52,-40,44,0],NL,K,4.4);box(-56,-50,112,13,GD,K,3.6,4);for(const [u,v,r] of [[-26,-72,28],[24,-74,28],[0,-94,32]])dot(u,v,r,co,K,4);for(let i=0;i<6;i++)dot(-34+i*14,-70-22*rand(i+7),4,i%2?GL:PK,K,1.6);pop()}
function speakers(x,s=1){push(x,0,0,s);const b=1+.06*max(0,sin(T*12))*LP;box(-46,-168,92,168,'#23285e',K,5,8);for(const [y,r] of [[-118,26],[-50,36]]){dot(0,y,r,'#10132f',K,4.4);dot(0,y,r*.62*b,'#4a55a8',K,3);dot(0,y,r*.22,GD,K,2)}pop()}
const PROPS={lamp,cart,booth,bench,planter,speakers}
// ['kind',x,...args]: the square itself, always the same
const PLACES=[['lamp',-420,1],['planter',-640],['cart',-930,PK,'POPCORN'],['lamp',-1180,2],['bench',-1010],['booth',-1330],['lamp',430,3],['bench',620],['cart',770,'#2f9fb0','HOT COCOA'],['lamp',900,4],['speakers',-520],['lamp',-1860,5],['planter',-1660],['lamp',1640,6],['planter',1500],['lamp',-2300,7],['lamp',2240,8]]
function street(){const [x0,x1]=edgeX(260),w=wide();for(const [k,x,...a] of PLACES)if(x>x0&&x<x1&&abs(x)>w+90&&!HOLES.some(h=>x>h[0]&&x<h[1])){dot(x,2,64,'#0a0c2a55',null,0,8);PROPS[k](x,...a)}}
// ---------- landmarks ----------
const neon=(t,x,y,s,co,q,w=8)=>{if(q>0){label(t,x,y,s,'#fff',co,w,'center',F1);lite(x,y,s*t.length*.36,co,.42*q,s*1.1)}else label(t,x,y,s,'#4a4f86',K,w*.7,'center',F1)}
const HX=1960,HWD=250,HTOP=-1500 // the Grand Hotel: glass lift on its left face
function hotel(){if(HX-HWD-320>edgeX()[1])return;const q=on(41),im=layer('hotel'+(q?1:0),720,1660,()=>{push(360,1650);for(const [w,y0,y1] of [[250,-1290,0],[190,-1410,-1290],[120,-1500,-1410]]){box(-w,y0,2*w,y1-y0,hor(-w,2*w,'#3a3f8e','#4d54ac','#2a2e70'),K,6);box(-w-10,y0-12,2*w+20,18,GD,K,4.4,5)}
  for(let j=0;j<12;j++)for(let i=0;i<4;i++){const x=-150+i*96,y=-1240+j*98,o=q&&rand(j*5+i)>.3;c.beginPath();c.moveTo(x,y+64);c.lineTo(x,y+20);c.arc(x+28,y+20,28,PI,TAU);c.lineTo(x+56,y+64);c.closePath();paint(o?vert(y-8,72,'#fff0b0','#ffb84a'):'#1c2054',K,4);line(x+28,y-6,x+28,y+64,K,2.6)}
  c.beginPath();c.moveTo(-60,0);c.lineTo(-60,-70);c.arc(0,-70,60,PI,TAU);c.lineTo(60,0);c.closePath();paint('#a8307a',K,5);pop()});c.drawImage(im,HX-360,-1650);neon('GRAND HOTEL',HX,-1345,54,PK,q);
 // rails of the lift
 for(const u of [-292,-262]){line(HX+u,0,HX+u,-1290,K,11);line(HX+u,0,HX+u,-1290,SV,5)}for(let y=-60;y>-1290;y-=90){line(HX-292,y,HX-250,y,K,8);line(HX-292,y,HX-250,y,SK,3.4)}}
// lift cabin: y = its floor. a: tilt, sl: one cable snapped
function liftBack(y,a=0){push(HX-330,y,a);line(-20,-150,-20,-1290-y,K,7);line(20,-150,20,-1290-y,K,7);line(-20,-150,-20,-1290-y,SV,3);line(20,-150,20,-1290-y,SV,3);box(-86,-156,172,156,'#ffdf9a33',null);box(-86,-10,172,18,GD,K,5,5);pop()}
function liftFront(y,a=0){push(HX-330,y,a);box(-86,-156,172,156,'#bfeaff2a',K,5,12);for(const u of [-28,28])line(u,-152,u,-8,'#ffffff55',4);poly([-70,-140,-40,-140,-66,-30,-78,-30],'#ffffff44');box(-94,-172,188,22,GD,K,5,8);box(-94,-6,188,16,GD,K,5,5);pop()}
const CX=1130,CTOP=-560 // Star Cinema: roof garden on top
let SIGN='THE END OF 2026'
function cinema(){const [x0,x1]=edgeX(420);if(CX<x0||CX>x1)return;const q=on(23),im=layer('cinema',760,640,()=>{push(380,630);box(-290,-560,580,560,hor(-290,580,'#7a2f7e','#9a409a','#54205e'),K,6);for(let i=0;i<7;i++){box(-290+i*88,-560,20,250,'#54205e',null);box(-290+i*88,-560,6,250,'#b85ab0',null)}box(-306,-576,612,24,GD,K,5,6);box(-200,-120,400,120,'#1c1440',K,5);for(let i=0;i<4;i++)box(-186+i*96,-112,84,112,'#5a3a90',K,4);for(let i=0;i<4;i++)dot(-116+i*96,-52,6,GD,K,2.4);box(-280,-104,64,90,CREAM,K,4);box(216,-104,64,90,CREAM,K,4);dot(-248,-62,20,PK,K,3);dot(248,-62,20,CY,K,3);pop()});c.drawImage(im,CX-380,-630)
 push(CX,0);poly([-330,-150,-300,-250,300,-250,330,-150],vert(-250,100,GL,GD,GK),K,6);box(-286,-236,572,72,q?CREAM:'#6a6a92',K,4.4,4);label(SIGN,SIGN[0]==='2'?30:0,-199,SIGN[0]==='2'?48:50,'#c2246a',null,0,'center',F1);for(let i=0;i<20;i++){const o=q&&(i+floor(T*5))%3;dot(-312+i*33,-155,7,o?'#fff6c0':'#7a6a4a',K,2.4);if(o)lite(-312+i*33,-155,26,'#ffd070',.5)}push(0,-430);star(0,0,84,.04*sin(T*2),q?1:0);pop();neon('STAR',-170,-430,72,CY,q,10);neon('CINEMA',185,-430,64,CY,q,10);pop()}
function roofGarden(){push(CX,CTOP-14);box(182,-150,108,150,'#54205e',K,5,6);box(174,-164,124,20,GD,K,4.4,5);box(202,-126,68,126,'#120c2c',K,4);for(let i=0;i<9;i++){line(-280+i*70,0,-280+i*70,-44,K,8);line(-280+i*70,0,-280+i*70,-44,SV,3.6)}line(-290,-44,290,-44,K,9);line(-290,-44,290,-44,GD,4.4);pop()}
const MX=-900 // the metro stairs, zombies come out of it
function metro(front){const [x0,x1]=edgeX(260);if(MX<x0||MX>x1)return;push(MX,0);if(!front){poly([-104,0,104,0,104,-104,-104,-104],'#0b0d28',K,5);for(let i=0;i<6;i++)box(-100,-16*i-14,200,14,mixc('#3a3f86','#0b0d28',i/6),K,2)}
 else{for(const u of [-112,112]){line(u,0,u,-190,K,14);line(u,0,u,-190,'#2f9a78',8);dot(u,-196,11,GD,K,4)}curve([-112,-172,-60,-226,0,-236,60,-226,112,-172],K,17,.6);curve([-112,-172,-60,-226,0,-236,60,-226,112,-172],'#2f9a78',10,.6);box(-74,-212,148,44,'#1d6a58',K,5,14);neon('METRO',0,-189,34,'#4fe3a0',on(12),5);box(-122,-60,18,60,'#1d6a58',K,4);box(104,-60,18,60,'#1d6a58',K,4)}pop()}
// ---------- confetti, streamers, bunting ----------
const CC=[PK,GD,CY,'#8aff9a','#ffffff','#b58aff']
function bitsOf(x0,x1,y0,y1,n,sd,v=60,al=1,back=0){for(let i=0;i<n;i++){const s=rand(i+sd),q=((T*v*(back?-1:1)*(.6+.8*rand(i*3+sd))/(y1-y0)+rand(i*7+sd))%1+1)%1,x=mix(x0,x1,s)+26*sin(T*1.7+i*2),y=mix(y0,y1,q);push(x,y,T*(1.4+2*s)+i,1,abs(cos(T*(3+3*s)+i))*.9+.1);alpha(al);box(-6,-4,12,8,CC[i%6]);pop()}}
function weather(o={}){const n=o.n??14;if(n)bitsOf(-60,1980,-40,1120,n,40,o.v??52,.9,BACKT>.5)}
function bunting(a,b,sag,ns,o={}){const n=ns.length,P=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)+sag*4*u*(1-u)+3*sin(T*2+u*9)],k=o.k??1,M=26,q=[];for(let i=0;i<=M;i++){const u=i/M;if(u<=k)q.push(...P(u))}if(q.length<4)return;pathL(q,K,6);pathL(q,GL,2.4)
 ns.forEach((m,i)=>{const u=(i+.5)/n;if(u>k)return;const [x,y]=P(u),s=o.s??1;push(x,y,.1*sin(T*3+i),s);c.beginPath();c.moveTo(-17,0);c.lineTo(17,0);c.lineTo(17,25);c.lineTo(0,34);c.lineTo(-17,25);c.closePath();c.save();c.clip();c.drawImage(flags[m],-22,0,44,33);c.restore();paint(null,K,3);pop()});if(o.bulb)for(let i=0;i<=n;i++){const u=i/n;if(u>k)continue;const [x,y]=P(u);dot(x,y+7,6.5,CC[i%6],K,2.2);if(o.bulb>.1)lite(x,y+7,34,CC[i%6],.55*o.bulb)}}
// ---------- cartoon fireworks: hearts, stars, rings and flowers made of dots ----------
function firework(x,y,t,o={}){const up=o.up??.8;if(t<0)return;if(t<up){const u=t/up,v=1-(1-u)**2,Y=mix(o.y0??y+620,y,v);for(let i=0;i<7;i++)dot(x+5*sin(i+T*30),Y+i*17,7-i*.8,i%2?GL:'#fff');lite(x,Y,60,GL,.8);return}
 const q=t-up,D=o.D??2.2;if(q>D)return;const R=(o.r??230)*(1-exp(-3.6*q)),f=1-E(D*.45,D,q),co=o.co||PK,co2=o.co2||GL,fall=70*q*q,shape=o.shape||'ring';if(q<.3)lite(x,y,R*2+120,co,1-q/.3)
 const pt=(a,k)=>{if(shape==='heart'){const s=sin(a);return[x+R*k*1.05*s**3,y-R*k*(.82*cos(a)-.32*cos(2*a)-.13*cos(3*a)-.06*cos(4*a))+fall]}const m=shape==='star'?(()=>{const z=((a+PI/2)/(TAU/5)%1+1)%1,w=abs(z-.5)*2;return mix(.45,1.05,w)})():shape==='flower'?.72+.32*cos(a*6):1;return[x+cos(a)*R*k*m,y+sin(a)*R*k*m+fall]}
 for(const [k,n,cl,r] of [[1,40,co,8.5],[.62,24,co2,6.5],[.28,10,'#ffffff',5]])for(let i=0;i<n;i++){const a=i*TAU/n+(shape==='ring'?k:0),[u,v]=pt(a,k),tw=.6+.4*sin(T*16+i*2.1),[u2,v2]=pt(a,k*.86);push();alpha(f*.6);line(u2,v2,u,v,cl,r*.7*f);pop();dot(u,v,r*f*tw,cl);if(i%4===0)lite(u,v,30*f,cl,.5*f)}}
// darkness with holes of light
let DK=null
function darkness(d,L0){DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(5,6,30,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a,,ry] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4;x.save();x.translate(X,Y);x.scale(1,(ry||r)/r);const g=x.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.5,`rgba(0,0,0,${(a??1)*.78})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-R,-R,2*R,2*R);x.restore()}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'}
