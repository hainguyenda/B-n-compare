// ===================== Deep-sea materials: shells, pearls, coral, jelly. Only this episode uses them =====================
const PEARL=['#ffffff','#ffe6f4','#c4b2f4'],CORAL=['#ffc2a8','#ff7180','#b32c60'],SHELL=['#fff4e2','#ffcaa6','#d9775e'],AQUA=['#dcfff8','#5fe2da','#178a9c'],VIO=['#d6c4ff','#8560ea','#3c2496'],SEAG=['#c8ffb0','#4fd08a','#16705a']
const pearl=(x,y,r,g=.6)=>{if(g>0)lite(x,y,r*3.2,'#bff6ff',g);dot(x,y,r,radial(x,y,r*1.05,...PEARL),K,max(1.6,r*.16));dot(x-r*.34,y-r*.38,r*.24,'#ffffff')}
// a star with soft arms
function starfish(x,y,r,rot=0,co=CORAL,o={}){push(x,y,rot);const n=o.n??5,p=[];for(let i=0;i<n;i++){const a=-PI/2+i*TAU/n;for(const [q,z] of [[-.2,.8],[0,1.04],[.2,.8]])p.push(r*z*cos(a+q),r*z*sin(a+q));p.push(r*.44*cos(a+PI/n),r*.44*sin(a+PI/n))}blob(p,radial(0,0,r*1.1,...co),K,max(1.8,r*.13),.5);if(r>7)for(let i=0;i<n;i++)for(const z of [.34,.62]){const a=-PI/2+i*TAU/n;dot(r*z*cos(a),r*z*sin(a),r*.075,'#fff6e0')}if(o.face){for(const d of [-1,1]){dot(d*r*.2,-r*.05,r*.14,'#fff',K,1.4);dot(d*r*.2+1,-r*.03,r*.06,K)}}pop()}
// a fan shell opening upwards, hinge at (0,0)
function fan(x,y,r,rot=0,co=SHELL,n=7,w=1.12){push(x,y,rot);const a0=-PI/2-w,p=[];c.beginPath();c.moveTo(-r*.16,0);c.lineTo(r*cos(a0),r*sin(a0));for(let i=0;i<n;i++){const a=a0+(i+.5)*2*w/n,b=a0+(i+1)*2*w/n;c.quadraticCurveTo(r*1.16*cos(a),r*1.16*sin(a),r*cos(b),r*sin(b))}c.lineTo(r*.16,0);c.closePath();paint(radial(0,-r*.1,r*1.15,co[2],co[1],co[0]),K,max(2,r*.09));for(let i=1;i<n;i++){const a=a0+i*2*w/n;line(r*.14*cos(a),r*.14*sin(a),r*.9*cos(a),r*.9*sin(a),co[2]+'bb',max(1.2,r*.045))}for(const z of [.55,.8]){c.beginPath();c.arc(0,0,r*z,a0+.08,-PI/2+w-.08);paint(null,'#ffffff66',max(1,r*.05))}pop()}
// a spiral shell lying on its side: wide mouth to +x, tip to -x
function conch(x,y,s,rot=0,co=SHELL,o={}){push(x,y,rot,s,(o.f??1)*s);const L=o.l??0
 blob([-62-L,2,-44-L,-9,-30,-17,-8,-26,20,-30,34,-20,34,20,20,27,-8,22,-32,13,-46-L,7],vert(-30,58,...co),K,4.4,.55)
 for(const [u,h] of [[-46-L*.8,9],[-30,17],[-12,25]])curve([u+4,-h,u-4,0,u+5,h*.86],co[2],3.4);for(const [u,h] of [[-20,24],[0,29]])for(const v of [-.7,.1])dot(u,h*v,2.4,'#fff6e0aa')
 for(let i=0;i<4;i++)poly([-34+i*14,-16-i*4,-28+i*14,-26-i*4.4,-22+i*14,-19-i*3.6],co[0],K,2.6)
 dot(34,0,13,co[1],K,4,26);dot(35,0,9,'#7a1f52',K,2,19);dot(37,2,5,'#ff9fc4',null,0,12);curve([-26,-9,-4,-16,18,-18],'#ffffffaa',4);pop()}
