window.makeTankFilm=async(O={})=>{
const BASE=O.base??'tank/';
const createCanvas=O.createCanvas||((w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;return el});
const {cos,sin,PI,sqrt,hypot,atan2,abs,min,max,floor,round,exp,pow}=Math,TAU=PI*2
const rand=i=>{let x=Math.imul((i*12371)|0,1597334677);x=Math.imul(x^(x>>>16),2246822519);return ((x^(x>>>13))>>>0)/4294967296}
const sat=x=>max(0,min(x,1)),ramp=(x,a,b)=>sat((x-a)/(b-a)),smooth=x=>x*x*(3-2*x),E=(a,b,t=T)=>smooth(ramp(t,a,b)),mix=(a,b,f)=>a+(b-a)*f
const vert=(y,h,...co)=>grad(0,y,0,h,...co),hor=(x,w,...co)=>grad(x,0,w,0,...co)
const K='#1c1115',gold='#ffbd27',white='#ffffff',teal='#6ff0ff',hot='#ff4038',I={},flags={};let c=null,T=0,F=0;const clamp=(a,l,h)=>min(h,max(l,a));
const SOFT={};const hex=col=>col.slice(0,7);
function init(){c.lineCap='round';c.lineJoin='round';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low'}
function push(x=0,y=0,a=0,s=1,k=s){c.save();c.translate(x,y);if(a)c.rotate(a);if(s!==1||k!==1)c.scale(s,k)}
function pop(){c.restore()}
function alpha(v){c.globalAlpha*=sat(v)}
function paint(f,b,w=2){if(f){c.fillStyle=f;c.fill()}if(b&&w>0){c.strokeStyle=b;c.lineWidth=w;c.stroke()}}
function box(x,y,w,h,f,b=null,l=2,r=0){if(!b&&!r){c.fillStyle=f;c.fillRect(x,y,w,h);return}c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,b,l)}
function dot(x,y,r,f,b=null,l=2,h=r){if(r<=0||h<=0)return;c.beginPath();c.ellipse(x,y,r,h,0,0,TAU);paint(f,b,l)}
function poly(p,f,b=null,l=2,close=true){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);if(close)c.closePath();paint(f,b,l)}
function pathL(p,b,l=2){poly(p,null,b,l,false)}
function line(x,y,u,v,b,l=2){pathL([x,y,u,v],b,l)}
function wire(x,y,u,v,s,b=K,l=2){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2,(y+v)/2+s,u,v);paint(null,b,l)}
function grad(x,y,w,h,...co){let g=c.createLinearGradient(x,y,x+w,y+h);co.forEach((col,i)=>g.addColorStop(i/(co.length-1),col));return g}
function clip(x,y,w,h){c.save();c.beginPath();c.rect(x,y,w,h);c.clip()}
function label(t,x,y,s,f='#fff',b=K,w=3,align='center',font='Lilita'){c.font=s+'px '+font;c.textAlign=align;c.textBaseline='middle';if(b&&w){c.strokeStyle=b;c.lineWidth=w;c.strokeText(t,x,y)}c.fillStyle=f;c.fillText(t,x,y)}
function stops(g,...a){for(const [k,col] of a)g.addColorStop(k,col);return g}
function tex(w,h,fn){const v=createCanvas(w,h);fn(v.getContext('2d'));return v}
function soft(col){return SOFT[col]??=tex(128,128,x=>{x.fillStyle=stops(x.createRadialGradient(64,64,0,64,64,64),[0,col],[.36,hex(col)+'7d'],[1,hex(col)+'00']);x.fillRect(0,0,128,128)})}
function adding(fn){const o=c.globalCompositeOperation,g=c.globalAlpha;c.globalCompositeOperation='lighter';fn();c.globalCompositeOperation=o;c.globalAlpha=g}
function glow(x,y,r,col='#ffc65a',a=1,h=r){if(a<=.004||r<=0||h<=0)return;const g=c.globalAlpha;c.globalAlpha=g*sat(a);c.drawImage(soft(col),x-r,y-h,r*2,h*2);c.globalAlpha=g}
function lite(x,y,r,col,a=1,h=r){if(a>.01)adding(()=>glow(x,y,r,col,a,h))}
function burst(x,y,q,dir,col='#ffae3a',n=9,v=320,sd=0,spread=1.9){
 if(q<0||q>.52)return
 const A=[],B=[],at=(i,t)=>{const a=dir+(rand(sd+i*3)-.5)*spread,s=v*(.3+rand(sd+i*7+1))*(1-exp(-5*t))/5;return[x+cos(a)*s,y+sin(a)*s+150*t*t]}
 for(let i=0;i<n;i++){if(q>.2+.32*rand(sd+i))continue;(i%2?A:B).push([...at(i,max(0,q-.035)),...at(i,q)])}
 const w=3.4*(1-q/.55)
 for(const [S,cw,cc] of [[A,w*1.5,col],[B,w*1.5,col],[A,w*.6,'#fffbe6'],[B,w*.6,'#fffbe6']]){if(!S.length)continue;c.beginPath();for(const [a,b,d,e] of S){c.moveTo(a,b);c.lineTo(d,e)}paint(null,cc,cw)}
 if(q<.12)lite(x,y,34,col,1-q/.12)
}
function shock(x,y,q,size,col=teal){
 if(q<0||q>.62)return
 const R=8+size*(1-exp(-5*q)),k=(1-q/.62)**1.6
 adding(()=>{push(x,y);alpha(.36*k);c.drawImage(halo,-R,-R,2*R,2*R);pop()});lite(x,y,R*.9,col,.34*k)
}
function ring(x,y,r,col,w=2,h=r){dot(x,y,r,null,col,w,h)}
const halo=tex(256,256,x=>{x.fillStyle=stops(x.createRadialGradient(128,128,0,128,128,128),[0,'#ffffff00'],[.66,'#ffffff00'],[.86,'#ffffff9a'],[.93,'#ffffff'],[1,'#ffffff00']);x.fillRect(0,0,256,256)})
const CLOUD=[0,1].map(dark=>[0,1,2,3].map(n=>tex(160,160,x=>{
 for(let i=0;i<34;i++){const a=rand(i*3+n*91+dark*7)*TAU,d=54*rand(i*5+n*37)**.62,r=13+24*rand(i*7+n*53)*(1-d/90),px=80+cos(a)*d,py=80+sin(a)*d*.86,l=sat(.5-(cos(a)*.35+sin(a)*.6)*d/54+(rand(i+n*11)-.5)*.35),v=dark?[mix(24,104,l),mix(22,94,l),mix(30,104,l)]:[mix(176,255,l),mix(168,250,l),mix(190,255,l)],col='rgba('+v.map(round).join()+','
  x.fillStyle=stops(x.createRadialGradient(px,py,0,px,py,r),[0,col+'.34)'],[.55,col+'.2)'],[1,col+'0)']);x.fillRect(px-r,py-r,2*r,2*r)}
})))
// ===================== Pictures: only fonts and flags, everything else is drawn by code =====================
const load=O.loadImage?(s=>O.loadImage(BASE+s)):(async s=>{const i=new Image();i.src=BASE+s;await i.decode();return i})
if(!O.noFonts)await Promise.all([['Lilita','f/lilita.woff2']].map(async([n,f])=>document.fonts.add(await new FontFace(n,`url(${BASE}${f})`).load())))
const NAME={us:'USA',vn:'VIETNAM',ca:'CANADA',se:'SWEDEN',jp:'JAPAN',pl:'POLAND',de:'GERMANY',gb:'UK',tr:'TÜRKIYE',it:'ITALY',kr:'KOREA',fr:'FRANCE',br:'BRAZIL',mx:'MEXICO',ph:'PHILIPPINES',au:'AUSTRALIA',in:'INDIA',eg:'EGYPT',th:'THAILAND',ng:'NIGERIA',sa:'SAUDI ARABIA',za:'SOUTH AFRICA',co:'COLOMBIA',ar:'ARGENTINA',id:'INDONESIA'}
const ALL=Object.keys(NAME)
await Promise.all(ALL.map(async n=>{const i=await load('fl/'+n+'.svg');flags[n]=tex(200,150,x=>x.drawImage(i,0,0,200,150))}))
c=createCanvas(8,8).getContext('2d')
const F1='Lilita'
// keyed values: [[t,v],...] eased between keys
const kv=(K0,t=T)=>{if(t<=K0[0][0])return K0[0][1];for(let i=1;i<K0.length;i++)if(t<K0[i][0]){const a=K0[i-1],b=K0[i],u=smooth((t-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,j)=>mix(v,b[1][j],u)):mix(a[1],b[1],u)}return K0.at(-1)[1]}
// the same but straight (no easing): for things that roll at a steady speed
const lin=(K0,t=T)=>{if(t<=K0[0][0])return K0[0][1];for(let i=1;i<K0.length;i++)if(t<K0[i][0]){const a=K0[i-1],b=K0[i];return mix(a[1],b[1],(t-a[0])/(b[0]-a[0]))}return K0.at(-1)[1]}
const pulse=(a,b,x,d,t=T)=>E(a,b,t)-E(x,d,t)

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


// ===================== Drawing basics =====================
function blob(p,f,b=null,w=2,k=.5){ // closed smooth outline through points
 const n=p.length/2,P=i=>[p[((i+n)%n)*2],p[((i+n)%n)*2+1]];c.beginPath();c.moveTo(...P(0))
 for(let i=0;i<n;i++){const a=P(i-1),q=P(i),r=P(i+1),z=P(i+2),h=k/3*1.15;c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}
 c.closePath();paint(f,b,w)
}
function curve(p,b,w=2,k=.5){const n=p.length/2,P=i=>{i=clamp(i,0,n-1);return[p[i*2],p[i*2+1]]};c.beginPath();c.moveTo(...P(0));for(let i=0;i<n-1;i++){const a=P(i-1),q=P(i),r=P(i+1),z=P(i+2),h=k/3*1.15;c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}paint(null,b,w)}
const radial=(x,y,r,...co)=>{const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r);co.forEach((q,i)=>g.addColorStop(i/(co.length-1),q));return g}
function spr(n,x,y,w,h=0,rot=0,a=1){if(a<=0)return;const v=I[n];push(x,y,rot);alpha(a);h=h||w/v.width*v.height;c.drawImage(v,-w/2,-h/2,w,h);pop()}
function puff(x,y,w,rot,a,dark=0){if(a<=.01||w<1)return;const g=c.globalAlpha;c.save();c.translate(x,y);c.rotate(rot*1.7+w*.004);c.globalAlpha=g*sat(a*1.45);c.drawImage(CLOUD[dark?1:0][abs(floor(rot*3))&3],-w*.72,-w*.72,w*1.44,w*1.44);c.restore()}
function snowcap(x0,x1,y,h=9,sd=0){ // a lying drift with a soft lower edge
 const n=max(2,round((x1-x0)/26)),p=[x0-4,y+2];for(let i=0;i<=n;i++)p.push(mix(x0,x1,i/n),y-h*(.55+.5*rand(sd+i))*(i===0||i===n?.45:1));p.push(x1+4,y+2)
 for(let i=n;i>=0;i--)p.push(mix(x0,x1,i/n),y+3+(i%2?5:1)*rand(sd+i*3)*h*.16)
 blob(p,vert(y-h,h+6,'#ffffff','#f1f8ff','#b9d6f5'),K,2.2,.6)
}
function icicles(x0,x1,y,l=16,sd=0){for(let x=x0,i=0;x<x1;x+=11+7*rand(sd+i),i++){const h=l*(.35+.75*rand(sd+i*5));poly([x-4,y,x+4,y,x+.5,y+h],vert(y,h,'#f4fcff','#9ad6ff'),'#4a7fb5',1.2)}}
// ===================== Countryball =====================
// mood: 0 calm, 1 scared, 2 angry, 3 happy, 4 freezing
let BALLTEX={}
function skin(n){return BALLTEX[n]??=(()=>{const v=createCanvas(120,120),o=c;c=v.getContext('2d');init();c.translate(60,60);c.scale(3,3)
 c.save();dot(0,0,19,'#eee');c.clip();c.drawImage(flags[n],-25.4,-19.2,50.8,38.4)
 dot(0,0,19,(()=>{const g=c.createRadialGradient(-7,-8,3,0,0,20.5);g.addColorStop(0,'#ffffff5c');g.addColorStop(.45,'#ffffff08');g.addColorStop(.78,'#150b3c26');g.addColorStop(1,'#150b3c8c');return g})())
 dot(-9,-6,4.6,'#ffffff4d',null,0,2.6);c.restore();dot(0,0,19,null,K,2.3);c=o;return v})()}
