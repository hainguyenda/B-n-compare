// ===================== Four big things that live in orbit, four different shapes =====================
function fangs(pts,h,flip=1,co='#fff6d8'){for(let i=0;i<pts.length-1;i++){const [x,y]=pts[i],[u,v]=pts[i+1],a=atan2(v-y,u-x);poly([x,y,u,v,(x+u)/2-sin(a)*h*flip*(i%2?.75:1),(y+v)/2+cos(a)*h*flip*(i%2?.75:1)],co,K,3)}}
function bigEye(x,y,r,o={}){const op=o.open??1,co=o.col||['#fffbe0','#ffd24a','#e8602a'];lite(x,y,r*2.2,co[1],.35*op);dot(x,y,r+4,K);c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();dot(x,y,r,radial(x,y,r,...co));const l=o.look||[0,0];dot(x+l[0]*r*.5,y+l[1]*r*.5,r*(o.pup??.36),K);dot(x+l[0]*r*.5-r*.14,y+l[1]*r*.5-r*.16,r*.13,'#fff');const h=2*r*(1-op);box(x-r-2,y-r-2,2*r+4,h,o.lid||'#5a3a6a',K,3);if(op<1)box(x-r-2,y+r-h*.35,2*r+4,h,o.lid||'#5a3a6a',K,3);c.restore();if(o.brow)line(x-r*1.1,y-r*(1.0-.45*o.brow),x+r*1.1,y-r*(1.0+.45*o.brow),K,9)}
// 1 · DISHFACE: a dead satellite. Its dish is a mouth, its sun panels flap like wings
function dishface(x,y,o={}){
 const d=o.d??1,f=o.flap??sin(T*3.4),op=o.open??(.3+.2*sin(T*4)),hurt=o.hurt??0;push(x,y,(o.rot??0)+.04*sin(T*1.7),d*(o.s??1),o.s??1)
 for(const e of [-1,1]){if(e<0?o.noL:o.noR)continue;push(-70+6*sin(T),e*96,e*(.35+.3*f)-.1);line(0,0,0,e*46,K,17);line(0,0,0,e*46,'#c8b8d0',9);for(let j=0;j<3;j++){push(0,e*(62+j*92),e*.13*f*(j+1));box(-62,e>0?0:-86,124,86,K,null,0,6);box(-56,e>0?5:-81,112,76,vert(e>0?5:-81,76,'#5a8aff','#2a3aa8','#1a1a5a'));for(let i=1;i<4;i++)line(-56+i*28,e>0?5:-81,-56+i*28,e>0?81:-5,'#aac8ff88',2);line(-56,e*43,56,e*43,'#aac8ff88',2);if(hurt>0&&(j+e)%2===0)poly([-20,e*20,8,e*36,-6,e*60,24,e*70],'#0a0a2a',K,2);pop()}pop()}
 // the body: a crumpled gold box
 poly([-150,-92,-40,-108,52,-88,62,84,-48,104,-146,86],grad(-150,-100,200,200,'#ffe08a','#d8903a','#7a3a3a'),K,8);for(let i=0;i<16;i++){const u=-134+rand(i*3)*180,v=-84+rand(i*7)*170;poly([u,v,u+26*rand(i),v-12,u+20,v+16],i%2?'#fff0b055':'#5a203055')}for(const v of [-60,56])for(let i=0;i<6;i++)dot(-130+i*34,v+(i%2)*6,4,'#7a5a4a',K,2)
 box(-128,-28,58,52,'#3a2f5a',K,5,6);for(let i=0;i<3;i++)line(-120+i*16,-18,-120+i*16,14,i===floor(T*3)%3?'#ff5a4a':'#6a5a8a',6)
 // cables that hang and grab. o.a: where the two plugs are, in its own frame
 const H=o.a||[[150+20*sin(T*1.3),150+16*sin(T*1.9)],[40+20*sin(T*1.1+1),190+14*sin(T*1.6)]];H.forEach(([u,v],i)=>{const sx=i?-30:30;const e=limb(sx,80,u,v,o.al??95,o.al??95,[i?-1:.4,1],[13,10,8],['#8a7ab8','#5a4a8a','#2f2458'],{ink:4.5});push(u,v,e.a);box(-4,-17,30,34,'#ff7a5a',K,5,6);for(const q of [-8,8])box(26,q-3.5,17,7,'#ffe07a',K,3,2);pop()})
 // neck and dish: the big round mouth
 box(46,-22,52,44,'#8a7a9a',K,6,6);push(118,0,.06*sin(T*2.3));c.beginPath();c.ellipse(0,0,64,142,0,0,TAU);paint(hor(-64,128,'#c8b8d8','#fff6ea','#a090b8'),K,9);c.beginPath();c.ellipse(10,0,48,122,0,0,TAU);paint(hor(-38,96,'#8a7ab0','#e8dcf0'),K,4);for(const r of [.75,.5])c.beginPath(),c.ellipse(10,0,48*r,122*r,0,0,TAU),paint(null,'#6a5a9a88',3)
 c.beginPath();c.ellipse(16,20,30+6*op,(34+52*op),0,0,TAU);c.save();paint('#2a0a24',K,6);c.clip();blob([0,60,16,40+20*op,36,60,34,110,2,110],'#e8486a',K,3);c.restore();const N=9,up=[],dn=[];for(let i=0;i<=N;i++){const a=PI*1.08+i*PI*.84/N,b=PI*.92-i*PI*.84/N;up.push([16+(30+6*op)*cos(a),20+(34+52*op)*sin(a)]);dn.push([16+(30+6*op)*cos(b),20+(34+52*op)*sin(b)])}fangs(up,17+8*op,1);fangs(dn,13+6*op,-1)
 pop()
 // two eyes on bent antennas
 for(const [i,ex,ey,r] of [[0,70,-170,31],[1,150,-186,24]]){const u=ex+7*sin(T*2+i*2),v=ey+5*sin(T*2.6+i);curve([90+i*24,-92,ex-14+i*20,-130,u,v],K,15);curve([90+i*24,-92,ex-14+i*20,-130,u,v],'#c8b8d8',7);bigEye(u,v,r,{look:o.look||[.7,.3],open:o.eyes??1,lid:'#8a6a4a',brow:o.angry?(i?-.8:.8):0,col:hurt>.5?['#ffffff','#ff9a8a','#c8203a']:undefined})}
 if(hurt>0)for(let i=0;i<3;i++)if(sin(T*17+i*3)>.4)lightning(-60+i*60,-90+i*40,-20+i*70,40,'#7af8ff',.8*hurt,i,1)
 pop()}
