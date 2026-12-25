
// ===================== Inside the volcano =====================
const W=1920,H=1080,{ceil}=Math
const ISL0=-600,ISL1=640,RIM=-1260 // the rock island and the west rim, joined by a stone bridge
const RAV0=1e9,RAV1=1e9,BED=900
let cam={x:0,y:-200,z:1},wind=.3,storm=0
let UP=0,IY=0,LAV=330,BRK=0,DECK=0,cool=0,erupt=.35 // island sunk by · lava surface · bridge broken · steel deck · crust 0..1 · fountain of the big cone
// Stored still pictures. Only the ones in use are kept: past 128 MB the picture not drawn for the longest time is given back
// (it is drawn again, the same, when a later level needs it). Without this a full export filled the memory of the graphics card.
const LAYER={},USED={};let DRAWN=0,HELD=0
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=128*1048576)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=128*1048576||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// s sky ramp · m crater walls far→near · f near rocks · g top of the island · r rock · sun [x,y,r,colour,kind]
const SKY={
 dusk:{s:['#1c1648','#5a2f7a','#d8586a','#ffb46a'],m:['#6a3f78','#4a2c62','#33204a'],f:['#5a4a6e','#40345a','#2a2342'],g:['#8a7a8e','#645670','#423a54'],r:['#6e5f78','#4a3f5c','#2b2440'],sun:[420,470,92,'#ffe0a0',0],mist:'#ff9a7a'},
 peach:{s:['#4a78b0','#a9a4cc','#ffc2a0','#fff0c4'],m:['#c79a9e','#a07684','#74566c'],f:['#8a7280','#665264','#453a50'],g:['#b8a48e','#8f7a70','#5f5054'],r:['#95817e','#6b5a62','#433946'],sun:[1500,300,70,'#fffbe0',0],mist:'#ffd8b8'},
 teal:{s:['#041a26','#0c4450','#2a8a84','#a9dcae'],m:['#2f6a6c','#1f4e56','#143640'],f:['#355a5e','#233f48','#142a34'],g:['#5f7a72','#435a58','#2a3c42'],r:['#54666a','#38474f','#1f2a34'],sun:[1460,210,60,'#dff6e6',1],mist:'#7ad0b8'},
 blaze:{s:['#7a2418','#e0641e','#ffb63a','#fff0a0'],m:['#c0602c','#8f4028','#5e2a26'],f:['#8a4a34','#5f3230','#3a2028'],g:['#b98a4a','#8a5f38','#5a3e32'],r:['#94603e','#653f36','#3a262a'],sun:[480,360,110,'#fffbd0',0],mist:'#ffd27a'},
 frost:{s:['#1e62a8','#5fb0dc','#c4ecf2','#ffffff'],m:['#8ab8d0','#6494b4','#456f92'],f:['#6f8ca4','#4f6a84','#334a64'],g:['#b4c4cc','#8698a8','#566a80'],r:['#7e8ea0','#586880','#333f58'],sun:[1480,220,64,'#ffffff',0],mist:'#e8fbff'},
 ash:{s:['#3a332f','#6e6258','#a8937c','#d9c09a'],m:['#8a7a6c','#695c54','#4b423e'],f:['#6a5f58','#4c4442','#322d30'],g:['#a89c90','#7c7068','#544b4a'],r:['#857a72','#5c5452','#363134'],sun:[1400,300,60,'#ffd9a0',2],mist:'#cdb89c'},
 crack:{s:['#2a0630','#8a1650','#ff4a4a','#ffb46a'],m:['#8a2a54','#621d48','#40163a'],f:['#6a3050','#481f3e','#2c142e'],g:['#a06a6a','#744a56','#4a3042'],r:['#7f4c5c','#56334a','#301d34'],sun:[960,520,120,'#ffe09a',0],mist:'#ff7a6a'},
 night:{s:['#03051c','#0d1a48','#28407e','#7a74a8'],m:['#33457a','#22315e','#162144'],f:['#3a4668','#27304e','#171d38'],g:['#5f6a86','#434c68','#2a314c'],r:['#4d5676','#333b58','#1c2240'],sun:[1480,190,72,'#f2f6ff',1],mist:'#8f9ae0'},
 storm:{s:['#07100e','#1c3430','#48685a','#a4b088'],m:['#45605a','#304640','#1f302e'],f:['#40544e','#2c3c3a','#1a2626'],g:['#6e7a68','#4e584e','#313a38'],r:['#59645e','#3c4644','#212a2c'],sun:[1500,190,58,'#d9e6d0',2],mist:'#a9b894'},
 dawn:{s:['#3a4aa8','#a884d0','#ffb0b0','#ffeec8'],m:['#c08fbe','#9470a4','#6b5284'],f:['#8a7296','#655274','#443a58'],g:['#b9a4ac','#8c7888','#5e5068'],r:['#92809a','#685a78','#40384e'],sun:[960,470,92,'#fffbe0',0],mist:'#ffe0d8'},
 violet:{s:['#0e0628','#3a1470','#9a2f8a','#ff8a6a'],m:['#6a3a90','#4a2870','#301a50'],f:['#574078','#3c2b5a','#241b3e'],g:['#867a9c','#5f5578','#3c3654'],r:['#695a86','#483d62','#292342'],sun:[1470,250,80,'#ffd9f0',1],mist:'#d97ab8'},
 sulfur:{s:['#1a2408','#5a6a14','#c9b82a','#fff2a0'],m:['#8a8a3a','#64662c','#424522'],f:['#6e6c3c','#4e4d30','#323224'],g:['#aaa05a','#7c7446','#524d36'],r:['#84805a','#5a5744','#353430'],sun:[430,300,80,'#fffbd0',0],mist:'#e8e07a'},
 sea:{s:['#0f3f6e','#3f92a8','#ff9a4a','#ffe08a'],m:['#5f7f90','#446070','#2e4354'],f:['#5a6878','#414c5e','#2a3244'],g:['#94968e','#6a6e70','#444a54'],r:['#6e747e','#4b515e','#2b303e'],sun:[1420,480,104,'#fff0b0',0],mist:'#ffbe8a'},
 still:{s:['#0a0f18','#1c2a38','#3a4c58','#6e7a78'],m:['#34424c','#253039','#182028'],f:['#38424c','#272f38','#191f28'],g:['#5a6268','#40474e','#2a3038'],r:['#4a5058','#31373f','#1b2028'],sun:[1420,210,48,'#c4ccd0',1],mist:'#7a8a90'},
 king:{s:['#0c0206','#3f0710','#b0200e','#ff8a2a'],m:['#6a1c1c','#461318','#2a0c14'],f:['#54262a','#38181f','#200e18'],g:['#7a544e','#563a3c','#38262e'],r:['#5e3c40','#3e272e','#22141e'],sun:[960,300,130,'#170408',3],mist:'#ff5a2a'},
 clear:{s:['#2a7cc8','#7cc6ec','#d4f0f0','#fff8d8'],m:['#9ab4c4','#7490a4','#546c84'],f:['#74889a','#546678','#3a485c'],g:['#a8c47a','#7c9a60','#55704e'],r:['#7c8490','#565e6e','#343a4c'],sun:[1460,230,80,'#fffbe0',0],mist:'#f0fbff'}
}
const LAVA=['#fff2a0','#ffc22e','#ff7a14','#d63a0c','#7a1a10','#2c0c12']
function skyLayer(p){return layer('sky'+p,480,270,()=>{const g=c.createLinearGradient(0,0,0,232);SKY[p].s.forEach((q,i)=>g.addColorStop([0,.42,.78,1][i],q));box(0,0,480,270,g)})}
function starLayer(){return layer('stars',1920,760,()=>{for(let i=0;i<300;i++){const x=rand(i*3)*1920,y=rand(i*7)**1.4*740,r=.5+1.5*rand(i*11)**3;dot(x,y,r,i%9?'#ffffff':'#ffe6b0');if(r>1.5)glow(x,y,r*7,'#cfe6ff',.6)}})}
// the great cone in the middle of the picture, with a bitten rim
function cone(p){return layer('cone'+p,1500,760,()=>{const S=SKY[p];poly([0,760,150,640,330,500,470,330,560,170,610,60,640,70,680,40,730,66,790,36,850,64,890,48,940,150,1030,310,1180,480,1350,640,1500,760],vert(40,720,S.m[1],S.m[0],S.m[0]))
 poly([780,60,890,48,940,150,1030,310,1180,480,1350,640,1500,760,980,760,900,480,830,250],'#0a08202e');for(let i=0;i<13;i++){const x=600+i*22;curve([x,90+20*(i%3),x+(x-750)*.5,300,x+(x-750)*1.4,560,x+(x-750)*2.2,760],i%2?'#ffffff14':'#0a082022',7)}
 poly([600,76,640,70,680,40,730,66,790,36,850,64,900,60,860,100,740,112,640,102],'#2a0a10');dot(750,84,0,null)})}
