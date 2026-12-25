window.makeVolcanoFilm=async(O={})=>{
const BASE=O.base??'volcano/',KS=O.scale??1;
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
const RAW='cl0 cl1 fat pe0 pe1 para drone light ex0 ex1 ex2 ex3 b_ca b_ph b_sc b_tr b_za g_ca g_ph g_tr g_za x_bolt tox ba0 ba1 bat0 bat1 br0 br1 cr0 cr1 dig0 dig1 rat rubble esaw segg'.split(' ');for(let a=0;a<3;a++)for(let b=0;b<6;b++)RAW.push('z'+a+b)
await Promise.all(RAW.map(async n=>{I[n]=await load('a/'+n+'.webp')}))
// Where each painted gun turns and where its shots leave (pixels of the picture)
const GEM={tr:{lug:[121,159],mz:[246,77],pv:[88,35],bot:124},ca:{lug:[124,163],mz:[258,70],pv:[96,34],bot:123},za:{lug:[121,165],mz:[256,76],pv:[104,35],bot:128},ph:{lug:[132,129],mz:[288,30],pv:[87,34],bot:124}}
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

// ===================== Inside the volcano =====================
const W=1920,H=1080,{ceil}=Math
const ISL0=-600,ISL1=640,RIM=-1260 // the rock island and the west rim, joined by a stone bridge
const RAV0=1e9,RAV1=1e9,BED=900
let cam={x:0,y:-200,z:1},wind=.3,storm=0
let UP=0,IY=0,LAV=330,BRK=0,DECK=0,cool=0,erupt=.35 // island sunk by · lava surface · bridge broken · steel deck · crust 0..1 · fountain of the big cone
// Stored still pictures. Only the ones in use are kept: past 128 MB the picture not drawn for the longest time is given back
// (it is drawn again, the same, when a later level needs it). Without this a full export filled the memory of the graphics card.
const LAYER={},USED={};let DRAWN=0,HELD=0
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=128*1048576)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=128*1048576||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// s sky ramp · m crater walls far→near · f near rocks · g top of the island · r rock · sun [x,y,r,colour,kind]
const SKY={
 dusk:{s:['#1c1648','#5a2f7a','#d8586a','#ffb46a'],m:['#6a3f78','#4a2c62','#33204a'],f:['#5a4a6e','#40345a','#2a2342'],g:['#8a7a8e','#645670','#423a54'],r:['#6e5f78','#4a3f5c','#2b2440'],sun:[420,470,92,'#ffe0a0',0],mist:'#ff9a7a'},
 peach:{s:['#4a78b0','#a9a4cc','#ffc2a0','#fff0c4'],m:['#c79a9e','#a07684','#74566c'],f:['#8a7280','#665264','#453a50'],g:['#b8a48e','#8f7a70','#5f5054'],r:['#95817e','#6b5a62','#433946'],sun:[1500,300,70,'#fffbe0',0],mist:'#ffd8b8'},
 teal:{s:['#041a26','#0c4450','#2a8a84','#a9dcae'],m:['#2f6a6c','#1f4e56','#143640'],f:['#355a5e','#233f48','#142a34'],g:['#5f7a72','#435a58','#2a3c42'],r:['#54666a','#38474f','#1f2a34'],sun:[1460,210,60,'#dff6e6',1],mist:'#7ad0b8'},
 blaze:{s:['#7a2418','#e0641e','#ffb63a','#fff0a0'],m:['#c0602c','#8f4028','#5e2a26'],f:['#8a4a34','#5f3230','#3a2028'],g:['#b98a4a','#8a5f38','#5a3e32'],r:['#94603e','#653f36','#3a262a'],sun:[480,360,110,'#fffbd0',0],mist:'#ffd27a'},
 frost:{s:['#1e62a8','#5fb0dc','#c4ecf2','#ffffff'],m:['#8ab8d0','#6494b4','#456f92'],f:['#6f8ca4','#4f6a84','#334a64'],g:['#b4c4cc','#8698a8','#566a80'],r:['#7e8ea0','#586880','#333f58'],sun:[1480,220,64,'#ffffff',0],mist:'#e8fbff'},
 ash:{s:['#3a332f','#6e6258','#a8937c','#d9c09a'],m:['#8a7a6c','#695c54','#4b423e'],f:['#6a5f58','#4c4442','#322d30'],g:['#a89c90','#7c7068','#544b4a'],r:['#857a72','#5c5452','#363134'],sun:[1400,300,60,'#ffd9a0',2],mist:'#cdb89c'},
 crack:{s:['#2a0630','#8a1650','#ff4a4a','#ffb46a'],m:['#8a2a54','#621d48','#40163a'],f:['#6a3050','#481f3e','#2c142e'],g:['#a06a6a','#744a56','#4a3042'],r:['#7f4c5c','#56334a','#301d34'],sun:[960,520,120,'#ffe09a',0],mist:'#ff7a6a'},
 night:{s:['#03051c','#0d1a48','#28407e','#7a74a8'],m:['#33457a','#22315e','#162144'],f:['#3a4668','#27304e','#171d38'],g:['#5f6a86','#434c68','#2a314c'],r:['#4d5676','#333b58','#1c2240'],sun:[1480,190,72,'#f2f6ff',1],mist:'#8f9ae0'},
 storm:{s:['#07100e','#1c3430','#48685a','#a4b088'],m:['#45605a','#304640','#1f302e'],f:['#40544e','#2c3c3a','#1a2626'],g:['#6e7a68','#4e584e','#313a38'],r:['#59645e','#3c4644','#212a2c'],sun:[1500,190,58,'#d9e6d0',2],mist:'#a9b894'},
 dawn:{s:['#3a4aa8','#a884d0','#ffb0b0','#ffeec8'],m:['#c08fbe','#9470a4','#6b5284'],f:['#8a7296','#655274','#443a58'],g:['#b9a4ac','#8c7888','#5e5068'],r:['#92809a','#685a78','#40384e'],sun:[960,470,92,'#fffbe0',0],mist:'#ffe0d8'},
 violet:{s:['#0e0628','#3a1470','#9a2f8a','#ff8a6a'],m:['#6a3a90','#4a2870','#301a50'],f:['#574078','#3c2b5a','#241b3e'],g:['#867a9c','#5f5578','#3c3654'],r:['#695a86','#483d62','#292342'],sun:[1470,250,80,'#ffd9f0',1],mist:'#d97ab8'},
 sulfur:{s:['#1a2408','#5a6a14','#c9b82a','#fff2a0'],m:['#8a8a3a','#64662c','#424522'],f:['#6e6c3c','#4e4d30','#323224'],g:['#aaa05a','#7c7446','#524d36'],r:['#84805a','#5a5744','#353430'],sun:[430,300,80,'#fffbd0',0],mist:'#e8e07a'},
 sea:{s:['#0f3f6e','#3f92a8','#ff9a4a','#ffe08a'],m:['#5f7f90','#446070','#2e4354'],f:['#5a6878','#414c5e','#2a3244'],g:['#94968e','#6a6e70','#444a54'],r:['#6e747e','#4b515e','#2b303e'],sun:[1420,480,104,'#fff0b0',0],mist:'#ffbe8a'},
 still:{s:['#0a0f18','#1c2a38','#3a4c58','#6e7a78'],m:['#34424c','#253039','#182028'],f:['#38424c','#272f38','#191f28'],g:['#5a6268','#40474e','#2a3038'],r:['#4a5058','#31373f','#1b2028'],sun:[1420,210,48,'#c4ccd0',1],mist:'#7a8a90'},
 king:{s:['#0c0206','#3f0710','#b0200e','#ff8a2a'],m:['#6a1c1c','#461318','#2a0c14'],f:['#54262a','#38181f','#200e18'],g:['#7a544e','#563a3c','#38262e'],r:['#5e3c40','#3e272e','#22141e'],sun:[960,300,130,'#170408',3],mist:'#ff5a2a'},
 clear:{s:['#2a7cc8','#7cc6ec','#d4f0f0','#fff8d8'],m:['#9ab4c4','#7490a4','#546c84'],f:['#74889a','#546678','#3a485c'],g:['#a8c47a','#7c9a60','#55704e'],r:['#7c8490','#565e6e','#343a4c'],sun:[1460,230,80,'#fffbe0',0],mist:'#f0fbff'}
}
const LAVA=['#fff2a0','#ffc22e','#ff7a14','#d63a0c','#7a1a10','#2c0c12']
function skyLayer(p){return layer('sky'+p,480,270,()=>{const g=c.createLinearGradient(0,0,0,232);SKY[p].s.forEach((q,i)=>g.addColorStop([0,.42,.78,1][i],q));box(0,0,480,270,g)})}
function starLayer(){return layer('stars',1920,760,()=>{for(let i=0;i<300;i++){const x=rand(i*3)*1920,y=rand(i*7)**1.4*740,r=.5+1.5*rand(i*11)**3;dot(x,y,r,i%9?'#ffffff':'#ffe6b0');if(r>1.5)glow(x,y,r*7,'#cfe6ff',.6)}})}
// the great cone in the middle of the picture, with a bitten rim
function cone(p){return layer('cone'+p,1500,760,()=>{const S=SKY[p];poly([0,760,150,640,330,500,470,330,560,170,610,60,640,70,680,40,730,66,790,36,850,64,890,48,940,150,1030,310,1180,480,1350,640,1500,760],vert(40,720,S.m[1],S.m[0],S.m[0]))
 poly([780,60,890,48,940,150,1030,310,1180,480,1350,640,1500,760,980,760,900,480,830,250],'#0a08202e');for(let i=0;i<13;i++){const x=600+i*22;curve([x,90+20*(i%3),x+(x-750)*.5,300,x+(x-750)*1.4,560,x+(x-750)*2.2,760],i%2?'#ffffff14':'#0a082022',7)}
 poly([600,76,640,70,680,40,730,66,790,36,850,64,900,60,860,100,740,112,640,102],'#2a0a10');dot(750,84,0,null)})}
function walls(p,k){return layer('wl'+p+k,2800,560,()=>{const S=SKY[p],h=[330,300,210][k],n=[34,26,30][k] // basalt columns
 for(let i=0;i<=n;i++){const w=2800/n*1.1,x=i*2800/n-w*.3,q=.55+.45*sin(i*[.5,.72,.9][k]+k*2)*sin(i*.23+k)+.35*rand(i*7+k),H2=h*max(.25,q),y=560-H2
  poly([x,560,x+4,y+10,x+w*.3,y-8-10*rand(i),x+w*.72,y+2,x+w,y+16,x+w,560],vert(y,H2,S.m[k],S.m[min(2,k+1)]));poly([x+w*.6,560,x+w*.62,y+4,x+w,y+16,x+w,560],'#0a08202a');for(let j=1;j<4;j++){const v=y+H2*(j*.23+.1*rand(i+j));line(x+4,v,x+w*.6,v+6,'#ffffff12',3)}line(x+3,y+12,x+w*.3,y-6,'#ffffff22',3)}
 if(k===2)for(let i=0;i<30;i++){const x=rand(i*3)*2800,r=14+34*rand(i*5);blob([x-r,560,x-r*.7,560-r*.9,x+r*.2,560-r*1.2,x+r,560-r*.5,x+r*1.2,560],S.m[2])}})}
let PS=[],beacons=()=>1,pal='dusk'
function haze(y,h,col,a){box(0,y,1920,h,(()=>{const g=c.createLinearGradient(0,y,0,y+h),k=round(a*255).toString(16).padStart(2,'0');g.addColorStop(0,col+'00');g.addColorStop(1,col+k);return g})())}
const FALLS=[[330,1],[1010,2],[1730,1],[2280,2]]
function sky(p,o={}){
 pal=p;const S=SKY[p],dy=clamp((cam.y+260)*-.07,-40,150);c.drawImage(skyLayer(p),0,0,W,H)
 const st=o.stars??({night:1,violet:.6,king:.2,dusk:.35,still:.4,teal:.3}[p]||0);if(st>0){push(0,dy*.5);alpha(st);c.drawImage(starLayer(),0,0);pop()}
 {const [x,y,r,co,k]=S.sun,X=x-cam.x*.03,Y=y+dy;if(k===3){lite(X,Y,r*3.4,'#ff5a2a',.8);dot(X,Y,r*1.09,'#ffb46a');dot(X,Y,r,co)}else{lite(X,Y,r*(k===1?4:6),k===1?'#a9c8ff':co,k===2?.25:.62);dot(X,Y,r,k===1?radial(X,Y,r*1.05,'#ffffff','#eef4ff','#b9cdee'):co);if(k===1)for(const [u,v,q] of [[-22,-14,13],[18,20,17],[26,-24,8]])dot(X+u,Y+v,q,'#a9bfe466')}}
 const hz=540+(LAV-90-cam.y)*cam.z,s0=.86+.14*cam.z
 // the cone, its fountain and its smoke
 {const X=1240-cam.x*.05*cam.z,Y=mix(820+dy,hz,.35),w=1500*s0*.92,h=760*s0*.92,cy=Y-h+84*s0*.92,on=erupt;for(let i=0;i<12;i++){const e=(T*.045+i/12)%1;puff(X+(40+260*e)*(i%2?1:-1)*.5+e*150+20*sin(i),cy-20-560*e*(.6+.4*on),130+430*e,i,(.75-.5*e)*(p==='frost'||p==='clear'||p==='peach'?.5:.9),1)}
  if(on>.02){lite(X,cy,300*s0*(.7+.6*on),'#ff7a2a',.8);for(let i=0;i<34*on;i++){const e=(T*(.5+.2*rand(i))+rand(i*3))%1,a=-PI/2+(rand(i*7)-.5)*1.1,v=(180+230*rand(i*5))*(.5+.7*on)*s0;dot(X+cos(a)*v*e*1.2,cy+sin(a)*v*e*1.6+260*s0*e*e,(6-4*e)*s0,i%2?'#ffd24a':'#ff7a1e')}}
  c.drawImage(cone(p),X-w/2,Y-h,w,h)
  for(let i=0;i<3;i++){const x=X+(i-1)*62*s0,l=(300+90*i)*s0*(.35+.65*min(1,on+.3)),P=[x,cy+10,x+(i-1)*40*s0+10*sin(i*3),cy+l*.35,x+(i-1)*90*s0+14*sin(i*5),cy+l*.7,x+(i-1)*150*s0,cy+l];curve(P,'#ff5a14',13*s0*(.5+.6*on));curve(P,'#ffc23a',5*s0*(.5+.6*on))}lite(X,cy+130*s0,240*s0,'#ff5a1e',.35*(.4+on))}
 // slow ash clouds
 const cl=layer('cloud'+(['ash','king','storm','crack','night'].includes(p)?1:0),700,260,()=>{for(let i=0;i<26;i++){const u=rand(i*3),q=sin(u*PI);puff(90+520*u,150+34*rand(i*7)-60*q*rand(i),120+120*q,i,.5,['ash','king','storm','crack','night'].includes(p)?1:0)}})
 for(let i=0;i<7;i++){const z=.6+.7*rand(i*5+1),x=((rand(i*3)*2900+T*(6+9*z)*(1+storm*5)-cam.x*.05)%2900)-520;push(x,50+i*44+dy*.7,0,z*1.2,z);alpha((p==='ash'||p==='storm'?.7:p==='night'?.22:.36)*(o.clouds??1));c.drawImage(cl,0,-60);pop()}
 for(let k=0;k<3;k++){const f=[.09,.15,.24][k],s=.8+.2*cam.z,y=mix(850+dy,hz,.5+.25*k)+8,m=walls(p,k),w=2800*s,x0=960-w/2-cam.x*f*cam.z;c.drawImage(m,x0,y-560*s,w,560*s)
  for(const [fx,fk] of FALLS)if(fk===k){const X=x0+fx*s,h=(170+60*k)*s,g=c.createLinearGradient(X-13*s,0,X+13*s,0);g.addColorStop(0,'#c93a0c');g.addColorStop(.5,'#ffd24a');g.addColorStop(1,'#d6460e');box(X-12*s,y-h,24*s,h,g);for(let i=0;i<4;i++){const e=(T*.8+i/4)%1;line(X-6*s+i*4*s,y-h+h*e,X-6*s+i*4*s,y-h+h*min(1,e+.16),'#fff6c0',2.6*s)}lite(X,y-h*.5,h*.8,'#ff7a1e',.45);lite(X,y,70*s,'#ffb03a',.8)}
  haze(y-120,130,S.mist,.32)}
 lakeFar(hz)
}
// the lake behind the island: a narrow band that catches the light
function lakeFar(hz){const y1=540+(LAV-cam.y)*cam.z,S=SKY[pal];if(hz>1080)return;const k=1-cool;box(0,hz,1920,max(2,1090-hz),cool>.9?'#2a262e':(()=>{const g=c.createLinearGradient(0,hz,0,max(hz+20,y1+40));g.addColorStop(0,'#c23a10');g.addColorStop(.5,'#ff7a1a');g.addColorStop(1,'#e8520e');return g})());if(cool>0&&cool<=.9){push();alpha(cool);box(0,hz,1920,max(2,1090-hz),'#2a262e');pop()}
 for(let i=0;i<34;i++){const q=rand(i*3),y=mix(hz+3,y1,q),x=((rand(i*7)*2300+T*(4+16*q)-cam.x*(.3+.6*q)*cam.z)%2300+2300)%2300-190,w=(24+90*q)*cam.z;line(x,y,x+w,y+1,i%3?'#ffd24a':'#5a1a16',(1.6+3.4*q)*(i%3?k:1)+.3)}
 lite(960,hz,900,'#ff8a2a',.34*k,120)}
function rockFace(P,p,w,h,sd){ // fills a rock shape already given as a point list, with columns, cracks and a lit top
 const S=SKY[p];poly(P,vert(0,h*.8,...S.r));c.save();c.beginPath();c.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)c.lineTo(P[i],P[i+1]);c.closePath();c.clip()
 for(let i=0;i<w/38;i++){const x=i*38+12*rand(i+sd),y=30+20*rand(i*3+sd),l=120+h*.6*rand(i*5+sd);box(x,y,34,l,i%2?'#ffffff0d':'#0a061a24');line(x,y,x,y+l,'#0a061a55',2.6);for(let j=0;j<3;j++){const v=y+l*(.2+.3*j)*rand(i+j+sd);line(x+2,v,x+32,v+5,'#0a061a44',2)}}
 for(let i=0;i<w*h/16000;i++){const x=rand(i*3+sd)*w,y=50+rand(i*7+sd)*h,r=9+20*rand(i*5);blob([x-r,y,x-r*.6,y-r*.6,x+r*.3,y-r*.7,x+r,y-r*.1,x+r*.6,y+r*.6,x-r*.4,y+r*.55],i%3?S.r[1]:S.r[0],'#0a061a55',2.4);curve([x-r*.6,y-r*.3,x,y-r*.5,x+r*.5,y-r*.3],'#ffffff22',2)}
 for(let i=0;i<w/150;i++){const x=rand(i*11+sd)*w,y=h*(.3+.4*rand(i*3+sd)),q=[x,y];for(let j=1;j<5;j++)q.push(x+(rand(i+j*3+sd)-.5)*70,y+j*h*.09);curve(q,'#ff5a14',6);curve(q,'#ffc23a',2.4)}
 c.restore()}
function topSoil(x0,x1,p,sd){const S=SKY[p],n=round((x1-x0)/22),G=[x1,8];for(let i=0;i<=n;i++)G.push(mix(x1,x0,i/n),34+(i%2?16:3)*(.5+rand(i*3+sd)));G.push(x0,8);poly(G,vert(6,50,S.g[1],S.g[2]),K,4);poly([x0,6,x1,6,x1,20,x0,20],S.g[0]);for(let i=0;i<(x1-x0)/24;i++){const x=mix(x0,x1,rand(i*3+sd)),r=4+9*rand(i*5+sd);blob([x-r,14,x-r*.6,14-r*.9,x+r*.5,14-r,x+r,14],i%3?S.g[1]:S.g[0],'#0a061a77',1.8)}}
const islandPic=p=>layer('isl'+p,1300,760,()=>{const P=[24,20,1276,20,1262,90,1280,160,1236,250,1200,360,1150,450,1130,560,1080,760,210,760,170,560,140,450,96,360,70,250,20,160,40,90];rockFace(P,p,1300,700,3);poly(P,null,K,5,false);topSoil(20,1280,p,5)},1)
const rimPic=p=>layer('rim'+p,1900,1000,()=>{const P=[0,20,1880,20,1862,110,1888,210,1840,330,1862,470,1810,640,1840,820,1790,1000,0,1000];rockFace(P,p,1900,960,9);poly(P,null,K,5,false);topSoil(-10,1884,p,8);for(let i=0;i<9;i++){const x=80+i*190+60*rand(i),h=60+130*rand(i*5);poly([x-34,16,x-24,-h*.6,x-4,-h,x+18,-h*.7,x+36,16],hor(x-34,70,SKY[p].f[0],SKY[p].f[2]),K,3.4)}},1)
const bridgePic=p=>layer('brg'+p,760,300,()=>{const n=12,P=[0,20,760,20,760,70];for(let i=0;i<=n;i++)P.push(760-i*760/n,74+104*(((i-n/2)/(n/2))**2)+(i%2?14:0));P.push(0,70);rockFace(P,p,760,210,17);poly(P,null,K,5,false);topSoil(-4,764,p,12);for(let i=0;i<8;i++){const x=40+i*97;poly([x-15,14,x-12,-22-8*rand(i),x+12,-26+8*rand(i*3),x+16,14],SKY[p].g[1],K,3)}},1)
function ground(p){push(0,UP);groundIn(p);pop()}
function groundIn(p){
 if(cam.x-990/cam.z<RIM+30)c.drawImage(rimPic(p),RIM-1884,-14,1900,1000)
 if(BRK<1){const im=bridgePic(p),x=RIM-46;if(BRK<=0)c.drawImage(im,x,-14)}
 else{const im=bridgePic(p),x=RIM-46;c.drawImage(im,0,0,210,300,x,-14,210,300);if(DECK<1)c.drawImage(im,620,0,140,300,x+620,-14,140,300)}
 for(const [x,h,w] of [[1240,150,74],[1660,240,100],[2100,120,86]]){const y=LAV-UP+70,S=SKY[p];poly([x-w,y,x-w*.8,y-h*.5,x-w*.5,y-h*.9,x-w*.1,y-h-70,x+w*.4,y-h-60,x+w*.7,y-h*.6,x+w,y],hor(x-w,2*w,S.r[0],S.r[1],S.r[2]),K,4.6);line(x-w*.1,y-h-60,x-w*.2,y,'#0a061a44',5);line(x+w*.36,y-h-50,x+w*.4,y,'#0a061a44',5);poly([x-w*.1,y-h-70,x+w*.4,y-h-60,x+w*.3,y-h-44,x-w*.14,y-h-50],S.g[0],K,2.6)}
 if(IY<560)c.drawImage(islandPic(p),ISL0-30,-14+IY)
}
const groundAt=x=>x<RIM?0:x<ISL0?(BRK>0&&x>RIM+150&&x<ISL0-30?LAV:0):x<ISL1&&(DECK>=1||IY<20)?0:LAV
const inLava=x=>groundAt(x)>30
// the lake in front: drawn last, so that whatever stands in it glows and disappears
function lavaFront(){
 const x0=cam.x-1010/cam.z,x1=cam.x+1010/cam.z,y=LAV,yb=cam.y+560/cam.z;if(yb<y-30)return;const n=46,P=[],w=(x)=>7*sin(x*.013+T*1.5)+5*sin(x*.031-T*2.1);for(let i=0;i<=n;i++){const x=mix(x0,x1,i/n);P.push(x,y+w(x)*(1-cool*.8))}
 if(cool<1){push();adding(()=>{box(x0,y-190,x1-x0,200,(()=>{const g=c.createLinearGradient(0,y-190,0,y+6);g.addColorStop(0,'#ff6a1e00');g.addColorStop(1,'#ff6a1e'+round(110*(1-cool)).toString(16).padStart(2,'0'));return g})())});pop()}
 const Q=[...P,x1,yb+30,x0,yb+30];poly(Q,vert(y-8,330,...LAVA.slice(1)));if(cool>0){push();alpha(cool);poly(Q,vert(y-8,330,'#4a434c','#332d38','#1c1822'));pop()}
 clip(x0,y-20,x1-x0,yb-y+40)
 const span=2700;for(let i=0;i<30;i++){const row=i%6,v=y+20+row*44+16*rand(i*3),dp=row/5,sp=9+16*(1-dp),X=((i*457+T*sp-x0)%span+span)%span+x0-240,l=(46+92*rand(i*5))*(1+.5*dp),h=(7+11*rand(i*7))*(1+.7*dp),Q2=[];for(let q=0;q<9;q++){const a=q*TAU/9,r=.72+.42*rand(i*11+q);Q2.push(X+cos(a)*l*r,v+sin(a)*h*r+3*sin(T*1.2+i))}
  poly(Q2,dp>.6?'#1f0c10':'#3a1514',null);if(cool<1){c.save();c.globalAlpha*=1-cool;poly(Q2,null,dp>.5?'#ff6a14':'#ffb02e',3.2);c.restore()}poly([Q2[8],Q2[9],Q2[10],Q2[11],Q2[12],Q2[13],Q2[14],Q2[15],X,v-h*.3],'#ffffff14');if(i%3===0)line(X-l*.4,v-h*.1,X+l*.3,v+h*.3,cool>.7?'#5a5060':'#ff7a1e',2.2)}
 if(cool<.6)for(let i=0;i<9;i++){const e=(T*.7+i*.37)%1,X=((i*431)%2400)-1200+cam.x*0+floor(cam.x/2400+.5)*2400,v=y+14+((i*53)%120);dot(X,v-10*e,16*e,'#ffc23a',i%2?'#ff7a14':'#fff2a0',2.6*(1-e)+.1);if(e>.85)for(let j=0;j<5;j++)dot(X+(j-2)*12*(e-.8)*5,v-20-60*(e-.85)*sin(j+1),3,'#ffe27a')}
 pop();curve(P,cool>.5?'#6a5f6a':'#fff2a0',5.5);curve(P.map((q,i)=>i%2?q+9:q),cool>.5?'#2a2430':'#ff9a1e',6)
}
function foreGrass(){}
// a gout of lava thrown up at x
function lavaSplash(t0,x,s=1,y=LAV){const q=T-t0;if(q<0||q>1.6)return;lite(x,y,260*s*(1-q/1.6),'#ff8a2a',.9);for(let i=0;i<22;i++){const a=-PI*(.16+.68*rand(i+x)),v=(300+380*rand(i*3))*s;dot(x+cos(a)*v*q,y+sin(a)*v*q+560*q*q,(15-7*q)*s*(1-q/1.7)*(.6+.7*rand(i*7)),i%3?'#ff8a1e':'#ffd24a','#a82a0a',2.6)}}
function steam(x,y,w,n=5,a=.6,h=240){for(let i=0;i<n;i++){const e=(T*.55+i/n+rand(i+floor(x)))%1;puff(x+(rand(i*3+floor(x))-.5)*w+40*e*wind*3,y-h*e,40+w*.5*e+50*e,i,a*(1-e))}}
function weather(o={}){const S=SKY[pal]
 if(o.rain>0){const n=230*o.rain;for(let i=0;i<n;i++){const z=.5+rand(i*3),x=((rand(i*7)*2500+T*(260+520*wind)*z)%2500)-300,y=((rand(i*11)*1300+T*1500*z)%1300)-110;line(x,y,x-14*(wind+.4)*z,y-44*z,'#d8ecf488',1.6*z)}}
 if(o.ember>0)for(let i=0;i<80;i++){const z=.5+rand(i*3),x=((rand(i*7)*2300+T*(60+200*wind)*z)%2300)-190+20*sin(T*2+i),y=1130-((rand(i*11)*1250+T*(90+150*z))%1250);lite(x,y,9*z,'#ff8a2a',.7*o.ember);dot(x,y,2*z,i%3?'#ffb04a':'#ffe59a')}
 if(o.ash>0)for(let i=0;i<120*o.ash;i++){const z=.5+rand(i*3),x=((rand(i*7)*2400+T*(50+420*wind)*z)%2400)-240,y=((rand(i*11)*1250+T*(60+60*z))%1250)-80;push(x,y,T*(1+z)+i,1,.6);dot(0,0,2.4+2.4*z,i%3?'#d9d0c8cc':'#8a8080cc');pop()}
 if(o.leaf>0)0
}

// ===================== The volcano fortress =====================
// World units: the floor of the fort is y=0, up is negative. A is the keep, C the gatehouse in the west, B the cooling station in the east.
const RH=136,TW={A:{x:0,w:300,ld:-122},B:{x:440,w:240,ld:-92},C:{x:-430,w:220,ld:82}}
let L=1,power=()=>1,stage=()=>1,twist={},lost={},burnt={}
const PLAN=[['A',0,'hearth',1],['A',1,'forge',3],['A',2,'armory',4],['A',3,'lab',6],['A',4,'core',10],
 ['B',0,'pump',5],['B',1,'ice',5],['B',2,'fan',6],['B',3,'tank',10],
 ['C',0,'gate',3],['C',1,'clinic',7],['C',2,'canteen',9]]
const alive=r=>L>=r[3]&&L<=(r[4]??99),S1=r=>r[3]<L?1:stage(r[2])
const find=k=>PLAN.find(r=>r[2]===k&&alive(r))||PLAN.find(r=>r[2]===k)
const BR=[{id:'AB',a:'A',b:'B',f:1,x0:150,x1:320,from:5,to:99,sag:0},{id:'AC',a:'A',b:'C',f:1,x0:-150,x1:-320,from:7,to:99,sag:0}]
const sagAt=(b,u)=>0
const lv0=()=>S?.lv||{}
// ---------- Materials ----------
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
function window2(x,y,w,h){const p=power(x,y);box(x-4,y-4,w+8,h+8,'#5a3626',K,2.4,3);box(x,y,w,h,vert(y,h,'#6fb0d8','#d9ecf4'),K,2);poly([x+3,y+h-3,x+w*.5,y+3,x+w*.75,y+3,x+w*.28,y+h-3],'#ffffff55');line(x+w/2,y,x+w/2,y+h,'#5a3626',3.4);line(x,y+h/2,x+w,y+h/2,'#5a3626',3.4)}
function hangLamp(x,y,l=16){line(x,y,x,y+l,K,2.4);poly([x-13,y+l+9,x+13,y+l+9,x+6,y+l,x-6,y+l],'#e8842a',K,2.2);dot(x,y+l+10,4.4,'#fff3c0',K,1.4)}
function gear2(x,y,r,a,col='#c9a03e',n=9){push(x,y,a);c.beginPath();for(let i=0;i<n*4;i++){const q=i*TAU/(n*4),z=i%4<2?r:r*.8;c.lineTo(z*cos(q),z*sin(q))}c.closePath();paint(col,K,2.6);dot(0,0,r*.5,'#8a93a8',K,2);dot(0,0,r*.16,K);pop()}
// a country's own flag, waving
function flagOf(n,x,y,w,o={}){const im=flags[n],m=7,h=w*.68;push(x,y);if(o.pole)line(0,4,0,-(o.pole),K,4.4),line(0,4,0,-o.pole,'#e0d0a8',2.2);const Y0=o.pole?-o.pole+1:0,d=o.d??1;c.scale(d,1)
 const P=i=>2.6*sin(T*5+(o.sd??0)-i*.8)*(i/m)*(w/34);c.beginPath();c.moveTo(0,Y0);for(let i=1;i<=m;i++)c.lineTo(i*w/m,Y0+P(i));for(let i=m;i>=0;i--)c.lineTo(i*w/m,Y0+h+P(i));c.closePath();paint('#fff',K,Math.max(1.8,w*.07));for(let i=0;i<m;i++){c.save();c.transform(1,(P(i+1)-P(i))/(w/m),0,1,0,0);const x0=i*w/m;c.drawImage(im,i*im.width/m,0,im.width/m,im.height,x0-.3,Y0+P(i)-x0*(P(i+1)-P(i))/(w/m),w/m+.6,h);c.restore()}pop()}