// 2 · FROSTFANG: a comet with a wolf's head, and a tail as long as the sky
function frostfang(x,y,o={}){
 const d=o.d??1,s=o.s??1,op=o.open??.3,m=o.melt??0,run=T*7;push(x,y,o.rot??0);c.scale(d*s,s)
 // tail of gas and ice
 for(let j=0;j<5;j++){const P=[-60,(j-2)*34];for(let i=1;i<9;i++)P.push(-60-i*118*(1-m*.5),(j-2)*(34-i*1.2)+26*sin(T*4-i*.8+j*1.7)*(i/5));const co=['#4a9ae0','#7ad8ff','#e8fcff','#9ae0ff','#5a8ae8'][j];c.globalAlpha=.5*(1-m*.6);curve(P,co,52-6*abs(j-2)*2,.6);c.globalAlpha=1}for(let i=0;i<22;i++){const q=(T*(.7+.5*rand(i))+rand(i*3))%1,X=-80-900*q,Y=(rand(i*7)-.5)*190*(1+.4*q);push(X,Y,T*3+i);alpha((1-q)*(1-m));poly([-10,-5,6,-10,12,4,-4,10],'#eafcff','#4a8ac0',2.6);pop()}
 // mane of crystals
 for(let i=0;i<15;i++){const a=PI*.42+i*PI*1.15/14,l=(150+70*rand(i*5)+14*sin(T*5+i))*(1-.55*m),w=.2;poly([80*cos(a-w)-20,80*sin(a-w)*1.1,l*cos(a)-50,l*sin(a)*.95,80*cos(a+w)-20,80*sin(a+w)],i%2?grad(-150,-120,120,240,'#d8f8ff','#5aa8e0'):grad(-150,-120,120,240,'#ffffff','#8ad0f8'),'#2a5a9a',4)}
 // paws running on nothing
 for(const [i,px] of [[0,10],[1,-40]]){const a=run+i*2.4,u=px+92*cos(a)+30,v=132+34*sin(a);const e=limb(px,60,u,v,62,62,[-1,.2],[30,22,17],['#f4fdff','#a8dcf8','#4a8ac8'],{ink:5});push(u,v,.2);blob([-24,-14,18,-18,34,0,26,18,-22,18],'#f4fdff',K,5,.5);for(let j=0;j<3;j++)poly([14+j*7,8+j*-7,34+j*4,12-j*8,16+j*6,16-j*8],'#4a6ab0',K,2.4);pop()}
 // head
 blob([-86,-70,-20,-104,52,-88,88,-46,84,40,20,92,-66,80,-104,10],grad(-90,-100,150,200,'#ffffff','#bfe8fc','#5a9ad8'),K,7,.5);for(const [ex,ey,q] of [[-42,-92,-.35],[34,-98,.12]]){push(ex,ey,q);poly([-24,10,-8,-78,26,6],grad(-20,-70,40,80,'#ffffff','#8ac8f0'),K,6);poly([-8,2,-4,-48,12,0],'#5a7ac8');pop()}
 const j=op*.75;push(40,30,j);blob([-30,-4,60,2,128,6,140,18,120,34,30,44,-30,34],vert(0,44,'#bfe8fc','#4a8ac8'),K,6,.4);fangs([[128,8],[108,6],[88,5],[68,3],[48,2]],24,-1);pop();if(op>.12){poly([44,22,150,18,40+128*cos(j)-6*sin(j),30+128*sin(j),44,46],'#1a1040');blob([56,34,96,34+30*j,126,40+56*j,96,48+54*j,60,46+20*j],'#e8608a',K,3)}
 blob([20,-40,90,-34,158,-14,172,8,156,24,60,30,10,24],grad(20,-40,140,70,'#ffffff','#d8f4ff','#7ab8e8'),K,6.5,.4);fangs([[52,27],[74,28],[96,27],[118,26],[140,24],[158,18]],30,1);blob([146,-20,172,-18,180,-4,164,6,146,0],'#2a2a5a',K,4);dot(154,-13,4,'#ffffff99')
 bigEye(36,-32,22,{look:o.look||[.7,.1],open:(o.eyes??.72),col:['#ffffff','#5af0ff','#1a7ad8'],lid:'#bfe8fc',brow:-.7,pup:.3});for(let i=0;i<3;i++)curve([90+i*20,2,86+i*20,12,92+i*20,20],'#5a9ad8',3)
 if(m>0)for(let i=0;i<9;i++){const q=(T*1.4+i/9)%1;dot(-60+i*26,70+120*q,8*(1-q)+2,'#8ae0ff',K,2)}
 lite(60,-20,240,'#8ae8ff',.24);pop()}
