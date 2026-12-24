// ===================== Bosses. Every arm, leg, claw and flipper hangs on the skeleton of rig.js =====================
const go2=(A,B,k)=>A.map((p,i)=>go(p,B[i],k))
const go=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)]
const RUST=['#e8925a','#b0552e','#5a2a24']
// 1 · PINCHER, a zombie crab living in an old ship's boiler. (x,y) = belly, facing d. hF front claw, hB back claw, gy height of the ground
function pincher(x,y,o={}){const d=o.d??1,C=['#ff9a72','#d9483a','#7a1a2e'],G=['#a9c47a','#6f8f4e','#3a4f30'],st=o.walk??0,gy=o.gy??y+96,hF=o.hF??[x+d*250,y-70],hB=o.hB??[x+d*160,y-150]
 const claw=(s,h,k,back)=>{const e=limb(s[0],s[1],h[0],h[1],150*k,140*k,o.pole??[d*-.2,back?-1:1],[24*k,28*k,20*k],C,{ink:6}),op=back?o.gB??.6:o.gF??.6;push(e[2],e[3],e.a,k,k*(d<0?-1:1))
  for(const u of [1,-1]){push(18,0,u*(-.12-.42*op));blob(u>0?[-20,-8,0,-46,56,-62,112,-30,128,4,84,-12,40,-6,10,6]:[-18,6,8,30,54,34,98,18,120,-4,78,2,36,2,8,-4],grad(-20,-60,130,90,...C),K,6);const n=u>0?5:4;for(let i=0;i<n;i++)poly(u>0?[30+i*17,-8,42+i*17,-9,36+i*17,4]:[34+i*18,3,46+i*18,3,40+i*18,-9],'#fff3d0',K,2.4);pop()}
  dot(0,0,25,radial(0,0,26,...C),K,5);for(let i=0;i<3;i++)dot(-8+i*9,-10+4*(i%2),4,G[0]+'cc');pop()}
 for(let i=0;i<4;i++){const u=-120+i*62,ph=st*5+i*1.7,fx=x+d*(u*1.5+[-10,-16,30,16][i]+30*sin(ph)),fy=gy-Math.max(0,cos(ph))*20*(st?1:0),e=limb(x+d*u*.7,y+30,fx,fy,76,80,[d*(i<2?-1:1),-1.2],[17,13,7],i%2?C:['#d9703f','#a8382c','#5a1424'],{ink:5,leg:1})}
 claw([x+d*96,y-20],hB,.9,1)
 // the boiler on its back
 if(o.shell!==0){push(x-d*70+(o.sx??0),y-96+(o.sy??0),(o.sr??0)-.14*d,d,1);box(-190,-112,330,206,vert(-112,206,...RUST),K,8,70);for(const u of [-120,-30,60]){box(u-9,-116,18,214,'#7a3a2a',K,4,4);for(let i=0;i<6;i++)dot(u,-98+i*36,4.4,'#e8a070',K,1.8)}box(-96,-176,52,68,hor(-96,52,'#c97a4a','#5a2a24'),K,6,5);box(-106,-190,72,20,'#8a4a34',K,5,4);dot(98,-14,36,'#3a2024',K,6);dot(98,-14,25,'#ffb04a',K,4);line(74,-14,122,-14,K,5);line(98,-38,98,10,K,5);for(let i=0;i<9;i++)dot(-160+i*34,70+10*sin(i*2),9+4*(i%3),['#c9b89a','#8aa86a','#e8a07a'][i%3],K,2.6);for(let i=0;i<5;i++)curve([-150+i*60,-108,-156+i*60+6*sin(T*2+i),-134,-146+i*60+10*sin(T*2+i),-156],'#5f9a4a',6);pop()}
 else{push(x-d*92,y-26,.2*sin(T*9),d,1);blob([90,-46,20,-52,-50,-30,-76,6,-46,34,0,24,60,44],vert(-50,90,'#ffd0c0','#f08a8a','#b84a5e'),K,6);for(let i=0;i<4;i++)curve([-52+i*32,-34+4*abs(i-2),-42+i*32,0,-50+i*32,28],'#b84a5e',5);pop()}
 // body, eyes on stalks, dead grin
 blob([x-d*112,y+14,x-d*96,y-44,x-d*20,y-70,x+d*84,y-52,x+d*126,y-2,x+d*92,y+46,x,y+62,x-d*90,y+50],grad(x-100,y-70,220,130,...C),K,7,.5);for(let i=0;i<4;i++)dot(x+d*(-60+i*34),y-34-8*(i%2),8,G[0],K,2)
 for(const [u,l,r] of [[42,76,25],[92,60,20]]){const ex=x+d*(u+6*sin(T*2)),ey=y-54-l;curve([x+d*u,y-40,x+d*(u-6),y-54-l*.5,ex,ey],K,18);curve([x+d*u,y-40,x+d*(u-6),y-54-l*.5,ex,ey],C[1],10);dot(ex,ey,r,'#fffbd0',K,5);dot(ex+d*(7+4*sin(T*1.7)),ey+(o.lookY??3),r*.42,'#c9281e');dot(ex+d*(8+4*sin(T*1.7)),ey+(o.lookY??3),r*.2,K);curve([ex-r*1.1,ey-r*.9,ex,ey-r*1.2,ex+r*1.1,ey-r*.5],'#7a1a2e',8)}
 const m=14+30*(o.mouth??.4);blob([x+d*30,y+4,x+d*70,y-4,x+d*108,y+4,x+d*98,y+8+m,x+d*66,y+14+m,x+d*38,y+8+m],'#2a0f1e',K,5);for(let i=0;i<4;i++)poly([x+d*(40+i*17),y+2,x+d*(52+i*17),y+2,x+d*(46+i*17),y+18],'#fff3d0',K,2.2);for(const u of [44,88]){const q=sin(T*8+u);curve([x+d*u,y+12+m,x+d*(u-6+8*q),y+34+m,x+d*(u+8+10*q),y+52+m],K,11);curve([x+d*u,y+12+m,x+d*(u-6+8*q),y+34+m,x+d*(u+8+10*q),y+52+m],C[0],5)}
 claw([x+d*110,y+6],hF,1,0)}
