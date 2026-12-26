// ===================== The four that hunt the train. All invented for this film =====================
const GL=(x,y,r,col='#fff6a0',look=[0,0],cl=0)=>{dot(x,y,r,'#1a0a10',K,6);if(cl<.95){dot(x,y,r*.82,radial(x,y,r,'#ffffff',col,lit(col,-.45)),null,0,r*.82*(1-cl));dot(x+look[0]*r*.4,y+look[1]*r*.4,r*.3,'#1a0a10',null,0,r*.3*(1-cl))}lite(x,y,r*2.4,col,.5*(1-cl))}
const roar=(x,y,k,a=0,n=4)=>{if(k<=0)return;for(let i=0;i<n;i++){const q=(T*1.9+i/n)%1;push(x,y,a);alpha(k*(1-q));c.beginPath();c.arc(0,0,40+260*q,-.7,.7);paint(null,'#fff6d0',12*(1-q)+2);pop()}}
// ---------- LEVEL 4 · STUMPKIN: a dead stump that gallops on its roots ----------
// (0,0) = the ground under it, facing right. o: ph gallop, jaw 0..1, a:[[x,y],[x,y]] hands, hurt, sticky, up jump, flip
function stumpkin(x,y,o={}){const s=o.s??1,ph=o.ph??T*2.1,B=['#c08250','#8e5630','#5a331c'],D=['#8e5e3a','#643c22','#3e2414'],bob=o.still?0:-22*abs(sin(ph*PI)),jaw=o.jaw??.3;push(x,y+(o.up??0),o.rot??0,s)
 if(!o.up||o.up>-8)dot(0,6,190,'#1a0f1455',null,0,20)
 // root legs, far then near
 const legs=(set,col)=>set.forEach(([hx,of])=>{const a=(ph+of)*TAU,u=hx+72*cos(a)*(o.still?.15:1),v=-max(0,sin(a))*54*(o.still?0:1);limb(hx*.62,-96+bob,u,v-6,74,78,[hx>0?1:-1,-.7],[27,21,13],col,{leg:1,ink:5.5});for(const d of [-1,0,1])curve([u-4,v-8,u+d*14+8,v+1,u+d*26+14,v-2],K,13,.5),curve([u-4,v-8,u+d*14+8,v+1,u+d*26+14,v-2],col[1],7,.5)})
 legs([[-74,.5],[70,.02]],D)
 const A=o.a||[[110,-78+16*sin(T*3)],[208,-250+20*sin(T*2.6+1)]];limb(70,-206+bob,A[1][0],A[1][1],112,106,[.2,1],[19,15,11],D,{});twig(A[1][0],A[1][1],.2,D)
 // trunk
 const Y=bob;blob([-118,-60+Y,-104,-140+Y,-112,-236+Y,-88,-300+Y,86,-306+Y,112,-240+Y,102,-140+Y,120,-58+Y,60,-34+Y,-58,-34+Y],hor(-118,238,...B.slice().reverse().map((v,i)=>[B[1],B[0],B[2]][i])),K,8,.45)
 for(const [a,b,l,h] of [[-78,-250,70,1],[-88,-120,46,-1],[58,-270,50,1],[84,-110,40,-1],[-40,-70,30,1],[20,-280,34,-1]])curve([a,b+Y,a+7*h,b+l*.5+Y,a-3*h,b+l+Y],B[2],6)
 // the cut top: rings and splinters
 poly([-90,-296+Y,-102,-352+Y,-66,-318+Y,-52,-376+Y,-22,-322+Y,10,-392+Y,34,-324+Y,66,-366+Y,74,-316+Y,100,-338+Y,88,-298+Y],vert(-390+Y,96,'#ffe0a4','#c08250'),K,7);dot(-2,-302+Y,92,'#f0c88c',K,7,24);dot(-2,-302+Y,62,null,'#b87c46',5,15);dot(-2,-302+Y,32,null,'#b87c46',5,8);dot(-2,-302+Y,8,'#b87c46',null,0,4)
 // little house on a branch, somebody still lives there
 curve([-86,-250+Y,-150,-280+Y,-176,-300+Y],K,20);curve([-86,-250+Y,-150,-280+Y,-176,-300+Y],B[1],12);push(-170,-292+Y,.14*sin(T*3));line(0,0,0,18,K,4);poly([-26,38,0,14,26,38],RD,K,4.4);box(-20,36,40,38,'#7ab0c8',K,4.4);dot(0,54,11,'#1a0a10',K,3);if(sin(T*2.3)>-.2){dot(-3,53,3.4,'#fff6a0');dot(5,53,3.4,'#fff6a0')}pop()
 // toadstools
 for(const [a,b,r,q] of [[-104,-190,22,-.5],[-98,-158,15,-.4],[104,-206,19,.5]]){push(a,b+Y,q);c.beginPath();c.arc(0,0,r,PI,TAU);c.closePath();paint(vert(-r,r,'#c06ad8','#7a3a9a'),K,4.4);dot(-r*.4,-r*.45,r*.2,'#f4d8ff');dot(r*.3,-r*.55,r*.15,'#f4d8ff');pop()}
 // face
 const lk=o.look||[.7,.1],cl=o.hurt?.55:(T%4.1<.12?1:0);for(const [ex,r,q] of [[2,31,-.2],[70,26,.16]]){push(ex,-226+Y,q);GL(0,0,r,'#ffd24a',lk,cl);pop();curve([ex-r*1.2,-262+Y+(o.hurt?-10:ex?4:0),ex+r*.2,-(o.hurt?272:250)+Y,ex+r*1.2,-(o.hurt?256:262)+Y],K,15);curve([ex-r*1.2,-262+Y+(o.hurt?-10:ex?4:0),ex+r*.2,-(o.hurt?272:250)+Y,ex+r*1.2,-(o.hurt?256:262)+Y],B[2],8)}
 poly([30,-206+Y,48,-204+Y,60,-178+Y,40,-172+Y],B[0],K,5)
 const m=22+62*jaw;blob([-34,-158+Y,40,-166+Y,108,-152+Y,100,-140+m+Y,38,-124+m+Y,-22,-138+m+Y],'#2a0c14',K,7,.45);blob([2,-134+m+Y,44,-150+m*.8+Y,82,-136+m+Y,44,-128+m+Y],'#d8586a',null);for(let i=0;i<6;i++){const u=-26+i*23;poly([u,-159-3*sin(i)+Y,u+20,-160+Y,u+9,-138+jaw*8+Y],'#ffe6b0',K,3.4);if(i<5)poly([u+10,-134+m+Y,u+28,-134+m+Y,u+18,-152+m-jaw*6+Y],'#ffe6b0',K,3.4)}
 if(o.sticky>0){for(let i=0;i<6;i++){const u=-80+i*32,l=(40+50*rand(i))*o.sticky;box(u,-300+Y,17,l,'#c8641e',K,3.4,8);dot(u+8,-300+l+Y,11,'#e88a2e',K,3)}}
 limb(-70,-168+bob,A[0][0],A[0][1],146,138,[-.1,1],[23,18,13],B,{});twig(A[0][0],A[0][1],-.1,B);pop()}
