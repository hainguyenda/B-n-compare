
// ===================== The bosses of the mountain =====================
const shade=(x,y,r,...co)=>radial(x,y,r,...co)
function limb(x,y,u,v,l1,l2,bend,w,col){ // two bones reaching for a point; returns the elbow
 let dx=u-x,dy=v-y,d=hypot(dx,dy);const m=(l1+l2)*.999;if(d>m){dx*=m/d;dy*=m/d;d=m;u=x+dx;v=y+dy}const a=atan2(dy,dx),q=clamp((l1*l1+d*d-l2*l2)/(2*l1*max(1,d)),-1,1),b=a+bend*Math.acos(q),ex=x+l1*cos(b),ey=y+l1*sin(b)
 const seg=(x0,y0,x1,y1,w0,w1)=>{const a=atan2(y1-y0,x1-x0),n=[-sin(a),cos(a)];blob([x0+n[0]*w0,y0+n[1]*w0,(x0+x1)/2+n[0]*(w0+w1)*.56,(y0+y1)/2+n[1]*(w0+w1)*.56,x1+n[0]*w1,y1+n[1]*w1,x1-n[0]*w1,y1-n[1]*w1,(x0+x1)/2-n[0]*(w0+w1)*.52,(y0+y1)/2-n[1]*(w0+w1)*.52,x0-n[0]*w0,y0-n[1]*w0],grad(x0-n[0]*w0,y0-n[1]*w0,2*n[0]*w0,2*n[1]*w0,...col),K,4,.6)}
 seg(x,y,ex,ey,w[0],w[1]);seg(ex,ey,u,v,w[1],w[2]);dot(ex,ey,w[1]*.8,col[1]);return[ex,ey,u,v]}
