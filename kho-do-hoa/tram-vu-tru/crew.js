// ===================== Hands =====================
// Every countryball has two hands. The arm is the shared skeleton of rig.js, so the wrist stays on what it holds.
// Offsets are measured from the middle of the ball, in ball radii/19, x forward (d). act -> [near hand, far hand]
const IDLE=(sd)=>[[21,11+1.6*sin(T*3.6+sd*2)],[-21,11+1.6*sin(T*3.6+sd*2+.6)]]
const HOLD={
 hammer:(sd)=>[[25,2],[21,13]],wrench:()=>[[24,2],[21,13]],shovel:()=>[[25,8],[24,-4]],saw:()=>[[27,-8],[20,13]],
 crate:(sd)=>[[14,-31+2*sin(T*9+sd)],[-14,-31+2*sin(T*9+sd)]],plank:()=>[[19,-24],[-13,-24]],tube:()=>[[20,-25],[-20,-25]],log:()=>[[17,-25],[-17,-25]],star:()=>[[13,-28],[-13,-28]],
 pot:()=>[[19,-1],[36,-3]],tray:()=>[[14,4],[33,3]],bucket:(sd)=>[[28,-7],[-21,11]],tea:()=>[[24,8],[-21,11]],phone:()=>[[27,-6],[20,13]],lantern:()=>[[28,-15],[-21,11]],
 scope:(sd)=>[[23,1],[32,0]],drum:(sd)=>[[22,-15-8*abs(sin(T*9+sd))],[33,-15-8*abs(sin(T*9+sd+1.5))]],
 push:(sd)=>[[29,-7+1.2*sin(T*6+sd)],[28,9]],pull:(sd)=>[[33+4*sin(T*6+sd),0],[25+4*sin(T*6+sd),2]],patch:(sd)=>[[29,-11],[28,5]],hold:()=>[[11,-33],[-9,-33]],
 cheer:(sd)=>[[18,-27-3*sin(T*9+sd)],[-18,-27+3*sin(T*9+sd)]],wave:(sd)=>[[22+5*sin(T*9+sd),-24],[-21,11]],point:()=>[[36,-9],[-21,11]],lie:()=>[[19,8],[-19,8]],brace:()=>[[25,-13],[-24,-13]],valve0:()=>[[29,-8+3*sin(T*4)],[28,6-3*sin(T*4)]],hold2:()=>[[27,-10],[22,14]],scared:(sd)=>[[17,-14+sin(T*30+sd)],[-17,-14-sin(T*30+sd)]]
}
// Fixed things people work at. (0,0) = floor under the thing; the ball stands 31 in front. grips in px, x away from the ball
const PLACE={
 wheel:()=>{const a=.45*sin(T*1.3);return[[13*cos(PI-1+a),-27+13*sin(PI-1+a)],[13*cos(PI+1+a),-27+13*sin(PI+1+a)]]},
 lever:()=>{const a=.02+.28*sin(T*1.7);return[[2+30*sin(a),-6-30*cos(a)],[-3,-14]]},
 crank:()=>[[4+8*cos(T*6),-25+8*sin(T*6)],[-5,-9]],
 valve:()=>{const a=.7*sin(T*2);return[[-2-9*cos(a+.6),-30-11*sin(a+.6)],[-2-9*cos(a-.7),-30-11*sin(a-.7)]]},
 peri:()=>[[-9,-31],[7,-29]],desk:()=>[[-5+3*sin(T*7),-21-1.4*abs(sin(T*9))],[3+3*sin(T*6+1),-21-1.4*abs(sin(T*8+2))]],
 stove:()=>[[-3+5*cos(T*4),-39+2*sin(T*4)],[-12,-24]],plants:()=>[[-4+3*sin(T*2),-30],[-5,-14]],bench:()=>[[-4+4*sin(T*5),-22],[2,-21]]
}
const GLOVE=['#ffffff','#d5ddf0']
function hand(x,y,a,k){push(x,y,a,k);dot(0,0,4.9,GLOVE[0],K,1.9);dot(2.4,-3.4,2.1,GLOVE[0],K,1.3);pop()}
let ARMK='' // tells the same person apart in two views
function arm(n,i,cx,cy,k,p,pole,tilt=0){rigKey=n+ARMK+(i?'·far':'·near')
 const a=atan2(p[1]-cy,p[0]-cx),s=[cx+12.5*k*cos(a+(i?-.3:.3)),cy+12.5*k*sin(a+(i?-.3:.3))],e=joint(...s,p[0],p[1],12.5*k,12.5*k,pole);rigKey=null
 for(const [q,w] of [[K,8.4],[GLOVE[1],4.8]]){c.beginPath();c.moveTo(s[0],s[1]);c.quadraticCurveTo(e[0]*1.5-(s[0]+e[2])*.25,e[1]*1.5-(s[1]+e[3])*.25,e[2],e[3]);c.lineCap='round';c.strokeStyle=q;c.lineWidth=w*k;c.stroke()}
 return e}