function twig(x,y,a,B){push(x,y,a);for(const [u,v,w] of [[44,-34,10],[56,-6,10],[46,24,9],[4,-34,8]]){curve([0,0,u*.55,v*.75,u,v],K,w+8);curve([0,0,u*.55,v*.75,u,v],B[1],w)}dot(0,0,15,B[0],K,5);for(const [u,v,q] of [[48,-38,0],[60,-4,1]]){push(u,v,q+.2*sin(T*5));leaf(12,'#c8442e');pop()}pop()}
// ---------- LEVEL 8 · OLD BURROW: a blind mole as big as a barn ----------
// (0,0) = where it breaks the ground, facing right (d=-1 left). up: how many px of it are out. a: claw targets
function burrow(x,y,o={}){const F1C=['#8a6a9a','#5e4470','#38264a'],P=['#ffb0c0','#e87a96','#a84a6a'],up=o.up??300,s=o.s??1,jaw=o.jaw??.2;if(up<=2&&!o.free)return;push(x,y,0,(o.d??1)*s,s);
 if(!o.free){c.save();c.beginPath();c.rect(-900,-1200,1800,1206);c.clip()}push(0,-up+330,o.rot??0)
 // body
 blob([-150,40,-168,-120,-140,-250,-60,-330,40,-322,120,-250,140,-120,150,40,0,90],radial(-20,-160,240,...F1C),K,8,.5);for(let i=0;i<22;i++){const a=rand(i*3)*TAU,z=60+110*rand(i*5);line(z*cos(a)*.8-10,-130+z*sin(a),z*cos(a)*.8-22,-112+z*sin(a),F1C[2]+'aa',5)}blob([-70,70,-86,-60,-20,-120,60,-60,70,70],F1C[0]+'88',null)
 const A=o.a||[[190,-60+14*sin(T*4)],[-120,-30+14*sin(T*4+2)]];
 const paw=(px,py,r)=>{push(px,py,r);blob([-30,-26,18,-36,44,-14,44,18,16,36,-28,24],P[1],K,6);for(let i=0;i<5;i++){const q=(i-2)*.32;push(30,0,q);poly([4,-10,58,-3,4,10],'#fff0d0',K,4.4);pop()}pop()}
 limb(-96,-170,A[1][0],A[1][1],96,92,[-1,.6],[36,31,24],F1C,{});paw(A[1][0],A[1][1],o.pr?.[1]??2.4)
 // cracked miner's helmet
 poly([-78,-296,-60,-356,20,-374,74,-340,88,-286],vert(-374,90,'#ffd24a','#d8901e'),K,7);line(-90,-292,102,-282,K,20);line(-90,-292,102,-282,'#ffd24a',11);pathL([-20,-362,-8,-330,-26,-306],K,4);dot(48,-344,24,'#8b97a8',K,6);dot(50,-344,17,o.lamp===0?'#4a4a58':'#dffaff',K,3);if(o.lamp!==0){lite(50,-344,90,'#aef4ff',.8);adding(()=>{c.globalAlpha=.25;poly([60,-356,560,-520,560,-180,60,-332],hor(60,500,'#cffaff','#cffaff00'))})}
 // tiny eyes behind round glasses, one glass gone
 GL(18,-252,13,'#ff8a8a',[.4,.2],o.hurt?.7:0);dot(18,-252,25,'#cfe8ff44',K,6);dot(76,-256,22,null,K,6);line(43,-254,55,-255,K,5);line(-7,-254,-70,-262,K,5);GL(76,-256,11,'#ff8a8a',[.4,.2],o.hurt?.7:0)
 // muzzle, mouth, star nose
 blob([0,-226,60,-238,150,-222,168,-196,140,-168,50,-160,-6,-178],radial(70,-200,90,...P),K,7,.5);const m=16+70*jaw;blob([20,-170,80,-168,140,-176,136,-170+m,84,-150+m,30,-156+m],'#3a0c1c',K,6,.45);for(const u of [62,86])box(u,-172,22,30,'#fff0d0',K,4.4,4);poly([50,-152+m,66,-152+m,58,-172+m],'#fff0d0',K,3.4);poly([104,-156+m,120,-158+m,112,-176+m],'#fff0d0',K,3.4)
 for(let i=0;i<14;i++){const a=i*TAU/14+.1*sin(T*6+i),l=40+9*sin(T*9+i*2);for(const [w,q] of [[17,K],[9,i%2?'#ff9ab4':'#ff6a8e']])line(168+12*cos(a),-204+12*sin(a),168+l*cos(a),-204+l*sin(a),q,w)}dot(168,-204,19,'#ff8aa6',K,5);dot(161,-206,4,K);dot(175,-206,4,K);for(const q of [-1,1])for(let i=0;i<3;i++)curve([110,-190+q*4,70,-196+q*22+i*q*10,30,-190+q*40+i*q*16],K,2.6)
 limb(88,-160,A[0][0],A[0][1],100,96,[.9,.8],[38,33,26],F1C,{});paw(A[0][0],A[0][1],o.pr?.[0]??.5);if(o.free)curve([-130,40,-190,80,-240,40],K,26),curve([-130,40,-190,80,-240,40],P[1],16);pop()
 if(!o.free){c.restore();for(let i=0;i<9;i++){const u=-190+i*47;blob([u-34,12,u-24,-24-16*rand(i),u+14,-30-14*rand(i*3),u+38,10],lit(P0E(),i%2?.12:-.12),K,5)}for(let i=0;i<6;i++){const q=(T*1.7+i/6)%1;dot(-160+i*64,-20-130*q*(.5+rand(i))+190*q*q,9*(1-q*.4),lit(P0E(),.1),K,3)}}pop()}
