// ===================== Cel painting for the bosses =====================
// One sun for everybody: top left, whatever way a part is turned. Three flat tones with hard edges, a coloured rim on the shadow
// side, a heavy outline round the whole figure and thin tapering ink inside it.
let INKP=0
const shape=(P,r=8,sm=0)=>{if(P instanceof Path2D)return P;const p=new Path2D(),n=P.length/2,A=i=>{i=((i%n)+n)%n;return[P[i*2],P[i*2+1]]}
 if(sm){p.moveTo(...A(0));for(let i=0;i<n;i++){const a=A(i-1),q=A(i),z=A(i+1),e=A(i+2),h=sm*.34;p.bezierCurveTo(q[0]+(z[0]-a[0])*h,q[1]+(z[1]-a[1])*h,z[0]-(e[0]-q[0])*h,z[1]-(e[1]-q[1])*h,z[0],z[1])}}
 else for(let i=0;i<n;i++){const a=A(i-1),q=A(i),z=A(i+1),l=hypot(a[0]-q[0],a[1]-q[1])||1,m=hypot(z[0]-q[0],z[1]-q[1])||1,k=min(r,l*.45,m*.45),s=[q[0]+(a[0]-q[0])*k/l,q[1]+(a[1]-q[1])*k/l],e=[q[0]+(z[0]-q[0])*k/m,q[1]+(z[1]-q[1])*k/m];i?p.lineTo(...s):p.moveTo(...s);p.quadraticCurveTo(q[0],q[1],...e)}
 p.closePath();return p}
// where the sun stands, seen from inside the part that is being drawn
const sunDir=()=>{const m=c.getTransform(),d=m.a*m.d-m.b*m.c||1,x=-.62,y=-.78,u=(m.d*x-m.c*y)/d,v=(-m.b*x+m.a*y)/d,l=hypot(u,v)||1;return[u/l,v/l]}
const facP=(P,f)=>{if(!INKP)poly(P,f)}
// P outline, t=[light,mid,dark], o: r corner, sm smooth, ink, sh width of the shade, hi width of the light, rim colour, rw, in() under the shade, over() on top
function cel(P,t,o={}){const p=shape(P,o.r??9,o.sm||0),w=o.ink??5
 if(INKP){c.lineJoin='round';c.strokeStyle=K;c.lineWidth=(w+INKP)*2;c.stroke(p);c.fillStyle=K;c.fill(p);return}
 c.save();c.lineJoin='round';c.strokeStyle=K;c.lineWidth=w*2;c.stroke(p);c.clip(p);c.fillStyle=t[1];c.fill(p);o.in?.()
 const [lx,ly]=sunDir(),out=(k,f)=>{const q=new Path2D();q.rect(-4000,-4000,8000,8000);q.addPath(p,new DOMMatrix([1,0,0,1,lx*k,ly*k]));c.fillStyle=f;c.fill(q,'evenodd')}
 const s=o.sh??18,h=o.hi??8;if(s)out(s,o.in?(o.dk||'#1b0b2c6e'):t[2]);if(h)out(-h,o.in?'#fff6dc55':t[0]);if(o.rim)out(o.rw??5,o.rim)
 o.over?.();c.restore()}
// the whole figure twice: first one black shape a little fatter, then the picture. That is the heavy outline
const figure=(ink,fn)=>{INKP=ink;fn();INKP=0;fn()}
// an ink stroke, thin-thick-thin, through points
function nib(P,w=5,f=K,a=.15){if(INKP)return;const n=P.length/2,Q=[],A=i=>{i=clamp(i,0,n-1);return[P[i*2],P[i*2+1]]};for(let i=0;i<n-1;i++){const p0=A(i-1),p1=A(i),p2=A(i+1),p3=A(i+2);for(let j=0;j<6;j++){const t=j/6,t2=t*t,t3=t2*t;Q.push([0,1].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t3)))}}Q.push(A(n-1))
 const L=[],R=[],m=Q.length;Q.forEach((q,i)=>{const b=Q[max(0,i-1)],e=Q[min(m-1,i+1)],dx=e[0]-b[0],dy=e[1]-b[1],l=hypot(dx,dy)||1,k=w*.5*(a+(1-a)*sin(PI*clamp(i/(m-1),.02,.98)));L.push(q[0]-dy/l*k,q[1]+dx/l*k);R.unshift(q[0]+dy/l*k,q[1]-dx/l*k)});poly([...L,...R],f)}