function eyes(mood,d,seed){
 const bl=(T+seed*.91)%3.4<.09
 if(mood===3){for(const x of [3,13.4]){c.beginPath();c.arc(x,1.6,3.8,PI*1.08,PI*1.92);paint(null,K,2.6)}return}
 if(bl){line(-.6,.6,6.6,1,K,2.2);line(10.6,1,16.4,.4,K,2.2);return}
 const s=mood===1?1.22:1,sh=mood===1?.5*sin(T*31+seed):0
 for(let j=0;j<2;j++){push(3.2+j*10.6+sh,.2,j?-.18:.18);dot(0,0,(j?4:4.9)*s,'#fff',K,1.9,6.2*s);pop()}
 if(mood===2){line(-3.6,-7.6,7.4,-3.2,K,3.4);line(9.6,-3.4,18,-6.6,K,3.4)}
 if(mood===1||mood===4){line(-2.6,-8,5.6,-10,K,1.8);line(10.6,-10,17,-7.6,K,1.8)}
}
// o: {run 0..1, mood, act, air, tilt, sq}
function ball(n,x,y,r,d=1,o={}){
 const sd=ALL.indexOf(n),run=o.run??0,step=T*15+sd*1.7,hop=abs(sin(step))*7*run+(o.air??0),br=sin(T*3.6+sd*2),mood=o.mood??0,shiver=mood===4?.8*sin(T*46+sd):0
 if(!o.ns&&!(o.air>30))dot(x,y+1,r*1.02*(1-min(.5,(o.air??0)/200)),'#0f0a2e66',null,0,r*.2)
 const sq=run*(.16*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.016*br+(o.sq??0),k=r/19
 push(x+shiver,y-r*(1-sq)-hop*k,run*.13*sin(step)*d+.025*br+(o.tilt??0),k*(1+sq),k*(1-sq))
 c.drawImage(skin(n),-20,-20,40,40);if(mood===4)dot(0,0,18.4,'#8fd8ff3d')
 c.save();c.scale(d,1);eyes(mood,d,sd);c.restore()
 if(mood===1){const q=(T*1.3+sd*.3)%1;dot(-d*14,-10+12*q,2.2*(1-q*.4),'#9fe8ff',K,1,3.1*(1-q*.4))}
 if(o.gear)gear(o.gear,d,run*.05*sin(step*2))
 pop()
}
// Working hats: they say what a ball is busy with
function gear(k,d,a=0){push(0,0,a-d*.04,d,1)
 if(k==='cone'){poly([-23,-9,0,-29,23,-9],grad(-20,-28,40,20,'#fff0c0','#e8c274','#b98a44'),K,2);dot(0,-9.4,23,'#e8c274',K,1.8,4.6);for(let i=-2;i<3;i++)line(i*8,-9.5,0,-28,'#8a5f2c88',1.1);curve([-13,-7,-14,6,-8,14],'#e8323c',1.6)}
 else if(k==='hard'){c.beginPath();c.arc(0,-9,16.6,PI,TAU);c.closePath();paint(grad(-14,-26,26,18,'#fff2a0','#ffc52e','#d98f12'),K,2.1);box(-19.5,-11,41,5,'#ffc52e',K,2,2.4);box(-3.4,-26.5,6.8,16,'#ffe27a',K,1.6,2);dot(9,-15,3.2,'#fffbe0',K,1.4)}
 else if(k==='chef'){blob([-13,-14,-17,-26,-8,-33,1,-36,10,-33,17,-25,13,-14],vert(-36,24,'#ffffff','#d9dfee'),K,2.1);box(-13,-17,26,7,'#ffffff',K,2,2)}
 else if(k==='medic'){box(-13,-21,26,11,'#ffffff',K,2,3);box(-2,-20,4,9,'#e8323c');box(-5,-17.4,10,4,'#e8323c')}
 else if(k==='band'){box(-19,-13,38,6,'#e8323c',K,1.8,2);poly([-18,-12,-30,-16,-28,-7],'#e8323c',K,1.8)}
 pop()}
// ===================== Hand tools and small things =====================
function lantern(x,y,s=1,on=1){push(x,y,.08*sin(T*2+x),s);line(0,-22,0,-17,K,2.4);poly([-8,-16,8,-16,5,-20,-5,-20],'#3f4a6a',K,1.8);box(-7,-16,14,17,on>.1?'#ffdf8a':'#46506e',K,2,2);line(0,-16,0,1,'#8a4a1e',1.6);box(-9,0,18,4,'#3f4a6a',K,1.8,1);pop();if(on>.1)lite(x,y-8*s,44*s,'#ffb347',.6*on)}
// What a ball holds in front of itself. (0,0) = ball centre, facing right.
function tool(a,q,sd=0){
 if(a==='hammer'){const s=abs(sin(T*7+sd));push(16,2,-1.1+1.35*s);box(-2,-20,4.4,24,'#a0622e',K,1.6,1);box(-8,-28,17,10,'#8b97b0',K,2,2);pop();if(s>.93)sparkle(31,13,.05+.2*rand(F+sd),5)}
 else if(a==='wrench'){push(15,2,.5*sin(T*5+sd)-.4);box(-2.4,-20,5,24,'#a9b6cc',K,1.8,2);dot(0,-22,6,'#a9b6cc',K,1.8);dot(0,-25,3,K);pop()}
 else if(a==='crate'){crate(0,-22+2*sin(T*9+sd),24)}
 else if(a==='plank'){push(4,-24,.06*sin(T*8+sd));box(-34,-5,68,8,'#c98a4e',K,2,1.5);line(-28,-1,26,-1,'#8a5228',1.4);pop()}
 else if(a==='pot'){push(20,6);poly([-11,-10,11,-10,9,8,-9,8],'#5d6a86',K,2);dot(0,-10,11,'#ff8a3a',K,1.8,3.4);pop();puff(24,-14-6*sin(T*3),16,1,.4)}
 else if(a==='barrel'){push(0,-16,T*3*(sd%2?1:-1));barrel(0,15,.62);pop()}
 else if(a==='rope'){for(let i=0;i<3;i++)dot(18,4-i*3,9,null,i?'#d9a55a':K,i?2.6:5,5)}
 else if(a==='scope'){push(8,-2,-.08+.1*sin(T*.9+sd));box(0,-4,17,8,'#8a5228',K,1.9,2);box(16,-5.4,15,11,'#c98a4e',K,1.9,2);box(29,-6.4,4,13,gold,K,1.6,1);pop()}
 else if(a==='drum'){push(20,8);box(-10,-9,20,17,'#c9242c',K,2,3);dot(0,-9,10,'#f4e6c8',K,1.8,3.2);const q=abs(sin(T*9+sd));line(-4,-14-9*q,12,-26-6*q,K,4);line(-4,-14-9*q,12,-26-6*q,'#e0b070',2);pop()}
 else if(a==='tea'){push(17,8);poly([-6,-7,6,-7,4,4,-4,4],'#f4f0e0',K,1.7);dot(0,-7,6,'#a9c46a',K,1.4,2);pop();puff(19,-8-5*sin(T*2),11,2,.35)}
 else if(a==='bat2'){0}
 else if(a==='log'){push(0,-24,.1*sin(T*7));box(-19,-6,38,12,'#8a5228',K,2,5);dot(19,0,5,'#e0b070',K,1.8,6);pop()}
 else if(a==='bucket'){push(20,6,.15*sin(T*6));poly([-9,-9,9,-9,6,9,-6,9],'#9fb2cc',K,2);dot(0,-9,9,'#7fd4ff',K,1.8,3);wire(-9,-9,9,-9,-16,K,1.8);pop()}
 else if(a==='rifle'||a==='shoot'){push(9,5,q||0);box(-12,-4,18,8,'#8a5228',K,2,3);box(4,-4.4,29,5.4,'#7d88a4',K,1.9,2);box(29,-6,5,9,'#ffce45',K,1.7,1);box(-1,-9,9,5,'#5d6a86',K,1.5,1);pop()}
 else if(a==='torch'||a==='candle'){line(18,12,26,-20,K,8);line(18,12,26,-20,'#a0622e',4.6);const f=1+.18*sin(T*21);blob([20,-20,18,-32*f,27,-46*f,35,-31*f,33,-20],'#ff7a3a',K,1.8);blob([23,-21,23,-30*f,27,-38*f,31,-29*f,30,-21],'#ffe27a');lite(27,-30,60,'#ff9a3a',.9)}
 else if(a==='lantern')lantern(21,8,1,q??1)
 else if(a==='shovel'){push(17,4,.5+.5*sin(T*5+sd));box(-2,-24,4,32,'#a0622e',K,1.5,1);poly([-8,8,8,8,6,22,0,26,-6,22],'#a9b6cc',K,1.9);pop()}
 else if(a==='ice'){box(-17,-46,34,26,grad(-17,-46,34,26,'#f2fdff','#9fdcf8','#4f9fdc'),K,2.2,4);poly([-12,-42,8,-42,-8,-28],'#ffffff88')}
 else if(a==='saw'){push(20,4,.12*sin(T*12));box(-6,-22,10,9,'#8a5228',K,1.8,2);poly([-3,-14,4,-14,12,22,2,24],'#c6d2e6',K,1.8);pop()}
 else if(a==='flag'){line(15,10,15,-34,K,4);line(15,10,15,-34,'#e8d8b0',1.8)}
 else if(a==='phone'){box(12,-6,9,15,'#c9243c',K,2,3);wire(16,9,22,26,8,K,1.6)}
 else if(a==='crank'){const u=T*6+sd;line(20,2,20+11*cos(u),2+11*sin(u),K,6);line(20,2,20+11*cos(u),2+11*sin(u),'#a9b6cc',3);dot(20+11*cos(u),2+11*sin(u),4,'#e8263a',K,1.7)}
 else if(a==='star'){star(0,-34,20,.1*sin(T*4))}
 else if(a==='bell'){push(18,-4,.5*sin(T*13+sd));bell(0,0,16);pop()}
 else if(a==='tray'){box(4,-3,30,4,'#a9b6cc',K,1.7,1);for(let i=0;i<3;i++)dot(10+i*9,-7,4,'#ff8a3a',K,1.4,3)}
}
function crate(x,y,s,co='#c98a4e'){push(x,y);box(-s/2,-s*.9,s,s*.9,vert(-s*.9,s*.9,co,'#8a5228'),K,max(1.5,s*.07),1.5);line(-s*.4,-s*.8,s*.4,-s*.1,'#5a331888',s*.09);box(-s/2,-s*.9,s,s*.17,'#e0a868',K,max(1.1,s*.045));box(-s/2,-s*.17,s,s*.17,'#a96d38',K,max(1.1,s*.045));pop()}
function sparkle(x,y,q,n=8,col='#ffd36a',r=1){if(q<0||q>.6)return;for(let i=0;i<n;i++){const a=i*TAU/n+rand(i)*2,d=(12+30*rand(i+3))*(1-exp(-6*q))*r;line(x+cos(a)*d*.6,y+sin(a)*d*.6+60*q*q,x+cos(a)*d,y+sin(a)*d+60*q*q,col,2.4*(1-q/.6)+.4)}}
function star(x,y,r,rot=0,on=1){push(x,y,rot);if(on>.05)lite(0,0,r*3.4,'#ffd24a',.75*on);const p=[],m=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.47:r;p.push(q*cos(a),q*sin(a))}poly(p,on>.05?radial(0,0,r,'#fff6c4','#ffd23a','#ff9d1c'):'#6a7596',K,max(1.6,r*.1));for(let i=0;i<5;i++)poly([0,0,p[i*4],p[i*4+1],p[i*4+2],p[i*4+3]],on>.05?'#fff6c488':'#94a0c044');pop()}
function bell(x,y,s,on=1){push(x,y,0,s/20);c.beginPath();c.moveTo(-12,10);c.quadraticCurveTo(-8,4,-8,-4);c.quadraticCurveTo(-8,-14,0,-15);c.quadraticCurveTo(8,-14,8,-4);c.quadraticCurveTo(8,4,12,10);c.closePath();paint(hor(-12,24,'#ffe58a','#ffc22e','#b9720e'),K,2.4);dot(0,13,3.6,'#b9720e',K,2);box(-13,8,26,4,'#ffd24a',K,2,2);dot(0,-17,3,'#ffd24a',K,1.8);pop()}