// 2 · MADAME GLOW. A deep-sea angler with a lantern that looks like a friendly boat. (x,y) middle, faces d; bite 0..1, fat 0..1 (blown up), lit lamp
function madame(x,y,o={}){const d=o.d??1,s=o.s??1,b=o.bite??.15,f=o.fat??0,C=['#6a8f8a','#3a5a66','#182a3a'],w=sin(T*3)
 push(x,y,o.a??0,d*s*(1+.55*f),s*(1+.85*f))
 // tail and fins
 push(-190,0,.22*w*(1-f*.6));blob([30,-46,-60,-30,-130,-96,-116,-10,-140,80,-56,34,30,50],grad(-140,-96,180,180,...C),K,8);for(let i=0;i<4;i++)curve([-50,-10+i*8,-90,-40+i*28,-122,-66+i*44],'#ffffff22',5);pop()
 blob([-60,-126,-130,-196,-70,-214+8*w,-10,-204,40,-156],C[1],K,7);for(let i=0;i<4;i++)line(-40+i*22,-140,-70+i*26,-196,'#ffffff22',5)
 // body
 blob([-210,-20,-150,-112,-20,-160,110,-140,196,-60,176,10,120,120+60*b,-20,150,-150,96],radial(-10,-10,240,...C),K,9,.5)
 for(let i=0;i<4;i++)curve([-128+i*42,-66,-140+i*42,0,-120+i*42,64],i%2?'#d9cbb4':'#c4b49c',11);for(let i=0;i<8;i++)dot(-150+i*36,-90+26*sin(i*2.4),7,i%2?'#8dffb0':'#ffe27a');for(let i=0;i<8;i++)lite(-150+i*36,-90+26*sin(i*2.4),26,i%2?'#8dffb0':'#ffe27a',.6)
 // mouth: upper jaw fixed, lower jaw drops
 const J=.12+.78*b;blob([60,-28,150,-66,228,-34,214,-10+90*J,150,40+130*J,70,60+60*J],'#1a0818',K,6);if(b>.2)lite(150,20+30*J,110,'#c92a5a',.5)
 push(80,44,J*.62);blob([-40,-30,40,-6,130,-18,164,-52,150,10,70,46,-30,40],grad(-40,-50,200,100,...C),K,8);for(let i=0;i<6;i++){const u=26+i*24;poly([u-10,-6-3*i*.6,u+10,-8-3*i*.6,u+2,-52-16*(i%2)-3*i],'#fff6d8',K,3.4)}pop()
 blob([40,-60,110,-98,196,-86,236,-44,214,-22,140,-34,60,-14],grad(40,-100,200,90,...C),K,8);for(let i=0;i<6;i++){const u=92+i*24;poly([u-10,-34+i*1.6,u+10,-33+i*1.6,u+1,8+17*(i%2)],'#fff6d8',K,3.4)}
 curve([66,-22,140,-42,220,-28],'#d9285a',9)
 // eye with lashes, pearl earring
 const cl=o.blink??((T+1)%4<.12?1:0);dot(70,-96,34,'#fffbd8',K,6,34*(1-.9*cl));if(cl<.5){dot(78,-94,14,'#8a2ac9',K,2);dot(80,-94,7,K);dot(73,-102,5,'#fff')}blob([30,-104,50,-140,96,-140,112,-104,72,-118],lit(C[1],-.2),K,5);for(let i=0;i<4;i++)curve([40+i*22,-126-6*sin(i),32+i*24,-146,26+i*27,-158],K,6);dot(-6,-20,15,radial(-6,-20,16,'#ffffff','#e8dcf0','#9a8ab0'),K,4)
 blob([-20,70,-70,104,-60,150+10*w,-10,120,14,86],C[1],K,6)
 // the lure
 {const L0=o.lure||[250,-190],on=o.lamp??1;curve([40,-150,60,-260,170,-300,L0[0]-10,L0[1]-52+8*w],K,17);curve([40,-150,60,-260,170,-300,L0[0]-10,L0[1]-52+8*w],C[1],9);push(L0[0],L0[1]+8*w,.1*w);if(on>.02)lite(0,0,300,'#ffe27a',on);line(-10,-52,0,-30,K,8);box(-26,-32,52,58,on>.05?radial(0,-4,44,'#ffffff','#ffe27a','#ffb02e'):'#4a5a5a',K,6,12);poly([-32,-30,0,-54,32,-30],'#c98a2e',K,5);box(-32,22,64,12,'#c98a2e',K,5,4);line(0,-30,0,24,'#8a4a1e',5);pop()}
 pop()}
