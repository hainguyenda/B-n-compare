
// ===================== The four bosses =====================
const shade=(x,y,r,...co)=>radial(x,y,r,...co)
function limb(x,y,u,v,l1,l2,bend,w,col){ // two bones reaching for a point; returns the elbow
 let dx=u-x,dy=v-y,d=hypot(dx,dy);const m=(l1+l2)*.999;if(d>m){dx*=m/d;dy*=m/d;d=m;u=x+dx;v=y+dy}const a=atan2(dy,dx),q=clamp((l1*l1+d*d-l2*l2)/(2*l1*max(1,d)),-1,1),b=a+bend*Math.acos(q),ex=x+l1*cos(b),ey=y+l1*sin(b)
 const seg=(x0,y0,x1,y1,w0,w1)=>{const a=atan2(y1-y0,x1-x0),n=[-sin(a),cos(a)];blob([x0+n[0]*w0,y0+n[1]*w0,(x0+x1)/2+n[0]*(w0+w1)*.56,(y0+y1)/2+n[1]*(w0+w1)*.56,x1+n[0]*w1,y1+n[1]*w1,x1-n[0]*w1,y1-n[1]*w1,(x0+x1)/2-n[0]*(w0+w1)*.52,(y0+y1)/2-n[1]*(w0+w1)*.52,x0-n[0]*w0,y0-n[1]*w0],grad(x0-n[0]*w0,y0-n[1]*w0,2*n[0]*w0,2*n[1]*w0,...col),K,4,.6)}
 seg(x,y,ex,ey,w[0],w[1]);seg(ex,ey,u,v,w[1],w[2]);dot(ex,ey,w[1]*.8,col[1]);return[ex,ey,u,v]}
