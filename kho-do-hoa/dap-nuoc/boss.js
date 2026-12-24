// ===================== Bosses. Every arm, leg and wing hangs on the skeleton of rig.js =====================
const go=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)],go2=(A,B,k)=>A.map((p,i)=>go(p,B[i],k))
const teeth=(x,y,u,v,n,h,co='#fff3d0')=>{const l=hypot(u-x,v-y)||1,nx=-(v-y)/l,ny=(u-x)/l;for(let i=0;i<n;i++){const a=(i+.1)/n,b=(i+.9)/n,m=(i+.5)/n,q=h*(.75+.5*rand(i*3+n));poly([mix(x,u,a),mix(y,v,a),mix(x,u,b),mix(y,v,b),mix(x,u,m)+nx*q,mix(y,v,m)+ny*q],co,K,3)}}
const angryEye=(x,y,r,look,co=['#fff6b0','#ffc22e','#e0701e'],lid='#3a4a2a',sl=.3)=>{dot(x,y,r,radial(x,y,r*1.1,...co),K,5);dot(x+look[0]*r,y+look[1]*r,r*.42,K,null,0,r*.62);dot(x+look[0]*r-r*.14,y+look[1]*r-r*.2,r*.13,'#fff');c.save();c.beginPath();c.arc(x,y,r+2,0,TAU);c.clip();push(x,y,sl);box(-r*2,-r*2.4,r*4,r*1.75,lid,K,5);pop();c.restore()}
// 1 · LOGJAW. A crocodile that has been a floating log for a hundred years. (x,y) = its middle on the water line, faces d
function logjaw(x,y,o={}){const d=o.d??1,sl=o.sleep||0,b=o.bite??.1,G=['#a8c45a','#6a8a3a','#34502c'],B=['#c08a56','#80543a','#432a24'],w=T*(o.sp??2.2),rl=o.roll??0
 push(x,y+(o.bob??5)*sin(T*1.6),(o.a??0),d,1)
 if(!sl||sl<1){// tail
  const P=[];for(let i=0;i<7;i++)P.push(-190-i*54,6+i*3+(10+i*7)*sin(w-i*.8));for(const [co,q] of [[K,1],[G[1],0]])for(let i=0;i<6;i++)line(P[i*2],P[i*2+1],P[i*2+2],P[i*2+3],co,(92-i*13)+(q?11:0));for(let i=0;i<6;i++){const X=P[i*2],Y=P[i*2+1]-40+i*6;poly([X-16,Y+6,X-4,Y-30+i*2,X+14,Y+4],B[1],K,4)}
  // legs
  const L4=o.legs||[[-130,120],[-170,130],[120,124],[170,116]];for(const i of [1,3]){const s=[i<2?-132:128,34],q=L4[i];rigKey='log'+i;const e=limb(...s,q[0],q[1],62,60,[i<2?-1:-.6,-.5],[26,21,16],['#7f9a48','#506e30','#2a4024'],{ink:6,leg:1});rigKey=null;foot(e)}}
 function foot(e){push(e[2],e[3],clamp(e.a-PI/2,-.6,.6));blob([-20,-10,-24,10,4,14,44,12,46,0,18,-12],G[1],K,5,.4);for(let i=0;i<3;i++)poly([20+i*11,4,34+i*11,6,26+i*11,16],'#f4ecd0',K,2.6);pop()}
 // the body: half log, half crocodile. Rolling shows the pale belly
 const rc=cos(rl),bel=rc<0;push(0,0,0,1,.55+.45*abs(rc));const top=bel?['#f4e6b0','#d9b878','#8a6a44']:B
 blob([-214,-34,-190,-60,-60,-72,90,-66,196,-46,214,2,180,52,40,70,-110,62,-206,34],vert(-72,142,...top),K,8,.4)
 if(!bel){for(let i=0;i<9;i++)curve([-190+i*8,-44+i*11,-60,-54+i*13,80,-50+i*12,196,-34+i*8],i%2?'#4a2c20':'#d9a46a55',i%2?4:5);for(const [u,v,r] of [[-96,-14,24],[58,8,19]]){dot(u,v,r,'#4a2c20',K,4);dot(u,v,r*.62,'#a8703e');dot(u,v,r*.3,null,'#4a2c20',3)}
  blob([-206,18,-90,34,60,40,190,18,176,50,40,70,-110,62,-204,38],vert(18,50,G[0],G[1]),K,5,.4)
  for(const [u,h,a] of [[-150,58,-.5],[-70,74,.12],[20,60,-.2],[104,50,.4]]){push(u,-60,a);poly([-14,10,-9,-h,-2,-h+12,8,-h-8,14,10],B[1],K,5);if(u===-70){blob([8,-h*.5,30,-h*.8,52,-h*.6,30,-h*.35],'#8ad04a',K,3,.6)}pop()}
  for(const [u,s] of [[-118,1],[132,.8]]){push(u,-62,0,s);for(const q of [-14,10]){box(q-4,-20,8,22,'#fff3d8',K,3,3);c.beginPath();c.ellipse(q,-20,17,13,0,PI,TAU);c.closePath();paint('#ff6a4a',K,4);dot(q-5,-26,3,'#fff');}pop()}
  for(let i=0;i<7;i++)curve([-190+i*50,-58-6*sin(i),-184+i*50,-74,-172+i*50+5*sin(T*2+i),-82],'#6ab04a',6)}
 else for(let i=0;i<7;i++)curve([-160+i*52,-52,-168+i*52,0,-158+i*52,48],'#a8844a88',7)
 pop()
 if(!sl||sl<1){for(const i of [0,2]){const L4=o.legs||[[-130,120],[-170,130],[120,124],[170,116]],s=[i<2?-150:112,42],q=L4[i];rigKey='log'+i;const e=limb(...s,q[0],q[1],64,62,[i<2?-1:-.6,-.5],[30,24,18],G,{ink:6,leg:1});rigKey=null;foot(e)}}
 // head
 push(176,-6,(o.head??0));const J=.06+.66*b
 blob([120,20,220,30,330,34,300,60,160,58,90,44],'#7a1f38',K,5);push(28,24,J);blob([-40,-10,60,-6,190,-8,312,-14,330,4,300,26,150,36,20,40,-40,26],vert(-14,54,...G),K,7,.35);teeth(300,-10,70,-6,8,-30);pop()
 blob([-50,-30,-20,-66,40,-76,84,-52,170,-44,290,-54,340,-38,346,-8,300,12,150,14,20,30,-46,30],vert(-76,110,...G),K,8,.4);teeth(70,12,318,8,9,34);for(let i=0;i<6;i++)dot(110+i*36,-26-6*(i%2),5,G[2]+'aa');blob([300,-48,322,-66,344,-46,330,-34],G[0],K,5);dot(326,-48,5,K)
 blob([-40,-36,0,-60,60,-62,150,-44,150,-34,40,-40],B[1],K,4,.4);const ev=o.eyes??1;blob([4,-58,14,-104,52,-108,72,-60],G[1],K,6,.6);if(ev>.05)angryEye(40,-82,23*mix(.5,1,ev),[.28+.1*sin(T*1.3),.06],undefined,G[2],.24);if(ev>.05)lite(40,-82,70,'#ffd24a',.6*ev)
 pop();if(o.stick){}pop()}