function walls(p,k){return layer('wl'+p+k,2800,560,()=>{const S=SKY[p],h=[330,300,210][k],n=[34,26,30][k] // basalt columns
 for(let i=0;i<=n;i++){const w=2800/n*1.1,x=i*2800/n-w*.3,q=.55+.45*sin(i*[.5,.72,.9][k]+k*2)*sin(i*.23+k)+.35*rand(i*7+k),H2=h*max(.25,q),y=560-H2
  poly([x,560,x+4,y+10,x+w*.3,y-8-10*rand(i),x+w*.72,y+2,x+w,y+16,x+w,560],vert(y,H2,S.m[k],S.m[min(2,k+1)]));poly([x+w*.6,560,x+w*.62,y+4,x+w,y+16,x+w,560],'#0a08202a');for(let j=1;j<4;j++){const v=y+H2*(j*.23+.1*rand(i+j));line(x+4,v,x+w*.6,v+6,'#ffffff12',3)}line(x+3,y+12,x+w*.3,y-6,'#ffffff22',3)}
 if(k===2)for(let i=0;i<30;i++){const x=rand(i*3)*2800,r=14+34*rand(i*5);blob([x-r,560,x-r*.7,560-r*.9,x+r*.2,560-r*1.2,x+r,560-r*.5,x+r*1.2,560],S.m[2])}})}