const P0E=()=>VAL[pal].e[0]
// the ridge it pushes up while it swims under the grass
const mound=(x,y,k=1,d=1)=>{if(k<=0)return;push(x,y,0,1,k);poly([-230*d,8,-170*d,-14,-110*d,-20,-60*d,-46,0,-74,56*d,-52,96*d,-10,110*d,8],vert(-74,84,lit(P0E(),.18),lit(P0E(),-.3)),K,6);for(let i=0;i<8;i++)dot((-190+i*36)*d,-6-8*rand(i),9,lit(P0E(),.3*(rand(i)-.5)),K,2.6);pop();for(let i=0;i<6;i++){const q=(T*2.2+i/6)%1;dot(x+(20-90*q)*d+30*(rand(i)-.5),y-60-90*q*rand(i)+170*q*q,8*(1-q*.5),lit(P0E(),.12),K,2.6)}}
// ---------- LEVEL 12 · DUSTWING: a moth that wants every lamp ----------
// (0,0) = middle of its body. f: wings -1..1, a: six feet targets or null, wet 0..1
function dustwing(x,y,o={}){const s=o.s??1,f=o.f??sin(T*11),wet=o.wet||0;push(x,y,o.rot??0,s)
 const wing=(d,low)=>{push(d*30,low?16:-30,d*(low?.34:-.12)*(1)+d*f*.16);c.scale(d*(1-.34*abs(f)*(low?.7:1)),1+.1*f);const g=low?radial(120,70,190,'#e8c898','#a8785a','#5a3a4a'):radial(150,-60,250,'#f4dcb0','#b88a6a','#4e3450');
  if(low)blob([0,-10,90,-24,190,20,214,110,150,190,84,170,30,90],g,K,8,.55);else blob([0,0,60,-120,190,-216,316,-196,322,-96,270,-10,150,40,30,34],g,K,8,.5)
  // eyes painted on the wings
  const [ex,ey,r]=low?[132,92,40]:[214,-104,56];dot(ex,ey,r,'#3a2038',K,5);dot(ex,ey,r*.74,'#ffb03a',K,3);dot(ex,ey,r*.46,'#1a0a14');dot(ex-r*.2,ey-r*.24,r*.16,'#ffffff');
  if(low){for(let i=0;i<4;i++)dot(80+i*32,150+14*sin(i*2)-i*12,9,'#f4dcb0',null,0,9)}else{for(let i=0;i<6;i++)dot(286-i*12,-170+i*32,10,'#3a2038');curve([40,-30,120,-110,200,-176],'#4e345088',7);curve([50,0,140,-30,260,-50],'#4e345088',7)}
  if(wet)for(let i=0;i<5;i++){const q=(T*1.5+i/5)%1;dot(60+i*46,(low?120:20)+90*q,9*(1-q*.4),'#8fdcff',K,2.4,13*(1-q*.4))}pop()}
 for(const d of [-1,1]){wing(d,1)}for(const d of [-1,1])wing(d,0)
 for(let i=0;i<6;i++){const d=i%2?1:-1,h=floor(i/2),q=o.a?.[i]||[d*(46+22*h)+6*sin(T*5+i),92+20*h+8*sin(T*6+i*2)];limb(d*26,10+h*22,q[0],q[1],50,52,[d,-.5],[8,6.5,5],['#7a5a6a','#4e3450','#2e1c34'],{ink:4});curve([q[0]-6,q[1]-2,q[0],q[1]+10,q[0]+10*d,q[1]+6],K,6)}
 blob([-40,30,-34,120,0,176,34,120,40,30],vert(20,160,'#e8c898','#a8785a','#6a4450'),K,7,.5);for(let i=0;i<4;i++)curve([-34+i*3,62+i*26,0,74+i*27,34-i*3,62+i*26],'#6a4450',6)
 const fur=[];for(let i=0;i<26;i++){const a=i*TAU/26,z=(i%2?50:62);fur.push(z*cos(a),-6+z*.86*sin(a))}poly(fur,'#fff0d0',K,6)
 // head
 dot(0,-74,46,radial(0,-74,46,'#f4dcb0','#c89a7a','#7a5060'),K,7,42);for(const d of [-1,1]){for(const [w,q] of [[13,K],[6,'#c89a7a']])curve([d*16,-108,d*52,-160,d*104,-186+6*sin(T*4+d)],q,w);for(let i=1;i<7;i++){const u=i/7,ax=d*mix(16,104,u),ay=mix(-108,-186,u)-26*sin(u*PI*.8);line(ax,ay,ax+d*4,ay-30,K,8);line(ax,ay,ax+d*4,ay-30,'#e8c898',4);line(ax,ay,ax+d*22,ay+18,K,8);line(ax,ay,ax+d*22,ay+18,'#e8c898',4)}
  GL(d*24,-80,24,o.sleepy?'#a8b8d8':'#7affd8',o.look||[0,.2],o.hurt?.5:0)}
 poly([-12,-48,12,-48,7,-30,-7,-30],'#3a1424',K,4);for(const d of [-1,1])poly([d*12,-46,d*4,-46,d*7,-30],'#fff0d0',K,3);curve([0,-34,6*sin(T*3),-12,12,6,2,8,6,-4],'#c84a6a',7);pop()}
