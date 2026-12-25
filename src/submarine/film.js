window.makeSubmarineFilm=async(O={})=>{
const BASE=O.base??'submarine/',KS=O.scale??1;
const createCanvas=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;if(O.cpu){const g=el.getContext.bind(el);el.getContext=(k,o)=>g(k,{...o,willReadFrequently:true})}return el}
const {cos,sin,PI,sqrt,hypot,atan2,abs,min,max,floor,round,exp,pow}=Math,TAU=PI*2
const rand=i=>{let x=Math.imul((i*12371)|0,1597334677);x=Math.imul(x^(x>>>16),2246822519);return ((x^(x>>>13))>>>0)/4294967296}
const sat=x=>max(0,min(x,1)),ramp=(x,a,b)=>sat((x-a)/(b-a)),smooth=x=>x*x*(3-2*x),E=(a,b,t=T)=>smooth(ramp(t,a,b)),mix=(a,b,f)=>a+(b-a)*f
const vert=(y,h,...co)=>grad(0,y,0,h,...co),hor=(x,w,...co)=>grad(x,0,w,0,...co)
const K='#1b1433',gold='#ffbd27',white='#ffffff',teal='#6ff0ff',hot='#ff4038',ice='#d7eeff',I={},flags={};let c=null,T=0,F=0,SILO=null,SILOZ=0,DIM=0;const clamp=(a,l,h)=>min(h,max(l,a)),move=(a,b)=>E(a,b,T),pulse=(a,b,x,d)=>move(a,b)-move(x,d);
const SOFT={},STREAK={},BEAM={},FLAME={},TINT={};const hex=col=>col.slice(0,7);
function init(){c.lineCap='round';c.lineJoin='round';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low'}
function cache(w,h,fn,dx=0,dy=0,s=1){let prev=c,v=createCanvas(Math.ceil(w*s),Math.ceil(h*s));c=v.getContext('2d');init();c.scale(s,s);c.translate(-dx,-dy);fn();c=prev;return v}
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
function spr(n,x,y,w,h=0,rot=0,a=1,ax=.5,ay=.5){if(a<=0)return;let v=I[n];push(x,y,rot);alpha(a);h=h||w/v.width*v.height;c.drawImage(v,-ax*w,-ay*h,w,h);pop()}
function stops(g,...a){for(const [k,col] of a)g.addColorStop(k,col);return g}
function tex(w,h,fn){const v=createCanvas(w,h);fn(v.getContext('2d'));return v}
function soft(col){return SOFT[col]??=tex(128,128,x=>{x.fillStyle=stops(x.createRadialGradient(64,64,0,64,64,64),[0,col],[.36,hex(col)+'7d'],[1,hex(col)+'00']);x.fillRect(0,0,128,128)})}
function streakTex(col){return STREAK[col]??=tex(160,32,x=>{
 x.fillStyle=stops(x.createLinearGradient(0,0,160,0),[0,hex(col)+'00'],[.5,hex(col)+'66'],[.92,hex(col)],[1,hex(col)+'00']);x.fillRect(0,0,160,32)
 x.globalCompositeOperation='destination-in';x.fillStyle=stops(x.createLinearGradient(0,0,0,32),[0,'#0000'],[.34,'#0008'],[.5,'#000'],[.66,'#0008'],[1,'#0000']);x.fillRect(0,0,160,32)
 x.globalCompositeOperation='source-over';x.fillStyle=stops(x.createLinearGradient(0,0,160,0),[0,'#fff0'],[.35,'#fff0'],[.9,'#fffdf0'],[1,'#fff0']);x.fillRect(0,14,160,4)})}
function beamTex(col){return BEAM[col]??=tex(4,64,x=>{const h=hex(col);x.fillStyle=stops(x.createLinearGradient(0,0,0,64),[0,h+'00'],[.26,h+'30'],[.4,h+'c8'],[.455,'#ffffff'],[.545,'#ffffff'],[.6,h+'c8'],[.74,h+'30'],[1,h+'00']);x.fillRect(0,0,4,64)})}
function flameTex(kind){return FLAME[kind]??=tex(160,80,x=>{
 const ramp=kind==='blue'?['#ffffff','#c9ffff','#46e6ff','#1f86ff','#3a4bff']:['#ffffff','#fff2b0','#ffc24a','#ff7a1c','#d8380e']
 for(let i=26;i>=0;i--){const t=i/26,px=22+t*118,r=(1-t)**.72*25+2.5,col=ramp[min(4,floor(t*4.9))];x.fillStyle=stops(x.createRadialGradient(px,40,0,px,40,r),[0,col+'8c'],[.5,col+'48'],[1,col+'00']);x.fillRect(px-r,40-r,2*r,2*r)}})}
function tinted(n,col,a){return TINT[n+col+a]??=tex(I[n].width,I[n].height,x=>{x.drawImage(I[n],0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,I[n].width,I[n].height)})}
function adding(fn){if(DIM)return;const o=c.globalCompositeOperation,g=c.globalAlpha;c.globalCompositeOperation='lighter';fn();c.globalCompositeOperation=o;c.globalAlpha=g}
function glow(x,y,r,col='#ffc65a',a=1,h=r){if(DIM||a<=.004||r<=0||h<=0)return;const g=c.globalAlpha;c.globalAlpha=g*sat(a);c.drawImage(soft(col),x-r,y-h,r*2,h*2);c.globalAlpha=g}
function lite(x,y,r,col,a=1,h=r){if(a>.01)adding(()=>glow(x,y,r,col,a,h))}
function tracer(x,y,l,w,rot=0,col='#ff9a1f',a=1){
 if(l<2)return
 c.save();c.translate(x,y);if(rot)c.rotate(rot);alpha(a);const t=streakTex(col);c.drawImage(t,-l,-w/2,l,w)
 c.globalCompositeOperation='lighter';c.globalAlpha*=.8;c.drawImage(t,-l,-w/2,l,w);c.restore()
}
function beamTex(col){return BEAM[col]??=tex(4,64,x=>{const h=hex(col);x.fillStyle=stops(x.createLinearGradient(0,0,0,64),[0,h+'00'],[.26,h+'30'],[.4,h+'c8'],[.455,'#ffffff'],[.545,'#ffffff'],[.6,h+'c8'],[.74,h+'30'],[1,h+'00']);x.fillRect(0,0,4,64)})}
function flameTex(kind){return FLAME[kind]??=tex(160,80,x=>{
 const ramp=kind==='blue'?['#ffffff','#c9ffff','#46e6ff','#1f86ff','#3a4bff']:['#ffffff','#fff2b0','#ffc24a','#ff7a1c','#d8380e']
 for(let i=26;i>=0;i--){const t=i/26,px=22+t*118,r=(1-t)**.72*25+2.5,col=ramp[min(4,floor(t*4.9))];x.fillStyle=stops(x.createRadialGradient(px,40,0,px,40,r),[0,col+'8c'],[.5,col+'48'],[1,col+'00']);x.fillRect(px-r,40-r,2*r,2*r)}})}
function tinted(n,col,a){return TINT[n+col+a]??=tex(I[n].width,I[n].height,x=>{x.drawImage(I[n],0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,I[n].width,I[n].height)})}
function adding(fn){if(DIM)return;const o=c.globalCompositeOperation,g=c.globalAlpha;c.globalCompositeOperation='lighter';fn();c.globalCompositeOperation=o;c.globalAlpha=g}
function glow(x,y,r,col='#ffc65a',a=1,h=r){if(DIM||a<=.004||r<=0||h<=0)return;const g=c.globalAlpha;c.globalAlpha=g*sat(a);c.drawImage(soft(col),x-r,y-h,r*2,h*2);c.globalAlpha=g}
function lite(x,y,r,col,a=1,h=r){if(a>.01)adding(()=>glow(x,y,r,col,a,h))}
function tracer(x,y,l,w,rot=0,col='#ff9a1f',a=1){
 if(l<2)return
 c.save();c.translate(x,y);if(rot)c.rotate(rot);alpha(a);const t=streakTex(col);c.drawImage(t,-l,-w/2,l,w)
 c.globalCompositeOperation='lighter';c.globalAlpha*=.8;c.drawImage(t,-l,-w/2,l,w);c.restore()
}
// A dying zombie changes its tint on every frame, so each frame made a new picture and all of them were kept: thousands in one film.
// Now only the 40 last used stay; the others are given back at once.
const TINTED=new Map()
function tinted(n,col,a){const k=n+col+a;let v=TINTED.get(k);if(v)TINTED.delete(k);else v=tex(I[n].width,I[n].height,x=>{x.drawImage(I[n],0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,I[n].width,I[n].height)});TINTED.set(k,v);return v}
const tidyTints=()=>{for(const [k,v] of TINTED){if(TINTED.size<=40)break;v.width=v.height=0;TINTED.delete(k)}}
function adding(fn){if(DIM)return;const o=c.globalCompositeOperation,g=c.globalAlpha;c.globalCompositeOperation='lighter';fn();c.globalCompositeOperation=o;c.globalAlpha=g}
function glow(x,y,r,col='#ffc65a',a=1,h=r){if(DIM||a<=.004||r<=0||h<=0)return;const g=c.globalAlpha;c.globalAlpha=g*sat(a);c.drawImage(soft(col),x-r,y-h,r*2,h*2);c.globalAlpha=g}
function lite(x,y,r,col,a=1,h=r){if(a>.01)adding(()=>glow(x,y,r,col,a,h))}
function tracer(x,y,l,w,rot=0,col='#ff9a1f',a=1){
 if(l<2)return
 c.save();c.translate(x,y);if(rot)c.rotate(rot);alpha(a);const t=streakTex(col);c.drawImage(t,-l,-w/2,l,w)
 c.globalCompositeOperation='lighter';c.globalAlpha*=.8;c.drawImage(t,-l,-w/2,l,w);c.restore()
}
function lightning(x,y,u,v,col='#4fb8ff',w=1,sd=0,fork=3){
 const l=hypot(u-x,v-y);if(l<3)return
 const f=floor(F/3)*17+sd,nx=-(v-y)/l,ny=(u-x)/l,n=max(6,min(18,round(l/26))),P=[x,y],amp=min(46,l*.13)
 for(let i=1;i<n;i++){const k=i/n,o=((rand(f+i*3)-.5)*1.5+(rand(f+floor(i/3)*7)-.5)*1.3)*amp*sin(PI*k)**.5;P.push(mix(x,u,k)+nx*o,mix(y,v,k)+ny*o)}
 P.push(u,v)
 const strands=[[P,1]]
 for(let b=0;b<fork;b++){const i=1+floor(rand(f+b*31)*(n-2)),Q=[P[i*2],P[i*2+1]],a=atan2(v-y,u-x)+(rand(f+b*13)-.5)*2;let X=Q[0],Y=Q[1];for(let j=0;j<4;j++){const s=l*.05*(1+rand(f+b*9+j));X+=cos(a+(rand(f+b*5+j)-.5)*1.4)*s;Y+=sin(a+(rand(f+b*5+j)-.5)*1.4)*s;Q.push(X,Y)}strands.push([Q,.5])}
 for(const [Q,k] of strands){push();alpha(.4);pathL(Q,col,13*w*k);pop();pathL(Q,col,5.4*w*k);pathL(Q,'#ffffff',2.1*w*k)}
 lite(x,y,26*w,col,.8);lite(u,v,40*w,col,.9)
}
function flash(x,y,rot=0,s=1){
 push(x,y,rot,s);const k=.82+.36*rand(F*7+round(x)),t=flameTex('fire')
 lite(8,0,58,'#ff9a2e',.62);c.drawImage(t,-11,-20*k,86*k,40*k);adding(()=>{alpha(.75);c.drawImage(t,-9,-13*k,60*k,26*k)});pop()
}
function burst(x,y,q,dir,col='#ffae3a',n=9,v=320,sd=0,spread=1.9){
 if(q<0||q>.52)return
 const A=[],B=[],at=(i,t)=>{const a=dir+(rand(sd+i*3)-.5)*spread,s=v*(.3+rand(sd+i*7+1))*(1-exp(-5*t))/5;return[x+cos(a)*s,y+sin(a)*s+150*t*t]}
 for(let i=0;i<n;i++){if(q>.2+.32*rand(sd+i))continue;(i%2?A:B).push([...at(i,max(0,q-.035)),...at(i,q)])}
 const w=3.4*(1-q/.55)
 for(const [S,cw,cc] of [[A,w*1.5,col],[B,w*1.5,col],[A,w*.6,'#fffbe6'],[B,w*.6,'#fffbe6']]){if(!S.length)continue;c.beginPath();for(const [a,b,d,e] of S){c.moveTo(a,b);c.lineTo(d,e)}paint(null,cc,cw)}
 if(q<.12)lite(x,y,34,col,1-q/.12)
}
function puff(x,y,w,rot,a,dark=0){
 if(a<=.01||w<1)return
 const g=c.globalAlpha;c.save();c.translate(x,y);c.rotate(rot*1.7+w*.004);c.globalAlpha=g*sat(a*1.45);c.drawImage(CLOUD[dark?1:0][abs(floor(rot*3))&3],-w*.72,-w*.72,w*1.44,w*1.44);c.restore()
}
function shock(x,y,q,size,col=teal){
 if(q<0||q>.62)return
 const R=8+size*(1-exp(-5*q)),k=(1-q/.62)**1.6
 adding(()=>{push(x,y);alpha(.36*k);c.drawImage(halo,-R,-R,2*R,2*R);pop()});lite(x,y,R*.9,col,.34*k)
}
function bend(img,w,h,fx,n=9){
 const H=img.height/n,d=h/n
 for(let j=0;j<n;j++){const e=j<n-1?1:0,y=-h+j*d,b=fx(1-j/n),k=(fx(1-(j+1)/n)-b)/d;c.save();c.transform(1,0,k,1,b-y*k,0);c.drawImage(img,0,j*H,img.width,H+e,-w/2,y,w,d+e*.9);c.restore()}
}
function band(h,v0,v1,fn,w=400){c.save();c.beginPath();c.rect(-w/2,-h*v1,w,h*(v1-v0));c.clip();fn();c.restore()}
function ring(x,y,r,col,w=2,h=r){dot(x,y,r,null,col,w,h)}
const halo=tex(256,256,x=>{x.fillStyle=stops(x.createRadialGradient(128,128,0,128,128,128),[0,'#ffffff00'],[.66,'#ffffff00'],[.86,'#ffffff9a'],[.93,'#ffffff'],[1,'#ffffff00']);x.fillRect(0,0,256,256)})
const CLOUD=[0,1].map(dark=>[0,1,2,3].map(n=>tex(160,160,x=>{
 for(let i=0;i<34;i++){const a=rand(i*3+n*91+dark*7)*TAU,d=54*rand(i*5+n*37)**.62,r=13+24*rand(i*7+n*53)*(1-d/90),px=80+cos(a)*d,py=80+sin(a)*d*.86,l=sat(.5-(cos(a)*.35+sin(a)*.6)*d/54+(rand(i+n*11)-.5)*.35),v=dark?[mix(24,104,l),mix(22,94,l),mix(30,104,l)]:[mix(176,255,l),mix(168,250,l),mix(190,255,l)],col='rgba('+v.map(round).join()+','
  x.fillStyle=stops(x.createRadialGradient(px,py,0,px,py,r),[0,col+'.34)'],[.55,col+'.2)'],[1,col+'0)']);x.fillRect(px-r,py-r,2*r,2*r)}
})))
// ===================== Pictures =====================
const load=async s=>{const i=new Image();i.src=BASE+s;await i.decode();return i}
await Promise.all([['Lilita','f/lilita.woff2']].map(async([n,f])=>document.fonts.add(await new FontFace(n,`url(${BASE}${f})`).load())))
const NAME={us:'USA',vn:'VIETNAM',ca:'CANADA',se:'SWEDEN',jp:'JAPAN',pl:'POLAND',de:'GERMANY',gb:'UK',tr:'TÜRKIYE',it:'ITALY',kr:'KOREA',fr:'FRANCE',br:'BRAZIL',mx:'MEXICO',ph:'PHILIPPINES',au:'AUSTRALIA',in:'INDIA',eg:'EGYPT',th:'THAILAND',ng:'NIGERIA',sa:'SAUDI ARABIA',za:'SOUTH AFRICA',co:'COLOMBIA',ar:'ARGENTINA',id:'INDONESIA'}
const ALL=Object.keys(NAME)
await Promise.all(ALL.map(async n=>{const i=await load('fl/'+n+'.svg');flags[n]=tex(200,150,x=>x.drawImage(i,0,0,200,150))}))
const RAW='cl0 cl1 fat pe0 pe1 para drone light tesla nest1 ex0 ex1 ex2 ex3 b_ar b_ca b_gb b_ph b_sc b_tr b_us b_za g_ar g_ca g_gb g_ph g_tr g_us g_za x_bolt tox ba0 ba1 bat0 bat1 br0 br1 cr0 cr1 dig0 dig1 rat rubble esaw segg'.split(' ');for(let a=0;a<3;a++)for(let b=0;b<6;b++)RAW.push('z'+a+b)
await Promise.all(RAW.map(async n=>{I[n]=await load('a/'+n+'.webp')}))
// Where each painted gun turns and where its shots leave (pixels of the picture)
const GEM={gb:{lug:[125,152],mz:[283,50],pv:[107,34],bot:128},us:{lug:[129,162],mz:[250,58],pv:[98,35],bot:131},tr:{lug:[121,159],mz:[246,77],pv:[88,35],bot:124},ca:{lug:[124,163],mz:[258,70],pv:[96,34],bot:123},za:{lug:[121,165],mz:[256,76],pv:[104,35],bot:128},ar:{lug:[139,152],mz:[286,42],pv:[94,34],bot:131},ph:{lug:[132,129],mz:[288,30],pv:[87,34],bot:124}}
c=createCanvas(8,8).getContext('2d')

// ===================== Drawing basics =====================
function blob(p,f,b=null,w=2,k=.5){ // closed smooth outline through points
 const n=p.length/2,P=i=>[p[((i+n)%n)*2],p[((i+n)%n)*2+1]];c.beginPath();c.moveTo(...P(0))
 for(let i=0;i<n;i++){const a=P(i-1),q=P(i),r=P(i+1),z=P(i+2),h=k/3*1.15;c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}
 c.closePath();paint(f,b,w)
}
function curve(p,b,w=2,k=.5){const n=p.length/2,P=i=>{i=clamp(i,0,n-1);return[p[i*2],p[i*2+1]]};c.beginPath();c.moveTo(...P(0));for(let i=0;i<n-1;i++){const a=P(i-1),q=P(i),r=P(i+1),z=P(i+2),h=k/3*1.15;c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}paint(null,b,w)}
const radial=(x,y,r,...co)=>{const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r);co.forEach((q,i)=>g.addColorStop(i/(co.length-1),q));return g}
function spr(n,x,y,w,h=0,rot=0,a=1){if(a<=0)return;const v=I[n];push(x,y,rot);alpha(a);h=h||w/v.width*v.height;c.drawImage(v,-w/2,-h/2,w,h);pop()}
function puff(x,y,w,rot,a,dark=0){if(DIM||a<=.01||w<1)return;const g=c.globalAlpha;c.save();c.translate(x,y);c.rotate(rot*1.7+w*.004);c.globalAlpha=g*sat(a*1.45);c.drawImage(CLOUD[dark?1:0][abs(floor(rot*3))&3],-w*.72,-w*.72,w*1.44,w*1.44);c.restore()}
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
 if(!(o.air>30))dot(x,y+1,r*1.02*(1-min(.5,(o.air??0)/200)),'#0f0a2e66',null,0,r*.2)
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

// ===================== Zombies =====================
// 0-2 walkers, 3 hammer brute, 4 crawler, 5 barrel carrier, 6 bat, 7 axe man, 8 dead vulture, 9 digger, 10 parachutist, 11 rat
const COAT={ash:['#a39a94',.44],lava:['#24100f',.78],rock:['#75697a',.62],stone:['#8d8f9c',.86],charred:['#1a0e12',.88]},COATS={}
function coated(n,k){return COATS[k+n]??=(()=>{const im=I[n],v=createCanvas(im.width,im.height),x=v.getContext('2d'),[co,a]=COAT[k],w=im.width,h=im.height,z=w/110;x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=co;x.fillRect(0,0,w,h);x.globalAlpha=1;x.lineCap='round'
 const vein=(sd,c1,w1,c2,w2,m)=>{for(let i=0;i<m;i++){const X=rand(i*3+sd)*w,Y=(.12+.8*rand(i*5+sd))*h;for(const [q,l] of [[c1,w1],[c2,w2]]){if(!q)continue;x.strokeStyle=q;x.lineWidth=l*z;x.beginPath();x.moveTo(X,Y);let u=X,t=Y;for(let j=0;j<4;j++){u+=(rand(i*7+j+sd)-.5)*w*.2;t+=(rand(i*11+j+sd)-.35)*h*.09;x.lineTo(u,t)}x.stroke()}}}
 if(k==='lava')vein(n.length*3,'#ff5a14',5.4,'#ffd24a',2.1,15);if(k==='stone')vein(5,'#3a3c4a',2.6,null,0,13);if(k==='rock')vein(9,'#ff7a1e',3,'#ffd24a',1.1,5);if(k==='ash'){for(let i=0;i<26;i++){x.fillStyle=i%2?'#ffffff44':'#5a505055';x.beginPath();x.arc(rand(i*3)*w,rand(i*5)*h,(2+4*rand(i))*z,0,TAU);x.fill()}}return v})()}
const ZH=[112,112,112,152,58,112,84,136,112,112,150,46]
function zed(k,i,h,dist,o={}){ // (0,0)= its feet; every picture faces left
 const tk=o.tint,im=n=>o.coat?coated(n,o.coat):tk?tinted(n,...tk):I[n]
 if(o.climb&&(k<3||k===9||k===7||k===3||k===5)){ // hand over hand up a wall
  const s=sin(dist*.085+i),img=im(s>0?'cl0':'cl1'),H=h*1.02,w=H*img.width/img.height;push(3*s,-h*.02,(o.hang?.18*sin(T*3+i):.05*s));c.drawImage(img,-w*.5+w*.12,-H,w,H);pop();return}
 if(k<3){const ph=((dist/(h*.86)+rand(i*3+1))%1+1)%1,n='z'+k+floor(ph*6)%6,img=im(n),s=sin(ph*TAU),w=h*img.width/img.height,lean=o.lean??0;push(0,o.still?0:-abs(s)*h*.045);bend(img,w,h,v=>h*(.034*s*v-.05*v*v+lean*v*v)+(o.shake??0)*sin(T*83+v*4));pop()}
 else if(k===3){const ph=dist/(h*.7)+rand(i),img=im('br'+(sin(ph*TAU)>0?0:1)),w=h*img.width/img.height,s=sin(ph*TAU);push(0,o.still?0:-abs(s)*h*.03,o.still?0:.035*s);c.drawImage(img,-w/2,-h,w,h);pop()}
 else if(k===4){const img=im('cr'+(sin(dist*.13+i)>0?0:1)),w=h*img.width/img.height;push(3*sin(dist*.13+i),0);c.drawImage(img,-w/2,-h,w,h);pop()}
 else if(k===5){const img=im('ba'+(sin(dist*.11+i)>0?0:1)),w=h*img.width/img.height;push(0,-abs(sin(dist*.11+i))*3);c.drawImage(img,-w/2,-h,w,h);pop()}
 else if(k===6){const f=sin(T*13+i*2)>0?0:1,img=im('bat'+f),w=h*(f?1:1.08)*img.width/img.height;push(0,-h*.12*sin(T*13+i*2));c.drawImage(img,-w/2,-h*.55,w,h);pop()}
 else if(k===7){const s=sin(dist*.06+i),img=im('fat'),w=h*img.width/img.height;push(0,o.still?0:-abs(s)*4,o.chop?.22*sin(T*7+i):.05*s);c.drawImage(img,-w/2,-h,w,h);pop()}
 else if(k===8){const f=sin(T*8+i*2)>0?0:1,img=im('pe'+f),w=h*1.25*img.width/img.height;push(0,-h*.1*sin(T*8+i*2));c.drawImage(img,-w/2,-h*.6,w,w*img.height/img.width);pop()}
 else if(k===10){const img=im('para'),w=h*img.width/img.height;push(0,0,.16*sin(T*1.6+i));c.drawImage(img,-w/2,-h,w,h);pop()}
 else if(k===11){const img=im('rat'),w=h*img.width/img.height;push(0,-abs(sin(dist*.12+i))*4,.05*sin(dist*.12));c.drawImage(img,-w/2,-h,w,h);pop()}
 else{const f=sin(T*6+i)>0?0:1,img=im('dig'+f),H=f?h*.9:h,w=H*img.width/img.height;c.drawImage(img,-w/2,-H,w,H)}
}
// How each one goes down on flat ground. (0,0) = its feet, facing left.
function fall(style,q,h,draw,sd){
 const out=1-E(1.05,1.5,q)
 if(style==='boom'){const v=150+130*rand(sd),X=v*(1-exp(-1.5*q))/1.5*1.2,y=min(0,-(330+130*rand(sd+3))*q+520*q*q);push(X,y,(sd%2?1:-1)*min(q,.9)*5.5);alpha(out);c.translate(0,h*.35);draw({still:1});pop()}
 else if(style==='zap'){const k=E(.1,.8,q);push();alpha(1-k);draw({still:1,shake:5});if(q<.45&&F%6<3)draw({tint:['#d9f4ff',.8],still:1});pop();if(q<.5)for(let i=0;i<2;i++)lightning((rand(i+sd)-.5)*h*.5,-h,(rand(i*3+sd)-.5)*h*.6,0,'#6fd4ff',.7,i+sd,2);for(let i=0;i<5;i++)puff((rand(i+sd)-.5)*h*.5,-h*.3-60*q-20*i,18+34*q,i,.4*k*out,1)}
 else if(style==='burn'){const k=E(.2,1.1,q);push();alpha(out);draw({still:1,shake:3*(1-k),lean:.2*k});draw({tint:['#1a0c10',.86*k],still:1});pop();for(let i=0;i<4;i++){const e=(T*2+i/4+sd*.1)%1;lite((rand(i+sd)-.5)*h*.4,-h*(.2+.7*e),h*.24*(1-e),'#ff8a2a',.9*(1-k*.6)*out)}}
 else if(style==='stone'){const b=.62+.3*rand(sd);if(q<b){push(1.4*sin(q*60)*E(b-.25,b,q),0);draw({coat:'stone',still:1});pop();if(q<.45)for(let i=0;i<4;i++)puff((rand(i+sd)-.5)*h*.7,-h*(.2+.6*rand(i*3+sd))-50*q,34+60*q,i,.6*(1-q/.45))}else{const e=q-b;alpha(1-E(.35,.75,e));for(let i=0;i<9;i++){const X=(rand(i*3+sd)-.5)*h*.45+(rand(i+sd)-.5)*160*e,Y=min(-4,-h*(.1+.8*rand(i*7+sd))-60*e+700*e*e),r=h*(.07+.07*rand(i*5));push(X,Y,e*5*(i%2?1:-1)+i);poly([-r,-r*.6,r*.3,-r,r,r*.2,-r*.2,r*.9],i%2?'#9a9ca8':'#6f7280',K,2.2);pop()}}}
 else if(style==='soup'){const k=E(.1,1,q);push(0,0,0,1+.4*k,1-.5*k);alpha(out);draw({tint:['#ff8a3a',.55],still:1,shake:4*(1-k)});pop();for(let i=0;i<4;i++)puff((i-1.5)*h*.16,-h*.5*(1-k)-70*q,18+36*q,i,.45*(1-E(.6,1.2,q)))}
 else if(style==='flat'){push(0,0,0,1.25,.2);alpha(out);draw({still:1});pop()}
 else{const big=style==='knock'||style==='sonic',land=big?.95:.44,f=min(1,q/land),X=(big?250:56)*(1-exp(-(big?2:4.5)*q)),up=q<land?(big?270:80)*q*(1-q/land):0,a=big?1.45*f+(sd%2?TAU*f:0):1.47*f**1.8
  push(X,-up-(q>land*.7?h*.1*E(land*.7,land,q):0),a);alpha(out);draw({lean:.2*sin(q*10)*exp(-3.4*q)-.03,still:1});pop();if(q>land)for(let i=0;i<4;i++){const k=q-land;puff(X+h*.4+(i-1.5)*34*(1+k),-6-22*k,24+58*k,i,.45*(1-E(.1,.7,k)))}}
}
// ===================== The skeleton every boss shares =====================
// Rules that keep joints whole, whatever the story asks for:
//  1. the hand is on its target: bones stretch or foreshorten a little, the wrist never lets go. Only a target almost inside the
//     shoulder is held off at 30% of the reach (draw the hand at e[2],e[3]); feet stay planted with {leg:1}
//  2. an elbow never folds shut and never locks: its inner angle stays between about 68 and 165 degrees
//  3. the elbow follows a pole (a direction it likes to point at), so it can't jump to the other side between two frames
//  4. one limb = one skin: a single outline from shoulder to wrist, no seam and no disc at the elbow
//  5. hands turn with the forearm (limb().a is its angle)
let rigLog=null,rigKey=null // rigKey: a name for limbs that come and go, such as the hands of a countryball
function joint(x,y,u,v,l1,l2,pole,leg){
 const g=[u,v],near=.3*(l1+l2);let dx=u-x,dy=v-y,d=max(1,hypot(dx,dy));if(!leg&&d<near){const q=near*(.86+.14*(d/near)**2)/d;dx*=q;dy*=q;u=x+dx;v=y+dy;d*=q}
 const r=d/(l1+l2),k=r>.991?r/.991:r<.56?max(.5,r/.56):1,A=l1*k,B=l2*k,q=(A*A+d*d-B*B)/(2*d),h=Math.sqrt(max(0,A*A-q*q)),nx=-dy/d,ny=dx/d
 let b=pole;if(Array.isArray(pole)){const m=hypot(...pole)||1,o=(nx*pole[0]+ny*pole[1])/m;b=o/Math.sqrt(o*o+.1)}
 const e=[x+dx/d*q+nx*h*b,y+dy/d*q+ny*h*b,u,v];e.a=atan2(v-e[1],u-e[0]);e.k=k;rigLog?.push({n:rigKey,s:[x,y],e:[e[0],e[1]],h:[u,v],g,k,b,l:l1+l2});return e}
function limb(x,y,u,v,l1,l2,pole,w,col,o={}){
 const e=joint(x,y,u,v,l1,l2,pole,o.leg),[ex,ey]=e;u=e[2];v=e[3];const a1=hypot(ex-x,ey-y),a2=hypot(u-ex,v-ey),r=min(a1,a2)*.42,A=[ex+(x-ex)*r/a1,ey+(y-ey)*r/a1],B=[ex+(u-ex)*r/a2,ey+(v-ey)*r/a2],P=[],N=8
 for(let i=0;i<N;i++)P.push([mix(x,A[0],i/N),mix(y,A[1],i/N)]);for(let i=0;i<=N;i++){const t=i/N,s=1-t;P.push([s*s*A[0]+2*s*t*ex+t*t*B[0],s*s*A[1]+2*s*t*ey+t*t*B[1]])}for(let i=1;i<=N;i++)P.push([mix(B[0],u,i/N),mix(B[1],v,i/N)])
 let S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const Z=S.at(-1),m=o.muscle??.1,W=s=>{const q=s/Z;return q<.5?mix(w[0],w[1],q*2)*(1+m*sin(q*2*PI)):mix(w[1],w[2],q*2-1)*(1+m*1.3*sin(min(1,(q*2-1)*1.5)*PI))}
 const U=[],V=[];for(let i=0;i<P.length;i++){const a=P[max(0,i-1)],b=P[min(P.length-1,i+1)],d=hypot(b[0]-a[0],b[1]-a[1])||1,n=[-(b[1]-a[1])/d,(b[0]-a[0])/d],q=W(S[i]);U.push([P[i][0]+n[0]*q,P[i][1]+n[1]*q]);V.unshift([P[i][0]-n[0]*q,P[i][1]-n[1]*q])}
 const a0=atan2(P[1][1]-y,P[1][0]-x),path=()=>{c.beginPath();c.moveTo(...U[0]);for(const p of U)c.lineTo(...p);c.arc(u,v,W(Z),e.a+PI/2,e.a-PI/2,true);for(const p of V)c.lineTo(...p);c.arc(x,y,W(0),a0-PI/2,a0-PI*1.5,true);c.closePath()}
 // outline first, then the skin on top of it: whatever the outline does inside a bend stays hidden
 c.save();c.lineJoin='round';path();c.strokeStyle=K;c.lineWidth=(o.ink??5)*2;c.stroke();c.fillStyle=col[1];c.fill();path();c.clip();c.lineCap='round'
 const tube=(ox,oy,f,q)=>{for(let i=1;i<P.length;i++){const g=W((S[i]+S[i-1])/2);c.beginPath();c.moveTo(P[i-1][0]+ox*g,P[i-1][1]+oy*g);c.lineTo(P[i][0]+ox*g,P[i][1]+oy*g);c.strokeStyle=q;c.lineWidth=g*f;c.stroke()}}
 tube(.55,.75,1.1,col[2]);tube(-.36,-.46,.95,col[0]);c.restore()
 // one soft crease inside the bend
 if(o.crease!==0){const g=W(Z/2),mx=(x+u)/2-ex,my=(y+v)/2-ey,d=hypot(mx,my);if(d>g*.5){const n=[mx/d,my/d];curve([P[12][0]+n[0]*g*.95-n[1]*g*.25,P[12][1]+n[1]*g*.95+n[0]*g*.25,P[12][0]+n[0]*g*.45,P[12][1]+n[1]*g*.45,P[12][0]+n[0]*g*.2+n[1]*g*.3,P[12][1]+n[1]*g*.2-n[0]*g*.3],col[2],max(2,g*.1))}}
 e.path=P;e.W=W;return e}