let PS=[],beacons=()=>1,pal='dusk'
function haze(y,h,col,a){box(0,y,1920,h,(()=>{const g=c.createLinearGradient(0,y,0,y+h),k=round(a*255).toString(16).padStart(2,'0');g.addColorStop(0,col+'00');g.addColorStop(1,col+k);return g})())}
const FALLS=[[330,1],[1010,2],[1730,1],[2280,2]]
function sky(p,o={}){
 pal=p;const S=SKY[p],dy=clamp((cam.y+260)*-.07,-40,150);c.drawImage(skyLayer(p),0,0,W,H)
 const st=o.stars??({night:1,violet:.6,king:.2,dusk:.35,still:.4,teal:.3}[p]||0);if(st>0){push(0,dy*.5);alpha(st);c.drawImage(starLayer(),0,0);pop()}
 {const [x,y,r,co,k]=S.sun,X=x-cam.x*.03,Y=y+dy;if(k===3){lite(X,Y,r*3.4,'#ff5a2a',.8);dot(X,Y,r*1.09,'#ffb46a');dot(X,Y,r,co)}else{lite(X,Y,r*(k===1?4:6),k===1?'#a9c8ff':co,k===2?.25:.62);dot(X,Y,r,k===1?radial(X,Y,r*1.05,'#ffffff','#eef4ff','#b9cdee'):co);if(k===1)for(const [u,v,q] of [[-22,-14,13],[18,20,17],[26,-24,8]])dot(X+u,Y+v,q,'#a9bfe466')}}
 const hz=540+(LAV-90-cam.y)*cam.z,s0=.86+.14*cam.z
 // the cone, its fountain and its smoke
 {const X=1240-cam.x*.05*cam.z,Y=mix(820+dy,hz,.35),w=1500*s0*.92,h=760*s0*.92,cy=Y-h+84*s0*.92,on=erupt;for(let i=0;i<12;i++){const e=(T*.045+i/12)%1;puff(X+(40+260*e)*(i%2?1:-1)*.5+e*150+20*sin(i),cy-20-560*e*(.6+.4*on),130+430*e,i,(.75-.5*e)*(p==='frost'||p==='clear'||p==='peach'?.5:.9),1)}
  if(on>.02){lite(X,cy,300*s0*(.7+.6*on),'#ff7a2a',.8);for(let i=0;i<34*on;i++){const e=(T*(.5+.2*rand(i))+rand(i*3))%1,a=-PI/2+(rand(i*7)-.5)*1.1,v=(180+230*rand(i*5))*(.5+.7*on)*s0;dot(X+cos(a)*v*e*1.2,cy+sin(a)*v*e*1.6+260*s0*e*e,(6-4*e)*s0,i%2?'#ffd24a':'#ff7a1e')}}
  c.drawImage(cone(p),X-w/2,Y-h,w,h)
  for(let i=0;i<3;i++){const x=X+(i-1)*62*s0,l=(300+90*i)*s0*(.35+.65*min(1,on+.3)),P=[x,cy+10,x+(i-1)*40*s0+10*sin(i*3),cy+l*.35,x+(i-1)*90*s0+14*sin(i*5),cy+l*.7,x+(i-1)*150*s0,cy+l];curve(P,'#ff5a14',13*s0*(.5+.6*on));curve(P,'#ffc23a',5*s0*(.5+.6*on))}lite(X,cy+130*s0,240*s0,'#ff5a1e',.35*(.4+on))}
 // slow ash clouds
 const cl=layer('cloud'+(['ash','king','storm','crack','night'].includes(p)?1:0),700,260,()=>{for(let i=0;i<26;i++){const u=rand(i*3),q=sin(u*PI);puff(90+520*u,150+34*rand(i*7)-60*q*rand(i),120+120*q,i,.5,['ash','king','storm','crack','night'].includes(p)?1:0)}})
 for(let i=0;i<7;i++){const z=.6+.7*rand(i*5+1),x=((rand(i*3)*2900+T*(6+9*z)*(1+storm*5)-cam.x*.05)%2900)-520;push(x,50+i*44+dy*.7,0,z*1.2,z);alpha((p==='ash'||p==='storm'?.7:p==='night'?.22:.36)*(o.clouds??1));c.drawImage(cl,0,-60);pop()}
 for(let k=0;k<3;k++){const f=[.09,.15,.24][k],s=.8+.2*cam.z,y=mix(850+dy,hz,.5+.25*k)+8,m=walls(p,k),w=2800*s,x0=960-w/2-cam.x*f*cam.z;c.drawImage(m,x0,y-560*s,w,560*s)
  for(const [fx,fk] of FALLS)if(fk===k){const X=x0+fx*s,h=(170+60*k)*s,g=c.createLinearGradient(X-13*s,0,X+13*s,0);g.addColorStop(0,'#c93a0c');g.addColorStop(.5,'#ffd24a');g.addColorStop(1,'#d6460e');box(X-12*s,y-h,24*s,h,g);for(let i=0;i<4;i++){const e=(T*.8+i/4)%1;line(X-6*s+i*4*s,y-h+h*e,X-6*s+i*4*s,y-h+h*min(1,e+.16),'#fff6c0',2.6*s)}lite(X,y-h*.5,h*.8,'#ff7a1e',.45);lite(X,y,70*s,'#ffb03a',.8)}
  haze(y-120,130,S.mist,.32)}
 lakeFar(hz)
}
// the lake behind the island: a narrow band that catches the light
function lakeFar(hz){const y1=540+(LAV-cam.y)*cam.z,S=SKY[pal];if(hz>1080)return;const k=1-cool;box(0,hz,1920,max(2,1090-hz),cool>.9?'#2a262e':(()=>{const g=c.createLinearGradient(0,hz,0,max(hz+20,y1+40));g.addColorStop(0,'#c23a10');g.addColorStop(.5,'#ff7a1a');g.addColorStop(1,'#e8520e');return g})());if(cool>0&&cool<=.9){push();alpha(cool);box(0,hz,1920,max(2,1090-hz),'#2a262e');pop()}
 for(let i=0;i<34;i++){const q=rand(i*3),y=mix(hz+3,y1,q),x=((rand(i*7)*2300+T*(4+16*q)-cam.x*(.3+.6*q)*cam.z)%2300+2300)%2300-190,w=(24+90*q)*cam.z;line(x,y,x+w,y+1,i%3?'#ffd24a':'#5a1a16',(1.6+3.4*q)*(i%3?k:1)+.3)}
 lite(960,hz,900,'#ff8a2a',.34*k,120)}
