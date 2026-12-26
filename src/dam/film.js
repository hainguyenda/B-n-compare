window.makeDamFilm=async(O={})=>{
const BASE=O.base??'dam/',KS=O.scale??1;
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
function tinted(n,col,a){return TINT[n+col+a]??=tex(I[n].width,I[n].height,x=>{x.drawImage(I[n],0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,I[n].width,I[n].height)})}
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
const RAW='cl0 cl1 fat pe0 pe1 para drone light tesla nest1 ex0 ex1 ex2 ex3 b_ar b_ca b_gb b_ph b_sc b_tr b_us b_za g_ar g_ca g_gb g_ph g_tr g_us g_za tox ba0 ba1 bat0 bat1 br0 br1 cr0 cr1 dig0 dig1 rat rubble esaw segg'.split(' ');for(let a=0;a<3;a++)for(let b=0;b<6;b++)RAW.push('z'+a+b)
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
function lantern(x,y,s=1,on=1){RIVER.paperLamp(x,y,s,on)}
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
function crate(x,y,s,co){RIVER.basket(x,y,s,co)}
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
// ===================== The valley, the lake and the weather =====================
// Units: the floor of the first hut is y=0, up is negative. The lake is on the left, the dry valley on the right. Nothing here is a real place.
const W=1920,H=1080,{ceil}=Math,RH=136
let cam={x:0,y:0,z:1},pal='dew',WL=110,WR=190,GUST=0,ROAD=0 // WL: height of the lake, WR: of the water in the valley, GUST 0..1 storm, ROAD 0..1 how much of the old road has been washed away
const LAYER={},SEEN=[]
const layer=(k,w,h,fn,s=1)=>LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;return v})()
// pictures that belong to one palette are dropped two palettes later, so a long export never piles them up
const usePal=p=>{if(SEEN.at(-1)===p)return;const i=SEEN.indexOf(p);if(i>=0)SEEN.splice(i,1);SEEN.push(p);while(SEEN.length>3){const o='@'+SEEN.shift()+'@';for(const k in LAYER)if(k.includes(o)){LAYER[k].width=0;delete LAYER[k]}}}
// s sky · m ridges far to near · t trees · g grass, earth, rock, deep · w water top, middle, deep · sun [x,y,r,colour,moon] · mist
const VAL={
 dew:{s:['#5ab8e8','#a4e0ea','#ffeebc','#ffd9a0'],m:['#9ccbd4','#7cb4a4','#5a9a74'],t:['#4f9e4a','#7cc455'],g:['#8fcf4e','#b98a56','#8a6048','#523a38'],w:['#c4fbf0','#3fc4cc','#1b7a9c'],sun:[1420,250,84,'#fffbe0'],mist:'#fff3d0'},
 noon:{s:['#2a86dc','#6cc0f4','#c8eefa','#f6fbe0'],m:['#8ab4dc','#6a9ec0','#5aa07a'],t:['#3f9a4e','#8ad05a'],g:['#9ad84e','#c4925a','#8f6650','#553c3c'],w:['#c8f8ff','#35a8e4','#1a62ae'],sun:[430,210,80,'#ffffe8'],mist:'#eafaff'},
 reed:{s:['#f0a83a','#ffd566','#fff0a8','#fffbe0'],m:['#d8b85a','#b0a050','#7f8f4a'],t:['#8a9a3a','#c8c04a'],g:['#c4cf4a','#b07c44','#7e5838','#4a3430'],w:['#fdf9cc','#5cc4a4','#2a7a80'],sun:[1500,330,96,'#fffff0'],mist:'#fff0b0'},
 rust:{s:['#5a2a5a','#c0504e','#ff9a52','#ffd488'],m:['#a45a6a','#844858','#5e3a4c'],t:['#7a4a3a','#b8703e'],g:['#c49a4a','#a0603e','#704038','#402a30'],w:['#fff4e0','#6286a8','#2e3c6a'],sun:[1330,450,110,'#ffeab0'],mist:'#ffb88a'},
 fog:{s:['#0b1330','#1b2c56','#3c5478','#7488a0'],m:['#2c4060','#223452','#1a2843'],t:['#1f3a44','#2f5458'],g:['#4a7058','#4a4a5c','#343448','#1f2034'],w:['#a8c4d8','#2f5a80','#14284a'],sun:[1450,190,66,'#eef4ff',1],mist:'#9ab0c8',star:.6},
 canyon:{s:['#2e6ac0','#7aa8e4','#ffc4c0','#ffe4c8'],m:['#c08ab0','#a46a90','#7f4c6e'],t:['#5a9a6a','#e8b05a'],g:['#c4d060','#d07c5a','#9c4f50','#5a3040'],w:['#ffe4e4','#6ab0d8','#3a6ab0'],sun:[520,280,76,'#fffbe8'],mist:'#ffd4d0'},
 lilac:{s:['#4a3aa4','#9a6cd0','#f4a0c8','#ffd8b8'],m:['#8a70c0','#6a549e','#4c3f7c'],t:['#4a6a8a','#8a80c8'],g:['#8ac08a','#8a6a90','#5e4870','#352c4c'],w:['#ffe0f4','#8a80dc','#3f3c94'],sun:[1500,400,92,'#fff0d8'],mist:'#f0c0e0'},
 squall:{s:['#16302e','#3a6258','#86a47c','#d8d49a'],m:['#5a7c6c','#406055','#2c463f'],t:['#2f5a44','#5a8a50'],g:['#7a9c50','#6e6a4e','#4c4a40','#2c2e2e'],w:['#dcefc4','#4f9080','#1f4c50'],sun:[1420,240,64,'#f4f4c8',1],mist:'#b8c8a0',rain:.35},
 gold:{s:['#e87a3a','#ffb552','#ffe08a','#fff6cc'],m:['#e0a070','#b87c5a','#8a5c4a'],t:['#a06a2e','#e0a03a'],g:['#d8c04a','#b87a42','#84553a','#4c342e'],w:['#fff4cc','#58a0a6','#28566e'],sun:[960,430,120,'#fffde8'],mist:'#ffe0a0'},
 gale:{s:['#20262f','#424c58','#72808a','#a4acac'],m:['#56636e','#434f5a','#313c47'],t:['#2e4540','#4c6658'],g:['#6a7f56','#5f564e','#433f40','#282a30'],w:['#d4e4e8','#5c7c8c','#2c4356'],sun:[1500,220,56,'#d4dce0',2],mist:'#a8b4ba',rain:1},
 volt:{s:['#0e0726','#2c1458','#5a2a8c','#a45ab8'],m:['#452a74','#33205c','#231844'],t:['#2c2c58','#4c3f80'],g:['#5a5a90','#4c3a66','#33284e','#1c1832'],w:['#e0c8ff','#5a48b0','#241c5c'],sun:[420,230,60,'#e8d8ff',1],mist:'#9a7ad0',rain:.8},
 swamp:{s:['#0c1c14','#2c4c24','#7c9a2e','#dcdc6a'],m:['#4c6a34','#38522c','#273d24'],t:['#3a5a24','#7c9a34'],g:['#8aac3a','#5e5a34','#403f2a','#24271e'],w:['#f0f8b0','#4c9474','#1c4a4c'],sun:[1450,280,84,'#fbffc0',1],mist:'#c0cc6a'},
 brim:{s:['#1c0a20','#5c1a30','#c43c34','#ff9a50'],m:['#6c2c40','#4e2034','#341828'],t:['#3a2834','#6a3a3c'],g:['#7a6a4a','#6a4040','#482c34','#281a24'],w:['#dce8ff','#5c74a4','#282c58'],sun:[960,490,130,'#ffd89a'],mist:'#ff8a6a',rain:.6},
 still:{s:['#0a1a3c','#183a68','#3f78a0','#9cc8c4'],m:['#2f5878','#234664','#19344e'],t:['#1f4650','#356c68'],g:['#4a7a68','#3f4c60','#2c364a','#192034'],w:['#d0f4f0','#2f7894','#12384e'],sun:[1410,220,74,'#f4fbff',1],mist:'#8ab8c0',star:.8},
 grin:{s:['#12061c','#451040','#a01c58','#ff6a5a'],m:['#5c1a4a','#42133a','#2a0c2a'],t:['#2a1838','#54204c'],g:['#5a4a5c','#4c2c48','#341f38','#1c1224'],w:['#c8fff0','#2e7c86','#10303e'],sun:[960,330,120,'#ffe4c0',1],mist:'#ff5a7a',rain:.45},
 clear:{s:['#3a9ce8','#8ad0f8','#dcf4f4','#fff6d8'],m:['#a0c8e0','#7ab4b8','#5aa484'],t:['#4aa84c','#94d85c'],g:['#9ade54','#c09058','#8c644c','#523a3a'],w:['#d8fffa','#3cc0dc','#1a78b0'],sun:[1420,230,84,'#fffff0'],mist:'#f4ffff'}
}
const lit=(co,k)=>{const n=parseInt(co.slice(1,7),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
const blend=(a,b,k)=>{const A=parseInt(a.slice(1,7),16),B=parseInt(b.slice(1,7),16);return'#'+[16,8,0].map(s=>round(mix(A>>s&255,B>>s&255,k)).toString(16).padStart(2,'0')).join('')}
// ---------- The lie of the land ----------
const lerpK=(k,x)=>{if(x<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(x<k[i][0]){const u=(x-k[i-1][0])/(k[i][0]-k[i-1][0]);return mix(k[i-1][1],k[i][1],u*u*(3-2*u))}return k.at(-1)[1]}
const ROADY=150,CLIFF=1130,TOPY=-126 // the old road, the far bank and its height
const GP=[[-2600,260],[-1500,420],[-720,440],[-430,400],[-300,270],[-216,112],[-150,10],[130,10],[205,48],[318,146],[336,250],[590,258],[628,150],[1040,150],[1108,140],[1128,-40],[1150,-118],[1240,-126],[2600,-150]]
const GQ=GP.map(q=>q.slice());GQ.splice(8,2,[300,10],[322,40],[324,150])
const bedAt=x=>lerpK(L>=4?GQ:GP,x) // the ground itself, pool included
const groundAt=x=>x>316&&x<632?ROADY:bedAt(x) // where feet go: the pool has a plank bridge over it
const wave=(x,k=1)=>(2.6+7*GUST)*k*(sin(x*.013+T*1.5)+.5*sin(x*.031-T*2.1+1))
// ---------- Sky ----------
const RW=2600
const pine=(x,y,h,co)=>poly([x-h*.24,y,x-h*.08,y-h*.32,x-h*.18,y-h*.32,x-h*.05,y-h*.64,x-h*.12,y-h*.64,x,y-h,x+h*.12,y-h*.64,x+h*.05,y-h*.64,x+h*.18,y-h*.32,x+h*.08,y-h*.32,x+h*.24,y],co)
const ridge=(p,k)=>layer('rg@'+p+'@'+k,RW,600,()=>{const S=VAL[p],co=S.m[k],base=[250,200,120][k],yy=x=>{const a=x/RW*TAU;return 600-base-(k===0?150*abs(sin(a*2+.6))**1.6+60*abs(sin(a*5+1)):k===1?74*sin(a*2+2)+34*sin(a*5):44*sin(a*3+4)+20*sin(a*7))}
 const P=[0,600];for(let x=0;x<=RW;x+=20)P.push(x,yy(x));P.push(RW,600);poly(P,vert(600-base-200,base+200,lit(co,.16),co,lit(co,-.06)))
 if(k===0){for(let x=0;x<RW;x+=20){const y=yy(x);if(y<230)poly([x,y,x+20,yy(x+20),x+20,yy(x+20)+(230-y)*.32*(1+.6*rand(x)),x,y+(230-y)*.3*(1+.6*rand(x+20))],'#ffffff'+(p==='grin'||p==='brim'?'22':'5c'))}for(let i=0;i<26;i++){const x=rand(i*3)*RW,y=yy(x);line(x,y+6,x+40*(rand(i)-.5)+20,y+60+60*rand(i*5),'#ffffff14',7)}}
 else for(let i=0;i<(k===1?120:80);i++){const x=(i+rand(i*3))*RW/(k===1?120:80),h=(k===1?46:84)*(.6+.8*rand(i*7));for(const o of [0,-RW,RW])if(x+o>-60&&x+o<RW+60)pine(x+o,yy(x)+8,h,i%3?lit(co,-.1):lit(co,-.2))}
 if(k===1)for(const x of [560,1720]){const y=yy(x)+6;poly([x-20,y,x+22,y,x+34,600,x-36,600],'#ffffff55');for(let i=0;i<6;i++)line(x-14+i*6,y+6,x-22+i*9,600,'#ffffff44',3)}},.62)
const tileX=(sc,w)=>-(((sc%w)+w)%w)
function haze(y,h,col,a){box(0,y,1920,h,(()=>{const g=c.createLinearGradient(0,y,0,y+h),k=round(a*255).toString(16).padStart(2,'0');g.addColorStop(0,col+'00');g.addColorStop(1,col+k);return g})())}
const cloudPic=d=>layer('cloud'+d,900,480,()=>{for(let i=0;i<30;i++){const u=rand(i*3),q=sin(u*PI);puff(170+560*u,250+30*rand(i*7)-80*q*rand(i),110+130*q,i,.62,d)}},.6)
function sky(p,o={}){usePal(p);const S=VAL[p],z=cam.z,dy=clamp(-(cam.y+130)*.1,-60,120)
 c.drawImage(layer('sky@'+p+'@',32,540,()=>{const g=c.createLinearGradient(0,0,0,400);S.s.forEach((q,i)=>g.addColorStop([0,.4,.76,1][i],q));box(0,0,32,540,g)}),0,0,W,H)
 if(S.star)for(let i=0;i<90;i++){const q=.45+.55*sin(T*1.4+i*2.3);dot(rand(i*3)*1920,rand(i*7)*620+dy*.5,.8+1.5*rand(i*5)**2,'#ffffff');if(i%7===0)lite(rand(i*3)*1920,rand(i*7)*620+dy*.5,16,'#d8ecff',.7*q*S.star)}
 {const [x,y,r,co,k]=S.sun,X=x-cam.x*.03,Y=y+dy;lite(X,Y,r*(k?4.4:6.4),k?blend(co.slice(0,7),'#a9c8ff',.3):co.slice(0,7),k===2?.3:.6);dot(X,Y,r,k===1?radial(X,Y,r*1.05,'#ffffff','#f0f5ff','#c3d2ec'):co);if(k===1)for(const [u,v,q] of [[-.26,-.17,.16],[.22,.25,.2],[.32,-.3,.1]])dot(X+u*r,Y+v*r,q*r,'#a9bfe466')
  if(!k)adding(()=>{for(let i=0;i<9;i++){alpha(.03+.025*sin(T*.7+i*1.9));const a=i*TAU/9+T*.02;poly([X,Y,X+1700*cos(a-.07),Y+1700*sin(a-.07),X+1700*cos(a+.07),Y+1700*sin(a+.07)],co.slice(0,7))}})}
 const dk=['fog','squall','gale','volt','swamp','brim','grin','still'].includes(p)?1:0
 for(let i=0;i<8;i++){const q=.6+.7*rand(i*5+1),x=((rand(i*3)*2900+T*(7+8*q)*(1+GUST*7)-cam.x*.05)%2900)-560;push(x,20+i*46+dy*.7,0,q*1.25,q);alpha((o.clouds??1)*(p==='gale'||p==='volt'?.85:dk?.42:.72));c.drawImage(cloudPic(dk),-70,-120,900,480);pop()}
 const hz=540+(min(WL,170)-cam.y)*z
 for(let k=0;k<3;k++){const f=[.07,.14,.26][k],s=(.8+.2*z)*(1+k*.08),w=RW*s,y=mix(900+dy,hz+40,.3+.2*k),im=ridge(p,k),sc=cam.x*f*z+300*k;let x=tileX(sc,w);for(;x<W;x+=w)c.drawImage(im,x,y-600*s,w,600*s);box(0,y-1,W,max(0,H-y+2),S.m[k]);haze(y-320*s,320*s+1,S.mist,.3-.05*k)}
}
// ---------- Trees and things that stand along the old road ----------
const treePic=(p,k)=>layer('tree@'+p+'@'+k,420,540,()=>{const [a,b]=VAL[p].t;c.translate(210,520);
 if(k===0){poly([-16,6,-10,-150,10,-150,16,6],hor(-16,32,'#a8703e','#5a3622'),K,5);for(const [x,y,r] of [[-80,-190,66],[78,-186,70],[-40,-270,74],[50,-276,70],[0,-340,62],[0,-200,80]])dot(x,y,r+5,K);for(const [x,y,r] of [[-80,-190,66],[78,-186,70],[-40,-270,74],[50,-276,70],[0,-340,62],[0,-200,80]])dot(x,y,r,radial(x-r*.3,y-r*.4,r*1.3,b,a,lit(a,-.35)));for(let i=0;i<16;i++)curve([-90+rand(i*3)*180,-190-150*rand(i*5),-80+rand(i*3)*180,-200-150*rand(i*5),-66+rand(i*3)*180,-190-150*rand(i*5)],lit(b,.25)+'aa',5)}
 else if(k===1){poly([-12,6,-8,-90,8,-90,12,6],hor(-12,24,'#8a5a3a','#4a2c22'),K,5);for(let i=0;i<4;i++){const y=-70-i*84,w=120-i*24;poly([-w,y,-w*.5,y-60,-w*.6,y-60,0,y-140,w*.6,y-60,w*.5,y-60,w,y,w*.4,y+16,0,y+4,-w*.4,y+16],grad(-w,y-140,2*w,150,b,a,lit(a,-.4)),K,5)}}
 else{for(const [q,w] of [[K,30],['#a8784a',20]])curve([0,6,14,-110,-6,-220,24,-330],q,w);for(let i=0;i<8;i++)line(-8+4*(i%3),-20-i*38,14+4*(i%3),-24-i*38,'#5a3a22',3);for(let i=0;i<7;i++){const q=-PI/2+(i-3)*.52,X=24+130*cos(q),Y=-330+90*sin(q)+34*abs(i-3)*.9;blob([24,-336,24+70*cos(q-.12),-340+66*sin(q-.12),X,Y,24+60*cos(q+.2),-318+50*sin(q+.2)],i%2?a:b,K,5,.5)}for(const [x,y] of [[12,-318],[34,-312],[22,-304]])dot(x,y,11,'#8a5a2e',K,3)}},1)
const TREES=[[700,0,.62],[792,1,.7],[868,0,.8],[958,1,.86],[1034,2,.7],[1216,0,.6],[1330,1,.8],[1460,0,.84],[1600,1,.9],[-1180,1,.8]]
function backRow(){ // everything behind the road, which the water will reach one day
 for(const [x,k,s] of TREES){if(x<0)continue;const y=x>CLIFF?bedAt(x)+6:ROADY+4;push(x,y,.018*sin(T*(1.1+2*GUST)+x)*(1+3*GUST),s*(x%4<2?1:-1),s);c.drawImage(treePic(pal,k),-210,-520,420,540);pop()}
 const S=VAL[pal];for(let i=0;i<11;i++){const x=660+i*40;if(rand(i*3)<.35)continue;blob([x-26,154,x-22,130,x-4,118-10*rand(i),x+18,130,x+26,154],i%2?S.t[0]:S.t[1],K,3,.7)}
 // fence and an old mile post
 for(let i=0;i<8;i++){const x=655+i*48,q=ROAD*1.4-i*.05;if(q>.6)continue;push(x,152,q*.8);box(-4,-34,8,36,'#c99a5e',K,2.6,2);pop();if(i<7&&q<.1)for(const y of [-28,-14])line(x,152+y,x+48,152+y,K,6),line(x,152+y,x+48,152+y,'#e0b878',3)}}
// ---------- The ground, cut open ----------
function earth(){const S=VAL[pal],K0=L>=4?GQ:GP,x0=max(-2500,cam.x-960/cam.z-30),x1=min(2500,cam.x+960/cam.z+30),P=[x0,1300],Q=[];for(let x=ceil(x0/12)*12;x<=x1;x+=12)Q.push(x,bedAt(x));Q.push(x1,bedAt(x1));P.push(x0,bedAt(x0),...Q,x1,1300)
 poly(P,vert(-130,800,S.g[1],S.g[1],S.g[2],S.g[3],S.g[3]));c.save();c.beginPath();for(let i=0;i<P.length;i+=2)i?c.lineTo(P[i],P[i+1]):c.moveTo(P[i],P[i+1]);c.closePath();c.clip()
 for(let j=0;j<5;j++){const R=[];for(let x=x0;x<=x1+30;x+=40)R.push(x,bedAt(x)*.6+90+j*92+16*sin(x*.006+j*2)+8*sin(x*.02+j));curve(R,j%2?lit(S.g[2],-.16)+'88':lit(S.g[1],.12)+'55',10+j*4)}
 for(let i=0;i<110;i++){const x=-1300+i*27+20*rand(i),y=bedAt(x)+34+rand(i*7)*330,r=6+17*rand(i*11);if(x<x0-20||x>x1+20)continue;blob([x-r,y,x-r*.4,y-r*.7,x+r*.7,y-r*.6,x+r,y+r*.2,x,y+r*.6],i%3?lit(S.g[2],-.12):lit(S.g[2],.2),i%2?K+'77':null,2.4)}
 for(const [x,y,a] of [[-620,560,.3],[720,330,-.2],[930,480,.5],[60,470,.1]]){push(x,y,a);const co=lit(S.g[1],.45);line(-34,0,34,0,co,7);for(const d of [-1,1])for(const e of [-1,1])dot(d*36,e*5,7,co);for(let i=0;i<4;i++)curve([-18+i*12,-1,-22+i*12,15,-15+i*12,24],co,4.4);pop()}
 {push(860,392,-.12);const co=lit(S.g[1],.5);dot(0,0,24,co,null,0,20);box(-11,12,22,13,co,null,0,3);dot(-9,0,6,S.g[3]);dot(9,0,6,S.g[3]);pop()}
 c.restore();const g=[];for(let i=0;i<Q.length;i+=2)g.push(Q[i],Q[i+1]);pathL(g,K,7)
 // grass wherever it is above the water line
 for(let x=ceil(x0/9)*9;x<=x1;x+=9){const y=bedAt(x);if(y>200||x>-260&&x<322&&L>=2&&x<(L>=4?330:-190)||x>1096&&x<1152)continue;line(x-6,y+4,x+6,bedAt(x+6)+4,S.g[0],10)}
 for(let x=ceil(x0/17)*17;x<=x1;x+=17){const y=bedAt(x);if(y>200||x>1096&&x<1152||L>=2&&x>-262&&x<(L>=4?330:-150)||x>630&&x<1100&&rand(x)<.7)continue;const h=9+9*rand(x*3),w=3*sin(T*2.2+x*.05)*(1+2.5*GUST);for(const d of [-3,0,3])line(x+d,y+3,x+d*1.8+w,y-h+abs(d)*1.4,rand(x+d)<.5?S.g[0]:lit(S.g[0],-.2),2.6)}
}
function oldRoad(){ // the paved way out of the tunnel, the plank bridge, and the tunnel itself
 const S=VAL[pal]
 {push(CLIFF-12,ROADY);blob([-52,6,-56,-92,-34,-146,8,-160,40,-150,46,6],'#0b0718',K,8,.3);for(let i=0;i<7;i++){const a=PI*1.06+i*.3;push(-4+62*cos(a),-70+86*sin(a),a+PI/2);box(-15,-14,30,27,i%2?'#a9a4b0':'#8a8596',K,4,5);pop()}for(const y of [-60,-28,0])box(-76,y-22,28,30,'#97929f',K,4,5);box(-46,-196,92,30,'#c99a5e',K,4.4,4);label('OLD ROAD',0,-181,18,'#3a1f14',null,0,'center',F1);pop();lite(CLIFF-26,ROADY-60,90,'#7a3aff',.25)}
 for(let i=0;i<11;i++){const x=628+i*43,q=sat(ROAD*2.2-(1-i/10)*.9);if(q>=1)continue;push(x+22+520*q*q,ROADY+6-60*q+190*q*q,q*(2.4+i%3)*(i%2?1:-1));poly([-22,-7,22,-7,20,13,-20,13],vert(-7,20,'#8a8794','#5a5666'),K,3);line(-9,-3,9,-3,'#ffe08a',3.6);pop()}
 if(L<13||ROAD<1)for(let i=0;i<9;i++){const x=(L>=7?500:322)+i*(L>=7?14.6:34.4),q=sat(ROAD*2.6-i*.12);if(q>=1)continue;push(x+16+560*q*q,ROADY+2-50*q+170*q*q,q*(3+i%3)*(i%2?-1:1));box(-17,-3,34,11,i%2?'#c08a52':'#a8743e',K,2.8,2);pop()}
 if(ROAD<.3)for(const x of L>=7?[560]:[400,500,590])box(x-6,ROADY+8,12,106,hor(x-6,12,'#a8743e','#5a3622'),K,3)
}
// ---------- Water ----------
const inkWater=(x0,x1,y,front)=>{const S=VAL[pal],P=[x0,1300];for(let x=x0;x<x1;x+=12)P.push(x,y+wave(x));P.push(x1,y+wave(x1));const lo=x=>max(bedAt(x)+3,y+wave(x));for(let x=x1;x>x0;x-=12)P.push(x,lo(x));P.push(x0,lo(x0));return P}
let XRW=324
function waterBack(){const S=VAL[pal],xa=max(-2500,cam.x-960/cam.z-40),xb=min(2500,cam.x+960/cam.z+40),xl=L>=2?-236:-140
 if(xa<xl)poly(inkWater(xa,xl,WL-7),vert(WL,430,blend(S.w[0],S.w[1],.45),S.w[1],S.w[2]));if(xb>300)poly(inkWater(300,xb,WR-7),vert(WR,360,blend(S.w[0],S.w[1],.45),S.w[1],S.w[2]))}
function waterFront(){const S=VAL[pal],xa=max(-2500,cam.x-960/cam.z-40),xb=min(2500,cam.x+960/cam.z+40),xl=L>=2?-262:-140
 const sheet=(a,b,y)=>{if(b<=a)return;const P=inkWater(a,b,y);c.save();c.beginPath();for(let i=0;i<P.length;i+=2)i?c.lineTo(P[i],P[i+1]):c.moveTo(P[i],P[i+1]);c.closePath();c.clip();box(a,y-30,b-a,1400,vert(y,420,S.w[1]+'88',S.w[1]+'aa',S.w[2]+'cc'));
   adding(()=>{for(let i=0;i<9;i++){const x=((i*233+T*16)%2600)-1100;alpha(.06+.05*sin(T*.8+i));poly([x,y,x+46,y,x+10,y+520,x-90,y+520],S.w[0])}})
   for(let i=0;i<26;i++){const x=((rand(i*3)*2800+T*(14+20*rand(i))*(a>0?1:-1))%2800+2800)%2800-1300,v=y+24+rand(i*7)*280;if(x>a&&x<b)curve([x-26,v,x-8,v-5,x+8,v+2,x+26,v-3],S.w[0]+(i%2?'44':'2a'),4)}c.restore()
   let Q=[];const fl=()=>{if(Q.length>5){curve(Q,K,9);curve(Q,S.w[0],5.4);curve(Q.map((v,i)=>i%2?v+9:v),'#ffffff55',3)}Q=[]};for(let x=a;x<b+12;x+=12){const u=min(x,b);if(bedAt(u)>y+2)Q.push(u,y+wave(u));else fl()}fl()
   for(let x=ceil(a/90)*90;x<b;x+=90){const u=x+30*sin(T*.7+x);if(u>a&&u<b&&bedAt(u)>y+20)curve([u-24,y+wave(u-24)+15,u,y+wave(u)+11,u+24,y+wave(u+24)+15],'#ffffff77',3.4)}}
 sheet(xa,xl,WL);sheet(max(XRW,xa),xb,WR)
 let sh=xl;if(L<2)while(sh>-300&&bedAt(sh)<WL+4)sh-=6;for(const [x,y,on] of [[sh,WL,1],[XRW,WR,WR<140]])if(on)for(let i=0;i<5;i++)dot(x+(x<0?-1:1)*(6+11*i),y+wave(x)+4+3*sin(T*3+i*2),8-i,'#ffffff',S.w[1],1.6)}
// ---------- Small things in the water ----------
function fish(x,y,s,co,d=1,ph=0){push(x,y,0,s*d,s);const w=.35*sin(T*11+ph);poly([-13,0,-24,-8+8*w,-21,0+4*w,-24,8+8*w],lit(co,-.2),K,1.8);blob([-15,0,-6,-9,8,-7,16,0,8,7,-6,9],co,K,2,.5);dot(8,-2,2.4,'#fff',K,1);dot(8.6,-2,1.1,K);line(-1,-6,-1,6,'#ffffff66',2);pop()}
function bubbles(x,y,n,o={}){const h=o.h??260,w=o.w??30,sp=o.sp??.45,r=o.r??7,a=o.a??1;for(let i=0;i<n;i++){const e=(T*sp*(.7+.6*rand(i*3))+rand(i*7+floor(x)))%1,X=x+(rand(i+floor(x))-.5)*w+10*sin(e*12+i)-(o.drift??0)*e*e;bub(X,y-h*e,r*(.4+.9*rand(i*5))*(.5+.6*e),a*(1-E(.75,1,e)))}}
function bub(x,y,r,a=1){if(a<=.02||r<.6)return;dot(x,y,r,'#e8fbff'+(a>.6?'44':'22'),r>4?'#dff8ff':'#dff8ffcc',max(1.1,r*.16));if(r>3)dot(x-r*.35,y-r*.38,r*.24,'#ffffff')}
const splashBub=(t0,x,y,s=1,n=16)=>{const q=T-t0;if(q<0||q>1.5)return;for(let i=0;i<n;i++){const a=rand(i+t0)*TAU,d=(40+130*rand(i*3+t0))*s*(1-exp(-4*q));bub(x+cos(a)*d,y+sin(a)*d*.7-110*q-90*q*q,(4+11*rand(i*7))*s,1-E(.7,1.5,q))}}
// a crown of water thrown up at (x,y), s=1 for one zombie
function splash(t0,x,y,s=1){const q=T-t0;if(q<0||q>1.25)return;const S=VAL[pal],n=9+round(5*s),k=1-E(.75,1.25,q);for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,v=(150+150*rand(i*3+t0))*(1-.45*abs(u))*sqrt(s),X=x+u*(24+130*q)*s,Y=y-v*q*2+360*q*q,r=(5+8*rand(i*5+t0))*sqrt(s)*k;if(Y<y+8&&r>.8){dot(X,Y,r,S.w[0],K,2.2);dot(X-r*.25,Y-r*.3,r*.35,'#ffffff')}}
 if(q<.55){const g=sin(q/.55*PI),z=sqrt(s);for(let i=0;i<7;i++){const u=(i-3)/3,h=(34+58*rand(i*3+t0))*z*g*(1.25-.6*abs(u)),b=x+u*30*s,w=(8+4*rand(i))*z,tx=b+u*(26+60*q)*s;blob([b-w,y+6,b-w*.7+(tx-b)*.4,y-h*.5,tx,y-h,b+w*.7+(tx-b)*.5,y-h*.45,b+w,y+6],i%2?S.w[0]:'#ffffff',K,2.8,.55)}blob([x-46*s,y+8,x-24*s,y-8*g*z,x,y-13*g*z,x+24*s,y-8*g*z,x+46*s,y+8],'#ffffff',K,2.8,.6)}
 const r=(20+110*q)*s;push();alpha(k);dot(x,y+4,r,null,'#ffffff',4,r*.22);pop()}
// a blast above water: flash, fire, smoke, ring
function blast(x,y,t,r,sd=0){if(t<0||t>1.6)return;const u=1-exp(-9*t);if(t<.35){const k=(1-t/.35)**2;lite(x,y,r*4,'#ffcf6a',.9*k);dot(x,y,r*(.5+1.1*u),'#fff6d0'+(t<.1?'':'aa'),null)}
 for(let i=0;i<9;i++){const a=rand(i+sd)*TAU,d=r*(.2+.8*rand(i*3+sd))*u;puff(x+cos(a)*d,y+sin(a)*d*.8-50*t-60*t*t,r*(.7+1.1*t)*(.7+.5*rand(i*5)),i+sd,.75*(1-E(.5,1.5,t)),i%3?1:0)}
 spr('ex'+(1+abs(sd)%2),x,y,r*2.5*(.4+.7*u),0,sd+t,1-E(.14,.45,t));if(t<.5)shock(x,y,t,r*2.4,'#ffe6b0')
 for(let i=0;i<12;i++){const a=rand(i*3+sd)*TAU,v=r*(2+3*rand(i*7+sd)),X=x+cos(a)*v*t,Y=y+sin(a)*v*t+420*t*t;if(t<.8)dot(X,Y,(3+4*rand(i))*(1-t/.8),i%2?'#ffd24a':'#ff7a1e')}}
// water set free: a jet out of (x,y), then a roller along the road. t0 opened, t1 shut
function flush(t0,t1,x,y,o={}){const q=T-t0;if(q<0||T>t1+3)return;const S=VAL[pal],on=E(t0,t0+.35,T)*(1-E(t1-.3,t1+.2,T)),X1=o.to??600,Y1=o.gy??ROADY,k=o.k??1,al=(o.arc??1)
 if(on>.01){const U=min(1,q/.4),at=u=>[mix(x,X1,u),mix(y,Y1-30*k,u)-190*u*(1-u)*al*(1+.4*k)],A=[],B=[],n=18;for(let i=0;i<=n;i++){const u=i/n*U,[px,py]=at(u),w=on*k*(19+30*u**.8)*(1+.06*sin(T*31+i*1.7));A.push(px,py-w);B.unshift(px,py+w*(1+.25*u))}const R=[...A];for(let i=0;i<B.length;i+=2)R.push(B[i],B[i+1]);poly(R,vert(min(y,Y1)-150*k,260*k,S.w[0],blend(S.w[0],S.w[1],.55),S.w[1]),K,6);
  for(let j=0;j<7;j++){const u0=(T*2.3+j/7)%1,G=[];for(let i=0;i<5;i++){const u=min(1,u0+i*.055)*U,[px,py]=at(u);G.push(px,py+(j%5-2)*9*k*(.6+u))}curve(G,j%2?'#ffffff':S.w[0],5+2*k)}
  if(q>.35){const fo=(i,r0)=>{const e=(T*1.7+i*.37)%1,a=PI*(1.02+.96*rand(i*3)),d=(14+58*rand(i*5))*k*(.5+e),r=r0*(1.15-.62*e)*k;return[X1+20*k+cos(a)*d*1.35,Y1-8+sin(a)*d*.95+50*e*e*k,r]};const E1=at(1);for(const m of [4,0])for(let i=0;i<6;i++){const v=(i/5-.42)*96*k;dot(E1[0]+(6+7*sin(T*17+i*2)+12*(i%2))*k,E1[1]+v,(17+4*sin(T*13+i))*k+m,m?K:'#ffffff')}for(let i=0;i<20;i++){const [a,b,r]=fo(i,24);dot(a,b,r+4,K)}for(let i=0;i<20;i++){const [a,b,r]=fo(i,24);dot(a,b,r,i%3?'#ffffff':S.w[0])}}}
 roller(t0+.35,t1,X1-40,o.end??1090,Y1,o.h??96,o.v??430)}
function roller(t0,t1,x0,x1,gy,h0,v){const q=T-t0;if(q<0)return;const S=VAL[pal],X=x0+v*q,al=1-E(t1+.8,t1+2.6,T);if(al<=.01)return;const hd=min(X,x1),tail=T>t1?x0+v*(T-t1)*.8:x0,h=h0*al*(X>x1?max(0,1-(X-x1)/500):1);if(hd-tail<20||h<3)return
 const P=[tail,gy+8],Q=[];const n=22;for(let i=0;i<=n;i++){const x=mix(tail,hd,i/n),e=i/n,y=gy-h*(.34+.18*sin(x*.02-T*7)+.62*E(.7,.96,e))*E(0,.12,e);P.push(x,y);Q.push(x,y)}
 if(X<x1){P.push(hd+46,gy-h*1.02,hd+66,gy-h*.72,hd+40,gy-h*.6,hd+52,gy+8);Q.push(hd+46,gy-h*1.02,hd+66,gy-h*.72)}else P.push(hd,gy+8);poly(P,vert(gy-h,h,S.w[0],S.w[1],S.w[2]),K,6);curve(Q.map((v,i)=>i%2?v+9:v),'#ffffff',6)
 if(X<x1)for(let i=0;i<13;i++){const e=(T*3+i/13)%1;dot(hd+34+60*e*(rand(i)+.3),gy-h*(.5+.7*rand(i*3))-26*e+60*e*e,(11-8*e)*h/90,'#ffffff',S.w[1],2)}}
function weather(o={}){ // rain, sparks of light and drifting leaves, in screen space
 const S=VAL[pal],R=o.rain??S.rain??0,w=.16+.5*GUST;if(R>0){c.save();c.globalAlpha=.5;for(const [n,l,s,wd] of [[90,34,1500,2],[46,60,2300,3.4]]){c.beginPath();for(let i=0;i<n*R;i++){const y=((rand(i*7+n)*1400+T*s*(.8+.4*rand(i)))%1400)-160,x=((rand(i*3+n)*2400-y*w)%2400+2400)%2400-240;c.moveTo(x,y);c.lineTo(x-l*w,y+l)}c.strokeStyle='#e4f0ff';c.lineWidth=wd;c.stroke()}c.restore()}
 const n=o.leaf??12;for(let i=0;i<n;i++){const z=.6+.8*rand(i*3),x=((rand(i*7)*2300+T*(26+160*GUST)*z*(1+rand(i))-cam.x*z*cam.z*.5)%2300+2300)%2300-190,y=((rand(i*11)*1300+T*(22+20*rand(i))*z-cam.y*z*.4)%1300+1300)%1300-100+20*sin(T*1.3+i);push(x,y,T*(1+rand(i))+i,z);alpha(.8);poly([-9,0,0,-5,9,0,0,5],i%2?S.t[1]:S.t[0],K,1.6);pop()}
 if(o.fog??0){for(let i=0;i<9;i++){const x=((i*330+T*24*(i%2?1:-.7))%2700+2700)%2700-400;puff(x,o.fogY??(700+90*(i%3)),620,i,o.fog*.5)}}}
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
// ===================== Materials and fittings (from the fortress episodes) =====================
function planks(x,y,w,h,a='#9a6238',b='#6d3f24',s=17){box(x,y,w,h,vert(y,h,a,b));for(let i=y+s;i<y+h;i+=s)line(x,i,x+w,i,'#2a141255',1.6);for(let i=0;i<w*h/2600;i++){const u=x+rand(i*7+w)*w,v=y+4+floor(rand(i*11)*h/s)*s;line(u,v,u,v+s-5,'#2a141244',1.5)}}
function bricks(x,y,w,h,a='#8d94a8',b='#5a6078',bw=26,bh=15){box(x,y,w,h,vert(y,h,a,b));for(let j=0,v=y;v<y+h;v+=bh,j++){line(x,v,x+w,v,'#ffffff26',1.4);for(let u=x+(j%2?bw*.4:bw);u<x+w;u+=bw)line(u,v,u,v+bh,'#1a142a55',1.6)}for(let i=0;i<w*h/1100;i++){const j=floor(rand(i*5+w)*h/bh),u=x+floor(rand(i*3)*w/bw)*bw+(j%2?bw*.4:bw)-bw;if(u>x&&u+bw<x+w&&y+j*bh+bh<y+h)box(u+1,y+j*bh+1,bw-3,bh-2,i%2?'#ffffff1c':'#1a142a2c')}}
function log(x,y,w,r,col=['#c08a52','#8a5a34','#5a3622']){box(x,y-r,w,2*r,vert(y-r,2*r,...col),K,2.4,r*.6);for(let i=0;i<w/34;i++)line(x+10+i*34+8*rand(i),y-r*.3,x+26+i*34,y-r*.2,'#3a201688',1.5)}
function pole(x,y0,y1,r,col=['#c98a5a','#94603c','#5a3626'],bamboo=1){const h=y1-y0;box(x-r,y0,2*r,h,hor(x-r,2*r,...col),K,2.3,r*.5);if(bamboo)for(let v=y0+20;v<y1-6;v+=34){line(x-r,v,x+r,v,'#5a4018',2.4);line(x-r,v-2.4,x+r,v-2.4,'#fff0b066',1.3)}}
function beam2(x,y,u,v,w,col='#a8703e'){line(x,y,u,v,K,w+4.4);line(x,y,u,v,col,w);line(x,y-w*.22,u,v-w*.22,'#ffffff26',w*.22)}
function lash(x,y,r=8){for(let i=-1;i<2;i++)line(x-r,y+i*4+2,x+r,y+i*4-2,'#e8d8a8',2.6);dot(x,y,r+1,null,'#3a201655',1.5)}
function rivets(x0,x1,y,s=16){for(let x=x0;x<=x1;x+=s)dot(x,y,1.9,'#ffffff77',K,.8)}
function stripes(x,y,w,h,a='#ffcf3a',b='#2a2436'){box(x,y,w,h,a,K,2);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.7)poly([x+i,y+h,x+i+h*.85,y+h,x+i+h*1.7,y,x+i+h*.85,y],b);pop()}
function barrel(x,y,s=1,co){RIVER.cask(x,y,s,co)}
function sack(x,y,s=1,co='#cdb283'){push(x,y,0,s);blob([-14,0,-17,-12,-9,-23,9,-23,17,-12,14,0],co,K,2.2,.6);curve([-6,-22,0,-27,6,-22],K,2);line(-7,-10,6,-8,'#7a5a3a88',1.6);pop()}
function hangLamp(x,y,l=16){RIVER.lotus(x,y,l)}
function gear2(x,y,r,a,col='#c9a03e',n=9){RIVER.paddles(x,y,r,a,col,n)}
function flagOf(n,x,y,w,o={}){const im=flags[n],m=7,h=w*.68;push(x,y);if(o.pole)line(0,4,0,-(o.pole),K,4.4),line(0,4,0,-o.pole,'#e0d0a8',2.2);const Y0=o.pole?-o.pole+1:0,d=o.d??1;c.scale(d,1)
 const P=i=>2.6*sin(T*5+(o.sd??0)-i*.8)*(i/m)*(w/34);c.beginPath();c.moveTo(0,Y0);for(let i=1;i<=m;i++)c.lineTo(i*w/m,Y0+P(i));for(let i=m;i>=0;i--)c.lineTo(i*w/m,Y0+h+P(i));c.closePath();paint('#fff',K,Math.max(1.8,w*.07));for(let i=0;i<m;i++){c.save();c.transform(1,(P(i+1)-P(i))/(w/m),0,1,0,0);const x0=i*w/m;c.drawImage(im,i*im.width/m,0,im.width/m,im.height,x0-.3,Y0+P(i)-x0*(P(i+1)-P(i))/(w/m),w/m+.6,h);c.restore()}pop()}
function flagLine(x0,y0,x1,y1,sag,list,w=26){wire(x0,y0,x1,y1,sag*2,K,2.6);const n=list.length;list.forEach((k,i)=>{const u=(i+.5)/n,x=mix(x0,x1,u),y=mix(y0,y1,u)+4*sag*u*(1-u);push(x,y,.08*sin(T*3+i));box(-w/2-1.4,-1,w+2.8,w*.68+2.8,K);c.drawImage(flags[k],-w/2,.4,w,w*.68);pop()})}
const shelf=(x,y,w,co='#8a5228')=>box(x,y,w,7,co,K,2)
function flame(x,y,w,h,sd=0){lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}}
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
// ===================== The dam with two levels =====================
let L=1,power=()=>1,stage=()=>1,lost={},flood={},doors={},rock={},UPS={},INW=999,LAMPS=[0,0],WHEEL=1,THR=1 // INW: height of the water inside the lower level · LAMPS: low pier, high pier (0 off, 1 red, 2 green)
// key, x0, x1, floor, from level, to level, where the module comes from
const PL=[['hut',-80,104,0,1,99,[0,1]],['gate',-190,-86,0,2,99,[-1,0]],['walk',-190,104,-RH,3,99,[0,-1]],['mach',110,300,0,4,99,[1,-.2]],['kit',-80,104,RH,5,99,[0,1]],['med',110,300,-RH,6,99,[1,-.5]],['store',-190,-86,RH,6,99,[-1,.3]],
 ['shed',110,300,RH,7,99,[0,1]],['low',306,470,RH,7,99,[1,0]],['up',306,470,-RH,7,99,[1,-.4]],['radio',-60,104,-2*RH,9,99,[0,-1]],['loft',-190,-66,-2*RH,10,99,[-1,-.6]],['coil',110,300,-2*RH,11,99,[1,-.6]],['top',-60,104,-3*RH,12,99,[0,-1]]]