// 3 · OLD BRASS, a giant diver who never went home. (x,y) = hips. hands and feet are world points
function brass(x,y,o={}){const s=o.s??1,la=o.lean??0,d=o.d??-1,SU=['#c9b07a','#8f7442','#463620'],BR=['#ffe6a0','#d99a3a','#7a4a1a'],P=(u,v)=>[x+s*(u*cos(la)-v*sin(la)),y+s*(u*sin(la)+v*cos(la))]
 const hL=o.hL??P(-210,40),hR=o.hR??P(210,40),fL=o.fL??[x-90*s,y+330*s],fR=o.fR??[x+90*s,y+330*s]
 // the air hose
 {const h=P(-d*60,-380),q=o.cut??0,p=[...h,h[0]-d*170*s,h[1]-150*s+14*sin(T*2),h[0]-d*(q?300+40*sin(T*9):420)*s,h[1]-(q?120-120*sin(T*11)*.6:420)*s];if(!q)p.push(h[0]-d*520*s,h[1]-1500*s);for(const [co,w] of [[K,44],['#c9582e',30],['#ff9a5a',9]])curve(p,co,w*s);if(!q)for(let i=1;i<9;i++){const u=i/9,j=min(2,floor(u*3)),a=p[j*2],b=p[j*2+1],v=u*3-j;dot(mix(a,p[j*2+2]??a,v),mix(b,p[j*2+3]??b,v),3*s,'#7a2a1a')}if(q)bubbles(p[4],p[5],12,{h:420,w:60,r:20,sp:1,drift:0})}
 for(const [f,h,k] of [[fR,44,1],[fL,-44,0]]){const a=P(h,10);limb(...a,f[0],f[1]-50*s,170*s,160*s,o.kn??[d,-.2],[62*s,54*s,46*s],SU,{leg:1,ink:7});push(f[0],f[1],0,s*(d<0?-1:1),s);box(-46,-66,96,36,BR[1],K,6,8);blob([-52,-34,-54,2,96,2,98,-20,60,-40,20,-44],vert(-40,44,'#8a93a8','#3f4866'),K,7,.3);for(let i=0;i<4;i++)dot(-30+i*30,-10,5,'#cfd8ea',K,2);pop()}
 const arm=(sd,h)=>{const a=P(sd*120,-230),e=limb(...a,...h,(o.l1??175)*s,(o.l2??170)*s,(sd<0?o.pL:o.pR)??[sd,.35],[58*s,50*s,40*s],SU,{ink:7}),g=(sd<0?o.gL:o.gR)??.4;dot(...along(e,1,.62,.62)[0].slice(0,2),0,K);push(e[2],e[3],e.a,s,s*(h[0]<a[0]?-1:1));box(-34,-44,26,88,hor(-34,26,...BR),K,6,6);blob([-12,-38,30,-44,62,-26,66,10,40,40,-10,38],grad(-12,-44,80,84,'#a8584a','#6a2a2e'),K,7);for(let i=0;i<4;i++){const v=-26+i*18,cu=g*34;curve([52,v,84-cu*.4,v-4+i*3,96-cu*1.5,v+4+cu*.5*(1)],K,29);curve([52,v,84-cu*.4,v-4+i*3,96-cu*1.5,v+4+cu*.5],'#a8584a',18)}curve([14,-36,44,-62,70-g*20,-58+g*16],K,29);curve([14,-36,44,-62,70-g*20,-58+g*16],'#a8584a',18);pop()}
 if(o.front!=='L')arm(1,hR);else arm(-1,hL)
 push(x,y,la,s);blob([-124,-250,-60,-286,60,-286,124,-250,130,-120,104,40,60,70,-60,70,-104,40,-130,-120],grad(-130,-280,260,350,...SU),K,8,.35);for(const v of [-150,-60])curve([-118,v,0,v+18,118,v],'#46362066',7);box(-96,14,192,30,'#6a4a2a',K,6,4);box(-24,8,48,42,BR[1],K,5,5);box(-58,-196,116,86,vert(-196,86,'#a9b6cc','#5d6a86'),K,6,12);label('XIII',0,-152,40,'#2a2436',null,0,'center',F1);for(const u of [-1,1]){line(u*44,-196,u*60,-262,K,14);line(u*44,-196,u*60,-262,'#6a4a2a',7)}
 for(let i=0;i<3;i++){box(-96+i*76,-96+30*(i%2),34,30,i%2?'#a88a54':'#7a6a4a',K,3.4,3);line(-92+i*76,-92+30*(i%2),-66+i*76,-70+30*(i%2),'#e8d8a8',2)}
 // helmet
 blob([-116,-262,-90,-306,90,-306,116,-262,70,-240,-70,-240],vert(-306,70,...BR),K,7);push(0,-372,(o.tilt??0));dot(0,0,112,radial(0,0,114,...BR),K,9);curve([-84,-60,-20,-100,50,-88],'#fff6d0aa',12);dot(0,-112,18,BR[1],K,6);for(const u of [-1,1]){dot(u*92,6,30,BR[1],K,6,40);dot(u*98,6,15,'#1a2a34',K,4,26)}
 const E1=o.eye??'#ff5a2a';dot(d*12,4,70,BR[2],K,7);dot(d*12,4,57,'#0c1a24',K,5);for(let i=0;i<8;i++)dot(d*12+64*cos(i*PI/4+.4),4+64*sin(i*PI/4+.4),5,'#fff0c0',K,1.8);const fl=o.fill??0;if(fl>0){c.save();c.beginPath();c.arc(d*12,4,55,0,TAU);c.clip();box(-80,60-120*fl,190,130,'#8fe0ff');for(let i=0;i<9;i++)bub(-40+i*13,50-110*fl*((T*1.4+i*.3)%1),7);c.restore()}
 if(o.dead!==1){blob([d*12-34,-4,d*12-26,-34,d*12+26,-34,d*12+34,-4,d*12+18,24,d*12+16,40,d*12-16,40,d*12-18,24],'#cdd6b0',K,4,.4);for(const u of [-14,15]){dot(d*12+u,-6,10,'#1a0f14');dot(d*12+u,-6,5.6,E1);lite(d*12+u,-6,46,E1,1)}for(let i=0;i<4;i++)box(d*12-14+i*7.4,22,6,10+6*(o.mouth??.2),'#f4ecc8',K,1.6,1)}
 for(const u of [-1,1])curve([d*12+u*40,-42,d*12+u*6,-4,d*12-u*38,44],'#7a4a1a',0.01);line(d*12-54,4,d*12+54,4,K,7);line(d*12-54,4,d*12+54,4,BR[1],3.4);line(d*12,-50,d*12,58,K,7);line(d*12,-50,d*12,58,BR[1],3.4);pop();pop()
 if(o.front!=='L')arm(-1,hL);else arm(1,hR)}