function flagLine(x0,y0,x1,y1,sag,list,w=26){wire(x0,y0,x1,y1,sag*2,K,2.6);const n=list.length;list.forEach((k,i)=>{const u=(i+.5)/n,x=mix(x0,x1,u),y=mix(y0,y1,u)+4*sag*u*(1-u);push(x,y,.08*sin(T*3+i));box(-w/2-1.4,-1,w+2.8,w*.68+2.8,K);c.drawImage(flags[k],-w/2,.4,w,w*.68);pop()})}
// ---------- Rooms ----------
const FLOORCO=['#8a7f92','#4d4560']
const shelf=(x,y,w,co='#8a5228')=>box(x,y,w,7,co,K,2)
function boulders(x,y,w,h,a='#8d8494',b='#5a5166',sd=0){box(x,y,w,h,vert(y,h,b,'#3a3346'));c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const s=34;for(let j=0;j*26<h+20;j++)for(let i=-1;i*s<w+s;i++){const X=x+i*s+(j%2?s*.5:0)+6*(rand(i*3+j*17+sd)-.5),Y=y+j*26,r=s*.5,q=.86+.2*rand(i+j*7+sd);blob([X-r,Y+13,X-r*.8,Y+2,X,Y-1+3*rand(i*5+j),X+r*.85,Y+3,X+r,Y+14,X+r*.7,Y+25,X-r*.6,Y+25],vert(Y,26,i%3?a:'#9d93a2',b),'#2a233899',2.2);curve([X-r*.6,Y+6,X,Y+3,X+r*.5,Y+6],'#ffffff2a',2)}c.restore()}
const ROOM={
 hearth(w){boulders(0,-RH,w,RH,'#a08a80','#66545a',3);box(w/2-32,-92,64,92,'#2a1a20',K,3,28);planks(w/2-27,-87,54,87,'#a8703e','#6d4024');box(w/2-27,-87,54,87,null,K,2.4,24);dot(w/2+16,-44,4,gold,K,1.6);box(26,-26,66,19,'#4a4050',K,2.6,4);for(const [x,y,u,v] of [[204,-86,286,-86]]){line(x-8,-RH,x,y,'#e8d8b0',2.6);line(u+6,-RH,u,v,'#e8d8b0',2.6);curve([x,y,(x+u)/2,y+30,u,v],K,17);curve([x,y,(x+u)/2,y+30,u,v],'#e8463a',12);curve([x+6,y+4,(x+u)/2,y+31,u-6,v+4],'#ffffff',3)}box(212,-42,64,8,'#a8703e',K,2.2,2);for(const x of [218,264])box(x,-34,7,27,'#8a5228',K,2);shelf(20,-96,76);for(let i=0;i<4;i++)box(26+i*17,-110,12,14,['#e8463a','#ffc93a','#5aa84a','#e8dcc0'][i],K,1.6,2)},
 forge(w){bricks(0,-RH,w,RH,'#a85a48','#5f2a30',26,14);box(16,-104,110,97,'#4a3a48',K,3.4,8);box(30,-70,82,56,'#1a0a0e',K,3,16);box(44,-RH,52,40,'#5a4a58',K,3);box(150,-40,70,12,'#8b97b0',K,3,3);poly([160,-28,210,-28,200,-7,170,-7],'#5d6a86',K,3);poly([220,-40,244,-36,220,-30],'#8b97b0',K,3);box(150,-120,132,40,'#3a2430',K,2.4,3);for(let i=0;i<6;i++){const x=162+i*22;line(x,-114,x,-90,'#c98a4e',4);box(x-7,-94+(i%2?0:-22),14,10,'#a9b6cc',K,1.8,1)}for(let i=0;i<3;i++)box(252+i*12-i*2,-20-i*9,34-i*4,9,'#c9732e',K,2,1)},
 armory(w){planks(0,-RH,w,RH,'#6a7f9c','#3a4a68');box(12,-118,116,70,'#26324a',K,2.4,3);for(let i=0;i<5;i++){const x=26+i*22;box(x-3,-112,6,54,'#8a5228',K,1.7,2);box(x-2,-116,4,32,'#cfd8ea',K,1.6,1)}box(12,-42,116,9,'#c98a4e',K,2.2);box(20,-33,8,26,'#8a5228',K,2);box(112,-33,8,26,'#8a5228',K,2);dot(186,-80,32,'#f4e6c8',K,3);for(const [r,q] of [[23,'#e8323c'],[15,'#f4e6c8'],[8,'#e8323c']])dot(186,-80,r,q);line(186,-80,203,-95,K,3);for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)dot(170+i*20+j*10,-17-j*17,10,radial(170+i*20+j*10,-17-j*17,11,'#8a93a8','#3a4058'),K,2.4);box(240,-118,48,44,'#33425f',K,2.2,3);label('AMMO',264,-96,15,'#ffd97a',null,0);for(let i=0;i<2;i++){box(246+i*22,-36,17,29,'#d9622e',K,2,2);poly([246+i*22,-36,263+i*22,-36,254+i*22,-49],gold,K,1.8)}},
 lab(w){planks(0,-RH,w,RH,'#3f8078','#1f4a50');box(12,-124,150,80,'#12303c',K,3,3);poly([26,-56,60,-100,74,-100,84,-108,96,-98,112,-60,148,-54,148,-50,26,-50],'#7a4a3a','#0d2438',2);poly([64,-98,74,-100,84,-108,92,-98,84,-60,70,-60],'#ff7a1e');curve([78,-100,72,-80,80,-56],'#ffd24a',3);for(let i=0;i<3;i++)dot(44+i*40,-114,3.4,i%2?'#ffc93a':'#e8463a',K,1.3);box(12,-36,150,8,'#c98a4e',K,2.2);for(const x of [24,148])box(x-4,-28,8,22,'#8a5228',K,2);box(186,-104,100,64,'#e8dcc0',K,3,4);box(186,-36,100,29,'#5d6a86',K,3,3);for(let i=0;i<4;i++)dot(200+i*22,-21,6,['#e8463a','#ffc93a','#5ad07a','#4ab8ff'][i],K,1.8);for(let i=0;i<3;i++)poly([30+i*26,-36,34+i*26,-52,40+i*26,-58,47+i*26,-50,50+i*26,-36],['#d94aff','#4affd0','#ffb52e'][i],K,2)},
 core(w){box(0,-RH,w,RH,vert(-RH,RH,'#4a3a6a','#241a3e'));for(let i=0;i<8;i++)line(i*40+14,-RH,i*40-8,-7,'#ffffff12',4);for(const d of [-1,1]){box(w/2+d*70-12,-RH,24,RH-7,hor(w/2+d*70-12,24,'#8a7ab0','#3f3360'),K,3,3);for(let i=0;i<4;i++)box(w/2+d*70-16,-118+i*30,32,8,gold,K,2,2)}box(12,-112,48,60,'#33284f',K,2.6,4);for(let i=0;i<3;i++)box(18,-104+i*17,36,10,'#140c26',K,1.8,2);box(w-60,-112,48,60,'#33284f',K,2.6,4);dot(w-36,-92,13,'#f4f0e0',K,2.4);dot(w-36,-64,8,'#e8463a',K,2.2);stripes(20,-18,w-40,11)},
 gate(w){bricks(0,-RH,w,RH,'#c9a486','#7d5a50');box(w/2-56,-104,112,104,'#2a1a20',K,3.4,46);for(let i=0;i<5;i++)box(w/2-50+i*21,-100+8*abs(i-2),16,96,hor(w/2-50+i*21,16,'#a9b6cc','#5d6a86'),K,2.4,2);for(const y of [-76,-36])box(w/2-54,y,108,10,'#e8842a',K,2.4,2);for(let i=0;i<5;i++)poly([w/2-48+i*21,-7,w/2-34+i*21,-7,w/2-41+i*21,3],'#a9b6cc',K,2);sack(26,-7,.95);sack(18,-28,.8);crate(w-24,-7,30)},
 clinic(w){box(0,-RH,w,RH,vert(-RH,RH,'#d6ecec','#8fb8c4'));for(let i=0;i<9;i++)line(i*30,-RH,i*30,-7,'#ffffff55',2);for(const x of [12,118]){box(x,-30,88,10,'#fff',K,2.2,3);box(x,-39,24,12,'#e6f0fa',K,1.8,4);box(x+26,-37,60,14,x<50?'#4ab0a0':'#e8705a',K,2,4);for(const q of [x+4,x+82])line(q,-20,q,-7,K,4)}box(92,-122,38,38,'#fff',K,2.6,5);box(106,-116,10,26,'#e8323c');box(98,-108,26,10,'#e8323c');shelf(14,-88,56);for(let i=0;i<4;i++)box(18+i*13,-100,9,12,['#4ab0a0','#e8323c','#ffb52e'][i%3],K,1.5,2)},
 canteen(w){box(0,-RH,w,RH,vert(-RH,RH,'#ffd98a','#c98a4a'));for(let j=0;j<4;j++)for(let i=0;i<8;i++)if((i+j)%2)box(i*28,-RH+j*20,28,20,'#ffffff30');box(16,-24,80,17,'#4a4358',K,2.6,3);shelf(112,-104,96);for(let i=0;i<5;i++)box(116+i*18,-118,12,14,['#e8323c','#fff3d8','#5aa84a','#ffb52e'][i%4],K,1.6,2);box(114,-40,94,9,'#f2ead8',K,2.2,2);for(const x of [122,194])box(x,-31,8,24,'#8a5228',K,2);for(let i=0;i<8;i++)poly([98+4*(i%2),-104+i*8,105+4*(i%2),-102+i*8,100+4*(i%2),-94+i*8],'#e8323c',K,1.2)},
 pump(w){box(0,-RH,w,RH,vert(-RH,RH,'#5fb0c8','#2f6484'));for(let i=0;i<5;i++)line(i*48+24,-RH,i*48+24,-7,'#ffffff18',2);box(18,-60,92,53,'#e8842a',K,3,5);box(30,-50,40,20,'#1a2740',K,2,3);for(const [x,y,u,v] of [[110,-40,150,-40],[150,-40,150,-RH],[176,-7,176,-RH],[206,-7,206,-RH]]){line(x,y,u,v,K,17);line(x,y,u,v,'#bfeaf8',12);line(x-2,y-2,u-2,v-2,'#ffffff66',3)}for(const y of [-100,-40])for(const x of [176,206])box(x-11,y,22,8,'#e8f4f8',K,2,2)},
 ice(w){box(0,-RH,w,RH,vert(-RH,RH,'#c4ecfa','#5f9cc8'));for(let i=0;i<6;i++)line(i*42+20,-RH,i*42+20,-7,'#ffffff4d',3);for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){const x=20+i*34+j*17,y=-7-j*29;box(x,y-28,32,28,grad(x,y-28,32,28,'#f4feff','#9fe0fa','#5fa8dc'),K,2.4,4);poly([x+4,y-24,x+18,y-24,x+4,y-10],'#ffffff99')}box(168,-108,56,101,'#e8f4fa',K,3,6);box(176,-100,40,40,'#8fd0f0',K,2.4,4);for(let i=0;i<3;i++)line(180+i*13,-52,180+i*13,-20,'#7f9ab8',4);icicles(6,w-6,-RH+2,20,2)},
 fan(w){box(0,-RH,w,RH,vert(-RH,RH,'#6f86a4','#37486a'));dot(w/2,-70,62,'#26324e',K,4);dot(w/2,-70,55,'#141c30',K,2);for(const x of [12,w-46]){box(x,-46,34,39,'#e8842a',K,2.6,4);for(let i=0;i<3;i++)line(x+6,-38+i*10,x+28,-38+i*10,'#7a3a12',3)}stripes(10,-RH+6,w-20,9)},
 tank(w){box(0,-RH,w,RH,vert(-RH,RH,'#7aa0b8','#3f6480'));box(22,-122,150,108,'#24405a',K,4,12);box(182,-112,44,98,'#e8842a',K,3,5);for(let i=0;i<3;i++)dot(204,-94+i*28,10,'#f4f0e0',K,2)}
}
function flame(x,y,w,h,sd=0){lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}}
const ROOMLIVE={
 hearth(){flame(59,-24,42,30);if(L<3){box(36,-36,46,7,'#3a3346',K,2.4,2);dot(59,-40,6,'#fff',K,1.6);dot(59,-41,3,'#ffb52e')}else blob([38,-52,40,-36,50,-30,68,-30,78,-36,80,-52],'#4a4358',K,2.6,.3);puff(59+6*sin(T),-70-20*((T*.6)%1),26,1,.4*(1-(T*.6)%1))},
 forge(w){box(36,-24,70,10,'#ff7a14');flame(71,-16,66,52);lite(71,-40,130,'#ff8a2a',.6);const s=max(0,sin(T*6));box(166,-48,36,8,s>.6?'#fff2a0':'#ff8a2a',K,2,2);if(s>.93)sparkle(184,-50,.08,9,'#ffd24a',1.2);for(let i=0;i<3;i++){const e=(T*.9+i/3)%1;dot(60+i*10,-100-34*e,2.4*(1-e),'#ffd24a')}},
 armory(w){hangLamp(150,-RH,12);if((T*.7)%1<.5)sparkle(262,-50,(T*2.8)%1*.5,4)},
 lab(w){hangLamp(174,-RH,8);clip(190,-100,92,56);const P=[];for(let i=0;i<=30;i++){const u=i/30,q=T*2.2-u*6;P.push(190+u*92,-72+(5+18*erupt)*sin(q*3.1)*sin(q*1.3)*(rand(floor(q*4)+i)*.6+.4))}curve(P,'#c9283a',2.6);pop();const a=.4*sin(T*9)*(.3+erupt);line(286,-100,266+10*a,-72,K,4)},
 core(w){const X=w/2,Y=-72,q=.6+.4*sin(T*3);lite(X,Y,120,'#ff8a3a',.7+.2*q);dot(X,Y,36,'#1a1030',K,4);dot(X,Y,29,radial(X,Y,30,'#fff6c0','#ffb02e','#e8461e'),K,2);for(let i=0;i<3;i++){push(X,Y,T*(1+i*.4)*(i%2?1:-1)+i,1,.36+.2*i);dot(0,0,44+i*4,null,i%2?'#4affe0':'#ffd24a',4);pop()}if(rand(floor(F/6))>.6)lightning(X-58,-110,X+58,-110,'#d98aff',.5,3,1)},
 gate(w){const q=sin(T*5);flame(20,-104,14,24,1);box(14,-104,12,12,'#4a4358',K,2);flame(w-20,-104,14,24,4);box(w-26,-104,12,12,'#4a4358',K,2)},
 clinic(){hangLamp(68,-RH,6)},
 canteen(w){flame(56,-22,54,20);blob([20,-62,24,-32,40,-22,74,-22,88,-32,92,-62],vert(-62,42,'#7d88a4','#3d4660'),K,3.2,.3);dot(56,-62,36,'#8b97b0',K,3,8);dot(56,-62,30,'#c9281e',K,2,5.6);for(let i=0;i<4;i++){const e=(T*1.1+i/4)%1;dot(38+i*13,-63,2.6+3.4*e,'#ff8a5a','#8a1a10',1.3,1.6+2*e);puff(42+i*11+5*sin(T*2+i),-70-48*e,14+22*e,i,.4*(1-e))}},
 pump(w){const q=sin(T*6);box(78,-92+9*q,14,34,'#cfd8ea',K,2);box(68,-98+9*q,34,10,'#8b97b0',K,2.4,3);line(50,-40,50+13*cos(T*3),-40+8*sin(T*3),'#ff5a4a',2.6)},
 ice(w){for(let i=0;i<4;i++){const e=(T*.3+i/4)%1;puff(30+i*50+30*e,-14-10*e,50,i,.5*sin(e*PI))}for(let i=0;i<5;i++)if(sin(T*3+i*2)>.8)sparkle(30+i*30,-30-20*(i%3),.1,4,'#ffffff')},
 fan(w){push(w/2,-70);for(let i=0;i<6;i++){push(0,0,T*9+i*PI/3);poly([4,-6,46,-19,52,2,8,8],grad(0,-18,50,24,'#e8f0f8','#8fa6c4'),K,2.4);pop()}dot(0,0,11,'#e8842a',K,2.8);pop();for(let i=0;i<8;i++){const a=i*PI/4;dot(w/2+58*cos(a),-70+58*sin(a),3,'#cfd8ea',K,1.4)}},
 tank(w){const y=-20-76*(lv0().water?.(T)??1);clip(27,-117,140,98);box(27,y,140,90,vert(y,90,'#7fe0ff','#2a86c4'));blob([20,y+2,50,y-4+3*sin(T*2),90,y+3*sin(T*2+2),130,y-3+3*sin(T*2+4),175,y+2,175,y+14,20,y+14],'#bff2ff');for(let i=0;i<7;i++){const e=(T*.5+i/7)%1;dot(44+i*17,-18-70*e,2.4+2*rand(i),'#ffffff99')}pop();for(let i=0;i<3;i++)line(204,-94+i*28,204+8*cos(T+i),-94+i*28-8*abs(sin(T*1.3+i)),'#e8323c',2)}
}
let liftA=0,o_alarm=0
const roomPic=r=>{const w=TW[r[0]].w;return layer('room_'+r[2],w,RH,()=>{c.translate(0,RH);ROOM[r[2]](w);box(0,-7,w,7,vert(-7,7,...FLOORCO),K,1.6);const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#140a2470');g.addColorStop(.34,'#140a2400');box(0,-RH,w,RH,g)},2.1)}
// new rooms are hoisted in from above on a rope; the ground floors rise out of the scaffold
function slide(r,s){if(s>=1)return[0,0,0];const e=1-s;return r[1]===0?[0,RH*e*.0,0]:[0,-560*e*e,.05*sin(e*9)*e]}
const twOf=t=>twist[t]||{}
function pushTower(t){const q=twOf(t),X=TW[t].x;push(X+(q.dx??0)+(q.px??0),(q.dy??0));c.rotate(q.rot??0);c.translate(-(q.px??0),0)}
// The same lean for a person standing on that tower
function onTower(x,y){for(const t of ['A','B','C']){const q=twist[t];if(!q||abs(x-TW[t].x)>TW[t].w/2+90||y>-6)continue;const p=q.px??0,u=x-TW[t].x-p,a=q.rot??0;return[TW[t].x+(q.dx??0)+p+u*cos(a)-y*sin(a),(q.dy??0)+u*sin(a)+y*cos(a),a]}return[x,y,0]}
function roomAt(r){ // drawn with x=0 at the middle of its tower
 const w=TW[r[0]].w,s=S1(r),y=-r[1]*RH,g=lost[r[0]+r[1]]??0;if(s<=0)return
 const [sx,sy,sr]=slide(r,s),low=r[1]===0&&g>0,B=0;push(sx+(g&&!low?(B?-(320+20*r[1]):r[1]%2?90:-60)*g:0),sy+(g&&!low?(r[1]*RH+420)*g*g:low?-(twOf(r[0]).dy||0):0),sr+(g&&!low?(B?-1.1:.7*(r[1]%2?1:-1))*g:0));if(low)c.scale(1+.1*g,1-.97*g);if(g)alpha(1-E(.75,1,g))
 c.beginPath();if(r[1]===0&&s<1)c.rect(-w/2-20,y-RH*s,w+40,RH*s+10);else c.rect(-w/2-20,y-RH-10,w+40,RH+20);c.clip()
 push(-w/2,y);c.save();c.beginPath();c.rect(0,-RH,w,RH);c.clip();c.drawImage(roomPic(r),0,-RH,w,RH);ROOMLIVE[r[2]]?.(w);const b=burnt[r[2]]??0;if(b>0){box(0,-RH,w,RH,`rgba(20,8,14,${.75*b})`)}c.restore()
 const p=power(TW[r[0]].x,y-RH/2);if(p<.98){push();alpha(.68*(1-p));box(0,-RH,w,RH,'#070a24');pop()}else lite(w/2,-RH*.6,w*.6,'#ffc06a',.16,RH*.8)
 pop();frameOf(r);pop()}
const TINTS={A:['#a89cb4','#5d5270','#e8842a'],B:['#b4d8ea','#5f86a8','#2f9ae0'],C:['#dcb890','#946a50','#e8463a']}
function frameOf(r){ // stone pillars with copper collars, thick stone floors
 const t=r[0],w=TW[t].w,y=-r[1]*RH,co=TINTS[t]
 for(const d of [-1,1]){const x=d*w/2;box(x-11,y-RH,22,RH,hor(x-11,22,co[0],co[1],'#2f2840'),K,2.8);for(let v=y-RH+26;v<y-10;v+=27)line(x-11,v,x+11,v,'#1a142a77',2.2);box(x-15,y-RH+2,30,13,co[2],K,2.6,2);box(x-15,y-17,30,13,co[2],K,2.6,2);rivets(x-9,x+10,y-RH+8,18);rivets(x-9,x+10,y-11,18)}
 for(const v of [y,y-RH]){box(-w/2-17,v-8,w+34,16,vert(v-8,16,'#d9d0e0',co[0],co[1]),K,3,2);for(let i=0;i<w/40;i++)line(-w/2+18+i*40,v-7,-w/2+18+i*40,v+7,'#1a142a55',2)}
}
// The roof terrace: battlements behind and in front, the flag of the first guard in the middle
function merlons(x0,x1,y,h,co,step=34){const n=round((x1-x0)/step),s=(x1-x0)/n;box(x0,y-h*.55,x1-x0,h*.55,vert(y-h*.55,h*.55,co[0],co[1]),K,3);for(let i=0;i<n;i+=1)if(i%2===0)box(x0+i*s,y-h,s,h*.5,vert(y-h,h*.5,co[0],co[1]),K,3,2)}
function hut(y,o={}){const w=TW.A.w;merlons(-w/2-14,w/2+14,y-5,44,['#8a7f98','#544a66'],33)}
function hutFront(y,o={}){const w=TW.A.w;if(o.flag!==0)flagOf('id',L<3?-w/2+16:0,y-6,L<3?46:56,{pole:L<3?92:118});merlons(-w/2-18,-w/2+34,y-5,30,['#b8aec4','#6a5f7c'],26);merlons(w/2-34,w/2+18,y-5,30,['#b8aec4','#6a5f7c'],26);box(-w/2-20,y-8,w+40,14,vert(y-8,14,'#dcd4e4','#9a8fa8','#5d5270'),K,3,2)}
const topOf=t=>{let m=0;for(const r of PLAN)if(r[0]===t&&alive(r)&&!(lost[t+r[1]]>0)){const s=S1(r);if(s>0)m=max(m,r[1]+(r[1]===0?s:E(0,1,s)))}return m}
const hutH=()=>max(1,topOf('A'))
const hutY=()=>-hutH()*RH
function ladder(x,y0,y1,o={}){const w=o.w??11;for(const [q,z] of [[K,6.4],['#d9a55a',3.4]]){line(x-w,y0,x-w,y1,q,z);line(x+w,y0,x+w,y1,q,z)}for(let v=min(y0,y1)+8;v<max(y0,y1);v+=14){line(x-w,v,x+w,v,K,5);line(x-w,v,x+w,v,'#e8c278',2.6)}}
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
function pointRoof(w,y,co,h=92,o={}){ // slate cone for tower B
 poly([-w/2-24,y+2,-8,y-h,8,y-h,w/2+24,y+2],vert(y-h,h,co[0],co[1]),K,4);for(let j=1;j<5;j++){const v=y-h+j*h/5,q=(w/2+22)*(j/5);const p=[];for(let i=0;i<=10;i++)p.push(mix(-q,q,i/10),v+(i%2?4:-2));curve(p,'#1a142a55',2.4)}poly([-w/2-24,y+2,-w/2-24,y+11,w/2+24,y+11,w/2+24,y+2],co[2],K,3)}
function rail2(x0,x1,y,co='#6d7a92'){for(let x=x0;x<=x1+.1;x+=(x1-x0)/max(2,round((x1-x0)/40)))line(x,y,x,y-30,K,6),line(x,y,x,y-30,co,3);for(const v of [-30,-15]){line(x0,y+v,x1,y+v,K,6);line(x0,y+v,x1,y+v,co,3)}}
function curtain(x0,x1,o={}){const h=RH*(o.k??1);if(h<4)return;c.save();c.beginPath();c.rect(x0-20,-RH-60,x1-x0+40,RH+70);c.clip();push(0,RH-h);bricks(x0,-RH,x1-x0,RH,'#8d8398','#4d4460',34,19);for(let i=0;i<2;i++){const x=mix(x0,x1,.3+.4*i);box(x-8,-92,16,34,'#2a1420',K,2.6,8);lite(x,-74,26,'#ff9a3a',.5)}box(x0-4,-RH-6,x1-x0+8,14,vert(-RH-6,14,'#dcd4e4','#8a7f98','#5d5270'),K,3);pop();c.restore()}
function curtainTop(x0,x1){merlons(x0,x1,-RH-5,30,['#a89cb4','#5d5270'],24)}
// the steel platform on its pistons
function deckArt(k){if(k<=0)return;const y0=lerpY(k);for(const x of [-520,-330,-130,130,330,540]){const y1=LAV+70;box(x-17,y0+30,34,max(0,y1-y0-30),hor(x-17,34,'#eef2fa','#8fa0bc','#46546e'),K,3.4);box(x-29,mix(y0+40,y1,.45),58,max(0,(y1-y0)*.62),hor(x-29,58,'#f2a04a','#c9622a','#6a2f1e'),K,3.6,4);for(let i=0;i<2;i++)box(x-34,mix(y0+40,y1,.45)+i*46,68,13,'#5d6a86',K,3,3)}
 for(let i=0;i<5;i++){const a=[-520,-330,-130,130,330,540];if(LAV-y0>120){beam2(a[i]+20,y0+40,a[i+1]-20,LAV+30,8,'#7d88a4');beam2(a[i+1]-20,y0+40,a[i]+20,LAV+30,8,'#7d88a4')}}
 box(-586,y0,1250,36,vert(y0,36,'#dfe6f0','#8b98b4','#4d5a78'),K,4.4,5);stripes(-580,y0+12,1238,13);for(let i=0;i<31;i++)dot(-566+i*40,y0+30,3,'#cfd8ea',K,1.4)}
const lerpY=k=>mix(420,4,E(0,1,k))
function structure(o={}){
 const lv=lv0(),w1=L>3?1:L===3?S1(find('gate')):0,w2=L>5?1:L===5?S1(find('pump')):0
 deckArt(DECK);if(L===2&&lv.parts?.wall!==undefined&&T>=lv.parts.wall||L===3&&T<6.35)barrier(L===3?1:E(lv.parts.wall,lv.parts.wall+1,T))
 if(w1>0)curtain(-322,-148,{k:w1});if(w2>0)curtain(148,322,{k:w2})
 for(const t of ['C','B','A']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>0);if(!R.length)continue;pushTower(t);for(const r of R.sort((a,b)=>a[1]-b[1]))roomAt(r);if(t==='A')hut(hutY(),o.hut||{});pop()}}
function barrier(k){ // the first wall: rough basalt blocks and sharpened logs
 push(0,RH*1.1*(1-k));c.save();c.beginPath();c.rect(-520,-260,220,262-RH*1.1*(1-k));c.clip();boulders(-440,-128,84,128,'#8d8494','#5a5166',11);box(-440,-128,84,128,null,K,3.4,4);merlons(-446,-350,-124,34,['#a89cb4','#5d5270'],24);for(let i=0;i<5;i++)poly([-440,-24-i*22,-440,-10-i*22,-494,-34-i*24],'#c98a4e',K,2.8);c.restore();pop()}
function coolStack(x,y,s=1){push(x,y,0,s);c.beginPath();c.moveTo(-52,0);c.quadraticCurveTo(-26,-70,-38,-128);c.lineTo(38,-128);c.quadraticCurveTo(26,-70,52,0);c.closePath();paint(hor(-50,100,'#f2f6fa','#b8c8d8','#6a7f98'),K,4);for(const v of [-24,-108]){const q=v<-60?37:44;box(-q,v-8,2*q,13,'#2f9ae0',K,2.6,2)}c.beginPath();c.ellipse(0,-128,38,8,0,0,TAU);paint('#24324a',K,3);pop();steam(x,y-134*s,60*s,6,.62,300)}
function structureFront(o={}){
 for(const t of ['C','B']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)),w=TW[t].w;if(!R.length)continue;pushTower(t);const y=-topOf(t)*RH
  if(t==='B'&&L>=6)coolStack(62,y-6,L>=10?.96:.74);merlons(-w/2-14,w/2+14,y-5,34,[TINTS[t][0],TINTS[t][1]],27);box(-w/2-20,y-8,w+40,14,vert(y-8,14,'#eee6f0',TINTS[t][0],TINTS[t][1]),K,3,2)
  if(t==='C')flagOf(L>=9?'mx':'mx',-w/2+14,y-34,40,{pole:62,sd:4});else flagOf('se',-w/2+16,y-34,40,{pole:62,sd:2});pop()}
 if(L>3||L===3&&S1(find('gate'))>=1)curtainTop(-318,-152);if(L>5||L===5&&S1(find('pump'))>=1)curtainTop(152,318)
 pushTower('A');hutFront(hutY(),o.hut||{});pop()}
// The great parasol of level 11: k 0 closed .. 1 open
function parasol(k,y){if(k<=0)return;const R=690*E(0,1,k)+20,h=300*E(0,1,k)+60*(1-k),n=12;push(0,y);line(0,170,0,-h-40,K,20);line(0,170,0,-h-40,'#c9a04a',13);line(-3,170,-3,-h-40,'#ffe0a0',3)
 const mer=(X,m=9)=>{const p=[];for(let i=0;i<=m;i++){const f=i/m*PI/2;p.push(X*sin(f),-h*cos(f))}return p},xs=[];for(let i=0;i<=n;i++)xs.push(-R*cos(PI*i/n))
 // the dark inside, the ribs, then the striped cloth
 c.beginPath();c.moveTo(-R,0);c.quadraticCurveTo(0,64,R,0);c.lineTo(R,-6);c.lineTo(-R,-6);c.closePath();paint('#6a1a34',K,4);for(let i=1;i<n;i++)line(0,-24,xs[i]*.98,20*sin(PI*i/n),'#c9a04a',4);lite(0,20,420,'#ffb05a',.25)
 for(let i=0;i<n;i++){const a=mer(xs[i]),b=mer(xs[i+1]);c.beginPath();c.moveTo(a[0],a[1]);for(let q=2;q<a.length;q+=2)c.lineTo(a[q],a[q+1]);const mx=(xs[i]+xs[i+1])/2;c.quadraticCurveTo(mx,-30,xs[i+1],0);for(let q=b.length-2;q>=0;q-=2)c.lineTo(b[q],b[q+1]);c.closePath();paint(vert(-h,h,...(i%2?['#ff8a6a','#e23a48','#9a1f38']:['#fff0b8','#ffd24a','#d98a26'])),K,3.8)}
 for(let i=0;i<=n;i++){dot(xs[i],2,8,gold,K,2.6);if(i<n){const mx=(xs[i]+xs[i+1])/2;line(mx,-14,mx,8,K,3);dot(mx,10,5,'#e23a48',K,2)}}
 for(const f of [.45,.8]){c.beginPath();c.ellipse(0,0,R*sin(f*PI/2),h*cos(f*PI/2)*0+1,0,0,.01);}
 dot(0,-h-8,18,gold,K,3.4);poly([-8,-h-22,8,-h-22,0,-h-58],gold,K,3);pop()}
function innerLadders(){for(const t of ['A','B','C']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)).map(r=>r[1]);if(!R.length)continue;pushTower(t);for(const f of R)ladder(TW[t].ld,-f*RH-6,-(f+1)*RH-10,{w:10});pop()}}
// A ledge for a gun on the outside wall
function ledge(x,y,d,co='#a8703e'){beam2(x-d*46,y+34,x+d*20,y+4,7,co);box(x-46,y,92,9,vert(y,9,'#e0b070','#8a5228'),K,2.6,2)}
function bridge(){} // the walks between the towers run on top of the curtain walls
const bridgeY=(b,x)=>{const u=sat((x-b.x0)/(b.x1-b.x0));return -b.f*RH-7+sagAt(b,u)}
// Hoisting rope and hook for the rooms that arrive
function deliveries(lv){for(const k in lv.build||{}){const r=find(k);if(!r)continue;const t=T-lv.build[k];if(t<0||t>1.9)continue;const s=S1(r),w=TW[r[0]].w,X=TW[r[0]].x,y=-(r[1]+1)*RH;if(r[1]>0&&s<1){const o=slide(r,s);for(const d of [-1,1])line(X+d*w*.45,y+o[1],X,y+o[1]-120,K,5),line(X+d*w*.45,y+o[1],X,y+o[1]-120,'#d9b06a',2.6);line(X,y+o[1]-120,X,y-2200,K,6);line(X,y+o[1]-120,X,y-2200,'#d9b06a',3);dot(X,y+o[1]-120,9,gold,K,3)}
  if(r[1]===0&&s<1)for(let i=0;i<8;i++)puff(X+(rand(i*3+floor(t*9))-.5)*w*1.1,-RH*s-10,40,i,.6);if(s>=1&&t<1.7){const q=t-.9;for(let i=0;i<14;i++){const u=X+(i%2?1:-1)*(w/2+90*rand(i)*(1-exp(-4*q)));puff(u,-r[1]*RH-10-24*rand(i+3)*q,34+60*q,i,.7*(1-q/.8))}sparkle(X,-(r[1]+.5)*RH,q*.7,16,'#ffe08a',3)}}}
function swingLog(x,y,l,a,o={}){push(x,y,a);for(const d of [-1,1]){line(d*10,0,d*62,l-10,K,6);line(d*10,0,d*62,l-10,'#d9b06a',3)}push(0,l,-a*.0);log(-120,0,240,24);for(const u of [-86,0,86])box(u-8,-26,16,52,'#6d7a92',K,2.6,2);poly([-120,-25,-152,0,-120,25],'#8b97b0',K,3);poly([120,-25,152,0,120,25],'#8b97b0',K,3);pop();pop()}
function crane(x,y,d,o={}){const l=o.l??190;box(x-9,y-96,18,96,'#6d7a92',K,3);beam2(x,y-90,x+d*l,y-90,12,'#ffb52e');beam2(x,y-20,x+d*l*.55,y-86,6,'#e08a1e');dot(x+d*l,y-86,11,'#8b97b0',K,3);if(o.rope){line(x+d*l,y-76,x+d*l,y-76+o.rope,K,5);line(x+d*l,y-76,x+d*l,y-76+o.rope,'#e8d8a8',2.6)}}
function basket(x,y,crew=[],o={}){push(x,y,o.a??.05*sin(T*2+x*.01),1);c.translate(0,-98);c.scale(1.25,1.25);c.translate(0,98);for(const d of [-1,1])line(d*46,-28,0,-96,K,5),line(d*46,-28,0,-96,'#e8d8a8',2.6);dot(0,-98,9,'#8b97b0',K,2.6);crew.forEach((n,i)=>ball(n,(i-(crew.length-1)/2)*(crew.length>3?24:33),-17-3*abs(sin(T*7+i*2)),20,i%2?-1:1,{mood:o.mood??1}));blob([-52,-30,-46,2,46,2,52,-30],vert(-30,32,'#e0a868','#8a5228'),K,3.4,.2);for(let i=0;i<8;i++)line(-44+i*12,-28,-41+i*11.6,0,'#5a331877',2.4);line(-52,-30,52,-30,K,8);line(-52,-30,52,-30,'#e0b070',4.4);pop()}
function antenna(x,y,h,on=1){beam2(x,y,x,y-h,6,'#cfd8ea');for(let i=1;i<5;i++)line(x-16+i*2,y-h*i/5,x+16-i*2,y-h*i/5,K,5),line(x-16+i*2,y-h*i/5,x+16-i*2,y-h*i/5,'#cfd8ea',2.4);const b=on&&sin(T*6)>0;dot(x,y-h,6,b?'#ff4a3a':'#8a2a2a',K,2);if(b)lite(x,y-h,46,'#ff4a3a',.8)}
function dish(x,y,s,a){push(x,y,a,s);line(0,0,0,30,K,10);line(0,0,0,30,'#cfd8ea',6);c.beginPath();c.ellipse(0,-6,13,38,-.7,0,TAU);paint(grad(-30,-40,50,70,'#ffffff','#a9b6cc'),K,3.4);line(2,-8,30,-30,K,5);dot(30,-30,6,'#ff5a4a',K,2);pop()}
function chimney(x,y,h){box(x-13,y-h,26,h,hor(x-13,26,'#c98a5e','#7a4a3a'),K,3);box(x-17,y-h-8,34,11,'#5d6a86',K,2.6,2);for(let i=0;i<6;i++){const e=(T*.4+i/6)%1;puff(x+60*e*wind*2+8*sin(e*7+i),y-h-16-110*e,18+46*e,i,.42*(1-e))}}
function searchlight(x,y,a,on=1,len=1500,s=1,n){push(x,y);const im=I.light,h=104*s,w=h*im.width/im.height;push(0,0,0,a>PI/2||a<-PI/2?-1:1,1);c.drawImage(im,-w*.5,-h,w,h);pop();if(on>.02){push(0,-h*.72,a);adding(()=>{alpha(.42*on);poly([10,-20*s,len,-len*.2,len,len*.2,10,20*s],grad(10,0,len,0,'#fff6cc','#ffeeb088','#ffeeb000'))});lite(16,0,70*s,'#fff6cc',on);pop()}pop()}
function truck(x,y,o={}){ // small blue truck, facing right
 push(x,y+abs(sin((o.dist??0)*.05))*-2,o.tilt??0,(o.d??1)*(o.s??1),o.s??1);const a=(o.dist??0)/18;blob([24,-24,24,-84,40,-92,78,-92,96,-62,118,-56,120,-24],grad(20,-92,90,60,o.c0??'#5aa0f0',o.c1??'#2a5cc0'),K,4,.25);blob([44,-82,74,-82,88,-60,44,-60],'#c9f0ff',K,2.6,.15);box(-104,-36,132,14,'#4a4358',K,3.4,3);if(o.load)o.load();for(const u of [-70,-24,84]){dot(u,-18,18,'#2c2744',K,3.4);dot(u,-18,8,'#cfd8ea',K,2);line(u,-18,u+7*cos(a),-18+7*sin(a),K,2.4)}dot(117,-46,6,'#fff6c4',K,2.4);if(o.n)ball(o.n,60,-54,14,1,{mood:o.mood??2});pop()}