const LOW={hut:1,gate:1,mach:1,kit:1,store:1,shed:1,low:1},PIER={low:1,up:1}
const RM=k=>PL.find(r=>r[0]===k),alive=r=>L>=r[4]&&L<=r[5]&&!(lost[r[0]]>=1),S1=r=>r[4]<L?1:stage(r[0]),ok=k=>alive(RM(k))&&S1(RM(k))>=1
const toW=(x,y)=>[x,y],toS=toW
const slideOf=r=>{const s=S1(r);if(s>=1)return[0,0];const e=(1-s)**2,d=r[6];return[d[0]*1150*e,d[1]*900*e]}
const TOPW=[0,0,-34,-92,-158,-170,-186,-200,-226,-252,-296,-330,-352,-352,-352,-352],wallTop=()=>{const k=L===2?S1(RM('gate')):1,a=TOPW[L];return UPS.wall!==undefined?mix(TOPW[L-1],a,UPS.wall):mix(120,a,k)}
// ---------- Rooms ----------
const FLOORS={hut:['#d9a45e','#8a5a34'],walk:['#d9a45e','#8a5a34'],med:['#d9a45e','#8a5a34'],radio:['#d9a45e','#8a5a34'],loft:['#d9a45e','#8a5a34'],coil:['#d9a45e','#8a5a34'],top:['#d9a45e','#8a5a34'],def:['#aab6cc','#56627e']}
const tiles=(w,a,b,n=26)=>{box(0,-RH,w,RH,vert(-RH,RH,a,b));for(let x=n;x<w;x+=n)line(x,-RH,x,-7,'#ffffff1c',2);for(let y=-RH+30;y<-8;y+=30)line(0,y,w,y,'#0a103a22',2)}
const boards=(w,a,b,n=24)=>{box(0,-RH,w,RH,vert(-RH,RH,a,b));for(let x=n;x<w;x+=n){line(x,-RH,x,-7,'#2a141244',2.4);line(x+2,-RH,x+2,-7,'#ffffff1a',2)}line(0,-RH*.5,w,-RH*.5,'#2a141233',5)}
const gauge=(x,y,r)=>RIVER.glass(x,y,r)
const gaugeLive=(x,y,r,v)=>RIVER.level(x,y,r,v)
const pipe=(p,w=10,co='#e8a04a')=>RIVER.bamboo(p,w,co)
const win=(x,y,w,h,co='#8ad0f0')=>{box(x-5,y-5,w+10,h+10,'#8a5228',K,2.8,4);box(x,y,w,h,vert(y,h,lit(co,.4),co),K,2.2,2);line(x+w/2,y,x+w/2,y+h,'#8a5228',4);line(x,y+h/2,x+w,y+h/2,'#8a5228',4);poly([x+4,y+h-4,x+w*.4,y+3,x+w*.55,y+3,x+14,y+h-4],'#ffffff44')}
const jar=(x,y,co)=>{box(x,y-15,11,15,co,K,1.7,3);box(x+1,y-18,9,4,'#8a5228',K,1.3,1)}
const ROOM={
 hut(w){bricks(0,-RH,w,RH,'#f6dca8','#c08a5c',36,22);box(0,-RH,w,12,'#a8683c',K,2.2);line(0,-34,w,-34,'#8a5230',6);line(0,-36,w,-36,'#e0a068',2);win(58,-104,52,42);for(const [x,l] of [[18,30],[30,22],[42,34]]){line(x,-RH,x,-RH+l,K,2);RIVER.float(x,-RH+l+11,.62,['#ff5a3a','#2b92d4','#ffb52e'][x%3])}shelf(124,-70,50);for(let i=0;i<4;i++)jar(128+i*12,-70,['#e8463a','#ffc93a','#5aa84a','#f0e0c0'][i]);sack(24,-6,.9);box(120,-22,40,15,'#c98a4e',K,2.4,3)},
 gate(w){bricks(0,-RH,w,RH,'#8fb0c4','#4a6a88',26,17);pipe([w-14,-RH,w-14,-88,30,-88],13,'#5ad0b0');gauge(24,-112,12);box(8,-20,w-16,14,'#3a4a68',K,2.4,2);stripes(8,-20,w-16,6)},
 walk(w){boards(w,'#ffb86a','#b8623a');for(let i=0;i<3;i++)win(22+i*92,-108,56,44,'#8adcf4');for(let i=0;i<3;i++){box(12+i*92,-128,4,121,'#7a3f24',K,2);}shelf(174,-46,60);box(180,-64,16,18,'#e8463a',K,2,2);box(200,-60,24,14,'#5ab0d8',K,2,2);for(let i=0;i<10;i++)line(4+i*30,-20,20+i*30,-20,'#ffd9a0',3)},
 mach(w){tiles(w,'#6fa0b8','#2c4a68');box(20,-78,96,71,hor(20,96,'#e8edf6','#8794b0','#46526e'),K,3.4,12);box(32,-66,72,26,'#26324a',K,2.6,5);for(let i=0;i<5;i++)box(28+i*17,-30,9,20,'#3a4460',K,1.8,2);pipe([w-14,-RH,w-14,-46,116,-46],14,'#ffb03a');gauge(140,-98,15);gauge(172,-98,11);stripes(12,-14,w-24,7)},
 kit:RIVER.rooms.kit,
 store(w){bricks(0,-RH,w,RH,'#8f9ab0','#4c566e',26,17);for(const y of [-94,-50]){box(8,y,60,6,'#8a5228',K,2);for(let i=0;i<2;i++)barrel(24+i*28,y,.86,i?'#4a90b8':'#c9582e')}barrel(22,-7,1.05);box(74,-RH+8,10,90,'#5ad0b0',K,2.4,3)},
 shed:RIVER.rooms.shed,
 med:RIVER.rooms.med,
 radio(w){boards(w,'#e88a7a','#8a3a4a');box(12,-60,58,34,'#3a4460',K,3,5);for(let i=0;i<4;i++)dot(22+i*13,-34,4,['#5ad07a','#ffc93a','#e8463a','#8ad8ff'][i],K,1.6);box(12,-26,58,19,'#8a5228',K,2.4,2);box(86,-118,66,50,'#f4e6c8',K,2.8,3);poly([92,-78,104,-98,118,-86,132,-106,146,-90,146,-74,92,-74],'#7ac0a0');line(96,-82,140,-104,'#e8323c',2.2);dot(140,-104,4,'#e8323c',K,1.4)},
 loft:RIVER.rooms.loft,
 coil:RIVER.rooms.coil,
 top(w){boards(w,'#5fb8d0','#2a6484');for(let i=0;i<2;i++)win(16+i*92,-112,40,52,'#ffe8a0');stripes(6,-18,w-12,11)},
 low(){0},up(){0}
}
const swayLamp=(x,y,l=12)=>{push(x,y,.07*sin(T*2+x));hangLamp(0,0,l);pop()}
const ROOMLIVE={
 hut(w){swayLamp(44,-RH,20);flame(140,-22,16,13,2)},
 gate(w){gaugeLive(24,-112,12,sat((140-WL)/480)+.02*sin(T*9));swayLamp(66,-RH,6)},
 walk(w){for(const x of [104,196])swayLamp(x,-RH,8)},
 mach(w){const v=WHEEL;gear2(68,-53,24,T*3*v,'#e8a04a',10);gear2(44,-44,13,-T*5*v,'#c9d2e4',8);gear2(94,-60,14,-T*5*v+.3,'#c9d2e4',8);gaugeLive(140,-98,15,.15+.55*v+.05*sin(T*8)*v);gaugeLive(172,-98,11,.2+.5*v);for(let i=0;i<3;i++){const y=-84-9*v*sin(T*8+i*2);box(34+i*26,y,12,-76-y,'#d9e2f0',K,1.8,2)}const on=v>.3;dot(172,-66,7,on?'#5ad07a':'#ff4a3a',K,2);lite(172,-66,40,on?'#5ad07a':'#ff4a3a',.7)},
 kit:RIVER.live.kit,
 store(w){for(let i=0;i<3;i++){const e=(T*.9+i/3)%1;dot(79,-40+30*e*e,3,'#8ae4ff',K,1.2)}},
 shed(w){swayLamp(98,-RH+12,3);gear2(96,-52,14,T*.6,'#58bfa0',9)},
 med:RIVER.live.med,
 radio(w){const a=T*2.4;dot(41,-46,8,'#1a3a2a',K,2);line(41,-46,41+7*cos(a),-46+7*sin(a),'#7affb0',2);for(let i=0;i<3;i++)box(18+i*4,-52+3*sin(T*9+i),3,8,'#7affb0');swayLamp(78,-RH,4)},
 loft(w){for(const [y,n] of [[-74,4],[-30,4]])for(let i=0;i<n;i++){const x=22+i*27,s=.8+.1*sin(T*1.4+i+y);curve([x,y,x+2*sin(T+i),y-22*s],'#2f8a4a',3);for(const d of [-1,1])blob([x,y-12*s,x+d*11,y-22*s,x+d*14,y-13*s,x+d*6,y-8*s],'#5ad06a',K,1.7,.4);if((i+(y<-50?1:0))%2)dot(x,y-24*s,5.4,i%3?'#ff5a4a':'#ffb03a',K,1.7)}lite(w/2,-80,110,'#b8ffb0',.2)},
 coil:RIVER.live.coil,
 top(w){const a=T*.9;lite(w/2,-60,90,'#ffe27a',.5);gear2(w/2,-30,15,a,'#c9a03e',9)}
}
let o_alarm=0,PULSE=0
const roomPic=r=>{const w=r[2]-r[1];return layer('room_'+r[0],w,RH,()=>{c.translate(0,RH);ROOM[r[0]](w);box(0,-7,w,7,vert(-7,7,...(FLOORS[r[0]]||FLOORS.def)),K,1.6);const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#1a0f2470');g.addColorStop(.34,'#1a0f2400');box(0,-RH,w,RH,g)},2)}
// ---------- Stations: [room, x of the thing, kind, side the thing is on seen from the ball] ----------
const STN={gateW:['gate',72,'valve',1],hutB:['hut',150,'bench',1],turb:['mach',150,'lever',1],turb2:['mach',60,'crank',-1],stove:['kit',84,'stove',-1],prep:['kit',132,'bench',1],pumpS:['store',36,'crank',-1],shedB:['shed',134,'bench',1],shedW:['shed',62,'crank',-1],
 lowL:['low',128,'lever',1],upL:['up',128,'lever',1],spy:['walk',30,'peri',-1],walkD:['walk',250,'desk',1],nurse:['med',128,'bench',1],radioD:['radio',56,'desk',-1],radioV:['radio',134,'lever',1],grow:['loft',92,'plants',1],coilL:['coil',70,'lever',-1],coilR:['coil',140,'crank',1],topV:['top',36,'wheel',-1],topL:['top',126,'lever',1],hatch:['hut',46,'valve',-1]}
const stAt=k=>{const s=STN[k],r=RM(s[0]);return[r[1]+s[1],r[3]-7]},stBall=k=>{const [x,y]=stAt(k);return[x-31*STN[k][3],y]}
const THING={...RIVER.things, // bronze, concrete and sight glass: the hands still meet them at the same points
 peri(){line(-1,0,-1,-26,K,8);line(-1,0,-1,-26,'#8a5228',4);push(0,-31,.06*sin(T));box(-20,-6,40,12,hor(-20,40,'#ffd27a','#c98a2e'),K,2.6,4);box(14,-8,9,16,'#5d6a86',K,2.4,3);pop()},
 stove(){const x=-3+5*cos(T*4);line(x,-41+2*sin(T*4),6+x*.4,-58,K,5);line(x,-41+2*sin(T*4),6+x*.4,-58,'#f0dca4',2.6)},plants(){0}
}
// ---------- Walls ----------
const STONE=['#dde0d6','#a9b2b4','#66727f'],WARM=['#ffc070','#ee6a3c','#9a2c36']
let PATS={}
const patt=(k)=>PATS[k]??=(()=>{const o=c,v=createCanvas(156,102);c=v.getContext('2d');if(k==='stone'){for(let j=0;j<2;j++)for(let i=0;i<2;i++){const x=i*78,y=j*51;box(x,y,78,51,(i+j)%2?'#ffffff1a':'#0a102a12');line(x,y+1.5,x+78,y+1.5,'#1b14334a',3);line(x,y+4.4,x+78,y+4.4,'#ffffff66',2);line(x+1,y,x+1,y+51,'#1b143326',2.4);for(const u of [16,62])for(const v of [16,38])dot(x+u,y+v,2.3,'#1b143333')}}else{for(let i=0;i<6;i++){line(i*26,0,i*26,102,'#1b14333a',3);line(i*26+3,0,i*26+3,102,'#ffffff22',2)}for(let i=0;i<6;i++)for(const y of [16,84])dot(i*26+13,y,2.2,'#1b143366')}c=o;return v})()
const hasAt=(x,f)=>PL.some(r=>!PIER[r[0]]&&alive(r)&&S1(r)>=1&&r[3]===f&&x>=r[1]-9&&x<=r[2]+9)
function radii(r,R){const a=hasAt(r[1]-14,r[3]),b=hasAt(r[2]+14,r[3]),up=x=>hasAt(x,r[3]-RH),dn=x=>hasAt(x,r[3]+RH);return[a||up(r[1]+4)?4:R,b||up(r[2]-4)?4:R,b||dn(r[2]-4)?4:R,a||dn(r[1]+4)?4:R]}
function shells(rs,e,f,R){for(const r of rs){const [dx,dy]=slideOf(r);push(dx,dy);c.beginPath();c.roundRect(r[1]-e,r[3]-RH-e,r[2]-r[1]+2*e,RH+2*e,radii(r,R));paint(f);pop()}}
const eaves=(x0,x1,y,col=['#4ac0b8','#1f7a86'],h=50)=>{poly([x0-40,y,x0+16,y-h,x1-16,y-h,x1+40,y],vert(y-h,h,...col),K,6);const n=round((x1-x0)/26);for(let i=0;i<=n;i++){const u=i/n;line(mix(x0+16,x1-16,u),y-h+4,mix(x0-34,x1+34,u),y-3,'#0a102a33',4)}for(const v of [.35,.68]){const q=y-h*(1-v);line(x0+16-56*v+4,q,x1-16+56*v-4,q,'#ffffff2e',4)}box(x0+8,y-h-9,x1-x0-16,12,lit(col[0],.25),K,4,5)}
function thatch(x0,x1,y,s=1){const mx=(x0+x1)/2;poly([x0-44,y+16,x0-6,y-22*s,mx,y-86*s,x1+6,y-22*s,x1+44,y+16],vert(y-86*s,100,'#ffe08a','#d9a03e','#a86c24'),K,6);for(let i=0;i<=22;i++){const u=i/22,x=mix(x0-38,x1+38,u);line(mix(mx,x,.12),y-80*s+6,x,y+12+5*(i%2),i%2?'#8a5a1e77':'#fff2b066',4)}for(const v of [.45,.8])curve([mix(mx,x0-40,v),y-84*s+96*s*v,mx,y-84*s+80*s*v,mix(mx,x1+40,v),y-84*s+96*s*v],'#8a5a1e88',4);box(mx-26,y-95*s,52,14,'#c98a4e',K,4,6)}
function deckRail(x0,x1,y,back){for(let x=x0;x<=x1+1;x+=(x1-x0)/max(1,round((x1-x0)/40))){box(x-4,y-34,8,34,RIVER.CN[1],K,2.4,1);box(x-6,y-7,12,7,RIVER.CN[1],K,2.2,1)}line(x0-4,y-34,x1+4,y-34,K,9);line(x0-4,y-34,x1+4,y-34,RIVER.BZ[1],5);line(x0-3,y-35.4,x1+3,y-35.4,RIVER.BZ[0],1.8)}
function damWall(){if(L<2)return;const y=wallTop();if(y>110)return
 const P=[-206,470],F=[];P.unshift(-206,y);{const n=max(3,round((470-y)/92)),l=[];for(let i=0;i<n;i++){const v=mix(470,y,i/n),w=mix(470,y,(i+1)/n),X=-352+(i+.0)*84/(n-1||1);l.push(X,v,X,w);F.push([X,w])}P.unshift(...l)}poly(P,grad(-330,y,130,470-y,...STONE),K,8);c.save();c.beginPath();for(let i=0;i<P.length;i+=2)i?c.lineTo(P[i],P[i+1]):c.moveTo(P[i],P[i+1]);c.closePath();c.fillStyle=c.createPattern(patt('stone'),'repeat');c.fill();c.restore()
 for(const [i,[X,w]] of F.entries())if(i<F.length-1){const Z=F[i+1][0];line(X+3,w+6,Z+2,w+6,RIVER.CN[0],4);line(X+5,w+12,X+5,w+58,'#ffffff66',4)}
 for(let i=0;i<9;i++){const v=mix(y+60,400,rand(i*3)),x=-268-(v-y)*.17+20*rand(i);blob([x,v,x+16,v-8,x+34,v,x+18,v+9],'#5a9a5a88',null,0,.6)}
 box(-280,y-14,86,20,vert(y-14,20,'#dfe8f2','#8a98b4'),K,5,5);for(let i=0;i<3;i++)dot(-262+i*25,y-4,3.4,'#5d6a86',K,1.6)
 if(L>=3){for(let i=0;i<3;i++)box(-278+i*30,y-34,20,22,'#aebfd0',K,4,3)}
 // the water gate in the wall
 const k=UPS.gate??0;if(y>-22)return;for(const q of [-300,-274]){line(q,0,q,-206,K,11);line(q,0,q,-206,'#8b97b0',5.4)}box(-310,-216,46,14,'#5d6a86',K,4,4);line(-287,-206,-287,-106-76*k,K,4);box(-300,-112,30,116,'#5d6a86',K,4.4,3);box(-296,-106-76*k,22,104,vert(-106-76*k,104,'#ffd24a','#d98a2a'),K,3.6,3);stripes(-296,-24-76*k,22,16)
 RIVER.staff(-229,y+30,342,WL)
 for(const [x,v,s,kk,sd] of rock.wall||[])stoneCrack(x+30,v,s*2.4,sd)}
function stoneCrack(x,y,s,sd){push(x,y,0,s);for(let i=0;i<4;i++){const a=[-1.75,1.4,-.7,2.4][i]+.4*(rand(i+sd)-.5),l=i<2?62:34,P=[0,0];for(let j=1;j<=5;j++)P.push(cos(a)*l*j/5+11*(rand(i*7+j*3+sd)-.5),sin(a)*l*j/5+9*(rand(i*5+j+sd)-.5));curve(P.map((v,k)=>k%2?v+2.5:v+2.5),'#dfeaf455',6);for(let j=1;j<=5;j++)line(P[j*2-2],P[j*2-1],P[j*2],P[j*2+1],'#141024',max(1.6,7-j*1.1));const m=4;line(P[m],P[m+1],P[m]+15*cos(a+1.1),P[m+1]+15*sin(a+1.1),'#141024',2.4)}pop()}
function hull(){
 const rs=PL.filter(r=>alive(r)&&S1(r)>0&&!PIER[r[0]]),hutOnly=L<=2,lo=rs.filter(r=>LOW[r[0]]&&!(hutOnly&&r[0]==='hut')),hi=rs.filter(r=>!LOW[r[0]])
 // the rock and the pipe under the dam
 if(L>=2&&!SILO){const k=L===2?S1(RM('gate')):1;if(k>=1){pipe([-300,ok('kit')?204:160,L>=4?330:128,ok('kit')?204:L>=4?204:160],30,'#7d93ae');if(L<4)pipe([128,160,200,128],30,'#7d93ae')}}
 damWall()
 if(hutOnly){const h=RM('hut');RIVER.keeper(h[1],h[2],RH)}
 if(lo.length){const g=vert(-RH-30,2*RH+60,...STONE);shells(lo,31,K,16);shells(lo,25,g,11);shells(lo,25,c.createPattern(patt('stone'),'repeat'),11)}
 if(hi.length){const g=vert(-4*RH-30,3*RH+30,...WARM);if(!ok('radio')&&ok('walk')){const r=RM('walk')}
  shells(hi,31,K,16);shells(hi,25,g,11);shells(hi,25,c.createPattern(patt('warm'),'repeat'),11)}
 // the ledge between the two levels: everything above it is the high level
 if(ok('walk')){const x1=ok('mach')?330:134;box(-212,-RH-16,x1+212,26,vert(-RH-16,26,'#f4f8ff','#a4b2cc'),K,5,6);stripes(-204,-RH-8,x1+196,10)}
 roofs()
 for(const r of rs)roomAt(r)
 if(hutOnly){const h=RM('hut');RIVER.gable(h[1],h[2],-RH-6)}
}
function roofs(){const top=k=>ok(k)&&!hasAt((RM(k)[1]+RM(k)[2])/2,RM(k)[3]-RH)
 if(top('walk')){eaves(-60,104,-2*RH-24,['#4ac0b8','#1f7a86'],46);deckRail(-196,-84,-2*RH-24)}else if(ok('walk')&&!ok('loft'))deckRail(-196,-90,-2*RH-24)
 if(top('mach')&&L>=4)deckRail(122,320,-RH-24);if(top('med'))deckRail(122,318,-2*RH-24);if(top('coil'))deckRail(122,318,-3*RH-24);if(top('loft'))deckRail(-206,-92,-3*RH-24)
 if(top('radio')){eaves(-60,104,-3*RH-24,['#ffcf5a','#d9762e'],48)}
 if(ok('radio')&&L<12)RIVER.vane(70,-3*RH-70,92)
 if(ok('coil'))for(const x of [190,241])RIVER.pillar(x,-3*RH-24,56)
 if(top('top')){const y=-4*RH-24;eaves(-60,104,y+4,['#4ac0b8','#1f7a86'],34);box(-14,y-96,72,68,vert(y-96,68,'#fff8d0','#ffd86a'),K,5,5);for(const x of [10,34])line(x,y-94,x,y-30,'#8a5a1e',4);poly([-30,y-94,22,y-146,74,y-94],vert(y-146,54,'#ff7a5a','#b02a3a'),K,6);dot(22,y-148,8,gold,K,4);lite(22,y-62,170,'#ffe89a',.8*(UPS.beam??1));beam()}}
let BEAMA=0
function beam(){const k=UPS.beam??1;if(k<=.02)return;const y=-4*RH-86,a=UPS.beamA??(.12+.34*sin(T*.45)),d=UPS.beamD??1;push(22,y,0,d,1);c.rotate(a);adding(()=>{alpha(.38*k);poly([30,-18,1500,-190,1500,190,30,18],grad(0,0,1500,0,'#fff6cc','#ffeeb055','#ffeeb000'))});pop()}
function roomAt(r){const w=r[2]-r[1],[dx,dy]=slideOf(r);push(dx,dy);push(r[1],r[3]);box(-7,-RH-5,w+14,RH+10,'#2a2036',K,5,5);c.save();c.beginPath();c.rect(0,-RH,w,RH);c.clip();c.drawImage(roomPic(r),0,-RH,w,RH);ROOMLIVE[r[0]]?.(w);c.restore();pop();pop()}
const lampCol={med:'#fff4e0',loft:'#c0ffb0',coil:'#a8ffe8',mach:'#ffd08a',gate:'#a8e8ff',store:'#a8e8ff'}
function shade2(){ // a room without power, alarm light, and the water inside it: all of it over furniture and people
 const S=VAL[pal];for(const r of PL){if(!alive(r)||S1(r)<1)continue;const k=r[0],p=power(k),w=r[2]-r[1],x0=PIER[k]?r[1]-14:r[1],w0=PIER[k]?0:w
  if(w0){if(p<.98){push();alpha(p<=0?.78:.72*(1-p));box(r[1],r[3]-RH,w,RH,'#060a22');pop()}else lite(r[1]+w/2,r[3]-RH*.62,w*.62,lampCol[k]||'#ffc06a',.17,RH*.8)
   if(o_alarm>0){const q=.5+.5*sin(T*9);push();alpha(.28*o_alarm*q);box(r[1],r[3]-RH,w,RH,'#ff2a1a');pop()}
   const f=flood[k]??(LOW[k]?sat((r[3]-INW)/RH):0);if(f>.005){const h=RH*f,y=r[3]-h,full=f>.985,A=full?0:3.4;c.save();c.beginPath();c.rect(r[1],r[3]-RH,w,RH);c.clip();const P=[r[1],r[3]],Q=[];for(let i=0;i<=8;i++){const x=r[1]+w*i/8,v=y+A*sin(T*5+i*1.3+r[1]);P.push(x,v);Q.push(x,v)}P.push(r[2],r[3]);poly(P,vert(y,max(h,60),S.w[1]+'b0',S.w[2]+'d0'));if(!full){curve(Q,K,7);curve(Q,S.w[0],4.4)}
    for(let i=0;i<5;i++)bub(r[1]+w*rand(i*3+r[1]),r[3]-h*((T*.4+i/5)%1),3+2*rand(i),.7)
    if(f>.8)for(let i=0;i<2;i++){const u=((T*(.05+.03*i)*(i%2?1:-1)+rand(r[1]+i*7))%1+1)%1;RIVER.leaf(r[1]+w*u,r[3]-30-60*rand(i*5+r[1])*f,.9,['#ffb03a','#8fd05a','#ff7a4a','#d8c04a'][abs(round(r[1]/10)+i)%4],i%2?1:-1,i+r[1])}
    if(f>.2){for(let i=0;i<2;i++){const u=r[1]+w*(.25+.45*i)+8*sin(T*.7+i*2),v=max(y,r[3]-RH+18);push(u,v+4+3*sin(T*1.7+i),.16*sin(T*1.1+i));i?barrel(0,14,.7):crate(0,12,24);pop()}}c.restore()}}}}
function bulkheads(){ // a post between two rooms: an open doorway, or a shut door
 for(const r of PL){if(!alive(r)||S1(r)<1||PIER[r[0]])continue;const n=PL.find(q=>q!==r&&alive(q)&&S1(q)>=1&&q[3]===r[3]&&abs(q[1]-r[2])<9);if(!n)continue;const x=(r[2]+n[1])/2,y=r[3],k=doors[r[0]+n[0]]??0,st=LOW[r[0]]
  RIVER.post(x,y,st,k)}}
function ladders(){const l=RIVER.stair
 if(ok('kit'))l(-62,-44,RH-7);if(ok('walk'))l(-62,-RH-44,-7);if(ok('radio'))l(-44,-2*RH-44,-RH-7);if(ok('top'))l(-44,-3*RH-44,-2*RH-7);if(L>=7&&ok('low')&&ok('up'))l(336,-RH-38,RH-7)}
// ---------- The two piers ----------
const PIERX=462
function pierLamp(x,y,s,k=1){line(x,y,x,y-92,K,12);line(x,y,x,y-92,'#cfd8ea',6);const co=['#5a5f70','#ff4a3a','#4affa0'][s]||'#5a5f70',on=s>0?1:0;poly([x-21,y-92,x+21,y-92,x+14,y-104,x-14,y-104],'#5d6a86',K,4);box(x-17,y-130,34,38,on?radial(x,y-111,26,'#ffffff',co,lit(co,-.35)):co,K,5,8);poly([x-24,y-128,x,y-152,x+24,y-128],'#ffc93a',K,5);if(on){const q=s===1?.7+.3*sin(T*8):1;lite(x,y-111,150*k,co,.95*q);lite(x,y-111,46,'#ffffff',.7*q)}}
function pierBack(k){const r=RM(k);if(!alive(r)||S1(r)<=0)return;const [dx,dy]=slideOf(r),y=r[3],hi=k==='up';push(dx,dy)
 for(const x of hi?[342,452]:[330,398,456]){const y1=hi?268:268;box(x-7,y,14,y1-y,hor(x-7,14,RIVER.CN[0],RIVER.CN[1],RIVER.CN[3]),K,4,2);if(hi)for(let v=y+44;v<ROADY-30;v+=66)line(x-7,v,x+7,v,'#5f6b7999',3)}
 if(hi){beam2(342,y+118,452,y+20,8);beam2(452,y+118,342,y+20,8)}
 for(const x of [312,398])box(x-3,y-106,7,106,'#a8703e',K,3,2);for(let i=0;i<4;i++)poly([300+i*28,y-112,328+i*28,y-112,330+i*28,y-92,316+i*28,y-84,302+i*28,y-92],i%2?'#fff3e0':hi?'#ff6a4a':'#4ab0c8',K,3.4);box(298,y-120,116,12,hi?'#c9382e':'#2a7a9a',K,4,4)
 deckRail(408,452,y-8);pop()}
function pierDeck(k){const r=RM(k);if(!alive(r)||S1(r)<=0)return;const [dx,dy]=slideOf(r),y=r[3];push(dx,dy);box(300,y-9,178,18,vert(y-9,18,RIVER.CN[0],RIVER.CN[2]),K,5,3);for(let x=326;x<474;x+=36)line(x,y-7,x,y+7,'#5f6b7988',2.6);for(const x of [316,470])dot(x,y+13,8,'#3a3448',K,3);pierLamp(PIERX,y-9,LAMPS[k==='low'?0:1]);pop()}
function waterWheel(x,y,r,a,v){const {CN,BZ,PT}=RIVER;for(const d of [-1,1]){line(x,y,x+d*44,ROADY+80,K,19);line(x,y,x+d*44,ROADY+80,CN[1],12);line(x-3,y,x+d*44-3,ROADY+80,CN[0],3)}
 push(x,y,a);for(let i=0;i<10;i++){push(0,0,i*TAU/10);line(0,0,0,-r,K,9);line(0,0,0,-r,BZ[1],5);blob([-16,-r+12,-19,-r-8,-6,-r-17,17,-r-13,10,-r-4,9,-r+13],i%2?PT[1]:BZ[1],K,3.6,.35);pop()}dot(0,0,r,null,K,17);dot(0,0,r,null,PT[1],10);dot(0,0,r+2.4,null,PT[0],2.6);dot(0,0,r*.62,null,K,11);dot(0,0,r*.62,null,BZ[2],6);dot(0,0,17,CN[1],K,4);dot(0,0,7,'#ffc93a',K,2.4);pop()
 if(v>.05){const S=VAL[pal];for(let i=0;i<9;i++){const e=(T*1.5+i/9)%1;dot(x-r*.8-6+14*sin(i*3)+20*e,y-r*.6+(r*2.1)*e*e,(8-4*e)*v,S.w[0],K,1.8)}curve([330,y-r*1.1,x-r*.8,y-r*1.12,x-r*.5,y-r*.7],K,24*v+4);curve([330,y-r*1.1,x-r*.8,y-r*1.12,x-r*.5,y-r*.7],S.w[1],20*v);curve([330,y-r*1.14,x-r*.8,y-r*1.16,x-r*.5,y-r*.74],S.w[0],7*v)}}
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
function bunting(){if(rock.noflags)return;const N=crewFlags();if(L<=2){flagOf('eg',128,-RH-14,38,{pole:78});return}
 const tx=ok('top')?22:L>=9?22:20,ty=ok('top')?-4*RH-168:ok('radio')?-3*RH-84:-2*RH-90,q=ceil(N.length/2);line(tx,ty+46,tx,ty-16,K,9);line(tx,ty+46,tx,ty-16,'#e0d0a8',5);flagLine(tx,ty,-262,wallTop()-12,24,N.slice(0,q).reverse(),27);flagLine(tx,ty,L>=7?430:L>=4?316:120,L>=7?-RH-128:L>=6?-2*RH-40:L>=4?-RH-40:-RH-30,22,N.slice(q),27);flagOf('eg',tx,ty-14,40,{pole:30})}
// weapons. a = aim, q = seconds since the last shot
// a relic turns like a paper figure when its aim passes over the top; its light still leaves where it did before
function turret(k,x,y,d,a,q,co='#ffc93a'){const u=clamp(cos(a)*4,-1,1),t=abs(u)<.2?(u<0?-.2:.2):u,b=atan2(sin(a),abs(cos(a)));push(x,y)
 if(k==='harp'){const m=L<=2?.82:1;push(L<=2?37*d:0,L<=2?7:0,0,t*m,m);RIVER.harp(b,q);pop()}else if(k==='flak'){push(0,30,0,t<0?-.9:.9,.9);c.translate(0,-30);RIVER.flak(b,q,co);pop()}else if(k==='mort'){push(0,28,0,.84);c.translate(0,-28);RIVER.mort(a,q);pop()}else{push(0,0,0,.84);RIVER.zap(q);pop()}
 pop();return k==='mort'?[x+16*cos(a),y-26]:k==='zap'?[x,y]:k==='flak'?[x+22*cos(a),y-32+14*sin(b)]:[x+56*cos(a),y+50*sin(a)]}
// ---------- Boats ----------
// a long rescue boat. (x,y) = its middle on the water line; crew: [[country, x, act, mood, facing], …]
function skiff(x,y,o={}){const d=o.d??1,co=o.co||['#ffce5a','#e8762e','#8a3a24'],b=5*sin(T*2.2+x*.004)*(1+GUST);push(x,y+b,(o.a??0)+.025*sin(T*1.8+x*.01)*(1+GUST*1.6))
 ARMK='·b';for(const [n,u,act,mood,f,air] of o.crew||[])crewBall(n,{x:u,y:-6,k:'act',act,mood,d:f??d,air:air||0});ARMK=''
 push(0,0,0,d,1);blob([-122,-26,-104,18,-60,30,60,30,112,10,140,-40,96,-16,-90,-14],vert(-40,72,...co),K,6,.35);curve([-112,-13,0,-4,122,-24],'#fff3d0',6);line(-84,10,88,8,'#ffffff44',5)
 if(o.motor!==0){box(-138,-46,30,24,'#e8463a',K,4,5);dot(-122,-34,6,'#cfd8ea',K,2);line(-136,-28,-196,24,K,9);line(-136,-28,-196,24,'#a9b6cc',4.4);if((o.v??1)>.05)for(let i=0;i<9;i++){const e=(T*2.6+i/9)%1;dot(-200-90*e*(o.v??1),22-40*sin(e*PI)*rand(i)+4,8-6*e,'#ffffff',VAL[pal].w[1],1.6)}}
 if(o.lamp){line(118,-34,126,-66,K,6);line(118,-34,126,-66,'#8a5a34',3);dot(127,-72,10,'#fff3b0',K,3);lite(127,-72,120,'#ffe27a',.9)}pop();pop();return b}
// ===================== The horde of the valley =====================
// they walk out of the old tunnel, swim across the lake, climb the walls, fly, or drop in by parachute
const WLT=[120,112,96,78,58,42,22,-10,-52,-96,-150,-205,-262,-112,-112,-112],WRT=[200,200,200,200,200,200,200,196,196,196,104,92,56,-110,-110,-110]
const WLat=(lv,t)=>lv.wl?.(t)??mix(WLT[lv.L-1],WLT[lv.L],sat(t/lv.dur)),WRat=(lv,t)=>lv.wr?.(t)??mix(WRT[lv.L-1],WRT[lv.L],sat(t/lv.dur)),INat=(lv,t)=>lv.inw?.(t)??(lv.L<10?999:lv.L===10?mix(150,122,sat(t/lv.dur)):lv.L===11?mix(122,84,sat(t/lv.dur)):lv.L===12?mix(84,44,sat(t/lv.dur)):WRat(lv,t))
const RX=l=>l<4?(l<3?146:138):l<7?344:496,LX=l=>l<2?-160:-292
function foes(side,l,lv){const o=[];if(side==='R'){const x=RX(l),b=l>=13?-120:120,top=l<3?-96:l<6?(l===3?-236:-104):l<7?-232:-160;if(l<13)for(let i=0;i<8;i++)o.push([x+16+i*28,1e4,4]);for(let y=min(b,l<4?-20:b)-30;y>top;y-=34)o.push([x,y,3])}
 else if(side==='L'){const x=LX(l),b=WLat(lv,0);if(l<2){for(let i=0;i<4;i++)o.push([-112+i*6,-10-i*26,3])}else for(let y=b-40;y>TOPW[l]-6;y-=26)o.push([x+(y<-0?8:0),y,3]);if(!o.length)o.push([x,b-30,3])}
 else for(const r of PL)if(l>=r[4]&&!(l>13&&LOW[r[0]])&&!PL.some(q=>q!==r&&l>=q[4]&&q[3]===r[3]-RH&&q[1]<=r[1]+20&&q[2]>=r[2]-20))for(let x=r[1]+24;x<r[2]-10;x+=52)o.push([x,r[3]-RH-(l<3?40:PIER[r[0]]?-10:34),side==='U'?5:6]);return o}
const FROM={R:CLIFF-30,L:-1500},STYLE={harp:'knock',flak:'shot',mort:'boom',zap:'zap'},FLY={harp:.2,flak:.12,mort:.95,zap:.06}
function simulate(lv){
 const Z=[],shots=[]
 ;(lv.horde||[]).forEach((h,hi)=>{const mine=[],sf=h.at||foes(h.side,lv.L,lv);let i=0
  for(let t=h.from;t<h.to;t+=1.2*h.gap*(.35+1.3*rand(i*7+hi*31+lv.i*13)),i++){if(rand(i*3+hi+lv.i)<.3)t-=h.gap*.6
   const k=h.mix[floor(rand(i*11+lv.i*7+hi*3)*h.mix.length)],p=sf[floor(rand(i*17+hi*5+lv.i)*sf.length)],v=(h.v??120)*(.82+.4*rand(i*13+hi))*(k===6?1.9:k===3?.72:k===11?1.5:1)
   mine.push({skin:Array.isArray(h.skin)?h.skin[i%h.skin.length]:h.skin,k,t0:t,side:h.side,p,v,sx:h.src??(h.side==='U'?(rand(i*5)<.5?-1200:1200):h.side==='P'?p[0]+260*(rand(i*5)-.5):FROM[h.side]),sy:h.sy??-900-200*rand(i*9),i:i*2+hi+lv.i*40,h:ZH[k]*(.92+.17*rand(i*13+hi)),lane:rand(i*19+hi),stay:h.stay,tk:1e9,how:'shot',pass:h.pass,free:h.free})}
  const G=(lv.guns||[]).filter(g=>(!h.by||h.by.includes(g.k))&&(!g.only||g.only===hi));let k=0
  if(G.length&&h.rate)for(let t=h.kill??3;t<(h.killTo??lv.dur-.6);k++){const rt=keyed(h.rate,t,1);if(rt<.02){t+=.25;continue}t+=(.55+.9*rand(k*23+lv.i*5+hi))/rt
   const g0=G.filter(g=>(g.from??-9)<t-1&&(g.to??1e9)>t);if(!g0.length)continue;const al=mine.filter(z=>z.tk>t&&z.t0<t-.9).map(z=>{const q=zpos(z,t,lv);return[hypot(q[0]-30,q[1]+60),z,[q[0],q[1]-z.h*(q[2]===1?.2:.55)]]}).filter(q=>q[0]<(h.reach??860)).sort((a,b)=>a[0]-b[0]);if(!al.length)continue
   const [,z,a]=al[rand(k*29+hi)<.4?0:floor(rand(k*31+hi)*min(9,al.length))],sc=g0.filter(g=>g.k!=='mort'||hypot(a[0]-g.x,a[1]-g.y)>260&&zpos(z,t,lv)[2]!==5).map((g,j)=>[abs(da(atan2(a[1]-g.y,a[0]-g.x),g.a??0))+.5*rand(k*7+j)+(g.k==='mort'?-.6*rand(k*3):0),g]).sort((x,y)=>x[0]-y[0]);if(!sc.length||sc[0][0]>2.1)continue;const g=sc[k%2&&sc[1]&&sc[1][0]<1.6?1:0][1]
   z.tk=t;z.how=STYLE[g.k];shots.push({g,t,x:a[0],y:a[1]})
   const near=(r,dt,m)=>{let q=0;for(const [,y,b] of al)if(y!==z&&y.tk>t&&hypot(b[0]-a[0],b[1]-a[1])<r&&q++<m){y.tk=t+dt*(1+rand(y.i));y.how=z.how}};if(z.how==='boom')near(150,.03,8);if(z.how==='zap')near(210,.06,5)}
  Z.push(...mine)})
 // events that clear many at once: [t, x, y, radius, how, speed]; 'wash' runs along the ground only
 for(const [t,x,y,r,how,sp] of lv.sweeps||[]){for(const z of Z){if(z.t0>t+r/(sp||1e6))continue;const d0=hypot(zpos(z,max(t,z.t0),lv)[0]-x,0),t1=how==='wash'?t+d0/((sp||430)+z.v):t,q=zpos(z,max(t1,z.t0),lv),d=how==='wash'?abs(q[0]-x):hypot(q[0]-x,q[1]-50-y);if(how==='wash'&&(q[1]<60||q[2]>4||q[0]<x-30))continue;if(d<r&&z.tk>t1&&z.t0<t1){z.tk=how==='wash'?t1:t+d/(sp||1e6);z.how=how}}}
 for(const [a,b,ev,ks] of lv.bossShots||[]){const G=(lv.guns||[]).filter(g=>!ks||ks.includes(g.k));if(G.length)for(let t=a,j=0;t<b;t+=ev*(.7+.6*rand(j*3+lv.i)),j++){const g=G[j%G.length];if((g.from??-9)>t-1||(g.to??1e9)<t)continue;const p=lv.aim(t);shots.push({g,t,x:p[0]+(p[2]??90)*(rand(j*7)-.5),y:p[1]+(p[2]??90)*(rand(j*5)-.5),boss:1})}}
 for(const s of shots)s.t0=s.t-FLY[s.g.k];shots.sort((a,b)=>a.t-b.t);Z.sort((a,b)=>a.lane-b.lane)
 return{Z,shots,kills:Z.filter(z=>z.tk<lv.dur).map(z=>z.tk).sort((a,b)=>a-b)}}
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
// -> x, y (feet), state 0 walking 1 swimming 2 climbing 3 holding on 4 hitting the wall 5 flying 6 parachute, distance walked, side it faces (1 left)
function zpos(z,t,lv=S.lv){const w=t-z.t0;if(z.pass)return z.pass(w,z,t)
 if(z.side==='U'){const d=hypot(z.sx-z.p[0],z.sy-z.p[1])/ (z.v*1.5),e=sat(w/d),u=e*e*(3-2*e),q=1-u,X=mix(z.sx,z.p[0],u)+90*sin(w*1.7+z.i)*(.35+q),Y=mix(z.sy,z.p[1]-60,u)+50*sin(w*2.3+z.i*2)*(.4+q);return[X,Y,5,w*90,z.sx>z.p[0]?1:-1]}
 if(z.side==='P'){const Y=min(z.p[1]+20,-900+150*w);return[z.p[0]+70*sin(w*.9+z.i)*(1-sat((Y+900)/1100)),Y,Y<z.p[1]+19?6:3,w*50,1]}
 const R=z.side==='R',s=R?-1:1,d=w*z.v,foot=z.p[0]+(z.p[2]===4?0:0),run=abs(z.sx-foot),x1=z.sx+s*min(d,run),x=z.stay&&t<z.stay[1]+1.3&&x1<z.stay[0]+90*z.lane?mix(z.stay[0]+90*z.lane,x1,E(z.stay[1],z.stay[1]+1.3,t)):x1,wr=R?WRat(lv,t):WLat(lv,t),g=groundAt(x)+4*z.lane,wet=wr<g-34,base=wet?wr+z.h*.42:g
 if(d<run||z.stay&&t<z.stay[1]+1.3)return[x,base,wet?1:0,d,R?1:-1]
 if(z.p[2]===4||z.p[1]>base)return[x,base,wet?1:4,run,R?1:-1]
 const c0=(d-run)*.56,y=max(z.p[1],base-c0);return[x,y,y>z.p[1]?2:3,run+c0,R?1:-1]}
function drawHorde(up){ // up: climbing, holding on or in the air (in front of the walls); else on the ground and in the water
 for(const z of S.Z){const a=T-z.tk;if(T<z.t0||a>3)continue;const t=min(T,z.tk),[x,y,st,dist,dir]=zpos(z,t),hi=st===2||st===3||st>4;if(hi!==up)continue
  const sx=960+(x-cam.x)*cam.z;if(sx<-260||sx>2180)continue
  const o={coat:z.skin,lean:st===4?.07+.07*sin(T*8+z.i):0,shake:st===4?.7:0,climb:st===2||st===3},fly=z.k===6||z.k===8,D=e=>zed(st===6?10:z.k,z.i,st===6?z.h*1.7:z.h,st===2||st===3?T*70+z.i*9:st===1?T*60+z.i*7:dist,{...o,...e}),inTun=z.side==='R'&&x>CLIFF-120&&!z.pass?E(0,.5,T-z.t0):1
  if(a<0){push(x,y,st===1?-.12*dir+.09*sin(T*3+z.i):0,dir,1);if(inTun<1)alpha(inTun);if(st===0||st===4)dot(4,3,z.h*.33,'#0f0a2e55',null,0,z.h*.06);if(st===1)c.translate(0,6*sin(T*2.6+z.i));D({});pop();if(st===1&&F%3===z.i%3)0;continue}
  const X0=x,wl=x<0?WL:WR,flr=x<LX(L)+20?WL:min(WR,groundAt(x))
  if(z.how==='wash'){if(a<2.4){const X=x+480*a*(1-.13*a),Y=ROADY-46-26*sin(a*7+z.i)-30*sin(min(1,a*2)*PI/2);push(X,Y,a*(z.i%2?4.4:-3.7));alpha((1-E(1.7,2.4,a))*(1-E(CLIFF-130,CLIFF-40,X)));c.translate(0,z.h*.45);D({still:1});pop()}continue}
  if(st===0||st===4||st===3&&z.side==='P'){push(x,y,0,dir,1);if(a<1.5)fall(z.how,a,z.h,e=>D(e),abs(z.i)%50);pop()}
  else if(st===1){const bm=z.how==='boom',X=x+(bm?(z.i%2?1:-1)*150*a:-dir*-30*a),Y=bm?y-300*a+470*a*a:y+20*a+130*a*a;if(a<1.5&&Y<wl+190){push(X,Y,bm?a*5:a*.9*(z.i%2?1:-1),dir,1);alpha(1-E(.9,1.4,a));D({still:1,coat:bm?'charred':z.skin,tint:z.how==='zap'&&a<.4&&F%6<3?['#e0fbff',.85]:undefined});pop()}splash(z.tk+.02,x,wl,.8);if(z.how==='zap'&&a<.5)lightning(x-40,y-70,x+40,y-10,'#c9a0ff',.8,z.i,2)}
  else{const out=z.how==='knock'?250:z.how==='boom'?190:80,vy=z.how==='boom'?-260:-110,X=x+dir*out*a*(1-.16*a),Yy=y+vy*a+560*a*a,land=Yy>=flr,tl=(-vy+sqrt(vy*vy+2240*max(0,flr-y)))/1120,q=a-tl,sea=wl<=flr+1
   if(!land||!sea&&q<.6){push(X,land?flr-12:Yy,land?1.5:min(a,tl)*(z.i%2?5.4:-4.6));alpha(land?1-E(.1,.55,q):1);c.translate(0,z.h*.4*(land?0:1));D({still:1,coat:z.how==='boom'?'charred':z.skin,tint:z.how==='zap'&&a<.4&&F%6<3?['#e0d0ff',.85]:undefined});pop()}
   if(land&&sea)splash(z.tk+tl,X,wl,.8);else if(land&&q<.7)for(let i=0;i<5;i++)puff(X+(i-2)*30*(1+q),flr-8-20*q,30+60*q,i,.5*(1-q/.7))}
  if(a<.35&&z.how==='shot')for(let i=0;i<6;i++){const b=i*1.05+z.i,q=1-exp(-8*a);dot(x+cos(b)*30*q,y-z.h*.55+sin(b)*26*q+80*a*a,3.4*(1-a/.35),i%2?'#8fd04a':'#5a8a2a')}}}
function gunNow(g){let nx=null,last=99,lt=null;for(const s of S.shots){if(s.g!==g)continue;if(s.t0<=T){last=T-s.t0;lt=s}else{nx=s;break}}const cur=nx&&nx.t0-T<.9?nx:null,aim=s=>g.k==='mort'?atan2(-760+(s.y-g.y)*.5,s.x-g.x):atan2(s.y-g.y,s.x-g.x);let a=(g.a??0)+.08*sin(T*1.1+g.x);const lean=(p,q,u)=>p+da(q,p)*u;if(lt)a=lean(aim(lt),a,E(.5,1.2,last));if(cur)a=lean(a,aim(cur),E(0,1,1-(cur.t0-T)/.9));return[a,last]}
function drawGuns(lv){for(const g of lv.guns||[]){if(T<(g.from??-9)||T>(g.to??1e9))continue;const [a,q]=gunNow(g),k=E(g.from??-9,(g.from??-9)+.4,T);push(g.x,g.y,0,k);c.translate(-g.x,-g.y);const m=turret(g.k,g.x,g.y,g.d,a,q,g.co);pop();g.mz=m}}
function drawShots(){for(const s of S.shots){const q=T-s.t;if(q<-1.1||q>1.7)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||[s.g.x,s.g.y],u=1+q/f,an=atan2(s.y-my,s.x-mx)
  if(u>0&&u<1){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)
   if(k==='harp'||k==='flak')RIVER.fly(k,s,mx,my,u,an)
   else if(k==='mort'){const hh=260+.32*abs(s.x-mx),P=e=>[mix(mx,s.x,e),mix(my,s.y,e)-hh*4*e*(1-e)];for(let i=6;i>0;i--){const e=u-i*.035;if(e>0){const [a,b]=P(e);puff(a,b,16+3*i,i,.3)}}const [a,b]=P(u);push(a,b,u*13);c.translate(0,17);barrel(0,0,1.15,s.boss?'#4a90b8':'#c9582e');pop()}}
  if(k!=='zap')RIVER.glint(mx,my,q+f,k==='mort'?1.5:.9)
  if(k==='zap'&&q>-.05&&q<.28){for(let i=0;i<2;i++)lightning(mx,my,s.x,s.y,'#a8ffe8',1.4,floor(s.t*9)+i,4);lite(s.x,s.y,90,'#a8ffe8',.8);RIVER.halo(s.x,s.y,q)}
  if(k==='mort'&&q>=0)blast(s.x,s.y,q,s.boss?64:74,floor(s.t*13));else if(q>=0&&q<.4&&s.boss)sparkle(s.x,s.y,q,8,'#fff2c0',1.2)}}
// ===================== Bosses. Every arm, leg and wing hangs on the skeleton of rig.js =====================
const go=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)],go2=(A,B,k)=>A.map((p,i)=>go(p,B[i],k))
const teeth=(x,y,u,v,n,h,co='#fff3d0')=>{const l=hypot(u-x,v-y)||1,nx=-(v-y)/l,ny=(u-x)/l;for(let i=0;i<n;i++){const a=(i+.1)/n,b=(i+.9)/n,m=(i+.5)/n,q=h*(.75+.5*rand(i*3+n));poly([mix(x,u,a),mix(y,v,a),mix(x,u,b),mix(y,v,b),mix(x,u,m)+nx*q,mix(y,v,m)+ny*q],co,K,3)}}
const angryEye=(x,y,r,look,co=['#fff6b0','#ffc22e','#e0701e'],lid='#3a4a2a',sl=.3)=>{dot(x,y,r,radial(x,y,r*1.1,...co),K,5);dot(x+look[0]*r,y+look[1]*r,r*.42,K,null,0,r*.62);dot(x+look[0]*r-r*.14,y+look[1]*r-r*.2,r*.13,'#fff');c.save();c.beginPath();c.arc(x,y,r+2,0,TAU);c.clip();push(x,y,sl);box(-r*2,-r*2.4,r*4,r*1.75,lid,K,5);pop();c.restore()}
// 1 · LOGJAW. A crocodile that has been a floating log for a hundred years. (x,y) = its middle on the water line, faces d
function logjaw(x,y,o={}){const d=o.d??1,sl=o.sleep||0,b=o.bite??.1,G=['#a8c45a','#6a8a3a','#34502c'],B=['#c08a56','#80543a','#432a24'],w=T*(o.sp??2.2),rl=o.roll??0
 push(x,y+(o.bob??5)*sin(T*1.6),(o.a??0),d,1)
 if(!sl||sl<1){// tail
  const P=[];for(let i=0;i<7;i++)P.push(-190-i*54,6+i*3+(10+i*7)*sin(w-i*.8));for(const [co,q] of [[K,1],[G[1],0]])for(let i=0;i<6;i++)line(P[i*2],P[i*2+1],P[i*2+2],P[i*2+3],co,(92-i*13)+(q?11:0));for(let i=0;i<6;i++){const X=P[i*2],Y=P[i*2+1]-40+i*6;poly([X-16,Y+6,X-4,Y-30+i*2,X+14,Y+4],B[1],K,4)}
  // legs
  const L4=o.legs||[[-130,120],[-170,130],[120,124],[170,116]];for(const i of [1,3]){const s=[i<2?-132:128,34],q=L4[i];rigKey='log'+i;const e=limb(...s,q[0],q[1],62,60,[i<2?-1:-.6,-.5],[26,21,16],['#7f9a48','#506e30','#2a4024'],{ink:6,leg:1});rigKey=null;foot(e)}}
 function foot(e){push(e[2],e[3],clamp(e.a-PI/2,-.6,.6));blob([-20,-10,-24,10,4,14,44,12,46,0,18,-12],G[1],K,5,.4);for(let i=0;i<3;i++)poly([20+i*11,4,34+i*11,6,26+i*11,16],'#f4ecd0',K,2.6);pop()}
 // the body: half log, half crocodile. Rolling shows the pale belly
 const rc=cos(rl),bel=rc<0;push(0,0,0,1,.55+.45*abs(rc));const top=bel?['#f4e6b0','#d9b878','#8a6a44']:B
 blob([-214,-34,-190,-60,-60,-72,90,-66,196,-46,214,2,180,52,40,70,-110,62,-206,34],vert(-72,142,...top),K,8,.4)
 if(!bel){for(let i=0;i<9;i++)curve([-190+i*8,-44+i*11,-60,-54+i*13,80,-50+i*12,196,-34+i*8],i%2?'#4a2c20':'#d9a46a55',i%2?4:5);for(const [u,v,r] of [[-96,-14,24],[58,8,19]]){dot(u,v,r,'#4a2c20',K,4);dot(u,v,r*.62,'#a8703e');dot(u,v,r*.3,null,'#4a2c20',3)}
  blob([-206,18,-90,34,60,40,190,18,176,50,40,70,-110,62,-204,38],vert(18,50,G[0],G[1]),K,5,.4)
  for(const [u,h,a] of [[-150,58,-.5],[-70,74,.12],[20,60,-.2],[104,50,.4]]){push(u,-60,a);poly([-14,10,-9,-h,-2,-h+12,8,-h-8,14,10],B[1],K,5);if(u===-70){blob([8,-h*.5,30,-h*.8,52,-h*.6,30,-h*.35],'#8ad04a',K,3,.6)}pop()}
  for(const [u,s] of [[-118,1],[132,.8]]){push(u,-62,0,s);for(const q of [-14,10]){box(q-4,-20,8,22,'#fff3d8',K,3,3);c.beginPath();c.ellipse(q,-20,17,13,0,PI,TAU);c.closePath();paint('#ff6a4a',K,4);dot(q-5,-26,3,'#fff');}pop()}
  for(let i=0;i<7;i++)curve([-190+i*50,-58-6*sin(i),-184+i*50,-74,-172+i*50+5*sin(T*2+i),-82],'#6ab04a',6)}
 else for(let i=0;i<7;i++)curve([-160+i*52,-52,-168+i*52,0,-158+i*52,48],'#a8844a88',7)
 pop()
 if(!sl||sl<1){for(const i of [0,2]){const L4=o.legs||[[-130,120],[-170,130],[120,124],[170,116]],s=[i<2?-150:112,42],q=L4[i];rigKey='log'+i;const e=limb(...s,q[0],q[1],64,62,[i<2?-1:-.6,-.5],[30,24,18],G,{ink:6,leg:1});rigKey=null;foot(e)}}
 // head
 push(176,-6,(o.head??0));const J=.06+.66*b
 blob([120,20,220,30,330,34,300,60,160,58,90,44],'#7a1f38',K,5);push(28,24,J);blob([-40,-10,60,-6,190,-8,312,-14,330,4,300,26,150,36,20,40,-40,26],vert(-14,54,...G),K,7,.35);teeth(300,-10,70,-6,8,-30);pop()
 blob([-50,-30,-20,-66,40,-76,84,-52,170,-44,290,-54,340,-38,346,-8,300,12,150,14,20,30,-46,30],vert(-76,110,...G),K,8,.4);teeth(70,12,318,8,9,34);for(let i=0;i<6;i++)dot(110+i*36,-26-6*(i%2),5,G[2]+'aa');blob([300,-48,322,-66,344,-46,330,-34],G[0],K,5);dot(326,-48,5,K)
 blob([-40,-36,0,-60,60,-62,150,-44,150,-34,40,-40],B[1],K,4,.4);const ev=o.eyes??1;blob([4,-58,14,-104,52,-108,72,-60],G[1],K,6,.6);if(ev>.05)angryEye(40,-82,23*mix(.5,1,ev),[.28+.1*sin(T*1.3),.06],undefined,G[2],.24);if(ev>.05)lite(40,-82,70,'#ffd24a',.6*ev)
 pop();if(o.stick){}pop()}