function tufts(p,l,col){for(let i=0;i<p.length-2;i+=2){const x=p[i],y=p[i+1],u=p[i+2],v=p[i+3],n=max(1,round(hypot(u-x,v-y)/18)),a=atan2(v-y,u-x);for(let j=0;j<n;j++){const q=(j+.5)/n,X=mix(x,u,q),Y=mix(y,v,q),b=a-PI/2-.5,k=l*(.7+.6*rand(j*7+i));poly([X-5*cos(a),Y-5*sin(a),X+k*cos(b),Y+k*sin(b),X+6*cos(a),Y+6*sin(a)],col,K,2)}}}
function stitch(x,y,u,v,n=5,col='#e8d8b8'){line(x,y,u,v,'#1a0a1488',4);const a=atan2(v-y,u-x)+PI/2;for(let i=0;i<=n;i++){const X=mix(x,u,i/n),Y=mix(y,v,i/n);line(X-7*cos(a),Y-7*sin(a),X+7*cos(a),Y+7*sin(a),col,2.8)}}
function eyeGlow(x,y,r,col,a=1){dot(x,y,r*1.35,'#1a0a18',K,2.4);dot(x,y,r,shade(x,y,r,'#ffffff',col,col));lite(x,y,r*5,col,.8*a)}
// 1 · TIMBERJAW, the beaver that eats towers. (0,0) = ground under the belly, faces right
function timberjaw(o={}){
 const j=o.jaw??0,b=sin(T*2.2)*4,F1=['#a07a52','#6e4c38','#3d2a2a'],tail=o.tail??.12*sin(T*3)
 push(-128,-40,-.35+tail);blob([10,-26,-60,-44,-150,-40,-176,0,-150,40,-60,40,10,24],grad(-170,-40,170,80,'#7a6a78','#4a3e52'),K,5,.4);for(let i=0;i<6;i++){line(-30-i*22,-34,-14-i*22,34,'#1a102088',3);line(-14-i*22,-34,-30-i*22,34,'#1a102088',3)}for(const [x,y] of [[-60,-20],[-100,12],[-134,-14]]){line(x,y,x-10,y-22,K,6);line(x,y,x-10,y-22,'#a9b6cc',3)}pop()
 blob([-104,-6,-96,-54,-50,-66,-14,-44,-18,-6,-60,4],F1[1],K,4.4);blob([-116,8,-96,-10,-36,-12,-10,8],'#4a3a3c',K,4)
 const body=[-120,-70,-112,-160,-60,-226+b,20,-232+b,78,-180,92,-100,60,-22,-30,-6,-96,-20];blob(body,grad(-110,-220,180,220,...F1),K,5.4,.55);tufts([-122,-90,-108,-170,-58,-226+b,14,-234+b],20,'#5a3f34')
 blob([10,-150,54,-150,74,-96,46,-34,4,-28,-14,-80],'#8a9a5a','#1a102055',3);for(let i=0;i<4;i++)curve([4-i*3,-130+i*24,34,-138+i*24,62-i*4,-122+i*24],i%2?'#f0e6c8':'#e0d4b0',7),curve([4-i*3,-125+i*24,34,-133+i*24,62-i*4,-117+i*24],'#1a102077',2.4)
 stitch(-70,-190,-30,-110,6);push(-84,-206,-.5);box(-34,-9,72,17,'#c98a4e',K,3,2);line(20,-2,34,-30,K,5);pop();push(-20,-232+b,.3);box(-10,-40,18,44,'#a9713f',K,3,2);pop()
 // head
 push(56,-206+b,(o.head??0)+.03*sin(T*3));for(const d of [-46,8]){dot(d,-66,17,F1[1],K,4.4,20);dot(d,-64,8,'#c07a70')}
 blob([-74,-4,-70,-50,-24,-76,34,-70,74,-34,96,-4,84,22,30,34,-34,34],grad(-60,-70,120,110,...F1),K,5.4,.55);tufts([-76,-10,-70,-50,-26,-77,30,-71],14,'#5a3f34')
 blob([26,-26,60,-34,100,-14,104,12,80,28,36,24],'#b08a60',K,4);dot(100,-16,13,'#2a1a24',K,3,10);dot(97,-20,4,'#ffffff88')
 eyeGlow(24,-34,10,'#ff9a1e');eyeGlow(56,-40,8,'#ff9a1e');line(4,-54,38,-44,K,8);line(48,-50,72,-54,K,7)
 for(let i=0;i<3;i++)line(66+i*8,8,110+i*8,16+i*7*sin(T*5+i),K,2)
 // the chopping mouth: a mill saw between two axe blades
 push(56,20,j*.62);blob([-60,0,-40,34,16,44,52,30,46,4],'#7a5642',K,4.6);for(let i=0;i<5;i++)poly([-30+i*16,6,-22+i*16,-12,-14+i*16,6],'#f0e6c8',K,2);pop()
 if(!o.toothless){spr('esaw',82,24+18*j,74,0,T*(o.saw??16));for(const x of [58,84])poly([x-13,14,x+13,14,x+15,58,x,70,x-13,58],grad(x-13,14,28,56,'#f4f8ff','#8b97b0'),K,3.6)}else for(const x of [58,84])poly([x-12,14,x+12,14,x+8,28,x-3,22,x-9,30],'#cfd8ea',K,3)
 pop()
 const ax=o.reach??0;limb(26,-140,96+60*ax,-92-30*ax+8*sin(T*4),58,60,1,[24,19,15],F1);for(let i=0;i<4;i++)poly([98+60*ax,-100-30*ax+i*8+8*sin(T*4),122+60*ax,-96-30*ax+i*8+8*sin(T*4),98+60*ax,-92-30*ax+i*8+8*sin(T*4)],'#f0e6c8',K,2)
}
// 2 · OLD KNUCKLES. World coordinates: chest at (x,y); hands and feet reach for real points
function knuckles(x,y,o={}){
 const C=['#6d6488','#453c60','#241d3a'],SK=['#a9b87a','#74854e','#3f4a30'],k=o.s??1,br=sin(T*2.4)*5,hL=o.hL??[x-150*k,y+170*k],hR=o.hR??[x+150*k,y+170*k],fL=o.fL??[x-70*k,y+250*k],fR=o.fR??[x+70*k,y+250*k],la=o.lean??0
 const P=(u,v)=>[x+k*(u*cos(la)-v*sin(la)),y+k*(u*sin(la)+v*cos(la))]
 const foot=([u,v])=>{blob([u-34*k,v+4*k,u-28*k,v-20*k,u+6*k,v-24*k,u+34*k,v-8*k,u+38*k,v+6*k],SK[1],K,4.4);for(let i=0;i<3;i++)line(u+(12+i*9)*k,v-8*k,u+(16+i*9)*k,v+4*k,K,3)}
 for(const [h,f,b] of [[-1,fL,-1],[1,fR,1]]){const a=P(h*52,120);limb(...a,f[0],f[1]-14*k,82*k,80*k,b,[40*k,32*k,22*k],C);foot(f)}
 const fist=([u,v],d,back)=>{push(u,v,0,d*k,k);if(o.grip!==0)blob([-36,-16,-20,-36,18,-36,38,-14,34,18,8,32,-26,24],grad(-30,-30,60,60,...SK),K,4.6);else blob([-34,-26,-4,-40,34,-26,36,18,0,34,-34,16],SK[1],K,4.6);for(let i=0;i<4;i++){dot(-22+i*15,-26+abs(i-1.5)*3,10,SK[0],K,3);poly([-28+i*15,-28,-22+i*15,-44,-15+i*15,-28],'#a9b6cc',K,2.2)}pop()}
 const sL=P(-104,-70),sR=P(104,-70)
 const back=o.front==='R'?['L']:['R'];const arm=q=>{const L0=q==='L',s=L0?sL:sR,h=L0?hL:hR;const e=limb(...s,...h,o.l1??172*k,o.l2??170*k,L0?(o.bL??1):(o.bR??-1),[50*k,42*k,30*k],C),g=[e[2],e[3]];fist(g,L0?1:-1);push(g[0],g[1]+0,0,k);box(-28,26,56,16,'#8b97b0',K,3.4,4);line(24,34,40,60+6*sin(T*4),'#8b97b0',6);pop()}
 arm(back[0])
 push(x,y+br*k*.4,la,k)
 blob([-118,-60,-120,-120,-60,-152,60,-152,120,-120,120,-56,96,50,66,140,0,158,-66,140,-96,50],grad(-110,-150,200,300,...C),K,6,.5);tufts([-122,-60,-122,-122,-60,-154,0,-158,60,-154,122,-122,122,-60],22,'#352c4e')
 blob([-68,-96,0,-116,68,-96,80,-20,50,72,0,88,-50,72,-80,-20],grad(-60,-110,120,200,...SK),K,4.4);curve([0,-104,2,-30,0,60],'#2a332088',5);for(const d of [-1,1]){curve([d*8,-34,d*40,-24,d*66,-44],'#2a332077',5);for(let i=0;i<3;i++)curve([d*10,-4+i*24,d*34,2+i*24,d*52,-8+i*24],'#2a332055',4)}stitch(-44,-70,30,30,8)
 // broken chain and a stolen tower bell round the neck
 for(let i=0;i<9;i++){const u=i/8;dot(mix(-80,80,u),-112+52*4*u*(1-u),9,null,K,8,6);dot(mix(-80,80,u),-112+52*4*u*(1-u),9,null,'#a9b6cc',4,6)}bell(4*sin(T*3),-44,46)
 for(const d of [-1,1]){push(d*104,-112,d*.3);blob([-46,22,-40,-18,0,-34,40,-18,46,22],'#7a5a44',K,4.6);for(let i=0;i<3;i++)poly([-28+i*22,-20,-20+i*22,-54,-10+i*22,-22],'#e8dcc0',K,3);pop()}
 // head, set low between the shoulders
 push((o.look??0)*26,-140,(o.tilt??0));blob([-70,-4,-74,-60,-40,-102,40,-102,74,-60,70,-4,40,34,-40,34],grad(-60,-100,120,130,...C),K,5.4,.5);tufts([-76,-40,-52,-92,0,-108,52,-92,76,-40],16,'#352c4e')
 blob([-52,-20,-50,-58,-18,-68,0,-60,18,-68,50,-58,52,-20,36,26,-36,26],grad(-50,-60,100,90,...SK),K,4)
 poly([-54,-56,-6,-46,0,-52,6,-46,54,-56,50,-72,0,-64,-50,-72],C[1],K,4);eyeGlow(-23,-38,10,o.eye??'#ff4a2a');eyeGlow(23,-38,10,o.eye??'#ff4a2a');dot(-7,-14,5,K,null,0,3.6);dot(7,-14,5,K,null,0,3.6)
 const m=(o.mouth??.2)*34;blob([-34,-2,0,-8,34,-2,30,10+m,0,18+m,-30,10+m],'#2a0f1e',K,4);for(const [u,v,q] of [[-24,0,18],[24,0,18],[-10,-3,10],[10,-3,10]])poly([u-6,v,u+6,v,u,v+q],'#f0e6c8',K,2.2);for(const u of [-18,18])poly([u-6,12+m,u+6,12+m,u,-2+m],'#f0e6c8',K,2.2);stitch(26,-60,44,-30,3);pop()
 pop()
 arm(back[0]==='L'?'R':'L')
}
// 3 · LANKY JACK on his stilts. feet are ground points; hy: height of the hips
function jack(x,hy,o={}){
 const f1=o.f1??[x-90,0],f2=o.f2??[x+90,0],tl=o.tilt??0,h1=o.h1??[x-160,hy-40],h2=o.h2??[x+150,hy-20],l=abs(hy)*.56,ST=(a,b,w)=>{const n=max(3,round(hypot(b[0]-a[0],b[1]-a[1])/34));for(let i=0;i<n;i++){if(i%2)continue;const p=[mix(a[0],b[0],i/n),mix(a[1],b[1],i/n)],q=[mix(a[0],b[0],(i+1)/n),mix(a[1],b[1],(i+1)/n)];line(...p,...q,'#ffb52e',w)}}
 const legf=(f,b)=>{const S0=[f[0],f[1]-210],e=limb(x+(b>0?16:-16),hy,...S0,l*.62,l*.62,b,[24,19,15],['#8a4ac0','#5f2a94','#331458']);ST([x+(b>0?16:-16),hy],[e[0],e[1]],11);ST([e[0],e[1]],S0,9);push(...S0,atan2(f[0]-S0[0],S0[1]-f[1])*-0);poly([-9,-16,9,-16,6,210,-6,210],hor(-9,18,'#d9a55a','#7a4f2a'),K,4);for(let i=0;i<3;i++)lash(0,-4+i*14,10);box(-26,0,52,9,'#a9713f',K,3,2);poly([-13,196,13,196,9,214,-9,214],'#8b97b0',K,3);pop();blob([S0[0]-22,S0[1]+2,S0[0]-20,S0[1]-18,S0[0]+8,S0[1]-20,S0[0]+36,S0[1]-4,S0[0]+36,S0[1]+3],'#2a2436',K,4)}
 const SK=['#c9d490','#93a45e','#56653a'],hand=(p)=>{push(...p);blob([-16,-12,8,-18,20,0,8,18,-16,12],SK[0],K,3.6);for(let i=0;i<4;i++){const a=-.9+i*.55+.12*sin(T*6+i);line(8*cos(a),14*sin(a),34*cos(a),36*sin(a),K,11);line(8*cos(a),14*sin(a),34*cos(a),36*sin(a),SK[0],6)}pop()}
 legf(f2,1);push(x,hy,tl);c.translate(-x,-hy);const sh=[x,hy-168]
 const r2=limb(sh[0]+30,sh[1],...h2,190,190,o.b2??-1,[22,18,13],['#d9422e','#a02418','#5a1018']);hand([r2[2],r2[3]])
 blob([x-40,hy+10,x-46,hy-70,x-54,hy-160,x-22,hy-192,x+22,hy-192,x+54,hy-160,x+46,hy-70,x+40,hy+10],grad(x-50,hy-190,100,200,'#f05a3a','#b02a1e','#5f101c'),K,5,.4);for(let i=0;i<4;i++)dot(x,hy-150+i*36,6,gold,K,2.4);poly([x-40,hy+4,x-72,hy+92,x-34,hy+70,x-10,hy+112,x,hy+60],'#a02418',K,4);poly([x+40,hy+4,x+72,hy+88,x+36,hy+72,x+12,hy+106,x,hy+60],'#a02418',K,4);poly([x-46,hy-176,x,hy-120,x+46,hy-176,x+20,hy-196,x-20,hy-196],'#ffe9b0',K,3.6)
 push(x,hy-206,(o.head??0)+.05*sin(T*1.7));c.translate(-x,-(hy-206))
 blob([x-40,hy-214,x-52,hy-262,x-34,hy-306,x+34,hy-306,x+52,hy-262,x+40,hy-214,x,hy-190],grad(x-46,hy-300,92,110,...SK),K,5,.5);eyeGlow(x-19,hy-262,11,'#d94aff');eyeGlow(x+19,hy-262,11,'#d94aff');line(x-36,hy-284,x-8,hy-274,K,6);line(x+8,hy-274,x+36,hy-284,K,6);poly([x-6,hy-248,x+6,hy-248,x,hy-236],'#3a2a30')
 const g=8+16*(o.mouth??.3);blob([x-34,hy-234,x,hy-224,x+34,hy-234,x+24,hy-224+g,x,hy-216+g,x-24,hy-224+g],'#2a0f1e',K,3.6);for(let i=0;i<6;i++)poly([x-24+i*9,hy-229+3*sin(i*.6),x-16+i*9,hy-229+3*sin(i*.6),x-20+i*9,hy-218],'#fff',K,1.6)
 push(x+6,hy-300,.12);blob([-64,8,-60,-6,60,-6,64,8],'#2a2436',K,4.6);poly([-42,-4,-50,-98,50,-98,42,-4],vert(-98,94,'#4a4068','#1f1a30'),K,5);box(-44,-26,88,18,'#d94aff',K,3);for(let i=0;i<3;i++)line(-40+i*8,-92,-46+i*20,-110,K,4);pop();pop()
 const r1=limb(sh[0]-30,sh[1],...h1,190,190,o.b1??1,[22,18,13],['#f05a3a','#b02a1e','#5f101c']);hand([r1[2],r1[3]]);pop();legf(f1,-1)
}
// 4 · THE HOLLOW TOWER: every lookout that fell, walking. (x) middle, feet: four ground points
function hollow(x,o={}){
 const s=o.s??1,y0=o.y??0,A=o.rot??0,W0=['#7a6a78','#4b3d52','#241a2e'],jaw=o.jaw??.2,on=o.on??1,ec=o.eye??'#8dff5a',feet=o.feet??[[x-230,0],[x-90,14],[x+90,14],[x+230,0]]
 const at=(u,v)=>[x+s*(u*cos(A)-v*sin(A)),y0+s*(u*sin(A)+v*cos(A))]
 const legT=(f,u,b,far)=>{const p=at(u,-380),e=limb(...p,f[0],f[1]-20,250*s,250*s,b,[22*s,18*s,14*s],far?['#4b3d52','#33283c','#1a1222']:W0);for(const q of [.3,.7]){const X=mix(p[0],e[0],q),Y=mix(p[1],e[1],q);line(X-18*s,Y-8*s,X+18*s,Y+8*s,K,8);line(X-18*s,Y-8*s,X+18*s,Y+8*s,'#8b97b0',4)}poly([f[0]-34*s,f[1]+6,f[0]-22*s,f[1]-34*s,f[0]+22*s,f[1]-34*s,f[0]+34*s,f[1]+6],far?'#33283c':W0[1],K,4.4);for(let i=0;i<3;i++)poly([f[0]+(-30+i*22)*s,f[1]+4,f[0]+(-20+i*22)*s,f[1]+20*s,f[0]+(-10+i*22)*s,f[1]+4],'#a9b6cc',K,2.4)}
 legT(feet[1],-40,1,1);legT(feet[2],40,-1,1)
 push(x,y0,A,s)
 // spine of broken ladders and cables
 for(const d of [-1,1])beam2(d*60,-330,d*46,-880,16,W0[1]);for(let i=0;i<9;i++)line(-58,-380-i*56,58,-400-i*56,K,9),line(-58,-380-i*56,58,-400-i*56,W0[0],5)
 const cabin=(y,w,h,r,sd,mouth)=>{push(0,y,r);box(-w/2,-h,w,h,vert(-h,h,...W0),K,5,4);for(let i=1;i<w/24;i++){const X=-w/2+i*24;line(X,-h+4,X+3*sin(i+sd),-4,'#140c1c88',3)}for(let i=0;i<4;i++){const X=-w/2+rand(i*3+sd)*w*.8,Y=-h*rand(i*7+sd)*.8-10;push(X,Y,(rand(i+sd)-.5)*.6);box(0,-8,54,15,i%2?'#8a7a68':'#5d4a58',K,2.6,2);pop()}log(-w/2-26,0,w+52,10,['#8a7a68','#5a4a58','#2f2436']);pop()}
 cabin(-330,250,150,.05,3);cabin(-500,220,150,-.07,9)
 // the drawbridge jaw in the middle cabin
 push(0,-505);box(-84,-104,168,96,'#0c0614',K,5,6);lite(0,-50,110,ec,.35*on);for(let i=0;i<7;i++)poly([-80+i*24,-104,-60+i*24,-104,-70+i*24,-76],'#e8dcc0',K,2.6);push(0,-8,0,1,.25+jaw);planks(-88,0,176,88,'#8a6a48','#4b3426');box(-88,0,176,88,null,K,5);pop();for(let i=0;i<7;i++){const Y=-8+(.25+jaw)*88;poly([-84+i*25,Y,-62+i*25,Y,-73+i*25,Y-28],'#e8dcc0',K,2.6)}for(const d of [-1,1])line(d*80,-98,d*84,-8+(.25+jaw)*84,'#8b97b0',5);pop()
 // head: the highest lookout, one great lamp for an eye
 cabin(-690,260,180,.06*sin(T*.9),5);push(0,-690,.06*sin(T*.9))
 for(const d of [-1,1]){box(d*78-24,-128,48,44,'#0c0614',K,4,4);if(on>.05){box(d*78-19,-123,38,34,ec);lite(d*78,-106,64,ec,.8*on)}line(d*78-24,-106,d*78+24,-106,K,5)}
 push(0,-92);dot(0,0,54,'#3a3048',K,6);dot(0,0,42,on>.05?shade(0,0,44,'#ffffff','#e8ffb0',ec):'#1f1828',K,4);if(on>.05){dot(8*cos(o.gaze??PI),8*sin(o.gaze??PI)+2,13,'#140c1c');lite(0,0,150,ec,.75*on)}for(let i=0;i<8;i++){const a=i*PI/4;dot(48*cos(a),48*sin(a),4,'#8b97b0',K,1.8)}for(const v of [-1,1])if((o.lid??0)>0)poly([-50,v*54,50,v*54,46,v*(54-50*(o.lid)),-46,v*(54-50*(o.lid))],W0[1],K,4);pop()
 push(0,-180,-.1+(o.roof??0));poly([-196,16,-180,-8,-26,-150,20,-168,40,-140,176,-6,196,16],vert(-168,184,'#6a5a68','#3a2c44','#1f1628'),K,6);for(let j=0;j<5;j++){const v=-6-j*28,q=172*(1-j*28/176),p=[];for(let i=0;i<=12;i++)p.push(mix(-q,q,i/12),v+(i%2?8:-3));curve(p,'#120a1c99',4)}for(let i=0;i<24;i++){const u=-186+i*16;poly([u,8,u+10,8,u+4,24+9*rand(i)],'#4b3d52',K,2)}poly([60,-120,96,-86,60,-70],'#0c0614',K,4);line(4,-160,16,-230,K,8);flagRag(16,-228);pop();pop()
 // the heart: a green lamp behind the ribs
 if(o.heart>0){lite(0,-405,150*o.heart,ec,.9);dot(0,-405,30,shade(0,-405,32,'#fff','#d9ff9a',ec),K,4);for(let i=0;i<4;i++)curve([-70,-440+i*24,0,-424+i*24,70,-440+i*24],K,9),curve([-70,-440+i*24,0,-424+i*24,70,-440+i*24],'#cdbfa0',5)}
 pop()
 legT(feet[0],-90,1);legT(feet[3],90,-1)
 // arms made of ladders with hooks
 for(const [h,u,b] of [[o.hL,-118,1],[o.hR,118,-1]])if(h){const p=at(u,-640),l=250*s;let dx=h[0]-p[0],dy=h[1]-p[1],d=min(2*l*.999,hypot(dx,dy)),a=atan2(dy,dx),q=a+b*Math.acos(clamp(d/(2*l),-1,1)),e=[p[0]+l*cos(q),p[1]+l*sin(q)],g=[p[0]+d*cos(a),p[1]+d*sin(a)];for(const [A0,B0] of [[p,e],[e,g]]){const a=atan2(B0[1]-A0[1],B0[0]-A0[0]),L0=hypot(B0[1]-A0[1],B0[0]-A0[0]);push(...A0,a,1);for(const v of [-14*s,14*s]){line(0,v,L0,v,K,11*s);line(0,v,L0,v,'#8a6a58',6*s)}for(let i=16;i<L0;i+=30)line(i,-14*s,i,14*s,K,8*s),line(i,-14*s,i,14*s,'#a98a6a',4*s);pop()}dot(...e,17*s,'#8b97b0',K,4);push(...g,atan2(g[1]-e[1],g[0]-e[0]),s);for(const [q,w] of [[K,17],['#a9b6cc',10]])curve([0,0,34,-4,56,20,44,48,18,44],q,w,.8);poly([10,38,24,58,30,36],'#a9b6cc',K,2);pop()}
}
function flagRag(x,y){push(x,y);const p=[0,0];for(let i=1;i<=6;i++)p.push(i*13,4*sin(T*6-i)+i*2);for(let i=6;i>=0;i--)p.push(i*13,34+4*sin(T*6-i)+(i%2?10:0));poly(p,'#5a2a3a',K,4);pop()}