function balloon(x,y,s,col,o={}){push(x,y+6*sin(T*1.3+x*.01),.03*sin(T),s);const r=112;for(const d of [-1,1])line(d*34,-26,d*68,-178,K,4),line(d*34,-26,d*68,-178,'#e8d8a8',2);c.beginPath();c.moveTo(-34,-160);c.bezierCurveTo(-150,-240,-120,-400,0,-400);c.bezierCurveTo(120,-400,150,-240,34,-160);c.closePath();paint(col[0],K,5);c.save();c.clip();for(let i=-2;i<3;i++)if(i%2===0){c.beginPath();c.ellipse(i*46,-280,22,150,0,0,TAU);paint(col[1],null)}lite(-40,-340,90,'#ffffff',.35);c.restore();box(-38,-166,76,12,col[2]??gold,K,3,3);flame(0,-128,22,34);if(o.crew)o.crew.forEach((n,i)=>ball(n,(i-(o.crew.length-1)/2)*32,-10,16,i%2?-1:1,{mood:3}));box(-46,-34,92,38,'#c98a4e',K,3.6,6);for(let i=0;i<7;i++)line(-38+i*13,-32,-38+i*13,2,'#5a331866',2.4);line(-48,-34,48,-34,K,8);line(-48,-34,48,-34,'#e0b070',4.6);pop()}
function canopy(x,y,co=['#ff8a3a','#ffffff'],s=1){push(x,y,.08*sin(T*2.4+x*.01),s);for(const u of [-58,-22,22,58])line(u,-128,0,-30,K,2.6);c.beginPath();c.moveTo(-72,-126);c.bezierCurveTo(-64,-206,64,-206,72,-126);c.quadraticCurveTo(54,-138,36,-126);c.quadraticCurveTo(18,-138,0,-126);c.quadraticCurveTo(-18,-138,-36,-126);c.quadraticCurveTo(-54,-138,-72,-126);c.closePath();paint(co[0],K,3.6);c.save();c.clip();poly([-36,-120,-26,-190,0,-196,0,-120],co[1]);poly([36,-120,44,-190,80,-150,72,-120],co[1]);lite(-30,-176,50,'#ffffff',.4);c.restore();pop()}
// ===================== The five magma relics. Drawn for Núi lửa only: black glass rock, sharp crater shapes, amber light =====================
// Stage props, not machines: a guardian beast (gb), a light crystal nest (mg), a stone gate (us), a magma orb in a claw (ar), a totem (tesla).
// Local frame: x to the front, y up is negative, origin on the floor. Each returns where its light leaves, in that frame.
const RELIC=(()=>{ // its own scope, so no name here can touch another drawing
const EMB=['#fff6b8','#ffcf3f','#ff8a1e','#d9401a'],RIM='#ff9a2e'
const obs=(x,y,w,h)=>grad(x,y,w,h,'#6b6078','#37303f','#17121f')
function rock(p,g,w=3){poly(p,null,RIM,w+2.6);poly(p,g,K,w)} // an ember edge keeps black rock readable against the night
function facet(p,col){poly(p,col)}
function crack(p,w=3,a=1){pathL(p,'#ff6a14',w+2);pathL(p,a>.6?'#ffe27a':'#ffb03a',w)}
function shard(x,y,a,l,w,q=1){push(x,y,a);poly([-w*.5,0,-w*.62,-l*.62,0,-l,w*.62,-l*.62,w*.5,0],null,K,5);poly([-w*.5,0,-w*.62,-l*.62,0,-l,w*.62,-l*.62,w*.5,0],grad(0,-l,0,l,q>.5?'#fffbd8':'#ffe89a','#ffc02e','#e8641a'));poly([0,0,0,-l,w*.62,-l*.62,w*.5,0],'#c9481455');line(-w*.28,-l*.14,-w*.3,-l*.6,'#ffffffbb',w*.13);pop()}
function claws(x,y,n,w){for(let i=0;i<n;i++)poly([x+i*w,y-7,x+i*w+w*.55,y+1,x+i*w+w,y-7],'#ffcf6a',K,1.8)}
function beast(a,kick,hot){
 lite(6,-46,86,'#ff8a1e',.28+.4*hot)
 for(const [m,f] of [[14,K],[8,'#2c2536']]){c.beginPath();c.moveTo(-24,-16);c.bezierCurveTo(-56,-18,-58,-48,-40,-58);paint(null,f,m)}shard(-40,-54,-.35+.08*sin(T*2.2),26,14)
 rock([-44,0,-36,-13,-20,-9,-4,-15,16,-9,34,-13,44,0],obs(-40,-14,80,16))
 for(const [x,y,b,l] of [[-31,-42,-1.15,22],[-22,-56,-.75,26],[-6,-66,-.45,24]])shard(x,y,b,l,12)
 rock([-34,-11,-39,-32,-27,-53,-6,-68,14,-64,24,-44,20,-11],obs(-36,-66,60,60))
 facet([-39,-32,-27,-53,-6,-68,-12,-44,-26,-30],'#8a7d9955');facet([-30,-12,-26,-30,-12,-26,-6,-12],'#8a7d9933')
 crack([-22,-18,-17,-28,-24,-36,-14,-46],2.6,.5+hot);crack([2,-24,7,-34,1,-42],2.6,.5+hot)
 rock([7,-11,8,-40,24,-42,27,-11],obs(8,-42,22,34),2.6);claws(5,-8,4,6);claws(-34,-8,3,6)
 push(8,-62,clamp(a,-.75,.6)-.06-kick*.12)
 for(let i=0;i<6;i++){const b=-2.75+i*.43;shard(cos(b)*9-5,sin(b)*7-3,b+PI/2,i%2?27:33,12)}
 poly([8,6,30,9+7*hot,26,17+8*hot,4,17],null,RIM,5);poly([8,6,30,9+7*hot,26,17+8*hot,4,17],'#2a2333',K,2.8)
 poly([10,0,33,1,29,10+7*hot,9,10],EMB[hot>.5?0:1]);lite(28,5,22+26*hot,'#ffb03a',.6)
 rock([-16,10,-20,-7,-8,-19,9,-20,34,-9,40,-1,33,4,14,3,6,12,-6,18],obs(-18,-20,52,36))
 facet([-8,-19,9,-20,34,-9,12,-9],'#9a8cab66')
 for(const x of [17,24,31])poly([x-3,3,x,9,x+3,3],'#fff3c8',K,1.4);poly([20,10+7*hot,23,5+7*hot,26,10+7*hot],'#fff3c8',K,1.4)
 poly([3,-9,17,-12,14,-4,5,-4],EMB[1],K,2);lite(11,-8,16,'#ffd24a',.8);poly([9,-10.5,12,-10.8,11,-5,9,-5],K)
 rock([-5,-16,-3,-34,8,-44,6,-28,7,-18],obs(-5,-44,14,30),2.4);dot(36,-3,1.8,K);pop()
 const b=clamp(a,-.75,.6)-.06;return[8+36*cos(b)-5*sin(b),-62+36*sin(b)+5*cos(b)]}
function lightNest(a,kick,hot){
 lite(12,-34,82,'#ffc02e',.32+.45*hot);const l0=.32+a*.35
 for(const [b,l,w,x] of [[-1.05,44,13,-14],[1.12,46,14,14],[-.68,56,15,-9],[.8,60,17,10],[-.3,64,17,-4],[.12,60,15,2],[.46,72,20,6]]){const p=.5+.5*sin(T*5+b*4);shard(x,-8,b*.86+l0,l*(1-.06*kick)+3*p*(1-kick),w,p)}
 const g=obs(-48,-38,96,40);rock([-47,0,-56,-21,-43,-17,-37,-37,-25,-19,-13,-31,-3,-15,9,-30,20,-17,33,-35,39,-16,54,-20,47,0],g)
 facet([-37,-37,-25,-19,-29,0,-44,0,-43,-17],'#9a8cab44');facet([33,-35,39,-16,34,0,18,0,20,-17],'#9a8cab33');facet([-13,-31,-3,-15,-7,0,-20,0,-22,-20],'#9a8cab22')
 crack([-33,-4,-29,-13,-34,-22],2.4,hot);crack([-3,-3,1,-9,8,-19],2.4,hot);crack([31,-4,28,-14,33,-24],2.4,hot)
 const b=.46*.86+l0,l=72;return[6+l*sin(b),-8-l*cos(b)]}
function stoneGate(a,kick,hot){
 const X=2,Y=-52,r=31;lite(X,Y,96,'#ff8a1e',.34+.3*hot)
 rock([-46,0,-40,-15,-26,-23,-13,-14,17,-14,30,-23,44,-15,50,0],obs(-44,-22,92,24))
 dot(X,Y,r+3,grad(X-r,Y-r,2*r,2*r,'#ff9a2a','#e8521a','#8a1f14'),K,3)
 push(X,Y,T*1.1);for(let k=0;k<3;k++){push(0,0,k*TAU/3);const p=[];for(let i=0;i<=9;i++){const u=i/9,b=u*2.7;p.push(cos(b)*r*(1-u*.92),sin(b)*r*(1-u*.92))}pathL(p,'#ffb52e',9);pathL(p,'#fff0a0',4);pop()}pop()
 dot(X,Y,8+3*hot,'#fffbdc');lite(X,Y,30+30*kick,'#ffe07a',.5)
 for(let i=0;i<9;i++){const b=PI/2+(i+.5)*TAU/9,o=i===4?30:i===0||i===8?1:i%2?16:21;push(X,Y,b+PI/2);const k=kick*3
  rock([-12,-r+2-k,-14,-r-11-k,-6,-r-13-k,0,-r-13-o-k,6,-r-13-k,14,-r-11-k,12,-r+2-k],obs(-12,-r-32,24,32),2.6);facet([-6,-r-13-k,0,-r-13-o-k,0,-r-10-k],'#9a8cab66')
  poly([0,-r-10-k,4,-r-5-k,0,-r-k,-4,-r-5-k],EMB[hot>.4?0:1]);pop()}
 return[X+10,Y-6]}
function magmaOrb(a,kick,hot){
 const X=4,Y=-56+3*sin(T*2.6),r=25*(1-.28*kick);lite(X,Y,88,'#ff7a1e',.42+.35*hot)
 rock([-14,-24,-34,-34,-44,-62,-34,-88,-31,-62,-19,-44,-6,-33],obs(-44,-88,40,64))
 const moon=back=>{for(let i=0;i<6;i++){const b=T*1.5+i*TAU/6,z=sin(b);if((z<0)!==back)continue;push(X+cos(b)*39,Y+z*11-cos(b)*7,b*2,1+.18*z);rock([-6,2,-3,-6,5,-5,7,3,0,7],obs(-6,-6,12,12),2);pop()}}
 moon(true);dot(X,Y,r+2.6,RIM);dot(X,Y,r,grad(X-r*.6,Y-r,r*1.2,2*r,'#fffbd0','#ffc62e','#ff7a1a','#c02c14'),K,3.2)
 push(X,Y,.1*sin(T*1.3),r/25);wire(-20,-2,18,-9,-9,'#fff3b0',4);wire(-22,8,21,4,9,'#ffe27a',3.4);poly([-23,-9,-15,-20,-6,-24,-9,-15,-1,-11,-12,-6],obs(-23,-24,20,18),K,1.6);poly([24,3,14,1,10,9,16,13,12,21,20,15],obs(8,1,16,20),K,1.6);poly([-13,21,-6,12,3,17,5,24,-4,25],obs(-13,12,18,13),K,1.6);pop()
 lite(X-7,Y-9,26,'#fff6c0',.55);moon(false)
 rock([-32,0,-24,-12,-12,-17,-9,-34,8,-28,14,-17,28,-12,38,0],obs(-30,-34,64,34))
 rock([10,-22,26,-30,40,-48,42,-74,50,-50,44,-30,26,-16],obs(12,-74,38,58),2.8)
 facet([26,-30,40,-48,42,-74,44,-46,32,-26],'#9a8cab55');facet([-34,-34,-44,-62,-34,-88,-36,-60],'#9a8cab66')
 crack([-3,-5,1,-13,-3,-24],2.6,hot);claws(-28,-2,2,8);claws(16,-2,2,8);return[X+r*cos(a),Y+r*sin(a)]}
function totem(x,y,s=1,on=1){
 push(x,y,0,s);const up=-136+3*sin(T*2),p=on*(.75+.25*sin(T*6));lite(0,-60,92,'#ff8a1e',.28*on)
 rock([-44,0,-38,-17,-24,-26,24,-26,38,-17,44,0],obs(-42,-26,84,28));claws(-34,-2,3,9);claws(8,-2,3,9)
 rock([-25,-24,-33,-46,-27,-62,27,-62,33,-46,25,-24],obs(-30,-62,60,40));poly([-19,-48,-11,-38,-5,-46,0,-36,5,-46,11,-38,19,-48,12,-30,-12,-30],on?EMB[1]:'#5a4a52',K,2.4)
 rock([-46,-70,-24,-66,-29,-92,-20,-99,20,-99,29,-92,24,-66,46,-70,30,-58,-30,-58],obs(-32,-99,64,40))
 facet([-29,-92,-20,-99,20,-99,29,-92,8,-86,-8,-86],'#9a8cab55');for(const d of [-1,1]){poly([d*5,-74,d*21,-82,d*19,-70,d*8,-67],on?EMB[0]:'#5a4a52',K,2.4);if(on)lite(d*14,-74,20,'#ffcf3f',.75)}poly([0,-84,5,-68,-5,-68],'#4b4256',K,2)
 for(const [u,h,w] of [[-21,24,11],[21,24,11],[-10,17,9],[10,17,9]])rock([u-w*.6,-97,u+(u<0?-5:5),-97-h,u+w*.6,-97],obs(u-6,-97-h,12,h),2.4)
 if(on)for(let i=0;i<8;i++){push(0,up,T*.9+i*TAU/8);poly([-3,-22,0,-31-5*(i%2),3,-22],'#ffd24a',K,1.6);pop()}
 lite(0,up,64,'#ffc02e',.75*p);poly([0,up-19,13,up,0,up+19,-13,up],on?grad(-12,up-18,24,36,'#fffbd8','#ffc02e','#e8641a'):'#6a5a5e',K,3);poly([0,up-19,13,up,0,up+4],on?'#ffffff77':'#ffffff22')
 pop()}
// their light: cartoon embers, one look per relic
function ember(k,s,mx,my,u,an){
 const at=e=>[mix(mx,s.x,e),mix(my,s.y,e)]
 if(k==='mg')for(let i=0;i<3;i++){const e=u-i*.24;if(e<0)continue;const [X,Y]=at(e);push(X,Y+(i-1)*4,an);lite(-8,0,34,'#ffc02e',.7,12);poly([-34,0,-4,-5,16,0,-4,5],'#ffcf3f',K,1.8);poly([-14,0,-2,-2.4,12,0,-2,2.4],'#fffbe0');pop()}
 else if(k==='gb')for(let i=0;i<2;i++){const e=u-i*.3;if(e<0)continue;for(let j=5;j>=0;j--){const [X,Y]=at(max(0,e-j*.07));dot(X+3*sin(j*2+s.t*9),Y+3*cos(j*3),11-1.6*j,j?j<3?'#ff8a1e':'#d9401a':'#ffe27a',j?null:K,2.4)}const [X,Y]=at(e);lite(X,Y,52,'#ff8a1e',.8)}
 else if(k==='ar')for(let j=4;j>=0;j--){const [X,Y]=at(max(0,u-j*.05));if(j)dot(X,Y,9-1.6*j,'#ff8a1e');else{lite(X,Y,56,'#ff7a1e',.8);push(X,Y,u*14);dot(0,0,13,'#ffcf3f',K,2.6);poly([-11,-5,-5,-11,1,-6,-2,1,-8,2],'#2c2536');poly([4,4,11,2,9,9,3,11],'#2c2536');pop()}}
 else{const P=e=>{const [X,Y]=at(e);return[X,Y-360*e*(1-e)]},[X,Y]=P(u);for(let i=1;i<10;i++){const [a,b]=P(max(0,u-i*.016));dot(a+4*sin(i*2.4),b+4*cos(i*1.7),8-.7*i,i<4?'#ffcf3f':i<7?'#ff8a1e':'#a8341a')}lite(X,Y,60,'#ff9a2e',.85);push(X,Y,T*9);for(let i=0;i<6;i++){push(0,0,i*TAU/6);poly([-5,-9,0,-20,5,-9],'#ffb02e',K,1.8);pop()}dot(0,0,11,'#fff0a0',K,2.4);pop()}}
function glint(x,y,q,r){if(q<0||q>.35)return;const e=q/.35;lite(x,y,46*r,'#ffd24a',1-e);for(let i=0;i<7;i++){const a=i*TAU/7+x,d=(9+24*(1-exp(-7*q)))*r;push(x+cos(a)*d,y+sin(a)*d,a);poly([-7*(1-e),0,0,-3*(1-e),9*(1-e),0,0,3*(1-e)],i%2?'#fff0a0':'#ffa52e');pop()}}
return{gb:beast,mg:lightNest,us:stoneGate,ar:magmaOrb,totem,ember,glint}})()
// ===================== Weapons. Origin: floor under the mount; returns the muzzle =====================
function gun(k,x,y,d,a,q,n,o={}){ // k kind, d side, a aim (up is negative), q seconds since the last shot
 const kick=q>=0&&q<.6?exp(-9*q):0,s=(o.s??1)
 const who=()=>{if(n)ball(n,x-d*46-d*kick*2,y,20,d,{mood:o.mood??2,tilt:-.07*kick*d,gear:o.gear})}
 const relic=RELIC[k];if(relic){const X=x+d*(k==='us'?12:9),z=s*(k==='us'?.88:k==='gb'?.95:1);push(X,y,0,d*z,z);const m=relic(a,kick,q>=0&&q<1?exp(-5*q):0);pop();who();return[X+d*z*m[0],y+z*m[1]]} // the keeper stands in front, never hidden
 who()
 const G=GEM[k];if(!G)return[x,y-40]
 const z=.34*s,gi=I['g_'+k],bi=I['b_'+k],py=y-(G.bot-G.pv[1])*z,A0=atan2(G.mz[1]-G.lug[1],G.mz[0]-G.lug[0]),ang=a+.22
 push(x,py,0,d*z,z);push(-kick*14,0,ang);c.drawImage(gi,-G.lug[0],-G.lug[1]);pop();c.drawImage(bi,-G.pv[0],-G.pv[1]);pop()
 const mx=G.mz[0]-G.lug[0]-kick*14,my=G.mz[1]-G.lug[1];return[x+d*z*(mx*cos(ang)-my*sin(ang)),py+z*(mx*sin(ang)+my*cos(ang))]}
// ===================== The skeleton every boss shares =====================
// Rules that keep joints whole, whatever the story asks for:
//  1. the hand is on its target: bones stretch or foreshorten a little, the wrist never lets go. Only a target almost inside the
//     shoulder is held off at 30% of the reach (draw the hand at e[2],e[3]); feet stay planted with {leg:1}
//  2. an elbow never folds shut and never locks: its inner angle stays between about 68 and 165 degrees
//  3. the elbow follows a pole (a direction it likes to point at), so it can't jump to the other side between two frames
//  4. one limb = one skin: a single outline from shoulder to wrist, no seam and no disc at the elbow
//  5. hands turn with the forearm (limb().a is its angle)
let rigLog=null
function joint(x,y,u,v,l1,l2,pole,leg){
 const g=[u,v],near=.3*(l1+l2);let dx=u-x,dy=v-y,d=max(1,hypot(dx,dy));if(!leg&&d<near){const q=near*(.86+.14*(d/near)**2)/d;dx*=q;dy*=q;u=x+dx;v=y+dy;d*=q}
 const r=d/(l1+l2),k=r>.991?r/.991:r<.56?max(.5,r/.56):1,A=l1*k,B=l2*k,q=(A*A+d*d-B*B)/(2*d),h=Math.sqrt(max(0,A*A-q*q)),nx=-dy/d,ny=dx/d
 let b=pole;if(Array.isArray(pole)){const m=hypot(...pole)||1,o=(nx*pole[0]+ny*pole[1])/m;b=o/Math.sqrt(o*o+.1)}
 const e=[x+dx/d*q+nx*h*b,y+dy/d*q+ny*h*b,u,v];e.a=atan2(v-e[1],u-e[0]);e.k=k;rigLog?.push({s:[x,y],e:[e[0],e[1]],h:[u,v],g,k,b,l:l1+l2});return e}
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