// where both hands want to be, relative to the middle of the ball, in px
function reach(p,d,k,sd,cx,cy){
 if(p.k==='climb'){const q=sin(T*13+sd);return[[10,-31*1.05+7*q],[-10,-31*1.05-7*q]]}
 if(p.st){const s=STN[p.st],g=PLACE[s[2]](),[sx,sy]=stAt(p.st);return g.map(([x,y])=>[sx+x*s[3]-cx,sy+y-cy])}
 const run=p.k==='run';if(run&&!['crate','plank','tube','log','star','pot','tray','bucket','barrel','tea','lantern'].includes(p.act)){const q=sin(T*15+sd*1.7);return[[(20+3*q)*d*k,(8-7*q)*k],[(-20+3*q)*d*k,(8+7*q)*k]]}
 const h=p.act&&HOLD[p.act]?HOLD[p.act](sd):p.mood===1&&!p.act?HOLD.scared(sd):IDLE(sd);return h.map(([x,y])=>[x*d*k,y*k])
}
// both hands now, carried smoothly from what they did before. A change of job swings them round the ball, never through it
const HANDT=.62
// each hand is [x,y,angle]; the angle never wraps, so a second change of mind in the middle of a swing stays smooth
const atT=(t,f)=>{const q=T;T=t;const r=f();T=q;return r}
function pose(p,k,sd,cx,cy){const H=reach(p,p.d,k,sd,cx,cy),R=p.t0===undefined?H:atT(p.t0,()=>reach(p,p.d,k,sd,cx,cy));return H.map(([x,y],i)=>{const r=atan2(R[i][1],R[i][0]);return[x,y,r+da(atan2(y,x),r)]})}
function handsAt(p,k,r,sd,cx,cy,n=0){
 const H=pose(p,k,sd,cx,cy);if(p.t0===undefined||!p.prev||n>6||T>=p.t0+HANDT)return H
 const v=p.prev,q=v.st?stBall(v.st):p.x===undefined?[cx,cy+r]:[p.x,p.y],x=q[0],y=q[1]-r,u=E(p.t0,p.t0+HANDT,T),a=handsAt(v,k,r,sd,x,y,n+1),A0=atT(p.t0,()=>handsAt(v,k,r,sd,x,y,n+1)),B0=atT(p.t0,()=>pose(p,k,sd,cx,cy))
 if(p.hands||v.hands)return H.map((h,i)=>{const X=mix(a[i][0],h[0],u),Y=mix(a[i][1],h[1],u);return[X,Y,atan2(Y,X)]})
 return H.map((h,i)=>{const e=B0[i][2]-A0[i][2],z=mix(a[i][2]+e-da(e,0),h[2],u),l=mix(hypot(a[i][0],a[i][1]),hypot(h[0],h[1]),u);return[l*cos(z),l*sin(z),z]})}