// a flat spiral, seen from the side
function nauti(x,y,r,rot=0,co=SHELL){push(x,y,rot);dot(0,0,r,radial(0,0,r*1.1,...co),K,max(2.4,r*.13));for(let i=0;i<7;i++){const a=i*.8+.3;curve([r*.3*cos(a),r*.3*sin(a),r*.68*cos(a+.3),r*.68*sin(a+.3),r*.95*cos(a+.38),r*.95*sin(a+.38)],co[2]+'cc',max(1.6,r*.1))}const p=[];for(let i=0;i<=22;i++){const a=i*.44,q=r*(.05+.55*i/22);p.push(q*cos(a),q*sin(a))}curve(p,K,max(1.8,r*.09));pop()}
// branching coral with ink outline. h = height
function branch(x,y,h,co=CORAL,sd=1,lean=0,n=3){const o=[],R=i=>rand(sd*9+i),go=(X,Y,a,l,w,k,s)=>{const u=X+cos(a)*l,v=Y+sin(a)*l;o.push([X,Y,u,v,w]);if(k>0)for(const d of [-1,1])go(u,v,a+d*(.34+.3*R(k*3+s+d)),l*(.68+.12*R(s+k)),w*.74,k-1,s*2+(d>0?1:0));else o.push([u,v,u,v+.1,w*1.4])};go(x,y+4,-PI/2+lean,h*.36,h*.13,n,1)
 for(const [a,b,u,v,w] of o)line(a,b,u,v,K,w+max(3,h*.05));for(const [a,b,u,v,w] of o)line(a,b,u,v,co[1],w);for(const [a,b,u,v,w] of o)line(a-w*.2,b-w*.1,u-w*.2,v-w*.1,co[0]+'cc',w*.32)}