// 4 · MOBY DREAD, a whale that is only bones. (x,y) = back of the skull; faces d. part: 'back' | 'front' | undefined; jaw 0..1
const BONE=['#f4ecd8','#c9bca4','#6e6474']
function boneLine(p,w,k=1){curve(p,K,w+13*k);curve(p,BONE[1],w);curve(p.map((v,i)=>v-(i%2?w*.2:w*.12)),BONE[0],w*.42)}
function spineAt(i,o={}){const u=i*96;return[-u,-30+34*sin(T*1.1-i*.34)*min(1,i/5)*(o.wave??1)+(o.bend??0)*i*i]}
function moby(x,y,o={}){const d=o.d??-1,s=o.s??1,J=o.jaw??.1,part=o.part,co=o.eye??'#7affe8',n=o.n??17,alive=o.life??1
 push(x,y,o.a??0,d*s,s)
 if(part!=='front'){ // tail, spine, far ribs, heart
  {const [ax,ay]=spineAt(n,o),[bx,by]=spineAt(n-1,o),a=atan2(by-ay,bx-ax);push(ax-20,ay,a);for(const u of [-1,1]){boneLine([0,0,-60,u*90,-150,u*170,-230,u*160],26);boneLine([-10,u*8,-90,u*60,-190,u*104],18)}pop()}
  for(let i=n-1;i>=0;i--){const [a,b]=spineAt(i,o);if(i<11&&i>0){const l=(330-abs(i-5)*26)*(o.rib??1),k=o.close??0;for(const [co2,w] of [[K,34],['#8f849a',21]])curve([a,b+10,a-60,b+l*.42,a-34+40*k,b+l*.86,a+34+60*k,b+l],co2,w)}}
  if((o.heart??1)>0){const h=o.heart??1,[a,b]=spineAt(o.hi??6,o),q=1+.09*sin(T*5);line(a,b,a,b+96,K,9);line(a,b,a,b+96,'#8a7a8a',4);lite(a,b+150,300*h,'#ff5a7a',.7*h);push(a,b+150,.06*sin(T*2),q);poly([-38,-54,38,-54,52,-30,46,50,-46,50,-52,-30],'#3a2a40',K,7);dot(0,2,33,radial(0,2,36,'#ffffff','#ff9ab0','#e02a5a'),K,4);for(const u of [-26,0,26])line(u,-50,u,48,K,6);box(-52,-66,104,18,'#c9a03e',K,5,5);dot(0,-74,12,null,K,8);dot(0,-74,12,null,'#c9a03e',4);pop()}
  // far flipper
  if(o.flip!==0){const h=o.hB??[-300,330];flipper([-150,120],h,.86,1)}}
 if(part!=='back'){
  for(let i=n-1;i>=0;i--){const [a,b]=spineAt(i,o),r=46-i*1.5;if(i<11&&i>0&&part){}poly([a-14,b-20,a-34,b-r*2.1-20,a+18,b-24],BONE[1],K,6);push(a,b,.1*sin(T-i));box(-40,-r*.72,78,r*1.44,vert(-r*.7,r*1.4,...BONE),K,7,16);dot(0,0,r*.3,'#4a4054',null);pop();if(i<11&&i>0){const l=(350-abs(i-5)*26)*(o.rib??1),k=o.close??0;boneLine([a+6,b+22,a+72,b+l*.36,a+64+20*k,b+l*.8,a-8+60*k,b+l*1.06],24)}}
  skull(J,co,alive,o)
  if(o.flip!==0)flipper([-130,150],o.hF??[-250,430],1,0)}
 pop()}
