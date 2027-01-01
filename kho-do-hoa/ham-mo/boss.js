// ===================== The ones that were asleep down here. All invented for this film =====================
const EYE=(x,y,r,col,look=[0,0],op=1)=>{dot(x,y,r,'#150a10',K,r*.16+2);if(op>.04){c.save();c.beginPath();c.ellipse(x,y,r*.86,r*.86*op,0,0,TAU);c.clip();dot(x,y,r*.9,radial(x,y,r,'#ffffff',col,lit(col,-.5)));dot(x+look[0]*r*.4,y+look[1]*r*.4,r*.3,'#1a0a10');c.restore();lite(x,y,r*2.6,col,.55*op)}}
// ---------- LEVEL 8 · MISTER KNOCKS: everybody thought he was a pillar ----------
// (0,0) = the floor under him, facing left (d=1). wake 0..1, a:[[x,y],[x,y]] fists, ph steps, jaw, look
function knocks(x,y,o={}){const w=o.wake??0,ph=o.ph??0,C=['#f6dca0','#d0a662','#966c3a'],D=['#c89a5a','#9a7040','#644524'],st=abs(sin(ph*PI))*14*(o.walk?1:0),up=34*w-st*-1;push(x,y,o.rot??0,(o.d??1)*(o.s??1),o.s??1)
 const Y=-up,block=(bx,by,bw,bh,co,sd,a=0)=>{push(bx,by,a);const r=9;poly([-bw/2+r,-bh/2,bw/2-r,-bh/2+2,bw/2,-bh/2+r,bw/2-3,bh/2-r,bw/2-r,bh/2,-bw/2+r,bh/2-2,-bw/2,bh/2-r,-bw/2+2,-bh/2+r],hor(-bw/2,bw,...co),K,6);pathL([-bw*.3,-bh*.2+8*rand(sd),-bw*.1,bh*.05,-bw*.16,bh*.3],co[2],4);poly([-bw/2+r,-bh/2+5,bw/2-r-6,-bh/2+6,bw/2-16,-bh/2+14,-bw/2+r+4,-bh/2+13],'#ffffff44');pop()}
 // feet
 for(const s of [1,-1]){const q=o.walk?sin(ph*PI+(s>0?0:PI/2)):0,l=o.walk?max(0,sin(ph*TAU*.5+(s>0?0:PI)))*26:0;if(w>.05){limb(s*34,-58,s*40-26*q,-16-l,30,30,[-1,0],[24,22,20],D,{leg:1,ink:5});block(s*42-8-26*q,-14-l,62,30,D,s+3)}}
 const A=o.a||[[-62,-96],[62,-96]];
 if(w>.05){limb(72,-186+Y,A[1][0],A[1][1],96,96,[.6,1],[25,21,18],D,{});fist(A[1][0],A[1][1],D)}
 // the column
 block(0,-60+Y*.6,132,74,C,1);block(-4,-128+Y,120,74,C,2,.02*w);block(0,-214+Y,140,112,C,3,-.02*w)
 // capital and a hat of roof
 block(0,-288+Y,168,40,C,4);if(o.cap!==0){poly([-104,-306+Y,-88,-336+Y,-30,-326+Y,20,-344+Y,84,-330+Y,104,-306+Y],C[1],K,6)}
 // moss, old bolts, a coat hook with a lamp somebody hung on his nose
 blob([-70,-262+Y,-52,-270+Y,-20,-266+Y,-30,-250+Y,-58,-246+Y],'#8ab85a',K,4,.5)
 // face: shut it is only cracks
 const op=sat(w*1.6),f=sin(T*1.7);if(op<.06){pathL([-46,-226+Y,-30,-221+Y,-14,-226+Y],C[2],6);pathL([14,-226+Y,30,-221+Y,46,-226+Y],C[2],6)}else{EYE(-32,-228+Y,20,'#ffb03a',o.look||[-.6,.1],op);EYE(30,-228+Y,17,'#ffb03a',o.look||[-.6,.1],op)}
 for(const [u,b] of [[-32,.16],[30,-.16]]){push(u,-253+Y-4*w,w*b);box(-27,-8,54,16,C[2],K,5,6);pop()}
 poly([-12,-222+Y,10,-222+Y,16,-194+Y,-18,-194+Y],C[0],K,5)
 const j=(o.jaw??0)*w,m=30*j;if(w>.1)blob([-40,-178+Y,0,-184+Y,42,-178+Y,38,-164+m+Y,0,-158+m+Y,-38,-164+m+Y],'#3a1410',K,5,.4);for(const u of [-26,-4,18])if(j>.2)box(u,-180+Y,16,13,'#fff0c8',K,3.4,2)
 // the moustache: stalactites
 for(let i=0;i<7;i++){const u=-54+i*18;poly([u-10,-192+Y,u+10,-192+Y,u+2*f*w,-192+Y+30+14*sin(i*1.9+1)],i%2?'#fff0c8':C[0],K,4)}
 if(w>.05){limb(-78,-176+Y,A[0][0],A[0][1],104,104,[-.3,1],[28,24,20],C,{});fist(A[0][0],A[0][1],C)}else{for(const s of [-1,1])curve([s*64,-236+Y,s*74,-180+Y,s*62,-104],C[2],9)}
 pop()}