// sleepy dust that rains from its wings
const powder=(x,y,k=1,w=300)=>{if(k<=0)return;for(let i=0;i<34;i++){const q=(T*.6+rand(i*3))%1,u=x+(rand(i*7)-.5)*w-SPD*.12*q+20*sin(T*3+i),v=y+330*q;push(u,v);alpha(k*(1-q)*.95);dot(0,0,4+5*rand(i),i%3?'#ffe6a0':'#e8c0ff',null);pop();if(i%6===0)lite(u,v,22,'#ffe6a0',k*(1-q)*.7)}}
// ---------- LEVEL MAX · THE MIDNIGHT LIMITED: a dead express that runs on legs ----------
// (0,0) = the rail under its face, facing right. jaw 0..1, n carriages, ph steps, a: hook hands, red: it must stop
function midnight(x,y,o={}){const s=o.s??1,ph=o.ph??T*1.7,G=['#5a6478','#343c50','#1a1e2e'],GR='#7affb0',jaw=o.jaw??.25,n=o.n??3,hurt=o.hurt||0;push(x,y,o.rot??0,(o.d??1)*s,s)
 const leg=(hx,hy,of,col,k=1)=>{const a=(ph+of)*TAU,u=hx+(o.still?4*sin(of*9):46*cos(a)),v=-(o.still?0:max(0,sin(a))*32);limb(hx,hy,u,v-6,(-hy+20)*.54,(-hy+20)*.54,[1,-.3],[15*k,12*k,8*k],col,{leg:1,ink:5});blob([u-14,v-14,u+16,v-12,u+32,v+2,u-14,v+3],col[1],K,5)}
 // carriages: ribs with lit windows
 for(let i=n;i>=1;i--){const X=-210-(i-1)*286-14*sin(ph*2-i),Y=-12*abs(sin((ph-i*.22)*PI));for(let j=0;j<3;j++)leg(X+88-j*88,-70+Y,i*.21+j*.33+.5,[G[1],G[2],'#0e101a'],.8);line(X+128,-110+Y,X+168,-110,K,26);line(X+128,-110+Y,X+168,-110,G[1],14)
  c.beginPath();c.roundRect(X-134,-300+Y,268,226,[70,70,20,20]);paint(vert(-300+Y,226,'#4a5068','#2a3044','#141826'),K,8);for(let j=0;j<3;j++){const u=X-86+j*86;c.beginPath();c.roundRect(u-31,-250+Y,62,92,[30,30,8,8]);paint(vert(-250+Y,92,'#dfffe8',GR,'#2a8a5a'),K,6);lite(u,-204+Y,80,GR,.4);if((i+j)%2){push(u,-160+Y);c.save();c.beginPath();c.roundRect(-28,-86,56,84,20);c.clip();zom(0,i+j,.1,'stand',{d:j%2?1:-1,s:1.1});c.restore();pop()}else{line(u,-248+Y,u,-160+Y,K,5);line(u-30,-204+Y,u+30,-204+Y,K,5)}}
  for(let j=0;j<5;j++){const u=X-112+j*56;curve([u,-296+Y,u+14,-324+Y,u+4,-346+Y],K,15);curve([u,-296+Y,u+14,-324+Y,u+4,-346+Y],'#e8e0c8',8)}curve([X-120,-120+Y,X,-104+Y,X+120,-120+Y],'#b8742a',9);for(let j=0;j<3;j++)leg(X+110-j*88,-70+Y,i*.21+j*.33,G)}
 const b=-14*abs(sin(ph*PI));for(let i=0;i<9;i++){const q=(T*1.1+i/9)%1;const X=60-280*q,Y=-470-130*q;push(X,Y);alpha(.8*(1-q));dot(0,0,34+80*q,i%2?'#4a7a6a':'#2a4a4a');pop();if(i%3===0)lite(X,Y,70,GR,.4*(1-q))}
 for(let j=0;j<3;j++)leg(100-j*96,-86+b,j*.33+.5,[G[1],G[2],'#0e101a']);
 const A=o.a||[[60+20*sin(T*1.7),-560+26*sin(T*2)],[330,-380+22*sin(T*2.4+1)]],hook=(px,py,r)=>{push(px,py,r);dot(0,0,19,'#b8742a',K,6);c.beginPath();c.arc(30,10,27,-2.5,1.5);paint(null,K,20);c.beginPath();c.arc(30,10,27,-2.5,1.5);paint(null,'#c8ccd8',10);pop()};limb(40,-300+b,A[1][0],A[1][1],150,140,[.1,1],[22,18,14],[G[1],G[2],'#0e101a'],{});hook(A[1][0],A[1][1],.2)
 // engine body
 c.beginPath();c.moveTo(-170,-90+b);c.lineTo(-170,-380+b);c.lineTo(-40,-396+b);c.lineTo(-30,-344+b);c.lineTo(120,-344+b);c.bezierCurveTo(200,-340+b,236,-290+b,236,-216+b);c.bezierCurveTo(236,-150+b,200,-96+b,140,-90+b);c.closePath();paint(vert(-390+b,300,'#6a7690','#3a4258','#161a28'),K,9)
 box(-150,-356+b,92,86,vert(-356+b,86,'#dfffe8',GR,'#2a8a5a'),K,7,14);line(-104,-356+b,-104,-270+b,K,6);line(-150,-314+b,-58,-314+b,K,6);poly([-192,-376+b,-170,-416+b,-30,-424+b,-16,-388+b],G[1],K,7)
 poly([60,-340+b,50,-424+b,34,-456+b,126,-456+b,110,-424+b,102,-340+b],hor(34,92,'#6a7690','#2a3044'),K,8);for(let i=0;i<5;i++)poly([36+i*19,-452+b,45+i*19,-486-10*rand(i)+b,54+i*19,-452+b],'#e8e0c8',K,4);for(const u of [-8,136])curve([u,-342+b,u,-206+b,u-6,-92+b],'#b8742a',11);for(let i=0;i<7;i++)dot(10+i*20,-108+b,5,'#c8924a',K,2)
 // crown of a broken bell
 // face plate
 dot(150,-222+b,104,radial(150,-222+b,110,'#8a96b0','#4a546c','#1e2436'),K,9,116);const rd=o.red;GL(112,-262+b,35,rd?'#ff5a4a':GR,o.look||[.3,.2],hurt?.4:0);GL(196,-258+b,29,rd?'#ff5a4a':GR,o.look||[.3,.2],hurt?.4:0);for(const [ex,q] of [[112,.26],[196,-.22]]){push(ex,-302+b+(hurt?-12:0),hurt?-q:q);box(-44,-9,88,20,G[2],K,5,8);pop()}
 dot(154,-214+b,15,'#1a0a10',K,4,11);poly([146,-226+b,154,-240+b,164,-226+b],'#8a96b0',K,4)
 const m=20+88*jaw;blob([66,-184+b,150,-196+b,232,-180+b,236,-160+m+b,150,-128+m+b,70,-156+m+b],'#0c1a14',K,8,.4);lite(150,-150+m*.5+b,110,GR,.55*jaw+.1);for(let i=0;i<7;i++){const u=70+i*23;poly([u,-184-6*sin(i*.5)+b,u+21,-186-6*sin(i*.5)+b,u+10,-150+b],'#f0e8cc',K,4)}
 // cow catcher = lower jaw
 push(150,-150+m+b,.05*jaw);poly([-92,0,92,-6,130,74,-60,80],vert(0,80,'#6a7690','#2a3044'),K,8);for(let i=0;i<7;i++){poly([-84+i*25,4,-62+i*25,3,-72+i*25,-32],'#f0e8cc',K,4);line(-80+i*26,6,-52+i*28,74,K,7)}pop()
 for(let j=0;j<3;j++)leg(124-j*96,-86+b,j*.33,G,1.1);limb(-70,-330+b,A[0][0],A[0][1],170,160,[-.2,1],[26,21,16],G,{});hook(A[0][0],A[0][1],-.2);pop()}