// 3 · GLOBULA: a living drop of slime. You can see everything it has swallowed
function globula(x,y,o={}){
 const s=o.s??1,sx=(o.sx??1)*s,sy=(o.sy??1)*s,n=22,P=[],w=o.w??1;for(let i=0;i<n;i++){const a=i*TAU/n,r=260*(1+.045*w*sin(T*2.6+i*1.9)+.03*w*sin(T*4.1-i*1.1)+(o.bulge?o.bulge(a):0));P.push(r*cos(a)*sx,r*sin(a)*sy)}
 push(x,y);for(let i=0;i<7;i++){const a=PI*.12+i*PI*.76/6,X=240*cos(a)*sx,Y=236*sin(a)*sy,l=(150+80*rand(i*3))*s,Q=[X,Y];for(let j=1;j<5;j++)Q.push(X+cos(a)*j*18+26*sin(T*2.4+i*1.3-j*.8)*(j/3),Y+j*l/4);curve(Q,K,(27-i%2*6)*s);curve(Q,'#58c84a',(18-i%2*6)*s);curve(Q,'#c8ff7a88',(6)*s)}
 blob(P,(()=>{const R=270*max(sx,sy),g=c.createRadialGradient(-70*sx,-90*sy,20,0,0,R);g.addColorStop(0,o.solid?'#d8ff8a':'#e8ffb055');g.addColorStop(.6,o.solid?'#7ae04a':'#7ae04a66');g.addColorStop(1,o.solid?'#2f8a4a':'#2f8a4aaa');return g})(),K,9,.6)
 for(let i=0;i<11;i++){const q=(T*.13+rand(i*3))%1,a=i*2.4;dot(170*cos(a)*sx*(.4+.6*rand(i)),(170-340*q)*sy*.8,(8+13*rand(i*7))*s,'#eaffb055','#2f8a4a88',2.4)}
 c.save();c.globalAlpha=.7;curve([-190*sx,-110*sy,-120*sx,-190*sy,-10*sx,-214*sy],'#ffffff',20*s);dot(70*sx,-196*sy,11*s,'#fff');c.restore()
 const L0=o.look||[0,.2],eo=o.eyes??1;for(const [i,ex,ey,r] of [[0,-104,-60,46],[1,-2,-96,58],[2,104,-48,38]]){const X=ex*sx+8*sin(T*1.3+i*2),Y=ey*sy+7*sin(T*1.7+i);bigEye(X,Y,r*s,{open:eo,look:L0,lid:'#58b84a',col:['#ffffff','#ffe0f0','#ff7ab8'],pup:.4});curve([X,Y+r*s,X*.8,Y+r*s+40*s,X*.5,Y+90*s],'#ff9ac888',5*s)}
 const op=o.open??.25,my=66*sy,mw=130*sx,mh=(18+90*op)*sy;blob([-mw,my-8,-mw*.4,my+4,mw*.4,my+4,mw,my-8,mw*.55,my+mh,0,my+mh*1.18,-mw*.55,my+mh],'#1c4a2a',K,7*s,.5);if(op>.12)blob([-mw*.5,my+mh*.9,0,my+mh*.55,mw*.5,my+mh*.9,0,my+mh*1.1],'#ff7ab8',K,3);const D=[];for(let i=0;i<=7;i++){const u=-1+i*2/7;D.push([u*mw*.86,my-4+10*(1-u*u)])}fangs(D,18*s+16*op*s,1,'#eaffd0');pop()}