// ===================== The road: sky, far city, side props, asphalt =====================
// Every place of the film is a stretch of one long road out of the zombie city. The camera looks from the side;
// world y = 0 is the road surface, up is negative. cam = where the middle of the screen looks, z = zoom.
let cam={x:0,y:-260,z:1}
const W2S=(x,y)=>[960+(x-cam.x)*cam.z,540+(y-cam.y)*cam.z]
const PAL={
 dusk:{sky:['#241a46','#6e3168','#d8604a','#ffc27a'],sun:[1380,520,'#ffd9a0'],far:['#3b2552','#2a1a40'],win:'#ffcf6a',mid:'#24162f',road:['#3a3442','#221e2a'],stripe:'#f2dc8a',curb:'#8d8494',haze:'#ff9a6a'},
 grey:{sky:['#1d2f3b','#3f6470','#93b0a8','#d9d3ae'],sun:[420,300,'#fff3c8'],far:['#2d4852','#203640'],win:'#ffe39a',mid:'#1a2a30',road:['#6e6455','#463e34'],stripe:'#e0d39a',curb:'#9a9080',haze:'#c9dccc'},
 junk:{sky:['#150b26','#4a1a45','#b23a38','#f0923e'],sun:[1500,470,'#ffb86a'],far:['#381634','#230d24'],win:'#ff9a4a',mid:'#1c0c20',road:['#4c3b2f','#2b211b'],stripe:'#c8965a',curb:'#6e5648',haze:'#ff7a4a'}}
function sky(P){
 box(0,0,1920,1080,vert(0,1080,...P.sky));const [sx,sy,sc]=P.sun;
 lite(sx,sy,420,sc,.5);dot(sx,sy,64,sc);dot(sx,sy,64,null,'#ffffff55',3)
 // flat painted cloud bands with a darker belly, drifting slowly
 for(let i=0;i<7;i++){const w=380+260*rand(i*7),x=((i*443-T*(8+6*rand(i))-cam.x*.03)%2500+2500)%2500-300,y=120+300*rand(i*3+1),h=38+30*rand(i*5)
  push(x,y);blob([0,0,w*.18,-h*.9,w*.42,-h*1.3,w*.66,-h,w*.86,-h*.7,w,0],P.sky[2]+'cc',null,0,.6);blob([w*.05,0,w*.3,-h*.35,w*.62,-h*.5,w*.95,0],P.sky[1]+'aa',null,0,.6);pop()}
}
// far city: blocky towers, a few lit windows, tiled by the camera
function farCity(P){
 const k=.12,o=-cam.x*k*cam.z,base=540+(0-cam.y)*cam.z*.55+40
 for(let L=0;L<2;L++){const kk=L?1.6:1;for(let i=-2;i<16;i++){const sd=i*13+L*101,w=(90+120*rand(sd))*kk,h=(140+300*rand(sd+1))*kk*(L?.8:1),x=((i*170*kk+o*(L?1.7:1))%(2720*kk)+2720*kk)%(2720*kk)-300
  const col=P.far[L];box(x,base-h,w,h+400,col);if(rand(sd+4)<.4)box(x+w*.3,base-h-30*kk,w*.12,30*kk,col);if(rand(sd+5)<.3){line(x+w*.7,base-h,x+w*.7,base-h-60*kk,col,4*kk);}
  for(let r=0;r<h/26-1;r++)for(let q=0;q<w/22-1;q++)if(rand(sd*7+r*31+q)<.08)box(x+8+q*22,base-h+14+r*26,9*kk,12*kk,P.win+(L?'':'99'))}}
 box(0,base-10,1920,600,vert(base-10,200,P.haze+'33',P.haze+'00'))
}
// the road itself, drawn in world space
function road(P,kind){
 const x0=cam.x-960/cam.z-200,x1=cam.x+960/cam.z+200,y1=cam.y+540/cam.z+60
 box(x0,-8,x1-x0,y1+8,vert(-8,y1,...P.road));box(x0,-14,x1-x0,14,P.curb,K,3)
 if(kind==='lot'){for(let x=floor(x0/300)*300;x<x1;x+=300){poly([x,6,x+14,6,x-50,y1,x-64,y1],P.stripe+'cc')}}
 if(kind==='gravel'){for(let i=floor(x0/40);i<x1/40;i++){const x=i*40+30*rand(i),y=14+200*rand(i+9);dot(x,y,3+4*rand(i*3),'#00000033',null,0,2+2*rand(i));dot(x-1,y-1,2+3*rand(i*3),'#ffffff18')}for(let x=floor(x0/520)*520;x<x1;x+=520)box(x,40,260,10,'#00000022',null,0,5)}
 if(kind==='mud'){for(let i=floor(x0/210);i<x1/210;i++){const x=i*210+120*rand(i),y=30+150*rand(i+5),w=70+110*rand(i*2);dot(x,y,w,'#1a120e88',null,0,12+10*rand(i));dot(x-w*.2,y-3,w*.5,'#ff9a5a22',null,0,4)}}
}
function lamppost(x,on=1){push(x,0);box(-6,-420,12,420,'#3a3346',K,3,3);box(-10,-20,20,20,'#2a2434',K,3);poly([0,-420,70,-430,70,-418,0,-408],'#3a3346',K,3);box(52,-430,44,14,'#2a2434',K,3,4);if(on)lite(74,-410,120,'#ffd37a',.55*on);pop()}
// a fictional supermarket front: MEGA MART, a dead sign, automatic doors, a trolley rack
function martFront(x0,w,doorOpen){
 push(x0,0);const h=520;box(0,-h,w,h,vert(-h,h,'#c9b89a','#9a8a70'),K,5);box(-20,-h-20,w+40,40,'#7a2a2a',K,5);for(let i=0;i<w;i+=60)box(i,-h+40,30,36,'#00000018')
 // sign: one letter dead
 const L='MEGA MART';c.font='110px '+F1;for(let i=0;i<L.length;i++){const on=i!==2||(F%40<3);label(L[i],w/2-300+i*75,-h+115,110,on?'#ffe07a':'#6a5a3a',K,10,'center',F1);if(on&&i!==2)lite(w/2-300+i*75,-h+115,70,'#ffcf5a',.12)}
 // windows with posters and a broken pane
 for(const [a,b] of [[40,w/2-180],[w/2+180,w-40]]){box(a,-330,b-a,260,vert(-330,260,'#2a3a4a','#121a24'),K,5);for(let q=a+20;q<b-60;q+=120){box(q,-300,80,100,'#e8d8b0',K,3);box(q+10,-290,60,40,'#d8503a');box(q+10,-240,60,8,'#3a2a2a');box(q+10,-226,40,8,'#3a2a2a')}crk([a+60,-330,a+90,-280,a+70,-230,a+110,-190],8,'#e8f4ff88')}
 // doors
 const d=doorOpen;box(w/2-170,-330,340,330,'#0c1016',K,6);box(w/2-165,-325,160-150*d,320,'#5a7a8a88',K,3);box(w/2+5+150*d,-325,160-150*d,320,'#5a7a8a88',K,3);box(w/2-190,-350,380,26,'#3a3a44',K,4);lite(w/2,-200,140,'#8aff9a',.15*d)
 pop()
}
function rack(x,n=4){push(x,0);push();alpha(.75);for(let i=1;i<n;i++)trolley(i*-30,0,.92,{ghost:1,plain:1});pop();box(-120,-130,180,10,'#8a2a2a',K,3,3);line(-110,-120,-110,0,K,6);line(50,-120,50,0,K,6);pop()}
// chain-link fence with barbed top
function fence(x0,x1,h=260){push(0,0);for(let x=floor(x0/180)*180;x<x1;x+=180){box(x-5,-h-20,10,h+20,'#6a7078',K,3)}
 c.save();c.beginPath();c.rect(x0,-h,x1-x0,h);c.clip();c.strokeStyle='#8a929a66';c.lineWidth=2;c.beginPath();for(let x=floor(x0/22)*22-400;x<x1+400;x+=22){c.moveTo(x,-h);c.lineTo(x+h,0);c.moveTo(x,-h);c.lineTo(x-h,0)}c.stroke();c.restore()
 line(x0,-h,x1,-h,K,5);line(x0,-h,x1,-h,'#8a929a',2.5);for(let x=floor(x0/30)*30;x<x1;x+=30)wire(x,-h-16,x+30,-h-16,8,'#9aa0a8',1.8);pop()}
// a crushed car stack for the tow lot and the junkyard
function wreck(x,y,w,h,col,rot=0,sd=0){push(x,y,rot);cel([ -w/2,0,-w/2,-h*.55,-w*.32,-h*.6,-w*.18,-h,w*.22,-h,w*.36,-h*.6,w/2,-h*.5,w/2,0],[col[0],col[1],col[2]],{r:10,ink:4,sh:10,hi:5})
 if(!INKP){box(-w*.14,-h*.92,w*.32,h*.3,'#2a3a48',K,3,3);dot(-w*.3,0,h*.24,'#1a1a1e',K,4);dot(w*.3,0,h*.24,'#1a1a1e',K,4);crk([-w*.4,-h*.5,-w*.25,-h*.3,-w*.3,-h*.1],5,'#00000055')}pop()}