// 2 · BIG GULP, an undead pelican with room for four. (x,y) = middle of its body, faces d. fan: wing beat, feet: planted points or null
function gulp(x,y,o={}){const d=o.d??1,s=o.s??1,C=['#f4ecd8','#c9b8a4','#7c6a72'],Q=['#9a86a4','#5f4c70','#33284a'],fl=o.fan??sin(T*5),b=o.open??.1,p=o.pouch??.2,A=(u,v)=>[u*d*s,v*s]
 push(x,y,(o.a??0)*d,d*s,s)
 const wing=(i)=>{const S=[i?-6:-34,-56],k=i?1:.92,ti=[S[0]-150*k,S[1]-(240*fl+20)*k],fo=+(o.fold||0),e0=go(ti,[S[0]-150,S[1]+92],fo);rigKey='wing'+i;
   // feathers first, then the arm on top of them
   const j=joint(S[0],S[1],e0[0],e0[1],120*k,150*k,[-.2,-1]),pts=[S,[j[0],j[1]],[j[2],j[3]]];const n=11,base=u=>u<.5?go(pts[0],pts[1],u*2):go(pts[1],pts[2],u*2-1);for(let f=0;f<n;f++){const u=(f+.5)/n,q=base(u),l=mix(128+70*u,96,fo)*k,an=mix(PI*.62,PI*mix(1.02,.8,fo)+(-.55*fl)*.5*(1-fo),u)+(1-fo)*.1*sin(T*9+f)*u;if(rand(f*3+i)<.12)continue;push(q[0],q[1],an);blob([0,-17,l*.6,-19,l,-4,l*.62,17,0,17],f%2?(i?Q[0]:Q[1]):(i?lit(Q[0],-.14):lit(Q[1],-.14)),K,4.4,.4);line(10,0,l*.8,-1,'#ffffff33',3);pop()}
   limb(S[0],S[1],e0[0],e0[1],120*k,150*k,[-.2,-1],[34*k,26*k,14*k],i?C:Q,{ink:6});rigKey=null}
 wing(0)
 // tail and legs
 poly([-150,-6,-262,-46,-236,-12,-274,10,-232,24,-250,56,-140,40],Q[1],K,7)
 const F2=o.feet||[[-60,140],[-10,146]];F2.forEach((q,i)=>{rigKey='gleg'+i;const e=limb(-40+i*42,58,q[0],q[1],64,62,[-1,.1],[13,10,9],['#ffc06a','#e0803a','#8a4426'],{ink:5,leg:1});rigKey=null;push(e[2],e[3],o.feet?clamp(e.a-PI/2,-.5,.5):.9);poly([-10,-4,-16,16,8,10,26,20,34,8,58,12,40,-6,8,-10],'#e0803a',K,5);pop()})
 // body with bare ribs
 blob([-176,-6,-140,-70,-30,-96,80,-70,118,-6,92,60,0,88,-110,62],radial(-20,-20,190,...C),K,8,.5);blob([-96,8,-60,-26,10,-22,24,20,-20,56,-80,44],'#3a1f38',K,5,.6);for(let i=0;i<4;i++)curve([-74+i*24,-16+4*(i%2),-84+i*25,14,-66+i*24,44],'#fff3d8',8);for(let i=0;i<9;i++)curve([-130+i*22,-58-14*sin(i),-122+i*22,-48,-112+i*22,-56],'#ffffff88',5)
 for(const [u,v,a] of [[66,30,.3],[-128,20,-.4]]){push(u,v,a);box(-16,-13,32,26,'#d9685a',K,3.4,3);for(const q of [-16,16])for(let i=0;i<3;i++)line(q-5,-9+i*9,q+5,-9+i*9,'#fff',2.6);pop()}
 // neck and head
 const H=o.head||[196,-150+8*sin(T*2)],h=o.ha??.1;for(const [q,w] of [[K,66],[C[1],52]])curve([84,-24,150,10,150,-70,H[0]-20,H[1]+4],q,w);curve([92,-34,146,-6,138,-70,H[0]-32,H[1]-4],'#ffffff66',13);for(let i=0;i<3;i++)curve([112+i*9,-10-i*22,132+i*4,2-i*22,150,-10-i*20],'#7c6a7299',5)
 push(H[0],H[1],h)
 {const J=.1+.6*b,L0=300,pd=40+170*p;// the lower bill and its bag
  push(16,20,J);c.beginPath();c.moveTo(-26,-2);c.bezierCurveTo(-30,pd*.9,L0*.36,pd*1.25,L0*.62,pd*.62);c.quadraticCurveTo(L0*.86,20,L0,0);c.closePath();const bag=vert(0,pd,'#ffb25a','#e8662e','#8a2a2a');c.save();paint(bag,K,8);c.clip();if(o.inside){alpha(.92);o.inside(L0*.33,pd*.62)}for(let i=0;i<6;i++)curve([i*44-20,4,i*40-12,pd*.5,i*34,pd],'#8a2a2a66',5);curve([0,14,20,pd*.55,90,pd*.86],'#ffffff66',10);c.restore()
  blob([-30,-12,120,-10,L0,-8,L0+16,4,L0-6,14,120,12,-30,14],'#ffc25a',K,6,.3);teeth(L0-30,-6,40,-8,7,-17,'#fff3d8');pop()
  blob([-30,-8,60,-26,200,-14,L0+6,-6,L0+34,22,L0+16,34,L0-2,16,180,18,40,26,-24,24],vert(-26,60,'#ffe08a','#f09a3a','#a8502a'),K,7,.35);teeth(60,20,L0-14,14,7,17,'#fff3d8');line(0,2,240,2,'#a8502a88',5);dot(96,-6,5,K)}
 blob([-66,10,-70,-40,-30,-74,30,-66,56,-26,44,16,0,34,-44,30],radial(-16,-24,84,...C),K,7,.5);for(let i=0;i<5;i++)curve([-40+i*14,-64-3*i,-60+i*12,-96-6*(i%2),-70+i*9+8*sin(T*3+i),-116+4*i],Q[1],8)
 blob([-6,-52,-2,-16,34,-10,46,-34,26,-56],'#e8a0a0',K,4,.6);angryEye(20,-34,19,[.2+.2*sin(T*1.1),.1],['#ffffff','#f4f0c0','#c9b060'],'#7c6a72',.3);pop()
 if(o.wing1!==0)wing(1);pop()}