// 2 · BIG GULP, an undead pelican with room for four. (x,y) = middle of its body, faces d. fan: wing beat, feet: planted points or null
function gulp(x,y,o={}){const d=o.d??1,s=o.s??1,C=['#f4ecd8','#c9b8a4','#7c6a72'],Q=['#9a86a4','#5f4c70','#33284a'],fl=o.fan??sin(T*5),b=o.open??.1,p=o.pouch??.2,A=(u,v)=>[u*d*s,v*s]
 push(x,y,(o.a??0)*d,d*s,s)
 const wing=(i)=>{const S=[i?-6:-34,-56],k=i?1:.92,ti=[S[0]-150*k,S[1]-(240*fl+20)*k],fo=+(o.fold||0),e0=go(ti,[S[0]-150,S[1]+92],fo);rigKey='wing'+i;
   // feathers first, then the arm on top of them
   const j=joint(S[0],S[1],e0[0],e0[1],120*k,150*k,[-.2,-1]),pts=[S,[j[0],j[1]],[j[2],j[3]]];const n=11,base=u=>u<.5?go(pts[0],pts[1],u*2):go(pts[1],pts[2],u*2-1);for(let f=0;f<n;f++){const u=(f+.5)/n,q=base(u),l=mix(128+70*u,96,fo)*k,an=mix(PI*.62,PI*mix(1.02,.8,fo)+(-.55*fl)*.5*(1-fo),u)+(1-fo)*.1*sin(T*9+f)*u;if(rand(f*3+i)<.12)continue;push(q[0],q[1],an);blob([0,-17,l*.6,-19,l,-4,l*.62,17,0,17],f%2?(i?Q[0]:Q[1]):(i?lit(Q[0],-.14):lit(Q[1],-.14)),K,4.4,.4);line(10,0,l*.8,-1,'#ffffff33',3);pop()}
   limb(S[0],S[1],e0[0],e0[1],120*k,150*k,[-.2,-1],[34*k,26*k,14*k],i?C:Q,{ink:6});rigKey=null}
 wing(0)
 // tail and legs
 poly([-150,-6,-262,-46,-236,-12,-274,10,-232,24,-250,56,-140,40],Q[1],K,7)
 const F2=o.feet||[[-60,140],[-10,146]];F2.forEach((q,i)=>{rigKey='gleg'+i;const e=limb(-40+i*42,58,q[0],q[1],64,62,[-1,.1],[13,10,9],['#ffc06a','#e0803a','#8a4426'],{ink:5,leg:1});rigKey=null;push(e[2],e[3],o.feet?clamp(e.a-PI/2,-.5,.5):.9);poly([-10,-4,-16,16,8,10,26,20,34,8,58,12,40,-6,8,-10],'#e0803a',K,5);pop()})
 // body with bare ribs
 blob([-176,-6,-140,-70,-30,-96,80,-70,118,-6,92,60,0,88,-110,62],radial(-20,-20,190,...C),K,8,.5);blob([-96,8,-60,-26,10,-22,24,20,-20,56,-80,44],'#3a1f38',K,5,.6);for(let i=0;i<4;i++)curve([-74+i*24,-16+4*(i%2),-84+i*25,14,-66+i*24,44],'#fff3d8',8);for(let i=0;i<9;i++)curve([-130+i*22,-58-14*sin(i),-122+i*22,-48,-112+i*22,-56],'#ffffff88',5)
 for(const [u,v,a] of [[66,30,.3],[-128,20,-.4]]){push(u,v,a);box(-16,-13,32,26,'#d9685a',K,3.4,3);for(const q of [-16,16])for(let i=0;i<3;i++)line(q-5,-9+i*9,q+5,-9+i*9,'#fff',2.6);pop()}
 // neck and head
 const H=o.head||[196,-150+8*sin(T*2)],h=o.ha??.1;for(const [q,w] of [[K,66],[C[1],52]])curve([84,-24,150,10,150,-70,H[0]-20,H[1]+4],q,w);curve([92,-34,146,-6,138,-70,H[0]-32,H[1]-4],'#ffffff66',13);for(let i=0;i<3;i++)curve([112+i*9,-10-i*22,132+i*4,2-i*22,150,-10-i*20],'#7c6a7299',5)
 push(H[0],H[1],h)
 {const J=.1+.6*b,L0=300,pd=40+170*p;// the lower bill and its bag
  push(16,20,J);c.beginPath();c.moveTo(-26,-2);c.bezierCurveTo(-30,pd*.9,L0*.36,pd*1.25,L0*.62,pd*.62);c.quadraticCurveTo(L0*.86,20,L0,0);c.closePath();const bag=vert(0,pd,'#ffb25a','#e8662e','#8a2a2a');c.save();paint(bag,K,8);c.clip();if(o.inside){alpha(.92);o.inside(L0*.33,pd*.62)}for(let i=0;i<6;i++)curve([i*44-20,4,i*40-12,pd*.5,i*34,pd],'#8a2a2a66',5);curve([0,14,20,pd*.55,90,pd*.86],'#ffffff66',10);c.restore()
  blob([-30,-12,120,-10,L0,-8,L0+16,4,L0-6,14,120,12,-30,14],'#ffc25a',K,6,.3);teeth(L0-30,-6,40,-8,7,-17,'#fff3d8');pop()
  blob([-30,-8,60,-26,200,-14,L0+6,-6,L0+34,22,L0+16,34,L0-2,16,180,18,40,26,-24,24],vert(-26,60,'#ffe08a','#f09a3a','#a8502a'),K,7,.35);teeth(60,20,L0-14,14,7,17,'#fff3d8');line(0,2,240,2,'#a8502a88',5);dot(96,-6,5,K)}
 blob([-66,10,-70,-40,-30,-74,30,-66,56,-26,44,16,0,34,-44,30],radial(-16,-24,84,...C),K,7,.5);for(let i=0;i<5;i++)curve([-40+i*14,-64-3*i,-60+i*12,-96-6*(i%2),-70+i*9+8*sin(T*3+i),-116+4*i],Q[1],8)
 blob([-6,-52,-2,-16,34,-10,46,-34,26,-56],'#e8a0a0',K,4,.6);angryEye(20,-34,19,[.2+.2*sin(T*1.1),.1],['#ffffff','#f4f0c0','#c9b060'],'#7c6a72',.3);pop()
 if(o.wing1!==0)wing(1);pop()}