function junkHill(x,w,h,sd,P){ // a hill of cars in silhouette, with a few lit edges
 const p=[x-w/2,0];for(let i=0;i<=10;i++){const u=i/10;p.push(x-w/2+w*u,-h*sin(PI*u)*(.75+.35*rand(sd+i)))}p.push(x+w/2,0);poly(p,P.mid,K,4)
 for(let i=0;i<9;i++){const u=.1+.8*rand(sd+i*3),yy=-h*sin(PI*u)*.7*rand(sd+i);box(x-w/2+w*u-40,yy-30,80,30,['#4a2a3a','#3a2a44','#5a3a30'][i%3],K,3,6)}}

// ===================== Zombies: shoppers, store staff, couriers, tow-lot workers, junk pickers =====================
// A zombie walks along keys xs=[[t,x],..]. It falls only when fall={t,by,vx,vy} is reached, and "by" must name a thing
// that the film really draws touching it at that moment (checked by cause.js). After the fall it stays lying on the road.
const ZK={vest:['#d8342c','#8a1a1a'],shopper:['#7a4aa8','#4a2a6a'],courier:['#3a6ac8','#1f3a78'],tow:['#ff8a1e','#b0540a'],junk:['#6a5a44','#3e3428']}
function zombieBody(d,o){
 const ph=o.ph||0,[c1,c2]=ZK[o.kind||'vest'],sk=o.skin||['#a9d67a','#7fae52','#4f7a30'],arm=o.arms??1
 const s1=sin(ph),s2=sin(ph+PI),lift=a=>max(0,cos(a))*7
 // back arm and leg first, darker
 line(-2,-34,-2+11*s2,-lift(ph+PI),K,12);line(-2,-34,-2+11*s2,-lift(ph+PI),'#3a3a4e',7)
 line(4,-58,26+4*sin(ph*.5),-48-10*arm+3*s1,K,11);line(4,-58,26+4*sin(ph*.5),-48-10*arm+3*s1,sk[2],6)
 // front leg
 line(2,-34,2+11*s1,-lift(ph),K,12);line(2,-34,2+11*s1,-lift(ph),'#4a4a62',7);dot(2+11*s1+3,-lift(ph)-1,7,'#2a2230',K,2.6,4)
 // torso
 cel([-14,-66,12,-68,15,-32,-13,-30],[c1,c1,c2],{r:7,ink:3,sh:7,hi:0})
 if(o.kind==='vest'){box(-3,-60,10,8,'#fff',K,1.6,2);line(-1,-57,5,-57,'#d8342c',1.6)}
 if(o.kind==='tow'){box(-14,-50,29,5,'#e8f0f8',null,0,0);box(-14,-40,29,5,'#e8f0f8')}
 if(o.kind==='junk'){box(-8,-62,4,30,'#3e3428');box(6,-62,4,30,'#3e3428');dot(-2,-44,4,'#c89a5a',K,1.4)}
 // head
 push(5+(o.lean||0)*4,-80);cel([-15,-6,-12,-16,0,-19,13,-14,16,-2,12,12,-6,14,-15,6],sk,{sm:.9,ink:3,sh:6,hi:3})
 if(!INKP){dot(6,-4,5.4,'#fff',K,1.6);dot(-3,-3,4.2,'#fff',K,1.6);dot(7+sin(T*3+ph)*.8,-3.6,1.5,K);dot(-2,-2.8,1.3,K)
  poly([2,6,14,5,12,10,4,11],'#3a1a22',K,1.6);line(5,6,5,8,'#fff',1.6);line(9,5.6,9,7.6,'#fff',1.6)
  if(o.kind==='courier'){poly([-14,-10,14,-14,22,-9,-14,-4],c1,K,2.4)}
  if(o.kind==='shopper'){curve([-14,-6,-16,6,-10,14],c2,5)}}
 pop()
 // front arm reaching
 line(4,-57,30+3*sin(ph*.5+1),-52-12*arm-2*s1,K,12);line(4,-57,30+3*sin(ph*.5+1),-52-12*arm-2*s1,sk[1],7);dot(31+3*sin(ph*.5+1),-52-12*arm-2*s1,5,sk[1],K,2.4)
 if(o.kind==='shopper'){push(-12,-30+2*s1);poly([-9,-14,9,-14,8,8,-8,8],'#f2e8d0',K,2);wire(-6,-14,6,-14,-10,K,1.8);pop()}
}
// z: {kind,xs,d?,t0,fall:{t,by,vx,vy,spin}} ; returns nothing, draws at time t
function zState(z,t){
 if(t<(z.t0??-99))return null
 const f=z.fall;const R0=q=>z.rel?z.rel(q):0;if(!f||t<f.t){const x=lin(z.xs,t)+R0(t),x2=lin(z.xs,t+.05)+R0(t+.05),v=(x2-x)/.05-(z.rel?(R0(t+.05)-R0(t))/.05:0);const d=z.d??(abs(v)>1?Math.sign(v):-1);return{x,y:z.y??0,d,ph:(z.ph0||0)+(z.walk??1)*(abs(v)>3?x*.055*d:T*1.6),rot:z.lean?kv(z.lean,t):0,st:'walk'}}
 const x0=lin(z.xs,f.t)+R0(f.t),q=t-f.t,g=1500,vy=f.vy??-420,vx=f.vx??160,h0=-(z.y??0),tl=max(.05,(-vy+sqrt(vy*vy+2*g*h0))/g)
 if(q<tl){return{x:x0+vx*q,y:min(0,(z.y??0)+vy*q+g*q*q/2),d:z.d??-1,ph:0,rot:(f.spin??-7)*q,st:'fly'}}
 const s=q-tl,xs=x0+vx*tl+vx*.25*(1-exp(-s*5))/1.25;return{x:xs,y:0,d:z.d??-1,ph:0,rot:(Math.sign(f.spin??-1)<0?-1:1)*PI/2*.98,st:'lie',s}
}
function drawZombie(z,t){const s=zState(z,t);if(!s)return;const {x,y,d}=s
 if(s.st!=='fly')dot(x,y+2,26,'#0a061466',null,0,6)
 if(s.st==='lie'){push(x,y-14,0,d,1);push(0,0,-PI/2*.98*(s.rot<0?1:-1));push(36,0);figure(2,()=>zombieBody(1,{kind:z.kind,ph:0,arms:.2}));pop();pop();pop();return}
 push(x,y,s.rot||0,d,1);if(s.st==='fly'){push(0,-40);c.rotate(0);c.translate(0,40)}
 figure(2,()=>zombieBody(1,{kind:z.kind,ph:s.ph,arms:z.arms??1,lean:0}));if(s.st==='fly'){pop();const q=t-z.fall.t;if(q<.35)for(let i=0;i<3;i++)dot(-30-i*16,-40+rand(i+z.id)*30,3,'#fff',null,0)}pop()}
const zDown=(Z,t)=>Z.filter(z=>z.fall&&t>=z.fall.t).length

// ===================== The tank: a shopping trolley that grows =====================
// Origin = middle of the tracks on the road, facing right. Nothing here is a real weapon: a leaf blower, a plough of
// snow shovels, pool floats, tyres, pallets and duct tape. ROLL = how far the tracks have turned (drives the belt).
let ROLL=0
const CHROME=['#eef3fa','#b9c4d4','#6e7a8e']
function wireL(x,y,u,v,w=3){line(x,y,u,v,K,w+3);line(x,y,u,v,'#c4ceda',w);line(x,y-w*.3,u,v-w*.3,'#ffffff88',w*.35)}
// o: {ghost: parked in the rack, locked: chain still on, coin: 0..1 going in, box: cardboard shield 0..1, spin}
function trolley(x,y,s=1,o={}){
 push(x,y,o.tilt||0,s);if(o.hero){line(-88,-132,-92,-196,K,4);line(-88,-132,-92,-196,'#e8d8b0',2);push(-92,-196,.04*sin(T*5));c.drawImage(flags.jp,0,0,34,24);box(0,0,34,24,null,K,2);pop()}const sp=o.spin??ROLL
 // casters
 for(const wx of [-52,48]){wireL(wx,-26,wx+3,-14,3);dot(wx+3,-11,11,'#2a2630',K,3);dot(wx+3,-11,4,'#8a94a8',K,1.6);line(wx+3,-11,wx+3+8*cos(sp*.09),-11+8*sin(sp*.09),'#5a5468',2)}
 wireL(-66,-28,62,-28,4);wireL(-60,-28,-58,-52,3);wireL(54,-28,52,-52,3)
 // basket: the side grid, then its rim
 const B=[-72,-116,74,-108,54,-52,-58,-52]
 if(!o.ghost){poly(B,'#c4ceda22')}
 c.save();poly(B,null);c.clip();for(let gx=-80;gx<80;gx+=11)line(gx,-120,gx-6,-48,'#8692a6',1.6);for(let gy=-112;gy<-50;gy+=12)line(-80,gy,80,gy+3,'#8692a6',1.6);c.restore()
 pathL([-72,-116,74,-108,54,-52,-58,-52,-72,-116],K,5);pathL([-72,-116,74,-108,54,-52,-58,-52,-72,-116],'#c4ceda',2.4)
 // handle with the red grip and the coin lock
 wireL(-72,-116,-88,-132,3.4);box(-100,-142,24,14,'#d8342c',K,2.6,5);box(-98,-140,20,4,'#ff8a7a')
 if(!o.plain){push(-84,-122);cel([-11,-9,11,-9,11,9,-11,9],['#ffd45a','#f2b21e','#b0720e'],{r:3,ink:2.4,sh:4,hi:2});if(!INKP){box(-6,-3,12,3,K)}pop()}
 if(o.locked){const k=o.locked;wire(-84,-113,-84-40,-113+10,18*k,'#9aa4b4',3);for(let i=0;i<5;i++)ring(-84-i*9,-110+i*3+6*k*sin(i),4,'#9aa4b4',2)}
 if(o.coin!==undefined&&o.coin<1){const u=o.coin;push(-84,-140+22*u,0,1,1-u*.6);dot(0,0,8,'#ffd84a',K,2.2,8);dot(0,0,4.6,null,'#c8901a',1.6);pop();if(u<.2)lite(-84,-140,30,'#fff2a0',.6)}
 if(o.box){const k=o.box;push(58,-52,0,1,k);cel([-6,0,-10,-86,52,-92,58,0],['#e8b878','#c8904e','#8a5a2a'],{r:4,ink:3,sh:10,hi:4});if(!INKP){box(-4,-60,58,9,'#d8c8a0aa');box(20,-92,9,92,'#d8c8a0aa');poly([12,-30,22,-42,32,-30],'#5a3a1a');box(19,-30,6,10,'#5a3a1a')}pop()}
 pop()}
// a countryball with a job. d: facing, a: tool name from cast.js
function crew(n,x,y,d=1,a=null,o={}){push(x,y);ball(n,0,0,o.r??20,d,o);if(a){push(0,-(o.r??20),0,d*(o.r??20)/19,(o.r??20)/19);tool(a,o.q,ALL.indexOf(n));pop()}pop()}
// ---------- parts of the grown tank ----------
function belt(x0,x1,h,r,cols=['#2a2630','#16131c']){ // a treadmill belt turned into tank tracks
 const w=x1-x0;box(x0,-h,w,h,vert(-h,h,...cols),K,5,r)
 c.save();c.beginPath();c.roundRect(x0,-h,w,h,r);c.clip();const off=(-ROLL%26+26)%26
 for(let x=x0-26+off;x<x1+26;x+=26){line(x,-h,x-6,-h+10,'#4a4656',5);line(x,0,x+6,-10,'#4a4656',5)}c.restore()
 const n=max(3,round(w/95));for(let i=0;i<n;i++){const wx=mix(x0+r*.9,x1-r*.9,i/(n-1)),rr=h*.33;dot(wx,-h/2,rr,'#4a4656',K,3);dot(wx,-h/2,rr*.45,'#a8b0c0',K,2);const a=ROLL/rr;line(wx,-h/2,wx+rr*.8*cos(a),-h/2+rr*.8*sin(a),'#2a2630',3)}}