// 3 · OLD CROAKER, a bullfrog the size of a barn. (x,y) = middle of its body. hands and feet are offsets; th: throat 0..1, tongue: [x,y] in the frame of the frog
function croaker(x,y,o={}){const d=o.d??1,s=o.s??1,C=['#c8d84a','#7c9a34','#3a5226'],D=['#a0b43e','#5f7c2c','#2c4020'],th=o.th??(.12+.08*sin(T*3)),m=o.mouth??0,q=o.sq??0 // sq: crouch
 push(x,y,(o.a??0)*d,d*s*(1+.1*q),s*(1-.16*q))
 const hb=o.legB||[[-218,150],[92,150]],ha=o.arms||[[132,150],[188,148]]
 const foot=(e,k)=>{push(e[2],e[3],0,k);for(let i=0;i<4;i++){const a=-.1+(i-1.2)*.3;line(0,-6,58*cos(a),10+16*sin(a)-4,K,20);dot(60*cos(a),10+16*sin(a)-4,11,C[1],K,5)}for(let i=0;i<4;i++){const a=-.1+(i-1.2)*.3;line(0,-6,58*cos(a),10+16*sin(a)-4,C[1],11)}pop()}
 rigKey='hindB';foot(limb(-60,40,hb[1][0]-150,hb[1][1]-6,120,112,[-1,-1],[46,34,17],D,{ink:7,leg:1}),.9);rigKey='armB';foot(limb(104,40,ha[1][0],ha[1][1]-4,70,66,[-.6,-.1],[26,22,15],D,{ink:6,leg:1}),.8);rigKey=null
 // body
 blob([-190,50,-200,-30,-130,-108,0,-128,130,-104,176,-30,164,60,90,118,-60,126,-150,108],radial(-30,-50,260,...C),K,9,.5);blob([-70,122,-60,64,30,50,120,62,140,30,164,60,90,118,0,126],'#f0ecc0',K,5,.4)
 for(const [u,v,r] of [[-130,-40,20],[-90,-86,15],[-40,-106,18],[-150,20,14],[-60,-40,12],[30,-112,13],[-104,10,10]]){dot(u,v,r,D[1],K,4,r*.85);dot(u-r*.25,v-r*.3,r*.34,'#ffffff77')}
 for(let i=0;i<3;i++){push(-96+i*44,-108-10*(i===1),-.3+i*.3);for(const [u,h] of [[-6,56],[6,70],[0,44]]){line(0,8,u,-h,K,8);line(0,8,u,-h,'#7ab84a',4)}box(2,-86,9,26,'#8a5a34',K,3,4);pop()}
 // the throat
 {const r=46+118*th;lite(150,46+r*.4,r*1.5,'#fff0a0',.35*th);dot(140+20*th,40+r*.42,r,radial(120+20*th,20+r*.3,r*1.2,'#fffbd0','#f0d870',th>.7?'#e88a5a':'#c9a040'),K,8,r*.8);for(let i=0;i<4;i++)curve([110+i*22,40+r*.1,116+i*24,40+r*.5,112+i*22,40+r*.95],'#c9803a55',5)}
 rigKey='hindF';foot(limb(-92,64,hb[0][0]+0,hb[0][1]-6,124,116,[-1,-1],[54,38,19],C,{ink:7,leg:1}),1);rigKey='armF';foot(limb(76,66,ha[0][0],ha[0][1]-4,72,68,[-.6,-.1],[30,25,17],C,{ink:6,leg:1}),.95);rigKey=null
 // head
 push(96,-46,(o.ha??0)-.16*m)
 if(m>.02||o.tongue){blob([-30,30,60,34,176,26,168,40+70*m,90,66+88*m,-10,46+40*m],'#5a1030',K,6);push(20,40,.42*m);blob([-60,-6,60,2,160,-16,170,10,80,46,-40,40],vert(-10,60,C[1],'#d8d090'),K,7,.4);pop()}
 blob([-74,20,-70,-46,-20,-78,70,-72,150,-34,186,8,176,34,80,44,-30,42],radial(20,-30,190,...C),K,8,.45);curve([-40,36,60,44,170,28],K,7);for(let i=0;i<7;i++)poly([20+i*22,40-2*i,34+i*22,39-2*i,27+i*22,54-2*i],'#fff3d0',K,2.6)
 for(const [u,v,r] of [[104,-62,30],[10,-84,40]]){dot(u,v,r+13,C[1],K,7);dot(u,v,r,radial(u,v,r*1.1,'#fff8b0','#ffb82e','#c9541e'),K,5);box(u-r*.72,v-r*.2,r*1.44,r*.42,K,null,0,r*.2);dot(u-r*.3,v-r*.42,r*.18,'#fff');const cl=(T+u)%3.7<.14||o.blink;if(cl)dot(u,v,r,C[1],K,5);curve([u-r*1.2,v-r*.7,u,v-r*1.25,u+r*1.2,v-r*.3],K,16);curve([u-r*1.2,v-r*.7,u,v-r*1.25,u+r*1.2,v-r*.3],C[2],8)}
 for(const u of [136,156])dot(u,-22,5,K)
 for(const [u,v] of [[-52,-30],[-40,4]])dot(u,v,13,D[1],K,4);pop()
 if(o.tongue){const [u,v]=o.tongue,sx=236,sy=-24,k=o.tk??1;for(const [co,w] of [[K,36],['#ff7a9a',26],['#ffb0c4',8]])curve([sx-60,sy+4,sx+8,sy+6,mix(sx,u,.5),mix(sy,v,.5)+26*sin(T*11)*(1-k)-20*k,u,v],co,w);dot(u,v,28,radial(u,v,30,'#ffb0c4','#ff6a90','#c9305a'),K,6)}
 pop()}