// ===================== The bosses of the mountain =====================
const shade=(x,y,r,...co)=>radial(x,y,r,...co)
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
 for(const [i,q] of [[4,0],[11,1.6]]){const [x,y]=Q[i],w=(o.air?.9:.4)*sin(T*7+q);for(const d of [-1,1])limb(x+d*10,y+20,x+d*56+20*w,y+78+18*w*d,44,44,[d,-.4],[18,14,10],C,{ink:4}),poly([x+d*56+20*w-18,y+88+18*w*d,x+d*56+20*w,y+70+18*w*d,x+d*56+20*w+18,y+88+18*w*d],C[0],K,3)}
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
 for(const [f,h,b] of [[fL,-46,1],[fR,46,-1]]){const p=P(h,H2-10),e=limb(...p,f[0],f[1]-20*k,72*k,72*k,[-b,-.2],[30*k,26*k,24*k],C,{leg:1});rock(e[0],e[1],30*k,1,C,h+90,gl*.7);rock(f[0],f[1]-20*k,32*k,h,C,h+60,0)}
 // a solid stone arm: skin first, then plates that sit on it
 const arm=(h,sd,d)=>{const s=P(d*W2*.95,-H2*.52),l=(fat?100:132)*k,w=fat?[36,32,27]:[30,27,23],e=limb(...s,...h,l,l,o.pole?.[d<0?0:1]??[d,-.3],w.map(v=>v*k),C,{muscle:.04,crease:0});if(gl>.05)for(const [a,b] of [[.2,.4],[.6,.82]]){const q=along(e,4,a,b).flatMap((p,i)=>[p[0]+(i%2?6:-6)*k,p[1]+(i%2?-5:5)*k]);curve(q,'#ff5a14',9*k*gl);curve(q,'#ffd24a',3.6*k*gl)}
  const [m1,m2]=along(e,2,.27,.76);rock(m1[0],m1[1]-w[0]*.35*k,20*k,.8,C,sd+3,0);rock(m2[0],m2[1]-w[1]*.35*k,18*k,1.9,C,sd+6,0);rock(e[0],e[1],(fat?36:31)*k,1.2,C,sd+9,gl*.8);rock(...s,(fat?46:39)*k,.4,C,sd,gl);rock(e[2],e[3],(fat?46:39)*k,e.a,C,sd+17,gl*.8)}
 arm(hR,31,1);push(x,y,la,k);rock(0,0,1,0,C);if(fat){rock(0,0,124,.2,C,3,gl);for(let i=0;i<5;i++)rock(-80+i*40,-70+14*abs(i-2),30,i,C,i+50,0)}else{rock(0,54,72,.3,C,5,0);rock(0,-26,80,.1,C,8,gl);for(let i=0;i<4;i++)rock(-54+i*36,-92,26,i,C,i+70,0)}
 push(0,-(fat?118:134)+3*sin(T*2),(o.tilt??0));rock(0,0,fat?50:44,0,C,21,0);poly([-44,-16,44,-16,40,-34,-40,-34],C[1],K,4);if(gl>.05){eyeGlow(-17,-4,10,'#ffb52e');eyeGlow(17,-4,10,'#ffb52e')}else for(const d of [-17,17])dot(d,-4,9,'#1a1626');const m=(o.mouth??.3)*24;poly([-26,16,26,16,20,20+m,-20,20+m],gl>.05?'#ff7a1e':'#1a1626',K,3.6);for(let i=0;i<4;i++)box(-22+i*12,14,8,8,C[0],K,2,1);for(const d of [-1,1])poly([d*30,-32,d*52,-62,d*44,-24],C[0],K,3.4);if(o.star)for(let i=0;i<4;i++){const a=T*5+i*PI/2;star(56*cos(a),-52+14*sin(a),11,a)}pop();pop();arm(hL,11,-1)
}
// 4 · THE LAVA KING, standing in the lake. (x,y) = middle of the chest; stone 0..1 creeps up from the lake
function lavaKing(x,y,o={}){
 const s0=o.s??1;if(s0!==1){const q=h=>h&&[(h[0]-x)/s0,(h[1]-y)/s0];push(x,y,0,s0);lavaKing(0,0,{...o,s:1,lav:(LAV-y)/s0,hL:q(o.hL),hR:q(o.hR)});pop();return}
 const paintKing=(st)=>{const C=st?STONE:['#ffb03a','#e8461a','#6a1418'],M=st?['#c4c6d2','#8a8da0','#4d5064']:['#fff0a0','#ff9a1e','#c9300e'],br=st?0:4*sin(T*2.1),la=o.lean??0,P=(u,v)=>[x+u*cos(la)-v*sin(la),y+u*sin(la)+v*cos(la)],hL=o.hL??[x-330,y+120],hR=o.hR??[x+330,y+120]
  const arm=(h,d)=>{const s=P(d*170,-70),e=limb(...s,...h,o.l1??212,o.l2??212,(d<0?o.pL:o.pR)??[d,-.3],[58,47,34],C,{ink:6}),g=[e[2],e[3]],a=e.a;if(!st)for(let i=0;i<6;i++){const q=i/5,X=mix(s[0],e[0],q),Y=mix(s[1],e[1],q),z=(T*.8+i*.3)%1;dot(X,Y+44+90*z*z,9*(1-z),'#ff9a2e','#b0300e',2)}rock(...s,68,.5*d,['#6a4a58','#40283a','#1f1424'].map((q,i)=>st?STONE[i]:q),d*5+9,st?0:1);rock(e[0],e[1],50,1.1*d,['#6a4a58','#40283a','#1f1424'].map((q,i)=>st?STONE[i]:q),d*7+14,st?0:1);push(...g,a);for(let i=0;i<4;i++){const f=(i-1.5)*.34,cu=(o.fist??.25);curve([18,(i-1.5)*17,58,(i-1.5)*26,58+46*(1-cu)-20*cu,(i-1.5)*30+34*cu],K,28);curve([18,(i-1.5)*17,58,(i-1.5)*26,58+46*(1-cu)-20*cu,(i-1.5)*30+34*cu],C[1],19)}rock(8,0,46,0,C,33,st?0:.8);pop();return g}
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
// ===================== The story =====================
const LV=[],JOIN={id:1,jp:2,ph:2,it:3,mx:3,us:4,tr:4,se:5,ca:5,gb:6,de:6,fr:7,au:7,br:8,co:8,kr:9,in:9,ng:10,eg:10,th:11,vn:11,za:12,sa:12,pl:13,ar:13}
const JOBS=[['hearth',70,'pot'],['hearth',230,'tea'],['forge',190,'hammer'],['forge',90,'shovel'],['armory',76,'wrench'],['armory',200,'crate'],['lab',90,'scope'],['lab',236,'wrench'],['core',70,'wrench'],['core',236,'crank'],['gate',60,'crate'],['gate',160,'barrel'],['clinic',60,'tray'],['clinic',150,'bucket'],['canteen',110,'pot'],['canteen',160,'tray'],['pump',54,'crank'],['pump',150,'wrench'],['ice',80,'ice'],['ice',150,'shovel'],['fan',60,'wrench'],['fan',180,'bucket'],['tank',60,'bucket'],['tank',200,'wrench']]
const HOME={it:['forge'],mx:['gate'],us:['armory'],tr:['armory'],se:['ice'],ca:['pump'],gb:['lab'],de:['fan'],fr:['clinic'],au:['clinic'],ng:['core'],eg:['core'],co:['canteen'],kr:['lab'],in:['canteen'],jp:['hearth'],ph:['gate']}
// ---------- Props ----------
const ropeTo=(x,y,u,v,s=0,w=5)=>{wire(x,y,u,v,s,K,w+3);wire(x,y,u,v,s,'#d9b06a',w-1)}
const chips=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??1.4;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=-PI*(.05+.9*rand(i*3+t0)),v=(o.v??320)*(.5+.8*rand(i*7+t0));push(x+(o.w??30)*(rand(i)-.5)*2+cos(a)*v*q,y+sin(a)*v*q+480*q*q,q*(7+6*rand(i))*(i%2?1:-1));alpha(1-E(D*.65,D,q));const s=.7+.8*rand(i*5);if(o.stone)poly([-13*s,-8*s,5*s,-13*s,14*s,2*s,-2*s,12*s],co[i%co.length],K,2.4);else box(-18*s,-5*s,36*s,10*s,co[i%co.length],K,2.2,2);pop()}}
const eyesIn=(x,y,s=1,col='#ffb01e',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
const lampRow=(a=1)=>[[-20,realY(HY)-40,190,.9*a],...PLAN.filter(r=>alive(r)&&S1(r)>=1).map(r=>[TW[r[0]].x,-(r[1]+.5)*RH,150,.85*a])]
const fireworks=(x,y,q,co,r=170)=>{if(q<0||q>1.7)return;const e=1-exp(-3.4*q);lite(x,y,r*2.2*(1-q/1.7),co,.5);for(let i=0;i<30;i++){const a=i*TAU/30,z=r*(i%2?1:.66)*e;for(let j=0;j<3;j++){const w=z*(1-j*.09);dot(x+cos(a)*w,y+sin(a)*w+60*q*q,(5-j*1.4)*(1-q/1.7),i%2?co:'#fff')}}}
function cart(x,d,o={}){push(x,o.y??6,o.tilt??0,d,1);for(const u of [-34,34]){dot(u,-15,17,'#7a4e2c',K,3.4);dot(u,-15,5,'#d9b06a',K,2);const a=(o.dist??x)/16;line(u,-15,u+13*cos(a),-15+13*sin(a),K,3)}box(-58,-44,116,18,'#a8703e',K,3.4,3);o.load?.();pop()}
function mule(x,y,d,n,o={}){const q=(o.dist??T*70)*.16;push(x,y-6*abs(sin(q*.5)),.03*sin(q),d,1);const leg=(u,p)=>{const a=.6*sin(q+p);for(const [k,w] of [[K,12],['#7a6a60',7]]){line(u,-42,u+22*sin(a),-20,k,w);line(u+22*sin(a),-20,u+26*sin(a)+6*cos(q+p),0,k,w-1)}};leg(-32,0);leg(32,2);blob([-52,-44,-48,-72,-6,-70,34,-76,56,-108,72,-118,102,-96,96,-84,74,-88,62,-58,46,-38,0,-34],grad(-50,-110,100,80,'#a89890','#6f6058'),K,4,.4);for(const u of [58,70])blob([u-5,-112,u-3,-146,u+6,-148,u+8,-114],'#a89890',K,3);dot(80,-102,3.4,K);leg(-20,3.2);leg(42,5.1);if(n)ball(n,-4,-70,20,1,{mood:3});pop()}
const ventBlast=(t0,x,h=360)=>{const q=T-t0;if(q<0||q>1.8)return;const k=sin(sat(q/1.8)*PI);lite(x,LAV-h*k*.5,220*k,'#ff8a2a',.9);for(let i=0;i<30;i++){const e=(T*2.4+i/30)%1;dot(x+(rand(i*3)-.5)*70*e,LAV-h*k*1.5*(e-e*e*.55),(15-9*e)*k,i%3?'#ff8a1e':'#ffd24a','#a82a0a',2)}}
const BASALT=['#8a7f98','#5a5070','#2f2844']
// ---------- 0 · Opening ----------
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'king',cam:[[0,0,0,1]],hook:[
 [9,27,2,{cam:q=>[keyed(LV[9].cam,27+q,1)-110+50*q,keyed(LV[9].cam,27+q,2)+40,keyed(LV[9].cam,27+q,3)*1.45],badge:['DO NOT STOP HOPPING!',960,130,.1]}],
 [13,22.6,2,{badge:['LAVA PIRATES?!',960,130,.1]}],
 [1,31,2.05,{sil:'#ffd76a',horde:1,cam:q=>[0,-120,1.45+.05*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,36,2,{sil:'#3fefff',cam:q=>[60,-420,.8+.02*q],title:'LEVEL 10 ?',ask:[960,640]}],
 [14,8,2.3,{sil:'#ff9a2e',cam:q=>[60,-470,.74-.02*q],title:'LEVEL 14 ?',ask:[960,640]}],
 [15,6,1.95,{sil:'#201018',cam:q=>[60,-380,.8],title:'LEVEL MAX ?',eyes:(q,op)=>{for(const d of [-1,1])hookEye(960+d*(215+10*q),470,104+10*q,op,['#ffffff','#ffcf4a','#e8481a'],d*-.24)}}]],
 sfx:[[0,'roar'],[.9,'whoosh'],[2,'thud'],[2.2,'horn'],[4,'thud'],[4.3,'drumfist'],[6.05,'thud'],[6.35,'drumfist'],[8.05,'thud'],[8.35,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'HOT KITCHEN',L:1,dur:36,pal:'dusk',news:['id'],
 cam:[[0,-10,-142,2.05],[4.8,0,-150,2.05],[7.6,-430,-162,1.35],[10.4,-170,-182,1.55],[18.6,-190,-192,1.45],[20.4,300,-190,0.95],[23.4,240,-190,0.95],[25.6,-90,-182,1.5],[30,-20,-242,1.3],[36,-60,-260,0.92]],
 lava:t=>330-14*E(20.6,24,t),erupt:t=>.3+.9*E(19.6,20.4,t)*(1-E(23,25,t))+.2*E(31,33,t),
 crew:{id:[[-3,'hearth',98,'pot',3],[5.2,'hut',-70,'scope'],[9.8,'hut',-122,0,2],[25.7,'hut',-30,0,1],[27.6,'hut',20,'drum',1]]},
 guns:[{k:'rifle',n:'id',x:-124,y:'0',d:-1,from:10.4,to:25.5}],
 horde:[{d:-1,wall:-172,from:4.2,to:35,gap:.55,mix:[0,1,2],skin:'ash',top:104,far:1050,rate:[[17,1.1],[25,1.3]],kill:11,killTo:25.4,spread:60},{d:1,path:[[ISL1-20,250],[ISL1-30,0],[172,0],[172,-110]],from:20.5,to:35,gap:.7,mix:[0,1,2],skin:'ash',vc:1.3,spread:40}],
 warn:[[20.4,'THE LAVA IS RISING!',0,300],[31.6,'HELP!',0,300]],
 lines:[[2.9,'id','Noodles on lava. Best kitchen ever.',2.3],[6.2,'id','Guests? At dinner time?',2],[11.4,'id','The kitchen is CLOSED!',2],[15.6,'id','Ha! They turn to dust.',2.1],[22.6,'id','That was not my cooking.',2.2],[26.2,'id','Too many guests!',1.8],[29,'id','Drum! Call everybody!',2]],
 shake:[[19.8,14],[20.6,12],[21.8,10],[23,8]],air:()=>({ember:.35}),
 back(t){for(let i=0;i<7;i++){const a=E(4.6+i*.25,5.2+i*.25,t)*(1-E(12,14,t));if(a>0){push();alpha(a);eyesIn(-1330+i*44+20*rand(i),-60-46*rand(i*3),1.2,'#ffb01e',i);pop()}}for(let i=0;i<3;i++){const x=-1360-i*170,k=E(32+i*.8,32.5+i*.8,t);if(k>0)flame(x,-6,40*k,70*k,i)}},
 mid(t){ventBlast(20.3,820,420);ventBlast(21.4,1010,330);ventBlast(22.4,760,300);if(t>27.6)for(let i=0;i<3;i++){const e=((t-27.6)*1.3+i/3)%1;dot(20,hutY()-40,40+260*e,null,'#ffe08a',5*(1-e))}},
 sfx:[[5,'eerie'],[19.8,'thunder'],[20.4,'fire'],[27.8,'drumfist'],[28.8,'drumfist'],[29.8,'drumfist'],[30.8,'drumfist'],[31.8,'drumfist'],[33,'fire']]})
// ---------- 2 ----------
LV.push({num:'2',title:'THE FIRST WALL',L:2,dur:36,pal:'peach',news:['jp','ph'],join:{jp:5.6,ph:5.8},
 cam:[[0,-90,-182,1.55],[3.4,-120,-182,1.5],[4.4,-760,-140,1.05],[7,-360,-182,1.3],[10,-330,-152,1.55],[14.6,-330,-182,1.4],[18,-380,-182,1.3],[27,-330,-192,1.2],[29.6,-430,-172,1.5],[36,-430,-192,1.35]],
 parts:{wall:12.4},qr:[17.2,28.9],
 crew:{id:[[-3,'hut',-110,0,2],[7.6,'hut',-60,'cheer'],[9.2,-220,0,0,3],[10.4,-300,0,'crate'],[15,'hut',-110,0,2]],jp:[[6.6,-330,0,0,2],[8.4,-360,0,'hammer'],[13.6,-330,0,'cheer'],[15.2,-330,-RH+8,0,2]],ph:[[6.9,-270,0,0,3],[8.6,-420,0,'hammer'],[13.4,-290,0,'cheer'],[16,-250,0,'crate'],[18,-320,0,'hammer']]},
 hide:(n,t)=>(n==='jp'||n==='ph')&&t<6.6,
 guns:[{k:'rifle',n:'id',x:-124,y:'0',d:-1,from:-9,to:7},{k:'rifle',n:'id',x:-124,y:'0',d:-1,from:16.4},{k:'rang',n:'jp',x:-398,y:-RH+2,d:-1,from:16.8}],
 horde:[{d:-1,wall:-172,from:-9,to:5.2,gap:.5,mix:[0,1,2],skin:'ash',top:104,far:1050,spread:70,rate:[[6,1]]},{d:-1,wall:-496,from:5,to:34,gap:.4,mix:[0,1,2,0,4],skin:'ash',top:0,far:1000,rate:[[17,1.4],[28,2]],kill:17,spread:110}],
 sweeps:[[5,-1200,-180,'flat',560],[13,-620,-380,'knock',900]],
 show:[[13.2,'BASALT WALL','rocks, logs, attitude',[-496,-170,150,170]]],
 warn:[[29.4,'THEY ARE EATING THE WALL!',0,300]],
 lines:[[3,'id','Off my roof!',1.6],[6.2,'ph','STRIIIIKE!',1.7],[8,'jp','You need a wall. A big one.',2.3],[14,'jp','Good stones. Free heating.',2.2],[17.6,'id','Now THAT is a kitchen door.',2.2],[26.2,'ph','The brutes are coming!',2],[31.6,'jp','Wood was a mistake.',2]],
 spots:{ph:t=>t<6.9?[bou2(t)-92,-70]:null},
 shake:[[5.2,10],[6.4,10],[13.3,14],[29.6,7],[30.8,8],[32,9],[33.2,11],[34.4,13]],air:()=>({ember:.2}),
 front(t){const x=bou2(t);if(t>3.6&&t<13){const y=t>12.2?-70-80*E(12.2,13,t):-70;rock(x,y,76,x/76,BASALT,4,.5);if(t<6.9){ball('jp',x-104,0,21,1,{run:1,mood:2});ball('ph',x-150,0,21,1,{run:1,mood:3});for(let i=0;i<6;i++){const e=(t*2.4+i/6)%1;puff(x-90-90*e,-12-30*e,30+50*e,i,.5*(1-e))}}}},
 mid(t){
  if(t>28.6)for(let i=0;i<4;i++){const u=mix(-1000-60*i,-540-46*(i%2)-60*floor(i/2),E(27.2,29.2,t)),s=max(0,sin(t*5.2+i*1.7));push(u,6+4*(i%2),.02,-1,1);c.scale(-1,1);push(0,0,-.12*s);zed(3,i,152,t<29.2?t*46:0,{coat:'rock'});pop();pop();if(t>29.4&&s>.97)sparkle(-496,-80,.08,8,'#ffb04a',1.3)}chips(31,-470,-90,8,['#c98a4e','#8d8494']);chips(33.4,-470,-70,10,['#c98a4e','#8d8494'])},
 sfx:[[4,'engine'],[5.4,'crash'],[12.6,'grind'],[13.4,'thud'],[29.6,'chop'],[31,'crash'],[33.4,'crash']]})
function bou2(t){return keyed([[3.4,-1700],[6.4,-250],[7,-232],[11.8,-232],[12.6,-398]],t,1)}
// ---------- 3 ----------
LV.push({num:'3',title:'MADE OF FIRE',L:3,dur:38,pal:'teal',news:['it','mx'],join:{it:6,mx:6.2},
 cam:[[0,-360,-172,1.5],[3.4,-420,-172,1.35],[5,-760,-150,1.1],[7.4,-250,-212,1.2],[10.6,-60,-262,1.3],[14.6,20,-262,1.75],[18.6,-200,-222,1.35],[21.6,-420,-162,1.6],[25.4,-420,-182,1.35],[31,-560,-170,1.1],[38,-700,-190,1]],
 build:{forge:10.6,gate:19},
 crew:{id:[[-3,'hut',-110,0,2],[8,'hut',-40,'cheer'],[14.4,'hut',-60,0]],jp:[[-3,-290,0,0,1],[8,-250,0,0,1],[13,'forge',220,'hammer'],[19.4,-280,0,'hammer'],[22,'gate',170,'cheer']],ph:[[-3,-250,0,'hammer',1],[12.6,'forge',250,'crate'],[20,'gate',190,'hammer'],[24,-486,-RH-7,0,2]],it:[[7,-190,0,0,3],[9,'hearth',60,0,2],[12,'forge',150,'hammer',2],[20.4,'forge',176,'hammer',2]],mx:[[7.4,-240,0,0,3],[9.4,'hearth',120,0],[12.4,'forge',90,'shovel'],[18,-250,0,'hammer'],[21,'gate',110,'pull',2],[25,'gate',150,'cheer']]},
 hide:(n,t)=>(n==='it'||n==='mx')&&t<7,
 guns:[{k:'rifle',n:'id',x:-124,y:'0',d:-1,from:16},{k:'rifle',n:'ph',x:-502,y:-RH-7,d:-1,from:25.4},{k:'rang',n:'jp',x:-452,y:-RH-7,d:-1,from:26.4}],
 horde:[{d:-1,wall:-496,from:-9,to:20.2,gap:.5,mix:[0,1,2,3],skin:['ash','ash','rock'],far:1000,rate:[[3,.8],[16,1.4]],kill:3,killTo:20,spread:120},{d:-1,wall:-560,from:19,to:37,gap:.4,mix:[0,1,2,3],skin:['ash','ash','rock'],top:96,far:1000,rate:[[26,2.2],[37,2.8]],kill:25.6,spread:110}],
 sweeps:[[5.4,-1300,-520,'knock',640],[19.6,-620,-330,'knock',900],[23.6,-640,-556,'flat']],
 show:[[11.8,'LAVA FORGE','free fuel, forever',[-150,-272,300,136]],[20.2,'IRON GATE','mind your fingers',[-540,-136,220,136]]],
 warn:[[32.6,'THE GROUND IS WALKING!',0,300]],
 lines:[[2.8,'jp','The wall is falling apart!',2],[5.8,'mx','ANDALE! Pizza delivery!',2],[8.6,'it','This oven melts iron.',2.1],[13.4,'it','Lava, hammer, magnifico!',2.2],[21.4,'mx','Gate goes... DOWN!',1.9],[24.8,'mx','Flat as a tortilla.',2.1],[33.6,'ph','Is that hill moving?',2.1],[35.8,'id','That hill has a face.',2]],
 spots:{mx:t=>t<7.4?[cart3(t)+8,-86]:null,it:t=>t<7?[cart3(t)-110,-70]:null},
 shake:[[3,7],[4.2,8],[11.6,10],[19.9,14],[23.6,18],[31,6],[32.2,8],[33.4,9],[34.6,11],[35.8,12]],air:()=>({ember:.35}),
 back(t){if(t>30){const x=mix(-2100,-1650,E(30,38,t));push(x,4);boulderback({walk:t*1.2,head:.2,mouth:.2});pop()}},
 mid(t){chips(6.35,-400,-70,26,['#8d8494','#5a5166','#c98a4e'],{v:420,w:40,stone:1});const x=cart3(t);if(t>4){const gone=0;if(t<60)cart(x-110+gone,1,{dist:x+gone,tilt:t<7?.02*sin(t*20):0,load:()=>{blob([-46,-44,-50,-86,-30,-112,30,-112,50,-86,46,-44],vert(-112,68,'#d9785a','#7a3a30'),K,3.6,.3);box(-20,-78,40,30,'#1a0a0e',K,2.8,12);flame(0,-50,30,26);line(24,-112,24,-138,K,13);line(24,-112,24,-138,'#8a4a3a',8);puff(24,-150-20*((t*1.2)%1),30,1,.5*(1-(t*1.2)%1));if(t<7)ball('it',-66,-44,20,1,{mood:3,gear:'chef'})}});if(t<60)mule(x+gone,8,1,t<7.4?'mx':0,{dist:x+gone})}
  if(t>13&&t<19){const q=(t*1.5)%1;if(q>.5&&q<.62)sparkle(34,-RH-58,.08,14,'#ffd24a',2)}
  if(t>=22.6&&t<25){const y=t<23.6?-220*E(22.6,23,t):mix(-220,0,sat((t-23.6)/.09));push(-586,y);for(let i=0;i<4;i++){box(-34+i*18,-150,12,150,hor(-34+i*18,12,'#a9b6cc','#5d6a86'),K,3,2);poly([-34+i*18,0,-22+i*18,0,-28+i*18,16],'#a9b6cc',K,2.4)}for(const v of [-120,-60])box(-42,v,84,11,'#e8842a',K,2.8,2);pop();if(t>23.6&&t<24.1)shock(-586,0,t-23.6,220,'#ffe0a0')}},
 sfx:[[4.6,'engine'],[10.7,'grind'],[13.2,'hammer'],[14.4,'hammer'],[15.6,'hammer'],[16.8,'hammer'],[19.1,'grind'],[23.6,'crash'],[31,'thud'],[33.4,'thud'],[35.8,'thud']]})
function cart3(t){return keyed([[4,-2000],[6.8,-262],[7.2,-250],[13.6,-250],[17.6,440],[60,440]],t,1)}
// ---------- 4 ----------
const RAM=[8.6,11.2,13.8],bbX=t=>{const b=RAM.reduce((s,h)=>{const q=t-h;return s+(q>-.7&&q<0?-70*sin((q+.7)/.7*PI*.5)*0+70*E(-.25,0,q)-90*E(-.7,-.3,q)*(1-E(-.25,0,q)):q>=0&&q<1?70*(1-E(0,.8,q)):0)},0);return mix(-1650,-1010,E(2.6,7.4,t))+(t<27.7?b:0)+(t>28&&t<31.7?8*sin(t*46)*E(28,31,t):0)}
LV.push({num:'4',title:'BOULDERBACK',L:4,dur:43,pal:'blaze',news:['us','tr'],join:{us:10.2,tr:10.6},
 boss:{name:'BOULDERBACK',hp:[[3.4,1],[27.7,1],[28.6,.7],[31.6,.5],[32,.2],[35.2,0]]},
 cam:[[0,-700,-190,1.15],[3.4,-1080,-190,1.15],[7.6,-820,-190,1.2],[9.6,-640,-200,1.25],[10.4,-300,-330,.95],[13,-560,-230,1.15],[16.6,-60,-330,1.2],[19.4,-520,-270,1.0],[23.4,-760,-230,1.25],[26,-420,-330,1.0],[28,-960,-260,1.35],[31.4,-960,-260,1.35],[32.4,-500,-640,.7],[34.4,420,-330,.72],[36.2,640,-60,.85],[43,120,-220,.85]],
 build:{armory:16.2},lava:t=>300-54*E(35.4,39,t),erupt:t=>.35+.5*E(35,36,t)*(1-E(38,40,t)),
 twist:t=>({C:{rot:-.03*E(8.6,8.8,t)*0+.05*RAM.reduce((s,h)=>s+(t>h&&t<h+.9?sin((t-h)*14)*exp(-4*(t-h)):0),0)+.018*E(8.6,8.7,t)+.014*E(11.2,11.3,t)-.032*E(22,24,t),px:110}}),
 crew:{id:[[-3,'hut',-110,0,1],[15,'hut',-30,0,1],[32,'hut',-50,'cheer']],jp:[[-3,'gate',150,0,1],[8.7,'gate',190,'push',1],[16,-250,0,'hammer'],[32,-240,0,'cheer']],ph:[[-3,'gate',110,'push',1],[16,'gate',150,'hammer'],[32,'gate',150,'cheer']],mx:[[-3,'gate',180,'push',1],[16,-200,0,'crate'],[33,-200,0,'cheer']],it:[[-3,'forge',170,'hammer'],[24.6,'forge',200,0,2],[32,'forge',150,'cheer']],us:[[11.6,'hut',-60,'cheer'],[13.6,'hut',30,0,2],[17.4,'armory',240,'crate'],[20,'hut',10,'crate',2,'crate'],[24,'hut',-40,0,2],[32,'hut',20,'cheer']],tr:[[12,'hut',60,'cheer'],[13.8,'hut',90,0,2]]},
 hide:(n,t)=>(n==='us'&&t<11.6)||(n==='tr'&&t<12),
 guns:[{k:'rifle',n:'id',x:-124,y:'0',d:-1,to:14.6},{k:'gb',n:'tr',x:-96,y:'0',d:-1,from:18.6}],
 bossShots:[[4.6,14,.6,['rifle']],[19.2,24.4,1.1,['gb']]],aim:t=>[bbX(t)+20,-170,130],
 horde:[],
 show:[[17.4,'ARMORY','a cannon with opinions',[-150,-408,300,136]]],
 warn:[[8.7,'IT IS AT THE GATE!',0,300],[31.7,'LIFT OFF!',1,300],[38.6,'THE SPLASH RAISED THE LAVA!',0,300]],
 lines:[[3.8,'id','A tortoise. With a volcano.',2.1],[9.6,'mx','HOLD THE GATE!',1.7],[12.2,'us','Hello from up here!',1.8],[14.6,'tr','Teşekkürler for the ride!',1.8],[20.8,'us','It just bounces off!',2],[23.4,'tr','Its back is a volcano...',1.9],[25.4,'tr','...so put a LID on it.',1.9],[29.2,'jp','Why is it whistling?',2],[33.4,'us','Turtle has left the building!',2.2],[36.4,'it','Splash! Bellissimo!',1.8],[40.6,'id','Uh... closer than before.',2.2]],
 spots:{us:t=>t<11.6?fly4(t,10.1,-60):null,tr:t=>t<12?fly4(t,10.5,60):null},
 shake:[[4,6],[5.4,8],[6.8,9],[8.6,20],[11.2,20],[13.8,22],[17,8],[26.9,12],[27.7,14],[30,10],[31,14],[31.65,30],[35.2,26],[38.8,8]],air:()=>({ember:.6}),
 mid(t){const x=bbX(t),q=t-31.65;if(t<31.65){const near=RAM.reduce((m,h)=>max(m,1-abs(t-h)/.5),0),sw=E(27.8,31.4,t);push(x,6);c.scale(1+.13*sw+.02*sin(t*40)*sw,1+.17*sw+.02*cos(t*37)*sw);boulderback({walk:t<7.6?t*1.6:0,head:max(0,near),mouth:.2+.7*max(0,near)+.4*sw,blow:t>27.7?0:.4,nod:t>28?-.25*sw:0});pop();if(t>27.7){rock(x+12*1.1,-268-46*sw,44,.3,BASALT,8,0);for(let i=0;i<8;i++){const e=(t*3+i/8)%1,d=i%2?1:-1;puff(x+d*(60+160*e),-250-40*sw-30*e,26+50*e,i,.8*sw*(1-e))}lite(x,-160,260*sw,'#ff6a1e',.8)}}
  else if(q<3.7){const X=x+430*q,Y=-980*q+290*q*q;push(X,Y-110,q*1.9);c.translate(0,110);boulderback({mouth:1,head:.8,blow:1});pop();const fx=X,fy=Y;for(let i=1;i<14;i++){const e=max(0,q-i*.05),a=x+430*e,b=-980*e+290*e*e;puff(a,b+60,70+26*i,i,.7*(1-i/14));if(i<6)lite(a,b+60,150-14*i,'#ff8a2a',.9)}}
  if(t>=31.65&&t<32.5)boom(x,-30,t-31.65,190,5)
  if(t>26.9&&t<27.72){const u=(t-26.9)/.8,X=mix(-120,x+12,u),Y=mix(hutY()-60,-268,u)-190*4*u*(1-u);rock(X,Y,44,u*8,BASALT,8,0)}else if(t>25.4&&t<=26.9)rock(-66,hutY()-46,34,0,BASALT,8,0)
  for(const h of RAM){chips(h,-545,-90,10,['#c9a486','#7d5a50','#a9b6cc'],{v:300});if(t>=h&&t<h+.5)shock(-560,-90,t-h,240,'#ffe0a0')}
  for(const [n,s,x1] of [['us',10.1,-60],['tr',10.5,60]])if(t>s&&t<s+1.5){const p=fly4(t,s,x1);push(p[0],p[1]-20,t*9);ball(n,0,20,21,1,{mood:3,air:31});pop();for(let i=1;i<8;i++){const b=fly4(t-i*.04,s,x1);puff(b[0],b[1]-20,34-3*i,i,.5*(1-i/8))}}
  if(t>9.4&&t<11.4){push(-1720,0);dot(-34,-20,22,'#7a4e2c',K,3.6);push(0,-54,-.7);box(-44,-26,120,52,hor(-44,120,'#5d6a86','#2f3a54'),K,4,9);box(66,-31,16,62,gold,K,3.6,3);pop();pop();for(const s of [10.1,10.5])if(t>s&&t<s+.5)boom(-1660,-120,t-s,60,s*7)}},
 under(t){lavaSplash(35.35,800,2.4);lavaSplash(35.5,700,1.6);lavaSplash(35.6,930,1.8)},
 sfx:[[3.2,'roar'],[8.6,'crash'],[10.1,'boom'],[10.5,'boom'],[11.2,'crash'],[13.8,'crash'],[26.9,'boom'],[27.7,'thud'],[28.4,'whistle'],[31.65,'mega'],[35.35,'splash'],[35.5,'fire']]})
function fly4(t,s,x1){const u=sat((t-s)/1.5);return[mix(-1660,x1,u),mix(-120,-2*RH-8,u)-430*4*u*(1-u)]}
// ---------- 5 ----------
LV.push({num:'5',title:'COOL IT DOWN',L:5,dur:40,pal:'frost',news:['se','ca'],join:{se:8.4,ca:8.6},
 cam:[[0,60,-260,1.1],[3.6,470,-100,1.25],[6.6,300,-170,1.1],[8,-420,-190,1.0],[10.8,240,-190,1.05],[14,440,-190,1.25],[18.4,440,-220,1.25],[21.4,620,-140,1.35],[26,560,-170,1.15],[30,0,-250,.9],[35,-420,-190,1.05],[40,0,-300,.8]],
 build:{pump:11.4,ice:15},lava:()=>246,
 crew:{id:[[-3,'hut',60,0,1],[12,'hut',40,'cheer'],[30,'hut',0,'cheer']],jp:[[-3,'hearth',240,0,1],[12,230,0,'hammer'],[18,'pump',60,'crank']],ph:[[-3,'gate',150,'crate'],[13,280,0,'crate'],[19,'pump',150,'wrench']],mx:[[-3,'armory',200,'crate'],[30,'armory',200,'cheer']],it:[[-3,'forge',176,'hammer'],[31,'forge',150,'cheer']],se:[[9.8,240,0,0,3],[12.4,300,0,'hammer'],[16.4,'ice',80,'ice'],[19,'ice',160,0,2]],ca:[[10,190,0,0,3],[12.8,340,0,'hammer'],[16.8,'ice',160,'ice'],[19.2,'hut',90,0,2]]},
 hide:(n,t)=>(n==='se'||n==='ca')&&t<9.8,
 guns:[{k:'mg',n:'us',x:-572,y:-RH-7,d:-1,ledge:1},{k:'gb',n:'tr',x:-96,y:'0',d:-1},{k:'rifle',n:'us',x:0,y:0,d:1,from:99},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1,from:20},{k:'ca',n:'ca',x:104,y:'0',d:1,both:1,from:24}],
 horde:[{d:1,path:[[ISL1+14,340],[ISL1-22,0],[172,0]],from:-3,to:6.4,gap:.42,mix:[0,1,2],skin:'lava',vc:1.5,spread:140},{d:1,path:[[ISL1+14,340],[ISL1-22,0],[580,0],[580,-100]],from:10,to:38,gap:.4,mix:[0,1,2,3],skin:'lava',vc:1.5,rate:[[20.8,1.6],[38,2.6]],kill:20.8,by:['ca'],spread:44},{d:-1,wall:-560,from:-6,to:38,gap:.6,mix:[0,1,2,3],skin:['ash','lava'],top:90,far:1000,rate:[[3,1.4],[24.6,1.6],[38,2.4]],by:['mg','gb','ca'],spread:100}],
 sweeps:[[10.6,170,660,'knock',800],[12,170,560,'knock',900]],
 bossShots:[[3,8,.34,['gb','mg']]],aim:t=>[500,-60,150],
 show:[[12.4,'PUMP HOUSE','very, very cold water',[320,-136,240,136]],[20.4,'ICE CANNON','lava in, statue out',[540,-240,140,120]]],
 warn:[[3.2,'THEY CAME OUT OF THE LAVA!',0,300]],
 lines:[[5,'tr','The bullets just MELT!',2],[8.4,'se','ICE DELIVERY!',1.7],[10.4,'ca','Who ordered winter?',2],[16.4,'se','Water. Ice. Pressure.',2.1],[21.6,'se','Chill.',1.4],[24.4,'us','He is a statue!',1.8],[27.4,'ca','Sorry! Sorry! Sorry!',2],[33.4,'it','The forge is jealous.',2],[36.8,'id','First cold drink in years.',2.3]],
 spots:{se:t=>t<9.8?[tr5(t)-50,-110]:null,ca:t=>t<10?[tr5(t)+60,-80]:null},
 shake:[[3.2,8],[8.6,6],[10.8,12],[12.4,8],[16,8],[20.6,5]],air:t=>({ember:.5*(1-E(20,26,t))}),
 front(t){const x=tr5(t);if(t>6&&t<30){const gone=1500*E(17,20,t);truck(x-gone,8,{dist:x-gone,d:1,c0:'#f2f8ff',c1:'#7fb8dc',tilt:t>9.6&&t<10?-.05:0,n:t<10?'ca':0,load:()=>{for(let j=0;j<2;j++)for(let i=0;i<4-j;i++)if(t<11+j*2+i*.7||t<10)box(-100+i*31+j*15,-66-j*31,30,31,grad(-100+i*31,-66-j*31,30,31,'#f4feff','#9fe0fa','#5fa8dc'),K,2.8,4);steam(-40,-90,90,4,.6,90);if(t<9.8)ball('se',-44,-98,20,1,{mood:3})}})}},
 mid(t){if(t>20.4)steam(620,LAV-10,300,7,.5*E(20.4,22,t),300)},
 sfx:[[3,'fire'],[6.6,'engine'],[10.8,'crash'],[11.5,'grind'],[15.1,'grind'],[20.6,'steam'],[24,'steam'],[30,'steam']]})
function tr5(t){return keyed([[6,-2100],[9.6,190],[10,210],[60,210]],t,1)}
// ---------- 6 ----------
const fogA=t=>.84*E(1.4,4.4,t)-.34*E(8.4,10.6,t),fogClear=t=>E(21.6,25.4,t)
LV.push({num:'6',title:'LOST IN ASH',L:6,dur:39,pal:'ash',news:['gb','de'],join:{gb:7.4,de:7.8},wind:.7,
 cam:[[0,-60,-260,1.0],[4,-300,-220,1.15],[7,20,-400,1.05],[9.6,40,-380,1.1],[12,430,-280,1.25],[15.6,40,-440,1.2],[19.4,-380,-230,1.2],[22,-520,-200,1.0],[26,-760,-190,.95],[30,-560,-220,.95],[34,-80,-300,.85],[39,60,-320,.8]],
 build:{fan:10.8,lab:14.6},parts:{fanW:18.6,fanE:19.6},fan:t=>t>20.6?1:.2,lava:()=>216,
 crew:{id:[[-3,'hut',-40,0,1],[9.4,'hut',-60,'cheer'],[16,'lab',90,'scope'],[30,'lab',90,'cheer']],jp:[[-3,'hearth',230,0,1],[12,'fan',60,'wrench']],ph:[[-3,'gate',150,'push',1],[27,'gate',150,'cheer']],mx:[[-3,'gate',110,'push',1],[27,'gate',110,'cheer']],it:[[-3,'forge',176,'hammer']],gb:[[8.6,'hut',-20,'tea',3],[13,'hut',30,0],[15.8,'lab',230,'wrench',2]],de:[[9,'hut',70,0,2],[11.8,'fan',180,'wrench',2],[17.4,-486,-RH-7,'wrench',2],[20.4,-440,-RH-7,'pull',2],[26,-440,-RH-7,'cheer']]},
 hide:(n,t)=>(n==='gb'&&t<8.6)||(n==='de'&&t<9),
 guns:[{k:'mg',n:'us',x:-572,y:-RH-7,d:-1,ledge:1},{k:'gb',n:'tr',x:-96,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'ca',n:'ca',x:104,y:'0',d:1,both:1}],
 horde:[{d:-1,wall:-560,from:-6,to:36,gap:.24,mix:[0,1,2,3,0],skin:['ash','ash','rock'],top:90,far:900,rate:[[3,.7],[21,.7],[26.5,2.6],[38,2.8]],by:['mg','gb'],spread:210},{d:1,path:[[ISL1+14,320],[ISL1-22,0],[580,0],[580,-100]],from:-3,to:36,gap:.8,mix:[0,1,2],skin:'lava',vc:1.4,rate:[[3,1]],by:['ca'],spread:44}],
 sweeps:[[24,-560,-1500,'sonic',640]],
 show:[[11.8,'TURBINE','made to be loud',[320,-408,240,136]],[16,'VOLCANO LAB','it draws angry lines',[-150,-544,300,136]],[20.2,'STORM FANS','clean air, clean view',[-560,-300,150,170]]],
 warn:[[3.4,'ASH STORM!',0,300],[24.9,'THERE THEY ARE!',0,300]],
 lines:[[4.6,'us','I am shooting at nothing!',2],[7.2,'gb','Lovely weather, isn\'t it?',2],[9.8,'de','Terrible air quality.',1.8],[12.6,'de','I brought a small fan.',2],[17.6,'gb','That line should be FLAT.',2],[21,'de','And... ON.',1.4],[26.8,'mx','Adios, amigos!',1.8],[31.6,'gb','The needle is still jumping.',2.2],[35,'id','Is the floor... leaning?',2.2]],
 spots:{gb:t=>t<8.6?umb(t):null,de:t=>t<9?[umb(t-.3)[0]+100,umb(t-.3)[1]-30]:null},
 shake:[[11.7,7],[15.5,7],[24,9],[32,7],[33.4,9],[35,12],[37,14]],air:t=>({ash:1-.8*fogClear(t)}),
 mid(t){if(t>5.6&&t<9.2){const p=umb(t);push(p[0],p[1],.12*sin(t*2.4));line(0,-24,0,-120,K,8);line(0,-24,0,-120,'#8a5228',4);c.beginPath();c.moveTo(-62,-112);c.quadraticCurveTo(0,-196,62,-112);c.quadraticCurveTo(42,-126,21,-112);c.quadraticCurveTo(0,-126,-21,-112);c.quadraticCurveTo(-42,-126,-62,-112);c.closePath();paint('#2a3a6a',K,4);pop();if(t<8.6)ball('gb',p[0],p[1],21,1,{mood:3});const q=umb(t-.3);if(t<9){push(q[0]+100,q[1]-30);push(-6,-58);dot(0,0,34,null,K,7);dot(0,0,34,null,'#e8842a',4);push(0,0,t*30);for(let i=0;i<3;i++){push(0,0,i*TAU/3);poly([3,-4,30,-10,30,4,4,6],'#e8f0f8',K,2);pop()}pop();pop();ball('de',0,0,21,-1,{mood:2,gear:'hard'});pop();for(let i=0;i<5;i++)puff(q[0]+100+30*sin(i+t*9),q[1]+20+30*i,30+10*i,i,.4*(1-i/5))}}},
 over(t){const a=fogA(t),k=fogClear(t);if(a>0&&k<1){const X0=960+(-480-cam.x)*cam.z,w=k*2300;push();alpha(a);const g=c.createLinearGradient(X0-w-260,0,X0+w+260,0),A='#9a8876',s0=clamp((260)/(2*w+520),.001,.499);if(k<=.001)box(0,0,1920,1080,A);else{g.addColorStop(0,A);g.addColorStop(s0,A+'00');g.addColorStop(1-s0,A+'00');g.addColorStop(1,A);box(0,0,1920,1080,A+'00');c.fillStyle=g;c.fillRect(0,0,1920,1080)}pop();for(let i=0;i<20;i++){const x=((rand(i*3)*2500+t*(120+90*rand(i)))%2500)-280,y=120+rand(i*7)*900;if(abs(x-X0)<w)continue;puff(x,y,420,i,.5*a*(1-k*.6),i%2)}for(let i=0;i<10;i++)eyesIn(140+i*84+20*sin(t+i),560+60*rand(i*3),1.6*(1-k),'#ffb01e',i*.6)}},
 sfx:[[2,'wind'],[6,'plane'],[10.9,'grind'],[14.7,'grind'],[18.7,'grind'],[21,'engine'],[23,'wind'],[24,'whoosh'],[33.4,'thunder'],[37,'thunder']]})
function umb(t){const u=E(5.6,8.8,t);return[mix(-700,-10,u)+30*sin(t*2)*(1-u),mix(-1250,-3*RH-8,u)]}
// ---------- 7 ----------
const sink7=t=>14*E(5.8,6.4,t)+12*E(12,12.6,t)+30*E(21,21.6,t)+660*E(23.4,31,t)**1.5
LV.push({num:'7',title:'GOING DOWN',L:7,dur:43,pal:'crack',news:['fr','au'],join:{fr:9.4,au:9.7},
 cam:[[0,40,-300,.95],[3.4,-40,-420,1.2],[5.6,0,-160,.85],[8.4,60,-420,.85],[11.6,-60,-150,.95],[15,-80,-60,.9],[20.6,0,-40,.82],[24,60,-60,.76],[31,60,-120,.76],[34,-380,-200,1.15],[37.4,-300,-210,1.1],[43,20,-260,.74]],
 build:{clinic:32.6},iy:t=>sink7(t)-(t<21?26*E(14,16,t):0),deck:t=>E(14.4,18.6,t),lava:t=>keyed([[0,204],[6,196],[20,178],[30,170],[35.6,170],[38,228],[60,228]],t,1),erupt:t=>.5+.7*E(5.6,6,t)*(1-E(8,10,t))+.6*E(23,24,t)*(1-E(32,34,t)),
 twist:t=>{const r=k=>(.02*E(5.8,6.2,t)-.035*E(12,12.4,t)+.03*E(21,21.4,t))*(1-E(22,23.2,t))*k+.004*sin(t*11)*(t>5.8&&t<30?1:0);return{A:{rot:r(1)},B:{rot:r(1.5)},C:{rot:r(-1.3)}}},
 crew:{id:[[-3,'hut',-40,0,1],[11,'hut',-20,'cheer'],[13,'hut',-60,0,1],[31.6,'hut',-60,'cheer']],gb:[[-3,'lab',230,0,1],[22,'lab',230,0,1],[31.6,'lab',230,'cheer']],de:[[-3,'fan',60,'wrench'],[12.6,440,0,'wrench'],[19.4,460,0,'crank',2],[32,460,0,'cheer']],jp:[[-3,'hearth',230,0,1],[13,240,0,'hammer'],[31.8,240,0,'cheer']],ph:[[-3,'gate',150,'push',1],[13,-230,0,'hammer'],[31.6,-230,0,'cheer']],mx:[[-3,'gate',110,'push',1],[13.4,-280,0,'wrench'],[31.6,-280,0,'cheer']],it:[[-3,'forge',176,'hammer'],[32,'forge',150,'cheer']],fr:[[11.4,'hut',40,'cheer'],[13.4,190,0,'wrench',2],[19.2,200,0,'crank',2],[32,200,0,'cheer']],au:[[11.6,'hut',90,'cheer'],[13.8,300,0,'hammer',2],[31.4,300,0,'cheer'],[33,'clinic',120,'tray',2]]},
 hide:(n,t)=>(n==='fr'&&t<11.4)||(n==='au'&&t<11.6),
 guns:[{k:'mg',n:'us',x:-572,y:-RH-7,d:-1,ledge:1},{k:'gb',n:'tr',x:-96,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'ca',n:'ca',x:104,y:'0',d:1,both:1}],
 horde:[{d:-1,wall:-560,from:-6,to:21,gap:.4,mix:[0,1,2,3],skin:['ash','lava'],top:90,far:900,rate:[[3,1.6],[21,2]],by:['mg','gb','ca'],spread:130},{d:-1,wall:-600,from:27,to:42,gap:.5,mix:[0,1,2,3],skin:['ash','rock'],hold:1,far:900,rate:[[31,2]],by:['mg','gb'],spread:90},{d:1,path:[[ISL1+14,300],[ISL1-22,0],[580,0],[580,-100]],from:-3,to:19,gap:.7,mix:[0,1,2],skin:'lava',vc:1.4,rate:[[3,1.2]],by:['ca'],spread:44}],
 sweeps:[[23.6,-700,-520,'knock',400],[23.6,560,700,'knock',400]],
 show:[[17.6,'STEEL LEGS','six pistons, zero panic',[-580,10,1240,150]],[34.6,'CLINIC','burns, bumps, bad jokes',[-540,-272,220,136]]],
 warn:[[6,'THE ISLAND IS SINKING!',0,300],[23.4,'HERE IT GOES!',0,300],[36,'GOING UP!',1,300]],
 lines:[[3.2,'gb','I have never seen THIS line.',2.1],[7.8,'de','We need new legs. Now.',2],[10.2,'fr','Did somebody order legs?',2.1],[13.6,'au','Six of them! Heavy!',1.9],[19.4,'fr','Push the button!',1.7],[21.8,'mx','The rock is letting go!',1.9],[31.8,'jp','We are still here!',2],[34,'au','Who is dizzy? Everyone?',2.1],[38.6,'fr','Fifth floor: fresh air.',2.1]],
 shake:[[3,6],[5.8,22],[7,10],[12,20],[14.8,8],[16.6,8],[18.6,14],[21,20],[23.4,22],[24.6,16],[25.8,16],[27,16],[28.2,14],[29.4,12],[33.5,7],[36,9],[37,8]],air:()=>({ember:.8}),
 mid(t){ // cracks in the island, then the balloon with the pistons
  const k=E(5.8,7,t)+.8*E(12,13,t)+1.4*E(21,22,t);if(t>5.8&&t<30){const Y=IY;for(let i=0;i<6;i++){const x=[-480,-250,60,300,520,-60][i],q=[x,6+Y];for(let j=1;j<7;j++)q.push(x+(rand(i*7+j)-.5)*80,6+Y+j*56*min(1,k*.6));curve(q,'#ff5a14',(6+7*k)*.8);curve(q,'#ffe27a',(3+3*k)*.7)}}
  if(t>6.8&&t<22){const q=E(6.8,10.6,t),o=E(17,22,t),X=mix(1500,120,q)+1300*o,Y=mix(-1300,hutY()-60,q)-900*o;if(t<17)for(let i=0;i<2;i++){const y=t<13?0:0,dr=E(12.6,14.2,t);push(X+(i?90:-90)*(1-dr)+(i?300:-300)*dr,Y+110+(520-Y-110)*0+dr*(-Y+120-110));if(dr<1){box(-15,-10,30,150,hor(-15,30,'#eef2fa','#8fa0bc','#46546e'),K,3.4);box(-26,60,52,82,'#c9622a',K,3.4,4)}pop()}balloon(X,Y,1.05,['#3c6fd0','#ffffff',gold],{crew:t<11.4?['fr','au']:[]});if(t<12.6)for(const d of [-90,90])ropeTo(X,Y,X+d,Y+104,0,4)}
  if(t>23.4&&t<33)for(let i=0;i<7;i++){const x=-560+i*190+40*sin(i*3),e=(t*.9+i*.31)%1;for(let j=0;j<4;j++)dot(x+(j-1.5)*34*e,LAV-120*e*(1+.4*(j%2))+140*e*e,12*(1-e),'#ff9a1e','#a82a0a',2);if(i%2)steam(x,LAV,120,3,.5,260)}
  if(t>33.4&&t<34.4)0},
 under(t){for(const [s,x] of [[21.1,-600],[21.3,650],[24,-640],[24.8,660],[26,-200],[27.4,380],[28.6,-520]])lavaSplash(s,x,1.3)},
 sfx:[[3,'thunder'],[5.8,'crash'],[7,'thunder'],[8,'plane'],[12,'crash'],[14.6,'grind'],[16.4,'grind'],[18.6,'thud'],[21,'crash'],[23.4,'thunder'],[24.8,'fire'],[27,'fire'],[32.7,'grind'],[35.6,'winch'],[37,'winch']]})
// ---------- 8 ----------
const leap=(t0,x0,x1,h,dur,len=640)=>s=>{const u=(T-t0-s/len*.62*dur)/dur;return[mix(x0,x1,u),LAV+90-h*(u<0?-.9*u*-1*3:u>1?-(u-1)*3:sin(PI*u))]}
const LEAPS8=[[8.4,-420,-1240,520,1.9],[14.2,-1420,-700,430,1.9],[23.1,-420,-1320,640,2.1],[38,-1500,-760,470,2]]
const SIX=['ph','it','gb','mx','co','br']
LV.push({num:'8',title:'SCORCHTAIL',L:8,dur:45,pal:'night',news:['br','co'],join:{br:1.4,co:1.6},
 boss:{name:'SCORCHTAIL',hp:[[8.4,1],[16,1],[22,.86],[30,.8],[44,.68]]},
 cam:[[0,-1500,-130,1.65],[4.8,-1480,-130,1.6],[6.8,-520,-210,.95],[8.6,-860,-160,.92],[11,-900,-130,.95],[13.6,-1050,-120,.95],[16.4,-1340,-120,1.35],[19.4,-1300,-120,1.3],[21,-960,-170,.95],[23,-900,-190,.95],[26,-960,-100,.9],[29.4,-1480,-130,1.5],[34,-1420,-130,1.45],[36.6,-200,-260,1.05],[39,-960,-190,.72],[45,-900,-200,.66]],
 brk:t=>t>=24.1?1:0,erupt:()=>.5,
 crew:{ph:[[-3,-1500,0,'hammer'],[10.2,-1470,0,0,1],[16.8,-1420,0,'crate',0,'crate'],[24.4,-1420,0,0,1],[30,-1360,0,0,2]],it:[[-3,-1420,0,'hammer'],[10.2,-1400,0,0,1],[17.2,-1350,0,'crate',0,'crate'],[24.4,-1340,0,0,1]],gb:[[-3,-1640,0,'shovel'],[10.4,-1560,0,0,1],[17.6,-1480,0,'crate',0,'crate'],[24.4,-1470,0,0,1],[40,-1330,0,'wave',1]],mx:[[-3,-1700,0,'hammer'],[10.4,-1620,0,0,1],[17.8,-1530,0,'crate',0,'crate'],[24.6,-1510,0,0,1]],br:[[-3,-1560,0,'shovel',3],[10.2,-1530,0,0,1],[18.2,-1580,0,0,1],[25,-1560,0,0,2]],co:[[-3,-1350,0,'crate',3],[10,-1320,0,0,1],[17,-1290,0,'crate',0,'crate'],[24.4,-1300,0,0,1],[40,-1290,0,'wave',1]],id:[[-3,'hut',-70,'scope'],[24.4,'hut',-110,'cheer',1],[38,'hut',-110,'wave',1]],jp:[[-3,'hearth',230,'tea'],[24.6,'gate',60,0,1]],de:[[-3,'fan',60,'wrench'],[36.4,'armory',60,0,1]],fr:[[-3,'clinic',150,'tray'],[24.6,'clinic',40,0,1]],au:[[-3,'clinic',60,'bucket']]},
 guns:[{k:'mg',n:'us',x:-572,y:-RH-7,d:-1,ledge:1},{k:'gb',n:'tr',x:-96,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'ca',n:'ca',x:104,y:'0',d:1,both:1},{k:'rifle',n:'ph',x:-1600,y:-7,d:-1,from:31},{k:'ar',n:'br',x:-1660,y:-7,d:-1,from:31}],
 horde:[{d:-1,wall:-1720,from:25,to:44,gap:.36,mix:[0,1,2,3],skin:['ash','ash','rock'],hold:1,far:900,rate:[[31.6,2.6],[45,2.8]],by:['rifle','ar'],spread:120},{d:-1,path:[[-606,300],[-606,-70]],from:20,to:43,gap:.8,mix:[0,1,2],skin:'lava',vc:1.2,rate:[[25,1.1]],by:['mg','ca'],spread:20},{d:1,path:[[684,300],[676,-40]],from:2,to:43,gap:.7,mix:[0,1,2],skin:'lava',vc:1.2,rate:[[5,1.2]],by:['ca'],spread:20}],
 bossShots:[[14.6,16,.3,['mg','gb']],[23.4,25,.25,['mg','gb','ca']],[38.3,40,.25,['mg','gb','ca']]],aim:t=>{for(const L0 of LEAPS8)if(t>L0[0]&&t<L0[0]+L0[4]+.6){const p=leap(...L0)(160);return[p[0],p[1],90]}return[-900,LAV,60]},
 warn:[[8.9,'IT SWIMS IN LAVA!',0,300],[24.4,'THE BRIDGE IS GONE!',0,300],[27.4,'SIX FRIENDS, WRONG SIDE!',0,300]],
 lines:[[2.8,'co','Crystals for the core. Gold ones!',2.2],[5.2,'br','Nice and quiet out here.',2],[7,'id','Something is swimming. In LAVA.',2.3],[11.4,'gb','What on earth...',1.7],[17.2,'it','Leave the rocks! RUN!',1.9],[21.4,'mx','Do not stop on the bridge!',1.8],[26.6,'ph','Uh. Guys? The bridge?',2],[32,'br','They are behind us too!',2],[36.8,'de','They can not stay there.',2.1],[41.4,'id','HOLD ON! WE HAVE ICE!',2.4]],
 shake:[[8.4,12],[10.3,14],[14.2,12],[15.2,18],[16.1,12],[23.1,12],[24.1,28],[25.2,16],[38,12],[40,14]],air:()=>({ember:.5}),
 back(t){for(let i=0;i<5;i++){const x=-1480-i*70+(i%2)*20,h=60+34*rand(i*5);for(let j=0;j<3;j++)poly([x+j*17-10,6,x+j*17-7,-h*(.5+.25*j),x+j*17,-h*(.7+.25*j),x+j*17+8,-h*(.5+.2*j),x+j*17+12,6],['#ffd24a','#ffb52e','#fff2a0'][j],K,3);lite(x+16,-30,80,'#ffd24a',.45)}},
 mid(t){if(t>4.6&&t<8.4){const x=mix(-300,-700,(t-4.6)/3.8);for(let i=0;i<7;i++){const X=x+i*40,Y=LAV-6-10*sin(t*5+i)-20*(i<6?1:0);poly([X-16,LAV+16,X-4,Y-34+i*3,X+16,LAV+16],i%2?'#ffd24a':'#ff8a1e',K,3)}}
  for(const [i,q] of LEAPS8.entries())if(t>q[0]-.2&&t<q[0]+q[4]*1.7)scorchtail(leap(...q),{len:640,mouth:.4+.6*abs(sin(t*3)),air:1,r:62});
  if(t>=24.1){chips(24.1,-900,-20,44,[...BASALT,'#ff8a1e'],{v:520,w:190,stone:1,d:2});if(t<26){const q=t-24.1;for(let i=0;i<7;i++)rock(-1070+i*62,Math.min(LAV+120,30+620*q*q*(.7+.1*i)),40+8*(i%3),q*(i%2?3:-3),BASALT,i*5,.4)}}
  if(t<3||t<60){cart(-1250-(t>17?0:0)+0,1,{dist:0,load:()=>{for(let i=0;i<4;i++)poly([-40+i*22,-44,-36+i*22,-70-8*(i%2),-28+i*22,-78,-20+i*22,-44],i%2?'#ffd24a':'#fff2a0',K,2.6)}})}},
 under(t){for(const [a,x0,x1,h,d] of LEAPS8){lavaSplash(a+.05,x0,1.5);lavaSplash(a+d*.98,x1,1.8);lavaSplash(a+d*1.3,x1+(x1>x0?-40:40),1.1)}for(let i=0;i<5;i++)lavaSplash(24.55+i*.12,-1060+i*80,.9)},
 sfx:[[1,'hammer'],[3,'hammer'],[6,'eerie'],[8.4,'splash'],[8.9,'roar'],[10.3,'splash'],[14.2,'splash'],[15.2,'crash'],[23.1,'roar'],[24.1,'mega'],[25.2,'splash'],[38,'splash'],[38.6,'roar'],[40,'splash']]})
// ---------- 9 ----------
const PADS=[-1185,-1085,-985,-885,-785,-685],HOPS=[-1290,...PADS,-606],HD=.42
const hopP=(t,s)=>{const q=(t-s)/HD,k=floor(q),u=q-k;if(q<0)return[HOPS[0],-7,0];if(k<7){const a=HOPS[k],b=HOPS[k+1],ya=k?LAV-10:-7,yb=k<6?LAV-10:LAV-24;return[mix(a,b,u),mix(ya,yb,u)-72*4*u*(1-u),31]}const v=sat((q-7)*HD/1.15);return[-606,mix(LAV-24,-9,v),0]}
const TRIP={ph:14,it:15.7,gb:17.4,mx:19.1,co:27.2},TEND=7*HD+1.15
const padK=(i,t)=>{const a=E(10.6+i*.5,11.2+i*.5,t),brk=(i===2||i===3)?[22.7,25.2+(i-2)*.5]:[99,99];let k=t<brk[0]?a:t<brk[1]?0:E(brk[1],brk[1]+.5,t);const sinkT=[32.4,32.6,33.4,34,36,37][i];return k*(1-E(sinkT,sinkT+.9,t))}
const ARC=s=>{const u=.97-s/760*.94;return[mix(-1236,-590,u),LAV+60-460*sin(PI*sat(u))]} // the shape it freezes in
const arch=(st=1)=>scorchtail(ARC,{len:760,stone:st,mouth:.9,air:1,r:62})
const brRun=t=>{if(t<30.6)return null;if(t<33.1)return[...hopP(min(t,30.6+HD*4.0),30.6)];const q=t-33.1;if(q<.5){const u=q/.5;return[mix(-885,-930,u),mix(LAV-10,LAV+60-460-70,u)-60*sin(u*PI),31]}if(q<2.7){const u=(q-.5)/2.2,x=mix(-930,-640,u),k=(x+1236)/646;return[x,LAV+60-460*sin(PI*sat(k))-70*sin(PI*sat(k))**.6-8,0]}const u=sat((q-2.7)/.7);return[mix(-640,-566,u),mix(-10-30,-RH-9,u)-70*sin(u*PI),u<1?31:0]}
LV.push({num:'9',title:'STEPPING STONES',L:9,dur:45,pal:'storm',news:['kr','in'],join:{kr:7.4,in:7.7},wind:.6,
 boss:{name:'SCORCHTAIL',hp:[[21.6,.68],[23,.68],[32.4,.6],[33.6,0]]},
 cam:[[0,-1440,-140,1.35],[4,-1380,-140,1.3],[6,-140,-430,1.0],[8.6,-260,-330,1.05],[10.4,-820,-90,.92],[12.2,-960,-50,1.05],[14,-1130,-20,1.35],[17.2,-930,-10,1.35],[18.4,-1060,-10,1.35],[20.4,-860,-10,1.3],[21.6,-960,-90,.98],[25,-960,-50,1.05],[27.2,-1130,-20,1.35],[29.6,-840,-10,1.35],[30.6,-1090,-40,1.2],[31.6,-960,-80,1.05],[34,-860,-130,1.0],[37.4,-600,-200,1.2],[40.6,-720,-150,.95],[45,-330,-250,.95]],
 build:{canteen:41.4},erupt:()=>.45,
 crew:{ph:[[-3,-1400,0,0,1],[13.8,-1290,0,0,2],[18.2,-560,0,0,3,0,1],[19,'gate',60,'cheer']],it:[[-3,-1350,0,0,1],[15.5,-1290,0,0,2],[19.9,-560,0,0,3,0,1],[20.8,'gate',100,'cheer']],gb:[[-3,-1320,0,0,1],[17.2,-1290,0,0,2],[21.6,-560,0,0,3,0,1],[22.4,'gate',140,'cheer']],mx:[[-3,-1440,0,0,1],[18.9,-1290,0,0,2],[23.3,-560,0,0,3,0,1],[24.2,-250,0,'cheer']],co:[[-3,-1290,0,'wave',1],[27,-1290,0,0,1],[31.4,-560,0,0,3,0,1],[32.2,-220,0,'cheer'],[42.6,'canteen',110,'pot',3]],br:[[30,-1290,0,0,2],[37,-566,-RH-9,0,3,0,1],[38,-470,-2*RH-7,'cheer',3]],
  id:[[-3,'hut',-110,'wave',1],[8.4,'hut',-60,'cheer'],[11,'hut',-110,0,2],[37,'hut',-110,'cheer']],kr:[[8.4,'hut',-20,'cheer',3],[9.6,'clinic',40,0,2]],in:[[8.8,'hut',50,'cheer',3],[10.4,'clinic',80,'pull',2],[37.4,'clinic',80,'cheer']],jp:[[-3,'gate',60,0,1],[17.6,'gate',30,'pull',2],[37,'gate',180,'cheer']],fr:[[-3,'clinic',150,'tray'],[19,'gate',180,'tray',2]],au:[[-3,'clinic',60,'bucket'],[18.6,'gate',160,'tray',2]],de:[[-3,'armory',60,0,1],[37,'armory',60,'cheer']]},
 hide:(n,t)=>(TRIP[n]&&t>TRIP[n]&&t<TRIP[n]+TEND)||(n==='br'&&(t<30.6?false:t<37))||(n==='kr'&&t<8.4)||(n==='in'&&t<8.8),
 guns:[{k:'rifle',n:'br',x:-1480,y:-7,d:-1,to:29.6},{k:'gb',n:'tr',x:-96,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'ca',n:'ca',x:104,y:'0',d:1},{k:'mg',n:'us',x:-572,y:-RH-7,d:-1,ledge:1,to:9.6},{k:'ca',n:'kr',x:-572,y:-RH-7,d:-1,ledge:1,from:10},{k:'mg',n:'us',x:-486,y:-2*RH-7,d:-1,from:11,to:41.2}],
 horde:[{d:-1,wall:-1540,from:-14,to:40,gap:.4,mix:[0,1,2,3],skin:['ash','ash','rock'],hold:1,far:900,rate:[[3,2.4],[29,2.6],[30,.01]],by:['rifle','gb'],spread:120},{d:1,path:[[684,300],[676,-40]],from:2,to:43,gap:.7,mix:[0,1,2],skin:'lava',vc:1.2,rate:[[3,1.2]],by:['ca'],spread:20},{d:-1,path:[[-1540,0],[-1290,0]],from:28,to:40,gap:.35,mix:[0,1,2],skin:'ash',v:2,spread:110}],
 sweeps:[[40.4,-1600,-1200,'boom']],
 bossShots:[[22,23.4,.25,['mg','gb']],[31.6,33.2,.12,['ca','mg']]],aim:t=>{const p=t>31?ARC(300):leap(21.7,-560,-1240,430,1.9)(160);return[p[0],p[1],80]},
 show:[[11.4,'COLD PATH','walk fast, very fast',[-1240,150,620,90]]],
 warn:[[21.9,'NOT AGAIN!',0,300],[31.7,'BEHIND YOU!',0,300],[33.7,'FROZEN SOLID!',1,300]],
 lines:[[2.8,'co','They are getting closer!',1.9],[6.4,'in','Special delivery! More cold!',2],[9,'kr','One cannon makes a puddle.',1.9],[11,'kr','Two make a PATH.',1.8],[13.4,'id','JUMP! They melt fast!',1.8],[17.4,'it','Hot! Hot! HOT!',1.6],[24,'br','Two of us left. Again, please!',2],[29.2,'br','My turn. No big deal.',1.5],[35,'br','Thanks for the bridge, ugly!',2],[38.6,'id','Six of six.',1.7],[41.8,'co','Soup for heroes!',2]],
 spots:Object.assign({br:t=>t>=30.6&&t<37?brRun(t):null,kr:t=>t<8.4?[can9(t,0),can9(t,1)-20]:null,in:t=>t<8.8?[can9(t-.4,0)+90,can9(t-.4,1)-20]:null},Object.fromEntries(Object.keys(TRIP).map(n=>[n,t=>t>TRIP[n]&&t<TRIP[n]+TEND?hopP(t,TRIP[n]):null]))),
 shake:[[21.7,12],[22.7,20],[23.6,14],[31.4,12],[33.4,20],[40.4,24]],flashes:[3.4,21,33.4],air:()=>({rain:.0,ash:.5,ember:.3}),storm:1,
 mid(t){ // ice streams, stepping stones, the leap and the six
  for(const [i,x] of PADS.entries()){const k=padK(i,t);if(k<=0)continue;const y=LAV-6+46*(1-k)+3*sin(t*2+i);push(x,y,.03*sin(t*1.7+i));blob([-46,2,-40,-10,-8,-14,30,-12,46,-2,36,26,-34,28],grad(-46,-14,92,40,'#cfe4ee','#7f93a8','#3f4a5e'),K,4,.4);line(-28,-7,20,-9,'#ffffff88',4);pop();if(k>.5&&t<34)steam(x,y-10,50,3,.5,110)}
  const st=[];if(t>10.4&&t<13.8){const i=min(5,floor((t-10.4)/.5));st.push(PADS[i])}if(t>24.8&&t<26.6)st.push(PADS[t<25.6?2:3]);for(const X of st)for(const [sx,sy] of [[-640,-RH-46],[70,hutY()-50]])iceJet(sx,sy,X,LAV-6,sx>0?230:90)
  if(t>31.8&&t<34){const p=ARC(300),k=E(31.8,32.3,t);for(const [sx,sy] of [[-640,-RH-46],[70,hutY()-50]])iceJet(sx,sy,p[0]+40*sin(t*3),p[1]+20,sx>0?150:50,k)}
  if(t>21.5&&t<24.8)scorchtail(leap(21.7,-560,-1240,430,1.9),{len:640,mouth:.9,air:1,r:62});
  if(t>30.9){const u=t-31.3,fr=E(32.5,33.4,t);if(t<32.9){const g=sat((t-31)/1.75);scorchtail(s=>{const a=ARC(s),b=leap(31,-1700,-820,520,2.1)(s),m=E(.55,1,g);return[mix(b[0],a[0],m),mix(b[1],a[1],m)]},{len:mix(640,760,E(.55,1,g)),mouth:.9,air:1,r:62,stone:0})}else arch(t>33.15?1:0);if(t>32.4&&t<34.2)for(let i=0;i<16;i++){const p=ARC(i*46);puff(p[0],p[1]-20-60*(t-32.4),80+50*(t-32.4),i,.7*(1-(t-32.4)/1.8))}}
  for(const n in TRIP){const s=TRIP[n];if(t>s&&t<s+TEND){const p=hopP(t,s);ball(n,p[0],p[1],21,1,{mood:1,air:p[2]})}}
  if(t>=30.6&&t<37){const p=brRun(t);ball('br',p[0],p[1],21,1,{mood:t<33.4?1:3,air:p[2],run:p[2]?0:1})}
  if(DECK){ropeTo(-592,20,-606,LAV-10,0,4);for(let i=0;i<9;i++)line(-616,30+i*20,-594,30+i*20,K,6),line(-616,30+i*20,-594,30+i*20,'#d9a55a',3)}
  if(t>5.4&&t<8.9){const X=can9(t,0),Y=can9(t,1);if(t<8.4){canopy(X,Y,['#ffffff','#3c6fd0'],1.05);ball('kr',X,Y-20,21,1,{mood:3,gear:'band'})}const x2=can9(t-.4,0)+90,y2=can9(t-.4,1);canopy(x2,y2,['#ff9a2e','#2fa860'],1.05);ball('in',x2,y2-20,21,-1,{mood:3})}
  if(t>=40.4&&t<42){boom(-1180,-20,t-40.4,170,3);boom(-1260,-30,t-40.7,120,7)}chips(40.4,-1190,-10,30,BASALT,{v:480,w:80,stone:1})},
 under(t){lavaSplash(21.75,-560,1.4);lavaSplash(23.55,-1240,1.6);lavaSplash(31.1,-1700,1.4);lavaSplash(22.6,-935,1.2);for(const n in TRIP)for(let k=1;k<7;k++){const s=TRIP[n]+k*HD,q=t-s;if(q>0&&q<.3)puff(HOPS[k],LAV-20,40+80*q,k,.5*(1-q/.3))}},
 sfx:[[3.4,'thunder'],[5.6,'whoosh'],[10.4,'steam'],[12,'steam'],[21,'thunder'],[21.8,'roar'],[22.7,'crash'],[23.6,'splash'],[24.9,'steam'],[31.2,'splash'],[31.4,'roar'],[31.9,'steam'],[33.4,'crash'],[40.4,'mega'],[41.5,'grind']]})
function can9(t,k){const u=E(5.2,8.4,t);return k?mix(-1350,hutY()-8,u):mix(-560,-20,u)+40*sin(t*2)*(1-u)}
function iceJet(x0,y0,x1,y1,h,k=1){const P=[];for(let i=0;i<=22*k;i++){const u=i/22;P.push(mix(x0,x1,u)+4*u*sin(i*1.4-T*22),mix(y0,y1,u)-h*4*u*(1-u)+5*u*cos(i*1.1-T*19))}if(P.length<4)return;for(const [co,z] of [[K,27],['#7fd0ff',21],['#c9f2ff',13],['#ffffff',5]])curve(P,co,z);for(let i=0;i<18;i++){const u=(i/18+T*1.9)%1;if(u<k)dot(mix(x0,x1,u)+(rand(i)-.5)*40*u,mix(y0,y1,u)-h*4*u*(1-u)+16+46*rand(i*3)*u,3+4*rand(i*5),'#f2fdff','#5fa8dc',1.4)}if(k>=1)for(let i=0;i<6;i++)puff(x1+50*sin(i*2+T*3),y1-20-24*i,60+18*i,i,.55)}
// ---------- 10 ----------
const ARCHPATH=[[-2300,0],[-1272,0,'w'],[-1180,-90,'w'],[-1080,-212,'w'],[-913,-262,'w'],[-750,-212,'w'],[-650,-96,'w'],[-592,-4,'w'],[-560,0,'w'],[-560,-90]]
LV.push({num:'10',title:'HEAT IS POWER',L:10,dur:39,pal:'dawn',news:['ng','eg'],join:{ng:5.8,eg:6},
 cam:[[0,0,-250,.85],[3.4,-160,40,1.05],[5,900,-60,.95],[8,640,-120,1.0],[9.6,440,-400,1.1],[13,60,-560,1.2],[17,0,-260,.9],[19,-60,30,.95],[23,-820,-170,.95],[27,-600,-190,.95],[29,-820,-190,.9],[33,-300,-300,.85],[39,30,-370,.7]],
 build:{tank:8.8,core:12.4},erupt:()=>.4,lava:t=>214-10*E(3,8,t),
 crew:{ng:[[8,560,0,0,3],[10.4,'tank',60,'hammer'],[14,'core',70,'wrench',2],[31,'core',90,'cheer']],eg:[[8.2,600,0,0,3],[10.8,'tank',190,'wrench'],[14.4,'core',236,'crank',2],[31,'core',220,'cheer']],id:[[-3,'hut',-70,'scope'],[16,'hut',-40,'cheer'],[30.4,'hut',-60,'cheer']],de:[[-3,'fan',60,'wrench'],[3,460,0,'wrench',1]],fr:[[-3,'clinic',150,'tray'],[3,-100,0,'bucket',1],[20,-100,0,'cheer'],[24,'clinic',150,'tray']],gb:[[-3,'lab',230,0,1],[21,'lab',230,'cheer']],br:[[-3,'canteen',120,'tea',3],[24,'gate',150,0,2]],co:[[-3,'canteen',110,'pot']],in:[[-3,'canteen',160,'tray']],ph:[[-3,'gate',150,'crate'],[22,'gate',160,'push',2]],mx:[[-3,'gate',80,'crate'],[22,'gate',120,'push',2]]},
 hide:(n,t)=>(n==='ng'&&t<8)||(n==='eg'&&t<8.2),
 guns:[{k:'ca',n:'kr',x:-572,y:-RH-7,d:-1,ledge:1},{k:'gb',n:'tr',x:-96,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'ca',n:'ca',x:104,y:'0',d:1,both:1},{k:'us',n:'us',x:-560,y:-2*RH-7,d:-1,ledge:1},{k:'tesla',x:40,y:-5*RH-4,d:-1,both:1,s:.9,from:28.6}],
 horde:[{d:-1,path:ARCHPATH,from:-14,to:37,gap:.42,mix:[0,1,2,3],skin:['ash','rock','ash'],rate:[[3,1.4],[22,1.2],[28.6,3.4],[38,3.4]],by:['us','gb'],reach:2600,spread:34},{d:1,path:[[684,300],[676,-40]],from:2,to:37,gap:.6,mix:[0,1,2],skin:'lava',vc:1.2,rate:[[3,1]],by:['ca'],spread:20},{d:-1,path:[[-300,320],[-300,20]],from:2,to:26,gap:.8,mix:[0,1,2],skin:'lava',vc:1,spread:60},{d:1,path:[[260,320],[260,20]],from:3,to:26,gap:.8,mix:[0,1,2],skin:'lava',vc:1,spread:60}],
 sweeps:[[27.2,-700,800,'zap',2600,-40,400]],
 show:[[9.8,'WATER TANK','for the hot feet',[320,-544,240,136]],[13.6,'THE CORE','eats lava, makes lightning',[-150,-680,300,136]]],
 warn:[[3.6,'THE LEGS ARE MELTING!',0,300],[26.6,'LIGHTNING DECK!',1,300]],
 lines:[[2.6,'de','Why is the steel RED?',1.9],[6.2,'eg','We caught a small one!',2],[8.6,'ng','He is friendly. Mostly.',2],[11,'eg','Cold water DOWN the legs.',2.1],[15.2,'ng','Lava in. Power out.',2],[20.4,'de','Straight and cool.',1.8],[23.6,'mx','They use our statue!',2],[25.6,'eg','Hands off the metal!',1.6],[31.4,'us','Extra crispy.',1.7],[34.6,'gb','New lines. From ABOVE.',2.2]],
 spots:{ng:t=>t<8?[raft(t)+120,LAV-50]:null,eg:t=>t<8.2?[raft(t)+170,LAV-50]:null},
 shake:[[9.7,7],[13.3,8],[17,6],[27.2,16]],air:t=>({ember:.4}),
 back(t){arch(1)},
 mid(t){const h=E(1,4,t)*(1-E(16.4,20,t));if(h>0)for(const x of [-520,-330,-130,130,330,540]){push();alpha(h);box(x-17,30,34,LAV-10,'#ff5a1e');box(x-17,30,34,LAV-10,vert(30,LAV,'#ff8a2a00','#ffe27a'));lite(x,LAV*.7,110,'#ff6a1e',.9);pop()}if(t>16&&t<24)for(const x of [-520,-330,-130,130,330,540]){const k=E(16,17,t)*(1-E(22,24,t));line(x+22,24,x+22,LAV,'#7fd4ff',7*k+.1);steam(x,LAV-10,80,5,.7*k,230)}
  if(t>3&&t<13){const X=raft(t)+(t>9?1200*E(9,13,t):0),d=t>9?1:-1;scorchtail(s=>[X-20+(d>0?-s:s)*1,LAV-22-14*sin(T*6-s*.05)],{len:230,r:25,mouth:.2});push(X+145,LAV-10+4*sin(t*4));box(-70,-14,140,22,vert(-14,22,'#5a4a78','#241a3e'),K,3.6,5);for(let i=0;i<3;i++)poly([-50+i*36,-14,-40+i*36,-40,-28+i*36,-14],'#8a6ac0',K,2.6);if(t<8)ball('ng',-26,-16,21,-1,{mood:3});if(t<8.2)ball('eg',26,-16,21,-1,{mood:2});pop();ropeTo(X+80,LAV-20,X+4*0+40,LAV-24,4,4)}
  if(t>27.2&&t<28.6)for(let i=0;i<12;i++){const x=-560+i*105;lightning(x,30,x+(rand(F%60+i)-.5)*70,LAV-10,'#b98aff',1.2,i+floor(F/3),3);lite(x,60,110,'#b98aff',.6)}if(t>12.4+.9)lite(0,-4.5*RH,240,'#ffb02e',.35+.1*sin(t*4))},
 sfx:[[3,'steam'],[5.6,'splash'],[8.9,'grind'],[12.5,'grind'],[16.6,'steam'],[18.4,'steam'],[26,'charge'],[27.2,'zap'],[27.6,'zap'],[28,'zap'],[35,'thunder']]})
function raft(t){return keyed([[3,2300],[7.6,690],[60,690]],t,1)}
// ---------- Rocks from the sky ----------
const bombAt=(b,t)=>{const [t1,x,y,o={}]=b,d=1.15,q=t-(t1-d);if(q<0)return null;if(q<d){const u=q/d;return o.src?[mix(o.src[0],x,u),mix(o.src[1],y,u)-(o.arc??300)*4*u*(1-u),0]:[mix(x+(o.dx??640),x,u),mix(y-1500,y,u**1.35),0]}if(!o.out)return null;const v=(q-d)/(o.d??1);if(v>1)return null;const[X,Y]=o.out;return[mix(x,X,v),mix(y,Y,v)-(o.h??330)*4*v*(1-v),1]}
function bomb(b){const [t1,x,y,o={}]=b,r=o.r??34,p=bombAt(b,T);if(p){for(let i=9;i>0;i--){const e=bombAt(b,T-i*.035);if(e){lite(e[0],e[1],r*2.2*(1-i/11),'#ff7a1e',.5);dot(e[0],e[1],r*(1-i/11),i>5?'#c93a0c':'#ffb02e')}}lite(p[0],p[1],r*3.4,'#ff8a2a',.7);rock(p[0],p[1],r,T*5,['#6a4a58','#40283a','#1f1424'],floor(t1*7),1)}
 const q=T-t1;if(o.out){if(q>=0&&q<.5){shock(x,y,q,r*4,'#ffe0a0');sparkle(x,y,q,12,'#fff0c0',2)}const e=T-t1-(o.d??1);if(o.end!=='lava')boom(o.out[0],o.out[1],e,r*2,3)}else if(o.end!=='lava'){boom(x,y,q,r*2.1,5);chips(t1,x,y,16,['#8a7f98','#5a5070','#c98a4e'],{v:420,w:40,stone:1})}}
const bombSplash=b=>{const o=b[3]||{};if(o.end==='lava')lavaSplash(b[0]+(o.out?o.d??1:0),o.out?o.out[0]:b[1],1.3)}
const canY=x=>hutY()-170-300*sqrt(max(0,1-(x/690)**2))*.96
// holes in the parasol: [level, second, x, patched from level]
const HOLES=[[12,13,430,14],[13,27.6,-330,15],[13,27.9,-190,15]]
function parasolNow(lv,t){if(L<11||lv.parasol===0)return;const o=lv.parasol?.(t)||{};if(o.gone)return;const y=(o.y??hutY()-170)+(o.dy??0);push(o.x??0,y+170,o.tilt??0);c.translate(0,-170);parasol(o.k??1,0)
 if((o.k??1)>.98)for(const [l,s,x,p] of HOLES)if(L>l||L===l&&t>=s){const Y=-300*sqrt(1-(x/690)**2)*.96+34,fix=L>=p||l===13&&L===14&&t>17||l===12&&L===13&&t>36.4;if(fix){push(x,Y,x*.0007);box(-62,-34,124,72,vert(-34,72,'#3a3450','#1f1a30'),K,3.6,4);for(let i=0;i<9;i++)for(const v of [-38,34])line(-56+i*14,v-1,-56+i*14,v+9,'#ffe0a8',3);for(const d of [-13,13])dot(d,0,7,'#e8e0d0');box(-9,10,18,9,'#e8e0d0');pop()}else{blob([x-56,Y+2,x-30,Y-34,x-4,Y-24,x+30,Y-38,x+54,Y-4,x+36,Y+30,x+2,Y+24,x-34,Y+36],'#2a1424','#ff8a2a',5,.25);for(let i=0;i<5;i++)lite(x+(rand(i)-.5)*90,Y+(rand(i*3)-.5)*60,16,'#ff7a1e',.6+.4*sin(T*5+i))}}pop()}
// ---------- 11 ----------
const B11=[[3.4,980,192,{end:'lava',r:40}],[5,-1500,0,{r:36}],[6.4,-420,-3*RH-20,{r:32}],[7.7,130,-5*RH-20,{r:28}],[9.2,1150,192,{end:'lava',r:44}],
 [14.2,410,-1090,{out:[1240,192],end:'lava'}],[15.3,-380,-1100,{out:[-1420,0]}],[16.3,170,-1140,{out:[1020,-760],d:.7}],[17.3,-520,-1040,{out:[-1180,-800],d:.7}],[18.4,500,-1050,{out:[1500,192],end:'lava'}],[19.6,-140,-1150,{out:[-1600,0]}],[21.2,300,-1120,{out:[960,-560],d:.7}],[22.6,-440,-1080,{out:[-1100,-560],d:.7}],[24,120,-1145,{out:[1180,192],end:'lava'}],[25.2,-260,-1130,{out:[-1380,0]}]]
const BIG=29.6,dent11=t=>B11.reduce((s,b)=>s+(b[3].out&&t>b[0]?34*exp(-5*(t-b[0]))*cos((t-b[0])*16):0),0)+(t>BIG?t<30.5?150*E(BIG,30.2,t):150*exp(-4*(t-30.5))*cos((t-30.5)*13):0)
LV.push({num:'11',title:'ROCK RAIN',L:11,dur:38,pal:'violet',news:['th','vn'],join:{th:12.8,vn:12.9},
 cam:[[0,-60,-560,1.0],[2,60,-460,.66],[5.8,-160,-420,.72],[8.2,60,-560,.74],[10.4,0,-1100,.7],[13,0,-740,.72],[17,60,-700,.62],[21,-60,-760,.62],[25,0,-760,.68],[28,40,-1000,.7],[30.3,0,-900,.74],[31.2,240,-900,.56],[33.6,60,-640,.8],[35.4,0,-760,1.25],[38,0,-740,1.1]],
 erupt:t=>.9+.8*E(31.7,32,t)*(1-E(33,34,t)),parasol:t=>t<8.6?{gone:1}:t<12.6?{y:mix(-3100,hutY()-170,E(8.6,12.6,t)),tilt:.06*sin(t*2.6)*(1-E(12,12.6,t)),x:60*sin(t*1.3)*(1-E(11,12.6,t))}:{dy:dent11(t),tilt:t>26.6&&t<32?-.07*E(26.6,28,t)*(1-E(30.5,30.8,t))+.05*E(30.5,30.7,t)*(1-E(30.8,32,t)):.02*sin(t*1.2)},
 crew:{id:[[-3,'hut',-70,0,1],[9,'hut',-70,0,1],[13.4,'hut',-60,'cheer'],[25.6,'hut',-80,'pull',2],[31,'hut',-60,'cheer'],[33.6,'hut',-60,'pot',3]],th:[[13,'hut',30,'cheer',3],[25.4,'hut',36,'pull',2],[31,'hut',36,'cheer'],[33.6,'hut',36,'tea',3]],vn:[[13,'hut',-24,'cheer',3],[25.4,'hut',-30,'pull',2],[31,'hut',-20,'cheer'],[33.6,'hut',-14,'tea',3]],co:[[-3,'canteen',110,'pot'],[6.6,'canteen',150,0,1],[14,'canteen',110,'pot']],br:[[-3,'canteen',60,'tea',3],[6.6,'canteen',170,0,1],[14,'gate',150,'crate']],gb:[[-3,'lab',230,0,1],[14,'lab',230,'scope']],ng:[[-3,'core',70,'wrench']],eg:[[-3,'core',236,'crank']],mx:[[-3,'gate',80,'crate']],ph:[[-3,'gate',150,'crate']]},
 hide:(n,t)=>(n==='th'||n==='vn')&&t<12.95,
 guns:[{k:'ca',n:'kr',x:-572,y:-RH-7,d:-1,ledge:1},{k:'gb',n:'tr',x:-104,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'mg',n:'ca',x:112,y:'0',d:1},{k:'us',n:'us',x:-560,y:-2*RH-7,d:-1,ledge:1},{k:'tesla',x:70,y:-5*RH-4,d:1,both:1,s:.85}],
 horde:[{d:-1,path:ARCHPATH,from:-14,to:36,gap:.55,mix:[0,1,2,3],skin:['ash','rock','ash'],rate:[[3,1.8],[36,2]],by:['us','gb'],reach:2600,spread:34},{d:1,path:[[684,300],[676,-40]],from:2,to:36,gap:.7,mix:[0,1,2],skin:'lava',vc:1.2,rate:[[3,1.2]],by:['ca'],spread:20},{d:1,path:[[1900,-1000],[900,-820,'f'],[640,-760,'f']],from:3,to:32,gap:.5,mix:[6],skin:'lava',v:2.2,rate:[[5,1.8],[31,1.8]],by:['mg'],reach:2600,spread:200},{d:-1,path:[[-1900,-1000],[-900,-800,'f'],[-640,-740,'f']],from:3,to:32,gap:.6,mix:[6],skin:'lava',v:2.2,rate:[[5,1.6],[31,1.6]],by:['gb','us'],reach:2600,spread:200}],
 sweeps:[[5,-1620,-1380,'boom'],[16.3,-1540,-1300,'boom'],[17,880,1160,'boom',9e9,-960,-560],[18,-1330,-1030,'boom',9e9,-1000,-600],[20.6,-1720,-1480,'boom'],[21.9,820,1100,'boom',9e9,-760,-360],[23.3,-1240,-960,'boom',9e9,-760,-360],[26.2,-1500,-1260,'boom']],
 show:[[14.4,'GIANT PARASOL','rock proof, bat proof',[-560,-1160,1120,300]]],
 warn:[[2.4,'ROCKS FROM THE SKY!',0,300],[9.5,'THAT ONE IS HUGE!',0,300],[28.2,'BIG ONE!',0,300],[31.8,'RETURN TO SENDER!',1,300]],
 lines:[[1,'gb','Up. The line goes UP.',1.4],[6.9,'co','My soup!',1.4],[10.9,'th','Does anyone need shade?',2],[14.9,'vn','We build them big at home.',2],[19.2,'id','Bouncy!',1.4],[25.6,'th','Everybody, pull!',1.8],[33,'id','Right in the kettle.',1.8],[35.4,'vn','Tea under an umbrella. Nice.',2.1]],
 spots:Object.fromEntries(['th','vn'].map((n,i)=>[n,t=>t<12.95?[(i?-24:30)+60*sin(t*1.3)*(1-E(11,12.6,t)),mix(-3100,hutY()-170,E(8.6,12.6,t))+150]:null])),
 shake:[[3.4,10],[5,9],[6.4,16],[7.7,16],[9.2,10],[12.6,20],...B11.slice(5).map(b=>[b[0],7]),[29.6,18],[30.5,16],[31.7,20]],air:()=>({ember:.7}),
 back(t){arch(1)},
 mid(t){if(t>8.6&&t<12.95)for(const [i,n] of ['th','vn'].entries())ball(n,(i?-24:30)+60*sin(t*1.3)*(1-E(11,12.6,t)),mix(-3100,hutY()-170,E(8.6,12.6,t))+150,21,i?1:-1,{mood:3,gear:n==='vn'?'cone':undefined,air:31});if(t>12.6&&t<13.6)for(let i=0;i<10;i++)puff((i-4.5)*34,hutY()-10,40+60*(t-12.6),i,.6*(1-(t-12.6)))},
 front(t){for(const b of B11)bomb(b);if(t>28.2&&t<31.7){const u=E(28.2,BIG,t),dy=dent11(t),X=t<30.5?mix(700,30,u):30,Y=t<BIG?mix(-2900,-1170,(t-28.2)/(BIG-28.2)):-1170+dy;if(t<30.5){for(let i=8;i>0;i--)if(t<BIG){dot(X+i*22,Y-i*50,96*(1-i/10),i>4?'#c93a0c':'#ffb02e')}lite(X,Y,380,'#ff8a2a',.8);rock(X,Y,104,t*(t<BIG?3:.2),['#6a4a58','#40283a','#1f1424'],5,1)}}if(t>BIG&&t<BIG+.5)shock(30,-1100,t-BIG,560,'#ffe0a0')},
 under(t){B11.forEach(bombSplash)},
 over(t){if(t>30.5&&t<31.75){const u=(t-30.5)/1.25,X0=960+(30-cam.x)*cam.z,Y0=540+(-1170-cam.y)*cam.z,X1=1240-cam.x*.05*cam.z,Y1=330,q=(1-u*.72);for(let i=8;i>=0;i--){const e=max(0,u-i*.03),x=mix(X0,X1,e),y=mix(Y0,Y1,e)-420*4*e*(1-e),r=104*cam.z*(1-e*.78);if(i)dot(x,y,r*(1-i/10),i>4?'#c93a0ccc':'#ffb02ecc');else rock(x,y,r,t*8,['#6a4a58','#40283a','#1f1424'],5,1)}}if(t>31.75&&t<33.4){const X=1240-cam.x*.05*cam.z,q=t-31.75;boom(X,340,q,90,3);for(let i=0;i<14;i++){const a=i*TAU/14;puff(X+cos(a)*(60+170*q),300-90*q+sin(a)*(20+46*q),70,i,.7*(1-q/1.65))}}},
 sfx:[[2.2,'thunder'],[3.4,'splash'],[5,'boom'],[6.4,'crash'],[7.7,'crash'],[8.8,'whistle'],[12.6,'thud'],...B11.slice(5).map(b=>[b[0],'drum']),[28.2,'whistle'],[29.6,'thud'],[30.5,'whoosh'],[31.75,'mega']]})
// ---------- 12 ----------
const UP12=t=>560*(E(24.3,25.9,t)-E(33.4,36.4,t))
const FAT=t=>keyed([[2,-2500],[8.2,-1230],[17.4,-1190],[18.4,-1080],[21.6,-1080],[23.6,-1560],[24.7,-1560],[26.15,-215],[60,-215]],t,1),TAL=t=>keyed([[3,2600],[9.4,1240],[17.4,1230],[18.4,1100],[21.6,1100],[23.6,1560],[24.7,1560],[26.15,190],[60,190]],t,1)
const bugP=t=>t<10.9?[mix(-2500,-1300,(t-8.6)/2.3),-8,0]:t<11.55?(u=>[mix(-1300,FAT(11.5)-0,u),mix(-8,-600,u)-160*4*u*(1-u),-.4+.5*u])((t-10.9)/.65):t<12.4?(u=>[mix(FAT(11.5),-440,u),mix(-600,-8,u)-210*4*u*(1-u),-.25+.3*u])((t-11.55)/.85):[mix(-440,250,E(12.4,14.2,t)),-8,0]
function buggy(x,y,a,cr,o={}){push(x,y,a);for(const u of [-58,58]){dot(u,-20,31,'#2a2436',K,4);dot(u,-20,14,'#ffcf3a',K,3);for(let i=0;i<4;i++){const q=i*PI/2+x/28;line(u,-20,u+13*cos(q),-20+13*sin(q),K,2.4)}for(let i=0;i<8;i++){const q=i*TAU/8+x/28;dot(u+31*cos(q),-20+31*sin(q),4,'#2a2436')}}blob([-92,-34,-84,-62,-20,-66,10,-86,58,-82,92,-56,94,-34],vert(-86,54,'#2fae6a','#157a44','#0c4a2c'),K,4,.3);line(-40,-62,-26,-126,K,9);line(-26,-126,40,-124,K,9);line(40,-124,60,-80,K,9);line(-40,-62,-26,-126,'#ffcf3a',5);line(-26,-126,40,-124,'#ffcf3a',5);line(40,-124,60,-80,'#ffcf3a',5);cr?.forEach((n,i)=>ball(n,-6+i*44-10,-84,20,1,{mood:3}));if(o.load!==0)for(let i=0;i<2;i++){box(-90+i*22,-118,17,58,hor(-90+i*22,17,'#ff8a5a','#c9281e','#6a1418'),K,3,3);box(-93+i*22,-126,23,10,'#cfd8ea',K,2.6,2)}pop()}
LV.push({num:'12',title:'THE BASALT BROTHERS',L:12,dur:43,pal:'sulfur',news:['za','sa'],join:{za:12.5,sa:12.6},
 boss:{name:'THE BASALT BROTHERS',hp:[[4,1],[26.1,1],[26.4,.35],[27.3,.3],[28.2,0]]},up:UP12,lava:()=>176,
 cam:[[0,-120,-640,.95],[3,0,-380,.5],[8,-560,-330,.72],[10.4,-900,-330,.66],[12.4,-560,-330,.7],[14.4,120,-420,.75],[16.6,40,-260,.72],[18.6,0,-330,.54],[22,0,-330,.5],[24.2,0,-300,.48],[26.1,0,-500,.5],[27.4,0,-160,.62],[29.6,0,-200,.6],[32,0,-1110,.84],[34,0,-900,.7],[36.6,0,-500,.66],[43,40,-520,.72]],
 parasol:t=>({tilt:.02*sin(t*1.2)+(t>13&&t<14?.05*exp(-4*(t-13))*sin((t-13)*18):0)}),
 twist:t=>{const s=.02*sin(t*9)*E(18.6,19,t)*(1-E(21.2,21.8,t)),w=.012*sin(t*3)*E(25,26,t)*(1-E(35,36.4,t));return{A:{rot:s+w},B:{rot:s*1.4+w},C:{rot:s*1.4+w}}},
 crew:{id:[[-3,'hut',-60,'scope'],[13.4,'hut',-60,0,1],[26.6,'hut',-60,'cheer'],[30.4,'hut',-60,0,1],[37,'hut',-60,'cheer']],th:[[-3,'hut',36,'tea'],[8.6,'hut',36,0,1],[27,'hut',36,'cheer']],vn:[[-3,'hut',-14,'tea'],[8.6,'hut',-14,0,1],[27,'hut',-14,'cheer']],br:[[-3,'canteen',60,'tea',3],[9,'canteen',40,0,1],[29,'canteen',60,'cheer']],sa:[[14.3,300,0,'wrench',2],[24,340,0,'crank',2],[27,300,0,'cheer']],za:[[14.3,160,0,'wrench',2],[24,130,0,'crank',2],[27,160,0,'cheer']],de:[[-3,'fan',60,'wrench'],[15,440,0,'wrench',2],[24,460,0,'crank',2],[27,440,0,'cheer']],fr:[[-3,'clinic',150,'tray'],[15,-130,0,'wrench',2],[24,-150,0,'crank',2],[27,-130,0,'cheer']],eg:[[-3,'core',236,'crank'],[15.4,-330,0,'hammer',2],[24,-300,0,'crank',2],[27,-330,0,'cheer']],jp:[[-3,'hearth',230,'tea'],[15,20,0,'hammer',2],[27,20,0,'cheer']],mx:[[-3,'gate',80,'crate'],[15.2,-480,0,'hammer',2],[27,-480,0,'cheer']]},
 hide:(n,t)=>(n==='za'||n==='sa')&&t<14.3,
 guns:[{k:'ca',n:'kr',x:-572,y:-RH-7,d:-1,ledge:1},{k:'gb',n:'tr',x:-104,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'mg',n:'ca',x:112,y:'0',d:1},{k:'us',n:'us',x:-560,y:-2*RH-7,d:-1,ledge:1},{k:'tesla',x:70,y:-5*RH-4,d:1,both:1,s:.85}],
 horde:[{d:-1,path:ARCHPATH,from:-14,to:2.4,gap:.5,mix:[0,1,2,3],skin:['ash','rock','ash'],rate:[[3,1.4],[8,1]],by:['us','gb'],reach:2600,spread:34},{d:-1,path:[[-2600,0],[-1290,0]],from:-2,to:40,gap:.45,mix:[0,1,2,3],skin:['ash','rock'],hold:1,rate:[[10,1],[29,2.4],[42,2.4]],by:['us','gb'],reach:2600,spread:180}],
 sweeps:[[8.75,-1250,-560,'knock',900],[11,-1500,-1270,'knock']],
 bossShots:[[5.4,8,.3,['us','gb']],[10.4,17.4,.32,['us','gb','mg']],[19,21,.3,['us','gb','mg']]],aim:t=>floor(t*3)%2?[FAT(t),LAV-430,150]:[TAL(t),LAV-430,150],
 show:[[17,'SKY JACKS','up, in a big hurry',[-580,20,1240,150]]],
 warn:[[4.6,'THOSE HILLS HAVE LEGS!',0,300],[18.6,'THEY ARE FOLDING US!',0,300],[24.4,'UP! UP! UP!',1,300],[26.4,'OOPS.',1,300]],
 lines:[[1.6,'id','Were those hills always there?',2],[9.2,'br','Hey! I liked that statue!',1.9],[13.3,'za','Nice helmet, big guy!',1.8],[15,'sa','You need taller legs.',1.8],[20.8,'us','Bullets just tickle them!',1.8],[22.8,'gb','They are backing up. For a run.',1.9],[29.4,'za','They hit it off.',1.8],[31.2,'id','Can we go down now? Please?',2.2],[38,'vn','I can see my house. Again.',2.1]],
 spots:{za:t=>t<14.3?[bugP(t)[0]-10,bugP(t)[1]-100]:null,sa:t=>t<14.3?[bugP(t)[0]+34,bugP(t)[1]-100]:null},
 shake:[[3.6,8],[4.8,9],[6,10],[7.2,11],[8.7,24],[11.5,12],[12.4,14],[13,16],[18.5,16],[19.4,12],[20.3,12],[21,10],[25,10],[25.5,12],[26.15,36],[27.3,18],[28.1,24],[36.4,14]],air:()=>({ember:.6}),
 back(t){if(t<8.7)arch(1);jacksArt()},
 mid(t){
  if(t>8.6&&t<14.3)buggy(...bugP(t),['za','sa']);else if(t>=14.3)buggy(250,-8,0,[],{load:t<17?1:0});if(t>15&&t<24)for(const x of [-520,-330,-130,130,330,540])if(floor(t*4+x)%3===0)sparkle(x,60,(t*4+x)%1*.5,6,'#ffe0a0',1.4)
  if(t>8.7&&t<10.8){chips(8.7,-913,-240,40,STONE,{v:520,w:260,stone:1,d:2});const q=t-8.7;for(let i=0;i<9;i++){const u=i/8,p=ARC(760*u);rock(p[0],Math.min(LAV+130,p[1]+30+520*q*q*(.7+.08*i)),44,q*(i%2?3:-3),STONE,i,0)}}},
 front(t){if(t>12&&t<15)bomb([13,430,-1080,{src:[1130,-520],arc:260,r:42}]);chips(13,430,-1060,18,['#ff7a5a','#ffe08a','#c9283a'],{v:380,w:60})},
 under(t){if(t<2)return;const w=(x0,sp)=>sin(t*sp),lz=LAV,b=27.4,dead=E(b,b+1.6,t);
  if(t<29.4){const st=t>26.15&&t<b+.4,f=FAT(t),h=TAL(t),k=2.7,yf=lz-215+(t<8.2?12*abs(sin(t*2.6)):t>24.7&&t<26.15?30*sin((t-24.7)*13):0),yh=lz-240+(t<9.4?12*abs(sin(t*2.4)):t>24.7&&t<26.15?30*sin((t-24.7)*12):0)
   const grip=E(18.2,18.6,t)*(1-E(21.4,21.9,t)),run=t>24.6&&t<26.15?1:0
   let L1=[f-330,yf+200],R1=[f+330,yf+170];if(t>7.9&&t<9.6){const e=E(7.9,8.4,t),s=E(8.55,8.72,t),SF=[f+267,yf-121],p=swing(SF,R1,[f+120,-640],e,-PI/2);R1=swing(SF,swing(SF,p,[f+420,-240],s),R1,E(9.1,9.6,t))}if(t>12.4&&t<18.1){const e=max(0,t-12.8)%1.6,z=E(12.4,12.8,t)*(1-E(17.6,18.1,t)),q=t>12.8&&t<17.6?E(.1,.6,e)-E(.8,1,e):0;R1=swing([f+267,yf-121],R1,[f+440,-300*q],z)}if(grip>0)R1=[mix(R1[0],-600,grip),mix(R1[1],10,grip)]
   const rn=E(24.35,24.7,t);if(rn>0&&t<26.15){L1=swing([f-267,yf-121],L1,[f-560,yf-40],rn);R1=swing([f+267,yf-121],R1,[f+600,yf-150],rn)}
   let L2=[h-350,yh+230],R2=[h+350,yh+210];if(t>11.2&&t<13){const e=E(11.2,11.7,t),z=E(11.78,11.92,t)*(1-E(12.5,13,t)),b=1-E(12.5,13,t);R2=swing([h+169,yh-157],[h+350,yh+210],[mix(h-60,h-330,z),mix(-620,-440,z)],e*b,-PI/2)}if(grip>0)L2=[mix(L2[0],684,grip),mix(L2[1],10,grip)];if(rn>0&&t<26.15){L2=swing([h-169,yh-157],L2,[h-520,yh-190],rn);R2=swing([h+169,yh-157],R2,[h+480,yh-60],rn)}
   if(t>26.15){const z=E(26.15,26.5,t);L1=[mix(f-560,f-470,z),mix(yf-40,yf+90,z)];R1=[mix(f+600,f+230,z),mix(yf-150,yf+200,z)];L2=[mix(h-520,h-210,z),mix(yh-190,yh+200,z)];R2=[mix(h+480,h+430,z),mix(yh-60,yh+50,z)]}
   if(dead<1){push();golem(f,yf,{kind:'fat',s:k,hL:L1,hR:R1,lean:t>26.15?-.12:run?.16:.05*w(0,2)*(t<8?1:.3),tilt:t>11.5&&t<12.4?.3*exp(-3*(t-11.5)):0,mouth:t>26.15?1:.35+.3*w(0,3),glow:1-dead,star:st?1:0});golem(h,yh,{kind:'tall',s:k,hL:L2,hR:R2,lean:t>26.15?.12:run?-.16:.04*w(1,1.8),mouth:t>26.15?1:.35+.3*w(1,2.6),glow:1-dead,star:st?1:0});pop();if(t>11.3&&t<11.85)rock(TAL(t)-60,-680,42,1,['#6a4a58','#40283a','#1f1424'],5,1)}}
  if(t>26.15&&t<26.9){shock(-10,lz-420,t-26.15,760,'#ffe0a0');sparkle(-10,lz-420,t-26.15,34,'#fff0c0',5)}
  if(t>28.1&&t<31){const q=t-28.1;for(let i=0;i<18;i++){const s=i%2?1:-1,x0=s*(60+190*rand(i*3)),y0=lz-560+500*rand(i*7),Y=y0-120*q+560*q*q;if(Y<lz+80)rock(x0+s*130*q*rand(i),Y,44+44*rand(i*5),q*(i%3-1)*3,i%2?['#8f7fa0','#5d4e74','#2f2644']:['#8a949e','#565f70','#2b3040'],i,.2)}for(let i=0;i<10;i++)puff((i-4.5)*120,lz-60-160*q,180+130*q,i,.7*(1-q/2.9))}
  for(let i=0;i<6;i++)lavaSplash(28.5+i*.16,(i-2.5)*140,1.7);lavaSplash(3.6,FAT(3.6)+100,1);lavaSplash(6,FAT(6)+100,1);lavaSplash(6.6,TAL(6.6)-100,1);for(let i=0;i<5;i++)lavaSplash(9.4+i*.1,-1130+i*110,1);lavaSplash(24.9,-1400,1.4);lavaSplash(25.1,1400,1.4)},
 sfx:[[3.6,'thud'],[4.8,'thud'],[6,'thud'],[7.2,'thud'],[8.7,'crash'],[9.3,'engine'],[11.5,'thud'],[13,'crash'],[15.4,'grind'],[16.4,'grind'],[18.5,'grind'],[19.4,'roar2'],[24.4,'grind'],[25,'thud'],[25.5,'thud'],[26.15,'mega'],[28.1,'crash'],[28.6,'splash'],[34,'winch'],[36.4,'thud']]})
// ---------- 13 ----------
function hull(x,y,s,o={}){ // a riveted iron boat, bow to the left
 push(x,y,o.rot??.03*sin(T*1.6+x*.01),(o.flip?-s:s),s);const C=o.co||['#6a3f48','#3a1c28','#190a14']
 if(!o.nosail){line(20,-60,20,-430,K,16);line(20,-60,20,-430,'#7a4a34',10);const q=14*sin(T*1.8+x);blob([14,-404,-120-q,-380,-150-q,-250,-110-q,-140,14,-130],vert(-404,280,...(o.sail||['#3a3450','#241f38','#161226'])),K,4.6,.2);for(let i=0;i<4;i++)poly([-140-q+i*30,-168+i*8,-124-q+i*30,-120-14*(i%2),-108-q+i*30,-158+i*8],'#241f38',null);const ex=-70-q*.6,ey=-272;dot(ex,ey,34,'#e8e0d0',K,3);box(ex-17,ey+18,34,24,'#e8e0d0',K,3,4);for(const d of [-13,13])dot(ex+d,ey,9,'#ff7a1e',K,2);for(let i=0;i<3;i++)line(ex-9+i*9,ey+26,ex-9+i*9,ey+40,K,2.4);poly([ex-34,ey-24,ex-22,ey-62,ex-8,ey-34,ex,ey-70,ex+8,ey-34,ex+22,ey-62,ex+34,ey-24],'#ff8a2a',K,3);flagOf2(20,-430)}
 blob([-250,-78,-180,-62,150,-62,210,-96,196,-10,150,60,-170,60,-214,0],vert(-96,150,...C),K,5.4,.25);poly([-250,-80,-330,-40,-226,-8],vert(-80,72,'#cfd8ea','#6a7890'),K,4.6);for(let i=0;i<8;i++)for(let j=0;j<2;j++)dot(-176+i*48,-40+j*46,4,'#d9a0a0',K,1.4);for(let i=0;i<3;i++){dot(-120+i*100,-16,15,'#1a0a14',K,3.4);lite(-120+i*100,-16,34,'#ff7a1e',.8);dot(-120+i*100,-16,8,'#ff9a2a')}box(-190,-76,350,12,'#a8703e',K,3,3)
 if(o.crew!==0)for(let i=0;i<(o.n??4);i++){push(-140+i*66,-74,0,1,1);zed(i%3,i+3,92,0,{still:1,coat:'ash'});pop()}if(o.hat){push(116,-66,0,-1,1);zed(3,2,150,0,{still:1,coat:'rock'});poly([-44,-140,44,-140,30,-168,0,-186,-30,-168],'#1f1a30',K,4);dot(0,-158,8,'#ffd24a',K,2);pop()}pop()}
const flagOf2=(x,y)=>{poly([x,y,x+60+8*sin(T*4),y+14,x,y+30],'#c9281e',K,3)}
function ironclad(x,y,cr){push(x,y+4*sin(T*2),.02*sin(T*1.8));for(let i=0;i<2;i++){box(-120+i*70,-190,36,110,hor(-120+i*70,36,'#e8eef8','#a9b8d0','#5d6d88'),K,4,3);box(-124+i*70,-196,44,20,i?'#5ab0e8':'#e23a48',K,3.4,3);for(let j=0;j<4;j++){const e=(T*.9+j/4+i*.3)%1;puff(-100+i*70-160*e,-210-150*e,40+70*e,j,.6*(1-e))}}
 box(-170,-96,230,40,'#dfe6f0',K,4,6);for(let i=0;i<4;i++)dot(-140+i*52,-76,11,'#ffd98a',K,3)
 blob([-250,-60,240,-60,320,-24,250,40,-210,60,-262,0],vert(-60,120,'#8fa6cc','#3c5480','#14203c'),K,5.4,.22);poly([232,-58,392,-6,240,36],vert(-58,96,'#ffe08a','#c98a1e'),K,5);curve([190,2,226,22,262,6],K,6);dot(214,-28,13,'#fff',K,3.4);dot(218,-28,5.5,K);for(let i=0;i<9;i++)dot(-216+i*46,-34,4,'#ffffffaa',K,1.4)
 dot(-206,6,64,null,K,14);dot(-206,6,64,null,'#c9622a',8);for(let i=0;i<8;i++){const a=i*TAU/8+T*6;line(-206,6,-206+66*cos(a),6+66*sin(a),K,9);line(-206,6,-206+66*cos(a),6+66*sin(a),'#e8a23a',5)}dot(-206,6,13,gold,K,3)
 const im=I.g_ph,h=74,w=h*im.width/im.height;push(140,-92);c.drawImage(im,-w*.4,-h*.6,w,h);box(-14,0,28,36,'#5d6a86',K,3,3);pop();flagOf('pl',-60,-150,40,{pole:52});flagOf('ar',30,-150,40,{pole:52,sd:3});cr?.forEach((n,i)=>ball(n,40+i*48,-80,21,1,{mood:3}));pop()}
const CL=t=>keyed([[13,-2700],[16,-900],[18.5,560],[19.6,700],[21,640],[23,560],[25.2,560],[33,560],[36,300],[60,300]],t,1)
const S1x=t=>keyed([[1.6,2700],[7.4,960],[60,960]],t,1),S2x=t=>keyed([[2.4,3300],[9,1640],[22.2,1640],[24.5,1330],[60,1330]],t,1),S3x=t=>keyed([[4,4000],[14,2250],[26,2180],[28.4,1840],[60,1840]],t,1)
LV.push({num:'13',title:'LAVA PIRATES',L:13,dur:41,pal:'sea',news:['pl','ar'],join:{pl:16.4,ar:16.6},wind:.6,
 cam:[[0,60,-700,.9],[3,900,-260,.6],[7.6,700,-150,.8],[12.6,680,-120,.95],[14.4,-900,-60,.8],[16.6,-300,0,.9],[18.6,700,20,.95],[20.6,900,-60,.85],[24.4,1100,-60,.85],[26.6,800,-400,.55],[28.4,300,-700,.62],[30.4,1160,-190,.82],[33.2,1080,-170,.95],[35.8,300,-560,.62],[41,0,-600,.62]],
 lava:()=>158,fan:t=>t>32&&t<34.4?1.2:.4,
 crew:{id:[[-3,'hut',-60,'scope'],[8.4,'hut',-60,0,1],[19,'hut',-60,'cheer'],[27.4,'hut',-60,0,1],[34,'hut',-60,'cheer']],th:[[-3,'hut',36,'tea'],[27.5,'hut',36,0,1],[34,'hut',36,'cheer']],vn:[[-3,'hut',-14,'tea'],[27.5,'hut',-14,0,1],[34,'hut',-14,'cheer']],mx:[[-3,'gate',80,'crate'],[8.2,600,0,'saw',2],[19,560,0,'cheer'],[24,'gate',80,'crate']],ph:[[-3,'gate',150,'crate'],[8.6,540,0,'hammer',2],[19,520,0,'cheer'],[24,'gate',150,'crate']],de:[[-3,'fan',60,'wrench'],[31.6,'fan',180,'pull',2]],gb:[[-3,'lab',230,0,1],[4,'lab',236,'scope']],za:[[-3,160,0,'wrench'],[9,480,0,'hammer',2],[20,200,0,'cheer'],[25,'core',150,0,2]],sa:[[-3,300,0,'wrench'],[20,320,0,'cheer'],[25,'tank',120,'wrench']],pl:[[36,250,0,'cheer',3],[37.4,60,0,'crate',3,'crate']],ar:[[36,310,0,'cheer',3],[37.4,-60,0,'cheer',3]]},
 hide:(n,t)=>(n==='pl'||n==='ar')&&t<36,
 guns:[{k:'ca',n:'kr',x:-572,y:-RH-7,d:-1,ledge:1},{k:'gb',n:'tr',x:-104,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'gb',n:'ca',x:112,y:'0',d:1},{k:'us',n:'us',x:-560,y:-2*RH-7,d:-1,ledge:1},{k:'tesla',x:70,y:-5*RH-4,d:1,both:1,s:.85}],
 horde:[{d:-1,path:[[-2600,0],[-1290,0]],from:-2,to:40,gap:.6,mix:[0,1,2,3],skin:['ash','rock'],hold:1,rate:[[3,1.4],[40,1.4]],by:['us','gb'],reach:2600,spread:180},{d:1,path:[[900,-66],[664,-6,'w'],[600,-6,'w']],from:8.2,to:18.3,gap:.32,mix:[0,1,2],skin:'ash',v:.9,rate:[[9.4,2.6],[18.4,2.8],[19,3]],by:['ca','gb','tesla'],reach:1400,spread:20},{d:1,path:[[1440,154],[716,154]],from:30,to:32.6,gap:.1,mix:[0,1,2,3],skin:['ash','rock'],v:1.7,spread:60}],
 sweeps:[[18.7,640,1200,'knock',1600],[33,1800,700,'sonic',1500]],
 bossShots:[[4,7.6,.35,['gb']],[24.6,30,.3,['gb','ca']]],aim:t=>t<8?[S1x(t),20,120]:[S3x(t),-20,170],
 show:[[17.2,'THE IRONCLAD','it bites',[-260,-120,640,250]],[36.6,'STEEL PLATES','thank you, pirates',[-560,-1160,1120,300]]],
 warn:[[3.2,'LAVA PIRATES!',0,300],[8.6,'THEY ARE BOARDING!',0,300],[26.4,'INCOMING!',0,300],[30.6,'STUCK!',1,300]],
 lines:[[1.2,'gb','Sails? On LAVA?',1.7],[10.4,'mx','Cut the ropes! Cut them all!',2],[15.2,'pl','Excuse us! Coming through!',1.8],[19.4,'ar','That boat had no brakes.',1.8],[22.2,'pl','Hold still, please.',1.6],[28.6,'th','My beautiful parasol!',1.8],[29.6,'se','Freeze the road, not the boat.',1.9],[33.4,'de','Goodbye. Mind the wind.',1.8],[37.2,'ar','A sail makes a fine patch.',2.1]],
 spots:{pl:t=>t<36&&t>13?[CL(t)+40,LAV-90]:null,ar:t=>t<36&&t>13?[CL(t)+88,LAV-90]:null},
 shake:[[7.6,10],[8.2,7],[18.6,26],[19.2,14],[24.5,22],[26.2,8],[27.6,18],[27.9,14],[30.5,10],[33,8]],air:()=>({ember:.5}),
 mid(t){if(t>8&&t<18.7)for(const [a,b,u,v,s] of [[880,-300,612,-RH-20,8],[850,-90,660,-4,8.2],[960,-80,664,6,8.4]]){const e=E(s,s+.35,t),cut=E(12.4+(s-8)*7,12.6+(s-8)*7,t);if(s===8&&cut>=1)continue;ropeTo(a+(S1x(t)-960),b,mix(a,u,e),mix(b,v,e),12,6);dot(mix(a,u,e),mix(b,v,e),9,'#8b97b0',K,3)}
  if(t>28.2&&t<30.6)for(const [sx,sy,h] of [[640,-RH-46,190],[150,hutY()-50,60]])iceJet(sx,sy,1560+50*sin(t*3),LAV-4,h,E(28.2,28.7,t))},
 front(t){const st=E(29.4,30.6,t);if(t>28.8){const pad=(u,k,w,sd)=>{if(k<=0)return;push(u,LAV+8+3*sin(t*1.3+sd));blob([-w*k,4,-w*.7*k,-14*k,-w*.1*k,-19*k,w*.6*k,-15*k,w*k,2,w*.7*k,24*k,0,32*k,-w*.7*k,22*k],vert(-19,50,'#d6e6f0','#7d8ea2','#3c4658'),K,4.4,.3);line(-w*.5*k,-10*k,w*.3*k,-12*k,'#ffffffaa',4*k);pop()};for(let i=0;i<13;i++)pad(1420-i*62,E(28.9+i*.09,29.4+i*.09,t),42,i);for(let i=0;i<7;i++)pad(1500+i*108,E(29.2+i*.05,30+i*.05,t)*1.35,58,i+20);if(st>0)steam(1500,LAV-10,700,8,.45*(1-E(33,36,t)*.7),170)}
  if(t>26.2&&t<29){bomb([27.6,-330,-1110,{src:[2140,-160],arc:520,r:44}]);bomb([27.9,-190,-1130,{src:[2180,-160],arc:560,r:38}])}},
 under(t){
  const x3=S3x(t),stuck=E(29.4,30.6,t);if(t>4)hull(x3,LAV-14-6*sin(t*1.4)*(1-stuck),1.35,{hat:1,n:t>30.4?0:5,rot:stuck?.09*stuck:undefined,co:['#51456a','#2e2444','#130d22']})
  const x2=S2x(t),k2=t-24.5;if(t>2.4&&k2<3)hull(x2,LAV-6+(k2>0?90*k2*k2:0),1,{rot:k2>0?-.12-.3*k2:undefined,n:4});if(k2>0)chips(24.5,1260,60,30,['#8a5a5a','#5a2f38','#a8703e'],{v:460,w:70})
  const x1=S1x(t),k1=t-18.6;if(t>1.6&&k1<0)hull(x1,LAV-6,1,{n:4});else if(k1<2.6){for(const s of [-1,1]){clip(s<0?x1-900:x1,-900,900,1500);hull(x1+0,LAV-6+110*k1*k1,1,{rot:s*.32*k1,n:0,nosail:s<0});pop()}}chips(18.6,900,40,40,['#8a5a5a','#5a2f38','#a8703e'],{v:560,w:110,d:1.8});if(k1>0&&k1<.7){shock(880,40,k1,460,'#ffe0a0');sparkle(880,40,k1,24,'#fff0c0',4)}
  if(t>13){const X=CL(t);if(t>21.6&&t<24.6){const e=E(21.6,22.1,t);ropeTo(X+150,LAV-130,mix(X+150,x2-190,e),mix(LAV-130,LAV-60,e),t>22.2?2:14,6)}ironclad(X,LAV-10,t<36?['pl','ar']:[])}
  lavaSplash(18.7,880,2);lavaSplash(19,1020,1.5);lavaSplash(24.6,1280,1.8);lavaSplash(16.2,-760,.8);lavaSplash(17.2,-160,.8)},
 sfx:[[2.8,'horn'],[8.1,'whoosh'],[8.3,'whoosh'],[9.6,'chop'],[12.4,'chop'],[14.2,'horn'],[16,'engine'],[18.6,'mega'],[19.2,'splash'],[21.7,'whoosh'],[24.5,'crash'],[26.4,'boom'],[27.6,'crash'],[28.4,'steam'],[29.4,'steam'],[32.4,'wind'],[33,'whoosh'],[36.8,'hammer']]})
// ---------- 14 ----------
const KINGX=1230
LV.push({num:'14',title:'TOO QUIET',L:14,dur:39,pal:t=>t>30?'king':'still',news:[],
 cam:[[0,0,-560,.62],[4,700,20,.8],[8.4,-300,-20,.82],[12,-160,-300,.95],[16.4,20,-760,.8],[19.4,-10,-90,1.55],[23.6,40,-120,1.5],[25.4,1000,0,1.05],[28.6,1080,-40,1.05],[31,900,-160,.8],[34,800,-220,.72],[36,300,-560,.72],[39,300,-520,.68]],
 cool:t=>.97*E(1.6,13,t)*(1-.75*E(29.2,34,t)),erupt:t=>.3*(1-E(0,6,t))+1.2*E(29.4,31,t),fan:()=>.2,
 crew:{id:[[-3,'hut',-60,'scope'],[13.4,-60,0,0,0],[18,-56,0,'pot',2],[23.6,-56,0,0,1],[25,-56,0,'pot',3],[29.6,'hut',-60,0,1]],jp:[[-3,'hearth',230,'tea'],[18,60,0,'tea',3],[29.6,'hearth',150,0,1]],br:[[-3,'canteen',60,'tea',3],[4,-540,0,0,1],[14,'canteen',60,'cheer']],gb:[[-3,'lab',230,0,1],[6,470,0,0,1],[14,'lab',230,'scope']],th:[[-3,'hut',36,'cheer'],[14.4,'hut',36,'hammer']],vn:[[-3,'hut',-14,'cheer'],[14.4,'hut',-14,'hammer']],pl:[[-3,360,0,'hammer'],[23.4,760,150,0,2],[24.2,1040,150,0,2],[27.6,1070,150,'cheer',3],[28.9,1000,150,0,1],[29.4,680,150,0,1,0,2],[30.4,560,0,0,1]],ar:[[-3,420,0,'wrench'],[23.4,700,150,0,2],[24.4,980,150,0,2],[27.8,990,150,'cheer',3],[28.8,930,150,0,1],[29.3,640,150,0,1,0,2],[30.4,500,0,0,1]],za:[[-3,160,0,'wrench'],[14,'core',150,'wrench']],sa:[[-3,'tank',120,'wrench']]},
 hide:(n,t)=>(n==='pl'||n==='ar')&&t>=22.6&&t<30.6,
 guns:[{k:'idle',n:'kr',x:-572,y:-RH-7,d:-1,ledge:1},{k:'idle',n:'tr',x:-104,y:'0',d:-1},{k:'idle',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'idle',n:'ca',x:112,y:'0',d:1},{k:'idle',n:'us',x:-560,y:-2*RH-7,d:-1,ledge:1}],
 horde:[{d:1,path:[[2600,152],[-2900,152]],from:-6,to:8,gap:.12,mix:[0,1,2,3,0],skin:['ash','rock','lava','ash'],v:7,spread:140}],
 show:[[15.2,'PATCHED UP','sail cloth and steel',[-560,-1160,1120,300]]],
 warn:[[3,'THEY ARE RUNNING!',0,300],[29.9,'THAT IS A CROWN!',0,300],[34.6,'THE LAVA KING',0,300]],
 lines:[[5.6,'gb','They did not even look at us.',2],[8.6,'br','They are running AWAY.',2],[11,'br','From what?',1.4],[13.4,'eg','The lava is falling asleep.',2],[18.2,'jp','Quiet nights need noodles.',2],[21.3,'id','Hey! Who is dripping on me?',2],[23.4,'jp','Steam goes up, rain comes down.',2.2],[26,'pl','Gold! And crystals!',1.7],[28,'ar','Why is it warm?',1.4],[36.4,'id','Noodles later.',1.8]],
 spots:Object.fromEntries(['pl','ar'].map((n,i)=>[n,t=>t>=22.6&&t<30.6?plP(t,i):null])),
 shake:[[2,4],[28.9,8],[29.6,18],[31,22],[32.2,20],[34.2,34],[35.4,12]],air:t=>({ash:.25,ember:E(30,32,t)}),
 dark:t=>.3*(1-E(29.6,30.4,t)),lamps:t=>[...lampRow(.9),[-20,-60,260,1,'#ffb03a'],[KINGX,60,300,.8*E(24,25,t),'#ffd24a']],
 mid(t){if(t>14){ // the last warm crack, the pot and the drip
   push(-6,0);poly([-44,2,-20,-14,14,-16,40,2],'#3a2a3a',K,3);lite(0,-10,80,'#ff8a2a',.7);for(let i=0;i<4;i++)flame(-20+i*13,-6,16,30+8*sin(t*8+i),i);line(-40,-4,-26,-46,K,6);line(40,-4,26,-46,K,6);blob([-38,-70,-32,-36,0,-30,32,-36,38,-70],vert(-70,40,'#5d6a86','#2f3a56'),K,4,.4);box(-44,-76,88,9,'#cfd8ea',K,3,3);for(let i=0;i<4;i++)puff(-14+i*9,-90-((t*50+i*40)%150),26+14*(i%2),i,.5);pop()
   for(let i=0;i<5;i++){const s=19.6+i*.62,q=t-s;if(q>0&&q<.42){const y=-RH+20+(RH-62)*(q/.42)**2;blob([-56-4,y,-56,y-14,-56+4,y,-56,y+6],'#9fe0ff',K,2,.5)}if(q>.42&&q<.7)for(let j=0;j<5;j++)dot(-56+(j-2)*9*(q-.42)*8,-48-30*(q-.42)*5+200*(q-.42)**2*3,3,'#bfeaff',K,1.2)}}
  if(t>=22.6&&t<30.6)for(const [i,n] of ['pl','ar'].entries()){const p=plP(t,i);ball(n,p[0],p[1],21,t>28.7?-1:1,{mood:t>28.6?1:t>27.4?3:2,run:1})}},
 under(t){
  if(t>13){const rise=E(29.2,33.6,t),y=mix(LAV+640,LAV-30,rise);if(t>28.8){for(let i=0;i<12;i++){const a=i*TAU/12;rock(KINGX+cos(a)*(150+190*rise),LAV+10-20*rise+30*sin(a),38+16*(i%3),i,['#5a505c','#332d38','#1c1822'],i,.8)}}
   const hand=E(33.2,34.1,t);lavaKing(KINGX,y,{s:2.2,hL:[mix(KINGX-760,640,hand),mix(LAV+420,-6,hand)-300*sin(hand*PI)],hR:[KINGX+800,t>31?mix(LAV+500,LAV-260,E(31,32,t)):LAV+600],mouth:t>34.6?.9:.1,eyes:t>28.6?1:0,lean:0,core:0})}
  for(const [s,x] of [[29.7,KINGX-200],[30.6,KINGX+260],[31.4,KINGX+520],[32.6,KINGX-420],[33.3,840]])lavaSplash(s,x,1.7)},
 sfx:[[1.6,'eerie'],[3.6,'grind'],[14.8,'hammer'],[16,'hammer'],[19.6,'drip'],[20.3,'drip'],[28.6,'eerie'],[29.6,'crash'],[31,'crash'],[32.6,'roar'],[34.1,'mega']]})
function plP(t,i){const x=keyed(i?[[22.6,520],[24.4,960],[28.8,980],[30.4,590]]:[[22.6,580],[24.2,1040],[28.7,1060],[30.3,600]],t,1);return[x+0,x>660?LAV-8:mix(-7,LAV-8,sat((x-560)/90)),0]}
// ---------- MAX ----------
const KX=t=>keyed([[0,1500],[8.6,1440],[10,1330],[12.6,1420],[15.6,1290],[21.6,1290],[22.6,1560],[24.4,1420],[27.4,1420],[33,1400],[41,1010],[80,1010]],t,1)
const FIST=[110,-905],UPM=t=>300*(E(14.7,16.1,t)-E(17,20.9,t)**.8)+(t>17&&t<21.4?7*sin(t*31):0)
const jacksArt=()=>{if(UP>1)for(const x of [-520,-330,-130,130,330,540]){const h=UP*.92;box(x-11,40,22,h,hor(x-11,22,'#ffe08a','#e8a02e','#8a5a12'),K,3);for(let i=0;i<8;i++)box(x-15,40+h*(i+.5)/8,30,9,'#c9281e',K,2.4,2)}}
function crownArt(x,y,r,s){push(x,y,r,s);box(-90,-14,180,30,gold,K,5,6);for(let i=0;i<7;i++){const X=-84+i*28,h=54+36*sin((i+.5)/7*PI);poly([X-14,-12,X-4,-12-h*.7,X+2,-12-h,X+9,-12-h*.6,X+14,-12],vert(-96,90,'#8a5ac0','#2a1440'),K,4)}for(let i=0;i<4;i++)dot(-60+i*40,1,8,['#ff4a4a','#4affd0','#ff4a4a','#4affd0'][i],K,2.6);pop()}
function crownPot(x,y,t){push(x,y);for(let i=0;i<4;i++)flame(-60+i*40,-2,26,40+10*sin(t*8+i),i);pop();crownArt(x,y-128,PI,1.42);push(x,y-150);c.beginPath();c.ellipse(0,0,126,15,0,0,TAU);paint('#ffd98a',K,4);for(let i=0;i<16;i++){const u=-100+i*13;curve([u,-2,u+8,-9-4*sin(t*2+i),u+17,-1],i%2?'#fff0c0':'#ffbf5a',4)}for(const [u,co] of [[-62,'#e23a48'],[-10,'#5cb84a'],[44,'#e23a48'],[82,'#5cb84a']])dot(u,-6,8,co,K,2);pop();steam(x,y-160,130,6,.55,260)}
// marks that stay after the fight
const SCARS=[[12.9,-452,-3*RH+34,46],[13.6,96,-4*RH-52,54],[14.4,452,-3*RH-40,50],[13.9,-80,-2*RH-70,34],[17,600,-RH+30,52]]
function scars(t){for(const [s,x,y,r] of SCARS){if(t<s)continue;const k=E(s,s+.15,t);push(x,y,x,k);blob([-r,4,-r*.6,-r*.7,-r*.1,-r*.5,r*.4,-r*.9,r,-r*.1,r*.5,r*.6,-r*.1,r*.45,-r*.6,r*.75],'#1c1018cc',null,0,.25);blob([-r*.5,0,-r*.2,-r*.4,r*.3,-r*.3,r*.5,r*.1,0,r*.4],'#0a0610',null,0,.3);for(let i=0;i<5;i++){const a=i*TAU/5+x;curve([cos(a)*r*.4,sin(a)*r*.4,cos(a+.2)*r*.9,sin(a+.2)*r*.8,cos(a)*r*1.5,sin(a)*r*1.3],'#120a14',4)}pop();if(t<30&&t>s)steam(x,y-20,30,3,.35,120)}
 if(t>17.6)for(let i=0;i<4;i++){push(588+i*18,4,-.05);poly([-7,0,7,0,5,24,-5,24],'#2a3148',K,2.4);pop()}}
const MB=[[12.9,-452,-3*RH+10,{r:34}],[13.6,96,-5*RH+60,{r:30}],[14.4,452,-4*RH+30,{r:36}],[15.3,900,170,{end:'lava',r:36}],[13.2,-900,170,{end:'lava',r:40}]]
const par15=t=>t<9.9?{}:t<11.1?{x:26*E(9.9,11,t)+5*sin(t*40),tilt:.1*E(9.9,11,t)}:t<13.4?(u=>({x:26+2700*u*u+300*u,y:hutY()-170-700*sin(min(1,u*1.2)*PI*.5),tilt:.1+2.2*u}))((t-11.1)/2.3):t<56.4?{gone:1}:t<59.6?(e=>({x:FIST[0]-24+(760*sin(t*1.7))*(1-e),y:mix(-2300,FIST[1]-190,e),tilt:.14*sin(t*2.2)*(1-e)-.06*e}))(E(56.4,59.6,t)):{x:FIST[0]-24,y:FIST[1]-190,tilt:-.06+.05*exp(-3*(t-59.6))*sin((t-59.6)*14)}
const fistP=t=>{const a=[620,-1230];if(t<43.2)return a;const u=1-(1-sat((t-43.2)/7.8))**1.7;return[mix(a[0],FIST[0],u)+(t<51?3*sin(t*37)*(1-u):0),mix(a[1],FIST[1],u)]}
LV.push({num:'MAX',title:'THE LAVA KING',L:15,dur:67,pal:t=>t>55.3?'clear':t>43.25?'storm':'king',news:[],
 boss:{name:'THE LAVA KING',hp:[[2.6,1],[8.8,.96],[22.2,.95],[22.8,.86],[25,.86],[27,.72],[27.8,.72],[28.8,.95],[43.6,.95],[50.6,.03],[51,0],[53.6,0]]},
 cam:[[0,900,-420,.66],[2.8,940,-480,.74],[5.4,560,-470,.58],[9.4,540,-560,.58],[11.4,520,-760,.6],[13.2,160,-520,.72],[15.6,360,-400,.6],[17,560,-330,.68],[18.8,640,-330,.74],[21.4,540,-330,.66],[23,420,-330,.62],[26,620,-330,.68],[28.4,760,-330,.64],[30,-60,-120,1.5],[34.4,-60,-140,1.55],[35.8,0,-470,.66],[39,340,-560,.58],[41,620,-560,.7],[42.8,820,-560,.95],[43.6,500,-560,.6],[48.6,340,-640,.72],[51,70,-770,1.25],[54,60,-770,1.45],[55.4,300,-520,.58],[59.6,280,-620,.555],[61.4,250,-610,.57],[63.2,-40,-160,1.02],[67,40,-240,.86]],
 up:UPM,water:t=>1-.94*E(24.2,28.6,t)+.94*E(44.5,53,t),lava:()=>170,cool:t=>.98*E(46,54,t),erupt:t=>1.4*(1-E(44,51,t)),fan:t=>t>34.8&&t<52?1.6:.4,storm:t=>t>43&&t<54?1:0,wind:.5,parasol:par15,
 roll:t=>t>17&&t<21.8?.055*E(17,17.6,t)*(1-E(21,21.8,t))+.006*sin(t*24):0,
 twist:t=>{const p=E(17,17.8,t)*(1-E(21.1,21.9,t)),s=.01*sin(t*27)*p;return{A:{rot:.045*p+s},B:{rot:.055*p-s},C:{rot:.035*p+s}}},
 crew:{id:[[-3,'hut',-60,0,2],[11,'hut',-60,0,1],[28.6,-104,0,0,1,0,1],[31.6,-104,0,'scope',2],[34.6,-104,0,'cheer',3],[39.4,'hut',-36,0,1,0,1],[43.4,'hut',-36,'cheer',3],[46,'hut',-36,0,1],[53.4,'hut',-14,'wave',2],[54.4,'hut',-36,'cheer',3],[58,-150,0,'cheer',3,0,1]],jp:[[-3,'hearth',230,0,1],[28.6,70,0,'pot',1,0,1],[35,70,0,'shovel',2],[52,70,0,0,1],[55,96,0,'cheer',3]],th:[[-3,'hut',36,0,2],[12,'hut',36,0,1],[35,'hut',36,'cheer',2],[46,'hut',50,0,1],[54.4,'hut',50,'cheer',3]],vn:[[-3,'hut',0,0,2],[12,'hut',0,0,1],[35,'hut',0,'cheer',2],[46,'hut',20,0,1],[54.4,'hut',10,'cheer',3]],
  eg:[[-3,'core',236,'crank',2],[21,'core',236,'pull',2],[35,'core',236,'crank',2],[54.6,'core',236,'cheer']],ng:[[-3,'core',70,'wrench',2],[35,'core',70,'shovel',2],[54.6,'core',90,'cheer']],de:[[-3,'fan',60,'wrench',2],[35,'fan',60,'crank',2],[54.6,'fan',60,'cheer']],gb:[[-3,'lab',230,0,1],[35,'lab',230,'crank',2],[54.6,'lab',230,'cheer']],in:[[-3,'canteen',160,'tray',2],[35,'canteen',160,'pot',2],[54.6,'canteen',160,'cheer']],co:[[-3,'canteen',110,'pot',2],[54.6,'canteen',90,'cheer']],br:[[-3,'canteen',60,0,1],[35,'canteen',50,'shovel',2],[54.6,'canteen',40,'cheer']],za:[[-3,300,0,'crank',2],[21.6,300,0,0,1],[35,-480,0,'crank',2,0,1],[54.6,-420,0,'cheer']],sa:[[-3,160,0,'crank',2],[21.6,170,0,0,1],[35,420,0,'crank',2],[54.6,300,0,'cheer']],mx:[[-3,'gate',80,'crate',2],[35,-250,0,'pull',2],[54.6,-260,0,'cheer']],ph:[[-3,'gate',150,'crate',2],[35,-330,0,'pull',2],[54.6,-340,0,'cheer']],it:[[-3,'forge',176,'hammer',2],[35,'forge',150,'shovel',2],[54.6,'forge',150,'cheer']],fr:[[-3,'clinic',150,'tray',2],[54.6,'clinic',150,'cheer']],au:[[-3,'clinic',60,'bucket',2],[54.6,'clinic',60,'cheer']],pl:[[54.6,540,0,'cheer',3]],ar:[[54.6,480,0,'cheer',3]]},
 hide:(n,t)=>(n==='pl'||n==='ar')&&t<54.6,
 guns:[{k:'ca',n:'kr',x:-572,y:-RH-7,d:-1,ledge:1,both:1},{k:'gb',n:'tr',x:-104,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'ca',n:'ca',x:112,y:'0',d:1},{k:'us',n:'us',x:-560,y:-2*RH-7,d:-1,ledge:1},{k:'tesla',x:70,y:-5*RH-4,d:1,both:1,s:.85}],
 horde:[{d:-1,path:[[-2600,0],[-1290,0]],from:-9,to:46,gap:.4,mix:[0,1,2,3],skin:['ash','rock'],hold:1,rate:[[3,2],[28,2],[30,.4],[40,1]],by:['us','gb'],reach:2600,spread:180},{d:-1,path:[[-606,300],[-606,-70]],from:-3,to:44,gap:.6,mix:[0,1,2],skin:'lava',vc:1.2,rate:[[3,1.8],[28,1.6],[29,.7]],by:['ca','gb'],spread:20},{d:1,path:[[684,300],[676,-40]],from:-3,to:14,gap:.7,mix:[0,1,2],skin:'lava',vc:1.2,rate:[[3,1.4]],by:['ca'],spread:20}],
 sweeps:[[22.2,-700,800,'zap',2600,-40,400],[45,-2700,-1200,'stone',1500],[44.6,-700,800,'stone',2400]],
 bossShots:[[4,9.4,.2,['us','gb','tesla']],[19,21,.3,['us','gb']],[23.4,27,.2,['us','gb','tesla']]],aim:t=>[KX(t)-60,-330,240],
 warn:[[2.8,'IT IS THE LAVA KING!',0,300],[10,'NOT THE PARASOL!',0,300],[16.9,'HE HAS THE DECK!',0,300],[22.3,'HANDS OFF!',1,300],[28.4,'NO MORE WATER!',0,300],[34.8,'MAKE IT RAIN!',1,300],[43.5,'RAIN!',1,300]],
 lines:[[4.6,'us','Everything! Fire EVERYTHING!',1.8],[7.4,'ca','He is not even wet!',1.7],[12,'th','He took my parasol!',1.6],[14.6,'sa','UP! Take us UP!',1.6],[21.2,'eg','Hands off the metal!',1.4],[24.6,'kr','Look! Cold turns him to STONE!',2.1],[29,'se','The tank is empty!',1.4],[31.5,'id','Steam goes up...',1.4],[33,'id','RAIN COMES DOWN!',1.7],[36.4,'de','Fans to the sky!',1.7],[38.4,'eg','Core at two hundred percent!',1.9],[51.6,'vn','Is it... over?',1.5],[53.4,'id','Boop.',1.1],[60.4,'th','He even holds it for us!',1.9],[62.6,'id','So... NOODLES?',2.2]],
 shake:[[.4,14],[2.6,22],[9.9,10],[11.1,24],[12.9,16],[13.6,18],[14.4,18],[16.9,26],[17.8,14],[18.6,16],[19.4,18],[20.2,18],[20.9,16],[22.2,24],[24.2,10],[28.6,16],[36,7],[38,9],[40.4,16],[43.2,24],[45,8],[47,8],[49,8],[51,16],[56,16],[59.6,8]],flashes:[43.2,45.6,48.2],
 air:t=>({ember:t<44?1:0,rain:E(43.2,44,t)*(1-E(53,55.3,t))}),dark:t=>.55*E(28.8,29.8,t)*(1-E(34.6,35.4,t)),lamps:t=>[...lampRow(.9),[-20,-60,300,1,'#ffb03a'],[KX(t),-380,520,.9,'']],
 back(t){jacksArt()},
 mid(t){scars(t)
  // the pot from last night, and the drip that saves everybody
  if(t<55.95){push(-6,0);poly([-44,2,-20,-14,14,-16,40,2],'#3a2a3a',K,3);for(let i=0;i<4;i++)flame(-20+i*13,-6,16,(t>34.6&&t<52?56:30)+8*sin(t*8+i),i);line(-40,-4,-26,-46,K,6);line(40,-4,26,-46,K,6);blob([-38,-70,-32,-36,0,-30,32,-36,38,-70],vert(-70,40,'#5d6a86','#2f3a56'),K,4,.4);box(-44,-76,88,9,'#cfd8ea',K,3,3);pop();steam(-6,-80,60,t>34.6&&t<52?9:4,.6,t>34.6&&t<52?420:170)}
  for(const s of [30.4,31.2,32.2]){const q=t-s;if(q>0&&q<.42){const y=-RH+20+(RH-62)*(q/.42)**2;blob([-108,y,-104,y-14,-100,y,-104,y+6],'#9fe0ff',K,2,.5)}if(q>.42&&q<.7)for(let j=0;j<5;j++)dot(-104+(j-2)*9*(q-.42)*8,-48-30*(q-.42)*5+600*(q-.42)**2,3,'#bfeaff',K,1.2)}
  if(t>34.8&&t<52){const k=E(34.8,36,t)*(1-E(50,52,t));for(const [x,y,w] of [[TW.B.x+62,-5*RH-120,120],[0,hutY()-20,150],[TW.C.x,-3*RH-30,90],[168,-RH-110,60]])steam(x,y,w,9,.75*k,760);lite(0,-4.5*RH,420,'#ffd24a',.7*k)}
  if(t>=22.2&&t<23.6)for(let i=0;i<12;i++){const x=-560+i*105;lightning(x,30,x+(rand(F%60+i)-.5)*70,LAV-10,'#b98aff',1.2,i+floor(F/3),3);lite(x,60,110,'#b98aff',.6)}
  if(t>55.95)crownPot(-20,0,t);if(t>55.95&&t<56.6){shock(-20,-20,t-55.95,360,'#ffe0a0');for(let i=0;i<8;i++)puff(-20+(i-3.5)*60,-10,50,i,.6*(1-(t-55.95)/.65))}},
 front(t){for(const b of MB)bomb(b);if(t>54.3&&t<55.95){const u=(t-54.3)/1.65;crownArt(mix(1010,-20,u),mix(-790,-128,u*u)-430*4*u*(1-u)*.8,PI*u*3,mix(2.7,1.42,u))}},
 under(t){
  const x=KX(t),rise=E(0,2.4,t),y=mix(LAV+260,LAV-40,rise)+(t<43?6*sin(t*1.6):0),s=2.7,st=t<43.8?0:t<52.4?(t-43.8)/8.6:1;let hL=[x-760,y+130+20*sin(t*1.3)],hR=[x+760,y+90-20*sin(t*1.1)],o={mouth:.3+.2*sin(t*2),lean:.02*sin(t*1.1),core:.35+.15*sin(t*5),tilt:0}
  const go=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)]
  if(t<4){hR=go(hR,[x+620,-900],E(1.6,2.5,t)*(1-E(3.4,4,t)));hL=go(hL,[x-620,-820],E(1.6,2.5,t)*(1-E(3.4,4,t)));o.mouth=t>1.8?1:.3}
  if(t>9&&t<12.6){hL=go(hL,[600,hutY()-190],E(9,9.8,t));if(t>9.9)hL=[600+26*E(9.9,11,t),hutY()-190];if(t>11.1){const u=(t-11.1)/1.5;hL=[626+500*u,hutY()-190-260*sin(u*PI)]}o.mouth=.8;o.fist=.8}
  if(t>=12.6&&t<16){hL=swing([x-459,y-189],[1126,hutY()-190],hL,E(12.6,13.4,t));o.mouth=1;o.tilt=-.12*E(12.4,13,t)*(1-E(15,15.8,t))}
  if(t>16.2&&t<22.3){const g=E(16.2,16.9,t);hL=go(hL,[610,-4],g);hR=go(hR,[690,30],g);o.lean=-.07*g;o.mouth=.4+.6*abs(sin(t*3.2));o.fist=.8;o.tilt=.06*sin(t*13)*g}
  if(t>=22.2&&t<24){const g=E(22.3,22.6,t),b=E(23.2,24,t),SL=[x-459,y-189],SR=[x+459,y-189],l=hL,r=hR;hL=swing(SL,swing(SL,[610,-4],[x-560,-620],g),l,b);hR=swing(SR,swing(SR,[690,30],[x+560,-560],g,-PI/2),r,b);o.mouth=1}
  const hold=E(24,24.6,t)*(1-E(27.6,28.4,t));if(hold>0){hL=go(hL,[760,-420+8*sin(t*22)],hold);o.mouth=.5+.4*sin(t*9)}
  if(t>27.6&&t<29.4){hL=go(hL,[x-700,LAV+230],E(27.8,28.6,t)*(1-E(28.9,29.4,t)));o.mouth=t>28.6?1:.5}
  if(t>36){const g=E(36.4,40.6,t);hR=go(hR,[x+480,-1150],g);hL=go(hL,[620,-1230],g);o.fist=.9;o.mouth=.6}
  if(t>41.6&&t<43.2){o.tilt=.05*sin(t*9)*(t<42.4?1:0);o.mouth=.12}
  if(t>=43.2){hL=fistP(t);o.fist=.92;o.mouth=mix(1,.55,sat((t-44)/6));o.lean=-.05*E(43.2,46,t);hR=go([x+480,-1150],[x+560,-700],E(43.2,49,t));o.core=1-sat((t-43.8)/4)}
  o.crown=t<54.3?1:0;if(t>51&&t<54.3)o.cr=.05*sin(t*7)*E(53.4,54.3,t)
  lavaKing(x,y,{s,hL,hR,stone:st,...o,lav:LAV})
  // one hand turned to stone, held still by the harpoon
  if(t>25&&t<28.7){const k=E(25,26.4,t)*(1-E(28.2,28.7,t)),r=128*k;rock(hL[0]+16,hL[1]-4,r,0,STONE,33,0);for(let i=0;i<4;i++)rock(hL[0]-60,hL[1]+(i-1.5)*58,40*k,i,STONE,i+40,0);if(t<27.4)for(let i=0;i<5;i++)puff(hL[0]+40*sin(i*3+t),hL[1]-40-30*i,70,i,.5)}
  if(t>24&&t<27.2)for(const [sx,sy,h] of [[640,-RH-46,60],[150,hutY()-50,40]])iceJet(sx,sy,hL[0],hL[1],h,E(24,24.4,t)*(t>26.9?0:1))
  if(t>22.6&&t<30){const X=keyed([[22.6,-2400],[24.2,240],[27.6,300],[29.6,-1500]],t,1),fly=t>27.7?-160*sin(sat((t-27.7)/1.5)*PI):0;if(t>24&&t<27.7)ropeTo(X+150,LAV-130,mix(X+150,hL[0]+90,E(24,24.3,t)),mix(LAV-130,hL[1]+70,E(24,24.3,t)),3,7);ironclad(X,LAV-10+fly,['pl','ar'])}else if(t>=30&&t<54.6)ironclad(-860,LAV-10,['pl','ar']);else if(t>=54.6)ironclad(-860,LAV-10,[])
  if(t>=41.6&&t<42.1){const q=(t-41.6)/.5,Y=mix(-1300,-430,q*q);blob([x-8-30,Y,x-30,Y-26,x+8-30,Y,x-30,Y+11],'#9fe0ff',K,2.6,.5)}if(t>=42.1&&t<44.5){const p=[x-30,-424];rock(p[0],p[1],15*E(42.1,42.3,t),0,STONE,4,0);for(let i=0;i<4;i++)puff(p[0]+8*sin(i),p[1]-20-26*i-30*((t*.8)%1),26,i,.6*(1-E(43.4,44.4,t)))}
  if(t>43.8&&t<54)for(let i=0;i<16;i++)puff(x-560+i*74,LAV-30-((t*150+i*57)%620),90,i,.34*(1-E(51,54,t)),0)
  if(t>51&&t<51.7){shock(...FIST,t-51,240,'#ffffff');for(let i=0;i<8;i++)puff(FIST[0]+(i-3.5)*34,FIST[1]+70,40,i,.6*(1-(t-51)/.7))}
  MB.forEach(bombSplash);for(const [q,u] of [[.4,1150],[.8,1700],[1.6,1250],[2.2,1900],[22.4,1000],[28.7,x-700],[33.6,1200],[37,900],[39.6,820]])lavaSplash(q,u,2);lavaSplash(24.2,300,1);lavaSplash(29.3,-1400,1.6)},
 over(t){const k=E(35.6,41.4,t)*(1-E(53.4,56,t));if(k>0)for(let i=0;i<26;i++){const x=((i*173+t*22)%2300)-190,y=-10+110*rand(i*3)+(1-k)*-160;puff(x,y,420+160*rand(i*7),i,.62*k,1)}
  const w=E(54.7,55.3,t)*(1-E(55.3,56.6,t));if(w>0){push();alpha(w*.92);box(0,0,1920,1080,'#fff8e0');pop()}},
 sfx:[[.4,'crash'],[1.8,'roar'],[4.4,'fire'],[9.9,'grind'],[11.1,'crash'],[11.6,'whoosh'],[12.4,'roar'],[12.9,'boom'],[13.6,'boom'],[14.4,'boom'],[15,'winch'],[16.9,'mega'],[18,'grind'],[19.2,'grind'],[20.4,'grind'],[22.2,'zap'],[22.7,'zap'],[23,'roar2'],[24.1,'steam'],[25.4,'steam'],[27.7,'crash'],[28.7,'roar'],[30.7,'drip'],[31.6,'drip'],[32.6,'drip'],[34.8,'horn'],[35.4,'engine'],[36,'wind'],[37,'steam'],[39,'charge'],[41.9,'drip'],[43.2,'thunder'],[44,'rain'],[45.6,'thunder'],[48.2,'thunder'],[51,'thud'],[53.7,'drip'],[54.3,'whoosh'],[55.95,'thud'],[56.4,'win'],[59.6,'thud'],[62.8,'bell']]})