function room(x,y,w,h,lamp='#ffd47a',fn){ // a cut-open room: warm inside, one lamp, things and people in it
 box(x,y,w,h,vert(y,h,'#4a3040','#22161e'),null);if(lamp){lite(x+w/2,y+14,w*.7,lamp,.38);dot(x+w/2,y+9,5,lamp,K,1.6)}
 box(x,y+h-10,w,10,'#3a2a2a');c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn?.();c.restore();box(x,y,w,h,null,K,5)}
function shovels(x,y,n,h){for(let i=0;i<n;i++){const u=i/(n-1);push(x+8*sin(u*PI),y-h*u,-.25+.1*u);poly([-6,-18,20,-24,28,16,-2,20],'#aab6c8',K,3);line(8,-2,-24,-6,'#a0622e',6);line(8,-2,-24,-6,K,1.2);pop()}}
function tyre(x,y,r,rot=0){dot(x,y,r,'#22202a',K,3.4);dot(x,y,r*.58,'#3a3644',K,2.4);dot(x,y,r*.38,'#b8c0cc',K,2);for(let i=0;i<5;i++){const a=rot+i*TAU/5;line(x+r*.62*cos(a),y+r*.62*sin(a),x+r*.92*cos(a),y+r*.92*sin(a),'#4a4656',2.6)}}
function tape(x,y,w,rot=0){push(x,y,rot);box(-w/2,-7,w,14,'#b8bcc4',K,2);for(let i=-w/2+4;i<w/2;i+=9)line(i,-6,i+3,6,'#9aa0aa',1);pop()}
function poolFloat(x,y,w,col='#ff7a3a',duck=0){push(x,y);box(-w/2,-17,w,34,vert(-17,34,'#ffb07a',col,'#c0481a'),K,3.4,17);for(let i=-w/2+22;i<w/2-10;i+=40)box(i,-17,12,34,'#fff4e0aa');box(-w/2+10,-13,w-20,6,'#ffffff66',null,0,3);if(duck){push(w/2+6,-14);dot(0,-10,13,'#ffd83a',K,2.6);poly([10,-12,24,-8,10,-4],'#ff8a1e',K,2);dot(3,-14,2.2,K);pop()}pop()}
function caravan(x,y,o={}){ // the back room, pulled on a towbar. o.who: balls in the windows, o.mood
 push(x,y,o.tilt||0);const w=300,h=170
 tyre(0,-26,26,-ROLL/26)
 cel([-w/2,-40,-w/2,-h+30,-w/2+40,-h,w/2-30,-h,w/2,-h+40,w/2,-40],['#fff2d6','#ecdcb6','#b8a07a'],{r:22,ink:5,sh:14,hi:6})
 if(!INKP){box(-w/2+6,-96,w-12,22,'#2aa8a0');box(-w/2+6,-74,w-12,6,'#ffd45a');(o.who||[]).forEach((n,i)=>{const wx=-w/2+60+i*62;dot(wx,-128,24,'#2a3a48',K,4);c.save();c.beginPath();c.arc(wx,-128,22,0,TAU);c.clip();ball(n,wx,-106,17,-1,{mood:o.mood??0,ns:1});c.restore();dot(wx,-128,24,null,'#ffffff55',2)});box(w/2-52,-140,34,96,'#c8b48c',K,3,6);dot(w/2-24,-92,3,K)}
 // towbar with the ring that can be hooked
 if(o.bar!==0){poly([w/2,-58,w/2+70,-50,w/2,-42],'#5a5a66',K,3);ring(w/2+76,-50,8,K,6);ring(w/2+76,-50,8,'#b8c0cc',3)}
 pop()}
// The L8 tank (mid-season look). k: how much of the caravan is still attached (1 yes, 0 gone)
function tankMid(x,y,o={}){
 push(x,y,o.tilt||0)
 // snorkel (drainpipe) behind everything
 box(-176,-400,26,230,vert(-400,230,'#9aa6b6','#5a6678'),K,4,6);box(-186,-420,64,28,'#9aa6b6',K,4,10);puff(-150,-420-20*(T*2%1),26+20*(T*2%1),T,.5*(1-(T*2%1)),1)
 // tracks
 belt(-250,250,82,40)
 box(-238,-98,476,24,vert(-98,24,'#c0c6cc','#80868c'),K,4,8);for(let i=-220;i<230;i+=60)dot(i,-86,4,'#5a6068',K,1.4)
 // hull: the old ride-on mower, armoured with cardboard and a stop-sign plate
 cel([-236,-98,-236,-170,-200,-196,150,-196,212,-160,232,-98],['#7ad06a','#4aa84a','#2a6a30'],{r:18,ink:5,sh:16,hi:7})
 if(!INKP){
  room(-204,-186,150,84,'#ffb86a',()=>{box(-190,-150,60,44,'#5a5a66',K,3,6);dot(-160,-128,12,'#ff8a3a',K,2);crew('ca',-100,-104,-1,'shovel');})
  room(56,-186,140,84,'#bfe8ff',()=>{crew('us',110,-104,1,'crank');box(150,-160,30,26,'#2a3a48',K,3,4);box(154,-156,22,10,'#6affb0')})
  tape(-30,-190,70,-.1);tape(20,-176,50,.3);push(-20,-140);cel([-26,-20,26,-20,30,22,-30,22],['#e8b878','#c8904e','#8a5a2a'],{r:3,ink:3,sh:6,hi:3});pop()
  push(214,-140);const p=[];for(let i=0;i<8;i++){const a=PI/8+i*PI/4;p.push(30*cos(a),30*sin(a))}poly(p,'#d8342c',K,3.4);poly(p.map(v=>v*.84),null,'#fff',2.4);label('STOP',0,1,17,'#fff',null,0,'center',F1);pop()}
 // plough of snow shovels
 shovels(262,-14,5,150);line(232,-60,262,-40,K,8);line(232,-60,262,-40,'#6a7078',4);line(232,-140,262,-118,K,8);line(232,-140,262,-118,'#6a7078',4)
 // treadmill console: the driver's handlebars
 line(200,-196,236,-262,K,9);line(200,-196,236,-262,'#5a6068',5);box(212,-290,60,30,'#2a2e36',K,3,6);box(218,-284,48,14,'#3affa0');label('12.0',242,-277,14,'#0a3a20',null,0,'center',F1)
 // pool floats strapped to the sides
 poolFloat(-120,-122,130,'#ff7a3a',1);poolFloat(40,-122,110,'#3ac8ff')
 // deck 2: the kitchen
 cel([-170,-196,-170,-300,96,-300,110,-196],['#f0c890','#d8a868','#9a6a3a'],{r:8,ink:5,sh:12,hi:5})
 if(!INKP){room(-150,-286,150,80,'#ffb04a',()=>{box(-140,-250,50,44,'#8a4a3a',K,3,8);dot(-115,-232,12,'#ff7a2a',K,2);crew('it',-50,-206,-1,'pot')});box(20,-280,60,40,'#2a3a48',K,3,6);box(24,-276,52,32,'#5a8aa8')
  box(-90,-344,22,50,'#5a5a66',K,3,3);puff(-79,-360-24*((T*1.3)%1),22+24*((T*1.3)%1),T*.7,.55*(1-((T*1.3)%1)),1)}
 // turret: a wheelie-bin lid with the leaf blower
 push(40,-300);c.beginPath();c.ellipse(0,0,70,44,0,PI,TAU);c.closePath();paint(vert(-44,44,'#5a9a5a','#2a5a30'),K,5);box(-76,-6,152,12,'#2a5a30',K,4,5)
 const bl=o.blow??0;push(30,-24,-.08-.06*bl);box(0,-14,120,28,vert(-14,28,'#ffb04a','#e06a1a'),K,4,12);box(112,-20,26,40,'#e06a1a',K,4,8);box(-34,-20,40,40,'#ffd45a',K,4,10);pop();crew('gb',-30,-38,1,null,{r:17});pop()
 // lookout: the very first trolley, still on top
 trolley(-110,-300,.82,{spin:0,hero:1});crew('jp',-112,-356,1,'scope',{r:17})
 // rear hitch
 line(-250,-50,-300,-50,K,10);line(-250,-50,-300,-50,'#8a929a',6)
 pop()}
// The MAX tank: tyres instead of steel, pallets, solar wings, forklift arms, a scissor lift with the trolley on top
function tankMax(x,y,o={}){
 push(x,y,o.tilt||0);const lift=o.lift??0
 // solar wings behind
 for(const s of [-1,1]){push(-60,-430,s*-.42);line(0,0,s*40,-10,K,12);poly([s*30,-30,s*340,-70,s*330,20,s*30,30],'#1a3a6a',K,5);for(let i=1;i<6;i++)line(s*(30+i*52),-34-i*7,s*(30+i*52),28-i*1.5,'#6a9ad8',2.4);poly([s*40,-24,s*200,-46,s*196,-30,s*40,-12],'#ffffff22');pop()}
 // tracks: two belts, big
 belt(-400,-20,120,56);belt(20,400,120,56)
 box(-410,-140,820,26,vert(-140,26,'#c0c6cc','#80868c'),K,4,8)
 // hull of tyres and pallets
 cel([-400,-140,-400,-330,-350,-420,330,-420,400,-330,410,-140],['#aabb6a','#7a8a44','#44502a'],{r:26,ink:6,sh:18,hi:8})
 if(!INKP){
  for(let i=0;i<9;i++)tyre(-360+i*90,-160,26,i)
  room(-370,-400,160,110,'#ffb86a',()=>{for(let i=0;i<2;i++){const bx=-340+i*70;dot(bx,-306,16,null,'#8a94a8',4);crew(['ng','sa'][i],bx,-300,1,null,{r:17,run:1})}})
  room(-200,-400,150,110,'#ff9a9a',()=>{box(-190,-340,70,20,'#fff',K,3,4);crew('in',-90,-300,-1,'bucket',{r:17});box(-150,-390,20,20,'#fff');box(-144,-388,8,16,'#d8342c');box(-148,-384,16,8,'#d8342c')})
  room(-40,-400,150,110,'#ffb04a',()=>{box(-30,-350,50,44,'#8a4a3a',K,3,8);dot(-5,-330,12,'#ff7a2a',K,2);crew('it',60,-300,-1,'pot',{r:17})})
  room(120,-400,150,110,'#bfe8ff',()=>{crew('us',200,-300,1,'crank',{r:17});box(236,-370,26,30,'#2a3a48',K,3,4);box(240,-366,18,12,'#6affb0')})
  for(let i=0;i<5;i++)box(280,-300+i*28,110,20,'#c8904e',K,3,3)
  tape(-395,-250,90,1.2);tape(-395,-250,90,-1.2)
  // the broken hitch: the caravan never came back
  line(-400,-150,-440,-150,K,10);line(-400,-150,-440,-150,'#8a929a',6);for(let i=0;i<4;i++)ring(-448-i*10,-142+i*6,5,'#9aa4b4',2.4)}
 // forklift mast at the front: the forks hold the very first trolley, with Japan in it
 box(424,-780,14,640,'#ffc23a',K,4,3);box(452,-780,14,640,'#ffc23a',K,4,3);for(let yy=-760;yy<-160;yy+=60)line(430,yy,460,yy+30,'#b07a1a',3)
 const fy=-230-lift*470;line(440,fy,560,fy,K,12);line(440,fy,560,fy,'#8a929a',6);box(436,fy-40,34,48,'#ffc23a',K,4,4)
 trolley(500,fy-4,1,{spin:0,coin:o.coin,hero:1});crew('jp',478,fy-66,1,null,{r:19,mood:o.jpm??0})
 if(!o.crushed)cel([560,-360,600,-366,606,-170,560,-164],['#5aa8e0','#2a78b8','#1a4a78'],{r:12,ink:5,sh:10,hi:5});else{push(620,-14,1.35);cel([-30,-30,40,-44,46,6,-24,14],['#5aa8e0','#2a78b8','#1a4a78'],{r:8,ink:5});pop()}
 shovels(430,-20,6,170)
 // turret with the leaf blower, and flags on the antennas
 push(60,-420);c.beginPath();c.ellipse(0,0,90,54,0,PI,TAU);c.closePath();paint(vert(-54,54,'#5a9a5a','#2a5a30'),K,5);push(40,-28,-.1);box(0,-16,150,32,vert(-16,32,'#ffb04a','#e06a1a'),K,4,12);box(140,-24,30,48,'#e06a1a',K,4,8);pop();crew('gb',-20,-46,1,null,{r:17});pop()
 ;(o.flags||[]).forEach((n,i)=>{const fx=-380+i*33,fy=-420-(i%3)*12;line(fx,-400,fx,fy-70,K,4);line(fx,-400,fx,fy-70,'#c8ccd4',2);push(fx+1,fy-70,.04*sin(T*4+i));c.drawImage(flags[n],0,0,30,21);box(0,0,30,21,null,K,2);pop()})
 pop()}

