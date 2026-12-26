// ===================== River works. Drawn for Đập nước only: stepped concrete, bronze, jade stone, sight glass, running water =====================
// Stage props of a cartoon, not machines. No fish, shell, coral, bamboo or lava rock in here: those belong to other episodes.
const RIVER=(()=>{
const CN=['#fbf7e8','#d3d5ca','#9aa5a8','#5f6b79'],BZ=['#fff0b4','#f0a844','#b9632b','#713424'],PT=['#c8f6de','#58bfa0','#25756b'],JD=['#e6ffd4','#74e28c','#239a5c','#0e5a46'],WA=['#ecfdff','#74daf4','#2b92d4','#1c58a2'],FOAM='#f7fffd'
const stamp=(k,x0,y0,w,h,fn)=>c.drawImage(layer('rv_'+k,w,h,()=>{c.translate(-x0,-y0);fn()},3),x0,y0,w,h)
const bzH=(x,w)=>hor(x,w,BZ[2],BZ[0],BZ[1],BZ[3]),bzV=(y,h)=>vert(y,h,BZ[0],BZ[1],BZ[2]),jadeV=(y,h)=>vert(y,h,JD[0],JD[1],JD[2])
// tiers of poured concrete standing on y
function steps(x,y,w,n=3,h=8,d=9,lw=3){for(let i=0;i<n;i++){const W=w-2*d*i,Y=y-h*(i+1);box(x-W/2,Y,W,h+.6,CN[1],K,lw,1.6);box(x-W/2+1.4,Y+h*.56,W-2.8,h*.44-.8,CN[2]);box(x-W/2+2.4,Y+1.4,W-4.8,max(1.2,h*.17),CN[0])}}
const bolt=(x,y,r=2.2)=>dot(x,y,r,BZ[0],K,max(1.1,r*.6))
// running water carved along a line: one hooked wave after another
function flow(x0,x1,y,r,co,w=2.4){for(let x=x0;x+r*2<=x1+.5;x+=r*2.3)curve([x,y+r*.8,x+r*.55,y-r*.5,x+r*1.3,y-r*.75,x+r*1.75,y-r*.1,x+r*1.35,y+r*.3,x+r*1.02,y-r*.05],co,w)}
const dropP=(x,y,r)=>[x,y-r*1.45,x+r*.6,y-r*.45,x+r*.92,y+r*.25,x+r*.55,y+r*.88,x,y+r,x-r*.55,y+r*.88,x-r*.92,y+r*.25,x-r*.6,y-r*.45]
function drop(x,y,r,a=0,co=WA,lw=2.6){push(x,y,a);blob(dropP(0,0,r),vert(-r*1.4,r*2.4,co[0],co[1],co[2]),K,lw,.45);dot(-r*.3,r*.1,r*.2,'#ffffffdd',null,0,r*.32);pop()}
function foam(x,y,r,n=3){for(let i=0;i<n;i++)dot(x+(i-(n-1)/2)*r*1.25,y-(i%2?r*.5:0),r*(i%2?1.05:.85),FOAM,K,2.2)}
const ringBz=(x,y,r,w=5)=>{dot(x,y,r,null,K,w+4.4);dot(x,y,r,null,BZ[1],w);c.beginPath();c.arc(x,y,r+w*.16,PI*1.05,PI*1.7);paint(null,BZ[0],w*.36)}
// ---- 1 · the bronze beaver of the dam, a paddle for a tail, a bead of water between its paws. Floor at +30 ----
function beaver(b,q){const hot=q<.5?exp(-6*q):0,sw=sin(T*2.6)
 push(-22,14,.42+.09*sw+hot*.42);stamp('btail',-66,-24,76,48,()=>{const P=[8,-7,-14,-13,-38,-18,-56,-9,-59,5,-46,17,-18,13,8,8];blob(P,grad(-58,-18,50,38,...PT),K,3.8,.5);c.save();c.beginPath();c.ellipse(-35,-1,20,12.5,.04,0,TAU);c.clip();for(let i=0;i<7;i++){line(-62+i*10,-18,-46+i*10,18,PT[2],2.2);line(-46+i*10,-18,-62+i*10,18,PT[2],2.2)}c.restore();curve([-50,-8,-36,-14,-14,-9],'#f4fff6',2.6)});pop()
 steps(0,31,86,2,8,13,3.4);box(-15,7,30,9,bzH(-15,30),K,3,2);for(const x of [-9,9])bolt(x,11.5,1.9)
 push(0,2,b*.72-.05-hot*.1);stamp('bbody',-52,-54,124,92,()=>{
  blob([-34,14,-39,-6,-28,-25,-6,-32,14,-27,22,-8,20,11,4,18,-20,19],grad(-30,-32,42,56,BZ[0],BZ[1],BZ[2]),K,4,.5);blob([-33,8,-14,12,14,9,19,3,19,11,4,17,-20,18],BZ[3]+'77')
  blob([-37,-7,-27,-26,-6,-34,13,-30,8,-19,-8,-20,-22,-6],grad(-30,-34,30,30,...JD.slice(0,3)),K,3.2,.4);flow(-22,10,-23,6,JD[3],2.4)
  blob([-30,17,-22,8,-8,10,0,19,-6,25,-26,25],BZ[1],K,3,.5);for(const x of [-20,-13])line(x,19,x+1,24,K,2)
  dot(14,-36,7,BZ[2],K,3);dot(14,-36,3,BZ[3])
  blob([4,-14,9,-33,25,-41,43,-33,53,-19,50,-6,36,-1,18,-2],grad(6,-40,38,40,BZ[0],BZ[1],BZ[2]),K,4,.5)
  dot(8,-31,7.4,BZ[1],K,3);dot(8,-31,3.2,BZ[3]);blob([33,-19,46,-24,59,-17,58,-7,44,-3,34,-8],BZ[0],K,3,.5);blob([49,-26,61,-24,61,-16,52,-17],'#3a2030',K,2.4,.5);dot(54,-22,1.6,'#ffffffcc')
  box(44,-5,7.4,12,'#fffef4',K,2.6,1.5);box(51.4,-5,7,11,'#fffef4',K,2.6,1.5);dot(29,-25,7.2,'#fff',K,2.8);dot(31.4,-24.4,3.6,K);dot(30.2,-26,1.3,'#fff');curve([20,-36,28,-37,36,-32],K,3.4)
  for(const v of [-12,-9])dot(40+(v+12),v,1.1,BZ[3]);curve([14,-30,22,-37,32,-37],'#ffffffaa',2.4)});
 const g=E(.2,.7,q);lite(48,16,36,'#a8f0ff',.45+.6*hot);curve([4,-1,18,14,34,18],K,13);curve([4,-1,18,14,34,18],BZ[1],7.6);curve([6,-2,18,11,32,15],BZ[0],2.4);drop(48,17-2*hot,9.4*max(.25,g),PI/2);dot(37,19,6,BZ[1],K,2.8);pop()}
// ---- 2 · the water organ: glass gauges of four heights, their levels jump when it plays. Floor at +30 ----
function organ(b,q,co){const hot=q<.5?exp(-6*q):0;lite(0,-26,78,'#9fe8ff',.25+.4*hot);const H=[46,70,58,36],C=[WA,JD,WA,['#fff6cc','#ffcf5a','#f09a2c']]
 const tubes=fn=>{for(let i=0;i<4;i++)fn(i,-27+i*18,H[i])},y0=-8;push(0,14,b*.15);stamp('tubA',-44,-86,88,84,()=>tubes((i,x,h)=>box(x-7,y0-h,14,h,'#e4f8fb',K,3,2)))
 tubes((i,x,h)=>{const l=sat(.58+.2*sin(T*2.2+i*1.7)+.34*hot*(i%2?1:-.6)),Y=y0-(h-6)*l;box(x-5.4,Y,10.8,y0-Y,vert(Y,y0-Y,C[i][1],C[i][2]));box(x-5.4,Y-1,10.8,3.4,C[i][0]);const e=(T*.7+i*.29)%1,z=sat(1-e*1.2);if(z>.1)drop(x+b*10*e,y0-h-12-22*e,(3+2.6*hot)*z+.6,0,C[i],1.8)})
 stamp('tubB',-44,-90,88,90,()=>{tubes((i,x,h)=>{line(x-3,y0-h+5,x-3,y0-4,'#ffffffcc',2.4);for(let j=1;j<h/10;j++)line(x+2,y0-j*10,x+5.6,y0-j*10,K,1.5);poly([x-9,y0-h+2,x+9,y0-h+2,x+6,y0-h-6,x-6,y0-h-6],BZ[1],K,2.6);line(x-5,y0-h-2.6,x+2,y0-h-2.6,BZ[0],1.8)});box(-39,-14,78,10,BZ[1],K,3.2,3);box(-36,-12,72,2.4,BZ[0]);for(let i=0;i<5;i++)bolt(-32+i*16,-7.6,1.8)});pop()
 stamp('organ'+(co||''),-50,2,100,34,()=>{steps(0,31,94,2,9,9,3.4);box(-30,6,60,9,co==='#ff7a5a'?'#e8663c':PT[1],K,3,2);flow(-26,28,11,3.6,FOAM,1.7)})}
// ---- 3 · a whirl of water standing in a bronze bowl, on a stepped pillar ----
function whirl(q){const hot=q<.6?exp(-5*q):0,on=.55+.45*PULSE;lite(0,-4,84,'#8fe4ff',.3+.3*on+.3*hot);const N=8,Y=i=>25-i*7.4,R=i=>7+i*i*(.46+.07*hot),X=i=>(2+i*.5)*sin(T*4.4-i*.72),P=[];for(let i=0;i<=N;i++)P.push(X(i)-R(i),Y(i));for(let i=N;i>=0;i--)P.push(X(i)+R(i),Y(i))
 blob(P,vert(-34,60,WA[0],WA[1],WA[2]),K,3.6,.3);for(let i=1;i<N;i++){const r=R(i),x=X(i),u=T*7+i*1.1,a=cos(u);curve([x-r*.92,Y(i)-1,x-r*.3+2*a,Y(i)+3.4+r*.08,x+r*.5,Y(i)+2.4,x+r*.94,Y(i)-3],i%2?'#ffffffdd':WA[3]+'aa',i%2?2.8:2.2)}
 dot(X(N),Y(N),R(N),WA[2],K,3.4,7.6);dot(X(N),Y(N)+1,R(N)*.72,WA[3],null,0,4.6);for(let i=0;i<7;i++){const a=T*2.4+i*TAU/7;dot(X(N)+cos(a)*R(N),Y(N)+sin(a)*7,3.4+(i%3),FOAM,K,1.8)}
 dot(0,-47-3*sin(T*3)-7*hot,8.4,radial(-2,-50,11,JD[0],JD[1],JD[2]),K,2.8);dot(-3,-50-3*sin(T*3)-7*hot,2,'#fff');lite(0,-47,34,'#b8ffc8',.4+.5*hot)
 blob([-21,17,-17,29,-7,34,7,34,17,29,21,17,0,22],vert(16,18,BZ[1],BZ[2]),K,3.2,.4);curve([-20,17,0,22,20,17],K,6);curve([-20,17,0,22,20,17],BZ[0],3)}
function pillar(x,y,h){push(x,y);stamp('pil'+h,-28,-h-8,56,h+12,()=>{steps(0,1,48,3,8,7);poly([-9,-23,9,-23,7,-h+3,-7,-h+3],hor(-9,18,CN[0],CN[1],CN[3]),K,3);for(const v of [-29,-h+4]){box(-11,v-4,22,6.4,bzH(-11,22),K,2.4,2)}});pop()}
// ---- 4 · the little sluice gate: two stepped piers, two screws, a jade leaf that lifts and lets the water out. Floor at +28 ----
function sluice(a,q){const hot=q<.7?exp(-4*q):0,Y=28,up=5+2*sin(T*1.7)+30*hot;lite(0,-10,82,'#9fe8ff',.2+.5*hot)
 box(-23,-46,46,74,vert(-46,74,WA[3],WA[2],WA[1]),K,3);clip(-22,-45,44,73);for(let i=0;i<6;i++){const e=(T*1.1+i/6)%1;line(-19+i*7.6,-20+50*e,-19+i*7.6,-4+50*e,'#ffffffcc',3)}pop()
 box(-21,-46-up,42,56,jadeV(-46-up,56),K,3.4,2);for(const v of [-34,-20,-6]){line(-19,v-up,19,v-up,JD[3],4);line(-19,v-up-2,19,v-up-2,JD[0],1.8)}flow(-15,16,-26-up,5,'#f4ffe0',2)
 stamp('screw',-26,-110,52,44,()=>{for(const x of [-15,15]){line(x,-104,x,-70,K,6.4);line(x,-104,x,-70,BZ[0],3);for(let v=-100;v<-70;v+=6)line(x-2.4,v,x+2.4,v+2.4,BZ[3],1.7)}})
 for(const d of [-1,1]){const x=d*15;push(x,-86);const w=13*abs(cos(T*(.6+9*hot)))+3;box(-w,-3,2*w,6,'#e8482e',K,2.6,3);pop()}
 stamp('slu',-60,-76,120,110,()=>{for(const d of [-1,1]){box(d*34-11,-62,22,90,hor(d*34-11,22,CN[0],CN[1],CN[2]),K,3.6,2);for(const v of [-40,-18])line(d*34-8,v,d*34+8,v,CN[3]+'88',2);box(d*41-13,-2,26,30,CN[1],K,3.4,2);box(d*44-13,14,26,14.4,CN[1],K,3.4,2);box(d*44-11,16,22,2.4,CN[0])}box(-50,-70,100,14,bzV(-70,14),K,3.8,3);for(let i=0;i<5;i++)bolt(-42+i*21,-63,2.2);for(const d of [-1,1])blob(dropP(d*34,-48,5.6),JD[1],K,2.2,.45)})
 foam(0,Y-2,8,4+(hot>.3?1:0))}
// ---- 5 · weather wheel: bronze scoops that the wind turns, and a drop for an arrow ----
function vane(x,y,h){const g=.5+GUST,Y=y-h;line(x,y-8,x,Y,K,11);line(x,y-8,x,Y,BZ[1],5.6);line(x-1.4,y-8,x-1.4,Y,BZ[0],1.8);steps(x,y+2,34,2,7,6,2.8);for(const v of [Y+56,Y+20])box(x-6,v,12,5,PT[1],K,2.2,1.4)
 push(x,Y+38,.12*sin(T*1.7)*g);line(-26,0,22,0,K,7);line(-26,0,22,0,BZ[0],3);drop(28,0,8,PI/2,JD);poly([-20,0,-34,-10,-40,-10,-32,0,-40,10,-34,10],PT[1],K,2.8);pop()
 push(x,Y,T*(1.1+GUST*2));for(let i=0;i<6;i++){push(0,0,i*TAU/6);line(0,0,0,-17,K,6);line(0,0,0,-17,BZ[1],2.6);blob([-3,-15,6,-28,18,-24,14,-15,6,-18],i%2?PT[1]:BZ[1],K,2.4,.4);pop()}pop();const b=sin(T*6)>0;dot(x,Y,5.4,b?'#fff6b0':'#c8a85a',K,2.2);if(b)lite(x,Y,42,'#ffe9a0',.8)}
// ---- 6 · things that stand about: a copper churn, a dam chest, drop lamps, a caged lantern, scoop wheels ----
function churn(x,y,s=1,co='#a8672f'){push(x,y,0,s);stamp('churn'+co,-24,-42,48,46,()=>{const m=co==='#a8672f'?PT[1]:co;for(const d of [-1,1])curve([d*9,-30,d*19,-29,d*17,-17],K,6),curve([d*9,-30,d*19,-29,d*17,-17],BZ[1],2.6);blob([-15,0,-16,-17,-9,-25,-8,-34,8,-34,9,-25,16,-17,15,0],hor(-16,32,BZ[1],BZ[0],BZ[1],BZ[2]),K,2.6,.22);box(-14.8,-15,29.6,8.4,m,K,2);flow(-12,13,-10.4,3.4,FOAM,1.6);box(-11,-38,22,5.4,BZ[1],K,2.4,2.4);line(-9,-3.4,9,-3.4,BZ[3]+'88',2);line(-10,-19,-10,-3,'#ffffffaa',2.4)});pop()}
function chest(x,y,s,co='#c98a4e'){push(x,y);stamp('chest'+s+co,-s*.7,-s*1.15,s*1.4,s*1.3,()=>{const t=s*.5,h=s*.84,l=max(1.6,s*.07);box(-t,-h,s,h,vert(-h,h,PT[1],PT[2]),K,l,s*.06);box(-t*1.08,-h-s*.04,s*1.08,s*.2,vert(-h,s*.2,CN[0],CN[2]),K,l,s*.04);flow(-t*.72,t*.8,-h*.36,s*.13,FOAM,max(1.3,s*.055));for(const d of [-1,1])poly([d*t,0,d*t*.52,0,d*t,-s*.26],BZ[1],K,l*.8);dot(0,-h*.72,s*.07,BZ[0],K,l*.7)});pop()}
function dropLamp(x,y,l=16){line(x,y,x,y+l-2,K,2.6);const Y=y+l+7;lite(x,Y+3,27,'#ffe0a0',.5);blob(dropP(x,Y+3,7.4),'#fff4c4',K,2,.45);dot(x,Y+5,2.8,'#ffc84a');poly([x-9,Y,x+9,Y,x+4,Y-8,x-4,Y-8],BZ[1],K,2);line(x-4,Y-3.4,x+2,Y-3.4,BZ[0],1.6)}
function cageLamp(x,y,s=1,on=1){push(x,y,.08*sin(T*2+x),s);dot(0,-26,4,null,K,3.6);dot(0,-26,4,null,BZ[1],1.6);poly([-6,-18,6,-18,10,-9,6,1,-6,1,-10,-9],on>.1?radial(0,-9,11,'#ffffe8','#ffe08a','#f0a040'):'#46606e',K,2.2);blob(dropP(0,-7,4),on>.1?'#fff':'#6a8494',null,0,.45);for(const u of [-3.4,3.4])line(u,-18,u*1.5,-9,BZ[3],1.5),line(u*1.5,-9,u,1,BZ[3],1.5);poly([-9,-17,9,-17,4,-23,-4,-23],BZ[1],K,2);box(-8,0,16,4,BZ[1],K,1.8,1);pop();if(on>.1)lite(x,y-8*s,44*s,'#ffcf8a',.6*on)}
function paddles(x,y,r,a,col,n=8){push(x,y,a);n=max(5,round(n*.7));for(let i=0;i<n;i++){push(0,0,i*TAU/n);line(0,0,0,-r*.86,K,r*.3);line(0,0,0,-r*.86,BZ[0],r*.13);blob([-r*.24,-r*.7,-r*.12,-r*1.04,r*.34,-r*1.02,r*.3,-r*.74],col,K,2.4,.4);pop()}dot(0,0,r*.6,null,K,r*.26+2);dot(0,0,r*.6,null,BZ[1],r*.2);dot(0,0,r*.22,JD[1],K,2);pop()}
const glass=(x,y,r)=>{ringBz(x,y,r,4);dot(x,y,r-1.4,'#eefbfa',K,2)}
function level(x,y,r,v){v=sat(v);r-=2.6;c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();const Y=y+r-2*r*v,p=[x-r,y+r+4];for(let i=0;i<=6;i++)p.push(x-r+i*r/3,Y+1.6*sin(T*4+i*1.4));p.push(x+r,y+r+4);poly(p,vert(y-r,2*r,WA[1],WA[2]));for(let i=-2;i<3;i++)line(x+r*.45,y+i*r*.34,x+r*.95,y+i*r*.34,K,1.5);c.restore();c.beginPath();c.arc(x,y,r*.72,PI*1.05,PI*1.4);paint(null,'#ffffffdd',2.2)}
// copper pipe: flanges with bolts, a hard line of light
function pipeC(p,w,co){pathL(p,K,w+5);pathL(p,lit(co,-.1),w);pathL(p.map((v,i)=>v+(i%2?w*.27:0)),lit(co,-.35),w*.3);pathL(p.map((v,i)=>v-(i%2?w*.24:0)),lit(co,.55),w*.16);for(let i=0;i<p.length-2;i+=2){const x=p[i],y=p[i+1],u=p[i+2],v=p[i+3],l=hypot(u-x,v-y),a=atan2(v-y,u-x),st=max(30,w*3.4);for(let d=st*.5;d<l-w*.4;d+=st){push(x+cos(a)*d,y+sin(a)*d,a);box(-w*.2-1.6,-w/2-3.4,w*.4+3.2,w+6.8,BZ[1],K,2,1.6);box(-w*.2,-w/2-1.6,w*.4,w*.2,BZ[0]);for(const q of [-.3,.32])dot(0,w*q,max(1.2,w*.08),BZ[3]);pop()}}}
const arrow=(l=104)=>{ // a carved paddle on a line
 line(-l*.8,0,6,0,K,7);line(-l*.8,0,-l*.42,0,'#f0dca4',3.2);line(-l*.42,0,6,0,BZ[1],3.4);blob([-4,-4,8,-13,26,-14,38,-6,38,6,26,14,8,13,-4,4],grad(-4,-13,36,26,...PT),K,3,.4);line(4,0,33,0,'#f4fff6',2.4);for(const d of [-1,1])line(12,d*4,27,d*7,PT[2],2.2)}
// ---- 7 · rooms ----
const wall=(w,a,b,ln,step)=>{box(0,-RH,w,RH,vert(-RH,RH,a,b));for(let x=38;x<w;x+=38)line(x,-RH,x,-7,'#1b14331c',2.2);for(const v of [-94,-50])line(0,v,w,v,'#1b14331c',2.2);for(let x=19;x<w;x+=38)for(const v of [-104,-84,-60,-40])dot(x,v,1.7,'#1b143326');box(0,-RH,w,13,step||CN[1],K,2);flow(3,w,-RH+7,5,ln,2.2);box(0,-22,w,15,step||CN[1],K,2.2);box(0,-20.4,w,3,'#ffffff88')}
const rooms={
 kit(w){wall(w,'#ffe9bd','#e8a86a','#c4703a','#f0c890');box(36,-RH,30,30,bzH(36,30),K,2.6);poly([30,-98,72,-98,64,-112,38,-112],BZ[1],K,2.8)
  for(const [x,y,ww,h] of [[4,-26,94,19],[13,-41,76,16],[22,-53,58,13]]){box(x,y,ww,h,CN[1],K,3,2);box(x+2,y+h*.6,ww-4,h*.4-1.6,CN[2]);box(x+3,y+2,ww-6,2.6,CN[0])}c.beginPath();c.moveTo(33,-7);c.lineTo(33,-22);c.arc(51,-22,18,PI,TAU);c.lineTo(69,-7);c.closePath();paint('#3a1f2a',K,4);c.beginPath();c.arc(51,-22,20.6,PI,TAU);paint(null,BZ[1],3)
  line(102,-104,182,-104,K,7);line(102,-104,182,-104,BZ[1],3.4);for(let i=0;i<4;i++){const x=112+i*20;line(x,-103,x,-94,K,2.4);if(i%2){line(x,-96,x,-78,K,5);line(x,-96,x,-78,BZ[0],2.2);dot(x,-73,6.4,BZ[1],K,2.2,5)}else{line(x,-96,x,-88,K,5);line(x,-96,x,-88,BZ[0],2.2);dot(x,-78,9.4-i,BZ[1],K,2.4);dot(x,-78,5.6-i*.5,BZ[2])}}
  box(104,-44,80,9,CN[1],K,2.8,2);box(106,-42.4,76,2.4,CN[0]);for(const x of [114,168]){box(x,-35,9,28,bzH(x,9),K,2.4,1)}line(120,-20,170,-20,K,5);line(120,-20,170,-20,BZ[1],2.2)},
 med(w){wall(w,'#f2fff4','#a8dcc4','#4fb08c','#d4eee0');for(const [y,co,l2] of [[-14,'#ff8f6a','#ffd0b8'],[-64,'#4ab4e0','#bfeaff']]){for(const x of [8,82]){box(x,y-26,8,(y<-40?82:33),bzH(x,8),K,2.4,2);dot(x+4,y-28,4.6,JD[1],K,2)}box(12,y-1,74,10,CN[1],K,2.8,2);box(14,y+5,70,3,CN[2]);box(15,y-10,68,10,'#fffdf4',K,2.2,4);box(16,y-17,20,10,'#fff',K,2,4);box(36,y-14,46,12,co,K,2.4,4);flow(40,80,y-8.4,4,l2,1.9)}
  ringBz(130,-86,23,4);dot(130,-86,21,'#f8fffa',K,2.4);blob(dropP(130,-83,14),vert(-104,36,WA[1],WA[2]),K,2.4,.45);box(127,-92,6,17,'#fff',null,0,1);box(121.6,-86.6,16.8,6,'#fff',null,0,1)
  c.beginPath();c.moveTo(161,-66);c.lineTo(161,-92);c.arc(173,-92,12,PI,TAU);c.lineTo(185,-66);c.closePath();paint(vert(-104,40,'#c8f0ff','#7ac4e8'),K,3.4);line(173,-104,173,-66,CN[1],2.6);line(161,-84,185,-84,CN[1],2.6);box(157,-68,32,6,CN[1],K,2.4,1)
  steps(122,-7,44,2,7,7,2.6);blob([102,-35,106,-24,116,-20,128,-20,138,-24,142,-35],bzV(-35,16),K,2.8,.35);box(104,-37,36,4,WA[1],K,2);curve([140,-36,146,-50,134,-54,131,-46],K,6.6);curve([140,-36,146,-50,134,-54,131,-46],BZ[1],3)},
 shed(w){wall(w,'#c9b48e','#7d6a58','#8a7258','#c8c2b0');box(10,-114,102,8,'#8a5a3a',K,2.6,2);for(let i=0;i<3;i++){const x=24+i*18;line(x,-108,x,-72,K,7);line(x,-108,x,-72,BZ[1],3.4);blob([x-6,-70,x-7,-84,x,-90,x+7,-84,x+6,-70,x,-64],[PT[1],JD[1],'#e8663c'][i],K,2.4,.4)}
  box(118,-112,64,36,CN[1],K,3,2);box(121,-109,58,30,'#2f5f86',null,0,1);poly([124,-82,134,-82,134,-90,144,-90,144,-98,156,-98,156,-82],CN[0],null);curve([156,-92,163,-93,170,-90,177,-92],WA[1],3);line(124,-81,177,-81,'#ffffffaa',1.8)
  box(116,-36,66,9,CN[1],K,2.8,2);box(118,-34.4,62,2.4,CN[0]);for(const x of [122,166])box(x,-27,9,20,bzH(x,9),K,2.4,1);churn(24,-7,.8)},
 loft(w){wall(w,'#d8f6c8','#7cbc8c','#4f9a62','#d8e6cc');for(const y of [-74,-30]){box(9,y,w-18,15,CN[1],K,2.8,2);box(11,y+1.6,w-22,3,CN[0]);flow(14,w-12,y+10,3.6,PT[2],1.8)}for(const x of [14,w-23])box(x,-59,9,30,bzH(x,9),K,2.4,1)},
 coil(w){wall(w,'#6fb4cc','#27507c','#bfeaff','#8fb0bc');for(const x of [44,w-44]){steps(x,-7,56,2,8,8,2.8);box(x-15,-86,30,64,'#d8f4fb44',K,3,3);box(x-18,-28,36,7,bzH(x-18,36),K,2.6,2)}
  ringBz(w/2,-88,20,5);dot(w/2,-88,17.4,'#123a5c',K,2.4);for(let i=0;i<8;i++){const a=i*PI/4;line(w/2+cos(a)*12,-88+sin(a)*12,w/2+cos(a)*16,-88+sin(a)*16,BZ[0],2)}pipeC([62,-104,w/2-20,-104],7,'#e08a4a');pipeC([w/2+20,-104,w-62,-104],7,'#e08a4a')}
}
const live={
 kit(w){flame(51,-14,28,17);blob([20,-74,22,-58,34,-51,68,-51,80,-58,82,-74],vert(-74,24,BZ[0],BZ[1],BZ[2]),K,3.2,.3);for(const d of [-1,1]){curve([51+d*31,-70,51+d*42,-69,51+d*37,-60],K,6.4);curve([51+d*31,-70,51+d*42,-69,51+d*37,-60],PT[1],3)}box(17,-78,68,6,BZ[1],K,2.6,3);for(let i=0;i<3;i++)puff(40+i*11+5*sin(T*2+i),-80-34*((T*.8+i/3)%1),13,i,.35*(1-(T*.8+i/3)%1));swayLamp(92,-RH+12,4)},
 med(w){swayLamp(106,-RH+12,2);const e=(T*.9)%1;drop(131,-44+9*e*e,2.6*(1-e*.4),0,WA,1.2)},
 coil(w){const on=.4+.6*PULSE;for(const x of [44,w-44]){for(let i=0;i<7;i++){const y=-32-i*8,r=4+i*1.35,s=2.4*sin(T*5-i*.8);dot(x+s,y,r,null,i%2?'#ffffffcc':WA[1],3,3)}lite(x,-88,46,'#b8f4ff',on);box(x-17,-92,34,7,BZ[1],K,2.6,2);dot(x,-98,9,radial(x-2,-100,11,JD[0],JD[1],JD[2]),K,2.6)}push(w/2,-88,T*1.6);for(let i=0;i<3;i++){push(0,0,i*TAU/3);drop(0,-7,4.4,.5,JD,1.6);pop()}pop();if(rand(floor(F/5))<.3+.6*PULSE)lightning(44,-98,w-44,-98,'#c8f4ff',.7,floor(F/5),3)}
}
// ---- 8 · what the crew work with: same grip points as before ----
const things={
 wheel(){const a=.45*sin(T*1.3);poly([-6,0,-3,-26,7,-26,12,0],CN[1],K,2.6);box(-9,-7,24,7,CN[1],K,2.6,1);push(0,-27,a);dot(0,0,15,null,K,7.6);dot(0,0,15,null,BZ[1],4);for(let i=0;i<4;i++){push(0,0,i*PI/2+.4);blob(dropP(0,-12.4,6),i%2?JD[1]:PT[1],K,2.2,.45);pop()}dot(0,0,4.6,BZ[0],K,2);pop()},
 lever(){const a=.02+.28*sin(T*1.7),x=2+34*sin(a),y=-6-34*cos(a);steps(2,0,30,2,6.4,5,2.4);line(2,-9,x,y,K,8);line(2,-9,x,y,BZ[1],4);push(x,y,a);drop(0,0,6.4,0,JD,2.2);pop();box(-4,-16,12,5,BZ[0],K,2,2)},
 crank(){box(-3,-13,24,13,CN[1],K,2.5,1.6);box(-1,-6,20,4,CN[2]);const u=T*6;paddles(8,-25,13,u*.5,PT[1],9);const X=4+8*cos(u),Y=-25+8*sin(u);line(4,-25,X,Y,K,6);line(4,-25,X,Y,BZ[0],3);dot(X,Y,4.2,'#e8482e',K,1.7)},
 valve(){const a=.7*sin(T*2);pipeC([6,-9,6,-55],9,'#e08a4a');box(-3,-7,19,7,CN[1],K,2.4,1);push(-2,-30,a,.62,1);for(let i=0;i<3;i++){push(0,0,i*PI/3);line(-13,0,13,0,K,5);line(-13,0,13,0,BZ[0],2.2);pop()}dot(0,0,13,null,K,7);dot(0,0,13,null,'#e8482e',3.6);dot(0,0,3,BZ[0],K,1.6);pop()},
 desk(){box(-12,-10,32,10,CN[1],K,2.6,1.6);box(-9,-19,26,10,CN[1],K,2.6,1.6);box(-10,-4,28,3,CN[2]);for(let i=0;i<3;i++){const x=-3+i*7,h=[13,18,11][i],v=h*(.5+.3*sin(T*2.4+i*2));box(x-2.6,-19-h,5.2,h,'#e8fafc',K,1.8,1);box(x-1.6,-19-v,3.2,v,[WA[2],JD[1],'#ffb03a'][i])}},
 bench(){box(-15,-20,38,7,CN[1],K,2.6,1.6);box(-13,-18.6,34,2.2,CN[0]);for(const x of [-10,11])box(x,-13,8,13,bzH(x,8),K,2.2,1);blob([-10,-20,-11,-27,-6,-31,-1,-27,-2,-20],BZ[1],K,1.8,.35);box(5,-28,9,8,JD[1],K,1.8,1.6)}
}
// ---- 9 · posts, sluice doors, ways up ----
function stair(x,a,b){push(x,0);stamp('st'+a+'_'+b,-20,a-8,40,b-a+16,()=>{const w=10;for(const d of [-1,1]){line(d*w,a,d*w,b,K,6.6);line(d*w,a,d*w,b,PT[1],3.4);line(d*w-1,a,d*w-1,b,PT[0],1.2)}for(let v=a+10;v<b-2;v+=15){box(-w-3.4,v-2.6,2*w+6.8,5.4,BZ[1],K,2,1.4);line(-w,v-1,w,v-1,BZ[0],1.4)}});pop()}
function post(x,y,low,k){if(k>0)return postArt(x,y,low,k);push(x,y);stamp('post'+(low?1:0),-15,-RH-4,30,RH+8,()=>postArt(0,0,low,0));pop()}
function postArt(x,y,low,k){const h=RH-84;if(low){box(x-7,y-RH,14,h,hor(x-7,14,CN[0],CN[1],CN[3]),K,2.6);for(const v of [16,34])line(x-6,y-RH+v,x+6,y-RH+v,CN[3]+'88',1.8)}else{box(x-6,y-RH,12,h,hor(x-6,12,BZ[1],BZ[0],BZ[2]),K,2.6);for(const v of [12,28,42])bolt(x,y-RH+v,1.8)}
 box(x-11,y-90,22,6,CN[1],K,2.4,1);box(x-8,y-85,16,5,CN[1],K,2.4,1);box(x-9,y-8,18,8,CN[1],K,2.4,1)
 if(k>0){const h2=75*k;box(x-7,y-84,14,h2,vert(y-84,h2,JD[1],JD[2]),K,3,2);for(let v=y-84+14;v<y-84+h2-3;v+=15){line(x-7,v,x+7,v,JD[3],3);line(x-6,v-2,x+6,v-2,JD[0],1.4)}if(k>.9){ringBz(x,y-46,9,3);dot(x,y-46,3,BZ[0],K,1.6)}}}
// ---- 10 · what flies: water and light ----
function glint(x,y,q,z=1){if(q<0||q>.4)return;const e=q/.4;lite(x,y,44*z,'#b8f0ff',.8*(1-e));for(let i=0;i<7;i++){const a=i*TAU/7+x,d=(8+30*(1-exp(-6*q)))*z;dot(x+cos(a)*d,y+sin(a)*d+60*q*q,4*(1-e)*z+.4,i%2?FOAM:WA[1],K,1.4*(1-e)+.2)}}
function fly(k,s,mx,my,u,an){const at=e=>[mix(mx,s.x,e),mix(my,s.y,e)]
 if(k==='harp'){for(let j=6;j>0;j--){const e=u-j*.09;if(e>0){const [X,Y]=at(e);dot(X+3*sin(j*2),Y+4*cos(j*3),7-j*.8,WA[0]+'cc',WA[2],1.6)}}const [X,Y]=at(u);lite(X,Y,60,'#a8ecff',.6);push(X,Y,s.t*7+u*16); // a pinwheel of water: three hooked waves round a white middle
  for(const o of [0,1])for(let i=0;i<3;i++){push(0,0,i*TAU/3);const W=[-7,3,-9,-12,2,-25,20,-26,31,-15,24,-17,14,-14,10,-4,6,6];if(o){blob(W,grad(-9,-26,40,32,...WA.slice(0,3)),null,0,.5);curve([-3,-9,4,-19,17,-22],'#ffffffee',2.8)}else blob(W,K,K,6,.5);pop()}
  for(let i=0;i<3;i++){const a=i*TAU/3-.5;dot(cos(a)*33,sin(a)*33,4.2,FOAM,K,2)}dot(0,0,7.4,FOAM,K,2.6);dot(0,0,3,WA[2]);pop()}
 else for(let i=0;i<3;i++){const e=u-i*.24;if(e<0)continue;const [X,Y]=at(e);lite(X,Y,36,'#b8ecff',.6);drop(X,Y+(i-1)*5,10-i,an-PI/2,[WA,JD,WA][i],2.6);for(let j=1;j<4;j++){const f=e-j*.07;if(f>0){const [A,B]=at(f);dot(A,B+(i-1)*5,4.6-j,'#ffffff88',WA[1],1.3)}}}}
function halo(x,y,q){for(let i=0;i<2;i++){const e=(q+.05-i*.07)/.3;if(e>0&&e<1)dot(x,y,14+70*e,null,i?'#ffffff':WA[1],6*(1-e)+.5,10+52*e)}}
// ---- 11 · the works themselves: gauge on the wall, roof and walls of the keeper's hut, floats, leaves in the water ----
function staff(x,y0,y1,wl){const Y=clamp(wl,y0+8,y1);box(x-9,y0,18,y1-y0,'#e8f8fa',K,4,4);if(Y<y1)box(x-6,Y,12,y1-Y-1,vert(Y,y1-Y,WA[1],WA[2]));dot(x,Y,6,'#ff5a3a',K,2.4,4.4);for(let v=y0+16,i=0;v<y1-6;v+=17,i++)line(x+(i%3?2:-4),v,x+8,v,K,2.2);line(x-5,y0+6,x-5,y1-6,'#ffffffcc',2.4);for(const v of [y0-5,y1-5])box(x-13,v,26,10,BZ[1],K,3.4,3);for(let v=y0+88;v<y1-20;v+=88)box(x-12,v,24,7,BZ[1],K,3,2)}
function keeper(x0,x1,h){ // walls of the first hut: big blocks, a stepped foot, corner stones, copper drain
 box(x0-14,-h-8,x1-x0+28,h+20,CN[1],K,7,4);for(let j=0;j<7;j++)for(let i=0;i<9;i++)if((i*3+j*5)%4<2)box(x0-12+i*24+(j%2?-10:0),-h-4+j*21,22,19,(i+j)%2?CN[2]+'77':'#ffffff66',null,0,3);for(const d of [x0-22,x1+4])for(let j=0;j<4;j++)box(d+(j%2?3:0),-h-8+j*36,j%2?12:18,33,CN[j%2],K,3.4,3)
 for(const x of [x0-20,x1+20]){box(x-13,14,26,22,CN[1],K,4,2);box(x-18,34,36,20,CN[1],K,4,2);box(x-24,52,48,18,CN[1],K,4,2);for(const [w,v] of [[22,16],[32,36],[44,54]])box(x-w/2,v,w,3.4,CN[0])}poly([x1+34,18,x1+86,18,x1+42,50,x1+34,50],CN[2],K,4);box(x0-42,3,x1-x0+138,17,CN[1],K,5,3);box(x0-39,6,x1-x0+132,3.6,CN[0]);flow(x0-34,x1+92,14,4.6,CN[3],2)}
function gable(x0,x1,y){ // a copper roof in three tiers, green with age
 for(let i=0;i<3;i++){const a=x0-40+i*34,b=x1+40-i*34,Y=y+16-i*27;poly([a,Y,a+20,Y-29,b-20,Y-29,b,Y],vert(Y-29,29,PT[0],PT[1],PT[2]),K,5.4);const n=round((b-a)/24);for(let j=1;j<n;j++){const u=j/n;line(mix(a+20,b-20,u),Y-26,mix(a,b,u),Y-3,PT[2]+'aa',3)}line(a+18,Y-24,b-18,Y-24,'#f4fff6aa',3);box(a-5,Y-4,b-a+10,8,BZ[1],K,3.6,3);line(a,Y-1.6,b,Y-1.6,BZ[0],2)}
 const m=(x0+x1)/2;box(m-15,y-74,30,12,CN[1],K,4,2);drop(m,y-84,11,0,JD,3.4)}
function float(x,y,s,co){push(x,y,0,s);dot(0,0,10,'#fffdf4',K,2.6);c.beginPath();c.arc(0,0,10,PI,TAU);c.closePath();paint(co,K,2.4);box(-2,-14,4,5,BZ[1],K,1.8,1);dot(-4,-4,2,'#ffffffbb');pop()}
function leaf(x,y,s,co,d,i){push(x,y,.7*sin(T*.9+i)+d,s,s*(.55+.45*cos(T*1.1+i*2)));blob([-15,0,-4,-8,9,-6,17,0,9,6,-4,8],co,K,2.2,.5);line(-20,0,10,0,K,1.8);line(-4,0,2,-4,K+'88',1.3);pop()}
return{harp:beaver,flak:organ,mort:sluice,zap:whirl,pillar,vane,cask:churn,basket:chest,lotus:dropLamp,paperLamp:cageLamp,paddles,glass,level,bamboo:pipeC,arrow,rooms,live,things,stair,post,glint,fly,halo,staff,keeper,gable,float,leaf,CN,BZ,PT}})()