// points at equal steps along a finished limb: [x,y,angle,half width]
const along=(e,n,a=0,b=1)=>Array.from({length:n},(_,i)=>{const q=(a+(b-a)*(n>1?i/(n-1):.5))*(e.path.length-1),k=min(e.path.length-2,floor(q)),A=e.path[k],B=e.path[k+1];return[mix(A[0],B[0],q-k),mix(A[1],B[1],q-k),atan2(B[1]-A[1],B[0]-A[0])]})
// carry a hand from p to q (k 0..1) round the shoulder s, never through it; via: an angle the way must pass (-PI/2 = overhead)
const swing=(s,p,q,k,via)=>{const a=atan2(p[1]-s[1],p[0]-s[0]),w=v=>((v%TAU)+TAU)%TAU;let d=w(atan2(q[1]-s[1],q[0]-s[0])-a);if(via===undefined?d>PI:w(via-a)>d)d-=TAU;const z=a+d*k,l=mix(hypot(p[0]-s[0],p[1]-s[1]),hypot(q[0]-s[0],q[1]-s[1]),k);return[s[0]+l*cos(z),s[1]+l*sin(z)]}
// ===================== The sea =====================
const W=1920,H=1080,{ceil}=Math
let cam={x:0,y:0,z:1},SCR=0,FLOOR=620,pal='reef',DEEP=30 // SCR: how far the boat has travelled, FLOOR: height of the seabed, DEEP: metres
// Stored still pictures. Only the ones in use are kept: past 128 MB the picture not drawn for the longest time is given back
// (it is drawn again, the same, when a later level needs it). Without this a full export filled the memory of the graphics card.
const LAYER={},USED={};let DRAWN=0,HELD=0
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=128*1048576)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=128*1048576||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// s water from top to bottom · m three far ridges · g seabed · d what grows there · a accents · ray sunlight · low glow from below
const SEA={
 reef:{s:['#d8fff0','#5fdcdc','#2299c0','#12608f'],m:['#46b2cc','#2f8fb4','#21709a'],g:['#fbe6ac','#dcae70','#8a6a5a'],d:'coral',a:['#ff7a8a','#ff9a3a','#c95ad0','#ffd24a'],ray:.75},
 lagoon:{s:['#f6f4b4','#9adca4','#3fa294','#1f6070'],m:['#76bc9e','#4c958e','#327074'],g:['#ecd896','#bd9a5e','#6a5a48'],d:'urn',a:['#e8824a','#f2c46a','#5ab08a','#e85a6a'],ray:.7},
 blue:{s:['#9fe0ff','#3796e6','#1b5cb8','#112f78'],m:['#2f78c4','#2460a4','#1a4480'],g:['#7aa0c4','#4c6c98','#27406a'],d:'rock',a:['#4affd0','#ffd24a','#8ad0ff','#ff8a6a'],ray:.5},
 rust:{s:['#ffe2a8','#f0905a','#a84e5a','#4c2a50'],m:['#c06a5c','#8c4a5a','#5e324e'],g:['#d8985e','#965a40','#4e2e34'],d:'wreck',a:['#d9682e','#8a93a8','#ffb04a','#6ab0a0'],ray:.35},
 kelp:{s:['#f8faa8','#98cc50','#46904c','#1c4a3c'],m:['#74a44c','#4a8242','#2f5e3a'],g:['#a4a44e','#666e3a','#343f2c'],d:'kelp',a:['#b8d84a','#6aa83a','#e8c24a','#ff9a5a'],ray:.8},
 ruins:{s:['#b8f6e6','#46b0a6','#22707c','#123c50'],m:['#4a9c9c','#30747e','#205260'],g:['#d4caa6','#928a74','#4c4c50'],d:'column',a:['#f2ead0','#e85a4a','#4ab0d0','#ffd24a'],ray:.4},
 night:{s:['#1a2c74','#0f1b50','#0a1236','#060a24'],m:['#22347a','#182660','#101a44'],g:['#44509a','#2c3570','#161c40'],d:'rock',a:['#6ff0ff','#b88aff','#4a6ae0','#ff8ad0'],ray:0,star:1},
 glow:{s:['#12626a','#0c4048','#082a34','#051620'],m:['#17666c','#104a54','#0a323e'],g:['#3a7a76','#22504e','#0f2a2e'],d:'shroom',a:['#ffe27a','#8dff9a','#ffb04a','#6ff0ff'],ray:0,star:1},
 ice:{s:['#ffffff','#b8ecf8','#66b8e2','#2c78b4'],m:['#8accea','#62aad4','#4486b4'],g:['#f2fbff','#b0d4e8','#648fb6'],d:'crystal',a:['#e8fbff','#9fe0fa','#c9b8ff','#ffd9ec'],ray:.7},
 jelly:{s:['#ffa8d4','#c052d0','#62289a','#280f52'],m:['#a043b4','#74309a','#4c2074'],g:['#c06ab0','#7a3c88','#3c1e56'],d:'shroom',a:['#ff8ae0','#ffd24a','#6ff0ff','#b88aff'],ray:.25,star:1},
 mud:{s:['#efe49a','#a8a254','#626238','#2e3226'],m:['#8e8a4c','#6a6a3e','#474a30'],g:['#c2b06a','#7e7444','#3e3c2a'],d:'anchor',a:['#d9b04a','#8a93a8','#c9682e','#5a8a5a'],ray:.4},
 grave:{s:['#ffbe84','#cc4e4c','#701f46','#2c1030'],m:['#a04452','#742f4c','#4c1f3e'],g:['#a8685e','#6e404a','#38222e'],d:'vent',a:['#ff7a2a','#ffd24a','#8a93a8','#e8463a'],ray:.1,low:'#ff5a1e'},
 hadal:{s:['#16263a','#0c1826','#070f1a','#03070e'],m:['#1c3046','#132234','#0b1624'],g:['#3e5268','#26364a','#101a28'],d:'bone',a:['#cfe0e8','#8fb0c0','#5a7a90','#e8f4f8'],ray:0},
 dread:{s:['#1a0f38','#30124a','#561440','#1c0a20'],m:['#3a1c50','#2a143e','#1a0c2a'],g:['#5e4668','#3a2a48','#1a1226'],d:'bone',a:['#d8c8e0','#a08ab0','#ff5a7a','#8dffe0'],ray:0,low:'#e0205a',star:.7},
 dawn:{s:['#fff8d0','#a8f0dc','#46c0d4','#2484b4'],m:['#6accd4','#46aac4','#3088ae'],g:['#fff0c0','#e8bc80','#9a7660'],d:'coral',a:['#ff7a8a','#ffb03a','#d86ae0','#7ae0a0'],ray:.9}
}
const lit=(co,k)=>{const n=parseInt(co.slice(1),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
// one thing on the seabed. (0,0) = where it stands, h = height, flat: silhouette colour
function grow(d,sd,h,a,flat){
 const R=i=>rand(sd*7+i),A=i=>flat||a[floor(R(i)*a.length)],ink=flat?null:K,lw=3
 if(d==='coral'){const k=floor(R(1)*4)
  if(k===0){const co=A(2),br=(x,y,an,l,w,n)=>{const u=x+cos(an)*l,v=y+sin(an)*l;if(!flat)line(x,y,u,v,K,w+5);TODO.push([x,y,u,v,w,co]);if(n>0)for(const s of [-1,1])br(u,v,an+s*(.35+.25*R(n+s+4)),l*.74,w*.72,n-1);else TODO.push([u,v,u,v,w*1.35,co])};TODO=[];br(0,6,-PI/2+.2*(R(3)-.5),h*.36,h*.1,3);for(const [x,y,u,v,w,q] of TODO)line(x,y,u,v+.1,q,w);if(!flat)for(const [x,y,u,v,w] of TODO)line(x-w*.18,y,u-w*.18,v+.1,'#ffffff33',w*.3)}
  else if(k===1){for(let i=0;i<5;i++){const x=(i-2)*h*.15,l=h*(.5+.5*R(i+5)),w=h*.12,co=A(9);box(x-w/2,-l,w,l+6,flat||hor(x-w/2,w,lit(co,.25),co,lit(co,-.35)),ink,lw,w*.4);dot(x,-l+3,w*.42,flat||lit(co,-.55),ink,2,w*.2)}}
  else if(k===2){const co=A(2),r=h*.42;c.beginPath();c.arc(0,-r*.5,r,PI*.92,TAU+.08*PI);c.closePath();paint(flat||radial(0,-r*.6,r*1.1,lit(co,.35),co,lit(co,-.4)),ink,lw);if(!flat)for(let i=0;i<7;i++)curve([-r*.8+i*r*.26,-r*.3,-r*.7+i*r*.24,-r*.8,-r*.4+i*r*.14,-r*1.3],lit(co,-.35)+'99',3)}
  else{const co=A(2);for(let i=-3;i<=3;i++){const q=i*.24;poly([0,4,sin(q-.1)*h,-cos(q-.1)*h,sin(q+.1)*h,-cos(q+.1)*h],flat||(i%2?co:lit(co,.2)),ink,lw)}if(!flat)for(const r of [.5,.75]){c.beginPath();c.arc(0,0,h*r,-PI/2-.8,-PI/2+.8);paint(null,lit(co,-.3)+'88',3)}}}
 else if(d==='urn'){if(R(1)<.5){const co=A(2),r=h*.3;push(0,-r*.7,(R(3)-.5)*1.6);blob([-r*.45,-r*1.5,-r*.4,-r*.9,-r,-r*.1,-r*.5,r*.9,r*.5,r*.9,r,-r*.1,r*.4,-r*.9,r*.45,-r*1.5],flat||hor(-r,2*r,lit(co,.3),co,lit(co,-.45)),ink,lw);if(!flat){for(const y of [-.35,.25])curve([-r*.92,r*y,0,r*(y+.16),r*.92,r*y],'#fff3d088',4);for(const s of [-1,1])curve([s*r*.42,-r*1.2,s*r*1.02,-r*1.05,s*r*.86,-r*.42],K,7),curve([s*r*.42,-r*1.2,s*r*1.02,-r*1.05,s*r*.86,-r*.42],co,3)}pop()}else grow('rock',sd,h*.6,a,flat)}
 else if(d==='rock'){const w=h*(.9+.7*R(1)),co=flat||'#7a86b0';poly([-w/2,8,-w*.42,-h*.5,-w*.16,-h*(.8+.2*R(2)),w*.12,-h,w*.36,-h*.62,w/2,8],flat||grad(-w/2,-h,w,h,lit(a[2],.15),lit(a[2],-.4),lit(a[2],-.7)),ink,lw);if(!flat)poly([-w*.42,-h*.5,-w*.16,-h*.85,-w*.05,-h*.5,-w*.2,8,-w/2,8],'#ffffff22')}
 else if(d==='wreck'){if(R(1)<.55){const w=h*2.1;poly([-w/2,8,-w*.56,-h*.62,-w*.2,-h*.5,w*.44,-h*.86,w*.38,8],flat||vert(-h,h,'#a8603e','#6a3a34','#3a2028'),ink,lw+1);if(!flat){for(let i=0;i<4;i++)dot(-w*.32+i*w*.2,-h*.3-i*h*.05,h*.06,'#2a1420',K,3);line(-w*.5,-h*.2,w*.4,-h*.34,'#e8d0a055',5);line(-w*.1,-h*.55,-w*.02,-h*1.3,K,9);line(-w*.1,-h*.55,-w*.02,-h*1.3,'#8a5a3a',4)}}else{for(let i=0;i<5;i++){const x=(i-2)*h*.3;for(const [q,l] of flat?[[flat,h*.08]]:[[K,h*.12],['#8a5a3a',h*.07]])curve([x,8,x-h*.16,-h*.5,x+h*.1,-h*(1-.1*abs(i-2))],q,l)}for(const [q,l] of flat?[[flat,h*.08]]:[[K,h*.13],['#6a4230',h*.08]])line(-h*.7,0,h*.72,-4,q,l)}}
 else if(d==='kelp'){for(let i=0;i<3;i++){const x=(i-1)*h*.09,l=h*(.7+.3*R(i)),co=A(i+4),p=[];for(let j=0;j<=7;j++)p.push(x+sin(j*1.1+R(i)*6)*h*.035*(j/3),-l*j/7);if(!flat)curve(p,K,13);curve(p,co,8);for(let j=1;j<14;j++){const u=j/14*(p.length/2-1),q=floor(u),X=mix(p[q*2],p[min(p.length-2,q*2+2)],u-q),Y=mix(p[q*2+1],p[min(p.length-1,q*2+3)],u-q),s=j%2?1:-1;blob([X,Y,X+s*26,Y-16,X+s*48,Y-8,X+s*24,Y+5],co,ink,2.2,.4)}}}
 else if(d==='column'){const w=h*.2,k=R(1);if(k<.6){const l=k<.3?h:h*.6;box(-w/2,-l,w,l+6,flat||hor(-w/2,w,'#fffbe8','#d9ceb0','#8a8272'),ink,lw);if(!flat)for(let i=1;i<4;i++)line(-w/2+i*w/4,-l+6,-w/2+i*w/4,0,'#6a625588',3);box(-w*.8,-12,w*1.6,18,flat||'#d9ceb0',ink,lw,3);if(k<.3)box(-w*.8,-l-14,w*1.6,18,flat||'#f2ead0',ink,lw,3);else if(!flat)poly([-w/2,-l,-w*.2,-l-16,w*.1,-l+2,w*.3,-l-10,w/2,-l],'#d9ceb0',K,lw)}else{for(const s of [-1,1])box(s*h*.36-w/2,-h*.8,w,h*.8+6,flat||hor(s*h*.36-w/2,w,'#fffbe8','#d9ceb0','#8a8272'),ink,lw);box(-h*.52,-h*.92,h*1.04,h*.13,flat||'#f2ead0',ink,lw);poly([-h*.56,-h*.92,0,-h*1.18,h*.56,-h*.92],flat||'#e4dabc',ink,lw)}}
 else if(d==='shroom'){for(let i=0;i<3;i++){const x=(i-1)*h*.3,l=h*(.45+.55*R(i)),co=A(i+3),p=[x,6,x+h*.05,-l*.5,x-h*.02,-l];if(!flat)curve(p,K,13);curve(p,flat||lit(co,-.45),7);c.beginPath();c.ellipse(x-h*.02,-l,h*.17,h*.13,0,PI,TAU);c.closePath();paint(flat||vert(-l-h*.13,h*.15,lit(co,.4),co),ink,lw);if(!flat)lite(x-h*.02,-l,h*.4,co,.7)}}
 else if(d==='crystal'){for(let i=0;i<4;i++){const q=(i-1.5)*.3+.1*(R(i)-.5),l=h*(.55+.45*R(i+3)),w=h*.13;push((i-1.5)*h*.13,6,q);poly([-w/2,0,-w/2,-l*.82,0,-l,w/2,-l*.82,w/2,0],flat||grad(-w/2,-l,w,l,'#ffffff','#a8e4fa','#5a9cd0'),ink,lw);if(!flat)poly([-w*.3,-8,-w*.3,-l*.8,-w*.02,-l*.9,-w*.02,-8],'#ffffff77');pop()}}
 else if(d==='anchor'){if(R(1)<.45){push(0,0,.3+.4*R(2),h/200);for(const [q,l] of flat?[[flat,20]]:[[K,32],['#8a93a8',20]]){line(0,-20,0,-170,q,l);line(-50,-140,50,-140,q,l*.8);curve([-80,-60,-50,0,0,10,50,0,80,-60],q,l)}dot(0,-186,18,null,flat||K,flat?10:14);if(!flat)dot(0,-186,18,null,'#8a93a8',7);pop()}else if(R(1)<.7){box(-h*.4,-h*.44,h*.8,h*.5,flat||hor(-h*.4,h*.8,'#c97a4a','#8a4a34','#4a2a2c'),ink,lw,h*.1);if(!flat)for(const x of [-.2,.2])box(h*x-5,-h*.44,10,h*.5,'#5a3a34',K,2)}else grow('rock',sd,h*.5,['#a89a5a','#a89a5a','#a89a5a'],flat)}
 else if(d==='vent'){const w=h*.34;poly([-w,8,-w*.5,-h*.7,-w*.34,-h,w*.3,-h*.96,w*.5,-h*.6,w,8],flat||hor(-w,2*w,'#8a5a5e','#5a3644','#2c1a28'),ink,lw);if(!flat){curve([-w*.1,-h*.95,0,-h*.5,-w*.2,0],'#ff7a1e',6);curve([-w*.1,-h*.95,0,-h*.5,-w*.2,0],'#ffd24a',2.4);lite(0,-h,h*.45,'#ff7a1e',.8)}}
 else if(d==='bone'){if(R(1)<.6){for(let i=0;i<4;i++){const x=(i-1.5)*h*.3;for(const [q,l] of flat?[[flat,h*.07]]:[[K,h*.12],['#e8dcc8',h*.075]])curve([x,8,x-h*.2,-h*.45,x+h*.14,-h*(1-.08*i)],q,l)}}else{push(0,-h*.2);dot(0,0,h*.26,flat||radial(0,0,h*.27,'#fff8e8','#d9cbb4','#8a7a78'),ink,lw,h*.21);if(!flat){dot(-h*.1,0,h*.06,'#2a1a2a');dot(h*.09,0,h*.06,'#2a1a2a')}box(-h*.13,h*.12,h*.26,h*.1,flat||'#d9cbb4',ink,lw,4);pop()}}
}
let TODO=[]
const TW0=2600
const ridge=(p,k)=>layer('rg'+p+k,TW0,620,()=>{const S=SEA[p],co=S.m[k],n=[7,9,11][k],base=[250,190,130][k];
 const yy=x=>620-base-[70,54,40][k]*(sin(x/TW0*TAU*2+k*2)+.5*sin(x/TW0*TAU*5+k));for(let i=0;i<n;i++){const x=(i+.3+.5*rand(i+k*9))*TW0/n,h=[230,200,160][k]*(.6+.7*rand(i*3+k));for(const o of [0,-TW0,TW0])if(x+o>-400&&x+o<TW0+400){push(x+o,yy(x)+12,.06*(rand(i)-.5),rand(i*5)<.5?-1:1,1);grow(S.d,i*3+k*31,h,S.a,co);pop()}}
 const P=[0,620];for(let x=0;x<=TW0;x+=40)P.push(x,yy(x));P.push(TW0,620);poly(P,vert(620-base-90,base+90,lit(co,.12),co))})
const bedPic=p=>layer('bed'+p,TW0,760,()=>{const S=SEA[p],yy=x=>470-20*sin(x/TW0*TAU*3)-9*sin(x/TW0*TAU*7+1),n=15
 for(let i=0;i<n;i++){const x=(i+.2+.6*rand(i*3))*TW0/n,h=(S.d==='kelp'?380:S.d==='column'?250:130)*(.6+.7*rand(i*7));for(const o of [0,-TW0,TW0])if(x+o>-350&&x+o<TW0+350){push(x+o,yy(x)+10,0,rand(i*5)<.5?-1:1,1);grow(S.d,i*11+5,h,S.a);pop()}}
 const P=[-10,760];for(let x=-10;x<=TW0+10;x+=20)P.push(x,yy(x));P.push(TW0+10,760);poly(P,vert(440,320,...S.g),K,5);const Q=[];for(let x=-10;x<=TW0+10;x+=20)Q.push(x,yy(x)+9);curve(Q,'#ffffff44',5)
 for(let i=0;i<70;i++){const x=rand(i*3)*TW0,y=yy(x)+20+200*rand(i*7),r=4+15*rand(i*11);blob([x-r,y,x-r*.4,y-r*.6,x+r*.7,y-r*.5,x+r,y+r*.2,x,y+r*.5],i%3?lit(S.g[1],-.18):lit(S.g[0],.1),i%2?K+'66':null,2)}
 for(let i=0;i<26;i++){const x=rand(i*5+2)*TW0,y=yy(x)+30+90*rand(i*9);curve([x-40,y,x,y-6,x+40,y+1],'#ffffff22',4)}})
const tileX=(sc,w)=>-(((sc%w)+w)%w)
function haze(y,h,col,a){box(0,y,1920,h,(()=>{const g=c.createLinearGradient(0,y,0,y+h),k=round(a*255).toString(16).padStart(2,'0');g.addColorStop(0,col+'00');g.addColorStop(1,col+k);return g})())}
function fish(x,y,s,co,d=1,ph=0){push(x,y,0,s*d,s);const w=.35*sin(T*11+ph);poly([-13,0,-24,-8+8*w,-21,0+4*w,-24,8+8*w],lit(co,-.2),K,1.8);blob([-15,0,-6,-9,8,-7,16,0,8,7,-6,9],co,K,2,.5);dot(8,-2,2.4,'#fff',K,1);dot(8.6,-2,1.1,K);line(-1,-6,-1,6,'#ffffff66',2);pop()}
function bubbles(x,y,n,o={}){const h=o.h??260,w=o.w??30,sp=o.sp??.45,r=o.r??7,a=o.a??1;for(let i=0;i<n;i++){const e=(T*sp*(.7+.6*rand(i*3))+rand(i*7+floor(x)))%1,X=x+(rand(i+floor(x))-.5)*w+10*sin(e*12+i)-(o.drift??50)*e*e;bub(X,y-h*e,r*(.4+.9*rand(i*5))*(.5+.6*e),a*(1-E(.75,1,e)))}}
function bub(x,y,r,a=1){if(a<=.02||r<.6)return;dot(x,y,r,'#e8fbff'+(a>.6?'44':'22'),r>4?'#dff8ff':'#dff8ffcc',max(1.1,r*.16));if(r>3)dot(x-r*.35,y-r*.38,r*.24,'#ffffff')}
function water(p,o={}){ // everything behind the boat
 pal=p;const S=SEA[p],z=cam.z,dy=clamp(-(cam.y)*.12,-90,90)
 c.drawImage(layer('sea'+p,64,1080,()=>{const g=c.createLinearGradient(0,0,0,1080);S.s.forEach((q,i)=>g.addColorStop([0,.3,.66,1][i],q));box(0,0,64,1080,g)}),0,0,W,H)
 const ray=o.ray??S.ray;if(ray>0){adding(()=>{for(let i=0;i<8;i++){const x=((i*290-SCR*.05-cam.x*.05)%2320+2320)%2320-200,q=.5+.5*sin(T*.5+i*1.7),w=60+60*rand(i);alpha(ray*(.08+.13*q));poly([x,-20,x+w,-20,x+w*2.3-240,980,x-w*.6-240,980],vert(0,960,S.s[0],S.s[0]+'00'))}});lite(960-cam.x*.03,-160+dy,900,S.s[0],.45*ray)}
 if(S.star)for(let i=0;i<70;i++){const x=((rand(i*3)*2100-SCR*(.03+.05*rand(i))-cam.x*.08)%2100+2100)%2100-90,y=rand(i*7)*1000+dy+12*sin(T*.6+i),q=.4+.6*sin(T*1.6+i*2);if(q>0)lite(x,y,7+16*rand(i*5),S.a[i%4],q*.8*S.star)}
 const hz=540+(min(FLOOR,1200)-cam.y)*z
 for(let k=0;k<3;k++){const f=[.09,.17,.3][k],s=(.82+.2*z)*(1+k*.06),w=TW0*s,y=mix(960+dy*.6,hz+60,o.open?0:.35+.2*k)+(o.open?[60,110,170][k]:0),im=ridge(p,k),sc=(SCR*f+cam.x*f*z)*1;let x=tileX(sc,w);for(;x<W;x+=w)c.drawImage(im,x,y-620*s,w,620*s);box(0,y-1,W,max(0,H-y+2),S.m[k]);haze(y-300*s,300*s,S.s[2],.34)
  if(k===1)for(let g=0;g<3;g++){const co=S.a[(g+1)%4],bx=((g*900+400-SCR*.12+T*(g%2?26:-18)-cam.x*.2)%2700+2700)%2700-380,by=250+g*170+dy;if(!(o.nofish||['hadal','dread','night'].includes(p)))for(let i=0;i<9;i++)fish(bx+(i%3)*54+30*(rand(i)-.5)+(i*17),by+(i%4)*30+10*sin(T*1.6+i),.62+.2*rand(i),co,g%2?1:-1,i)}}
 if(S.low)haze(560,520,S.low,.4+.08*sin(T*2))
}
function seabed(p){if(FLOOR>2000)return;const im=bedPic(p),x0=cam.x-960/cam.z,x1=cam.x+960/cam.z;let x=tileX(SCR,TW0)+floor(x0/TW0)*TW0;for(;x<x1;x+=TW0)if(x+TW0>x0)c.drawImage(im,x,FLOOR-470,TW0,760);box(x0-10,FLOOR+288,x1-x0+20,1600,SEA[p].g[2])}
// long live kelp in front of and behind the boat
function kelpForest(front,n=9,co=['#5f9a3a','#3f7a34']){const sp=front?1.35:.72;for(let i=0;i<n;i++){const w=3400,x=((i*w/n+190*rand(i*3)-SCR*sp)%w+w)%w-1700+(front?0:80)+cam.x*(1-(front?1.35:.72))*.5,h=1500,q=front?1.3:.9,p=[];for(let j=0;j<=10;j++)p.push(x+sin(T*.9-j*.55+i)*j*7*q,FLOOR+30-h*j/10);curve(p,K,17*q);curve(p,co[front?1:0],11*q);for(let j=1;j<22;j++){const u=j/22*10,a=min(9,floor(u)),X=mix(p[a*2],p[a*2+2],u-a),Y=mix(p[a*2+1],p[a*2+3],u-a),s=j%2?1:-1,f=8*sin(T*1.4-j*.5+i);blob([X,Y,X+s*38*q,Y-22+f,X+s*74*q,Y-6+f,X+s*36*q,Y+9+f*.4],co[(j+i)%2],K,2.6,.4)}}}
function jellyfish(x,y,s,co,ph=0){const q=.5+.5*sin(T*2.4+ph);push(x,y-14*q*s,.1*sin(T+ph),s);lite(0,-10,120,co,.7);for(let i=0;i<5;i++)curve([-28+i*14,6,-30+i*15+10*sin(T*2+i+ph),50,-26+i*13-10*sin(T*2+i+ph),100+10*i%3],lit(co,.3)+'cc',5);c.beginPath();c.ellipse(0,0,46-7*q,38+9*q,0,PI,TAU);c.quadraticCurveTo(30,14,20,4);c.quadraticCurveTo(8,14,0,4);c.quadraticCurveTo(-8,14,-20,4);c.quadraticCurveTo(-30,14,-46+7*q,0);c.closePath();paint(vert(-46,60,lit(co,.55),co)+'',K,3.4);for(let i=0;i<3;i++)dot(-20+i*20,-20-8*(i%2),5,'#ffffff99');pop()}
function mine(x,y,s=1,ch=300){push(x,y+6*sin(T*1.2+x),.08*sin(T+x),s);line(0,30,0,ch,K,9);c.save();c.setLineDash([12,7]);line(0,30,0,ch,'#8a93a8',5);c.restore();for(let i=0;i<8;i++){const a=i*PI/4+.2;line(32*cos(a),32*sin(a),49*cos(a),49*sin(a),K,13);line(32*cos(a),32*sin(a),47*cos(a),47*sin(a),'#e8463a',7)}dot(0,0,36,radial(0,0,37,'#7d88a4','#3f4866','#20263e'),K,4);dot(0,-2,8,sin(T*6+x)>0?'#ff4a3a':'#6a1a1a',K,2.4);if(sin(T*6+x)>0)lite(0,-2,50,'#ff4a3a',.8);pop()}
function weather(o={}){ // marine snow and near bubbles, in screen space
 const n=o.snow??60,S=SEA[pal];for(let i=0;i<n;i++){const z=.5+rand(i*3),x=((rand(i*7)*2200-SCR*(.4+.7*z)*cam.z-cam.x*z*.4)%2200+2200)%2200-140,y=((rand(i*11)*1250+T*14*z-cam.y*z*.3)%1250+1250)%1250-80;dot(x,y,1.3+1.8*z,'#ffffff'+(z>1?'88':'55'))}
 if(o.fore!==0){const S=SEA[pal],im=ridge(pal,2),w=TW0*2.2,x=tileX(SCR*1.7*cam.z,w*1.9);if(o.fore)c.save(),alpha(.9),c.drawImage(im,x,820,w,1000),c.restore()}
}
// underwater blast: flash, rolling bubbles, torn scraps
function uboom(x,y,t,r,sd=0){if(t<0||t>1.7)return;const u=1-exp(-8*t);if(t<.4){const k=(1-t/.4)**2;lite(x,y,r*4,'#ffd27a',.8*k);dot(x,y,r*(.5+1.1*u),'#fff6d0'+(t<.12?'':'aa'),null)}
 spr('ex1',x,y,r*2.3*(.4+.7*u),0,sd+t,1-E(.12,.4,t));if(t<.5)shock(x,y,t,r*2.6,'#e8fbff')
 for(let i=0;i<20;i++){const a=rand(i+sd)*TAU,d=r*(.3+1.2*rand(i*3+sd))*u,q=r*(.1+.2*rand(i*7+sd))*(1+.6*t);bub(x+cos(a)*d+8*sin(t*6+i),y+sin(a)*d*.8-150*t*t-60*t,q*(1-E(1,1.7,t)*.6),1-E(.9,1.7,t))}}
const splashBub=(t0,x,y,s=1,n=16)=>{const q=T-t0;if(q<0||q>1.5)return;for(let i=0;i<n;i++){const a=rand(i+t0)*TAU,d=(40+130*rand(i*3+t0))*s*(1-exp(-4*q));bub(x+cos(a)*d,y+sin(a)*d*.7-110*q-90*q*q,(4+11*rand(i*7))*s,1-E(.7,1.5,q))}}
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
 const v=p.prev,q=v.st?stBall(v.st):[p.x,p.y],x=q[0],y=q[1]-r,u=E(p.t0,p.t0+HANDT,T),a=handsAt(v,k,r,sd,x,y,n+1),A0=atT(p.t0,()=>handsAt(v,k,r,sd,x,y,n+1)),B0=atT(p.t0,()=>pose(p,k,sd,cx,cy))
 return H.map((h,i)=>{const e=B0[i][2]-A0[i][2],z=mix(a[i][2]+e-da(e,0),h[2],u),l=mix(hypot(a[i][0],a[i][1]),hypot(h[0],h[1]),u);return[l*cos(z),l*sin(z),z]})}
// a countryball with its hands. p: {x,y (feet),k,act,mood,st,d,t0,prev}, everything in the frame of the boat
function crewBall(n,p,o={}){
 const sd=ALL.indexOf(n),r=o.r??21,k=r/19,run=p.k==='run'?1:p.k==='climb'?.35:0,act=p.act,d=o.d??p.d,m=o.mood??p.mood??0
 let air=p.air||0;if(act==='cheer')air+=16*abs(sin(T*6+sd));if(act==='wave')air+=5*abs(sin(T*8+sd))
 const step=T*15+sd*1.7,hop=(abs(sin(step))*7*run+air)*k,sq=run*(.16*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.016*sin(T*3.6+sd*2),cx=p.x,cy=p.y-r*(1-sq)-hop
 const u=p.t0===undefined?1:E(p.t0,p.t0+.3,T),H=handsAt(o.d?{...p,d}:p,k,r,sd,cx,cy)
 const tilt=act==='pull'?-.3*d+.08*sin(T*6+sd):act==='push'?.2*d:act==='lie'?1.2:act==='brace'?.12*sin(T*20+sd):0
 const hard=['hammer','saw','wrench','plank','tube'].includes(act)||['crank','valve'].includes(p.st&&STN[p.st][2]),g=o.gear??(HATS[n]??(hard?'hard':act==='pot'||act==='tray'||p.st&&STN[p.st][2]==='stove'?'chef':0))
 const A=[0,1].map(i=>arm(n,i,cx,cy,k,[cx+H[i][0],cy+H[i][1]],p.k==='climb'?[i?-1:1,.2]:[.35*clamp(H[i][0]/12,-1,1),1]))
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
// ===================== Materials and fittings (from the fortress episodes) =====================
function planks(x,y,w,h,a='#9a6238',b='#6d3f24',s=17){box(x,y,w,h,vert(y,h,a,b));for(let i=y+s;i<y+h;i+=s)line(x,i,x+w,i,'#2a141255',1.6);for(let i=0;i<w*h/2600;i++){const u=x+rand(i*7+w)*w,v=y+4+floor(rand(i*11)*h/s)*s;line(u,v,u,v+s-5,'#2a141244',1.5)}}
function bricks(x,y,w,h,a='#8d94a8',b='#5a6078',bw=26,bh=15){box(x,y,w,h,vert(y,h,a,b));for(let j=0,v=y;v<y+h;v+=bh,j++){line(x,v,x+w,v,'#ffffff26',1.4);for(let u=x+(j%2?bw*.4:bw);u<x+w;u+=bw)line(u,v,u,v+bh,'#1a142a55',1.6)}for(let i=0;i<w*h/1100;i++){const j=floor(rand(i*5+w)*h/bh),u=x+floor(rand(i*3)*w/bw)*bw+(j%2?bw*.4:bw)-bw;if(u>x&&u+bw<x+w&&y+j*bh+bh<y+h)box(u+1,y+j*bh+1,bw-3,bh-2,i%2?'#ffffff1c':'#1a142a2c')}}
function log(x,y,w,r,col=['#c08a52','#8a5a34','#5a3622']){box(x,y-r,w,2*r,vert(y-r,2*r,...col),K,2.4,r*.6);for(let i=0;i<w/34;i++)line(x+10+i*34+8*rand(i),y-r*.3,x+26+i*34,y-r*.2,'#3a201688',1.5)}
function pole(x,y0,y1,r,col=['#e0c070','#b98f44','#7a5a2a'],bamboo=1){const h=y1-y0;box(x-r,y0,2*r,h,hor(x-r,2*r,...col),K,2.3,r*.5);if(bamboo)for(let v=y0+20;v<y1-6;v+=34){line(x-r,v,x+r,v,'#5a4018',2.4);line(x-r,v-2.4,x+r,v-2.4,'#fff0b066',1.3)}}
function beam2(x,y,u,v,w,col='#a8703e'){line(x,y,u,v,K,w+4.4);line(x,y,u,v,col,w);line(x,y-w*.22,u,v-w*.22,'#ffffff26',w*.22)}
function lash(x,y,r=8){for(let i=-1;i<2;i++)line(x-r,y+i*4+2,x+r,y+i*4-2,'#e8d8a8',2.6);dot(x,y,r+1,null,'#3a201655',1.5)}
function rivets(x0,x1,y,s=16){for(let x=x0;x<=x1;x+=s)dot(x,y,1.9,'#ffffff77',K,.8)}
function stripes(x,y,w,h,a='#ffcf3a',b='#2a2436'){box(x,y,w,h,a,K,2);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.7)poly([x+i,y+h,x+i+h*.85,y+h,x+i+h*1.7,y,x+i+h*.85,y],b);pop()}
function barrel(x,y,s=1,co='#a8672f'){push(x,y,0,s);blob([-13,0,-16,-15,-13,-30,13,-30,16,-15,13,0],hor(-16,32,'#d99a55',co,'#5a3018'),K,2.4,.4);line(-15,-9,15,-9,'#4a4358',3);line(-15,-22,15,-22,'#4a4358',3);pop()}
function sack(x,y,s=1,co='#cdb283'){push(x,y,0,s);blob([-14,0,-17,-12,-9,-23,9,-23,17,-12,14,0],co,K,2.2,.6);curve([-6,-22,0,-27,6,-22],K,2);line(-7,-10,6,-8,'#7a5a3a88',1.6);pop()}
function hangLamp(x,y,l=16){line(x,y,x,y+l,K,2.4);poly([x-13,y+l+9,x+13,y+l+9,x+6,y+l,x-6,y+l],'#e8842a',K,2.2);dot(x,y+l+10,4.4,'#fff3c0',K,1.4)}
function gear2(x,y,r,a,col='#c9a03e',n=9){push(x,y,a);c.beginPath();for(let i=0;i<n*4;i++){const q=i*TAU/(n*4),z=i%4<2?r:r*.8;c.lineTo(z*cos(q),z*sin(q))}c.closePath();paint(col,K,2.6);dot(0,0,r*.5,'#8a93a8',K,2);dot(0,0,r*.16,K);pop()}
function flagOf(n,x,y,w,o={}){const im=flags[n],m=7,h=w*.68;push(x,y);if(o.pole)line(0,4,0,-(o.pole),K,4.4),line(0,4,0,-o.pole,'#e0d0a8',2.2);const Y0=o.pole?-o.pole+1:0,d=o.d??1;c.scale(d,1)
 const P=i=>2.6*sin(T*5+(o.sd??0)-i*.8)*(i/m)*(w/34);c.beginPath();c.moveTo(0,Y0);for(let i=1;i<=m;i++)c.lineTo(i*w/m,Y0+P(i));for(let i=m;i>=0;i--)c.lineTo(i*w/m,Y0+h+P(i));c.closePath();paint('#fff',K,Math.max(1.8,w*.07));for(let i=0;i<m;i++){c.save();c.transform(1,(P(i+1)-P(i))/(w/m),0,1,0,0);const x0=i*w/m;c.drawImage(im,i*im.width/m,0,im.width/m,im.height,x0-.3,Y0+P(i)-x0*(P(i+1)-P(i))/(w/m),w/m+.6,h);c.restore()}pop()}
function flagLine(x0,y0,x1,y1,sag,list,w=26){wire(x0,y0,x1,y1,sag*2,K,2.6);const n=list.length;list.forEach((k,i)=>{const u=(i+.5)/n,x=mix(x0,x1,u),y=mix(y0,y1,u)+4*sag*u*(1-u);push(x,y,.08*sin(T*3+i));box(-w/2-1.4,-1,w+2.8,w*.68+2.8,K);c.drawImage(flags[k],-w/2,.4,w,w*.68);pop()})}
const shelf=(x,y,w,co='#8a5228')=>box(x,y,w,7,co,K,2)
function flame(x,y,w,h,sd=0){lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}}
function antenna(x,y,h,on=1){beam2(x,y,x,y-h,6,'#cfd8ea');for(let i=1;i<5;i++)line(x-16+i*2,y-h*i/5,x+16-i*2,y-h*i/5,K,5),line(x-16+i*2,y-h*i/5,x+16-i*2,y-h*i/5,'#cfd8ea',2.4);const b=on&&sin(T*6)>0;dot(x,y-h,6,b?'#ff4a3a':'#8a2a2a',K,2);if(b)lite(x,y-h,46,'#ff4a3a',.8)}
// ===================== The submarine =====================
// Units: the floor of the first cabin is y=0, up is negative. The boat always swims to the right; the sea moves.
const RH=136
let L=1,power=()=>1,stage=()=>1,lost={},flood={},doors={},rock={},SX=0,SY=0,PIT=0,UPS={}
// key, x0, x1, floor, from level, to level, where the module docks from
const PL=[['cab',-110,110,0,1,99,[0,1]],['dome',116,268,0,2,99,[1,0]],['lock',-184,-116,0,3,99,[-1,0]],['aft',-374,-190,0,3,9,[-1,0]],['eng',-566,-380,0,4,9,[-1,0]],
 ['gal',-120,120,-RH,5,99,[0,-1]],['tow',-58,58,-2*RH,5,99,[0,-1]],['torp',-28,234,RH,6,99,[0,1]],['dock',-264,-34,RH,7,99,[0,1]],
 ['med',-334,-126,-RH,10,99,[-1,-.4]],['gard',126,318,-RH,10,99,[1,-.4]],['coil',-262,-64,-2*RH,11,99,[-.3,-1]],['bay',-506,-270,RH,12,99,[-1,.3]],
 ['core',-548,-340,-RH,13,99,[-1,-.3]],['map',64,254,-2*RH,13,99,[.4,-1]]]
const RM=k=>PL.find(r=>r[0]===k),alive=r=>L>=r[4]&&L<=r[5]&&!(lost[r[0]]>=1),S1=r=>r[4]<L?1:stage(r[0])
const PX=-20,PY=-40 // the boat turns round this point
let SP=[0,0,0]
const toW=(x,y,P=[SX,SY,PIT])=>{const u=x-PX,v=y-PY,a=P[2];return[P[0]+PX+u*cos(a)-v*sin(a),P[1]+PY+u*sin(a)+v*cos(a)]}
const toS=(x,y,P=[SX,SY,PIT])=>{const u=x-P[0]-PX,v=y-P[1]-PY,a=-P[2];return[PX+u*cos(a)-v*sin(a),PY+u*sin(a)+v*cos(a)]}
const subPose=(lv,t)=>{const p=lv.sub?.(t)||[0,0,0],b=lv.calm??1;return[p[0]+7*b*sin(t*.6+lv.i),p[1]+10*b*sin(t*1.05+lv.i*2),(p[2]||0)+.013*b*sin(t*.8+lv.i)]}
const subPush=()=>{push(SX+PX,SY+PY,PIT);c.translate(-PX,-PY)}
const slideOf=r=>{const s=S1(r);if(s>=1)return[0,0];const e=(1-s)**2,d=r[6];return[d[0]*1150*e,d[1]*900*e]}
// ---------- Rooms ----------
const FLOORS={cab:['#c98a4e','#7a4a2c'],def:['#aab6cc','#56627e']}
const tiles=(w,a,b,n=26)=>{box(0,-RH,w,RH,vert(-RH,RH,a,b));for(let x=n;x<w;x+=n)line(x,-RH,x,-7,'#ffffff1c',2);for(let y=-RH+30;y<-8;y+=30)line(0,y,w,y,'#0a103a22',2)}
const gauge=(x,y,r,v=.5)=>{dot(x,y,r,'#f4f0e0',K,2.4);for(let i=0;i<5;i++){const a=PI*.8+i*PI*.35;line(x+cos(a)*r*.6,y+sin(a)*r*.6,x+cos(a)*r*.82,y+sin(a)*r*.82,K,1.4)}}
const pipe=(p,w=10,co='#e8a04a')=>{pathL(p,K,w+5);pathL(p,co,w);pathL(p.map((v,i)=>v-(i%2?w*.2:0)),'#ffffff55',w*.25)}
const port=(x,y,r)=>{dot(x,y,r+6,radial(x,y,r+7,'#ffe08a','#d9962e','#8a5a1e'),K,3);dot(x,y,r,'#2a86b8',K,2.6);for(let i=0;i<8;i++)dot(x+(r+3)*cos(i*PI/4),y+(r+3)*sin(i*PI/4),1.6,K)}
const ROOM={
 cab(w){planks(0,-RH,w,RH,'#b9763e','#6d3f24',22);box(10,-RH+8,w-20,10,'#e8a04a',K,2,3);port(112,-86,21);box(14,-112,58,42,'#f4e6c8',K,2.6,3);poly([18,-84,30,-98,42,-92,54,-104,68,-94,68,-74,18,-74],'#8ad0c0');line(22,-80,58,-100,'#e8323c',2);shelf(12,-52,62);for(let i=0;i<4;i++)box(16+i*14,-66,10,14,['#e8463a','#ffc93a','#3f9ac0','#e8dcc0'][i],K,1.6,2);box(16,-30,46,23,'#8a5228',K,2.4,3);dot(39,-19,3,gold,K,1.4)},
 dome(w){0},
 lock(w){tiles(w,'#f4b04a','#a8602a',17);stripes(4,-RH+6,w-8,11);stripes(4,-22,w-8,11);gauge(w/2,-94,12);box(w/2-14,-74,28,18,'#2a2440',K,2.2,3)},
 aft(w){tiles(w,'#5fa8c0','#2f6484');pipe([10,-RH,10,-40,60,-40],12);pipe([w-14,-RH,w-14,-7],12,'#6ad09a');box(66,-108,66,40,'#26324a',K,2.6,4);for(let i=0;i<4;i++){box(72+i*15,-102,5,24,'#a9b6cc',K,1.5,1);box(70+i*15,-84,9,10,'#e8463a',K,1.5,1)}box(74,-34,60,27,'#8a5228',K,2.6,3);box(70,-42,68,9,'#c98a4e',K,2.4,2)},
 eng(w){tiles(w,'#e8925a','#8a3f34');for(let i=0;i<3;i++){box(18+i*42,-66,34,59,hor(18+i*42,34,'#a9b6cc','#5d6a86','#3a4460'),K,3,5);box(14+i*42,-74,42,11,'#ffc93a',K,2.4,3)}pipe([20,-112,w-20,-112,w-20,-60],14,'#e8463a');gauge(166,-86,13)},
 gal(w){box(0,-RH,w,RH,vert(-RH,RH,'#ffdc92','#cc8c4c'));for(let j=0;j<4;j++)for(let i=0;i<9;i++)if((i+j)%2)box(i*28,-RH+j*20,28,20,'#ffffff30');box(18,-26,74,19,'#4a4358',K,2.6,3);shelf(126,-100,94);for(let i=0;i<5;i++)box(130+i*18,-114,12,14,['#e8323c','#fff3d8','#5aa84a','#ffb52e'][i%4],K,1.6,2);box(134,-40,84,9,'#f2ead8',K,2.2,2);for(const x of [142,204])box(x,-31,8,24,'#8a5228',K,2)},
 tow(w){tiles(w,'#8a7ac8','#443a7a',19);box(8,-112,30,40,'#26204a',K,2.4,4);for(let i=0;i<3;i++)dot(23,-102+i*12,4,['#e8463a','#ffc93a','#5ad07a'][i],K,1.6)},
 torp(w){tiles(w,'#6a7fa8','#36446a');for(let j=0;j<2;j++){box(16,-112+j*34,116,8,'#8a5228',K,2,2);for(let i=0;i<2;i++)torpedo(48+i*56,-124+j*34+1,.5,j?'#ffc93a':'#e8463a')}for(const y of [-92,-40]){box(w-34,y-20,40,40,hor(w-34,40,'#cfd8ea','#7d88a4'),K,3,8);dot(w-16,y,13,'#26324a',K,3);dot(w-16,y,6,'#e8463a',K,2)}},
 dock(w){tiles(w,'#4ab0b8','#1f5a78');stripes(30,-16,w-60,10);box(12,-114,60,54,'#143042',K,2.6,4);dot(42,-88,17,'#1f5a4a',K,2);box(w-62,-108,46,64,'#e8842a',K,2.6,5);for(let i=0;i<3;i++)dot(w-39,-94+i*18,6,['#5ad07a','#ffc93a','#e8463a'][i],K,1.8)},
 med(w){box(0,-RH,w,RH,vert(-RH,RH,'#e4f6f4','#94bcc8'));for(let i=0;i<8;i++)line(i*28,-RH,i*28,-7,'#ffffff66',2);for(const x of [12,112]){box(x,-30,82,10,'#fff',K,2.2,3);box(x,-39,22,12,'#e6f0fa',K,1.8,4);box(x+24,-37,56,14,x<50?'#4ab0a0':'#e8705a',K,2,4);for(const q of [x+4,x+76])line(q,-20,q,-7,K,4)}box(86,-122,38,38,'#fff',K,2.6,5);box(100,-116,10,26,'#e8323c');box(92,-108,26,10,'#e8323c')},
 gard(w){tiles(w,'#7ac08a','#2f6a5a');for(let i=0;i<3;i++){box(16+i*52,-116,42,86,'#d8fff0',K,2.8,12);box(16+i*52,-32,42,25,'#8a5a34',K,2.6,4)}},
 coil(w){tiles(w,'#7a5ac0','#33246a');for(const x of [44,w-44]){box(x-20,-26,40,19,'#5d6a86',K,2.6,3);for(let i=0;i<5;i++)dot(x,-34-i*11,17-i*1.6,'#e8923a',K,2.4,5)}},
 bay(w){tiles(w,'#c0705a','#5f2f3e');box(20,-RH+8,w-40,12,'#ffc93a',K,2.6,2);dot(66,-46,38,'#5d6a86',K,3.4);dot(66,-46,26,'#d9b06a',K,2.6);for(let i=0;i<3;i++)dot(66,-46,10+i*7,null,'#8a5a2a',2.4);box(34,-14,64,7,'#3a4460',K,2.4)},
 core(w){box(0,-RH,w,RH,vert(-RH,RH,'#3f5a9a','#1f2450'));for(let i=0;i<7;i++)line(i*36+14,-RH,i*36-8,-7,'#ffffff12',4);for(const d of [-1,1]){box(w/2+d*64-11,-RH,22,RH-7,hor(w/2+d*64-11,22,'#8ab0e0','#3f5a90'),K,3,3);for(let i=0;i<4;i++)box(w/2+d*64-15,-118+i*30,30,8,gold,K,2,2)}stripes(20,-18,w-40,11)},
 map(w){tiles(w,'#3f8078','#1f4a50');box(14,-120,92,82,'#0c2a24',K,3,8);box(116,-112,60,42,'#e8dcc0',K,2.6,3);poly([122,-80,138,-98,150,-88,170,-100,170,-76,122,-76],'#5aa8c0');box(116,-34,62,27,'#5d6a86',K,2.6,3)}
}
let PULSE=0
const ROOMLIVE={
 cab(w){hangLamp(160,-RH+18,8);puff(24,-56-14*((T*.6)%1),12,1,.35)},
 lock(w){const on=o_alarm>0&&sin(T*14)>0;dot(w/2,-116,8,on?'#ff3a2a':'#5ad07a',K,2.4);lite(w/2,-116,46,on?'#ff3a2a':'#5ad07a',.7);gaugeLive(w/2,-94,12,.5+.3*sin(T))},
 aft(w){hangLamp(38,-RH,8)},
 eng(w){for(let i=0;i<3;i++){const y=-84-13*sin(T*9+i*2.1);box(27+i*42,y,16,-68-y,'#d9e2f0',K,2);box(23+i*42,y-9,24,11,'#e8463a',K,2.2,2)}gaugeLive(166,-86,13,.6+.2*sin(T*4));gear2(150,-28,20,T*4)},
 gal(w){flame(56,-24,48,18);blob([24,-60,28,-34,42,-24,72,-24,84,-34,88,-60],vert(-60,40,'#7d88a4','#3d4660'),K,3.2,.3);dot(56,-60,32,'#ff9a4a',K,2.4,6);for(let i=0;i<3;i++)puff(44+i*12+5*sin(T*2+i),-68-46*((T*.8+i/3)%1),14,i,.35*(1-(T*.8+i/3)%1));hangLamp(170,-RH,8)},
 tow(w){const p=1;box(w/2-7,-RH-4,14,RH-26,hor(w/2-7,14,'#e8eef8','#8a97b4'),K,2.6);box(w/2-14,-40,28,20,'#5d6a86',K,2.4,4)},
 torp(w){hangLamp(150,-RH,8)},
 dock(w){const a=T*1.8;push(42,-88);c.beginPath();c.moveTo(0,0);c.arc(0,0,16,a,a+.7);c.closePath();paint('#6affb0aa',null);pop();const y=-20;dot(w/2,-7,54,'#0c2a40',K,3,9);dot(w/2,-6,45,'#3fb4d8',null,0,6);for(let i=0;i<5;i++)dot(w/2-30+i*15,-6+1.4*sin(T*4+i),6,'#bff2ff88',null,0,1.6)},
 med(w){hangLamp(64,-RH,6)},
 gard(w){for(let i=0;i<3;i++){const x=37+i*52;box(x-17,-112,34,78,'#7af0c044');for(let j=0;j<4;j++){const y=-40-j*18,s=j%2?1:-1;curve([x,-34,x+2*sin(T+i),y],'#2f8a4a',3);blob([x,y,x+s*13,y-10,x+s*17,y-1,x+s*8,y+4],'#5ad06a',K,1.8,.4)}if(i%2)dot(x+4,-104,6,'#ff7ac0',K,1.8);lite(x,-76,60,'#7affc0',.35);bubbles(x,-40,4,{h:66,w:20,r:3.4,sp:.6,drift:0})}},
 coil(w){const on=.4+.6*PULSE;for(const x of [44,w-44])lite(x,-92,46,'#c98aff',on);if(rand(floor(F/5))<.3+.6*PULSE)lightning(44,-92,w-44,-92,'#d9a8ff',.7,floor(F/5),3);for(const x of [44,w-44])dot(x,-92,11,'#ffd8a0',K,2.6)},
 bay(w){push(66,-46,rock.reel||0);for(let i=0;i<4;i++){push(0,0,i*PI/2);box(-4,-38,8,20,'#a9b6cc',K,1.8,2);pop()}pop();hangLamp(160,-RH+20,6)},
 core(w){const X=w/2,Y=-72,q=.6+.4*sin(T*3);lite(X,Y,120,'#4affd8',.6+.2*q);dot(X,Y,36,'#101a38',K,4);dot(X,Y,29,radial(X,Y,30,'#ffffff','#7affe0','#1fa8c0'),K,2);for(let i=0;i<3;i++){push(X,Y,T*(1+i*.4)*(i%2?1:-1)+i,1,.36+.2*i);dot(0,0,44+i*4,null,i%2?'#ffd24a':'#8ad8ff',4);pop()}},
 map(w){const X=60,Y=-79;clip(18,-116,84,74);for(let i=1;i<4;i++)dot(X,Y,i*13,null,'#3affa055',2);line(X-42,Y,X+42,Y,'#3affa044',1.6);line(X,Y-38,X,Y+38,'#3affa044',1.6);push(X,Y,T*1.6);c.beginPath();c.moveTo(0,0);c.arc(0,0,40,-.7,0);c.closePath();paint('#3affa055',null);line(0,0,40,0,'#aaffd8',2.6);pop();for(let i=0;i<(rock.pings??3);i++){const a=i*2.3+1,r=12+22*rand(i*3),k=((T*1.6-a)%TAU+TAU)%TAU;dot(X+r*cos(a),Y+r*sin(a),3.6,'#7affc0');lite(X+r*cos(a),Y+r*sin(a),14*(1-k/TAU),'#7affc0',1-k/TAU)}pop()}
}
let o_alarm=0
const gaugeLive=(x,y,r,v)=>{const a=PI*.8+v*PI*1.4;line(x,y,x+cos(a)*r*.75,y+sin(a)*r*.75,'#e8323c',2.4);dot(x,y,2,K)}
const roomPic=r=>{const w=r[2]-r[1];return layer('room_'+r[0],w,RH,()=>{c.translate(0,RH);ROOM[r[0]](w);box(0,-7,w,7,vert(-7,7,...(FLOORS[r[0]]||FLOORS.def)),K,1.6);const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#0a143470');g.addColorStop(.34,'#0a143400');box(0,-RH,w,RH,g)},2.1)}
// ---------- Stations: [room, x of the thing, kind, side the thing is on seen from the ball] ----------
const STN={helm:['cab',182,'wheel',1],lamp:['cab',84,'lever',-1],noseL:['dome',84,'lever',1],pump:['aft',60,'crank',-1],valve:['aft',150,'valve',1],throttle:['eng',170,'lever',1],stoke:['eng',150,'crank',-1],
 stove:['gal',92,'stove',-1],prep:['gal',150,'bench',1],peri:['tow',58,'peri',1],tubeA:['torp',222,'lever',1],rackT:['torp',30,'crank',-1],sonarD:['dock',84,'desk',-1],hatch:['dock',164,'valve',1],
 nurse:['med',104,'bench',1],garden:['gard',94,'plants',1],garden2:['gard',42,'plants',-1],coilL:['coil',70,'lever',-1],coilR:['coil',140,'crank',1],reel:['bay',112,'crank',-1],reel2:['bay',190,'lever',1],coreL:['core',30,'valve',-1],coreR:['core',178,'desk',1],sonar:['map',112,'desk',-1],chart:['map',122,'bench',1],lockV:['lock',52,'valve',1]}
const stAt=k=>{const s=STN[k],r=RM(s[0]);return[r[1]+s[1],r[3]-7]},stBall=k=>{const [x,y]=stAt(k);return[x-31*STN[k][3],y]}
const THING={
 wheel(){const a=.45*sin(T*1.3);box(-4,-26,12,26,'#5d6a86',K,2.4,2);push(0,-27,a);dot(0,0,15,null,K,7.4);dot(0,0,15,null,'#e8a04a',3.8);for(let i=0;i<4;i++){const q=i*PI/2+.4;line(0,0,20*cos(q),20*sin(q),K,5);line(0,0,20*cos(q),20*sin(q),'#ffd27a',2.4)}dot(0,0,4,gold,K,1.8);pop()},
 lever(){const a=.02+.28*sin(T*1.7);box(-10,-13,24,13,'#5d6a86',K,2.4,3);line(2,-6,2+34*sin(a),-6-34*cos(a),K,8);line(2,-6,2+34*sin(a),-6-34*cos(a),'#cfd8ea',4);dot(2+34*sin(a),-6-34*cos(a),6,'#e8463a',K,2.2)},
 crank(){box(-2,-32,18,32,'#5d6a86',K,2.4,3);dot(6,-25,11,'#8b97b0',K,2.4);const u=T*6;line(4,-25,4+8*cos(u),-25+8*sin(u),K,6);line(4,-25,4+8*cos(u),-25+8*sin(u),'#cfd8ea',3);dot(4+8*cos(u),-25+8*sin(u),4,'#e8463a',K,1.7)},
 valve(){const a=.7*sin(T*2);box(0,-56,12,56,'#6ad09a',K,2.4,3);push(-2,-30,a,.62,1);dot(0,0,13,null,K,7);dot(0,0,13,null,'#e8463a',3.6);for(let i=0;i<3;i++){push(0,0,i*PI/3);line(-13,0,13,0,K,4.4);line(-13,0,13,0,'#e8463a',2);pop()}pop()},
 peri(){for(const x of [-9,7]){line(0,-30,x,-30,K,8);line(0,-30,x,-30,'#3a4460',4.6)}},desk(){box(-12,-18,32,18,'#5d6a86',K,2.6,3);poly([-14,-18,20,-18,16,-26,-6,-26],'#a9b6cc',K,2.4);for(let i=0;i<3;i++)dot(-3+i*7,-22,2,['#e8463a','#ffc93a','#5ad07a'][(i+floor(T*3))%3])},
 stove(){const x=-3+5*cos(T*4);line(x,-41+2*sin(T*4),6+x*.4,-58,K,5);line(x,-41+2*sin(T*4),6+x*.4,-58,'#d9b06a',2.6)},plants(){0},bench(){box(-14,-20,36,20,'#a8703e',K,2.6,3);for(let i=0;i<3;i++)box(-9+i*9,-26,7,7,['#e8463a','#fff3d8','#5aa84a'][i],K,1.5,1)}
}
// ---------- Hull ----------
const HUL={tin:['#c4d0b0','#7f9a86','#3f5a58'],red:['#ffb06a','#ec5a34','#8a2434'],trim:'#fff0cc'}
const hasAt=(x,f)=>PL.some(r=>alive(r)&&S1(r)>=1&&r[3]===f&&x>=r[1]-9&&x<=r[2]+9)
function radii(r,R){const a=hasAt(r[1]-14,r[3]),b=hasAt(r[2]+14,r[3]),up=x=>hasAt(x,r[3]-RH),dn=x=>hasAt(x,r[3]+RH);return[a||up(r[1]+4)?6:R,b||up(r[2]-4)?6:R,b||dn(r[2]-4)?6:R,a||dn(r[1]+4)?6:R]}
const domePath=(e=0)=>{c.beginPath();c.moveTo(110,-RH-10-e);c.bezierCurveTo(222,-RH-18-e,306+e,-122-e*.4,306+e,-62);c.bezierCurveTo(306+e,-8+e*.4,240,18+e,110,18+e);c.closePath()}
function shells(rs,e,f,R,rim){for(const r of rs){if(r[0]==='dome')continue;const [dx,dy]=slideOf(r);push(dx,dy);c.beginPath();c.roundRect(r[1]-e,r[3]-RH-e,r[2]-r[1]+2*e,RH+2*e,radii(r,R));paint(f);pop()}}
function hull(){
 const rs=PL.filter(r=>alive(r)&&S1(r)>0),tin=L===1||L===2&&S1(RM('dome'))<1,C=tin?HUL.tin:HUL.red,g=()=>{const q=c.createLinearGradient(0,-3*RH-30,0,RH+40);q.addColorStop(0,C[0]);q.addColorStop(.62,C[1]);q.addColorStop(1,C[2]);return q}
 outsideBack(tin)
 shells(rs,30,K,52);shells(rs,24.5,g(),46)
 for(const r of rs){if(r[0]==='dome')continue;const [dx,dy]=slideOf(r);push(dx,dy) // cream band and rivets on free edges
  if(!hasAt(r[1]+20,r[3]-RH)){line(r[1]+16,r[3]-RH-16,r[2]-16,r[3]-RH-16,'#ffffff66',5);for(let x=r[1]+14;x<r[2]-8;x+=26)dot(x,r[3]-RH-9,2.4,'#00000055')}if(!hasAt(r[1]+20,r[3]+RH)){line(r[1]+16,r[3]+15,r[2]-16,r[3]+15,HUL.trim,6);for(let x=r[1]+14;x<r[2]-8;x+=26)dot(x,r[3]+8,2.4,'#00000055')}pop()}
 for(const r of rs)roomAt(r)
}
function roomAt(r){const w=r[2]-r[1],[dx,dy]=slideOf(r);push(dx,dy)
 if(r[0]==='dome'){domeBack();pop();return}
 push(r[1],r[3]);box(-7,-RH-5,w+14,RH+10,'#2a2440',K,5,5);c.save();c.beginPath();c.rect(0,-RH,w,RH);c.clip();c.drawImage(roomPic(r),0,-RH,w,RH);ROOMLIVE[r[0]]?.(w);c.restore();pop();pop()}
const lampCol={med:'#e8fff8',gard:'#7affc0',coil:'#c98aff',core:'#7affe0',map:'#7affc0',dock:'#8ae8ff'}
function shade2(){ // darkness of a room without power, alarm light, over furniture and people
 for(const r of PL){if(!alive(r)||S1(r)<1||r[0]==='dome')continue;const p=power(r[0]),w=r[2]-r[1];if(p<.98){push();alpha(p<=0?.95:.8*(1-p));box(r[1],r[3]-RH,w,RH,'#050a24');pop()}else lite(r[1]+w/2,r[3]-RH*.62,w*.62,lampCol[r[0]]||'#ffc06a',.17,RH*.8)
  if(o_alarm>0){const q=.5+.5*sin(T*9);push();alpha(.3*o_alarm*q);box(r[1],r[3]-RH,w,RH,'#ff2a1a');pop()}
  const f=flood[r[0]]??0;if(f>0.005){const h=RH*f;c.save();c.beginPath();c.rect(r[1],r[3]-RH,w,RH);c.clip();const y=r[3]-h,P=[r[1],r[3]];for(let i=0;i<=8;i++)P.push(r[1]+w*i/8,y+4*sin(T*5+i*1.3)*(f>.97?0:1));P.push(r[2],r[3]);poly(P,'#2fa8dcaa');const Q=[];for(let i=0;i<=8;i++)Q.push(r[1]+w*i/8,y+4*sin(T*5+i*1.3));curve(Q,'#e8fbffcc',4);for(let i=0;i<5;i++)bub(r[1]+w*rand(i*3),r[3]-h*((T*.6+i/5)%1),4,.7);c.restore()}}}
function bulkheads(){ // steel between two rooms: an open doorway, or a shut door
 const seen=[];for(const r of PL){if(!alive(r)||S1(r)<1)continue;const n=PL.find(q=>q!==r&&alive(q)&&S1(q)>=1&&q[3]===r[3]&&abs(q[1]-r[2])<9);if(!n)continue;const x=(r[2]+n[1])/2,y=r[3],id=r[0]+n[0],k=doors[id]??0
  box(x-6,y-RH,12,RH-86,hor(x-6,12,'#dfe6f2','#8a97b4','#4d5a78'),K,2.6);box(x-9,y-90,18,9,'#ffc93a',K,2.4,2);box(x-8,y-9,16,9,'#8a97b4',K,2.4,2)
  if(k>0){const Y=-RH*0;box(x-7,y-84+0*(1-k)-84*(1-k)*0,14,75*k,hor(x-7,14,'#ffe08a','#e8842a','#8a4a1e'),K,3,3);if(k>.9){dot(x,y-46,11,null,K,6);dot(x,y-46,11,null,'#e8463a',3)}}}
 // sealed ends: the wall where rooms used to be
 if(L>=9&&(L>9||lost.aft>=1)){box(-196,-RH-4,13,RH+8,hor(-196,13,'#ff8a5a','#c92a24','#6a1420'),K,3.4,3);for(let i=0;i<4;i++)dot(-190,-118+i*34,3.6,'#ffd9a0',K,1.6)}}
function ladders(){const l=(x,a,b)=>{const w=10;for(const [q,z] of [[K,6.4],['#ffc93a',3.2]]){line(x-w,a,x-w,b,q,z);line(x+w,a,x+w,b,q,z)}for(let v=a+10;v<b-2;v+=15){line(x-w,v,x+w,v,K,5);line(x-w,v,x+w,v,'#ffe08a',2.4)}};const ok=k=>alive(RM(k))&&S1(RM(k))>=1
 if(ok('gal'))l(-46,-RH-44,-7);if(ok('tow'))l(-46,-2*RH-44,-RH-7);if(ok('dock')||ok('torp'))l(-10,-44,RH-7)}
function domeBack(){domePath(8);paint(K);domePath(3);paint(L===2&&S1(RM('dome'))<1?'#cfd8ea':HUL.red[1]);c.save();domePath(-3);c.clip();const S=SEA[pal];box(100,-160,230,190,vert(-150,180,S.s[1],S.s[2],S.s[3]));for(let i=0;i<5;i++)bub(150+i*30+10*sin(T+i),-20-110*((T*.12+i*.23)%1),3+i%3,.6);box(100,-160,230,190,'#e8fbff1c');lite(180,-90,130,'#ffcf7a',.3)
 box(100,0,230,40,vert(0,30,'#ec5a34','#8a2434'),K,3);box(104,-7,190,8,'#c98a4e',K,2.4);c.restore()}
function domeFront(o={}){if(!alive(RM('dome'))||S1(RM('dome'))<=0)return;const [dx,dy]=slideOf(RM('dome'));push(dx,dy);c.save();domePath(-3);c.clip();for(const u of [.33,.68]){const x=116+190*u;for(const [q,w] of [[K,11],['#e8a04a',6]])curve([x-14,-160,x+10,-66,x-14,30],q,w)}poly([140,-150,176,-150,150,8,120,8],'#ffffff26');poly([196,-150,208,-150,184,8,172,8],'#ffffff22');for(const [x,y,s,k,sd] of rock.cracks||[])crackArt(x,y,s,k,sd);if(L>=9)crackArt(262,-104,.24,1,5);c.restore();domePath(-1);paint(null,K,9);domePath(-1);paint(null,'#ffc93a',4.4);pop()}
// ---------- What sits outside ----------
function propeller(x,y,r,a,o={}){push(x,y);if(o.ring){box(-15,-r-8,30,2*r+16,hor(-15,30,'#ffd27a','#e8842a','#8a4a1e'),K,3.6,8);}
 const w=abs(cos(a))*r+3;for(const s of [-1,1]){blob([0,0,-7,s*w*.5,-10,s*w,6,s*w*.96,8,s*w*.4],hor(-10,20,'#ffe58a','#c98a2e'),K,3)}dot(0,0,9,gold,K,3);pop();
 const v=o.v??1;if(v>.05)for(let i=0;i<10*v;i++){const e=(T*2.2+i/10)%1;bub(x-20-190*v*e,y+(rand(i)-.5)*r*1.5+8*sin(T*9+i),(3+6*rand(i*3))*(.5+e),(1-e)*.9)}}
function fin(p,co='#ffc93a'){poly(p,co,K,4.4);}
let THR=1 // thrust 0..1.6
function outsideBack(tin){
 const ok=k=>alive(RM(k))&&S1(RM(k))>=1,v=THR
 if(L<=2||L===3&&!ok('aft')){fin([-128,-40,-190,-84,-196,-34],tin?'#a9b88a':'#ffc93a');fin([-128,-60,-190,4,-150,10],tin?'#a9b88a':'#ffc93a');line(-120,-64,-172,-64,K,15);line(-120,-64,-172,-64,'#8b97b0',9);propeller(-172,-64,34,T*22,{v:.6*v});if(tin)for(let i=0;i<3;i++){const x=[-60,20,70][i];box(x-16,18,32,9,'#8a9a7a',K,3,3)}}
 else if(ok('aft')){const x=ok('eng')?-592:-400;fin([x+40,-RH-10,x-40,-RH-74,x-46,-RH+30]);fin([x+40,10,x-40,70,x-46,-24]);line(x+10,-64,x-46,-64,K,24);line(x+10,-64,x-46,-64,'#8b97b0',16);propeller(x-46,-64,ok('eng')?62:44,T*24,{ring:ok('eng'),v:(ok('eng')?1.3:.8)*v})}
 if(L>=9&&(L>9||UPS.tail>0)&&L<13){const k=L>9?1:E(0,1,UPS.tail);for(const [x,y] of [[-196,-60],[ok('bay')?-520:-284,RH-50]]){push(x-300*(1-k),y,.03*sin(T*31));alpha(k);line(0,0,-96,34,K,13);line(0,0,-96,34,'#a9b6cc',7);box(-34,-26,48,34,hor(-34,48,'#ffc93a','#d9622e'),K,3.4,6);dot(-10,-9,8,'#5d6a86',K,2.4);pop();if(k>.98)propeller(x-98,y+34,30,T*30,{v:.9*v})}}
 if(L>=13){for(const [k,x,y] of [['core',-572,-RH-68],['bay',-530,RH-68]])if(ok(k)){fin([x+30,y-72,x-44,y-120,x-52,y-14]);fin([x+30,y+72,x-44,y+120,x-52,y+14]);line(x+10,y,x-40,y,K,26);line(x+10,y,x-40,y,'#8b97b0',18);propeller(x-42,y,58,T*24,{ring:1,v:1.2*v})}}
 // conning tower: mast, periscope, flags
 const top=ok('tow')?-3*RH:ok('gal')?-2*RH:-RH;if(ok('tow')){line(0,top-20,0,top-86,K,14);line(0,top-20,0,top-86,'#8b97b0',8);box(-9,top-102,38,20,'#5d6a86',K,3.4,6);dot(28,top-92,7,'#8ff0ff',K,2.4);lite(28,top-92,30,'#8ff0ff',.6)}else if(L===1){line(30,top-20,30,top-48,K,9);line(30,top-20,30,top-48,'#8a9a7a',5);dot(30,top-52,9,'#8a9a7a',K,3)}
 if(L>=5&&ok('tow')&&!rock.noflags){const N=crewFlags(),q=ceil(N.length/2);flagLine(-26,top-60,L>=13?-560:L>=10?-330:ok('eng')?-560:-180,L>=10?-2*RH-34:-RH-32,26,N.slice(0,q).reverse(),27);flagLine(34,top-60,L>=10?322:300,L>=13?-3*RH-28:L>=10?-2*RH-30:-RH-22,18,N.slice(q),27)}
 flagOf('au',top<-RH*2?-40:-70,top-24,40,{pole:52,d:-1})
}
function headlight(on=1,a=.1,len=900){if(L<2||S1(RM('dome'))<1)return;const x=250,y=26;box(x-24,y-8,46,28,hor(x-24,46,'#8b97b0','#5d6a86'),K,3.6,7);dot(x+24,y+6,14,on>.05?'#fffbe0':'#4a5470',K,3.4,16);if(on>.02){lite(x+26,y+6,90,'#fff2b0',on);push(x+24,y+6,a);adding(()=>{alpha(.5*on);poly([0,-13,len,-len*.24,len,len*.24,0,13],grad(0,0,len,0,'#fff6cc','#ffeeb077','#ffeeb000'))});pop()}}
function lampUp(x,y,a,on=1,len=1000,wd=.17){push(x,y,a);box(-18,-15,32,30,'#5d6a86',K,3.4,7);dot(15,0,9,on>.05?'#f4ffff':'#4a5470',K,3,15);if(on>.02){lite(18,0,80,'#d8f8ff',on);adding(()=>{alpha(.5*on);poly([12,-12,len,-len*wd,len,len*wd,12,12],grad(0,0,len,0,'#e0fbff','#bff0ff66','#bff0ff00'))})}pop()}
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
// weapons on the hull. a = aim, q = seconds since the last shot
function turret(k,x,y,d,a,q,co='#ffc93a'){const kick=q<.4?exp(-9*q)*10:0;push(x,y);
 if(k==='torp'){push(0,0,a);dot(4,0,15,'#26324a',K,4,17);dot(6,0,9,q<.3?'#ffd27a':'#101a30');pop()}
 else{push(0,0,a);const im=k==='harp'?1:0;if(k==='harp'){box(-20-kick,-7,64,14,vert(-7,14,'#cfd8ea','#6a7894'),K,3.4,3);line(44-kick,-22,30-kick,0,K,8);line(44-kick,22,30-kick,0,K,8);line(44-kick,-22,30-kick,0,'#d9b06a',4);line(44-kick,22,30-kick,0,'#d9b06a',4);if(q>.5)line(20,0,62,0,'#fff',4)}
  else if(k==='flak'){for(const v of [-8,8])box(-6-kick,v-5,56,10,vert(v-5,10,'#cfd8ea','#5d6a86'),K,3,3)}
  else if(k==='bub'){box(-14-kick,-13,40,26,vert(-13,26,'#8ff0ff','#2a86b8'),K,3.4,5);poly([26-kick,-13,46-kick,-22,46-kick,22,26-kick,13],'#ffc93a',K,3.4)}
  else if(k==='zap'){for(let i=0;i<4;i++)dot(4+i*10,0,6,'#e8923a',K,2.4,15-i*2);dot(46,0,9,'#8ff0ff',K,3);lite(46,0,40,'#8ff0ff',.6)}pop();dot(0,0,18,co,K,4);dot(0,0,7,'#5d6a86',K,2.4)}
 pop();const m=k==='torp'?30:58;return[x+m*cos(a),y+m*sin(a)]}
// ---------- The little boat ----------
const POD=[-149,RH+92]
function pod(x,y,a=0,o={}){push(x,y,a,(o.d??1)*(o.s??1),o.s??1)
 if(o.claw!==0){const C=['#e8eef8','#a9b6cc','#5d6a86'],f=o.out??1,h=(o.reach||[[104,34],[96,50]]).map((q,i)=>go([[70,44],[62,52]][i],q,f));h.forEach((q,i)=>{rigKey='pod'+i;const e=limb(44-i*14,24,q[0],q[1],44,44,[.2,1],[8,7,6],C,{ink:4});rigKey=null;push(e[2],e[3],e.a);const g=o.grip??.4;for(const s of [-1,1])poly([0,s*3,16,s*(6+12*g),28,s*(2+8*g),18,s*(1+4*g)],'#ffc93a',K,3);dot(0,0,6,'#5d6a86',K,2.4);pop()})}
 fin([-52,-14,-88,-40,-90,20,-52,16],'#ff7a3a');propeller(-86,-8,20,T*26,{v:o.v??.7})
 c.beginPath();c.roundRect(-62,-36,126,72,36);paint(vert(-36,72,'#ffe58a','#ffc22e','#c9781e'),K,5);c.save();c.beginPath();c.arc(20,-8,34,0,TAU);c.clip();box(-20,-50,90,90,'#1f5a80');lite(20,-20,50,'#ffd27a',.5);const N=o.crew||[];N.forEach((n,i)=>podBall(n,N.length>1?4+i*(40/(N.length-1))-4*(i%2):18,14-(i%2)*13,N.length>2?11.5:14,i,o.mood));c.restore();dot(20,-8,34,null,K,8);dot(20,-8,34,null,'#fff0cc',3.6);curve([4,-32,-4,-20,-6,-8],'#ffffff99',5)
 box(-46,-10,26,16,'#ff7a3a',K,2.6,4);label('2',-33,-1,16,'#fff',K,3,'center',F1);dot(58,16,8,'#fffbe0',K,3);if(o.lamp!==0){lite(60,16,50,'#fff2b0',.9);push(60,16,o.la??0);adding(()=>{alpha(.42);poly([0,-6,420,-84,420,84,0,6],grad(0,0,420,0,'#fff6cc','#ffeeb055','#ffeeb000'))});pop()}pop()}
function podBall(n,x,y,r,i,m){ball(n,x,y,r,1,{mood:m??3})}
function clampArm(){ // the cradle under the dock
 for(const d of [-1,1]){line(POD[0]+d*58,RH+20,POD[0]+d*66,RH+64,K,14);line(POD[0]+d*58,RH+20,POD[0]+d*66,RH+64,'#ffc93a',8)}}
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
// ===================== The story =====================
const LV=[],JOIN={au:1,ph:2,id:2,jp:3,gb:3,de:4,it:4,fr:5,mx:5,us:6,tr:6,kr:7,se:7,ng:8,br:8,vn:9,th:9,ca:10,in:10,pl:11,eg:11,za:12,sa:12,co:13,ar:13}
const JOBS=[['helm'],['pump'],['valve'],['throttle'],['stoke'],['stove'],['prep'],['peri'],['tubeA'],['rackT'],['sonarD'],['hatch'],['nurse'],['garden'],['garden2'],['coilL'],['coilR'],['reel'],['reel2'],['coreL'],['coreR'],['sonar'],['chart'],['cab',40,'tea'],['aft',104,'crate'],['gal',214,'crate'],['torp',118,'tube'],['torp',176,'wrench'],['dock',36,'bucket'],['dock',206,'crate'],['med',34,'tray'],['med',182,'tray'],['gard',156,'bucket'],['coil',104,'wrench'],['bay',150,'wrench'],['bay',40,'crate'],['core',104,'wrench'],['map',160,'phone'],['gal',24,'crate'],['cab',150,0]]
const HOME={au:['helm'],gb:['peri'],de:['throttle','coreR'],it:['stove'],fr:['prep'],us:['tubeA'],tr:['rackT'],kr:['sonarD'],se:['hatch'],ng:['valve','coreL'],th:['reel'],ca:['garden'],in:['nurse'],pl:['coilR'],eg:['coilL'],za:['reel2'],ar:['chart'],co:['sonar'],jp:['pump']}
// guns of every level: [kind, x, y, resting angle, facing]
const G=(k,x,y,a,o={})=>({k,x,y,a,d:abs(a)>PI/2?-1:1,...o})
const guns=l=>[...(l<5?[G('harp',36,-RH-34,-.7)]:l<13?[G('harp',92,-2*RH-34,-.5)]:[G('harp',290,-2*RH-34,-.5)]),...(l>=3&&l<=8?[G('flak',-296,-RH-34,-2.6)]:l===9?[G('flak',-160,-RH-34,-2.6)]:l>=10&&l<13?[G('flak',-298,-2*RH-34,-2.6)]:l>=13?[G('flak',-470,-2*RH-34,-2.4)]:[]),
 ...(l>=6?[G('torp',262,44,0),G('torp',262,98,.08,{co:'#ffc93a'})]:[]),...(l>=7?[G('bub',l>=11?-300:-94,-2*RH-34,-2),G('bub',-226,RH+36,2.3)]:[]),...(l>=10?[G('flak',350,-206,-.15)]:[]),...(l>=11?[G('zap',-164,-3*RH-34,-1.57)]:[]),...(l>=12&&l<13?[G('harp',-540,72,PI)]:[]),...(l>=13?[G('harp',160,-3*RH-34,-.9)]:[])]
// ---------- Props ----------
const ropeTo=(x,y,u,v,s=0,w=5)=>{wire(x,y,u,v,s,K,w+3);wire(x,y,u,v,s,'#d9b06a',w-1)}
const chips=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??1.6;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=rand(i*3+t0)*TAU,v=(o.v??260)*(.4+.8*rand(i*7+t0)),e=(1-exp(-2.6*q))/2.6;push(x+(o.w??30)*(rand(i)-.5)*2+cos(a)*v*e-60*q,y+sin(a)*v*e+60*q*q,q*(3+4*rand(i))*(i%2?1:-1));alpha(1-E(D*.6,D,q));const s=.7+.8*rand(i*5);poly([-13*s,-8*s,5*s,-13*s,14*s,2*s,-2*s,12*s],co[i%co.length],K,2.4);pop()}}
const eyesIn=(x,y,s=1,col='#ffb01e',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
const leak=(x,y,a,k=1)=>{if(k<=0)return;push(x,y,a);for(let i=0;i<16;i++){const q=(T*2.4+i/16)%1;dot(-(70*q+10)*k,16*q*q+5*sin(i*5)*q,(2.4+4*q)*k,'#bfefff','#3f9ad0',1.4)}lite(-10,0,30*k,'#dff8ff',.6);pop()}
const ringWave=(t0,x,y,R,o={})=>{const q=T-t0,D=o.d??1.1;if(q<0||q>D)return;const r=60+(R-60)*(1-exp(-3.2*q)),a=1-E(D*.55,D,q);dot(x,y,r,'#dffaff'+(q<.2?'33':'14'),null);for(const [k,w] of [[1,13],[.88,7],[.74,4]])dot(x,y,r*k,null,'#e8fdff'+(a>.6?'ee':a>.3?'99':'44'),w*a);for(let i=0;i<34;i++){const b=i*TAU/34+rand(i);bub(x+cos(b)*r*(.86+.16*rand(i*3)),y+sin(b)*r*(.86+.16*rand(i*3)),8+10*rand(i*5),a)}}
const plate=(t,a,b,s,x=960,y=930,col)=>{const k=E(a,a+.25,t)*(1-E(b-.25,b,t));if(k<=0)return;c.font='54px '+F1;const w=c.measureText(s).width+120;push(x,y+60*(1-k));alpha(k);plaque(-w/2,-50,w,96,col||['#2f7f9e','#17415c']);label(s,0,2,54,'#fff',K,10,'center',F1);pop()}
const HELM=(x,y,r)=>{dot(x,y,r,'#cfefff2e',K,3.4);dot(x,y,r,null,'#ffffffbb',1.6);dot(x-r*.4,y-r*.42,r*.18,'#ffffffcc')}
// ---------- 0 · Opening ----------
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'reef',cam:[[0,0,0,1]],hook:[
 [7,5.35,2.15,{badge:['THEY ARE ON THE GLASS!',960,112,.68]}],
 [13,20.6,1.95,{cam:q=>[-70+20*q,-90,.74-.03*q],badge:['BOTH SIDES?!',960,950,.12]}],
 [1,31,2,{sil:'#ffd76a',horde:1,cam:q=>[0,-60,1.55+.05*q],title:'LEVEL 1 ?',ask:[960,530]}],
 [10,34,2,{sil:'#3fefff',cam:q=>[-10,-120,1.02+.02*q],title:'LEVEL 10 ?',ask:[985,590]}],
 [14,5,2.25,{sil:'#ff9a2e',cam:q=>[-110,-150,.94-.02*q],title:'LEVEL 14 ?',ask:[1050,570]}],
 [15,14,1.95,{sil:'#201018',cam:q=>[-110,-150,.9],title:'LEVEL MAX ?',eyes:(q,op)=>{for(const d of [-1,1])hookEye(960+d*(250+12*q),460,112+12*q,op,['#ffffff','#7affe8','#1f7a8a'],d*-.2)}}]],
 sfx:[[.2,'eerie'],[.75,'crash'],[.85,'screech'],[1.4,'thud'],[2.15,'boom'],[2.4,'horn'],[4.1,'thud'],[4.4,'drumfist'],[6.1,'thud'],[6.4,'drumfist'],[8.1,'thud'],[8.4,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'THE TIN CAN',L:1,dur:36,pal:'reef',news:['au'],guns:[G('harp',36,-RH-34,-.7,{from:9.4})],
 cam:[[0,20,-66,2.35],[4.6,20,-66,2.3],[7.4,300,-60,1.45],[9.4,40,-90,1.75],[18.4,60,-90,1.6],[20.4,60,-66,2.3],[26,40,-66,2.2],[29.4,0,-70,2.0],[33,0,-90,1.25],[36,0,-90,1.2]],
 crew:{au:[[-3,'helm'],[5,'cab',196,'scope',0,0,0,1],[7.6,'cab',160,0,1,0,0,1],[9.6,'lamp'],[19,'cab',168,'patch',1,0,0,1],[24.6,'cab',44,'patch',1,0,0,-1],[28.8,'cab',150,'phone',1,0,0,1]]},
 sub:t=>[0,0,.05*E(6.8,7,t)*exp(-2*max(0,t-7))*sin(t*20)+.05*E(24,30,t)],calm:1,
 horde:[{side:'R',from:3.4,to:34,gap:.75,mix:[0,1,2,4,2],wide:700,rate:[[10,.8],[18,1.1],[26,.5]],kill:10.6},{side:'U',from:8,to:35,gap:1,mix:[0,1,4],rate:[[10,.3],[19,.7]],kill:12},{side:'L',from:17,to:35,gap:.9,mix:[0,2,4]}],
 flood:t=>({cab:.07*E(21,24,t)+.2*E(25,35,t)}),alarm:t=>E(27,27.6,t),
 warn:[[19.8,'WE HAVE A LEAK!',0,300],[31.4,'S.O.S.!',0,300]],
 lines:[[2.9,'au','Just me and the fish today.',2.1],[5.6,'au','Since when do fish have hands?',2],[10.4,'au','No swimming near the boat!',2.2],[15,'au','That one waved at me.',2],[21.6,'au','Bad window. Bad!',1.8],[25,'au','I only have TWO hands!',2.2],[29.6,'au','MAYDAY! ANYBODY!',2]],
 shake:[[6.9,12],[19.4,14],[24,12],[27,7]],
 inside(t){leak(104,-52,0,E(19.4,19.8,t)*(t>19.7&&t<24.2?.35:1));leak(-104,-44,PI,E(24,24.3,t)*(t>25&&t<28.6?.35:1));if(t>19.4)crackArt(100,-52,.22,1,2);if(t>24)crackArt(-100,-44,.22,1,3);if(t>29.4)for(let i=0;i<3;i++){const e=((t-29.4)*1.2+i/3)%1;dot(30,-190,30+240*e,null,'#fff6c0',5*(1-e))}},
 sfx:[[1,'drip'],[5.2,'eerie'],[6.9,'thud'],[19.4,'crash'],[24,'crash'],[27,'alarmx'],[29.6,'horn'],[31.4,'horn'],[33.2,'horn']]})
// ---------- 2 ----------
LV.push({num:'2',title:'A NOSE OF GLASS',L:2,dur:37,pal:'lagoon',news:['ph','id'],join:{ph:7,id:7.2},guns:guns(2),
 cam:[[0,0,-66,2.0],[3.4,0,-70,1.7],[6,340,-60,1.2],[8.8,140,-66,1.7],[13,140,-66,1.75],[14.8,420,-30,1.15],[18.4,160,-80,1.35],[27,60,-80,1.35],[29,-120,-60,1.75],[34,-100,-66,1.6],[37,-60,-66,1.4]],
 build:{dome:6.4},qr:[16.2,27.2],
 crew:{au:[[-3,'cab',44,'patch',1,0,0,-1],[8.2,'cab',150,0,3,0,0,1],[9.8,'helm'],[28.6,'cab',60,0,1,0,0,-1],[31,'cab',30,'push',1,0,0,-1]],ph:[[-3,'dome',50,0,3,0,0,-1],[8.4,'dome',52,'wrench',0,0,0,1],[13.2,'noseL'],[17,'dome',90,0,1,0,0,1],[20,'noseL'],[31,'cab',120,0,1,0,0,-1]],id:[[-3,'dome',96,'wave',3,0,0,-1],[8.6,'cab',178,'hammer'],[12,'dome',104,0,3,0,0,1],[16.6,'dome',110,'brace',1,0,0,1],[20,'cab',90,'crate'],[26,'cab',40,'wrench',0,0,0,-1],[31.4,'cab',70,'push',1,0,0,-1]]},
 dark:t=>.62*E(2.4,4,t)*(1-.45*E(14,15,t))*(1-E(30,34,t)*.5),head:t=>E(14,14.12,t)*(t>14.3&&t<14.5?.3:1),headA:t=>.02+.2*sin(t*.7)*E(18,20,t),
 lamps:t=>subLamps(),
 horde:[{side:'U',from:-8,to:12,gap:.8,mix:[0,1,2,4],rate:[[4,.5],[14,1]],kill:4},{at:[[330,-120,PI],[334,-70,PI],[330,-20,PI],[300,20,-2.4],[290,-150,2.4]],src:[900,0],from:8,to:34,gap:.32,v:62,mix:[0,1,2,4,1,2],wide:460,rate:[[16,.8],[21,2],[29,1.6]],kill:18.4},{side:'L',from:22,to:36,gap:.6,mix:[3,0,3],v:200}],
 flood:t=>({cab:.27*(1-E(8.4,13,t))+.12*E(32,37,t)}),alarm:t=>E(29,29.6,t),
 show:[[9.6,'GLASS DOME','slightly used',[108,-150,200,170]]],
 warn:[[29,'THEY ARE SAWING THE HULL!',0,300]],
 lines:[[2.9,'au','I can not see a thing out there.',2.1],[6.8,'ph','Knock knock! Glass delivery!',2],[9.4,'id','One window. Slightly used.',2.1],[12,'ph','And... a light.',1.6],[15,'au','Turn it OFF! Turn it OFF!',2],[18.8,'ph','They hate it! Keep it on!',2.1],[27.2,'id','What is that sawing sound?',1.8],[31.6,'au','They are cutting our tail off!',2.3]],
 shake:[[7.65,14],[14,6],[29,8],[30.2,9],[31.4,10],[32.6,12],[34.2,16]],flashes:[],
 inside(t){leak(-104,-44,PI,.35*(1-E(8.6,9,t)));leak(-104,-84,PI,E(32.6,33,t))},
 mid(t){if(t>28)for(let i=0;i<3;i++){const p=toW(-142,-104+i*36);if(sin(t*26+i*2)>.2)sparkle(p[0],p[1],(t*3+i*.3)%1*.4,7,'#ffd24a',1.2)}splashBub(7.65,120,-60,2.2,26)},
 sfx:[[4,'eerie'],[6.4,'engine'],[7.65,'thud'],[10.4,'hammer'],[11.2,'hammer'],[14,'poweron'],[14.4,'screech'],[28.4,'grind'],[30.2,'grind'],[32,'grind'],[34.2,'crash']]})
// ---------- 3 ----------
LV.push({num:'3',title:'ONE THICK DOOR',L:3,dur:38,pal:'blue',news:['jp','gb'],join:{jp:7.4,gb:7.6},guns:[guns(3)[0],{...guns(3)[1],from:14}],
 cam:[[0,40,10,1.55],[3.6,40,40,1.5],[6.4,-260,20,1.05],[9.4,-120,-20,1.35],[13.4,-240,-50,1.75],[18.4,-170,-60,1.8],[21.6,-120,-70,1.2],[29.8,-120,-60,1.15],[32,-360,0,1.05],[38,-420,30,1.0]],
 build:{lock:6.6,aft:6.6},sub:t=>[0,120*E(0,5,t)*(1-E(12,19,t)),.16*E(0,4,t)*(1-E(9,15,t))-.1*E(31,33,t)+.02*sin(t*17)*E(31.4,32,t)],
 depth:t=>40+70*E(0,6,t)-30*E(12,19,t)+20*E(30,38,t),
 crew:{au:[[-3,'cab',90,'push',1,0,0,-1],[9,'helm']],ph:[[-3,'cab',130,'bucket',1],[20,'noseL']],id:[[-3,'cab',56,'push',1,0,0,-1],[9.4,'cab',44,'cheer'],[12,'lock',34,0,0,0,0,-1],[21,'cab',44,'crate'],[24,'aft',110,'crate']],jp:[[-3,'aft',130,'wave',3,0,0,1],[10,'pump'],[19.4,'aft',120,'cheer'],[21.4,'lockV'],[29,'pump']],gb:[[-3,'aft',60,0,3,0,0,1],[10.4,'valve'],[19.4,'lock',30,0,0,0,0,1],[24,'aft',60,'tea'],[32,'aft',30,0,1,0,0,-1]]},
 flood:t=>({cab:.52*(1-E(10.6,18.4,t)),aft:0}),alarm:t=>1-E(9.6,11,t)+E(31,31.6,t),doors:t=>({aftlock:E(21.8,22.1,t)*(1-E(24.6,24.9,t))}),
 thr:t=>mix(.25,1,E(16,20,t))*(1-.9*E(31,32,t)),scroll:t=>t<31?170*t:170*31-60*(t-31),
 horde:[{side:'U',from:-8,to:30,gap:.7,mix:[0,1,2,4],rate:[[4,.6],[22,1.8]],kill:4},{side:'R',from:12,to:30,gap:.7,mix:[0,1,2,6],rate:[[15,1]],kill:16},{side:'L',from:16,to:29,gap:.6,mix:[0,1,2,6],rate:[[20,1.4],[30,2]],kill:20,v:200}],
 show:[[13.4,'PUMP ROOM & AIRLOCK','two rooms, one thick door',[-384,-150,272,160]]],
 warn:[[3.2,'WE ARE SINKING!',0,300],[31.2,'WE ARE BEING PULLED!',0,300]],
 lines:[[2.8,'id','Can anybody here swim?',1.9],[4.9,'ph','We are balls. We float.',1.8],[7,'gb','Mind the gap!',1.7],[10.6,'jp','Pump! Pump! PUMP!',2.2],[18.6,'jp','Dry.',1.3],[21.2,'gb','If one room floods...',1.7],[23,'jp','...we shut the door.',1.8],[32.8,'au','Why are we going backwards?',2],[35.4,'gb','Something has our tail.',2.2]],
 shake:[[7.9,16],[22,8],[31.2,14],[32.4,8],[33.6,9],[34.8,10],[36,12]],
 mid(t){splashBub(7.9,-150,60,2.4,30);},
 back(t){if(t>30.6){const k=E(30.6,32.4,t),x=-1100+330*k;push(0,260*(1-k));poly([x-900,360,x-300,342,x+130,356,x+250,410,x+180,530,x+60,800,x-900,1000],vert(340,400,'#3f74b8','#1a3f7a','#0f2450'),K,6);for(let i=0;i<9;i++)poly([x-700+i*96,390+20*(i%3),x-660+i*96,374+20*(i%3),x-620+i*96,410+20*(i%2),x-668+i*96,430],'#ffffff14');pincher(x,252,{hF:k<1?go([x+260,20],toW(-446,-40),k):toW(-446,-40),hB:[x+170+20*sin(t*2),90+30*sin(t*3)],walk:0,mouth:.4+.3*sin(t*4),gy:356,gF:mix(.9,.1,E(31,31.3,t))});pop()}},
 sfx:[[1,'creak'],[3.4,'creak'],[6.6,'engine'],[7.9,'thud'],[10.8,'winch'],[12.8,'winch'],[14.8,'winch'],[22,'n_door'],[31.2,'crash'],[33.6,'creak'],[36,'creak']]})
// ---------- 4 ----------
const crabX=t=>keyed([[0,-840],[11,-840],[12.2,-1010],[17,-1050],[18.6,-960],[29.6,-990],[30.4,-1120],[34,-1500],[37,-2400]],t,1)
LV.push({num:'4',title:'PINCHER',L:4,dur:43,pal:'rust',news:['de','it'],join:{de:13,it:13.2},guns:guns(4),
 boss:{name:'PINCHER',hp:[[2.8,1],[11,1],[11.4,.86],[25,.8],[29.4,.3],[33,0]]},
 cam:[[0,-300,0,1.0],[3.2,-640,40,.95],[8,-620,30,1.0],[11,-420,20,.95],[13.4,-520,0,1.0],[17.6,-540,30,.98],[20,-620,30,1.15],[25,-660,30,1.05],[29.6,-900,90,1.15],[34,-900,90,1.0],[37.6,-200,-20,1.0],[43,-120,-40,1.1]],
 build:{eng:12.6},
 sub:t=>[(t<11.2?-26*E(0,2,t)+10*sin(t*3):0)+(t>18.8&&t<29.6?-20+12*sin(t*5):0)+60*E(29.4,30.4,t)*(1-E(33,38,t)),0,(t<11.2?-.05+.02*sin(t*4):0)+(t>18.8&&t<29.6?-.04+.02*sin(t*9):0)],
 thr:t=>t<18?.3+.3*sin(t*3)**2:mix(.5,2.4,E(22.4,27,t))*(1-.5*E(31,36,t)),scroll:t=>t<11.2?20*t:t<29.4?224+30*(t-11.2):770+420*(t-29.4)-3*(t-29.4)**2,
 crew:{au:[[-3,'helm']],ph:[[-3,'lamp']],gb:[[-3,'aft',40,0,1,0,0,-1],[13.8,'aft',30,'cheer'],[19,'aft',70,'hold',1,0,0,-1],[30,'aft',50,'cheer']],jp:[[-3,'pump'],[18.8,'aft',120,'hold',1,0,0,-1],[31,'pump']],id:[[-3,'lock',34,0,1,0,0,-1],[31,'lock',30,0,3,0,0,-1]],de:[[-3,'eng',100,0,2,0,0,1],[15,'throttle']],it:[[-3,'eng',50,'cheer',3,0,0,1],[15.4,'stoke'],[30.4,'stoke']]},
 horde:[],bossShots:[[4,10.8,.55,['harp']],[19.6,24,.7,['flak']]],aim:t=>[crabX(t)+110,60,110],
 show:[[16,'TAIL DRIVE','hold on to something',[-660,-150,280,170]]],
 warn:[[8.4,'IT IS CRUSHING THE TAIL!',0,300],[30.2,'POP!',1,300]],
 lines:[[3.8,'gb','It is a crab. In a boiler.',2.2],[6.4,'jp','Let go of our tail!',1.8],[11.6,'de','Is this a bad time?',1.8],[14,'it','Engine delivery! Very fast!',2.1],[19,'gb','It is back!',1.5],[22.4,'de','Full power.',1.5],[25,'it','MORE power! MORE!',1.9],[31.2,'gb','Oh dear. It is naked.',2.2],[34.2,'jp','Do not look. It is shy.',2.2],[39,'au','Now THAT is a tail!',2.2]],
 alarm:t=>E(8.4,8.8,t)*(1-E(11,11.6,t)),
 shake:[[4,8],[5.6,8],[8.4,18],[9.6,14],[11.2,16],[13.9,14],[18.8,18],[23,8],[25,12],[27,15],[28.6,18],[29.6,26]],
 behind(t){},
 back(t){const x=crabX(t),q=t-29.6,nk=t>29.8,hold=t<11.2,re=E(18.2,18.8,t),out=E(29.5,29.9,t);let hF=hold?toW(-444,-50):[x+300,0];if(t>=11.2)hF=swing([x+110,206],swing([x+110,206],toW(-444,-50),[x+260,-60],E(11.2,11.7,t)),toW(-664,-60),re);if(t>29.4)hF=swing([x+110,206],toW(-664,-60),[x+210,230+20*sin(t*20)],out);if(t>31.4)hF=go([x+210,230],[x+190,150],E(31.4,31.9,t))
  if(t<33.6||nk){push(0,0);pincher(x,200+(nk?0:4*sin(t*20)*E(23,28,t)),{d:t>32.6?-1:1,shell:nk?0:1,sx:-140*E(26,29.6,t),sr:-.12*E(26,29.6,t),hF:t>32.6?[x-230,120]:hF,hB:t>32.6?[x-120,20]:[x+190+20*sin(t*2),40-60*E(3,4,t)+30*sin(t*3)],walk:t<3?0:t>32.6?t*3.2:t*.9,mouth:hold||re>0&&!nk?.9:.5,gF:hold||t>18.8&&t<29.5?.1:.8,gB:.5+.4*sin(t*6),gy:300,lookY:nk?6:-4});pop()}
  if(q>0&&q<6){const X=-1130-300*q,Y=170-330*q+190*q*q,g=min(Y,210);push(X,g,-q*2.6);box(-190,-104,330,206,vert(-112,206,...RUST),K,8,70);for(const u of [-120,-30,60])box(u-9,-108,18,214,'#7a3a2a',K,4,4);dot(98,-6,36,'#3a2024',K,6);dot(98,-6,25,'#5a4a4a',K,4);pop();for(let i=0;i<6;i++)bub(X+60*rand(i)+20*i,g-40*i,14-i,.8)}},
 mid(t){splashBub(13.9,-380,-60,2,24);if(t>22.4&&t<30.4)for(let i=0;i<46;i++){const e=(t*2.6+i/46)%1,k=E(22.4,25,t);bub(-690-520*e*k,-60+(rand(i*3)-.5)*(90+320*e)*k+110*e*k,(6+18*rand(i*7))*(.4+e)*k,1-e)}splashBub(29.7,crabX(29.7)-60,120,3,34);if(t>11.1&&t<11.7)sparkle(crabX(t)+150,50,t-11.1,16,'#fff',2)},
 sfx:[[2.8,'roar'],[8.4,'crash'],[11.2,'screech'],[12.6,'engine'],[13.9,'thud'],[18.8,'crash'],[22.4,'engine'],[24.6,'engine'],[26.4,'creak'],[28,'creak'],[29.6,'mega'],[31.4,'whistle'],[33,'zip']]})
// ---------- 5 ----------
LV.push({num:'5',title:'TANGLED',L:5,dur:39,pal:'kelp',news:['fr','mx'],join:{fr:9,mx:11},guns:guns(5).map(g=>g.k==='harp'?{...g,from:12.4}:g),
 cam:[[0,-120,-70,1.15],[3.4,-520,-60,1.6],[6.4,-140,-80,1.1],[8.6,40,-240,1.0],[12.6,0,-200,1.15],[16.4,120,-120,1.2],[18,260,-40,1.35],[21,0,-150,.95],[29.6,10,-250,1.2],[33,120,-190,1.0],[39,240,-140,.85]],
 build:{gal:8.2,tow:10.4},
 crew:{it:[[-3,'eng',60,0,1,0,0,-1],[5.4,'eng',36,'pull',1,0,0,-1],[20,'stoke']],de:[[-3,'throttle'],[4.6,'eng',90,0,2,0,0,-1],[21,'throttle']],fr:[[-3,'gal',170,'wave',3,0,0,-1],[10,'prep'],[14,'gal',118,'tray',3]],mx:[[-3,'tow',58,'cheer',3],[12.6,'gal',60,0,3],[15.4,'cab',170,0,2],[16.8,'dome',100,'push',2,0,0,1],[24,'gal',60,'cheer']],gb:[[-3,'aft',104,0,1],[12.6,'peri']],au:[[-3,'helm']],id:[[-3,'cab',150,0,1],[13,'gal',214,0,3]]},
 thr:t=>.12+.95*E(19.6,21.6,t),scroll:t=>t<19.6?16*t:314+230*(t-19.6)-70*E(19.6,22,t)*0,
 horde:[{side:'U',from:-8,to:30,gap:.55,mix:[0,1,2,4],rate:[[13.4,1.6],[24,2.2]],kill:13.4,src:[0,-900]},{side:'R',from:4,to:30,gap:.7,mix:[0,2,4,6],rate:[[14,1],[22,1.6]],kill:14},{side:'L',from:6,to:26,gap:.8,mix:[0,1,4],rate:[[8,.9]],kill:8}],
 sweeps:[[19.8,330,-60,330,'knock',900]],
 show:[[11.8,'GALLEY & LOOKOUT','soup below, eyes above',[-130,-420,260,280]],[18.4,'KELP CUTTER','all you can chop',[270,-150,180,180]]],
 warn:[[3.2,'WE ARE STUCK!',0,300]],
 lines:[[2.8,'it','Why did we stop?',1.7],[4.8,'de','Salad. In my engine.',2],[8.6,'fr','Bonjour! Kitchen delivery!',2],[11,'mx','And a tower! For the view!',2.1],[14.6,'fr','Soup of the day: kelp.',2],[17.4,'mx','Vamos! Cut it ALL!',2],[23,'it','My soup is moving again!',2],[29.6,'gb','I can see everything!',1.9],[32,'gb','Oh. Mines.',1.6],[34,'au','How many mines?',1.6],[36,'gb','Yes.',1.6]],
 shake:[[2.6,8],[9.6,14],[11.8,12],[18,6],[19.8,10],[21,8]],
 far(t){kelpForest(0,10)},behind(t){},
 back(t){if(t<21)for(let i=0;i<5;i++){const k=1-E(20,21,t),y=-90+i*22,P=[-700+30*sin(t+i),300,-660,120+20*sin(t*2+i),-640+20*(i%2),y,-600,y+30,-650,y+60*(i%2?1:-1)];curve(P.map((v,j)=>j%2?v+(1-k)*500:v),K,19);curve(P.map((v,j)=>j%2?v+(1-k)*500:v),i%2?'#5f9a3a':'#7ab84a',12)}},
 fit(t){if(t>16.8){const k=E(16.8,17.6,t);push(330,-60,0,k);push(-10,0);box(-34,-8,44,16,'#8b97b0',K,3.4,3);pop();push(26,0,t*(t>18?24:3));for(let i=0;i<10;i++){push(0,0,i*TAU/10);poly([40,-10,74,-4,46,12],'#cfd8ea',K,3);pop()}dot(0,0,48,'#a9b6cc',K,4);dot(0,0,18,'#e8463a',K,3);pop();pop()}},
 front(t){push();const q=E(19.4,22,t);kelpForest(1,7,['#4f8a34','#356a2c']);pop();if(t>18.6&&t<31)for(let i=0;i<9;i++){const e=((t-18.6)*1.1+i/9)%1;push(350+120*(rand(i)-.2)-560*e,-60-200*(rand(i*3)-.5)*e+160*e*e,e*8+i);alpha(1-e*.7);blob([0,0,38,-22,74,-6,36,9],i%2?'#6aa83a':'#4f8a34',K,2.6,.4);pop()}},
 mid(t){if(t>31){for(let i=0;i<6;i++)mine(760+i*230-60*(t-31),-120+170*sin(i*2.1),1,900)}},
 sfx:[[2.4,'creak'],[4.6,'grind'],[8.2,'engine'],[9.6,'thud'],[10.4,'engine'],[11.8,'thud'],[16.8,'hammer'],[18,'saw'],[19.4,'saw'],[21,'engine'],[24,'saw'],[32,'eerie']]})
// ===================== Inside the glass =====================
// a picture from the pilot's seat. o.faces: [t0, x, y, size, seed, tOff]; off = blown away in a bubble at tOff
function cockpit(t,o={}){
 cam={x:0,y:-60,z:1};water(pal,{open:1});push(960,540);c.translate(0,60);S.lv.outside?.(t);pop()
 const on=o.on??1;if(on>.02)for(const d of [-1,1]){push(960+d*330,930,-PI/2-d*(.22+.05*sin(t*.8)));adding(()=>{alpha(.34*on);poly([0,-30,1100,-300,1100,300,0,30],grad(0,0,1100,0,'#fff6cc','#ffeeb055','#ffeeb000'))});pop()}
 for(let i=0;i<16;i++){const e=(t*.35+rand(i*3))%1,a=rand(i*7)*TAU,r=80+1000*e*e;bub(960+cos(a)*r,470+sin(a)*r*.7,2+13*e*e,sin(e*PI))}
 for(const [t0,x,y,s,sd,off] of o.faces||[]){const q=t-t0;if(off&&t>off){const a=t-off;if(a<1.6){const X=x+(x-960)*.9*a,Y=y-120*a*a-40*a,k=s*(1-.35*a);push(X,Y,a*(sd%2?1.4:-1.4));glassFace(0,0,k,sd,.2,1);pop();dot(X,Y,190*k,'#bff4ff33','#e8fdff',7);dot(X-70*k,Y-80*k,26*k,'#ffffffcc')}continue}
  if(q<-1.6)continue;if(q<0){const u=1+q/1.6,k=.12+.8*u*u*u;push(mix(960+(x-960)*.25,x,u*u),mix(420,y,u*u)+10*sin(t*9),.2*sin(t*5+sd));glassFace(0,0,s*k,sd,.1,sat(u*3));pop();continue}
  const sq=q<.25?1.18-.7*q:1+.015*sin(t*6+sd);push(x+3*sin(t*22+sd)*(q<.5?1:.2),y);glassFace(0,0,s*sq,sd,q<.3?1:.5);pop();if(q<.3&&sd===0){const r=1-q/.3;push(960,540);c.translate(-960,-540);alpha(.3*r);box(0,0,1920,1080,'#fff');pop()}
  if(q<.5)splashBub(t0,x,y,2.6,18)}
 for(const [t0,x,y,s,sd] of o.cracks||[]){if(t>=t0)crackArt(x,y,s*(.55+.45*E(t0,t0+.18,t)),1,sd)}
 // the frame of the dome: steel ring, ribs, console
 const RX=1010,RY=770,CY=560,ring=()=>{c.beginPath();c.rect(-20,-20,1960,1120);c.ellipse(960,CY,RX,RY,0,0,TAU,true)};for(const a of [-.62,-.22,.22,.62]){const X=960+a*RX*1.55;for(const [q,w] of [[K,34],['#c9782e',24],['#ffd08a',6]]){c.beginPath();c.moveTo(960+a*560,-30);c.quadraticCurveTo(X+a*250,420,X,1100);c.strokeStyle=q;c.lineWidth=w;c.stroke()}}
 for(const [q,w] of [[K,26],['#c9782e',17]]){c.beginPath();c.ellipse(960,-420,RX*1.12,760,0,.1,PI-.1);c.strokeStyle=q;c.lineWidth=w;c.stroke()}
 poly([210,-20,420,-20,130,760,20,640],'#ffffff16');poly([500,-20,560,-20,300,800,250,780],'#ffffff12');ring();c.fillStyle='#3a2436';c.fill('evenodd');c.beginPath();c.ellipse(960,CY,RX,RY,0,0,TAU);paint(null,K,40);c.beginPath();c.ellipse(960,CY,RX,RY,0,0,TAU);paint(null,'#ffc93a',22);for(let i=0;i<30;i++){const a=i*TAU/30;dot(960+RX*cos(a),CY+RY*sin(a),7,'#fff0b0',K,3)}
 const al=o.alarm??0,bl=al*(.5+.5*sin(t*14));box(-20,900,1960,220,vert(900,200,'#7a4a2a','#3a2230'),K,9);box(-20,884,1960,30,vert(884,30,'#ffd08a','#c9782e'),K,7);for(let i=0;i<9;i++){const x=120+i*210;if(i===4)continue;box(x-60,940,120,80,'#2a2440',K,5,10);if(i%2)for(let j=0;j<6;j++)dot(x-38+j%3*38,962+floor(j/3)*34,10,bl>.3?'#ff3a2a':['#5ad07a','#ffc93a','#4ab8ff'][(j+i)%3],K,3);else{dot(x,980,31,'#f4f0e0',K,4);line(x,980,x+24*cos(-2+sin(t*2+i)+al),980+24*sin(-2+sin(t*2+i)+al),'#e8323c',6)}}
 // the crew at the console
 ARMK='·in';for(const [n,x,act,m,d,air,was,t0] of o.crew||[]){push(x,935);crewBall(n,{x:0,y:0,k:'act',act,mood:m,d,air:(air||0)/4.63,t0:was===undefined?undefined:t0,prev:was===undefined?undefined:{k:'act',act:was,d}},{r:88});pop()}ARMK=''
 if(o.wheel!==0){push(960,960,.35*sin(t*1.7)+(o.jolt||0));dot(0,0,120,null,K,34);dot(0,0,120,null,'#e8a04a',20);for(let i=0;i<6;i++){push(0,0,i*PI/3);line(0,-150,0,0,K,22);line(0,-150,0,0,'#ffd27a',11);pop()}dot(0,0,26,gold,K,6);pop()}
 if(bl>0){push();alpha(.24*bl);box(0,0,1920,1080,'#ff2a1a');pop()}const dk=o.dark??0;if(dk>0){push();alpha(dk);box(0,0,1920,1080,'#02040f');pop()}}
// ---------- 6 ----------
const MIN6=[[17.2,900,-40],[17.7,1080,80],[18.1,1210,-150],[18.5,1330,40],[18.9,1500,-60],[29.4,620,-160]]
LV.push({num:'6',title:'DO NOT TOUCH',L:6,dur:40,pal:'ruins',news:['us','tr'],join:{us:9.4,tr:9.6},guns:guns(6).map(g=>g.k==='torp'?{...g,from:11.6}:g),
 cam:[[0,60,-110,1.0],[3.4,420,-90,1.0],[6.6,120,-90,1.3],[9.6,120,60,1.1],[12.4,150,60,1.55],[16,420,-40,1.0],[19.6,520,-60,.85],[23,60,-90,.95],[28,240,-120,1.05],[31,0,-90,1.0],[40,0,60,.9]],
 build:{torp:8.6},sub:t=>[0,-70*E(3,5.6,t)*(1-E(8,12,t))+30*E(33,40,t),-.07*E(3,4,t)*(1-E(5,6,t))+.09*E(33,36,t)+.06*sin(t*24)*exp(-3*max(0,t-6.2))*(t>6.2?1:0)],
 thr:t=>mix(.35,1,E(18,21,t)),scroll:t=>70*min(t,19)+Math.max(0,t-19)*200,floor:t=>420+260*E(33,40,t),
 crew:{jp:[[-3,'cab',150,'point',1,0,0,1],[6.4,'cab',110,'brace',1,0,0,1],[14,'pump']],us:[[-3,'torp',150,'wave',3,0,0,1],[11.4,'tubeA'],[31,'torp',170,'cheer'],[34,'tubeA']],tr:[[-3,'torp',90,'cheer',3],[11.2,'rackT'],[13,'torp',150,'tube',2],[19,'torp',176,'cheer'],[21,'rackT'],[24,'torp',160,'tube',2]],au:[[-3,'helm']]},
 horde:[{side:'U',from:12,to:34,gap:.6,mix:[0,1,2,4],rate:[[14,1.2],[28,2]],kill:14},{side:'R',from:18,to:34,gap:.5,mix:[0,2,3,6,1],rate:[[20,1.6],[30,2.4]],kill:20},{side:'D',from:14,to:33,gap:.8,mix:[1,2,4],rate:[[18,1]],kill:18}],
 sweeps:[[17.3,900,-40,300,'boom',900],[18.6,1330,0,340,'boom',900],[29.4,620,-160,260,'boom']],
 bossShots:[[17.1,17.4,.4,['torp']]],aim:t=>[900,-40,10],
 show:[[12.8,'TORPEDO ROOM','please knock first',[-40,-10,320,160]]],
 warn:[[25.4,'THEY ARE THROWING MINES!',0,300]],
 lines:[[2.8,'au','Nobody. Touch. Anything.',2],[6.7,'jp','I did not touch it!',1.8],[9.2,'us','Somebody order BOOM?',2],[11.4,'tr','Torpedoes! Nice and fresh!',2],[15,'us','Tube one... FIRE!',1.8],[19.8,'tr','It was a CHAIN of them!',2.1],[27.2,'us','Give that back!',1.7],[31.4,'gb','Clear. Take us deeper.',2],[35,'au','It gets dark down there.',2.2]],
 shake:[[6.2,24],[10,14],[17.2,18],[17.7,14],[18.1,14],[18.5,16],[18.9,20],[29.4,20]],flashes:[6.2,18.9],
 behind(t){for(let i=0;i<6;i++){const X=((i*620+300-SCR*1)%3700+3700)%3700-1200;push(X,FLOOR+30);grow('column',i*7+3,430+70*(i%2),SEA.ruins.a);pop()}},
 far(t){},
 mid(t){const mv=-70*min(t,19);for(const [q,x,y] of MIN6){const X=x-min(0,q-t)*-70*0+(q-t>0?(q-t)*70:0);if(t<q&&q<20)mine(X,y,1.1,900);if(q>20&&t>25.2&&t<q){const u=E(25.2,26.8,t),px=mix(1250,x+90*sin(t*2),u),py=mix(-420,y,u);mine(px,py,1.3,70);for(const d of [-1,1]){push(px+d*62,py+10,0,-d,1);clinger(1,d+3,118,{coat:'drown'});pop()}}uboom(x,y,t-q,150,x)}if(t<6.2)mine(420+(6.2-t)*70,60,1,700);uboom(400,40,t-6.2,150,3);chips(6.2,330,0,14,['#c98a4e','#ffb06a','#5d6a86']);splashBub(10,90,170,2,24)},
 sfx:[[2.6,'eerie'],[6.2,'mega'],[8.6,'engine'],[10,'thud'],[16.8,'rocket'],[17.2,'mega'],[17.7,'boom'],[18.1,'boom'],[18.5,'boom'],[18.9,'mega'],[25.4,'horn'],[29.4,'mega'],[34,'creak'],[37,'creak']]})
// ---------- 7 ----------
const PULSE7=[25.4,34.4],pod7=t=>t<11?[1700,-260,PI]:[keyed([[11,1700],[13.6,520],[15.2,120],[16.4,POD[0]]],t,1),keyed([[11,-420],[13.6,150],[15.2,300],[16.4,POD[1]]],t,1),0]
const FACES=[[6.1,980,410,1.5,0,25.55],[6.45,480,500,1.15,1,25.6],[6.75,1450,470,1.2,2,25.62],[7.3,250,250,.95,3,25.7],[7.6,1690,270,.95,5,25.72]]
LV.push({num:'7',title:'ON THE GLASS',L:7,dur:43,pal:'night',news:['kr','se'],join:{kr:12.6,se:12.8},guns:guns(7).map(g=>g.k==='bub'?{...g,from:27.4}:g),
 cam:[[0,170,-70,1.9],[4,190,-70,2.1],[8.6,0,-120,1.0],[11.4,220,-60,.9],[16.6,-60,60,1.3],[19.2,-40,-120,1.05],[24.4,40,-120,1.0],[26.6,0,-120,.78],[30,0,-130,.95],[34,0,-130,.85],[38,240,-120,.8],[43,520,-160,.72]],
 build:{dock:11.6},podAway:t=>t<16.4,noPod:t=>t<16.4,thr:t=>mix(.8,1,E(28,30,t)),
 inner:t=>t>4.3&&t<8.6||t>24.9&&t<26.6,
 insideView(t){const a=t<10,hit=a?t-6.1:-1,j=hit>0?exp(-4*hit)*sin(hit*30):0;cockpit(t,{faces:FACES.map(f=>a?f.slice(0,5):[1,...f.slice(1)]),cracks:a?[[6.12,1090,520,1.6,2],[6.48,420,620,1,5]]:[[0,1090,520,1.6,2],[0,420,620,1,5],[0,1500,560,1,7]],on:a?(hit>0&&hit<.8&&(hit*2.6)%1<.45?.1:1):1,dark:a?(hit>0?.12+.4*max(0,sin(min(1,hit/.8)*PI*2)):.12):0,alarm:a?E(6.6,7,t):0,jolt:j,
   crew:[['ph',560,hit>0?'brace':'point',hit>0?1:0,1,hit>0?70*Math.max(0,sin(min(1,hit*2.2)*PI)):0,'point',a?6.1:-9],['au',760,hit>0?'brace':'hold2',hit>0?1:0,1,hit>0?96*Math.max(0,sin(min(1,hit*2)*PI)):0,'hold2',a?6.1:-9],['id',1190,hit>0?'brace':'tea',hit>0?1:3,-1,hit>0?80*Math.max(0,sin(min(1,hit*2.4)*PI)):0,'tea',a?6.1:-9],['gb',1390,hit>0?'brace':0,hit>0?1:0,-1,hit>0?64*Math.max(0,sin(min(1,hit*2.1)*PI)):0,0,a?6.1:-9]]})
  if(!a){const q=t-25.4;if(q>0&&q<1){dot(960,470,200+1500*q,null,'#e8fdff',60*(1-q));dot(960,470,140+1200*q,null,'#ffffff',26*(1-q))}}},
 crew:{au:[[-3,'helm'],[9,'helm']],ph:[[-3,'dome',60,0,0,0,0,1],[9,'dome',50,'scared',1,0,0,1],[17.6,'noseL']],id:[[-3,'dome',110,'tea',3,0,0,1],[9,'dome',100,'scared',1,0,0,1],[17.4,'cab',150,0,1],[37.4,'dome',104,'point',3,0,0,1]],gb:[[-3,'peri']],kr:[[17.4,'dock',150,'wave',3],[19,'sonarD'],[23,'sonarD']],se:[[17.6,'dock',190,'cheer',3],[19.6,'hatch']]},
 hide:(n,t)=>(n==='kr'||n==='se')&&t<17.4,
 dark:t=>.8*(1-.3*E(37,40,t)),pulse:t=>PULSE7.reduce((m,p)=>max(m,E(p-1.6,p-.1,t)*(1-E(p,p+.6,t))),0),head:t=>t<9?.7:.9,headA:t=>.05+.12*sin(t*.5),
 lamps:t=>{const o=subLamps();for(const p of PULSE7){const q=t-p;if(q>0&&q<1.4)o.push([0,-120,900*E(0,.5,q),.95*(1-E(.7,1.4,q)),''])}if(t>11&&t<17){const [x,y]=pod7(t);o.push([x,y,150,1]);for(let i=1;i<5;i++)o.push([x+(t<13.6?-1:1)*i*90,y+i*12,50+30*i,.9,''])}if(t>18.6)for(const [x,y,a] of LAMP7(t))for(let i=1;i<8;i++)o.push([x+cos(a)*i*95,y+sin(a)*i*95,46+24*i,.95,'']);if(t>36)o.push([1250,-250,420*E(36,40,t),1,'']);return o},
 horde:[{side:'R',from:4,to:23,gap:.34,mix:[0,1,2,4],v:330,wide:1200},{side:'U',from:3,to:23,gap:.3,mix:[0,1,2,4],v:330},{side:'L',from:3,to:23,gap:.4,mix:[0,1,4],v:300},{side:'D',from:4,to:22,gap:.45,mix:[1,2,4],v:320},{side:'R',from:26.6,to:33.4,gap:.24,mix:[0,1,2,4,6],v:430,rate:[[28,1.6]],kill:28},{side:'L',from:26.6,to:33.4,gap:.26,mix:[0,1,2,4,6],v:430,rate:[[28,1.2]],kill:28},{side:'U',from:27,to:33,gap:.4,mix:[0,2,4],v:420}],
 sweeps:[[25.4,0,-60,1500,'bubble',1700],[34.4,0,-60,1600,'bubble',1900]],
 show:[[17.8,'LITTLE BOAT & SEARCHLIGHTS','it bites back',[-270,-10,250,330]],[27.4,'BUBBLE PULSE','personal space, please',[-160,-430,320,230]]],
 warn:[[8.8,'THEY ARE ON THE GLASS!',0,300]],
 lines:[[10,'gb','They are ALL over us!',1.8],[12.8,'kr','Hold the lamp, Sweden.',1.9],[15,'se','Little boat. Big battery.',2],[19.4,'kr','Let us count them.',1.8],[21.4,'se','Let us NOT.',1.6],[23.4,'kr','Cover your ears.',1.5],[28.8,'au','Do that AGAIN!',1.8],[31.4,'kr','It needs a minute!',1.9],[38,'id','Look! A friendly light!',2.1],[40.6,'au','It is waving us over.',2]],
 spots:{kr:t=>t<17.4?[pod7(t)[0]+30,pod7(t)[1]-20]:null,se:t=>t<17.4?[pod7(t)[0]-10,pod7(t)[1]-20]:null},
 shake:[[6.1,26],[6.5,14],[6.8,14],[16.5,12],[25.4,24],[34.4,24]],
 fit(t){for(const [x,y,a,k] of LAMP7S(t))lampUp(x,y,a,k,900)},
 mid(t){if(t>10.9&&t<16.4){const [x,y]=pod7(t);pod(x,y,.06*sin(t*3),{out:1-E(15.8,16.35,t),d:t<13.6?-1:1,crew:['kr','se'],mood:3,v:1.4})}if(t>=15.2&&t<18.4){}for(const p of PULSE7)ringWave(p,SX,SY-60,1500,{d:1.3});const q=max(...PULSE7.map(p=>E(p-1.6,p-.1,t)*(t<p?1:0)));if(q>0)for(let i=0;i<3;i++)dot(SX-20,SY-70,(700-220*i)*(1-q*.75),null,'#8ff0ff',7*q);
  if(t>36){const k=E(36,39,t);lite(1300,-250,420*k,'#ffe27a',1);push(1300+10*sin(t*2),-250+12*sin(t*1.4));alpha(k);box(-24,-30,48,52,'#fff6c0',K,5,12);poly([-30,-28,0,-50,30,-28],'#c98a2e',K,4);box(-30,20,60,11,'#c98a2e',K,4,4);pop()}},
 sfx:[[1,'eerie'],[4.6,'drumfist'],[5.4,'drumfist'],[6.1,'mega'],[6.2,'screech'],[6.5,'crash'],[6.8,'crash'],[7.4,'crash'],[11.6,'engine'],[16.4,'thud'],[18.6,'poweron'],[24,'charge'],[25.4,'sonic'],[25.5,'mega'],[33,'charge'],[34.4,'sonic'],[34.5,'mega'],[37,'bell'],[39.4,'bell'],[41.6,'bell']]})
function LAMP7S(t){const k=E(18.6,18.8,t);return k<=0?[]:[[-14,-3*RH-44,-1.2+.7*sin(t*.8),k],[-380,RH*0-RH-46,-2.5+.4*sin(t*.7),k],[180,RH+36,.9+.4*sin(t*.9),k]]}
const LAMP7=t=>LAMP7S(t).map(([x,y,a])=>[...toW(x,y),a+PIT])
// ---------- 8 ----------
const PASS8=[['fr',21],['mx',23],['jp',25],['tr',27]],mad8=t=>[keyed([[0,1350],[7.6,1050],[9,1180],[11.6,820],[14,1300],[15.6,1500],[16.4,-1500],[17.6,-700],[18.2,-560],[33,-560],[34.4,-900],[37,-2400]],t,1),keyed([[0,-260],[7.6,-160],[9,-60],[11.6,-60],[14,-260],[16.4,40],[17.6,-80],[33,-70],[34.4,-20],[37,300]],t,1)]
LV.push({num:'8',title:'MADAME GLOW',L:8,dur:48,pal:'glow',news:['ng','br'],busy:['aft','pump','valve','throttle','stoke'],join:{ng:6.6,br:6.8},guns:guns(8),
 boss:{name:'MADAME GLOW',hp:[[9.2,1],[12,.96],[16,.88],[33,.86],[34,.6],[47,.6]]},
 cam:[[0,420,-150,.8],[4,620,-160,.82],[7.6,700,-130,.85],[9.4,760,-100,.8],[13.6,420,-120,.75],[16,-100,-110,.75],[18.4,-440,-80,1.0],[20.4,-250,-70,1.75],[28.6,-300,-70,1.7],[31,-420,-70,1.5],[34,-300,-80,1.0],[37.4,-100,-90,1.15],[41,-440,-60,1.7],[44.6,-200,20,1.35],[48,-160,60,1.2]],
 sub:t=>[0,0,.05*sin(t*22)*exp(-2.4*max(0,t-18.2))*(t>18.2?1:0)-.05*E(18.2,19,t)*(1-E(33,35,t))+.05*sin(t*17)*E(29,29.6,t)*(1-E(32.6,33,t))],
 thr:t=>1-.75*E(18.2,19,t)+.0*t,scroll:t=>200*min(t,18.2)+60*max(0,t-18.2),
 crew:{au:[[-3,'helm'],[19,'lock',40,'valve0',2,0,0,-1],[30.4,'cab',30,0,1,0,0,-1],[46,'cab',60,0,2,0,0,-1]],ng:[[4,'dome',110,0,1,0,0,-1],[9.6,'cab',100,'scared',1],[11.4,'aft',150,'crate',1],[20,'aft',60,'patch',1,0,0,-1],[28.8,'eng',150,'push',1,0,0,1],[33,'eng',120,0,1],[41,'eng',130,0,0]],br:[[4,'dome',80,0,1,0,0,-1],[9.4,'cab',150,'scared',1],[11,'aft',110,'crate',1],[20,'aft',34,'patch',1,0,0,-1],[28.6,'eng',110,0,1],[41,'eng',90,'lantern',0,0,0,1]],
  fr:[[-3,'aft',120,'crate'],[18.4,'aft',160,0,1,0,0,1],[21,'lock',34,0,1],[22.1,'cab',40,0,1],[24,'gal',150,0,1]],mx:[[-3,'aft',90,0],[18.4,'aft',140,0,1,0,0,1],[23,'lock',34,0,1],[24.1,'cab',70,0,1],[26,'gal',190,0,1]],jp:[[-3,'pump'],[18.8,'aft',118,0,1,0,0,1],[25,'lock',34,0,1],[26.1,'cab',100,0,1]],tr:[[-3,'aft',150,'tube'],[18.6,'aft',96,0,1,0,0,1],[27,'lock',34,0,1],[28.1,'cab',56,0,1]],
  de:[[-3,'throttle'],[18.8,'eng',150,0,1],[20,'aft',30,0,1],[28.4,'eng',60,'wrench',1,0,0,-1],[36,'eng',60,0,1]],it:[[-3,'stoke'],[18.8,'eng',120,'scared',1],[20,'aft',76,'bucket',1],[28.3,'eng',30,0,1],[41,'eng',40,0,0]],kr:[[-3,'sonarD']],se:[[-3,'hatch']],gb:[[-3,'peri'],[36.4,'cab',120,0,1,0,0,-1]]},
 hide:(n,t)=>(n==='ng'||n==='br')&&t<9.2,
 flood:t=>({aft:.9*E(18.6,31,t),lock:.28*PASS8.reduce((m,[n,p])=>max(m,E(p,p+.3,t)*(1-E(p+.7,p+1.05,t))),0),eng:.05*E(29,31,t)}),
 doors(t){let o=t<18.4?0:1,i=t<18.4?0:1;for(const [n,p] of PASS8){o=min(o,1-E(p-.25,p-.05,t)*(1-E(p+.42,p+.6,t)));i=min(i,1-E(p+.85,p+1.02,t)*(1-E(p+1.45,p+1.62,t)))}if(t>30)i=0;return{aftlock:o,lockcab:i,engaft:E(29.2,29.5,t)}},
 alarm:t=>E(18.3,18.6,t)*(1-E(35,37,t)),power:(k,t)=>k==='aft'?1-.9*E(29,31,t):k==='eng'?(t>18.2&&t<19?.4:1-.5*E(33,34,t)):1,
 rock:t=>({cracks:[]}),dark:t=>.5+.18*E(9,10,t),lamps:t=>{const o=subLamps(),[x,y]=mad8(t);if(t<7.8||t>9&&t<37)o.push([x+(t<16?-1:1)*250,y-190,t<7.8?520:330,1,'']);o.push([x,y,t>9?380:0.1,.75,'']);if(t>4&&t<9.2)o.push([boat8(t)[0],boat8(t)[1],120,1]);return o},
 horde:[{side:'U',from:-8,to:15,gap:.7,mix:[0,1,4],rate:[[4,1.4]],kill:3},{side:'R',from:9,to:16,gap:.6,mix:[0,2,6],rate:[[12,1.4]],kill:12},{side:'U',from:22,to:44,gap:.8,mix:[0,1,2,4],rate:[[26,1.3]],kill:26},{side:'R',from:22,to:44,gap:.8,mix:[0,1,2,6],rate:[[26,1.4]],kill:26}],
 bossShots:[[10.4,14.6,.4,['torp','harp']],[18.8,32,1.2,['flak']]],aim:t=>{const m=mad8(t);return[m[0],m[1],150]},
 warn:[[9.2,'THAT IS NOT A BOAT!',0,300],[18.4,'HULL BREACH!',0,300],[29.6,'THE DOOR IS JAMMED!',0,300]],
 lines:[[2.8,'id','Hello, friendly boat!',1.9],[5.2,'ng','DO NOT GO TO THE LIGHT!',2.1],[7.2,'br','Open the door! OPEN IT!',1.8],[11.6,'ng','She ate our ship!',1.8],[14.4,'us','Did we scare her?',1.6],[19.4,'au','Everybody out of there!',1.7],[22.2,'fr','One!',1],[24.2,'mx','Two!',1],[26.2,'jp','Three!',1],[28.2,'tr','Four!',1],[31.2,'de','Shut it! Save the boat!',2],[37.4,'gb','Seventeen... no. Eleven.',2.2],[39.6,'au','Who is missing?',1.7],[41.6,'br','We have air. For now.',2.3],[45.6,'au','We have a little boat.',2.2]],
 spots:{ng:t=>t<9.2?[boat8(t)[0]-30,boat8(t)[1]-20]:null,br:t=>t<9.2?[boat8(t)[0]+30,boat8(t)[1]-20]:null},
 shake:[[9.2,16],[11.6,20],[18.2,30],[19.6,12],[21,8],[24,10],[27,12],[29.4,20],[31,14],[33,24]],flashes:[18.2],
 back(t){const [x,y]=mad8(t);if(t<16.2){if(t>7.6)madame(x,y,{d:-1,s:.95,bite:t<9?.1:t<13?.35+.65*E(11,11.6,t)*(1-E(11.7,12.2,t)):.2,lure:[330,-150]})}},
 mid(t){const [x,y]=mad8(t);if(t<7.9){lite(x-300,y-100,330,'#ffe27a',.9);push(x-313,y-140+8*sin(t*2));box(-24,-30,48,52,'#fff6c0',K,5,12);poly([-30,-28,0,-50,30,-28],'#c98a2e',K,4);box(-30,20,60,11,'#c98a2e',K,4,4);pop()}
  if(t>=16.2&&t<37.2)madame(x,y,{d:1,s:.95,bite:t<18?.6+.4*E(17,18,t):t<33?.16+.06*sin(t*9):.9,lure:[330,-250],a:t>18.2&&t<33?.05*sin(t*7):0,lamp:1});
  if(t>4&&t<9.2){const [a,b]=boat8(t);push(a,b,.1*sin(t*6));dot(0,0,76,'#8a5a34',K,6,44);dot(0,-10,64,'#2a4a5a',K,4,34);for(const [n,u] of [['ng',-24],['br',26]])crewBall(n,{x:u,y:22,k:'act',act:'scared',mood:1,d:-1,t0:undefined});dot(0,-18,70,'#cfefff33','#ffffffbb',4,52);propeller(74,4,18,t*26,{v:0});for(let i=0;i<6;i++){const e=(t*2+i/6)%1;bub(80+150*e,10*sin(i),6*(1-e)+2,1-e)}pop()}
  if(t>18.2&&t<33){for(const [u,v] of [[-250,-96],[-210,-40],[-300,-30]]){const p=toW(u,v);bubbles(p[0],p[1],6,{h:320,w:50,r:11,sp:.9})}}
  for(const q of [18.2,29.4])chips(q,-330,-60,18,['#ffb06a','#ec5a34','#a9b6cc'],{v:380});ringWave(33,SX,SY-60,900);if(t>9.2&&t<9.9)shock(x-150,y,t-9.2,460,'#ffe27a')},
 inside(t){if(t>18.2){const k=E(18.2,18.6,t);crackArt(-262,-84,.62*k,1,3);crackArt(-330,-40,.4*k,1,6);leak(-210,-90,PI*.9,k*(1-E(30,32,t)));leak(-352,-70,PI*1.05-PI,k*(1-E(30,32,t)));leak(-280,-118,-PI/2,k*(1-E(30,32,t)))}},
 over(t){const n=PASS8.filter(([,p])=>t>p+1.2).length;plate(t,20,31,`THROUGH THE AIRLOCK  ${n} / 8`,960,960);plate(t,38.8,44.2,'4 FRIENDS LEFT BEHIND',960,960,['#a83a3a','#5a1a24'])},
 sfx:[[1,'bell'],[3,'bell'],[5,'bell'],[9.2,'roar'],[11.6,'crash'],[15.8,'whoosh'],[17.4,'roar'],[18.2,'mega'],[18.6,'rain'],[21,'n_door'],[22,'n_door'],[23,'n_door'],[24,'n_door'],[25,'n_door'],[26,'n_door'],[27,'n_door'],[28,'n_door'],[29.4,'crash'],[31.8,'charge'],[33,'sonic'],[33.2,'roar'],[34,'poweroff'],[41,'drip'],[43,'drip']]})
function boat8(t){return[keyed([[4,980],[8.6,330],[9.2,290]],t,1),keyed([[4,-150],[8.6,-90],[9.2,-70]],t,1)+10*sin(t*4)]}
// ===================== Deep water =====================
// a glass raft that brings new friends: ns = who sits in it
const raft=(x,y,ns,d=1,co='#8a5a34')=>{push(x,y,.08*sin(T*5));dot(0,4,82,co,K,6,46);for(let i=-2;i<3;i++)line(i*28,8,i*24,44,'#00000033',5);dot(0,-14,68,'#2a4a5a',K,4,36);ns.forEach((n,i)=>crewBall(n,{x:(i-(ns.length-1)/2)*50,y:20,k:'act',act:i?'cheer':'wave',mood:3,d}));dot(0,-22,74,'#cfefff2e','#ffffffcc',4,54);dot(-30,-48,11,'#ffffffbb');propeller(-d*80,8,18,T*26,{v:0});for(let i=0;i<6;i++){const e=(T*2+i/6)%1;bub(-d*(86+140*e),10+8*sin(i),6*(1-e)+2,1-e)}pop()}
// the two rooms that are let go
function wreck(x,y,a,s=1){const rs=[RM('aft'),RM('eng')],g=c.createLinearGradient(0,-170,0,40);g.addColorStop(0,'#c98a5a');g.addColorStop(1,'#6a3434');push(x,y,a,s);c.translate(378,68);fin([-552,-RH-10,-632,-RH-74,-638,-RH+30]);fin([-552,10,-632,70,-638,-24]);line(-582,-64,-638,-64,K,24);line(-582,-64,-638,-64,'#8b97b0',16);propeller(-638,-64,62,.6,{ring:1,v:0})
 c.beginPath();c.roundRect(-596,-RH-30,436,RH+60,52);paint(K);c.beginPath();c.roundRect(-590.5,-RH-24.5,425,RH+49,46);paint(g);for(const r of rs)c.drawImage(roomPic(r),r[1],-RH,r[2]-r[1],RH);box(-566,-RH,376,RH,'#081a3aa8',K,5);box(-384,-RH,10,RH,'#8b97b0',K,3);crackArt(-262,-84,.7,1,3);crackArt(-450,-60,.5,1,5);pop()}
// ---------- 9 ----------
const P9=t=>{const k=[[0,...POD],[3.2,...POD],[5,-240,310],[8.4,-473,106],[15,-473,106],[17.4,-330,290],[19,-190,290],[20,...POD],[99,...POD]];return[keyed(k,t,1),keyed(k,t,2)]},IN9=[['br',10],['ng',11.1],['it',12.2],['de',13.3]],OUT9=[['br',20.6],['ng',21.4],['it',22.2],['de',23]]
const W9=t=>[keyed([[27.4,-378],[30,-760],[31.4,-1010]],t,1),keyed([[27.4,-68],[30,-40],[31.4,-30]],t,1)],M9=t=>[keyed([[15,-1900],[17.6,-820],[18.6,-900],[20.4,-1700],[24.2,-1500],[25,-930],[27.4,-930],[28,-1500],[31.2,-1230],[34,-1190],[36.4,-1100]],t,1),keyed([[15,500],[17.6,330],[18.6,360],[20.4,300],[24.2,0],[25,-70],[27.4,-70],[28,-40],[31.2,-20],[34,-120],[36.4,-2300]],t,1)]
LV.push({num:'9',title:'BRING THEM BACK',L:9,dur:46,pal:'glow',news:['vn','th'],busy:['aft','pump','valve','throttle','stoke'],join:{vn:37,th:37.2},guns:guns(9).filter(g=>g.x!==-160),
 boss:{name:'MADAME GLOW',hp:[[16.4,.6],[25,.6],[31,.45],[34,.2],[36.2,0]]},
 cam:[[0,-470,-40,2.0],[3,-260,100,1.5],[8.4,-420,20,1.6],[15,-440,40,1.55],[17.6,-480,120,.95],[20,-160,80,1.5],[23.6,-160,60,1.5],[25.2,-440,-20,.95],[28,-560,-20,.9],[31,-760,-40,.9],[34.2,-820,-160,.9],[36.4,-500,-260,.8],[39.4,-200,-160,.95],[43,-180,-60,1.05],[46,60,-90,.9]],
 ups:t=>({tail:t<40?0:min(1,(t-40)/1.2)}),lost:t=>t>=27.4?{aft:1,eng:1}:{},gone:[],
 sub:t=>[(t>25&&t<27.4?-16+9*sin(t*17):0)+70*E(27.4,28,t)*(1-E(29,33,t)),50*E(29,39,t)*(1-E(41,45,t)),(t>25&&t<27.4?-.05+.02*sin(t*19):0)+.06*E(31,38,t)*(1-E(40,41.4,t))],
 thr:t=>t<40.6?0:1.3*E(40.6,41.6,t),scroll:t=>40*min(t,40.6)+Math.max(0,t-40.6)*330,podAway:t=>t>3.2&&t<20,noPod:t=>t>3.2&&t<20,
 crew:{br:[[-3,'eng',90,'lantern',1,0,0,1],[8.6,'eng',90,0,3],[9.6,'eng',93,0,0],[10.6,-473,96,0,0],[20.6,-149,RH+70,0,3,0,1],[20.61,'dock',114,0,3],[21.5,'dock',206,'cheer',3],[25.2,'dock',200,'brace',1],[28,'dock',206,0,0]],
  ng:[[-3,'eng',130,0,1],[8.8,'eng',130,'cheer',3],[10.7,'eng',93,0,0],[11.5,-473,96,0,0],[21.4,-149,RH+70,0,3,0,1],[21.41,'dock',114,0,3],[22.3,'dock',30,'cheer',3],[25.2,'dock',34,'brace',1],[28,'dock',30,0,0]],
  it:[[-3,'eng',50,0,1],[8.8,'eng',50,'wave',3],[11.8,'eng',93,0,0],[12.6,-473,96,0,0],[22.2,-149,RH+70,0,3,0,1],[22.21,'dock',114,0,3],[23.1,'dock',150,0,3],[25.2,'dock',156,'brace',1],[36,'dock',60,0,1,0,0,-1],[41,'dock',60,'cheer',3]],
  de:[[-3,'eng',22,'wrench',1],[8.9,'eng',22,0,3],[12.9,'eng',93,0,0],[13.7,-473,96,0,0],[23,-149,RH+70,0,3,0,1],[23.01,'dock',114,0,3],[25.2,'dock',80,'brace',1],[36,'dock',30,0,1,0,0,-1],[41,'dock',34,'cheer',3]],
  au:[[-3,'cab',26,0,1,0,0,-1],[22,'cab',26,0,3,0,0,-1],[24.8,'cab',30,'brace',1,0,0,-1],[27,'lock',48,'pull',2,0,0,-1],[28.6,'cab',26,'cheer',3,0,0,-1],[38,'helm']],
  kr:[[-3,'dock',114,0,0],[20.2,'dock',114,0,3,0,1],[20.3,'sonarD']],se:[[-3,'dock',140,0,0],[23.6,'dock',120,0,3,0,1],[23.7,'hatch']],
  vn:[[39.4,-10,-3*RH-34,0,3],[39.8,'tow',78,0,3],[41.6,'gal',60,'cheer',3]],th:[[39.4,20,-3*RH-34,0,3],[40.2,'tow',100,0,3],[42,'gal',150,'cheer',3]]},
 hide(n,t){if(n==='kr'||n==='se')return t>2.6&&t<(n==='kr'?20.2:23.6);const i=IN9.find(q=>q[0]===n),o=OUT9.find(q=>q[0]===n);if(i)return t>i[1]+1.05&&t<o[1];return(n==='vn'||n==='th')&&t<39.4},
 power:(k,t)=>k==='aft'?.12:k==='eng'?.5+.15*sin(t*17)*(rand(floor(t*8))<.3?1:0):1,flood:t=>({aft:.92,eng:.05+.32*E(2,14,t)}),doors:t=>({engaft:1,aftlock:1,lockcab:t>26.6&&t<28.4?0:1}),
 alarm:t=>E(25,25.3,t)*(1-E(27.6,28.4,t)),dark:t=>.62*(1-.25*E(40,43,t)),
 lamps(t){const o=subLamps(),[x,y]=P9(t),m=M9(t);if(t>3&&t<20.4)for(let i=0;i<5;i++)o.push([x+(t<8.6?-1:1)*i*70,y+i*8,150-i*8,.95,'']);if(t>15&&t<36.6)o.push([m[0]+140,m[1]-60,430,.95,'']);if(t>27.4&&t<31.4){const w=W9(t);o.push([w[0],w[1],280,.8,''])}if(t>37&&t<40)o.push([...raft9(t),150,1]);return o},
 horde:[{side:'L',from:-6,to:14,gap:.6,mix:[0,1,2,4],rate:[[3,1.1],[9,2]],kill:3},{side:'U',from:-6,to:20,gap:.7,mix:[0,1,4],rate:[[2,.9]],kill:2},{side:'U',from:24,to:39,gap:.6,mix:[0,1,4],rate:[[28,1.4],[41,3]],kill:28,no:['aft','eng']},{side:'R',from:3,to:39,gap:.7,mix:[0,2,6],rate:[[6,1],[28,1.5],[41,3]],kill:6}],
 sweeps:[[27.4,-380,-120,290,'knock',700]],
 bossShots:[[25.2,27.2,.4,['harp','bub']]],aim:t=>{const m=M9(t);return[m[0]+80,m[1],80]},
 show:[[41,'LONG-TAIL MOTORS','two of them, both loud',[-420,-150,250,260]]],
 warn:[[24.8,'SHE WANTS THE TAIL!',0,300]],
 lines:[[1.6,'br','Knock if you can hear us...',1.9],[4.2,'kr','Hold on. Taxi is coming.',2],[8.8,'it','A TAXI!',1.4],[10.9,'se','One at a time, please.',2],[17.8,'kr','Do not look back.',1.7],[21,'br','Hello! We are not dead!',1.9],[23.4,'au','That is EVERYBODY.',1.5],[26.4,'au','Then let her HAVE it!',1.7],[29.6,'de','My beautiful engine...',2],[33,'gb','There was air in that.',2.1],[37.2,'it','So... who can row?',1.8],[39.3,'vn','Did somebody say engine?',1.6],[42.6,'th','It is loud. It is FAST!',2.2]],
 spots:{kr:t=>t>2.6&&t<20.2?[P9(t)[0]+30,P9(t)[1]-20]:null,se:t=>t>2.6&&t<23.6?[P9(t)[0]-10,P9(t)[1]-20]:null,vn:t=>t<39.4?[raft9(t)[0],raft9(t)[1]-30]:null},
 shake:[[8.4,8],[17.7,22],[20,8],[25,24],[26,14],[27.4,20],[31.3,18],[34.4,16],[41,10]],
 back(t){const [x,y]=M9(t);if(t>27.4&&t<31.7){const w=W9(t);wreck(w[0],w[1],-.12*E(27.4,31,t)+.05*sin(t*3),1-.45*E(30.4,31.6,t))}
  if(t>15&&t<36.7){const f=E(31.4,34,t),up=t>34.2;madame(x,y,{d:1,s:.95,fat:f*(1+.04*sin(t*15)),bite:t<18.6?(t<17.62?.95:.1):t<25?.7:t<27.4?.14+.06*sin(t*9):t<31.2?1:t<34.2?.05:.35,lure:[330,-240],a:up?-.9*E(34.2,35,t)+.2*sin(t*14):0,lamp:t<34?1:.4+.6*(F%8<4)});
   if(up)for(let i=0;i<26;i++){const e=((t-34.2)*2.4+i/26)%1;bub(x-120+90*(rand(i)-.5)-60*e,y+170+560*e,(9+16*rand(i*3))*(.5+e),1-e)}}},
 mid(t){const [x,y]=P9(t);if(t>2.6&&t<20.05){const N=IN9.filter(([,q])=>t>q+1.05).map(q=>q[0]);pod(x,y,.05*sin(t*3)-.12*E(3.4,5,t)*(1-E(7,8.4,t)),{out:E(3.2,3.7,t)*(1-E(19.5,20,t)),d:t<15?-1:1,crew:['kr',...(N.length<4?['se']:[]),...N].slice(0,6),mood:3,v:t>8.4&&t<15?.2:1.4})}
  if(t>17.6&&t<18.3)shock(-640,330,t-17.6,300,'#ffe27a');if(t>37&&t<39.4)raft(...raft9(t),['vn','th'],1);if(t>=39.4&&t<44){const e=E(39.8,44,t);raft(raft9(39.4)[0]-900*e*e,raft9(39.4)[1]-500*e,[],-1)}
  for(let i=0;i<2;i++)chips(27.4,-200,-90+i*70,16,['#ffb06a','#ec5a34','#a9b6cc'],{v:420});splashBub(27.4,-200,-60,3,40)},
 over(t){const n=IN9.filter(([,q])=>t>q+1.05).length,m=OUT9.filter(([,q])=>t>q+.4).length;if(t<20.2)plate(t,9,17,`IN THE LITTLE BOAT  ${n} / 4`);else plate(t,20.2,25,`SAFE  ${4+m} / 8`,960,960,m===4?['#35a86a','#17603f']:undefined);plate(t,28,32.4,'TWO ROOMS LOST. NOBODY LOST.',960,960,['#35a86a','#17603f'])},
 sfx:[[.5,'drip'],[1.4,'drip'],[2.4,'drip'],[3.2,'engine'],[8.4,'thud'],[10.6,'hammer2'],[11.7,'hammer2'],[12.8,'hammer2'],[13.9,'hammer2'],[15.2,'eerie'],[16.4,'roar'],[17.7,'crash'],[20,'thud'],[20.8,'bell'],[21.6,'bell'],[22.4,'bell'],[23.2,'bell'],[23.6,'win'],[25,'crash'],[25.6,'creak'],[27.4,'mega'],[31.2,'thud'],[33.4,'grind'],[34.2,'rocket'],[35,'screech'],[40,'engine'],[40.8,'engine']]})
function raft9(t){return[keyed([[37,-900],[39.4,6]],t,1),keyed([[37,-700],[39.4,-3*RH-70]],t,1)]}
// ---------- 10 ----------
const icicle=(x,y,h,s,col=0)=>{push(x,y);poly([-h*.2,0,-h*.12,h*.5,-h*.03,h,h*.05,h*.55,h*.2,0],hor(-h*.2,h*.4,'#f4ffff','#a8e0f4','#5aa8d0'),K,5);line(-h*.08,8,-h*.03,h*.7,'#ffffffbb',5);pop()}
const iceCube=(x,y,s,i,k)=>{push(x,y,.12*sin(T*.8+i)+i);if(k<1){push(0,0,0,.8);swimmer(i%3,i,140,{coat:'drown'});pop();alpha(.9);poly([-86,-62,-20,-84,74,-66,92,10,64,72,-30,80,-92,34],'#c8f2ffaa','#ffffff',6);poly([-86,-62,-20,-84,74,-66,92,10,64,72,-30,80,-92,34],null,K,3);line(-60,-40,-10,-62,'#fff',7);line(-66,20,-40,44,'#ffffffaa',5);if(k>0)for(let j=0;j<4;j++)line(0,0,90*k*cos(j*1.7+i),80*k*sin(j*1.7+i),'#2a5a7a',4)}pop()}
LV.push({num:'10',title:'PATCHED UP',L:10,dur:40,pal:'ice',news:['ca','in'],join:{ca:8.4,in:8.6},guns:guns(10).map(g=>g.y<-200?{...g,from:12}:g),
 cam:[[0,-120,-60,1.5],[3.4,-200,-70,1.55],[6.6,0,-220,.95],[9.8,20,-200,1.1],[13,-120,-200,1.5],[16.6,120,-200,1.5],[19.4,40,-160,.95],[27,0,-190,.85],[31,-100,-170,1.35],[34,0,-130,.9],[40,300,-160,.8]],
 build:{med:7.4,gard:8},ups:()=>({tail:1}),thr:t=>1,
 crew:{ca:[[-3,'gard',60,0,3],[9.6,'gard',120,'bucket',3],[13,'garden']],in:[[-3,'med',150,0,3],[9.6,'nurse'],[30,'med',150,'tray',3]],it:[[-3,'lock',30,0,1,0,0,-1],[11.6,'med',20,'lie',0],[30,'med',60,'cheer']],de:[[-3,'cab',60,'patch',1,0,0,-1],[12,'cab',40,'wrench',0,0,0,-1]],br:[[-3,'cab',100,0,1],[11.8,'med',128,'lie',0],[32,'gal',60,'cheer']],ng:[[-3,'cab',140,0,1],[14,'garden2']],au:[[-3,'helm']]},
 horde:[{side:'U',from:17,to:36,gap:.45,mix:[0,1,2,4],rate:[[19,2.2],[28,3]],kill:19,v:330},{side:'L',from:17,to:36,gap:.5,mix:[0,1,2,3],rate:[[19,1.8]],kill:19},{side:'R',from:18,to:36,gap:.5,mix:[0,2,6,4],rate:[[20,2]],kill:20}],
 show:[[10,'MED BAY & GARDEN','fresh air, fresh bandages',[-350,-290,690,170]]],
 warn:[[17.4,'THE ICE IS WAKING UP!',0,300]],
 lines:[[2.8,'gb','Our air pump was back there.',2.1],[5.2,'it','So nobody breathe. Easy.',1.9],[8.6,'ca','Sorry we are late! Plants!',2],[11.4,'in','You. Lie down. Now.',1.8],[13.8,'ca','Plants make air. Eh?',1.9],[16,'ng','I can breathe my own name!',2],[21,'au','Were those... always there?',2],[25.4,'in','Next patient!',1.6],[31.4,'de','The red wall stays.',1.8],[33.6,'de','So we remember.',1.8],[36.6,'jp','What is that flashing?',2]],
 shake:[[9.2,14],[17.4,14],[23,12],[26.2,12]],
 inside(t){leak(-112,-96,PI,.25*(1-E(12,13,t)))},
 far(t){for(let i=0;i<9;i++){const X=((i*560-SCR*.35)%5000+5000)%5000-1900;push(X,-920);icicle(0,0,560+240*rand(i*3),i);pop()}},
 back(t){for(let i=0;i<7;i++){const x=[-760,-430,560,860,320,-620,1180][i],y=[-330,-460,-380,-120,300,240,220][i],k=E(16.4+i*.25,17.6+i*.25,t);if(k<1)iceCube(x+60*sin(t*.2+i),y+14*sin(t+i),1,i,k);chips(17.6+i*.25,x,y,14,['#e8fbff','#a8e0f4','#ffffff'],{v:300})}},
 mid(t){for(const [q,x] of [[22.4,-340],[25.6,330],[28.4,-60]]){const e=t-q;if(e>-1&&e<.85){icicle(x+(e<0?4*sin(t*50):0),-1000+(e>0?900*e*e+100*e:0),210,1)}chips(q+.8,x,-330,16,['#e8fbff','#a8e0f4'],{v:380})}},
 over(t){if(t<2.4||t>19)return;const v=t<13?mix(23,11,E(2,12,t)):mix(11,100,E(13,18.4,t)),k=E(2.4,2.8,t)*(1-E(18.6,19,t));push(290,1000+60*(1-k));alpha(k);plaque(-250,-44,500,84,v<20?['#a83a3a','#5a1a24']:['#2f7f9e','#17415c']);label('AIR',-172,0,42,'#fff',K,8,'center',F1);box(-110,-20,300,36,'#0c1a30',K,4,8);box(-105,-15,290*v/100,26,v<20?'#ff5a40':'#5affb0',null,0,6);pop()},
 sfx:[[2,'n_cough'],[5.4,'n_cough'],[7.4,'engine'],[9.1,'thud'],[13.4,'poweron'],[16.6,'creak'],[17.6,'n_glass'],[18.4,'n_glass'],[19,'n_glass'],[23.2,'n_glass'],[26.4,'n_glass'],[29.2,'n_glass'],[36,'thunder'],[38.4,'thunder']]})
// ---------- 11 ----------
const JEL=[[-620,-300,1.5],[640,-260,1.7],[-840,60,1.2],[860,120,1.35],[300,-520,1.1],[-260,-560,1.25],[60,330,1.0]]
const BOLT11=[[3.4,1],[5.2,0],[7,1],[17.4,5],[19.2,4],[21.4,1],[23.6,0],[26,5],[28.4,1],[30.4,0]]
LV.push({num:'11',title:'JELLY STORM',L:11,dur:40,pal:'jelly',news:['pl','eg'],join:{pl:11.6,eg:11.8},guns:guns(11).map(g=>g.k==='zap'?{...g,from:17.6}:g),
 cam:[[0,0,-160,.85],[3.6,40,-170,.8],[7.4,0,-130,1.1],[10.6,-60,-260,.9],[14,-140,-300,1.35],[17,-140,-260,1.0],[22,0,-200,.75],[31,0,-200,.78],[35,-100,-240,1.1],[40,0,-60,.85]],
 build:{coil:10.4},ups:()=>({tail:1}),power:(k,t)=>t>7&&t<17.4?(k==='coil'?1:.12+(rand(floor(t*9)+k.length)<.12?.4:0)):1,thr:t=>mix(1,.15,E(7,7.6,t))+1.1*E(17.4,18.4,t),scroll:t=>t<7?200*t:t<17.4?1400+60*(t-7):2024+260*(t-17.4),
 head:t=>t>7&&t<17.4?0:.85,pulse:t=>BOLT11.reduce((m,[q])=>max(m,q>17?E(q-.06,q,t)*(1-E(q,q+.7,t)):0),0),dark:t=>.3+.38*E(7,7.4,t)*(1-E(17.4,17.9,t)),
 lamps(t){const o=subLamps();for(const [x,y,s] of JEL)o.push([...jelAt(x,y,t),240*s,.75,'']);if(t>10&&t<17.4)o.push([-160,-3*RH+60,200,1]);return o},
 crew:{pl:[[-3,'coil',150,0,3],[12.4,'coilR']],eg:[[-3,'coil',50,0,3],[12.4,'coilL']],gb:[[-3,'peri']],au:[[-3,'helm']]},
 horde:[{side:'U',from:1,to:33,gap:.42,mix:[0,1,2,4],rate:[[18,1.6]],kill:18},{side:'R',from:2,to:33,gap:.4,mix:[0,2,4,6],rate:[[18,1.6]],kill:18},{side:'L',from:2,to:33,gap:.45,mix:[0,1,2,3],rate:[[18,1.4]],kill:18},{side:'D',from:4,to:32,gap:.7,mix:[1,2,4],rate:[[20,1]],kill:20}],
 sweeps:[[17.5,-160,-420,900,'zap',900],[23.7,0,-200,1200,'zap',1300],[30.5,0,-200,1500,'zap',1500]],
 show:[[14,'COIL ROOM','eats lightning for lunch',[-280,-430,230,170]]],
 warn:[[7.2,'POWER IS OUT!',0,300]],
 lines:[[2.8,'fr','Ooh. Pretty.',1.6],[4.4,'se','Pretty and ANGRY.',1.8],[8.8,'kr','No lights. No guns.',1.8],[11.6,'pl','We brought a big plug!',1.9],[15.6,'eg','Now... let it hit us.',1.7],[18.2,'pl','YES! Again! AGAIN!',1.9],[24.6,'eg','Free electricity!',1.8],[32,'us','I like jellyfish now.',1.9],[35,'jp','Deeper. Into the mud.',1.9]],
 flashes:BOLT11.map(q=>q[0]),shake:[...BOLT11.map(q=>[q[0],q[0]<8?20:12]),[12.2,14]],
 far(t){for(let i=0;i<5;i++)jellyfish(((i*430-SCR*.2)%2300+2300)%2300-1100,-300+130*sin(i*2.2)+20*sin(t+i),.55+.2*(i%3),['#ff8ad0','#8ad8ff','#c98aff'][i%3],i)},
 back(t){JEL.forEach(([x,y,s],i)=>{const [X,Y]=jelAt(x,y,t),h=BOLT11.reduce((m,[q,j])=>j===i?max(m,E(q-.8,q,t)*(1-E(q,q+.3,t))):m,0);jellyfish(X,Y,s*(1+.12*h),['#ff8ad0','#8ad8ff','#c98aff','#ffb06a'][i%4],i);if(h>0){lite(X,Y,260*s,'#ffffff',h);for(let k=0;k<3;k++)lightning(X-60*s,Y-20,X+60*s,Y+30*s,'#e8c8ff',h,(F>>2)+k,3)}})},
 mid(t){for(const [q,j] of BOLT11){const e=t-q;if(e>=0&&e<.34){const p=jelAt(JEL[j][0],JEL[j][1],t),tip=toW(-164,-3*RH-82),to=q<10?toW(q===5.2?-100:80,-2*RH-20):tip;lightning(p[0],p[1]+40,to[0],to[1],'#d9a8ff',1-e*2,F>>2,6);lightning(p[0],p[1]+40,to[0],to[1],'#ffffff',1-e*2.4,(F>>2)+7,3);lite(to[0],to[1],200,'#d9a8ff',1-e*2.6)}
   if(q>17&&e>=0&&e<1.1)ringWave(q,SX-60,SY-240,q===23.6||q===30.4?1300:800,{d:1})}},
 sfx:[[1.4,'eerie'],...BOLT11.map(q=>[q[0],'thunder']),...BOLT11.filter(q=>q[0]>17).map(q=>[q[0]+.05,'zap']),[7.1,'poweroff'],[10.4,'engine'],[12.1,'thud'],[17.5,'poweron']]})
function jelAt(x,y,t){return[x+40*sin(t*.5+x),y+46*sin(t*.8+y)]}
// ---------- 12 ----------
const brX=t=>keyed([[0,1500],[4.6,1500],[6.2,1240],[7.8,980],[9.4,720],[10.6,520],[22.8,520],[25.6,470],[34,480],[36,540],[42,820]],t,1)
const walk12=(t,ph)=>{const q=(t-4.6)/1.6;if(t<4.6||t>10.6)return 0;const u=(q+ph)%2;return u<1?sin(u*PI)*70:0}
LV.push({num:'12',title:'OLD BRASS',L:12,dur:47,pal:'mud',news:['za','sa'],join:{za:17,sa:17.2},guns:guns(12),
 boss:{name:'OLD BRASS',hp:[[4.6,1],[10.6,1],[16,.94],[25,.82],[32.6,.7],[36,.2],[38.4,0]]},
 cam:[[0,560,60,.72],[4.4,900,60,.8],[7,560,40,.7],[10.4,260,0,.82],[14,120,-60,.85],[17.6,-200,20,.85],[21,-160,100,.85],[25,160,120,.8],[27.6,160,60,.85],[31.4,420,-140,.95],[34.6,400,-120,.95],[38,420,-160,.72],[42,100,-140,.75],[47,60,-100,.85]],
 build:{bay:16.2},ups:()=>({tail:1}),floor:t=>470,scroll:t=>t<4.6?90*t:414+200*Math.max(0,t-40),thr:t=>t<10.6?.5:t<37?.9:1.1,
 sub(t){const g=t>10.8&&t<33.6?1:0,sh=E(11,12,t)*(1-E(16,17,t)),li=E(12.6,14.6,t)*(1-E(23.6,25,t));return[g*(20*sin(t*5.2)*sh),-70*li+30*sin(t*6.1)*sh,g*(.13*sin(t*5.2)*sh-.13*li)]},
 alarm:t=>E(11,11.4,t)*(1-E(34,35,t)),
 crew:{za:[[-3,'bay',60,0,3],[18,'reel2']],sa:[[-3,'bay',150,0,3],[18,'reel']],kr:[[-3,'sonarD'],[24.4,'dock',114,0,0],[43.4,'dock',114,0,3,0,1],[43.6,'sonarD']],se:[[-3,'hatch'],[24.6,'dock',130,0,0],[43.8,'dock',130,0,3,0,1],[44,'hatch']],au:[[-3,'helm']],fr:[[-3,'dome',70,0,0,0,0,1],[10.6,'dome',40,'scared',1,0,0,1],[17,'gal',120,'brace',1]]},
 hide:(n,t)=>(n==='kr'||n==='se')&&t>25.4&&t<(n==='kr'?43.4:43.8),podAway:t=>t>26&&t<43,noPod:t=>t>26&&t<43,
 horde:[{side:'L',from:12,to:38,gap:.55,mix:[0,1,2,3],rate:[[14,1.6]],kill:14},{side:'U',from:12,to:40,gap:.5,mix:[0,1,2,4],rate:[[14,1.8]],kill:14}],
 bossShots:[[8,24,.5,['harp','torp','flak']]],aim:t=>[brX(t),-60,90],
 show:[[19,'HARPOON BAY','fishing for giants',[-520,-10,270,170]]],
 warn:[[5,'THE STATUE IS WALKING!',0,300],[11.2,'HE HAS THE NOSE!',0,300]],
 lines:[[2.8,'fr','Nice statue.',1.5],[7.4,'fr','Bad statue! BAD!',1.8],[13.2,'jp','He is SHAKING us!',1.9],[17.6,'za','Fishing time.',1.6],[20.4,'sa','Got his boot!',1.7],[23,'za','PULL! PULL!',1.7],[26.8,'se','He breathes through a hose.',2],[29.4,'kr','Not for long.',1.6],[33.4,'se','Snip.',1.2],[38.4,'us','He is... flying?',1.9],[41,'sa','Goodbye, big man!',1.9],[44,'gb','Shipwrecks ahead. Many.',2.1]],
 spots:{kr:t=>t>25.4&&t<43.4?[pod12(t)[0]+30,pod12(t)[1]-20]:null,se:t=>t>25.4&&t<43.8?[pod12(t)[0]-10,pod12(t)[1]-20]:null},
 shake:[[6.2,14],[7.8,16],[9.4,18],[10.8,26],[12,14],[13.2,14],[14.4,14],[15.6,14],[17.8,14],[20.2,12],[24,14],[33,16]],
 mid(t){const x=brX(t),fl=E(35.4,42.6,t),y=132-1500*fl*fl-60*E(35,36,t),wk=t>4.6&&t<10.6,hold=E(10,10.8,t)*(1-E(33.6,34.2,t)),tug=E(23,25.4,t),nose=toW(236,-128),chin=toW(262,34),fallL=[x-170+40*sin(t*9),y-330+40*sin(t*7)],fallR=[x+190+40*sin(t*8),y-330+30*sin(t*6)],idL=[x-190+18*sin(t*2),y+40],idR=[x+190,y+50+14*sin(t*2)]
  let hL=swing([x-120,y-230],idL,nose,E(9.9,10.7,t),-2.3),hR=swing([x+120,y-230],idR,chin,E(9.9,10.7,t),-2.3);if(t>25)hR=swing([x+120,y-230],chin,[x+230,y-60+20*sin(t*7)],E(24.4,25.4,t));if(t>33.5){hL=swing([x-120,y-230],nose,fallL,E(33.6,34.5,t),-1.9);hR=swing([x+120,y-230],[x+230,y-60+20*sin(t*7)],fallR,E(33.6,34.5,t),-1)}
  const st=(ph,o)=>{if(t<4.6||t>10.6)return x+o;const q=(t-4.6)/1.6+ph,k=floor(q),u=q-k,a=k%2===0;const X=n=>brX(clamp(4.6+n*1.6,4.6,10.6));return a?mix(X(k-1-ph+0),X(k+1-ph),E(.0,1,u))+o:X(k-ph)+o}
  const fL=fl>0?[x-100+30*sin(t*5),y+320]:[x-90-120*tug*(1-E(33,34.5,t)),470-walk12(t,0)],fR=fl>0?[x+90+30*sin(t*5+2),y+330]:[x+92,470-walk12(t,1)]
  if(t<43)brass(x,y,{d:-1,s:1,hL,hR,fL,fR,gL:t<9.9?.3:hold>0?.8:.2,gR:t<9.9?.3:t<24.6?.8:.2,dead:t<4.3?1:0,eye:t>36?'#7affe8':undefined,cut:t>32.6?1:0,fill:E(32.8,36,t),mouth:t>10.6&&t<24?.8:t>33?1:.2,lean:(wk?.05*sin((t-4.6)*PI/1.6):0)-.1*tug*(1-E(33,34,t))+.12*sin(t*4)*fl,tilt:t>33?.2*sin(t*6):.04*sin(t*2)})
  // the harpoon line round his boot
  if(t>19.4&&t<34){const a=toW(-506,40),k=E(19.4,20.2,t),b=[mix(a[0],fL[0]+10,k),mix(a[1],fL[1]-70,k)];ropeTo(a[0],a[1],b[0],b[1],t<23?70*(1-E(20.2,23,t))+16:4+4*sin(t*30),7);if(k>=1){dot(fL[0]+4,fL[1]-72,48,null,K,14,14);dot(fL[0]+4,fL[1]-72,48,null,'#d9b06a',8,14)}else{push(b[0],b[1],atan2(b[1]-a[1],b[0]-a[0]));poly([-6,-12,30,0,-6,12],'#cfd8ea',K,4);pop()}}
  if(t>=26&&t<43){const [px,py]=pod12(t),cut=t>31.4&&t<33;pod(px,py,-.25*E(28.6,30.6,t)*(1-E(33.4,34.6,t))+.05*sin(t*3),{out:E(26,26.5,t)*(1-E(42.4,42.95,t)),d:t<34?1:-1,crew:['kr','se'],mood:3,v:1.3,reach:go2([[104,34],[96,50]],[[118,6+8*sin(t*8)],[112,26-8*sin(t*8)]],E(31.2,31.7,t)*(1-E(33,33.5,t))),grip:cut?.5+.5*sin(t*12):.4});if(cut&&F%6<3)sparkle(px+130,py-10,(t*4)%.4,9,'#ffd24a',1.4)}
  splashBub(32.6,x+230,-400,3,34);for(const [q,o] of [[6.2,-90],[7.8,92],[9.4,-90]]){const e=t-q;if(e>0&&e<1.2)for(let i=0;i<7;i++)dot(brX(q)+o+(i-3)*60*(.5+e),470-30*e+8*(i%2),34*(1-e/1.2)*(1+e),'#9a7a5a',K,3)}},
 sfx:[[4.3,'poweron'],[6.2,'mega'],[7.8,'mega'],[9.4,'mega'],[10.8,'crash'],[12,'creak'],[13.4,'creak'],[14.8,'creak'],[16.2,'engine'],[17.8,'thud'],[19.4,'harp'],[20.2,'thud'],[22.8,'winch'],[24.4,'winch'],[31.4,'saw'],[32.6,'pfft'],[33,'steam'],[34.8,'pfft'],[36.4,'rocket'],[43,'thud']]})
function pod12(t){const k=[[25.4,...POD],[26.4,-149,330],[28.4,250,380],[29.4,330,120],[31.2,480,-330],[33.4,480,-330],[35.6,250,-560],[38,-460,-330],[41,-500,260],[43,...POD]];return[keyed(k,t,1),keyed(k,t,2)]}
// ---------- 13 ----------
// a dead submarine with somebody at the wheel. nose to the right
function zsub(x,y,d,s,i,o={}){push(x,y,o.a??.03*sin(T*1.1+i),d*s,s);const on=o.on??1,C=['#8a9a7a','#4f6a5c','#22323a'];fin([-300,-50,-390,-120,-400,0],'#6a5a4a');fin([-300,40,-390,110,-400,0],'#6a5a4a');propeller(-392,0,60,T*(on>.1?20:0),{v:on*.8})
 poly([-70,-110,-50,-190,60,-190,86,-110],vert(-190,90,...C),K,9);line(20,-190,20,-250,K,13);line(20,-190,20,-250,'#5d6a66',7);blob([-330,-10,-290,-86,-120,-124,120,-124,300,-88,384,-10,330,70,160,112,-140,112,-290,78],vert(-124,240,...C),K,10,.5)
 for(const [u,v,r] of [[-230,20,40],[90,60,34],[200,-70,28]])blob([u-r,v,u-r*.3,v-r*.7,u+r,v-r*.2,u+r*.6,v+r*.6,u-r*.4,v+r*.7],'#7a3f2a',null,0);for(let u=-280;u<330;u+=44)dot(u,-74+abs(u)*.06,4,'#00000055');curve([-300,40,-80,66,140,62,320,24],'#ffffff18',9)
 for(const u of [-190,-80,30]){dot(u,-20,34,'#2a3430',K,6);dot(u,-20,24,on>.05?'#b8ff5a':'#101a1c',K,4);if(on>.05){lite(u,-20,90,'#b8ff5a',.8*on);dot(u-7,-22,5,'#1a2a14');dot(u+8,-22,5,'#1a2a14')}}
 {const j=o.jaw??.3;poly([200,30,390,-6,384,40+60*j,300,82+70*j,210,86+40*j],'#140a14',K,7);for(let k=0;k<6;k++){poly([212+k*30,24-k*4,238+k*30,20-k*4,226+k*30,56-k*3],'#f4ecc8',K,3.6);poly([214+k*28,84+42*j-k*4,240+k*28,82+44*j-k*5,226+k*28,50+46*j-k*4],'#e4dcb8',K,3.6)}dot(262,-52,26,on>.05?'#ffce3a':'#2a3430',K,6);if(on>.05){dot(268,-50,10,'#c92a1a');lite(262,-52,90,'#ffce3a',.8*on)}line(232,-88,296,-70,K,12)}
 for(let k=0;k<3;k++){push(-150+k*110,-126,0,1);clinger(k%2,k+i,110,{coat:'drown'});pop()}pop()}
const Z13=t=>[[keyed([[0,1150],[9,1100],[12,1500],[16.6,800],[24.4,690],[26,980],[34,2600]],t,1),keyed([[0,240],[9,240],[12,-60],[24.4,-60],[26,-80]],t,1),-1],[keyed([[0,-1150],[6,-1500],[12,-1700],[16.6,-1010],[24.4,-930],[26.4,-1200],[31,-1250],[40,-1500]],t,1),keyed([[0,220],[6,100],[16.6,0],[24.4,0]],t,1),1]]
LV.push({num:'13',title:'THE DEAD FLEET',L:13,dur:43,pal:'grave',news:['co','ar'],join:{co:9.8,ar:10},guns:guns(13),
 cam:[[0,-60,60,.7],[4.4,-60,30,.72],[8.4,-120,-80,.8],[12.4,-200,-120,1.05],[15,-60,-60,.72],[19,-100,-60,.72],[23.6,-60,-80,.8],[25.6,-100,-60,.7],[31,-200,-100,.72],[36,0,40,.8],[43,60,200,.75]],
 build:{core:8.8,map:9.6},ups:t=>({tail:1}),thr:t=>t<11?.5:mix(.8,1.8,E(24.6,26,t)),scroll:t=>t<24.6?90*t:2214+520*(t-24.6),floor:t=>560+500*E(33,42,t),depth:t=>1900+100*t/33+600*E(33,43,t),
 sub:t=>[t>16.6&&t<24.6?8*sin(t*21):0,60*E(34,42,t),(t>16.6&&t<24.6?.012*sin(t*25):0)+.1*E(33,36,t)],alarm:t=>E(16.6,17,t)*(1-E(25,26,t)),pulse:t=>E(23,24.5,t)*(1-E(24.6,25.2,t)),
 crew:{co:[[-3,'core',150,0,3],[11,'coreL']],ar:[[-3,'map',60,0,3],[11.4,'chart']],au:[[-3,'helm']],ng:[[-3,'pump0']].slice(1).concat([[-3,'gal',60,0,0],[11.6,'coreR']]),tr:[[-3,'rackT'],[18,'torp',150,'tube',1],[24,'rackT']]},
 power:(k,t)=>t>17&&t<24.4&&(rand(floor(t*7)+k.length*3)<.2)?.4:1,
 horde:[{side:'U',from:5,to:36,gap:.36,mix:[0,1,2,4],rate:[[11,2.2]],kill:11},{side:'R',from:6,to:36,gap:.4,mix:[0,2,6,4],rate:[[11,2]],kill:11},{side:'L',from:6,to:36,gap:.4,mix:[0,1,2,3],rate:[[11,2]],kill:11},{side:'D',from:9,to:35,gap:.6,mix:[1,2,4],rate:[[13,1.4]],kill:13}],
 bossShots:[[17,24,.5,['torp','harp']],[27,33,.45,['flak']]],aim:t=>{const z=Z13(t);return t<26?[z[0][0]-200,z[0][1],80]:[z[1][0]+200,z[1][1],80]},
 sweeps:[[24.7,-100,-60,1500,'bubble',1500]],
 show:[[12.4,'REACTOR & MAP ROOM','please do not lick it',[-570,-430,840,300]]],
 warn:[[5,'THEY ARE NOT EMPTY!',0,300],[16.8,'THEY ARE SQUEEZING US!',0,300]],
 lines:[[2.6,'eg','So many submarines...',1.8],[7.4,'co','Pick us up! We have a sun!',2],[10,'ar','And a map! Mostly right!',1.9],[14,'gb','Two of them. Both sides!',1.9],[19,'id','The walls are talking!',1.9],[21.6,'co','Reactor at... all of it.',2],[24.9,'au','PUNCH IT!',1.4],[28,'tr','One is still behind us!',1.9],[33.2,'ar','A hole. A very deep hole.',2.1],[36,'au','Good. They will not follow.',2],[39.4,'gb','Why will they not follow?',2.2]],
 shake:[[10.2,14],[11,12],[16.6,26],[18,14],[19.4,16],[20.8,18],[22.2,18],[23.4,18],[24.7,28],[26.4,24],[32,24]],flashes:[24.7,26.4,32],
 far(t){for(let i=0;i<4;i++){const X=((i*980-SCR*.45)%3920+3920)%3920-1900;zsub(X,-60+150*(i%2)-90,i%2?1:-1,.42,i+5,{on:t>5+i*.3?.7:0,jaw:.1})}},
 inside(t){if(t>16.6&&t<25){crackArt(-520,-RH-60,.4*E(16.6,17.4,t),1,2);crackArt(230,-60,.4*E(17.6,18.4,t),1,6);leak(-536,-RH-90,0,.4*E(17,18,t));leak(-490,RH-90,0,.4*E(19,20,t))}},
 back(t){const [a,b]=Z13(t),on=E(4.6,5.2,t);if(t<26.4)zsub(a[0],a[1],a[2],1.08,1,{on,jaw:t>15?.4+.3*sin(t*7):.1,a:t>16.6?.03*sin(t*19):undefined});if(t<32)zsub(b[0],b[1],b[2],1.08,2,{on,jaw:t>15?.4+.3*sin(t*6):.1})},
 mid(t){const z=Z13(26.4)[0],w=Z13(32)[1];uboom(z[0]-60,z[1],t-26.4,330,4);uboom(w[0]+100,w[1],t-32,330,8);chips(26.4,z[0],z[1],26,['#4f6a5c','#7a3f2a','#8a9a7a'],{v:620,w:160});chips(32,w[0],w[1],26,['#4f6a5c','#7a3f2a','#8a9a7a'],{v:620,w:160});ringWave(24.7,SX-60,SY-60,1500,{d:1.2});if(t>16.6&&t<24.6)for(const p of [[326,-60],[-566,-140]])if(sin(t*31+p[0])>.1){const q=toW(...p);sparkle(q[0],q[1]+30*sin(t*17),(t*4)%.4,10,'#ffd24a',1.6)}},
 sfx:[[1,'creak'],[4.8,'horn'],[8.6,'engine'],[10.1,'thud'],[10.9,'thud'],[15,'engine'],[16.6,'mega'],[18,'creak'],[19.4,'creak'],[20.8,'creak'],[22.2,'creak'],[23,'charge'],[24.7,'sonic'],[24.8,'rocket'],[26.4,'mega'],[32,'mega'],[38,'eerie'],[41,'creak']]})
// ===================== The bottom =====================
// ---------- 14 ----------
const bonesX=t=>4300-SCROLL14(t),SCROLL14=t=>t<30?118*t:3540+20*(t-30)
LV.push({num:'14',title:'TOO DEEP',L:14,dur:42,pal:'hadal',news:[],guns:guns(14),
 cam:[[0,-100,-120,.95],[6,-100,-60,.8],[11,-60,100,.72],[15,-40,-140,1.2],[19.6,-60,-140,1.1],[22.4,0,-60,.7],[27,120,60,.7],[30,420,180,.72],[33,500,230,.72],[36,300,60,.6],[42,160,60,.56]],
 ups:t=>({tail:1}),thr:t=>t<29.4?.7:t<37?.15:1.8,scroll:t=>SCROLL14(t),floor:t=>700,depth:t=>2600+400*E(0,34,t),
 sub:t=>[0,20*sin(t*.5)-60*E(36,40,t),.02*sin(t*.7)-.08*E(36,39,t)],
 dark:t=>.66-.24*E(19.6,21,t)*(1-E(27,28.6,t)),lamps(t){const o=subLamps(),x=bonesX(t);if(t>28.6){o.push([x+70,480,(260+260*E(33.6,35,t))*E(29,29.6,t),1,''])}if(t>36)o.push([x+300,480,900*E(36,38,t),.6,'']);return o},
 flood:t=>({}),alarm:t=>E(36,36.4,t),power:(k,t)=>t>14.4&&t<15&&F%7<3?.3:1,
 crew:{au:[[-3,'helm']],id:[[-3,'dome',100,0,0,0,0,1],[11.4,'dome',104,'point',1,0,0,1],[15,'dome',90,'scared',1,0,0,1],[28,'dome',100,0,1,0,0,1]],de:[[-3,'coreR'],[13.6,'core',170,'push',2,0,0,1],[19.6,'core',170,'wrench',0,0,0,1],[23,'coreR']],it:[[-3,'med',40,0,0],[13.8,'med',30,'push',1,0,0,-1],[19.6,'med',34,'patch',0,0,0,-1],[24,'med',60,0,0]],us:[[-3,'tubeA'],[14.4,'torp',200,'push',1,0,0,1],[20,'tubeA']],jp:[[-3,'cab',40,'hammer',0,0,0,-1],[24,'cab',60,0,0]],vn:[[-3,'bay',30,0,0],[14,'bay',24,'push',1,0,0,-1],[20,'bay',40,0,0]],fr:[[-3,'prep'],[21,'gal',130,'tray',3]],pl:[[-3,'coilR']],eg:[[-3,'coilL']]},
 horde:[{side:'D',at:[[-900,-1100,0],[-500,-1150,0],[0,-1200,0],[500,-1150,0],[900,-1100,0]],src:[200,1000],from:20.4,to:26,gap:.13,mix:[0,1,2,4,6,0,1],v:520,pass:(q,z)=>[z.s[0]*.9+60*(rand(z.i*3)-.5)*q+50*sin(q*2+z.i),1000-300*q,-1.57],skin:['stone','drown']}],
 warn:[[36.2,'IT IS NOT A CAVE!',0,300]],
 lines:[[2.8,'au','No zombies.',1.4],[4.6,'id','I do not like it.',1.7],[8.4,'eg','So quiet...',1.5],[11.2,'id','Those are very big ribs.',2],[14.4,'de','The sea is pushing in!',1.8],[17,'it','Then push BACK!',1.6],[21.4,'us','Zombies! Hundreds!',1.7],[23.8,'tr','They are not stopping.',1.9],[26.2,'gb','They are running AWAY.',2],[30.6,'id','That rock just blinked.',2.1],[33.6,'au','Everybody be very quiet.',2.1],[38,'au','GO! GO! GO!',1.7]],
 shake:[[14.4,18],[15.6,12],[16.8,14],[18,10],[29.2,6],[36,28],[37,20],[38.4,20],[40,16]],
 inside(t){for(const [q,x,y,i] of [[14.4,-528,-RH-84,1],[15.6,236,-RH*0-80,2],[16.8,-488,RH-90,4],[18,220,RH-50,5]]){if(t>q)crackArt(x,y,.3*E(q,q+.2,t),1,i);if(t>q&&t<q+4)leak(x,y,x<0?0:PI,.45*(1-E(q+3,q+4,t)));const e=t-q;if(e>0&&e<.7){dot(x+(x<0?1:-1)*620*e,y+240*e*e,4,'#ffd9a0',K,2)}}},
 behind(t){const x=bonesX(t),r=E(36,40,t);moby(x-60*r,540-330*r+10*sin(t*26)*E(33.6,36,t)*(t<36.4?1:0),{d:1,s:1.35,part:'back',heart:t>36?1:0,hi:10,wave:r,eye:'#7affe8',hB:[-300+80*sin(t*2)*r,330]})},
 back(t){const x=bonesX(t),r=E(36,40,t),o=E(29,29.5,t);moby(x-60*r,540-330*r+10*sin(t*26)*E(33.6,36,t)*(t<36.4?1:0),{d:1,s:1.35,part:'front',life:t<29.1?0:1,wave:r,jaw:.05+.8*E(37,38.4,t),hF:[-250+120*sin(t*2)*r,430]});if(o<=0)return},
 mid(t){if(t>34&&t<40)for(let i=0;i<16;i++){const x=-300+i*110,e=((t-34)*.7+rand(i))%1;dot(x+40*sin(i+t),660-260*e,(26+30*rand(i))*(1-e),'#24345a',null)}},
 sfx:[[1,'eerie'],[6,'creak'],[9.4,'creak'],[12.4,'n_heart'],[14.4,'crash'],[15.6,'bolt'],[16.8,'bolt'],[18,'bolt'],[20.6,'n_swarm'],[29.1,'eerie'],[29.2,'boom'],[31.4,'n_heart'],[33,'n_heart'],[34.4,'grind'],[36,'mega'],[36.6,'roar'],[38,'roar2'],[38.4,'rocket']]})
// ---------- MAX ----------
const MS=2.15,mbX=t=>keyed([[0,-2900],[4,-2350],[7,-2050],[8.2,-1700],[9.4,-2100],[11.4,-1760],[12.4,-1960],[13.6,-1600],[16.6,1280],[45,1280],[46.6,900],[51,-1500],[54,-2300],[60,-2700]],t,1),mbY=t=>keyed([[0,-300],[13.4,-240],[16.4,-540],[45,-540],[49,-330],[51,-160],[53,60],[56.6,420],[60,440]],t,1)
const hrt=t=>{const u=10*96;return[mbX(t)-u*MS,mbY(t)+(-30+34*sin(T*1.1-3.4)*mbW(t)+160)*MS]},mbW=t=>1-E(44,50,t)
const podM=t=>{const h=hrt(min(t,44.6)),k=[[26,...POD],[27.4,-149,420],[30,h[0]+330,h[1]+240],[31.6,h[0]+150,h[1]+20],[43.2,h[0]+150,h[1]+20],[44.4,h[0]+260,h[1]+30],[46.4,-900,100],[49,-1050,60],[52.4,-900,260],[55,-420,330],[56.4,...POD],[99,...POD]];return[keyed(k,t,1),keyed(k,t,2)]}
const heartM=t=>{const h=hrt(min(t,43.2)),p=podM(t),k=E(43.2,43.9,t),q=[p[0]-120-20*sin(t*3),p[1]+70+10*sin(t*2)];return t<43.2?h:t<56.4?go(h,q,k):go(q,[-149,RH+210],E(56.4,57.6,t))}
const heartLamp=(x,y,s,on=1)=>{lite(x,y,300*s,'#ff5a7a',.7*on);push(x,y,.08*sin(T*2),s*(1+.05*sin(T*5)));poly([-38,-54,38,-54,52,-30,46,50,-46,50,-52,-30],'#3a2a40',K,7);dot(0,2,33,radial(0,2,36,'#ffffff','#ff9ab0','#e02a5a'),K,4);for(const u of [-26,0,26])line(u,-50,u,48,K,6);box(-52,-66,104,18,'#c9a03e',K,5,5);dot(0,-74,12,null,K,8);dot(0,-74,12,null,'#c9a03e',4);pop()}
LV.push({num:'MAX',title:'MOBY DREAD',L:15,dur:69,pal:t=>t<50?'dread':'dread',news:[],guns:guns(15),
 boss:{name:'MOBY DREAD',hp:[[2.6,1],[13,.97],[24,.95],[37,.9],[42.8,.35],[44.2,0]]},
 cam:[[0,-700,-60,.5],[4,-640,-60,.52],[8,-560,-60,.55],[12.4,-560,-60,.52],[14.6,-200,-100,.5],[17.4,-60,-140,.62],[22,-60,-140,.6],[25,-100,40,.9],[27.6,-260,100,.8],[31.4,-640,-160,.8],[34.4,60,-300,1.5],[37.2,60,-300,1.5],[38.6,-420,-140,.68],[43,-420,-140,.68],[45,-460,-100,.62],[47,-260,-60,.55],[51,-440,-40,.5],[55,-300,60,.72],[57.6,-140,20,.9],[60,-60,-80,.62],[64,20,-140,.72],[66,120,-340,1.5],[69,130,-350,1.6]],
 ups:t=>({tail:1}),thr:t=>t<16?1.7:t<44.6?.3:t<54?1.9:.4,scroll:t=>t<16?420*t:t<45?6720+30*(t-16):t<54?7590+480*(t-45):11910+40*(t-54),floor:t=>900-360*E(50,57,t),depth:t=>3000-100*E(50,69,t),
 sub:t=>[t<14?30*sin(t*1.3):0,t<14?40*sin(t*1.7):0,(t<14?.05*sin(t*1.7):0)+.05*sin(t*18)*exp(-1.6*abs(t-14.6))+.02*sin(t*23)*E(21,22,t)*(1-E(43,44,t))],
 calm:1,dark:t=>.5*E(0,.5,t)+.16*E(15,16.4,t)-.3*E(52,58,t),
 lamps(t){const o=subLamps(),x=mbX(t),y=mbY(t);if(t<44)o.push([x+150,y-150,620,1,'']);if(t<44.6||t>46)o.push([...heartM(t),t>56?260:420,.95,'']);if(t>26&&t<56.4){const p=podM(t);o.push([p[0],p[1],190,1,''])}if(t<15)o.push([x+700,y-60,900,.7,'']);if(t>52)o.push([mbX(t)+600,mbY(t),1200*E(52,57,t),.55,'']);return o},
 alarm:t=>E(13.6,14,t)*(1-E(17,18,t))*.8+E(21,21.6,t)*(1-E(24.4,25,t))+E(47,47.4,t)*(1-E(51,52,t)),
 power(k,t){if(k==='map')return t<36.6?1:0;return t>33&&t<36.6?(rand(floor(t*8)+k.length)<.3?.35:.75):1},
 crew:{au:[[-3,'helm'],[23.6,'dock',114,0,2],[56.6,'dock',114,'cheer',3,0,1],[58.6,'cab',150,'cheer',3],[63.6,'gal',30,0,0]],ph:[[-3,'noseL'],[23.6,'helm']],kr:[[-3,'sonarD'],[24,'dock',150,0,0],[56.8,'dock',130,0,3,0,1],[57.6,'sonarD']],vn:[[-3,'torp',60,'tube',2],[22.6,'dock',90,0,2],[57,'dock',96,'cheer',3,0,1],[60,'dock',60,'cheer',3]],
  za:[[-3,'reel2']],sa:[[-3,'reel']],ar:[[-3,'chart'],[34.6,'map',160,0,1,0,0,-1],[35.8,'tow',40,0,1,0,0,1],[62,'map',70,0,0,0,0,-1]],co:[[-3,'coreL']],ng:[[-3,'coreR']],de:[[-3,'tow',84,'wrench',0,0,0,1],[34.4,'tow',96,0,2,0,0,1],[36,'tow',98,'pull',2,0,0,-1],[38,'tow',84,0,0]],pl:[[-3,'coilR']],eg:[[-3,'coilL']],
  id:[[-3,'dome',100,'scared',1,0,0,-1],[16,'dome',96,'point',1],[24,'dome',90,0,0,0,0,1],[56,'dome',90,'cheer',3]],gb:[[-3,'peri'],[33,'gal',150,0,1],[56,'gal',150,'cheer',3],[62,'tow',96,0,0,0,0,1]],fr:[[-3,'gal',90,'hold2',1,0,0,1],[58,'gal',90,'cheer',3]],
  tr:[[-3,'rackT']],us:[[-3,'tubeA'],[57,'torp',180,'cheer',3]]},
 hide:(n,t)=>['au','kr','vn'].includes(n)&&t>25.6&&t<({au:56.6,kr:56.8,vn:57})[n],podAway:t=>t>26&&t<56.4,noPod:t=>t>26&&t<56.4,
 horde:[{side:'L',from:-4,to:12,gap:.4,mix:[0,2,6,6],rate:[[3,2]],kill:3,v:380},{side:'U',from:17,to:44,gap:.36,mix:[0,1,2,4],rate:[[19,2]],kill:19,src:[-100,-760],v:200},{side:'D',from:18,to:44,gap:.5,mix:[1,2,4],rate:[[20,1.6]],kill:20,src:[0,560],v:200},{side:'R',from:18,to:43,gap:.5,mix:[0,2,3,6],rate:[[20,1.6]],kill:20,src:[1250,-100]}],
 sweeps:[[44.2,0,0,2400,'knock',2200]],
 bossShots:[[2.8,12.6,.28,['torp','harp','flak']]],aim:t=>[mbX(t)+500,mbY(t)+20,420],
 warn:[[2.8,'IT IS ALL HOLES!',0,300],[13.7,'IT IS EATING US!',0,300],[21.2,'THE RIBS ARE CLOSING!',0,300],[33.2,'NOT ENOUGH POWER!',0,300],[47,'THE MOUTH IS CLOSING!',0,300]],
 lines:[[5,'us','We are shooting through it!',2],[8.4,'th','Faster! FASTER!',1.7],[17.4,'id','We are in its belly.',1.8],[19.4,'fr','It HAS no belly!',1.7],[23,'kr','That light! That is its heart!',2.2],[25.2,'au','Little boat. With me.',1.6],[28.4,'sa','Line is out!',1.6],[31.6,'au','Hooked! PULL!',1.6],[34.9,'de','Then one room goes dark.',1.7],[36.8,'ar','My maps...',1.2],[39,'za','More! It is moving!',1.8],[42.2,'co','GIVE IT EVERYTHING!',1.7],[45.2,'ph','Leave the way we came!',1.9],[49.4,'gb','Where is the little boat?!',1.8],[53.4,'vn','Wait for us!',1.6],[57.6,'jp','Twenty-five. All of them.',2.1],[63.2,'gb','Who turned off this light?',2.1],[66,'ar','...I live here now.',2.2]],
 spots:Object.fromEntries(['au','kr','vn'].map(n=>[n,t=>t>25.6&&t<56.5?[podM(t)[0]+20,podM(t)[1]-24]:null])),
 shake:[[1.4,14],[8.2,24],[11.4,22],[14.2,30],[16,24],[21.2,18],[22.6,14],[24,12],[31.6,10],[39,12],[40.6,14],[42.4,16],[43.2,28],[44.2,24],[47.6,18],[49.6,24],[53.6,26],[55,18],[56.4,8]],
 back(t){moby(mbX(t),mbY(t),mbO(t,'back'));},
 mid(t){moby(mbX(t),mbY(t),mbO(t,'front'));
  const [px,py]=podM(t),h=heartM(t);
  if(t>28&&t<44.4){const a=toW(-500,40),k=E(28,31.4,t),b=k<1?[px-90,py+20]:[h[0]+20,h[1]+60];ropeTo(a[0],a[1],b[0],b[1],t<33?60*(1-E(31.4,33,t))+8:5*sin(t*34),8)}
  if(t>=43.2)heartLamp(h[0],h[1],MS*mix(1,.52,E(43.4,45,t)));if(t>43.4&&t<56.6)ropeTo(px-60,py+22,h[0],h[1]-60*MS*.6,10,5);if(t>=56.4)ropeTo(...toW(-149,RH+20),h[0],h[1]-70,4,5)
  if(t>26&&t<56.4){const pull=t>31.4&&t<43.6;pod(px+(pull?8*sin(t*25):0),py,.06*sin(t*3),{d:t<44?-1:1,s:1.15,out:E(26,26.5,t)*(1-E(55.8,56.35,t)),crew:['kr','au','vn'],mood:pull?2:3,v:t>33?1.7:1.2,reach:go2([[104,34],[96,50]],[[104,20],[100,44]],E(31.4,31.9,t)*(1-E(43.2,43.6,t))),grip:pull?.1:.4})}
  if(pullOn(t))for(let i=0;i<5;i++)if(rand(i+(F>>2))<.4)sparkle(h[0]+60*(rand(i*3)-.5),h[1]-130,(t*3+i*.2)%.5,8,'#ffb0c0',1.6);
  if(t>43.2)shock(...hrt(43.2),t-43.2,900,'#ff9ab0');for(const q of [50.6,52,53.6,55])for(let i=0;i<12;i++){const e=t-q;if(e>0&&e<2.4){const x=mbX(t)-1800+i*220;dot(x+120*(rand(i+q)-.5),560-220*e+60*sin(i),(50+50*rand(i*3+q))*(1-e/2.4),'#4a5a86',null)}}
  if(t>54){const k=E(57,62,t),R=mbX(60);for(let i=0;i<18;i++){const x=mbX(t)-1700+i*150,g=E(56.6+i*.14,58.6+i*.14,t);if(g>0){push(x,mbY(t)+(i<12?-60:-150)*1,0,g);grow('coral',i*7+2,150+60*rand(i),['#ff6fa0','#ffb03a','#5ad0c0','#c98aff']);pop()}}if(k>0)for(let i=0;i<4;i++)fish(mbX(t)-900+i*420+60*sin(t*.8+i),mbY(t)-330-60*(i%3),2*k,['#ffb03a','#ff6fa0','#5ad0ff','#ffe27a'][i],1,i)}},
 fit(t){if(t>61.5){const e=E(62.4,63,t);if(e>0)for(const d of [-1,1]){const x=64+70,y=-2*RH-28;const b=(t+.4)%2.7<.12?0:1;dot(x+d*8,y,6.4,'#fff',K,2,6.4*b);if(b)dot(x+d*8-1.5,y,2.8,K)}}},
 over(t){plate(t,34.6,38,'ONE ROOM GOES DARK',960,960);plate(t,57,61,'25 / 25 ON BOARD',960,960,['#35a86a','#17603f']);const w=E(43.2,43.3,t)*(1-E(43.3,44.2,t));if(w>0){push();alpha(w*.8);box(0,0,1920,1080,'#ffe0ea');pop()}},
 sfx:[[.3,'roar'],[1.4,'mega'],[4.6,'grind'],[8.2,'n_snap'],[9.6,'roar2'],[11.4,'n_snap'],[13.6,'roar'],[14.2,'mega'],[16,'boom'],[18,'n_heart'],[19.4,'n_heart'],[21.2,'grind'],[22.8,'grind'],[26,'thud'],[26.4,'engine'],[28,'harp'],[31.4,'thud'],[32,'winch'],[33.2,'poweroff'],[36.6,'n_switch'],[37.4,'charge'],[38.2,'winch'],[39.6,'winch'],[41,'winch'],[42.4,'winch'],[43.2,'mega'],[43.6,'n_glass'],[44.2,'sonic'],[45.4,'rocket'],[47.4,'grind'],[49.6,'n_snap'],[50.6,'boom'],[52,'boom'],[53.6,'mega'],[55,'boom'],[56.4,'thud'],[57,'win'],[63,'drip'],[65.4,'drip']]})
function pullOn(t){return t>31.6&&t<43.2}
function mbO(t,part){const alive=t<44.2,snap=(q)=>E(q-.9,q-.15,t)*(1-E(q-.12,q,t)),J=max(snap(8.2),snap(11.4),E(12.6,13.6,t)*(1-E(15.4,16.2,t)),t>45.4?.95*(1-E(46.8,50.4,t)):0,.12+.05*sin(t*3)*(alive?1:0)),row=t<44?1:0
 return{d:1,s:MS,part,jaw:J,life:alive?1:0,heart:t<43.2?1:0,hi:10,wave:mbW(t),close:.5*E(21.2,30,t)+.3*sin(t*4)*.2*E(21,22,t)-.3*E(44,46,t),rib:1,a:.05*sin(t*.9)*row*(t<16?1:.2)+.0,hF:[-250+150*sin(t*1.9)*row,430+70*cos(t*1.9)*row],hB:[-300+150*sin(t*1.9+.8)*row,330+60*cos(t*1.9+.8)*row]}}
// ---------- Outro ----------
const O1=8.2,O2=12.4,O3=15.2,O4=18.2
function runs(parts,x,y,s,a,rise=0){if(a<=0)return;push(x,y+rise*(1-a));alpha(a);c.font=s+'px '+F1;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';const w=parts.map(([t])=>c.measureText(t).width);let k=-w.reduce((p,q)=>p+q,0)/2;for(const [i,[t,col]] of parts.entries()){c.lineWidth=s*.22;c.strokeStyle='#0c1a30';c.strokeText(t,k,3);c.fillStyle=col;c.fillText(t,k,0);k+=w[i]}pop()}
function subButton(x,y,k,t){push(x,y,0,k*(1+.018*sin(t*4)));const w=480,h=110;lite(0,0,330,'#ffb347',.45,150);box(-w/2,-h/2+9,w,h,'#5a0c26',K,6,h/2);box(-w/2,-h/2,w,h,vert(-h/2,h,'#ff4a55','#d5172c'),K,6,h/2);box(-w/2+30,-h/2+11,w-60,15,'#ffffff40',null,0,8);c.font='66px '+F1;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#7a0f22';c.strokeText('SUBSCRIBE',0,5);c.fillStyle='#fff';c.fillText('SUBSCRIBE',0,2);pop()}
const OUTPOS=ALL.map((n,i)=>i<13?[-1010+i*180,330]:[-920+(i-13)*180,500])
LV.push({num:'25',tag:'ALL',title:'REEF MORNING',L:15,dur:24,pal:'dawn',nohud:1,nocard:1,wrap:0,
 cam:[[0,70,-160,.62],[4.6,70,-40,.7],[24,70,-46,.69]],guns:[],ups:()=>({tail:1}),thr:()=>.15,scroll:()=>400,floor:()=>420,power:k=>k==='map'?0:1,head:()=>.4,sub:t=>[40,-90,0],calm:.6,podAway:()=>false,
 crew:Object.fromEntries(ALL.map((n,i)=>[n,[[-3,'cab',100,0,0]]])),hide:()=>true,
 behind(t){moby(1080,330,{d:1,s:1.05,part:'back',heart:0,life:0,wave:0,flip:0,n:13});moby(1080,330,{d:1,s:1.05,part:'front',life:0,jaw:.02,wave:0,flip:0,n:13});for(let i=0;i<13;i++){push(-60+i*140,330-(i<8?60:190),0);grow('coral',i*7+2,130+60*rand(i),['#ff6fa0','#ffb03a','#5ad0c0','#c98aff']);pop()}heartLamp(1010,120,.62)},
 mid(t){const slab=(x,y,w)=>{box(x,y,w,30,vert(y,30,'#ffe0b0','#c98a5a'),K,4.4,14);for(let i=1;i<w/70;i++)dot(x+i*70,y+15+6*(i%2),5,'#a8683a')};slab(-1100,330,2370);slab(-1020,500,2220)
  for(const [i,n] of ALL.entries()){const [x,y]=OUTPOS[i];const m=floor((t+i*.7)/2.6),ac=j=>(j+i)%3?'wave':'cheer',d=i%2?1:-1;crewBall(n,{x,y,k:'act',act:ac(m),mood:3,d,t0:m*2.6-i*.7,prev:{k:'act',act:ac(m-1),d}},{r:54})}
  for(let i=0;i<8;i++)bubbles(-1000+i*290,560,4,{h:900,w:40,r:9})},
 over(t){
  const a=sat((t-.6)/.35)*(1-E(O1-.5,O1-.1,t));if(a>0){push(960,112,-.012+.008*sin(t*1.4),1+.7*(1-sat((t-.6)/.35))**2);alpha(a);label('EVERYBODY MADE IT!',0,0,126,'#ffd24a',K,26,'center',F1);pop()}
  const b=E(2.4,2.9,t)*(1-E(O1-.5,O1-.1,t));if(b>0){push(960,214);alpha(b);label('25 COUNTRIES. ONE SUBMARINE. ONE LIGHT STILL OFF.',0,0,44,'#fff',K,11,'center',F1);pop()}
  const nm=E(1.2,1.8,t)*(1-E(O1-.4,O1,t));if(nm>0){push();alpha(nm);for(const [i,n] of ALL.entries()){const [x,y]=OUTPOS[i];label(NAME[n].toUpperCase().replace('UNITED STATES','USA').replace('UNITED KINGDOM','UK'),960+(x-cam.x)*cam.z,540+(y+26-cam.y)*cam.z,NAME[n].length>11?16.5:20,'#fff',K,5.5,'center',F1)}pop()}
  if(t<O1)return
  // thank-you board: the text stays high, both lower corners are free for end-screen videos
  // the board and the button step aside for the QR card; the lower left corner stays free for an end-screen video
  const as=E(O2-.1,O2+.5,t);push(mix(960,646,as),56,0,mix(1,.84,as));push(-960,-56)
  const g=E(O1,O1+.5,t),h=mix(236,330,E(O2-.1,O2+.4,t));push(960,56+h/2,0,.94+.06*g);push(-960,-56-h/2);alpha(g*.94);box(250,63,1420,h,'#061a2f66',null,0,30);box(250,56,1420,h,vert(56,h,'#2a6a8ae8','#12304aee'),K,6,28);box(260,66,1400,h-20,null,'#ffd98a',2.6,20);pop();pop()
  const f1=1-E(O2-.4,O2-.05,t);runs([['Thank you for ','#fff'],['diving with us.','#ffe08a']],960,132,82,E(O1+.2,O1+.6,t)*f1,18);runs([['It means more than you know.','#c8f0ff']],960,232,62,E(O1+1.1,O1+1.5,t)*f1,18)
  runs([["We're a small channel, and every subscriber",'#fff']],960,126,62,E(O2+.2,O2+.6,t),18);runs([['is ','#fff'],['one more light in the dark.','#ffe08a']],960,206,72,E(O2+.7,O2+1.1,t),18);runs([['Subscribe to ','#fff'],['Countries by Kai','#ffe08a'],[' and turn yours on?','#fff']],960,308,60,E(O3+.1,O3+.5,t),18)
  // a bubble with a light inside floats up and becomes the button
  if(t>O2-.6&&t<O3+.5){const e=E(O2-.6,O3-.4,t),X=mix(1500,960,e)+16*sin(t*2)*(1-e),Y=mix(1160,520,e);push();alpha(1-E(O3+.1,O3+.45,t));lite(X,Y,200,'#ffe08a',.9);dot(X,Y,66,'#fff2b066','#ffffff',6);dot(X-24,Y-26,13,'#ffffffdd');dot(X,Y,20,'#fff6cc');pop()}
  if(t>O3){const q=t-O3,k=sat(q/.5),z=k>=1?1:1+2.4*(k-1)**3+1.4*(k-1)**2,al=1-sat(q/.9);if(al>0){lite(960,520,520*(.4+q),'#ffe08a',.85*al);for(let i=0;i<26;i++){const u=i*TAU/26,d=(160+320*rand(i+4))*(1-exp(-4.2*q));bub(960+cos(u)*d*1.3,520+sin(u)*d*.5-60*q*q,12*al+2,al)}}subButton(960,mix(520,476,E(0,.5,q)),max(.05,z),t);if(t>O4){push();alpha(E(O4,O4+.4,t)*.86);box(560,560,800,80,'#12304a',K,4,22);pop();runs([['Next time: ','#ffe08a'],['who left the water running?','#fff']],960,600,46,E(O4,O4+.4,t),14)}}
  pop();pop();qrCard(1424,16,E(O2,O2+.45,t),12)},
 sfx:[[.6,'win'],[8.3,'card'],[15.2,'bell'],[15.4,'win']]})
// ===================== The opening, same pattern in every episode =====================
// about 4 s of real trouble (never a boss) > LEVEL 1 ? > LEVEL 10 ? > LEVEL 14 ? as black shapes > LEVEL MAX ? only eyes in the dark.
// A clip is [level index, start, seconds, {cam:q=>[x,y,zoom], badge:[text,x,y,delay], sil:'#rim', title, ask:[x,y], horde:1, eyes:()=>{}}]
let HCAM=null,SA=null,SB=null
function silh(lv,t,p){
 const m=ctxMain.canvas,k=min(1,1920/m.width),w=round(m.width*k),h=round(m.height*k),M=c.getTransform(),mn=c
 if(!SA||SA.width!==w){SA=createCanvas(w,h);SB=createCanvas(w>>2,h>>2)}
 const a=SA.getContext('2d'),b=SB.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,w,h);a.setTransform(M.a*k,M.b*k,M.c*k,M.d*k,M.e*k,M.f*k)
 a.save();c=a;DIM=1;boat(lv,t,1)
 DIM=0;c=mn;a.restore();a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-in';a.fillStyle='#090512';a.fillRect(0,0,w,h)
 b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';b.clearRect(0,0,w,h);b.imageSmoothingQuality='high';b.drawImage(SA,0,0,w>>2,h>>2);b.globalCompositeOperation='source-in';b.fillStyle=SILO;b.fillRect(0,0,w,h)
 c.save();c.setTransform(m.width/1920,0,0,m.width/1920,0,0);c.globalCompositeOperation='lighter';for(const [r,al] of [[30,.07],[16,.11]])for(let i=0;i<8;i++){c.globalAlpha=al;c.drawImage(SB,r*cos(i*PI/4),r*sin(i*PI/4),1920,1080)}
 c.globalCompositeOperation='source-over';c.globalAlpha=.85;for(let i=0;i<8;i++)c.drawImage(SB,4*cos(i*PI/4),4*sin(i*PI/4),1920,1080);c.globalAlpha=1;c.drawImage(SA,0,0,1920,1080);c.restore()
 if(SILOZ){drawHorde(false);drawHorde(true)}
}
const hookBadge=(s,q,x=960,y=130)=>{if(q<=0)return;const g=sat(q/.16);push(x,y,-.022+.006*sin(q*9),1+.5*(1-g)**2);alpha(g);c.font='78px '+F1;const w=c.measureText(s).width+124;poly([-w/2-34,-54,w/2+34,-60,w/2+14,56,-w/2-14,60],vert(-60,120,'#ff5a40','#a5201e'),K,8);label(s,0,3,78,'#fff',K,14,'center',F1);pop()}
const hookTitle=(s,q,y=140)=>{if(q<=0)return;const g=sat(q/.17);push(960,y,0,1+.7*(1-g)**2);alpha(g);label(s,6,9,146,K,K,34,'center',F1);label(s,0,0,146,'#ffd24a',K,28,'center',F1);pop()}
const hookAsk=(q,x,y,col)=>{if(q<=0)return;const z=1+.45*sin(sat(q/.3)*PI)*(1-sat(q/.3))+.05*sin(q*7);push(x,y,0,z);alpha(sat(q/.12));lite(0,0,230,col,.5);label('?',0,0,250,col,K,30,'center',F1);pop()}
// one eye in the dark. op 0..1 how far it is open, slant: angry brow, look: where the pupil sits
function hookEye(x,y,r,op,C,slant=0,look){if(op<=.01)return;lite(x,y,r*3,C[1],.36*op);push(x,y,slant);c.beginPath();c.ellipse(0,0,r*1.12,max(.5,r*.86*op),0,0,TAU);c.save();c.clip();if(slant){c.beginPath();c.rect(-r*2,-r*(.02+.34*op),r*4,r*3);c.clip()}const G=c.createRadialGradient(0,0,2,0,0,r*1.1);G.addColorStop(0,C[0]);G.addColorStop(.45,C[1]);G.addColorStop(1,C[2]);c.fillStyle=G;c.fillRect(-r*1.3,-r*1.3,r*2.6,r*2.6);if(look){dot(look[0]*r,look[1]*r,r*.3,'#05060c');dot(look[0]*r-r*.1,look[1]*r-r*.1,r*.07,'#ffffff')}c.restore();pop();if(!look)lite(x,y,r*1.1,C[0],.5*op)}
function hookOver(lv,t){let a=0,k=0;while(k<lv.hook.length-1&&t>=a+lv.hook[k][2])a+=lv.hook[k++][2];const o=lv.hook[k][3]||{},q=t-a
 if(o.badge)hookBadge(o.badge[0],q-(o.badge[3]??.1),o.badge[1],o.badge[2])
 if(o.eyes){box(0,0,1920,1080,'rgba(3,4,10,.94)');o.eyes(q,E(.16,.42,q)*(1-.94*E(1.0,1.05,q)*(1-E(1.07,1.15,q))))}
 if(o.title)hookTitle(o.title,q-(o.eyes?.12:0),o.eyes?940:140);if(o.ask)hookAsk(q-.3,o.ask[0],o.ask[1],o.sil)
 const w=1-q/.14;if(k&&w>0){push();alpha(.95*w);box(0,0,1920,1080,'#fffaee');pop()}
 const f=E(lv.dur-.12,lv.dur-.01,t);if(f>0){push();alpha(f);box(0,0,1920,1080,'#03080e');pop()}}
// ===================== The player: turns the story into pictures =====================
let S=null,START=[0],DUR=0,KB=[],bare=0,clean=0 // clean: vertical Shorts crop the sides, so only the boss bar stays
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
// ---------- Where people walk ----------
const FY=[RH,0,-RH,-2*RH],lvl=y=>{let b=0;for(let i=1;i<4;i++)if(abs(FY[i]-7-y)<abs(FY[b]-7-y))b=i;return b}
const spotOf=q=>STN[q[1]]?stBall(q[1]):typeof q[1]==='string'?[RM(q[1])[1]+q[2],RM(q[1])[3]-7]:[q[1],q[2]-7]
const LADX=[-10,-46,-46] // between floors 0-1, 1-2, 2-3
const VR=235,VC=170
function route(a,b){const seg=[],add=(p,q,k)=>{const d=k==='climb'?abs(p[1]-q[1])/VC:k==='hop'?hypot(q[0]-p[0],q[1]-p[1])/360:abs(p[0]-q[0])/VR;if(d>.01)seg.push([p,q,d,k])}
 const fa=lvl(a[1]),fb=lvl(b[1]);if(abs(a[1]-FY[fa]+7)>9||abs(b[1]-FY[fb]+7)>9){add(a,b,'hop');return seg}
 let p=a,f=fa;while(f!==fb){const n=f+(fb>f?1:-1),x=LADX[min(f,n)],q=[x,FY[f]-7],r=[x,FY[n]-7];add(p,q,'run');add(q,r,'climb');p=r;f=n}add(p,b,'run');return seg}
const CARRY=['crate','plank','log','pot','star','tray','tube','bucket']
function track(n,lv){ // -> [[t0,t1,from,to,kind,act,mood,station,facing]]
 const o=[],sc=lv.crew?.[n],sd=ALL.indexOf(n);let t=-3,pos
 const go=(to,act,mood)=>{for(const [a,b,d,k] of route(pos,to)){o.push([t,t+d,a,b,k,act,mood]);t+=d}pos=to}
 const work=q=>STN[q[1]]?q[1]:0
 if(sc){pos=spotOf(sc[0]);t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){const p=sc[i-1];if(q[0]>t){o.push([t,q[0],pos,pos,'act',p[3],p[4],work(p),p[7]]);t=q[0]}if(q[6]){pos=spotOf(q);o.push([t,t+.001,pos,pos,'act',0,0])}else go(spotOf(q),q[5]??(CARRY.includes(q[3])?q[3]:0),q[4])}}const l=sc.at(-1);o.push([t,1e4,pos,pos,'act',l[3],l[4],work(l),l[7]]);return o}
 // everyday work: two jobs near each other
 const ok=k=>alive0(STN[k]?STN[k][0]:k,lv),J=JOBS.filter(j=>ok(j[0])&&!(lv.busy||[]).includes(j[0])),own=(HOME[n]||[]).map(k=>J.find(j=>j[0]===k)).find(Boolean)
 let A=(own&&!TAKEN.has(own)&&own)||(()=>{const f=J.filter(j=>!TAKEN.has(j));return f[(sd*5+lv.L)%max(1,f.length)]})()||J[(sd*5+lv.L)%J.length]||['cab',60,0];TAKEN.add(A);const fa=j=>RM(STN[j[0]]?STN[j[0]][0]:j[0])[3],K2=J.filter(j=>j!==A&&!STN[j[0]]&&fa(j)===fa(A)),B=K2[(sd*3+lv.L*2)%max(1,K2.length)]||A;pos=spotOf([0,...A])
 const sh=j=>STN[j[0]]?j:[j[0],j[1]+(sd%3-1)*13,j[2]];A=sh(A);const Bq=sh(B);pos=spotOf([0,...A]);t=-3-2*rand(sd)
 for(let i=0;t<lv.dur+3;i++){const w=3.6+4*rand(sd*9+i*5+lv.L),j=i%2?Bq:A;o.push([t,t+w,pos,pos,'act',j[2],0,STN[j[0]]?j[0]:0]);t+=w;const to=i%2?A:Bq;go(spotOf([0,...to]),CARRY.includes(to[2])?to[2]:i%2?0:'crate',0)}
 return o}
const TAKEN=new Set()
const alive0=(k,lv)=>{const r=RM(k);return r&&r[4]<=lv.L&&lv.L<=r[5]&&lv.build?.[k]===undefined&&!(lv.gone||[]).includes(k)&&k!=='lock'}
function seg0(q,t){let i=0;while(i<q.length-1&&q[i+1][0]<=t)i++;return i}
function face(q,i,sd){const s=q[i];if(s[4]==='run'||s[4]==='hop')return s[3][0]<s[2][0]?-1:1;if(s[7])return STN[s[7]][3];if(s[8])return s[8];for(let j=i-1;j>=0;j--)if(q[j][4]==='run'&&abs(q[j][3][0]-q[j][2][0])>4)return q[j][3][0]<q[j][2][0]?-1:1;return sd%2?1:-1}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;const sd=ALL.indexOf(n),i=seg0(q,t),s=q[i],u=sat((t-s[0])/max(.001,s[1]-s[0])),k=s[4],e=k==='act'?0:u,x=mix(s[2][0],s[3][0],e),y=mix(s[2][1],s[3][1],e)
 const m={x,y,k,act:s[5],mood:s[6],st:k==='act'?s[7]:0,d:face(q,i,sd),t0:s[0],air:k==='hop'?sin(u*PI)*(40+hypot(s[3][0]-s[2][0],s[3][1]-s[2][1])*.12):0};let v=m;for(let j=i-1;j>=0&&j>=i-7;j--){const p=q[j];v.prev={k:p[4],act:p[5],mood:p[6],st:p[4]==='act'?p[7]:0,d:face(q,j,sd),t0:p[0]};v=v.prev}return m}
// ---------- The horde ----------
// points on the outside of the hull: [x,y,angle towards the hull]
function surface(side,l,lv){const R=PL.filter(r=>l>=r[4]&&l<=r[5]&&!(lv.gone||[]).includes(r[0])&&(r[4]<l||lv.build?.[r[0]]===undefined||lv.build[r[0]]<0)),o=[],has=(x,f)=>R.some(r=>r[3]===f&&x>r[1]-14&&x<r[2]+14),e=30
 for(const r of R){const [k,x0,x1,f]=r;if(k==='dome'){if(side==='R')for(let i=0;i<7;i++){const a=-1.15+i*.36;o.push([204+118*cos(a),-62+86*sin(a),a+PI])}continue}
  if(side==='U')for(let x=x0+14;x<x1;x+=34)if(!has(x,f-RH))o.push([x,f-RH-e,PI/2]);if(side==='D')for(let x=x0+14;x<x1;x+=34)if(!has(x,f+RH))o.push([x,f+e,-PI/2])
  if(side==='L'&&!has(x0-30,f))for(const y of [-24,-66,-108])o.push([x0-e,f+y,0]);if(side==='R'&&!has(x1+30,f)&&!(l>=2&&f===0))for(const y of [-24,-66,-108])o.push([x1+e,f+y,PI])}
 return o.length?o:[[-140,-60,0]]}
const FROM={R:[1500,0],L:[-1500,0],U:[260,-1000],D:[260,900]}
const STYLE={harp:'knock',flak:'shot',torp:'boom',bub:'bubble',zap:'zap'},FLY={harp:.22,flak:.13,torp:.55,bub:.4,zap:.06}
function simulate(lv){
 const Z=[],shots=[],pose=t=>subPose(lv,t)
 ;(lv.horde||[]).forEach((h,hi)=>{const mine=[],sf=h.at||surface(h.side,lv.L,h.no?{...lv,gone:h.no}:lv),F0=h.src||FROM[h.side]||FROM.R;let i=0
  for(let t=h.from;t<h.to;t+=h.gap*(.35+1.3*rand(i*7+hi*31+lv.i*13)),i++){if(rand(i*3+hi+lv.i)<.3)t-=h.gap*.6
   const k=h.mix[floor(rand(i*11+lv.i*7+hi*3)*h.mix.length)],p=sf[floor(rand(i*17+hi*5+lv.i)*sf.length)],sx=F0[0]+(rand(i*5+hi)-.5)*(h.side==='U'||h.side==='D'?1500:240),sy=F0[1]+(rand(i*9+hi)-.5)*(h.side==='U'||h.side==='D'?160:h.wide??1000),v=(h.v??250)*(.8+.45*rand(i*13+hi))*(k===6?1.5:k===3?.7:1),d=hypot(sx-p[0],sy-p[1])
   mine.push({skin:Array.isArray(h.skin)?h.skin[i%h.skin.length]:h.skin||'drown',k,t0:t,s:[sx,sy],p,end:h.pass?1e9:d/v,v,i:i*2+hi+lv.i*40,h:ZW[k]*(.93+.16*rand(i*13+hi)),lane:rand(i*19+hi),tk:1e9,how:'shot',pass:h.pass,hold:h.hold??1e9})}
  const G=(lv.guns||[]).filter(g=>(!h.by||h.by.includes(g.k))&&(!g.only||g.only===hi));let k=0
  if(G.length&&h.rate)for(let t=h.kill??3;t<(h.killTo??lv.dur-.6);k++){const rt=keyed(h.rate,t,1);if(rt<.02){t+=.25;continue}t+=(.55+.9*rand(k*23+lv.i*5+hi))/rt
   const g0=G.filter(g=>(g.from??-9)<t-.6&&(g.to??1e9)>t);if(!g0.length)continue;const P=pose(t),al=mine.filter(z=>z.tk>t&&z.t0<t-.8).map(z=>{const q=zpos(z,t,P);return[hypot(q[0]-P[0],q[1]-P[1]),z,q]}).filter(q=>q[0]<(h.reach??900)).sort((a,b)=>a[0]-b[0]);if(!al.length)continue
   const [,z,a]=al[rand(k*29+hi)<.4?0:floor(rand(k*31+hi)*min(9,al.length))],L0=toS(a[0],a[1],P),sc=g0.map((g,j)=>[abs(da(atan2(L0[1]-g.y,L0[0]-g.x),g.a??0))+.5*rand(k*7+j),g]).sort((x,y)=>x[0]-y[0]);if(sc[0][0]>1.9)continue;const g=sc[k%2&&sc[1]&&sc[1][0]<1.5?1:0][1]
   z.tk=t;z.how=STYLE[g.k];shots.push({g,t,x:a[0],y:a[1]})
   const near=(r,dt,m)=>{let q=0;for(const [,y,b] of al)if(y!==z&&y.tk>t&&hypot(b[0]-a[0],b[1]-a[1])<r&&q++<m){y.tk=t+dt*(1+rand(y.i));y.how=z.how}};if(z.how==='boom')near(150,.04,8);if(z.how==='bubble')near(120,.08,5);if(z.how==='zap')near(210,.06,5)}
  Z.push(...mine)})
 // events that clear many at once: [t, x, y, radius, how, speed]
 for(const [t,x,y,r,how,sp] of lv.sweeps||[]){const P=pose(t);for(const z of Z){if(z.t0>t)continue;const q=zpos(z,t,P),d=hypot(q[0]-x-P[0],q[1]-y-P[1]);if(d<r&&z.tk>t){z.tk=t+d/(sp||1e6);z.how=how}}}
 for(const [a,b,ev,ks] of lv.bossShots||[]){const G=(lv.guns||[]).filter(g=>!ks||ks.includes(g.k));if(G.length)for(let t=a,j=0;t<b;t+=ev*(.7+.6*rand(j*3+lv.i)),j++){const g=G[j%G.length];if((g.from??-9)>t-.5||(g.to??1e9)<t)continue;const p=lv.aim(t);shots.push({g,t,x:p[0]+(p[2]??90)*(rand(j*7)-.5),y:p[1]+(p[2]??90)*(rand(j*5)-.5),boss:1})}}
 for(const s of shots)s.t0=s.t-FLY[s.g.k];shots.sort((a,b)=>a.t-b.t);Z.sort((a,b)=>a.lane-b.lane)
 return{Z,shots,kills:Z.filter(z=>z.tk<lv.dur).map(z=>z.tk).sort((a,b)=>a-b)}}
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
// -> x, y (world), state 0 swimming 1 holding on, angle
function zpos(z,t,P){const w=t-z.t0;if(z.pass){const u=w*z.v/300,q=z.pass(u,z,t);return[q[0],q[1],0,q[2]??0]}
 const e=sat(w/z.end),g=toW(z.p[0],z.p[1],P);if(w>=z.end)return[g[0],g[1],1,z.p[2]+P[2]];const u=e*e*(1.6-.6*e),sw=46*sin(w*1.9+z.i)*(1-e),dx=g[0]-z.s[0],dy=g[1]-z.s[1],l=hypot(dx,dy)||1;return[mix(z.s[0],g[0],u)-dy/l*sw,mix(z.s[1],g[1],u)+dx/l*sw,0,atan2(dy,dx)]}
function drawHorde(on){ // on: those holding on to the hull (drawn over it), else the swimmers
 for(const z of S.Z){const a=T-z.tk;if(T<z.t0||a>3.2)continue;const t=min(T,z.tk),P=a>0?subPose(S.lv,t):SP,q=zpos(z,t,P),hold=q[2]===1;if(hold!==on)continue
  const sx=960+(q[0]-cam.x)*cam.z,sy=540+(q[1]-cam.y)*cam.z;if(sx<-260||sx>2180||sy<-300||sy>1400)continue
  const body=o=>{const L0=abs(da(q[3],PI))<PI/2;if(hold){push(0,0,da(q[3],PI));clinger(z.k,z.i,z.h,{coat:z.skin,...o});pop()}else{push(0,0,L0?da(q[3],PI)*.7:da(q[3],0)*.7,L0?1:-1,1);swimmer(z.k,z.i,z.h,{coat:z.skin,...o});pop()}}
  if(a<0){push(q[0],q[1]);body({});pop();if(!hold&&z.i%3===0)bubbles(q[0],q[1]-30,3,{h:90,w:16,r:5});continue}
  const out=atan2(q[1]-P[1],q[0]-P[0]),dr=-150*THR
  if(z.how==='bubble'){const k=E(0,.22,a),X=q[0]+cos(out)*(50+330*rand(z.i*3))*(1-exp(-2.4*a))+dr*.35*a+14*sin(a*4+z.i),Y=q[1]+sin(out)*(40+240*rand(z.i*7))*(1-exp(-2.4*a))-(30+70*rand(z.i))*a*a-24*a,r=z.h*(.5+.2*rand(z.i*5))*k*(1+.03*sin(a*13));if(a<2.7){push(X,Y,a*1.6*(z.i%2?1:-1),.86);alpha(1-E(2.5,2.7,a));body({});pop();dot(X,Y,r,'#bff4ff2e','#e8fdff',4.4,r*(1+.05*sin(a*9)));dot(X-r*.36,Y-r*.42,r*.2,'#ffffffcc',null,0,r*.12)}else splashBub(z.tk+2.7,X,Y,.6,8)}
  else if(z.how==='boom'){const X=q[0]+cos(out)*240*(1-exp(-2.4*a))+dr*a,Y=q[1]+sin(out)*200*(1-exp(-2.4*a))+60*a*a;push(X,Y,a*6*(z.i%2?1:-1));alpha(1-E(1,1.7,a));if(a<1.7)body({coat:'charred'});pop()}
  else if(z.how==='zap'){const X=q[0]+dr*.7*a*a,Y=q[1]+50*a*a;push(X+4*sin(a*90)*(1-sat(a*2)),Y,a*1.2);alpha(1-E(.9,1.6,a));if(a<1.6){body(a<.4&&F%6<3?{tint:['#e0fbff',.85],coat:0}:{});if(a<.5)lightning(-50,-30,50,34,'#8ff0ff',.8,z.i+floor(F/3),3)}pop()}
  else{const X=q[0]+cos(out)*190*(1-exp(-2.2*a))+dr*.8*a,Y=q[1]+sin(out)*150*(1-exp(-2.2*a))+70*a*a;push(X,Y,a*3.2*(z.i%2?1:-1));alpha(1-E(1.4,2.1,a));if(a<2.1)body({});pop();if(a<.5)splashBub(z.tk,q[0],q[1],.45,6);if(a<1)for(let i=0;i<3;i++)bub(X+20*sin(i*3),Y-20-40*a,4,1-a)}}}
function gunNow(g){let nx=null,last=99,lt=null;for(const s of S.shots){if(s.g!==g)continue;if(s.t0<=T){last=T-s.t0;lt=s}else{nx=s;break}}const cur=nx&&nx.t0-T<.9?nx:null,aim=s=>{const q=toS(s.x,s.y);return atan2(q[1]-g.y,q[0]-g.x)};let a=(g.a??0)+.08*sin(T*1.1+g.x);const lean=(p,q,u)=>p+da(q,p)*u;if(lt)a=lean(aim(lt),a,E(.5,1.2,last));if(cur)a=lean(a,aim(cur),E(0,1,1-(cur.t0-T)/.9));if(g.k==='torp')a=(g.a??0)+clamp(da(a,g.a??0),-.12,.12);return[a,last]}
function drawGuns(lv){for(const g of lv.guns||[]){if(T<(g.from??-9)||T>(g.to??1e9))continue;const [a,q]=gunNow(g),k=E(g.from??-9,(g.from??-9)+.4,T);push(g.x,g.y,0,k);c.translate(-g.x,-g.y);const m=turret(g.k,g.x,g.y,g.d,a,q,g.co);pop();g.mz=toW(...m)}}
function drawShots(){for(const s of S.shots){const q=T-s.t;if(q<-1||q>1.7)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||toW(s.g.x,s.g.y),u=1+q/f,an=atan2(s.y-my,s.x-mx)
  if(u>0&&u<1){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)
   if(k==='harp'){line(mx,my,X,Y,K,4);line(mx,my,X,Y,'#e8d8a8',2);push(X,Y,an);c.drawImage(I.x_bolt,-84,-9,104,14);pop()}
   else if(k==='flak'){for(let i=0;i<3;i++){const e=u-i*.24;if(e>0){tracer(mix(mx,s.x,e),mix(my,s.y,e)+(i-1)*4,56,8,an,'#8ff0ff')}}}
   else if(k==='torp'){const e=u*u*(1.5-.5*u),x=mix(mx,s.x,e),y=mix(my,s.y,e);torpedo(x,y,.8,s.g.co||'#e8463a',an+.05*sin(u*20));for(let i=0;i<9;i++){const b=max(0,e-i*.04);bub(mix(mx,s.x,b)-30*cos(an)+6*sin(i*3),mix(my,s.y,b)-8*i*.5,4+i,.9-i*.09)}}
   else if(k==='bub')for(let i=0;i<4;i++){const e=u-i*.12;if(e>0){push(mix(mx,s.x,e),mix(my,s.y,e),an);dot(0,0,8+15*e,null,'#e8fdff',4.4,16+30*e);pop()}}}
  if(q>-f&&q<-f+.3&&k!=='zap')splashBub(s.t0,mx,my,.35,6)
  if(k==='zap'&&q>-.05&&q<.28){for(let i=0;i<2;i++)lightning(mx,my,s.x,s.y,'#7fe8ff',1.4,floor(s.t*9)+i,4);lite(s.x,s.y,90,'#6fe4ff',.8)}
  if(k==='torp'&&q>=0)uboom(s.x,s.y,q,s.boss?64:70,floor(s.t*13));else if(q>=0&&q<.4&&s.boss){sparkle(s.x,s.y,q,8,'#e8fbff',1.2);splashBub(s.t,s.x,s.y,.4,6)}}}