// 4 · OLD BREATHLESS: empty, wrinkled and out of breath. It puts its lips on a door and drinks the air, and grows
// fill 0..1 how much air it holds · lips [x,y] where the mouth is · hands [[x,y],[x,y]] what it holds on to · flow -1..1 which way the air runs
function breathless(x,y,o={}){
 const f=o.fill??0,R=mix(150,430,f),w=1-f,d=o.d??1,n=40,P=[],strain=sat((f-.72)/.28),hv=.02*sin(T*(1.6+3*f));push(x,y,o.rot??0)
 const rr=a=>{const wr=w*w*.17*(sin(a*7+1)+.6*sin(a*13+2)+.5*sin(a*19));return R*(1+hv+wr*(.75+.25*sin(T*1.5+a*3))+.012*strain*sin(T*31+a*9))}
 // tattered fins
 for(const e of [-1,1]){const q=.4*sin(T*(3+6*f)+e);push(-d*R*.55,e*R*.62,e*(.4+q));for(let i=0;i<4;i++)poly([0,0,-d*(70+20*i),e*(26+i*32),-d*(36+22*i),e*(50+i*36)],i%2?'#8a4a9a':'#a85ab0',K,5);pop()}
 for(let i=0;i<n;i++){const a=i*TAU/n,r=rr(a);P.push(r*cos(a)*(1-.06*w),r*sin(a)*(1+.16*w))}
 blob(P,(()=>{const g=c.createRadialGradient(-R*.35,-R*.45,R*.08,0,0,R*1.12);const A=f>.6?['#ffd0e8','#e070b0','#7a2a7a']:['#d090c8','#8a4a94','#3a1c58'];g.addColorStop(0,A[0]);g.addColorStop(.5,A[1]);g.addColorStop(1,A[2]);return g})(),K,10,.7)
 // wrinkles close as it fills
 for(let i=0;i<13;i++){const a=i*TAU/13+.2,l=w*R*.6;if(w<.06)break;curve([rr(a)*.94*cos(a),rr(a)*.98*sin(a),(R*.94-l*.5)*cos(a+.14),(R*.94-l*.5)*sin(a+.14),(R*.92-l)*cos(a+.02),(R*.92-l)*sin(a+.02)],'#2a1040',3+7*w)}
 // stretch marks, patches and stitches appear when it is too full
 for(const [a,q,sz] of [[-2.2,.62,46],[.9,.66,58],[2.4,.6,40]]){const X=R*q*cos(a),Y=R*q*sin(a),z=sz*(.6+.7*f);push(X,Y,a);box(-z/2,-z/2,z,z,a>0?'#5ab8a8':'#ffb04a',K,5,6);for(let i=0;i<4;i++)for(const e of [-1,1]){line(-z*.36+i*z*.24,e*z/2-6,-z*.36+i*z*.24,e*z/2+6,K,3.4);line(e*z/2-6,-z*.36+i*z*.24,e*z/2+6,-z*.36+i*z*.24,K,3.4)}pop()}
 if(strain>0)for(let i=0;i<7;i++){const a=i*TAU/7+.5,P2=[];for(let j=0;j<5;j++)P2.push((R*(.95-j*.13))*cos(a+.05*sin(j*2+i)),(R*(.95-j*.13))*sin(a+.05*sin(j*2+i)));curve(P2,'#ffd0f0',2+3*strain)}
 // a crown of dead aerials
 for(let i=0;i<5;i++){const a=-PI/2+(i-2)*.3+.08*d,b=rr(a)*.98,l=(54+30*(i%2))*(1+.3*f);line(b*cos(a),b*sin(a),(b+l)*cos(a),(b+l)*sin(a),K,13);line(b*cos(a),b*sin(a),(b+l)*cos(a),(b+l)*sin(a),'#c8c0d8',6);dot((b+l)*cos(a),(b+l)*sin(a),9,i%2?'#ff5a4a':'#ffd24a',K,4);if(sin(T*3+i)>.5)lite((b+l)*cos(a),(b+l)*sin(a),36,'#ff5a4a',.8)}
 pop()
 // arms: long, thin, with sucker fingers
 const HD=o.hands||[[x+d*R*1.5,y-R*.9],[x+d*R*1.4,y+R]];const ARM=i=>{const e0=i?1:-1,sx=x+d*R*.42,sy=y+e0*R*.62,[u,v]=HD[i],D=hypot(u-sx,v-sy),l=max(170,D*.56);rigKey='bre'+i;const e=limb(sx,sy,u,v,l,l,[-d*.3,e0],[34,25,19],f>.6?['#ffb0dc','#c860a0','#6a2468']:['#b878b8','#7a3f86','#32184c'],{ink:6});rigKey=null;push(u,v,e.a);for(let j=0;j<4;j++){const q=(j-1.5)*.42+.05*sin(T*3+j),X=46*cos(q),Y=46*sin(q);line(6*cos(q),12*sin(q),X,Y,K,22);line(6*cos(q),12*sin(q),X,Y,'#c878b8',13);dot(X,Y,13,'#ffb0dc',K,4);dot(X,Y,5.5,'#7a2a6a')}dot(0,0,22,'#a858a0',K,5);pop()};ARM(0);ARM(1)
 // the trunk: what it swallows can be seen going down
 const bx=x+d*R*.72,by=y+R*.12,[lx,ly]=o.lips||[bx+d*150,by+60+20*sin(T*2)],sag=o.taut?10:60*sin(T*1.1)*.4+44,N=20,Q=[],flow=o.flow??0;for(let i=0;i<=N;i++){const u=i/N,k=1-u;Q.push([k*k*bx+2*k*u*((bx+lx)/2)+u*u*lx,k*k*by+2*k*u*((by+ly)/2+sag)+u*u*ly])}
 const TW=u=>mix(R*.3,34,sat(u*1.5))+(abs(flow)>.05?17*abs(flow)*max(0,sin((u*3+T*2.4*(flow>0?1:-1))*TAU)):3*sin(u*30+T*2));for(const [ex,q] of [[7,K],[0,null]])for(let i=0;i<=N;i++)dot(Q[i][0],Q[i][1],TW(i/N)+ex,q||(i%2?(f>.6?'#e884c0':'#9a5aa4'):(f>.6?'#c8609c':'#7a4088')))
 if(abs(flow)>.05)for(let i=0;i<5;i++){const u=((i/5+T*.8*(flow>0?-1:1))%1+1)%1,q=Q[floor(u*N)];lite(q[0],q[1],60,'#7af8ff',.8*abs(flow))}
 {const p=Q[N],q=Q[N-2],a=o.taut?(d>0?0:PI):atan2(p[1]-q[1],p[0]-q[0]);push(p[0],p[1],a);const m=o.pop??1;c.beginPath();c.ellipse(8,0,20,62*m,0,0,TAU);paint('#ff9ac8',K,7);c.beginPath();c.ellipse(15,0,11,46*m,0,0,TAU);paint('#2a0a24',K,4);for(let i=0;i<8;i++){const b=i*TAU/8;poly([15+10*cos(b),44*m*sin(b),15+10*cos(b+.5),44*m*sin(b+.5),15+4*cos(b+.25),27*m*sin(b+.25)],'#fff6d8',K,2.4)}pop()}
 // eyes: half shut and tired when empty, popping out when full
 const ex=x+d*R*.3,ey=y-R*.34,es=mix(38,66,f),lk=o.look||[d*.7,.2];for(const [q,m] of [[-1,1],[1,.8]]){const X=ex+q*es*1.18+(q<0?0:8),Y=ey+(q>0?-8:0)+3*sin(T*2+q);bigEye(X,Y,es*m*(1+.12*strain),{open:o.eyes??mix(.55,1,f),look:lk,lid:f>.6?'#c8609c':'#6a3478',col:strain>.4?['#ffffff','#ffd0d0','#ff5a6a']:['#fffbe0','#ffe07a','#e88a2a'],pup:mix(.4,.2,f),brow:o.scared?-.0:q*-.7*(o.angry??1)})}
 if(o.sweat)for(let i=0;i<4;i++){const q=(T*1.6+i/4)%1;dot(ex+(i-1.5)*60,ey-es*1.6+90*q,8*(1-q)+3,'#9ae8ff',K,2.4)}}