function rockFace(P,p,w,h,sd){ // fills a rock shape already given as a point list, with columns, cracks and a lit top
 const S=SKY[p];poly(P,vert(0,h*.8,...S.r));c.save();c.beginPath();c.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)c.lineTo(P[i],P[i+1]);c.closePath();c.clip()
 for(let i=0;i<w/38;i++){const x=i*38+12*rand(i+sd),y=30+20*rand(i*3+sd),l=120+h*.6*rand(i*5+sd);box(x,y,34,l,i%2?'#ffffff0d':'#0a061a24');line(x,y,x,y+l,'#0a061a55',2.6);for(let j=0;j<3;j++){const v=y+l*(.2+.3*j)*rand(i+j+sd);line(x+2,v,x+32,v+5,'#0a061a44',2)}}
 for(let i=0;i<w*h/16000;i++){const x=rand(i*3+sd)*w,y=50+rand(i*7+sd)*h,r=9+20*rand(i*5);blob([x-r,y,x-r*.6,y-r*.6,x+r*.3,y-r*.7,x+r,y-r*.1,x+r*.6,y+r*.6,x-r*.4,y+r*.55],i%3?S.r[1]:S.r[0],'#0a061a55',2.4);curve([x-r*.6,y-r*.3,x,y-r*.5,x+r*.5,y-r*.3],'#ffffff22',2)}
 for(let i=0;i<w/150;i++){const x=rand(i*11+sd)*w,y=h*(.3+.4*rand(i*3+sd)),q=[x,y];for(let j=1;j<5;j++)q.push(x+(rand(i+j*3+sd)-.5)*70,y+j*h*.09);curve(q,'#ff5a14',6);curve(q,'#ffc23a',2.4)}
 c.restore()}