// 3 · OLD CROAKER, a bullfrog the size of a barn. (x,y) = middle of its body. hands and feet are offsets; th: throat 0..1, tongue: [x,y] in the frame of the frog
function croaker(x,y,o={}){const d=o.d??1,s=o.s??1,C=['#c8d84a','#7c9a34','#3a5226'],D=['#a0b43e','#5f7c2c','#2c4020'],th=o.th??(.12+.08*sin(T*3)),m=o.mouth??0,q=o.sq??0 // sq: crouch
 push(x,y,(o.a??0)*d,d*s*(1+.1*q),s*(1-.16*q))
 const hb=o.legB||[[-218,150],[92,150]],ha=o.arms||[[132,150],[188,148]]
 const foot=(e,k)=>{push(e[2],e[3],0,k);for(let i=0;i<4;i++){const a=-.1+(i-1.2)*.3;line(0,-6,58*cos(a),10+16*sin(a)-4,K,20);dot(60*cos(a),10+16*sin(a)-4,11,C[1],K,5)}for(let i=0;i<4;i++){const a=-.1+(i-1.2)*.3;line(0,-6,58*cos(a),10+16*sin(a)-4,C[1],11)}pop()}
 rigKey='hindB';foot(limb(-60,40,hb[1][0]-150,hb[1][1]-6,120,112,[-1,-1],[46,34,17],D,{ink:7,leg:1}),.9);rigKey='armB';foot(limb(104,40,ha[1][0],ha[1][1]-4,70,66,[-.6,-.1],[26,22,15],D,{ink:6,leg:1}),.8);rigKey=null
 // body
 blob([-190,50,-200,-30,-130,-108,0,-128,130,-104,176,-30,164,60,90,118,-60,126,-150,108],radial(-30,-50,260,...C),K,9,.5);blob([-70,122,-60,64,30,50,120,62,140,30,164,60,90,118,0,126],'#f0ecc0',K,5,.4)
 for(const [u,v,r] of [[-130,-40,20],[-90,-86,15],[-40,-106,18],[-150,20,14],[-60,-40,12],[30,-112,13],[-104,10,10]]){dot(u,v,r,D[1],K,4,r*.85);dot(u-r*.25,v-r*.3,r*.34,'#ffffff77')}
 for(let i=0;i<3;i++){push(-96+i*44,-108-10*(i===1),-.3+i*.3);for(const [u,h] of [[-6,56],[6,70],[0,44]]){line(0,8,u,-h,K,8);line(0,8,u,-h,'#7ab84a',4)}box(2,-86,9,26,'#8a5a34',K,3,4);pop()}
 // the throat
 {const r=46+118*th;lite(150,46+r*.4,r*1.5,'#fff0a0',.35*th);dot(140+20*th,40+r*.42,r,radial(120+20*th,20+r*.3,r*1.2,'#fffbd0','#f0d870',th>.7?'#e88a5a':'#c9a040'),K,8,r*.8);for(let i=0;i<4;i++)curve([110+i*22,40+r*.1,116+i*24,40+r*.5,112+i*22,40+r*.95],'#c9803a55',5)}
 rigKey='hindF';foot(limb(-92,64,hb[0][0]+0,hb[0][1]-6,124,116,[-1,-1],[54,38,19],C,{ink:7,leg:1}),1);rigKey='armF';foot(limb(76,66,ha[0][0],ha[0][1]-4,72,68,[-.6,-.1],[30,25,17],C,{ink:6,leg:1}),.95);rigKey=null
 // head
 push(96,-46,(o.ha??0)-.16*m)
 if(m>.02||o.tongue){blob([-30,30,60,34,176,26,168,40+70*m,90,66+88*m,-10,46+40*m],'#5a1030',K,6);push(20,40,.42*m);blob([-60,-6,60,2,160,-16,170,10,80,46,-40,40],vert(-10,60,C[1],'#d8d090'),K,7,.4);pop()}
 blob([-74,20,-70,-46,-20,-78,70,-72,150,-34,186,8,176,34,80,44,-30,42],radial(20,-30,190,...C),K,8,.45);curve([-40,36,60,44,170,28],K,7);for(let i=0;i<7;i++)poly([20+i*22,40-2*i,34+i*22,39-2*i,27+i*22,54-2*i],'#fff3d0',K,2.6)
 for(const [u,v,r] of [[104,-62,30],[10,-84,40]]){dot(u,v,r+13,C[1],K,7);dot(u,v,r,radial(u,v,r*1.1,'#fff8b0','#ffb82e','#c9541e'),K,5);box(u-r*.72,v-r*.2,r*1.44,r*.42,K,null,0,r*.2);dot(u-r*.3,v-r*.42,r*.18,'#fff');const cl=(T+u)%3.7<.14||o.blink;if(cl)dot(u,v,r,C[1],K,5);curve([u-r*1.2,v-r*.7,u,v-r*1.25,u+r*1.2,v-r*.3],K,16);curve([u-r*1.2,v-r*.7,u,v-r*1.25,u+r*1.2,v-r*.3],C[2],8)}
 for(const u of [136,156])dot(u,-22,5,K)
 for(const [u,v] of [[-52,-30],[-40,4]])dot(u,v,13,D[1],K,4);pop()
 if(o.tongue){const [u,v]=o.tongue,sx=236,sy=-24,k=o.tk??1;for(const [co,w] of [[K,36],['#ff7a9a',26],['#ffb0c4',8]])curve([sx-60,sy+4,sx+8,sy+6,mix(sx,u,.5),mix(sy,v,.5)+26*sin(T*11)*(1-k)-20*k,u,v],co,w);dot(u,v,28,radial(u,v,30,'#ffb0c4','#ff6a90','#c9305a'),K,6)}
 pop()}
// 4 · THE LONG GRIN. A salamander as wide as the valley. Whatever breaks off grows back. (x,y) = middle of its face
// hL/hR: hand points in the world, gL/gR grip, aL/aR: length of the arm 0..1 (cut and regrowing), mouth 0..1, s size, tail: [x,y,k]
function grin(x,y,o={}){const s=o.s??1,C=['#ffd0dc','#e888a8','#8a3a6a'],D=['#ff9ab0','#d9527e','#742a56'],m=o.mouth??0,gl=o.glow??.6,la=o.lean??0,P=(u,v)=>[x+s*(u*cos(la)-v*sin(la)),y+s*(u*sin(la)+v*cos(la))]
 if(o.part!=='front'){
  if(!o.nobody){push(x,y,la,s);// back and neck sinking into the water
  blob([-210,60,-250,300,-300,620,300,620,250,300,210,60],vert(60,560,C[1],D[1],D[2]),K,10,.3);for(let i=0;i<6;i++)curve([-160,150+i*62,0,190+i*62,160,150+i*62],'#8a3a6a55',12);for(let i=0;i<9;i++)dot(-170+i*42,170+90*rand(i*3),9+8*rand(i),'#8a3a6a55');pop()}
  // gills: three feathers on each side
  for(const e of [-1,1])for(let i=0;i<3;i++){const a=-.25-.52*i+.09*sin(T*1.9+i+e),b=P(e*190,-70-i*46);push(b[0],b[1],la,e*s,s);c.rotate(a);const l=(230-i*24)*(o.gill??1);curve([0,0,l*.5,-22+10*sin(T*2.3+i),l,-10+18*sin(T*2.3+i)],K,34);curve([0,0,l*.5,-22+10*sin(T*2.3+i),l,-10+18*sin(T*2.3+i)],D[1],22);for(let j=1;j<10;j++){const u=j/10,X=l*u,Y=-40*u*(1-u)*1.2+(-10+18*sin(T*2.3+i))*u*u,h=(66-34*abs(u-.45))*(1+.08*sin(T*5+j));for(const v of [-1,1]){curve([X,Y,X+12,Y+v*h*.6,X+30,Y+v*h],K,15);curve([X,Y,X+12,Y+v*h*.6,X+30,Y+v*h],j%2?'#ff4a6a':'#ff7a5a',8)}}lite(l*.55,0,l*.75,'#ff4a5a',.55*gl);pop()}}
 if(o.part!=='back'){
  // arms with four fingers
  for(const i of [0,1]){const e=i?1:-1,h=i?o.hR:o.hL,k=(i?o.aR:o.aL)??1;if(!h)continue;const S=P(e*200,150),tgt=k<1?go(S,h,mix(.42,1,k)):h;rigKey='grin'+i+(k<1?'cut':'')+(o.key||'');const q=limb(...S,...tgt,190*s,180*s,(i?o.pR:o.pL)??[e,-.35],[62*s,50*s,k<1?mix(16,34,k)*s:34*s],C,{ink:9*sqrt(s)});rigKey=null
   if(k<.35){dot(q[2],q[3],24*s,D[0],K,6*s);continue}const f=k<1?E(.35,.95,k):1,g=(i?o.gR:o.gL)??.4;push(q[2],q[3],q.a,s*f,s*f*(tgt[0]<S[0]?-1:1));for(let j=0;j<4;j++){const a=(j-1.5)*.42*(1-.35*g),L1=62,x1=34*cos(a),y1=34*sin(a)+(j-1.5)*8,x2=x1+L1*cos(a+g*1.2),y2=y1+L1*sin(a+g*1.2);curve([6,(j-1.5)*13,x1,y1,x2,y2],K,34);curve([6,(j-1.5)*13,x1,y1,x2,y2],C[1],22);dot(x2,y2,15,D[0],K,5)}blob([-26,-32,10,-36,34,-20,36,20,10,36,-26,32],C[1],K,0,.5);for(let j=0;j<4;j++){const a=(j-1.5)*.42*(1-.35*g),x1=34*cos(a),y1=34*sin(a)+(j-1.5)*8;line(6,(j-1.5)*13,x1,y1,C[1],22)}pop()}
  // face
  push(x,y,la,s);const br=.012*sin(T*2);c.scale(1+br,1-br)
  blob([-268,10,-250,-96,-150,-168,0,-184,150,-168,250,-96,268,10,220,104,110,150+70*m,0,160+96*m,-110,150+70*m,-220,104],radial(-30,-60,380,...C),K,11,.5)
  for(const [u,v,r] of [[-170,-96,15],[-120,-130,10],[168,-84,14],[110,-136,11],[40,-150,8],[-60,-152,9],[-200,-30,10],[206,-22,11]])dot(u,v,r,'#a8487a88');curve([-190,-110,-90,-156,30,-162],'#ffffff77',13)
  // the grin
  {const hy=34,op=12+150*m,W0=214+14*sin(T*3)*m,U=[],V=[];for(let i=0;i<=14;i++){const u=i/14*2-1;U.push(u*W0,hy-52*u*u*-1*0+(-46*u*u)+18);V.unshift(hy+18-46*u*u+op*(1-u*u)**.8,u*W0)}const Z=[...U];for(let i=0;i<V.length;i+=2)Z.push(V[i+1],V[i]);c.beginPath();for(let i=0;i<Z.length;i+=2)i?c.lineTo(Z[i],Z[i+1]):c.moveTo(Z[i],Z[i+1]);c.closePath();c.save();paint('#4a0a2a',K,11);c.clip();if(m>.1){lite(0,hy+60+op*.4,200,'#ff2a5a',.5*m);dot(0,hy+op*1.02+20,120,'#ff6a90',K,6,50)}
   for(let i=0;i<17;i++){const u=(i+.5)/17*2-1,X=u*W0,y0=hy+18-46*u*u,h=(20+9*(i%2))*(1-.3*abs(u))+8*m;poly([X-12,y0-4,X+12,y0-4,X+1,y0+h],'#fff6e0',K,3);if(m>.12){const y1=y0+op*(1-u*u)**.8;poly([X-11,y1+4,X+11,y1+4,X-1,y1-h*.8],'#fff6e0',K,3)}}c.restore();for(const e of [-1,1])curve([e*(W0-6),hy-24,e*(W0+20),hy-44,e*(W0+22),hy-66],K,10)}
  // little lidless eyes, far apart
  for(const e of [-1,1]){const X=e*150,Y=-52,r=o.er??27,k=o.eye??1;lite(X,Y,120,'#7affd0',.5*gl);dot(X,Y,r+12,'#8a3a6a',K,6);dot(X,Y,r,radial(X,Y,r*1.1,'#ffffff','#a8ffe0','#3ac9a0'),K,5,r*k);if(k>.3){dot(X+(o.look?.[0]??6*sin(T*.9)),Y+(o.look?.[1]??3),r*.36,K);dot(X-8,Y-9,5,'#fff')}if(o.dizzy){for(let i=0;i<3;i++)dot(X,Y,r*(.3+.28*i),null,K,4)}}
  for(const e of [-1,1])dot(e*20,-10,5,'#8a3a6a');pop()}}
// its tail coming out of the water somewhere else. (x,y) root on the water line, tip [u,v]
function grinTail(x,y,u,v,s=1){const mx=(x+u)/2+(y-v)*.25,my=min(y,v)-60*s,P=[];for(let i=0;i<=16;i++){const q=i/16,a=1-q;P.push([a*a*x+2*a*q*mx+q*q*u,a*a*(y+80)+2*a*q*my+q*q*v+8*sin(T*3-i*.6)*q])}
 const F1=[],F0=[];P.forEach(([a,b],i)=>{const p=P[max(0,i-1)],n=P[min(16,i+1)],l=hypot(n[0]-p[0],n[1]-p[1])||1,X=-(n[1]-p[1])/l,Y=(n[0]-p[0])/l,w=(66*(1-i/17)+8)*s,z=w+34*s*sin(min(1,i/11)*PI*.9);F1.push(a+X*z,b+Y*z);F0.push([a-X*z,b-Y*z])});const Z=[...F1];for(let i=16;i>=0;i--)Z.push(...F0[i]);poly(Z,'#ff9ab0',K,8*sqrt(s));for(let i=1;i<16;i+=1)line(F1[i*2],F1[i*2+1],F0[i][0],F0[i][1],'#d9527e55',5*s);for(let i=0;i<16;i++)line(P[i][0],P[i][1],P[i+1][0],P[i+1][1],K,(66*(1-i/17)+8)*1.24*s);for(let i=0;i<16;i++)line(P[i][0],P[i][1],P[i+1][0],P[i+1][1],i%2?'#e888a8':'#e07c9e',(66*(1-i/17)+8)*1.02*s)}
// ===================== The story =====================
const LV=[],JOIN={eg:1,th:2,in:2,gb:3,fr:3,de:4,tr:4,jp:5,ph:5,it:6,mx:6,us:7,kr:7,se:8,pl:8,br:9,vn:9,au:10,id:10,ca:11,sa:11,ng:12,za:12,co:13,ar:13}
const JOBS=[['gateW'],['spy'],['turb'],['turb2'],['stove'],['prep'],['pumpS'],['nurse'],['shedB'],['shedW'],['lowL'],['upL'],['radioD'],['radioV'],['grow'],['coilL'],['coilR'],['topV'],['topL'],['hutB'],['walkD'],['walk',150,'crate'],['walk',90,'plank'],['walk',196,'bucket'],['med',100,'tray'],['med',36,'tea'],['up',60,'crate'],['up',30,'scope'],['low',50,'crate'],['hut',60,'crate'],['shed',30,'hammer'],['shed',96,'log'],['kit',40,'tray'],['store',84,'bucket'],['mach',112,'wrench'],['mach',30,'bucket'],['gate',30,'crate'],['radio',96,'phone'],['loft',34,'bucket'],['coil',104,'wrench'],['coil',30,'crate'],['top',80,'scope'],['walk',62,'hammer'],['up',96,'wave']]
const HOME={eg:['spy','hutB'],th:['gateW','upL'],in:['turb2','walkD'],de:['turb','coilR'],tr:['prep'],jp:['stove','nurse'],ph:['pumpS','radioV'],it:['shedB'],us:['shedW','topL'],kr:['lowL'],se:['nurse'],br:['radioD'],au:['grow'],ca:['coilL'],sa:['coilR'],ng:['topV']}
// guns of every level: [kind, x, y, resting angle]
const G=(k,x,y,a,o={})=>({k,x,y,a,d:abs(a)>PI/2?-1:1,...o})
const guns=l=>l<=2?[G('harp',128,-28,-.1)]:l===3?[G('harp',84,-2*RH-104,.4),G('flak',-140,-2*RH-56,-2.8)]:[
 G('harp',l>=10?-128:l>=9?-80:-20,l>=10?-3*RH-56:l>=9?-2*RH-56:-2*RH-100,l>=9?-2.6:.2),G('flak',l>=6?286:290,l>=11?-3*RH-56:l>=6?-2*RH-56:-RH-56,.4),G('flak',l>=10?-236:-150,l>=10?TOPW[l]-46:-2*RH-56,-2.8,{co:'#ff7a5a'}),
 ...(l>=7?[G('mort',l>=11?140:190,l>=11?-3*RH-58:-2*RH-58,-1.2),G('harp',356,-RH-148,.5)]:[]),...(l>=9?[G('mort',-160,l>=10?-3*RH-58:-2*RH-58,-2,{co:'#ff7a5a'})]:[]),...(l>=11?[G('zap',190,-3*RH-106,-1.2),G('zap',241,-3*RH-106,-.4)]:[])]