function fist(x,y,C){push(x,y);poly([-36,-24,-10,-36,24,-32,38,-6,32,24,4,36,-28,28,-40,2],C[1],K,6);poly([-36,-24,-10,-36,24,-32,4,-8],C[0]);for(let i=0;i<3;i++)line(-20+i*18,12,-22+i*18,32,K,5);pop()}
// ---------- LEVEL MAX · THE BIG BELOW: older than the mine, older than the mountain ----------
// (0,0) = the middle of its face, looking up at us. a:[[x,y],[x,y]] claws, jaw 0..1, crack 0..1, look
function below(x,y,o={}){const SH=['#5a6ad0','#333c94','#1a1c52'],LC=['#4a5ac0','#2b3384','#15174a'],jaw=o.jaw??.4,s=o.s??1,br=6*sin(T*1.3);push(x,y+br,o.rot??0,s)
 const A=o.a||[[-620,-330],[620,-330]]
 // small legs behind, each with its own beat
 for(const d of [-1,1])for(let i=0;i<4;i++){const q=sin(T*3+i*1.2+d),hx=d*(330+i*76),hy=120+i*44,fx=d*(620+i*92+20*q),fy=40+i*100-50*max(0,q);limb(hx,hy,fx,fy,170,190,[d*.3,-1],[30,24,10],LC,{leg:1,ink:7})}
 // the shell: plate over plate
 for(let i=3;i>=0;i--){const w=760-i*96,h=430-i*72,yy=130-i*26;blob([-w,yy+150,-w*.96,yy-h*.35,-w*.6,yy-h*.88,0,yy-h*1.06,w*.6,yy-h*.88,w*.96,yy-h*.35,w,yy+150,0,yy+240],vert(yy-h,h+200,lit(SH[0],i*-.1),SH[1],SH[2]),K,11,.5);for(let j=-4;j<5;j++){const a=-PI/2+j*.3;line(w*.8*cos(a),yy+h*.86*sin(a),w*.96*cos(a),yy+h*1.02*sin(a),SH[2],12)}}
 for(const d of [-1,1])for(const [u,v,r] of [[520,40,62],[640,110,40],[430,-120,44]]){for(let q=0;q<3;q++)dot(d*u,v,r*(1-q*.3),null,'#6f7ee0aa',7);}
 // crystal crown
 const ck=o.crack||0;for(const [u,v,z,n,a] of [[-560,-150,150,4,-2.3],[-380,-262,190,5,-1.95],[-170,-318,220,5,-1.7],[60,-330,240,5,-1.5],[280,-290,210,5,-1.25],[470,-200,170,4,-.95]]){gems(u,v,z*(1-.5*ck),n,['#57e6f2','#c8fbff','#ff8ae0'],a,1.1,u+900,7);lite(u,v-60,190,'#6af0ff',.42)}
 // face plate
 blob([-330,-110,-250,-236,0,-270,250,-236,330,-110,300,120,170,236,0,262,-170,236,-300,120],radial(-60,-120,420,'#7a86e8','#3f48a8','#1d1f5c'),K,11,.5)
 for(const d of [-1,1])for(let i=0;i<3;i++)curve([d*(120+i*52),-214+i*26,d*(170+i*46),-150+i*40,d*(300-i*10),-60+i*52],'#1d1f5c',8)
 const L0=o.look||[0,-.5],bl=(T+1.9)%4.3<.13?.1:1;EYE(-168,-88,76,'#ffb52e',L0,(o.eye??1)*bl);EYE(168,-88,76,'#ffb52e',L0,(o.eye??1)*bl);for(const d of [-1,1]){EYE(d*268,8,28,'#ffb52e',L0,(o.eye??1));push(d*166,-160,-d*.3);box(-98,-20,196,40,SH[2],K,8,13);pop()}
 // the mouth: a round mill with three rings of crystal teeth
 const R=150;push(0,86,0,1,.62+.3*jaw);dot(0,0,R,'#12061c',K,11);lite(0,10,150,'#ff4fb0',.35+.3*jaw);for(let q=2;q>=0;q--){const r=R*(1-.27*(2-q)*.9)-4,n=16-4*(2-q),a0=T*(q%2?-.9:.7)*(o.mill??1);for(let i=0;i<n;i++){const a=a0+i*TAU/n,z=r*.34;poly([r*cos(a-.14),r*sin(a-.14),r*cos(a+.14),r*sin(a+.14),(r-z)*cos(a),(r-z)*sin(a)],q%2?'#ffc0ee':'#eafcff',K,4.4)}}pop()
 if(ck>0)for(let i=0;i<7;i++){const a=-2.8+i*.42,P=[300*cos(a),230*sin(a)];for(let j=1;j<5;j++)P.push((300+70*j)*cos(a+.09*(j%2?1:-1)),(230+70*j)*sin(a+.09*(j%2?1:-1)));pathL(P,K,12*ck);pathL(P,'#eafcff',6*ck)}
 // digging claws
 for(const [i,d] of [[1,1],[0,-1]]){const [u,v]=A[i];limb(d*430,70,u,v,360,350,[d,.5],[74,60,46],SH,{ink:9});scoop(u,v,d,o.grip?.[i]??.5)}
 pop()}
function scoop(x,y,d,g){push(x,y,0,d,1);dot(0,0,58,'#3f48a8',K,9);for(const [i,a] of [[0,-2.25],[1,-1.72],[2,-1.2],[3,-.62]]){push(0,0,a+.34*(1-g)*(i-1.5));blob([24,-27,104,-31,176,2,110,22,26,25],vert(-30,60,'#eafcff','#8adcf0','#3f88c8'),K,7.5,.4);poly([44,-16,104,-19,150,-3,100,-5],'#ffffff99');pop()}pop()}