// 4 · THE LONG GRIN. A salamander as wide as the valley. Whatever breaks off grows back. (x,y) = middle of its face
// hL/hR: hand points in the world, gL/gR grip, aL/aR: length of the arm 0..1 (cut and regrowing), mouth 0..1, s size, tail: [x,y,k]
function grin(x,y,o={}){const s=o.s??1,C=['#ffd0dc','#e888a8','#8a3a6a'],D=['#ff9ab0','#d9527e','#742a56'],m=o.mouth??0,gl=o.glow??.6,la=o.lean??0,P=(u,v)=>[x+s*(u*cos(la)-v*sin(la)),y+s*(u*sin(la)+v*cos(la))]
 if(o.part!=='front'){
  if(!o.nobody){push(x,y,la,s);// back and neck sinking into the water
  blob([-210,60,-250,300,-300,620,300,620,250,300,210,60],vert(60,560,C[1],D[1],D[2]),K,10,.3);for(let i=0;i<6;i++)curve([-160,150+i*62,0,190+i*62,160,150+i*62],'#8a3a6a55',12);for(let i=0;i<9;i++)dot(-170+i*42,170+90*rand(i*3),9+8*rand(i),'#8a3a6a55');pop()}
  // gills: three feathers on each side
  for(const e of [-1,1])for(let i=0;i<3;i++){const a=-.25-.52*i+.09*sin(T*1.9+i+e),b=P(e*190,-70-i*46);push(b[0],b[1],la,e*s,s);c.rotate(a);const l=(230-i*24)*(o.gill??1);curve([0,0,l*.5,-22+10*sin(T*2.3+i),l,-10+18*sin(T*2.3+i)],K,34);curve([0,0,l*.5,-22+10*sin(T*2.3+i),l,-10+18*sin(T*2.3+i)],D[1],22);for(let j=1;j<10;j++){const u=j/10,X=l*u,Y=-40*u*(1-u)*1.2+(-10+18*sin(T*2.3+i))*u*u,h=(66-34*abs(u-.45))*(1+.08*sin(T*5+j));for(const v of [-1,1]){curve([X,Y,X+12,Y+v*h*.6,X+30,Y+v*h],K,15);curve([X,Y,X+12,Y+v*h*.6,X+30,Y+v*h],j%2?'#ff4a6a':'#ff7a5a',8)}}lite(l*.55,0,l*.75,'#ff4a5a',.55*gl);pop()}}
 if(o.part!=='back'){
  // arms with four fingers
  for(const i of [0,1]){const e=i?1:-1,h=i?o.hR:o.hL,k=(i?o.aR:o.aL)??1;if(!h)continue;const S=P(e*200,150),tgt=k<1?go(S,h,mix(.42,1,k)):h;rigKey='grin'+i+(k<1?'cut':'')+(o.key||'');const q=limb(...S,...tgt,190*s,180*s,(i?o.pR:o.pL)??[e,-.35],[62*s,50*s,k<1?mix(16,34,k)*s:34*s],C,{ink:9*sqrt(s)});rigKey=null
   if(k<.35){dot(q[2],q[3],24*s,D[0],K,6*s);continue}const f=k<1?E(.35,.95,k):1,g=(i?o.gR:o.gL)??.4;push(q[2],q[3],q.a,s*f,s*f*(tgt[0]<S[0]?-1:1));for(let j=0;j<4;j++){const a=(j-1.5)*.42*(1-.35*g),L1=62,x1=34*cos(a),y1=34*sin(a)+(j-1.5)*8,x2=x1+L1*cos(a+g*1.2),y2=y1+L1*sin(a+g*1.2);curve([6,(j-1.5)*13,x1,y1,x2,y2],K,34);curve([6,(j-1.5)*13,x1,y1,x2,y2],C[1],22);dot(x2,y2,15,D[0],K,5)}blob([-26,-32,10,-36,34,-20,36,20,10,36,-26,32],C[1],K,0,.5);for(let j=0;j<4;j++){const a=(j-1.5)*.42*(1-.35*g),x1=34*cos(a),y1=34*sin(a)+(j-1.5)*8;line(6,(j-1.5)*13,x1,y1,C[1],22)}pop()}
  // face
  push(x,y,la,s);const br=.012*sin(T*2);c.scale(1+br,1-br)
  blob([-268,10,-250,-96,-150,-168,0,-184,150,-168,250,-96,268,10,220,104,110,150+70*m,0,160+96*m,-110,150+70*m,-220,104],radial(-30,-60,380,...C),K,11,.5)
  for(const [u,v,r] of [[-170,-96,15],[-120,-130,10],[168,-84,14],[110,-136,11],[40,-150,8],[-60,-152,9],[-200,-30,10],[206,-22,11]])dot(u,v,r,'#a8487a88');curve([-190,-110,-90,-156,30,-162],'#ffffff77',13)
  // the grin
  {const hy=34,op=12+150*m,W0=214+14*sin(T*3)*m,U=[],V=[];for(let i=0;i<=14;i++){const u=i/14*2-1;U.push(u*W0,hy-52*u*u*-1*0+(-46*u*u)+18);V.unshift(hy+18-46*u*u+op*(1-u*u)**.8,u*W0)}const Z=[...U];for(let i=0;i<V.length;i+=2)Z.push(V[i+1],V[i]);c.beginPath();for(let i=0;i<Z.length;i+=2)i?c.lineTo(Z[i],Z[i+1]):c.moveTo(Z[i],Z[i+1]);c.closePath();c.save();paint('#4a0a2a',K,11);c.clip();if(m>.1){lite(0,hy+60+op*.4,200,'#ff2a5a',.5*m);dot(0,hy+op*1.02+20,120,'#ff6a90',K,6,50)}
   for(let i=0;i<17;i++){const u=(i+.5)/17*2-1,X=u*W0,y0=hy+18-46*u*u,h=(20+9*(i%2))*(1-.3*abs(u))+8*m;poly([X-12,y0-4,X+12,y0-4,X+1,y0+h],'#fff6e0',K,3);if(m>.12){const y1=y0+op*(1-u*u)**.8;poly([X-11,y1+4,X+11,y1+4,X-1,y1-h*.8],'#fff6e0',K,3)}}c.restore();for(const e of [-1,1])curve([e*(W0-6),hy-24,e*(W0+20),hy-44,e*(W0+22),hy-66],K,10)}
  // little lidless eyes, far apart
  for(const e of [-1,1]){const X=e*150,Y=-52,r=o.er??27,k=o.eye??1;lite(X,Y,120,'#7affd0',.5*gl);dot(X,Y,r+12,'#8a3a6a',K,6);dot(X,Y,r,radial(X,Y,r*1.1,'#ffffff','#a8ffe0','#3ac9a0'),K,5,r*k);if(k>.3){dot(X+(o.look?.[0]??6*sin(T*.9)),Y+(o.look?.[1]??3),r*.36,K);dot(X-8,Y-9,5,'#fff')}if(o.dizzy){for(let i=0;i<3;i++)dot(X,Y,r*(.3+.28*i),null,K,4)}}
  for(const e of [-1,1])dot(e*20,-10,5,'#8a3a6a');pop()}}