// ---------- Signs and lettering ----------
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
const F1='Lilita',BULB=['#ff4a4a','#ffd23a','#4affa0','#4ab8ff','#ff7ae0']
function plaque(x,y,w,h,col=['#2f7f9e','#17415c']){ // carved timber board with iron corners
 box(x,y+5,w,h,'#0a061f88',null,0,12);box(x,y,w,h,vert(y,h,...col),K,5,12);c.save();c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,9);c.clip();box(x,y,w,h*.4,'#ffffff14');for(let i=0;i<w/70;i++){const u=x+20+rand(i*7+w)*w,v=y+8+rand(i*3+h)*(h-16);line(u,v,u+34,v,'#ffffff1f',2)}c.restore();box(x+6,y+6,w-12,h-12,null,'#ffe3a077',2,8)
 for(const u of [x+13,x+w-13])for(const v of [y+13,y+h-13])dot(u,v,4.6,'#c6cede',K,1.8)}
const metres=()=>round(8+(hutH()-2)*13)
function hud(lv,o){
 if(o<=0)return;if(!clean){push(0,-140*(1-o));plaque(26,26,470,104);box(38,38,96,80,vert(38,80,'#fff2c4','#ffc23a'),K,3.4,10);label(lv.tag||'LEVEL',86,55,19,'#7a2a12',null,0,'center',F1);label(lv.num,86,88,lv.num.length>2?36:50,'#e0402a',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,150,63,lv.title.length>17?29:35,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',151,101,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-140*(1-o));plaque(1514,26,380,104,['#4a6a8a','#2a3f5e']);label('ZOMBIES DOWN',1534,57,23,'#cfe6ff',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1874,57,31,'#fff',K,6,'right',F1)
 {const m=round(DEEP),q=sat(DEEP/3000);label('DEPTH',1534,101,23,'#8fe8ff',K,4,'left',F1);box(1622,92,130,18,'#0f1a30',K,2.6,6);box(1624,94,126*q+4,14,hor(1624,126,'#7af0ff','#3a5aff'),null,0,5);label(String(m).replace(/\B(?=(\d{3})+$)/g,',')+' M',1874,101,27,'#fff',K,5,'right',F1)}pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#6a2430','#38101e']);label(b.name,1004,48,27,'#ffd9b0',K,6,'center',F1);box(640,66,728,17,'#0a0c2a',K,3,8);if(h>.005)box(642,68,724*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function shutters(k){ // steel hatches: k=1 closed, 0 open
 if(k<=.001)return;const pic=layer('shut',1920,560,()=>{box(0,0,1920,560,vert(0,560,'#3f8fae','#1f5472','#12304a'));for(let i=0;i<5;i++){box(i*384+12,14,360,470,vert(14,470,'#4a9cbc','#255f80'),K,5,26);for(let j=0;j<8;j++){dot(i*384+34+j*45,34,6,'#cfe8f4',K,2.4);dot(i*384+34+j*45,464,6,'#cfe8f4',K,2.4)}}for(const x of [576,1344]){dot(x,250,104,'#1a3f5a',K,8);dot(x,250,86,null,'#ffc93a',15);for(let i=0;i<3;i++){push(x,250,i*PI/3+.3);box(-90,-8,180,16,'#ffc93a',K,4,6);pop()}dot(x,250,24,'#e8463a',K,5)}},1)
 const y=mix(-575,-15,k);c.drawImage(pic,0,y);c.drawImage(pic,0,1080-560-y);if(k>.02){for(const v of [y+552,1080-560-y-12]){box(-10,v,1940,20,'#3d4660',K,4);stripes(-10,v+4,1940,12)}}
}
function levelCard(lv){
 if(T<.55&&lv.i>0)shutters(1-E(.12,.55,T));if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#140c22d8');stripes(-6,352,1932,20);stripes(-6,710,1932,20);pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label('LEVEL '+lv.num,0,0,170,'#ffc93a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*230,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3,gear:HATS[n]||0});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,(lv.boss?212:186)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#3f7a5a','#1f4a3a']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5321e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5,z*.5);for(const e of [-1,1])for(const u of [-1,1]){const P=[e*p,u*(z-m),e*p,u*z,e*(p-m),u*z];pathL(P,K,15);pathL(P,'#ffcf3a',9);c.save();c.setLineDash([12,12]);c.lineCap='butt';pathL(P,'#2a2436',9);c.restore()}pop()}}
 }
 for(const [t0,text,good,wy] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t);const under=(lv.show||[]).some(r=>r[0]<t0+1.9&&r[0]+2.6>t0);push(960,wy??(under?320:250)+(lv.boss?18:0),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+120;poly([-w/2-34,-40,w/2+34,-46,w/2+14,42,-w/2-14,46],good?vert(-44,88,'#35a86a','#17603f'):vert(-44,88,'#ff5a40','#a5201e'),K,6);label(text,0,2,66,'#fff',K,12,'center',F1);pop()}
 if(lv.qr){const [t0,t1]=lv.qr;if(T>t0&&T<t1){const k=E(t0,t0+.4,T)*(1-E(t1-.35,t1,T));qrCard(1386,150,k)}}
 if(lv.cta){const [t0,a,b]=lv.cta,t=T-t0,D=lv.cta[3]??4.6;if(t>0&&t<D){const q=E(0,.35,t)*(1-E(D-.35,D,t));push(1894,1052+190*(1-q),-.012);const w=560;line(-w+60,-150,-w+60,40,K,20);line(-w+60,-150,-w+60,40,'#8b97b0',13);line(-70,-150,-70,40,K,20);line(-70,-150,-70,40,'#8b97b0',13);plaque(-w,-142,w,112);label(a,-w/2,-107,32,'#fff',K,7,'center',F1);label(b,-w/2,-64,40,'#ffd24a',K,8,'center',F1);push(-w+34,-146,.3*sin(T*9)*exp(-((t-.6)%1.6)*2));bell(0,14,34);pop();pop()}}
}
function talk(lv){
 for(const [t0,n,text,len] of lv.lines||[]){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??54)-(p.air||0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);c.font='37px '+F1;const w=c.measureText(text).width+52,bx=clean?clamp(X,w/2+232,1688-w/2):clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-68,w,66,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-34,37,'#2a1430',null,0,'center',F1);pop()}
}
// ---------- One picture ----------
function setup(i){const lv=LV[i];L=lv.L;stage=()=>1;lost={};S={i,lv,tracks:{},...simulate(lv)}
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n));S.crew=crew.filter(n=>!(lv.away||[]).includes(n));TAKEN.clear();for(const n in lv.crew||{})for(const q of lv.crew[n]){const j=JOBS.find(j=>j[0]===q[1]&&STN[q[1]]);if(j)TAKEN.add(j)}for(const j of JOBS)if((HOME_ALL??=new Set(ALL.flatMap(n=>HOME[n]||[]))).has(j[0]))0;for(const n of crew)if(S.crew.includes(n)||lv.crew?.[n])S.tracks[n]=track(n,lv)
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const w=S.tracks[n]&&where(n);if(!w)return null;const r=PL.find(r=>w.x>=r[1]-4&&w.x<=r[2]+4&&abs(r[3]-7-w.y)<9&&L>=r[4]&&L<=r[5]),o=r&&S1(r)<1?slideOf(r):[0,0],q=toW(w.x+o[0],w.y+o[1]);return{x:q[0],y:q[1],air:w.air}}}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const s of S.shots)if(s.t<=T&&T-s.t<.4&&s.g.k==='torp')a+=1.8*exp(-8*(T-s.t));return min(a,24)}
function boat(lv,t,sil){ // everything that belongs to the submarine, in its own frame
 subPush();if(!sil&&L>=7&&!lv.podAway?.(t)){clampArm()}else if(L>=7)clampArm()
 hull();ladders();if(!sil)for(const k in STN){const r=RM(STN[k][0]);if(!alive(r)||S1(r)<1)continue;const [x,y]=stAt(k);push(x,y,0,STN[k][3],1);THING[STN[k][2]]();pop()}
 if(!sil)for(const n of S.crew){if(lv.hide?.(n,t))continue;const w=where(n),r=PL.find(r=>w.x>=r[1]-4&&w.x<=r[2]+4&&abs(r[3]-7-w.y)<9&&L>=r[4]&&L<=r[5]),s=r?S1(r):1;if(s<=0)continue;const [dx,dy]=s<1?slideOf(r):[0,0];push(dx,dy);crewBall(n,w,{mood:o_alarm>.4&&!w.mood?1:undefined,...lv.look?.(n,t)});pop()}
 lv.inside?.(t);shade2();bulkheads();drawGuns(lv);if(!sil)headlight(lv.head?.(t)??(L>=2?.8:0),lv.headA?.(t)??.12);lv.fit?.(t);domeFront();pop()
 if(L>=7&&!lv.podAway?.(t)&&!(lv.noPod?.(t))){const p=toW(...POD);pod(p[0],p[1],PIT,{lamp:0,v:0,crew:[],grip:.2,reach:[[70,44],[62,52]]})}}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;L=lv.L;T=t;F=round(t*60);c=ctxMain
 o_alarm=lv.alarm?.(t)??0;power=lv.power?k=>lv.power(k,t):()=>1;flood=lv.flood?.(t)||{};doors=lv.doors?.(t)||{};rock=lv.rock?.(t)||{};lost=lv.lost?.(t)||{};PULSE=lv.pulse?.(t)??0;UPS=lv.ups?.(t)||{}
 stage=k=>{const b=lv.build?.[k];return b===undefined?1:E(b,b+1.3,t)*.02+.98*sat((t-b)/1.3)}
 THR=lv.thr?.(t)??1;SCR=(lv.i*3100)+(lv.scroll?.(t)??190*t);FLOOR=lv.floor?.(t)??FLO[L]??620;DEEP=lv.depth?.(t)??mix(DEP[L-1],DEP[L],sat(t/lv.dur))
 SP=subPose(lv,t);[SX,SY,PIT]=SP
 cam={x:keyed(lv.cam,t,1),y:keyed(lv.cam,t,2),z:keyed(lv.cam,t,3)};cam.x+=5*sin(t*.5)/cam.z;cam.y+=4*sin(t*.63+1)/cam.z
 if(HCAM)cam={x:HCAM[0],y:HCAM[1],z:HCAM[2]}
 const q=shaking(lv),p=typeof lv.pal==='function'?lv.pal(t):lv.pal;pal=p
 if(!SILO&&lv.inner?.(t)){lv.insideView(t);lv.over?.(t);if(!bare)finish(lv,t);return}
 water(p,lv.waterO?.(t)||{});push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.0015*sin(t*.8)+(lv.roll?.(t)??0),cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){seabed(p);silh(lv,t,p);pop();return}
 lv.far?.(t);seabed(p);lv.behind?.(t);drawHorde(false);lv.back?.(t);boat(lv,t);drawHorde(true);lv.mid?.(t);drawShots();lv.front?.(t);pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||subLamps())}
 weather(lv.air?.(t)||{});lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((q<.07||q>.13?1-q*2:.2)*.75);box(0,0,1920,1080,'#e8f4ff');pop()}})
 lv.over?.(t);if(bare)return;finish(lv,t)}