// a crack: straight steps, wide at its start
const crk=(P,w=6,f=K)=>{if(INKP)return;const n=P.length/2,L=[],R=[];for(let i=0;i<n;i++){const a=max(0,i-1)*2,b=min(n-1,i+1)*2,dx=P[b]-P[a],dy=P[b+1]-P[a+1],l=hypot(dx,dy)||1,k=w*(1-i/(n-1))*.5;L.push(P[i*2]-dy/l*k,P[i*2+1]+dx/l*k);R.unshift(P[i*2]+dy/l*k,P[i*2+1]-dx/l*k)}poly([...L,...R],f)}
// a cut stone: O outline, k how far in the table lies, off its shift; every face takes its tone from the sun. R = ramp light to dark (5 or more)
function gem(O,R,o={}){const n=O.length/2,p=shape(O,o.r??2);if(INKP){c.lineJoin='round';c.strokeStyle=K;c.lineWidth=((o.ink??5)+INKP)*2;c.stroke(p);c.fillStyle=K;c.fill(p);return}
 let cx=0,cy=0;for(let i=0;i<n;i++){cx+=O[i*2]/n;cy+=O[i*2+1]/n}cx+=o.ox||0;cy+=o.oy||0;const k=o.k??.5,I=[];for(let i=0;i<n;i++)I.push(cx+(O[i*2]-cx)*k,cy+(O[i*2+1]-cy)*k)
 const [lx,ly]=sunDir();c.save();c.lineJoin='round';c.strokeStyle=K;c.lineWidth=(o.ink??5)*2;c.stroke(p);c.clip(p);c.fillStyle=R[R.length>>1];c.fill(p)
 for(let i=0;i<n;i++){const j=(i+1)%n,a=[O[i*2],O[i*2+1]],b=[O[j*2],O[j*2+1]],mx=(a[0]+b[0])/2-cx,my=(a[1]+b[1])/2-cy;let nx=b[1]-a[1],ny=a[0]-b[0];if(nx*mx+ny*my<0){nx=-nx;ny=-ny}const l=hypot(nx,ny)||1,q=(nx*lx+ny*ly)/l,v=clamp(round((1-q)/2*(R.length-1)+(rand(i+(o.sd||1))-.5)*.9),0,R.length-1);poly([...a,...b,I[j*2],I[j*2+1],I[i*2],I[i*2+1]],R[v],R[v],1.4)}
 if(k>0){poly(I,R[o.top??1]);const u=I;poly([u[0],u[1],u[2],u[3],mix(u[2],cx,.55),mix(u[3],cy,.55),mix(u[0],cx,.8),mix(u[1],cy,.8)],R[0])}
 if(o.rim){const q=new Path2D();q.rect(-4000,-4000,8000,8000);q.addPath(p,new DOMMatrix([1,0,0,1,lx*5,ly*5]));c.fillStyle=o.rim;c.fill(q,'evenodd')}o.over?.();c.restore()}
// a bone with a shape: pf=[[t,a,b]..] t along the way 0..1, a over it, b under it
const bone=(x,y,u,v,pf,t,o)=>{const d=hypot(u-x,v-y)||1,ux=(u-x)/d,uy=(v-y)/d,A=[],B=[];for(const [q,a,b] of pf){A.push([x+ux*d*q+uy*a,y+uy*d*q-ux*a]);B.unshift([x+ux*d*q-uy*b,y+uy*d*q+ux*b])}const P=[...A,...B].flat();return o?.gem?gem(P,t,o):cel(P,t,o)}
// an eye that can act: lid 0 wide open .. 1 shut, tl tilt of the upper lid (angry > 0 on the left eye), low = lower lid, pu pupil size
function look2(x,y,rx,ry,o={}){if(INKP)return;const co=o.col||['#fff2b0','#ffc02e','#e06a10'],L=o.look||[0,0];push(x,y,o.rot||0);c.beginPath();c.ellipse(0,0,rx+5,ry+5,0,0,TAU);c.fillStyle=K;c.fill();c.save();c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.clip();c.fillStyle=co[1];c.fillRect(-rx,-ry,2*rx,2*ry);dot(0,-ry*.1,rx*1.05,co[2],null,0,ry*1.05);dot(-rx*.05,ry*.12,rx*.93,co[1],null,0,ry*.95);dot(-rx*.1,ry*.34,rx*.66,co[0],null,0,ry*.6)
 const pr=(o.pu??.36)*min(rx,ry),px=L[0]*rx*.5,py=L[1]*ry*.5;if(o.slit)dot(px,py,pr*.55,K,null,0,pr*1.7);else dot(px,py,pr,K);dot(px-pr*.5-rx*.12,py-pr*.5-ry*.1,max(2.4,pr*.42),'#fff')
 const ld=o.skin||'#555',q=-ry*1.25+2.3*ry*(o.lid??.2);push(0,q,o.tl||0);box(-rx*2,-ry*3,rx*4,ry*3,ld);box(-rx*2,-4.5,rx*4,7,K);pop();if(o.low){push(0,ry*1.15-ry*1.6*o.low,-(o.tl||0)*.5);box(-rx*2,0,rx*4,ry*3,ld);box(-rx*2,-3,rx*4,6,K);pop()}c.restore();pop();if(o.glow)lite(x,y,max(rx,ry)*2.3,co[1],o.glow)}
const teeth=(L,t=['#fff8e0','#eadbb0','#b39a70'],ink=3.6)=>{for(const P of L)cel(P,t,{r:4,sh:5,hi:3,ink})}