// ===================== Bosses (cel painted: heavy ink, three flat tones, one sun top-left) =====================
// L8 HOOKJAW: a zombie tow truck. Its face is the cab, the grille is its jaw and the tow boom arches over its head like
// a scorpion tail. It never hits people: it steals things (the caravan).
const MUST=['#ffd66a','#f0aa2a','#9a5a14'],RUST=['#c8703a','#9a4a22','#5a2a12']
function ik(bx,by,tx,ty,L1,L2,up=-1){const dx=tx-bx,dy=ty-by,d=clamp(hypot(dx,dy),abs(L1-L2)+1,L1+L2-1),a=atan2(dy,dx),b=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));const a1=a+up*b;const jx=bx+L1*cos(a1),jy=by+L1*sin(a1);return[jx,jy,bx+(jx-bx)+L2*cos(atan2(ty-jy,tx-jx)),jy+L2*sin(atan2(ty-jy,tx-jx))]}
// o: {tip:[x,y] world target for the hook, jaw 0..1, roll, lid, hit 0..1, chain:[x,y] (towing), brake}
function hookjaw(x,y,o={}){
 const bob=3*sin(T*13)*(o.still?0:1),r=o.roll??0
 push(x,y)
 for(const wx of [-170,150])tyre(wx,-52,54,r/54)
 if(o.brake)for(let i=0;i<4;i++)puff(-170-30-i*30,-20,40+i*16,T+i,.5*o.brake,1)
 push(0,bob)
 const tip=o.tip?[o.tip[0]-x,o.tip[1]-y-bob]:[120,-520],[jx,jy,hx,hy]=ik(-210,-170,tip[0],tip[1],290,330,-1)
 figure(5,()=>{
  // boom (behind the cab)
  bone(-210,-170,jx,jy,[[0,22,22],[.5,18,18],[1,16,16]],RUST,{r:6,ink:5,sh:8,hi:4})
  bone(jx,jy,hx,hy,[[0,16,16],[.6,12,12],[1,10,10]],RUST,{r:6,ink:5,sh:7,hi:3})
  // bed and cab
  cel([-290,-96,-290,-170,-60,-176,-50,-96],MUST,{r:10,ink:5,sh:14,hi:6})
  cel([-64,-96,-64,-270,-20,-300,130,-300,200,-200,262,-180,262,-96],MUST,{r:22,ink:5,sh:18,hi:7,over:()=>{if(!INKP){box(-290,-130,560,10,'#00000033');for(const [a,b,w] of [[-250,-150,40],[10,-250,30],[180,-130,26]])dot(a,b,w,RUST[1]+'aa',null,0,w*.6)}}})
  // grille jaw: upper teeth fixed, the bumper is the lower jaw
  const jw=o.jaw??0;push(240,-140);cel([-12,-44,34,-40,40,6,-12,6],CHROME,{r:6,ink:4,sh:8,hi:4});if(!INKP)for(let i=0;i<4;i++)poly([-6+i*11,6,4+i*11,6,-1+i*11,20],'#fff8e0',K,2);pop()
  push(236,-96,jw*.45);cel([-20,-6,48,-6,52,22,-20,26],CHROME,{r:8,ink:4,sh:8,hi:4});if(!INKP)for(let i=0;i<4;i++)poly([-8+i*12,-6,2+i*12,-6,-3+i*12,-20],'#fff8e0',K,2);pop()
 })
 // hook and its cable
 line(hx,hy,hx,hy+40,K,6);push(hx,hy+40);c.beginPath();c.arc(0,22,20,-PI/2,PI*.9);paint(null,K,13);c.beginPath();c.arc(0,22,20,-PI/2,PI*.9);paint(null,'#b8c0cc',6);pop()
 // the face: windshield with two headlamp eyes
 push(50,-232);cel([-96,-52,80,-52,110,30,-96,30],['#8ad0ff','#4a98d8','#1a5a98'],{r:14,ink:4,sh:10,hi:6})
 const lid=o.lid??.3;look2(-40,-6,26,22,{col:['#fff6c0','#ffd23a','#e08a10'],lid:lid+.1,tl:.35,skin:MUST[1],glow:.5,look:[.6,.2]});look2(44,-6,26,22,{col:['#fff6c0','#ffd23a','#e08a10'],lid:lid,tl:-.35,skin:MUST[1],glow:.5,look:[.6,.2]});pop()
 // beacon
 const on=(T*3%1)<.5;push(40,-304);box(-26,-18,52,20,on?'#ffb02a':'#a0601a',K,4,8);pop();if(on)lite(40,-316,160,'#ffa02a',.6)
 if(o.hit)lite(60,-200,260,'#ffffff',.5*o.hit)
 pop();pop()
 return[x+hx,y+hy+62+bob]}
// ---------- THE CART COLOSSUS: a giant made of chained shopping trolleys ----------
// Its carts have a dark backing so the giant reads as one heavy body; the original trolley of Level 1 never has one.
const CARTTEX={};function cartTex(tint){return CARTTEX[tint]??=tex(220,180,x=>{const o=c;c=x;init();c.translate(112,166);poly([-72,-116,74,-108,54,-52,-58,-52],'#1c0f1ce6');trolley(0,0,1,{spin:0,ghost:1,plain:1});box(-100,-142,24,14,tint,K,2.6,5);c=o})}
// body layout: [group, x along/at, y, rot, scale, tint]
const CC_UNITS=(()=>{const U=[],t=['#2a78d8','#2ab87a','#8a4ad8','#2a78d8'];let k=0
 for(let r=0;r<4;r++)for(let q=0;q<3;q++)U.push(['torso',-150+q*150+(r%2)*14,-520-r*100,(rand(k)-.5)*.22,1.35,t[k++%4]])
 for(const s of [-1,1])for(let r=0;r<3;r++)U.push([s<0?'legL':'legR',s*110,-60-r*150,PI/2+(rand(k)-.5)*.25,1.1,t[k++%4]])
 for(const s of [-1,1])for(let r=0;r<4;r++)U.push([s<0?'armL':'armR',70+r*120,0,(rand(k)-.5)*.4,1.05,t[k++%4]])
 return U})()
// o: {rise 0..1, swing [l,r] (radians, + = down toward the front), apart 0..1 (the lock opened), lid, look}
function colossus(x,y,o={}){
 const rise=o.rise??1,ap=o.apart??0,sw=o.swing||[0,0],bob=8*sin(T*2.2)*(1-ap),sink=(1-rise)*700,S=.85
 const sh=g=>g==='armL'?[-250,-840]:[250,-840],ang=g=>g==='armL'?PI-1.15+sw[0]:1.15-sw[1]
 const pose=(g,px,py)=>{if(g==='armL'||g==='armR'){const [sx,sy]=sh(g),a=ang(g);return[sx+cos(a)*px,sy+sink+bob+sin(a)*px,a]}return[px,py+sink+bob,0]}
 push(x,y,0,S)
 c.save();c.beginPath();c.rect(-4000,-4000,8000,4000+4);c.clip()
 CC_UNITS.forEach((u,i)=>{const [g,px,py,rt,s,tint]=u;let [X,Y,a]=pose(g,px,py),R=rt+(a?a-(g==='armL'?PI:0):0)
  if(ap>0){const q=sat(ap*1.35-rand(i)*.35),gx=-1150+i*64,hgt=-260-300*rand(i+5);X=mix(X,gx,q);Y=mix(Y,0,q)+hgt*4*q*(1-q);R=mix(R,0,q)+(1-q)*q*10*(rand(i)-.5)}
  push(X,Y,R,s*(g==='armL'?-1:1),s);c.drawImage(cartTex(tint),-112,-166,220,180);pop()})
 if(ap<.08){push();alpha(1-ap/.08);for(let i=0;i<CC_UNITS.length-1;i++){const p=CC_UNITS[i],q=CC_UNITS[i+1];if(p[0]!==q[0])continue;const [x1,y1]=pose(p[0],p[1],p[2]),[x2,y2]=pose(q[0],q[1],q[2]);for(let k=0;k<7;k++){const u=k/6;ring(mix(x1,x2,u),mix(y1,y2,u)-50,7,K,6);ring(mix(x1,x2,u),mix(y1,y2,u)-50,7,'#b8c0cc',3)}}pop()}
 let lock=null
 if(ap<.35){push();alpha(1-ap/.35);const hy=-1020+sink+bob;push(0,hy,.05*sin(T*1.3));c.drawImage(cartTex('#d8342c'),-210,-320,420,344);look2(-62,-120,32,24,{col:['#ffd0c0','#ff3a2a','#8a0a10'],lid:o.lid??.25,tl:.4,skin:'#3a2030',glow:.7,slit:1,look:o.look||[0,.3]});look2(62,-120,32,24,{col:['#ffd0c0','#ff3a2a','#8a0a10'],lid:o.lid??.25,tl:-.4,skin:'#3a2030',glow:.7,slit:1,look:o.look||[0,.3]});pop()
  push(0,-700+sink+bob);figure(6,()=>{cel([-90,-76,90,-76,90,76,-90,76],['#ffd45a','#f2b21e','#b0720e'],{r:14,ink:6,sh:16,hi:7});cel([-90,-104,90,-104,90,-70,-90,-70],['#ff6a5a','#d8342c','#8a1a1a'],{r:10,ink:6,sh:6,hi:3})});box(-34,-24,68,14,K,null,0,5);lite(0,-17,80,'#fff2a0',.35+.3*sin(T*5));dot(0,34,16,null,'#8a5a14',5);box(-5,34,10,24,'#8a5a14');pop();pop()}
 c.restore();pop()
 return{lock:[x,y+(-700-17+sink+bob)*S]}}