function finish(lv,t){hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv);if(lv.wrap!==0&&t>lv.dur-.34)shutters(E(lv.dur-.34,lv.dur-.02,t))}
// lit rooms, headlight and little boat, for dark water
function subLamps(a=1){const o=[];for(const r of PL)if(alive(r)&&S1(r)>=1){const p=power(r[0]);if(p>.1){const q=toW((r[1]+r[2])/2,r[3]-RH/2);o.push([q[0],q[1],(r[2]-r[1])*.95+60,.96*p*a,lampCol[r[0]]])}}if(L>=2&&(S.lv.head?.(T)??.8)>.05)for(let i=1;i<7;i++){const q=toW(274+i*130,32+i*130*(S.lv.headA?.(T)??.12));o.push([q[0],q[1],60+34*i,.9,''])}return o}
const FLO={1:330,2:350,3:9999,4:300,5:430,6:420,7:560,8:9999,9:9999,10:430,11:9999,12:470,13:560,14:620,15:9999},DEP=[0,18,40,90,160,240,380,620,900,1050,1100,1300,1600,1900,2600,3000]
let ctxMain=null,HOME_ALL=null
let DK=null
function darkness(d,L0){
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(4,6,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1)
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;L=lv.L;k+=lv.nohud||lv.hook?0:simulate(lv).kills.length})}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();tidyTints();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i];if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'submarine',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,s.g.k,s.g.x,s.boss?1:0]),kills:S.Z.filter(z=>z.tk<lv.dur).map(z=>[z.tk,z.how,z.x0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}

}