// ---------- Outro ----------
const O1=8.2,O2=12.4,O3=15.2,O4=18.2
function runs(parts,x,y,s,a,rise=0){if(a<=0)return;push(x,y+rise*(1-a));alpha(a);c.font=s+'px '+F1;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';const w=parts.map(([t])=>c.measureText(t).width);let k=-w.reduce((p,q)=>p+q,0)/2;for(const [i,[t,col]] of parts.entries()){c.lineWidth=s*.22;c.strokeStyle='#2a1420';c.strokeText(t,k,3);c.fillStyle=col;c.fillText(t,k,0);k+=w[i]}pop()}
function subButton(x,y,k,t){push(x,y,0,k*(1+.018*sin(t*4)));const w=480,h=110;lite(0,0,330,'#ffb347',.45,150);box(-w/2,-h/2+9,w,h,'#5a0c26',K,6,h/2);box(-w/2,-h/2,w,h,vert(-h/2,h,'#ff4a55','#d5172c'),K,6,h/2);box(-w/2+30,-h/2+11,w-60,15,'#ffffff40',null,0,8);c.font='66px '+F1;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#7a0f22';c.strokeText('SUBSCRIBE',0,5);c.fillStyle='#fff';c.fillText('SUBSCRIBE',0,2);pop()}
const OUTPOS=ALL.map((n,i)=>i<13?[-958+i*188,-2]:[-864+(i-13)*188,192])
LV.push({num:'25',tag:'ALL',title:'COOL MORNING',L:15,dur:24,pal:'clear',nohud:1,nocard:1,wrap:0,ownLight:1,zoom:1,noflags:0,
 cam:[[0,170,-560,.62],[4.6,170,-440,.7],[24,170,-450,.685]],guns:[],hut:()=>({}),lava:()=>330,cool:()=>.98,erupt:()=>0,fan:()=>.2,parasol:t=>({x:FIST[0]-24,y:FIST[1]-190,tilt:-.06+.008*sin(t*1.3)}),
 crew:Object.fromEntries(ALL.map((n,i)=>{const [x,y]=OUTPOS[i];return[n,[[-3,x,y,'wave',3],[2.4+(i*.37)%2,x,y,i<13?'cheer':'wave',3],[8.6+(i*.23)%1.5,x,y,'wave',3]]]})),
 look:(n,t)=>({r:60,mood:3}),
 mid(t){scars(99);lavaKing(1010,130,{s:2.7,hL:FIST,hR:[1570,-700],stone:1,mouth:.55,lean:-.05,fist:.92,crown:0,core:0,lav:330})
  // a basalt promenade, so everybody fits in one picture
  const slab=(x,y,w)=>{box(x,y,w,28,vert(y,28,'#b8aec4','#5d5270'),K,4.4,5);for(let i=1;i<w/62;i++)line(x+i*62,y+2,x+i*62+(i%2?5:-5),y+26,'#2a203a88',2.6)};slab(-1010,8,430);slab(660,8,680);slab(-1010,206,2360)
  for(let i=0;i<8;i++){const e=(t*.13+i/8)%1;puff(-900+i*320+30*sin(t+i),300-520*e,90+90*e,i,.4*(1-e))}},
 over(t){
  const a=sat((t-.6)/.35)*(1-E(O1-.5,O1-.1,t));if(a>0){push(960,122,-.012+.008*sin(t*1.4),1+.7*(1-sat((t-.6)/.35))**2);alpha(a);label('THE VOLCANO IS ASLEEP!',0,0,126,'#ffd24a',K,26,'center',F1);pop()}
  const b=E(2.4,2.9,t)*(1-E(O1-.5,O1-.1,t));if(b>0){push(960,226);alpha(b);label('25 COUNTRIES. ONE FORTRESS. ONE VERY LARGE STATUE.',0,0,44,'#fff',K,11,'center',F1);pop()}
  const nm=E(1.2,1.8,t)*(1-E(O1-.4,O1,t));if(nm>0){push();alpha(nm);for(const [i,n] of ALL.entries()){const [x,y]=OUTPOS[i];label(NAME[n].toUpperCase().replace('UNITED STATES','USA').replace('UNITED KINGDOM','UK'),960+(x-cam.x)*cam.z,540+(y+(i<13?26:28)-cam.y)*cam.z,NAME[n].length>11?16.5:20,'#fff',K,5.5,'center',F1)}pop()}
  if(t<O1)return
  // thank-you board: the text stays high, both lower corners are free for end-screen videos
  // the board and the button step aside for the QR card; the card sits on the left so the giant keeps his face
  const as=E(O2-.1,O2+.5,t);push(mix(960,1120,as),56,0,mix(1,.84,as));push(-960,-56)
  const g=E(O1,O1+.5,t),h=mix(236,330,E(O2-.1,O2+.4,t));push(960,56+h/2,0,.94+.06*g);push(-960,-56-h/2);alpha(g*.94);box(250,63,1420,h,'#0a061f66',null,0,30);box(250,56,1420,h,vert(56,h,'#5a2c3ce8','#2f1626ee'),K,6,28);box(260,66,1400,h-20,null,'#ffd98a',2.6,20);pop();pop()
  const f1=1-E(O2-.4,O2-.05,t);runs([['Thank you for ','#fff'],['staying cool with us.','#ffe08a']],960,132,82,E(O1+.2,O1+.6,t)*f1,18);runs([['It means more than you know.','#ffd9c0']],960,232,62,E(O1+1.1,O1+1.5,t)*f1,18)
  runs([["We're a small channel, and every subscriber",'#fff']],960,126,62,E(O2+.2,O2+.6,t),18);runs([['is ','#fff'],['one more stone in our wall.','#ffe08a']],960,206,72,E(O2+.7,O2+1.1,t),18);runs([['Subscribe to ','#fff'],['Countries by Kai','#ffe08a'],[' and add yours?','#fff']],960,308,60,E(O3+.1,O3+.5,t),18)
  // one glowing stone floats in and becomes the button
  if(t>O2-.6&&t<O3+.5){const e=E(O2-.6,O3-.4,t),X=mix(1500,960,e)+16*sin(t*2)*(1-e),Y=mix(1160,520,e);push();alpha(1-E(O3+.1,O3+.45,t));lite(X,Y,190,'#ffb03a',.8);rock(X,Y,62+16*E(O3-.5,O3,t),.4*sin(t),['#c4b8d0','#8a7f98','#5a5070'],9,1);pop()}
  if(t>O3){const q=t-O3,k=sat(q/.5),z=k>=1?1:1+2.4*(k-1)**3+1.4*(k-1)**2,al=1-sat(q/.9);if(al>0){lite(960,520,520*(.4+q),'#ffe08a',.85*al);for(let i=0;i<26;i++){const u=i*TAU/26,d=(160+320*rand(i+4))*(1-exp(-4.2*q));dot(960+cos(u)*d*1.3,520+sin(u)*d*.5+110*q*q,7*al,i%2?'#ffe58a':'#fff')}}subButton(960,mix(520,476,E(0,.5,q)),max(.05,z),t);if(t>O4){push();alpha(E(O4,O4+.4,t)*.86);box(610,560,700,80,'#2f1626',K,4,22);pop();runs([['See you at the next fortress!','#fff']],960,600,50,E(O4,O4+.4,t),14)}}
  pop();pop();qrCard(26,40,E(O2,O2+.45,t),12,-1)},
 sfx:[[.6,'win'],[8.3,'card'],[15.2,'bell'],[15.4,'win']]})
// ===================== The opening, same pattern in every episode =====================
// about 4 s of real trouble (never a boss) > LEVEL 1 ? > LEVEL 10 ? > LEVEL 14 ? as black shapes > LEVEL MAX ? only eyes in the dark.
// A clip is [level index, start, seconds, {cam:q=>[x,y,zoom], badge:[text,x,y,delay], sil:'#rim', title, ask:[x,y], horde:1, eyes:()=>{}}]
let HCAM=null,SA=null,SB=null
function silh(lv,t,p){
 const m=ctxMain.canvas,k=min(1,1920/m.width),w=round(m.width*k),h=round(m.height*k),M=c.getTransform(),mn=c
 if(!SA||SA.width!==w){SA=createCanvas(w,h);SB=createCanvas(w>>2,h>>2)}
 const a=SA.getContext('2d'),b=SB.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,w,h);a.setTransform(M.a*k,M.b*k,M.c*k,M.d*k,M.e*k,M.f*k)
 a.save();c=a;DIM=1;drawBridges(lv,t,0);if(typeof parasolNow==='function')parasolNow(lv,t);structure({hut:lv.hut?.(t)});structureFront({hut:lv.hut?.(t)});innerLadders();outside(lv,t);drawGuns(lv);for(const n of S.crew){const q=where(n);if(!lv.hide?.(n,t)&&!(lv.guns||[]).some(g=>g.n===n&&t>=(g.from??-9)&&t<=(g.to??1e9)))drawBall(n,q,{})}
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
const HY=99999,realY=y=>y===HY?hutY()-8:y
const roomPos=(k,x)=>{if(k==='hut')return[x,HY];const r=find(k),t=TW[r[0]];return[t.x-t.w/2+x,-r[1]*RH-7]}
const hasRoom=(k,l)=>k==='hut'||PLAN.some(r=>r[2]===k&&r[3]<=l&&l<=(r[4]??99))
const ldx=t=>TW[t].x+TW[t].ld
const towerAt=x=>{for(const t of ['A','B','C'])if(abs(x-TW[t].x)<=TW[t].w/2+70)return t;return x>260?'B':x<-260?'C':'A'}
const VR=235,VC=175
function route(a,b){ // legs of a walk: [from,to,seconds,kind]
 const seg=[],add=(p,q,k)=>{const d=k==='climb'?abs(realY(p[1])-realY(q[1]))/VC:k==='hop'?hypot(q[0]-p[0],realY(q[1])-realY(p[1]))/360:abs(p[0]-q[0])/VR;if(d>.01)seg.push([p,q,d,k])}
 const ya=realY(a[1]),yb=realY(b[1]),ta=towerAt(a[0]),tb=towerAt(b[0]),low=y=>y>-10
 if(abs(ya-yb)<10&&ta===tb||low(ya)&&low(yb)){add(a,[b[0],a[1]],'run');return seg}
 const G=y=>y===HY||abs((y+7)/RH-round((y+7)/RH))<.04||low(y);if(!G(a[1])||!G(b[1])){add(a,b,'hop');return seg}
 if(ta===tb){const l=ldx(ta);add(a,[l,a[1]],'run');add([l,a[1]],[l,b[1]],'climb');add([l,b[1]],b,'run');return seg}
 const up=t=>t==='A'?L>=3:t==='B'?L>=5:L>=7,y2=up(ta)&&up(tb)?-RH-7:-7,la=ldx(ta),lb=ldx(tb);add(a,[la,a[1]],'run');add([la,a[1]],[la,y2],'climb');add([la,y2],[lb,y2],'run');add([lb,y2],[lb,b[1]],'climb');add([lb,b[1]],b,'run');return seg
}
const CARRY=['crate','plank','log','barrel','pot','star','rope','tray']
function track(n,lv){ // -> [[t0,t1,from,to,kind,act,mood]]
 const o=[],sc=lv.crew?.[n],sd=ALL.indexOf(n);let t=-3,pos
 const go=(to,act,mood)=>{for(const [a,b,d,k] of route(pos,to)){o.push([t,t+d,a,b,k,act,mood]);t+=d}pos=to}
 const at=q=>typeof q[1]==='string'?roomPos(q[1],q[2]):[q[1],q[2]]
 if(sc){pos=at(sc[0]);t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){if(q[0]>t){o.push([t,q[0],pos,pos,'act',sc[i-1][3],sc[i-1][4]]);t=q[0]}if(q[6]){pos=at(q);o.push([t,t+.001,pos,pos,'act',0,0])}else go(at(q),q[5]??(CARRY.includes(q[3])?q[3]:0),q[4])}}o.push([t,1e4,pos,pos,'act',sc.at(-1)[3],sc.at(-1)[4]]);return o}
 // everyday work: two jobs in rooms of one and the same tower
 const l=lv.L,J=JOBS.filter(j=>hasRoom(j[0],l)&&PLAN.find(r=>r[2]===j[0]&&r[3]<=l&&l<=(r[4]??99))[3]<(lv.build?.[j[0]]!==undefined?l:l+1)&&(!lv.noTower||!lv.noTower.includes(find(j[0])[0]))),own=(HOME[n]||[]).map(k=>J.find(j=>j[0]===k)).find(Boolean)
 let A=own||J[(sd*5+l)%J.length]||['hut',40,'scope'];const tA=A[0]==='hut'?'A':find(A[0])[0],K2=J.filter(j=>j!==A&&(j[0]==='hut'?'A':find(j[0])[0])===tA);const Bq=K2[(sd*3+l*2)%max(1,K2.length)]||A;A=A.slice();A[1]+=(sd%3-1)*16
 pos=roomPos(A[0],A[1]);for(let i=0;t<lv.dur+3;i++){const w=2.8+3.4*rand(sd*9+i*5+l);o.push([t,t+w,pos,pos,'act',i%2?Bq[2]:A[2],0]);t+=w;const to=i%2?A:Bq;go(roomPos(to[0],to[1]+12*(rand(i+sd)-.5)),CARRY.includes(to[2])?to[2]:i%2?0:'crate',0)}
 return o
}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;let s=q[0];for(const r of q){if(r[0]>t)break;s=r}const u=sat((t-s[0])/max(.001,s[1]-s[0])),k=s[4],e=k==='act'?0:u;let x=mix(s[2][0],s[3][0],e),y=mix(realY(s[2][1]),realY(s[3][1]),e)
 if(0)for(const b of BR)if(L>=b.from&&L<=b.to&&x>min(b.x0,b.x1)&&x<max(b.x0,b.x1))y=bridgeY(b,x)
 const w=onTower(x,y);return{x:w[0],y:w[1],a:w[2],k,act:s[5],mood:s[6],d:s[3][0]<s[2][0]?-1:s[3][0]>s[2][0]?1:0,air:k==='hop'?sin(u*PI)*(60+hypot(s[3][0]-s[2][0],y)*.1):0,t0:s[0]}}