// ===================== The demo: Level 1, the Level 8 crisis, Level MAX =====================
// at(t) positions are plain functions of time, so any frame can be drawn on its own (seek, export, stills).
const hitT=(a,b,t0,t1)=>{for(let t=t0;t<t1;t+=1/240)if(a(t)>=b(t))return t;return null} // first moment front a reaches b
// ---------- LEVEL 1 · ONE FREE CART ----------
const A={jpX:t=>t<3.2?kv([[0,-760],[1.4,-176],[2.75,-176],[3.2,-44]],t):A.cart(t)+16,jpY:t=>t<2.75?0:t<3.2?-150*sin(PI*(t-2.75)/.45)-78*sat((t-2.75)/.45):-78,
 cart:t=>lin([[0,-60],[3.8,-60],[4.6,70],[5.4,330],[6.4,760],[7.4,1240],[8.2,1660]],t)}
A.front=t=>A.cart(t)+118
const AZ=[{id:1,kind:'vest',t0:2.5,xs:[[2.5,760],[9,110]]},{id:2,kind:'shopper',t0:3.1,xs:[[3.1,780],[9,170]]},{id:3,kind:'courier',t0:3.7,xs:[[3.7,790],[9,240]]},{id:4,kind:'vest',t0:5.2,xs:[[5.2,800],[9,420]]}]
AZ.forEach((z,i)=>{const tt=hitT(A.front,t=>lin(z.xs,t)-18,z.t0,8.2);if(tt)z.fall={t:tt,by:'cart',vx:360+40*i,vy:-560-60*(i%2),spin:7+i}})
// ---------- LEVEL 8 · HOOKJAW ----------
const B={tk:t=>180*t+30*E(3.9,4.3,t),hx:t=>kv([[0,-1750],[2.6,-560],[3.35,-405],[3.6,-362],[4.6,-330],[5.6,-430],[8.5,-960]],t)}
B.cvAtt=t=>B.tk(t)-526;B.cvHook=t=>B.hx(t)+482
B.cv=t=>t<3.9?B.cvAtt(t):mix(B.cvAtt(t),B.cvHook(t),E(3.9,4.25,t))
B.eye=t=>[B.cv(t)-110,-178]
B.tip=t=>{const hx=B.hx(t),rest=[hx+180,-600],wind=[hx+60,-660];if(t<2.9)return rest;if(t<3.1)return[mix(rest[0],wind[0],E(2.9,3.1,t)),mix(rest[1],wind[1],E(2.9,3.1,t))];if(t<3.35){const e=B.eye(t),u=sat((t-3.1)/.25)**2;return[mix(wind[0],e[0],u),mix(wind[1],e[1],u)]}return B.eye(t)}
const BZ=[{id:11,kind:'tow',t0:0,y:-150,rel:t=>B.tk(t),xs:[[0,292],[9,292]],walk:0},{id:12,kind:'courier',t0:0,y:-110,rel:t=>B.tk(t),xs:[[0,-180],[9,-180]],walk:0,d:1},
 {id:13,kind:'tow',t0:3.5,xs:[[3.5,1750],[10,1360]]},{id:14,kind:'vest',t0:4.2,xs:[[4.2,1950],[10,1590]]}]
BZ[0].fall={t:1.05,by:'blow',vx:520,vy:-420,spin:8};BZ[1].fall={t:1.7,by:'blow',vx:-200,vy:-520,spin:-7}
BZ.slice(2).forEach((z,i)=>{const tt=hitT(t=>B.tk(t)+298,t=>lin(z.xs,t)-16,z.t0,8.5);if(tt)z.fall={t:tt,by:'plough',vx:420,vy:-420,spin:7}})
// ---------- LEVEL MAX · THE CART COLOSSUS ----------
const C={cx:t=>kv([[0,1000],[2.0,1000],[2.5,860],[3.0,760]],t),rise:t=>kv([[0,0],[.2,0],[1.8,1]],t),lift:t=>kv([[4.0,0],[5.6,1]],t),ap:t=>sat((t-6.1)/1.9),
 swing:t=>[kv([[0,0],[3.0,0],[3.3,-.9],[3.55,.55],[4.2,.5],[5,0]],t),kv([[0,0],[2,.2],[3,-.2],[6,.1]],t)]}
const CZ=[{id:21,kind:'junk',t0:0,xs:[[0,520],[3,470]]},{id:22,kind:'junk',t0:0,xs:[[0,640],[3,600]]}]
CZ[0].fall={t:.7,by:'blow',vx:240,vy:-520,spin:7};CZ[1].fall={t:1.25,by:'blow',vx:260,vy:-480,spin:6}
const DEMOFLAGS=ALL.slice()
const LV=[
 {num:'1',title:'ONE FREE CART',dur:8.2,pal:'dusk',ground:'lot',news:['jp'],Z:AZ,
  cam:t=>{const z=t<1.5?kv([[0,1.5],[1.5,1.9]],t):t<3?kv([[1.5,1.9],[1.9,3.4],[2.6,3.4],[3.0,1.7]],t):1.7,x=t<1.5?kv([[0,-520],[1.5,-200]],t):t<3?kv([[1.5,-200],[1.9,-150],[2.6,-150],[3.0,-20]],t):mix(-20,A.cart(t)+260,E(3.0,4.4,t)),y=t<3&&t>1.5?kv([[1.5,-260/1.9],[1.9,-122],[2.6,-122],[3,-270/1.7]],t):-270/z;return[x,y,z]},
  back:t=>{lamppost(-600,1);martFront(360,820,E(2.3,2.8,t));lamppost(1400,F%90<80?1:.2);rack(-90,4)},
  main:t=>{ROLL=A.cart(t);const lk=1-E(2.55,2.85,t);const x=A.jpX(t),y=A.jpY(t),jp=()=>crew('jp',x,y,1,null,{run:t<1.4?1:0,mood:t>5.3&&t<6.4?3:0});if(t>=3.1)jp();trolley(A.cart(t),0,1,{locked:lk>0?lk:0,coin:t<1.9?0:t<2.55?(t-1.9)/.65:1,box:E(3.3,3.7,t),spin:A.cart(t)})
   if(t<3.1)jp();if(t>1.75&&t<2.6){push(x+18,y-44);dot(0,0,6,'#ffd84a',K,1.8);pop()}},
  spots:{jp:t=>[A.jpX(t),A.jpY(t)-44]},
  lines:[[1.2,'jp','Who leaves a coin in a cart?',1.9],[3.25,'jp','Mine now.',1.3],[6.9,'jp','Coin stays. Cart goes.',1.5]],
  warn:[[3.75,'ZOMBIE SHOPPERS!',0],[6.15,'STRIKE!',1]],
  sfx:[[1.95,'coin'],[2.6,'click'],[2.9,'hop'],[3.35,'card'],[3.8,'roll']]},
 {num:'8',title:'HOOKJAW',dur:8.5,pal:'grey',ground:'gravel',news:['mx','ph'],Z:BZ,boss:{name:'HOOKJAW',hp:[[2.2,1],[8.5,1]]},
  cam:t=>{const a=B.hx(t)-330,b=B.tk(t)+330,s=b-a,z0=clamp(1700/s,.52,.95),x0=(a+b)/2,x1=(B.cv(t)+B.tk(t)-250)/2,k=E(4.0,4.6,t)*(1-E(6.8,7.6,t)),z=mix(z0,.8,k),x=mix(x0,x1,k);return[x,-300-(1-z)*330,z]},
  back:t=>{for(let i=-6;i<8;i++){const wx=floor(B.tk(t)/700)*700+i*700,cols=[['#a8b8c8','#6a7a8a','#3a4656'],['#e8a07a','#b8604a','#6a2a22'],['#d8d0a0','#a89a6a','#5a5232']];for(let h=0;h<2+((i+9)%2);h++)wreck(wx+200*rand(i+40)+30*rand(i*3+h),-h*104,230,104,cols[((i+h)%3+3)%3],(rand(i*7+h)-.5)*.08,i)}fence(B.tk(t)-2400,B.tk(t)+2400)},
  main:t=>{ROLL=B.tk(t);const cv=B.cv(t),tilt=-.02*sin(PI*sat((t-3.9)/.4));
   caravan(cv,0,{who:['kr','br','fr','it'],mood:t>3.4?1:0,bar:t<3.9?1:0});if(t>=3.9){const q=E(3.9,4.2,t);line(cv+150,-52,cv+226-60*q,-52+30*q,K,8);line(cv+150,-52,cv+226-60*q,-52+30*q,'#5a5a66',4)}
   // the roof rail of the caravan, where the hook bites
   box(cv-150,-184,120,10,'#8a929a',K,3,4)
   hookjaw(B.hx(t),0,{tip:(p=>[p[0],p[1]-62])(B.tip(t)),jaw:t>2.2&&t<2.9?.6+.3*sin(T*20):.15,roll:B.hx(t),lid:t>3.3?.15:.35,brake:t>3.6&&t<4.8?1:0})
   tankMid(B.tk(t),0,{tilt,blow:max(pulse(.6,.75,1.0,1.1),pulse(1.2,1.35,1.6,1.7))})
   // Vietnam's tape across the gap
   if(t>4.2&&t<5.45){const tx=B.tk(t)-236,ty=-108;crew('vn',tx+10,-98,-1,null,{r:17,mood:2});line(tx,ty,cv+150,-100,K,14*(1-.5*E(4.2,5.4,t)));line(tx,ty,cv+150,-100,'#c8ccd4',9*(1-.5*E(4.2,5.4,t)))}
   if(t>=5.45&&t<6.2){const q=t-5.45;crew('vn',B.tk(t)-226,-98,-1,null,{r:17,mood:1});curve([B.tk(t)-236,-108,B.tk(t)-300-80*q,-90+60*q,B.tk(t)-340-100*q,-60+200*q*q],'#b8bcc4',5);curve([cv+150,-100,cv+200+60*q,-80+80*q,cv+230+60*q,-40+200*q*q],'#b8bcc4',5)}
   // the leaf blower puffs: rings that fly to the zombie they hit
   for(const [t0,z] of [[.75,BZ[0]],[1.35,BZ[1]]]){const q=(t-t0)/.3;if(q<0||q>1.25)continue;const n0=[B.tk(t)+208,-324],s=zState(z,t0+.3)||{x:0,y:0};const zx=lin(z.xs,t0+.3)+z.rel(t0+.3),zy=z.y-60;for(let k=0;k<3;k++){const u=sat(q-k*.12);if(u<=0||u>=1)continue;const X=mix(n0[0],zx,u),Y=mix(n0[1],zy,u);ring(X,Y,10+26*u,'#e8f8ff',5*(1-u)+1,8+20*u)}}},
  spots:{kr:t=>[B.cv(t)-90,-170],vn:t=>[B.tk(t)-226,-140],br:t=>[B.cv(t)-28,-170],us:t=>[B.tk(t)+110,-150],mx:t=>[B.tk(t),-250]},
  lines:[[2.45,'kr','Is that a tow truck?',1.5],[3.95,'kr','Uh... guys?',1.3],[4.55,'vn','Tape! More tape!',1.3],[6.5,'br','We\u2019ll wait here!',1.3],[7.3,'us','We\u2019re coming back!',1.2]],
  warn:[[5.6,'THEY TOOK THE CARAVAN!',0]],show:[],
  sfx:[[0,'engine'],[1.0,'blow'],[1.6,'blow'],[2.2,'beep'],[3.1,'swoosh'],[3.35,'clank'],[3.65,'screech'],[3.9,'snap'],[5.45,'twang'],[5.6,'alarm']]},
 {num:'MAX',title:'THE CART COLOSSUS',dur:9.5,pal:'junk',ground:'mud',news:[],Z:CZ,boss:{name:'THE CART COLOSSUS',hp:[[1.9,1],[6.05,1],[6.7,0],[9.5,0]]},
  cam:t=>kv([[0,[380,-520,.6]],[3.6,[330,-520,.6]],[4.4,[380,-560,.72]],[5.5,[560,-690,1.15]],[6.2,[560,-690,1.15]],[7.2,[300,-500,.6]],[9.5,[250,-480,.6]]],t),
  back:t=>{for(let i=0;i<6;i++)junkHill(-900+i*560,700,260+160*rand(i+3),i,PAL.junk);if(F%200<4)lite(1300,-900,600,'#c8b0ff',.4)},
  main:t=>{ROLL=t*30;const cx=C.cx(t),ap=C.ap(t);const lk=colossus(cx,0,{rise:C.rise(t),apart:ap,swing:C.swing(t),lid:kv([[0,1],[1.2,1],[1.6,.2]],t)})
   if(C.rise(t)<1){push(cx,0);junkHill(0,760,300,11,PAL.junk);pop()}
   tankMax(0,0,{lift:C.lift(t),crushed:t>3.55,flags:DEMOFLAGS,coin:t<5.6?1:t<6?(t-5.6)/.4:1,jpm:t>6.2?3:0})
   if(t>5.6&&t<6.05){const q=(t-5.6)/.45,fy=-230-C.lift(t)*470,a=[416,fy-126],b=lk.lock;push(mix(a[0],b[0],q),mix(a[1],b[1],q)-140*sin(PI*q),q*12);dot(0,0,9,'#ffd84a',K,2.4,9*abs(cos(q*12)));pop();lite(mix(a[0],b[0],q),mix(a[1],b[1],q)-140*sin(PI*q),50,'#fff2a0',.6)}
   if(t>6.0&&t<6.6){shock(lk.lock[0],lk.lock[1],t-6.0,520,'#fff2a0');burst(lk.lock[0],lk.lock[1],t-6.0,-PI/2,'#ffd84a',14,520,3,6)}
   if(t>3.5&&t<3.9)burst(560,-260,t-3.52,-PI/2,'#ffe08a',12,420,5,3)
   for(const [t0,z] of [[.4,CZ[0]],[.95,CZ[1]]]){const q=(t-t0)/.3;if(q<0||q>1.25)continue;const n0=[60+40+170,-420-28],zx=lin(z.xs,t0+.3),zy=-60;for(let k=0;k<3;k++){const u=sat(q-k*.12);if(u<=0||u>=1)continue;ring(mix(n0[0],zx,u),mix(n0[1],zy,u),10+26*u,'#e8f8ff',5*(1-u)+1,8+20*u)}}},
  spots:{jp:t=>[478,-230-C.lift(t)*470-64],gb:t=>[40,-470]},
  lines:[[4.0,'jp','Coin\u2019s still here.',1.6],[8.2,'gb','Thank you for shopping.',1.3]],
  warn:[[1.95,'IT\u2019S MADE OF CARTS!',0],[6.15,'CLICK!',1],[7.45,'FREE CARTS!',1]],shake:[[2.45,6],[2.95,8],[3.55,16],[6.0,10]],flashes:[6.0],
  sfx:[[0.4,'blow'],[.95,'blow'],[1.0,'rumble'],[1.6,'roar'],[2.45,'stomp'],[2.95,'stomp'],[3.55,'crash'],[4.0,'lift'],[5.65,'coin'],[6.0,'click'],[6.2,'rattle'],[7.45,'win']]}
]