// its tail coming out of the water somewhere else. (x,y) root on the water line, tip [u,v]
function grinTail(x,y,u,v,s=1){const mx=(x+u)/2+(y-v)*.25,my=min(y,v)-60*s,P=[];for(let i=0;i<=16;i++){const q=i/16,a=1-q;P.push([a*a*x+2*a*q*mx+q*q*u,a*a*(y+80)+2*a*q*my+q*q*v+8*sin(T*3-i*.6)*q])}
 const F1=[],F0=[];P.forEach(([a,b],i)=>{const p=P[max(0,i-1)],n=P[min(16,i+1)],l=hypot(n[0]-p[0],n[1]-p[1])||1,X=-(n[1]-p[1])/l,Y=(n[0]-p[0])/l,w=(66*(1-i/17)+8)*s,z=w+34*s*sin(min(1,i/11)*PI*.9);F1.push(a+X*z,b+Y*z);F0.push([a-X*z,b-Y*z])});const Z=[...F1];for(let i=16;i>=0;i--)Z.push(...F0[i]);poly(Z,'#ff9ab0',K,8*sqrt(s));for(let i=1;i<16;i+=1)line(F1[i*2],F1[i*2+1],F0[i][0],F0[i][1],'#d9527e55',5*s);for(let i=0;i<16;i++)line(P[i][0],P[i][1],P[i+1][0],P[i+1][1],K,(66*(1-i/17)+8)*1.24*s);for(let i=0;i<16;i++)line(P[i][0],P[i][1],P[i+1][0],P[i+1][1],i%2?'#e888a8':'#e07c9e',(66*(1-i/17)+8)*1.02*s)}