function tufts(p,l,col){for(let i=0;i<p.length-2;i+=2){const x=p[i],y=p[i+1],u=p[i+2],v=p[i+3],n=max(1,round(hypot(u-x,v-y)/18)),a=atan2(v-y,u-x);for(let j=0;j<n;j++){const q=(j+.5)/n,X=mix(x,u,q),Y=mix(y,v,q),b=a-PI/2-.5,k=l*(.7+.6*rand(j*7+i));poly([X-5*cos(a),Y-5*sin(a),X+k*cos(b),Y+k*sin(b),X+6*cos(a),Y+6*sin(a)],col,K,2)}}}
function stitch(x,y,u,v,n=5,col='#e8d8b8'){line(x,y,u,v,'#1a0a1488',4);const a=atan2(v-y,u-x)+PI/2;for(let i=0;i<=n;i++){const X=mix(x,u,i/n),Y=mix(y,v,i/n);line(X-7*cos(a),Y-7*sin(a),X+7*cos(a),Y+7*sin(a),col,2.8)}}
function eyeGlow(x,y,r,col,a=1){dot(x,y,r*1.35,'#1a0a18',K,2.4);dot(x,y,r,shade(x,y,r,'#ffffff',col,col));lite(x,y,r*5,col,.8*a)}
const STONE=['#a4a6b4','#73768a','#3f4152']
// a boulder with a flat lit top; m 0 plain, 1 glowing seams
function rock(x,y,r,rot,co,sd=0,m=0){push(x,y,rot);const p=[];for(let i=0;i<9;i++){const a=i*TAU/9,q=r*(.86+.24*rand(sd+i*3));p.push(cos(a)*q,sin(a)*q)}poly(p,grad(-r,-r,2*r,2*r,...co),K,max(3,r*.07));poly([p[10],p[11],p[12],p[13],p[14],p[15],p[14]*.6,p[15]*.45,p[12]*.55,p[13]*.4],'#ffffff26');for(let i=0;i<2;i++){const a=rand(sd+i)*TAU,q=[cos(a)*r*.86,sin(a)*r*.86,cos(a+.5)*r*.4,sin(a+.5)*r*.4,cos(a+1.7)*r*.3,sin(a+1.7)*r*.3,cos(a+2.4)*r*.8,sin(a+2.4)*r*.8];if(m>0){curve(q,'#ff5a14',r*.12*m);curve(q,'#ffd24a',r*.045*m)}else curve(q,'#1a142a55',r*.05)}pop()}
// 1 · BOULDERBACK, a tortoise with a volcano of its own. (0,0) ground under the belly, faces right
function boulderback(o={}){
 const C=['#a98f86','#6f5a60','#3a3042'],S0=['#8f8a7a','#5c5a58','#2f2e38'],st=o.walk??0,h=o.head??0,b=3*sin(T*2),m=o.dead?0:1
 for(const [x,p] of [[-120,.5],[96,0]]){const s=sin(st*3+p*TAU);blob([x-40,-70,x-44+16*s,-12,x-30+16*s,4,x+34+16*s,4,x+40+16*s,-14,x+38,-70],grad(x-40,-70,80,80,...S0),K,4.6,.3)}
 blob([-200,-52,-262,-34+8*sin(T*4),-200,-26],S0[1],K,4)
 // neck and head
 const hx=214+70*h,hy=-104-26*h+b+10*sin(T*2.3);blob([110,-120,170,-150,hx-10,hy-40,hx,hy+30,150,-40,110,-50],grad(110,-150,110,120,...S0),K,5,.4)
 push(hx,hy,(o.nod??0)+.05*sin(T*2));blob([-30,-44,26,-58,80,-40,104,-6,92,22,30,38,-30,34],grad(-30,-56,140,100,...S0),K,5.2,.45);poly([84,-34,128,-14,132,14,108,34,84,16],'#d9c9a4',K,4);const j=(o.mouth??.3)*24;poly([50,24,112,20+j*.4,104,34+j,46,40+j*.6],'#d9c9a4',K,4);for(let i=0;i<3;i++)poly([-20+i*18,-46-i*4,-10+i*18,-70-i*3,0+i*18,-50-i*4],'#7a6a68',K,3);eyeGlow(44,-22,10,o.dead?'#7a7a88':'#ffb01e');line(26,-42,66,-32,K,8);if(m&&j>8){lite(110,24,70,'#ff7a1e',.8);for(let i=0;i<4;i++){const e=(T*2+i/4)%1;dot(110+10*e,30+70*e*e,6*(1-e),'#ff9a2e')}}pop()
 // the mountain on its back
 blob([-196,-52,-190,-110,-140,-170,-60,-232+b*.3,-26,-262,40,-262,74,-222,130,-168,176,-108,186,-50,60,-34,-80,-34],grad(-190,-260,360,230,...C),K,6,.35);for(let i=0;i<7;i++){const x=-150+i*48,y=-90-60*sin((i+.7)*.42);rock(x,y,26+8*rand(i*3),i,C,i*7,m*.9)}for(let i=0;i<5;i++)rock(-120+i*58,-56,20,i*2,C,i*5+40,0)
 poly([-34,-256,-20,-268,48,-266,60,-250,40,-240,-16,-240],'#2a0c10',K,4);if(m){lite(12,-262,120,'#ff7a1e',.9);poly([-20,-256,44,-256,34,-246,-12,-246],'#ffb52e');for(let i=0;i<9;i++){const e=(T*(1.1+.5*(o.blow??0))+i/9)%1,a=-PI/2+(rand(i*3)-.5)*1.3,v=130+230*(o.blow??0);dot(12+cos(a)*v*e,-262+sin(a)*v*e*1.4+190*e*e,9*(1-e),i%2?'#ffd24a':'#ff7a1e','#a82a0a',1.6)}curve([-26,-250,-56,-190,-70,-120],'#ff5a14',11);curve([-26,-250,-56,-190,-70,-120],'#ffd24a',4);curve([52,-248,84,-190,110,-130],'#ff5a14',11);curve([52,-248,84,-190,110,-130],'#ffd24a',4);puff(12+20*sin(T),-330-30*((T*.6)%1),90,1,.5,1)}
 for(const [x,p] of [[-150,0],[136,.5]]){const s=sin(st*3+p*TAU);blob([x-46,-76,x-52+18*s,-14,x-38+18*s,8,x+40+18*s,8,x+46+18*s,-14,x+42,-78],grad(x-46,-76,92,86,...S0),K,5,.3);for(let i=0;i<3;i++)poly([x-26+i*22+18*s,8,x-16+i*22+18*s,-12,x-6+i*22+18*s,8],'#d9c9a4',K,2.6)}
}
// 2 · SCORCHTAIL, the salamander of the lake. P(s): a point of its path, s = distance behind the nose
function scorchtail(P,o={}){
 const n=22,L0=o.len??560,Q=[];for(let i=0;i<=n;i++)Q.push(P(i/n*L0));const st=o.stone??0,C=st>.5?STONE:['#ff8a3a','#c9301e','#5a1020'],R=i=>{const u=i/n;return(o.r??58)*(u<.12?.82+.6*u:u<.5?.9-.1*u:mix(.86,.06,(u-.5)/.5))}
 const N=i=>{const a=Q[max(0,i-1)],b=Q[min(n,i+1)],d=hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/d,(b[0]-a[0])/d]},side=Q[0][0]>Q[4][0]?-1:1
 const U=[],V=[];for(let i=0;i<=n;i++){const [a,b]=N(i),r=R(i);U.push(Q[i][0]+a*r*side,Q[i][1]+b*r*side);V.unshift(Q[i][0]-a*r*side,Q[i][1]-b*r*side)}
 // fins of fire along the spine: always on the upper side
 for(let i=1;i<n-1;i++){const [a,b]=N(i),s=b>0?-1:1,r=R(i),x=Q[i][0]+a*s*r*.8,y=Q[i][1]+b*s*r*.8,l=(26+30*sin(i/n*PI))*(1+.18*sin(T*9+i));if(st<.5){lite(x,y,60,'#ff8a2a',.4);poly([x-14,y,x+a*s*l+6*sin(T*7+i),y+b*s*l,x+14,y],i%2?'#ffd24a':'#ff8a1e',K,2.6)}else poly([x-12,y,x+a*s*l*.7,y+b*s*l*.7,x+12,y],STONE[0],K,2.6)}
 for(const [i,q] of [[4,0],[11,1.6]]){const [x,y]=Q[i],w=(o.air?.9:.4)*sin(T*7+q);for(const d of [-1,1])limb(x+d*10,y+20,x+d*56+20*w,y+78+18*w*d,44,44,d,[17,13,9],C),poly([x+d*56+20*w-18,y+88+18*w*d,x+d*56+20*w,y+70+18*w*d,x+d*56+20*w+18,y+88+18*w*d],C[0],K,3)}
 c.beginPath();c.moveTo(U[0],U[1]);const PP=[...U,...V];for(let i=2;i<PP.length;i+=2)c.lineTo(PP[i],PP[i+1]);c.closePath();const g=c.createLinearGradient(0,min(...Q.map(q=>q[1]))-60,0,max(...Q.map(q=>q[1]))+60);C.forEach((q,i)=>g.addColorStop(i/2,q));paint(g,K,5.4)
 for(let i=2;i<n;i+=2){const [a,b]=N(i),r=R(i);line(Q[i][0]+a*r*.7,Q[i][1]+b*r*.7,Q[i][0]-a*r*.7,Q[i][1]-b*r*.7,'#1a081455',5);if(st<.5)dot(Q[i][0]+a*r*.2,Q[i][1]+b*r*.2,r*.26,'#ffd24a','#ff7a1e',3)}
 // head
 const [x,y]=Q[0],an=atan2(Q[0][1]-Q[2][1],Q[0][0]-Q[2][0]),fl=cos(an)<0?-1:1;push(x,y,fl<0?an-PI:an,fl*(o.r??58)/58,(o.r??58)/58)
 for(const d of [-1,1])for(let i=0;i<3;i++){const a=PI+d*(.5+i*.36),l=62+10*sin(T*6+i);line(-14,d*22,-14+cos(a)*l,d*22+sin(a)*l,K,15);line(-14,d*22,-14+cos(a)*l,d*22+sin(a)*l,st>.5?STONE[1]:'#ff5a5a',9);dot(-14+cos(a)*l,d*22+sin(a)*l,8,st>.5?STONE[0]:'#ffb0a0',K,2.6)}
 const m=(o.mouth??.3)*.55;push(8,16,m);blob([-34,-6,-20,22,40,28,86,14,92,-2,40,-6],C[1],K,4.6);for(let i=0;i<6;i++)poly([10+i*13,-2,16+i*13,-15,22+i*13,-2],'#fff3d0',K,2);pop()
 blob([-54,-28,-20,-56,34,-50,84,-26,98,-2,84,14,20,14,-46,30],grad(-50,-56,140,90,...C),K,5.4,.45);for(let i=0;i<6;i++)poly([22+i*13,10,28+i*13,25,34+i*13,10],'#fff3d0',K,2);dot(82,-14,3.4,K);if(st<.5)eyeGlow(26,-28,12,'#fff04a');else dot(26,-28,12,STONE[2],K,3);line(8,-52,46,-38,K,8);pop()
}
// 3 · THE BASALT BROTHERS: one round, one tall. Chest at (x,y); fists and feet reach for points
function golem(x,y,o={}){
 const k=o.s??1,fat=o.kind==='fat',C=fat?['#8f7fa0','#5d4e74','#2f2644']:['#8a949e','#565f70','#2b3040'],gl=o.glow??1,la=o.lean??0,P=(u,v)=>[x+k*(u*cos(la)-v*sin(la)),y+k*(u*sin(la)+v*cos(la))],W2=fat?104:66,H2=fat?86:112
 const hL=o.hL??[x-(W2+70)*k,y+110*k],hR=o.hR??[x+(W2+70)*k,y+110*k],fL=o.fL??[x-52*k,y+(H2+120)*k],fR=o.fR??[x+52*k,y+(H2+120)*k]
 for(const [f,h,b] of [[fL,-46,1],[fR,46,-1]]){const p=P(h,H2-10),m=[mix(p[0],f[0],.5)-b*10*k,mix(p[1],f[1],.5)];line(...p,...m,K,40*k);line(...m,...f,K,38*k);line(...p,...m,C[2],30*k);line(...m,...f,C[2],28*k);rock(...m,26*k,1,C,h+90,gl*.7);rock(f[0],f[1]-20*k,32*k,h,C,h+60,0)}
 const arm=(h,sd,d)=>{const s=P(d*W2*.98,-H2*.55),l=(fat?92:128)*k,dx=h[0]-s[0],dy=h[1]-s[1],D=min(2*l*.98,hypot(dx,dy)),a=atan2(dy,dx)+d*Math.acos(sat(D/(2*l))),e=[s[0]+l*cos(a),s[1]+l*sin(a)],a2=atan2(h[1]-e[1],h[0]-e[0]),g=[e[0]+l*cos(a2),e[1]+l*sin(a2)];for(const [p,q] of [[s,e],[e,g]]){line(...p,...q,K,38*k);line(...p,...q,C[2],28*k);line(...p,...q,'#ff7a1e',5*k*gl)}rock(...s,38*k,.4,C,sd,gl);rock(...e,28*k,1.2,C,sd+9,0);rock(...g,(fat?44:38)*k,.2,C,sd+17,gl*.8);return g}
 arm(hR,31,1);push(x,y,la,k);rock(0,0,1,0,C);if(fat){rock(0,0,124,.2,C,3,gl);for(let i=0;i<5;i++)rock(-80+i*40,-70+14*abs(i-2),30,i,C,i+50,0)}else{rock(0,54,72,.3,C,5,0);rock(0,-26,80,.1,C,8,gl);for(let i=0;i<4;i++)rock(-54+i*36,-92,26,i,C,i+70,0)}
 push(0,-(fat?118:134)+3*sin(T*2),(o.tilt??0));rock(0,0,fat?50:44,0,C,21,0);poly([-44,-16,44,-16,40,-34,-40,-34],C[1],K,4);if(gl>.05){eyeGlow(-17,-4,10,'#ffb52e');eyeGlow(17,-4,10,'#ffb52e')}else for(const d of [-17,17])dot(d,-4,9,'#1a1626');const m=(o.mouth??.3)*24;poly([-26,16,26,16,20,20+m,-20,20+m],gl>.05?'#ff7a1e':'#1a1626',K,3.6);for(let i=0;i<4;i++)box(-22+i*12,14,8,8,C[0],K,2,1);for(const d of [-1,1])poly([d*30,-32,d*52,-62,d*44,-24],C[0],K,3.4);if(o.star)for(let i=0;i<4;i++){const a=T*5+i*PI/2;star(56*cos(a),-52+14*sin(a),11,a)}pop();pop();arm(hL,11,-1)
}
// 4 · THE LAVA KING, standing in the lake. (x,y) = middle of the chest; stone 0..1 creeps up from the lake
function lavaKing(x,y,o={}){
 const s0=o.s??1;if(s0!==1){const q=h=>h&&[(h[0]-x)/s0,(h[1]-y)/s0];push(x,y,0,s0);lavaKing(0,0,{...o,s:1,lav:(LAV-y)/s0,hL:q(o.hL),hR:q(o.hR)});pop();return}
 const paintKing=(st)=>{const C=st?STONE:['#ffb03a','#e8461a','#6a1418'],M=st?['#c4c6d2','#8a8da0','#4d5064']:['#fff0a0','#ff9a1e','#c9300e'],br=st?0:4*sin(T*2.1),la=o.lean??0,P=(u,v)=>[x+u*cos(la)-v*sin(la),y+u*sin(la)+v*cos(la)],hL=o.hL??[x-330,y+120],hR=o.hR??[x+330,y+120]
  const arm=(h,d)=>{const s=P(d*170,-70),e=limb(...s,...h,o.l1??215,o.l2??215,d>0?-1:1,[62,50,36],C),g=[e[2],e[3]],a=atan2(e[3]-e[1],e[2]-e[0]);if(!st)for(let i=0;i<6;i++){const q=i/5,X=mix(s[0],e[0],q),Y=mix(s[1],e[1],q),z=(T*.8+i*.3)%1;dot(X,Y+44+90*z*z,9*(1-z),'#ff9a2e','#b0300e',2)}rock(...s,70,.5*d,['#6a4a58','#40283a','#1f1424'].map((q,i)=>st?STONE[i]:q),d*5+9,st?0:1);rock(e[0],e[1],60,1.1*d,['#6a4a58','#40283a','#1f1424'].map((q,i)=>st?STONE[i]:q),d*7+14,st?0:1);push(...g,a);for(let i=0;i<4;i++){const f=(i-1.5)*.34,cu=(o.fist??.25);curve([18,(i-1.5)*17,58,(i-1.5)*26,58+46*(1-cu)-20*cu,(i-1.5)*30+34*cu],K,28);curve([18,(i-1.5)*17,58,(i-1.5)*26,58+46*(1-cu)-20*cu,(i-1.5)*30+34*cu],C[1],19)}rock(8,0,46,0,C,33,st?0:.8);pop();return g}
  arm(hR,1);push(x,y,la)
  if(!st)lite(0,60,420,'#ff6a1e',.7);blob([-190,-86,-120,-150,120,-150,190,-86,206,20,170,200,150,520,-150,520,-170,200,-206,20],grad(-190,-150,380,470,...C),K,7,.45)
  for(let i=0;i<9;i++){const a=PI*(.08+.84*i/8),r=128;rock(cos(a)*r,40+sin(a)*r*.9-30,30+8*(i%3),i,st?STONE:['#5a3a48','#3a2234','#1c1220'],i*3+2,st?0:.7)}
  if(!st){for(let i=0;i<5;i++)curve([-90+i*45,-60,-100+i*48+10*sin(T+i),40,-80+i*42,150,-96+i*46,260],'#ffd24a',7);if((o.core??0)>0){lite(0,40,260*o.core,'#ffffff',.9);dot(0,40,52,radial(0,40,54,'#ffffff','#fff2a0','#ff9a1e'),K,5)}}
  for(const d of [-1,1]){for(let i=0;i<3;i++)rock(d*(96+i*44),-128+i*20,36-i*3,i,st?STONE:['#6a4a58','#40283a','#1f1424'],i+d*8+20,st?0:.8);poly([d*150,-150,d*196,-226,d*206,-120],st?STONE[0]:'#3a2234',K,4.6)}
  // head, molten beard, obsidian crown
  push(0,-196+br,(o.tilt??0));if(!st)lite(0,0,240,'#ff8a2a',.7);blob([-92,-20,-84,-84,-40,-112,40,-112,84,-84,92,-20,70,60,0,84,-70,60],grad(-90,-110,180,190,...C),K,6.4,.5);
  const m=(o.mouth??.3)*46;blob([-54,22,0,12,54,22,46,30+m,0,40+m,-46,30+m],st?'#2a2c38':'#fff6c0',K,5);for(let i=0;i<6;i++)poly([-46+i*17,18,-32+i*17,18,-39+i*17,34],st?STONE[0]:'#3a1a20',K,2.4)
  for(let i=0;i<9;i++){const X=-80+i*20,l=74+46*sin(i/8*PI)+(st?0:12*sin(T*3+i)),Y=46+18*sin(i/8*PI)+m*.6;blob([X-12,Y,X-10,Y+l*.6,X+3*sin(T*2+i)*(st?0:1),Y+l,X+11,Y+l*.6,X+12,Y],st?(i%2?STONE[0]:STONE[1]):(i%2?M[1]:M[0]),K,3.6)}
  for(const d of [-1,1]){poly([d*14,-52,d*66,-70,d*72,-54,d*18,-32],st?STONE[2]:'#3a1a20',K,4);if(!st&&(o.eyes??1)>0){dot(d*40,-26,17,'#1a0a10',K,3);dot(d*40,-26,13,'#fffbe0');lite(d*40,-26,70,'#fff2a0',1)}else dot(d*40,-26,14,'#3f4152',K,3.4)}poly([-12,-8,12,-8,0,10],st?STONE[2]:'#a8280e',K,3)
  if((o.crown??1)>0){push(o.cx??0,o.cy??0,o.cr??0);box(-90,-118,180,30,st?STONE[1]:gold,K,5,6);for(let i=0;i<7;i++){const X=-84+i*28,h=54+36*sin((i+.5)/7*PI);poly([X-14,-116,X-4,-116-h*.7,X+2,-116-h,X+9,-116-h*.6,X+14,-116],st?vert(-200,90,STONE[0],STONE[2]):vert(-200,90,'#8a5ac0','#2a1440'),K,4);if(!st)line(X-4,-122,X,-116-h*.7,'#ffffff55',3)}for(let i=0;i<4;i++)dot(-60+i*40,-103,8,st?STONE[0]:['#ff4a4a','#4affd0','#ff4a4a','#4affd0'][i],K,2.6);pop()}
  pop();pop();arm(hL,-1)}
 const q=o.stone??0;if(q<1)paintKing(0);if(q>0){const Y=mix((o.lav??LAV)+60,y-640,q),X0=x-900;clip(X0,Y,1800,2200);paintKing(1);pop();if(q<1)for(let i=0;i<22;i++)puff(x-420+i*40+20*sin(T*3+i),Y-10*(i%3),70,i,.5)}
}