// ---------- Props ----------
const ropeTo=(x,y,u,v,s=0,w=5)=>{wire(x,y,u,v,s,K,w+3);wire(x,y,u,v,s,'#d9b06a',w-1)}
const chips=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??1.5;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=rand(i*3+t0)*TAU,v=(o.v??260)*(.4+.8*rand(i*7+t0)),e=(1-exp(-2.6*q))/2.6,Y=y+sin(a)*v*e-120*q+420*q*q;push(x+(o.w??30)*(rand(i)-.5)*2+cos(a)*v*e,Y,q*(3+4*rand(i))*(i%2?1:-1));alpha(1-E(D*.6,D,q));const s=.7+.8*rand(i*5);poly([-13*s,-8*s,5*s,-13*s,14*s,2*s,-2*s,12*s],co[i%co.length],K,2.4);pop()}}
const dust=(t0,x,y,s=1,n=9)=>{const q=T-t0;if(q<0||q>1.2)return;for(let i=0;i<n;i++){const u=i/(n-1)*2-1;puff(x+u*(40+150*q)*s,y-10-30*q*(1-abs(u)),(40+70*q)*s,i,.6*(1-E(.5,1.2,q)))}}
const leak=(x,y,a,k=1)=>{if(k<=.03)return;const S=VAL[pal],m=min(k,2),P=[];push(x,y,a);for(let i=0;i<=6;i++){const u=i/6;P.push((8+78*u)*m,58*u*u+2*sin(T*23+i*2)*u)}curve(P,K,5+6*m);curve(P,S.w[1],1+6*m);curve(P.map((v,i)=>i%2?v-1.4*m:v),'#ffffff',1+2.2*m);for(let i=0;i<9;i++){const q=(T*2.2+i/9)%1;dot((86+34*q*(rand(i)-.3))*m,56-26*sin(q*PI)*rand(i*3)+26*q*q,(3.6-2.4*q)*m,'#ffffff',K,1.4)}pop()}
const plate=(t,a,b,s,x=960,y=950,col)=>{const k=E(a,a+.25,t)*(1-E(b-.25,b,t));if(k<=0)return;c.font='54px '+F1;const w=c.measureText(s).width+120;push(x,y+60*(1-k));alpha(k);plaque(-w/2,-50,w,96,col||['#2f7f9e','#17415c']);label(s,0,2,54,'#fff',K,10,'center',F1);pop()}
const eyesIn=(x,y,s=1,col='#ffb01e',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
// a log that rolls down and away. t0 pushed, from (x,y), to the side d
const rollLog=(t0,x,y,d,sd=0)=>{const q=T-t0;if(q<0||q>2.2)return;const Y=min((d>0?min(WR+10,ROADY):WL)-16,y+30*q+470*q*q),l=Y>=(d>0?min(WR+10,ROADY):WL)-17,X=x+d*(60*q+(l?160*(q-.6):0));push(X,Y,d*q*7);alpha(1-E(1.7,2.2,q));dot(0,0,25,'#8a5a34',K,5);dot(0,0,18,'#e0b078',K,2);dot(0,0,10,null,'#a8703e',3);dot(0,0,4,'#a8703e');line(0,0,16,4,'#a8703e',3);pop()}
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'dew',cam:[[0,0,0,1]],hook:[
 [13,30.3,2.1,{cam:q=>[-62+4*q,-64,2.95-.07*q]}],
 [6,16.75,1.95,{cam:q=>[470-26*q,-120,1.22+.05*q]}],
 [1,33.4,2,{sil:'#ffd76a',cam:q=>[-8,-50,1.75+.05*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,36,2,{sil:'#3fefff',cam:q=>[70,-110,1.12+.02*q],title:'LEVEL 10 ?',ask:[1010,600]}],
 [14,5,2.25,{sil:'#ff9a2e',cam:q=>[70,-170,.98-.02*q],title:'LEVEL 14 ?',ask:[1010,590]}],
 [15,14,1.95,{sil:'#201018',cam:q=>[60,-170,.9],title:'LEVEL MAX ?',eyes:(q,op)=>{for(const d of [-1,1]){hookEye(960+d*(330+10*q),440,84+8*q,op,['#ffffff','#8affd8','#1f8a6a'],0,[d*-.06,.04])}}}]],
 sfx:[[.05,'rain'],[.3,'creak'],[1.1,'creak'],[2.1,'creak'],[2.95,'mega'],[3.1,'n_snap'],[4.1,'thud'],[4.4,'drumfist'],[6.1,'thud'],[6.4,'drumfist'],[8.1,'thud'],[8.4,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'THE FISHING HUT',L:1,dur:36,pal:'dew',news:['eg'],guns:[G('harp',128,-28,-.1,{from:9.2})],
 cam:[[0,40,-60,2.2],[4.4,20,-50,2.15],[6.6,-20,-40,2.0],[9.6,300,-20,1.25],[17,240,-30,1.35],[19.4,-60,-40,1.9],[25.4,0,-50,1.95],[28.6,10,-80,1.8],[33,-60,-60,1.15],[36,-120,-50,1.05]],
 crew:{eg:[[-3,-60,0,'pull',0,0,0,-1],[6.4,'hut',44,'scared',1,0,0,-1],[8.2,'hut',150,0,1,0,0,1],[9.3,'hut',172,'hold2',2,0,0,1],[18.8,'hut',34,'patch',1,0,0,-1],[25.6,'hut',60,'hammer',1,0,0,-1],[28.6,'hut',100,'lantern',1,0,0,1],[31,'hut',118,'wave',1,0,0,-1]]},
 horde:[{side:'L',from:6.4,to:35,gap:1.5,mix:[0,1,4],rate:[[20,.35]],kill:12},{side:'R',from:3,to:34,gap:.62,mix:[0,1,2,4,2],rate:[[10,1],[18,1.4],[27,.7]],kill:10.2}],
 wl:t=>mix(120,106,sat(t/20))-22*E(22,30,t),flood:t=>({hut:.05*E(23,25,t)+.17*E(26,35,t)}),alarm:t=>E(27,27.6,t),
 warn:[[19.6,'THE LAKE IS RISING!',0,300],[31.4,'S.O.S.!',0,300]],
 lines:[[2.9,'eg','Quiet lake. Big fish.',2],[5.5,'eg','That is NOT a fish.',1.8],[10.6,'eg','Shop is closed!',1.8],[14.8,'eg','Closed, I said!',1.7],[21,'eg','Now the floor is wet too.',2.1],[25.8,'eg','I only have two hands!',2],[29.4,'eg','HELLO? ANYBODY?',2]],
 shake:[[5.4,8],[6.4,12],[19.4,13],[24,10]],
 mid(t){ // the fishing line and what comes up on it
  if(t<6.4){const px=-236,py=-66+4*sin(t*8);line(-90,-22,px,py,K,8);line(-90,-22,px,py,'#c98a4e',4);const k=E(4.4,5.4,t),y=mix(WL+6,WL-66,k)+3*sin(t*11);line(px,py,-242,y,'#fff',2.4);if(k<=0){dot(-242,WL+wave(-242)-2+(t>3.4?8*abs(sin(t*9)):0),7,'#ff4a3a',K,3)}else{push(-242,y+8,.25*sin(t*9));curve([0,0,4,34,-3,70],K,26);curve([0,0,4,34,-3,70],'#7f9a58',17);dot(0,-2,15,'#8aa862',K,4);for(let i=0;i<4;i++){const a=-PI/2+(i-1.5)*.5+.12*sin(t*12+i);line(0,-2,24*cos(a),-2+24*sin(a),K,11);line(0,-2,24*cos(a),-2+24*sin(a),'#8aa862',6)}pop()}}
  splash(4.5,-242,WL,.9);splash(6.4,-226,WL,1.3);if(t>29.4)for(let i=0;i<3;i++){const e=((t-29.4)*1.2+i/3)%1;dot(24,-60,30+240*e,null,'#fff6c0',5*(1-e))}
  if(t>33){const k=E(33,36,t);lite(mix(-900,-760,k),WL-60,150,'#ffe27a',k);skiff(mix(-980,-760,k),WL,{crew:[['th',-40,'wave',3,1],['in',30,'cheer',3,1]],lamp:1,v:1})}},
 inside(t){leak(-76,-30,.2,E(19.4,19.8,t)*(t>19.8&&t<25?.4:1))},
 sfx:[[1,'drip'],[4.5,'n_heart'],[5.4,'splash'],[6.4,'splash'],[6.7,'screech'],[19.4,'crash'],[23,'splash'],[26,'hammer'],[27,'alarmx'],[29.6,'horn'],[31.4,'horn'],[33.2,'bell']]})
// ---------- 2 ----------
const arrive=(t,t0,t1,x0,x1)=>x1+(x0-x1)*(1-E(t0,t1,t))
LV.push({num:'2',title:'THE WATER GATE',L:2,dur:37,pal:'noon',news:['th','in'],join:{th:7,in:7.2},guns:guns(2),
 cam:[[0,-300,-40,1.1],[3.4,-330,-30,1.15],[7,-160,-50,1.3],[10.6,40,-50,1.35],[13.6,60,-50,1.4],[15,225,-30,.93],[27,225,-40,.93],[29.4,20,-60,1.4],[33,10,-80,1.6],[37,20,-110,1.25]],
 build:{gate:7.4},qr:[16.4,27.4,-1],
 crew:{eg:[[-3,'hut',40,'patch',1,0,0,-1],[8.4,'hut',60,'cheer',3],[10,'hut',172,'hold2',2,0,0,1],[28.4,'hut',120,'push',1,0,0,1],[33,'hut',100,0,1]],th:[[6.6,-376,62,0,3,0,1],[6.7,'gate',40,'cheer',3],[9,'gateW'],[22,'gate',44,'cheer',3],[24.5,'gateW'],[28.6,'hut',60,'hammer',1,0,0,1]],in:[[6.6,-320,62,0,3,0,1],[6.72,'hut',30,0,3],[9,'hut',60,'crate'],[12,'gate',26,'wrench',0,0,0,-1],[14.4,'hut',90,'point',3,0,0,1],[28,'hut',44,'plank',1,0,0,1],[31,'hut',80,'hold',1]]},
 hide:(n,t)=>n!=='eg'&&t<6.6,flood:t=>({hut:.2*(1-E(9,13,t))}),wl:t=>84-10*E(0,6,t)+24*E(15,21,t)-6*E(30,37,t),
 horde:[{side:'R',from:-9,to:13.8,gap:.34,mix:[0,1,2,4,1,3],rate:[[4,1.3],[14,.4],[24,1],[30,1.2]],kill:3.6},{side:'R',from:20.5,to:33,gap:.4,mix:[0,1,2,4,3],rate:[[26,1.5]],kill:26},{side:'L',from:10,to:36,gap:1.3,mix:[0,2,4],rate:[[12,.4]],kill:14},{side:'P',from:23,to:35,gap:.7,mix:[0],rate:[[28,.4]],kill:29}],
 sweeps:[[15.6,250,60,330,'boom',700],[15.4,200,60,1200,'wash',430],[18.4,900,60,400,'wash',430]],ups:t=>({gate:E(14.8,15.2,t)*(1-E(21,21.5,t))}),
 show:[[9.2,'WATER GATE','open with care',[-300,-140,220,170]]],warn:[[29,'THEY ARE ON THE ROOF!',0,300]],
 lines:[[2.9,'th','Did you call for help?',1.8],[5,'eg','Yes! Yesterday!',1.6],[8.2,'in','We brought a gate.',1.7],[11.8,'eg','What does it do?',1.6],[13.6,'th','Watch the road.',1.6],[18.4,'eg','I LOVE this gate!',2],[22,'in','They will be back.',1.8],[30.6,'eg','No, no, not my roof!',1.9],[33.6,'in','Then we go UP.',1.9]],
 shake:[[8.7,14],[15.2,16],[16,10],[29,10],[31,9]],
 mid(t){if(t<9.6){const x=t<6.6?arrive(t,0,6.6,-1250,-330):-330-900*E(7.6,10,t)**1.6;if(t<7)skiff(x,WL,{crew:t<6.6?[['th',-50,'wave',3,1],['in',10,'point',3,1]]:[],lamp:1,v:1})}flush(15.2,21,t<99?200:0,160,{to:470,arc:.7})},
 sfx:[[2.4,'engine'],[7.4,'engine'],[8.7,'thud'],[12,'hammer'],[14.6,'winch'],[15.2,'rain'],[15.4,'splash'],[16.2,'mega'],[18,'splash'],[28.8,'whoosh'],[29.4,'thud'],[31,'chop'],[33,'chop']]})
// ---------- 3 ----------
LV.push({num:'3',title:'THE HIGH WALKWAY',L:3,dur:38,pal:'reed',news:['gb','fr'],join:{gb:7.6,fr:7.8},guns:guns(3).map(g=>({...g,from:12.5})),
 cam:[[0,-120,-40,1.5],[3.6,-160,-50,1.35],[6.6,-40,-180,1.0],[10,-30,-150,1.45],[13.4,-30,-160,1.4],[16.4,60,-120,1.05],[24,40,-130,1.0],[27,0,-200,1.15],[33,-420,-20,1.05],[38,-620,40,1.35]],
 build:{walk:7.2},wl:t=>t<3.4?92:t<7?mix(92,-14,E(3.4,4,t)):mix(-14,78,E(7,12,t)),
 crew:{eg:[[-3,'hut',60,0,0],[3.4,'hut',120,'scared',1,0,0,-1],[8.6,'walk',90,'cheer',3],[13,'walk',240,'plank'],[17,'walk',262,'push',2,0,0,1],[24,'spy']],th:[[-3,'gateW'],[3.6,'gate',60,'scared',1,0,0,-1],[6,'hut',60,'bucket',1],[8.8,'walk',120,0,3],[17,'walk',40,'push',2,0,0,-1],[25,'walk',60,'scope',0,0,0,-1]],in:[[-3,'hut',100,'crate'],[3.8,'hut',140,'crate',1],[9,'walk',170,'crate'],[14,'walk',220,'log'],[20,'walk',200,'log'],[24,'gateW']],gb:[[8.4,'walk',210,'wave',3,0,1],[13,'walk',228,'log'],[16.8,'walk',230,'push',2,0,0,1],[25,'walk',150,'tea']],fr:[[8.4,'walk',250,'cheer',3,0,1],[13,'walk',70,'log'],[16.8,'walk',74,'push',2,0,0,-1],[25,'walk',190,'tray']]},
 hide:(n,t)=>(n==='gb'||n==='fr')&&t<8.4,flood:t=>({hut:.42*E(3.8,5,t)*(1-E(9,15,t)),gate:.5*E(3.6,4.4,t)*(1-E(9,15,t))}),alarm:t=>E(3.4,3.8,t)*(1-E(9,10.4,t)),
 horde:[{side:'R',from:-9,to:33,gap:.36,mix:[0,1,2,5,3],rate:[[4,.7],[14,1],[24,1.4]],kill:14},{side:'L',from:4,to:30,gap:.6,mix:[0,1,4],v:150,rate:[[14,.8]],kill:14},{side:'U',from:20,to:31,gap:.4,mix:[6],rate:[[23,1.6]],kill:22.6}],
 sweeps:[[17.9,140,-60,260,'knock',420],[19.9,140,-60,260,'knock',420],[21.7,140,-60,260,'knock',420],[18.4,-300,-20,260,'knock',420],[20.6,-300,-20,260,'knock',420]],
 show:[[13.4,'HIGH WALKWAY','feet stay dry up here',[-215,-300,350,170]]],warn:[[3.5,'BIG WAVE!',0,300]],
 lines:[[2.7,'in','Why is the lake standing up?',1.6],[6.2,'th','Up! Everybody UP!',1.8],[8.8,'gb','Lift going down!',1.7],[11,'fr','Mind the paint.',1.7],[14.6,'gb','Logs ready?',1.4],[16.8,'fr','Logs... GO!',1.6],[21.6,'eg','Bowling!',1.6],[25.6,'gb','Tea?',1.4],[29,'eg','That log is coming back.',2],[32.8,'th','Logs do not swim UP.',2.1]],
 shake:[[3.6,24],[4.4,12],[8.5,16],[17.9,8],[19.9,8],[21.7,8]],
 afloat(t){if(t>26){const k=E(26,38,t);logjaw(mix(-1350,-640,k),WL+20,{sleep:1,eyes:E(34.6,35,t),d:1})}},
 mid(t){const w=t-3.2;if(w>0&&w<1.5){const x=-1250+990*sat(w/.8),h=250*(1-E(.82,1.4,w)),S=VAL[pal],y0=92;push();c.beginPath();c.rect(-2400,-600,2136,600+y0+4);c.clip();blob([x-760,y0+90,x-520,y0-h*.12,x-260,y0-h*.52,x-60,y0-h*.98,x+80,y0-h*1.05,x+128,y0-h*.74,x+58,y0-h*.66,x+34,y0-h*.36,x+90,y0+20,x+60,y0+110],vert(y0-h,h+30,S.w[0],S.w[1],S.w[1]),K,7,.5);for(let i=0;i<4;i++)curve([x-420+i*70,y0-h*(.16+.1*i),x-190+i*56,y0-h*(.46+.09*i),x-40+i*30,y0-h*(.76+.05*i)],'#ffffff88',7);pop();for(let i=0;i<8;i++)dot(x+70+16*sin(i*2),y0-h*(1.04-.05*i),(15-i)*sat(h/90),'#ffffff',S.w[1],2)}splash(3.96,-262,0,2.6);splash(4.06,-150,-126,1.5);splash(4.2,-20,-126,1.1);
  for(const [q,x,d] of [[17.4,150,1],[19.4,150,1],[21.2,150,1],[18,-262,-1],[20.2,-262,-1]])rollLog(q,x,-RH-20,d);dust(8.5,-40,-RH-10,1.6,13)},
 sfx:[[2.6,'eerie'],[3.4,'whoosh'],[3.7,'mega'],[4,'splash'],[7.2,'engine'],[8.5,'thud'],[17.4,'chop2'],[17.9,'thud'],[19.4,'chop2'],[19.9,'thud'],[21.2,'chop2'],[23,'screech'],[33,'eerie'],[34.8,'n_heart']]})
// people sent to work together: [t, 'names', room, x of the first, step, act, mood, facing]
const team=(base,...g)=>{const o={};for(const n in base)o[n]=base[n].map(q=>q.slice());for(const [t,ns,room,x0,dx,act,mood,fc] of g)ns.split(' ').forEach((n,i)=>(o[n]??=[]).push([t+.13*i,room,x0+dx*i,act??0,mood??0,0,0,fc??0]));for(const n in o)o[n].sort((a,b)=>a[0]-b[0]);return o}
const ballAt=(n,x,y,act,mood,d,o={})=>{ARMK=o.key||'·x';crewBall(n,{x,y,k:o.k||'act',act,mood,d,t0:o.t0,prev:o.prev,air:o.air||0},o);ARMK=''}
// ---------- 4 ----------
const JAWT=[4.2,5.7,7.2,8.7],LJ=t=>[keyed([[0,-1010],[2.6,-960],[4,-828],[12.4,-828],[13,-860],[18.4,-860],[19.4,-900],[23.6,-840],[27.2,-800],[29.6,-640]],t,1),0]
const fling=t=>{const u=sat((t-30)/2.5);return[mix(-560,1046,u),mix(-150,96,u)-760*4*u*(1-u)*.72,u*TAU*1.5,mix(1,.62,u)]}
LV.push({num:'4',title:'LOGJAW',L:4,dur:43,pal:'rust',news:['de','tr'],join:{de:13.4,tr:13.6},guns:guns(4),
 boss:{name:'LOGJAW',hp:[[2.8,1],[12.6,1],[13.2,.86],[24,.8],[29.6,.4],[32.6,0]]},
 cam:[[0,-560,30,1.25],[3.6,-520,10,1.15],[8.6,-420,0,1.2],[12.4,-300,-40,1.05],[14.4,-420,0,1.15],[18.6,-520,10,1.1],[23.4,-460,-20,1.1],[27,-320,-60,1.0],[29.8,-280,-130,.95],[31.2,250,-240,.72],[32.8,560,-120,.8],[35,860,60,1.25],[38.6,820,20,1.1],[43,120,-90,1.0]],
 build:{mach:12.4},wheel:t=>E(13.4,14.4,t)*(1+1.6*E(26,29,t)*(1-E(30.4,32,t))),ups:t=>({gate:0}),
 crew:team({eg:[[-3,'walk',30,'scope',0,0,0,-1]],th:[[-3,'gateW'],[5,'gate',40,'brace',1,0,0,-1],[12,'gateW']],in:[[-3,'hut',60,'crate'],[4.6,'gate',74,'patch',1,0,0,-1],[12.6,'hut',40,'cheer',3],[19,'gate',76,'patch',1,0,0,-1],[34,'hut',60,0,3]],gb:[[-3,'walk',210,'tea'],[8.8,'walk',66,'point',1,0,0,-1]],fr:[[-3,'walk',150,'tray'],[9,'walk',104,'scared',1,0,0,-1]],de:[[13.6,'mach',112,'wave',3,0,1,-1],[15.4,'mach',34,'wrench']],tr:[[13.6,'mach',40,'cheer',3,0,1,-1],[15.8,'turb']]},
  [22.8,'eg gb fr','walk',60,46,'pull',2,-1],[30.4,'eg gb fr','walk',150,46,'cheer',3,1],[36.4,'gb','walk',120,0,'tea',0,1]),
 hide:(n,t)=>(n==='de'||n==='tr')&&t<13.5,rock:t=>({wall:[...JAWT.filter(q=>t>q+.1).map((q,i)=>[-262+10*(i%2),10+i*26,.24,1,i+2]),...(t>21?[[-250,-60,.3,1,7]]:[])]}),
 horde:[{side:'R',from:-9,to:29,gap:.8,mix:[0,1,2,3],rate:[[4,.7],[24,1.3]],kill:4},{side:'R',from:34,to:36,gap:3,mix:[0],rate:[[41,1]],kill:41}],
 bossShots:[[5,11.6,.5,['harp','flak']],[19.6,23,.5,['flak']]],aim:t=>[LJ(t)[0]+120,WL-40,130],
 sweeps:[[32.5,1046,60,620,'boom',900]],
 show:[[15.2,'MACHINE ROOM','the river does the work',[95,-150,220,160]]],warn:[[4.4,'IT IS EATING THE GATE!',0,300],[24.4,'TIE ITS MOUTH SHUT!',1,300]],
 lines:[[2.7,'eg','That log has teeth.',1.7],[6.4,'th','My GATE!',1.5],[9.4,'gb','Bad log. BAD log!',1.7],[12.7,'de','Machine delivery!',1.6],[14.9,'tr','Open wide...',1.6],[19.2,'in','It broke the stick!',1.7],[21.6,'de','It bites hard. It opens weak.',2],[26.4,'tr','Full speed!',1.6],[33.6,'gb','Road closed.',1.8],[37,'fr','Can we keep the wheel?',1.8],[39.6,'de','It makes light, too.',2]],
 alarm:t=>E(4.3,4.6,t)*(1-E(12,13,t))+E(19,19.3,t)*(1-E(24,25,t)),
 shake:[[4.3,18],[5.8,16],[7.3,16],[8.8,20],[13.7,16],[18.8,18],[20,14],[21,14],[22,14],[30,14],[32.5,30]],
 afloat(t){const [x]=LJ(t);if(t<30){const ch=JAWT.reduce((m,q)=>max(m,E(q-.7,q-.15,t)*(1-E(q-.1,q+.06,t))),0),prop=E(12.8,13.2,t)*(1-E(18.6,18.8,t)),tied=E(24.2,24.6,t),rl=t>19.4&&t<23.4?(t-19.4)*TAU*1.0:0,up=E(27.4,29.8,t);
   push(0,0);logjaw(x,WL+22-150*up,{bite:tied>0?.04:prop>0?.95+.03*sin(t*20):ch>0?ch:t<4?.1+.5*E(2.6,3.4,t):.12+.1*sin(t*7),roll:rl,a:-.62*up+.03*sin(t*9)*(t<12?1:0)+(t>13&&t<18.6?.03*sin(t*15):0),sp:t<12||t>19?5:9,eyes:1,bob:3});
   if(prop>0){push(x,WL+22);line(330,-24,392,96,K,24);line(330,-24,392,96,'#c98a4e',15);line(326,-24,388,96,'#ffffff44',4);pop()}
   if(tied>0){const a=-.62*up,px=x+cos(a)*330+sin(a)*20,py=WL+22-150*up+sin(a)*330-12;for(let i=0;i<4;i++){const u=250+i*42,X=x+cos(a)*u-sin(a)*4,Y=WL+22-150*up+sin(a)*u+cos(a)*4;push(X,Y,a);if(t>24.2+i*.16){c.beginPath();c.ellipse(0,0,13,52,0,0,TAU);paint(null,K,12);c.beginPath();c.ellipse(0,0,13,52,0,0,TAU);paint(null,'#ffe0a0',6)}pop()}ropeTo(x+cos(a)*376,WL+22-150*up+sin(a)*376-10,-236,wallTop()-18,30*(1-E(26.4,27,t)),8)}pop()}},
 mid(t){if(t>24.2&&t<30.1){ropeTo(-236,wallTop()-18,-170,-RH-62,0,8)}
  if(t>=30&&t<43){const [X,Y,a,s]=fling(min(t,32.5)),q=t-32.5;if(q<0){push(X,Y,a);logjaw(0,0,{sp:12,bite:.04,bob:0,roll:0});pop();for(let i=1;i<7;i++){const [u,v]=fling(max(30,t-i*.06));dot(u+20*sin(i*4),v+30,13-i*1.6,VAL[pal].w[0],K,2)}}else{c.save();c.beginPath();c.rect(600,-120,CLIFF-14-600,300);c.clip();logjaw(1120,ROADY-62,{d:1,sp:t<36?14:3,bite:0,bob:0,eyes:0,legs:[[-120+20*sin(t*13),92],[-190+20*sin(t*13+2),92],[120,92],[170,92]]});c.restore();if(q>.2){push(910,ROADY-60);const e=(t*1.1)%1;for(let i=0;i<4;i++){const z=i*TAU/4+t*3;star(60*cos(z),-86+14*sin(z),13,t)}pop()}}}
  dust(32.5,1040,ROADY,2.4,16);if(t>32.5)chips(32.5,1060,60,24,['#97929f','#a9a4b0','#c99a5e'],{v:480,w:60});for(const q of [20,21,22])splash(q,-330,WL,2);splash(30,-560,WL,2.4);sparkle(-300,20,t-13,16,'#fff',2)},
 sfx:[[2.8,'roar'],[4.3,'crash'],[5.8,'crash'],[7.3,'crash'],[8.8,'crash'],[12.4,'engine'],[13.7,'thud'],[18.7,'chop2'],[19.6,'splash'],[20.6,'splash'],[21.6,'splash'],[24.2,'zip'],[26.4,'winch'],[28,'creak'],[30,'whoosh'],[32.5,'mega'],[34,'bell'],[40,'poweron']]})
// ---------- 5 ----------
const DARK5=t=>.76*E(3.3,3.5,t)*(1-E(23,23.25,t)),jam=t=>t>2.9&&t<22.6
LV.push({num:'5',title:'LIGHTS OUT',L:5,dur:39,pal:'fog',news:['jp','ph'],join:{jp:8.6,ph:8.8},guns:guns(5).map(g=>({...g,from:22.9})),
 cam:[[0,60,-80,1.25],[3.2,60,-80,1.3],[7.2,10,30,1.25],[9.8,20,70,1.95],[13,20,70,1.85],[14.8,380,20,1.7],[21.6,390,30,1.75],[23.2,150,-60,.95],[31,140,-60,.95],[34,20,-70,1.35],[36.6,860,-160,1.15],[39,960,-190,1.35]],
 build:{kit:7.4},wheel:t=>t<2.9?1:jam(t)?0:1+1.4*(1-E(23,27,t)),power:(k,t)=>k==='kit'?1:t<2.9||t>23?1:t<3.4?(sin(t*40)>0?1:.2):0,
 dark:t=>max(.34,DARK5(t)),lamps:t=>{if(t>23||t<3.4)return subLamps();const o=[];if(t>8.4)o.push([12,RH-50,190,1,'#ff9a3a']);const p=S.spot('eg');if(p)o.push([p.x,p.y-30,150,.95]);if(t>13.4){o.push([400,30,150,.7,'']);const q=S.spot('de');if(q)o.push([q.x,q.y-30,170,.95])}return o},
 crew:team({eg:[[-3,'walk',60,'scope',0,0,0,-1],[4,'walk',110,'lantern',1,0,0,1],[7,'hut',90,'lantern',1,0,0,1],[9.6,'kit',40,'lantern',3,0,0,1],[24,'walk',30,'cheer',3]],th:[[-3,'gateW'],[4.2,'gate',50,'scared',1]],in:[[-3,'hut',120,'crate'],[3.6,'hut',130,'scared',1],[9.2,'kit',140,0,3,0,0,-1],[25,'hut',120,'crate']],gb:[[-3,'walk',210,'tea'],[3.7,'walk',210,'scared',1]],fr:[[-3,'walk',150,'tray'],[3.8,'walk',170,'scared',1],[9.4,'kit',168,0,0,0,0,-1],[24,'walk',150,'tray']],
  de:[[-3,'turb'],[3.6,'mach',100,'wrench',1],[12.4,322,ROADY+7,'lantern',0,0,0,1],[22.8,'mach',100,'cheer',3]],tr:[[-3,'mach',50,'wrench'],[3.9,'mach',150,'wrench',1,0,0,1],[12.6,356,ROADY+7,'pull',2,0,0,1],[23.4,'mach',150,'cheer',3]],
  jp:[[8.2,'kit',90,'wave',3,0,1],[10.4,'stove'],[24,'stove']],ph:[[8.2,'kit',136,'cheer',3,0,1],[11.4,'kit',104,'tray',3,0,0,1],[15,'hut',120,'tray',3,0,0,1],[27,'prep']]}),
 hide:(n,t)=>(n==='jp'||n==='ph')&&t<8.2,
 horde:[{side:'R',from:2,to:33,gap:.3,mix:[0,1,2,3,4,5],v:90,stay:[520,22.8],rate:[[23.2,3.4],[31,2]],kill:23.4},{side:'L',from:2,to:33,gap:.5,mix:[0,1,2,4],v:90,rate:[[23.2,2.4]],kill:23.4},{side:'U',from:14,to:30,gap:.6,mix:[6],rate:[[23.4,1.6]],kill:23.6}],
 sweeps:[[25.2,330,60,900,'wash',430]],ups:t=>({gate:E(24.9,25.2,t)*(1-E(29,29.4,t))}),
 show:[[9.4,'KITCHEN','hot soup, warm light',[-95,-10,214,160]]],warn:[[3.5,'WHO TURNED IT OFF?',0,300],[23.6,'THEY ARE RIGHT HERE!',0,300]],
 lines:[[2.6,'fr','Finally, a quiet n...',1],[5.2,'gb','Why does the dark have eyes?',2],[8.4,'jp','Who ordered noodles?',1.8],[11.2,'eg','A stove! LIGHT!',1.8],[13.6,'tr','There is an arm in our wheel.',2],[16.4,'de','Pull the arm.',1.6],[19.2,'tr','The arm is pulling BACK!',2],[25.4,'gb','Turn it off again!',1.8],[30.6,'jp','Noodles help. Always.',1.9],[35.6,'eg','Who is that up there?',1.9]],
 shake:[[8.7,14],[19,8],[20.4,9],[22.6,18],[23.1,10]],flashes:[23.05],
 inside(t){if(jam(t)){push(402,-6);push(62,-52,.5+.08*sin(t*13));zed(3,1,128,0,{shake:t>16?1.2:.3,still:1});pop();pop()}},
 mid(t){flush(25.2,29,330,196,{to:640,arc:.8});if(t>13.4&&t<22.6){const q=S.spot('tr');if(q)ropeTo(q.x+26,q.y-22,444,-36,16*(1-E(16,16.5,t))+5*sin(t*20),6)}if(t>=22.6&&t<24.8){const q=t-22.6;push(464+520*q,-58-520*q+480*q*q,q*9);zed(3,1,128,0,{still:1});pop()}
  if(t>34){for(const [n,x,d] of [['it',1186,1],['mx',1232,-1]])ballAt(n,x,bedAt(x)+2,'wave',1,-1,{r:26});flame(1290,bedAt(1290)+2,38,50,1);for(let i=0;i<5;i++){const e=(t*.4+i/5)%1;puff(1290+40*e,bedAt(1290)-60-220*e,50+70*e,i,.5*(1-e),1)}}},
 front(t){},over(t){if(t>3.6&&t<23)for(const z of S.Z){if(t<z.t0+.6||z.i%2&&z.k!==3)continue;const [x,y,st,,d]=zpos(z,t);if(st>4)continue;push(960+(x-d*z.h*.1-cam.x)*cam.z,540+(y-z.h*(z.k===4?.6:.84)-cam.y)*cam.z,0,cam.z);eyesIn(0,0,z.k===3?.9:.62,'#ffb01e',z.i);pop()}},
 sfx:[[2.9,'crash'],[3.4,'poweroff'],[4.4,'eerie'],[7.4,'engine'],[8.7,'thud'],[13.4,'creak'],[16.6,'creak'],[19,'screech'],[22.6,'n_snap'],[23,'poweron'],[23.3,'screech'],[25.2,'rain'],[25.5,'splash'],[35,'horn'],[37,'horn']]})
// ---------- 6 ----------
const BA=[326,-208],BB=[1150,-168],brY=x=>{const u=(x-BA[0])/(BB[0]-BA[0]);return mix(BA[1],BB[1],u)+230*u*(1-u)+44},SNAP=17.6
const run6=(n,t)=>{const t0=n==='it'?11.2:12.7,t1=n==='it'?15.9:99,u=(t-t0)/4.7;if(t<t0)return[n==='it'?1178:1212,-120,0];if(n==='it'&&u>=1)return null;return[mix(1150,322,u),0,1]}
const hang6=t=>{const q=t-SNAP,a=PI/2*(1-exp(-1.5*q)*cos(q*4.2))+.0,l=250*(1-E(20.2,23,t));return[BA[0]+4+l*cos(a)*.98,BA[1]+8+l*sin(a),a,l]}
LV.push({num:'6',title:'THE ROPE BRIDGE',L:6,dur:40,pal:'canyon',news:['it','mx'],join:{it:16,mx:23},guns:guns(6).map(g=>g.x>200?{...g,from:26}:g),
 cam:[[0,900,-190,1.0],[3.6,880,-190,.98],[5.6,560,-150,.86],[8.8,700,-140,.9],[11.4,900,-150,1.05],[15.2,620,-130,1.0],[17.2,520,-110,1.12],[20,430,-90,1.3],[23,330,-170,1.35],[25,200,-150,1.05],[34,240,-110,.95],[37,40,-170,1.5],[40,40,-170,1.55]],
 build:{med:24,store:24.5},
 crew:team({eg:[[-3,'spy'],[4,226,-154,'point',0,0,0,1],[18,224,-154,'pull',2,0,0,1],[23.4,224,-154,'cheer',3],[23.7,'walk',180,'cheer',3]],in:[[-3,'hut',120,'crate'],[3.2,'walk',150,'plank'],[6,196,-154,'plank',0,0,0,1],[18,186,-154,'pull',2,0,0,1],[23.4,186,-154,'cheer',3],[23.7,'walk',240,'crate']],th:[[-3,'gateW']],gb:[[-3,'walk',210,'tea']],fr:[[-3,'walk',150,'tray']],de:[[-3,'turb'],[3,'mach',120,'log'],[5.4,300,-154,'hold2',2,0,0,1],[18,300,-154,'pull',2,0,0,1],[23.4,300,-154,'cheer',3],[23.7,'mach',150,0,3]],tr:[[-3,'mach',40,'wrench'],[3.4,'walk',180,'plank'],[6.4,170,-154,'plank',0,0,0,1],[18,262,-154,'pull',2,0,0,1],[23.4,262,-154,'cheer',3],[23.7,'mach',80,0,3]],ph:[[-3,'pumpS']],it:[[15.9,330,-154,'cheer',3,0,1,-1],[17,148,-154,0,1,0,0,1],[18.1,148,-154,'pull',2,0,0,1],[23.4,148,-154,'cheer',3],[23.8,'walk',140,'cheer',3],[27,'med',60,'wave',3]],mx:[[23,316,-154,'cheer',3,0,1,-1],[23.8,'mach',150,'cheer',3],[27.4,'med',130,'tea',3]]},
  [37,'gb fr','walk',70,120,0,3,1]),
 hide:(n,t)=>n==='it'?t<15.9:n==='mx'?t<23:0,
 horde:[{side:'R',from:-9,to:36,gap:.5,mix:[0,1,2,3],rate:[[3,.9],[27,2]],kill:3},{side:'L',from:-6,to:36,gap:.9,mix:[0,1,4],rate:[[3,.7]],kill:3},
  {from:-1,to:15.6,gap:.42,mix:[0,1,2,0,3],pass:(w,z,t)=>{const x=1760-(z.v*1.05)*w;if(x>1150)return[x,bedAt(x)+3,0,w*z.v,1];const u=x;if(t<13.4&&x<1150)return[1150+8*sin(z.i),-118,4,w*60,1];return[max(470,u),brY(max(470,u))+2,t>=SNAP?5:0,w*z.v,1]},free:1}],
 sweeps:[[SNAP+.05,720,-120,480,'shot']],
 show:[[25.6,'BUNKS & BARRELS','nap time, boom time',[95,-300,220,170]]],warn:[[3,'HELP!',0,250],[SNAP,'HOLD ON!',0,300]],
 lines:[[2.8,'mx','HOLA! A LITTLE HELP?',1.8],[4.6,'eg','Two more friends!',1.6],[6.2,'de','Rope... away!',1.6],[9,'in','Planks! Faster!',1.7],[11.6,'it','Do not look down!',1.7],[14,'mx','I looked down!',1.7],[18.6,'de','PULL!',1.5],[20.6,'mx','I am NOT a fish!',1.8],[23.6,'mx','Gracias. Never again.',1.9],[28,'it','Four beds. Fifteen of us?',2],[34.4,'gb','We sleep in shifts.',1.8],[37.2,'fr','What is this drawing?',1.6]],
 spots:{it:t=>{const r=run6('it',t);return t<15.9&&r?[r[0],r[2]?brY(r[0]):-122]:null},mx:t=>{if(t>=23)return null;if(t<SNAP){const r=run6('mx',t);return[r[0],r[2]?brY(r[0]):-122]}const h=hang6(t);return[h[0],h[1]+20]}},
 alarm:t=>0,shake:[[7,8],[SNAP,24],[18.4,10],[25.3,16],[25.8,12]],
 back(t){},
 fit(t){if(t<24){const k=E(4.8,5.4,t);line(BA[0],BA[1]+40,BA[0],BA[1]-14+60*(1-k),K,17);line(BA[0],BA[1]+40,BA[0],BA[1]-14+60*(1-k),'#c98a4e',10)}},
 mid(t){const D=[];
  line(BB[0]+8,BB[1]+56,BB[0]+8,BB[1]-20,K,17);line(BB[0]+8,BB[1]+56,BB[0]+8,BB[1]-20,'#c98a4e',10)
  if(t>6.2&&t<7){const u=sat((t-6.2)/.6),X=mix(BA[0],BB[0],u),Y=mix(BA[1],BB[1],u)-160*u*(1-u);ropeTo(BA[0],BA[1],X,Y,20);push(X,Y,.1);RIVER.arrow();pop()}
  else if(t>=7&&t<SNAP){const n=24,g=sat((t-7.4)/3.4)*n;for(const dy of [-46,0]){const P=[];for(let i=0;i<=n;i++){const x=mix(BA[0],BB[0],i/n);P.push(x,brY(x)+dy*(t>8?1:0)+3*sin(t*5+i*.7))}curve(P,K,9);curve(P,'#e0b878',5)}for(let i=0;i<n;i++){if(i>g)break;const x=mix(BA[0],BB[0],(i+.5)/n),q=sat(g-i),y=brY(x)+3*sin(t*5+i*.7);box(x-15,y-4-90*(1-q),30,11,i%2?'#c98a4e':'#b0743e',K,3,2);if(i%2){line(x,y,x,y-46,K,5);line(x,y,x,y-46,'#e0b878',2.4)}}}
  else if(t>=SNAP&&t<23.2){const [hx,hy,a,l]=hang6(t),n=9;for(const dx of [0,24]){const P=[];for(let i=0;i<=n;i++){const u=i/n;P.push(BA[0]+4+(hx-BA[0]-4)*u-dx*sin(a)*.6+14*sin(u*PI)*sin(t*4),BA[1]+8+(hy-BA[1]-8)*u+dx*cos(a)*.6)}curve(P,K,9);curve(P,'#e0b878',5)}for(let i=1;i<n;i++){const u=i/n;push(BA[0]+4+(hx-BA[0]-4)*u,BA[1]+8+(hy-BA[1]-8)*u,a+PI/2+.1*sin(t*5+i));box(-15,-5,30,11,i%2?'#c98a4e':'#b0743e',K,3,2);pop()}
   const q=t-SNAP;if(q<2.4){for(let i=0;i<13;i++){const x=640+i*42,Y=brY(x)+40*q+560*q*q;if(Y<WR+10){push(x+30*q*(rand(i)-.5),Y,q*(3+i%4)*(i%2?1:-1));box(-15,-5,30,11,i%2?'#c98a4e':'#b0743e',K,3,2);pop()}}const P=[];for(let i=0;i<=9;i++){const u=i/9;P.push(BB[0]+4-(1-exp(-3*q))*4-200*u*exp(-2*q),BB[1]+8+(300*u)*(1-exp(-3*q))+20*u*exp(-2*q))}curve(P,K,9);curve(P,'#e0b878',5)}}
  if(t<SNAP){for(const n of ['it','mx']){const r=run6(n,t);if(!r||n==='it'&&t>=15.9)continue;ballAt(n,r[0],r[2]?brY(r[0])-3:-120+2,r[2]?0:'wave',r[2]?1:1,-1,{k:r[2]?'run':'act',r:24})}}
  else if(t<23){const h=hang6(t);push(h[0]-4,h[1]+40,.14*sin(t*4));ballAt('mx',0,22,'hold',1,1,{r:24});pop()}
  dust(25.3,200,-RH-20,1.4,12)},
 sfx:[[2.6,'horn'],[6.2,'rocket'],[7,'thud'],[7.6,'hammer'],[8.4,'hammer'],[9.2,'hammer'],[10,'hammer'],[13.4,'creak'],[15.6,'creak'],[17,'creak'],[SNAP,'mega'],[17.7,'n_snap'],[19,'winch'],[21,'winch'],[24,'engine'],[25.3,'thud'],[36.6,'card']]})
// ---------- 7 ----------
const LAMP7=t=>[t<9.8?0:t<17.2?1:t<17.3?0:t<31?2:1,t<10.6?0:t<18.6?1:2]
const raftZ=(x,y,n,sd,a=0)=>{push(x,y+5*sin(T*2+sd),a+.04*sin(T*1.7+sd));for(let i=0;i<n;i++){push(-62+i*124/Math.max(1,n-1),-12);c.scale(-1,1);zed([0,1,2,5][(i+sd)%4],i+sd,112,T*40,{still:0});pop()}for(let i=0;i<6;i++)log(-104,-8+0,208,11);for(let i=0;i<7;i++){dot(-96+i*32,4,17,'#a8743e',K,4);dot(-96+i*32,4,9,'#e0b078')}line(-60,-12,-60,-160,K,9);line(-60,-12,-60,-160,'#c98a4e',5);poly([-58,-158,10+8*sin(T*3+sd),-140,-58,-108],'#5a4a5a',K,4);dot(-36,-134,9,'#e8e0d0');pop()}
const RAFT7=[[21,-1500,-420,23.6],[22,-1700,-560,25.4],[24.5,-1800,-450,28],[26,-1800,-640,29.6],[28,-1900,-430,32]]
LV.push({num:'7',title:'TWO PIERS',L:7,dur:43,pal:'lilac',news:['us','kr'],join:{us:8.2,kr:8.4},guns:guns(7),busy:['lowL','upL'],
 cam:[[0,60,-90,1.15],[3.2,120,-90,1.0],[6.4,280,-40,.95],[9,390,-10,1.25],[13.6,400,-10,1.3],[18.8,380,-60,1.15],[21.4,-420,-60,.9],[29,-380,-80,.9],[31.4,330,0,.95],[35.6,200,-120,.9],[38.4,240,-160,.85],[43,260,-190,.85]],
 build:{shed:6.4,low:6.8,up:7.2},lampsP:LAMP7,
 crew:team({us:[[8.1,'low',50,'wave',3,0,1,-1],[10,'low',74,'point',3,0,0,-1],[12.4,'low',44,'cheer',3],[15,'shed',150,0,3],[19,'shed',120,'crate']],kr:[[8.1,'low',110,'cheer',3,0,1,-1],[9.8,'lowL'],[14.4,'low',60,0,3],[15.2,'upL'],[20,'up',100,'cheer',3]],gb:[[-3,'walk',210,'tea'],[8.6,'up',30,'tea',0,0,0,-1],[15.4,'up',30,'cheer',3,0,0,1],[33,'up',60,'point',0,0,0,1]],it:[[-3,'med',150,0,3],[9,'up',70,'point',3,0,0,1],[12,'up',66,'cheer',3],[20,'med',60,0,0]],mx:[[-3,'med',100,'tea'],[36.4,'up',120,'scope',1,0,0,1]],eg:[[-3,'spy']],de:[[-3,'turb']]}),
 hide:(n,t)=>(n==='us'||n==='kr')&&t<8.1,
 horde:[{side:'R',from:-9,to:39,gap:.42,mix:[0,1,2,3,5],rate:[[4,1.2],[13,.9],[24,1.8]],kill:3.4},{side:'L',from:8,to:34,gap:.55,mix:[0,1,2,4],rate:[[21,1.6]],kill:20.5}],
 bossShots:[[21.8,31.6,.62,['mort']]],aim:t=>{const r=RAFT7.find(r=>t<r[3]+.2)||RAFT7[4];return[mix(r[1],r[2],sat((r[3]-r[0])/8+.2)),WL-30,60]},
 sweeps:[...RAFT7.map(r=>[r[3],r[2]-200,WLT[7],260,'boom',900]),[33,330,60,900,'wash',430]],ups:t=>({gate:E(32.6,33,t)*(1-E(37,37.5,t))}),
 show:[[9.4,'LOW PIER & HIGH PIER','one is for boats, one is for later',[292,-280,200,430]]],warn:[[20.6,'A WHOLE FLEET!',0,300]],
 lines:[[3,'th','More friends? More beds!',1.7],[8.8,'us','One pier down here...',1.6],[10.7,'it','...and one up HERE?',1.7],[12.7,'gb','Where do the boats land?',1.9],[14.9,'us','Trust me. For later.',1.8],[17.4,'kr','Red: somebody is below.',1.9],[19.5,'kr','Green: nobody left.',1.8],[23.8,'jp','Barrels! Bigger barrels!',1.8],[29.4,'eg','We sank a whole navy.',1.9],[34.4,'us','And WASH.',1.5],[37.2,'mx','That was a big cloud.',1.8],[39.6,'gb','Clouds do not flap.',2]],
 shake:[[7.7,12],[8.1,12],[8.5,14],...RAFT7.map(r=>[r[3],16]),[33.4,12],[38.4,10]],
 afloat(t){for(const [i,r] of RAFT7.entries()){if(t<r[0]||t>r[3])continue;const u=(t-r[0])/(r[3]-r[0]);raftZ(mix(r[1],r[2],u),WL,4,i)}},
 mid(t){for(const [i,r] of RAFT7.entries()){const q=t-r[3];if(q>-.1&&q<1.8){blast(r[2],WL-40,q,130,i*3);chips(r[3],r[2],WL-30,18,['#a8743e','#e0b078','#5a4a5a'],{v:460,w:80});splash(r[3]+.05,r[2],WL,2.4)}}
  flush(33,37,330,196,{to:660,arc:.8});if(t>36.8&&t<41){const u=(t-36.8)/3.4;push(0,0);alpha(.9);gulp(mix(1700,-1500,u),-640+60*sin(u*3),{d:-1,s:.85,open:0,pouch:.15});pop()}},
 front(t){if(t>37.2&&t<40.6){const u=(t-37.2)/3;push(mix(1300,-900,u),ROADY-60,0,1,.4);alpha(.34);blob([-460,0,-200,-160,0,-60,200,-160,460,0,120,60,-120,60],'#0a0620',null,0,.6);pop()}},
 sfx:[[6.4,'engine'],[7.7,'thud'],[8.1,'thud'],[8.5,'thud'],[9.8,'poweron'],[17.3,'bell'],[18.6,'bell'],[20.6,'horn'],[20.8,'drum'],...RAFT7.map(r=>[r[3],'mega']),[33,'rain'],[33.4,'splash'],[37.4,'chop'],[38.2,'chop'],[39,'chop'],[40.4,'eerie']]})
// ---------- 8 ----------
const TAKE8=['it','mx','kr','gb'],NEST=[1560,-560]
const G8=t=>[keyed([[0,1900],[3.4,1500],[6.2,830],[7,800],[14.6,800],[16.6,980],[19,620],[21,-240],[24,-760],[26.4,-200],[28.4,820],[29.2,900],[32,1500],[60,1560]],t,1),keyed([[0,-900],[3.4,-560],[6.2,60],[7,38],[14.6,38],[16.6,-520],[19,-700],[21,-640],[24,-560],[26.4,-640],[28.4,-560],[29.2,-600],[32,-590],[60,-596]],t,1)]
const scoop=t=>E(9.2,9.75,t)*(1-E(10.2,11.4,t))
LV.push({num:'8',title:'BIG GULP',L:8,dur:48,pal:'squall',news:['se','pl'],join:{se:5.6,pl:5.8},guns:guns(8),busy:['lowL','upL'],away:[],
 boss:{name:'BIG GULP',hp:[[2.6,1],[8,.94],[47,.94]]},
 cam:[[0,300,-120,.9],[2.8,760,-260,.8],[6.4,560,-60,.95],[9.8,500,30,1.1],[12.6,560,-30,1.0],[16,600,-260,.8],[20.4,60,-330,.78],[24,-160,-300,.78],[27.6,380,-330,.78],[31,700,-360,.8],[34,60,-110,1.0],[38.6,100,-120,1.1],[41,980,-380,.8],[43.3,1400,-520,1.1],[48,1400,-520,1.15]],
 lampsP:t=>[t<9.7?1:t<10.4?2:t<14.5?1:2,1],
 crew:team({it:[[-3,'low',30,'crate',0,0,0,1]],mx:[[-3,'low',66,'tea',3,0,0,1]],kr:[[-3,'low',104,'scope',0,0,0,1],[6.8,'low',104,'scared',1,0,0,1]],gb:[[-3,'shed',150,'tea',0,0,0,1],[7.8,'low',14,'point',1,0,0,1]],us:[[-3,'shed',100,'log'],[10.4,'low',30,0,1,0,0,1],[11.6,'low',60,'point',1,0,0,1],[14,'up',60,'point',1,0,0,1]],
   se:[[5.5,-400,WLT[8]-12,0,3,0,1],[5.6,'gate',40,'wave',3],[8,'med',90,'tray'],[12,'med',150,0,1]],pl:[[5.5,-330,WLT[8]-12,0,3,0,1],[5.62,'hut',30,'cheer',3],[8,'mach',40,'crate'],[13,'walk',220,0,1]],eg:[[-3,'spy'],[13,'walk',120,'point',1,0,0,1]],th:[[-3,'gateW']],de:[[-3,'turb']]},
  [20.8,'us eg de tr in pl','walk',262,-40,'pull',2,1],[29.4,'us eg de tr in pl','walk',262,-40,'lie',1,1],[31.4,'us eg de tr in pl','walk',262,-40,0,1,1],[36.4,'pl','med',60,0,'crate',1,0],[36.2,'us','up',60,0,'scope',1,1],[36.5,'de','mach',110,0,'wrench',0,1]),
 hide:(n,t)=>(n==='se'||n==='pl')&&t<5.5||TAKE8.includes(n)&&t>9.82,
 horde:[{side:'R',from:-9,to:44,gap:.5,mix:[0,1,2,3],stay:[640,33],rate:[[3,.8],[8,.2],[33,2.2]],kill:3},{side:'L',from:-6,to:44,gap:.6,mix:[0,1,4],rate:[[3,.9],[20,.6],[33,1.6]],kill:3}],
 bossShots:[[4.4,7.6,.42,['harp','flak']]],aim:t=>{const g=G8(t);return[g[0],g[1],110]},
 warn:[[9.9,'IT SWALLOWED THEM!',0,300],[17,'STOP SHOOTING!',0,300]],
 lines:[[2.8,'mx','Nice day for the low pier.',1.8],[5.2,'se','We brought bandages!',1.7],[7.1,'kr','That is a very big bird.',1.6],[8.7,'gb','KOREA! RUN!',.9],[11.4,'us','It ate FOUR of us!',1.8],[14,'eg','Shoot it!',1.2],[15.6,'us','NO! They are IN there!',1.9],[21.4,'pl','We have its leg! PULL!',2],[27.4,'de','Too... strong...',1.6],[32.6,'in','Eleven. We are eleven.',2.2],[37,'eg','We will get them back.',2.1]],
 alarm:t=>E(9.8,10.1,t)*(1-E(16,17,t)),shake:[[7,16],[9.75,24],[16,8],[29.2,14],[21.2,8]],
 spots:Object.fromEntries(TAKE8.map((n,i)=>[n,t=>{if(t<9.82)return null;const g=G8(t);return[g[0]-300,g[1]-60]}])),
 back(t){},
 mid(t){const [x,y]=G8(t),land=t>6.6&&t<14.8,d=t<20?-1:t<25?-1:1,k=scoop(t),full=t>9.8;const nest=t>31.4
  // the dead tree with the nest
  {const [a,b]=NEST;for(const [q,w] of [[K,70],['#6a5648',56]])curve([a-20,bedAt(a),a+16,b+330,a-6,b+130],q,w);for(const [u,v] of [[-190,40],[180,20],[120,-40]])for(const [q,w] of [[K,32],['#6a5648',20]])curve([a,b+260,a+u*.5,b+190,a+u,b+130+v],q,w)}
  if(t<9)skiff(t<5.5?arrive(t,0,5.2,-1400,-360):-360-700*E(6,9,t)**1.5,WL,{crew:t<5.5?[['se',-40,'wave',3,1],['pl',30,'point',3,1]]:[]});
  const head=land?[mix(150,196,k),mix(-150,8,k)]:nest?[150,-150]:undefined;gulp(x,y,{d:nest?-1:d,fan:sin(t*6.4),fold:max(E(6.5,7.1,t)*(1-E(14.4,15,t)),E(31,31.7,t)),feet:land?[[-40,ROADY+30-y],[14,ROADY+36-y]]:nest?[[-50,112],[0,112]]:t>20.6&&t<29.2?[[-70+10*sin(t*9),170],[-10,140]]:null,head,ha:land?.06+.1*k:nest?.12:.08+.05*sin(t*3),open:k>.05?.25+.45*k:t<9?.12:.04,pouch:full?.72+.05*sin(t*5):.12,
   inside:full?(a,b)=>{ARMK='·p';TAKE8.forEach((n,i)=>{const u=a-70+i*46+8*sin(t*3+i),v=b-6-14*(i%2)+9*sin(t*5+i*2);push(u,v,.4*sin(t*4+i));crewBall(n,{x:0,y:24,k:'act',act:'scared',mood:1,d:i%2?1:-1,t0:undefined},{r:26});pop()});ARMK=''}:null})
  if(nest){const [a,b]=NEST;for(let j=0;j<3;j++)for(let i=0;i<9;i++){const u=a-190+i*46+(j%2)*20,v=b+98+j*17;line(u-34,v+8*(i%2?1:-1),u+34,v-8*(i%2?1:-1),K,15);line(u-34,v+8*(i%2?1:-1),u+34,v-8*(i%2?1:-1),i%3?'#a8835a':'#c9a470',9)}}
  if(t>20.6&&t<29.2){const [fx,fy]=[x+(d>0?1:-1)*(-10),y+150],P=S.spot('us'),u=sat((t-20.6)/.5);const X=mix(P.x+30,fx,u),Y=mix(P.y-24,fy,u);ropeTo(P.x+26,P.y-22,X,Y,u<1?-30:14*sin(t*13),8)}else if(t>=29.2&&t<30.4){const q=t-29.2,P=S.spot('us');ropeTo(P.x+20,P.y-10,P.x+220-60*q,P.y-120+300*q*q,50,8);const g=G8(t);ropeTo(g[0]-10,g[1]+150,g[0]-90,g[1]+330,20*sin(t*9),8)}
  splash(9.72,430,WR-30,2);for(let i=0;i<4;i++)dust(9.7,380+i*30,RH,1,5)},
 over(t){plate(t,12.2,16.2,'4 FRIENDS SWALLOWED',960,960,['#a83a3a','#5a1a24']);plate(t,43.6,47.4,'STILL IN THERE. STILL TALKING.',960,960,['#c9762e','#6a3018'])},
 sfx:[[2.6,'roar'],[3.6,'chop'],[4.4,'chop'],[5.2,'chop'],[7,'thud'],[9.3,'whoosh'],[9.75,'mega'],[10,'splash'],[15,'chop'],[15.8,'chop'],[20.6,'rocket'],[21.2,'winch'],[24,'winch'],[27,'creak'],[29.2,'n_snap'],[31.6,'thud'],[41,'eerie'],[44,'n_heart'],[45.4,'n_heart']]})
// ---------- 9 ----------
const G9=t=>[keyed([[0,1560],[12.4,1560],[14,1300],[16.8,946],[17.4,930],[30.4,930],[32,700],[35,-560],[37,-760],[46,-1500]],t,1),keyed([[0,-596],[12.4,-596],[14,-760],[16.8,-160],[17.4,-196],[30.4,-196],[32,-520],[35,-330],[37,-150],[46,-130]],t,1)]
const SPIT=[24.6,25.4,26.2,27],spitP=(i,t)=>{const u=sat((t-SPIT[i])/.95);return[mix(640,402,u),mix(-190,-RH-16,u)-300*u*(1-u)*2,u]}
const pouchView=t=>{push();const g=c.createRadialGradient(960,600,60,960,560,1100);g.addColorStop(0,'#ffc46a');g.addColorStop(.45,'#ee7030');g.addColorStop(1,'#5a1428');c.fillStyle=g;c.fillRect(0,0,1920,1080);for(let i=0;i<11;i++){const x=i*200-60;curve([x,-20,x+60*sin(i)+20*sin(t*2+i),300,x*.8+190,760,x*.7+260,1110],'#8a2a2a77',26);curve([x+12,-20,x+72*sin(i)+20*sin(t*2+i),300,x*.8+202,760,x*.7+272,1110],'#ffb06a44',8)}
 blob([-60,-60,-60,150,300,110,700,170,1100,120,1500,180,1980,130,1980,-60],'#5a1428',K,12,.5);for(let i=0;i<13;i++)poly([i*150+20,110+20*(i%2),i*150+110,110+20*(i%2),i*150+64,230+30*(i%2)],'#fff3d8',K,7);
 const w=[];for(let i=0;i<=24;i++)w.push(i*84-40,900+16*sin(t*2+i*.7));poly([-40,1120,...w,1980,1120],'#c9e07acc',K,9);curve(w,'#f4ffc0',8);for(let i=0;i<9;i++)bub(120+i*210,930-60*((t*.5+i*.3)%1),12+6*(i%3));fish(300+120*sin(t*.6),960,4.6,'#ff8a5a',cos(t*.6)>0?1:-1,1);fish(1520+90*sin(t*.7+2),1000,4,'#6ab8e8',cos(t*.7+2)>0?1:-1,3);pop()}
LV.push({num:'9',title:'GIVE THEM BACK!',L:9,dur:46,pal:'gold',news:['br','vn'],join:{br:7.4,vn:7.6},guns:guns(9).map(g=>g.k==='mort'?g:g),busy:['lowL','upL'],
 boss:{name:'BIG GULP',hp:[[12.8,.94],[20.4,.94],[21,.7],[27,.5],[31,.44],[36.8,0]]},
 cam:[[0,960,540,1],[5.6,120,-120,1.1],[8.8,60,-150,1.15],[12.6,900,-420,.75],[15.6,620,-280,.85],[19.6,600,-220,.95],[24.2,590,-190,1.08],[28.6,440,-170,1.25],[31,320,-240,.9],[34,-160,-260,.8],[37.6,-420,-150,.85],[41,200,-140,.95],[46,420,-60,1.0]],
 inner:t=>t<5.6,insideView(t){ARMK='·in';pouchView(t);lite(960,650,420,'#ffe27a',.7);[['it',520,0,3],['mx',800,'lantern',3],['kr',1120,'phone',0],['gb',1400,'tea',0]].forEach(([n,x,a,m],i)=>{push(x,905+12*sin(t*2+i*1.4),.05*sin(t*1.7+i));crewBall(n,{x:0,y:0,k:'act',act:a,mood:m,d:i<2?1:-1,t0:undefined},{r:84});pop()});ARMK=''},
 build:{radio:8.4},lampsP:t=>[2,1],
 crew:team({br:[[7.3,-420,WLT[9]-12,0,3,0,1],[7.4,'walk',130,'cheer',3],[10.6,'radio',60,0,3],[13,'walk',240,'bucket']],vn:[[7.3,-350,WLT[9]-12,'pot',3,0,1],[7.42,'walk',180,'pot',3],[14,204,-2*RH-18,'pot',2,0,0,1],[19,204,-2*RH-18,'point',2,0,0,1],[31,'med',60,'cheer',3]],se:[[-3,'med',150,0,1],[17.6,'up',40,'hold2',1,0,0,1],[31,'med',130,0,3]],pl:[[-3,'med',90,'crate',1],[17.4,'up',142,'hold2',1,0,0,-1],[31,'med',170,'tea',3]],us:[[-3,'walk',262,0,1],[8.2,'walk',262,'point',2],[10.4,'radioD'],[18,'up',10,'point',2,0,0,1],[30,'up',30,'cheer',3]],
  it:[[25.55,'up',96,'cheer',3,0,1,-1],[26.1,'med',160,'cheer',3]],mx:[[26.35,'up',96,'cheer',3,0,1,-1],[26.9,'med',110,'cheer',3]],kr:[[27.15,'up',96,'cheer',3,0,1,-1],[27.7,'med',60,'cheer',3]],gb:[[27.95,'up',96,'cheer',3,0,1,-1],[29.4,'up',86,'tea',3,0,0,-1]],eg:[[-3,'spy'],[8,'walk',130,0,1],[28.6,'walk',250,'cheer',3]]}),
 hide:(n,t)=>(n==='br'||n==='vn')&&t<7.3||TAKE8.includes(n)&&t<SPIT[TAKE8.indexOf(n)]+.95,
 horde:[{side:'R',from:5,to:43,gap:.5,mix:[0,1,2,3],stay:[660,31],rate:[[7,.9],[16,.4],[31,2.2]],kill:7},{side:'L',from:4,to:43,gap:.6,mix:[0,1,4],rate:[[7,1],[31,1.5]],kill:7}],
 bossShots:[[31.4,36.6,.3,['flak','harp','mort']]],aim:t=>{const g=G9(t);return[g[0],g[1],110]},
 sweeps:[[36.9,-760,-60,500,'boom',800]],
 show:[[10.2,'RADIO ROOM','can you hear the beak?',[-76,-430,196,170]]],warn:[[20.9,'EXTRA HOT!',1,300]],
 lines:[[.8,'mx','It smells like fish in here.',1.7],[2.7,'gb','WE are the fish.',1.5],[4.2,'kr','Wait. I have signal!',1.3],[8,'vn','We heard. We cooked.',1.8],[11,'us','Korea says: feed the bird.',1.9],[13.6,'br','Lunch time, big guy!',1.7],[18.2,'vn','One bowl. All the chilli.',2],[22.4,'us','Three... two...',1.4],[29,'gb','That was undignified.',1.9],[31.8,'us','NOW you may shoot!',1.8],[37.8,'eg','It is going for a drink.',1.9],[41.4,'vn','Seventeen. Everybody eats.',2.3]],
 shake:[[9.7,12],[17.2,18],[21,10],...SPIT.map(q=>[q,14]),[36.9,26]],
 spots:Object.fromEntries(TAKE8.map((n,i)=>[n,t=>t<5.6?[[520,800,1120,1400][i],905,150]:t<SPIT[i]?[1200,-500]:t<SPIT[i]+.95?spitP(i,t):null])),
 mid(t){if(t<5.6)return;const [x,y]=G9(t),nest=t<12.4,land=t>17&&t<30.6,hot=E(21,21.8,t)*(1-E(31,37,t)),spit=SPIT.reduce((m,q)=>max(m,E(q-.22,q,t)*(1-E(q+.1,q+.4,t))),0),n=SPIT.filter(q=>t>q).length,eat=E(18.4,19,t)*(1-E(20.7,21,t)),dead=E(36.9,38,t);
  {const [a,b]=NEST;for(const [q,w] of [[K,70],['#6a5648',56]])curve([a-20,bedAt(a),a+16,b+330,a-6,b+130],q,w);for(const [u,v] of [[-190,40],[180,20],[120,-40]])for(const [q,w] of [[K,32],['#6a5648',20]])curve([a,b+260,a+u*.5,b+190,a+u,b+130+v],q,w)}
  if(land){for(const [u,v] of [[956,30]]){for(const [q,w] of [[K,46],['#6a5648',32]])curve([u-34,ROADY+2,u-20,60,u-10,-56],q,w)}}
  gulp(x,y+(land?6*sin(t*22)*hot:0),{d:t<31.4?-1:-1,fan:mix(sin(t*7),-.6,E(36.9,37.6,t)),fold:max(1-E(12.3,12.9,t),E(16.7,17.3,t)*(1-E(30.3,30.9,t)),E(37.6,38.6,t)),feet:land||nest?[[-40,118],[10,118]]:null,a:dead*.5,head:land?[mix(170,216,max(eat,spit)),mix(-130,-60,max(eat,spit))-26*sin(t*20)*hot*(t<24.4?1:.2)]:[170,-140],ha:land?.05+.22*eat-.32*(t>23.4&&t<24.4?1:0)*sin((t-23.4)*PI)+.1*spit:dead?.3:.06,open:max(eat*.9,spit*.9,t>31.4&&t<36?.5:.06),pouch:max(.12,.72-.15*n)*(1-dead*.6),
   inside:n<4&&t<27?(a,b)=>{ARMK='·p';TAKE8.forEach((q,i)=>{if(i<n)return;const u=a-70+i*46+8*sin(t*3+i),v=b-6-14*(i%2)+9*sin(t*5+i*2);push(u,v,.4*sin(t*4+i));crewBall(q,{x:0,y:24,k:'act',act:'scared',mood:1,d:1,t0:undefined},{r:26});pop()});ARMK=''}:null})
  if(hot>.05&&t<37){const hx=x-(land?200:150),hy=y-190;for(let i=0;i<6;i++){const e=(t*1.6+i/6)%1;puff(hx+30*(i%3-1),hy-40-170*e,40+80*e,i,.6*(1-e)*hot)}lite(hx,hy+60,170,'#ff4a2a',.6*hot);if(t>31.4&&t<36.4)for(let i=0;i<14;i++){const e=(t*2.4+i/14)%1;lite(hx-120-420*e,hy+60+120*e*(rand(i)-.2),50+110*e,i%2?'#ff7a1e':'#ffd24a',.9*(1-e))}}
  if(nest){const [a,b]=NEST;for(let j=0;j<3;j++)for(let i=0;i<9;i++){const u=a-190+i*46+(j%2)*20,v=b+98+j*17;line(u-34,v+8*(i%2?1:-1),u+34,v-8*(i%2?1:-1),K,15);line(u-34,v+8*(i%2?1:-1),u+34,v-8*(i%2?1:-1),i%3?'#a8835a':'#c9a470',9)}}
  // the hot bowl
  if(t>19.6&&t<20.72){const u=(t-19.6)/1.1,X=mix(204,640,u),Y=mix(-2*RH-70,-170,u)-620*u*(1-u);push(X,Y,u*6);blob([-34,-10,-26,22,26,22,34,-10],vert(-10,32,'#f4f8ff','#a9b6cc'),K,5,.3);dot(0,-10,34,'#ff4a2a',K,4,9);pop();for(let i=0;i<5;i++){const e=max(0,u-i*.04);puff(mix(204,640,e),mix(-2*RH-70,-170,e)-620*e*(1-e),30+6*i,i,.5)}}
  if(t>20.7&&t<21.4)sparkle(650,-190,t-20.7,16,'#ff7a1e',2)
  // the blanket and the four coming home
  if(t>18.4&&t<29.6){const dip=SPIT.reduce((m,q)=>max(m,E(q+.85,q+.98,t)*(1-E(q+.98,q+1.3,t))),0);const Y=-RH-46,P=[366,Y,384,Y+13+14*dip,400,Y+17+26*dip,416,Y+13+14*dip,434,Y];curve(P,K,20);curve(P,'#ff7a9a',13);curve(P.map((v,i)=>i%2?v-3:v),'#ffffffaa',3)}
  TAKE8.forEach((q,i)=>{if(t<SPIT[i]||t>=SPIT[i]+.95)return;const [a,b,u]=spitP(i,t);push(a,b-20,u*TAU*1.5);ARMK='·x';crewBall(q,{x:0,y:22,k:'act',act:'cheer',mood:1,d:1,t0:undefined},{r:23});ARMK='';pop();for(let j=0;j<5;j++)dot(a+16*sin(j*3)+14*j,b-20+12*cos(j*5),7-j,'#e8f4a0',K,1.6)})
  splash(36.9,-760,WL,4);if(t>36.9&&t<41)for(let i=0;i<9;i++){const e=(t*.7+i/9)%1;puff(-760-60*(t-37)+90*(rand(i)-.5),WL-60-300*e,60+130*e,i,.6*(1-e))}
  if(t>5.6&&t<11){skiff(t<7.3?arrive(t,5.6,7.2,-900,-380):-380-700*E(8,11,t)**1.5,WL,{crew:t<7.3?[['br',-40,'cheer',3,1],['vn',30,'pot',3,1]]:[]})}},
 over(t){const n=SPIT.filter(q=>t>q+.95).length;plate(t,24.4,30.8,`BACK HOME  ${n} / 4`,960,960,n===4?['#35a86a','#17603f']:undefined)},
 sfx:[[.6,'n_heart'],[2,'n_heart'],[4,'zip'],[8.4,'engine'],[9.7,'thud'],[13,'chop'],[13.8,'chop'],[15,'chop'],[17.2,'thud'],[19.6,'rocket'],[20.8,'chop2'],[21.2,'steam'],[22.4,'steam'],...SPIT.map(q=>[q,'pfft']),...SPIT.map(q=>[q+.95,'bell']),[28.6,'win'],[31.4,'roar'],[32.6,'fire'],[34.4,'fire'],[36.9,'mega'],[37.2,'steam'],[43.6,'thunder']]})
// ---------- 10 ----------
const SIGN10=t=>[keyed([[0,1010],[8.4,1010],[11.4,720],[14.4,560],[20,560],[22,900],[40,1500]],t,1),0]
const LIFT10=[['au',15.4],['id',17.2]],liftP=(i,t)=>{const u=E(LIFT10[i][1],LIFT10[i][1]+1.7,t);return[mix(556,468,u),mix(WR-52,-RH-34,u),u]}
LV.push({num:'10',title:'THE ROAD IS GONE',L:10,dur:40,pal:'gale',news:['au','id'],join:{au:17.1,id:18.9},guns:guns(10).map(g=>g.y<-3*RH&&g.x>-200?{...g,from:21.8}:g),busy:['lowL','pumpS','shedB','shedW','prep','stove','upL'],
 cam:[[0,300,-120,.92],[3,640,-40,.98],[8.6,780,20,1.0],[12.6,640,-20,1.0],[15.4,500,-30,1.25],[19.4,440,-90,1.2],[21.2,-10,-170,1.0],[24,40,10,1.35],[31,60,0,1.3],[33.4,120,-130,.85],[40,200,-120,.8]],
 build:{loft:20.4},gust:t=>E(1,7,t)*(1-.3*E(34,40,t)),wr:t=>keyed([[0,196],[4.6,190],[8,168],[14,118],[40,100]],t,1),road:t=>.98*E(7.4,14.4,t)*sat(1),inw:t=>keyed([[0,999],[12,150],[21,127],[40,112]],t,1),
 lampsP:t=>[t<12.4?1:2,1],
 crew:team({kr:[[-3,'low',100,'scope',1,0,0,1],[6,'low',70,'point',1,0,0,1],[10.6,'shed',150,0,1],[12,'up',110,0,1,0,0,1],[15,'up',126,'pull',2,0,0,1],[19.6,'up',90,'cheer',3]],us:[[-3,'shed',100,'log'],[9.6,'shed',60,'crate',1],[11.8,'up',74,0,1,0,0,1],[15,'up',90,'pull',2,0,0,1],[19.6,'up',50,'cheer',3]],pl:[[-3,'up',30,'scope'],[15,'up',54,'pull',2,0,0,1],[19.6,'med',150,0,3]],br:[[-3,'med',100,0],[14.8,'up',18,'pull',2,0,0,1],[19.7,'med',90,'cheer',3]],
   au:[[17.1,'up',126,'cheer',3,0,1,-1],[19.6,'up',110,0,3],[23,'loft',40,'bucket',3]],id:[[18.9,'up',126,'cheer',3,0,1,-1],[20,'up',126,0,3],[23.4,'grow']],
   jp:[[-3,'stove'],[22,'kit',90,'crate',1],[26,'walk',200,'crate'],[30,'kit',96,'pot',1],[34,'walk',220,'pot',3]],ph:[[-3,'pumpS'],[22.4,'kit',50,'bucket',1],[25,'walk',150,'bucket'],[29,'kit',50,'bucket',1],[33,'walk',120,'tray']],mx:[[-3,'kit',140,'tray'],[21.6,'kit',130,'crate',1],[24.6,'hut',120,'crate'],[28,'kit',140,'crate',1],[31.4,'hut',100,'crate']],
   it:[[-3,'kit',40,'crate'],[22,'store',60,'crate',1],[24.4,'hut',40,'crate'],[28,'store',50,'crate',1],[32,'hut',60,'crate']],in:[[-3,'hut',60,'crate'],[22,'kit',160,'plank',1],[27,'mach',60,'plank'],[31,'kit',170,'log',1],[35,'mach',80,'log']],fr:[[-3,'kit',170,'tray'],[21.4,'walk',60,'tray',1]]}),
 hide:(n,t)=>n==='au'&&t<17.1||n==='id'&&t<18.9,
 horde:[{side:'R',from:-9,to:10,gap:.3,mix:[0,1,2,3],v:110,stay:[560,20],rate:[[3,.8]],kill:3,killTo:8},{side:'L',from:-6,to:37,gap:.55,mix:[0,1,2,4],rate:[[3,1],[21,1.8]],kill:3},{side:'R',from:19,to:38,gap:.7,mix:[0,1,4],src:1500,v:150,rate:[[24,1.4]],kill:24},{side:'U',from:18,to:36,gap:.7,mix:[6],rate:[[21,1.2]],kill:21}],
 sweeps:[[7.6,300,60,900,'wash',330],[9.4,300,60,900,'wash',330],[11.4,300,60,1000,'wash',330]],
 show:[[22.2,'ROOF GARDEN','high, dry and tasty',[-206,-430,160,170]]],warn:[[7.6,'THE ROAD IS BREAKING!',0,300],[23.8,'CARRY EVERYTHING UP!',0,300]],
 lines:[[2.9,'kr','The creek is not a creek.',1.8],[5.4,'us','It wants to be a river.',1.8],[10.2,'kr','There goes the bus stop.',1.8],[13,'au','AHOY! We ARE the road!',1.9],[15.6,'pl','Grab the rope!',1.5],[19.4,'id','We kept the sign.',1.8],[21.4,'fr','My kitchen has a puddle.',1.8],[25.8,'jp','Stove first. Then me.',1.8],[29.2,'it','Beds are on the second floor!',1.8],[32.6,'ph','It is still coming up.',1.9],[36.6,'eg','No more road. Only us.',2.2]],
 shake:[[7.6,16],[9,12],[10.4,14],[12,12],[21.7,14],[30,7]],flashes:[3.6,19.2],
 afloat(t){const [x]=SIGN10(t);if(t>9.3&&t<30){push(x,WR+4+7*sin(t*2.2),.1*sin(t*1.9));box(-86,-14,172,40,'#c99a5e',K,5,5);label('OLD ROAD',0,8,30,'#3a1f14',null,0,'center',F1);LIFT10.forEach(([n,q],i)=>{if(t<q)ballAt(n,-34+i*66,-14,'wave',i?3:1,-1,{r:25})});pop()}
  for(let i=0;i<7;i++){const q=t-9-i*.8;if(q<0||q>9)continue;push(760+i*50+110*q,WR+6+5*sin(t*2+i),.3*sin(t*1.6+i));i%3===0?barrel(0,14,1.1):i%3===1?crate(0,16,40):box(-34,-6,68,12,'#c99a5e',K,4,3);pop()}},
 mid(t){LIFT10.forEach(([n,q],i)=>{if(t<q-.5||t>q+1.7)return;const [x,y]=liftP(i,t),P=S.spot('kr');ropeTo(P.x+26,P.y-24,x,y-34,t<q?-30*(1-(t-q+.5)*2):0,6);if(t>=q){push(x,y,.25*sin(t*6));ballAt(n,0,26,'hold',1,-1,{r:24});pop()}});splash(9,640,ROADY,2.4);splash(10.4,800,ROADY,2.4);splash(12,980,ROADY,2.4);dust(21.7,-130,-2*RH-10,1,9)},
 behind(t){if(t>5&&t<14.6)roller(7.3,13.4,500,1100,ROADY+10,74,330)},
 sfx:[[.5,'rain'],[3.6,'thunder'],[7.6,'mega'],[9,'splash'],[10.4,'crash'],[12,'splash'],[13,'horn'],[15.6,'winch'],[17.2,'winch'],[19.2,'thunder'],[20.4,'engine'],[21.7,'thud'],[28,'drip'],[31,'drip']]})
// ---------- 11 ----------
const F11=t=>keyed([[0,.34],[8.4,.4],[13,.66],[18.6,.93],[19.6,.5],[24,.42],[40,.42]],t,1)
const PH11=t=>[-118+4*sin(t*2.3),max(20,RH-F11(t)*RH-2)+3*sin(t*4)]
LV.push({num:'11',title:'ONE ROOM UNDER',L:11,dur:40,pal:'volt',news:['ca','sa'],join:{ca:6.6,sa:6.8},guns:guns(11).map(g=>g.k==='zap'?{...g,from:24}:g.y<-3*RH&&g.x>100?{...g,from:8.2}:g),busy:['lowL','pumpS','shedB','shedW','prep','stove'],
 cam:[[0,60,-120,1.0],[3.2,-40,60,1.45],[6.2,60,-180,.95],[9,-80,66,2.0],[14,-92,66,2.2],[18,-96,68,2.3],[20.4,-60,0,1.5],[23.4,140,-260,1.0],[25.2,120,-160,.72],[31,100,-160,.72],[34,120,-160,.78],[37,-300,-120,.95],[40,-420,-120,1.1]],
 build:{coil:6.6},gust:t=>.7,doors:t=>({storekit:t<19.2?E(3.5,3.8,t):1-E(19.2,19.35,t)}),flood:t=>({store:F11(t)}),lampsP:t=>[2,1],
 pulse:t=>[25.2,33.2].reduce((m,p)=>max(m,E(p-1.5,p-.1,t)*(1-E(p,p+.6,t))),0),alarm:t=>E(8.4,8.8,t)*(1-E(19.6,20.4,t)),
 crew:team({ph:[[-3,'store',60,'bucket',1,0,0,1],[3.8,'store',84,'push',1,0,0,1],[14.8,'store',52,'brace',1,0,0,1],[19.35,'kit',26,'cheer',1,0,0,1],[20.6,'walk',90,0,3],[24,'walk',60,'cheer',3]],de:[[-3,'kit',96,'crate'],[5,'kit',26,'hammer',1,0,0,-1],[8.6,'kit',26,'wrench',1,0,0,-1],[16.4,'kit',44,'pull',2,0,0,-1],[19.3,'kit',66,0,3,0,0,-1],[21.4,'mach',110,'wrench']],pl:[[-3,'hut',60,'crate'],[9.2,'kit',62,'saw',1,0,0,-1],[16.5,'kit',80,'pull',2,0,0,-1],[19.4,'kit',104,'cheer',3,0,0,-1],[21.8,'hut',120,0,0]],br:[[-3,'hut',110,0],[10,'kit',100,'bucket',1,0,0,-1],[16.6,'kit',116,'pull',2,0,0,-1],[19.5,'kit',140,'cheer',3,0,0,-1],[22,'hut',60,'crate']],
   ca:[[6.5,'coil',50,'wave',3,0,1,-1],[9,'coilL'],[26,'coil',50,'cheer',3],[28,'coilL']],sa:[[6.5,'coil',120,'cheer',3,0,1,-1],[9.4,'coilR'],[26,'coil',130,'cheer',3],[28.4,'coilR']],se:[[-3,'med',150,0],[20.4,'walk',130,'tray',1]]}),
 hide:(n,t)=>(n==='ca'||n==='sa')&&t<6.5||n==='ph'&&t>8.4&&t<19.4,spots:{ph:t=>t>8.4&&t<19.4?PH11(t):null},
 fit(t){if(t>8.4&&t<19.4){const [x,y]=PH11(t),S_=VAL[pal],Y=RH-F11(t)*RH;push(x,y,.12*sin(t*4));ballAt('ph',0,20,t<14?'scared':'hold',1,1,{r:21,t0:t<14?undefined:14,prev:t<14?undefined:{k:'act',act:'scared',d:1}});pop();curve([x-32,Y+4,x-12,Y+1+3*sin(t*6),x+12,Y+4,x+32,Y+1],S_.w[0],6);poly([x-34,Y+5,x+34,Y+5,x+28,Y+28,x-28,Y+28],S_.w[1]+'77')}},
 horde:[{side:'R',from:-9,to:36,gap:.34,mix:[0,1,2,4],src:1500,v:190,rate:[[3,.9]],kill:3},{side:'L',from:-9,to:36,gap:.32,mix:[0,1,2,4],v:170,rate:[[3,.9]],kill:3},{side:'U',from:6,to:22,gap:.6,mix:[6],rate:[[9,1]],kill:9}],
 sweeps:[[25.2,60,0,1700,'zap',2600],[33.2,60,0,1700,'zap',2600]],
 show:[[9.6,'STORM COIL','bring your own lightning',[96,-430,220,180]]],warn:[[8.6,'PHILIPPINES IS LOCKED IN!',0,300],[24.2,'EVERYBODY OUT OF THE WATER!',1,300]],
 lines:[[2.9,'ph','I will just get one barrel.',1.9],[5.6,'de','Hey! The door is stuck!',1.8],[7.4,'ca','Sorry we are late, eh!',1.6],[11,'ph','It is up to my eyes!',1.8],[13.4,'pl','Hold your breath!',1.5],[16.8,'de','One... two... PULL!',1.8],[20.6,'ph','I saved the barrel.',1.8],[22.8,'sa','Now watch the lake.',1.6],[28,'sa','That is a full charge.',1.9],[30,'eg','Do it again!',1.6],[35,'ca','Quiet now. Too quiet.',1.7],[37.6,'gb','Did the lake just burp?',2]],
 shake:[[3.7,12],[7.9,12],[19.3,18],[25.2,24],[33.2,24]],flashes:[1.6,14.6,25.2,25.5,33.2],
 inside(t){leak(-186,40,.3,E(3.6,4,t)*(1-E(20,21,t)));if(t>19.25&&t<20.6)for(let i=0;i<14;i++){const e=((t-19.25)*2+i/14)%1;dot(-82+190*e,RH-60+50*e*e+20*sin(i*3),10-6*e,VAL[pal].w[0],K,2)}},
 mid(t){for(const p of [25.2,33.2]){const q=t-p;if(q>-.06&&q<.5){lightning(700*(p>30?-1:1),-1300,p>30?190:241,-3*RH-110,'#e0c0ff',4,floor(F/3),5);for(const [a,b,y] of [[-300,-1500,WL],[500,1700,WR]])for(let i=0;i<4;i++)lightning(mix(a,b,i/4),y,mix(a,b,(i+1)/4),y,'#c9a0ff',2.4,floor(F/3)+i,3)}if(q>0&&q<1.2){for(const [x,y] of [[-900,WL],[1000,WR]])lite(x,y+60,900,'#b88aff',.8*(1-q/1.2),160)}}
  if(t>36.6)for(let j=0;j<3;j++){const q=t-36.8-j*.5;if(q>0&&q<2.2){push(-640,WL+4);alpha(1-q/2.2);dot(0,0,40+190*q,null,'#ffffff',6,8+30*q);pop()}}if(t>37&&t<39.4)bubbles(-640,WL+20,9,{h:90,w:90,r:15,sp:.8});dust(7.9,205,-2*RH-10,1.3,10)},
 sfx:[[.4,'rain'],[1.6,'thunder'],[3.7,'n_door'],[6.6,'engine'],[7.9,'thud'],[9.4,'hammer'],[10.6,'hammer'],[11.8,'hammer'],[13,'saw'],[14.6,'thunder'],[16.8,'creak'],[19.3,'crash'],[19.5,'splash'],[24,'charge'],[25.2,'mega'],[25.3,'zap'],[32,'charge'],[33.2,'mega'],[33.3,'zap'],[37,'roar2']]})
// ---------- 12 ----------
const HOP=[[4.6,-1300,-640],[25.6,-640,-560]],frogAt=t=>{const wl=WLat(LV[12],t)-64;if(t<4.6)return[-1300,wl+400,0,0];if(t<5.7){const u=(t-4.6)/1.1;return[mix(-1300,-640,u),wl-620*u*(1-u)*1.4,mix(-.5,.4,u),0]}
 if(t<35.4)return[-640,wl+6*sin(t*2.2)+30*exp(-3*(t-5.7))*sin((t-5.7)*12),0,0];const q=t-35.4;if(t<38.2)return[-640+120*q,wl-90*q-16*q*q,.12*sin(t*2),0];const a=t-38.2,b=-640+336,h=wl-378;const r=a*7;const e=sat(a/3.2),k=1-e;return[mix(b,1040,e*e)+330*sin(r*.9)*k,mix(h,-330,e*e)-170*sin(r*1.3)*k-230*sin(e*PI),r*1.7,1]}
const CROAK=[15.6,20.4,25.2],croak=t=>CROAK.reduce((m,q)=>max(m,E(q-1.3,q-.1,t)*(1-E(q,q+.5,t))),0),TONG=[[7.4,60,-4*RH-90,.9],[10.4,-120,-2*RH-100,2.6]]
LV.push({num:'12',title:'OLD CROAKER',L:12,dur:48,pal:'swamp',news:['ng','za'],join:{ng:3.4,za:3.6},guns:guns(12),busy:['lowL','pumpS','shedB','shedW','prep','stove'],
 boss:{name:'OLD CROAKER',hp:[[4.4,1],[12,.92],[28,.75],[31,.62],[38.2,.4],[41.4,0]]},
 cam:[[0,60,-240,.95],[3.4,0,-330,1.05],[5.6,-420,-240,.92],[7.6,-240,-330,.9],[10.2,-300,-280,1.0],[13.4,-260,-280,1.0],[15.4,-420,-240,.95],[21,-320,-220,1.0],[25,-400,-240,.95],[28.4,-260,-280,.95],[31.6,-480,-240,1.0],[35.6,-420,-360,.9],[38.4,-160,-470,.74],[41.6,60,-300,.75],[44,-250,-250,1.35],[48,-250,-250,1.5]],
 build:{top:3},wl:t=>keyed([[0,-205],[30,-236],[40,-252],[48,-268]],t,1),lampsP:t=>[t<43?2:1,1],
 ups:t=>({beam:t<3.4?0:t<7.85?E(3.6,4,t):t>31?E(31,31.6,t):0,beamD:-1,beamA:.25+.1*sin(t)}),
 crew:team({ng:[[3.3,'top',40,'cheer',3,0,1,1],[5,'topV'],[8.2,'top',60,'scared',1,0,0,-1],[13.4,'topV']],za:[[3.3,'top',110,'wave',3,0,1,-1],[5.4,'topL'],[8.2,'top',100,'scared',1,0,0,-1],[22,'coil',30,'point',2,0,0,-1],[27.4,175,-3*RH-18,'hold2',2,0,0,-1],[33,'coil',60,'cheer',3]],
   fr:[[-3,'loft',30,'bucket',0,0,0,-1],[10.75,'loft',14,'scared',1,0,0,-1],[13.1,'loft',44,0,1,0,0,1]],id:[[-3,'grow'],[10.9,'loft',50,'pull',2,0,0,-1],[13.4,'loft',100,'cheer',3]],au:[[-3,'loft',96,'bucket'],[11,'loft',86,'pull',2,0,0,-1],[13.4,'loft',70,'cheer',3]],
   pl:[[-3,'walk',60,'plank'],[16.4,'walk',26,'patch',1,0,0,-1],[27,'walk',40,'hammer',0,0,0,-1],[31.6,'walk',60,'cheer',3],[43,'walk',22,'patch',1,0,0,-1]],eg:[[-3,'walk',110,0],[16.8,'gate',30,'patch',1,0,0,-1],[31,'gate',40,'cheer',3],[42.4,'gate',26,'patch',1,0,0,-1]],de:[[-3,'mach',110,'wrench'],[17,'gate',70,'plank',1,0,0,-1],[31,'gate',80,0,3],[42,'gate',66,'plank',1,0,0,-1]]}),
 hide:(n,t)=>(n==='ng'||n==='za')&&t<3.3,rock:t=>({wall:[[-262,-150,.34,1,2],[-256,-20,.3,1,5],[-262,60,.34,1,8]].slice(0,CROAK.filter(q=>t>q).length).concat(t>25.2?[[-250,-230,.42,1,3]]:[])}),
 alarm:t=>CROAK.reduce((m,q)=>max(m,E(q,q+.2,t)*(1-E(q+1.8,q+2.4,t))),0)+E(43,43.6,t),
 horde:[{side:'L',from:7,to:34,gap:.5,mix:[0,1,4,2],v:160,rate:[[9,1.4],[36,2]],kill:9},{side:'R',from:-9,to:40,gap:.6,mix:[0,1,4],src:1500,v:160,rate:[[3,1.2]],kill:3}],
 bossShots:[[13.8,28,.5,['flak','harp']],[38.6,41.2,.3,['flak']]],aim:t=>{const f=frogAt(t);return[f[0]+40,f[1]-20,130]},
 sweeps:CROAK.map(q=>[q,-640,-200,330,'knock',700]),
 show:[[4.2,'LIGHTHOUSE','now they can all see us',[-76,-560,196,170]]],warn:[[7.9,'IT ATE THE LIGHT!',0,300],[15.7,'THE WALL IS CRACKING!',0,300]],
 lines:[[2.6,'ng','A light for the valley!',1.7],[6,'za','Big frog. BIG frog!',1.6],[9,'ng','Give that back!',1.5],[11,'fr','NOT ME! NOT ME!',1.7],[13.6,'id','Got you. Yuck.',1.6],[17.6,'de','Each croak, one crack!',1.9],[21.6,'za','Then we plug the croak.',1.9],[26.6,'za','Biggest barrel we have.',1.8],[31.8,'eg','It can not breathe out...',1.9],[36,'gb','Is it supposed to float?',1.9],[41.8,'ng','Our light is back.',1.6],[44.2,'eg','The water is at the door.',2.4]],
 shake:[[3.9,12],[5.7,20],[7.8,8],[10.6,12],...CROAK.map(q=>[q,26]),[29.6,12],[38.2,20],[41.4,18],[43,8]],
 afloat(t){if(t>4.6&&t<38.2){const [x,y,a]=frogAt(t),cr=croak(t),plug=E(29.6,29.8,t),fat=E(30.2,35,t);const tg=TONG.find(q=>t>q[0]-.05&&t<q[0]+q[3]+.35);let tongue=null,tk=1;if(tg&&t<14){const k=E(tg[0],tg[0]+.28,t)*(1-E(tg[0]+tg[3]-.3,tg[0]+tg[3]+.3,t)),sx=236,sy=-24,hold=tg[3]>2?6*sin(t*26):0;tongue=[mix(sx,tg[1]-x+hold,k),mix(sy,tg[2]-y,k)];tk=k}
   const jump=t<5.7;croaker(x,y,{a,sq:jump?-.6:.3*exp(-4*(t-5.7))+.25*fat*0,th:max(cr,fat,.12+.06*sin(t*3)),mouth:tongue?.5+.3*tk:t>CROAK[0]-1&&CROAK.some(q=>t>q-.05&&t<q+.6)?1:plug?.45:.02,tongue,tk,ha:-.12*cr,...(()=>{const J=1-E(5.5,6.2,t),U=E(35.2,36,t),B=(a,b,q)=>go2(a,b,q);return{legB:B(B([[-218,150],[92,150]],[[-262,176],[-60,168]],J),[[-190+20*sin(t*9),180],[60+20*sin(t*9+1),180]],U),arms:B(B([[132,150],[188,148]],[[196,84],[216,60]],J),[[180+16*sin(t*11),120],[210+16*sin(t*11+2),110]],U)}})()})
   if(plug){push(x,y,a);push(246,6,.3);barrel(0,20,1.5);pop();pop()}
   if(t>7.8&&t<8.4){const u=(t-7.8)/.6;const X=mix(60,x+236,u),Y=mix(-4*RH-90,y-24,u);dot(X,Y,26,'#fff3b0',K,5);lite(X,Y,150,'#ffe27a',.9)}}},
 mid(t){splash(4.7,-1300,WL,3);splash(5.72,-640,WL,4.4);for(const q of CROAK){const u=t-q;if(u>0&&u<1.3)for(let i=0;i<4;i++){const r=(u-i*.09)*820;if(r>40){push();alpha((1-u/1.3)*.9);c.beginPath();c.arc(-470,WL-90,r,-.7,.7);paint(null,K,15);c.beginPath();c.arc(-470,WL-90,r,-.7,.7);paint(null,'#f4ff9a',9);pop()}}chips(q+.35,-270,-60,14,['#a4bccc','#6f8aa6'],{v:340})}
  if(t>28.6&&t<29.65){const u=(t-28.6)/1.02,f=frogAt(t),X=mix(150,f[0]+246,u),Y=mix(-3*RH-90,f[1]+6,u)-560*u*(1-u);push(X,Y,u*11);c.translate(0,24);barrel(0,0,1.6,'#c9582e');pop()}
  if(t>=38.2&&t<41.5){const [x,y,a]=frogAt(t),k=E(38.2,41.4,t);push(x,y,a,1-.55*k);croaker(0,0,{th:.9*(1-k),mouth:.9,legB:[[-190+30*sin(t*19),180],[60,180]],arms:[[180,120+20*sin(t*21)],[210,110]]});pop();for(let i=1;i<9;i++){const [u,v]=frogAt(max(38.2,t-i*.05));puff(u,v,60+9*i,i,.45*(1-i/9))}
   if(t<39)sparkle(-304,-640,t-38.2,18,'#fff',2)}
  if(t>=41.4&&t<43.4){const q=t-41.4;blast(1040,-330,q,120,3);for(let i=0;i<3;i++)star(1040+90*cos(t*3+i*2.1),-330+40*sin(t*3+i*2.1),16*(1-q/2),t)}
  if(t>43)for(let i=0;i<4;i++){const e=(t*.8+i/4)%1;dot(-214+30*e,-2*RH+20+160*e*e+i*9,7-4*e,VAL[pal].w[0],K,2)}},
 inside(t){const n=CROAK.filter(q=>t>q).length;for(let i=0;i<n;i++)leak(-186,[-90,-60,-190][i],.2,t>31&&t<42?.35:.9)},
 sfx:[[3,'engine'],[3.9,'thud'],[4.1,'bell'],[4.6,'splash'],[5.7,'mega'],[7.4,'whoosh'],[7.8,'chop2'],[8,'poweroff'],[10.4,'whoosh'],[10.6,'chop2'],[13,'n_snap'],...CROAK.map(q=>[q-1.2,'charge']),...CROAK.map(q=>[q,'roar']),...CROAK.map(q=>[q+.3,'crash']),[28.6,'rocket'],[29.6,'chop'],[31.4,'poweron'],[32,'creak'],[34,'creak'],[38.2,'zip'],[39,'zip'],[40,'zip'],[41.4,'mega'],[43.4,'creak'],[46,'creak']]})
// ---------- 13 ----------
const BELOW=['hut','mach','gate','kit','shed','store','low','gateW','hutB','turb','turb2','stove','prep','pumpS','shedB','shedW','lowL','upL','hatch']
const FLOW=37.8,GF=t=>keyed([[0,.12],[21.6,.18],[22.6,.32],[23.4,.36],[29,.52],[33.6,.72],[37.8,.86],[39.4,1]],t,1),HF=t=>keyed([[0,0],[23,.03],[29,.1],[34,.19],[37.8,.5],[40.6,1]],t,1)
const TH13=t=>{const q=t-33.5;if(q>0){const u=sat(q/.4);return[mix(-128,-62,u),mix(-GF(33.5)*RH-4,-RH-30,u*u)]}return[-128+3*sin(t*3),-GF(t)*RH-4+4*sin(t*4)]}
LV.push({num:'13',title:'TWO LAMPS',L:13,dur:51,pal:'brim',news:['co','ar'],join:{co:5.8,ar:6},guns:guns(13).map(g=>({...g,to:g.x<-150?99:99})),busy:BELOW,
 cam:[[0,-200,-260,1.15],[3.4,-360,-300,1.05],[6.4,-120,-260,1.0],[10.4,40,-180,.95],[17.6,20,-150,1.05],[21.4,-80,-80,1.5],[24.6,-60,-70,2.3],[29.6,-56,-66,2.6],[33.4,-50,-80,2.3],[35.2,120,-130,1.15],[37.2,440,-60,1.2],[38.6,360,-60,.82],[43,300,-60,.76],[46.4,40,-60,1.1],[51,20,-20,1.35]],
 gust:t=>.5*(1-E(43,47,t)),wl:t=>keyed([[0,-268],[22,-318],[FLOW,-330],[45,-114],[60,-112]],t,1),wr:t=>keyed([[0,56],[24,46],[FLOW,40],[45,-108],[60,-112]],t,1),inw:t=>keyed([[0,44],[24,20],[FLOW,0],[41,-140]],t,1),road:t=>1,wheel:t=>t<22?1:max(0,1-(t-22)/2),
 flood:t=>({gate:GF(t),hut:HF(t),mach:.9*HF(t)+.1*E(40,42,t)}),power:(k,t)=>['kit','store','shed'].includes(k)?.12:k==='gate'?(t<22?1:t<24?(sin(t*37)>0?.8:.3):t<FLOW?.86:.05):k==='mach'?(t<22.4?1:t<39?.5:.02):k==='hut'?(t<40.4?1:t<41?(sin(t*41)>0?1:.1):.02):t>22&&t<23.4?(sin(t*33)>0?1:.4):1,
 lampsP:t=>[t<35.9?1:t<48?2:0,t<36.7?1:2],alarm:t=>E(22,22.3,t)*(1-E(35,36,t)),
 rock:t=>({wall:[[-262,-150,.34,1,2],[-256,-20,.3,1,5],[-262,60,.34,1,8],[-250,-230,.42,1,3],...(t>22?[[-250,-90,.5,1,6]]:[])]}),
 crew:team({th:[[-3,'gate',44,'wrench',1],[20,'gate',44,'pull',1,0,0,1],[22.3,'gate',58,'lie',1,0,0,1],[25,'gate',62,'scared',1,0,0,1],[28.2,'gate',62,'hold2',1,0,0,1],[33.5,'gate',88,0,1,0,0,1],[34,'walk',66,'cheer',1]],
   eg:[[-3,'hut',60,0,1],[11,'walk',90,'crate',1],[16,'walk',150,0,1],[21.4,'walk',150,'scared',1],[25,'hut',44,0,1,0,0,-1],[27.4,'hut',44,'pull',2,0,0,-1],[33.8,'hut',50,'cheer',3,0,0,-1],[34.3,'walk',110,0,3],[45.6,'walk',40,0,1,0,0,1]],
   de:[[-3,'mach',110,'crate',1],[11.6,'walk',200,'crate',1],[25.5,'hut',80,0,1,0,0,-1],[27.5,'hut',80,'pull',2,0,0,-1],[33.9,'walk',150,'cheer',3]],br:[[-3,'mach',150,'log',1],[12.4,'walk',240,'log',1],[26,'hut',116,0,1,0,0,-1],[27.6,'hut',116,'pull',2,0,0,-1],[33.7,'walk',190,'cheer',3]],us:[[-3,'hut',120,'crate',1],[10.4,'med',60,'crate',1],[26.4,'hut',152,0,1,0,0,-1],[27.7,'hut',152,'pull',2,0,0,-1],[33.5,'walk',230,'cheer',3]],
   in:[[-3,'hut',30,'plank',1],[10,'walk',120,'plank',1]],jp:[[-3,'mach',60,'pot',1],[13,'med',100,'pot',1]],fr:[[-3,'hut',150,'tray',1],[12,'med',150,'tray',1]],kr:[[-3,'up',30,'scope',1,0,0,1],[35.4,'upL'],[40,'up',96,0,0,0,0,1]],gb:[[-3,'up',70,'tea',0,0,0,-1],[36.4,'up',60,'cheer',3]],
   co:[[5.7,-460,-290,0,3,0,1],[5.8,'loft',30,'wave',3],[8,'radio',60,'point',2]],ar:[[5.7,-390,-290,0,3,0,1],[5.82,'loft',90,'cheer',3],[8.2,'radio',110,0,2]],ph:[[-3,'radio',150,0,1]],pl:[[-3,'walk',30,'patch',1,0,0,-1],[21.8,'walk',60,'scared',1,0,0,-1],[27,'walk',60,'point',1,0,0,1]]}),
 hide:(n,t)=>(n==='co'||n==='ar')&&t<5.7||n==='th'&&t>22.4&&t<33.9,spots:{th:t=>t>22.4&&t<33.9?[...TH13(t)]:null},
 fit(t){if(t>22.4&&t<33.9){const [x,y]=TH13(t),q=t-33.5;if(q<0){curve([x-6,y+8,-140,y+40,-112,-26],K,8);curve([x-6,y+8,-140,y+40,-112,-26],'#ffe0a0',4);flagOf('th',-126,-44,34,{pole:0})}push(x,y,.14*sin(t*5)+(q>0?q*9:0));ballAt('th',0,20,q>0?'cheer':'hold',1,1,{r:21});pop();if(q<0){const Y=-GF(t)*RH,S_=VAL[pal];curve([x-34,Y+5,x-12,Y+1+3*sin(t*6),x+12,Y+4,x+34,Y+1],S_.w[0],6);poly([x-36,Y+6,x+36,Y+6,x+30,Y+30,x-30,Y+30],S_.w[1]+'77')}}},
 horde:[{side:'L',from:-9,to:34,gap:.6,mix:[0,1,4],v:150,rate:[[4,1.3]],kill:4,killTo:36},{side:'R',from:-9,to:32,gap:.6,mix:[0,1,2],src:1500,v:150,rate:[[4,1.3]],kill:4,killTo:36}],
 sweeps:[[FLOW+.4,320,100,1700,'boom',900],[FLOW+.6,-300,-200,1500,'knock',900]],ups:t=>({gate:E(FLOW-.4,FLOW,t)}),
 warn:[[22.2,'THE WALL IS BREAKING!',0,300],[36.7,'BOTH LAMPS ARE GREEN!',1,300]],
 lines:[[2.8,'eg','The lake wants to come in.',1.9],[5.9,'co','Then let it. Slowly.',1.8],[8,'ar','Open the old channel.',1.8],[10,'co','The wall stays. The low level goes.',2.2],[13,'eg','But that is my hut.',2],[15.6,'us','Everybody up! Count them!',1.9],[19.6,'th','I just need one more turn...',1.9],[24.2,'pl','The low lamp is still RED!',1.9],[26.4,'th','My flag is stuck!',1.5],[28.4,'us','Hold on! We have you!',2],[31,'us','PULL!',1.2],[34.6,'th','I am up! I am UP!',1.4],[36.1,'eg','Biggest fish I ever caught.',1.6],[42.6,'in','The high pier! It is a PIER!',2.1],[46.4,'eg','Goodbye, little hut.',2.4],[49,'gb','Twenty-five. All dry.',1.7]],
 shake:[[22,26],[23,14],[33.5,16],[FLOW,22],[38.6,20],[39.6,16],[41,12]],flashes:[21.9],
 afloat(t){if(t<8){const x=t<5.7?arrive(t,.4,5.4,-1500,-420):-420-900*E(6.4,9,t);skiff(x,WL,{crew:t<5.7?[['co',-40,'point',3,1],['ar',30,'wave',3,1]]:[],lamp:1,v:1,co:['#7ae0c0','#2a9a8a','#1a4a5a']})}},
 inside(t){leak(-186,-90,.2,E(21.8,22,t)*(1-E(39,40,t))*2);leak(-186,-60,.2,E(22,22.3,t)*(1-E(39,40,t))*1.7);
  if(t>22.1){const k=E(22.1,22.5,t),q=t-33.5,x=-134,y=-34;if(q<1.6){push(x+(q>0?-60*q:0),mix(-150,y,k)+(q>0?90*q*q:0),.42+(q>0?q*1.5:0));box(-58,-13,116,24,vert(-13,24,'#c98a4e','#7a4a28'),K,4.4,4);for(const u of [-44,44])dot(u,-1,4,'#cfd8ea',K,1.6);pop()}}
  if(t>27.3&&t<33.6){const P=S.spot('eg');const x=P.x-24,y=P.y-26;line(P.x-4,y+8,x-30,y-34,K,7);line(P.x-4,y+8,x-30,y-34,'#c98a4e',3.4);const u=E(27.4,27.9,t);const H=TH13(t);ropeTo(x-30,y-34,mix(x-30,H[0]+16,u),mix(y-34,H[1]-10,u),6*sin(t*20),4)}},
 mid(t){flush(FLOW,43,330,204,{to:820,k:2.3,arc:1,end:1090,h:170,v:640});if(t>FLOW&&t<44){for(let i=0;i<4;i++)splash(FLOW+.6+i*1.3,560+i*140,WR,2.6)}
  if(t>FLOW+.2&&t<46){const S1_=VAL[pal];for(let i=0;i<8;i++){const e=(t*.8+i/8)%1;curve([-1300+950*e,WL+30+i*12,-1230+950*e,WL+24+i*12,-1160+950*e,WL+32+i*12],'#ffffff99',5)}}
  if(t>39&&t<50)bubbles(60,40,8,{h:150,w:260,r:9,sp:.5});if(t>=33.5&&t<34.4)splash(33.5,-120,-60,1)},
 over(t){const up=t<10?18:t<12?19:t<14?22:t<33.9?24:25,n=t<24.6?up:t<25.2?24:t<33.9?Math.max(20,24-[25,25.5,26,26.4].filter(q=>t>q).length):[33.7,34,34.3,34.9,35.3].filter(q=>t>q).length+20;plate(t,15.4,21.6,`UP TOP  ${up} / 25`,960,960);plate(t,33.9,37.4,`UP TOP  ${min(25,n)} / 25`,960,960,n>=25?['#35a86a','#17603f']:undefined)},
 sfx:[[.6,'creak'],[4,'engine'],[8,'creak'],[14,'drip'],[17,'drip'],[21.9,'mega'],[22.2,'poweroff'],[23,'rain'],[25,'n_heart'],[26.2,'n_heart'],[27.4,'n_heart'],[27.8,'zip'],[28.6,'n_heart'],[29.6,'creak'],[31,'creak'],[32.4,'creak'],[33.5,'n_snap'],[33.7,'splash'],[35.9,'bell'],[36.7,'bell'],[36.9,'win'],[FLOW-.6,'winch'],[FLOW,'mega'],[38.4,'rain'],[39.4,'splash'],[40.4,'poweroff'],[41.4,'splash'],[48,'poweroff']]})
// ---------- 14 ----------
const DIVE={us:t=>[keyed([[7.6,-62],[9.4,-62],[12.6,30],[15.4,150],[17,196],[25.2,196],[27.4,30],[28.8,-62],[30.4,-62]],t,1),keyed([[7.6,-150],[9.4,-62],[12.6,-58],[15.4,-44],[17,-50],[25.2,-50],[27.4,-56],[28.8,-70],[30.4,-160]],t,1)],eg:t=>[keyed([[8.6,-62],[10.4,-62],[12.8,-10],[19.4,0],[21,60],[25.6,50],[27.2,-20],[28.2,-62],[29.8,-62]],t,1),keyed([[8.6,-150],[10.4,-62],[12.8,-46],[19.4,-52],[21,-70],[25.6,-60],[27.2,-60],[28.2,-70],[29.8,-160]],t,1)]}
function cable(t){ // from the coil down to the old machine
  const e=E(6.4,7.6,t);if(t>6){const end=t<17?DIVE.us(max(7.6,t)):[226,-62],P=[150,-3*RH+100,108,-2*RH-20,60,-RH-20,-50,-RH-14];if(t>7.6){P.push(-62,-RH+30);const X=end[0];if(X>-50){P.push(-58,-50,mix(-58,X,.35),-24,mix(-58,X,.75),-26)}P.push(...end)}const Q=t<7.6?P.slice(0,2+2*floor(1+3*e)):P;if(Q.length>=4){curve(Q,K,12);curve(Q,'#ffc93a',6.4)}}}
const plugged=t=>E(18.5,18.6,t)*(1-E(20.1,20.7,t))
LV.push({num:'14',title:'ONE LEVEL LEFT',L:14,dur:43,pal:'still',busy:BELOW,guns:guns(14),
 cam:[[0,60,-200,.9],[3.4,40,-260,.95],[7.4,0,-150,1.35],[10.6,10,-70,1.9],[14,40,-60,2.0],[17.4,170,-60,2.0],[19,90,-60,1.35],[21.4,40,-60,1.7],[25,0,-60,1.5],[29.6,-20,-130,1.2],[32.4,-260,-190,.85],[43,-420,-160,.88]],
 crew:team({us:[[-3,'walk',60,'lantern',0,0,0,-1],[30.4,'walk',40,'scared',1,0,1,1]],eg:[[-3,'walk',100,0,1,0,0,-1],[29.8,'walk',74,0,1,0,1,1],[34,'walk',30,'point',1,0,0,-1]],ca:[[-3,'coilL'],[6,'walk',120,'pull',2,0,0,-1],[17,'walk',130,'hold2',0,0,0,-1],[32,'coilL']],de:[[-3,'coil',110,'wrench'],[6.2,'walk',160,'pull',2,0,0,-1],[17,'walk',166,'hold2',0,0,0,-1]],pl:[[-3,'walk',200,0],[6.4,'walk',200,'pull',2,0,0,-1],[17,'walk',204,'hold2',0,0,0,-1],[33.6,'walk',160,'scared',1,0,0,-1]],
  jp:[[-3,'med',100,'pot',3],[33,'med',90,0,1]],gb:[[-3,'up',70,'tea',3]],kr:[[-3,'up',120,'scope',0,0,0,1],[35,'up',60,'point',1,0,0,-1]]}),
 hide:(n,t)=>n==='us'?t>7.6&&t<30.4:n==='eg'?t>8.6&&t<29.8:0,gust:t=>0,road:()=>1,lampsP:t=>[0,2],
 power:(k,t)=>LOW[k]?.02+.95*plugged(t)*(sin(t*60)>-.6?1:.3):1,dark:t=>.42*E(8,10.6,t)*(1-E(29,31,t))+.18,
 lamps:t=>{const o=subLamps();for(const n of ['us','eg'])if(t>8&&t<30.4){const p=DIVE[n](t);o.push([p[0],p[1]-10,170,1,'#ffe8a0'])}if(plugged(t)>.1)o.push([60,0,520,1]);return o},
 horde:[{side:'R',from:-9,to:22,gap:1,mix:[0,1,4],src:1500,v:110,rate:[[3,1.2]],kill:3,killTo:26},{from:29,to:41,gap:.26,mix:[0,1,2,4],pass:(w,z,t)=>{const x=-1300+z.v*2.2*w;return x<-300?[x,WL+z.h*.42-10,1,w*z.v*2,-1]:[-292,max(-360,WL+z.h*.42-(x+300)*.8),x+300>300?3:2,x,-1]}},{side:'R',from:30,to:41,gap:.5,mix:[0,1,4],src:560,v:-120}].slice(0,2),
 warn:[],
 lines:[[2.8,'jp','Soup is ready. Where is...',1.7],[4.8,'jp','Oh. The spoons are downstairs.',2],[7,'ca','The coil needs the old machine.',2],[11.6,'eg','Everything is where I left it.',2.3],[15.2,'us','Cable is here. Almost...',1.8],[18.9,'us','It still works down here!',1.8],[21.8,'eg','Did the fish just leave?',1.9],[24.4,'us','Up. Up. UP!',1.6],[31.2,'eg','Something is under us.',1.9],[33.6,'kr','Look, zombies!',1.4],[35.2,'gb','They are not attacking.',1.8],[37.2,'gb','They are HIDING.',2],[40,'eg','From what?',2]],
 shake:[[22.6,10],[24,14],[26,10],[32,8],[34.4,10],[37,12],[39.6,16],[41.6,20]],
 spots:Object.fromEntries(['us','eg'].map(n=>[n,t=>t>(n==='us'?7.6:8.6)&&t<(n==='us'?30.4:29.8)?[...DIVE[n](t),44]:null])),
 fit(t){cable(t)
  for(const n of ['us','eg']){const a=n==='us'?7.6:8.6,b=n==='us'?30.4:29.8;if(t<a||t>b)continue;const [x,y]=DIVE[n](t),d=t>25.2?-1:t>19&&n==='eg'?-1:1,SQ=n==='us'?[[-9,'hold2',1],[17,'push',1],[18.6,'cheer',1],[21,'scared',1],[25.2,'scared',-1]]:[[-9,'scared',1],[12.8,'lantern',1],[19,'lantern',-1],[19.4,'scared',-1]],qi=SQ.findLastIndex(q=>t>=q[0]),act=SQ[qi][1];push(x,y+3*sin(t*3+a),(t<17||t>25?.25*d:.05)+.06*sin(t*5));ballAt(n,0,20,act,t>21?1:3,SQ[qi][2],{r:20,...(qi?{t0:SQ[qi][0],prev:{k:'act',act:SQ[qi-1][1],d:SQ[qi-1][2],t0:qi>1?SQ[qi-1][0]:undefined,prev:qi>1?{k:'act',act:SQ[qi-2][1],d:SQ[qi-2][2]}:undefined}}:{})});dot(0,0,27,'#cfefff33',K,3.4);dot(0,0,27,null,'#ffffffcc',1.6);dot(-10,-11,5,'#ffffffcc');box(-8,-33,16,8,'#ffc93a',K,2.4,3);pop();bubbles(x+8,y-26,5,{h:70,w:10,r:4.4,sp:.9})}
  if(plugged(t)>.1){sparkle(226,-62,t-18.5,16,'#ffe27a',1.4)}
  // something very large goes by
  if(t>21.6&&t<26.6){const u=(t-21.6)/5,x=mix(-420,620,u);push();c.beginPath();for(const k of ['hut','mach','gate','kit','store','shed']){const r=RM(k);c.rect(r[1],r[3]-RH,r[2]-r[1],RH)}c.clip();alpha(.8);blob([x-520,10,x-300,-80,x,-96,x+190,-50,x+230,14,x+150,80,x-120,96,x-400,60],'#1a0a24',null,0,.6);alpha(1);for(let i=0;i<3;i++){const a=-2.2+i*.35;curve([x+20,-70,x+20+90*cos(a),-70+60*sin(a),x-40+150*cos(a),-70+90*sin(a)],'#ff4a6a88',16)}dot(x+130,-16,16,'#a8ffe0');dot(x+134,-16,6,'#0a0418');lite(x+130,-16,90,'#7affd0',.9);pop()}},
 mid(t){if(t>32){const k=E(32,41,t);for(let j=0;j<4;j++){const q=(t*.5+j/4)%1;push(-820,WL+2);alpha((1-q)*k);dot(0,0,60+420*q,null,'#ffffff',7,10+46*q);pop()}bubbles(-820,WL+30,14,{h:110,w:300*k,r:18,sp:.9});if(t>38)for(const d of [-1,1]){push();alpha(.75*E(38,40,t));dot(-820+d*150,WL+150-60*E(38,43,t),24,'#7affd0');lite(-820+d*150,WL+150-60*E(38,43,t),130,'#7affd0',.9);pop()}}},
 sfx:[[1,'drip'],[3,'drip'],[7.6,'splash'],[8.6,'splash'],[12,'drip'],[15,'drip'],[18.5,'poweron'],[20.2,'poweroff'],[22,'eerie'],[24,'thud'],[30,'splash'],[32,'n_heart'],[33.6,'n_heart'],[35,'n_heart'],[36.4,'n_heart'],[37.6,'n_heart'],[38.8,'n_heart'],[39.8,'n_heart'],[40.6,'n_heart'],[41.4,'n_heart']]})
// ---------- MAX ----------
const ZAP=43,SHR=[[48.2,1.1,.62],[50.2,.62,.36],[52.2,.36,.2],[54.2,.2,.11]],size15=t=>t<48?(t<19.4?1:mix(1,1.12,E(19.8,21.4,t))):SHR.reduce((m,q)=>t>q[0]?mix(q[1],q[2],E(q[0],q[0]+.35,t)):m,1.12)
const GX=t=>[keyed([[0,-800],[29.6,-800],[31,-650],[32.8,-650],[34.2,-800],[36.8,-800],[38.6,-420],[41.2,790],[47,790],[48,760],[54.2,640],[55.6,540],[56.4,536]],t,1),keyed([[3,420],[5.2,-300],[34.8,-280],[36.8,130],[38.6,170],[41.2,4],[43,4],[47,4],[48,-330],[49.4,-200],[50.2,-190],[52.2,-160],[54.2,-140],[55.6,-124],[56.4,-122]],t,1)]
const aR15=t=>t<13.2?1:t<15?0:t<16.8?E(15,16.8,t):t<19?1:t<20.1?0:t<21.6?E(20.1,21.6,t):1,aL15=t=>t<18.4?1:t<20?0:t<21.6?E(20,21.6,t):1
const suck=t=>E(23,24,t)*(1-E(30,31,t))
LV.push({num:'MAX',title:'THE LONG GRIN',L:15,dur:71,pal:t=>t<58?'grin':'dew',busy:BELOW,guns:guns(15).map(g=>({...g,to:58})),
 boss:{name:'THE LONG GRIN',hp:[[4.6,1],[13,.9],[16.8,1],[18.9,.84],[21.6,1],[42.9,1],[47,.5],[48.4,.32],[50.4,.18],[52.4,.08],[54.4,.03],[57,0]]},
 cam:[[0,-300,-160,.85],[2.8,-600,-220,.85],[5.4,-560,-300,.82],[9,-420,-280,.8],[12.6,-420,-270,.95],[17,-430,-260,.9],[21.6,-440,-290,.8],[25,-240,-260,.76],[31,-260,-280,.78],[34.4,60,-220,1.0],[36.4,300,-90,.95],[39,120,-40,.78],[41.6,420,-20,.86],[ZAP,300,-60,.74],[47.6,420,-160,.82],[49.4,620,-200,1.05],[52.4,600,-170,1.35],[55,500,-160,1.7],[58,440,-160,1.75],[60.4,300,-180,1.1],[64,60,-190,.86],[71,60,-150,.8]],
 gust:t=>.35*(1-E(46,50,t))+.6*suck(t),road:()=>1,wl:t=>-112+34*suck(t)+16*sin(t*2)*E(3,5,t)*(1-E(8,10,t)),wr:t=>-112,
 ups:t=>({beam:t<31.8?1:t<59?0:.35*E(59,60,t)}),lampsP:t=>[t>35.6&&t<41.5?2:0,t<31.8?2:t<59?0:2],
 pulse:t=>E(40,ZAP-.1,t)*(1-E(ZAP+3.6,ZAP+5,t)),power:(k,t)=>LOW[k]?(t<ZAP||t>50.4?.02:t<47?(sin(t*50)>-.7?1:.5):1-E(47+3*rand(k.length*7+k.charCodeAt(0)),47.3+3*rand(k.length*7+k.charCodeAt(0)),t)):t>31.8&&t<59?.55+.1*sin(t*9):1,
 dark:t=>.5*E(31.8,32.2,t)*(1-E(ZAP-.1,ZAP,t))+.2*E(ZAP+4,ZAP+6,t)*(1-E(56,58,t)),lamps:t=>{const o=subLamps(),[x,y]=GX(t);if(t>35.6&&t<41.5)o.push([PIERX,RH-110,330,1,'#4affa0']);o.push([x,y,340*size15(t),.75,'']);return o},
 alarm:t=>E(6,6.4,t)*(1-E(ZAP,ZAP+1,t))*.8,
 crew:team({vn:[[-3,'med',160,'pot',1],[23.5,'med',160,'brace',1],[44,'med',160,'cheer',3]],eg:[[-3,'walk',30,'point',1,0,0,-1],[23.4,'walk',60,'brace',1,0,0,-1],[34,'walk',100,'point',2,0,0,1],[53,'up',122,'pull',2,0,0,1],[57.2,'up',122,0,3,0,0,1],[62,'up',96,'cheer',3]],us:[[-3,'coil',90,'wrench'],[23.5,'coil',90,'brace',1],[35,'coil',90,'point',2],[41,'coil',90,'hold2',2],[ZAP+.4,'coil',90,'cheer',3]],ca:[[-3,'coilL'],[23.6,'coil',50,'brace',1],[36,'coilL']],sa:[[-3,'coilR'],[23.7,'coil',130,'brace',1],[36,'coilR'],[ZAP+.5,'coil',140,'cheer',3]],
  kr:[[-3,'up',40,'scope',1,0,0,-1],[23.2,'up',40,'brace',1],[35,'upL'],[44,'up',40,'cheer',3],[57.6,'up',70,'point',3,0,0,1]],gb:[[-3,'med',60,'tea',1],[23.8,'med',60,'brace',1],[32,'med',80,'scared',1],[58,'up',30,'tea',3,0,0,1]],de:[[-3,'walk',100,'scared',1],[23.3,'walk',110,'brace',1],[44,'walk',140,'cheer',3]],pl:[[-3,'walk',150,'hammer',1],[23.5,'walk',160,'brace',1],[44,'walk',190,'cheer',3]],th:[[-3,'walk',230,0,1],[23.7,'walk',210,'brace',1],[44,'walk',240,'cheer',3]],
  id:[[-3,'loft',40,'scared',1],[23.2,'loft',40,'brace',1],[33,'loft',50,'scared',1],[44,'loft',50,'cheer',3]],au:[[-3,'loft',90,'scared',1],[23.4,'loft',90,'brace',1],[44,'loft',90,'cheer',3]],ng:[[-3,'topV'],[23.3,'top',60,'brace',1],[31.9,'top',40,'scared',1],[59,'topV']],za:[[-3,'topL'],[23.6,'top',110,'brace',1],[32,'top',110,'scared',1],[59,'top',110,'cheer',3]],jp:[[-3,'med',130,'scared',1],[23.9,'med',130,'brace',1],[44,'med',130,'cheer',3]]}),
 horde:[{side:'L',from:-9,to:3,gap:.4,mix:[0,1,4],v:150,rate:[[5,1.6],[12,1]],kill:5,killTo:22},{side:'R',from:-9,to:39,gap:.5,mix:[0,1,2,4],src:1500,v:150,rate:[[4,1.4],[24,.4],[32,1.4]],kill:4,killTo:42},{from:22.6,to:29.6,gap:.12,mix:[0,1,2,3,4],pass:(w,z,t)=>{const u=min(1.02,w/1.9),e=u*u*(1.5-.5*u),x=mix(560+500*z.lane,GX(t)[0]+30,e),y=mix(-150-60*z.lane,GX(t)[1]+110,e)-560*u*(1-u);return w>1.95?[1e5,0,5,0,1]:[x,y+50,5,w*90,1]}}],
 bossShots:[[7,22.6,.34,['flak','mort','harp']],[49,54,.8,['harp']]],aim:t=>{const g=GX(t),s=size15(t);return[g[0]+(t>12&&t<14||t>18.4&&t<19.4?240:30)*s,g[1]+60*s,150*s]},
 sweeps:[[ZAP,60,-60,2000,'zap',2200],...Array.from({length:22},(_,i)=>[24.4+i*.27,-800,-280,150,'none'])],
 warn:[[5.6,'IT IS SMILING!',0,300],[23.2,'HOLD ON!',0,300],[42,'NOW!',1,300]],
 lines:[[2.6,'eg','That is not a fish either.',1.9],[8.6,'za','Fire everything!',1.5],[13.6,'pl','Got its arm!',1.3],[16,'gb','It... grew back.',1.8],[19.2,'de','Got BOTH arms!',1.2],[21.2,'gb','STOP HELPING IT!',1.8],[25.4,'ng','It is drinking the lake!',1.9],[28.4,'id','It ate ALL the zombies!',1.8],[32.6,'ng','The light!',1.3],[34.4,'eg','It follows the light.',1.6],[36,'kr','Low lamp ON.',1.6],[38.6,'us','Wait for it...',1.6],[41,'us','Wait...',1],[45,'eg','The low level! It is ALIVE!',2],[48.6,'gb','It grew back... smaller?',1.6],[51,'za','Again! AGAIN!',1.3],[54.6,'eg','Easy... easy...',1.4],[57.4,'eg','Quiet lake. Small fish.',2.2],[61.4,'us','Everybody here? Count!',1.7],[63.4,'kr','Twenty-five. Both... no. One lamp.',2.3],[66.4,'eg','The low level did its last job.',2.6]],
 shake:[[3,18],[4.4,20],[6.8,24],[13.2,18],[18.4,14],[19,20],[24,12],[26,12],[28,12],[31.8,26],[37,14],[41.4,22],[ZAP,26],[44,24],[45,24],[46,24],[47.4,26],...SHR.map(q=>[q[0],14])],flashes:[ZAP,ZAP+.5,47.4],
 fit(t){cable(t+40)},
 under15(t){if(t>38&&t<47.6){const k=E(38,41.2,t);const P=[-900,330,-500,260+40*sin(t*2),-100,300,300,250+30*sin(t*2+1),mix(-300,680,k),190];for(const [co,w] of [[K,190],['#d9527e',170],['#ff9ab0',60]])curve(P,co,w*E(38,39,t))}},
 far(t){const [x,y]=GX(t),s=size15(t);this.under15(t);if(t>3&&t<47.6)grin(x,y,{s,part:'back',gill:E(5,6.4,t),glow:.6+.4*suck(t)});if(t>=36.9&&t<40.35)grin(x,y,{s,part:'front',glow:.7,mouth:.1,look:[12,2]})},
 back(t){
  if(t>9&&t<35){const k=E(9,10.4,t)*(1-E(34,35,t));if(k>0)grinTail(-1250,WL+40,-1080+90*sin(t*1.3),WL-40-330*k+30*sin(t*2),1)}},
 afloat(t){const [x,y]=GX(t),s=size15(t),rel=E(34.4,35.4,t),z=t>=ZAP&&t<47.6,sh=z?9*sin(t*80):0,m=t<5.6?0:max(suck(t),E(40.6,41.2,t)*(1-E(41.35,41.5,t)),z?.6:0,E(6,6.6,t)*(1-E(7.4,8,t))*.4,E(48,48.3,t)*(1-E(54,55,t))*.4);
  if(t>3&&t<36.9){const sl=E(31.3,31.8,t)*(1-E(32.6,33.4,t)),up=E(30.6,31.3,t)*(1-E(31.4,31.8,t)),hr=t<6?[x+330,y+320]:go(go([x+330,y+280],[-262,-392],E(6.2,6.8,t)),go([-350,-570],[-180,-3*RH-42],sl),max(up,sl)),hl=[x-380+40*sin(t*1.7),y-60+70*sin(t*1.3)-120*suck(t)];
   grin(x,y,{s,part:'front',mouth:m,glow:.6+.4*suck(t),hR:go(hr,[x+350,y+30],rel),hL:t<4.4?[x-300,y+330]:go([x-300,y+330],hl,E(4.4,5.6,t)),aR:aR15(t),aL:aL15(t),gR:t>6.8&&t<34.6?.9:.3,gL:.2,look:[10,4]});
   for(const [q,u,v] of [[13.2,-420,-330],[18.4,-1100,-280],[19,-420,-330]]){const e=t-q;if(e>0&&e<1.6){const X=u+60*e,Y=v-160*e+420*e*e;if(Y<WL+60){push(X,Y,e*4);curve([-90,0,0,-26,80,8],K,66);curve([-90,0,0,-26,80,8],'#e888a8',46);for(let i=0;i<4;i++)curve([80,8,112,-14+i*14,136,-20+i*17],K,24),curve([80,8,112,-14+i*14,136,-20+i*17],'#e888a8',13);pop()}}}
   if(aR15(t)>0&&aR15(t)<1||aL15(t)>0&&aL15(t)<1)for(let i=0;i<8;i++)lite(x+(i%2?250:-250)+60*sin(i*3+t*5),y+150+60*cos(i*5+t*7),40,'#7affd0',.8)}
  else if(t>40.35&&t<47.6){c.save();c.beginPath();c.moveTo(-600,-1500);for(let u=-600;u<=1800;u+=24)c.lineTo(u,bedAt(u)+1);c.lineTo(1800,-1500);c.closePath();c.clip();grin(x+sh,y,{s,part:'front',mouth:m,glow:z?1:.8,hL:go([x-330,y+140],[PIERX+16,RH-60],E(40.4,41.2,t)),hR:[x+320+20*sin(t*2),y+110],gL:.9,look:[-14,6],dizzy:z});c.restore()}
  if(t>=47.6&&t<56){const wob=.12*sin(t*13);grin(x,y,{s,part:'back',glow:1,gill:1});grin(x,y,{s,part:'front',mouth:t<54.4?.45+.2*sin(t*9):0,lean:wob*(t<54?1:.3),hL:[x-300*s,y+(60+160*sin(t*7))*s],hR:[x+300*s,y+(60+160*cos(t*7))*s],gL:.1,gR:.1,dizzy:t<53,er:27+(1-s)*16})}
  if(z&&F%5<2&&0){push();alpha(.5);grin(x,y,{s,part:'front',mouth:m,hL:[PIERX+16,RH-60],hR:[x+320,y+110]});pop()}},
 mid(t){const [x,y]=GX(t),s=size15(t);splash(3.1,-800,WL,5);splash(3.8,-980,WL,4);splash(4.4,-620,WL,4);splash(14.8,-380,WL,2);splash(20,-380,WL,2);splash(36.4,-800,WL,5);splash(47.5,760,WR,5);dust(6.8,-262,-380,1.6,11);if(t>6.8)chips(6.8,-262,-380,14,['#a4bccc','#6f8aa6'],{v:360});dust(31.8,-60,-3*RH-60,2,13);chips(31.8,20,-4*RH-100,20,['#fff3b0','#ff7a5a','#ffc93a'],{v:420});
  {const k=suck(t);if(k>.02){for(let i=0;i<34;i++){const u=(t*(.7+.4*rand(i*3))+i/34)%1,e=u*u,a=rand(i*7)*1.5-.75,X=mix(x+1500*cos(a),x+20,e),Y=mix(y+90+900*sin(a),y+90,e),X2=mix(x+1500*cos(a),x+20,min(1,e+.05)),Y2=mix(y+90+900*sin(a),y+90,min(1,e+.05));push();alpha(k*sat(u*4));line(X,Y,X2,Y2,'#ffffff',7*(1-e)+2);pop()}for(let i=0;i<7;i++){const u=(t*.55+i/7)%1,e=u*u;push(mix(500+200*i,x+20,e),mix(-120-40*i,y+90,e)-420*u*(1-u),t*4+i,1-.6*e);alpha(k);i%3===0?barrel(0,14,1.2):i%3===1?crate(0,18,42):log(-40,0,80,11);pop()}
   const S_=VAL[pal];push(x+30,WL+16);alpha(k);for(let i=0;i<6;i++){const rx=250-i*40,ry=40-i*6;for(let j=0;j<3;j++){const a=t*(5+i*1.4)+j*TAU/3+i;c.beginPath();c.ellipse(0,i*7,rx,ry,0,a,a+1.35);c.lineCap='round';paint(null,K,13-i);c.beginPath();c.ellipse(0,i*7,rx,ry,0,a,a+1.35);paint(null,i%2?S_.w[0]:'#ffffff',7-i*.7)}}pop()}}
  if(t>=ZAP&&t<47.4){for(let i=0;i<5;i++){lightning(110+190*rand(floor(F/4)+i),-RH+20,PIERX+60*rand(i),RH-60+60*rand(i*3+floor(F/4)),'#fff0a0',2.4,floor(F/3)+i,4);lightning(330,40+60*i-80,x-200+90*i,y-120+70*i,'#c9a0ff',3,floor(F/3)+i*3,4)}for(const [a,b] of [[-1400,-300],[340,1700]])for(let i=0;i<5;i++)lightning(mix(a,b,i/5),WL,mix(a,b,(i+1)/5),WL,'#e0c0ff',2.6,floor(F/3)+i,3);lite(60,0,760,'#ffe08a',.55)}
  if(t>40&&t<ZAP){const k=E(40,ZAP,t);for(let i=0;i<3;i++)dot(205,-3*RH-100,(460-150*i)*(1-k*.8),null,'#d9b0ff',7*k)}
  if(t>=47.6&&t<57.1){
   for(const [q,a] of SHR){const e=t-q;if(e>0&&e<.8){const g=GX(q);shock(g[0],g[1],e,620*a,'#7affd0');for(let i=0;i<10;i++){const u=i*TAU/10;puff(g[0]+cos(u)*260*a*(1+e*1.6),g[1]+sin(u)*200*a*(1+e*1.4),110*a*(1+e),i,.7*(1-e/.8))}}}
   // the oldest tool in the valley
   if(t>54&&t<57.1){const P=S.spot('eg'),u=E(54.2,54.9,t),k=E(56,56.7,t),X=mix(x,P.x+58,k),Y=mix(y-10,P.y-6,k)-90*sin(k*PI);line(P.x+22,P.y-22,P.x+74,P.y-92,K,8);line(P.x+22,P.y-22,P.x+74,P.y-92,'#c98a4e',4);line(P.x+74,P.y-92,mix(P.x+74,X,u),mix(P.y-92,Y,u),'#ffffff',2.6);if(t>=56){grin(X,Y,{s:.11,part:'back',nobody:1});grin(X,Y,{s:.11,part:'front',key:'·net',hL:[X-48,Y+4+9*sin(t*17)],hR:[X+48,Y+4+9*cos(t*17)],er:42})}}}
  if(t>=56.4)bowl(S.spot('eg')?.x+(t<57?58:t<62?58:58),-RH-12,t>=57.1?1:0)},
 front(t){},
 over(t){const w=E(57.6,57.95,t)*(1-E(58.05,58.9,t));if(w>0){push();alpha(w);box(0,0,1920,1080,'#fffbe8');pop()}plate(t,63.2,68.4,'25 / 25 ABOVE THE WATER',960,960,['#35a86a','#17603f'])},
 sfx:[[.6,'n_heart'],[1.6,'n_heart'],[2.4,'n_heart'],[3,'mega'],[3.4,'splash'],[4.6,'roar2'],[6.8,'crash'],[13.2,'n_snap'],[14.8,'splash'],[15,'charge'],[18.4,'n_snap'],[19,'n_snap'],[20.1,'charge'],[23,'roar'],[23.6,'wind'],[25.6,'wind'],[27.6,'wind'],[30.4,'chop'],[31.8,'mega'],[32,'poweroff'],[35.6,'poweron'],[35.7,'bell'],[36.6,'splash'],[40,'charge'],[41.4,'crash'],[ZAP,'mega'],[ZAP+.1,'zap'],[44,'zap'],[45,'zap'],[46,'zap'],[47.4,'mega'],...SHR.map(q=>[q[0],'pfft']),[48,'poweroff'],[50,'poweroff'],[56.6,'splash'],[57.2,'bell'],[58,'win'],[63.2,'bell']]})
function bowl(x,y,full,s=1){push(x,y,0,s);dot(0,-26,30,'#bff0ff55',K,4,27);c.save();c.beginPath();c.ellipse(0,-26,28,25,0,0,TAU);c.clip();box(-30,-32,60,40,'#5ac8e0aa');pop();if(full){grin(0,-22,{s:.085,part:'back',nobody:1});grin(0,-22,{s:.085,part:'front',hL:[-37,-30+4*sin(T*4)],hR:[37,-30+4*sin(T*4+1)],er:42,look:[0,2]})}curve([-22,-40,-16,-48,-6,-51],'#ffffff',3.4);box(-20,-55,40,7,'#e8f8ff',K,3,3);pop()}
// ---------- Outro ----------
const O1=8.2,O2=12.4,O3=15.2,O4=18.2
function runs(parts,x,y,s,a,rise=0){if(a<=0)return;push(x,y+rise*(1-a));alpha(a);c.font=s+'px '+F1;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';const w=parts.map(([t])=>c.measureText(t).width);let k=-w.reduce((p,q)=>p+q,0)/2;for(const [i,[t,col]] of parts.entries()){c.lineWidth=s*.22;c.strokeStyle='#3a1a1c';c.strokeText(t,k,3);c.fillStyle=col;c.fillText(t,k,0);k+=w[i]}pop()}
function subButton(x,y,k,t){push(x,y,0,k*(1+.018*sin(t*4)));const w=480,h=110;lite(0,0,330,'#ffb347',.45,150);box(-w/2,-h/2+9,w,h,'#5a0c26',K,6,h/2);box(-w/2,-h/2,w,h,vert(-h/2,h,'#ff4a55','#d5172c'),K,6,h/2);box(-w/2+30,-h/2+11,w-60,15,'#ffffff40',null,0,8);c.font='66px '+F1;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#7a0f22';c.strokeText('SUBSCRIBE',0,5);c.fillStyle='#fff';c.fillText('SUBSCRIBE',0,2);pop()}
const OUTPOS=ALL.map((n,i)=>i<13?[-1010+i*180,372]:[-920+(i-13)*180,540])
LV.push({num:'25',tag:'ALL',title:'HIGH AND DRY',L:15,dur:24,pal:'clear',nohud:1,nocard:1,wrap:0,busy:BELOW,
 cam:[[0,70,-190,.66],[4.6,70,-44,.7],[24,70,-50,.69]],guns:[],gust:()=>0,road:()=>1,lampsP:t=>[0,2],
 crew:Object.fromEntries(ALL.map((n,i)=>[n,[[-3,'walk',100,0,0]]])),hide:()=>true,
 mid(t){const S_=VAL[pal],bank=(y,sd,g)=>{const P=[-1700,900];for(let x=-1700;x<=1800;x+=50)P.push(x,y+8*sin(x*.004+sd)+4*sin(x*.013));P.push(1800,900);poly(P,vert(y,360,...g),K,7);for(let x=-1700;x<1800;x+=16){const v=y+8*sin(x*.004+sd)+4*sin(x*.013),h=12+10*rand(x+sd);for(const d of [-4,0,4])line(x+d,v+4,x+d*2+3*sin(t*2+x*.05),v-h+abs(d),rand(x+d)<.5?S_.g[0]:lit(S_.g[0],-.16),3)}};
  bank(330,1,[S_.g[0],'#6cae44','#4a7a3a']);const row=(a,b)=>{for(let i=a;i<b;i++){const n=ALL[i],[x,y]=OUTPOS[i],m=floor((t+i*.7)/2.6),ac=j=>(j+i)%3?'wave':'cheer',d=i%2?1:-1;crewBall(n,{x,y,k:'act',act:ac(m),mood:3,d,t0:m*2.6-i*.7,prev:{k:'act',act:ac(m-1),d}},{r:54})}};row(0,13);bank(500,3,['#8ad04a','#5a9a3e','#3f6a34']);row(13,25);bowl(1300,372,1,1.9)
  for(let i=0;i<3;i++){const x=((i*700+t*24)%2600)-1300;push(x,WL-4+3*sin(t*2+i),0,1.3,1.3);blob([-22,0,-26,-12,-4,-12,6,-22,20,-22,24,-12,14,-2,4,4],'#fff',K,3,.5);poly([22,-18,36,-15,22,-11],'#ff9a2a',K,2.4);dot(16,-17,2.4,K);pop()}},
 over(t){
  const a=sat((t-.6)/.35)*(1-E(O1-.5,O1-.1,t));if(a>0){push(960,112,-.012+.008*sin(t*1.4),1+.7*(1-sat((t-.6)/.35))**2);alpha(a);label('EVERYBODY MADE IT UP!',0,0,122,'#ffd24a',K,26,'center',F1);pop()}
  const b=E(2.4,2.9,t)*(1-E(O1-.5,O1-.1,t));if(b>0){push(960,214);alpha(b);label('25 COUNTRIES. TWO LEVELS. ONE STILL UNDER WATER.',0,0,44,'#fff',K,11,'center',F1);pop()}
  const nm=E(1.2,1.8,t)*(1-E(O1-.4,O1,t));if(nm>0){push();alpha(nm);for(const [i,n] of ALL.entries()){const [x,y]=OUTPOS[i];label(NAME[n].toUpperCase().replace('UNITED STATES','USA').replace('UNITED KINGDOM','UK'),960+(x-cam.x)*cam.z,540+(y+24-cam.y)*cam.z,NAME[n].length>11?16.5:20,'#fff',K,5.5,'center',F1)}pop()}
  if(t<O1)return
  // the board and the button step aside for the QR card; the lower left corner stays free for an end-screen video
  const as=E(O2-.1,O2+.5,t);push(mix(960,646,as),56,0,mix(1,.84,as));push(-960,-56)
  const g=E(O1,O1+.5,t),h=mix(236,330,E(O2-.1,O2+.4,t));push(960,56+h/2,0,.94+.06*g);push(-960,-56-h/2);alpha(g*.94);box(250,63,1420,h,'#2a0f1466',null,0,30);box(250,56,1420,h,vert(56,h,'#a8583aea','#5a2430ee'),K,6,28);box(260,66,1400,h-20,null,'#ffd98a',2.6,20);pop();pop()
  const f1=1-E(O2-.4,O2-.05,t);runs([['Thank you for ','#fff'],['building with us.','#ffe08a']],960,132,82,E(O1+.2,O1+.6,t)*f1,18);runs([['It means more than you know.','#ffe8d0']],960,232,62,E(O1+1.1,O1+1.5,t)*f1,18)
  runs([["We're a small channel, and every subscriber",'#fff']],960,126,62,E(O2+.2,O2+.6,t),18);runs([['is ','#fff'],['one more light above the water.','#ffe08a']],960,206,68,E(O2+.7,O2+1.1,t),18);runs([['Subscribe to ','#fff'],['Countries by Kai','#ffe08a'],[' and turn yours on?','#fff']],960,308,60,E(O3+.1,O3+.5,t),18)
  // a green pier lamp floats up and becomes the button
  if(t>O2-.6&&t<O3+.5){const e=E(O2-.6,O3-.4,t),X=mix(1500,960,e)+16*sin(t*2)*(1-e),Y=mix(1160,520,e);push(X,Y,.12*sin(t*2.4),1.5);alpha(1-E(O3+.1,O3+.45,t));lite(0,0,150,'#4affa0',.9);box(-22,-24,44,50,radial(0,0,34,'#ffffff','#4affa0','#1f9a5a'),K,5,9);poly([-30,-22,0,-52,30,-22],'#ffc93a',K,5);box(-26,24,52,10,'#5d6a86',K,4,4);pop()}
  if(t>O3){const q=t-O3,k=sat(q/.5),z=k>=1?1:1+2.4*(k-1)**3+1.4*(k-1)**2,al=1-sat(q/.9);if(al>0){lite(960,520,520*(.4+q),'#8affc0',.85*al);for(let i=0;i<22;i++){const u=i*TAU/22,d=(160+320*rand(i+4))*(1-exp(-4.2*q));dot(960+cos(u)*d*1.3,520+sin(u)*d*.5+120*q*q,9*al+1,i%2?'#ffe08a':'#8affc0',K,2)}}subButton(960,mix(520,476,E(0,.5,q)),max(.05,z),t);if(t>O4){push();alpha(E(O4,O4+.4,t)*.86);box(530,560,860,80,'#4a2028',K,4,22);pop();runs([['Next time: ','#ffe08a'],['who left the door open... in space?','#fff']],960,600,44,E(O4,O4+.4,t),14)}}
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
const FY=[RH,0,-RH,-2*RH,-3*RH],lvl=y=>{let b=0;for(let i=1;i<5;i++)if(abs(FY[i]-7-y)<abs(FY[b]-7-y))b=i;return b}
const spotOf=q=>STN[q[1]]?stBall(q[1]):typeof q[1]==='string'?[RM(q[1])[1]+q[2],RM(q[1])[3]-7]:[q[1],q[2]-7]
const LADX=[-62,-62,-44,-44] // between the floors
const VR=235,VC=170
function route(a,b){const seg=[],add=(p,q,k)=>{const d=k==='climb'?abs(p[1]-q[1])/VC:k==='hop'?hypot(q[0]-p[0],q[1]-p[1])/360:abs(p[0]-q[0])/VR;if(d>.01)seg.push([p,q,d,k])}
 const fa=lvl(a[1]),fb=lvl(b[1]);if(abs(a[1]-FY[fa]+7)>9||abs(b[1]-FY[fb]+7)>9){add(a,b,'hop');return seg}
 const PX=336;if(L>=7&&fa+fb===2&&fa!==fb&&min(abs(a[0]-PX),900)+abs(b[0]-PX)<abs(a[0]+62)+abs(b[0]+62)){const q=[PX,FY[fa]-7],r=[PX,FY[fb]-7];add(a,q,'run');add(q,r,'climb');add(r,b,'run');return seg}
 let p=a,f=fa;while(f!==fb){const n=f+(fb>f?1:-1),x=LADX[min(f,n)],q=[x,FY[f]-7],r=[x,FY[n]-7];add(p,q,'run');add(q,r,'climb');p=r;f=n}add(p,b,'run');return seg}
const CARRY=['crate','plank','log','pot','star','tray','tube','bucket']
function track(n,lv){ // -> [[t0,t1,from,to,kind,act,mood,station,facing]]
 const o=[],sc=lv.crew?.[n],sd=ALL.indexOf(n);let t=-3,pos
 const go=(to,act,mood)=>{for(const [a,b,d,k] of route(pos,to)){o.push([t,t+d,a,b,k,act,mood]);t+=d}pos=to}
 const work=q=>STN[q[1]]?q[1]:0
 if(sc){pos=spotOf(sc[0]);t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){const p=sc[i-1];if(q[0]>t){o.push([t,q[0],pos,pos,'act',p[3],p[4],work(p),p[7]]);t=q[0]}if(q[6]){pos=spotOf(q);o.push([t,t+.001,pos,pos,'act',0,0])}else go(spotOf(q),q[5]??(CARRY.includes(q[3])?q[3]:0),q[4])}}const l=sc.at(-1);o.push([t,1e4,pos,pos,'act',l[3],l[4],work(l),l[7]]);return o}
 // everyday work: two jobs near each other
 const ok=k=>alive0(STN[k]?STN[k][0]:k,lv),J=JOBS.filter(j=>ok(j[0])&&!(lv.busy||[]).includes(j[0])),own=(HOME[n]||[]).map(k=>J.find(j=>j[0]===k)).find(Boolean)
 let A=(own&&!TAKEN.has(own)&&own)||(()=>{const f=J.filter(j=>!TAKEN.has(j));return f[(sd*5+lv.L)%max(1,f.length)]})()||J[(sd*5+lv.L)%J.length]||['hut',60,0];TAKEN.add(A);const fa=j=>RM(STN[j[0]]?STN[j[0]][0]:j[0])[3],K2=J.filter(j=>j!==A&&!STN[j[0]]&&fa(j)===fa(A)),B=K2[(sd*3+lv.L*2)%max(1,K2.length)]||A;pos=spotOf([0,...A])
 const sh=j=>STN[j[0]]?j:[j[0],j[1]+(sd%3-1)*13,j[2]];A=sh(A);const Bq=sh(B);pos=spotOf([0,...A]);t=-3-2*rand(sd)
 for(let i=0;t<lv.dur+3;i++){const w=3.6+4*rand(sd*9+i*5+lv.L),j=i%2?Bq:A;o.push([t,t+w,pos,pos,'act',j[2],0,STN[j[0]]?j[0]:0]);t+=w;const to=i%2?A:Bq;go(spotOf([0,...to]),CARRY.includes(to[2])?to[2]:i%2?0:'crate',0)}
 return o}
const TAKEN=new Set()
const alive0=(k,lv)=>{const r=RM(k);return r&&r[4]<=lv.L&&lv.L<=r[5]&&lv.build?.[k]===undefined&&!(lv.gone||[]).includes(k)&&!(LOW[k]&&(lv.L>13||lv.L>=11&&r[3]===RH))&&!(k==='low'&&lv.L>=10)}
function seg0(q,t){let i=0;while(i<q.length-1&&q[i+1][0]<=t)i++;return i}
function face(q,i,sd){const s=q[i];if(s[4]==='run'||s[4]==='hop')return s[3][0]<s[2][0]?-1:1;if(s[7])return STN[s[7]][3];if(s[8])return s[8];for(let j=i-1;j>=0;j--)if(q[j][4]==='run'&&abs(q[j][3][0]-q[j][2][0])>4)return q[j][3][0]<q[j][2][0]?-1:1;return sd%2?1:-1}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;const sd=ALL.indexOf(n),i=seg0(q,t),s=q[i],u=sat((t-s[0])/max(.001,s[1]-s[0])),k=s[4],e=k==='act'?0:u,x=mix(s[2][0],s[3][0],e),y=mix(s[2][1],s[3][1],e)
 const m={x,y,k,act:s[5],mood:s[6],st:k==='act'?s[7]:0,d:face(q,i,sd),t0:s[0],air:k==='hop'?sin(u*PI)*(40+hypot(s[3][0]-s[2][0],s[3][1]-s[2][1])*.12):0};let v=m;for(let j=i-1;j>=0&&j>=i-7;j--){const p=q[j];v.prev={k:p[4],act:p[5],mood:p[6],st:p[4]==='act'?p[7]:0,d:face(q,j,sd),t0:p[0]};v=v.prev}return m}
// ---------- Signs and lettering ----------
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
const F1='Lilita',BULB=['#ff4a4a','#ffd23a','#4affa0','#4ab8ff','#ff7ae0']
function plaque(x,y,w,h,col=['#b5683a','#6a3220']){ // carved timber board with iron corners
 box(x,y+5,w,h,'#0a061f88',null,0,12);box(x,y,w,h,vert(y,h,...col),K,5,12);c.save();c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,9);c.clip();box(x,y,w,h*.4,'#ffffff14');for(let i=0;i<w/70;i++){const u=x+20+rand(i*7+w)*w,v=y+8+rand(i*3+h)*(h-16);line(u,v,u+34,v,'#ffffff1f',2)}c.restore();box(x+6,y+6,w-12,h-12,null,'#ffe3a077',2,8)
 for(const u of [x+13,x+w-13])for(const v of [y+13,y+h-13])dot(u,v,4.6,'#c6cede',K,1.8)}
function hud(lv,o){
 if(o<=0)return;if(!clean){push(0,-140*(1-o));plaque(26,26,470,104);box(38,38,96,80,vert(38,80,'#fff2c4','#ffc23a'),K,3.4,10);label(lv.tag||'LEVEL',86,55,19,'#7a2a12',null,0,'center',F1);label(lv.num,86,88,lv.num.length>2?36:50,'#e0402a',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,150,63,lv.title.length>17?29:35,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',151,101,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-140*(1-o));plaque(1514,26,380,104,['#4a6a8a','#2a3f5e']);label('ZOMBIES DOWN',1534,57,23,'#cfe6ff',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1874,57,31,'#fff',K,6,'right',F1)
 {const m=max(1,round((150-WL)/9)),q=sat((150-WL)/480),hot=L>9&&WL<wallTop()+64&&L<13;label('WATER',1534,101,23,hot&&sin(T*9)>0?'#ff8a7a':'#8fe8ff',K,4,'left',F1);box(1622,92,150,18,'#0f1a30',K,2.6,6);box(1624,94,146*q+2,14,hor(1624,146,'#7af0ff',hot?'#ff4a3a':'#3a8aff'),null,0,5);label(m+' M',1874,101,27,'#fff',K,5,'right',F1)}pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#6a2430','#38101e']);label(b.name,1004,48,27,'#ffd9b0',K,6,'center',F1);box(640,66,728,17,'#0a0c2a',K,3,8);if(h>.005)box(642,68,724*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function shutters(k){ // steel hatches: k=1 closed, 0 open
 if(k<=.001)return;const pic=layer('shut',1920,560,()=>{box(0,0,1920,560,vert(0,560,'#e89a4a','#a8502e','#5a2430'));for(let i=0;i<5;i++){box(i*384+12,14,360,470,vert(14,470,'#ffb45a','#c9643a'),K,5,26);for(let j=0;j<8;j++){dot(i*384+34+j*45,34,6,'#cfe8f4',K,2.4);dot(i*384+34+j*45,464,6,'#cfe8f4',K,2.4)}}for(const x of [576,1344]){dot(x,250,104,'#7a3426',K,8);dot(x,250,86,null,'#ffc93a',15);for(let i=0;i<3;i++){push(x,250,i*PI/3+.3);box(-90,-8,180,16,'#ffc93a',K,4,6);pop()}dot(x,250,24,'#e8463a',K,5)}},1)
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
 if(lv.qr){const [t0,t1,sd]=lv.qr;if(T>t0&&T<t1){const k=E(t0,t0+.4,T)*(1-E(t1-.35,t1,T));sd<0?qrCard(26,150,k,13,-1):qrCard(1386,150,k)}}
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
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const s of S.shots)if(s.t<=T&&T-s.t<.4&&s.g.k==='mort')a+=1.8*exp(-8*(T-s.t));return min(a,24)}
function boat(lv,t,sil){ // the whole dam with everybody in it
 pierBack('up');pierBack('low');if(ok('mach'))waterWheel(402,-6,78,T*1.5*WHEEL,WHEEL);bunting();hull();ladders();if(sil)for(const k of ['low','up'])pierDeck(k)
 if(!sil)for(const k in STN){const r=RM(STN[k][0]);if(!alive(r)||S1(r)<1)continue;const [x,y]=stAt(k);push(x,y,0,STN[k][3],1);THING[STN[k][2]]();pop()}
 lv.under?.(t);if(!sil)for(const n of S.crew){if(lv.hide?.(n,t))continue;const w=where(n),r=PL.find(r=>w.x>=r[1]-4&&w.x<=r[2]+4&&abs(r[3]-7-w.y)<9&&L>=r[4]&&L<=r[5]),s=r?S1(r):1;if(s<=0)continue;const [dx,dy]=s<1?slideOf(r):[0,0];push(dx,dy);crewBall(n,w,{mood:o_alarm>.4&&!w.mood?1:undefined,...lv.look?.(n,t)});pop()}
 if(!sil){pierDeck('low');pierDeck('up')}
 lv.inside?.(t);shade2();bulkheads();drawGuns(lv);lv.fit?.(t)}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;L=lv.L;T=t;F=round(t*60);c=ctxMain
 o_alarm=lv.alarm?.(t)??0;power=lv.power?k=>lv.power(k,t):k=>L>13&&LOW[k]?0:1;flood=lv.flood?.(t)||{};doors=lv.doors?.(t)||{};rock=lv.rock?.(t)||{};lost=lv.lost?.(t)||{};PULSE=lv.pulse?.(t)??0;UPS=lv.ups?.(t)||{}
 stage=k=>{const b=lv.build?.[k];return b===undefined?1:E(b,b+1.3,t)*.02+.98*sat((t-b)/1.3)}
 WHEEL=lv.wheel?.(t)??(L>=13?0:1);WL=WLat(lv,t);WR=WRat(lv,t);INW=INat(lv,t);GUST=lv.gust?.(t)??0;ROAD=lv.road?.(t)??(L>10?1:0);LAMPS=lv.lampsP?.(t)||(L<7?[0,0]:L>=14?[0,2]:[1,0]);XRW=L>=7?324:L>=4?330:300
 cam={x:keyed(lv.cam,t,1),y:keyed(lv.cam,t,2),z:keyed(lv.cam,t,3)};cam.x+=5*sin(t*.5)/cam.z;cam.y+=4*sin(t*.63+1)/cam.z
 if(L<12&&!lv.nohud){cam.z*=1.07;cam.y-=22/cam.z}
 if(HCAM)cam={x:HCAM[0],y:HCAM[1],z:HCAM[2]}
 const q=shaking(lv),p=typeof lv.pal==='function'?lv.pal(t):lv.pal;pal=p
 if(!SILO&&lv.inner?.(t)){lv.insideView(t);lv.over?.(t);if(!bare)finish(lv,t);return}
 sky(p,lv.skyO?.(t)||{});push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.0015*sin(t*.8)+(lv.roll?.(t)??0),cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){waterBack();earth();silh(lv,t,p);waterFront();pop();return}
 waterBack();lv.far?.(t);backRow();earth();oldRoad();lv.behind?.(t);lv.back?.(t);boat(lv,t);drawHorde(false);lv.afloat?.(t);waterFront();drawHorde(true);lv.mid?.(t);drawShots();lv.front?.(t);pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||subLamps())}
 weather(lv.air?.(t)||{});lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((q<.07||q>.13?1-q*2:.2)*.75);box(0,0,1920,1080,'#e8f4ff');pop()}})
 lv.over?.(t);if(bare)return;finish(lv,t)}
function finish(lv,t){hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv);if(lv.wrap!==0&&t>lv.dur-.34)shutters(E(lv.dur-.34,lv.dur-.02,t))}
// lit rooms, headlight and little boat, for dark water
function subLamps(a=1){const o=[];for(const r of PL)if(alive(r)&&S1(r)>=1){const p=PIER[r[0]]?0:power(r[0]);if(p>.1)o.push([(r[1]+r[2])/2,r[3]-RH/2,(r[2]-r[1])*.95+60,.96*p*a,lampCol[r[0]]])}
 if(L>=7)for(const [i,f] of [[0,RH],[1,-RH]])if(LAMPS[i])o.push([PIERX,f-120,190,.95,LAMPS[i]===2?'#4affa0':'#ff4a3a']);if(ok('top'))o.push([22,-4*RH-90,260,1]);return o}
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
 draw(ctx,t,o){clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i];if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'dam',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,s.g.k,s.g.x,s.boss?1:0]),kills:S.Z.filter(z=>z.tk<lv.dur).map(z=>[z.tk,z.how,z.x0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}

}