function flipper(s0,h,k,far){const C=far?['#a99eb0','#7a6f86','#463c54']:BONE,e=limb(...s0,...h,170*k,160*k,[-1,.2],[34*k,25*k,22*k],C,{ink:7,muscle:-.12});push(e[2],e[3],e.a,k);for(let i=0;i<4;i++){const q=(i-1.5)*.24;const p=[0,(i-1.5)*13,70,(i-1.5)*26,130-12*abs(i-1.2),(i-1.5)*44];curve(p,K,27);curve(p,C[1],16);for(const u of [.5,1])dot(p[2]*u*1.0,p[3]*u,10,C[0],K,3)}dot(0,0,27*k,C[1],K,6);pop()}
function skull(J,co,al,o={}){ // nose to the right
 push(-10,60,.62*J);blob([-70,10,40,34,240,20,470,-26,590,-96,610,-70,520,60,300,120,60,112,-70,70],vert(-90,210,...BONE),K,9,.45);for(let i=0;i<13;i++){const u=130+i*34,v=26-i*1.2-(i>8?(i-8)*13:0);poly([u-14,v+6,u+14,v+1,u+3,v-62-14*(i%2)],'#fffaf0',K,4.4)}pop()
 blob([-120,-10,-130,-120,-40,-214,120,-226,330,-176,540,-110,640,-40,600,6,440,-10,250,24,90,54,-60,60],grad(-120,-220,740,280,...BONE),K,10,.45);for(const q of [[60,-190,220,-168,380,-128],[120,-140,300,-120,480,-78],[330,-60,430,-44,540,-40]])curve(q,'#6e647488',7);for(let i=0;i<13;i++){const u=150+i*35,v=18-i*2.4;poly([u-14,v-6,u+14,v-9,u+2,v+50+16*(i%2)],'#fffaf0',K,4.4)}
 blob([-20,-62,10,-128,90,-132,128,-80,96,-30,20,-24],'#140a1c',K,8);const bl=(T+.6)%5<.13?0:1;if(al>0&&bl){lite(54,-78,190,co,.95*al);dot(56,-78,30,radial(56,-78,32,'#ffffff',co,lit(co,-.5)),null);dot(70,-76,11,'#0c0614');}
 blob([-20,-108,40,-146,136,-104,120,-88,60,-112,10,-92],lit(BONE[1],-.2),K,6);crackArt(250,-90,.7,1,4);dot(520,-64,15,'#140a1c',K,5,10)
 // the scars of old hunts
 for(const [u,v,a] of [[180,-196,-1.1],[300,-158,-.8],[-60,-160,-2]]){push(u,v,a);line(0,0,90,0,K,13);line(0,0,90,0,'#8a5a3a',7);poly([86,-12,112,0,86,12],'#8a93a8',K,4);pop()}}