// round brain coral / sponge cushion
function cushion(x,y,r,co=VIO){push(x,y);c.beginPath();c.arc(0,0,r,PI*.96,TAU+.04*PI);c.closePath();paint(radial(0,-r*.4,r*1.3,...co),K,max(2,r*.12));for(let i=0;i<5;i++)curve([-r*.8+i*r*.36,-r*.12,-r*.66+i*r*.32,-r*.44,-r*.5+i*r*.24,-r*.78],co[2]+'aa',max(1.4,r*.08));pop()}
const tube=(x,y,w,h,co=CORAL,lean=0)=>{push(x,y,lean);blob([-w*.42,2,-w*.5,-h*.5,-w*.62,-h,w*.62,-h,w*.5,-h*.5,w*.42,2],hor(-w*.6,w*1.2,...co),K,max(2,w*.14),.35);dot(0,-h,w*.6,co[0],K,max(2,w*.12),w*.22);dot(0,-h,w*.4,'#3a1440',null,0,w*.13);pop()}
// living tentacles
const anem=(x,y,w,h,n=7,co=['#ff9fd0','#c9408a'],tip='#fff2b0',ph=0)=>{for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*w,s=sin(T*2.1+i*.8+ph),p=[x+u,y,x+u*1.15+s*h*.1,y-h*.55,x+u*1.4+s*h*.26,y-h*(.86+.14*(i%2))];curve(p,K,h*.16+3.4);curve(p,co[i%2],h*.16);dot(p[4],p[5],h*.1,tip,K,1.6)}}
const weed=(x,y,h,co='#4fb86a',ph=0,d=1)=>{const p=[];for(let j=0;j<=4;j++)p.push(x+sin(T*1.5+j*.9+ph)*h*.05*j,y-d*h*j/4);curve(p,K,7.4);curve(p,co,4);for(let j=1;j<4;j++){const s=j%2?1:-1,X=p[j*2],Y=p[j*2+1];blob([X,Y,X+s*h*.1,Y-d*h*.1,X+s*h*.2,Y-d*h*.04,X+s*h*.1,Y+d*h*.04],co,K,1.8,.4)}}
const barna=(x,y,r)=>{poly([x-r,y,x-r*.5,y-r*1.1,x+r*.5,y-r*1.1,x+r,y],hor(x-r,2*r,'#fff4e2','#d9c0b8','#8a6a80'),K,2);dot(x,y-r*1.1,r*.46,'#4a2450',K,1.2,r*.2)}
function urchin(x,y,r,rot=0,co=VIO,n=16){push(x,y,rot);for(let i=0;i<n;i++){const a=i*TAU/n,l=r*(1.62+.2*(i%2));poly([r*.8*cos(a-.13),r*.8*sin(a-.13),l*cos(a),l*sin(a),r*.8*cos(a+.13),r*.8*sin(a+.13)],i%2?co[1]:co[0],K,max(1.6,r*.09))}dot(0,0,r,radial(0,0,r*1.05,...co),K,max(2,r*.12));pop()}
// a hanging lamp is a small sleeping jellyfish
function hangLamp(x,y,l=16){const s=sin(T*2+x);line(x,y,x,y+l-2,K,3.6);line(x,y,x,y+l-2,'#9ff0e8',1.6);lite(x,y+l+10,58,'#ffe9b0',.55);for(let i=-1;i<2;i++)curve([x+i*7,y+l+8,x+i*8+2*s,y+l+16,x+i*7-2*s,y+l+23],'#ffb8d8',2.6);c.beginPath();c.ellipse(x,y+l+9,14,12,0,PI,TAU);c.quadraticCurveTo(x+9,y+l+14,x+4.6,y+l+9);c.quadraticCurveTo(x,y+l+14,x-4.6,y+l+9);c.quadraticCurveTo(x-9,y+l+14,x-14,y+l+9);c.closePath();paint(vert(y+l-3,16,'#fffbe0','#ff9fc8'),K,2.4)}
// ===================== Shape of every cabin. (0,0) = left end of the floor, w wide, RH high =====================
const pth=(w,f)=>{c.beginPath();f(w);c.closePath()}
const lobes=(p,b)=>{c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2){const X=(p[i-2]+p[i])/2,Y=(p[i-1]+p[i+1])/2,dx=p[i]-p[i-2],dy=p[i+1]-p[i-1],l=hypot(dx,dy)||1;c.quadraticCurveTo(X+dy/l*b,Y-dx/l*b,p[i],p[i+1])}}
const CAB={
 cab:w=>{c.moveTo(24,0);c.bezierCurveTo(-20,-34,-8,-128,62,-135);c.bezierCurveTo(92,-138,w-92,-138,w-62,-135);c.bezierCurveTo(w+8,-128,w+20,-34,w-24,0)},
 lock:w=>{c.moveTo(6,0);c.bezierCurveTo(-7,-46,-2,-110,w/2,-137);c.bezierCurveTo(w+2,-110,w+7,-46,w-6,0)},
 aft:w=>{c.moveTo(8,0);c.bezierCurveTo(-10,-54,0,-126,58,-135);c.bezierCurveTo(104,-141,120,-104,146,-106);c.bezierCurveTo(186,-108,196,-40,w-8,0)},
 eng:w=>{c.moveTo(26,0);c.bezierCurveTo(-28,-40,-6,-137,w/2,-137);c.bezierCurveTo(w+6,-137,w+28,-40,w-26,0)},
 gal:w=>lobes([26,0,2,-40,8,-82,40,-112,84,-126,w-84,-126,w-40,-112,w-8,-82,w-2,-40,w-26,0],15),
 tow:w=>{c.moveTo(12,0);c.bezierCurveTo(-6,-26,18,-52,6,-88);c.bezierCurveTo(-4,-126,34,-137,w/2,-137);c.bezierCurveTo(w-34,-137,w+4,-126,w-6,-88);c.bezierCurveTo(w-18,-52,w+6,-26,w-12,0)},
 torp:w=>{c.moveTo(12,0);c.bezierCurveTo(-8,-34,-4,-78,14,-92);c.quadraticCurveTo(34,-134,62,-104);c.quadraticCurveTo(94,-152,w/2,-112);c.quadraticCurveTo(w-94,-152,w-62,-104);c.quadraticCurveTo(w-34,-134,w-14,-92);c.bezierCurveTo(w+4,-78,w+8,-34,w-12,0)},
 dock:w=>{c.moveTo(18,0);c.bezierCurveTo(-18,-22,-8,-84,30,-86);c.bezierCurveTo(26,-134,98,-154,w/2,-110);c.bezierCurveTo(w-98,-154,w-26,-134,w-30,-86);c.bezierCurveTo(w+8,-84,w+18,-22,w-18,0)},
 med:w=>{c.moveTo(20,0);c.bezierCurveTo(-18,-44,-10,-132,48,-137);c.bezierCurveTo(82,-139,98,-124,w/2,-108);c.bezierCurveTo(w-98,-124,w-82,-139,w-48,-137);c.bezierCurveTo(w+10,-132,w+18,-44,w-20,0)},
 gard:w=>{c.moveTo(16,0);c.bezierCurveTo(-18,-40,0,-98,54,-112);c.bezierCurveTo(78,-118,88,-126,w/2,-140);c.bezierCurveTo(w-88,-126,w-78,-118,w-54,-112);c.bezierCurveTo(w,-98,w+18,-40,w-16,0)},
 coil:w=>{for(const [i,q] of [[12,0],[0,-50],[24,-106],[66,-136],[w-66,-136],[w-24,-106],[w,-50],[w-12,0]].entries())i?c.lineTo(...q):c.moveTo(...q)},
 bay:w=>{c.moveTo(10,0);c.bezierCurveTo(-8,-66,6,-137,88,-137);c.bezierCurveTo(150,-137,150,-92,186,-100);c.bezierCurveTo(226,-108,246,-46,w-10,0)},
 core:w=>{const p=[24,0];for(let i=0;i<=7;i++){const a=PI*1.02+i*PI*.96/7;p.push(w/2+w*.49*cos(a),-52+80*sin(a))}p.push(w-24,0);lobes(p,13)},
 map:w=>{c.moveTo(10,0);c.bezierCurveTo(-10,-70,20,-136,86,-137);c.bezierCurveTo(140,-138,w-2,-116,w-2,-70);c.bezierCurveTo(w-2,-40,w-22,-34,w-10,0)}
}
const cabPath=r=>pth(r[2]-r[1],CAB[r[0]])