// a countryball with its hands. p: {x,y (feet),k,act,mood,st,d,t0,prev}, everything in the frame of the boat
function crewBall(n,p,o={}){
 const sd=ALL.indexOf(n),r=o.r??21,k=r/19,run=p.k==='run'?1:p.k==='climb'?.35:0,act=p.act,d=o.d??p.d,m=o.mood??p.mood??0
 let air=p.air||0;if(act==='cheer')air+=16*abs(sin(T*6+sd));if(act==='wave')air+=5*abs(sin(T*8+sd))
 const step=T*15+sd*1.7,hop=(abs(sin(step))*7*run+air)*k,sq=run*(.16*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.016*sin(T*3.6+sd*2),cx=p.x,cy=p.y-r*(1-sq)-hop
 const u=p.t0===undefined?1:E(p.t0,p.t0+.3,T),H=handsAt(o.d?{...p,d}:p,k,r,sd,cx,cy)
 const tilt=act==='pull'?-.3*d+.08*sin(T*6+sd):act==='push'?.2*d:act==='lie'?1.2:act==='brace'?.12*sin(T*20+sd):0
 const hard=['hammer','saw','wrench','plank','tube'].includes(act)||['crank','valve'].includes(p.st&&STN[p.st][2]),g=o.gear??(HATS[n]??(hard?'hard':act==='pot'||act==='tray'||p.st&&STN[p.st][2]==='stove'?'chef':0))
 const cl=p.k==='climb'?(p.prev&&p.prev.k!=='climb'?E(p.t0,p.t0+.3,T):1):p.prev?.k==='climb'?1-E(p.t0,p.t0+.3,T):0,A=[0,1].map(i=>arm(n,i,cx,cy,k,[cx+H[i][0],cy+H[i][1]],[mix(.35*clamp(H[i][0]/12,-1,1),i?-1:1,cl),mix(1,.2,cl)]))
 ball(n,p.x,p.y,r,d,{run,gear:g,mood:act==='cheer'?3:m,air,tilt})
 if(act&&u>.35){push(cx,cy,tilt*.6,k*d,k);held(act,sd);pop()}
 A.forEach((e,i)=>hand(e[2],e[3],e.a,k))
 return A}
const HATS={vn:'cone',mx:0}
// things in the hands; (0,0) = middle of the ball, facing right
function held(a,sd){
 if(['hammer','wrench','shovel','saw','phone','scope','drum','pot','tray','tea','lantern','bucket'].includes(a)){push(8,0);tool(a==='tray'?'tray':a,undefined,sd);pop()}
 else if(a==='crate'||a==='plank'||a==='log'||a==='star')tool(a,undefined,sd)
 else if(a==='tube')torpedo(0,-34,.62)
 else if(a==='patch'){for(let i=0;i<4;i++){const q=(T*2.6+i/4+sd*.1)%1;dot(34-26*q,-14+i*5+22*q*q,2.6*(1-q*.5),'#bfefff',K,1)}}
 else if(a==='pull'){for(const [q,w] of [[K,7],['#e0b56a',4]])line(18,3,62,-3,q,w)}
}
function torpedo(x,y,s=1,co='#e8463a',a=0){push(x,y,a,s);poly([-40,-9,-54,-16,-50,0,-54,16,-40,9],'#ffc93a',K,3);c.beginPath();c.moveTo(-42,-10);c.lineTo(22,-10);c.quadraticCurveTo(46,-9,48,0);c.quadraticCurveTo(46,9,22,10);c.lineTo(-42,10);c.closePath();paint(vert(-10,20,'#f4f8ff','#a9b6cc','#5d6a86'),K,3.2);c.beginPath();c.moveTo(20,-10);c.quadraticCurveTo(46,-9,48,0);c.quadraticCurveTo(46,9,20,10);c.closePath();paint(co,K,2.6);line(-30,-4,12,-4,'#ffffffaa',2.6);pop()}
// ===================== The drowned =====================
COAT.drown=['#2f8f9a',.34];COAT.deep=['#1f3f7a',.46];COAT.glow=['#3affc0',.3];COAT.rusty=['#a8562e',.4]
const ZW=[112,112,112,158,74,112,58,96]
// one swimmer. (0,0) = its middle, swimming to the left
function swimmer(k,i,h,o={}){const im=n=>o.coat?coated(n,o.coat):o.tint?tinted(n,...o.tint):I[n],ph=T*(k===3?1.6:2.6)+i
 if(k===6){zfish(i,h,o);return}
 if(k===4){const g=im(sin(ph*2)>0?'cr0':'cr1'),w=h*g.width/g.height;push(0,0,.12*sin(ph));c.drawImage(g,-w/2,-h/2,w,h);pop();for(const q of [-1,1])curve([w*.3,2,w*.5,8*q*sin(ph*2),w*.72,16*q*sin(ph*2-1)],K,9),curve([w*.3,2,w*.5,8*q*sin(ph*2),w*.72,16*q*sin(ph*2-1)],'#5a6a4a',5);return}
 const n=k===3?'br'+(sin(ph)>0?0:1):'z'+k+(floor(ph*1.5)%6),g=im(n),w=h*g.width/g.height;push(0,0,-1.18+.1*sin(ph));c.translate(0,h*.5);bend(g,w,h,v=>h*(.09*sin(ph*2.2)*(1-v)*(1-v)-.05*v*v)+(o.shake??0)*sin(T*83+v*4));pop()}
// holding on to the hull: the hull is to the left
function clinger(k,i,h,o={}){const im=n=>o.coat?coated(n,o.coat):o.tint?tinted(n,...o.tint):I[n];if(k===6){push(0,0,.2*sin(T*16+i));zfish(i,h,o);pop();return}
 const s=sin(T*4.4+i*1.7),g=im(s>0?'cl0':'cl1'),H1=h*1.05,w=H1*g.width/g.height;push(3*max(0,s),2*s,.05*s);c.drawImage(g,-w*.22,-H1*.55,w,H1);pop()}
function zfish(i,h,o={}){const s=h/50,co=o.tint?o.tint[0]:['#7aa86a','#6a9a8a','#8a9a5a'][i%3],w=8*sin(T*14+i);push(0,0,0,s);poly([24,0,46,-18+w,40,w*.6,46,18+w],lit(co,-.3),K,2.6);blob([-30,2,-18,-18,8,-20,28,-3,28,3,8,18,-16,16],vert(-20,40,lit(co,.2),lit(co,-.35)),K,3,.5);poly([-4,-19,6,-32,14,-18],lit(co,-.3),K,2.4);poly([-31,2,-14,0,-12,10,-24,12],'#2a0f1e',K,2.4);for(let j=0;j<3;j++)poly([-27+j*6,2,-23+j*6,1.6,-25+j*6,8],'#fff');dot(-12,-7,6.4,'#fff6a0',K,2.2);dot(-13.6,-7,2,'#c9281e');line(2,-10,10,10,'#2a143088',2.6);line(8,-10,15,6,'#2a143088',2.6);pop()}
// a face and two hands flat against the glass, seen from inside. k 0..1 how hard
function glassFace(x,y,s,sd=0,k=1,a=1){push(x,y,.08*sin(sd*5)+.02*sin(T*3+sd),s);alpha(a);const co=['#8fb85a','#7aa87a','#a0a85a','#6fa08a'][sd%4],dk=lit(co,-.35),lt=lit(co,.25)
 blob([-66,96,-30,84,30,84,66,96,84,150,62,230,40,300,-40,300,-62,230,-84,150],vert(84,220,lit(['#5a6a8a','#8a5a4a','#4a7a6a','#7a6a8a'][sd%4],-.1),lit(['#5a6a8a','#8a5a4a','#4a7a6a','#7a6a8a'][sd%4],-.45)),K,6,.4);box(-20,58,40,38,dk,K,5,8);poly([-30,86,0,120,30,86],co,K,4);for(const q of [-34,18])poly([q,150,q+22,146,q+16,178,q+4,174],dk,K,3)
 for(const d of [-1,1]){const hx=d*118,hy=-10+14*sin(sd*3+d)+3*sin(T*5+sd+d);limb(d*58,122,hx,hy+34,60,60,[d,.7],[24,20,16],[lt,co,dk],{ink:5});blob([hx-26,hy+34,hx-30,hy,hx-18,hy-14,hx+18,hy-14,hx+30,hy,hx+26,hy+34],lt,K,5);for(let i=0;i<4;i++){const q=(i-1.5)*.36,u=hx+(i-1.5)*15+sin(q)*30,v=hy-14-34*cos(q);line(hx+(i-1.5)*14,hy-6,u,v,K,24);line(hx+(i-1.5)*14,hy-6,u,v,lt,15);dot(u,v,9.5,lit(lt,.3))}line(hx-d*26,hy+14,hx-d*46,hy-2,K,22);line(hx-d*26,hy+14,hx-d*46,hy-2,lt,14)}
 blob([-66,-20,-60,-78,0,-100,60,-78,66,-20,48,52,0,76,-48,52],radial(0,-20,96,lt,co,dk),K,6,.55);for(let i=0;i<7;i++)curve([-40+i*13,-92+abs(i-3)*4,-46+i*15+8*sin(T*2+i),-122,-40+i*13+14*sin(T*2+i),-140],'#2a3a2a',7);curve([-58,-48,-20,-60,-6,-44],dk,7);curve([6,-44,20,-60,58,-48],dk,7)
 dot(-27,-24,23,'#fffbe0',K,5,26);dot(28,-22,18,'#fffbe0',K,5,20);dot(-27+5*sin(T*2+sd),-22,7,'#c9281e');dot(-27+5*sin(T*2+sd),-22,3.4,K);dot(28+4*sin(T*2+sd),-20,6,'#c9281e');dot(28+4*sin(T*2+sd),-20,3,K);poly([-7,0,7,0,3,12,-3,12],dk,K,3)
 const m=18+16*k*(.6+.4*sin(T*7+sd));blob([-34,24,0,18,34,24,28,28+m,0,34+m,-28,28+m],'#2a0f1e',K,5);blob([-14,28+m*.7,0,22+m*.5,14,28+m*.7,8,31+m,-8,31+m],'#d95a7a',null);for(const [u,v] of [[-22,24],[-6,21],[14,22]])poly([u,v,u+11,v,u+5,v+13],'#f4ecc8',K,2.4);for(const [u,v] of [[-16,30+m],[6,32+m]])poly([u,v,u+11,v,u+5,v-12],'#f4ecc8',K,2.4)
 dot(0,-10,70,'#ffffff'+'18',null,0,86);pop()}
function crackArt(x,y,s,k=1,sd=1){if(k<=0)return;push(x,y,sd,s);for(let i=0;i<7;i++){const a=i*TAU/7+rand(i+sd)*.5,l=(60+90*rand(i*3+sd))*k,p=[0,0];for(let j=1;j<=4;j++)p.push(cos(a+.3*(rand(i*5+j+sd)-.5))*l*j/4,sin(a+.3*(rand(i*7+j+sd)-.5))*l*j/4);pathL(p,'#0a183a',6);pathL(p,'#f4fdff',3.4);const q=2*(1+i%2);line(p[q],p[q+1],p[q]+cos(a+1)*l*.3,p[q+1]+sin(a+1)*l*.3,'#f4fdff',2.4)}for(const r of [.3,.62]){const p=[];for(let i=0;i<=7;i++){const a=i*TAU/7+rand(i%7+sd)*.5;p.push(cos(a)*100*r*k,sin(a)*100*r*k)}pathL(p,'#f4fdffaa',2.4)}pop()}