function topSoil(x0,x1,p,sd){const S=SKY[p],n=round((x1-x0)/22),G=[x1,8];for(let i=0;i<=n;i++)G.push(mix(x1,x0,i/n),34+(i%2?16:3)*(.5+rand(i*3+sd)));G.push(x0,8);poly(G,vert(6,50,S.g[1],S.g[2]),K,4);poly([x0,6,x1,6,x1,20,x0,20],S.g[0]);for(let i=0;i<(x1-x0)/24;i++){const x=mix(x0,x1,rand(i*3+sd)),r=4+9*rand(i*5+sd);blob([x-r,14,x-r*.6,14-r*.9,x+r*.5,14-r,x+r,14],i%3?S.g[1]:S.g[0],'#0a061a77',1.8)}}
const islandPic=p=>layer('isl'+p,1300,760,()=>{const P=[24,20,1276,20,1262,90,1280,160,1236,250,1200,360,1150,450,1130,560,1080,760,210,760,170,560,140,450,96,360,70,250,20,160,40,90];rockFace(P,p,1300,700,3);poly(P,null,K,5,false);topSoil(20,1280,p,5)},1)
const rimPic=p=>layer('rim'+p,1900,1000,()=>{const P=[0,20,1880,20,1862,110,1888,210,1840,330,1862,470,1810,640,1840,820,1790,1000,0,1000];rockFace(P,p,1900,960,9);poly(P,null,K,5,false);topSoil(-10,1884,p,8);for(let i=0;i<9;i++){const x=80+i*190+60*rand(i),h=60+130*rand(i*5);poly([x-34,16,x-24,-h*.6,x-4,-h,x+18,-h*.7,x+36,16],hor(x-34,70,SKY[p].f[0],SKY[p].f[2]),K,3.4)}},1)
const bridgePic=p=>layer('brg'+p,760,300,()=>{const n=12,P=[0,20,760,20,760,70];for(let i=0;i<=n;i++)P.push(760-i*760/n,74+104*(((i-n/2)/(n/2))**2)+(i%2?14:0));P.push(0,70);rockFace(P,p,760,210,17);poly(P,null,K,5,false);topSoil(-4,764,p,12);for(let i=0;i<8;i++){const x=40+i*97;poly([x-15,14,x-12,-22-8*rand(i),x+12,-26+8*rand(i*3),x+16,14],SKY[p].g[1],K,3)}},1)
function ground(p){push(0,UP);groundIn(p);pop()}
function groundIn(p){
 if(cam.x-990/cam.z<RIM+30)c.drawImage(rimPic(p),RIM-1884,-14,1900,1000)
 if(BRK<1){const im=bridgePic(p),x=RIM-46;if(BRK<=0)c.drawImage(im,x,-14)}
 else{const im=bridgePic(p),x=RIM-46;c.drawImage(im,0,0,210,300,x,-14,210,300);if(DECK<1)c.drawImage(im,620,0,140,300,x+620,-14,140,300)}
 for(const [x,h,w] of [[1240,150,74],[1660,240,100],[2100,120,86]]){const y=LAV-UP+70,S=SKY[p];poly([x-w,y,x-w*.8,y-h*.5,x-w*.5,y-h*.9,x-w*.1,y-h-70,x+w*.4,y-h-60,x+w*.7,y-h*.6,x+w,y],hor(x-w,2*w,S.r[0],S.r[1],S.r[2]),K,4.6);line(x-w*.1,y-h-60,x-w*.2,y,'#0a061a44',5);line(x+w*.36,y-h-50,x+w*.4,y,'#0a061a44',5);poly([x-w*.1,y-h-70,x+w*.4,y-h-60,x+w*.3,y-h-44,x-w*.14,y-h-50],S.g[0],K,2.6)}
 if(IY<560)c.drawImage(islandPic(p),ISL0-30,-14+IY)
}
const groundAt=x=>x<RIM?0:x<ISL0?(BRK>0&&x>RIM+150&&x<ISL0-30?LAV:0):x<ISL1&&(DECK>=1||IY<20)?0:LAV
const inLava=x=>groundAt(x)>30
// the lake in front: drawn last, so that whatever stands in it glows and disappears
function lavaFront(){
 const x0=cam.x-1010/cam.z,x1=cam.x+1010/cam.z,y=LAV,yb=cam.y+560/cam.z;if(yb<y-30)return;const n=46,P=[],w=(x)=>7*sin(x*.013+T*1.5)+5*sin(x*.031-T*2.1);for(let i=0;i<=n;i++){const x=mix(x0,x1,i/n);P.push(x,y+w(x)*(1-cool*.8))}
 if(cool<1){push();adding(()=>{box(x0,y-190,x1-x0,200,(()=>{const g=c.createLinearGradient(0,y-190,0,y+6);g.addColorStop(0,'#ff6a1e00');g.addColorStop(1,'#ff6a1e'+round(110*(1-cool)).toString(16).padStart(2,'0'));return g})())});pop()}
 const Q=[...P,x1,yb+30,x0,yb+30];poly(Q,vert(y-8,330,...LAVA.slice(1)));if(cool>0){push();alpha(cool);poly(Q,vert(y-8,330,'#4a434c','#332d38','#1c1822'));pop()}
 clip(x0,y-20,x1-x0,yb-y+40)
 const span=2700;for(let i=0;i<30;i++){const row=i%6,v=y+20+row*44+16*rand(i*3),dp=row/5,sp=9+16*(1-dp),X=((i*457+T*sp-x0)%span+span)%span+x0-240,l=(46+92*rand(i*5))*(1+.5*dp),h=(7+11*rand(i*7))*(1+.7*dp),Q2=[];for(let q=0;q<9;q++){const a=q*TAU/9,r=.72+.42*rand(i*11+q);Q2.push(X+cos(a)*l*r,v+sin(a)*h*r+3*sin(T*1.2+i))}
  poly(Q2,dp>.6?'#1f0c10':'#3a1514',null);if(cool<1){c.save();c.globalAlpha*=1-cool;poly(Q2,null,dp>.5?'#ff6a14':'#ffb02e',3.2);c.restore()}poly([Q2[8],Q2[9],Q2[10],Q2[11],Q2[12],Q2[13],Q2[14],Q2[15],X,v-h*.3],'#ffffff14');if(i%3===0)line(X-l*.4,v-h*.1,X+l*.3,v+h*.3,cool>.7?'#5a5060':'#ff7a1e',2.2)}
 if(cool<.6)for(let i=0;i<9;i++){const e=(T*.7+i*.37)%1,X=((i*431)%2400)-1200+cam.x*0+floor(cam.x/2400+.5)*2400,v=y+14+((i*53)%120);dot(X,v-10*e,16*e,'#ffc23a',i%2?'#ff7a14':'#fff2a0',2.6*(1-e)+.1);if(e>.85)for(let j=0;j<5;j++)dot(X+(j-2)*12*(e-.8)*5,v-20-60*(e-.85)*sin(j+1),3,'#ffe27a')}
 pop();curve(P,cool>.5?'#6a5f6a':'#fff2a0',5.5);curve(P.map((q,i)=>i%2?q+9:q),cool>.5?'#2a2430':'#ff9a1e',6)
}
function foreGrass(){}
// a gout of lava thrown up at x
function lavaSplash(t0,x,s=1,y=LAV){const q=T-t0;if(q<0||q>1.6)return;lite(x,y,260*s*(1-q/1.6),'#ff8a2a',.9);for(let i=0;i<22;i++){const a=-PI*(.16+.68*rand(i+x)),v=(300+380*rand(i*3))*s;dot(x+cos(a)*v*q,y+sin(a)*v*q+560*q*q,(15-7*q)*s*(1-q/1.7)*(.6+.7*rand(i*7)),i%3?'#ff8a1e':'#ffd24a','#a82a0a',2.6)}}
function steam(x,y,w,n=5,a=.6,h=240){for(let i=0;i<n;i++){const e=(T*.55+i/n+rand(i+floor(x)))%1;puff(x+(rand(i*3+floor(x))-.5)*w+40*e*wind*3,y-h*e,40+w*.5*e+50*e,i,a*(1-e))}}
function weather(o={}){const S=SKY[pal]
 if(o.rain>0){const n=230*o.rain;for(let i=0;i<n;i++){const z=.5+rand(i*3),x=((rand(i*7)*2500+T*(260+520*wind)*z)%2500)-300,y=((rand(i*11)*1300+T*1500*z)%1300)-110;line(x,y,x-14*(wind+.4)*z,y-44*z,'#d8ecf488',1.6*z)}}
 if(o.ember>0)for(let i=0;i<80;i++){const z=.5+rand(i*3),x=((rand(i*7)*2300+T*(60+200*wind)*z)%2300)-190+20*sin(T*2+i),y=1130-((rand(i*11)*1250+T*(90+150*z))%1250);lite(x,y,9*z,'#ff8a2a',.7*o.ember);dot(x,y,2*z,i%3?'#ffb04a':'#ffe59a')}
 if(o.ash>0)for(let i=0;i<120*o.ash;i++){const z=.5+rand(i*3),x=((rand(i*7)*2400+T*(50+420*wind)*z)%2400)-240,y=((rand(i*11)*1250+T*(60+60*z))%1250)-80;push(x,y,T*(1+z)+i,1,.6);dot(0,0,2.4+2.4*z,i%3?'#d9d0c8cc':'#8a8080cc');pop()}
 if(o.leaf>0)0
}
