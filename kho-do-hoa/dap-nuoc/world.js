// ===================== The valley, the lake and the weather =====================
// Units: the floor of the first hut is y=0, up is negative. The lake is on the left, the dry valley on the right. Nothing here is a real place.
const W=1920,H=1080,{ceil}=Math,RH=136
let cam={x:0,y:0,z:1},pal='dew',WL=110,WR=190,GUST=0,ROAD=0 // WL: height of the lake, WR: of the water in the valley, GUST 0..1 storm, ROAD 0..1 how much of the old road has been washed away
const LAYER={},SEEN=[]
const layer=(k,w,h,fn,s=1)=>LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;return v})()
// pictures that belong to one palette are dropped two palettes later, so a long export never piles them up
const usePal=p=>{if(SEEN.at(-1)===p)return;const i=SEEN.indexOf(p);if(i>=0)SEEN.splice(i,1);SEEN.push(p);while(SEEN.length>3){const o='@'+SEEN.shift()+'@';for(const k in LAYER)if(k.includes(o)){LAYER[k].width=0;delete LAYER[k]}}}
// s sky · m ridges far to near · t trees · g grass, earth, rock, deep · w water top, middle, deep · sun [x,y,r,colour,moon] · mist
const VAL={
 dew:{s:['#5ab8e8','#a4e0ea','#ffeebc','#ffd9a0'],m:['#9ccbd4','#7cb4a4','#5a9a74'],t:['#4f9e4a','#7cc455'],g:['#8fcf4e','#b98a56','#8a6048','#523a38'],w:['#c4fbf0','#3fc4cc','#1b7a9c'],sun:[1420,250,84,'#fffbe0'],mist:'#fff3d0'},
 noon:{s:['#2a86dc','#6cc0f4','#c8eefa','#f6fbe0'],m:['#8ab4dc','#6a9ec0','#5aa07a'],t:['#3f9a4e','#8ad05a'],g:['#9ad84e','#c4925a','#8f6650','#553c3c'],w:['#c8f8ff','#35a8e4','#1a62ae'],sun:[430,210,80,'#ffffe8'],mist:'#eafaff'},
 reed:{s:['#f0a83a','#ffd566','#fff0a8','#fffbe0'],m:['#d8b85a','#b0a050','#7f8f4a'],t:['#8a9a3a','#c8c04a'],g:['#c4cf4a','#b07c44','#7e5838','#4a3430'],w:['#fdf9cc','#5cc4a4','#2a7a80'],sun:[1500,330,96,'#fffff0'],mist:'#fff0b0'},
 rust:{s:['#5a2a5a','#c0504e','#ff9a52','#ffd488'],m:['#a45a6a','#844858','#5e3a4c'],t:['#7a4a3a','#b8703e'],g:['#c49a4a','#a0603e','#704038','#402a30'],w:['#fff4e0','#6286a8','#2e3c6a'],sun:[1330,450,110,'#ffeab0'],mist:'#ffb88a'},
 fog:{s:['#0b1330','#1b2c56','#3c5478','#7488a0'],m:['#2c4060','#223452','#1a2843'],t:['#1f3a44','#2f5458'],g:['#4a7058','#4a4a5c','#343448','#1f2034'],w:['#a8c4d8','#2f5a80','#14284a'],sun:[1450,190,66,'#eef4ff',1],mist:'#9ab0c8',star:.6},
 canyon:{s:['#2e6ac0','#7aa8e4','#ffc4c0','#ffe4c8'],m:['#c08ab0','#a46a90','#7f4c6e'],t:['#5a9a6a','#e8b05a'],g:['#c4d060','#d07c5a','#9c4f50','#5a3040'],w:['#ffe4e4','#6ab0d8','#3a6ab0'],sun:[520,280,76,'#fffbe8'],mist:'#ffd4d0'},
 lilac:{s:['#4a3aa4','#9a6cd0','#f4a0c8','#ffd8b8'],m:['#8a70c0','#6a549e','#4c3f7c'],t:['#4a6a8a','#8a80c8'],g:['#8ac08a','#8a6a90','#5e4870','#352c4c'],w:['#ffe0f4','#8a80dc','#3f3c94'],sun:[1500,400,92,'#fff0d8'],mist:'#f0c0e0'},
 squall:{s:['#16302e','#3a6258','#86a47c','#d8d49a'],m:['#5a7c6c','#406055','#2c463f'],t:['#2f5a44','#5a8a50'],g:['#7a9c50','#6e6a4e','#4c4a40','#2c2e2e'],w:['#dcefc4','#4f9080','#1f4c50'],sun:[1420,240,64,'#f4f4c8',1],mist:'#b8c8a0',rain:.35},
 gold:{s:['#e87a3a','#ffb552','#ffe08a','#fff6cc'],m:['#e0a070','#b87c5a','#8a5c4a'],t:['#a06a2e','#e0a03a'],g:['#d8c04a','#b87a42','#84553a','#4c342e'],w:['#fff4cc','#58a0a6','#28566e'],sun:[960,430,120,'#fffde8'],mist:'#ffe0a0'},
 gale:{s:['#20262f','#424c58','#72808a','#a4acac'],m:['#56636e','#434f5a','#313c47'],t:['#2e4540','#4c6658'],g:['#6a7f56','#5f564e','#433f40','#282a30'],w:['#d4e4e8','#5c7c8c','#2c4356'],sun:[1500,220,56,'#d4dce0',2],mist:'#a8b4ba',rain:1},
 volt:{s:['#0e0726','#2c1458','#5a2a8c','#a45ab8'],m:['#452a74','#33205c','#231844'],t:['#2c2c58','#4c3f80'],g:['#5a5a90','#4c3a66','#33284e','#1c1832'],w:['#e0c8ff','#5a48b0','#241c5c'],sun:[420,230,60,'#e8d8ff',1],mist:'#9a7ad0',rain:.8},
 swamp:{s:['#0c1c14','#2c4c24','#7c9a2e','#dcdc6a'],m:['#4c6a34','#38522c','#273d24'],t:['#3a5a24','#7c9a34'],g:['#8aac3a','#5e5a34','#403f2a','#24271e'],w:['#f0f8b0','#4c9474','#1c4a4c'],sun:[1450,280,84,'#fbffc0',1],mist:'#c0cc6a'},
 brim:{s:['#1c0a20','#5c1a30','#c43c34','#ff9a50'],m:['#6c2c40','#4e2034','#341828'],t:['#3a2834','#6a3a3c'],g:['#7a6a4a','#6a4040','#482c34','#281a24'],w:['#dce8ff','#5c74a4','#282c58'],sun:[960,490,130,'#ffd89a'],mist:'#ff8a6a',rain:.6},
 still:{s:['#0a1a3c','#183a68','#3f78a0','#9cc8c4'],m:['#2f5878','#234664','#19344e'],t:['#1f4650','#356c68'],g:['#4a7a68','#3f4c60','#2c364a','#192034'],w:['#d0f4f0','#2f7894','#12384e'],sun:[1410,220,74,'#f4fbff',1],mist:'#8ab8c0',star:.8},
 grin:{s:['#12061c','#451040','#a01c58','#ff6a5a'],m:['#5c1a4a','#42133a','#2a0c2a'],t:['#2a1838','#54204c'],g:['#5a4a5c','#4c2c48','#341f38','#1c1224'],w:['#c8fff0','#2e7c86','#10303e'],sun:[960,330,120,'#ffe4c0',1],mist:'#ff5a7a',rain:.45},
 clear:{s:['#3a9ce8','#8ad0f8','#dcf4f4','#fff6d8'],m:['#a0c8e0','#7ab4b8','#5aa484'],t:['#4aa84c','#94d85c'],g:['#9ade54','#c09058','#8c644c','#523a3a'],w:['#d8fffa','#3cc0dc','#1a78b0'],sun:[1420,230,84,'#fffff0'],mist:'#f4ffff'}
}
const lit=(co,k)=>{const n=parseInt(co.slice(1,7),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
const blend=(a,b,k)=>{const A=parseInt(a.slice(1,7),16),B=parseInt(b.slice(1,7),16);return'#'+[16,8,0].map(s=>round(mix(A>>s&255,B>>s&255,k)).toString(16).padStart(2,'0')).join('')}
// ---------- The lie of the land ----------
const lerpK=(k,x)=>{if(x<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(x<k[i][0]){const u=(x-k[i-1][0])/(k[i][0]-k[i-1][0]);return mix(k[i-1][1],k[i][1],u*u*(3-2*u))}return k.at(-1)[1]}
const ROADY=150,CLIFF=1130,TOPY=-126 // the old road, the far bank and its height
const GP=[[-2600,260],[-1500,420],[-720,440],[-430,400],[-300,270],[-216,112],[-150,10],[130,10],[205,48],[318,146],[336,250],[590,258],[628,150],[1040,150],[1108,140],[1128,-40],[1150,-118],[1240,-126],[2600,-150]]
const GQ=GP.map(q=>q.slice());GQ.splice(8,2,[300,10],[322,40],[324,150])
const bedAt=x=>lerpK(L>=4?GQ:GP,x) // the ground itself, pool included
const groundAt=x=>x>316&&x<632?ROADY:bedAt(x) // where feet go: the pool has a plank bridge over it
const wave=(x,k=1)=>(2.6+7*GUST)*k*(sin(x*.013+T*1.5)+.5*sin(x*.031-T*2.1+1))
// ---------- Sky ----------
const RW=2600
const pine=(x,y,h,co)=>poly([x-h*.24,y,x-h*.08,y-h*.32,x-h*.18,y-h*.32,x-h*.05,y-h*.64,x-h*.12,y-h*.64,x,y-h,x+h*.12,y-h*.64,x+h*.05,y-h*.64,x+h*.18,y-h*.32,x+h*.08,y-h*.32,x+h*.24,y],co)
const ridge=(p,k)=>layer('rg@'+p+'@'+k,RW,600,()=>{const S=VAL[p],co=S.m[k],base=[250,200,120][k],yy=x=>{const a=x/RW*TAU;return 600-base-(k===0?150*abs(sin(a*2+.6))**1.6+60*abs(sin(a*5+1)):k===1?74*sin(a*2+2)+34*sin(a*5):44*sin(a*3+4)+20*sin(a*7))}
 const P=[0,600];for(let x=0;x<=RW;x+=20)P.push(x,yy(x));P.push(RW,600);poly(P,vert(600-base-200,base+200,lit(co,.16),co,lit(co,-.06)))
 if(k===0){for(let x=0;x<RW;x+=20){const y=yy(x);if(y<230)poly([x,y,x+20,yy(x+20),x+20,yy(x+20)+(230-y)*.32*(1+.6*rand(x)),x,y+(230-y)*.3*(1+.6*rand(x+20))],'#ffffff'+(p==='grin'||p==='brim'?'22':'5c'))}for(let i=0;i<26;i++){const x=rand(i*3)*RW,y=yy(x);line(x,y+6,x+40*(rand(i)-.5)+20,y+60+60*rand(i*5),'#ffffff14',7)}}
 else for(let i=0;i<(k===1?120:80);i++){const x=(i+rand(i*3))*RW/(k===1?120:80),h=(k===1?46:84)*(.6+.8*rand(i*7));for(const o of [0,-RW,RW])if(x+o>-60&&x+o<RW+60)pine(x+o,yy(x)+8,h,i%3?lit(co,-.1):lit(co,-.2))}
 if(k===1)for(const x of [560,1720]){const y=yy(x)+6;poly([x-20,y,x+22,y,x+34,600,x-36,600],'#ffffff55');for(let i=0;i<6;i++)line(x-14+i*6,y+6,x-22+i*9,600,'#ffffff44',3)}},.62)
const tileX=(sc,w)=>-(((sc%w)+w)%w)
function haze(y,h,col,a){box(0,y,1920,h,(()=>{const g=c.createLinearGradient(0,y,0,y+h),k=round(a*255).toString(16).padStart(2,'0');g.addColorStop(0,col+'00');g.addColorStop(1,col+k);return g})())}
const cloudPic=d=>layer('cloud'+d,900,480,()=>{for(let i=0;i<30;i++){const u=rand(i*3),q=sin(u*PI);puff(170+560*u,250+30*rand(i*7)-80*q*rand(i),110+130*q,i,.62,d)}},.6)
function sky(p,o={}){usePal(p);const S=VAL[p],z=cam.z,dy=clamp(-(cam.y+130)*.1,-60,120)
 c.drawImage(layer('sky@'+p+'@',32,540,()=>{const g=c.createLinearGradient(0,0,0,400);S.s.forEach((q,i)=>g.addColorStop([0,.4,.76,1][i],q));box(0,0,32,540,g)}),0,0,W,H)
 if(S.star)for(let i=0;i<90;i++){const q=.45+.55*sin(T*1.4+i*2.3);dot(rand(i*3)*1920,rand(i*7)*620+dy*.5,.8+1.5*rand(i*5)**2,'#ffffff');if(i%7===0)lite(rand(i*3)*1920,rand(i*7)*620+dy*.5,16,'#d8ecff',.7*q*S.star)}
 {const [x,y,r,co,k]=S.sun,X=x-cam.x*.03,Y=y+dy;lite(X,Y,r*(k?4.4:6.4),k?blend(co.slice(0,7),'#a9c8ff',.3):co.slice(0,7),k===2?.3:.6);dot(X,Y,r,k===1?radial(X,Y,r*1.05,'#ffffff','#f0f5ff','#c3d2ec'):co);if(k===1)for(const [u,v,q] of [[-.26,-.17,.16],[.22,.25,.2],[.32,-.3,.1]])dot(X+u*r,Y+v*r,q*r,'#a9bfe466')
  if(!k)adding(()=>{for(let i=0;i<9;i++){alpha(.03+.025*sin(T*.7+i*1.9));const a=i*TAU/9+T*.02;poly([X,Y,X+1700*cos(a-.07),Y+1700*sin(a-.07),X+1700*cos(a+.07),Y+1700*sin(a+.07)],co.slice(0,7))}})}
 const dk=['fog','squall','gale','volt','swamp','brim','grin','still'].includes(p)?1:0
 for(let i=0;i<8;i++){const q=.6+.7*rand(i*5+1),x=((rand(i*3)*2900+T*(7+8*q)*(1+GUST*7)-cam.x*.05)%2900)-560;push(x,20+i*46+dy*.7,0,q*1.25,q);alpha((o.clouds??1)*(p==='gale'||p==='volt'?.85:dk?.42:.72));c.drawImage(cloudPic(dk),-70,-120,900,480);pop()}
 const hz=540+(min(WL,170)-cam.y)*z
 for(let k=0;k<3;k++){const f=[.07,.14,.26][k],s=(.8+.2*z)*(1+k*.08),w=RW*s,y=mix(900+dy,hz+40,.3+.2*k),im=ridge(p,k),sc=cam.x*f*z+300*k;let x=tileX(sc,w);for(;x<W;x+=w)c.drawImage(im,x,y-600*s,w,600*s);box(0,y-1,W,max(0,H-y+2),S.m[k]);haze(y-320*s,320*s+1,S.mist,.3-.05*k)}
}
// ---------- Trees and things that stand along the old road ----------
const treePic=(p,k)=>layer('tree@'+p+'@'+k,420,540,()=>{const [a,b]=VAL[p].t;c.translate(210,520);
 if(k===0){poly([-16,6,-10,-150,10,-150,16,6],hor(-16,32,'#a8703e','#5a3622'),K,5);for(const [x,y,r] of [[-80,-190,66],[78,-186,70],[-40,-270,74],[50,-276,70],[0,-340,62],[0,-200,80]])dot(x,y,r+5,K);for(const [x,y,r] of [[-80,-190,66],[78,-186,70],[-40,-270,74],[50,-276,70],[0,-340,62],[0,-200,80]])dot(x,y,r,radial(x-r*.3,y-r*.4,r*1.3,b,a,lit(a,-.35)));for(let i=0;i<16;i++)curve([-90+rand(i*3)*180,-190-150*rand(i*5),-80+rand(i*3)*180,-200-150*rand(i*5),-66+rand(i*3)*180,-190-150*rand(i*5)],lit(b,.25)+'aa',5)}
 else if(k===1){poly([-12,6,-8,-90,8,-90,12,6],hor(-12,24,'#8a5a3a','#4a2c22'),K,5);for(let i=0;i<4;i++){const y=-70-i*84,w=120-i*24;poly([-w,y,-w*.5,y-60,-w*.6,y-60,0,y-140,w*.6,y-60,w*.5,y-60,w,y,w*.4,y+16,0,y+4,-w*.4,y+16],grad(-w,y-140,2*w,150,b,a,lit(a,-.4)),K,5)}}
 else{for(const [q,w] of [[K,30],['#a8784a',20]])curve([0,6,14,-110,-6,-220,24,-330],q,w);for(let i=0;i<8;i++)line(-8+4*(i%3),-20-i*38,14+4*(i%3),-24-i*38,'#5a3a22',3);for(let i=0;i<7;i++){const q=-PI/2+(i-3)*.52,X=24+130*cos(q),Y=-330+90*sin(q)+34*abs(i-3)*.9;blob([24,-336,24+70*cos(q-.12),-340+66*sin(q-.12),X,Y,24+60*cos(q+.2),-318+50*sin(q+.2)],i%2?a:b,K,5,.5)}for(const [x,y] of [[12,-318],[34,-312],[22,-304]])dot(x,y,11,'#8a5a2e',K,3)}},1)
const TREES=[[700,0,.62],[792,1,.7],[868,0,.8],[958,1,.86],[1034,2,.7],[1216,0,.6],[1330,1,.8],[1460,0,.84],[1600,1,.9],[-1180,1,.8]]
function backRow(){ // everything behind the road, which the water will reach one day
 for(const [x,k,s] of TREES){if(x<0)continue;const y=x>CLIFF?bedAt(x)+6:ROADY+4;push(x,y,.018*sin(T*(1.1+2*GUST)+x)*(1+3*GUST),s*(x%4<2?1:-1),s);c.drawImage(treePic(pal,k),-210,-520,420,540);pop()}
 const S=VAL[pal];for(let i=0;i<11;i++){const x=660+i*40;if(rand(i*3)<.35)continue;blob([x-26,154,x-22,130,x-4,118-10*rand(i),x+18,130,x+26,154],i%2?S.t[0]:S.t[1],K,3,.7)}
 // fence and an old mile post
 for(let i=0;i<8;i++){const x=655+i*48,q=ROAD*1.4-i*.05;if(q>.6)continue;push(x,152,q*.8);box(-4,-34,8,36,'#c99a5e',K,2.6,2);pop();if(i<7&&q<.1)for(const y of [-28,-14])line(x,152+y,x+48,152+y,K,6),line(x,152+y,x+48,152+y,'#e0b878',3)}}
// ---------- The ground, cut open ----------
function earth(){const S=VAL[pal],K0=L>=4?GQ:GP,x0=max(-2500,cam.x-960/cam.z-30),x1=min(2500,cam.x+960/cam.z+30),P=[x0,1300],Q=[];for(let x=ceil(x0/12)*12;x<=x1;x+=12)Q.push(x,bedAt(x));Q.push(x1,bedAt(x1));P.push(x0,bedAt(x0),...Q,x1,1300)
 poly(P,vert(-130,800,S.g[1],S.g[1],S.g[2],S.g[3],S.g[3]));c.save();c.beginPath();for(let i=0;i<P.length;i+=2)i?c.lineTo(P[i],P[i+1]):c.moveTo(P[i],P[i+1]);c.closePath();c.clip()
 for(let j=0;j<5;j++){const R=[];for(let x=x0;x<=x1+30;x+=40)R.push(x,bedAt(x)*.6+90+j*92+16*sin(x*.006+j*2)+8*sin(x*.02+j));curve(R,j%2?lit(S.g[2],-.16)+'88':lit(S.g[1],.12)+'55',10+j*4)}
 for(let i=0;i<110;i++){const x=-1300+i*27+20*rand(i),y=bedAt(x)+34+rand(i*7)*330,r=6+17*rand(i*11);if(x<x0-20||x>x1+20)continue;blob([x-r,y,x-r*.4,y-r*.7,x+r*.7,y-r*.6,x+r,y+r*.2,x,y+r*.6],i%3?lit(S.g[2],-.12):lit(S.g[2],.2),i%2?K+'77':null,2.4)}
 for(const [x,y,a] of [[-620,560,.3],[720,330,-.2],[930,480,.5],[60,470,.1]]){push(x,y,a);const co=lit(S.g[1],.45);line(-34,0,34,0,co,7);for(const d of [-1,1])for(const e of [-1,1])dot(d*36,e*5,7,co);for(let i=0;i<4;i++)curve([-18+i*12,-1,-22+i*12,15,-15+i*12,24],co,4.4);pop()}
 {push(860,392,-.12);const co=lit(S.g[1],.5);dot(0,0,24,co,null,0,20);box(-11,12,22,13,co,null,0,3);dot(-9,0,6,S.g[3]);dot(9,0,6,S.g[3]);pop()}
 c.restore();const g=[];for(let i=0;i<Q.length;i+=2)g.push(Q[i],Q[i+1]);pathL(g,K,7)
 // grass wherever it is above the water line
 for(let x=ceil(x0/9)*9;x<=x1;x+=9){const y=bedAt(x);if(y>200||x>-260&&x<322&&L>=2&&x<(L>=4?330:-190)||x>1096&&x<1152)continue;line(x-6,y+4,x+6,bedAt(x+6)+4,S.g[0],10)}
 for(let x=ceil(x0/17)*17;x<=x1;x+=17){const y=bedAt(x);if(y>200||x>1096&&x<1152||L>=2&&x>-262&&x<(L>=4?330:-150)||x>630&&x<1100&&rand(x)<.7)continue;const h=9+9*rand(x*3),w=3*sin(T*2.2+x*.05)*(1+2.5*GUST);for(const d of [-3,0,3])line(x+d,y+3,x+d*1.8+w,y-h+abs(d)*1.4,rand(x+d)<.5?S.g[0]:lit(S.g[0],-.2),2.6)}
}
function oldRoad(){ // the paved way out of the tunnel, the plank bridge, and the tunnel itself
 const S=VAL[pal]
 {push(CLIFF-12,ROADY);blob([-52,6,-56,-92,-34,-146,8,-160,40,-150,46,6],'#0b0718',K,8,.3);for(let i=0;i<7;i++){const a=PI*1.06+i*.3;push(-4+62*cos(a),-70+86*sin(a),a+PI/2);box(-15,-14,30,27,i%2?'#a9a4b0':'#8a8596',K,4,5);pop()}for(const y of [-60,-28,0])box(-76,y-22,28,30,'#97929f',K,4,5);box(-46,-196,92,30,'#c99a5e',K,4.4,4);label('OLD ROAD',0,-181,18,'#3a1f14',null,0,'center',F1);pop();lite(CLIFF-26,ROADY-60,90,'#7a3aff',.25)}
 for(let i=0;i<11;i++){const x=628+i*43,q=sat(ROAD*2.2-(1-i/10)*.9);if(q>=1)continue;push(x+22+520*q*q,ROADY+6-60*q+190*q*q,q*(2.4+i%3)*(i%2?1:-1));poly([-22,-7,22,-7,20,13,-20,13],vert(-7,20,'#8a8794','#5a5666'),K,3);line(-9,-3,9,-3,'#ffe08a',3.6);pop()}
 if(L<13||ROAD<1)for(let i=0;i<9;i++){const x=(L>=7?500:322)+i*(L>=7?14.6:34.4),q=sat(ROAD*2.6-i*.12);if(q>=1)continue;push(x+16+560*q*q,ROADY+2-50*q+170*q*q,q*(3+i%3)*(i%2?-1:1));box(-17,-3,34,11,i%2?'#c08a52':'#a8743e',K,2.8,2);pop()}
 if(ROAD<.3)for(const x of L>=7?[560]:[400,500,590])box(x-6,ROADY+8,12,106,hor(x-6,12,'#a8743e','#5a3622'),K,3)
}
// ---------- Water ----------
const inkWater=(x0,x1,y,front)=>{const S=VAL[pal],P=[x0,1300];for(let x=x0;x<x1;x+=12)P.push(x,y+wave(x));P.push(x1,y+wave(x1));const lo=x=>max(bedAt(x)+3,y+wave(x));for(let x=x1;x>x0;x-=12)P.push(x,lo(x));P.push(x0,lo(x0));return P}
let XRW=324
function waterBack(){const S=VAL[pal],xa=max(-2500,cam.x-960/cam.z-40),xb=min(2500,cam.x+960/cam.z+40),xl=L>=2?-236:-140
 if(xa<xl)poly(inkWater(xa,xl,WL-7),vert(WL,430,blend(S.w[0],S.w[1],.45),S.w[1],S.w[2]));if(xb>300)poly(inkWater(300,xb,WR-7),vert(WR,360,blend(S.w[0],S.w[1],.45),S.w[1],S.w[2]))}
function waterFront(){const S=VAL[pal],xa=max(-2500,cam.x-960/cam.z-40),xb=min(2500,cam.x+960/cam.z+40),xl=L>=2?-262:-140
 const sheet=(a,b,y)=>{if(b<=a)return;const P=inkWater(a,b,y);c.save();c.beginPath();for(let i=0;i<P.length;i+=2)i?c.lineTo(P[i],P[i+1]):c.moveTo(P[i],P[i+1]);c.closePath();c.clip();box(a,y-30,b-a,1400,vert(y,420,S.w[1]+'88',S.w[1]+'aa',S.w[2]+'cc'));
   adding(()=>{for(let i=0;i<9;i++){const x=((i*233+T*16)%2600)-1100;alpha(.06+.05*sin(T*.8+i));poly([x,y,x+46,y,x+10,y+520,x-90,y+520],S.w[0])}})
   for(let i=0;i<26;i++){const x=((rand(i*3)*2800+T*(14+20*rand(i))*(a>0?1:-1))%2800+2800)%2800-1300,v=y+24+rand(i*7)*280;if(x>a&&x<b)curve([x-26,v,x-8,v-5,x+8,v+2,x+26,v-3],S.w[0]+(i%2?'44':'2a'),4)}c.restore()
   let Q=[];const fl=()=>{if(Q.length>5){curve(Q,K,9);curve(Q,S.w[0],5.4);curve(Q.map((v,i)=>i%2?v+9:v),'#ffffff55',3)}Q=[]};for(let x=a;x<b+12;x+=12){const u=min(x,b);if(bedAt(u)>y+2)Q.push(u,y+wave(u));else fl()}fl()
   for(let x=ceil(a/90)*90;x<b;x+=90){const u=x+30*sin(T*.7+x);if(u>a&&u<b&&bedAt(u)>y+20)curve([u-24,y+wave(u-24)+15,u,y+wave(u)+11,u+24,y+wave(u+24)+15],'#ffffff77',3.4)}}
 sheet(xa,xl,WL);sheet(max(XRW,xa),xb,WR)
 let sh=xl;if(L<2)while(sh>-300&&bedAt(sh)<WL+4)sh-=6;for(const [x,y,on] of [[sh,WL,1],[XRW,WR,WR<140]])if(on)for(let i=0;i<5;i++)dot(x+(x<0?-1:1)*(6+11*i),y+wave(x)+4+3*sin(T*3+i*2),8-i,'#ffffff',S.w[1],1.6)}
// ---------- Small things in the water ----------
function fish(x,y,s,co,d=1,ph=0){push(x,y,0,s*d,s);const w=.35*sin(T*11+ph);poly([-13,0,-24,-8+8*w,-21,0+4*w,-24,8+8*w],lit(co,-.2),K,1.8);blob([-15,0,-6,-9,8,-7,16,0,8,7,-6,9],co,K,2,.5);dot(8,-2,2.4,'#fff',K,1);dot(8.6,-2,1.1,K);line(-1,-6,-1,6,'#ffffff66',2);pop()}
function bubbles(x,y,n,o={}){const h=o.h??260,w=o.w??30,sp=o.sp??.45,r=o.r??7,a=o.a??1;for(let i=0;i<n;i++){const e=(T*sp*(.7+.6*rand(i*3))+rand(i*7+floor(x)))%1,X=x+(rand(i+floor(x))-.5)*w+10*sin(e*12+i)-(o.drift??0)*e*e;bub(X,y-h*e,r*(.4+.9*rand(i*5))*(.5+.6*e),a*(1-E(.75,1,e)))}}
function bub(x,y,r,a=1){if(a<=.02||r<.6)return;dot(x,y,r,'#e8fbff'+(a>.6?'44':'22'),r>4?'#dff8ff':'#dff8ffcc',max(1.1,r*.16));if(r>3)dot(x-r*.35,y-r*.38,r*.24,'#ffffff')}
const splashBub=(t0,x,y,s=1,n=16)=>{const q=T-t0;if(q<0||q>1.5)return;for(let i=0;i<n;i++){const a=rand(i+t0)*TAU,d=(40+130*rand(i*3+t0))*s*(1-exp(-4*q));bub(x+cos(a)*d,y+sin(a)*d*.7-110*q-90*q*q,(4+11*rand(i*7))*s,1-E(.7,1.5,q))}}
// a crown of water thrown up at (x,y), s=1 for one zombie
function splash(t0,x,y,s=1){const q=T-t0;if(q<0||q>1.25)return;const S=VAL[pal],n=9+round(5*s),k=1-E(.75,1.25,q);for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,v=(150+150*rand(i*3+t0))*(1-.45*abs(u))*sqrt(s),X=x+u*(24+130*q)*s,Y=y-v*q*2+360*q*q,r=(5+8*rand(i*5+t0))*sqrt(s)*k;if(Y<y+8&&r>.8){dot(X,Y,r,S.w[0],K,2.2);dot(X-r*.25,Y-r*.3,r*.35,'#ffffff')}}
 if(q<.55){const g=sin(q/.55*PI),z=sqrt(s);for(let i=0;i<7;i++){const u=(i-3)/3,h=(34+58*rand(i*3+t0))*z*g*(1.25-.6*abs(u)),b=x+u*30*s,w=(8+4*rand(i))*z,tx=b+u*(26+60*q)*s;blob([b-w,y+6,b-w*.7+(tx-b)*.4,y-h*.5,tx,y-h,b+w*.7+(tx-b)*.5,y-h*.45,b+w,y+6],i%2?S.w[0]:'#ffffff',K,2.8,.55)}blob([x-46*s,y+8,x-24*s,y-8*g*z,x,y-13*g*z,x+24*s,y-8*g*z,x+46*s,y+8],'#ffffff',K,2.8,.6)}
 const r=(20+110*q)*s;push();alpha(k);dot(x,y+4,r,null,'#ffffff',4,r*.22);pop()}
// a blast above water: flash, fire, smoke, ring
function blast(x,y,t,r,sd=0){if(t<0||t>1.6)return;const u=1-exp(-9*t);if(t<.35){const k=(1-t/.35)**2;lite(x,y,r*4,'#ffcf6a',.9*k);dot(x,y,r*(.5+1.1*u),'#fff6d0'+(t<.1?'':'aa'),null)}
 for(let i=0;i<9;i++){const a=rand(i+sd)*TAU,d=r*(.2+.8*rand(i*3+sd))*u;puff(x+cos(a)*d,y+sin(a)*d*.8-50*t-60*t*t,r*(.7+1.1*t)*(.7+.5*rand(i*5)),i+sd,.75*(1-E(.5,1.5,t)),i%3?1:0)}
 spr('ex'+(1+abs(sd)%2),x,y,r*2.5*(.4+.7*u),0,sd+t,1-E(.14,.45,t));if(t<.5)shock(x,y,t,r*2.4,'#ffe6b0')
 for(let i=0;i<12;i++){const a=rand(i*3+sd)*TAU,v=r*(2+3*rand(i*7+sd)),X=x+cos(a)*v*t,Y=y+sin(a)*v*t+420*t*t;if(t<.8)dot(X,Y,(3+4*rand(i))*(1-t/.8),i%2?'#ffd24a':'#ff7a1e')}}
// water set free: a jet out of (x,y), then a roller along the road. t0 opened, t1 shut
function flush(t0,t1,x,y,o={}){const q=T-t0;if(q<0||T>t1+3)return;const S=VAL[pal],on=E(t0,t0+.35,T)*(1-E(t1-.3,t1+.2,T)),X1=o.to??600,Y1=o.gy??ROADY,k=o.k??1,al=(o.arc??1)
 if(on>.01){const U=min(1,q/.4),at=u=>[mix(x,X1,u),mix(y,Y1-30*k,u)-190*u*(1-u)*al*(1+.4*k)],A=[],B=[],n=18;for(let i=0;i<=n;i++){const u=i/n*U,[px,py]=at(u),w=on*k*(19+30*u**.8)*(1+.06*sin(T*31+i*1.7));A.push(px,py-w);B.unshift(px,py+w*(1+.25*u))}const R=[...A];for(let i=0;i<B.length;i+=2)R.push(B[i],B[i+1]);poly(R,vert(min(y,Y1)-150*k,260*k,S.w[0],blend(S.w[0],S.w[1],.55),S.w[1]),K,6);
  for(let j=0;j<7;j++){const u0=(T*2.3+j/7)%1,G=[];for(let i=0;i<5;i++){const u=min(1,u0+i*.055)*U,[px,py]=at(u);G.push(px,py+(j%5-2)*9*k*(.6+u))}curve(G,j%2?'#ffffff':S.w[0],5+2*k)}
  if(q>.35){const fo=(i,r0)=>{const e=(T*1.7+i*.37)%1,a=PI*(1.02+.96*rand(i*3)),d=(14+58*rand(i*5))*k*(.5+e),r=r0*(1.15-.62*e)*k;return[X1+20*k+cos(a)*d*1.35,Y1-8+sin(a)*d*.95+50*e*e*k,r]};const E1=at(1);for(const m of [4,0])for(let i=0;i<6;i++){const v=(i/5-.42)*96*k;dot(E1[0]+(6+7*sin(T*17+i*2)+12*(i%2))*k,E1[1]+v,(17+4*sin(T*13+i))*k+m,m?K:'#ffffff')}for(let i=0;i<20;i++){const [a,b,r]=fo(i,24);dot(a,b,r+4,K)}for(let i=0;i<20;i++){const [a,b,r]=fo(i,24);dot(a,b,r,i%3?'#ffffff':S.w[0])}}}
 roller(t0+.35,t1,X1-40,o.end??1090,Y1,o.h??96,o.v??430)}
function roller(t0,t1,x0,x1,gy,h0,v){const q=T-t0;if(q<0)return;const S=VAL[pal],X=x0+v*q,al=1-E(t1+.8,t1+2.6,T);if(al<=.01)return;const hd=min(X,x1),tail=T>t1?x0+v*(T-t1)*.8:x0,h=h0*al*(X>x1?max(0,1-(X-x1)/500):1);if(hd-tail<20||h<3)return
 const P=[tail,gy+8],Q=[];const n=22;for(let i=0;i<=n;i++){const x=mix(tail,hd,i/n),e=i/n,y=gy-h*(.34+.18*sin(x*.02-T*7)+.62*E(.7,.96,e))*E(0,.12,e);P.push(x,y);Q.push(x,y)}
 if(X<x1){P.push(hd+46,gy-h*1.02,hd+66,gy-h*.72,hd+40,gy-h*.6,hd+52,gy+8);Q.push(hd+46,gy-h*1.02,hd+66,gy-h*.72)}else P.push(hd,gy+8);poly(P,vert(gy-h,h,S.w[0],S.w[1],S.w[2]),K,6);curve(Q.map((v,i)=>i%2?v+9:v),'#ffffff',6)
 if(X<x1)for(let i=0;i<13;i++){const e=(T*3+i/13)%1;dot(hd+34+60*e*(rand(i)+.3),gy-h*(.5+.7*rand(i*3))-26*e+60*e*e,(11-8*e)*h/90,'#ffffff',S.w[1],2)}}
function weather(o={}){ // rain, sparks of light and drifting leaves, in screen space
 const S=VAL[pal],R=o.rain??S.rain??0,w=.16+.5*GUST;if(R>0){c.save();c.globalAlpha=.5;for(const [n,l,s,wd] of [[90,34,1500,2],[46,60,2300,3.4]]){c.beginPath();for(let i=0;i<n*R;i++){const y=((rand(i*7+n)*1400+T*s*(.8+.4*rand(i)))%1400)-160,x=((rand(i*3+n)*2400-y*w)%2400+2400)%2400-240;c.moveTo(x,y);c.lineTo(x-l*w,y+l)}c.strokeStyle='#e4f0ff';c.lineWidth=wd;c.stroke()}c.restore()}
 const n=o.leaf??12;for(let i=0;i<n;i++){const z=.6+.8*rand(i*3),x=((rand(i*7)*2300+T*(26+160*GUST)*z*(1+rand(i))-cam.x*z*cam.z*.5)%2300+2300)%2300-190,y=((rand(i*11)*1300+T*(22+20*rand(i))*z-cam.y*z*.4)%1300+1300)%1300-100+20*sin(T*1.3+i);push(x,y,T*(1+rand(i))+i,z);alpha(.8);poly([-9,0,0,-5,9,0,0,5],i%2?S.t[1]:S.t[0],K,1.6);pop()}
 if(o.fog??0){for(let i=0;i<9;i++){const x=((i*330+T*24*(i%2?1:-.7))%2700+2700)%2700-400;puff(x,o.fogY??(700+90*(i%3)),620,i,o.fog*.5)}}}