const R0=21,HARD=['hammer','saw','wrench','crank','plank']
function drawBall(n,p,o={}){
 const sd=ALL.indexOf(n),m=o.mood??p.mood??0,run=p.k==='run'?1:p.k==='climb'?.4:0,act=p.act,d=o.d??(p.d||(HARD.includes(act)?-1:sd%2?1:-1)),r=o.r??R0
 let air=p.air||0;if(act==='cheer')air+=30*abs(sin(T*6+sd));if(act==='wave')air+=8*abs(sin(T*8+sd))
 const g=o.gear??(HARD.includes(act)?'hard':act==='pot'||act==='tray'?'chef':n==='vn'?'cone':0)
 ball(n,p.x,p.y,r,d,{run,gear:g,mood:act==='cheer'?3:m,air,tilt:(p.a||0)+(act==='pull'?-.36*d+.1*sin(T*7+sd):act==='push'?.3*d:act==='lie'?1.3:0)})
 if(act&&!['cheer','wave','pull','push','lie'].includes(act)){const k=r/19;push(p.x,p.y-r-air-(run?abs(sin(T*15+sd*1.7))*7*k:0),p.a||0,k*d,k);tool(act,act==='rifle'?0:undefined,sd);pop()}
}
// ---------- The horde ----------
const WALK={0:72,1:80,2:68,3:46,4:60,5:70,6:220,7:52,8:190,9:74,10:62,11:120}
const STYLE={rifle:'shot',mg:'shot',gb:'boom',us:'boom',tr:'burn',za:'sonic',ar:'knock',ph:'knock',ca:'stone',rang:'shot',fw:'boom',tesla:'zap',drone:'shot'},FLY={rifle:.12,mg:.1,gb:.16,us:.5,tr:.25,za:.3,ar:.22,ph:.2,ca:.3,rang:.45,fw:.6,tesla:.06,drone:.1}
const gunAt=(g,t=T)=>{const p=typeof g.y==='string'?[g.x,realY(HY)+(+g.y||0)]:[g.x,g.y];return onTower(p[0],p[1])}
const mkPath=h=>{if(h.path)return h.path;const d=h.d,R=h.wall,P=[];if(h.cliff!==undefined)P.push([h.cliff,BED-10],[h.cliff,0]);else P.push([R+d*(h.far??900),0]);P.push([R,0]);if(h.top)P.push([R,-h.top]);return P}
function simulate(lv){
 const Z=[],shots=[]
 ;(lv.horde||[]).forEach((h,hi)=>{
  const mine=[],P=mkPath(h),d=h.d;let i=0
  for(let t=h.from;t<h.to;t+=h.gap*(.35+1.3*rand(i*7+hi*31+lv.i*13)),i++){
   if(rand(i*3+hi+lv.i)<.3)t-=h.gap*.6
   const k=h.mix[floor(rand(i*11+lv.i*7+hi*3)*h.mix.length)],v=WALK[k]*(.85+.35*rand(i*5+lv.i))*(h.v??1),vc=(h.vc??1)*(64+34*rand(i*9+hi)),j=d*(4+(h.spread??20)*rand(i*17+hi)),seg=[];let s=0
   for(let q=1;q<P.length;q++){const a=P[q-1],b=P[q],dx=b[0]-a[0],dy=b[1]-a[1],m=b[2]||(abs(dx)>=abs(dy)?'w':'c'),l=hypot(dx,dy),dt=l/(m==='w'?v:m==='f'?v:m==='h'?vc*.8:vc);seg.push([s,s+dt,a,b,m]);s+=dt+(m==='w'&&q<P.length-1?.2*rand(i):0)}
   mine.push({skin:Array.isArray(h.skin)?h.skin[i%h.skin.length]:h.skin,k,d,v,vc,t0:t,seg,end:s,j,far:q=>q,i:i*2+hi+lv.i*40,h:ZH[k]*(.93+.16*rand(i*13+hi)),lane:floor(rand(i*19+hi)*5),tk:1e9,how:'shot',hold:h.hold,dir:h.dir,f0:t-h.gap*4})
  }
  const G=(lv.guns||[]).filter(g=>g.k!=='idle'&&(g.d===d||g.both||h.any)&&(!g.only||g.only===hi)&&(!h.by||h.by.includes(g.k)));let k=0
  if(G.length&&h.rate)for(let t=h.kill??3;t<(h.killTo??lv.dur-.6);k++){
   const rt=keyed(h.rate,t,1);if(rt<.02){t+=.25;continue}t+=(.55+.9*rand(k*23+lv.i*5+hi))/rt
   const g0=G.filter(g=>(g.from??-9)<t-.6&&(g.to??1e9)>t);if(!g0.length)continue
   const lim=h.reach??620,al=mine.filter(z=>z.tk>t&&z.t0<t-.8).map(z=>[z.end-(t-z.t0),z]).filter(q=>q[0]*70<lim).sort((a,b)=>a[0]-b[0]);if(!al.length)continue
   const z=al[rand(k*29+hi)<.5?0:floor(rand(k*31+hi)*min(9,al.length))][1],a=posOn(z,t);let g=g0[k%g0.length];if(g0.length>1){const q=g0.map((g,j)=>[abs((typeof g.y==='string'?-lv.L*110:g.y)-a[1])+90*rand(k*7+j),g]).sort((a,b)=>a[0]-b[0]);g=q[k%min(2,q.length)][1]}
   z.tk=t;z.how=STYLE[g.k];shots.push({g,t,x:a[0],y:a[1]-z.h*.5,z:1})
   if(z.how==='boom')for(const [,q] of al.slice(0,10))if(q!==z&&hypot(posOn(q,t)[0]-a[0],posOn(q,t)[1]-a[1])<96&&q.tk>t){q.tk=t+.03;q.how='boom'}
   if(z.how==='stone')for(const [,q] of al.slice(0,5))if(q!==z&&hypot(posOn(q,t)[0]-a[0],posOn(q,t)[1]-a[1])<120&&q.tk>t){q.tk=t+.08+.1*rand(q.i);q.how='stone'}
   if(z.how==='sonic')for(const [,q] of al.slice(0,7))if(q!==z&&q.tk>t){q.tk=t+.05*(1+rand(q.i));q.how='sonic'}
   if(z.how==='zap')for(const [,q] of al.slice(0,5))if(q!==z&&hypot(posOn(q,t)[0]-a[0],posOn(q,t)[1]-a[1])<170&&q.tk>t){q.tk=t+.06;q.how='zap'}
  }
  Z.push(...mine)
 })
 const hit=(z,t,how)=>{if(z.tk>t){z.tk=t;z.how=how}}
 for(const [t,x0,x1,how,sp,y0,y1] of lv.sweeps||[])for(const z of Z){const q=posOn(z,t),dt=abs(q[0]-x0)/(sp||1e9);if(z.t0<t&&q[0]>=min(x0,x1)&&q[0]<=max(x0,x1)&&q[1]>=(y0??-9e3)&&q[1]<=(y1??9e3))hit(z,t+dt,how)}
 for(const [t,dur,x,y] of lv.pours||[])for(const z of Z)for(let u=t;u<t+dur;u+=.12){const q=posOn(z,u);if(z.t0<u&&abs(q[0]-x)<64&&q[1]>y+20){hit(z,u+(q[1]-y)/900,'soup');break}}
 for(const [t,x,y,g] of lv.drops||[])for(const z of Z)for(let u=0;u<1.6;u+=.05){const Y=y+560*u*u,q=posOn(z,t+u);if(Y>(g??groundAt(x))+30)break;if(z.t0<t+u&&abs(q[0]-x)<58&&abs(q[1]-z.h*.5-Y)<70){hit(z,t+u,'knock');break}}
 for(const [a,b,ev,ks] of lv.bossShots||[]){const G=(lv.guns||[]).filter(g=>g.k!=='idle'&&(!ks||ks.includes(g.k)));if(G.length)for(let t=a,j=0;t<b;t+=ev*(.7+.6*rand(j*3+lv.i)),j++){const g=G[j%G.length];if((g.from??-9)>t-.5||(g.to??1e9)<t)continue;const p=lv.aim(t);shots.push({g,t,x:p[0]+(p[2]??90)*(rand(j*7)-.5),y:p[1]+(p[2]??90)*(rand(j*5)-.5),boss:1})}}
 for(const s of shots)s.t0=s.t-FLY[s.g.k]
 shots.sort((a,b)=>a.t-b.t);Z.sort((a,b)=>a.lane-b.lane)
 return{Z,shots,kills:Z.filter(z=>z.tk<lv.dur).map(z=>z.tk).sort((a,b)=>a-b)}
}
// -> x, y, state (0 walk, 1 climb, 2 at the end, 3 pushing, 4 hanging, 5 flying), distance, facing
function posOn(z,t){
 const w=t-z.t0,g=z.lane*4+3;let s=z.seg.at(-1),i=z.seg.length-1;for(let q=0;q<z.seg.length;q++)if(w<z.seg[q][1]){s=z.seg[q];i=q;break}
 const u0=sat((w-s[0])/(s[1]-s[0])),m=s[4],a=s[2],b=s[3],last=i===z.seg.length-1&&u0>=1,dist=z.v*min(w,z.end)+(last?0:0);let u=u0
 if(m==='c'){const l=abs(b[1]-a[1]),n=max(1,l/26),k=u0*n,f=floor(k);u=min(1,(f+E(0,.62,k-f))/n)}
 let x=mix(a[0],b[0],u),y=mix(a[1],b[1],u);const dir=z.dir??(b[0]!==a[0]?(b[0]<a[0]?1:-1):z.d)
 if(m==='w'){y+=g*(a[1]>=-1?1:0);x+=(last||i<z.seg.length-1?z.j*(i===z.seg.length-1||1?1:0)*E(.6,1,u0):0)+(u0<.6?0:0)}
 else if(m==='h')y=bridgeY(BR[0],x)+12+z.h*.9+3*sin(w*5+z.i)
 else if(m==='c')x+=z.j*.5+z.d*6
 else if(m==='f'){x+=30*sin(w*1.9+z.i);y+=26*sin(w*2.3+z.i)}
 return[x,y,last?(m==='w'?3:m==='f'?5:2):m==='c'?1:m==='h'?4:m==='f'?5:0,m==='c'?y*1.0:dist,dir]
}
function drawHorde(up){
 for(const z of S.Z){
  const a=T-z.tk;if(T<z.t0||a>2.1)continue
  const t=min(T,z.tk),[x,y,st,dist,dir]=posOn(z,t),hi=st===1||st===2||st===4||st===5;if(hi!==up)continue
  const sx=960+(x-cam.x)*cam.z;if(sx<-170||sx>2090)continue
  const fresh=E(0,.5,T-z.t0),climb=st===1||st===2&&y<-4||st===4
  const o={coat:z.skin,lean:st===3?.07+.07*sin(T*8+z.i):0,shake:st===3?.7:0,climb,hang:st===4},D=e=>zed(z.k,z.i,z.h,climb&&!e.still?T*70+z.i*9:dist,{...e,climb:e.climb??climb})
  if(a<0){if(z.skin==='lava')lite(x,y-z.h*.5,z.h*.8,'#ff7a1e',.4);else if(z.skin==='ash'&&z.i%3===0)puff(x+dir*26,y-z.h*.5-10*sin(T*2+z.i),44,z.i,.35);push(x,y,0,dir,1);if(!hi){dot(4,2,z.h*.33,'#0f0a2e55',null,0,z.h*.06);D(o)}else{if(st===4){const q=T*3.4+z.i,b=bridgeY(BR[0],x)+8-y;for(const d of [-1,1]){const u=d*7+13*sin(q+d*1.57),v=b-5*max(0,cos(q+d*1.57));line(d*7,-z.h*.66,u,v,K,12);line(d*7,-z.h*.66,u,v,'#7f9a58',7);dot(u,v,6,'#8aa862',K,2.4)}}D({...o,lean:0})}pop();continue}
  if(!hi){push(x,y,0,dir,1);if(a<1.5)fall(z.how,a,z.h,e=>zed(z.k,z.i,z.h,dist,{coat:z.skin,...e}),abs(z.i)%50);pop()}
  else{ // knocked off the wall: a long way down
   const out=z.how==='knock'||z.how==='sonic'?230:z.how==='boom'?170:70,vy=z.how==='boom'?-240:-90,X=x+dir*out*a*(1-.2*a),g0=groundAt(X)+z.lane*4,Yy=y+vy*a+560*a*a,land=Yy>=g0,tl=(-vy+sqrt(vy*vy+2240*max(0,g0-y)))/1120,q=a-tl
   push(X,land?g0-12:Yy,land?1.5:min(a,tl)*(z.i%2?5.4:-4.6));alpha(land?1-E(.1,.5,q):1);c.translate(0,z.h*.4*(land?0:1));D({still:1,climb,coat:z.how==='stone'?'stone':z.skin,tint:z.how==='burn'?['#2a1010',.6]:z.how==='soup'?['#ff8a3a',.55]:undefined});pop()
   if(z.how==='burn'&&!land)for(let i=0;i<3;i++)lite(X,Yy-i*22,34-8*i,'#ff8a2a',.7);if(z.how==='zap'&&a<.4)lightning(X-30,Yy-60,X+30,Yy+30,'#8fe4ff',.7,z.i,2)
   if(z.how==='soup'&&a<1)for(let i=0;i<3;i++)puff(X+8*i,Yy-30-20*i,24+20*a,i,.3*(1-a))
   if(land&&q<1&&g0>60)lavaSplash(z.tk+tl,X,.42,LAV);else if(land&&q<.7)for(let i=0;i<5;i++)puff(X+(i-2)*30*(1+q),g0-8-20*q,30+60*q,i,.5*(1-q/.7))}
  if(a>=0&&a<.35&&z.how==='shot')for(let i=0;i<6;i++){const b=i*1.05+z.i,q=1-exp(-8*a);dot(x+cos(b)*30*q,y-z.h*.55+sin(b)*26*q+80*a*a,3.4*(1-a/.35),i%2?'#8fd04a':'#5a8a2a')}
 }
}
function stream(x,y,u,v,kind){
 const l=hypot(u-x,v-y),a=atan2(v-y,u-x),n=ceil(l/20)
 if(kind==='tr'){for(let i=0;i<n;i++){const k=((i/n+T*3.4)%1),r=8+34*k,X=x+cos(a)*l*k-sin(a)*7*sin(T*30+i*2)*k,Y=y+sin(a)*l*k+cos(a)*7*sin(T*30+i*2)*k-14*k*k;lite(X,Y,r*2.1,k<.45?'#ffb03a':'#ff6a1e',.55*(1-k*.6));dot(X,Y,r*.55,k<.3?'#fff0b8':k<.6?'#ffb43a':'#ff7a24')}}
 else for(let i=0;i<n*1.6;i++){const k=((i/(n*1.6)+T*2.6)%1),X=mix(x,u,k),Y=mix(y,v,k)-sin(k*PI)*l*.1;dot(X,Y,5+6*k,'#bff0ff','#4a9fd0',1.4)}
}
function drawShots(){
 for(const s of S.shots){
  const q=T-s.t;if(q<-1.2||q>1.3)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||gunAt(s.g),u=1+q/f,an=atan2(s.y-my,s.x-mx)
  if(u>0&&u<1){
   if(k==='mg'||k==='gb'||k==='us'||k==='ar')RELIC.ember(k,s,mx,my,u,an)
   else if(k==='rifle'||k==='drone')tracer(mix(mx,s.x,u),mix(my,s.y,u),56,7,an,'#ffb030')
   else if(k==='fw'){const Hh=k==='fw'?260:90,P=e=>[mix(mx,s.x,e),mix(my,s.y,e)-Hh*4*e*(1-e)],[X,Y]=P(u),[X2,Y2]=P(min(1,u+.03));for(let i=1;i<9;i++){const e=max(0,u-i*.035),[a,b]=P(e);puff(a,b,8+i*3.4,i,.5)}push(X,Y,atan2(Y2-Y,X2-X));flash(-16,0,PI,.6);box(-14,-5,24,10,k==='fw'?BULB[floor(s.t*7)%5]:'#c9242c',K,2.2,2);poly([10,-5,20,0,10,5],'#fff',K,1.8);pop()}
   else if(k==='ph'){push(mix(mx,s.x,u),mix(my,s.y,u),an);const im=I.x_bolt;c.drawImage(im,-84,-9,104,14);pop()}
   else if(k==='rang'){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)-60*sin(u*PI);push(X,Y,T*26);for(const [a,b] of [[K,13],['#e8a23a',8]])curve([-18,10,0,-10,18,10],a,b,.9);pop()}
   else if(k==='za'){for(let i=0;i<4;i++){const e=u-i*.13;if(e<0)continue;push(mix(mx,s.x,e),mix(my,s.y,e),an);c.beginPath();c.arc(-20,0,20+38*e,-.9,.9);alpha(1-e*.6);paint(null,'#8fe8ff',7);pop()}}
  }
  if((k==='tr'||k==='ca')&&q>-f&&q<.5)stream(mx,my,s.x,s.y,k)
  if(k==='tesla'&&q>-.05&&q<.28){for(let i=0;i<2;i++)lightning(mx,my,s.x,s.y,'#ffc02e',1.4,floor(s.t*9)+i,4);lite(s.x,s.y,90,'#ffa52e',.8);RELIC.glint(mx,my,q+.05,1.3)}
  if((k==='rifle'||k==='drone')&&u>-.2&&u<.5)flash(mx,my,an,.7)
  if(k==='mg'||k==='gb'||k==='us'||k==='ar')RELIC.glint(mx,my,q+f,k==='mg'?.7:1.1)
  if((k==='gb'||k==='us'||k==='fw')&&q>=0){boom(s.x,s.y+10,q,s.boss?50:k==='gb'?46:62,floor(s.t*13));if(k==='fw'&&q<1)for(let i=0;i<18;i++){const a=i*TAU/18,z=130*(1-exp(-4*q));lite(s.x+cos(a)*z,s.y+sin(a)*z+60*q*q,14,BULB[(i+floor(s.t*7))%5],1-q)}}
  else if(q>=0&&q<.4&&s.boss){sparkle(s.x,s.y,q,8,'#ffe0a0',1.2);puff(s.x,s.y,30+60*q,1,.5*(1-q/.4))}
 }
 for(const [t,dur,x,y] of S.lv.pours||[]){const q=T-t;if(q<0||q>dur+.9)continue;const g=groundAt(x);for(let i=0;i<46;i++){const e=((i/46)+T*1.7)%1,Y=y+(g-y)*e*e,born=t+ (dur)*0,h=(T-t)-e*.75;if(h<0||h>dur)continue;const X=x+7*sin(i*3+T*6)*(1+2*e);dot(X,Y,9+5*sin(i),i%3?'#ff8a2e':'#ffb45a','#b8421a',1.6);if(i%5===0)puff(X+14,Y-10,26+30*e,i,.35)}}
 for(const [t,x,y,g] of S.lv.drops||[]){const q=T-t,g0=g??groundAt(x);if(q<0||q>2.3)continue;const Y=y+560*q*q,tl=sqrt(max(0,g0-18-y)/560);if(q<tl){push(x+3*sin(q*30),Y,q*9);barrel(0,16,1.15);pop()}else{const a=q-tl;if(a<.9)for(let i=0;i<12;i++){const b=-PI*(.08+.84*rand(i+t)),v=170+240*rand(i*3);push(x+cos(b)*v*a,g0-14+sin(b)*v*a+430*a*a,a*12+i);alpha(1-E(.5,.9,a));box(-14,-4,28,7,i%2?'#a8672f':'#d99a55',K,1.8);pop()}}}
}
function beam(x,y,u,v,w,col){const l=hypot(u-x,v-y);push(x,y,atan2(v-y,u-x));adding(()=>{c.drawImage(beamTex(col),0,-w*2.2,l,w*4.4);c.drawImage(beamTex(col),0,-w,l,w*2)});pop();lite(u,v,w*5,col,.9);lite(x,y,w*4,col,.8)}
function boom(x,y,t,r,sd=0,sweet=1){ // flash, fire, then sweets and confetti
 if(t<0||t>1.6)return;const u=1-exp(-9*t),s=r*2.5
 if(t<.46){const k=(1-t/.46)**2;lite(x,y,r*4,'#ff9a3a',.6*k);lite(x,y,r*1.9,'#fff0c0',.9*k)}
 if(t>.05)for(let j=0;j<6;j++){const a=j*2.4+sd,d=r*(.12+.75*rand(sd+j))*(.35+.85*u+.35*t);puff(x+cos(a)*d,y+sin(a)*d*.75-r*(.45*t+.4*t*t),r*(.7+.7*rand(sd+j*3))*(.55+.75*u+.5*t),a+t*.6,.55*E(.04,.24,t)*(1-E(.35+.3*rand(j),1.5,t)))}
 spr('ex2',x,y-r*.3*t,s*(.45+.6*u),0,sd-t*.4,E(.07,.2,t)*(1-E(.3,.7,t)));spr('ex1',x,y,s*(.28+.78*u),0,sd+t*.9,1-E(.15,.36,t));if(t<.14)spr('ex0',x,y,s*(.75+2.2*t),0,sd,1-t/.14)
 if(t<.34)shock(x,y,t,r*2.2,'#ffe0a0')
 if(t<1.2)for(let i=0;i<9;i++){const a=-PI*(.05+.9*rand(sd+i)),v=r*(4+5*rand(sd+i*3+1)),X=x+cos(a)*v*(1-exp(-2*t))/2,Yy=y+sin(a)*v*(1-exp(-2*t))/2+300*t*t;push(X,Yy,t*11*(i%2?1:-1)+i);alpha(1-E(.8,1.2,t));box(-5,-2.5,10,5,i%2?'#6a4028':'#3a2a30');pop()}
}
// ---------- Signs and lettering ----------
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
const F1='Lilita',BULB=['#ff4a4a','#ffd23a','#4affa0','#4ab8ff','#ff7ae0']
function plaque(x,y,w,h,col=['#b8763c','#7a4726']){ // carved timber board with iron corners
 box(x,y+5,w,h,'#0a061f88',null,0,12);box(x,y,w,h,vert(y,h,...col),K,5,12);c.save();c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,9);c.clip();for(let v=y+h/3;v<y+h-4;v+=h/3)line(x,v,x+w,v,'#2a141244',2.4);for(let i=0;i<w/70;i++){const u=x+20+rand(i*7+w)*w,v=y+8+rand(i*3+h)*(h-16);line(u,v,u+34,v,'#ffffff1f',2)}c.restore();box(x+6,y+6,w-12,h-12,null,'#ffe3a077',2,8)
 for(const u of [x+13,x+w-13])for(const v of [y+13,y+h-13])dot(u,v,4.6,'#c6cede',K,1.8)}