// ===================== The player: road-sign HUD, level cards, bubbles, one picture at a time =====================
let START=[0],DUR=0,clean=0,S=null
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1)
const JOINED=i=>{let n=0;for(let j=0;j<i;j++)n+=(LV[j].news||[]).length;return n}
const COUNT=[1,15,25] // countries on board in each demo scene (L1, L8, MAX)
function greenSign(x,y,w,h,col=['#1f8a4e','#0f5a32']){box(x+4,y+8,w,h,'#0008',null,0,14);box(x,y,w,h,vert(y,h,...col),'#f4f8f0',5,14);box(x,y,w,h,null,K,2.5,14);box(x+8,y+8,w-16,h-16,null,'#f4f8f0',2.2,9);for(const u of [x+18,x+w-18])dot(u,y+h/2,4,'#c8d0c8',K,1.4)}
function diamond(x,y,s,txt){push(x,y,PI/4);box(-s/2,-s/2,s,s,'#ffd43a',K,4,8);box(-s/2+6,-s/2+6,s-12,s-12,null,K,2.4,5);pop();label(txt,x,y+3,txt.length>2?28:44,K,null,0,'center',F1)}
function hud(lv,o){if(o<=0)return
 if(!clean){push(0,-170*(1-o));greenSign(24,24,500,108);diamond(92,78,70,lv.num);label(lv.title,160,62,lv.title.length>15?28:36,'#fff',K,6,'left',F1);label(COUNT[lv.i]+' / 25 COUNTRIES',161,102,24,'#ffe07a',K,5,'left',F1);pop()
  push(0,-170*(1-o));greenSign(1500,24,396,108,['#2a3a4a','#162230']);label('ZOMBIES DOWN',1530,60,24,'#d8e0e8',K,4,'left',F1);label(String(zDown(lv.Z,T)),1866,92,52,'#ffd43a',K,8,'right',F1);pop()}
 if(lv.boss){const b=lv.boss,h=kv(b.hp),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]-.2,b.hp.at(-1)[0]));if(a>0){push(0,-130*(1-a));greenSign(620,26,680,76,['#b02a2a','#6a1414']);label(b.name,960,52,28,'#fff',K,6,'center',F1);box(650,74,620,14,'#1a0a0e',K,3,7);if(h>.005)box(652,76,616*h,10,vert(76,10,'#ffd0a0','#ff8a3a','#c0401a'),null,0,5);pop()}}}
function levelCard(lv){const t=T;if(t>2.1)return;const q=E(.05,.4,t),f=1-E(1.75,2.1,t);if(f<=0)return
 push(960,-520+700*q);alpha(f);for(const s of [-1,1]){box(s*300-9,-40,18,900,'#8a929a',K,4)}greenSign(-440,-10,880,300);box(300,-64,150,60,'#ffd43a',K,4,8);label('EXIT',375,-34,34,K,null,0,'center',F1)
 label('LEVEL '+lv.num,0,92,130,'#fff',K,16,'center',F1);label(lv.title,0,214,60,'#ffe07a',K,10,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((t-.8-i*.16)/.24);if(s<=0)return;push(960+(i-(N.length-1)/2)*220,860-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,54,1,{mood:3,ns:1});label(NAME[n],0,52,30,'#fff',K,8,'center',F1);pop()})}
function warns(lv){for(const [t0,text,good] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.6,1.9,t)
 push(960,lv.boss?250:220,good?0:.01*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+110
 if(good){box(-w/2,-50,w,100,vert(-50,100,'#3ac87a','#168a4a'),K,6,18)}else{box(-w/2,-50,w,100,'#ffd43a',K,6,6);c.save();c.beginPath();c.rect(-w/2,-50,w,100);c.clip();for(let x=-w/2-100;x<w/2;x+=44)poly([x,-50,x+22,-50,x-8,50,x-30,50],'#1c1115');c.restore();box(-w/2+16,-34,w-32,68,'#d8342c',K,4,6)}
 label(text,0,3,62,'#fff',K,12,'center',F1);pop()}}
function talk(lv){for(const [t0,n,text,len] of lv.lines||[]){const t=T-t0,D=len??2.2;if(t<0||t>D)continue;const sp=lv.spots?.[n];if(!sp)continue;const p=sp(T);if(!p)continue
 const [X,Y]=W2S(p[0],p[1]),q=sat(t/.13),f=1-E(D-.2,D,t);c.font='38px '+F1;const w=c.measureText(text).width+54,bx=clamp(X,w/2+20,1900-w/2),by=clamp(Y-60,200,1010)
 push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-70,w,68,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-35,38,'#2a1430',null,0,'center',F1);pop()}}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}return min(a,24)}
let ctxMain=null
function paint1(i,t){const lv=LV[i],P=PAL[lv.pal];T=t;F=round(t*60);c=ctxMain
 const cm=lv.cam(t);cam={x:cm[0]+4*sin(t*.5)/cm[2],y:cm[1]+3*sin(t*.63+1)/cm[2],z:cm[2]};const q=shaking(lv)
 sky(P);farCity(P)
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,0,cam.z);c.translate(-cam.x,-cam.y)
 lv.back?.(t);road(P,lv.ground)
 const Z=lv.Z||[],lying=Z.filter(z=>{const s=zState(z,t);return s&&s.st==='lie'});lying.forEach(z=>drawZombie(z,t))
 lv.main?.(t);Z.filter(z=>!lying.includes(z)).forEach(z=>drawZombie(z,t))
 pop()
 // grade: warm or cold light over the whole picture, a soft dark edge
 box(0,0,1920,1080,vert(0,1080,P.haze+'10',P.haze+'00',P.sky[0]+'30'))
 {const g=c.createRadialGradient(960,540,500,960,540,1150);g.addColorStop(0,'#00000000');g.addColorStop(1,'#0a061866');c.fillStyle=g;c.fillRect(0,0,1920,1080)}
 lv.flashes?.forEach(k=>{const u=t-k;if(u>=0&&u<.45){push();alpha((1-u/.45)*.8);box(0,0,1920,1080,'#fff8e0');pop()}})
 hud(lv,E(1.8,2.2,t));warns(lv);talk(lv);levelCard(lv)
 // between scenes: a road sign whips past
 if(t>lv.dur-.35&&i<LV.length-1){const u=sat((t-lv.dur+.35)/.35);box(-1920+3840*u-900,0,900,1080,'#1f8a4e',K,10)}
 if(t<.3&&i>0){const u=sat(t/.3);box(-900+2820*u,0,900,1080,'#1f8a4e',K,10)}}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();paint1(i,t-START[i]);ctx.restore()},
 getScript:()=>({version:1,film:'zombie-tank-demo',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`)
  j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`)
   for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}
   if(q.title!==undefined&&(typeof q.title!=='string'||q.title.length>26))throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)
   for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}})
  j.levels.forEach((q,i)=>{const lv=LV[i];if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])})},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;LV[i].lines=b.lines.map(q=>q.slice());LV[i].warn=b.warn.map(q=>q.slice())})},
 events(){return LV.map((lv,i)=>({start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,sfx:lv.sfx||[],kills:(lv.Z||[]).filter(z=>z.fall).map(z=>[z.fall.t,z.fall.by]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],news:(lv.news||[]).length}))},
 causes(){return LV.map(lv=>(lv.Z||[]).map(z=>({id:z.id,t:z.fall?.t,by:z.fall?.by})))},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}


}