const metres=()=>round(8+(hutH()-2)*13)
function hud(lv,o){
 if(o<=0)return;if(!clean){push(0,-140*(1-o));plaque(26,26,470,104);box(38,38,96,80,vert(38,80,'#fff2c4','#ffc23a'),K,3.4,10);label(lv.tag||'LEVEL',86,55,19,'#7a2a12',null,0,'center',F1);label(lv.num,86,88,lv.num.length>2?36:50,'#e0402a',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,150,63,lv.title.length>17?29:35,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',151,101,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-140*(1-o));plaque(1514,26,380,104,['#4a6a8a','#2a3f5e']);label('ZOMBIES DOWN',1534,57,23,'#cfe6ff',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1874,57,31,'#fff',K,6,'right',F1)
 {const m=max(0,round(LAV/10)),q=sat(LAV/340),hot=m<14&&cool<.5&&sin(T*8)>0;label('LAVA BELOW',1534,101,23,hot?'#ff6a4a':'#ffb46a',K,4,'left',F1);box(1690,92,92,18,'#0f1a30',K,2.6,6);box(1692,94,88*(1-q)+4,14,hor(1692,88,'#ffcf3a','#ff3a1a'),null,0,5);label(m+' M',1874,101,27,hot?'#ff8a6a':'#fff',K,5,'right',F1)}pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#6a2430','#38101e']);label(b.name,1004,48,27,'#ffd9b0',K,6,'center',F1);box(640,66,728,17,'#0a0c2a',K,3,8);if(h>.005)box(642,68,724*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function shutters(k){ // log gates: k=1 closed, 0 open
 if(k<=.001)return;const pic=layer('shut',1920,560,()=>{for(let i=0;i<11;i++){const y=i*51;box(-10,y,1940,51,vert(y,51,'#c08a4e','#93602f','#5a3820'),K,5);for(let j=0;j<16;j++)line(j*128+60*rand(i*7+j),y+12+26*rand(j+i*5),j*128+70+60*rand(i+j),y+13+26*rand(j+i*5),'#3a201655',3)}for(const x of [330,960,1590]){box(x-34,-6,68,580,hor(x-34,68,'#8b97b0','#5d6a86','#3d4660'),K,5);for(let i=0;i<11;i++){dot(x-18,26+i*51,6,'#d9e2f0',K,2.4);dot(x+18,26+i*51,6,'#d9e2f0',K,2.4)}}},1)
 const y=mix(-575,-15,k);c.drawImage(pic,0,y);c.drawImage(pic,0,1080-560-y);if(k>.02){for(const v of [y+552,1080-560-y-12]){box(-10,v,1940,20,'#3d4660',K,4);stripes(-10,v+4,1940,12)}}
}
function levelCard(lv){
 if(T<.55&&lv.i>0)shutters(1-E(.12,.55,T));if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#140c22d8');stripes(-6,352,1932,20);stripes(-6,710,1932,20);pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label('LEVEL '+lv.num,0,0,170,'#ffc93a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*230,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3,gear:n==='vn'?'cone':0});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,(lv.boss?212:186)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#3f7a5a','#1f4a3a']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5321e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5,z*.5);for(const e of [-1,1])for(const u of [-1,1]){const P=[e*p,u*(z-m),e*p,u*z,e*(p-m),u*z];pathL(P,K,15);pathL(P,'#ffcf3a',9);c.save();c.setLineDash([12,12]);c.lineCap='butt';pathL(P,'#2a2436',9);c.restore()}pop()}}
 }
 for(const [t0,text,good,wy] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t);const under=(lv.show||[]).some(r=>r[0]<t0+1.9&&r[0]+2.6>t0);push(960,wy??(under?320:250)+(lv.boss?18:0),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+120;poly([-w/2-34,-40,w/2+34,-46,w/2+14,42,-w/2-14,46],good?vert(-44,88,'#35a86a','#17603f'):vert(-44,88,'#ff5a40','#a5201e'),K,6);label(text,0,2,66,'#fff',K,12,'center',F1);pop()}
 if(lv.qr){const [t0,t1]=lv.qr;if(T>t0&&T<t1){const k=E(t0,t0+.4,T)*(1-E(t1-.35,t1,T));qrCard(26,150,k,13,-1)}}
 if(lv.cta){const [t0,a,b]=lv.cta,t=T-t0,D=lv.cta[3]??4.6;if(t>0&&t<D){const q=E(0,.35,t)*(1-E(D-.35,D,t));push(1894,1052+190*(1-q),-.012);const w=560;line(-w+60,-150,-w+60,40,K,20);line(-w+60,-150,-w+60,40,'#8a5530',13);line(-70,-150,-70,40,K,20);line(-70,-150,-70,40,'#8a5530',13);plaque(-w,-142,w,112);label(a,-w/2,-107,32,'#fff',K,7,'center',F1);label(b,-w/2,-64,40,'#ffd24a',K,8,'center',F1);push(-w+34,-146,.3*sin(T*9)*exp(-((t-.6)%1.6)*2));bell(0,14,34);pop();pop()}}
}
function talk(lv){
 for(const [t0,n,text,len] of lv.lines||[]){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??54)-(p.air||0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);c.font='37px '+F1;const w=c.measureText(text).width+52,bx=clean?clamp(X,w/2+232,1688-w/2):clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-68,w,66,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-34,37,'#2a1430',null,0,'center',F1);pop()}
}
// ---------- One picture ----------
function setup(i){
 const lv=LV[i];L=lv.L;stage=()=>1;lost={};twist={};S={i,lv,tracks:{},...simulate(lv)}
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n)),busy=(lv.guns||[]).filter(g=>!(g.from>0)&&g.to===undefined).map(g=>g.n)
 S.crew=crew.filter(n=>!busy.includes(n)&&!(lv.away||[]).includes(n));for(const n of S.crew)S.tracks[n]=track(n,lv);for(const n of lv.away||[])if(lv.crew?.[n])S.tracks[n]=track(n,lv)
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const g=(lv.guns||[]).find(q=>q.n===n&&T>=(q.from??-9)&&T<=(q.to??1e9));if(g){const p=gunAt(g);return{x:p[0]-g.d*46,y:p[1]}}return S.tracks[n]?where(n):null}
}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const s of S.shots)if(s.t<=T&&T-s.t<.4&&(s.g.k==='gb'||s.g.k==='us'||s.g.k==='fw'))a+=1.8*exp(-8*(T-s.t));return min(a,24)}
function drawGuns(lv){
 for(const g of lv.guns||[]){const a0=g.from??-9;if(T<a0-.01||T>(g.to??1e9))continue
  const [x,y,rot]=gunAt(g);let nx=null,last=99,lt=null;for(const s of S.shots){if(s.g!==g)continue;if(s.t0<=T){last=T-s.t0;lt=s}else{nx=s;break}}
  const cur=nx&&nx.t0-T<.9?nx:null,aim=s=>g.k==='fw'?-1:atan2(s.y-(y-44),abs(s.x-x));let a=-.12+.06*sin(T*1.1+x);if(lt)a=mix(aim(lt),a,E(.5,1.2,last));if(cur)a=mix(a,aim(cur),E(0,1,1-(cur.t0-T)/.9))
  const mood=lv.mood?.(g.n,T)??2,ge=g.n==='vn'?'cone':g.gear??0;push(x,y,rot);c.translate(-x,-y)
  if(g.ledge)ledge(x,y,g.d)
  if(g.k==='rifle'){a=clamp(a,-1.1,1.15);ball(g.n,x,y,R0,g.d,{mood,gear:ge,tilt:last<.15?-.08*g.d:0});push(x,y-R0,0,g.d*R0/19,R0/19);tool('rifle',a);pop();g.mz=[x+g.d*44*cos(a),y-R0+6+44*sin(a)]}
  else if(g.k==='rang'){ball(g.n,x,y,R0,g.d,{mood,tilt:last<.25?.3*g.d:-.1*g.d});g.mz=[x+g.d*24,y-40]}
  else if(g.k==='tesla'){RELIC.totem(x,y,g.s??1,power(x,y)>.2?1:0);g.mz=[x,y-135*(g.s??1)];if(g.n)ball(g.n,x-g.d*52,y,20,g.d,{mood})}
  else if(g.k==='drone'){const u=T*.7+(g.sd??0),X=x+(g.rx??260)*cos(u),Y=y+(g.ry??60)*sin(u*1.7);const im=I.drone;push(X,Y,.1*cos(u));c.drawImage(im,-46,-22,92,44);pop();g.mz=[X,Y+16]}
  else if(g.k==='fw'){ball(g.n,x-g.d*44,y,20,g.d,{mood});for(let i=0;i<3;i++){push(x+g.d*(-14+i*16),y,g.d*(.24+.12*i));box(-8,-52,16,52,BULB[i*2%5],K,3,2);box(-10,-54,20,8,'#cfd8ea',K,2.4,2);pop()}g.mz=[x+g.d*14,y-56]}
  else g.mz=gun(g.k,x,y,g.d,clamp(a,-1.2,.95),last,g.n,{mood,s:g.s??1,gear:ge})
  pop()
 }
}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;L=lv.L;T=t;F=round(t*60);c=ctxMain
 wind=lv.wind??.25;storm=typeof lv.storm==='function'?lv.storm(t):lv.storm??0;o_alarm=lv.alarm?.(t)??0;liftA=lv.lift?.(t)??0
 power=lv.power||(()=>1);burnt=lv.burnt?.(t)||{};lost=lv.lost?.(t)||{};beacons=lv.beacons||(()=>1)
 stage=k=>{const b=lv.build?.[k];return b===undefined?1:E(b,b+.9,t)>=.999?1:sat((t-b)/.9)}
 twist=lv.twist?.(t)||{}
 cam={x:keyed(lv.cam,t,1),y:keyed(lv.cam,t,2),z:keyed(lv.cam,t,3)}
 cam.x+=5*sin(t*.5)/cam.z;cam.y+=4*sin(t*.63+1)/cam.z
 if(HCAM)cam={x:HCAM[0],y:HCAM[1],z:HCAM[2]}
 const q=shaking(lv),p=typeof lv.pal==='function'?lv.pal(t):lv.pal
 LAV=lv.lava?.(t)??LAVT[L]??220;IY=lv.iy?.(t)??(L>=8?700:0);BRK=lv.brk?.(t)??(L>=9?1:0);DECK=lv.deck?.(t)??(L>=8?1:0);cool=lv.cool?.(t)??0;erupt=lv.erupt?.(t)??.35;UP=lv.up?.(t)??0;LAV+=5*sin(t*.7)+UP;cam.y+=UP*.8
 sky(p,lv.skyO?.(t)||{});if(!SILO)lv.far?.(t)
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.0015*sin(t*.8)+(lv.roll?.(t)??0),cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){ground(p);silh(lv,t,p);lavaFront();pop();return}
 lv.behind?.(t);ground(p);lv.back?.(t);drawBridges(lv,t,0)
 parasolNow(lv,t);structure({hut:lv.hut?.(t)});structureFront({hut:lv.hut?.(t)});innerLadders();outside(lv,t);deliveries(lv);lv.mid?.(t)
 drawGuns(lv)
 for(const n of S.crew){const p=where(n);if(lv.hide?.(n,t)||(lv.guns||[]).some(g=>g.n===n&&t>=(g.from??-9)&&t<=(g.to??1e9)))continue;drawBall(n,p,lv.look?.(n,t)||{})}
 lv.walls?.(t);drawHorde(false);drawHorde(true);drawShots();lv.under?.(t);lavaFront();lv.front?.(t)
 pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 weather(lv.air?.(t)||{});lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((q<.07||q>.13?1-q*2:.2)*.75);box(0,0,1920,1080,'#e8f4ff');pop()}})
 lv.over?.(t);if(bare)return
 hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv)
 if(lv.wrap!==0&&t>lv.dur-.34)shutters(E(lv.dur-.34,lv.dur-.02,t))
}
function drawBridges(lv,t){for(const b of BR)if(L>=b.from&&L<=b.to){const o=lv.bridge?.(b.id,t)??{};if(o===0||o.gone)continue;bridge(b,o)}}
function outside(lv,t){ // fittings that stay once they are built
 const has=(l,k)=>L>l||L===l&&(lv.parts?.[k]===undefined||t>=lv.parts[k]),grow=(l,k)=>L>l?1:L===l&&lv.parts?.[k]!==undefined?E(lv.parts[k],lv.parts[k]+.8,t):L===l?1:0
 if(L>=3&&(L>3||S1(find('forge'))>=1)){pushTower('A');chimney(168,-RH-4,110);pop()}
 if(L>=6)for(const [x,l,k,y,d] of [[-430,6,'fanW',L>=9?-3*RH:L>=7?-2*RH:-RH,-1],[504,6,'fanE',-4,1]]){const g=grow(l,k);if(g>0)bigFan(d<0?x-60:x+120,y,g,lv.fan?.(t)??.5,d)}
 const nf=typeof lv.noflags==='function'?lv.noflags(t):lv.noflags
 if(L>=5&&!nf&&topOf('B')>0){const F0=crewFlags(),tb=topOf('B');flagLine(10,hutY()-112,TW.B.x-104,-tb*RH-88,44,L>=9?F0.slice(0,13):F0,28)}
 if(L>=9&&!nf){const F0=crewFlags(),tc=topOf('C');if(tc>0)flagLine(TW.C.x-96,-tc*RH-88,-10,hutY()-112,44,F0.slice(13),28)}
}
function bigFan(x,y,g,sp,d){push(x,y,0,g);line(0,0,0,-92,K,18);line(0,0,0,-92,'#8b97b0',11);poly([-30,4,30,4,12,-20,-12,-20],'#5d6a86',K,3.4);push(0,-100);dot(0,0,58,null,K,12);dot(0,0,58,null,'#e8842a',7);push(0,0,T*(2+16*sp));for(let i=0;i<5;i++){push(0,0,i*TAU/5);poly([4,-7,44,-20,53,3,8,9],grad(0,-20,52,28,'#ffffff','#a9bcd4'),K,2.6);pop()}pop();dot(0,0,12,'#e8842a',K,3);for(let i=0;i<4;i++)line(0,0,56*cos(i*PI/2+.8),56*sin(i*PI/2+.8),'#5d6a8688',3);pop();pop();if(sp>.6)for(let i=0;i<6;i++){const e=(T*1.6+i/6)%1;curve([x+d*(50+300*e),y-100+(i-3)*22,x+d*(110+300*e),y-108+(i-3)*24,x+d*(170+320*e),y-100+(i-3)*26],'#ffffff',3.4*(1-e))}}
let DK=null
function darkness(d,L0){
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(4,6,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
const LAVT={1:330,2:316,3:300,4:284,5:246,6:204,7:160,8:226,9:214,10:204,11:192,12:176,13:150,14:160,15:170}
let ctxMain=null
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1)
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;L=lv.L;k+=lv.nohud||lv.hook?0:simulate(lv).kills.length})}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();tidyTints();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i];if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'volcano',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,s.g.k,s.x,s.boss?1:0]),kills:S.Z.filter(z=>z.tk<lv.dur).map(z=>[z.tk,z.how,z.x0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],pours:lv.pours||[],drops:lv.drops||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}

}
