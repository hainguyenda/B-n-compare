window.makeTowerFilm=async(O={})=>{
const BASE=O.base??'tower/',KS=O.scale??1;
const createCanvas=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;if(O.cpu){const g=el.getContext.bind(el);el.getContext=(k,o)=>g(k,{...o,willReadFrequently:true})}return el}
const {cos,sin,PI,sqrt,hypot,atan2,abs,min,max,floor,round,exp,pow}=Math,TAU=PI*2
const rand=i=>{let x=Math.imul((i*12371)|0,1597334677);x=Math.imul(x^(x>>>16),2246822519);return ((x^(x>>>13))>>>0)/4294967296}
const sat=x=>max(0,min(x,1)),ramp=(x,a,b)=>sat((x-a)/(b-a)),smooth=x=>x*x*(3-2*x),E=(a,b,t=T)=>smooth(ramp(t,a,b)),mix=(a,b,f)=>a+(b-a)*f
const vert=(y,h,...co)=>grad(0,y,0,h,...co),hor=(x,w,...co)=>grad(x,0,w,0,...co)
const K='#1b1433',gold='#ffbd27',white='#ffffff',teal='#6ff0ff',hot='#ff4038',ice='#d7eeff',I={},flags={};let c=null,T=0,F=0,SILO=null,SILOZ=0,DIM=0;const clamp=(a,l,h)=>min(h,max(l,a)),move=(a,b)=>E(a,b,T),pulse=(a,b,x,d)=>move(a,b)-move(x,d);
const SOFT={},STREAK={},BEAM={},FLAME={},TINT={};const hex=col=>col.slice(0,7);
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
const RAW='cl0 cl1 fat pe0 pe1 para tox ba0 ba1 bat0 bat1 br0 br1 cr0 cr1 dig0 dig1 rat rubble esaw segg'.split(' ');for(let a=0;a<3;a++)for(let b=0;b<6;b++)RAW.push('z'+a+b)
await Promise.all(RAW.map(async n=>{I[n]=await load('a/'+n+'.webp')}))
// Where each painted gun turns and where its shots leave (pixels of the picture)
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
// What a ball holds in front of itself. (0,0) = ball centre, facing right.
function tool(a,q,sd=0){
 if(a==='hammer'){const s=abs(sin(T*7+sd));push(16,2,-1.1+1.35*s);cane(0,4,0,-22,2.6,BAM,{seg:10,ink:1.7});box(-11,-33,22,14,'#c2843f',K,2.2,4);for(const u of [-7,7])line(u,-32,u,-20,'#d9322e',2.4);pop();if(s>.93)sparkle(31,13,.05+.2*rand(F+sd),5)}
 else if(a==='wrench'){push(16,2,.5*sin(T*5+sd)-.4);curve([0,6,-3,-10,3,-24],K,7);curve([0,6,-3,-10,3,-24],'#f0d08a',4);curve([3,-24,14,-30,17,-16,8,-10],'#7dab46',3);dot(3,-25,4,'#d9322e',K,1.7);pop()}
 else if(a==='crate'){crate(0,-22+2*sin(T*9+sd),24)}
 else if(a==='plank'){push(4,-24,.06*sin(T*8+sd));cane(-36,-4,36,-4,4.4,BAM,{seg:18,ink:2});cane(-32,4,32,4,4,JADE,{seg:18,ink:2});pop()}
 else if(a==='pot'){push(20,6);jarB(0,10,24,20,TERRA,0);dot(0,-9,8,'#ff8a3a',K,1.6,2.6);pop();puff(24,-14-6*sin(T*3),16,1,.4)}
 else if(a==='barrel'){push(0,-16,T*3*(sd%2?1:-1));barrel(0,15,.62);pop()}
 else if(a==='rope'){for(let i=0;i<3;i++)dot(18,4-i*3,9,null,i?'#d9a55a':K,i?2.6:5,5)}
 else if(a==='scope'){push(8,-2,-.08+.1*sin(T*.9+sd));cane(-1,0,17,0,4.2,JADE,{seg:9,ink:1.8});cane(15,0,32,0,5.8,BAM,{seg:9,ink:1.9});box(29,-7,4.4,14,'#d9322e',K,1.6,1.4);pop()}
 else if(a==='drum'){push(20,8);box(-10,-9,20,17,'#c9242c',K,2,3);dot(0,-9,10,'#f4e6c8',K,1.8,3.2);const q=abs(sin(T*9+sd));line(-4,-14-9*q,12,-26-6*q,K,4);line(-4,-14-9*q,12,-26-6*q,'#e0b070',2);pop()}
 else if(a==='tea'){push(17,8);poly([-6,-7,6,-7,4,4,-4,4],'#f4f0e0',K,1.7);dot(0,-7,6,'#a9c46a',K,1.4,2);pop();puff(19,-8-5*sin(T*2),11,2,.35)}
 else if(a==='bat2'){0}
 else if(a==='log'){push(0,-25,.1*sin(T*7));for(const v of [-5,5,0])cane(-23,v,23,v,5,v?JADE:BAM,{seg:15,ink:2});line(0,-10,0,10,'#d9322e',3);pop()}
 else if(a==='bucket'){push(20,6,.15*sin(T*6));cane(0,10,0,-9,9,BAM,{seg:12,ink:2});dot(0,-9,9,'#7fd4ff',K,1.8,3);curve([-9,-9,0,-28,9,-9],K,4);curve([-9,-9,0,-28,9,-9],'#7dab46',2.2);pop()}
 else if(a==='rifle'||a==='shoot'){push(9,5,q||0);cane(-8,0,36,0,4.2,['#d8ec90','#98c458','#4f7a34'],{seg:13,ink:2});for(let i=0;i<4;i++)dot(6+i*7,-1.4,1.5,K);line(-6,2,-10,12,'#d9322e',2.6);dot(-10,13,3,'#ffd24a',K,1.3);pop()}
 else if(a==='torch'||a==='candle'){line(18,12,26,-20,K,8);line(18,12,26,-20,'#a0622e',4.6);const f=1+.18*sin(T*21);blob([20,-20,18,-32*f,27,-46*f,35,-31*f,33,-20],'#ff7a3a',K,1.8);blob([23,-21,23,-30*f,27,-38*f,31,-29*f,30,-21],'#ffe27a');lite(27,-30,60,'#ff9a3a',.9)}
 else if(a==='lantern')lantern(21,8,1,q??1)
 else if(a==='shovel'){push(17,4,.5+.5*sin(T*5+sd));cane(0,8,0,-24,2.4,BAM,{seg:10,ink:1.6});blob([-9,6,9,6,7,20,0,27,-7,20],'#c2843f',K,2,.4);pop()}
 else if(a==='ice'){box(-17,-46,34,26,grad(-17,-46,34,26,'#f2fdff','#9fdcf8','#4f9fdc'),K,2.2,4);poly([-12,-42,8,-42,-8,-28],'#ffffff88')}
 else if(a==='saw'){push(20,4,.12*sin(T*12));box(-6,-22,10,9,'#8a5228',K,1.8,2);poly([-3,-14,4,-14,12,22,2,24],'#c6d2e6',K,1.8);pop()}
 else if(a==='flag'){line(15,10,15,-34,K,4);line(15,10,15,-34,'#e8d8b0',1.8)}
 else if(a==='phone'){cane(17,9,17,-7,5.4,BAM,{seg:9,ink:2});dot(17,-7,5.4,'#5a2a1a',K,1.5,2.4);wire(16,9,24,28,8,'#d9322e',2)}
 else if(a==='crank'){const u=T*6+sd;line(20,2,20+11*cos(u),2+11*sin(u),K,7);line(20,2,20+11*cos(u),2+11*sin(u),'#cf9f48',4);dot(20+11*cos(u),2+11*sin(u),4.4,'#d9322e',K,1.7)}
 else if(a==='star'){star(0,-34,20,.1*sin(T*4))}
 else if(a==='bell'){push(18,-4,.5*sin(T*13+sd));bell(0,0,16);pop()}
 else if(a==='tray'){blob([0,-2,10,-7,30,-7,40,-3,30,2,10,2],'#6fae44',K,1.8,.4);for(let i=0;i<3;i++)poly([8+i*9,-4,17+i*9,-4,12.5+i*9,-14],['#fff4d8','#b0dc68','#fff4d8'][i],K,1.5)}
}
function sparkle(x,y,q,n=8,col='#ffd36a',r=1){if(q<0||q>.6)return;for(let i=0;i<n;i++){const a=i*TAU/n+rand(i)*2,d=(12+30*rand(i+3))*(1-exp(-6*q))*r;line(x+cos(a)*d*.6,y+sin(a)*d*.6+60*q*q,x+cos(a)*d,y+sin(a)*d+60*q*q,col,2.4*(1-q/.6)+.4)}}
function star(x,y,r,rot=0,on=1){push(x,y,rot);if(on>.05)lite(0,0,r*3.4,'#ffd24a',.75*on);const p=[],m=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.47:r;p.push(q*cos(a),q*sin(a))}poly(p,on>.05?radial(0,0,r,'#fff6c4','#ffd23a','#ff9d1c'):'#6a7596',K,max(1.6,r*.1));for(let i=0;i<5;i++)poly([0,0,p[i*4],p[i*4+1],p[i*4+2],p[i*4+3]],on>.05?'#fff6c488':'#94a0c044');pop()}
function bell(x,y,s,on=1){push(x,y,0,s/20);c.beginPath();c.moveTo(-12,10);c.quadraticCurveTo(-8,4,-8,-4);c.quadraticCurveTo(-8,-14,0,-15);c.quadraticCurveTo(8,-14,8,-4);c.quadraticCurveTo(8,4,12,10);c.closePath();paint(hor(-12,24,'#ffe58a','#ffc22e','#b9720e'),K,2.4);dot(0,13,3.6,'#b9720e',K,2);box(-13,8,26,4,'#ffd24a',K,2,2);dot(0,-17,3,'#ffd24a',K,1.8);pop()}

// ===================== Zombies =====================
// 0-2 walkers, 3 hammer brute, 4 crawler, 5 barrel carrier, 6 bat, 7 axe man, 8 dead vulture, 9 digger, 10 parachutist, 11 rat
const ZH=[112,112,112,152,58,112,84,136,112,112,150,46]
function zed(k,i,h,dist,o={}){ // (0,0)= its feet; every picture faces left
 const tk=o.tint,im=n=>tk?tinted(n,...tk):I[n]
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
 else if(style==='soup'){const k=E(.1,1,q);push(0,0,0,1+.4*k,1-.5*k);alpha(out);draw({tint:['#ff8a3a',.55],still:1,shake:4*(1-k)});pop();for(let i=0;i<4;i++)puff((i-1.5)*h*.16,-h*.5*(1-k)-70*q,18+36*q,i,.45*(1-E(.6,1.2,q)))}
 else if(style==='flat'){push(0,0,0,1.25,.2);alpha(out);draw({still:1});pop()}
 else{const big=style==='knock'||style==='sonic',land=big?.95:.44,f=min(1,q/land),X=(big?250:56)*(1-exp(-(big?2:4.5)*q)),up=q<land?(big?270:80)*q*(1-q/land):0,a=big?1.45*f+(sd%2?TAU*f:0):1.47*f**1.8
  push(X,-up-(q>land*.7?h*.1*E(land*.7,land,q):0),a);alpha(out);draw({lean:.2*sin(q*10)*exp(-3.4*q)-.03,still:1});pop();if(q>land)for(let i=0;i<4;i++){const k=q-land;puff(X+h*.4+(i-1.5)*34*(1+k),-6-22*k,24+58*k,i,.45*(1-E(.1,.7,k)))}}
}

// ===================== The valley of the watchtowers =====================
const W=1920,H=1080,{ceil}=Math
const RAV0=270,RAV1=700,BED=860 // the ravine: left rim, right rim, river
let cam={x:0,y:-200,z:1},wind=.3,storm=0
// Stored still pictures. Only the ones in use are kept: past 128 MB the picture not drawn for the longest time is given back
// (it is drawn again, the same, when a later level needs it). Without this a full export filled the memory of the graphics card.
const LAYER={},USED={};let DRAWN=0,HELD=0
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=128*1048576)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=128*1048576||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// sky ramp · mountain tints far→near · forest far→near · light colour · sun or moon [x,y,r,colour,kind]
const SKY={
 dusk:{s:['#33276a','#a34c78','#ff9560','#ffe2a0'],m:['#b0708e','#7d4d7e','#543a68'],f:['#5c3f62','#3b2c4e','#28213f'],g:['#8a9a4a','#5c6b36','#3a4428'],r:['#8a6250','#5a3e40','#2e2230'],sun:[1330,520,74,'#fff0b8',0],mist:'#ffb98a'},
 mist:{s:['#5f9ca6','#9ccbc0','#d8e9cb','#fbf6da'],m:['#9cc4ba','#76a69c','#54857e'],f:['#5a8a7c','#3c6a5e','#294e48'],g:['#a8c46a','#6f9148','#41602f'],r:['#8d8268','#5d564a','#33302f'],sun:[1420,330,60,'#fffbe0',0],mist:'#f4fbe8'},
 noon:{s:['#2b78cc','#66b2ea','#b5e2f5','#fff6d8'],m:['#8fb6d8','#6a93bd','#4c7499'],f:['#5d9172','#3f7257','#295240'],g:['#a6cf55','#6fa03f','#416e30'],r:['#b08a64','#77583f','#43312a'],sun:[1500,190,66,'#fffbe0',0],mist:'#e8f8ff'},
 sunset:{s:['#4a1a4c','#bf3a4c','#ff7a3c','#ffd274'],m:['#b45a5e','#803e54','#552b47'],f:['#6a3246','#44233a','#2c1a30'],g:['#b08a3c','#74562c','#463222'],r:['#9a4f3c','#613038','#331b2a'],sun:[480,560,96,'#ffe59a',0],mist:'#ff9a6a'},
 night:{s:['#050924','#0f1f4e','#234a86','#5b8cc0'],m:['#3a5c96','#294676','#1c3158'],f:['#24406a','#182c50','#0f1d3a'],g:['#3f6a68','#28464e','#172b38'],r:['#46587c','#2c3857','#171d36'],sun:[1500,190,72,'#f2f6ff',1],mist:'#8fb8e8'},
 storm:{s:['#0b131b','#22313a','#475c5f','#879a8e'],m:['#55696c','#3d4f55','#2a393f'],f:['#34484a','#233336','#152225'],g:['#5a7050','#3a4c3a','#212e27'],r:['#5b5a58','#3a3a3e','#1f1f27'],sun:[1500,190,60,'#c9d6d0',2],mist:'#a4b8b4'},
 fire:{s:['#170810','#561a1c','#c24a1e','#ffa544'],m:['#8a3a2c','#5c2628','#3a1a20'],f:['#5a2520','#38181a','#210f16'],g:['#8a5a30','#553422','#2f1e1a'],r:['#7c3f30','#4a2628','#26151d'],sun:[1330,420,80,'#ffd08a',0],mist:'#ff8a4a'},
 violet:{s:['#120a32','#3c1e72','#8a3f9a','#f08eaa'],m:['#8a5aa0','#5f3f84','#412b64'],f:['#4d3472','#332354','#20173c'],g:['#7a7aa0','#4e4d74','#2c2b4c'],r:['#6d4f80','#46335c','#241b38'],sun:[1470,260,86,'#ffd9f0',1],mist:'#d9a0e0'},
 red:{s:['#10040c','#480c1c','#a2261e','#f2783c'],m:['#6e2430','#4a1826','#2e101c'],f:['#421520','#2a0e18','#190910'],g:['#6a4a34','#432c26','#241818'],r:['#6a2c30','#401c26','#200f1a'],sun:[960,330,128,'#1a0710',3],mist:'#ff6a4a'},
 rain:{s:['#0a1c2c','#15404e','#2f7078','#79b0a4'],m:['#2a5a62','#1c434e','#132f3a'],f:['#143a40','#0d2a31','#081c22'],g:['#2f6a5a','#1c4a42','#0f2c2a'],r:['#4a5a62','#2f3f48','#18242c'],sun:[1500,190,58,'#d9efe6',1],mist:'#8fc4bc'},
 teal:{s:['#0d3a4a','#1c7a80','#ff9a5a','#ffd9a0'],m:['#3f7a84','#2c5c6a','#1e4350'],f:['#1a5a5a','#114244','#0a2c30'],g:['#4a9a6a','#2c6a50','#184236'],r:['#7a6a5a','#4d4a4a','#282c34'],sun:[420,470,100,'#ffe0a0',0],mist:'#ffc890'},
 abyss:{s:['#05070f','#0c1622','#1a2c34','#3a4a44'],m:['#18262c','#101a22','#0a1218'],f:['#0e1a1c','#081214','#050c0e'],g:['#24382c','#16241e','#0c1612'],r:['#33343a','#202228','#101218'],sun:[1420,220,46,'#a8b0a0',1],mist:'#5a7068'},
 gold:{s:['#2f7ac0','#86c6e4','#ffdf9e','#fff3cc'],m:['#a9b8a8','#839a8c','#5f7a70'],f:['#5f8a5a','#416a48','#2c4c3a'],g:['#a4d05a','#6ea044','#437036'],r:['#a8805a','#76563f','#43342f'],sun:[960,500,100,'#fff6cc',0],mist:'#ffeec0'},
 autumn:{s:['#1d6a86','#5cae9c','#ffd488','#fff0c4'],m:['#9aa890','#77826a','#565a4a'],f:['#c9823a','#9a4f2c','#5f2f26'],g:['#d9b04a','#9a7a34','#5a4a28'],r:['#a87a52','#6f4c3a','#3c2a28'],sun:[1460,420,80,'#fff2c0',0],mist:'#ffeec0'},
 dawn:{s:['#3757b0','#9a88d4','#ffb2a4','#ffeabc'],m:['#c79ac0','#9a78aa','#70598e'],f:['#7f6a90','#5a4d74','#3f3a5c'],g:['#a9c46c','#739150','#466238'],r:['#a07a72','#6d5058','#3d3040'],sun:[960,560,92,'#fff6cc',0],mist:'#ffe0d0'}
}
function skyLayer(p){return layer('sky'+p,480,270,()=>{const g=c.createLinearGradient(0,0,0,232);SKY[p].s.forEach((q,i)=>g.addColorStop([0,.42,.78,1][i],q));box(0,0,480,270,g)})}
function starLayer(){return layer('stars',1920,760,()=>{for(let i=0;i<360;i++){const x=rand(i*3)*1920,y=rand(i*7)**1.4*740,r=.5+1.5*rand(i*11)**3;dot(x,y,r,i%9?'#ffffff':'#ffe6b0');if(r>1.5)glow(x,y,r*7,'#cfe6ff',.6)}})}
// Far lookouts on the hills. They answer each other with a light, and go out one by one.
const POSTS=[[210,.62,1],[560,.8,0],[1180,.7,1],[1640,.86,0],[1880,.58,1]]
let PS=[],beacons=()=>1,pal='dusk'
function haze(y,h,col,a){const t=layer('hz'+col,8,128,()=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,col+'00');g.addColorStop(.5,col+'cc');g.addColorStop(1,col+'00');box(0,0,8,128,g)});c.globalAlpha=a*(.8+.2*sin(T*.5+y));c.drawImage(t,0,y-h,1920,h*2);c.globalAlpha=1}
// Rock and earth in cross section, painted once per light
function cliff(p,side){ // side -1: plateau left of the ravine, 1: right of it
 const S=SKY[p],w=2300,h=1000;return layer('cl'+p+side,w,h,()=>{
  const X=u=>side<0?w-u:u,e=[0,46,26,60,22,96,40,150,10,214,34,280,18,372,52,450,26,540,46,640,18,760,40,880,30,1000],P=[X(w),40];P.push(X(0)*1,40);for(let i=0;i<e.length;i+=2)P.push(X(e[i]),e[i+1]);P.push(X(w),1000)
  poly(P,vert(40,900,...S.r));c.save();c.beginPath();c.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)c.lineTo(P[i],P[i+1]);c.closePath();c.clip()
  for(let j=0;j<9;j++){const y=110+j*96+20*rand(j),q=[];for(let i=0;i<=20;i++)q.push(i*w/20,y+22*sin(i*1.3+j*2)+12*rand(i+j*20));curve(q,j%2?'#0a061a44':'#ffffff14',j%2?7:4)}
  for(let i=0;i<150;i++){const x=rand(i*3)*w,y=74+rand(i*7)*900,r=9+24*rand(i*5);blob([x-r,y,x-r*.6,y-r*.6,x+r*.3,y-r*.7,x+r,y-r*.1,x+r*.6,y+r*.6,x-r*.4,y+r*.55],i%3?S.r[1]:S.r[0],'#0a061a55',2.4);curve([x-r*.6,y-r*.3,x,y-r*.5,x+r*.5,y-r*.3],'#ffffff22',2)}
  for(let i=0;i<30;i++){const y=60+i*30;poly([X(0),y,X(60+60*rand(i)),y+8,X(40+30*rand(i*3)),y+24,X(0),y+26],i%2?'#ffffff10':'#0a061a30')}
  c.restore();poly(P,null,K,5,false)
  for(let i=0;i<9;i++){const y=90+i*86+30*rand(i);curve([X(10),y,X(-12),y+24,X(-8),y+54+20*rand(i)],'#0a061a88',5);curve([X(10),y,X(-12),y+24,X(-8),y+54+20*rand(i)],S.g[2],2.6)}
  // soil, then grass
  const G=[X(w),14];for(let i=0;i<=60;i++)G.push(X(w-i*w/60),44+(i%2?18:4)*(.5+rand(i*3)));G.push(X(-6),30,X(-4),16);poly(G,vert(10,60,S.g[1],S.g[2]),K,4)
  poly([X(w),0+14,X(-4),14,X(0),30,X(w),30],S.g[0]);for(let i=0;i<230;i++){const x=rand(i*3)*w,l=8+16*rand(i*5);poly([x-3,18,x+3,18,x+(rand(i)-.5)*12,16-l],i%4?S.g[0]:S.g[1])}
  for(let i=0;i<50;i++){const x=rand(i*13)*w;dot(x,8-6*rand(i),3,['#ffe07a','#ff9ac0','#ffffff','#a9d8ff'][i%4],'#0a061a55',1)}
 },.9)}
function ground(p){const S=SKY[p]
 // inside the ravine: a darker far wall, falling water, mist and river
 c.drawImage(layer('rim'+p,620,200,()=>{for(let i=0;i<17;i++)pine(10+i*37,150+10*(i%3),84+70*rand(i*3+1),i,[S.f[0],S.f[1],S.f[1]]);for(let i=0;i<14;i++)pine(20+i*44,176,60+50*rand(i*7),i,[S.f[1],S.f[1],S.f[2]])},1),RAV0-95,-150,620,200)
 clip(RAV0-60,-60,RAV1-RAV0+120,1400);poly([RAV0-70,26,RAV0+30,14,RAV0+120,30,RAV0+210,12,RAV0+320,26,RAV0+430,10,RAV1+70,24,RAV1+70,1300,RAV0-70,1300],vert(0,880,S.r[1],S.r[2],'#0c0a1c'))
 c.drawImage(layer('rv'+p,560,980,()=>{for(let i=0;i<46;i++){const x=rand(i*3)*560,y=90+rand(i*7)*860,r=26+50*rand(i*5);blob([x-r,y,x-r*.5,y-r*.7,x+r*.5,y-r*.6,x+r,y,x+r*.5,y+r*.8,x-r*.5,y+r*.7],i%2?S.r[2]:S.r[1],'#0a061a44',2);curve([x-r*.7,y-r*.3,x,y-r*.6,x+r*.6,y-r*.3],'#ffffff14',4)}for(let j=0;j<7;j++){const q=[];for(let i=0;i<=8;i++)q.push(i*70,120+j*120+24*sin(i*1.7+j));curve(q,'#0a061a33',7)}const P=[0,62];for(let i=0;i<=20;i++)P.push(i*28,56+(i%2?12:0)*rand(i));P.push(560,40,0,40);poly(P,S.g[2])},.7),RAV0-65,-34,560,980)
 for(let i=0;i<4;i++){const x=RAV0+96+i*13;line(x,30,x+4*sin(T*3+i),BED,'#cfeaff55',7-i);const q=(T*1.4+i*.27)%1;line(x,mix(30,BED,q),x,mix(30,BED,q)+70,'#ffffff66',4)}
 box(RAV0-60,BED,RAV1-RAV0+120,400,vert(BED,140,'#4a8fae','#143448'));for(let i=0;i<14;i++){const x=RAV0+((i*71+T*60)%480)-20;line(x,BED+10+i*9,x+34,BED+10+i*9,'#d9f4ff88',3)}
 for(let i=0;i<7;i++)puff(RAV0+40+i*62+20*sin(T*.4+i),BED-30-26*(i%3),150,i,.4);pop()
 c.drawImage(cliff(p,-1),RAV0-2300,-20,2300,1000);c.drawImage(cliff(p,1),RAV1,-20,2300,1000)
 const half=990/cam.z;if(cam.x+half>RAV1+2295){push(RAV1+4596,-20,0,-1,1);c.drawImage(cliff(p,1),0,0,2300,1000);pop()}if(cam.x-half<RAV0-2295){push(RAV0-4596,-20,0,-1,1);c.drawImage(cliff(p,-1),-2300,0,2300,1000);pop()}
}
const groundAt=x=>x>RAV0&&x<RAV1?BED:0
// Things in front of everything: grass blades and loose leaves
function foreGrass(p,x0,x1){const S=SKY[p];for(let x=x0;x<x1;x+=17){if(abs(x-cam.x)*cam.z>1000||x>RAV0-14&&x<RAV1+14)continue;const k=floor(x),h=12+12*rand(k*3),s=4*sin(T*1.6+x*.03)*(1+wind);poly([x-4,16,x+4,16,x+s+(rand(k)-.5)*9,16-h],k%3?S.g[1]:S.g[0])}}
function weather(o={}){const S=SKY[pal]
 if(o.rain>0){const n=230*o.rain;for(let i=0;i<n;i++){const z=.5+rand(i*3),x=((rand(i*7)*2500+T*(260+520*wind)*z)%2500)-300,y=((rand(i*11)*1300+T*1500*z)%1300)-110;line(x,y,x-14*(wind+.4)*z,y-44*z,'#d8ecf488',1.6*z)}}
 if(o.fly>0)for(let i=0;i<34;i++){const a=.5+.5*sin(T*2+i*2.1);if(a<.3)continue;const x=rand(i*3)*1920+60*sin(T*.5+i),y=430+rand(i*7)*560+40*sin(T*.7+i*2);lite(x,y,18,'#d9ff7a',.8*a*o.fly);dot(x,y,2,'#f4ffb0')}
 if(o.ember>0)for(let i=0;i<90;i++){const z=.5+rand(i*3),x=((rand(i*7)*2300+T*(60+200*wind)*z)%2300)-190+20*sin(T*2+i),y=1130-((rand(i*11)*1250+T*(90+150*z))%1250);lite(x,y,9*z,'#ff8a2a',.7*o.ember);dot(x,y,2*z,i%3?'#ffb04a':'#ffe59a')}
 if(o.leaf>0)for(let i=0;i<34*o.leaf;i++){const z=.6+rand(i*3),x=((rand(i*7)*2400+T*(90+260*wind)*z)%2400)-240,y=((rand(i*11)*1250+T*(46+30*z))%1250)-80;push(x,y,T*(1+z)+i,z*1.1,z*(.4+.6*abs(sin(T*2+i))));blob([-9,0,0,-5,9,0,0,5],['#ffb04a','#d9622e','#a9c04a','#ffd97a'][i%4],'#2a1a2088',1.4);pop()}
}
// ===================== The valley of bamboo: stone pillars, groves, and a night full of lanterns =====================
Object.assign(SKY,{
 dusk:{s:['#1f6f78','#6fb8a0','#f2dc98','#fff4cc'],m:['#8fc0ae','#5f9c90','#3f7a74'],f:['#5f9a5c','#3f7a4c','#285a40'],g:['#b8d85a','#7fae42','#46742f'],r:['#a88a5c','#6f5a40','#3c3028'],sun:[1390,470,64,'#fffbe0',0],mist:'#fff2c0'},
 mist:{s:['#4f8f9a','#98cfb8','#e2edc4','#fdf8d8'],m:['#a4cdbe','#74aa9c','#4f8a7e'],f:['#6fa86a','#458058','#2b5c46'],g:['#b4d468','#76a046','#456a30'],r:['#94886a','#625a4a','#363230'],sun:[1420,330,60,'#fffbe0',0],mist:'#f8fdea'},
 night:{s:['#04142c','#0c3a50','#1f6a72','#7ab89a'],m:['#2f6a78','#1f4f62','#143a4c'],f:['#1f5a50','#14433f','#0c2e30'],g:['#3f7a56','#285640','#173a30'],r:['#46606a','#2c4450','#16262f'],sun:[1500,190,74,'#f6f8e8',1],mist:'#8fd8c8'},
 red:{s:['#050a26','#122a5c','#3a4a86','#e09a5a'],m:['#2f4a7a','#1f3560','#142648'],f:['#1c4450','#12323e','#0a222c'],g:['#3f6a50','#26483c','#15302a'],r:['#4a4a66','#2e3048','#181a2c'],sun:[960,300,104,'#fff2c8',1],mist:'#ffb46a'}
})
const LANT=['#ff9a3a','#ffb84a','#ff7a3a','#ffd06a']
const lanternPic=i=>layer('sl'+i,120,150,()=>{c.translate(60,84);dot(0,-10,58,(()=>{const g=c.createRadialGradient(0,-10,4,0,-10,58);g.addColorStop(0,'#ffcf6acc');g.addColorStop(.4,'#ff9a3a55');g.addColorStop(1,'#ff8a2a00');return g})());blob([-17,18,-24,-12,-17,-40,17,-40,24,-12,17,18],grad(-20,-40,50,60,'#fff2b8',LANT[i],'#d9582a'),'#5a1a1a',2.4,.4);for(const u of [-7,7])line(u,-38,u*.8,16,'#a83a1e66',1.6);box(-14,15,28,5,'#8a3a1a','#3a0f12',1.6,2);dot(0,12,5,'#fff8d0')},1)
// n lanterns drift up, near ones bigger. k 0..1 how many of them are out
function skyLanterns(k,o={}){if(k<=.004)return;const N=54;for(let i=0;i<N;i++){const on=sat((k*N-i)/2);if(on<=0)continue;const z=.22+.78*rand(i*7+3)**1.6,w=1500,sp=9+20*z,y=1010-((rand(i*11)*w+T*sp)%w)*.98,x=((rand(i*5)*2300+(T*6*z+22*sin(T*.32+i))-cam.x*.09*z)%2300+2300)%2300-190,fl=.82+.18*sin(T*3.1+i*2);if(y<-90)continue;push(x,y,.07*sin(T*.7+i),.34+.92*z);alpha(on*fl*sat((1010-y)/120)*(o.a??1));c.drawImage(lanternPic(i%4),-60,-84,120,150);pop()}}
let LANTERNS=()=>0
function peaks(p,k){return layer('mt'+p+k,2600,540,()=>{const S=SKY[p],col=S.m[k],h=[400,300,190][k],n=[9,12,16][k] // tall rounded stone pillars with trees on their heads
 for(let i=-1;i<=n;i++){const x=(i+.5+.55*(rand(i*5+k)-.5))*2600/n,H2=h*(.45+.62*rand(i*9+k*7)),w=2600/n*(.26+.2*rand(i+k)),y=540-H2,q=(rand(i*4+k)-.5)*w*.4
  blob([x-w*1.25,548,x-w*1.02,540-H2*.4,x-w*.86,540-H2*.8,x-w*.42+q,y+H2*.02,x+w*.3+q,y,x+w*.8,540-H2*.78,x+w*1.04,540-H2*.36,x+w*1.3,548],vert(y,H2,col,S.m[min(2,k+1)]),null,2,.55)
  blob([x+w*.28+q,y+6,x+w*.8,540-H2*.78,x+w*1.04,540-H2*.36,x+w*1.3,548,x+w*.46,548,x+w*.36,540-H2*.42],'#0a08202a',null)
  for(let j=0;j<5;j++){const u=x-w*.7+j*w*.32,v=540-H2*(.72-.1*(j%3));curve([u,v,u+w*.05,v+H2*.14,u-w*.04,v+H2*.3],'#ffffff1e',3.4)}
  blob([x-w*.74+q*.6,y+H2*.2,x-w*.5+q,y+H2*.03,x-w*.1+q,y-H2*.035,x+w*.34+q,y-H2*.03,x+w*.66+q*.8,y+H2*.09,x+w*.8,y+H2*.24,x+w*.42,y+H2*.13,x+w*.1,y+H2*.19,x-w*.3,y+H2*.12],S.f[0],null);for(let j=0;j<12;j++){const v=(j+.5)/12*1.2-.6;dot(x+q*.8+v*w*1.05,y+H2*(.02+.34*v*v)-2,w*(.075+.05*rand(i+j*3)),S.f[0])}for(let j=0;j<7;j++)dot(x-w*.75+j*w*.24,540-H2*(.36+.1*(j%3)),w*(.05+.04*rand(j+i)),S.f[0]+'99')}})}
function grove(h,sd,col){return layer('gr'+round(h/16)+'_'+sd%7+col.join(''),h*1.1,h*1.16,()=>{c.translate(h*.55,h*1.12)
 for(let i=0;i<6;i++){const u=(i-2.5)*h*.055,l=h*(.72+.3*rand(sd*3+i)),b=(i-2.5)*h*.07+(rand(sd+i*5)-.5)*h*.14,P=[u,4,u+b*.2,-l*.36,u+b*.6,-l*.72,u+b*1.7,-l*.98,u+b*2.4,-l*.95],w=max(2.4,h*.021);curve(P,col[2],w+2.6);curve(P,col[i%2],w);for(let j=1;j<7;j++){const q=j/7;dot(u+b*.6*q*q*1.4,-l*q*.9,w*.62,col[2]+'99')}
  for(let j=0;j<13;j++){const q=.34+.66*j/12,X=u+b*(q<.72?.6*q/.72:mix(.6,2.1,(q-.72)/.28)),Y=-l*min(.98,q*1.02),d=j%2?1:-1;for(let m=0;m<3;m++){push(X,Y,(d>0?-.1:PI+.1)+d*(m*.42-.1)+(rand(sd+i+j)-.5)*.5);const L2=h*(.085+.05*rand(j+m));poly([0,0,L2*.4,-L2*.12,L2,0,L2*.4,L2*.12],col[(j+m)%2]);pop()}}}},1)}
function pine(x,y,h,sd,col){const v=grove(h,sd,col),H2=round(h/16)*16;c.drawImage(v,x-h*.55,y-h*1.12,h*1.1,h*1.16)}
function woods(p,k){const S=SKY[p];return layer('wd'+p+k,2800,420,()=>{const n=[64,46,34][k],h=[130,200,290][k],C=[[S.f[0],S.m[2],S.f[1]],[S.f[0],S.f[1],S.f[2]],[S.f[1],S.f[2],S.f[2]]][k]
 for(let i=0;i<n;i++)pine((i+rand(i*3+k))*2800/n,414,h*(.62+.6*rand(i*7+k)),i,C);box(0,404,2800,16,C[2])})}
function farPosts(o){POSTS.forEach(([x,s,k],i)=>{const on=beacons(i),S=SKY[pal],X=x-cam.x*.14*cam.z,Y=o+[-128,-104,-140,-96,-120][i];PS[i]=[X,Y-45*s]
 push(X,Y,0,s*(.8+.2*cam.z));blob([-30,50,-20,38,18,37,30,49,40,150,46,330,-46,330,-38,150],vert(38,290,S.f[0],S.m[2]),null);for(const d of [-1,1])curve([d*14,42,d*12,0,d*5,-34],S.f[1],4.4);blob([-13,-34,-18,-50,-9,-64,9,-64,18,-50,13,-34],S.f[1],null);poly([-27,-60,0,-80,27,-60,0,-66],S.f[2]);if(on>.03){dot(0,-49,8,'#ffd77a');lite(0,-49,46,'#ffc04a',on*(.75+.25*sin(T*2.3+i*2)))}pop()})}
function sky(p,o={}){
 pal=p;const S=SKY[p],dy=clamp((cam.y+260)*-.07,-40,150);c.drawImage(skyLayer(p),0,0,W,H)
 const st=o.stars??({night:1,violet:.7,red:1,dusk:0}[p]||0);if(st>0){push(0,dy*.5);alpha(st);c.drawImage(starLayer(),0,0);pop()}
 {const [x,y,r,co,k]=S.sun,X=x-cam.x*.03,Y=y+dy+(o.sunY??0),warm=p==='red';lite(X,Y,r*(k===1?4:6),warm?'#ffcf8a':k===1?'#a9c8ff':co,k===2?.25:.62);dot(X,Y,r,k===1?radial(X,Y,r*1.05,'#ffffff',warm?'#fff4cc':'#eef4ff',warm?'#f0c87a':'#b9cdee'):co);if(k===1)for(const [u,v,q] of [[-22,-14,13],[18,20,17],[26,-24,8]])dot(X+u*r/72,Y+v*r/72,q*r/72,warm?'#d9a85a55':'#a9bfe466')}
 const cl=layer('cloud'+(p==='storm'?1:0),800,520,()=>{c.translate(50,130);for(let i=0;i<26;i++){const u=rand(i*3),q=sin(u*PI);puff(90+520*u,150+34*rand(i*7)-60*q*rand(i),120+120*q,i,.5,p==='storm'?1:0)}})
 for(let i=0;i<7;i++){const z=.6+.7*rand(i*5+1),x=((rand(i*3)*2900+T*(5+9*z)*(1+storm*5)-cam.x*.05)%2900)-520;push(x,60+i*47+dy*.7,0,z*1.2,z);alpha((p==='storm'?.75:p==='night'||p==='red'?.18:.38)*(o.clouds??1));c.drawImage(cl,-50,-190);pop()}
 const hz=540+(-30-cam.y)*cam.z
 for(let k=0;k<3;k++){const f=[.06,.1,.14][k],s=.84+.16*cam.z,y=mix(840+dy*(1+k*.35),hz,.3+.2*k),m=peaks(p,k),w=2600*s;if(k===1)skyLanterns(LANTERNS());c.drawImage(m,960-w/2-cam.x*f*cam.z,y+24-540*s,w,540*s);if(k===2&&y<1080)box(0,y+20,1920,1064-y,S.m[2]);if(k===1)haze(y-40,170,S.mist,.3);if(k===2)farPosts(y-56)}
 for(let k=0;k<2;k++){const f=[.24,.42][k],s=(.7+.3*k)*(.55+.45*cam.z),y=mix(840+dy,hz,.62+.26*k)+18,m=woods(p,k),w=2800*s;let x=960-w/2-cam.x*f*cam.z;c.drawImage(m,x,y-414*s,w,420*s);if(y<1080)box(0,y,1920,1080-y+4,SKY[p].f[min(2,k+1)]);haze(y-30,130,S.mist,.3)}
}

// ===================== The watchtowers =====================
// World units: ground y=0, up is negative. Tower A stands left of the ravine, B on the far side, C to the west.
const RH=136,TW={A:{x:0,w:300,ld:-122},B:{x:960,w:240,ld:92},C:{x:-620,w:240,ld:92}}
let L=1,power=()=>1,stage=()=>1,twist={},lost={},burnt={} // twist: tower -> {rot,dx,dy}; lost: "B2" -> 0..1 fallen away
// room: tower, floor, kind, level it arrives, last level it stands
const PLAN=[['A',0,'gate',3],['A',1,'armory',3],['A',2,'shop',4],['A',3,'kitchen',6],['A',4,'radio',7],['A',5,'battery',11],
 ['B',0,'dock',5,9],['B',1,'bunk',5,9],['B',2,'cellar',6,9],['B',0,'pump',13],['B',1,'bunk2',13],['B',2,'tank',13],
 ['C',0,'garage',10],['C',1,'clinic',10],['C',2,'lift',10],['C',3,'green',13]]
const alive=r=>L>=r[3]&&L<=(r[4]??99),S1=r=>r[3]<L?1:stage(r[2])
const find=k=>PLAN.find(r=>r[2]===k&&alive(r))||PLAN.find(r=>r[2]===k)
const BR=[{id:'AB',a:'A',b:'B',f:2,x0:150,x1:840,from:5,to:8},{id:'AC',a:'A',b:'C',f:2,x0:-150,x1:-500,from:10,to:99},{id:'AB2',a:'A',b:'B',f:2,x0:150,x1:840,from:13,to:99}]
const sagAt=(b,u)=>4*(b.sag??(b.id==='AB'?34:b.id==='AC'?12:6))*u*(1-u)
function lights(){}
const lv0=()=>S?.lv||{}
// ---------- Materials ----------
function planks(x,y,w,h,a='#9a6238',b='#6d3f24',s=17){box(x,y,w,h,vert(y,h,a,b));for(let i=y+s;i<y+h;i+=s)line(x,i,x+w,i,'#2a141255',1.6);for(let i=0;i<w*h/2600;i++){const u=x+rand(i*7+w)*w,v=y+4+floor(rand(i*11)*h/s)*s;line(u,v,u,v+s-5,'#2a141244',1.5)}}
function log(x,y,w,r,col=['#c08a52','#8a5a34','#5a3622']){box(x,y-r,w,2*r,vert(y-r,2*r,...col),K,2.4,r*.6);for(let i=0;i<w/34;i++)line(x+10+i*34+8*rand(i),y-r*.3,x+26+i*34,y-r*.2,'#3a201688',1.5)}
function beam2(x,y,u,v,w,col='#a8703e'){line(x,y,u,v,K,w+4.4);line(x,y,u,v,col,w);line(x,y-w*.22,u,v-w*.22,'#ffffff26',w*.22)}
function lash(x,y,r=8){for(let i=-1;i<2;i++)line(x-r,y+i*4+2,x+r,y+i*4-2,'#e8d8a8',2.6);dot(x,y,r+1,null,'#3a201655',1.5)}
function stripes(x,y,w,h,a='#ffcf3a',b='#2a2436'){box(x,y,w,h,a,K,2);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.7)poly([x+i,y+h,x+i+h*.85,y+h,x+i+h*1.7,y,x+i+h*.85,y],b);pop()}
// a country's own flag, waving
function flagOf(n,x,y,w,o={}){const im=flags[n],m=7,h=w*.68;push(x,y);if(o.pole)line(0,4,0,-(o.pole),K,4.4),line(0,4,0,-o.pole,'#e0d0a8',2.2);const Y0=o.pole?-o.pole+1:0,d=o.d??1;c.scale(d,1)
 const P=i=>2.6*sin(T*5+(o.sd??0)-i*.8)*(i/m)*(w/34);c.beginPath();c.moveTo(0,Y0);for(let i=1;i<=m;i++)c.lineTo(i*w/m,Y0+P(i));for(let i=m;i>=0;i--)c.lineTo(i*w/m,Y0+h+P(i));c.closePath();paint('#fff',K,Math.max(1.8,w*.07));for(let i=0;i<m;i++){c.save();c.transform(1,(P(i+1)-P(i))/(w/m),0,1,0,0);const x0=i*w/m;c.drawImage(im,i*im.width/m,0,im.width/m,im.height,x0-.3,Y0+P(i)-x0*(P(i+1)-P(i))/(w/m),w/m+.6,h);c.restore()}pop()}
function flagLine(x0,y0,x1,y1,sag,list,w=26){wire(x0,y0,x1,y1,sag*2,K,2.6);const n=list.length;list.forEach((k,i)=>{const u=(i+.5)/n,x=mix(x0,x1,u),y=mix(y0,y1,u)+4*sag*u*(1-u);push(x,y,.08*sin(T*3+i));box(-w/2-1.4,-1,w+2.8,w*.68+2.8,K);c.drawImage(flags[k],-w/2,.4,w,w*.68);pop()})}
// ---------- Rooms ----------
const FLOORCO=['#b87c46','#74461f']
const shelf=(x,y,w,co='#8a5228')=>box(x,y,w,7,co,K,2)
function flame(x,y,w,h,sd=0){lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}}
let liftA=0,o_alarm=0
// new rooms are hoisted in from above on a rope; the ground floors rise out of the scaffold
function slide(r,s){if(s>=1)return[0,0,0];const e=1-s;return r[2]==='gate'||r[1]===0?[0,RH*e*.0,0]:[0,-560*e*e,.05*sin(e*9)*e]}
const twOf=t=>twist[t]||{}
function pushTower(t){const q=twOf(t),X=TW[t].x;push(X+(q.dx??0)+(q.px??0),(q.dy??0));c.rotate(q.rot??0);c.translate(-(q.px??0),0)}
// The same lean for a person standing on that tower
function onTower(x,y){for(const t of ['A','B','C']){const q=twist[t];if(!q||abs(x-TW[t].x)>TW[t].w/2+90||y>-6)continue;const p=q.px??0,u=x-TW[t].x-p,a=q.rot??0;return[TW[t].x+(q.dx??0)+p+u*cos(a)-y*sin(a),(q.dy??0)+u*sin(a)+y*cos(a),a]}return[x,y,0]}
const TINTS={A:['#c98a4e','#8a5530','#d9422e'],B:['#8fa6c4','#566a8e','#3c7fd0'],C:['#9ab87a','#5d7a4e','#2f9a5a']}
function ladder(x,y0,y1,o={}){const w=o.w??11;for(const [q,z] of [[K,6.4],['#d9a55a',3.4]]){line(x-w,y0,x-w,y1,q,z);line(x+w,y0,x+w,y1,q,z)}for(let v=min(y0,y1)+8;v<max(y0,y1);v+=14){line(x-w,v,x+w,v,K,5);line(x-w,v,x+w,v,'#e8c278',2.6)}}
// The first bamboo hut. It is carried up to the very top each time the tower grows.
const topOf=t=>{let m=0;for(const r of PLAN)if(r[0]===t&&alive(r)&&!(lost[t+r[1]]>0)){const s=S1(r);if(s>0)m=max(m,r[1]+(r[1]===0?s:E(0,1,s)))}return m}
const hutH=()=>max(2,topOf('A')) // in floors
const hutY=()=>-hutH()*RH-(L<3?0:2)
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
const tw_o={} // per level switches for the outside parts
function structure(o={}){
 for(const t of ['C','B','A']){
  const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>0),w=TW[t].w;if(t==='A'||R.length||t==='B'&&L>=9&&L<13){pushTower(t)
   if(t==='A'&&L<4){const h=2*RH;push();if(R.length){c.beginPath();c.rect(-400,-900,800,900-RH*(R.find(r=>r[1]===0)?S1(R.find(r=>r[1]===0)):0)-RH*(R.find(r=>r[1]===1)&&S1(R.find(r=>r[1]===1))>=1?1:0));c.clip()}stilts(h,w*.86);if((lv0().lad?.(T)??0)<h-30)ladder(0,-2-(lv0().lad?.(T)??0),-h);pop()}
   if(t==='B'&&L>=9&&L<13){push(0,-(twOf('B').dy||0));ruin(o);pop()}
   for(const r of R.sort((a,b)=>a[1]-b[1]))roomAt(r)
   if(t==='A')hut(hutY(),{dark:power(0,hutY())<.2,...(o.hut||{})})
   pop()}}
}
function structureFront(o={}){
 for(const t of ['C','B']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)),w=TW[t].w;if(!R.length)continue;pushTower(t)
  const f=topOf(t),y=-f*RH-4,all=PLAN.filter(r=>r[0]===t&&alive(r)).every(r=>S1(r)>=1);if(t==='B'){if(all||L<9||L>=13){if(!lv0().noroof?.(T))for(const x of [-w/2,w/2]){pole(x,y-74,y,7,['#c4d0e4','#7d8fb0','#3f4c70'],0)}rail2(-w/2-4,w/2+4,y,'#8fa6c4');if(!lv0().noroof?.(T))pointRoof(w,y-70,L>=13?['#6fd0b0','#2f8a78','#ffcf3a']:['#6f8fd0','#3a5296','#c9d6ee']);if(!lv0().noroof?.(T))flagOf(L>=13?'pl':'br',0,y-158,40,{pole:46,sd:2})}}
  else{rail2(-w/2-4,w/2+4,y,'#7dbf6a');box(-w/2-14,y-6,w+28,12,vert(y-6,12,'#f2f6fc','#9ab87a','#5d7a4e'),K,2.8,2);flagOf('ca',-w/2+8,y-20,40,{pole:64,sd:4})}pop()}
 pushTower('A');if(L>=4||L===3&&S1(find('armory'))>=1)aLadders();hutFront(hutY(),o.hut||{});pop()
}
function aLadders(){}
function innerLadders(){for(const t of ['A','B','C']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)).map(r=>r[1]);if(!R.length)continue;pushTower(t);for(const f of R)ladder(TW[t].ld,-f*RH-6,-(f+1)*RH-10,{w:10});pop()}}
// A ledge for a gun on the outside wall
// Hanging bridge. br: 0 whole … 1 broken; sway in px
const bridgeY=(b,x)=>{const u=sat((x-b.x0)/(b.x1-b.x0));return -b.f*RH-7+sagAt(b,u)}
// Hoisting rope and hook for the rooms that arrive
function deliveries(lv){for(const k in lv.build||{}){const r=find(k);if(!r)continue;const t=T-lv.build[k];if(t<0||t>1.9)continue;const s=S1(r),w=TW[r[0]].w,X=TW[r[0]].x,y=-(r[1]+1)*RH;if(r[1]>0&&s<1){const o=slide(r,s);for(const d of [-1,1])line(X+d*w*.45,y+o[1],X,y+o[1]-120,K,5),line(X+d*w*.45,y+o[1],X,y+o[1]-120,'#d9b06a',2.6);line(X,y+o[1]-120,X,y-2200,K,6);line(X,y+o[1]-120,X,y-2200,'#d9b06a',3);dot(X,y+o[1]-120,9,gold,K,3)}
  if(r[1]===0&&s<1)for(let i=0;i<8;i++)puff(X+(rand(i*3+floor(t*9))-.5)*w*1.1,-RH*s-10,40,i,.6);if(s>=1&&t<1.7){const q=t-.9;for(let i=0;i<14;i++){const u=X+(i%2?1:-1)*(w/2+90*rand(i)*(1-exp(-4*q)));puff(u,-r[1]*RH-10-24*rand(i+3)*q,34+60*q,i,.7*(1-q/.8))}sparkle(X,-(r[1]+.5)*RH,q*.7,16,'#ffe08a',3)}}}
// ---------- Parts that hang on the outside ----------
function collar(y,w,k=1){for(const d of [-1,1])for(let i=0;i<5;i++){push(d*(w/2),y+i*9-18,0,d,1);const l=(46+8*(i%2))*k;poly([0,-6,l,6+i*3,0,6],grad(0,0,l,0,'#c9a85a','#f4e0a0'),K,2.2);pop()}box(-w/2-10,y-22,w+20,13,'#b98f4c',K,2.6,3);for(let i=0;i<w/30;i++)lash(-w/2+8+i*30,y-15,5)}
function canopy(x,y,co=['#ff8a3a','#ffffff'],s=1){push(x,y,.08*sin(T*2.4+x*.01),s);for(const u of [-58,-22,22,58])line(u,-128,0,-30,K,2.6);c.beginPath();c.moveTo(-72,-126);c.bezierCurveTo(-64,-206,64,-206,72,-126);c.quadraticCurveTo(54,-138,36,-126);c.quadraticCurveTo(18,-138,0,-126);c.quadraticCurveTo(-18,-138,-36,-126);c.quadraticCurveTo(-54,-138,-72,-126);c.closePath();paint(co[0],K,3.6);c.save();c.clip();poly([-36,-120,-26,-190,0,-196,0,-120],co[1]);poly([36,-120,44,-190,80,-150,72,-120],co[1]);lite(-30,-176,50,'#ffffff',.4);c.restore();pop()}
// ===================== Weapons. Origin: floor under the mount; returns the muzzle =====================
// ===================== The bamboo look: canes, wicker, vines and leaves =====================
const BAM=['#f6dc88','#cf9f48','#8d6428'],JADE=['#c4dc74','#7dab46','#3f6b30'],WICK=['#f0c27c','#c2843f','#7c4a22'],DARKW=['#a8703a','#6f4220','#3f2412'],SILK=['#ff6a4a','#d9322e','#8a1a22']
// one cane, any direction: rounded light, rings, nothing straight-edged at the ends
function cane(x,y,u,v,r,col=BAM,o={}){const l=hypot(u-x,v-y),a=atan2(v-y,u-x);push(x,y,a);box(-2,-r,l+4,2*r,vert(-r,2*r,...col),K,o.ink??2.6,r*.6);const s=o.seg??max(24,r*4.2);for(let i=s*(.5+.3*rand(floor(x+y)));i<l-6;i+=s){line(i,-r,i,r,o.ring??'#5a3a14',2.6);line(i+3,-r*.9,i+3,r*.9,'#fff6c088',1.7)}line(6,-r*.42,l-8,-r*.42,'#fffbe055',r*.3);pop()}
const tie=(x,y,r=9,co='#a8452a')=>{for(let i=-1;i<2;i++)line(x-r,y+i*4+1.6,x+r,y+i*4-1.6,K,4.6);for(let i=-1;i<2;i++)line(x-r,y+i*4+1.6,x+r,y+i*4-1.6,co,2.8)}
function leaf(x,y,a,l,co='#7fb84a',ink=1.6){push(x,y,a);poly([0,0,l*.2,-l*.11,l*.55,-l*.12,l,0,l*.5,l*.1,l*.16,l*.08],co,K,ink);line(l*.08,0,l*.82,0,'#ffffff44',1);pop()}
// a fan of bamboo leaves; sways a little when it is live
function spray(x,y,a,s=1,n=5,sd=0,o={}){const cs=o.co||['#8ccc52','#5fa03c','#b0dc68','#4a8434'];for(let i=0;i<n;i++)leaf(x,y,a+(i-(n-1)/2)*.42+(o.sw??0)*sin(T*1.7+i+sd),(34+14*rand(sd+i*3))*s,cs[(i+sd)%4],o.ink??1.6)}
function vine(p,w=5,n=6,sd=0){curve(p,K,w+3.4);curve(p,'#5c7f35',w);curve(p,'#a5c25a66',w*.35);const m=p.length/2-1;for(let i=0;i<n;i++){const u=(i+.5)/n*m,k=min(m-1,floor(u)),f=u-k,x=mix(p[k*2],p[k*2+2],f),y=mix(p[k*2+1],p[k*2+3],f);push(x,y,(i%2?-.5:PI+.5)+(rand(sd+i)-.5));blob([0,0,7,-7,17,-5,20,1,10,7],i%3?'#6fae44':'#94c95a',K,1.5);pop()}}
// basket weave: over and under, in rows
function weave(x,y,w,h,col=WICK,n=13,m=9){box(x,y,w,h,vert(y,h,...col));for(let j=0,v=y;v<y+h;v+=m,j++)for(let u=x-(j%2)*n*.5;u<x+w;u+=n){box(u+1.2,v+1.2,n-2.4,m-2.4,(j+floor((u-x)/n))%2?'#ffffff22':'#2a120622',null,0,3);line(u+n*.94,v+1,u+n*.94,v+m-1,'#3a1c0a66',1.7)}for(let v=y;v<y+h;v+=m)line(x,v,x+w,v,'#3a1c0a55',1.5)}
// a wall of split canes side by side
function slats(x,y,w,h,col=BAM,n=15){box(x,y,w,h,col[1]);for(let u=x,i=0;u<x+w;u+=n,i++){box(u,y,n,h,hor(u,n,...col),'#3a200c77',1.3);const v=y+h*(.2+.6*rand(i*7+w));line(u,v,u+n,v,'#5a3a1499',2.2)}}
// ---------- The hanging rooms ----------
// outline of each room, right half: [height 0..1, half width as a share of the tower's half width]. sharp: corners stay corners
const PH=RH*.92
const SHAPE={
 stone:{p:[[0,1.03],[.26,1.02],[.56,.86],[.82,.55],[.98,.2]]},
 nest:{p:[[-.02,.44],[.1,.84],[.36,1.05],[.6,1.02],[.82,.72],[.97,.3]],twig:1},
 lantern:{p:[[0,.42],[.07,.42],[.26,.9],[.52,1.04],[.78,.86],[.95,.4],[1,.4]],sharp:1},
 onion:{p:[[0,.56],[.14,.92],[.36,1.04],[.58,.9],[.76,.5],[.9,.22],[1.06,.17]]},
 cage:{p:[[0,.84],[.46,.86],[.68,.8],[.88,.52],[1.02,.1]]},
 acorn:{p:[[0,.3],[.16,.68],[.44,.86],[.5,1.08],[.72,.94],[.92,.52],[1,.18]],sharp:1},
 boat:{p:[[0,.5],[.14,.98],[.34,1.14],[.42,.86],[.76,.78],[.96,.36]]},
 cocoon:{p:[[0,.36],[.12,.8],[.36,1.08],[.6,1.04],[.84,.66],[1,.2]]},
 jar:{p:[[0,.46],[.14,.72],[.46,1.04],[.72,.96],[.86,.58],[1,.62]]},
 wheel:{p:[[0,.34],[.1,.7],[.32,1],[.6,1.02],[.84,.7],[.98,.24]]},
 lotus:{p:[[0,.74],[.14,.98],[.4,1.1],[.66,.9],[.86,.46],[1.04,.06]],petal:1},
 cup:{p:[[0,.62],[.5,.8],[1,1]],sharp:1},
 shell:{p:[[0,1.14],[.14,1.1],[.42,.92],[.68,.64],[.86,.34],[.97,.1]]},
 bell:{p:[[0,1.1],[.1,.94],[.3,.76],[.62,.68],[.84,.48],[1,.12]]},
 leafy:{p:[[0,.3],[.14,.74],[.38,1.02],[.62,.88],[.84,.46],[1.06,.02]]}
}
function outline(k,W,g=0){const S=SHAPE[k],R=S.p.map(([u,f])=>[max(4,f*W-g),-u*PH+(u<=0?-g*.4:u>=.9?g*.9:0)]),p=[];for(const [x,y] of R)p.push(x,y);for(const [x,y] of R.slice().reverse())p.push(-x,y);
 c.beginPath();if(S.sharp){for(let i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[0],p[1]);c.closePath();return}
 // smooth sides, flat floor
 const n=R.length,Q=(i,s)=>{const q=R[clamp(i,0,n-1)];return[q[0]*s,q[1]]},h=.5/3*1.15;c.moveTo(-R[0][0],R[0][1]);c.lineTo(R[0][0],R[0][1])
 for(let i=0;i<n-1;i++){const a=Q(i-1,1),q=Q(i,1),r=Q(i+1,1),z=Q(i+2,1);c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}
 c.quadraticCurveTo(0,R[n-1][1]-(S.p[n-1][1]>.2?9:3),-R[n-1][0],R[n-1][1])
 for(let i=n-1;i>0;i--){const a=Q(i+1,-1),q=Q(i,-1),r=Q(i-1,-1),z=Q(i-2,-1);c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}
 c.closePath()}
const halfAt=(k,W,u)=>{const p=SHAPE[k].p;for(let i=1;i<p.length;i++)if(u<=p[i][0])return W*mix(p[i-1][1],p[i][1],(u-p[i-1][0])/(p[i][0]-p[i-1][0]));return W*p.at(-1)[1]}
const RIM=15
// the shell of a room: what it is made of on the outside. Centre x=0, floor y=0
function shellOf(k,W,m){ // m: [skin, colours, band]
 const [skin,col,band]=m;outline(k,W);c.save();paint(col[1],K,6);c.clip();const X=-W*1.3,B=W*2.6
 if(skin==='weave')weave(X,-RH-6,B,RH+12,col)
 else if(skin==='twig'){box(X,-RH-6,B,RH+12,vert(-RH,RH,...col));for(let i=0;i<150;i++){const a=(rand(i*3)-.5)*1.1+(rand(i*7)>.5?.25:-.25),x=X+rand(i*5)*B,y=-RH*rand(i*11);push(x,y,a);line(-34,0,34,0,K,5.6);line(-34,0,34,0,[col[0],col[1],col[2],'#e0b878'][i%4],3.4);pop()}}
 else if(skin==='stone'){box(X,-RH-6,B,RH+12,vert(-RH,RH,...col));for(let j=0;j<7;j++)for(let i=0;i<15;i++){const x=X+(i+(j%2)*.5)*B/14,y=-j*21-6;blob([x-13,y,x-10,y-11,x+3,y-14,x+13,y-7,x+12,y+4,x-4,y+6],[col[0],col[1],'#a3a08c','#848a80'][(i*3+j)%4],K,2);curve([x-7,y-8,x,y-11,x+7,y-8],'#ffffff55',2)}for(let i=0;i<26;i++){const x=X+rand(i*3)*B;blob([x-10,-RH*rand(i*7),x-4,-RH*rand(i*7)-6,x+9,-RH*rand(i*7)-2,x+5,-RH*rand(i*7)+5],'#6f9a3f',null)}}
 else if(skin==='slat')slats(X,-RH-6,B,RH+12,col,17)
 else if(skin==='leaf'){box(X,-RH-6,B,RH+12,vert(-RH,RH,...col));for(let j=5;j>=0;j--)for(let i=0;i<11;i++){const x=X+(i+(j%2)*.5)*B/10,y=-j*25;poly([x-17,y-28,x+17,y-28,x+15,y-6,x,y+9,x-15,y-6],[col[0],col[1],'#9ccb5a'][(i+j)%3],K,2);line(x,y-26,x,y+4,'#ffffff44',1.6)}}
 else if(skin==='scale'){box(X,-RH-6,B,RH+12,vert(-RH,RH,...col));for(let j=6;j>=0;j--)for(let i=0;i<13;i++){const x=X+(i+(j%2)*.5)*B/12,y=-j*21;c.beginPath();c.moveTo(x-13,y-20);c.lineTo(x+13,y-20);c.quadraticCurveTo(x+13,y+2,x,y+5);c.quadraticCurveTo(x-13,y+2,x-13,y-20);c.closePath();paint((i+j)%2?col[0]:col[1],K,2);line(x,y-18,x,y,'#3a1c0a44',1.4)}}
 else if(skin==='glaze'){box(X,-RH-6,B,RH+12,hor(X,B,...col));for(const v of [-38,-92]){box(X,v,B,9,'#fff0c8aa');for(let i=0;i<22;i++)poly([X+i*B/22,v-3,X+(i+.5)*B/22,v-14,X+(i+1)*B/22,v-3],'#fff0c899')}}
 if(band){const y=-RH*.5;for(const v of [-RH*.24,-RH*.76]){box(X,v-5,B,10,band,K,2);for(let u=X;u<X+B;u+=14)poly([u,v,u+7,v-4,u+14,v,u+7,v+4],'#ffe6a0')}}
 {const g=c.createLinearGradient(-W*1.2,0,W*1.2,0);g.addColorStop(0,'#1a0a1e88');g.addColorStop(.2,'#1a0a1e00');g.addColorStop(.72,'#1a0a1e00');g.addColorStop(1,'#1a0a1e99');box(X,-RH-6,B,RH+12,g)}
 c.restore();outline(k,W);paint(null,K,6)}
// ===================== Inside the hanging rooms. Centre x=0, floor y=0, ceiling about -128 =====================
const TERRA=['#f0a46a','#c0623a','#6e2c1e']
const rodH=(x,y,w,r=4)=>cane(x,y,x+w,y,r,BAM,{ink:2,seg:26})
const hang=(x,y,y2,co='#e0c890')=>{line(x,y,x,y2,K,3.6);line(x,y,x,y2,co,1.8)}
const legs=(x,w,y,h)=>{for(const u of [x+6,x+w-6]){line(u,y,u+(u<x+w/2?-5:5),y+h,K,8);line(u,y,u+(u<x+w/2?-5:5),y+h,'#c2843f',4.6)}}
const bench=(x,w,h=34,co=BAM)=>{legs(x,w,-h+5,h-8);cane(x-4,-h,x+w+4,-h,6,co,{seg:28})}
function basketB(x,y,w,h,o={}){const n=o.n??10;push(x,y);c.beginPath();c.moveTo(-w*.42,0);c.quadraticCurveTo(-w*.56,-h*.6,-w*.5,-h);c.lineTo(w*.5,-h);c.quadraticCurveTo(w*.56,-h*.6,w*.42,0);c.closePath();c.save();c.clip();weave(-w*.6,-h,w*1.2,h,o.co||WICK,n,n*.72);c.restore();paint(null,K,o.ink??2.6);box(-w*.54,-h-3,w*1.08,6.5,o.rim??'#f0d08a',K,o.ink??2.4,3);if(o.lid){c.beginPath();c.ellipse(0,-h-2,w*.52,h*.26,0,PI,TAU);c.closePath();paint(vert(-h*1.3,h*.3,'#f0c27c','#a8662f'),K,o.ink??2.4);dot(0,-h*1.27,w*.07,'#d9322e',K,1.8)}pop()}
function jarB(x,y,w,h,co=TERRA,lid='#d9322e'){push(x,y);blob([-w*.28,0,-w*.52,-h*.42,-w*.42,-h*.78,-w*.24,-h*.9,w*.24,-h*.9,w*.42,-h*.78,w*.52,-h*.42,w*.28,0],hor(-w/2,w,...co),K,2.8,.5);curve([-w*.46,-h*.5,0,-h*.42,w*.46,-h*.5],'#fff0c888',3);curve([-w*.44,-h*.34,0,-h*.26,w*.44,-h*.34],'#fff0c855',2);if(lid){blob([-w*.32,-h*.86,-w*.22,-h*1.06,w*.22,-h*1.06,w*.32,-h*.86,0,-h*.8],lid,K,2.4,.5);line(-w*.3,-h*.88,w*.3,-h*.88,'#f4dca0',3)}pop()}
function coil(x,y,r,n=4,co='#e0b870'){for(let i=0;i<n;i++){dot(x,y-i*4,r,null,K,7.5,r*.42);dot(x,y-i*4,r,null,co,4.4,r*.42)}}
function lampB(x,y,s=1,on=1,co=SILK){push(x,y,.06*sin(T*1.8+x),s);line(0,-24,0,-16,K,2.6);if(on>.1)lite(0,0,46,'#ffb347',.55*on);c.beginPath();c.ellipse(0,0,13,16,0,0,TAU);paint(on>.1?radial(0,0,17,'#fff2b0',co[0],co[1]):'#5a4a5a',K,2.3);for(const u of [-6,0,6])curve([u*.5,-15,u*1.25,0,u*.5,15],on>.1?'#8a1a2266':'#2a203055',1.5);box(-7,-19,14,5,'#e8b84a',K,1.8,2);box(-6,14,12,4,'#e8b84a',K,1.8,2);for(const u of [-3,0,3])line(u,18,u*1.3,27,'#ffce5a',1.8);pop()}
const paperWall=(a,b,ribs=9)=>{box(-190,-RH-8,380,RH+10,vert(-RH,RH,a,b));for(let i=-ribs;i<=ribs;i++)curve([i*8,-RH,i*20,-RH*.5,i*12,4],'#6a3a1a44',2.2);for(const v of [-34,-68,-102])line(-190,v,190,v,'#6a3a1a33',2)}
const POD={
 gate:{sh:'stone',m:['stone',['#c4c0aa','#8e8d80','#4c4e4c']],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#4c5a52','#26302e'));for(let i=0;i<40;i++){const x=-170+rand(i*3)*340,y=-120*rand(i*7);blob([x-14,y,x-9,y-10,x+8,y-9,x+14,y,x+3,y+7],i%2?'#5a6a60':'#3f4c46','#1c2422',1.8)}
   // the round moon door
   dot(-4,-52,49,'#2a1a16',K,4);dot(-4,-52,42,radial(-4,-52,44,'#e0a860','#a8662f','#5f3218'),K,3);for(let i=0;i<8;i++){const a=i*PI/4;push(-4,-52,a);blob([0,0,9,-13,0,-36,-9,-13],i%2?'#d9322e':'#f0c060',K,2);pop()}dot(-4,-52,8,'#ffe08a',K,2.4)
   basketB(82,0,42,30,{lid:1});basketB(112,0,34,25);basketB(-96,0,46,34,{lid:1,co:DARKW})},
  live(){lampB(56,-92,.9);lampB(-68,-98,.9)}},
 armory:{sh:'nest',m:['twig',['#c8945a','#94602f','#5f3a1e']],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#7a5230','#3c2414'));for(let i=0;i<60;i++){const a=(rand(i)-.5)*.9;push(-160+rand(i*3)*320,-128*rand(i*7),a);line(-24,0,24,0,'#2a160c77',4);line(-24,-1,24,-1,'#b8824888',1.6);pop()}
   // a fan of long poles with ribbons
   for(let i=0;i<7;i++){const a=(i-3)*.17;push(-78,-8,a);cane(0,0,0,-98,3.6,i%2?BAM:JADE,{ink:2,seg:22});poly([0,-98,14,-104,11,-92,20,-88,0,-86],SILK[0],K,1.6);pop()}basketB(-78,0,56,26,{co:DARKW})
   // three drums
   for(const [x,y,r] of [[22,0,24],[70,0,24],[46,-34,22]]){box(x-r,y-30,2*r,28,hor(x-r,2*r,'#ff7a52','#c8302a','#7a1620'),K,2.6,8);dot(x,y-30,r,'#fbeccb',K,2.6,r*.34);dot(x,y-30,r*.4,'#e0a060',null,0,r*.14);for(let i=0;i<5;i++)dot(x-r+5+i*(2*r-10)/4,y-21,2.4,'#ffd97a',K,1)}
   coil(114,-4,20,4)},
  live(){push(112,-116,.12*sin(T*1.4));hang(0,0,18);dot(0,34,17,radial(0,34,18,'#ffe9a0','#e0a030','#8a5214'),K,2.6);dot(0,34,6,'#f6cf6a',K,1.8);pop()}},
 shop:{sh:'lantern',m:['slat',BAM,'#c8302a'],
  in(W){paperWall('#ffe6ae','#e8a45a');
   for(let j=0;j<3;j++)cane(-138,-12-j*13,-52,-12-j*13,6.5,j%2?JADE:BAM,{seg:30});
   bench(12,112,38);legs(12,112,-34,30)
   for(const [x,k] of [[-96,0],[-70,1],[-44,2],[-18,0]]){hang(x,-120,-96);if(k===0){line(x,-98,x,-68,K,7);line(x,-98,x,-68,'#c2843f',4);box(x-11,-104,22,13,'#a8662f',K,2.2,3)}else if(k===1){blob([x-9,-96,x+9,-96,x+7,-64,x,-56,x-7,-64],'#d8dfe4',K,2);box(x-5,-104,10,12,'#a8662f',K,2)}else coil(x,-82,12,2)}
   // a half woven basket on the bench
   basketB(92,-44,50,26);for(let i=0;i<8;i++){const x=70+i*6.4;line(x,-70,x+(i-3.5)*2.4,-94-6*(i%3),K,3.8);line(x,-70,x+(i-3.5)*2.4,-94-6*(i%3),'#f0d08a',2)}},
  live(){lampB(28,-104,.95);for(let i=0;i<4;i++){const e=(T*1.6+i/4)%1;push(40+26*e*(i%2?1:-1),-46-26*sin(e*PI),T*7+i);curve([-6,0,0,-4,6,0],'#ffe9a8',2.4);pop()}}},
 kitchen:{sh:'onion',m:['glaze',TERRA],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#ffd9a0','#c87a4a'));for(let i=0;i<9;i++)curve([-170,-10-i*15,0,-18-i*15,170,-10-i*15],'#9a4a2a33',3)
   // clay stove with three mouths
   blob([-128,2,-126,-26,-108,-40,-34,-40,-18,-26,-16,2],vert(-42,44,'#d98652','#8f4228'),K,3,.35);for(const x of [-98,-46]){dot(x,-15,13,'#3a1410',K,2.6)}
   // a tower of bamboo steamers
   for(let j=0;j<4;j++){box(-70,-62-j*19,56,19,hor(-70,56,'#f8dfa0','#d2a050','#9a6a2c'),K,2.4,4);line(-68,-52-j*19,-16,-52-j*19,'#8a5a2466',2);for(let i=0;i<7;i++)line(-66+i*8,-60-j*19,-66+i*8,-46-j*19,'#8a5a2433',1.6)}c.beginPath();c.ellipse(-42,-120,30,9,0,PI,TAU);c.closePath();paint('#e0b060',K,2.4)
   bench(22,104,36);for(const [x,co] of [[42,'#7fb84a'],[64,'#94c95a'],[86,'#7fb84a']]){poly([x-10,-42,x+10,-42,x+7,-58,x-7,-58],co,K,2);line(x,-42,x,-58,'#f4e0a0',2.4);line(x-9,-50,x+9,-50,'#f4e0a0',2.4)}jarB(114,-41,24,28,['#8fd0c0','#3f8a80','#1f4a4a'],0)
   // gourds, corn and ladles on a bent rod
   curve([0,-104,56,-116,126,-88],K,9);curve([0,-104,56,-116,126,-88],'#d8a84c',5.4);for(const [i,x] of [14,34,54,76,98,116].entries()){const y=-107-(i===2?5:i===1||i===3?3:-6*(i>3)*(i-3));if(i%3===0){hang(x,y,y+9);dot(x,y+17,6,'#f0a04a',K,1.8);dot(x,y+29,9,'#f0a04a',K,2)}else if(i%3===1){hang(x,y,y+8);blob([x-6,y+8,x+6,y+8,x+5,y+28,x,y+34,x-5,y+28],'#ffd24a',K,2);poly([x-7,y+10,x,y+2,x+7,y+10,x,y+16],'#7fb84a',K,1.5)}else{hang(x,y,y+22);dot(x,y+29,8,'#8a5228',K,2)}}},
  live(){for(const x of [-98,-46])flame(x,-7,17,17,x);blob([-122,-68,-124,-52,-114,-40,-84,-40,-74,-52,-76,-68],vert(-68,28,'#b8623a','#5f2618'),K,2.8,.4);dot(-99,-68,24,'#8f4228',K,2.8,6.5);dot(-99,-68,20,'#ff7a2a',K,1.8,4.6);for(let i=0;i<3;i++){const e=(T*1.1+i/3)%1;dot(-110+i*11,-69,2.6+3*e,'#ffb46a','#c94a1a',1.2,1.5+1.6*e);puff(-108+i*9+4*sin(T*2+i),-76-44*e,13+20*e,i,.4*(1-e))}for(let i=0;i<4;i++){const e=(T*.7+i/4)%1;puff(-52+i*8,-124-20*e,14+16*e,i,.4*(1-e))}}},
 radio:{sh:'cage',m:['weave',['#ffd97a','#dca03a','#8a5a1c'],'#2f8a78'],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#2f7a78','#143c44'));for(let i=-6;i<=6;i++)curve([i*8,-RH-2,i*21,-RH*.68,i*21,4],'#e8b84a99',3.4)
   // the painted silk map
   rodH(-120,-112,112,5);box(-114,-108,100,72,vert(-108,72,'#fbf0d0','#ecd6a0'),K,2.4);for(const [x,h] of [[-96,26],[-74,38],[-50,30],[-30,20]])blob([x-14,-44,x-10,-44-h*.7,x,-44-h,x+10,-44-h*.7,x+14,-44],'#7fae92','#3f6a5a',1.6);curve([-64,-38,-58,-52,-68,-66,-54,-84],'#4aa0c8',4);for(const [x,y] of [[-96,-76],[-74,-88],[-42,-80],[-28,-66]])dot(x,y,3.6,'#ff6a3a',K,1.2);rodH(-120,-34,112,5);for(const x of [-116,-12])line(x,-30,x,-18,'#d9322e',3)
   // speaking tubes: canes that end in flowers
   for(let i=0;i<5;i++){const x=28+i*20,h=44+[18,34,46,30,12][i];cane(x,0,x,-h,5,i%2?JADE:BAM,{seg:26,ink:2.2});for(let j=0;j<5;j++){push(x,-h-4,-PI/2+(j-2)*.55);blob([0,0,7,-6,17,0,7,6],['#ff8a5a','#ffd24a','#ff7aa0'][i%3],K,1.6);pop()}dot(x,-h-4,4.4,'#5a2a1a',K,1.4)}box(16,-20,112,11,'#a8662f',K,2.4,4)},
  live(){ // two message birds on the perch
   for(const [i,x] of [52,96].entries()){const y=-112+2*sin(T*2+i),f=(T+i*1.7)%4<.4?1:0;push(x,y,0,i?-1:1,1);blob([-12,0,-8,-9,4,-10,11,-4,8,5,-4,6],i?'#ff9a4a':'#5ac0e8',K,2);poly([-12,-1,-23,3,-11,5],i?'#d9622e':'#2f80b0',K,1.6);dot(6,-10,6.5,i?'#ffb46a':'#8fdcf4',K,1.9);poly([11,-11,18,-9,11,-7],'#ffd24a',K,1.4);dot(8,-11,1.5,K);if(f)blob([-4,-6,-14,-20,4,-9],i?'#d9622e':'#2f80b0',K,1.6);pop()}cane(30,-106,118,-106,3,BAM,{ink:1.8});for(let i=0;i<4;i++)lite([-96,-74,-42,-28][i],[-76,-88,-80,-66][i],9,'#ff8a3a',.5+.5*sin(T*4+i*2))}},
 battery:{sh:'acorn',m:['scale',['#ffb95a','#df6a34','#7c2a1c']],
  in(W){box(-190,-RH,380,RH,vert(-RH,RH,'#4a2a6a','#8a3a5a'));for(let i=0;i<26;i++)dot(-150+rand(i*3)*300,-124*rand(i*7),1.6,'#ffe9b088')
   // kites rolled and standing, one spread open
   poly([-104,-112,-66,-76,-104,-34,-142,-76],'#ffcf4a',K,3);poly([-104,-112,-66,-76,-104,-76],'#ff7a4a',K,2);poly([-104,-34,-142,-76,-104,-76],'#ff7a4a',K,2);curve([-104,-34,-94,-20,-108,-8],'#d9322e',3)
   for(let i=0;i<4;i++){push(-46+i*13,-4,(i-1.5)*.1);box(-5,-66,10,66,['#ff6a5a','#5ac0e8','#ffd24a','#8fdc6a'][i],K,2,4);line(-5,-46,5,-46,'#fff8',3);line(-5,-20,5,-20,'#fff8',3);pop()}basketB(-27,0,60,26)
   bench(26,92,30);jarB(44,-35,24,30,['#ffd97a','#c88a2a','#7a4a14'],'#d9322e');for(let i=0;i<3;i++)basketB(74+i*18,-35,16,16,{n:6,ink:2})},
  live(){for(const [i,x] of [10,38,66,94].entries())lampB(x,-104+6*(i%2),.78,1,i%2?['#ffd24a','#e8902a','#8a4a14']:SILK)}},
 dock:{sh:'boat',m:['weave',WICK,'#2f7fb0'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#4a90a8','#1f4a62'));for(let i=0;i<6;i++)curve([-140,-16-i*20,-70,-22-i*20,0,-16-i*20,70,-22-i*20,140,-16-i*20],'#ffffff1c',3)
   for(let j=0;j<3;j++){c.beginPath();c.ellipse(-52,-16-j*17,48-j*4,18,0,0,PI);c.closePath();c.save();c.clip();weave(-104,-18-j*17,104,24,j%2?DARKW:WICK,9,6);c.restore();paint(null,K,2.8);line(-100+j*4,-16-j*17,-4-j*4,-16-j*17,K,7);line(-100+j*4,-16-j*17,-4-j*4,-16-j*17,'#f0d08a',3.8)}
   for(const [x,a] of [[24,-.12],[42,.06]]){push(x,0,a);line(0,0,0,-86,K,7);line(0,0,0,-86,'#d8a84c',4);blob([-8,-82,8,-82,9,-104,0,-114,-9,-104],'#e0b060',K,2.2);pop()}coil(76,-5,20,5);coil(78,-60,11,2,'#fbeccb')},
  live(){lampB(60,-98,.85,power(960,-60))}},
 bunk:{sh:'cocoon',m:['leaf',JADE],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#c8e08a','#5f8f4a'));for(let i=0;i<9;i++)curve([-140+i*34,-RH,-128+i*32,-60,-140+i*34,0],'#3f6a3055',2.4)
   for(const [x,y,co,s] of [[-58,-14,'#4a90d0',1],[52,-14,'#ff8a4a',1],[-2,-74,'#d96aa0',.86]]){push(x,y,0,s);for(const d of [-1,1])line(d*30,-10,d*6,-60,K,4),line(d*30,-10,d*6,-60,'#e8d090',2);blob([-42,-20,-38,2,-18,12,18,12,38,2,42,-20],vert(-20,32,...WICK),K,2.8,.4);for(let i=0;i<6;i++)line(-34+i*13,-14,-30+i*12,8,'#5a301877',2);blob([-34,-20,-20,-29,20,-29,36,-20,30,-10,-30,-10],co,K,2.4,.5);dot(-26,-25,9,'#fff6e0',K,2,6);pop()}},
  live(){lampB(62,-96,.8,power(960,-200))}},
 cellar:{sh:'jar',m:['glaze',['#b8926a','#80583a','#43291c'],'#c88a2a'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#6a5a6e','#33283c'));jarB(-74,0,48,58);jarB(-26,0,44,50,['#8fc0a0','#4a806a','#264438'],'#ffd24a');jarB(-50,-54,38,44,['#ffd08a','#c88a3a','#7a4a1c'],'#3f8a80')
   // big kegs of split cane, lying down
   for(const [x,y] of [[36,-22],[80,-22],[58,-60]]){dot(x,y,21,'#c2843f',K,3);for(let i=0;i<8;i++){const a=i*PI/4;line(x+6*cos(a),y+6*sin(a),x+18*cos(a),y+18*sin(a),'#5a301866',2)}dot(x,y,14.5,null,'#f0d08a',3.4);dot(x,y,4.6,'#ffe08a',K,1.8)}},
  live(){lampB(0,-104,.85,power(960,-300))}},
 pump:{sh:'wheel',m:['slat',JADE],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#8fd8d0','#3a7f8a'));cane(-110,-104,-30,-94,7,BAM);cane(56,0,56,-120,7,JADE);cane(84,0,84,-120,7,JADE);for(const y of [-30,-84])tie(56,y),tie(84,y);box(-104,-16,90,16,'#2f80b0',K,2.6,4);line(-100,-12,-18,-12,'#bff2ff',3)},
  live(){const a=T*1.5;push(-22,-60,a);for(let i=0;i<8;i++){const q=i*PI/4;line(0,0,44*cos(q),44*sin(q),K,7);line(0,0,44*cos(q),44*sin(q),'#d8a84c',4)}dot(0,0,44,null,K,9);dot(0,0,44,null,'#e8c068',5);for(let i=0;i<8;i++){push(46*cos(i*PI/4),46*sin(i*PI/4),i*PI/4);box(-7,-8,13,16,'#a8662f',K,2,2);pop()}dot(0,0,8,'#d9322e',K,2.4);pop();for(let i=0;i<5;i++){const e=(T*1.4+i/5)%1;dot(-32-10*e,-94+80*e*e,3.4,'#cff4ff','#3f8fd0',1)}}},
 bunk2:{sh:'cocoon',m:['weave',WICK,'#5f9a3c'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#ffe0b0','#d08a5a'));for(let i=0;i<7;i++)curve([-140,-120+i*18,0,-112+i*18,140,-120+i*18],'#8a4a2a33',2.6)
   for(const [x,co] of [[-54,'#ff8aa4'],[52,'#8fb8ff']]){for(let i=-3;i<=3;i++){push(x+i*12,-8,i*.24);blob([-10,2,-12,-26,0,-44,12,-26,10,2],i%2?co:'#fff0e8',K,2.2);pop()}blob([x-46,2,x-42,-18,x,-24,x+42,-18,x+46,2],co,K,2.8,.4);dot(x-22,-21,11,'#fff6e0',K,2,7)}hang(0,-128,-96);dot(0,-84,14,'#fff0c0',K,2.4)},
  live(){lampB(0,-92,.9)}},
 tank:{sh:'cup',m:['slat',BAM,'#2f7fb0'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#5a9ab0','#23506a'));for(const x of [70,92]){hang(x,-124,-86);blob([x-9,-88,x+9,-88,x+7,-68,x-7,-68],'#c2843f',K,2.2);line(x+8,-84,x+12,-108,K,4)}},
  live(){const y=-104;c.save();c.beginPath();c.roundRect(-96,y-6,150,102,34);c.clip();box(-96,y+6,150,96,vert(y,96,'#8ff0f0','#1f7ab0'));blob([-104,y+8,-70,y+2+3*sin(T*2),-30,y+8+3*sin(T*2+2),10,y+3+3*sin(T*2+4),60,y+8,60,y+20,-104,y+20],'#d9fffb');for(let i=0;i<7;i++){const e=(T*.5+i/7)%1;dot(-80+i*19,-10-78*e,2.6+2.4*rand(i),'#ffffffaa')}for(const [i,x] of [-60,-10,28].entries()){push(x+6*sin(T+i),-46-14*i+4*sin(T*1.4+i),0,i%2?-1:1,1);blob([-13,0,-4,-7,11,0,-4,7],['#ff8a4a','#ffd24a','#ff6a7a'][i],K,1.8);poly([-12,0,-21,-6,-21,6],['#ff8a4a','#ffd24a','#ff6a7a'][i],K,1.6);dot(5,-1.4,1.6,K);pop()}c.restore();c.beginPath();c.roundRect(-96,y-6,150,102,34);paint(null,K,9);c.beginPath();c.roundRect(-96,y-6,150,102,34);paint(null,'#e8c068',4.6)}},
 garage:{sh:'shell',m:['scale',['#a8c868','#6a9a4a','#34552f']],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#5a7a4a','#2c4230'));for(const [x,y,r] of [[-84,-22,23],[-52,-14,15],[96,-20,20]]){dot(x,y,r,null,K,10);dot(x,y,r,null,'#e0b060',6);for(let i=0;i<6;i++){const a=i*PI/3;line(x,y,x+r*cos(a),y+r*sin(a),'#a8662f',3)}dot(x,y,5,'#d9322e',K,2)}bench(-26,92,34);basketB(-8,-39,30,18);basketB(26,-39,26,22,{co:DARKW});push(52,-46,-.5);line(0,0,0,-24,K,6);line(0,0,0,-24,'#c2843f',3.4);box(-9,-32,18,11,'#a8662f',K,2,3);pop()
   curve([-60,-92,0,-112,60,-92],K,8);curve([-60,-92,0,-112,60,-92],'#d8a84c',4.6);for(const x of [-34,-8,20,44]){hang(x,-103,-84);coil(x,-78,8,1)}},
  live(){lampB(0,-86,.85)}},
 clinic:{sh:'lotus',m:['leaf',['#ffd9e0','#f29ab0','#b04a72']],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#fff2dc','#f0c8b0'));
   // drawers full of herbs
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=-112+i*21,y=-88+j*21;box(x,y,20,20,(i+j)%2?'#c2843f':'#d89a52',K,2,2);dot(x+10,y+12,2.2,'#ffe08a',K,1);leaf(x+4,y+7,-.3,12,['#6fae44','#e8705a','#ffce5a'][(i*2+j)%3],1)}
   // a rocking bed of rattan
   push(-8,-5,0,.9);curve([8,-4,34,3,76,3,104,-6],K,9);curve([8,-4,34,3,76,3,104,-6],'#c2843f',5);blob([4,-34,16,-14,60,-10,92,-14,108,-28,102,-8,60,2,14,-4],vert(-34,36,...WICK),K,2.8,.4);blob([28,-18,50,-26,92,-20,96,-10,30,-8],'#5fc0a0',K,2.4,.5);dot(20,-27,10,'#fff',K,2,7);pop()
   // the sign: a leaf cross on a paper moon
   dot(34,-86,24,'#fffdf0',K,3);for(let i=0;i<4;i++){push(34,-86,i*PI/2);blob([0,0,7,-8,0,-19,-7,-8],'#5fae4a',K,1.8);pop()}dot(34,-86,4,'#ffd24a',K,1.4)
   for(const [i,x] of [-84,-64,72,92].entries()){hang(x,-122,-108);for(let k=0;k<3;k++)leaf(x,-108,PI/2+(k-1)*.4,24,i%2?'#8fb84a':'#c88ad0',1.4)}},
  live(){const q=.35*sin(T*3);blob([-34,-14,-30,0,-6,0,-2,-14],'#9aa8a0',K,2.4,.4);push(-18,-12,q);line(0,0,8,-26,K,7);line(0,0,8,-26,'#e0d8c0',4);pop()}},
 lift:{sh:'bell',m:['weave',['#f0c27c','#c2843f','#7c4a22'],'#c8302a'],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#a8744a','#5a3620'));for(let i=0;i<6;i++)line(-120,-10-i*22,120,-10-i*22,'#2a120a33',3);box(-92,-26,56,26,hor(-92,56,'#e0b060','#a8662f','#6a3a1a'),K,2.6,6);for(let i=0;i<6;i++)line(-84+i*8,-25,-84+i*8,-1,'#fbeccb',3)
   hang(-64,-124,-26);box(-34,-92,44,28,'#fbf0d0',K,2.4,4);poly([-22,-72,-12,-88,-2,-72],'#5fae4a',K,1.8)},
  live(){const a=liftA*.05,peg=(x,y,r,a,n,co)=>{push(x,y,a);for(let i=0;i<n;i++){const q=i*TAU/n;line(r*.8*cos(q),r*.8*sin(q),(r+6)*cos(q),(r+6)*sin(q),K,8);line(r*.8*cos(q),r*.8*sin(q),(r+5)*cos(q),(r+5)*sin(q),'#f0d08a',4.6)}dot(0,0,r,co,K,3);for(let i=0;i<4;i++)line(0,0,r*.8*cos(i*PI/2),r*.8*sin(i*PI/2),'#5a301888',4);dot(0,0,r*.26,'#d9322e',K,2);pop()};peg(28,-58,26,a,9,'#c2843f');peg(66,-32,17,-a*1.5,6,'#e0b060');lampB(-14,-112,.7)}},
 green:{sh:'leafy',m:['leaf',['#b8e070','#6fb04a','#33692f']],
  in(W){box(-150,-RH,300,RH,vert(-RH,RH,'#e8f8b8','#8fc46a'));for(let i=-4;i<=4;i++)curve([i*6,-RH,i*26,-60,i*20,0],'#5f8f3a66',3);for(const y of [-44,-80])line(-130,y,130,y,'#c89a4488',4)
   for(const [i,x] of [-86,-46,-6,34,74].entries()){basketB(x,0,32,20,{n:8});vine([x,-20,x+8*(i%2?1:-1),-48,x,-78,x+10,-104],4,7,i*5);for(let k=0;k<3;k++)dot(x+(k%2?12:-11),-38-k*22,6.4,['#ff5a3a','#ffb52e','#ff5a3a'][k],K,1.8)}},
  live(){for(let i=0;i<4;i++){const e=(T*.8+i/4)%1;for(let j=0;j<3;j++)line(-78+i*48+j*8,-118+44*e,-78+i*48+j*8,-110+44*e,'#bfeeff',2)}for(let i=0;i<2;i++){const a=T*1.2+i*3;push(60*sin(a*.7),-70+20*cos(a),0,.5+.5*abs(sin(T*12)),1);blob([0,0,-9,-8,-8,6],i?'#ff9ad0':'#ffe06a',K,1.4);blob([0,0,9,-8,8,6],i?'#ff9ad0':'#ffe06a',K,1.4);pop()}}}
}
const podW=r=>TW[r[0]].w/2
const PM=[300,60] // room picture: margin at the sides and above
function podTrim(k,W){ // what sticks out of the outline: twigs, collars, rings, tassels
 const S=P2=>halfAt(k,W,P2)
 if(k==='nest')for(let i=0;i<46;i++){const u=rand(i*3)*.95,d=i%2?1:-1,x=d*S(u),a=(d>0?0:PI)+(rand(i*7)-.5)*1.5,l=16+22*rand(i*5);push(x-d*8,-u*PH,a);line(0,0,l,0,K,6);line(0,0,l,0,['#c8945a','#94602f','#e0b878'][i%3],3.4);pop()}
 if(k==='lantern'){for(const [v,h] of [[-PH-4,13],[-9,13]]){box(-W*.46,v,W*.92,h,'#d9322e',K,3.4,3);for(let i=0;i<9;i++)dot(-W*.4+i*W*.1,v+h/2,2.4,'#ffd97a')}}
 if(k==='cage'){for(let i=-4;i<=4;i++)curve([i*W*.2,0,i*W*.205,-PH*.5,i*W*.17,-PH*.76,i*W*.02,-PH*1.02],Math.abs(i)===4?'#8a5a1c':'#8a5a1c00',4);dot(0,-PH-12,11,null,K,8);dot(0,-PH-12,11,null,'#e8c068',4.6)}
 if(k==='onion'){box(-W*.24,-PH*1.1,W*.48,10,'#d9322e',K,3,4)}
 if(k==='acorn'){line(0,-PH,16,-PH-18,K,13);line(0,-PH,16,-PH-18,'#8a5228',8);for(const d of [-1,1])leaf(d*4,-PH-2,d>0?-.3:PI+.3,42,'#8cbc4a',2.4)}
 if(k==='jar'){box(-W*.68,-PH-5,W*1.36,12,'#f0d08a',K,3.2,5)}
 if(k==='shell')for(const d of [-1,1])blob([d*W*1.02,-4,d*W*1.3,-10,d*W*1.36,2,d*W*1.1,6],'#a8c868',K,3,.4)
 if(k==='boat')for(const d of [-1,1])curve([d*W*.86,-PH*.42,d*W*1.12,-PH*.4,d*W*1.3,-PH*.56],K,12),curve([d*W*.86,-PH*.42,d*W*1.12,-PH*.4,d*W*1.3,-PH*.56],'#f0d08a',7)
 if(k==='bell'){dot(0,-PH-4,11,'#d9322e',K,3)}
 if(k==='leafy'){curve([0,-PH*1.02,8,-PH*1.12,22,-PH*1.16],K,10);curve([0,-PH*1.02,8,-PH*1.12,22,-PH*1.16],'#6fb04a',5.6)}
 if(k==='cup'){poly([-W*1.02,-PH,W*1.02,-PH,W*1.02,-PH-9,-W*1.02,-PH-9],'#f6dc88',K,3.2)}
 if(k==='stone')for(const [x,u] of [[-.92,.16],[.9,.24],[-.6,.72],[.42,.88]]){for(let i=0;i<5;i++)dot(x*W+(i-2)*9,-u*PH-5+4*abs(i-2),8,i%2?'#6f9a3f':'#8fbc52',K,1.8)}
}
function podPic(r){const P=POD[r[2]],W=podW(r),w=W*2.7,h=RH+46;return layer('pod_'+r[2],w,h,()=>{c.translate(w/2,RH+26)
 if(P.sh==='nest')podTrim('nest',W);shellOf(P.sh,W,P.m);if(P.sh!=='nest')podTrim(P.sh,W);if(SHAPE[P.sh].petal)for(const d of [-1,1])for(const [x,a,l] of [[.98,.5,58],[1.06,.95,46]]){push(d*W*x,-34,d*a);blob([-16,0,-19,-l*.6,0,-l,19,-l*.6,16,0],vert(-l,l,'#ffe6ea','#f29ab0'),K,3);pop()}
 outline(P.sh,W,RIM);c.save();c.clip();push(0,0,0,.93,.93);P.in(W);pop();const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#1a0a1e80');g.addColorStop(.32,'#1a0a1e00');box(-W*1.3,-RH-8,W*2.6,RH+10,g);outline(P.sh,W,RIM);paint(null,'#1a0a1e55',14);c.restore();outline(P.sh,W,RIM);paint(null,K,4.4);outline(P.sh,W,RIM-3.4);paint(null,'#ffe9b077',2)
 },2)}
// ===================== The hanging towers =====================
const BAND={A:['#ff8a3a','#d9322e'],B:['#5ac0d8','#2f7fb0'],C:['#b0dc68','#4f9a3c']}
// one storey of the living trunk: two giant canes behind the pod, a creeper round one of them
function trunkPic(t,odd){const W=TW[t].w/2,w=W*2+150;return layer('trunk'+t+odd,w,RH+60,()=>{c.translate(w/2,RH+30)
 for(const d of [-1,1]){cane(d*W*.8,16,d*W*.8,-RH-16,13,odd===(d>0?1:0)?JADE:BAM,{seg:46,ink:3.2});cane(d*W*.34,16,d*W*.34,-RH-16,10,BAM,{seg:40,ink:3})}
 const d=odd?1:-1;vine([d*(W*.8-16),10,d*(W*.8+17),-24,d*(W*.8-15),-58,d*(W*.8+17),-92,d*(W*.8-12),-RH-6],5,8,odd*9+W);spray(-d*(W*.8+8),-RH*.74,d>0?PI+.5:-.5,1.15,5,odd*3+2);spray(d*(W*.8+12),-RH*.3,d>0?-.35:PI+.35,.95,4,odd*5+1)},2)}
function deckPic(w,t,late){return layer('deck'+w+t+late,w+80,60,()=>{c.translate((w+80)/2,18);const X=w/2+16,co=BAND[t]||BAND.A
 for(let i=0;i<6;i++){const a=-X+16+i*(2*X-32)/6,b=a+(2*X-32)/6;wire(a,6,b,6,15,K,5);wire(a,6,b,6,15,'#e8cf8a',2.6)}
 cane(-X+8,9,X-8,9,4.4,JADE,{seg:44,ink:2});cane(-X,-1,X,-1,6.4,['#e0bc6a','#a87a34','#6a4820'],{seg:38});for(const d of [-1,1])tie(d*(X-26),0,7,late?co[1]:'#a8452a')
 for(const d of [-1,1]){dot(d*X,0,8.4,'#f6dc88',K,2.6);dot(d*X,0,3.4,'#8d6428');if(late){line(d*(X-8),6,d*(X-8),20,co[1],3);poly([d*(X-8)-6,18,d*(X-8)+6,18,d*(X-8)+4,38,d*(X-8)-4,38],co[0],K,2)}else leaf(d*(X-4),6,PI/2+d*.5,26,'#7fb84a')}},2)}
function deck(y,w,t,late){c.drawImage(deckPic(w,t,late),-(w+80)/2,y-18,w+80,60)}
function roomAt(r){ // drawn with x=0 at the middle of its tower
 const w=TW[r[0]].w,W=w/2,s=S1(r),y=-r[1]*RH,g=lost[r[0]+r[1]]??0;if(s<=0)return
 const [sx,sy,sr]=slide(r,s),low=r[1]===0&&g>0,B=r[0]==='B',tp=trunkPic(r[0],r[1]%2),tw=w+150;if(!g){push();alpha(min(1,s*3));c.beginPath();c.rect(-tw/2,y-RH*(r[1]===0?s:1)-34,tw,RH*(r[1]===0?s:1)+44);c.clip();c.drawImage(tp,-tw/2,y-RH-30,tw,RH+60);pop()}
 push(sx+(g&&!low?(B?-(320+20*r[1]):r[1]%2?90:-60)*g:0),sy+(g&&!low?(r[1]*RH+420)*g*g:low?-(twOf(r[0]).dy||0):0),sr+(g&&!low?(B?-1.1:.7*(r[1]%2?1:-1))*g:0));if(low)c.scale(1+.1*g,1-.97*g);if(g)alpha(1-E(.75,1,g))
 if(r[1]===0&&s<1){c.beginPath();c.rect(-w,y-RH*s,2*w,RH*s+12);c.clip()}
 if(g)c.drawImage(tp,-tw/2,y-RH-30,tw,RH+60)
 push(0,y);const pw=W*2.7,P=POD[r[2]],sway=s>=1&&!g?.006*sin(T*1.1+r[1]*1.9+(B?2:0)):0;c.translate(0,-RH);c.rotate(sway);c.translate(0,RH)
 c.drawImage(podPic(r),-pw/2,-RH-26,pw,RH+46)
 c.save();outline(P.sh,W,RIM+1);c.clip();P.live?.(W);const b=burnt[r[2]]??0;c.restore();if(b>0){outline(P.sh,W,0);paint(`rgba(20,8,14,${.75*b})`,null)}
 const p=power(TW[r[0]].x,y-RH/2);if(p<.98){push();alpha(.68*(1-p));outline(P.sh,W,0);paint('#070a24',null);pop()}else lite(0,-RH*.55,W*1.25,'#ffc06a',.2,RH*.8)
 pop();frameOf(r);pop()}
function frameOf(r){const t=r[0],w=TW[t].w,y=-r[1]*RH,late=L>=10||t==='C'||t==='B'&&L>=13?1:0;deck(y,w,t,late);deck(y-RH,w,t,late)
 for(const d of [-1,1]){const x=d*(w/2+4);curve([x,y-RH+6,d*w*.36,y-RH+20,d*w*.2,y-RH+30],K,6.4);curve([x,y-RH+6,d*w*.36,y-RH+20,d*w*.2,y-RH+30],'#e0b870',3.6);if(L>=4&&r[1]>0){dot(x,y,9,late?BAND[t][1]:'#c2843f',K,2.6);dot(x,y,3.6,late?BAND[t][0]:'#f0d08a')}}}
function stilts(h,w,o={}){ // a living grove holds the lookout up: canes of every width, bound with creepers
 for(const [u,v,r,cl] of [[-.62,-.3,8,JADE],[.66,.34,8,JADE],[-.16,-.22,9,BAM],[.2,.14,9,BAM]])cane(u*w,8,v*w,-h-2,r,cl,{seg:44})
 for(let i=0;i<4;i++){const y=-h*(.18+.22*i),q=w*.5;curve([-q,y,-q*.3,y-26,q*.35,y+8,q,y-30],K,8.5);curve([-q,y,-q*.3,y-26,q*.35,y+8,q,y-30],'#8d6428',5.4)}
 for(const d of [-1,1]){const x=d*w*.5;cane(x+d*10,10,x,-h-4,12.5,d<0?JADE:BAM,{seg:48,ink:3.2});for(const v of [h*.2,h*.62,h-16])tie(x+d*10*(1-v/h),-v,13)
  vine([x+d*18,6,x-d*8,-h*.2,x+d*20,-h*.42,x-d*7,-h*.66,x+d*13,-h*.9],5,9,d*3+5);spray(x+d*14,-h*.46,d>0?-.4:PI+.4,1.3,5,d+4,{sw:.05});spray(x+d*8,-h*.82,d>0?-.2:PI+.2,1.1,4,d+8,{sw:.05})
  for(let i=0;i<4;i++){const u=x+d*(i*13-8);curve([x+d*4,-8,mix(x,u,.6),-6,u,14],K,8);curve([x+d*4,-8,mix(x,u,.6),-6,u,14],'#a8662f',5)}}
}
// The first lookout: a round lantern nest under a roof of great leaves. It is carried to the very top each time the tower grows.
const HUTP=[[0,82],[-22,103],[-54,110],[-84,96],[-106,66]]
function hutPath(g=0){c.beginPath();const R=HUTP.map(([y,x])=>[x-g,y]);c.moveTo(-R[0][0],R[0][1]);c.lineTo(R[0][0],R[0][1]);const f=s=>{const n=R.length,Q=i=>{const q=R[clamp(i,0,n-1)];return[q[0]*s,q[1]]},h=.19;const seq=s>0?[...Array(n).keys()]:[...Array(n).keys()].reverse();for(let j=0;j<n-1;j++){const a=Q(seq[max(0,j-1)]),q=Q(seq[j]),r=Q(seq[j+1]),z=Q(seq[min(n-1,j+2)]);c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}};f(1);c.lineTo(-R.at(-1)[0],R.at(-1)[1]);f(-1);c.closePath()}
function hut(y,o={}){
 const D=o.deck??336;push(0,y)
 for(const d of [-1,1]){curve([d*D*.34,6,d*138,34,d*122,62],K,13);curve([d*D*.34,6,d*138,34,d*122,62],'#c89a44',8)}
 // two tall canes bend over the roof; chimes hang from the tips
 for(const d of [-1,1]){const P=[d*150,2,d*168,-80,d*154,-150,d*110,-196,d*50,-206],s=2.4*sin(T*1.1+d);P[8]+=s*2;P[6]+=s;curve(P,K,15);curve(P,d<0?'#7dab46':'#cf9f48',10);curve(P,'#ffffff44',2.4);for(const [u,v] of [[165,-54],[160,-114],[136,-170]])line(d*(u-6),v,d*(u+6),v,'#4a3414',2.6);spray(d*163,-106,d>0?-.5:PI+.5,1,4,d+3,{sw:.06});spray(d*126,-184,d>0?-.9:PI+.9,.95,4,d+6,{sw:.06})
  const X=d*46+s*2,q=.12*sin(T*1.6+d);push(X,-204,q);hang(0,0,10);for(let i=-1;i<2;i++){hang(i*8,10,16+3*abs(i));cane(i*8,16+3*abs(i),i*8,34+5*(1-abs(i)),3,i?JADE:BAM,{seg:12,ink:1.8})}box(-13,8,26,5,'#d9322e',K,1.8,2);pop()}
 // paper wall with a round window
 hutPath();c.save();paint('#e8b86a',K,5);c.clip();box(-130,-112,260,114,vert(-112,114,'#ffe9b0','#e0a050'));for(let i=-7;i<=7;i++)curve([i*8,-110,i*16,-56,i*12,2],'#8a5a2455',2.4);for(const v of [-28,-82])line(-120,v,120,v,'#8a5a2444',2.4)
 if(o.dark)box(-130,-112,260,114,'#120a2288');dot(4,-62,33,K);dot(4,-62,29,vert(-92,60,...SKY[pal].s.slice(1)));for(const a of [0,PI/3,2*PI/3])line(4-29*cos(a),-62-29*sin(a),4+29*cos(a),-62+29*sin(a),'#a8662f',2.6);dot(4,-62,31,null,'#d8a84c',4.6);c.restore()
 lantern(-66,-62,1.25,o.dark?0:1);basketB(76,-7,34,24,{n:8});coil(72,-35,9,3)
 deck(0,D-32,'A',L>=10?1:0);pop()}
function leafRoof(){return layer('roof',420,220,()=>{c.translate(210,150)
 const B=(a,l,w,co,sd)=>{push(0,-104,a);const p=[0,0,w*.55,-l*.25,w,-l*.62,w*.5,-l*.9,0,-l*1.04,-w*.5,-l*.9,-w,-l*.62,-w*.55,-l*.25];blob(p,vert(-l,l,co[1],co[0]),K,3.4,.5);line(0,-6,0,-l*.98,K,4);line(0,-6,0,-l*.98,'#f0e0a0',2);for(let i=1;i<7;i++){const y=-l*(.12+.13*i);for(const d of [-1,1])line(0,y+8,d*w*(.4+.08*i>.8?.6:.4+.08*i),y-8,'#1a2a1055',2)}if(sd%3===0)poly([w*.6,-l*.82,w*.2,-l*.76,w*.72,-l*.7],'#1a2a1044');pop()}
 // back row, then the front row of overlapping blades
 for(let i=0;i<8;i++){const a=(i-3.5)*.44;B(PI+a*1.02,96+44*abs(a),21,['#5f8f3a','#3f6a30'],i)}
 for(let i=0;i<9;i++){const a=(i-4)*.36;B(PI+a*1.12,84+46*abs(a),19,i%2?['#a8cf5a','#6f9f3c']:['#d8d070','#8fae44'],i+1)}
 for(let i=0;i<5;i++){const a=(i-2)*.62;B(PI+a,56+16*abs(a),16,i%2?['#c4dc74','#7dab46']:['#f0dc88','#a8b84c'],i+4)}
 dot(0,-108,17,'#d9322e',K,3.4,12);dot(0,-119,11,'#ffcf4a',K,3,8);line(0,-124,0,-140,K,7);line(0,-124,0,-140,'#e8c068',3.6)},2)}
function hutFront(y,o={}){
 const w=196,D=o.deck??336;push(0,y)
 for(const d of [-1,1]){const P=[d*82,0,d*103,-22,d*110,-54,d*96,-84,d*66,-106];curve(P,K,13);curve(P,'#d8a84c',8);curve(P,'#ffffff44',2);for(const i of [1,2,3])tie(P[i*2],P[i*2+1],7)
  const Q=[d*54,0,d*68,-12,d*73,-26];curve(Q,K,7);curve(Q,'#cf9f48',4)}
 push(o.fly?.[0]??0,-104+(o.fly?.[1]??0),(o.roof??0)+(o.fly?.[2]??0));c.drawImage(leafRoof(),-210,-104,420,220);for(let i=0;i<7;i++){const u=-150+i*50,v=30*(abs(u)/150)**1.4-8;if(i===3)continue;leaf(u,v,PI/2+.1*sin(T*2+i),20,i%2?'#8cbc4a':'#d8d070',2)}pop()
 // rail: bent canes, not a fence
 for(const d of [-1,1]){const a=d*(w/2+14),b=d*(D/2-4);for(let i=0;i<3;i++){const u=mix(a,b,i/3),v=mix(a,b,(i+1)/3);curve([u,-4,mix(u,v,.5),-40,v,-4],K,8);curve([u,-4,mix(u,v,.5),-40,v,-4],i%2?'#7dab46':'#d8a84c',4.8)}line(a,-26,b,-26,K,7);line(a,-26,b,-26,'#e8c878',3.6)}
 if(o.flag!==0){if(o.fly)flagOf('vn',-w/2+2,-112,46,{pole:62});else flagOf('vn',0,-194,44,{pole:44})}
 pop()}
// Tower B wears a great flat straw hat with ribbons
function pointRoof(w,y,co,h=92){const W=w/2+58;push(0,y+6,.012*sin(T*1.2))
 for(const d of [-1,1])for(let i=0;i<3;i++){const x=d*(w*.36+i*13);curve([x,-8,x+5*sin(T*2+i),16,x+9*sin(T*2+i+1),46-6*i],co[i===1?2:1],6);dot(x+9*sin(T*2+i+1),48-6*i,4.4,'#ffd24a',K,1.8)}
 blob([-W,0,-W*.55,-28,-w*.2,-h*.72,0,-h*.86,w*.2,-h*.72,W*.55,-28,W,0,W*.5,11,0,15,-W*.5,11],vert(-h*.86,h,'#fff0b8','#e8bf68','#a87a34'),K,4.6,.6);for(let i=-6;i<=6;i++)curve([i*3,-h*.8,i*W/13,-30,i*W/6.6,3-abs(i)*.6],'#8a5a2455',2.4);for(const k of [.3,.6,.86])curve([-W*k,-h*.86*(1-k)*.95-2,0,-h*.86*(1-k)*.95+11*k,W*k,-h*.86*(1-k)*.95-2],'#8a5a2466',2.4)
 for(const [x,q] of [[-W*.52,.9],[0,1.2],[W*.52,.9]]){for(let i=0;i<5;i++){const a=i*TAU/5;dot(x+9*q*cos(a),-20+(x?0:-6)+7*q*sin(a),5.4*q,co[0],K,1.7)}dot(x,-20+(x?0:-6),4*q,'#ffd24a',K,1.4)}
 dot(0,-h*.88,9,co[1],K,3);pop()}
function rail2(x0,x1,y,co='#8fc46a'){const n=max(3,round((x1-x0)/46));for(let i=0;i<n;i++){const u=mix(x0,x1,i/n),v=mix(x0,x1,(i+1)/n);curve([u,y-2,(u+v)/2,y-42,v,y-2],K,8);curve([u,y-2,(u+v)/2,y-42,v,y-2],i%2?co:'#d8a84c',4.8)}line(x0,y-24,x1,y-24,K,7);line(x0,y-24,x1,y-24,'#e8c878',3.6)}
function ruin(o){ // what is left of tower B: split canes and one torn floor
 const w=240;for(const d of [-1,1]){const h=RH*(d<0?1.9:1.15);cane(d*w*.4,10,d*w*.4+d*14,-h,13,d<0?JADE:BAM,{seg:46,ink:3.2});poly([d*w*.4+d*14-13,-h+6,d*w*.4+d*14-7,-h-30,d*w*.4+d*14-1,-h+2,d*w*.4+d*14+6,-h-22,d*w*.4+d*14+13,-h+6],'#f0d08a',K,3);vine([d*w*.4-14,4,d*w*.4+18,-h*.3,d*w*.4-8,-h*.55],5,5,d+3)}
 cane(-w*.42,-20,w*.4,-RH+10,8,BAM);push(-w/2,-RH,.13);cane(0,0,150,0,7.4,BAM);pop();for(let i=0;i<11;i++){push(-104+i*21,-6-(i%3)*8,(rand(i)-.5)*1.8);i%3===1?box(-20,-9,40,18,'#b87a3c',K,2.4,3):cane(-24,0,24,0,5,i%2?BAM:JADE,{ink:2.2});pop()}basketB(30,2,54,30,{co:DARKW})}
function ledge(x,y,d){curve([x-d*46,y+42,x-d*8,y+34,x+d*22,y+6],K,12);curve([x-d*46,y+42,x-d*8,y+34,x+d*22,y+6],'#8d6428',7.4);cane(x-46,y+4,x+46,y+4,6,BAM,{seg:30});for(const u of [-26,26])tie(x+u,y+4,7);wire(x-40,y+8,x+40,y+8,14,K,4.4);wire(x-40,y+8,x+40,y+8,14,'#e8cf8a',2.2)}
function bridge(b,o={}){
 const {x0,x1}=b,y=-b.f*RH-2,n=26,sw=(o.sway??3)*sin(T*1.7),firm=b.id!=='AB',P=u=>[mix(x0,x1,u),y+sagAt(b,u)*(1+.12*sin(T*1.1))+sw*sin(u*PI)*sin(u*9+T*2)*.5+(o.dip?o.dip[1]*exp(-(((u-o.dip[0])*7)**2)):0)]
 const ex=o.extend??1;if(ex<=0)return;const m=floor(n*ex),path=(dy,co,w)=>{c.beginPath();for(let i=0;i<=m;i++){const [x,v]=P(i/n);i?c.lineTo(x,v+dy):c.moveTo(x,v+dy)}paint(null,co,w)}
 // a rope arch under the floor, leaves on the hand rope
 path(-44,K,8);path(-44,firm?'#c8302a':'#7dab46',4.6);if(firm)path(15,K,12),path(15,'#e0a43a',7.6)
 for(let i=0;i<=m;i++){const [x,v]=P(i/n);if(i<m){const [u,q]=P((i+1)/n),A=[x,v-2,(x+u)/2,(v+q)/2-44-(i%2?0:3),u,q-2];if(i%2===0){curve([x,v-2,x+(u-x)*.5,v-42,u+(u-x)*.5,v-44],K,4.4);curve([x,v-2,x+(u-x)*.5,v-42,u+(u-x)*.5,v-44],'#e8cf8a',2)}else{curve([u,q-2,x+(u-x)*.5,v-42,x-(u-x)*.5,v-44],K,4.4);curve([u,q-2,x+(u-x)*.5,v-42,x-(u-x)*.5,v-44],'#e8cf8a',2)}}}
 for(let i=0;i<m;i++){const [x,v]=P(i/n),[u,q]=P((i+1)/n),w=abs(u-x),a=atan2(q-v,u-x);push(x,v,b.x1<b.x0?a+PI:a);const X=b.x1<b.x0?-w:0;if(firm){box(X,-3,w+1,12,vert(-3,12,'#ffdf90','#c2843f','#7c4a22'),K,2.4,3);dot(X+w/2,3,3.2,'#d9322e',K,1.4)}else{box(X+1,-4,w-3,9,hor(X,w,...(i%3?BAM:JADE)),K,2.2,4);line(X+w*.5,-4,X+w*.5,5,'#5a3a1488',1.6)}pop()}
 for(let i=2;i<m;i+=4){const [x,v]=P(i/n);firm?lampB(x,v+44,.6,1,i%8===2?SILK:['#ffd24a','#e8902a','#8a4a14']):spray(x,v-44,PI/2,.6,3,i,{sw:.12,ink:1.3})}
}
// ---------- Parts that hang on the outside ----------
function swingLog(x,y,l,a,o={}){push(x,y,a);for(const d of [-1,1]){line(d*10,0,d*62,l-10,K,7);line(d*10,0,d*62,l-10,'#d9b06a',3.6)}push(0,l);for(const v of [-15,15,0])cane(-132,v,132,v,v?13:16,v?JADE:BAM,{seg:44,ink:3});for(const u of [-92,0,92]){box(u-9,-31,18,62,'#d9322e',K,3,5);for(const v of [-20,0,20])line(u-7,v,u+7,v-4,'#ffd97a',2.4)}for(const d of [-1,1]){poly([d*132,-29,d*160,-16,d*170,0,d*160,16,d*132,29],'#e8c068',K,3.4);dot(d*150,0,7,'#8d6428',K,2.4)}pop();pop()}
function crane(x,y,d,o={}){const l=o.l??190,tip=[x+d*l,y-90];cane(x,y,x,y-104,8,JADE,{seg:34});const P=[x-d*58,y-46,x,y-98,x+d*l*.55,y-120,tip[0],tip[1]];curve(P,K,17);curve(P,'#d8a84c',11);curve(P,'#ffffff44',2.6);for(let i=1;i<6;i++){const u=i/6;line(mix(x,tip[0],u)-1,-6+mix(y-99,y-92,u)-22*sin(u*PI)*.8,mix(x,tip[0],u)+1,8+mix(y-99,y-92,u)-22*sin(u*PI)*.8,'#5a3a14',2.8)}basketB(x-d*58,y-22,34,28,{n:8,co:DARKW});dot(x,y-98,9,'#d9322e',K,3);dot(tip[0],tip[1]+4,9,'#c2843f',K,3);if(o.rope){line(tip[0],y-76,tip[0],y-76+o.rope,K,5);line(tip[0],y-76,tip[0],y-76+o.rope,'#e8d8a8',2.6)}}
function basket(x,y,crew=[],o={}){push(x,y,o.a??.05*sin(T*2+x*.01),1);c.translate(0,-98);c.scale(1.25,1.25);c.translate(0,98);for(const d of [-1,1]){curve([d*48,-28,d*44,-70,0,-96],K,7);curve([d*48,-28,d*44,-70,0,-96],'#cf9f48',4)}dot(0,-98,9,'#d9322e',K,2.6);crew.forEach((n,i)=>ball(n,(i-(crew.length-1)/2)*(crew.length>3?24:33),-17-3*abs(sin(T*7+i*2)),20,i%2?-1:1,{mood:o.mood??1}));c.beginPath();c.moveTo(-54,-30);c.quadraticCurveTo(-48,6,-26,8);c.lineTo(26,8);c.quadraticCurveTo(48,6,54,-30);c.closePath();c.save();c.clip();weave(-60,-32,120,42,WICK,12,8);c.restore();paint(null,K,3.6);line(-56,-30,56,-30,K,10);line(-56,-30,56,-30,'#f0d08a',5.6);for(const u of [-34,0,34])poly([u-7,-27,u+7,-27,u,-13],'#d9322e',K,1.6);pop()}
function gallery(f,o={}){const w=TW.A.w,D=o.D??470,y=-f*RH,k=o.k??1;if(k<=0)return;const q=mix(w,D,E(0,1,k))/2;for(const d of [-1,1]){curve([d*w*.42,y+72,d*(w*.5+14),y+58,d*(q-10),y+10],K,14);curve([d*w*.42,y+72,d*(w*.5+14),y+58,d*(q-10),y+10],d>0?'#7dab46':'#cf9f48',9);cane(d*w*.46,y,d*q,y,7,BAM,{seg:26});wire(d*w*.5,y+8,d*q,y+8,16,K,4.6);wire(d*w*.5,y+8,d*q,y+8,16,'#e8cf8a',2.4);const a=d*(w*.5+6),b=d*(q-3);for(let i=0;i<2;i++){const u=mix(a,b,i/2),v=mix(a,b,(i+1)/2);curve([u,y-6,(u+v)/2,y-46,v,y-6],K,8);curve([u,y-6,(u+v)/2,y-46,v,y-6],i?'#7dab46':'#d8a84c',4.8)}}}
// pinwheels turn on the mast; a great straw hat listens
function antenna(x,y,h,on=1){cane(x,y,x,y-h,5,JADE,{seg:24});for(const [i,v] of [.42,.72,1].entries()){const r=17-i*2,X=x+(i===2?0:i?15:-15),Y=y-h*v;if(i<2){line(x,Y+8,X,Y,K,5);line(x,Y+8,X,Y,'#cf9f48',2.8)}push(X,Y,(on?1:.1)*T*(2.4+i)*(i%2?-1:1)*(1+wind));for(let j=0;j<4;j++){push(0,0,j*PI/2);poly([0,0,r,0,r*.62,-r*.62],['#ff6a4a','#ffd24a','#5ac0d8'][(i+j)%3],K,2);pop()}dot(0,0,3.4,'#fff6e0',K,1.5);pop()}}
function dish(x,y,s,a){push(x,y,a,s);cane(0,34,0,2,6,JADE,{seg:16});push(0,-8,-.7);dot(0,0,40,radial(0,0,41,'#fff0b8','#e8bf68','#a87a34'),K,3.6,17);for(let i=0;i<9;i++){const u=i*TAU/9;line(0,0,38*cos(u),16*sin(u),'#8a5a2466',2)}dot(0,0,24,null,'#8a5a2477',2.2,10);dot(0,0,6,'#d9322e',K,2.2);pop();pop()}
function chimney(x,y,h){cane(x-10,y,x-10,y-h,10,BAM,{seg:26,ink:3});cane(x+9,y,x+9,y-h*.74,8,JADE,{seg:24,ink:3});dot(x-10,y-h,10,'#3a2414',K,2.4,4);dot(x+9,y-h*.74,8,'#3a2414',K,2.2,3.4);for(let i=0;i<6;i++){const e=(T*.4+i/6)%1;puff(x-8+60*e*wind*2+8*sin(e*7+i),y-h-12-110*e,18+46*e,i,.42*(1-e))}}
function liftShaft(h,q,crew){const x=-TW.A.w/2-40;for(const d of [-26,26])cane(x+d,2,x+d,-h-6,6.4,d<0?JADE:BAM,{seg:44,ink:2.8});for(let v=-h+20;v<-10;v+=RH/2){curve([x-22,v,x,v+16,x+22,v],K,6);curve([x-22,v,x,v+16,x+22,v],'#e8cf8a',3)}const y=mix(0,-h+RH*.6,q);line(x,y-72,x,-h-20,K,5);line(x,y-72,x,-h-20,'#e8d8a8',2.8)
 for(const d of [-1,1]){curve([x+d*28,y-24,x+d*30,y-56,x,y-78],K,7);curve([x+d*28,y-24,x+d*30,y-56,x,y-78],'#d8a84c',4)}if(crew)crew.forEach((n,i)=>typeof n==='string'?ball(n,x+(i-.5)*18*(crew.length>1?1:0),y-8,16,1,{}):0);c.beginPath();c.moveTo(x-31,y-24);c.quadraticCurveTo(x-28,y+4,x-14,y+5);c.lineTo(x+14,y+5);c.quadraticCurveTo(x+28,y+4,x+31,y-24);c.closePath();c.save();c.clip();weave(x-34,y-26,68,34,WICK,10,7);c.restore();paint(null,K,3);line(x-32,y-24,x+32,y-24,K,8);line(x-32,y-24,x+32,y-24,'#f0d08a',4.4)
 push(x,-h-22,liftA*.03);dot(0,0,14,'#c2843f',K,3);for(let i=0;i<3;i++)line(-11*cos(i*PI/3),-11*sin(i*PI/3),11*cos(i*PI/3),11*sin(i*PI/3),'#5a3018',2.6);dot(0,0,4,'#d9322e',K,1.8);pop()}
// The owl lamp: a woven owl, its eyes throw the light
function searchlight(x,y,a,on=1,len=1500,s=1,n){const d=a>PI/2||a<-PI/2?-1:1;push(x,y);
 push(0,0,0,s);cane(-16,0,-5,-34,4.6,BAM,{seg:18});cane(16,0,5,-34,4.6,BAM,{seg:18});push(0,-62,.06*sin(T*1.3)+.1*clamp(sin(a),-1,1)*d,d,1)
 blob([-32,-20,-36,14,-20,38,20,38,36,14,32,-20,30,-46,14,-34,-14,-34,-30,-46],vert(-46,84,'#e8b060','#a8662f'),K,4,.4);for(let j=0;j<4;j++)for(let i=0;i<5;i++){const u=-20+i*10+(j%2?5:0);if(abs(u)<24)curve([u-5,8+j*8,u,14+j*8,u+5,8+j*8],'#5a301888',2.2)}for(const e of [-1,1])poly([e*30,-48,e*34,-20,e*18,-32],'#c2843f',K,2.6);for(const e of [-1,1])blob([e*30,-10,e*44,10,e*30,30,e*26,10],'#8a5228',K,3,.4)
 for(const u of [-13,15]){dot(u,-12,14,'#fbeccb',K,3);dot(u,-12,10,on>.02?radial(u,-12,11,'#ffffff','#fff2b0','#ffc23a'):'#5a4a5a',K,2.2);dot(u+2,-12,3.4,K)}poly([-3,0,7,0,2,11],'#ff8a3a',K,2);pop();pop()
 if(on>.02){push(0,-74*s,a);adding(()=>{alpha(.42*on);poly([10,-20*s,len,-len*.2,len,len*.2,10,20*s],grad(10,0,len,0,'#fff6cc','#ffeeb088','#ffeeb000'))});lite(16,0,70*s,'#fff6cc',on);pop()}pop()}
// The chime tree: crystal bells on a bent cane; it hums and throws threads of light
function tesla(x,y,s=1,on=1){push(x,y,0,s);cane(-22,0,-4,-60,6,JADE,{seg:26});cane(22,0,4,-60,6,BAM,{seg:26});const P=[0,-48,-6,-96,14,-136,2,-152];curve(P,K,15);curve(P,'#7dab46',10);for(const [i,[u,v,l]] of [[-46,-116,24],[-25,-132,34],[27,-132,34],[48,-112,22],[0,-150,18]].entries()){const q=.16*sin(T*2.2+i*1.7);if(i<4){curve([0,-140,u*.6,-150,u,v],K,7);curve([0,-140,u*.6,-150,u,v],'#cf9f48',4)}push(u,v,q);hang(0,0,l*.5);const co=['#8ff0e0','#ffd97a','#ff9ad0','#9ad0ff','#c8ff9a'][i];if(on>0)lite(0,l*.5+14,26,co,.6);blob([-8,l*.5+4,-11,l*.5+18,0,l*.5+32,11,l*.5+18,8,l*.5+4],radial(0,l*.5+16,18,'#ffffff',co,'#3f8a9a'),K,2.6,.4);dot(0,l*.5+36,3.4,'#ffd24a',K,1.6);pop()}for(const d of [-1,1])spray(d*8,-70,d>0?-.3:PI+.3,.8,4,d+2,{sw:.05});pop()
 if(on>0){lite(x,y-135*s,64*s,'#8ff0d0',.4+.3*sin(T*7))}}
function truck(x,y,o={}){ // the woven cart that runs on its own, facing right
 push(x,y+abs(sin((o.dist??0)*.05))*-2,o.tilt??0,(o.d??1)*(o.s??1),o.s??1);const a=(o.dist??0)/18;c.beginPath();c.moveTo(24,-24);c.lineTo(22,-88);c.quadraticCurveTo(60,-104,92,-78);c.quadraticCurveTo(122,-60,122,-24);c.closePath();c.save();c.clip();weave(18,-106,110,86,[o.c0??'#5aa0f0','#c2843f',o.c1??'#2a5cc0'],15,11);c.restore();paint(null,K,4.4);blob([40,-60,42,-84,66,-90,86,-76,92,-58],'#c9f0ff',K,3,.3);cane(-108,-31,30,-31,7,BAM,{seg:30});if(o.load)o.load();for(const u of [-70,-24,84]){dot(u,-18,18,null,K,12);dot(u,-18,18,null,'#d8a84c',7);for(let i=0;i<3;i++){const b=a+i*PI/3;line(u-15*cos(b),-18-15*sin(b),u+15*cos(b),-18+15*sin(b),'#8d6428',3.4)}dot(u,-18,5,o.c0??'#5aa0f0',K,2.2)}for(let i=0;i<5;i++)leaf(20+i*18,-98+abs(i-2)*3,-.2+(i-2)*.12,34,['#8cbc4a','#b0dc68'][i%2],2);lampB(124,-46,.7);if(o.n)ball(o.n,60,-54,14,1,{mood:o.mood??2});pop()}
// a round fruit of silk instead of a striped balloon
function balloon(x,y,s,col,o={}){push(x,y+6*sin(T*1.3+x*.01),.03*sin(T),s);for(const d of [-1,1])line(d*34,-26,d*62,-178,K,4),line(d*34,-26,d*62,-178,'#e8d8a8',2);for(let i=-2;i<=2;i++){push(0,-166,i*.36);blob([-34,0,-58,-120,0,-236+abs(i)*16,58,-120,34,0],vert(-236,236,col[i%2?1:0],col[i%2?0:1]),K,4.4,.5);line(0,-8,0,-210,'#1a0a1e33',3);pop()}lite(-40,-320,90,'#ffffff',.35);box(-38,-172,76,13,col[2]??gold,K,3,5);flame(0,-128,22,34);if(o.crew)o.crew.forEach((n,i)=>ball(n,(i-(o.crew.length-1)/2)*32,-10,16,i%2?-1:1,{mood:3}));basketB(0,8,92,42);pop()}
function lantern(x,y,s=1,on=1){lampB(x,y-6*s,s*.78,on)}
function barrel(x,y,s=1,co='#a8672f'){push(x,y,0,s);blob([-13,0,-17,-15,-13,-30,13,-30,17,-15,13,0],hor(-17,34,...BAM),K,2.4,.4);for(const u of [-8,-2,4,10])line(u-1,-28,(u-1)*1.16,-2,'#5a3a1477',1.6);for(const v of [-7,-23])box(-16.5,v-2.4,33,5,'#d9322e',K,1.6,2);pop()}
function crate(x,y,s,co){basketB(x,y,s*.94,s*.86,{n:max(5,s*.24),ink:max(1.6,s*.07),lid:s>26?1:0})}
function pole(x,y0,y1,r,col=BAM){cane(x,y1,x,y0,r,col.length===3?col:BAM,{seg:34})}
// ===================== The helpers on the ledges: made of bamboo, paper, bronze and light =====================
// Origin: the floor under the piece, facing right. a: where it looks, k: 0..1 it has just sounded, g: glow. Returns where its light leaves.
const TOY={
 mg(a,k){ // a bamboo xylophone on a leaf-bound frame
  for(const [u,v] of [[-34,-22],[38,30]]){cane(u,2,v,-70,5,JADE,{seg:22,ink:2.6});cane(u+8,2,v+6,-70,4,BAM,{seg:22,ink:2.4})}
  curve([-40,-74,0,-88,44,-78],K,9);curve([-40,-74,0,-88,44,-78],'#cf9f48',5);for(let i=0;i<7;i++){const x=-32+i*11.4,l=52-i*5,q=.07*sin(T*9+i)*(k>.05?1+4*k:.5);push(x,-80+abs(i-3)*1.6,q);hang(0,0,8);cane(0,8,0,8+l,5.4,i%2?['#ffe9a0','#e8b850','#9a6a24']:['#d8ec90','#98c458','#4f7a34'],{seg:18,ink:2.4});if(k>.1&&floor(T*20)%7===i)lite(0,30,34,'#fff0a0',.9);pop()}
  dot(-40,-74,7,'#d9322e',K,2.4);dot(44,-78,7,'#d9322e',K,2.4);spray(-42,-70,PI+.5,.6,3,2,{ink:1.4});const s=.6*sin(T*14)*k;for(const d of [0,1]){push(20+d*16,-30,-.7+(d?s:-s));line(0,0,0,-34,K,5);line(0,0,0,-34,'#f0d08a',2.6);dot(0,-36,6,'#ff7a4a',K,2.2);pop()}return[56,-54]},
 gb(a,k){ // the great bronze gong in a ring of bent cane
  for(const d of [-1,1]){curve([d*44,2,d*56,-44,d*36,-92,0,-108],K,15);curve([d*44,2,d*56,-44,d*36,-92,0,-108],d>0?'#7dab46':'#d8a84c',9.6);for(const [u,v] of [[53,-30],[50,-64]])tie(d*u,v,8)}
  cane(-50,-4,50,-4,6,BAM,{seg:24});push(0,-102,.14*sin(T*17)*k+.03*sin(T*1.3));for(const d of [-1,1])line(d*8,0,d*22,24,'#d9322e',4.6);dot(0,50,38,radial(0,50,39,'#ffe9a0','#e0a030','#7c4a12'),K,4);dot(0,50,29,null,'#8a541499',3);for(let i=0;i<10;i++){const q=i*TAU/10;dot(33.5*cos(q),50+33.5*sin(q),1.9,'#fff2b8')}for(let i=0;i<6;i++){push(0,50,i*PI/3);blob([0,-13,4,-19,0,-26,-4,-19],'#fff0b066',null);pop()}dot(0,50,12.5,radial(0,50,13,'#fff6c8','#f0b83a','#a86a1a'),K,2.6);if(k>.03){lite(0,50,80*(1+k),'#ffd25a',k);for(let i=0;i<2;i++)dot(0,50,42+50*(1-k)+i*16,null,'#ffe08a',5*k)}pop()
  dot(0,-109,9,'#d9322e',K,3);for(const d of [-1,1])spray(d*40,-90,d>0?-.6:PI+.6,.8,4,d+3,{ink:1.6});push(-34,-40,-.5+1.1*k);line(0,0,6,-42,K,7);line(0,0,6,-42,'#f0d08a',4);dot(7,-46,9,'#ff7a4a',K,2.8);pop();return[44,-52]},
 us(a,k){ // a rack of paper swallows, ready to fly
  cane(-34,2,-10,-66,6,BAM,{seg:22});cane(30,2,6,-66,6,JADE,{seg:22});cane(-26,-22,24,-22,4.4,BAM,{seg:18});dot(-2,-66,10,'#d9322e',K,3);push(-2,-72,clamp(a,-.7,.4)*.7);curve([-40,14,0,24,44,2],K,11);curve([-40,14,0,24,44,2],'#cf9f48',6.4)
  for(let i=0;i<3;i++){push(-26+i*24,4-i*8,-.46+i*.1+.05*sin(T*3+i));swallow(1.02,i,.3*sin(T*4+i));pop()}pop();for(let i=0;i<3;i++){const x=-20+i*16;curve([x,-20,x-4+4*sin(T*3+i),-6,x+6*sin(T*3+i),8],['#ff6a4a','#ffd24a','#5ac0e8'][i],4)}spray(-36,-4,PI+.6,.7,3,4,{ink:1.4});if(k>.05)lite(20,-92,70,'#ffe08a',k);return[50,-88]},
 ar(a,k){ // the bamboo dragonfly that balances on its nose
  cane(0,2,0,-56,8,JADE,{seg:20,ink:3});for(const d of [-1,1])curve([d*30,2,d*22,-16,0,-26],K,10),curve([d*30,2,d*22,-16,0,-26],'#cf9f48',6);dot(0,-58,8,'#d9322e',K,2.8);push(0,-68,a*.8+.06*sin(T*2.3));
  const f=.8+.2*sin(T*(k>.05?46:14));for(const [d,co] of [[1,'#8ff0e0'],[-1,'#ffe08a']])for(const [x,r] of [[8,.18],[-8,-.3]]){push(x,-4,d*(1.32*f)+r);blob([0,-3,30,-13,66,-9,72,0,64,8,28,8],co+'dd',K,2.8,.4);curve([4,0,34,-3,66,-1],'#ffffffaa',2.2);for(const u of [24,42])line(u,-9,u+4,7,'#ffffff77',1.6);pop()}
  for(let i=5;i>=0;i--)box(-22-i*14,-6+i*.5,16,12-i,['#ff8a4a','#ffd24a'][i%2],K,2.6,5);blob([-24,-9,0,-12,20,-9,26,0,20,9,0,12,-24,9],hor(-24,50,'#ffb04a','#e8662a'),K,3.2,.4);dot(34,0,13,'#d9322e',K,3.2);for(const d of [-1,1]){dot(39,d*7,6.4,'#d8fff0',K,2.4);dot(41,d*7,2.6,K)}if(k>.05)lite(30,0,60,'#ffe08a',k);pop();return[42*cos(a*.8),-68+42*sin(a*.8)]},
 tr(a,k){ // a five-pointed paper star full of fireflies
  curve([-22,2,-30,-50,-10,-92,20,-96],K,13);curve([-22,2,-30,-50,-10,-92,20,-96],'#7dab46',8);tie(-29,-40,8);cane(-34,0,18,0,6,BAM,{seg:18});push(20,-94,.1*sin(T*1.7));hang(0,0,12);push(0,46,.05*sin(T*2));lite(0,0,92,'#ffb84a',.6+.4*k);const P=[],Q=[];for(let i=0;i<10;i++){const q=-PI/2+i*PI/5,r=i%2?17:40;P.push(r*cos(q),r*sin(q))}poly(P,radial(0,0,40,'#fff8d0','#ffc84a','#ff6a3a'),K,4);for(let i=0;i<5;i++)poly([0,0,P[i*4],P[i*4+1],P[(i*4+2)%20],P[(i*4+3)%20]],'#ffffff55');for(let i=0;i<5;i++)line(0,0,P[i*4],P[i*4+1],'#a83a1e88',2.4);dot(0,0,45,null,K,7);dot(0,0,45,null,'#e8b84a',3.6);for(let i=0;i<9;i++){const u=T*(1+i*.13)+i*2.1;dot(20*cos(u),18*sin(u*1.3),2.6,'#ffffe0');lite(20*cos(u),18*sin(u*1.3),10,'#f4ff9a',.9)}for(const d of [-1,0,1]){curve([d*10,44,d*12+3*sin(T*3+d),60,d*10+5*sin(T*3+d),74],['#ff6a4a','#ffd24a','#ff6a4a'][d+1],4)}pop();pop();spray(-32,-60,PI+.4,.8,4,3,{ink:1.6});return[38,-48]}
}
function swallow(s,i,w=0){push(0,0,0,s);const co=[['#ff7a5a','#ffd97a'],['#5ac0e8','#e8f8ff'],['#ffd24a','#ff8a4a']][i%3];for(const d of [-1,1]){push(-2,0,d*(.9+w));blob([0,-4,16,-9,34,-4,40,3,24,3,6,6],co[0],K,2.4,.4);line(6,0,32,-1,co[1],2.6);pop()}poly([-8,-4,-34,-12,-24,0,-34,12,-8,4],co[0],K,2.2);blob([-14,-6,6,-8,22,-3,24,0,22,3,6,8,-14,6],co[1],K,2.6,.4);poly([22,-3,32,0,22,3],'#e8662a',K,1.8);dot(13,-1.6,2.2,K);pop()}
function dragonfly(s,t){push(0,0,0,s);for(const d of [-1,1])for(const x of [5,-6]){push(x,0,d*(1.2+.3*sin(t*50+x)));blob([0,-2,18,-8,38,-5,41,0,36,5,16,5],d>0?'#8ff0e0':'#ffe08a',K,2,.4);pop()}line(-6,0,-50,2,K,9);line(-6,0,-50,2,'#ffb04a',5.4);blob([-14,-6,4,-8,14,0,4,8,-14,6],'#e8662a',K,2.4,.4);dot(17,0,7.6,'#d9322e',K,2.4);dot(20,-3,2.6,'#d8fff0',K,1.4);pop()}
function gun(k,x,y,d,a,q,n,o={}){ // k: which helper, d side, a where it looks, q seconds since it last sounded
 const kick=q>=0&&q<.7?exp(-6*q):0,s=(o.s??1)*1.02;const t=TOY[k];if(!t)return[x,y-40];push(x+d*6,y,0,d*s,s);const m=t(a,kick);pop();if(n)ball(n,x-d*58-d*kick*2,y,20,d,{mood:o.mood??2,tilt:-.07*kick*d,gear:o.gear});return[x+d*6+d*s*m[0],y+s*m[1]]}
// the little helpers in the air: Saudi Arabia's paper falcons
function falcon(X,Y,a,d){push(X,Y,a,d*1.1,1.1);const w=.45*sin(T*7+X*.01);for(const e of [-1,1]){push(-4,-2,e*(.95+w*e*.6)-.1);poly([0,-6,34,-18,66,-12,56,-2,48,4,36,2,26,8,6,7],e>0?'#e8b45a':'#ffdf9a',K,3);for(const u of [22,36,48])line(u,-10,u-3,3,'#8a4a1e88',2);pop()}poly([-14,-5,-44,-12,-36,0,-44,12,-14,6],'#d9322e',K,2.6);blob([-18,-7,8,-10,24,-5,26,2,20,8,-16,8],'#fff0d0',K,3,.4);poly([25,-4,38,2,25,5],'#ffb02a',K,2.2);dot(16,-2.4,3,K);curve([-40,0,-60,8+5*sin(T*5),-84,2+8*sin(T*5+1)],'#ffd24a',4);pop()}
// ---------- What they send: notes, rings, birds, fireflies ----------
function note(x,y,r,co,i=0){push(x,y,.3*sin(T*8+i));lite(0,0,r*3.2,co,.7);line(r*.8,-r*.2,r*.8,-r*2.5,K,r*.72);line(r*.8,-r*.2,r*.8,-r*2.5,co,r*.36);push(0,0,-.35);c.beginPath();c.ellipse(0,0,r*1.05,r*.78,0,0,TAU);paint(co,K,2.2);pop();curve([r*.8,-r*2.5,r*1.9,-r*1.9,r*1.7,-r*1],K,r*.7);curve([r*.8,-r*2.5,r*1.9,-r*1.9,r*1.7,-r*1],co,r*.36);pop()}
function boom(x,y,t,r,sd=0){ // a lantern of light opens: petals, leaves and gold dust
 if(t<0||t>1.6)return;const u=1-exp(-8*t);if(t<.5){const k=(1-t/.5)**2;lite(x,y,r*4,'#ffb84a',.6*k);lite(x,y,r*1.9,'#fff4c8',.95*k)}
 if(t<.42)for(let i=0;i<2;i++)dot(x,y,r*(.5+2*u)-i*r*.4,null,i?'#ffe9a0':'#ffc24a',9*(1-t/.42)+1)
 for(let i=0;i<14;i++){const a=i*TAU/14+rand(sd+i),v=r*(.9+1.5*rand(sd+i*3)),X=x+cos(a)*v*u*1.25+18*sin(t*4+i),Y=y+sin(a)*v*u+90*t*t-20*t;push(X,Y,t*(4+3*rand(i))*(i%2?1:-1)+i,1,.45+.55*abs(sin(t*7+i)));alpha(1-E(.75,1.5,t));const s=r*.2*(.8+.5*rand(sd+i*5));i%3?blob([-s,0,-s*.2,-s*.55,s,0,-s*.2,s*.55],['#ff8a5a','#ffd24a','#ff6a7a'][i%3],K,2,.4):poly([-s*1.4,0,-s*.2,-s*.36,s*1.6,0,-s*.2,s*.36],'#8cbc4a',K,2);pop()}
 if(t<.9)for(let i=0;i<10;i++){const a=i*TAU/10+sd,z=r*1.9*u;dot(x+cos(a)*z,y+sin(a)*z+50*t*t,3.6*(1-t/.9)+.6,'#fff2b0')}
 if(t>.05&&t<1.1)for(let j=0;j<4;j++){const a=j*1.7+sd;puff(x+cos(a)*r*.6*u,y+sin(a)*r*.4*u-r*.5*t,r*(.9+.9*t),j+sd,.34*(1-t/1.1))}
}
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

// ===================== The four bosses =====================
const shade=(x,y,r,...co)=>radial(x,y,r,...co)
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
 for(const [h,f,b] of [[-1,fL,-1],[1,fR,1]]){const a=P(h*52,120);limb(...a,f[0],f[1]-14*k,82*k,80*k,[b,-.25],[42*k,34*k,23*k],C,{leg:1});foot(f)}
 // the fist hangs on the end of the forearm: local "up" points away from the elbow
 const AC=['#83799f','#574d76','#2d2648'],fist=([u,v],r,d)=>{push(u,v,r+PI/2,d*k,k);box(-27,20,54,17,'#8b97b0',K,3.4,4);line(24,29,38,54+6*sin(T*4),K,9);line(24,29,38,54+6*sin(T*4),'#8b97b0',5);if(o.grip!==0)blob([-34,18,-38,-12,-20,-34,18,-34,38,-12,34,18,8,26,-14,26],grad(-30,-30,60,60,...SK),K,4.6);else blob([-34,20,-34,-20,-4,-38,34,-22,36,18,0,28],SK[1],K,4.6);for(let i=0;i<4;i++){dot(-22+i*15,-24+abs(i-1.5)*3,10,SK[0],K,3);poly([-28+i*15,-27,-22+i*15,-43,-15+i*15,-27],'#a9b6cc',K,2.2)}pop()}
 const sL=P(-104,-70),sR=P(104,-70)
 const back=o.front==='R'?['L']:['R'],pad=d=>{push(x,y+br*k*.4,la,k);push(d*110,-96,d*.3);blob([-48,24,-42,-18,0,-36,42,-18,48,24,0,34],'#7a5a44',K,4.6);for(let i=0;i<3;i++)poly([-28+i*22,-20,-20+i*22,-54,-10+i*22,-22],'#e8dcc0',K,3);pop();pop()}
 const arm=q=>{const L0=q==='L',d=L0?-1:1,s=L0?sL:sR,h=L0?hL:hR,e=limb(...s,...h,o.l1??168*k,o.l2??166*k,L0?(o.pL??[-1,.3]):(o.pR??[1,.3]),[50*k,42*k,30*k],AC);fist([e[2],e[3]],e.a,d);pad(d)}
 arm(back[0])
 push(x,y+br*k*.4,la,k)
 blob([-118,-60,-120,-120,-60,-152,60,-152,120,-120,120,-56,96,50,66,140,0,158,-66,140,-96,50],grad(-110,-150,200,300,...C),K,6,.5);tufts([-122,-60,-122,-122,-60,-154,0,-158,60,-154,122,-122,122,-60],22,'#352c4e')
 blob([-68,-96,0,-116,68,-96,80,-20,50,72,0,88,-50,72,-80,-20],grad(-60,-110,120,200,...SK),K,4.4);curve([0,-104,2,-30,0,60],'#2a332088',5);for(const d of [-1,1]){curve([d*8,-34,d*40,-24,d*66,-44],'#2a332077',5);for(let i=0;i<3;i++)curve([d*10,-4+i*24,d*34,2+i*24,d*52,-8+i*24],'#2a332055',4)}stitch(-44,-70,30,30,8)
 // broken chain and a stolen tower bell round the neck
 for(let i=0;i<9;i++){const u=i/8;dot(mix(-80,80,u),-112+52*4*u*(1-u),9,null,K,8,6);dot(mix(-80,80,u),-112+52*4*u*(1-u),9,null,'#a9b6cc',4,6)}bell(4*sin(T*3),-44,46)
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
 const f1=o.f1??[x-90,0],f2=o.f2??[x+90,0],tl=o.tilt??0,h1=o.h1??[x-160,hy-40],h2=o.h2??[x+150,hy-20],l=abs(hy)*.56
 const legf=(f,b)=>{const hx=x+(b>0?16:-16),q=atan2(f[1]-hy,f[0]-hx),S0=[f[0]-210*cos(q),f[1]-210*sin(q)],e=limb(hx,hy,...S0,l*.62,l*.62,o.knee??[-1,-.2],[25,20,15],['#8a4ac0','#5f2a94','#331458'],{leg:1});const st=along(e,15,.04,.97);for(let i=0;i<14;i+=2)line(st[i][0],st[i][1],st[i+1][0],st[i+1][1],'#ffb52e',10-i*.2)
  push(...S0,q-PI/2);poly([-9,-26,9,-26,6,210,-6,210],hor(-9,18,'#d9a55a','#7a4f2a'),K,4);for(let i=0;i<3;i++)lash(0,-18+i*13,10);box(-26,0,52,9,'#a9713f',K,3,2);poly([-13,196,13,196,9,214,-9,214],'#8b97b0',K,3);blob([-22,2,-20,-18,-8,-22,8,-20,-36,-4,-36,3].map((v,i)=>v),'#2a2436',null);blob([22,2,20,-18,-8,-20,-36,-4,-36,3],'#2a2436',K,4);pop()}
 const SK=['#c9d490','#93a45e','#56653a'],hand=e=>{push(e[2],e[3],e.a);blob([-16,-12,8,-18,22,0,8,18,-16,12],SK[0],K,3.6);for(let i=0;i<4;i++){const a=-.75+i*.5+.1*sin(T*6+i);line(8*cos(a),14*sin(a),36*cos(a),34*sin(a),K,11);line(8*cos(a),14*sin(a),36*cos(a),34*sin(a),SK[0],6)}box(-26,-17,13,34,'#ffe9b0',K,3.2,4);pop()}
 legf(f2,1);push(x,hy,tl);c.translate(-x,-hy);const sh=[x,hy-168]
 const r2=limb(sh[0]+30,sh[1],...h2,190,190,o.p2??[.7,.7],[22,18,13],['#d9422e','#a02418','#5a1018']);hand(r2)
 blob([x-40,hy+10,x-46,hy-70,x-54,hy-160,x-22,hy-192,x+22,hy-192,x+54,hy-160,x+46,hy-70,x+40,hy+10],grad(x-50,hy-190,100,200,'#f05a3a','#b02a1e','#5f101c'),K,5,.4);for(let i=0;i<4;i++)dot(x,hy-150+i*36,6,gold,K,2.4);poly([x-40,hy+4,x-72,hy+92,x-34,hy+70,x-10,hy+112,x,hy+60],'#a02418',K,4);poly([x+40,hy+4,x+72,hy+88,x+36,hy+72,x+12,hy+106,x,hy+60],'#a02418',K,4);poly([x-46,hy-176,x,hy-120,x+46,hy-176,x+20,hy-196,x-20,hy-196],'#ffe9b0',K,3.6)
 push(x,hy-206,(o.head??0)+.05*sin(T*1.7));c.translate(-x,-(hy-206))
 blob([x-40,hy-214,x-52,hy-262,x-34,hy-306,x+34,hy-306,x+52,hy-262,x+40,hy-214,x,hy-190],grad(x-46,hy-300,92,110,...SK),K,5,.5);eyeGlow(x-19,hy-262,11,'#d94aff');eyeGlow(x+19,hy-262,11,'#d94aff');line(x-36,hy-284,x-8,hy-274,K,6);line(x+8,hy-274,x+36,hy-284,K,6);poly([x-6,hy-248,x+6,hy-248,x,hy-236],'#3a2a30')
 const g=8+16*(o.mouth??.3);blob([x-34,hy-234,x,hy-224,x+34,hy-234,x+24,hy-224+g,x,hy-216+g,x-24,hy-224+g],'#2a0f1e',K,3.6);for(let i=0;i<6;i++)poly([x-24+i*9,hy-229+3*sin(i*.6),x-16+i*9,hy-229+3*sin(i*.6),x-20+i*9,hy-218],'#fff',K,1.6)
 push(x+6,hy-300,.12);blob([-64,8,-60,-6,60,-6,64,8],'#2a2436',K,4.6);poly([-42,-4,-50,-98,50,-98,42,-4],vert(-98,94,'#4a4068','#1f1a30'),K,5);box(-44,-26,88,18,'#d94aff',K,3);for(let i=0;i<3;i++)line(-40+i*8,-92,-46+i*20,-110,K,4);pop();pop()
 const r1=limb(sh[0]-30,sh[1],...h1,190,190,o.p1??[-.7,.7],[22,18,13],['#f05a3a','#b02a1e','#5f101c']);hand(r1);pop();legf(f1,-1)
}
// 4 · THE HOLLOW TOWER: every lookout that fell, walking. (x) middle, feet: four ground points
function hollow(x,o={}){
 const s=o.s??1,y0=o.y??0,A=o.rot??0,W0=['#7a6a78','#4b3d52','#241a2e'],jaw=o.jaw??.2,on=o.on??1,ec=o.eye??'#8dff5a',feet=o.feet??[[x-230,0],[x-90,14],[x+90,14],[x+230,0]]
 const at=(u,v)=>[x+s*(u*cos(A)-v*sin(A)),y0+s*(u*sin(A)+v*cos(A))]
 const legT=(f,u,b,far)=>{const p=at(u,-380),e=limb(...p,f[0],f[1]-20,250*s,250*s,[b*(u<0?-1:1)*b,-.7],[22*s,18*s,14*s],far?['#4b3d52','#33283c','#1a1222']:W0,{leg:1});for(const q of [.3,.7]){const X=mix(p[0],e[0],q),Y=mix(p[1],e[1],q);line(X-18*s,Y-8*s,X+18*s,Y+8*s,K,8);line(X-18*s,Y-8*s,X+18*s,Y+8*s,'#8b97b0',4)}poly([f[0]-34*s,f[1]+6,f[0]-22*s,f[1]-34*s,f[0]+22*s,f[1]-34*s,f[0]+34*s,f[1]+6],far?'#33283c':W0[1],K,4.4);for(let i=0;i<3;i++)poly([f[0]+(-30+i*22)*s,f[1]+4,f[0]+(-20+i*22)*s,f[1]+20*s,f[0]+(-10+i*22)*s,f[1]+4],'#a9b6cc',K,2.4)}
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
 for(const [h,u,b] of [[o.hL,-118,1],[o.hR,118,-1]])if(h){const p=at(u,-640),e=joint(...p,...h,250*s,250*s,[u<0?-1:1,-.6]),g=[e[2],e[3]];for(const [A0,B0] of [[p,[e[0],e[1]]],[[e[0],e[1]],g]]){const a=atan2(B0[1]-A0[1],B0[0]-A0[0]),L0=hypot(B0[1]-A0[1],B0[0]-A0[0]);push(...A0,a,1);for(const v of [-14*s,14*s]){line(0,v,L0,v,K,11*s);line(0,v,L0,v,'#8a6a58',6*s)}for(let i=16;i<L0;i+=30)line(i,-14*s,i,14*s,K,8*s),line(i,-14*s,i,14*s,'#a98a6a',4*s);pop()}for(const [q,r] of [[p,22],[e,25]]){dot(q[0],q[1],r*s,'#8b97b0',K,4.6);dot(q[0],q[1],r*.45*s,'#4b5570',K,3)}push(...g,atan2(g[1]-e[1],g[0]-e[0]),s);for(const [q,w] of [[K,17],['#a9b6cc',10]])curve([0,0,34,-4,56,20,44,48,18,44],q,w,.8);poly([10,38,24,58,30,36],'#a9b6cc',K,2);pop()}
}
function flagRag(x,y){push(x,y);const p=[0,0];for(let i=1;i<=6;i++)p.push(i*13,4*sin(T*6-i)+i*2);for(let i=6;i>=0;i--)p.push(i*13,34+4*sin(T*6-i)+(i%2?10:0));poly(p,'#5a2a3a',K,4);pop()}
// ===================== The story =====================
const LV=[],JOIN={vn:1,th:2,id:2,us:3,gb:3,jp:4,de:4,br:5,mx:5,it:6,fr:6,kr:7,eg:7,tr:8,ng:8,ph:9,co:9,ca:10,au:10,in:11,sa:11,za:12,ar:12,pl:13,se:13}
// everyday jobs: room, x in the room, tool
const JOBS=[['gate',60,'crate'],['gate',230,'barrel'],['armory',76,'wrench'],['armory',236,'crate'],['shop',210,'saw'],['shop',80,'log'],['kitchen',122,'pot'],['kitchen',214,'tray'],['radio',90,'phone'],['radio',236,'wrench'],['battery',70,'crate'],['battery',216,'wrench'],['dock',60,'crate'],['dock',180,'rope'],['bunk',60,'lantern'],['bunk',170,'log'],['cellar',56,'barrel'],['cellar',150,'barrel'],['pump',54,'crank'],['pump',150,'wrench'],['bunk2',60,'lantern'],['bunk2',170,'crate'],['tank',60,'bucket'],['tank',200,'wrench'],['garage',66,'hammer'],['garage',160,'wrench'],['clinic',60,'tray'],['clinic',150,'bucket'],['lift',90,'crank'],['lift',170,'wrench'],['green',60,'bucket'],['green',170,'crate']]
const HOME={it:['kitchen'],us:['armory'],jp:['shop'],de:['shop'],kr:['radio'],gb:['gate'],fr:['cellar','green'],mx:['dock','garage'],br:['dock','bunk2'],au:['clinic'],ca:['lift'],pl:['pump'],se:['tank'],in:['battery'],sa:['radio'],co:['cellar','green'],ph:['clinic']}
// ---------- Props of single scenes ----------
function pile(x,y,n,o={}){ // zombies standing on each other's shoulders; n rows built; o.fall seconds since it was hit
 let k=0;const R=[5,4,3,2,1],hh=52;for(let r=0;r<R.length;r++)for(let i=0;i<R[r];i++,k++){const a=sat((n-r-i/R[r])*1.2);if(a<=0)continue;let X=x+(i-(R[r]-1)/2)*54+6*sin(T*3+k)*(r+1)*.5,Y=y-r*hh-(1-a)*0
  if(o.fall>0){const q=max(0,o.fall-.05*(R.length-r)),v=(170+90*rand(k))*(1+r*.35);X+=-v*q;Y=min(4,Y-(120+60*rand(k*3)+r*30)*q+560*q*q);push(X,Y,Y<4?-q*5*(1+rand(k)):-1.5,1,1);alpha(1-E(1.5,2,o.fall));zed(k%3,k,112,0,{still:1});pop();continue}
  push(X,Y+(1-a)*60,.05*sin(T*4+k)*(1+r*.4),-1,1);if(r===R.length-1&&a>=1)zed(1,k,112,T*70,{climb:1});else zed(k%3,k,112,0,{still:1,shake:1});pop()}
}
function chopper(x,d,i,o={}){push(x,o.y??6+4*(i%2),0,d,1);const s=max(0,sin(T*5.4+i*1.9));push(0,0,-.16*s);zed(7,i,136,0,{chop:0});pop();pop();if(s>.96)sparkle(x-d*56,-52,.1,6,'#ffe0a0');if(o.chips!==0)for(let j=0;j<3;j++){const e=((T*5.4+i*1.9)/TAU+j*.05)%1;if(e<.5)dot(x-d*(56-50*e),-50-60*e+160*e*e,3.6,'#e0b070',K,1.2)}}
const flareUp=(t0,x,y0,y1,co='#ff5a3a')=>{const q=(T-t0)/1.3;if(q<0)return;if(q<1){const y=mix(y0,y1,E(0,1,q)**.8);for(let i=1;i<16;i++)dot(x+5*sin(i*2+T*9),y+i*15,6-i*.34,i%2?'#ffd24a':'#ff7a3a');lite(x,y,70,co,1);dot(x,y,8,'#fff',co,3)}
 else{const e=T-t0-1.3;if(e<4.5){const f=1-e/4.5,r=230*(1-exp(-3*e));lite(x,y1,r*2.4,co,.75*f);for(let i=0;i<54;i++){const a=i*TAU/54,z=r*(.55+.45*rand(i));dot(x+cos(a)*z,y1+sin(a)*z+42*e*e,5*f,i%2?co:'#fff')}}}}
const ropeTo=(x,y,u,v,s=0,w=5)=>{wire(x,y,u,v,s,K,w+3);wire(x,y,u,v,s,'#d9b06a',w-1)}
const forest=(xs,o={})=>{for(const [i,x] of xs.entries()){const h=250+110*rand(i*7+x);pine(x,2+(i%3)*3,h,i,SKY[pal].f)}}
const eyesIn=(x,y,s=1,col='#d9ff6a',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
const SIL=createCanvas(1920,1080)
function silhouette(col,fn,a=1){const o=c,m=c.getTransform(),x=SIL.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,1920,1080);c=x;init();const k=1920/o.canvas.width;x.setTransform(m.a*k,m.b*k,m.c*k,m.d*k,m.e*k,m.f*k);fn();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.globalAlpha=1;x.fillStyle=col;x.fillRect(0,0,1920,1080);c=o;c.save();c.setTransform(1/k,0,0,1/k,0,0);c.globalAlpha=a;c.drawImage(SIL,0,0);c.restore()}
const swingA=(hits,amp=1.15)=>{ // angle of a swinging log that is back at its low point exactly on every hit
 let a=.0;for(const h of hits){const q=T-h;if(q>-1.5&&q<1.5)a=q<0?amp*sin((q+1.5)/1.5*PI)*(q>-1.5?1:0):-.32*amp*sin(q/1.5*PI)}return a}
// ---------- 0 · Opening: three real moments of the film ----------
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'red',cam:[[0,0,0,1]],hook:[
 [9,19.35,2,{cam:q=>[900-10*q,-330,1.42+.05*q],badge:['THE FLOOR IS GOING!',960,130,.5]}],
 [11,27.15,2,{cam:q=>[430+20*q,-960,1.0+.03*q],badge:['WHO GAVE THEM A BLIMP?!',960,950,.1]}],
 [1,26,2.05,{sil:'#ffd76a',horde:1,cam:q=>[0,-292,1.12+.04*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,34,2,{sil:'#3fefff',cam:q=>[-300,-525,.76+.02*q],title:'LEVEL 10 ?',ask:[1190,640]}],
 [14,4,2.3,{sil:'#ff9a2e',cam:q=>[90,-560,.7-.02*q],title:'LEVEL 14 ?',ask:[960,640]}],
 [15,10,1.95,{sil:'#201018',cam:q=>[90,-460,.7],title:'LEVEL MAX ?',eyes:(q,op)=>hookEye(960,450,150+16*q,op,['#f4ffd0','#8dff5a','#1f7a2a'],0,[.16*sin(q*3.4),.2])}]],
 sfx:[[0,'roar'],[.55,'crash'],[2,'whoosh'],[2.2,'screech'],[4,'thud'],[4.3,'drumfist'],[6.05,'thud'],[6.35,'drumfist'],[8.05,'thud'],[8.35,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'THE LOOKOUT',L:1,dur:37,pal:'dusk',news:['vn'],
 cam:[[0,10,-330,2.05],[5.4,20,-330,2.05],[8.4,-300,-210,1.4],[11.2,40,-220,1.5],[17,-10,-190,1.5],[22.8,-90,-190,1.42],[29,-90,-230,1.6],[31.6,0,-400,1.15],[37,0,-470,.98]],
 lad:t=>280*E(14.6,16.2,t),
 crew:{vn:[[-3,'hut',-30,'tea',3],[5.9,'hut',-120,'scope'],[9.8,'hut',-120,0,1],[10.4,'hut',118,0,1],[14.4,'hut',10,'pull',2],[16.4,'hut',-110,0,2],[29.4,'hut',-60,0,1],[30.8,'hut',60,'torch',1]]},
 guns:[{k:'rifle',n:'vn',x:138,y:'0',d:1,from:11.3,to:14.3},{k:'rifle',n:'vn',x:-138,y:'0',d:-1,from:17.2,to:29.2}],
 horde:[{d:-1,wall:-134,from:5.4,to:35,gap:.62,mix:[0,1,2],top:150,far:700,rate:[[17,1.15],[29,1.3]],kill:17.4,killTo:29,spread:60},{d:1,wall:134,cliff:RAV0+8,from:-1.5,to:34,gap:1.1,mix:[0,1,2],top:150,vc:1.25,rate:[[11,1.2],[14.6,1.2]],kill:11.6,killTo:14.6,spread:50}],
 warn:[[23.8,'THEY ARE STACKING UP!'],[32.2,'S.O.S.!']],
 lines:[[3.1,'vn','Quiet evening. Good tea.',2.3],[6.3,'vn','Hm? Who is out there?',2.2],[11.6,'vn','Stop right there!',2],[14.7,'vn','No ladder for you!',2.1],[19.2,'vn','Ha! Nobody climbs this.',2.4],[25.6,'vn','That is cheating!',2.2],[30.9,'vn','HELP! ANYBODY!',1.8]],
 shake:[[29,5],[30.4,7]],air:t=>({fly:.9,leaf:.3}),
 back(t){forest([-1300,-1180,-1040,-930,-800,-700]);for(let i=0;i<9;i++){const a=E(5+i*.25,5.6+i*.25,t)*(1-E(12,14,t));if(a>0){push();alpha(a);eyesIn(-1010+i*44+20*rand(i),-60-46*rand(i*3),1.2,'#d9ff6a',i);pop()}}
  for(let i=0;i<9;i++){const q=(t-5-i*.08)/3.4;if(q>0&&q<1){const x=-900+i*34+500*q,y=-260-i*14-420*q;const w=9*sin(t*17+i);curve([x-15,y-w,x-6,y-3,x,y,x+6,y-3,x+15,y-w],'#1a1024',4)}}},
 mid(t){const n=5*E(23,30,t);if(n>0)pile(-262,6,n);flareUp(32,70,-420,-860);if(t>29.6){const q=E(29.6,30.4,t);push(-172,-282+70*(1-q));for(const d of [0,26]){line(-10+d,20,-4+d,-6,K,13);line(-10+d,20,-4+d,-6,'#8aa85a',8);for(let i=0;i<3;i++)line(-8+d+i*5,-6,-6+d+i*6,-16,K,7),line(-8+d+i*5,-6,-6+d+i*6,-16,'#8aa85a',3.6)}pop()}},
 beacons:i=>.55+.45*E(33.6+i*.3,34+i*.3,T),lights:1,sfx:[[5,'eerie'],[14.7,'grind'],[32,'rocket'],[33.3,'boom']]})
// ---------- 2 ----------
LV.push({num:'2',title:'BAMBOO TEETH',L:2,dur:36,pal:'night',news:['th','id'],join:{th:6.1,id:7.6},
 cam:[[0,-120,-250,1.6],[4,-120,-250,1.55],[5.8,-60,-260,1.3],[8.4,-40,-250,1.45],[12.2,0,-170,1.6],[16.4,0,-190,1.4],[26,0,-190,1.3],[28.6,0,-110,1.75],[36,0,-130,1.55]],
 parts:{collar:12.8},qr:[16.6,28.3],
 crew:{vn:[[-3,'hut',-108,'hammer',2],[7,'hut',-60,'cheer'],[9.4,'hut',-30,0,3],[10.6,'hut',-40,'rope'],[14,'hut',-120,0,2]],th:[[6.3,'hut',-96,'cheer'],[8.8,'hut',40,'plank'],[12.6,'hut',60,'hammer'],[16,'hut',90,0,2]],id:[[7.7,'hut',60,'cheer'],[9.6,'hut',110,'plank'],[12.4,'hut',110,'hammer'],[14.2,'hut',120,0,2]]},
 hide:(n,t)=>(n==='th'&&t<6.3)||(n==='id'&&t<7.7),
 guns:[{k:'rifle',n:'vn',x:-142,y:'0',d:-1,from:14.6},{k:'rifle',n:'id',x:142,y:'0',d:1,from:15},{k:'rang',n:'th',x:100,y:'0',d:1,from:17}],
 horde:[{d:-1,wall:-134,from:-9,to:33,gap:.55,mix:[0,1,2,0,4],top:104,far:760,rate:[[14,1.5],[27,1.6]],kill:14.8,spread:90},{d:1,wall:134,cliff:RAV0+8,from:-12,to:32,gap:.8,mix:[0,1,2],top:104,vc:1.3,rate:[[14,1.4],[27,1.6]],kill:15.2,spread:60}],
 sweeps:[[6.3,-520,-130,'knock',900],[13.3,-190,190,'knock',0,-400,-20],[20.4,-190,190,'knock',0,-400,-20],[24.6,-190,190,'knock',0,-400,-20]],
 show:[[13.1,'BAMBOO SPIKES','nobody climbs past these',[-176,-166,352,70]]],
 warn:[[28.4,'THEY ARE CHOPPING THE LEGS!']],
 lines:[[3.1,'vn','Off my porch! Off!',2.2],[6.7,'th','Sorry we are late!',2],[9.1,'id','You need bamboo. Lots.',2.3],[14.2,'id','Climb THAT.',1.9],[17.6,'vn','They slide right off!',2.2],[29.6,'th','Why is the floor moving?',2.3],[32.4,'vn','The legs. THE LEGS!',2.4]],
 shake:[[6.2,14],[12.9,9],[28.6,6],[30,7],[31.4,8],[32.8,10],[34.2,12]],air:t=>({fly:.8}),
 twist:t=>({A:{rot:-.012*sin(t*3)*E(28,30,t)-.05*E(33.4,35.6,t),px:-130}}),
 back(){forest([-1250,-1120,-960,-840])},
 mid(t){if(t<8.4)pile(-262,6,5,{fall:t-6.2});
  if(t<6.3&&t>3.6){const q=E(3.6,6.3,t),a=mix(-1.25,.42,q),L0=760,X=-100-sin(a)*L0*-1,ax=-420,ay=-1010,x=ax-sin(a)*L0*-1*-1,y=ay+cos(a)*L0;ropeTo(ax,ay,x,y-30,0,5);push(x,y,a*.5);box(-120,-24,250,13,'#e8c878',K,2.8,5);for(let i=0;i<7;i++)line(-104+i*36,-24,-104+i*36,-11,'#7a5a2a',2.4);ball('th',0,0,21,-1,{mood:2,gear:'band'});pop()}
  if(t>4.6&&t<7.7){const q=E(4.6,7.6,t),x=mix(760,60,q),y=mix(-760,-280,q)-40*sin(q*PI);ropeTo(900,-820,-20,-470,40,5);push(x,y);line(0,-40,0,-64,K,5);ball('id',0,0,21,-1,{mood:3,air:0});pop();box(x-30,y-70,60,8,'#8b97b0',K,2.4,3)}
  if(t>27.2)for(let i=0;i<6;i++){const d=i%2?1:-1,x0=d*(520+i*60),x1=d*(196+26*floor(i/2)),u=E(26.6,28.6,t);if(u<1){push(mix(x0,x1,u),6,0,d,1);zed(7,i,136,t*60);pop()}else chopper(x1,d,i)}},
 sfx:[[3.8,'whoosh'],[6.2,'crash'],[12.8,'thud'],[28.4,'chop'],[33.4,'creak']]})
// ---------- 3 ----------
LV.push({num:'3',title:'STONE FEET',L:3,dur:37,pal:'mist',news:['us','gb'],join:{us:5.4,gb:5.6},
 cam:[[0,0,-140,1.6],[3,-60,-140,1.5],[4.4,-420,-150,1.25],[7,-240,-150,1.35],[10,0,-150,1.45],[15,0,-190,1.35],[19.4,60,-210,1.45],[24,0,-220,1.25],[29,-300,-220,1.12],[37,-560,-240,1.05]],
 build:{gate:10.6,armory:16.6},metres:()=>8,
 twist:t=>({A:{rot:(-.05-.012*sin(t*4))*(1-E(10.6,11.6,t)),px:-130}}),
 crew:{vn:[[-3,'hut',-60,0,1],[11.8,'hut',-110,'cheer']],th:[[-3,'hut',30,0,1],[11.8,'hut',0,'cheer'],[14,'hut',40,0]],id:[[-3,'hut',90,0,1],[11.8,'hut',60,'cheer']],gb:[[6.6,-300,0,'crate'],[8.4,-196,0,'hammer'],[10.4,-196,0,'cheer'],[12.4,-300,0,0],[13.6,-206,0,'crate'],[15,'gate',230,'crate',0,'crate'],[23,'gate',70,'hammer']],us:[[6.6,-250,0,0,2],[14.8,'gate',120,'crate',2,'crate'],[17.6,'armory',150,'crate',2,'crate'],[19.4,'armory',262,0,2]]},
 hide:(n,t)=>(n==='us'||n==='gb')&&t<6.6,
 guns:[{k:'rifle',n:'us',x:-236,y:0,d:-1,from:7,to:14.7},{k:'rifle',n:'vn',x:-142,y:'0',d:-1,from:14},{k:'rifle',n:'id',x:142,y:'0',d:1,from:14.4},{k:'mg',n:'us',x:196,y:-RH-7,d:1,ledge:1,from:20.4},{k:'rang',n:'th',x:-100,y:'0',d:-1,from:17}],
 horde:[{d:-1,wall:-330,from:4,to:14.6,gap:.6,mix:[0,1,2],far:700,rate:[[7,1.5],[14,1.5]],kill:7.6,killTo:14.6,hold:1,spread:80},{d:-1,wall:-152,from:12,to:35,gap:.42,mix:[0,1,2,7,3],top:118,far:900,rate:[[17,1.6],[28,2.4]],kill:17,spread:90},{d:1,wall:152,cliff:RAV0+8,from:-10,to:33,gap:.62,mix:[0,1,2],top:118,vc:1.4,rate:[[14,1.2],[21,3.2],[34,3.2]],kill:15,spread:50}],
 show:[[11.4,'STONE BASE','chop this, zombies',[-150,-136,300,136]],[17.8,'THE NEST','drums, poles, a bamboo piano',[-150,-272,300,136]]],
 warn:[[31,'WHO EATS A FOREST?']],
 lines:[[2.9,'vn','We are going to fall!',2],[5.6,'us','DELIVERY!',1.8],[8,'gb','Wood? You need stone.',2.2],[12.8,'gb','There. Solid.',1.8],[20.8,'us','My kind of window.',2.2],[26,'vn','They broke their axes!',2.3],[32,'th','The trees are falling...',2.4],[34.6,'gb','What is THAT?',2]],
 shake:[[5.2,14],[10.7,12],[17.6,9],[29.4,6],[30.6,7],[31.8,9],[33,11],[34.2,13],[35.4,15]],air:t=>({}),
 back(t){forest([-1500,-1400,-1180,-1060,-940].filter((x,i)=>t<29));if(t>=29)[-1500,-1400,-1180,-1060,-940].forEach((x,i)=>{const q=max(0,t-29.2-i*1.2);push(x,6,1.5*min(1,q*1.1)**2);pine(0,0,300+40*i,i,SKY[pal].f);pop();if(q>.8&&q<1.7)for(let j=0;j<8;j++)puff(x+j*36,-10,40+60*(q-.8),j,.6*(1.7-q))});if(t>31){const x=mix(-1750,-1120,E(31,37,t));silhouette('#2f5a50',()=>{push(x,10,0,1.02);timberjaw({jaw:.4+.4*sin(t*9)});pop()},.94);lite(x+82,-240,60,'#ff9a1e',.9);lite(x+114,-246,50,'#ff9a1e',.9)}},
 mid(t){for(let i=0;i<6;i++){const d=i%2?1:-1,x=d*(196+26*floor(i/2)),k=d<0?5.2+.1*i:10.9;if(t<k)chopper(x,d,i);else if(t<k+1.5){push(x,6,0,d,1);fall('knock',t-k,136,e=>zed(7,i,136,0,e),i);pop()}}},
 front(t){const x=-1500+1180*E(3,6,t);if(t>2.6&&t<30){const gone=E(26,29,t);truck(x-900*gone,8,{dist:x-900*gone,d:1,tilt:t>5&&t<5.5?-.06:0,n:t<6.6?'us':0,load:()=>{for(let j=0;j<3;j++)for(let i=0;i<4-j;i++)if(t<8+j*1.6||t<6)box(-98+i*30+j*14,-60-j*24,28,23,i%2?'#9aa0b0':'#7f8598',K,2.6,3);if(t<6.6)ball('gb',-10,-38,17,1,{mood:3})}});if(t<6.4)for(let i=0;i<7;i++){const e=(t*2.4+i/7)%1;puff(x-110-80*e,-10-30*e,26+50*e,i,.6*(1-e))}}},
 sfx:[[3,'engine'],[5.2,'crash'],[8.6,'hammer2'],[10.6,'grind'],[29.6,'crash'],[31.8,'crash'],[34.2,'crash'],[35,'roar']]})
// ---------- 4 ----------
const BITES=[6.4,9.4,12.4],SWINGS=[23.2,26.2,29.2,34.4]
LV.push({num:'4',title:'TIMBERJAW',L:4,dur:45,pal:'sunset',news:['jp','de'],join:{jp:12.6,de:12.8},
 boss:{name:'TIMBERJAW',hp:[[3.4,1],[23,1],[23.6,.78],[26.2,.78],[26.8,.52],[29.2,.52],[29.8,.3],[34.4,.3],[35,0]]},
 cam:[[0,-200,-170,1.35],[3,-420,-170,1.35],[6.2,-250,-170,1.6],[10.6,-120,-260,1.3],[13.4,-60,-330,1.25],[16,-150,-150,1.55],[19,-60,-270,1.25],[21.6,-230,-230,1.4],[31,-260,-210,1.4],[34.2,-200,-240,1.3],[35.6,160,-420,.85],[38.2,260,-200,.9],[40.4,60,-360,1.1],[45,260,-330,.95]],
 build:{shop:18.4},
 twist:t=>{let r=0;for(const b of BITES)r-=.034*E(b,b+.35,t);return{A:{rot:r*(1-E(15.8,18,t))+.006*sin(t*13)*(t>6&&t<18?1:0),px:-150}}},
 crew:{us:[[-3,'armory',30,0,1],[7,'armory',40,0,1],[35,'armory',60,'cheer']],vn:[[-3,'hut',-40,0,1],[19.8,'hut',-60,0,2],[36,'hut',-40,'cheer']],th:[[-3,'hut',40,0,1],[36,'hut',30,'cheer']],gb:[[-3,'gate',150,0,1],[19.6,'gate',60,'hammer'],[36,'gate',120,'cheer']],id:[[-3,'armory',100,0,1],[20,'armory',80,'crate'],[36,'armory',110,'cheer']],jp:[[12.8,'hut',90,'cheer'],[14.4,'hut',-90,'rope'],[20.6,'shop',44,'pull',2],[36,'shop',60,'cheer']],de:[[12.8,'hut',120,0,2],[13.4,'gate',40,'wrench'],[15.6,'gate',26,'crank',2],[18.6,'gate',40,'wrench'],[36,'gate',200,'cheer']]},
 hide:(n,t)=>(n==='jp'||n==='de')&&t<12.8,
 guns:[{k:'mg',n:'us',x:-196,y:-RH-7,d:-1,ledge:1,to:6.42},{k:'rifle',n:'us',x:-122,y:-RH-7,d:-1,from:8,to:35},{k:'rifle',n:'vn',x:-142,y:'0',d:-1,from:20.4,to:36}],
 horde:[{d:1,wall:152,cliff:RAV0+8,from:-10,to:32,gap:1.2,mix:[0,1,2],top:118,vc:1.2,spread:40}],
 bossShots:[[5,34,.3,['mg','rifle']]],aim:t=>[bvX(t)+70,-190,120],
 sweeps:[[36.4,100,320,'knock',0]],
 show:[[16.4,'BAMBOO JACK','straight again',[-226,-120,90,120]],[21,'SWINGING LOG','one very big hammer',[-330,-330,190,150]]],
 warn:[[6.6,'IT EATS TOWERS!'],[36.6,'TIMBER!',1,930],[41.6,'INCOMING!']],
 lines:[[4.2,'gb','It is a beaver. A BIG one.',2.2],[6.9,'us','It ate my window!',1.8],[9.1,'vn','We are tipping!',2],[13,'de','Who built this crooked?',2.2],[16.6,'de','Up. Up. Perfect.',2.2],[20,'jp','I brought a log.',2],[24.2,'us','Right in the teeth!',2],[31.6,'gb','No teeth? Try the stone.',2.3],[37.4,'th','Bye bye!',1.8],[42.6,'jp','Did a zombie just FLY?',2.4]],
 shake:[[4.6,8],[6.4,14],[9.4,14],[12.4,14],[17.6,6],[23.2,17],[26.2,17],[29.2,20],[32,8],[34.4,24],[38.6,12],[41.4,10]],air:t=>({leaf:.7}),
 back(t){},
 mid(t){ // the beaver, the jack and the log
  const x=bvX(t),fly=t-34.45;if(fly<4.4){if(fly>0){const X=x+230*fly,Y=-760*fly+0+260*fly*fly*1.0;push(X,min(BED,Y-120),fly*7.4);c.translate(0,120);timberjaw({toothless:1,jaw:.9});pop()}else{let near=0;for(const b of BITES)near=max(near,1-abs(t-b)/.6);push(x,8,hitRock(t));timberjaw({jaw:t<22?.25+.5*abs(sin(t*6)):.3+.25*sin(t*4),saw:t<22?26:6,toothless:t>29.2,reach:near});pop();for(const b of BITES)if(t>b&&t<b+1)for(let i=0;i<14;i++){const q=t-b,a=-PI*(.1+.8*rand(i+b)),v=230+240*rand(i*3);push(-160+cos(a)*v*q,-90+sin(a)*v*q+420*q*q,q*9+i);alpha(1-E(.6,1,q));box(-9,-3.5,18,7,i%2?'#e0b070':'#a8703e',K,1.6);pop()}}}
  chips(6.42,-200,-150,16,['#e0b070','#cdb283','#8b97b0'],{v:360});
  if(t>38.5&&t<40)for(let i=0;i<16;i++){const q=t-38.5,a=-PI*(.2+.6*rand(i)),v=300+300*rand(i*3);dot(490+cos(a)*v*q,BED+sin(a)*v*q+500*q*q,9*(1-q/1.5),'#cfeeff','#4a9fd0',2)}
  if(t>15&&t<45){const u=E(15.4,17.8,t);push(-190,0);for(const d of [-1,1])cane(d*24,4,d*15,-26-84*u,6.4,JADE,{seg:22,ink:2.8});box(-32,-24,64,25,'#a8662f',K,3.4,6);for(let i=0;i<5;i++)line(-26+i*13,-23,-26+i*13,0,'#5a301888',2.4);cane(0,-16,0,-28-84*u,10.5,BAM,{seg:22,ink:3.2});cane(-36,-32-86*u,36,-32-86*u,8,['#ff9a6a','#d9322e','#7a1620'],{seg:18,ink:3});tie(0,-24,10);pop();if(u>0&&u<1)sparkle(-190,-60,(t*3)%1*.5,6)}
  if(t>20.4&&t<44){const a=swingA(SWINGS,1.0),e=E(20.4,21.2,t);crane(-150,-2*RH-60,-1,{l:130});swingLog(-280,-2*RH-140,196*e,a)}
  for(const s of SWINGS)if(t>s&&t<s+.6){shock(-330,-196,t-s,260,'#ffe0a0');sparkle(-330,-196,t-s,16,'#fff0c0',3);if(s===29.2)for(let i=0;i<8;i++){const q=t-s,a=-PI*(.2+.6*rand(i)),v=300+200*rand(i*3);push(-330+cos(a)*v*q*-1,-180+sin(a)*v*q+500*q*q,q*14+i);poly([-9,-12,9,-12,4,14],'#f4f8ff',K,2.4);pop()}}
  if(t>8.4&&t<16){const q=E(8.4,12.6,t),o=E(13.6,16,t);balloon(mix(520,176,q)+500*o,mix(-1150,-2*RH-30,q)-700*o,.9,['#e8323c','#ffffff',gold],{crew:t<12.8?['jp','de']:[]})}
  // the first flung zombie, out of the east
  if(t>40.2&&t<43){const q=(t-40.2)/1.25;if(q<1){push(mix(1300,40,q),-300-1000*q*(1-q)-240*q,-q*11);zed(1,3,112,0,{climb:1});pop()}else{push(44,hutY()-104,.25);alpha(1-E(42.4,43,t));zed(1,3,112,0,{climb:1});pop()}}},
 far(t){},sfx:[[3.2,'roar'],[6.4,'chop2'],[9.4,'chop2'],[12.4,'chop2'],[16,'grind'],[23.2,'mega'],[26.2,'mega'],[29.2,'mega'],[30.4,'roar'],[34.4,'mega'],[38.5,'splash'],[40.3,'whoosh']]})
function bvX(t){const q=E(3,4.9,t),b=[23.2,26.2,29.2].reduce((s,h)=>s-(t>h?70*exp(-2.2*(t-h))*(1-exp(-9*(t-h)))*2.2:0),0),bk=E(30,31,t)-E(31.6,32.6,t);return mix(-1250,-300,q)+b-200*bk+(t>32.6&&t<34.4?14*sin(t*20):0)}
function hitRock(t){let a=0;for(const h of [23.2,26.2,29.2]){const q=t-h;if(q>0&&q<1.4)a-=.35*exp(-3*q)*sin(q*6)}return a}
// ---------- 5 ----------
const FLING=[3.3,4.8,6.2,7.7,9,10.4,11.6]
LV.push({num:'5',title:'THE OTHER SIDE',L:5,dur:43,pal:'noon',news:['br','mx'],join:{br:7.4,mx:7.7},
 cam:[[0,430,-260,.92],[3,960,-160,1.4],[4.6,300,-420,.95],[7,120,-330,1.2],[10,200,-330,1.2],[11.4,520,-330,1.15],[13.6,960,-200,1.35],[16.4,960,-190,1.3],[21,960,-280,1.15],[23.4,500,-300,1.05],[28,500,-320,1.0],[34,430,-300,.98],[37,560,-240,1.35],[43,520,-240,1.2]],
 build:{dock:16.4,bunk:19.6},parts:{gal:21.6},noTower:['B'],bridge:(id,t)=>t<22.6?0:{extend:E(22.6,25.6,t),sway:4},
 crew:{br:[[7.4,-560,0,0,2],[7.6,'shop',250,0,2,0,1],[11.2,206,-2*RH-7,0,2],[14.6,920,0,'hammer',0,0,1],[18,1010,0,'hammer'],[20.8,'bunk',170,'hammer',0,0,1],[24,'bunk',120,'cheer'],[27,'bunk',200,0,2]],mx:[[7.8,-600,0,0,2],[8,'shop',200,0,2,0,1],[12,206,-2*RH-7,0,2],[14.4,1010,0,'cheer',3,0,1],[16.4,870,0,'plank'],[21,'bunk',60,'hammer',0,0,1],[26,'dock',160,'rope']],jp:[[-3,'shop',220,'saw'],[8.6,'shop',120,0,1],[26.4,'shop',260,'plank'],[27.6,'bunk',60,'hammer',0,'plank'],[33,'bunk',40,'lantern']],gb:[[-3,'gate',70,'crate'],[27,'shop',200,'crate'],[29,'dock',70,'crate',0,'crate']],vn:[[-3,'hut',20,0,1],[12.6,'hut',-40,'cheer'],[25.8,'hut',30,'cheer'],[28.6,'hut',100,'scope']]},
 hide:(n,t)=>(n==='br'&&(t<7.4||t>11.8&&t<14.6))||(n==='mx'&&(t<7.7||t>12.4&&t<14.4)),
 guns:[{k:'mg',n:'us',x:196,y:-RH-7,d:1,ledge:1},{k:'ar',x:200,y:-2*RH-7,d:1,ledge:1,from:8.6,to:14},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'rifle',n:'id',x:-196,y:-RH-7,d:-1,ledge:1},{k:'ar',n:'br',x:1114,y:-RH-7,d:1,ledge:1,from:28},{k:'rifle',n:'mx',x:1106,y:-7,d:1,from:30.4}],
 horde:[{d:-1,wall:-152,from:-6,to:41,gap:.6,mix:[0,1,2,3,4],top:118,rate:[[4,1.6],[42,2]],spread:80},{d:1,wall:152,cliff:RAV0+8,from:-10,to:36,gap:1,mix:[0,1,2],top:118,vc:1.2,rate:[[4,1.4],[42,1.2]],by:['mg'],spread:40},{d:1,wall:1082,from:14.5,to:42,gap:.42,mix:[0,1,2,3],top:200,far:760,rate:[[28.4,2.2],[42,2.4]],kill:28.6,by:['ar','rifle'],spread:90},{d:1,path:[[RAV1-8,BED],[RAV1-8,0],[834,0],[834,-170],[430,-170,'h']],from:22,to:42,gap:.7,mix:[0,1,2],vc:1.7,dir:1}],
 show:[[17.6,'EAST TOWER','a nest on their side',[840,-272,240,272]],[25.8,'HANGING BRIDGE','do not look down',[150,-330,690,90]]],
 warn:[[3.6,'FLYING ZOMBIES!'],[37.2,'UNDER THE BRIDGE!']],
 lines:[[5.6,'th','They are THROWING them!',2.2],[8,'mx','Too far to shoot?',2],[10.2,'br','Not for my dragonfly.',2],[12.5,'mx','WOOOHOOO!',1.7],[14.7,'mx','Knock knock!',1.8],[18.4,'br','We build here now.',2.2],[27,'jp','It wobbles. A lot.',2.2],[31.6,'gb','One tower each side!',2.3],[38.6,'br','They are under my feet!',2.4]],
 shake:[[4.4,5],[5.9,5],[7.3,5],[8.8,5],[11,8],[14,18],[17.2,8],[20.5,8],[25.6,6]],air:t=>({leaf:.2}),
 back(t){},
 mid(t){ // the catapult and its passengers
  const cx=1060;if(t<14.1){let a=-.95;for(const f of FLING){const q=t-f;if(q>-.6&&q<1)a=q<0?mix(-.95,-1.1,sat((q+.6)/.5)):q<.12?mix(-1.1,.55,q/.12):mix(.55,-.95,E(.12,1,q))}push(cx,0);for(const d of [-46,46]){dot(d,-22,24,'#7a5030',K,4);dot(d,-22,7,'#d9a55a',K,2)}box(-80,-50,160,18,'#a8703e',K,3.6,3);beam2(-40,-46,0,-130,13,'#8a5a34');beam2(40,-46,0,-130,13,'#8a5a34');push(0,-112,a);beam2(-120,0,70,0,13,'#c98a4e');blob([-150,-8,-140,14,-112,14,-108,-8],'#c98a4e',K,3.4);dot(74,0,25,'#8a8f7a',K);dot(68,-8,8,'#aab09a');pop();for(const d of [-1,1]){push(d*110,4,0,d,1);zed(d<0?3:0,d+2,d<0?150:112,0,{shake:.6});pop()}pop()}
  else if(t<15.6){boom(cx,-60,t-14.05,120,3);for(let i=0;i<9;i++){const q=t-14.05,a=-PI*(.1+.8*rand(i*3)),v=260+320*rand(i);push(cx+cos(a)*v*q,-60+sin(a)*v*q+460*q*q,q*8+i);alpha(1-E(1,1.5,q));box(-34,-6,68,12,'#a8703e',K,3,3);pop()}}
  FLING.forEach((f,i)=>{const q=(t-f-.08)/1.35;if(q<0||q>1.5)return;const x1=[140,60,-60,150,20,120,-40][i],y1=[-330,-560,-600,-200,-560,-420,-590][i];if(q<1){push(mix(990,x1,q),mix(-200,y1,q)-560*4*q*(1-q)*.8,-q*13);zed(i%3,i,112,0,{climb:1});pop()}else{const e=(q-1)*1.35;sparkle(x1,y1,e,10,'#ffe0a0',2);push(x1-20*e,y1+560*e*e,e*5);zed(i%3,i,112,0,{climb:1});pop()}});
  // the rope, the ride
  if(t>10.95&&t<27){const q=E(10.95,11.25,t),x=mix(260,884,q),y=mix(-330,-150,q);ropeTo(214,-330,x,y,30*q,5);if(q<1){push(x,y,.28);dragonfly(1.25,T);pop()}else{push(884,0);pole(0,-160,6,8,['#c9a06a','#8a6236','#5a3a22'],0);pop()}
   for(const [n,t0,x1] of [['br',11.8,900],['mx',12.4,980]])if(t>t0&&t<t0+2){const u=((t-t0)/2)**1.25,X=mix(214,880,u),Y=mix(-330,-150,u)+30*2*u*(1-u)+34;push(X,Y,-.25);line(0,-30,0,-44,K,5);ball(n,0,8,21,1,{mood:n==='mx'?3:2});pop();box(X-14,Y-46,28,8,'#8b97b0',K,2.4,3)}}
 },
 spots:{mx:t=>t>12.4&&t<14.4?[mix(214,880,((t-12.4)/2)**1.25),mix(-330,-150,((t-12.4)/2)**1.25)+44]:null},
 sfx:[...FLING.map(f=>[f,'whoosh']),[10.9,'bolt'],[12,'zip'],[14.05,'boom'],[22.8,'grind']]})
// ---------- More props ----------
function scooter(x,d,n,o={}){push(x,o.y??6,o.tilt??0,d,1);const a=(o.dist??x)/14;for(const u of [-38,40]){dot(u,-14,15,'#2c2744',K,3.2);dot(u,-14,6,'#cfd8ea',K,1.8);line(u,-14,u+9*cos(a),-14+9*sin(a),K,2.2)}blob([-54,-22,-52,-48,-20,-54,-8,-26,22,-24,34,-64,44,-62,46,-18],grad(-50,-60,96,44,o.c0??'#ff5a4a',o.c1??'#b0202a'),K,3.8,.3);line(34,-62,26,-76,K,6);line(20,-76,34,-78,K,5);dot(46,-52,6,'#fff6c4',K,2.2);ball(n,-22,-52,19,1,{mood:3,gear:o.gear});if(o.back)o.back();pop()}
function cauldron(x,y,s=1){push(x,y,0,s);blob([-34,-56,-50,-40,-46,-14,-24,0,24,0,46,-14,50,-40,34,-56],vert(-56,56,'#d9764a','#7a3220'),K,4,.4);for(let i=0;i<8;i++)poly([-44+i*11,-28,-38.5+i*11,-36,-33+i*11,-28,-38.5+i*11,-20],'#ffd9a0aa');for(const d of [-1,1])curve([d*48,-40,d*62,-34,d*50,-22],K,9),curve([d*48,-40,d*62,-34,d*50,-22],'#b8552e',5);dot(0,-55,38,'#b8552e',K,3.4,9);dot(0,-55,32,'#ff7a2a',K,2,6.4);for(let i=0;i<5;i++){const e=(T*1.1+i/5)%1;dot(-22+i*11,-56,3+4*e,'#ffb46a','#c94a1a',1.3,1.6+2*e);puff(-20+i*11+5*sin(T*2+i),-62-54*e,18+28*e,i,.45*(1-e))}pop()}
function soupCart(x,n,open,d=1){const y=bridgeY(BR[0],x)+3;push(x,y);box(-46,-20,92,12,'#a8703e',K,3.2,3);for(const u of [-30,30]){dot(u,-7,10,'#8a5a34',K,3);dot(u,-7,3,'#e0b070')}cauldron(0,-18,.8);if(open){poly([-14,-10,14,-10,18,8,-18,8],'#5d6a86',K,3)}pop();if(n)ball(n,x-d*70,y-4,21,d,{gear:'chef',mood:2,run:open?0:.6})}
function torn(x,y,d,q,n=13,o={}){ // half of the hanging bridge, swinging down from where it is still tied
 let X=x,Y=y;for(let i=0;i<n;i++){const flat=d>0?0:PI,a=mix(flat,PI/2,E(0,.9,q-i*.02))+(o.wild??.3)*exp(-q*.8)*sin(q*5-i*.32)+.03*sin(T*1.6+i*.4),u=X+27*cos(a),v=Y+27*sin(a),nx=-sin(a)*-d,ny=cos(a)*-d;line(X+nx*40,Y+ny*40,u+nx*40,v+ny*40,K,6);line(X+nx*40,Y+ny*40,u+nx*40,v+ny*40,'#d9b06a',3);if(i%2===0){line(X,Y,X+nx*40,Y+ny*40,K,4);line(X,Y,X+nx*40,Y+ny*40,'#d9b06a',2)}if(i%5!==3||i===0){push((X+u)/2,(Y+v)/2,a);box(-12,-4.6,24,9.4,vert(-4.6,9.4,...(i%3?BAM:JADE)),K,2.2,4);pop()}X=u;Y=v}return[X,Y]}
const chips=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??1.4;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=-PI*(.05+.9*rand(i*3+t0)),v=(o.v??320)*(.5+.8*rand(i*7+t0));push(x+(o.w??30)*(rand(i)-.5)*2+cos(a)*v*q,y+sin(a)*v*q+480*q*q,q*(7+6*rand(i))*(i%2?1:-1));alpha(1-E(D*.65,D,q));const s=.7+.8*rand(i*5);box(-18*s,-5*s,36*s,10*s,co[i%co.length],K,2.2,2);pop()}}
const splash=(t0,x,s=1)=>{const q=T-t0;if(q<0||q>1.5)return;for(let i=0;i<18;i++){const a=-PI*(.18+.64*rand(i+x)),v=(300+330*rand(i*3))*s;dot(x+cos(a)*v*q,BED+sin(a)*v*q+520*q*q,(10-3*q)*s*(1-q/1.6),'#cfeeff','#4a9fd0',2)}}
const lampRow=(a=1)=>[[-20,realY(HY)-40,190,.9*a],...PLAN.filter(r=>alive(r)&&S1(r)>=1&&!(lost[r[0]+r[1]]>0)).map(r=>[TW[r[0]].x,-(r[1]+.5)*RH,150,.85*a])]
// ---------- 6 ----------
LV.push({num:'6',title:"DON'T LOOK DOWN",L:6,dur:39,pal:'autumn',news:['it','fr'],join:{it:7.4,fr:7.9},
 cam:[[0,520,-250,1.25],[3.4,500,-240,1.6],[6,480,-250,1.45],[7.6,-420,-170,1.25],[10,-160,-240,1.2],[12.4,40,-420,1.05],[15.6,700,-330,1.05],[18.2,420,-280,1.45],[24,560,-280,1.4],[27,700,-230,1.25],[30.5,420,-300,1.0],[39,300,-420,.98]],
 build:{kitchen:11.6,cellar:14.8},bridge:(id,t)=>({sway:mix(30,4,E(24,29,t)),dip:[.52,14*(1-E(24,28,t))*(1+.6*sin(t*5))]}),
 crew:{jp:[[-3,480,-2*RH-7,'plank',1],[4.6,470,-2*RH-7,'cheer',1],[8.4,'shop',250,0,1],[13,'shop',210,'saw']],gb:[[-3,610,-2*RH-7,'crate',1],[2.6,'bunk',50,0,1],[16.6,'cellar',56,'barrel']],
  it:[[8.6,-190,0,0,3],[9,'gate',60,0,2],[12.6,'kitchen',120,'pot'],[16.4,236,-2*RH-7,0,2]],fr:[[8.8,-240,0,0,3],[9,'gate',90,0,2],[16.2,'cellar',40,'barrel'],[27.6,'cellar',60,'cheer']],vn:[[-3,'hut',60,0,1],[17.6,'hut',80,'scope'],[29,'hut',70,'cheer'],[32,'hut',30,'lantern']],mx:[[-3,'bunk',30,0,1],[28.4,'bunk',150,'cheer']],kr:[]},
 hide:(n,t)=>(n==='it'&&(t<8.6||t>17.4&&t<29))||(n==='fr'&&t<8.8),
 guns:[{k:'mg',n:'us',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'rifle',n:'id',x:-196,y:-RH-7,d:-1,ledge:1},{k:'ar',n:'br',x:1114,y:-RH-7,d:1,ledge:1},{k:'gb',x:-206,y:-2*RH-7,d:-1,from:19}],
 horde:[{d:-1,wall:-152,from:-9,to:33,gap:.6,mix:[0,1,2,3,7],top:120,rate:[[3,1.5],[20,2.4]],spread:80},{d:1,wall:1082,from:-9,to:32,gap:.55,mix:[0,1,2,3,4],top:210,far:760,rate:[[3,1.7],[30,2.2]],by:['ar'],spread:90},
  {d:1,path:[[RAV1-8,0],[834,0],[834,-170],[170,-170,'h']],from:-13,to:25,gap:.48,mix:[0,1,2],vc:1.7,dir:1,rate:[[3,.35],[18,0]],by:['mg'],reach:2000},{d:1,wall:152,cliff:RAV0+8,from:-8,to:30,gap:1.1,mix:[0,1,2],top:118,vc:1.2,rate:[[3,.8]],by:['mg'],spread:40}],
 sweeps:[[7.2,-900,-170,'knock',640]],
 pours:[[18.9,2.1,330,-2*RH+2],[21.7,2.1,470,-2*RH+10],[24.6,2.4,610,-2*RH+8]],drops:[[17.4,830,-2*RH-50],[19.6,828,-2*RH-50],[22,832,-2*RH-50],[24,829,-2*RH-50],[26.4,830,-2*RH-50],[20.6,1096,-2*RH-50],[25.2,1098,-2*RH-50]],
 show:[[12.5,'KITCHEN','soup of the day: LAVA',[-150,-544,300,136]],[15.7,'BARREL CELLAR','look out below',[840,-408,240,136]]],
 warn:[[3.4,'UNDER YOUR FEET!']],
 lines:[[2.8,'jp','Do not. Look. Down.',2.2],[5,'jp','I LOOKED DOWN!',1.8],[8.2,'it','Who ordered soup?',2],[10,'fr','And barrels. Many barrels.',2.2],[17.2,'gb','Mind your head!',1.9],[21.9,'it','Extra spicy!',2],[28.4,'mx','The bridge is clean!',2.1],[32.2,'vn','It is getting dark...',2.2],[35.2,'th','How dark?',1.5]],
 spots:{it:t=>t<8.6?[mix(-1500,-190,E(6.4,8.6,t))-22,-40]:t>17.4&&t<29?[itX(t)-70,-300]:null,fr:t=>t<8.8?[mix(-1700,-240,E(6.6,8.8,t)),-60]:null},
 shake:[[3.4,8],[5,8],[12.5,8],[15.7,8]],air:t=>({leaf:1}),
 dark:t=>.62*E(31,38,t),lamps:t=>lampRow(),beacons:i=>.6+.4*E(32,36,T),
 front(t){if(t>5.8&&t<9)scooter(mix(-1500,-190,E(6.4,8.6,t)),1,t<8.6?'it':'it',{dist:mix(-1500,-190,E(6.4,8.6,t)),gear:'chef',tilt:t<7?-.12:0,back:()=>{push(-96,-8);box(-34,-22,62,9,'#a8703e',K,3);dot(-8,-8,12,'#2c2744',K,3);cauldron(-4,-22,.62);pop()}})
  if(t>5.8&&t<8.8){const x=mix(-1700,-240,E(6.6,8.8,t));push(x,-24,x/28);dot(0,0,28,'#a8672f',K,3.4);line(-26,0,26,0,'#5a3018',3);dot(0,0,18,null,'#5a3018',3);pop();ball('fr',x,-54,21,1,{run:1,mood:3})}},
 mid(t){for(let i=0;i<7;i++){const t0=1+i*1.35,q=t-t0;if(q>0&&q<1.7){push(360+((i*97)%330),-2*RH+700*q*q,q*6);box(-13,-4,26,9,'#c98a4e',K,2.2,2);pop()}}
  if(t>17.4&&t<29){const x=itX(t),o=(S.lv.pours).some(p=>t>p[0]-.1&&t<p[0]+p[1]);soupCart(x,'it',o,t<27.2?1:-1)}},
 sfx:[[3.4,'creak'],[5,'creak'],[6.4,'engine'],[11.7,'grind'],[14.9,'grind'],[18.9,'fire'],[21.7,'fire'],[24.6,'fire']]})
function itX(t){return keyed([[17.4,236],[18.7,330],[21,330],[21.7,470],[23.8,470],[24.5,610],[27,610],[29,236]],t,1)}
// ---------- 7 ----------
const beamE=t=>keyed([[18.4,900,-700],[19.4,1200,-60],[21.6,1500,-50],[24,1120,-120],[26,760,-40],[28.4,1250,-60],[30.2,1700,-560],[31.6,1880,-640],[38,1890,-650]],t,1)
const beamEy=t=>keyed([[18.4,900,-700],[19.4,1200,-60],[21.6,1500,-50],[24,1120,-120],[26,760,-40],[28.4,1250,-60],[30.2,1700,-560],[31.6,1880,-640],[38,1890,-650]],t,2)
const beamW=t=>keyed([[21,-900],[23,-420],[25.4,-760],[28,-330],[31,-620],[34,-420],[38,-700]],t,1)
LV.push({num:'7',title:'NIGHT WATCH',L:7,dur:39,pal:'night',news:['kr','eg'],join:{kr:7.6,eg:8},
 cam:[[0,60,-380,1.3],[4,500,-420,1.0],[6,1200,-240,1.15],[10.6,1040,-240,1.3],[12.8,120,-480,1.1],[16.6,160,-560,1.35],[19.4,700,-330,.95],[23,860,-260,1.0],[25,-160,-300,.95],[28.6,300,-340,.85],[31,1250,-560,.85],[39,1330,-600,.9]],
 build:{radio:13.2},
 crew:{kr:[[-3,2100,0,'lantern',1],[4.4,1990,0,'lantern',1],[6,'dock',170,'lantern',1],[10.8,'radio',285,0,2,'lantern']],eg:[[-3,2200,0,0,1],[4.6,2070,0,0,1],[6.2,'dock',120,0,1],[11.2,'radio',90,'phone',2]],vn:[[-3,'hut',60,'scope',1],[14,'hut',30,'cheer'],[17,'hut',90,'scope']],fr:[[-3,'cellar',60,0,1],[8,'dock',60,0,1],[12,'cellar',70,'barrel']],it:[[-3,'kitchen',130,'pot'],[31,'kitchen',210,0,1]]},
 guns:[{k:'mg',n:'us',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'rifle',n:'id',x:-196,y:-RH-7,d:-1,ledge:1},{k:'ar',n:'br',x:1114,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'mx',x:1106,y:-7,d:1,from:7},{k:'gb',n:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',x:206,y:-2*RH-7,d:1,from:20}],
 horde:[{d:-1,wall:-152,from:-9,to:36,gap:.36,mix:[0,1,2,3,7],top:230,far:1000,rate:[[5,.5],[20,.6],[23,3.2],[36,2.4]],spread:120},{d:1,wall:1082,from:-6,to:34,gap:.32,mix:[0,1,2,3,4],top:250,far:900,rate:[[3,.4],[9,1.2],[18,.5],[19.6,4],[34,2.4]],spread:120},{d:1,wall:152,cliff:RAV0+8,from:-9,to:34,gap:.7,mix:[0,1,2],top:118,vc:1.2,rate:[[3,.5],[19,1.4]],by:['mg'],spread:40}],
 sweeps:[[8,1090,1500,'shot',900]],
 show:[[14.2,'BIRD POST','who else is out there?',[-150,-680,300,136]],[19,'OWL LAMPS','saved from the east tower',[150,-690,110,140]]],
 warn:[[5.2,'A LIGHT WENT OUT!'],[31.7,'WHAT IS THAT?']],
 lines:[[2.9,'vn','I can not see a thing.',2],[6.4,'kr','OPEN THE DOOR!',1.7],[9,'eg','Our tower... it is gone.',2.3],[11.6,'kr','But I saved the lamp!',2.2],[16.6,'kr','Eyes shut, everyone.',1.8],[20.6,'us','Oh. There they are.',2],[25,'gb','Smile, gentlemen!',2],[29.4,'eg','I hear a bell... do you?',2.3],[34.6,'it','Tell me that is a hill.',2.4]],
 shake:[[8,6],[13.9,8],[33.8,14],[36,16]],air:t=>({fly:.4}),
 beacons:i=>i===2?1-E(4.9,5.3,T)*(rand(floor(T*14))<.5&&T<5.5?.4:1):1,
 dark:t=>mix(.64,.42,E(18.6,20,t)),power:()=>S&&T<18.5?.6:1,
 lamps(t){const o=lampRow(t<18.5?.7:1);const k=where('kr'),q=S.tracks.kr&&k;if(q&&t<18.4)o.push([q.x+16,q.y-26,210,1]);if(t>18.4)for(let i=1;i<9;i++){const u=i/8;o.push([mix(214,beamE(t),u),mix(-640,beamEy(t),u),60+190*u,.95,''])}if(t>21)for(let i=1;i<9;i++){const u=i/8;o.push([mix(-214,beamW(t),u),mix(-640,-50,u),60+180*u,.95,''])}for(const s of S.shots)if(t>s.t0&&t<s.t+.18)o.push([s.x,s.y,130,.9]);return o},
 far(t){},
 behind(t){if(t>29){const k=E(29,31,t),x=1900,y=-560;push();alpha(k);poly([1500,60,1560,-150,1700,-300,1840,-330,2010,-320,2180,-190,2300,60],'#101a3a',K,5);silhouette('#16204a',()=>knuckles(x,y,{s:1,hL:[x-2,y-20-60*abs(sin(t*7))],hR:[x+2,y-20-60*abs(cos(t*7))],fL:[x-80,y+250],fR:[x+80,y+250],mouth:t>33.6?1:.2}),.98);const f=E(31,31.6,t);if(f>0){eyeGlow(x-23,y-178,10,'#ff4a2a');eyeGlow(x+23,y-178,10,'#ff4a2a')}pop()}},
 mid(t){for(let i=0;i<16;i++){const x=[1250,1330,1410,1490,1580,1660,-300,-380,-470,-560,-640,-720,-820,1180,1740,-900][i];if(t<19||x<0&&t<22)eyesIn(x+12*sin(t*.7+i),-70-26*rand(i),1.1,'#d9ff6a',i*.7)}
  if(t>18.2)searchlight(206,-4*RH-7,atan2(beamEy(t)+640,beamE(t)-206),E(18.4,18.6,t),hypot(beamE(t)-206,beamEy(t)+640)+60,.9);if(t>20.8)searchlight(-206,-4*RH-7,atan2(590,beamW(t)+206),E(21,21.2,t),hypot(beamW(t)+206,590)+60,.9)},
 sfx:[[5,'zap'],[13.3,'grind'],[18.4,'thud'],[21,'thud'],[29.2,'bell'],[31.6,'bell'],[33.6,'roar']]})
// ---------- 8 ----------
const AS=1.05
function ape8(t){ // chest and limbs of Old Knuckles on tower B
 const deck=-3*RH-4;let x=960,y=deck-250*AS+8,o={s:AS,mouth:.25+.2*sin(t*3),front:'L'}
 if(t<10.7){const q=sat((t-9.3)/1.4);x=mix(2100,960,q);y=mix(-600,deck-255*AS,q)-420*4*q*(1-q);return{x,y,o:{...o,hL:[x-190,y-160],hR:[x+190,y-160],fL:[x-90,y+190],fR:[x+90,y+190],mouth:1,lean:-.2}}}
 const cr=E(17,18.6,t)*(1-E(24.3,24.7,t));x=mix(960,868,cr);y+=100*cr+30*exp(-4*(t-10.7))*cos((t-10.7)*9)
 const fL=[896,deck],fR=[1034,deck],bt=t>11.6&&t<16.6?1:0
 const SL=[x-109,y-74],SR=[x+109,y-74],ld=E(10.7,11.1,t);let hL=swing(SL,[x-190,y-160],[x-150,y+130],ld),hR=swing(SR,[x+190,y-160],[x+155,y+130],ld);if(bt){const u=E(11.6,11.85,t)*(1-E(16.3,16.6,t));hL=swing(SL,hL,[x-2,y+12-66*abs(sin(t*8))],u);hR=swing(SR,hR,[x+2,y+12-66*abs(cos(t*8))],u);o.mouth=.9}
 if(t>=17&&t<24.4){const g=E(17,18.4,t),p=E(18.6,24.3,t);hL=[mix(x-150,706,g),mix(y+130,-292-90*p-10*sin(t*13)*p,g)];hR=[mix(x+155,772,g),mix(y+130,-300-86*p,g)];o.lean=-.28*g;o.mouth=.3+.7*p;o.look=-.7}
 if(t>=24.4){const a=E(24.4,24.8,t),wh=E(25.7,26.15,t)-E(26.5,27.4,t),th=E(27.6,28,t);hL=swing(SL,swing(SL,[706,-390],[x-90,y-300],a),[x-290,y-40],wh);hR=swing(SR,[780,-390],[x+110,y-250],a);if(th>0)hL=swing(SL,hL,[x-260,y+60],th);o.mouth=1;o.look=-.6;o.lean=-.12*wh
  const st=E(28.6,29.4,t)*(1-E(31.2,31.5,t));if(st>0){const b=abs(sin((t-29)*4.2));hR=swing(SR,hR,[x+235,y+200-250*(1-b)],st);hL=swing(SL,hL,[x-235,y+200-250*b],st)}
  const bl=E(31.3,31.7,t);if(bl>0){hL=swing(SL,hL,[x-20,y-216],bl,-PI/2);hR=swing(SR,hR,[x+230,y-140+30*sin(t*9)],bl);o.lean=.1*sin(t*7)*bl-.25*E(32.6,33.4,t);o.front='L'}}
 if(t>=33.4){const q=t-33.4;x=mix(960,540,sat(q/1.3));y=deck-250*AS-260*q+720*q*q;o.lean=-3.4*q;const r=(a,l)=>[x+l*cos(a+o.lean),y+l*sin(a+o.lean)];const z=E(0,.3,q);return{x,y,o:{...o,hL:swing([x-109,y-74],[x-20,y-216],r(-2.4,300),z),hR:swing([x+109,y-74],[x+230,y-140],r(-.7,300),z),fL:r(2,240),fR:r(1.1,240),mouth:1}}}
 return{x,y,o:{...o,hL,hR,fL,fR}}
}
LV.push({ownLight:1,num:'8',title:'OLD KNUCKLES',L:8,dur:47,pal:'storm',news:['tr','ng'],join:{tr:5.8,ng:6},wind:.9,
 boss:{name:'OLD KNUCKLES',hp:[[10.9,1],[12,1],[16.8,.86],[31,.8],[33.4,.42],[45.4,.42]]},
 cam:[[0,1200,-230,1.15],[3.6,1450,-180,1.1],[7,1080,-260,1.15],[9.2,1240,-560,.85],[11,900,-500,.8],[14.4,960,-640,1.05],[17,760,-500,.9],[20,650,-460,.98],[24.2,650,-500,.98],[24.5,600,-540,.86],[27.4,540,-520,.84],[29,900,-520,.9],[31.4,640,-540,.84],[33.4,700,-520,.86],[35.2,600,-60,.72],[37.4,480,-300,.82],[40.4,960,-320,1.35],[43.4,120,-400,1.3],[47,480,-340,.86]],
 noroof:t=>t>10.7,noflags:t=>t>10.7,
 twist:t=>({B:{rot:.05*E(29,31,t)+.004*sin(t*9)*(t>11&&t<33?1:0),px:120,dy:10*exp(-5*max(0,t-10.7))*(t>10.7?1:0)}}),
 bridge:(id,t)=>t>=24.4?0:{sway:4+20*E(17.6,24,t),dip:[.82,-110*E(18.6,24.3,t)*(1+.08*sin(t*13))]},
 crew:{tr:[[6.4,1170,0,0,2],[7.4,'dock',180,0,2]],ng:[[6.6,1200,0,0,3],[7.8,'bunk',60,0,2],[11.4,'bunk',60,0,1],[25,'bunk',90,'cheer',1]],jp:[[-3,'shop',220,'saw'],[12,'shop',250,'plank'],[15.6,'bunk',30,0,1,'plank'],[20.6,'bunk',50,0,1],[36,'bunk',40,'wave',1]],fr:[[-3,'cellar',60,'barrel'],[10.9,'bunk',160,0,1],[36,'bunk',150,'wave',1]],kr:[[-3,'radio',230,'wrench'],[30.4,'radio',285,0,2]],eg:[[-3,'radio',90,'phone'],[36.4,'radio',110,'phone',1]],vn:[[-3,'hut',60,'scope',1],[25,'hut',118,'cheer',1],[37,'hut',124,'wave',1]],it:[[-3,'kitchen',130,'pot'],[24.8,'kitchen',250,0,1]],de:[[-3,'gate',120,'wrench'],[24.8,'shop',262,0,1]]},
 hide:(n,t)=>(n==='tr'||n==='ng')&&t<6.4,
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:200,y:-4*RH-7,d:1},{k:'ar',n:'br',x:1114,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'mx',x:1106,y:-7,d:1,to:6.8},{k:'tr',n:'tr',x:1130,y:-7,d:1,from:7.6}],
 horde:[{d:-1,wall:-152,from:-9,to:44,gap:.6,mix:[0,1,2,3,7],top:200,far:1000,rate:[[3,1.6],[44,2]],by:['gb','rifle'],spread:100},{d:1,wall:1170,from:-6,to:46,gap:.4,mix:[0,1,2,3,4],far:900,hold:1,rate:[[3,1],[8.6,3],[33,2.6],[36,1]],by:['tr','ar','rifle'],spread:130},{d:1,wall:1084,from:33,to:46,gap:.3,mix:[0,1,2],top:160,far:760,spread:50}],
 sweeps:[[4.2,1900,1180,'knock',560]],
 bossShots:[[11.6,17,.34,['gb','us','mg']],[18.8,24,.5,['mg']],[31.6,33.4,.16,['gb','us','mg']]],aim:t=>{const a=ape8(t);return[a.x,a.y-20,130]},
 show:[[6.9,'STAR LANTERN','a whole river of sparks',[1080,-90,190,110]]],
 warn:[[11.3,'HE IS ON THE ROOF!',0,930],[20.4,'NOT THE BRIDGE!',0,930],[29.6,'THE STAIRS!',0,930],[37.6,'THE TEAM IS SPLIT!']],
 lines:[[6.4,'ng','Last stop! Everybody out!',2.2],[8.6,'eg','The bell. It is HERE.',1.8],[13.4,'br','Get off my roof!',1.9],[17.6,'jp','Why is he smiling?',2],[31.4,'kr','Look at me, ugly!',1.9],[35.6,'us','Down he goes!',1.8],[40,'mx','No bridge. No stairs.',2.2],[43,'vn','HOLD ON! WE ARE COMING!',2.6]],
 shake:[[9.2,6],[10.7,26],[12,8],[13,8],[14,8],[15,8],[16,8],[20,7],[22,9],[24.4,28],[26.15,22],[29.2,16],[29.95,16],[30.7,18],[33.4,16],[35.6,14]],flashes:[2.6,9.1,24.5,33.4,39],air:t=>({rain:1}),storm:1,
 beacons:i=>i===2?0:1,
 front(t){const bx=mix(2300,1210,E(3,5.8,t));if(t>2.6&&t<33.5){const away=t>29?0:0;truck(bx,8,{dist:-bx,d:-1,c0:'#ffd23a',c1:'#d98a1e',n:t<6.4?'ng':0,load:()=>{blob([-100,-36,-100,-96,20,-96,26,-36],vert(-96,60,'#ffd23a','#d98a1e'),K,3.6,.12);for(let i=0;i<3;i++)box(-90+i*36,-84,28,24,'#bfe6ff',K,2.4,3);box(-100,-54,126,9,'#2a2436');if(t<6.4)ball('tr',-54,-112,19,1,{mood:3});flame(-20,-98,16,22)}})}},
 back(t){if(t>9.2&&t<10.7){const a=ape8(t);knuckles(a.x,a.y,a.o)}},
 mid(t){  // the old bridge, in two pieces
  if(t>=24.4){torn(150,-2*RH-2,1,t-24.4,13);if(t<28.05){const a=ape8(t),h=a.o.hL,q=t-24.4,wh=E(25.7,26.15,t)-E(26.4,27.2,t);let X=h[0],Y=h[1];for(let i=0;i<13;i++){const an=mix(PI/2+.5*sin(t*6-i*.4),PI-.08+.02*i,wh),u=X+27*cos(an),v=Y+27*sin(an);line(X,Y,u,v,K,6);line(X,Y,u,v,'#d9b06a',3);push((X+u)/2,(Y+v)/2,an);box(-12,-4,24,10,i%3?'#c98a4e':'#a96d38',K,2.2,2);box(-2,-34,4,32,'#d9b06a',K,1.6);pop();X=u;Y=v}}
   else if(t<29.4){const q=t-28.05;push(mix(690,500,q/1.3),mix(-560,BED,sat(q/1.25)**1.7),q*3);for(let i=0;i<13;i++){push((i-6)*26,10*sin(i*.6+t*5));box(-12,-4,24,10,i%3?'#c98a4e':'#a96d38',K,2.2,2);pop()}pop()}splash(29.3,500,.8)}
  chips(24.4,560,-300,22,['#c98a4e','#a96d38','#d9b06a'],{v:420});chips(26.15,206,-330,12,['#8a5228','#c98a4e'],{v:300});chips(10.7,960,-460,26,['#6f8fd0','#3a5296','#8fa6c4'],{v:460,w:110});for(const s of [29.2,29.95,30.7])chips(s,1050,-300,10,['#d9a55a','#8a5228'],{v:300,w:50})
  if(t>=26.15&&t<26.8)shock(206,-330,t-26.15,240,'#ffe0a0')
  if(t>=10.7&&t<36){const a=ape8(t);if(a.y<BED+200)knuckles(a.x,a.y,a.o)}splash(35.05,560,1.7)
  searchlight(-206,-5*RH-9,PI-.5+.3*sin(t*.6),.5,1100,.85);if(t>30.6&&t<33.6){const a=ape8(t);searchlight(206,-5*RH-9,atan2(a.y-180+5*RH+70,a.x-206),E(31.1,31.3,t),hypot(a.x-200,a.y+500)-20,.85);lite(a.x,a.y-180,190,'#fff6cc',E(31.2,31.4,t))}else searchlight(206,-5*RH-9,.6+.3*sin(t*.5),.55,1100,.85)},
 sfx:[[3,'engine'],[8.2,'bell'],[9.4,'roar'],[10.7,'crash'],[12.2,'drumfist'],[17,'roar'],[24.4,'mega'],[26.15,'crash'],[29.2,'crash'],[30.7,'crash'],[31.2,'thud'],[33.4,'roar'],[35.05,'splash']]})
// ---------- 9 ----------
const cab9=t=>{const s=136*E(19.8,20.5,t);return{ax:270,ay:-3*RH-94,bx:856,by:-3*RH-64+s,s}}
const bas9=t=>{const k=cab9(t),u=keyed([[12.6,1],[13.6,0],[14.6,0],[18.4,1],[19.2,1],[21.4,0],[24.6,0],[27.6,.32],[33.4,.62],[35.2,1],[44,1]],t,1),x=mix(k.bx-24,k.ax+34,u);return[x,mix(k.by,k.ay,(k.bx-x)/(k.bx-k.ax))+34*4*u*(1-u)+4*sin(t*2)]}
function ape9(t){ // out of the ravine, up the wreck, and down again
 const up=E(25.2,28.6,t),o={s:AS,mouth:.6+.4*sin(t*4),front:'L',look:-.5}
 let x=mix(690,640,up),y=mix(760,40,up)
 let hL=[mix(690,560,up),mix(560,-230,up)],hR=[mix(730,796,up),mix(500,-150,up)],fL=[x-60,y+240],fR=[x+80,y+230]
 if(t>25.2&&t<33.6)o.front='R';
 if(t>28.6){const b=bas9(t),g=max(0,sin((t-28.8)*2.55))**2;hL=[mix(x-80,b[0]+20,g),mix(y-190,b[1]+128,g)];y+=-26*g;o.mouth=.4+.6*g;o.lean=-.12*g}
 const on=E(33.4,34.8,t);if(on>0){x=mix(x,900,on);y=mix(y,-2*RH-250*AS+136-20,on);hL=swing([x-109,y-74],hL,[720,-400],on);hR=swing([x+109,y-74],hR,[800,-392],on,-PI/2);fL=[mix(fL[0],880,on),mix(fL[1],-2*RH+136-6,on)];fR=[mix(fR[0],1010,on),mix(fR[1],-2*RH+136-6,on)];const p=t>34.8?.5+.5*sin((t-34.8)*7):0;x+=18*p;hL[0]+=26*p;hR[0]+=26*p;o.lean=.16*on+.06*p;o.mouth=1}
 if(t>37.5){const q=t-37.5;x=mix(918,1000,sat(q/.5))-560*max(0,q-.5);y=-2*RH-250*AS+116-60*q+560*max(0,q-.25)**2;const l=mix(.2,-2.8,sat(q/1.7));o.lean=l;const r=(a,d)=>[x+d*cos(a+l),y+d*sin(a+l)];const b=ape9(37.5),z=E(0,.4,q),f=(n,sx,w)=>swing([x+sx,y+(sx%2?120:-74)],[x+b.o[n][0]-b.x,y+b.o[n][1]-b.y],w,z);return{x,y,o:{...o,hL:f('hL',-110,r(-2.5,310)),hR:f('hR',110,r(-.6,310)),fL:f('fL',-55,r(2.1,240)),fR:f('fR',55,r(1,240)),mouth:1}}}
 return{x,y,o:{...o,hL,hR,fL,fR}}
}
const BSIX=['fr','jp','ng','mx','tr','br'],land9=(n,x)=>[x,-3*RH-7]
LV.push({num:'9',title:'THE STAIRS ARE GONE',L:9,dur:45,pal:'rain',news:['ph','co'],join:{ph:6.4,co:6.6},wind:.6,noflags:1,
 boss:{name:'OLD KNUCKLES',hp:[[27.6,.42],[29,.42],[33,.28],[37.5,.24],[39.4,0]]},
 cam:[[0,960,-340,1.35],[3.4,700,-320,1.0],[5.6,-420,-180,1.15],[8.6,-60,-300,1.1],[10.8,230,-440,1.25],[12.4,560,-420,1.05],[14.8,640,-430,1.25],[18.4,340,-430,1.3],[20.2,940,-260,1.1],[23.4,880,-300,1.2],[26,660,-120,.85],[29,520,-330,1.15],[33.2,480,-330,1.15],[35.6,620,-380,.95],[37.3,560,-400,1.0],[39,640,40,.72],[41.4,120,-430,1.35],[45,90,-450,1.45]],
 parts:{winch:9.8},noroof:()=>1,noTower:['B'],
 twist:t=>({B:{rot:.05+.03*E(20,21,t)+.004*sin(t*8),px:120,dy:136*E(19.8,20.5,t)},A:{rot:.045*E(34.6,35.6,t)*(1-E(37.5,37.8,t))*(1+.3*sin(t*7))-.02*exp(-4*max(0,t-37.5))*(t>37.5?sin((t-37.5)*12):0),px:150}}),
 lost:t=>({B0:E(19.8,20.6,t)*.98,B2:E(37.5,39.2,t),B1:E(37.7,39.5,t)}),
 crew:{fr:[[-3,900,-3*RH-7,'wave',1],[14.7,900,-3*RH-7],[18.9,236,-3*RH-7,0,3,0,1],[20.6,'kitchen',240,'cheer'],[27,'kitchen',250,0,1],[39.4,'kitchen',240,'cheer']],jp:[[-3,930,-3*RH-7,'cheer',1],[14.7,900,-3*RH-7],[18.9,214,-3*RH-7,0,3,0,1],[20.4,'kitchen',200,0,3],[33,'kitchen',282,'pull',1],[37.6,'kitchen',260,'cheer']],ng:[[-3,960,-3*RH-7,'wave',1],[14.7,900,-3*RH-7],[18.9,196,-3*RH-7,0,3,0,1],[20.6,'kitchen',160,0,3],[33,'kitchen',262,'pull',1],[37.6,'kitchen',230,'cheer']],
  mx:[[-3,990,-3*RH-7,0,1],[24.8,900,-3*RH-7],[35.4,232,-3*RH-7,0,3,0,1],[36.4,'kitchen',210,0,1],[39.4,'kitchen',200,'cheer']],tr:[[-3,1020,-3*RH-7,0,1],[24.8,900,-3*RH-7],[35.4,200,-3*RH-7,0,3,0,1],[36.4,'kitchen',180,0,1],[39.4,'kitchen',170,'cheer']],br:[[-3,1050,-3*RH-7,0,2],[10.4,900,-3*RH-7,0,2],[39.2,230,-3*RH-7,0,3,0,1],[40,'kitchen',258,'cheer']],
  ph:[[6.6,-250,0,0,2],[7,'gate',50,0,2],[9.4,'kitchen',285,'crank',2]],co:[[6.8,-290,0,'rope',2],[7.2,'gate',90,'rope',2],[9.8,'kitchen',255,'rope',2],[39.4,'kitchen',130,'cheer']],vn:[[-3,'hut',118,'cheer',1],[34.4,'hut',90,0,2],[35.2,238,-3*RH-7,'saw',2],[37.6,238,-3*RH-7,0,2],[40.4,'kitchen',290,'cheer']],kr:[[-3,'radio',285,0,1]],eg:[[-3,'radio',110,'phone',1]],it:[[-3,'kitchen',130,'pot'],[41,'kitchen',100,'cheer']],de:[[-3,'shop',240,'wrench',1]]},
 hide:(n,t)=>((n==='ph'||n==='co')&&t<6.6)||(['fr','jp','ng'].includes(n)&&t>14.7&&t<18.9)||(['mx','tr'].includes(n)&&t>24.8&&t<35.4)||(n==='br'&&t>36.2&&t<39.2),
 look:(n,t)=>BSIX.includes(n)&&t<36.2&&where(n)?.x>800?{}:{},
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:200,y:-4*RH-7,d:1}],
 horde:[{d:-1,wall:-152,from:-9,to:42,gap:.7,mix:[0,1,2,3,7],top:200,far:1000,rate:[[3,1.6],[44,2]],by:['gb','rifle'],spread:100},{d:1,wall:1084,from:-14,to:32,gap:.3,mix:[0,1,2,3],top:240,far:760,rate:[[3,1.1],[34,1.4]],by:['us','gb'],reach:4000,spread:120},{d:1,path:[[1700,0],[836,0],[836,-250]],from:-16,to:18,gap:.55,mix:[0,1,2],rate:[[3,1.5],[19,1.5]],by:['mg','gb'],reach:4000}],
 sweeps:[[5.4,-900,-240,'knock',620],[20.2,820,1200,'knock',900],[38,780,1300,'knock',700]],
 bossShots:[[28.8,33.2,.36,['mg','gb','us']],[35,37.3,.5,['gb','us']]],aim:t=>{const a=ape9(t);return[a.x,a.y-20,120]},
 show:[[10.4,'RESCUE WINCH','one basket, one cable',[150,-520,170,130]]],
 warn:[[19.9,'THE FLOOR IS GOING!'],[27.4,'HE IS BACK!',0,300],[35.4,'HE HAS THE CABLE!',0,930]],
 lines:[[2.9,'fr','They are on the stairs!',2],[5.2,'jp','We HAVE no stairs!',1.8],[7.2,'ph','Somebody call a winch?',2.1],[11.7,'br','Same trick, other way!',2.1],[14.6,'ph','Three at a time!',1.9],[20.9,'br','GO! I will be last!',2.2],[29.4,'mx','FASTER! FASTER!',2],[33.6,'br','Come here, monkey.',1.6],[36.4,'vn','Jump, Brazil! NOW!',1.7],[40.6,'br','Six of six.',2],[42.8,'vn','Nobody gets left behind.',2.2]],
 spots:{ph:t=>t<6.6?[mix(-1700,-300,E(4,6.4,t)),-70]:null,br:t=>t>36.2&&t<39.2?swing9(t):null,mx:t=>t>24.8&&t<35.4?[bas9(t)[0],bas9(t)[1]+70]:null},
 shake:[[6.2,6],[19.9,20],[20.5,16],[27.8,10],[30.8,9],[34.8,14],[35.7,9],[36.6,9],[37.5,22],[39.3,18]],flashes:[3.6,27.6,37.5],air:t=>({rain:1}),storm:.6,beacons:i=>i===2?0:1,
 back(t){if(t>24.6&&t<28.7){const a=ape9(t);knuckles(a.x,a.y,a.o)}},
 mid(t){torn(150,-2*RH-2,1,20+t,13,{wild:0});
  const x=mix(-1700,-330,E(4,6.4,t));if(t>3.6&&t<41)truck(x,8,{dist:x,d:1,c0:'#e8f0f8',c1:'#8fa6c4',n:t<6.6?'ph':0,load:()=>{blob([-104,-36,-104,-92,18,-92,24,-36],vert(-92,56,'#ff5a7a','#b0203a'),K,3.6,.1);for(let i=0;i<4;i++)box(-96+i*29,-80,21,20,'#bfe6ff',K,2.2,3);stripes(-104,-52,128,10,'#ffd23a','#3c7ff0');if(t<6.6){ball('co',-40,-108,18,1,{mood:3})}if(t<9){for(let i=0;i<3;i++)dot(-84+i*6,-108,15,null,i%2?'#d9a55a':K,6)}}})
  const k=cab9(t);
  if(t>11.4){const q=E(11.4,12,t);if(t<37.5){pole(k.bx,k.by-14,k.by+70,6,['#c9a06a','#8a6236','#5a3a22'],0);const b=bas9(t);if(q<1){const X=mix(k.bx,k.ax,q),Y=mix(k.by,k.ay,q);ropeTo(k.bx,k.by,X,Y,20,5);push(X,Y,PI+.05);dragonfly(1.25,T);pop()}else if(t<12.6)ropeTo(k.bx,k.by,k.ax,k.ay,30,5);else{const tp=onTower(k.ax,k.ay),pull=t>34.8;if(pull){const a=ape9(t);ropeTo(tp[0],tp[1],a.o.hL[0],a.o.hL[1],4,6)}else{ropeTo(tp[0],tp[1],b[0],b[1],0,5);ropeTo(b[0],b[1],k.bx,k.by,0,5)}
     basket(b[0],b[1]+98,t>14.7&&t<18.9?['fr','jp','ng']:t>24.8&&t<35.4?['mx','tr']:[],{mood:t>24.8?1:3,a:t>28.6&&t<33.4?.22*sin(t*5):.06*sin(t*2)})}}
   else{const e=t-37.5,tp=onTower(k.ax,k.ay);for(let i=0;i<1;i++){curve([tp[0],tp[1],tp[0]+10+50*exp(-3*e),tp[1]+80,tp[0]+30*sin(e*5)*exp(-e),tp[1]+170],K,8);curve([tp[0],tp[1],tp[0]+10+50*exp(-3*e),tp[1]+80,tp[0]+30*sin(e*5)*exp(-e),tp[1]+170],'#d9b06a',4)}}}
  chips(19.8,960,-60,26,['#6a86a8','#d2a05a','#8a5228'],{v:380,w:110});chips(37.6,960,-200,26,['#6a86a8','#a8672f','#8a5228'],{v:420,w:120});if(t>19.8&&t<21.6)for(let i=0;i<14;i++)puff(840+i*18,-20-30*rand(i)*(t-19.8),60+70*(t-19.8),i,.7*(1-(t-19.8)/1.8))
  if(t>=28.7&&t<40){const a=ape9(t);if(a.y<BED+260)knuckles(a.x,a.y,a.o)}splash(39.3,700,1.8);splash(39.6,560,1.2)
  if(t>36.2&&t<39.2){const p=swing9(t),tp=onTower(270,-3*RH-94);ropeTo(tp[0],tp[1],p[0],p[1]-20,0,5);ball('br',p[0],p[1],21,-1,{mood:3})}
  if(t>37.35&&t<37.7)sparkle(262,-3*RH-90,t-37.35,14,'#fff0c0',2)},
 sfx:[[4,'engine'],[10,'grind'],[11.4,'bolt'],[14.8,'winch'],[19.8,'crash'],[24.9,'winch'],[27.4,'roar'],[31,'roar2'],[34.8,'creak'],[37.45,'bolt'],[37.7,'roar'],[39.3,'splash'],[42,'bell']]})
function swing9(t){const q=sat((t-36.2)/2.9),k=[270,-3*RH-94];if(q<.18){const u=q/.18;return[mix(890,700,u),mix(-3*RH+110,-3*RH+60,u)-60*u*(1-u)*4]}const a=mix(1.12,-.06,E(.18,1,q)),l=mix(480,80,E(.55,1,q));return[k[0]+l*sin(a),k[1]+l*cos(a)]}
// ---------- 10 ----------
LV.push({num:'10',title:'UP AND RUNNING',L:10,dur:41,pal:'dawn',news:['ca','au'],join:{ca:5.6,au:9.4},
 cam:[[0,40,-420,1.25],[3.4,-520,-200,1.1],[6.6,-560,-190,1.2],[9.2,-560,-420,1.0],[11,-560,-240,1.15],[16,-540,-330,1.1],[19.2,-330,-380,1.0],[23,-560,-240,1.35],[26,-260,-420,1.05],[30,-900,-230,1.0],[33.4,-720,-240,1.1],[36.4,-300,-420,.85],[41,-120,-500,.78]],
 build:{garage:7.4,clinic:12.2,lift:15.4},parts:{shaft:19},noTower:['C'],lift:t=>t<20?0:(t-20)*90,liftCrew:t=>t>21?['de','sa'].slice(0,1):[],
 bridge:(id,t)=>id==='AC'?(t<17.4?0:{extend:E(17.4,19,t),sway:2}):0,
 crew:{ca:[[5.8,-560,0,'log',2],[8.4,'garage',60,'hammer'],[15.8,'garage',60,0,3],[17,'lift',90,'crank',2],[36,'lift',60,'cheer']],au:[[10.4,-540,0,'cheer',3],[13.2,'clinic',130,'tray',2]],br:[[-3,'kitchen',240,'lie',1],[8,'kitchen',240,'lie',1],[19.4,'clinic',62,'lie',1],[25.4,'clinic',80,'cheer'],[35,'clinic',80,'cheer']],jp:[[-3,'kitchen',190,'lie',1],[19.8,'clinic',172,'lie',1],[25.8,'clinic',170,'cheer']],de:[[-3,'gate',100,'wrench'],[35.4,'gate',60,'cheer']],tr:[[-3,'shop',100,'hammer'],[19.4,'garage',120,'hammer'],[27.4,-760,0,0,2]],ng:[[-3,'shop',60,0,1],[18,'garage',170,'wrench'],[36,'garage',170,'cheer']],vn:[[-3,'hut',-60,0,1],[4,'hut',-118,'scope'],[36,'hut',-110,'cheer']],ph:[[-3,'kitchen',285,'crank']]},
 hide:(n,t)=>(n==='ca'&&t<5.8)||(n==='au'&&t<10.4)||(n==='de'&&t>21),
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:-200,y:-4*RH-7,d:-1},{k:'tr',x:-800,y:-7,d:-1,from:28.4},{k:'ar',x:-776,y:-2*RH-7,d:-1,ledge:1,from:20.6}],
 horde:[{d:-1,wall:-820,from:-3,to:39,gap:.42,mix:[0,1,2,3,4],hold:1,far:800,rate:[[3,1.5],[20.6,2.4],[28.6,3.6],[40,3.6]],spread:100},{d:1,wall:152,cliff:RAV0+8,from:-8,to:38,gap:.9,mix:[0,1,2],top:118,vc:1.2,rate:[[3,1.2],[40,1.4]],by:['mg','gb'],spread:40}],
 sweeps:[[5.2,-1400,-760,'knock',800],[33.7,-1300,-820,'boom',2200]],
 show:[[8.3,'REPAIR GARAGE','tower number three',[-740,-136,240,136]],[13.1,'CLINIC','patch up the heroes',[-740,-272,240,136]],[20,'CARGO LIFT','no more ladders',[-250,-560,90,560]]],
 warn:[[28,'BATTERING RAM!']],
 lines:[[2.8,'it','Everybody hurts...',2],[6,'ca','Morning! I brought trees.',2.2],[9.8,'au',"G'day! Doctor is in!",2],[17.6,'ca','Now you get a lift.',2],[21.6,'br','Is it bad, doctor?',1.9],[23.8,'au','You need a new hat.',2],[29.6,'ca','That door is NEW!',1.9],[34.4,'tr','Toasted.',1.6],[37.4,'vn','Two towers again!',2.2]],
 shake:[[5.4,8],[8.2,8],[13,7],[16.2,7],[30.8,10],[32,12],[33.7,20]],air:t=>({leaf:.2}),beacons:i=>i===2?0:1,
 mid(t){const x=mix(-2100,-470,E(3.2,5.6,t));if(t>3&&t<30)truck(x+(t>19?0:0),8,{dist:x,d:1,c0:'#ff6a5a',c1:'#b0202a',n:t<5.8?'ca':0,load:()=>{for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)if(t<9+j*3||i>j){dot(-86+i*34+j*17,-52-j*28,15,'#c98a4e',K,3);dot(-86+i*34+j*17,-52-j*28,7,null,'#8a5228',2)}}})
  // the flying doctor
  if(t>7.2&&t<11){const q=(t-7.2)/3.8,X=mix(1100,-2400,q);push(X,-900,-.04,-1.5,1.5);blob([-90,-10,-60,-26,30,-28,60,-10,30,6,-70,2],vert(-28,34,'#ffffff','#a9b6cc'),K,3.4);poly([-10,-14,30,-14,10,4,-30,4],'#e8323c',K,3);poly([-84,-14,-100,-46,-76,-46,-62,-18],'#e8323c',K,3);dot(28,-18,7,'#6fd4ff',K,2.4);box(66,-34,4,46,'#8b97b0aa',K,1.4);box(-34,-20,14,5,'#e8323c');box(-30,-24,5,14,'#e8323c');pop()}
  if(t>8.6&&t<10.4){const q=(t-8.6)/1.8,X=mix(-420,-540,q)+20*sin(t*3),Y=mix(-880,-10,q);canopy(X,Y,['#ffd23a','#2f9a5a'],1.1);ball('au',X,Y-20,21,-1,{mood:3,gear:'medic'})}
  // the ram: brutes under one long log with an iron head
  if(t>25.6&&t<33.8){const go=E(26,30.4,t),hit=max(0,sin((t-30.4)*5.2))*(t>30.4?1:0),X=mix(-1700,-1010,go)+44*hit;for(let i=0;i<4;i++){push(X-190+i*110,8+4*(i%2),0,1,1);zed(3,i+3,168,X);pop()}push(X,-112);log(-250,0,470,26);poly([216,-34,286,-22,300,0,286,22,216,34],'#8b97b0',K,4);for(const u of [-160,0,150])box(u,-29,18,58,'#5d6a86',K,3,2);pop();for(const s of [30.7,31.95])if(t>s&&t<s+.4)sparkle(-740,-110,t-s,14,'#ffe0a0',2)}
  if(t>=33.7)boom(-1010,-90,t-33.7,150,4);chips(33.7,-1010,-110,22,['#c08a52','#8a5a34'],{v:480,w:200});flareUp(32.3,-770,-420,-380)
  if(t>32.6&&t<33.7){const q=(t-32.6)/1.1,X=mix(-800,-1010,q),Y=mix(-300,-80,q)-150*4*q*(1-q);push(X,Y,-q*9);barrel(0,16,1.2);pop();flame(X,Y-10,16,26)}},
 sfx:[[3.2,'engine'],[7.4,'grind'],[8,'engine'],[12.3,'grind'],[15.5,'grind'],[19,'winch'],[30.7,'thud'],[31.95,'thud'],[33.7,'mega']]})
// ---------- Props of the last third ----------
function gasbag(x,y,s,o={}){ // the patched airship; o.p 0..1 how much air is left
 const p=o.p??1;push(x,y,o.a??.03*sin(T*.9),s);for(const u of [-90,-30,30,90])line(u,-150,u*.6,-40,K,4),line(u,-150,u*.6,-40,'#cdbfa0',2);const h=170*(.35+.65*p);c.beginPath();c.moveTo(-290,-190);c.bezierCurveTo(-260,-190-h,220,-190-h-20,290,-200);c.bezierCurveTo(230,-190+h*.55,-250,-190+h*.55,-290,-190);c.closePath();paint(vert(-330,260,'#8a9a5a','#56683a','#2f3a26'),K,6);c.save();c.clip();const P=['#6a4a5a','#a9894a','#4a5a78','#7a3a3a'];for(let i=0;i<9;i++){push(-230+i*58,-200+50*sin(i*2.4),.3*sin(i));box(-26,-24,52,48,P[i%4],K,3,4);for(let j=0;j<4;j++)line(-26,-18+j*12,-34,-18+j*12,'#e8dcc0',2.4);pop()}lite(-60,-300,180,'#ffffff',.25);c.restore();eyeGlow(196,-226,16,'#ff5a3a');line(170,-256,222,-246,K,9);const m=10+8*sin(T*3);blob([214,-190,262,-196,250,-176+m,220,-172+m],'#1a0a18',K,4);for(let i=0;i<4;i++)poly([218+i*10,-190,226+i*10,-191,222+i*10,-178],'#f0e6c8',K,1.6);poly([-280,-200,-350,-270,-340,-196,-352,-130],'#6a4a5a',K,5);box(-96,-48,190,44,vert(-48,44,'#a8703e','#5a3622'),K,4.6,8);for(let i=0;i<4;i++){box(-80+i*44,-38,26,20,'#ffd97a',K,2.6,3);if(o.crew!==0){dot(-67+i*44,-26,7,'#7aa04a',K,1.6)}}push(-106,-28,T*22);box(-4,-40,8,80,'#cfd8ea',K,2.4,3);pop();pop()}
function kite(x,y,n,co,a=0){push(x,y,a);poly([-96,-60,0,-104,96,-60,0,-74],co[0],K,4);poly([-96,-60,0,-104,0,-74],co[1],K,2.4);for(const u of [-50,50])line(u,-72,0,-34,K,3);line(-16,-34,16,-34,K,6);ball(n,0,0,21,1,{mood:3});pop()}
function fireBig(x,y,s,sd=0){flame(x,y,70*s,130*s,sd);flame(x-24*s,y+4,40*s,80*s,sd+3)}
const hoseY=(x0,y0,x1,y1,u,h)=>[mix(x0,x1,u),mix(y0,y1,u)-h*4*u*(1-u)]
function jet(x0,y0,x1,y1,h,k=1,w=1){const P=[];for(let i=0;i<=22*k;i++){const u=i/22,[X,Y]=hoseY(x0,y0,x1,y1,u,h);P.push(X+5*u*sin(i*1.4-T*22),Y+6*u*cos(i*1.1-T*19))}if(P.length<4)return;for(const [co,z] of [[K,31],['#3f9fe0',24],['#8fdcff',15],['#f2fdff',6]])curve(P,co,z*w);for(let i=0;i<26;i++){const u=(i/26+T*1.9)%1;if(u>k)continue;const [X,Y]=hoseY(x0,y0,x1,y1,u,h);dot(X+(rand(i)-.5)*40*u,Y+18+(rand(i*3)*46)*u,3+4*rand(i*5),'#cff2ff','#3f8fd0',1.4)}if(k>=1)for(let i=0;i<6;i++){puff(x1+38*sin(i*2+T*3),y1-20-24*i,60+16*i,i,.5);dot(x1+60*sin(i*3+T*9),y1-30*abs(sin(i+T*8)),6,'#cff2ff','#3f8fd0',1.4)}}
function fireworks(x,y,q,co,r=170){if(q<0||q>1.7)return;const e=1-exp(-3.4*q);lite(x,y,r*2.2*(1-q/1.7),co,.5);for(let i=0;i<30;i++){const a=i*TAU/30,z=r*(i%2?1:.66)*e;for(let j=0;j<3;j++){const w=z*(1-j*.09);dot(x+cos(a)*w,y+sin(a)*w+60*q*q,(5-j*1.4)*(1-q/1.7),i%2?co:'#fff')}}}
// ---------- 11 ----------
const RAID=[[4,-520],[5,420],[6.1,-260],[7.2,120],[8.2,620],[9.4,-90],[10.6,-420],[12,260]]
const bag11=t=>{if(t<28.8)return[keyed([[13,2300],[19,900],[28,760]],t,1),keyed([[13,-1180],[19,-1010],[28,-960]],t,1),0,1];const q=t-28.8,k=q*3.1;return[760+260*sin(k)*min(1,q*2)+120*q,-960-170*q*q*.5-120*sin(k*1.4),k*1.6,max(0,1-q/3)]}
LV.push({num:'11',title:'DEATH FROM ABOVE',L:11,dur:41,pal:'teal',news:['in','sa'],join:{in:9.2,sa:9.6},
 cam:[[0,0,-560,1.15],[3.4,0,-700,1.05],[6.6,20,-760,1.35],[9.4,60,-760,1.15],[12.4,0,-700,1.2],[15.6,200,-800,.95],[19.4,480,-840,.85],[23.6,380,-820,.9],[27.6,460,-840,.95],[31,560,-930,.8],[34,0,-620,.9],[41,-60,-560,.74]],
 build:{battery:12.6},hut:t=>({roof:t<11?.03*sin(t*9)*(t>4?1:0):0}),
 crew:{vn:[[-3,'hut',-30,'tea',3],[5.2,'hut',-90,'bat2',1],[7,'hut',-40,0,1],[14.4,'hut',-60,'cheer'],[17,'hut',60,'scope'],[31.6,'hut',60,'cheer']],in:[[9.4,'hut',100,'cheer',3],[12.2,'hut',110,0,2],[14,'battery',70,'crate',2],[27,205,-4*RH-7,'torch',2],[30.4,205,-4*RH-7,'cheer']],sa:[[9.8,'hut',-110,'cheer'],[14.2,'battery',230,'wrench'],[17,'battery',250,0,2],[33,'battery',230,'cheer']],kr:[[-3,'radio',285,0,2],[34,'radio',270,'cheer']]},
 hide:(n,t)=>(n==='in'&&t<9.4)||(n==='sa'&&t<9.8),
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:-200,y:-4*RH-7,d:-1},{k:'tr',n:'tr',x:-800,y:-7,d:-1},{k:'ar',n:'br',x:-776,y:-2*RH-7,d:-1,ledge:1},{k:'rang',n:'th',x:-142,y:'0',d:-1},{k:'tesla',x:-560,y:-3*RH-4,d:-1,both:1,from:15.4,s:1.1},{k:'drone',x:120,y:-1010,rx:420,ry:70,d:1,both:1,from:16,sd:0},{k:'drone',x:60,y:-1060,rx:380,ry:60,d:-1,both:1,from:16.6,sd:3},{k:'drone',x:200,y:-960,rx:460,ry:80,d:1,both:1,from:17.2,sd:4.6}],
 horde:[{d:-1,wall:-820,from:-9,to:39,gap:.7,mix:[0,1,2,3],hold:1,far:800,rate:[[3,1.7],[40,2]],by:['tr','ar'],spread:100},{d:1,wall:152,cliff:RAV0+8,from:-8,to:38,gap:1,mix:[0,1,2],top:118,vc:1.2,rate:[[3,1.2]],by:['mg','gb'],spread:40},
  {d:1,path:[[1900,-1100],[600,-1020],[140,-960,'f']],from:.5,to:33,gap:.62,mix:[8,6,8],dir:1,rate:[[4,.4],[15.6,2.6],[34,2.4]],by:['drone','tesla','rang'],reach:9000},{d:-1,path:[[-1800,-1150],[-700,-1040],[-130,-950,'f']],from:1,to:31,gap:.8,mix:[8,6],dir:-1,rate:[[4,.4],[15.6,2.4],[34,2.4]],by:['drone','tesla','rang'],reach:9000}],
 sweeps:[[32.2,-900,900,'zap',2600,-1600,-700]],
 show:[[13.5,'SKY LOFT','falcon kites and wind chimes',[-150,-816,300,136]]],
 warn:[[4.2,'LOOK UP!'],[18,'WHO GAVE THEM A BLIMP?']],
 lines:[[2.9,'vn','Finally. Tea time.',1.7],[6,'vn','NOT THE ROOF! I built that!',2.4],[9.9,'in','Did someone say party?',2.2],[12.2,'sa','I brought my falcons.',2.1],[16.6,'sa','Go get them.',1.8],[23.6,'kr','It is dropping more of them!',2.3],[26.8,'in','This one is special.',2],[31.4,'us','Bye bye, balloon!',2],[36,'vn','My tea is cold.',2.4]],
 shake:[[4.6,6],[6.4,6],[13.5,8],[28.8,22],[30,8]],flashes:[],air:t=>({leaf:.2}),beacons:i=>i===2?0:1,
 behind(t){},
 back(t){if(t>12.8&&t<33){const [x,y,a,p]=bag11(t);gasbag(x,y,.9,{a:t<28.8?.03*sin(t):a,p});if(t>28.8)for(let i=0;i<9;i++){const e=i*.06,b=bag11(max(28.81,t-e));puff(b[0]-60*cos(b[2]),b[1]-160,60+90*e,i,.6*(1-i/9)*(1-(t-28.8)/4.4))}}},
 mid(t){
  if(t>7.6&&t<9.6){const q=E(7.6,9.4,t);kite(mix(1500,60,q),mix(-1500,hutY()-26,q)+80*sin(q*PI),'in',['#ff9a2e','#2fa860'],-.12);if(t<9.4)for(let i=0;i<8;i++)dot(mix(1500,60,q)+20+i*16+5*sin(i+t*9),mix(-1500,hutY()-26,q)+80*sin(q*PI)-i*11,6-i*.6,BULB[i%5])}
  if(t>8&&t<10){const q=E(8,9.8,t);kite(mix(-1500,-110,q),mix(-1450,hutY()-26,q)+80*sin(q*PI),'sa',['#1f8a4a','#ffffff'],.12)}
  // straw torn off the first hut
  for(const s of [5,6.2,7.4])chips(s,60-(s*37%120),hutY()-170,9,['#8cbc4a','#d8d070'],{v:220})
  // passengers of the airship
  if(t>19&&t<33)for(let i=0;i<9;i++){const s=19.4+i*.95,q=t-s;if(q<0||q>3.6)continue;const b=bag11(s),X=b[0]-90+30*sin(q*2+i)-90*q,Y=b[1]+70*q+(q>2.2?0:0),dead=q>2.1+.3*(i%3);if(!dead){canopy(X,Y,['#6a4a5a','#8a9a5a'],.9);push(X,Y+66,.1*sin(q*3));zed(i%3,i,108,0,{still:1});pop()}else{const e=q-2.1-.3*(i%3);if(e<1.5){const Y0=Y-70*e;fireworks(X+90*e,b[1]+70*(2.1+.3*(i%3))+20,e,BULB[i%5],110)}}}
  if(t>16)for(let i=0;i<11;i++){const s=16.4+i*1.12,q=t-s,x1=-520+((i*331)%1050),y1=-1080-((i*97)%190);if(s>27.4||q<0||q>2.3)continue;if(q<.6){const u=q/.6,X=mix(-60,x1,u),Y=mix(-816,y1,u);for(let j=1;j<7;j++)dot(X-(x1+60)*.02*j,Y+(-y1-816)*.02*j,5-j*.6,j%2?'#ffd24a':'#ff7a3a');lite(X,Y,50,BULB[i%5],1)}else fireworks(x1,y1,q-.6,BULB[i%5],150)}
  if(t>27.2&&t<28.8){const u=((t-27.6)/1.2);if(u<0){push(206,-4*RH-40);cane(-26,4,0,-50,5,JADE,{seg:18});cane(26,4,0,-50,5,BAM,{seg:18});push(0,-70,-.7);swallow(2.1,2,.25*sin(t*6));pop();pop()}else{const X=mix(206,760,u),Y=mix(-4*RH-40,-1150,u)-120*u*(1-u)*4,a=atan2(-600,560);const w=[];for(let j=0;j<14;j++)w.push(X-15*j,Y+19*j+7*sin(j*1.1-t*16));curve(w,K,11);curve(w,'#ffd24a',6.6);push(X,Y,a);swallow(2.3,2,.4*sin(t*30));pop();for(let j=1;j<10;j++)lite(X-22*j,Y+27*j,20,BULB[j%5],.8*(1-j/10));lite(X,Y+20,120,'#ffb03a',1)}}
  if(t>=28.8){const q=t-28.8;['#ff4a4a','#ffd23a','#4affa0','#4ab8ff'].forEach((co,i)=>fireworks(760+[0,150,-150,20][i],-1150+[0,-60,40,130][i],q-i*.13,co,300))}},
 sfx:[[4.2,'screech'],[7.8,'whoosh'],[12.7,'grind'],[15.6,'zap'],[17,'rocket'],[19.3,'rocket'],[21.5,'rocket'],[23.8,'rocket'],[27.6,'rocket'],[28.8,'mega'],[29.1,'pfft'],[32.2,'zap']]})
// ---------- 12 ----------
function jack12(t){ // feet on the ground lines, hips, hands
 const st=t<15?keyed([[4,3000],[10.4,1330],[13,1060],[15,900]],t,1):keyed([[15,900],[26,900],[40,900]],t,1),step=t<15?t*1.55:0,g=x=>x>RAV0-20&&x<RAV1+20?BED:0
 // two stilts, taking turns
 const ph=step%2,k=floor(step),W=200;let f1,f2;if(t<15){const base=u=>keyed([[4,3000],[10.4,1330],[13,1060],[15,900]],u,1),at=j=>base(min(15,(j+1)/1.55))+(j%2?W/2:-W/2);const lift=j=>[mix(at(j-2),at(j),E(0,1,step-k)),-150*sin(PI*sat(step-k))];const a=lift(k),b=[at(k-1),0];if(k%2){f2=a;f1=b}else{f1=a;f2=b}}else{f1=[790,0];f2=[1010,0]}
 let hy=-560,x=st,tl=.03*sin(t*2),h1=[x-170,hy-60+30*sin(t*2)],h2=[x+165,hy-30],mouth=.4+.3*sin(t*3),head=0
 if(t>=15){const reach=E(15.6,16.6,t),pk=[[16.6,20.4],[21,24.6]];x=mix(900,560,reach);tl=-.1*reach;hy=-540;h1=[mix(x-170,190,reach),mix(hy-60,-700-30*sin(t*3),reach)];h2=[mix(x+165,236,reach),mix(hy-30,-560,reach)];
  if(t>18){const pull=sin((t-18)*5)*24*(t<27?1:0);h1[0]+=pull;h2[0]+=pull}
  if(t>26.9){const w=E(26.9,27.8,t)*(1-E(29.8,30.8,t));h1=swing([x-30,hy-168],h1,[x-66,hy-296+20*sin(t*20)],w);h2=swing([x+30,hy-168],h2,[x+66,hy-296+20*cos(t*20)],w,-PI/2);head=.2*sin(t*22)*w;mouth=1}
  if(t>30.8){const w=E(30.8,32.4,t);x=mix(560,880,E(30.8,33,t));const v=E(30.8,31.3,t);h1=swing([x-30,hy-168],h1,[x-190,hy-230+90*sin(t*9)],v);h2=swing([x+30,hy-168],h2,[x+190,hy-230-90*sin(t*9)],v,-PI/2);tl=-.12*(1-w)+.22*sin(t*3.4)*(1+.4*w);mouth=1}}
 return{x,hy,o:{f1,f2,h1,h2,tilt:tl,mouth,head}}
}
const FALLJ=35.2
LV.push({horn:[26.8,27.8,28.8],num:'12',title:'LANKY JACK',L:12,dur:47,pal:'violet',news:['za','ar'],join:{za:19.4,ar:22.6},
 boss:{name:'LANKY JACK',hp:[[10.6,1],[16.6,1],[26.6,.8],[30.4,.52],[34.6,.3],[37,0]]},
 cam:[[0,60,-520,.95],[4,900,-440,.8],[8,1500,-470,.78],[12.4,900,-500,.78],[15.6,460,-600,.86],[18.6,260,-620,1.05],[20.4,-220,-560,.9],[22.6,560,-420,.85],[25,540,-520,.86],[28,560,-620,.95],[31.4,620,-420,.78],[33.6,760,-340,.86],[35,620,-460,.74],[37.2,520,-240,.78],[40.4,460,-300,.95],[47,480,-380,.86]],
 twist:t=>({A:{rot:(.05*E(17.4,19,t)+.012*sin((t-18)*5)*(t>18?1:0))*(1-E(27,27.6,t)),px:-150}}),
 burnt:t=>({}),
 crew:{za:[[19.6,-560,-3*RH-7,'cheer',3],[22,'radio',250,0,2],[26.2,150,-5*RH-7,0,2]],ar:[[22.8,900,0,0,3]],vn:[[-3,'hut',60,0,1],[17,'hut',110,'pull',1],[27.4,'hut',100,'cheer'],[37.4,'hut',110,'cheer']],kr:[[-3,'radio',285,0,2]],in:[[-3,'battery',70,'crate'],[36,'battery',120,'cheer']]},
 hide:(n,t)=>(n==='za')||(n==='ar'),
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:200,y:-4*RH-7,d:1},{k:'tr',n:'tr',x:-800,y:-7,d:-1},{k:'ar',n:'br',x:-776,y:-2*RH-7,d:-1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'tesla',x:-560,y:-3*RH-4,d:-1,both:1,s:1.1}],
 horde:[{d:-1,wall:-820,from:-9,to:45,gap:.6,mix:[0,1,2,3],hold:1,far:800,rate:[[3,1.7],[46,2]],by:['tr','ar','tesla'],spread:100},{d:1,wall:152,cliff:RAV0+8,from:-8,to:36,gap:.8,mix:[0,1,2],top:118,vc:1.2,rate:[[3,1.2]],by:['mg','gb'],spread:40},{d:1,wall:1130,from:8,to:21,gap:.5,mix:[0,1,2,3],hold:1,far:1400,spread:240}],
 sweeps:[[22.6,2300,1050,'knock',560],[37,-100,1900,'flat',2400,-60,200]],
 bossShots:[[11,15.4,.45,['us','gb']],[16.8,26.4,.7,['us','gb','mg']],[31,34.6,.4,['us','gb']]],aim:t=>{const j=jack12(t);return[j.x,j.hy-110,90]},
 show:[[21.4,'THE BIG HORN','play it loud',[150,-790,140,110]]],
 warn:[[6,'HE WALKS OVER WALLS!',0,900],[17.6,'HE IS PULLING US DOWN!',0,930],[37.1,'TIMBER!',1]],
 lines:[[5.4,'vn','Our tower is tall. We are safe.',2.3],[11.2,'vn','...He is taller.',2],[13.2,'jp','Can he step over the ravine?',2.2],[19.8,'za','Heard you need noise!',2.1],[23.4,'ar','Leave the legs to me.',2.1],[26.2,'za','ONE. TWO. THREE!',1.7],[33.2,'ar','Olé!',1.5],[39,'gb','Is he... dead?',1.9],[41.3,'de','No. He is a bridge now.',2.1],[44.4,'de','...He WAS a bridge.',2.1]],
 spots:{za:t=>t<26&&t>19.4?[t<21.8?keyed([[19.4,-600],[20.4,-560],[21.8,-400]],t,1):190,t<21.8?-3*RH-20:-5*RH-7]:t>=26?[190,-5*RH-7]:null,ar:t=>t>22.4?[arX(t),-52]:null},
 shake:[[6,5],[7.3,6],[8.6,7],[9.9,8],[11.2,9],[12.5,10],[13.8,11],[14.8,12],[17.6,12],[26.6,8],[27.4,12],[28.4,12],[29.4,12],[37,30]],air:t=>({fly:.3}),beacons:i=>i===2||i===3?0:1,
 back(t){if(t<15.4&&t>3.6){const j=jack12(t);jack(j.x,j.hy,j.o)}},
 mid(t){
  // South Africa arrives on a cable from tower C, with his horn
  if(t>19.2){const x=t<21.8?keyed([[19.2,-900],[20.4,-560],[21.8,-170]],t,1):196,y=t<21.8?keyed([[19.2,-900],[20.4,-3*RH-10],[21.8,-5*RH-7]],t,1):-5*RH-7;if(t<20.4)canopy(x,y-10,['#2fa860','#ffcf3a'],1);if(t<21.6)ball('za',x,y,21,1,{mood:3,run:1});soundWaves(206,-5*RH-7,S.lv.horn)}
  if(t>=15.4&&t<FALLJ+3){const q=t-FALLJ;if(q<0){const j=jack12(t);jack(j.x,j.hy,j.o)}else{ // tripped: he comes down across the ravine
    const a=-(PI/2-.02)*min(1,(q/1.75)**2.2),j=jack12(FALLJ);push(980,0,a);c.translate(-980,0);jack(j.x+150,j.hy,{...j.o,f1:[mix(900,985,E(0,1,q)),0],f2:[mix(1000,1065,E(0,1,q)),0],tilt:0,h1:[j.x+20,j.hy-330],h2:[j.x+250,j.hy-330],mouth:q<1.75?1:.1});pop()}}
  if(t>=FALLJ+3&&t<46)fallenJack(t)
  if(t>=37&&t<39){shock(480,-10,t-37,700,'#ffe0a0');for(let i=0;i<22;i++)puff(120+i*52,-20-50*rand(i)*(t-37),80+110*(t-37),i,.7*(1-(t-37)/2))}},
 front(t){// Argentina on horseback, circling the stilts
  if(t>22.4){const x=arX(t),d=arX(t+.05)>=x?1:-1;horse(x,8,d,'ar');if(t>28&&t<35.2){const j=jack12(t);const a=t*9;ropeTo(x+10*d,-96,t<30.4?x+60*cos(a):j.o.f1[0],t<30.4?-190+16*sin(a):-60,t<30.4?0:10,4);if(t<30.4){c.beginPath();c.ellipse(x+40*cos(a),-196,54,14,0,0,TAU);paint(null,K,7);c.beginPath();c.ellipse(x+40*cos(a),-196,54,14,0,0,TAU);paint(null,'#e8c278',3.6)}}
   if(t>30.4&&t<FALLJ+.4){const n=min(6,floor((t-30.4)*1.7)),k=E(33.6,35,t);for(let i=0;i<=n;i++){const L0=mix(790,860,k),R1=mix(1010,930,k);curve([L0-16,-52-i*9,(L0+R1)/2,-40-i*9+8*(1-k),R1+16,-52-i*9],K,7);curve([L0-16,-52-i*9,(L0+R1)/2,-40-i*9+8*(1-k),R1+16,-52-i*9],'#e8c278',3.6)}}}},
 sfx:[[4,'creak'],[7.3,'thud'],[8.6,'thud'],[9.9,'thud'],[11.2,'thud'],[12.5,'thud'],[13.8,'thud'],[17,'creak'],[21,'horn'],[26.8,'sonic'],[27.8,'sonic'],[28.8,'sonic'],[30.8,'whoosh'],[35.2,'creak'],[37,'mega']]})
function arX(t){return keyed([[22.4,2300],[24.6,1160],[26.4,700+40],[28.2,1130],[30,760],[31.2,1110],[32.4,740],[33.6,1120],[35,1420],[37,1420],[39,1180]],t,1)}
function horse(x,y,d,n){const q=T*13;push(x,y-10*abs(sin(q*.5)),.05*sin(q),d,1);const leg=(u,p)=>{const a=.7*sin(q+p);line(u,-44,u+26*sin(a),-22,K,13);line(u+26*sin(a),-22,u+30*sin(a)+8*cos(q+p),0,K,11);line(u,-44,u+26*sin(a),-22,'#7a4a2a',8);line(u+26*sin(a),-22,u+30*sin(a)+8*cos(q+p),0,'#7a4a2a',6)};leg(-34,0);leg(36,2);curve([-52,-62,-78,-54+10*sin(q),-86,-28],K,15);curve([-52,-62,-78,-54+10*sin(q),-86,-28],'#2a1a18',9);blob([-54,-46,-50,-74,-10,-72,36,-80,58,-116,76,-122,104,-98,98,-86,76,-92,66,-60,48,-40,0,-36],grad(-50,-110,100,80,'#c98a4e','#8a5530'),K,4,.4);curve([38,-84,52,-112,68,-124],'#2a1a18',9);dot(80,-108,3.4,K);poly([66,-122,70,-138,78,-122],'#c98a4e',K,2.6);leg(-22,3.2);leg(46,5.1);box(-20,-80,34,12,'#d9423a',K,2.6,4);ball(n,-4,-76,20,1,{mood:3});pop()}
function hornAt(x,y,beats,k=1){const b=beats.reduce((m,s)=>T>s&&T<s+.8?max(m,1-(T-s)/.8):m,0);push(x,y,0,k);ball('za',-34,0,20,1,{mood:b>0?2:3});push(20,-44,-.16-.06*b,1+.12*b);poly([-34,-7,30,-13,84,-46,84,46,30,13,-34,7],grad(-30,-40,110,80,'#ffe08a','#ffb52e','#c96a1e'),K,4.4);box(24,-16,9,32,'#2fa860',K,2.6);box(44,-25,9,50,'#e8323c',K,2.6);dot(84,0,20,'#5a2a10',K,3,46);pop();for(const d of [-1,1])cane(14,-32,14+d*17,2,4);tie(14,-32);pop()}
function soundWaves(x,y,beats,l=400,up=60){for(const s of beats){const q=(T-s)/.75;if(q>0&&q<1.2)for(let i=0;i<5;i++){const e=q-i*.1;if(e<0||e>1)continue;for(const [co,w] of [[K,17],[i%2?'#ffe08a':'#8fe8ff',9]]){push(x+100+l*e,y-58-up*e,-.16);c.beginPath();c.arc(-30,0,30+170*e,-.8,.8);alpha(1-e);paint(null,co,w);pop()}}}}
function fallenJack(t){const q=max(0,t-43.4);push(560,-30);push(0,900*q*q*.9,1.2*q*q*-.6+(t>42.6?.02*sin(t*30):0));c.translate(-560,30);push(980,0,-(PI/2-.02));c.translate(-980,0);const j=jack12(FALLJ);jack(j.x+150,j.hy,{...j.o,f1:[985,0],f2:[1065,0],tilt:0,h1:[j.x+20,j.hy-330],h2:[j.x+250,j.hy-330],mouth:.1});pop();pop();pop()}
// ---------- 13 ----------
LV.push({num:'13',title:'THREE TOWERS',L:13,dur:45,pal:'fire',news:['pl','se'],join:{pl:8.2,se:8.4},
 cam:[[0,300,-380,.9],[3.6,-300,-420,.8],[6,-620,-380,1.0],[8.4,1500,-200,.95],[10.6,1000,-200,1.1],[14.6,960,-300,1.05],[18.8,760,-340,.95],[21.4,500,-330,1.0],[24.4,300,-430,.8],[27,-560,-400,.95],[30.6,-620,-330,1.05],[33.6,300,-460,.74],[37.6,900,-330,.95],[45,180,-470,.72]],
 build:{pump:11.6,bunk2:14,tank:16.4,green:31.4},noTower:['B'],
 bridge:(id,t)=>id==='AB2'?(t<19.6?0:{extend:E(19.6,22.4,t),sway:1.5}):{sway:2},
 burnt:t=>({lift:.8*E(4.6,8,t)*(1-E(31,32,t)),clinic:.45*E(6,10,t)*(1-E(31,32,t))}),
 crew:{pl:[[8.6,1240,0,0,2],[9.2,980,0,'hammer',2],[17.8,'pump',54,'crank',2],[34,'pump',60,'cheer']],se:[[8.8,1290,0,0,2],[9.4,1040,0,'wrench',2],[18,'tank',200,'wrench',2],[34,'tank',150,'cheer']],ca:[[-3,'lift',90,'bucket',1],[6,'clinic',60,'bucket',1],[31,'lift',90,'cheer']],au:[[-3,'clinic',130,'bucket',1],[31,'clinic',130,'cheer']],fr:[[-3,'garage',60,'bucket',1],[33,'green',60,'bucket',3]],co:[[-3,'garage',150,'bucket',1],[33.2,'green',160,'crate',3]],mx:[[-3,'shop',240,0,1],[22.4,'bunk2',60,'cheer',0,0]],jp:[[-3,'shop',210,'saw'],[22.8,'bunk2',170,'crate']],vn:[[-3,'hut',-60,0,1],[24,'hut',80,'cheer'],[38,'hut',110,'cheer']]},
 hide:(n,t)=>(n==='pl'||n==='se')&&t<8.6,
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:200,y:-4*RH-7,d:1},{k:'ar',n:'br',x:-776,y:-2*RH-7,d:-1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'tesla',x:-560,y:-3*RH-4,d:-1,both:1,s:1.1,to:31},{k:'tr',n:'tr',x:1114,y:-RH-7,d:1,ledge:1,from:23.6},{k:'ar',n:'ar',x:1106,y:-7,d:1,from:26}],
 horde:[{d:-1,wall:-820,from:-9,to:43,gap:.45,mix:[0,1,2,3],top:200,far:800,rate:[[3,1.7],[28,2.4],[44,2]],by:['ar','tesla','gb'],spread:100},{d:1,wall:152,cliff:RAV0+8,from:-8,to:40,gap:.9,mix:[0,1,2],top:118,vc:1.2,rate:[[3,1.2]],by:['mg','gb'],spread:40},{d:1,wall:1082,from:9,to:43,gap:.4,mix:[0,1,2,3],hold:0,top:160,far:900,rate:[[11,1.8],[24,2.6],[44,2.6]],by:['us','gb','tr','ar'],reach:3000,spread:120}],
 sweeps:[[7,1900,1240,'knock',560],[29.6,-1500,-760,'knock',900]],
 show:[[17.3,'WATER TOWER','20,000 liters, ice cold',[840,-408,240,136]],[22.4,'LANTERN BRIDGE','try ripping THIS one',[150,-330,690,70]]],
 warn:[[3.6,'THE FOREST IS ON FIRE!'],[6.6,'TOWER THREE IS BURNING!']],
 lines:[[4.8,'ca','More buckets! MORE!',2],[9,'pl','You need a lot of water?',2.1],[11.6,'se','Some assembly required.',2.2],[20.2,'pl','Ironwood. Forty bolts. Real ones.',2.3],[25.4,'se','Open the valve!',1.8],[29.6,'au','HEAVY RAIN!',1.8],[33.4,'co','We grow tomatoes now?',2.1],[39,'vn','Three towers. One team.',2.4],[42.2,'kr','Boss... look at the valley.',2.4]],
 shake:[[7,6],[12.5,8],[14.9,8],[17.3,8],[22.4,8],[26.4,6]],air:t=>({ember:1-.6*E(30,34,t)}),beacons:i=>i===2||i===3?0:1,
 back(t){const f=1-E(29,31.6,t);for(const [i,x] of [-1500,-1380,-1250,-1130,-1010].entries()){pine(x,6,300+40*(i%3),i,['#5a1a18','#3a1014','#22080c']);if(f>.02){push();alpha(f);fireBig(x,-40,1.3,i);fireBig(x+14,-170,.9,i+5);pop()}else puff(x,-200-40*((t*.6+i*.3)%1)*4,90,i,.4*(1-(t*.6+i*.3)%1))}for(const [i,x] of [1540,1680,1820,1990].entries()){pine(x,6,310,i,['#5a1a18','#3a1014','#22080c']);fireBig(x,-60,1.2,i*2);fireBig(x-10,-190,.8,i)}},
 mid(t){const f=E(4.4,6.4,t)*(1-E(29.4,31.4,t));if(f>.02){push();alpha(min(1,f*1.6));for(const [x,y,s] of [[-700,-3*RH,.9],[-620,-3*RH,1.1],[-540,-3*RH,.8],[-748,-2*RH-20,.7],[-748,-RH-40,.6]])fireBig(x,y,s*f,x);pop();for(let i=0;i<8;i++){const e=(t*.35+i/8)%1;puff(-640+80*sin(i*2)-160*e,-3*RH-120-420*e,110+190*e,i,.5*f*(1-e),1)}}
  if(t>26){const k=E(26,26.9,t)*(1-E(32.6,33,t));if(k>0){push();if(t>32.6)alpha(k);jet(828,-3*RH-64,keyed([[26,-420],[27.6,-620],[30,-660],[31,-1150],[33,-1250]],t,1),keyed([[26,-3*RH],[27.6,-3*RH],[30,-RH],[31,-160],[33,-100]],t,1),620,E(26,27,t));pop()}}
  if(t>25){push(866,-3*RH-6);const a=-.62;for(const d of [-1,1])cane(0,-30,d*20,2,5);push(0,-34,PI-a*-1);cane(-34,0,46,0,11);for(let i=-2;i<3;i++){push(50,0,i*.42);blob([-4,-7,14,-9,28,0,14,9,-4,7],i%2?'#ff9fc0':'#ffd0e0',K,2.6);pop()}pop();pop()}
  if(t>5&&t<27)for(let i=0;i<5;i++){const q=(t*.9+i/5)%1;push(-500-130*q,-2*RH-60-90*4*q*(1-q)*.6,q*6);poly([-10,-10,10,-10,7,9,-7,9],'#9fb2cc',K,2.4);pop()}
  // new posts and scaffold while tower B is rebuilt
  if(t>9&&t<18){const h=min(1,(t-9)/2)*4*RH;for(const x of [810,1110]){box(x-5,-h,10,h,'#ffb52e',K,2.6)}for(let v=0;v<h-40;v+=RH*.5){line(810,-v,1110,-v-60,K,6);line(810,-v,1110,-v-60,'#ffb52e',3)}}
  if(t>28)for(let i=0;i<4;i++){const e=(t*.5+i/4)%1;puff(-700+50*i,-3*RH-20-160*e,80+90*e,i,.42*(1-e)*(1-E(34,37,t)))}},
 front(t){const x=mix(2500,1330,E(6.4,8.6,t));if(t>6&&t<30)truck(x,8,{dist:-x,d:-1,c0:'#5ad0c0',c1:'#1f8a80',n:t<8.6?'pl':0,load:()=>{for(let i=0;i<4;i++)if(t<10+i*1.6){box(-98,-52-i*15,124,13,'#cfd8ea',K,2.8,2);for(let j=0;j<4;j++)dot(-84+j*32,-46-i*15,3,'#5d6a86')}if(t<8.6)ball('se',-40,-114,19,1,{mood:3})}})},
 sfx:[[3.6,'fire'],[6.4,'fire'],[6.6,'engine'],[11.8,'grind'],[14.2,'grind'],[16.6,'grind'],[19.6,'grind'],[26,'splash'],[28,'splash'],[30,'splash'],[31.5,'grind']]})
// ---------- 14 ----------
const holT=t=>({x:keyed([[13,4200],[20,3100],[30,2500],[44,2150]],t,1)})
function hollowWalk(x,t,o={}){const st=t*(o.sp??1.05),w=[-250,-95,95,250],ph=[0,.5,.25,.75],feet=w.map((u,i)=>{const q=(st+ph[i])%1,l=o.still?0:sat((q-.6)/.4),s=o.stride??120,pl=o.plant;const fx=q<.6?mix(.5,-.5,q/.6):mix(-.5,.5,l);return[x+u*(o.s??1)+s*-fx*(o.dir??-1)*-1*(o.still?0:1),-90*sin(l*PI)*(o.still?0:1)+(i===1||i===2?10:0)].map((v,j)=>pl?mix(v,pl[1][i][j],pl[0]):v)});hollow(x,{feet,y:(o.y??0)+(o.still?0:10*sin(st*TAU*2)),...o})}
LV.push({ownLight:1,num:'14',title:'THE LAST LIGHT',L:14,dur:44,pal:'abyss',news:[],
 cam:[[0,200,-460,.78],[3.2,700,-560,.95],[8.4,900,-600,1.0],[10.6,40,-620,1.35],[13.8,1300,-560,.75],[18.6,2300,-560,.72],[23.4,2450,-600,.78],[25.2,420,-120,.72],[28.4,420,-420,.8],[31.4,300,-560,.95],[34.4,-520,-300,1.0],[37.4,300,-420,.74],[41,900,-470,.68],[44,1100,-470,.64]],
 crew:{vn:[[-3,'hut',80,'scope',1],[10.4,'hut',70,0,1],[27,'hut',118,0,2],[36,'hut',100,'bell',2],[39.6,'hut',118,0,2]],eg:[[-3,'radio',90,'phone',1],[30,'radio',90,'phone',2]],kr:[[-3,'radio',285,0,1]],ph:[[-3,'kitchen',270,0,1],[24,'kitchen',285,'crank',2],[31,'kitchen',285,'crank',2]],co:[[-3,'green',150,'bucket',1],[23,'kitchen',250,'pull',2],[31,'kitchen',250,'cheer']],de:[[-3,'shop',220,'wrench',1],[23.6,'kitchen',210,'pull',2],[31,'shop',262,'wrench',2]],jp:[[-3,'shop',120,'saw'],[31,206,-3*RH-7,'hammer',2],[35.6,206,-3*RH-7,0,2]],it:[[-3,'kitchen',130,'pot',1],[31.4,'kitchen',130,'pot',2]],fr:[[-3,'green',60,0,1],[32,'bunk2',80,'barrel',2]],in:[[-3,'battery',70,0,1],[32,'battery',70,'crate',2]],sa:[[-3,'battery',230,0,1],[32,'battery',230,'wrench',2]],ca:[[-3,'lift',90,'crank',1],[33,'lift',90,'crank',2]],au:[[-3,'clinic',130,'tray',1],[33,'clinic',130,'tray',2]],ng:[[-3,'garage',170,0,1],[33,'garage',170,'wrench',2]],mx:[[-3,'bunk2',170,0,1],[32,'bunk2',170,'crate',2]],pl:[[-3,'pump',54,'crank',1]],se:[[-3,'tank',200,'wrench',1]]},
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:200,y:-4*RH-7,d:1,to:31},{k:'ar',n:'br',x:-776,y:-2*RH-7,d:-1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'tr',n:'tr',x:1114,y:-RH-7,d:1,ledge:1},{k:'ar',n:'ar',x:1106,y:-7,d:1}],
 horde:[{d:1,wall:1082,from:20,to:44,gap:.5,mix:[0,1,2,3],hold:1,far:1500,spread:200}],
 show:[[30.4,'THE BRIDGE HAMMER','remember this bridge?',[215,-480,270,240]]],
 warn:[[5,'THE LIGHTS ARE GOING OUT!'],[20.4,'IT IS MADE OF TOWERS!',0,930],[38.4,'EVERY HAND ON DECK!',1]],
 lines:[[2.9,'kr','One light. Two lights...',2],[7.6,'kr','...no lights.',1.8],[10.8,'eg','All stations, answer me!',2.1],[13,'eg','We are the last one.',2.1],[22.4,'vn','It ate every watchtower.',2],[25,'ph','Pull! PULL!',1.8],[28.2,'de','Is that our old bridge?',2],[33.4,'it','Soup is HOT!',1.6],[35.2,'au','Beds are ready!',1.7],[36.6,'vn','Then ring the bell.',1.8],[41,'vn','Come and get us.',2.4]],
 shake:[[14.6,6],[16,7],[17.4,8],[18.8,10],[20.2,12],[21.6,12],[23,8],[30.2,10],[40,8],[41.4,10],[42.8,12]],air:t=>({fly:.1}),
 beacons:i=>{const s=3.4+((i*5)%9)*.5;return T<s?1:T<s+.35?(rand(floor(T*18))<.5?1:.2):0},
 dark:t=>.36*E(3,8,t)-.14*E(36,38,t),lamps(t){const o=lampRow(1);for(let i=1;i<9;i++){const u=i/8,k=E(13,18,t)*(1-E(23,24,t)),X=mix(1300,holT(t).x,k),Y=mix(-120,-800,k);o.push([mix(206,X,u),mix(-880,Y,u),70+190*u,.95,''])}const x=holT(t).x;if(t>17.6)o.push([x,-880,420,.9,''],[x,-420,320,.8,'']);if(t>24&&t<31)o.push([350,mix(500,-300,E(24.6,30,t)),420,.8,'']);if(t>30)o.push([350,-330,360,.85,'']);if(t>36.4)o.push([0,realY(HY)-40,900,.8,'#ffcf6a'],[960,-300,600,.7,''],[-620,-300,500,.7,'']);return o},
 back(t){const x=holT(t).x;if(t>13)hollowWalk(x,t,{on:E(17.6,18,t),stride:150,jaw:t>19.6&&t<22?.9:.15,heart:0,hL:[x-330,-520+40*sin(t)],hR:[x+330,-560-40*sin(t)],gaze:PI,lid:t>17.6&&t<18?1-E(17.6,18,t):0})},
 mid(t){const k=E(13,18,t)*(1-E(23,24,t)),X=mix(1300,holT(t).x,k),Y=mix(-120,-800,k);searchlight(-206,hutY()-7,PI-.4+.2*sin(t*.5),.4,1000,.85);searchlight(206,hutY()-7,atan2(Y-hutY()+70,X-206),t<24?1:.8,hypot(X-206,Y-hutY()),.85);
  if(t>23.6){const y=mix(BED-20,-3*RH+76,E(25,30.2,t));ropeTo(350,-3*RH-94,350,y-110,0,6);hammerBridge(350,y,.05*sin(t*2.2),t>31.6)}
  if(t>36.4){const q=(t-36.6)%1.1;push(-2,hutY()-128);bell(.5*sin(t*6),0,54);pop();if(t>36.6)shock(0,hutY()-120,q,420,'#ffe08a')}},
 sfx:[[4,'eerie'],[14.6,'thud'],[16,'thud'],[17.4,'thud'],[18.8,'thud'],[19.6,'roar'],[25,'winch'],[27.5,'winch'],[30.2,'thud'],[36.6,'bell'],[37.7,'bell'],[38.8,'bell'],[40,'thud'],[41.4,'thud'],[42.8,'thud']]})
function hammerBridge(x,y,a,armed=1){ // the broken rope bridge rolled up round a bundle of giant canes
 push(x,y,a);for(const d of [-1,1]){line(0,-112,d*78,-40,K,8);line(0,-112,d*78,-40,'#d9b06a',4.6)}dot(0,-114,12,'#d9322e',K,3.4);
 for(const [v,r,cl] of [[-44,20,JADE],[48,20,JADE],[-14,24,BAM],[22,24,BAM]])cane(-126,v,126,v,r,cl,{seg:64,ink:4});for(let i=0;i<9;i++){const u=-104+i*26;box(u-10,-70,20,144,hor(u-10,20,...(i%3?BAM:JADE)),K,3,7);for(const v of [-34,4,42])line(u-9,v,u+9,v,'#5a3a1488',2.4)}for(const v of [-38,40]){box(-128,v-9,256,18,'#d9322e',K,3.6,6);for(let u=-116;u<118;u+=18)poly([u,v,u+7,v-6,u+14,v,u+7,v+6],'#ffd97a')}if(armed)for(const d of [-1,1]){poly([d*126,-50,d*176,-26,d*192,2,d*176,30,d*126,54],grad(d*126,-50,d*60,100,'#ffe08a','#c2843f'),K,4);dot(d*156,2,13,'#d9322e',K,3)}pop()}
// ---------- MAX ----------
const HX=t=>t<29?keyed([[2.2,2500],[9,1500],[21,1500],[21.5,1560],[27,1490],[29,1490]],t,1):keyed([[29,1490],[29.6,1490],[34.6,620],[80,620]],t,1)
const HIT=[45,47.5],hitQ=t=>HIT.reduce((s,h)=>s+(t>h?exp(-3.2*(t-h))*sin((t-h)*9):0),0)
const hamA=t=>{ // swing of the bridge hammer from the crane
 if(t<43)return .03*sin(t*2);if(t<44.2)return mix(0,-1.3,E(43,44.2,t));if(t<45)return mix(-1.3,.2,((t-44.2)/.8)**2);if(t<46.3)return mix(.2,-1.25,sin(sat((t-45)/1.3)*PI/2));if(t<46.7)return -1.25;if(t<47.5)return mix(-1.25,.24,((t-46.7)/.8)**2);if(t<48.8)return mix(.24,-1.35,sin(sat((t-47.5)/1.3)*PI/2));if(t<49.7)return -1.35;if(t<50.4)return mix(-1.35,.55,((t-49.7)/.7)**2);const q=t-50.4;return .55*exp(-.7*q)*cos(q*3.6)}
const HP0=[350,-3*RH-94],hamP=t=>{const a=hamA(t);return[HP0[0]+184*sin(a),HP0[1]+184*cos(a),a]}
const heartP=()=>[620,-452]
const jumpV=t=>{ // Vietnam: hut, hammer, air, kite
 if(t<49.1)return null;if(t<50.35){const h=hamP(t);return[h[0]+40*sin(h[2]),h[1]-74,h[2]]}const q=t-50.35,u=q/2.1;if(q<2.1)return[mix(446,500,u),mix(-470,-640,u)-190*4*u*(1-u)*.9,-q*2.4*(1-u)];const k=E(52.45,55.6,t);return[mix(500,20,k),mix(-640,hutY()-30,k)-160*sin(k*PI),0]}
LV.push({ownLight:1,horn:[13.6,14.6,23.2,24.2,25.2,41.6,42.6],num:'MAX',title:'THE HOLLOW TOWER',L:15,dur:67,pal:t=>t>58.05?'gold':'red',news:[],
 boss:{name:'THE HOLLOW TOWER',hp:[[4.2,1],[10,1],[21,.86],[27,.62],[44.9,.6],[45.3,.4],[47.4,.4],[47.8,.18],[52,.18],[52.6,0],[56,0]]},
 cam:[[0,500,-480,.7],[3,1500,-520,.7],[9,960,-520,.68],[12.4,1120,-540,.76],[16.4,940,-560,.76],[20.8,980,-560,.8],[23,800,-520,.7],[27.6,760,-520,.68],[29.4,60,-760,1.0],[31.2,-20,-900,1.75],[32.4,-10,-900,1.7],[34,130,-890,1.16],[35.3,330,-640,.72],[38,460,-600,.68],[41.4,430,-600,.72],[44.2,430,-560,.8],[47.8,450,-560,.84],[49.6,400,-560,.94],[51.4,520,-610,1.04],[53.2,500,-590,.86],[56,560,-380,.7],[58.4,480,-120,.62],[60.6,240,-440,.6],[67,170,-520,.6]],
 crew:{vn:[[-3,'hut',118,'cheer',2],[8,'hut',118,0,2],[29,'hut',30,'lantern',1],[33,'hut',30,'torch',2],[35.2,'hut',20,0,1],[40,'hut',60,'cheer',3],[48.4,'hut',118,0,2],[56,'hut',0,'cheer',3]],eg:[[-3,'radio',90,'phone',2],[37.5,'radio',110,'cheer',3],[41,'radio',90,'phone',2],[58,'radio',90,'cheer']],kr:[[-3,'radio',285,0,2],[28.8,'radio',285,0,1],[39.6,'radio',285,0,2],[58,'radio',270,'cheer']],ph:[[-3,'kitchen',285,'crank',2],[28.8,'kitchen',285,0,1],[41,'kitchen',285,'crank',2],[58,'kitchen',270,'cheer']],co:[[-3,'kitchen',250,'rope',2],[28.8,'kitchen',250,0,1],[41,'kitchen',250,'pull',2],[58,'kitchen',240,'cheer']],it:[[-3,'kitchen',130,'pot',2],[28.8,'kitchen',130,0,1],[40,'kitchen',130,'pot',2],[58,'kitchen',130,'cheer']],de:[[-3,'shop',262,'wrench',2],[39,'battery',216,'wrench',2],[58,'battery',210,'cheer']],jp:[[-3,'shop',120,'saw',2],[58,'shop',150,'cheer']],fr:[[-3,'bunk2',80,'barrel',2],[58,'bunk2',80,'cheer']],mx:[[-3,'bunk2',170,'crate',2],[58,'bunk2',170,'cheer']],pl:[[-3,'pump',54,'crank',2],[58,'pump',60,'cheer']],se:[[-3,'tank',200,'wrench',2],[58,'tank',190,'cheer']],ca:[[-3,'lift',90,'crank',2],[58,'lift',90,'cheer']],au:[[-3,'clinic',130,'tray',2],[58,'clinic',130,'cheer']],ng:[[-3,'garage',170,'crate',2],[58,'garage',170,'cheer']],in:[[-3,'battery',70,'crate',2],[58,'battery',70,'cheer']],sa:[[-3,'battery',230,'wrench',2],[58,'battery',240,'cheer']]},
 hide:(n,t)=>n==='za'||(n==='vn'&&t>=48.7&&t<55.6)||(n==='in'&&t>50.6&&t<56.4)||((n==='jp'||n==='de')&&t>61.6&&t<65.5),
 guns:[{k:'mg',n:'id',x:196,y:-RH-7,d:1,ledge:1},{k:'gb',n:'gb',x:206,y:-2*RH-7,d:1},{k:'gb',x:-206,y:-2*RH-7,d:-1},{k:'us',n:'us',x:200,y:-4*RH-7,d:1},{k:'ar',n:'br',x:-776,y:-2*RH-7,d:-1,ledge:1},{k:'rifle',n:'th',x:-142,y:'0',d:-1},{k:'tr',n:'tr',x:1114,y:-RH-7,d:1,ledge:1,to:33},{k:'ar',n:'ar',x:1106,y:-7,d:1},{k:'tesla',x:-560,y:-3*RH-4,d:-1,both:1,s:1.1},{k:'drone',x:700,y:-1010,rx:420,ry:80,d:1,both:1,to:28.8},{k:'drone',x:760,y:-930,rx:360,ry:70,d:1,both:1,sd:2,to:28.8},{k:'drone',x:640,y:-1070,rx:460,ry:60,d:1,both:1,sd:4,to:28.8}],
 horde:[{d:-1,wall:-820,from:-9,to:50,gap:.34,mix:[0,1,2,3,7],top:200,far:900,rate:[[3,2.4],[28,2.6],[29,.4],[40,3.4]],by:['ar','tesla','gb'],spread:130},{d:1,wall:152,cliff:RAV0+8,from:-8,to:44,gap:.7,mix:[0,1,2],top:200,vc:1.3,rate:[[3,1.6],[29,.4],[40,2]],by:['mg','gb'],spread:50},{d:1,wall:1082,from:-4,to:44,gap:.3,mix:[0,1,2,3,4],top:220,far:1000,rate:[[3,2.6],[28,3],[29,.3],[40,2.6]],by:['tr','ar','us','gb'],reach:3000,spread:150}],
 sweeps:[[22.4,1090,2400,'boom',1500],[58,-2200,2200,'zap',5200]],
 bossShots:[[9,20.8,.3,['us','gb','drone','mg']],[22.8,28,.2,['us','gb','drone','mg']],[40.6,44.4,.24,['us','gb','mg']]],aim:t=>[HX(t)-30,-560,150],
 lan:t=>.32+.12*E(22.6,25,t)-.4*E(28.4,29.4,t)+.5*E(37.2,41,t)+.46*E(47.8,54,t),noroof:t=>t>31.6,ownFlags:1,noflags:t=>t>31.6&&t<56,
 bridge:(id,t)=>id==='AB2'?{sway:1.5,dip:t>16.2&&t<21.6?[.86,(-74*E(16.4,20.6,t)*(1+.06*sin(t*15)))*(t<21?1:0)+(t>=21?60*exp(-6*(t-21))*cos((t-21)*26):0)]:t>33?[.7,26+10*hitQ(t)]:undefined}:{sway:2},
 hut:t=>t>61.6?{fly:[70*(1-E(61.6,64,t)),-620*(1-E(61.6,64,t)),.16*sin(t*3)*(1-E(63,64.1,t))]}:t>36.5?{fly:[-(t-36.5)*520-40,-(t-36.5)*330+(t-36.5)**2*260,-(t-36.5)*3.2]}:{roof:t>35.9?-.14*E(35.9,36.5,t):0},
 show:[],warn:[[3.2,'HERE IT COMES!',0,930],[16.9,'IT WANTS THE BRIDGE!',0,930],[22.8,'EVERYTHING WE HAVE!',1,930],[35.6,'IT IS RIGHT HERE!',0,930],[44.4,'NOW!',1,930]],
 lines:[[5.6,'gb','That is a lot of tower.',2.1],[8.8,'vn','Ours is better.',1.8],[14,'za','LOUDER!',1.5],[19.2,'pl','Forty bolts, my friend!',1.9],[21.3,'pl','HA!',1.2],[23.4,'se','Ice cold!',1.5],[25.2,'us','All of it! ALL OF IT!',1.9],[28.9,'kr','It took our lights!',1.6],[30.8,'vn','Same lantern as night one.',2.3],[33.2,'vn','Somebody... please see this.',1.9],[37.7,'eg','They see us!',1.5],[39.3,'eg','We are NOT the last one!',2.1],[43,'ph','Bridge... AWAY!',1.6],[48.9,'vn','My turn.',1.2],[52.5,'vn','Lights out.',1.5],[54.2,'in','Got you!',1.5],[60.2,'gb','You lost your roof, mate.',1.9],[64.3,'vn','So... who wants tea?',2.4]],
 spots:{vn:t=>t>=48.7&&t<55.6?jumpV(max(49.1,t)):null,in:t=>t>50.6&&t<56.4?kiteP(t):null},
 shake:[[3.4,8],[4.7,9],[6,10],[7.3,11],[8.6,12],[12.8,10],[16.4,14],[18,8],[19.4,8],[21,20],[28.2,12],[31,9],[32.2,12],[33.4,14],[34.6,18],[36.5,20],[45,30],[47.5,34],[52.2,22],[53.2,14],[54,16],[54.8,18],[55.6,20],[56.4,22],[58,34],[64,9]],flashes:[58],air:t=>({ember:t<58?1:0,leaf:t>59?.4:0}),
 beacons:i=>T>58.4?1:T>37.2+i*.42?1:T>36.9+i*.42?(rand(floor(T*22))<.5?1:.2):0,
 power:()=>S&&T>28.8&&T<39.6?.02:1,
 dark:t=>.9*E(28.6,29,t)*(1-.62*E(35,35.6,t))*(1-E(39.4,40,t)),
 lamps(t){const o=[],v=where('vn'),x=HX(t);if(v)o.push([v.x+20,v.y-24,230,1,'#ffb03a']);o.push([x,-890,t<35?170:560,.95,'']);if(t>32.9){const q=sat((t-33.2)/1.3);o.push([v.x+20,mix(-900,-1500,q),t>34.6?1500:260*q+60,.9*(1-.5*E(37,39,t)),'#ffb45a'])}for(let i=0;i<4;i++)o.push([0,-(i+.5)*RH,110,.35,'']);return o},
 over(t){if(t>36&&t<44.6)for(let i=0;i<5;i++){const s=38+i*.42,k=E(s,s+.3,t)*(1-E(44,44.5,t));if(k<=0||!PS[i])continue;const X=960+(HX(t)-cam.x)*cam.z,Y=540+(-890-cam.y)*cam.z,[a,b]=PS[i];adding(()=>{push();alpha(.34*k);const n=atan2(Y-b,X-a)+PI/2,w=44;poly([a,b,X+cos(n)*w,Y+sin(n)*w,X-cos(n)*w,Y-sin(n)*w],grad(a,b,X-a||1,Y-b||1,'#ffe6a0','#ffe6a055'));pop()});lite(a,b,70,'#ffd77a',k)}
  if(t>36.6&&t<42)for(let i=0;i<5;i++){const s=37.2+i*.42,q=t-s;if(q<0||!PS[i])continue;const [a,b]=PS[i];if(q<.7){dot(a,mix(b,b-250,q/.7),5,'#ffd24a');lite(a,mix(b,b-250,q/.7),40,'#ffb03a',1)}else if(q<2.4){const e=q-.7;for(let j=0;j<18;j++){const u=j*TAU/18;dot(a+cos(u)*70*(1-exp(-4*e)),b-250+sin(u)*70*(1-exp(-4*e))+30*e*e,3*(1-e/1.7),j%2?BULB[i%5]:'#fff')}lite(a,b-250,90*(1-e/1.7),BULB[i%5],.8)}}},
 mid(t){
  const x=HX(t),q=hitQ(t),die=t-52.1
  // lamps and the hammer cable
  searchlight(-206,hutY()-7,PI-.5+.2*sin(t*.6),t>28.8&&t<39.6?0:t>58?0:.6,1000,.85);{const A=atan2(-880-hutY()+70,x-206);searchlight(206,hutY()-7,A,t>28.8&&t<39.6||t>56?0:.75,hypot(x-206,60)-40,.85)}
  if(t<56.2){let o={s:1.1,on:t>52.6?max(0,1-(t-52.6)*2):1,jaw:.2+.12*sin(t*2),heart:t>47.5?1:0,dir:-1,gaze:t<29?PI-.2:PI/2+.6,lid:t>13.6&&t<15.4?.7*sin((t-13.6)/1.8*PI):t>41.6&&t<44.6?.75:0}
   const R=[[3.2],[14]];let hL=[x-420,-560+50*sin(t*1.1)],hR=[x+380,-640-40*sin(t*1.3)]
   if(t>15&&t<21.4){const g=E(15.2,16.3,t),pl=E(16.4,20.6,t);hL=[mix(hL[0],x-560+50*pl,g),mix(hL[1],-300-66*pl+7*sin(t*21)*pl,g)];o.jaw=.2+.75*pl;o.rot=.05*pl;o.heart=.35*pl}
   if(t>=21.4&&t<23){hL=swing([x-150,-700],swing([x-150,-700],[x-510,-366],[x-300,-1100+300*(t-21.4)],E(21.4,21.7,t)),hL,E(22.4,23,t));o.rot=.09;o.jaw=.9}
   if(t>26&&t<29){o.jaw=.9;o.rot=-.05*E(26,28,t)}
   if(t>=34.6){const z0=E(34.6,35,t);hL=[mix(hL[0],x-300,z0),mix(hL[1],-760+40*sin(t*2),z0)];const g=E(35.2,35.9,t),r=E(36.5,36.9,t);hL=[mix(hL[0],mix(150,196,r),g*(1-E(37.4,38.4,t))),mix(hL[1],mix(hutY()-190,hutY()-500,r),g*(1-E(37.4,38.4,t)))];if(t>41.4){const k=E(41.4,42,t);hL=[mix(hL[0],x-120,k),mix(hL[1],-1010,k)]}hR=[x+300,-700+50*sin(t*1.7)];o.rot=.13*q+(t>41.4&&t<44.6?.03*sin(t*18):0);o.jaw=t>45?.5+.4*abs(q):.4+.2*sin(t*3)
    if(t>45){const f=[x+300,-500];const z=E(45,45.4,t);hL=swing([x-130,-700],hL,[x-330,-820+90*sin(t*3)],z);hR=[mix(hR[0],x+330,z),mix(hR[1],-860-90*sin(t*3),z)]}}
   if(die>0){o.jaw=1;o.rot=.02*sin(t*30)*min(1,die);o.heart=1+.5*sin(t*20)}
   {const f=t<34?[[x-255,0],[x-100,12],[x+100,12],[x+255,0]]:[[236,0],[262,-3],[716,-3],[778,0]];const F2=[[236,0],[262,-3],[716,-3],[778,0]],w1=t<9.4,w2=t>=20.9&&t<21.6,w3=t>=29&&t<34.6;if(w1||w2||w3)hollowWalk(x,t*.75,{...o,hL,hR,stride:170,plant:w1?[E(9,9.4,t),f]:w2?[1-E(20.9,21.1,t)*(1-E(21.4,21.6,t)),f]:t<31?[1-E(29,29.4,t),f]:[E(34.2,34.6,t),F2]});else hollow(x,{...o,feet:f,hL,hR,y:10*sin(t*1.6)})}
   if(t>28&&t<29.4){const k=E(28,28.3,t)*(1-E(29,29.4,t)),a=mix(2.6,3.35,E(28,29.2,t));push(x,-880,a);adding(()=>{alpha(.6*k);poly([0,-18,1700,-230,1700,230,0,18],grad(0,0,1700,0,'#c9ff9a','#8dff5a00'))});pop()}
   if(t>47.5){const h=heartP(),k=t>52.1?1:.5;for(let i=0;i<9;i++){const a=i*TAU/9+t*.4;push(h[0],h[1],a);adding(()=>{alpha(.3*k*(t>52.1?min(1,die*1.5):1));poly([0,-6,900*k,-60,900*k,60,0,6],grad(0,0,900*k,0,t>52.1?'#ffe08a':'#b9ff8a','#ffe08a00'))});pop()}}
  }else if(t<60){const e=t-56.2,B=[[0,-330,240,0],[0,-500,220,1],[0,-690,250,2]];B.forEach(([u,v,w,i])=>{const s=e-(.12*i),X=620+(i-1)*70*max(0,s)+60*sin(i*3)*max(0,s),Y=min(BED+40,v*1.1+(s>0?700*s*s:0));if(Y>=BED+30)return;push(X,Y,(i%2?1:-1)*1.1*max(0,s));box(-w/2,-150,w,150,vert(-150,150,'#7a6a78','#4b3d52','#241a2e'),K,5,4);for(let j=1;j<8;j++)line(-w/2+j*w/8,-146,-w/2+j*w/8,-4,'#140c1c88',3);box(-34,-110,68,60,'#0c0614',K,4,30);log(-w/2-26,0,w+52,10,['#8a7a68','#5a4a58','#2f2436']);pop()});{const X=620-46*e,Y=-960+(-160*e+520*e*e);if(Y<BED){push(X,Y,e*2.1);poly([-196,16,-26,-150,20,-168,196,16],vert(-168,184,'#6a5a68','#3a2c44','#1f1628'),K,6);pop()}}for(let i=0;i<4;i++){const s=e*1.2,Y=min(BED+20,-300+i*60+620*s*s);if(Y<BED){push(620+(i-1.5)*130*(1+s*.4),Y,s*(i%2?2:-2));box(-130,-13,260,26,'#4b3d52',K,4,8);pop()}}}
  chips(45,460,-430,20,['#7a6a78','#8a7a68'],{v:460,w:60});chips(47.5,480,-450,34,['#7a6a78','#8a7a68','#4b3d52'],{v:560,w:90});for(const [i,s] of [52.2,53.2,54,54.8,55.6,56.4].entries())boom(620+[0,-90,110,-60,70,0][i],-452+[0,-190,90,-330,-260,0][i],t-s,[90,80,90,110,120,190][i],i);chips(56.3,620,-500,40,['#7a6a78','#8a7a68','#ffd23a'],{v:620,w:140,d:2});splash(57.4,560,2.2);splash(57.8,430,1.6);splash(58.1,640,1.8)
  // steel bridge snaps back on the hook
  if(t>21&&t<21.5){sparkle(745,-330,t-21,16,'#fff0c0',3);shock(745,-330,t-21,260,'#ffe0a0')}
  // water, soup, sound and rockets, all at once
  if(t>22.6&&t<28.6){const k=E(22.6,23.2,t);jet(1090,-3*RH-64,x-10,-872+16*sin(t*2),150,k,1.1);soundWaves(206,-5*RH-7,[23.2,24.2,25.2],1050,-10);if(t>23.6)jetSoup(206,-3*RH-70,x-110,-420,430,E(23.6,24.4,t))}
  if(t>41&&t<44)soundWaves(206,-5*RH-7,[41.6,42.6],260,0);if(t>13.4&&t<16)soundWaves(206,-5*RH-7,[13.6,14.6],1050,40)
  for(let i=0;i<9;i++){const s=23+i*.62,g=t-s;if(g>0&&g<2)if(g<.5){const u=g/.5;dot(mix(-60,1350+((i*137)%360),u),mix(-816,-700-((i*89)%330),u)-200*4*u*(1-u),7,BULB[i%5],K,2)}else fireworks(1350+((i*137)%360),-700-((i*89)%330),g-.5,BULB[i%5],120)}
  // the hammer
  if(t<56.6){const h=hamP(t);ropeTo(...HP0,h[0]-114*sin(-h[2])*-1*0+0,h[1]-0,0,6);push(h[0],h[1],-h[2]);hammerBridge(0,0,0,1);pop()}else hammerBridge(HP0[0],HP0[1]+184,.04*sin(t*2),1),ropeTo(...HP0,HP0[0],HP0[1]+74,0,6)
  for(const s of HIT)if(t>s&&t<s+.7){shock(490,-440,t-s,420,'#ffe0a0');sparkle(490,-440,t-s,26,'#fff0c0',4)}
  flareUp(33.4,20,hutY()-60,hutY()-420,'#ffc04a')
  // the jump
  if(t>=48.7&&t<55.6){const p=t<49.1?(u=>[mix(118,184,u),mix(hutY()-8,-640,u)-80*4*u*(1-u),0])((t-48.7)/.4):jumpV(t),thr=51.55;if(t>50.6&&t<56.4){const k=kiteP(t);kite(k[0],k[1]-46,'in',['#ff9a2e','#2fa860'],t<52.4?-.2:.12)}ball('vn',p[0],p[1],21,1,{mood:t>52.4?3:2,gear:'cone',tilt:p[2]});if(t<thr){push(p[0]+20,p[1]-34);lantern(0,0,1.1,1);lite(0,0,90,'#ffb03a',.9);pop()}else if(t<52.1){const u=(t-thr)/.55,h=heartP(),a=jumpV(thr),X=mix(a[0]+20,h[0],u),Y=mix(a[1]-30,h[1],u)-40*4*u*(1-u);push(X,Y,u*9);lantern(0,0,1.1,1);pop();lite(X,Y,140,'#ffb03a',1);for(let i=1;i<8;i++){const e=max(0,u-i*.06);dot(mix(a[0]+20,h[0],e),mix(a[1]-30,h[1],e)-40*4*e*(1-e),6-i*.7,'#ffd77a')}}}
  if(t>61.6&&t<65.6){const q=1-E(61.6,64,t),o=E(64.4,65.6,t),X=70*q+500*o,Y=hutY()-215-620*q-500*o;balloon(X,Y-6,.9,['#e8323c','#ffffff',gold],{crew:['jp','de']});if(t<64.3)for(const d of [-1,1])ropeTo(X+d*30,Y,70*q+d*60,hutY()-150-620*q,0,4);if(t>64&&t<64.6)for(let i=0;i<9;i++)puff((i-4)*40,hutY()-110,50,i,.6*(1-(t-64)/.6))}
  // stolen lights fly home
  if(t>57.4&&t<66)for(let i=0;i<26;i++){const s=57.6+i*.12,g=(t-s)/3.6;if(g<0||g>1)continue;const a=-PI*(.12+.76*rand(i*3)),r=1500*g*g,X=600+cos(a)*r+60*sin(g*9+i),Y=300-300*g+sin(a)*r;lite(X,Y,44,'#ffb03a',.8*(1-g));dot(X,Y,9*(1-g*.6),'#ffd24a','#a8641a',2)}
 },
 sfx:[[3.4,'thud'],[4.7,'thud'],[6,'thud'],[7.3,'thud'],[8.6,'thud'],[9.6,'roar'],[13.6,'sonic'],[14.6,'sonic'],[16.4,'grind'],[17,'roar2'],[21,'mega'],[22.8,'fire'],[23.2,'sonic'],[24.2,'sonic'],[25.2,'sonic'],[23.4,'rocket'],[25,'rocket'],[26.6,'rocket'],[28,'charge'],[28.9,'poweroff'],[31,'thud'],[32.2,'thud'],[33.4,'rocket'],[34.6,'boom'],[36.5,'crash'],[37.4,'rocket'],[38.2,'rocket'],[39.5,'poweron'],[41.6,'sonic'],[42.6,'sonic'],[44.3,'whoosh'],[45,'mega'],[46.8,'whoosh'],[47.5,'mega'],[48,'roar'],[49.8,'whoosh'],[52.1,'boom'],[53.2,'boom'],[54,'boom'],[54.8,'boom'],[56.4,'mega'],[57.6,'splash'],[60,'win']]})
function kiteP(t){if(t<52.45){const u=E(50.6,52.45,t),j=jumpV(52.45);return[mix(-700,j[0],u),mix(-1250,j[1]-52,u)+90*sin(u*PI)]}const j=jumpV(min(55.6,t));return t<55.6?[j[0],j[1]-52]:[mix(20,-300,E(55.6,56.4,t)),mix(hutY()-82,-1300,E(55.6,56.6,t))]}
function jetSoup(x0,y0,x1,y1,h,k){for(let i=0;i<40;i++){const u=(i/40+T*1.1)%1;if(u>k)continue;const [X,Y]=hoseY(x0,y0,x1,y1,u,h);dot(X,Y,11+5*sin(i),i%3?'#ff8a2e':'#ffb45a','#b8421a',2);if(i%5===0)puff(X-8,Y-14,34,i,.3)}}
// ---------- Outro ----------
const O1=8.2,O2=12.4,O3=15.2,O4=18.2
function runs(parts,x,y,s,a,rise=0){if(a<=0)return;push(x,y+rise*(1-a));alpha(a);c.font=s+'px '+F1;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';const w=parts.map(([t])=>c.measureText(t).width);let k=-w.reduce((p,q)=>p+q,0)/2;for(const [i,[t,col]] of parts.entries()){c.lineWidth=s*.22;c.strokeStyle='#14223a';c.strokeText(t,k,3);c.fillStyle=col;c.fillText(t,k,0);k+=w[i]}pop()}
function subButton(x,y,k,t){push(x,y,0,k*(1+.018*sin(t*4)));const w=480,h=110;lite(0,0,330,'#ffb347',.45,150);box(-w/2,-h/2+9,w,h,'#5a0c26',K,6,h/2);box(-w/2,-h/2,w,h,vert(-h/2,h,'#ff4a55','#d5172c'),K,6,h/2);box(-w/2+30,-h/2+11,w-60,15,'#ffffff40',null,0,8);c.font='66px '+F1;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#7a0f22';c.strokeText('SUBSCRIBE',0,5);c.fillStyle='#fff';c.fillText('SUBSCRIBE',0,2);pop()}
function skyLantern(x,y,s,rot,on=1){push(x,y,rot,s);lite(0,-10,120,'#ffb03a',.75*on);blob([-30,22,-40,-26,-26,-62,26,-62,40,-26,30,22],grad(-40,-60,80,90,'#ffe9a8','#ffb040','#e8702a'),K,3.4,.35);for(const u of [-14,14])line(u,-60,u*.8,20,'#c9581e88',2.4);box(-24,18,48,8,'#a8562a',K,2.6,3);dot(0,14,7,'#fff6c4');pop()}
const OUTPOS=ALL.map((n,i)=>i<13?[-958+i*188,-2]:[-864+(i-13)*188,192])
LV.push({num:'25',tag:'ALL',title:'MORNING WATCH',L:15,dur:24,pal:'gold',nohud:1,nocard:1,wrap:0,ownLight:1,zoom:1,
 cam:[[0,170,-560,.66],[4.6,170,-470,.7],[24,170,-478,.685]],guns:[],hut:()=>({}),
 crew:Object.fromEntries(ALL.map((n,i)=>{const [x,y]=OUTPOS[i];return[n,[[-3,x,y,'wave',3],[2.4+(i*.37)%2,x,y,i<13?'cheer':'wave',3],[8.6+(i*.23)%1.5,x,y,'wave',3]]]})),
 bridge:(id)=>({sway:2}),look:(n,t)=>({r:60,mood:3}),beacons:()=>1,
 back(t){},walls(){},
 mid(t){ // a plank stage across the ravine, so everybody fits in one picture
  box(200,14,570,22,vert(14,22,'#e0b070','#8a5228'),K,4,4);for(let i=0;i<9;i++)line(230+i*62,16,230+i*62,34,'#5a331866',2.4);box(-1010,208,2360,26,vert(208,26,'#e0b070','#8a5228'),K,4.4,5);for(let i=0;i<38;i++)line(-980+i*62,210,-980+i*62,232,'#5a331866',2.4)
  for(let i=0;i<25;i++){const s=6.6+(i*7%25)*.17,q=t-s;if(q<0)continue;const [x,y]=OUTPOS[i],X=x+30*sin(q*.8+i)+q*5*(i%3-1),Y=y-150-q*(58+20*rand(i))-8*q*q*.3;if(Y>-1500)skyLantern(X,Y,.62,.08*sin(q*1.5+i))}},
 over(t){
  const a=sat((t-.6)/.35)*(1-E(O1-.5,O1-.1,t));if(a>0){push(960,122,-.012+.008*sin(t*1.4),1+.7*(1-sat((t-.6)/.35))**2);alpha(a);label('THE LIGHTS ARE BACK ON!',0,0,126,'#ffd24a',K,26,'center',F1);pop()}
  const b=E(2.4,2.9,t)*(1-E(O1-.5,O1-.1,t));if(b>0){push(960,226);alpha(b);label('25 COUNTRIES. THREE TOWERS. ONE VERY OLD LANTERN.',0,0,44,'#fff',K,11,'center',F1);pop()}
  // names of the crew, one row after the other
  const nm=E(1.2,1.8,t)*(1-E(O1-.4,O1,t));if(nm>0){push();alpha(nm);for(const [i,n] of ALL.entries()){const [x,y]=OUTPOS[i];label(NAME[n].toUpperCase().replace('UNITED STATES','USA').replace('UNITED KINGDOM','UK'),960+(x-cam.x)*cam.z,540+(y+(i<13?22:26)-cam.y)*cam.z,NAME[n].length>11?16.5:20,'#fff',K,5.5,'center',F1)}pop()}
  if(t<O1)return
  // thank-you board: the text stays high, both lower corners are free for end-screen videos
  // the board and the button step aside for the QR card; the lower left corner stays free for an end-screen video
  const as=E(O2-.1,O2+.5,t);push(mix(960,646,as),56,0,mix(1,.84,as));push(-960,-56)
  const g=E(O1,O1+.5,t),h=mix(236,330,E(O2-.1,O2+.4,t));push(960,56+h/2,0,.94+.06*g);push(-960,-56-h/2);alpha(g*.94);box(250,63,1420,h,'#0a061f66',null,0,30);box(250,56,1420,h,vert(56,h,'#23406ae0','#1a2848e8'),K,6,28);box(260,66,1400,h-20,null,'#ffd98a',2.6,20);pop();pop()
  const f1=1-E(O2-.4,O2-.05,t);runs([['Thank you for keeping ','#fff'],['watch with us.','#ffe08a']],960,132,82,E(O1+.2,O1+.6,t)*f1,18);runs([['It means more than you know.','#ffd9c0']],960,232,62,E(O1+1.1,O1+1.5,t)*f1,18)
  runs([["We're a small channel, and every subscriber",'#fff']],960,126,62,E(O2+.2,O2+.6,t),18);runs([['is ','#fff'],['one more light in our valley.','#ffe08a']],960,206,72,E(O2+.7,O2+1.1,t),18);runs([['Subscribe to ','#fff'],['Countries by Kai','#ffe08a'],[' and light yours?','#fff']],960,308,60,E(O3+.1,O3+.5,t),18)
  // the old lantern floats in, flares, and becomes the button
  if(t>O2-.6&&t<O3+.5){const e=E(O2-.6,O3-.4,t),X=mix(1500,960,e)+16*sin(t*2)*(1-e),Y=mix(1160,520,e);push();alpha(1-E(O3+.1,O3+.45,t));skyLantern(X,Y,1.5+.5*E(O3-.5,O3,t),.07*sin(t*2));pop()}
  if(t>O3){const q=t-O3,k=sat(q/.5),z=k>=1?1:1+2.4*(k-1)**3+1.4*(k-1)**2,al=1-sat(q/.9);if(al>0){lite(960,520,520*(.4+q),'#ffe08a',.85*al);for(let i=0;i<26;i++){const u=i*TAU/26,d=(160+320*rand(i+4))*(1-exp(-4.2*q));dot(960+cos(u)*d*1.3,520+sin(u)*d*.5+110*q*q,7*al,i%2?'#ffe58a':'#fff')}}subButton(960,mix(520,476,E(0,.5,q)),max(.05,z),t);if(t>O4){push();alpha(E(O4,O4+.4,t)*.86);box(610,560,700,80,'#1a2848',K,4,22);pop();runs([['See you at the next tower!','#fff']],960,600,52,E(O4,O4+.4,t),14)}}
  pop();pop();qrCard(1386,56,E(O2,O2+.45,t))},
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
const ldx=t=>TW[t].x+(t==='A'&&L<4?0:TW[t].ld)
const towerAt=x=>{for(const t of ['A','B','C'])if(abs(x-TW[t].x)<=TW[t].w/2+70)return t;return x>RAV0?'B':x<-380?'C':'A'}
const VR=235,VC=175
function route(a,b){ // legs of a walk: [from,to,seconds,kind]
 const seg=[],add=(p,q,k)=>{const d=k==='climb'?abs(realY(p[1])-realY(q[1]))/VC:k==='hop'?hypot(q[0]-p[0],realY(q[1])-realY(p[1]))/360:abs(p[0]-q[0])/VR;if(d>.01)seg.push([p,q,d,k])}
 const ya=realY(a[1]),yb=realY(b[1]),ta=towerAt(a[0]),tb=towerAt(b[0]),low=y=>y>-10
 if(abs(ya-yb)<10&&ta===tb||low(ya)&&low(yb)&&(ta==='B')===(tb==='B')){add(a,[b[0],a[1]],'run');return seg}
 const G=y=>y===HY||abs((y+7)/RH-round((y+7)/RH))<.04||low(y);if(!G(a[1])||!G(b[1])){add(a,b,'hop');return seg}
 if(ta===tb){const l=ldx(ta);add(a,[l,a[1]],'run');add([l,a[1]],[l,b[1]],'climb');add([l,b[1]],b,'run');return seg}
 const y2=low(ya)&&low(yb)?0:-2*RH-7,la=ldx(ta),lb=ldx(tb);add(a,[la,a[1]],'run');add([la,a[1]],[la,y2],'climb');add([la,y2],[lb,y2],'run');add([lb,y2],[lb,b[1]],'climb');add([lb,b[1]],b,'run');return seg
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
 if(k==='run'&&abs(y+2*RH+7)<3||k==='act'&&abs(y+2*RH+7)<3)for(const b of BR)if(L>=b.from&&L<=b.to&&x>min(b.x0,b.x1)&&x<max(b.x0,b.x1))y=bridgeY(b,x)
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
const STYLE={rifle:'shot',mg:'shot',gb:'boom',us:'boom',tr:'burn',za:'sonic',ar:'knock',ph:'knock',ca:'shot',rang:'shot',fw:'boom',tesla:'zap',drone:'shot'},FLY={rifle:.12,mg:.1,gb:.16,us:.5,tr:.25,za:.3,ar:.22,ph:.2,ca:.3,rang:.45,fw:.6,tesla:.06,drone:.1}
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
   mine.push({k,d,v,vc,t0:t,seg,end:s,j,far:q=>q,i:i*2+hi+lv.i*40,h:ZH[k]*(.93+.16*rand(i*13+hi)),lane:floor(rand(i*19+hi)*5),tk:1e9,how:'shot',hold:h.hold,dir:h.dir,f0:t-h.gap*4})
  }
  const G=(lv.guns||[]).filter(g=>g.k!=='idle'&&(g.d===d||g.both||h.any)&&(!g.only||g.only===hi)&&(!h.by||h.by.includes(g.k)));let k=0
  if(G.length&&h.rate)for(let t=h.kill??3;t<(h.killTo??lv.dur-.6);k++){
   const rt=keyed(h.rate,t,1);if(rt<.02){t+=.25;continue}t+=(.55+.9*rand(k*23+lv.i*5+hi))/rt
   const g0=G.filter(g=>(g.from??-9)<t-.6&&(g.to??1e9)>t);if(!g0.length)continue
   const lim=h.reach??620,al=mine.filter(z=>z.tk>t&&z.t0<t-.8).map(z=>[z.end-(t-z.t0),z]).filter(q=>q[0]*70<lim).sort((a,b)=>a[0]-b[0]);if(!al.length)continue
   const z=al[rand(k*29+hi)<.5?0:floor(rand(k*31+hi)*min(9,al.length))][1],a=posOn(z,t);let g=g0[k%g0.length];if(g0.length>1){const q=g0.map((g,j)=>[abs((typeof g.y==='string'?-lv.L*110:g.y)-a[1])+90*rand(k*7+j),g]).sort((a,b)=>a[0]-b[0]);g=q[k%min(2,q.length)][1]}
   z.tk=t;z.how=STYLE[g.k];shots.push({g,t,x:a[0],y:a[1]-z.h*.5,z:1})
   if(z.how==='boom')for(const [,q] of al.slice(0,10))if(q!==z&&hypot(posOn(q,t)[0]-a[0],posOn(q,t)[1]-a[1])<96&&q.tk>t){q.tk=t+.03;q.how='boom'}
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
  const o={lean:st===3?.07+.07*sin(T*8+z.i):0,shake:st===3?.7:0,climb,hang:st===4},D=e=>zed(z.k,z.i,z.h,climb&&!e.still?T*70+z.i*9:dist,{...e,climb:e.climb??climb})
  if(a<0){push(x,y,0,dir,1);if(!hi){dot(4,2,z.h*.33,'#0f0a2e55',null,0,z.h*.06);D(o)}else{if(st===4){const q=T*3.4+z.i,b=bridgeY(BR[0],x)+8-y;for(const d of [-1,1]){const u=d*7+13*sin(q+d*1.57),v=b-5*max(0,cos(q+d*1.57));line(d*7,-z.h*.66,u,v,K,12);line(d*7,-z.h*.66,u,v,'#7f9a58',7);dot(u,v,6,'#8aa862',K,2.4)}}D({...o,lean:0})}pop();continue}
  if(!hi){push(x,y,0,dir,1);if(a<1.5)fall(z.how,a,z.h,e=>zed(z.k,z.i,z.h,dist,e),abs(z.i)%50);pop()}
  else{ // knocked off the wall: a long way down
   const out=z.how==='knock'||z.how==='sonic'?230:z.how==='boom'?170:70,vy=z.how==='boom'?-240:-90,X=x+dir*out*a*(1-.2*a),g0=groundAt(X)+z.lane*4,Yy=y+vy*a+560*a*a,land=Yy>=g0,tl=(-vy+sqrt(vy*vy+2240*max(0,g0-y)))/1120,q=a-tl
   push(X,land?g0-12:Yy,land?1.5:min(a,tl)*(z.i%2?5.4:-4.6));alpha(land?1-E(.1,.5,q):1);c.translate(0,z.h*.4*(land?0:1));D({still:1,climb,tint:z.how==='burn'?['#2a1010',.6]:z.how==='soup'?['#ff8a3a',.55]:undefined});pop()
   if(z.how==='burn'&&!land)for(let i=0;i<3;i++)lite(X,Yy-i*22,34-8*i,'#ff8a2a',.7);if(z.how==='zap'&&a<.4)lightning(X-30,Yy-60,X+30,Yy+30,'#8fe4ff',.7,z.i,2)
   if(z.how==='soup'&&a<1)for(let i=0;i<3;i++)puff(X+8*i,Yy-30-20*i,24+20*a,i,.3*(1-a))
   if(land&&q<.7)for(let i=0;i<5;i++)puff(X+(i-2)*30*(1+q),g0-8-20*q,30+60*q,i,.5*(1-q/.7))}
  if(a>=0&&a<.35&&z.how==='shot')for(let i=0;i<6;i++){const b=i*1.05+z.i,q=1-exp(-8*a);dot(x+cos(b)*30*q,y-z.h*.55+sin(b)*26*q+80*a*a,3.4*(1-a/.35),i%2?'#8fd04a':'#5a8a2a')}
 }
}
function stream(x,y,u,v,kind){
 const l=hypot(u-x,v-y),a=atan2(v-y,u-x),n=ceil(l/20)
 if(kind==='tr'){for(let i=0;i<n*1.5;i++){const k=((i/(n*1.5)+T*1.9)%1),w=6+30*k,X=x+cos(a)*l*k-sin(a)*w*sin(T*7+i*2.4),Y=y+sin(a)*l*k+cos(a)*w*sin(T*7+i*2.4)-22*sin(k*PI),r=(5+7*k)*(1-.35*k);lite(X,Y,r*3.4,k<.5?'#ffd86a':'#ffb0d0',.55*(1-k*.5));if(i%3===0)poly([0,1,2,3,4,5,6,7,8,9].flatMap(j=>{const q=-PI/2+j*PI/5+T*3+i,z=j%2?r*.6:r*1.35;return[X+z*cos(q),Y+z*sin(q)]}),'#ffd24a',K,1.8),dot(X,Y,r*.5,'#fff8d0');else push(X,Y,T*5+i,1,.6),blob([-r,0,0,-r*.7,r,0,0,r*.7],['#ffe27a','#ff9a5a','#ffb0d0'][i%3],K,1.6),pop()}}
 else for(let i=0;i<n*1.6;i++){const k=((i/(n*1.6)+T*2.6)%1),X=mix(x,u,k),Y=mix(y,v,k)-sin(k*PI)*l*.1;dot(X,Y,5+6*k,'#bff0ff','#4a9fd0',1.4)}
}
function drawShots(){
 for(const s of S.shots){
  const q=T-s.t;if(q<-1.2||q>1.3)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||gunAt(s.g),u=1+q/f,an=atan2(s.y-my,s.x-mx)
  if(u>0&&u<1){
   if(k==='rifle'||k==='mg'||k==='drone'){const n=k==='mg'?3:2;for(let i=0;i<n;i++){const e=u-i*.22;if(e<0)continue;note(mix(mx,s.x,e),mix(my,s.y,e)+9*sin(e*7+i*2),k==='drone'?6:7.4,k==='mg'?['#ffe08a','#b0f06a','#ffb06a'][i]:k==='drone'?'#ffd24a':['#a8f07a','#7af0d0'][i],i)}}
   else if(k==='gb'){for(let i=0;i<4;i++){const e=u-i*.16;if(e<0)continue;push(mix(mx,s.x,e),mix(my,s.y,e),an);for(const [co,w] of [[K,11],[i%2?'#fff0b0':'#ffc23a',6.4]]){c.beginPath();c.arc(-26,0,26+34*e,-.95,.95);alpha(1-e*.35);paint(null,co,w)}pop()}}
   else if(k==='us'||k==='fw'){const Hh=k==='fw'?260:90,P=e=>[mix(mx,s.x,e),mix(my,s.y,e)-Hh*4*e*(1-e)],[X,Y]=P(u),[X2,Y2]=P(min(1,u+.03)),q9=[];for(let i=0;i<9;i++){const e=max(0,u-i*.03),[a,b]=P(e);q9.push(a,b+4*sin(i*1.3-T*12));if(i%2)lite(a,b,12,BULB[(i+floor(s.t*7))%5],.8)}curve(q9,K,7);curve(q9,BULB[floor(s.t*7)%5],3.8);push(X,Y,atan2(Y2-Y,X2-X));swallow(k==='fw'?1.2:1.05,floor(s.t*7),.4*sin(T*30));pop()}
   else if(k==='ar'||k==='ph'){push(mix(mx,s.x,u),mix(my,s.y,u)-34*sin(u*PI),an);dragonfly(1,T);pop()}
   else if(k==='rang'){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)-60*sin(u*PI);push(X,Y,.3*sin(T*9));push(0,0,0,1,.42+.1*sin(T*30));dot(0,0,25,radial(0,0,26,'#fff0b8','#e8bf68','#a87a34'),K,3.4);for(let i=0;i<6;i++){const q=T*24+i*PI/3;line(0,0,23*cos(q),23*sin(q),'#8a5a2488',2.4)}dot(0,0,7,'#d9322e',K,2.4);pop();pop()}
   else if(k==='za'){for(let i=0;i<4;i++){const e=u-i*.13;if(e<0)continue;push(mix(mx,s.x,e),mix(my,s.y,e),an);c.beginPath();c.arc(-20,0,20+38*e,-.9,.9);alpha(1-e*.6);paint(null,'#8fe8ff',7);pop()}}
  }
  if((k==='tr'||k==='ca')&&q>-f&&q<.5)stream(mx,my,s.x,s.y,k)
  if(k==='tesla'&&q>-.05&&q<.42){for(let i=0;i<3;i++){const p=[];for(let j=0;j<=8;j++){const e=j/8;p.push(mix(mx,s.x,e),mix(my,s.y,e)+sin(e*PI)*(30*(i-1)+16*sin(e*9-T*18+i*2)))}push();alpha(1-E(.2,.42,q));curve(p,['#8ff0e0','#ffd97a','#ff9ad0'][i],5);pop()}lite(s.x,s.y,90,'#8ff0d0',.8)}
  if((k==='rifle'||k==='mg'||k==='drone')&&u>-.2&&u<.5)lite(mx,my,34,'#e8ffa0',.8)
  if((k==='gb'||k==='us'||k==='fw')&&q>=0){boom(s.x,s.y+10,q,s.boss?50:k==='gb'?46:62,floor(s.t*13));if(k==='fw'&&q<1)for(let i=0;i<18;i++){const a=i*TAU/18,z=130*(1-exp(-4*q));lite(s.x+cos(a)*z,s.y+sin(a)*z+60*q*q,14,BULB[(i+floor(s.t*7))%5],1-q)}}
  else if(q>=0&&q<.4&&s.boss){sparkle(s.x,s.y,q,8,'#ffe0a0',1.2);puff(s.x,s.y,30+60*q,1,.5*(1-q/.4))}
 }
 for(const [t,dur,x,y] of S.lv.pours||[]){const q=T-t;if(q<0||q>dur+.9)continue;const g=groundAt(x);for(let i=0;i<46;i++){const e=((i/46)+T*1.7)%1,Y=y+(g-y)*e*e,born=t+ (dur)*0,h=(T-t)-e*.75;if(h<0||h>dur)continue;const X=x+7*sin(i*3+T*6)*(1+2*e);dot(X,Y,9+5*sin(i),i%3?'#ff8a2e':'#ffb45a','#b8421a',1.6);if(i%5===0)puff(X+14,Y-10,26+30*e,i,.35)}}
 for(const [t,x,y,g] of S.lv.drops||[]){const q=T-t,g0=g??groundAt(x);if(q<0||q>2.3)continue;const Y=y+560*q*q,tl=sqrt(max(0,g0-18-y)/560);if(q<tl){push(x+3*sin(q*30),Y,q*9);barrel(0,16,1.15);pop()}else{const a=q-tl;if(a<.9)for(let i=0;i<12;i++){const b=-PI*(.08+.84*rand(i+t)),v=170+240*rand(i*3);push(x+cos(b)*v*a,g0-14+sin(b)*v*a+430*a*a,a*12+i);alpha(1-E(.5,.9,a));box(-14,-4,28,7,i%2?'#a8672f':'#d99a55',K,1.8);pop()}}}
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
 label('TOWER',1534,101,23,'#ffe08a',K,4,'left',F1);const m=lv.metres?.(T)??metres(),p=m/62;box(1622,92,160,18,'#0f1a30',K,2.6,6);box(1624,94,156*sat(p),14,hor(1624,156,'#ffcf3a','#ff7a2a'),null,0,5);for(let i=1;i<6;i++)line(1622+i*27,93,1622+i*27,100,'#fff8',2);label(m+' M',1874,101,27,'#fff',K,5,'right',F1);pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#6a2430','#38101e']);label(b.name,1004,48,27,'#ffd9b0',K,6,'center',F1);box(640,66,728,17,'#0a0c2a',K,3,8);if(h>.005)box(642,68,724*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function shutters(k){ // a bamboo blind rolls down and up: k=1 closed, 0 open
 if(k<=.001)return;const pic=layer('shut',1920,560,()=>{for(let i=0;i<20;i++){const y=i*28;cane(-10,y+14,1930,y+14,14.4,i%5===2?JADE:BAM,{seg:170+50*rand(i),ink:3})}for(const x of [250,960,1670]){for(const u of [-9,9])line(x+u,-6,x+u,566,K,8);for(const u of [-9,9])line(x+u,-6,x+u,566,'#d9322e',4.4);for(let i=0;i<10;i++)poly([x-20,i*56+28,x,i*56+14,x+20,i*56+28,x,i*56+42],'#d9322e',K,3)}},1)
 const y=mix(-575,-15,k);c.drawImage(pic,0,y);c.drawImage(pic,0,1080-560-y);if(k>.02)for(const [v,d] of [[y+556,1],[1080-560-y-6,-1]]){cane(-10,v,1930,v,15,['#ffb36a','#d9322e','#7a1620'],{seg:240,ink:4});for(let i=0;i<13;i++){const x=70+i*150;line(x,v+d*14,x,v+d*30,K,7);line(x,v+d*14,x,v+d*30,'#ffd24a',4)}}
}
function levelCard(lv){
 if(T<.55&&lv.i>0)shutters(1-E(.12,.55,T));if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#0c2420dd');for(const v of [362,720])cane(-10,v,1930,v,11,BAM,{seg:120,ink:3.4});pop()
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
 if(lv.qr){const [t0,t1]=lv.qr;if(T>t0&&T<t1)qrCard(1386,150,E(t0,t0+.4,T)*(1-E(t1-.35,t1,T)))}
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
  else if(g.k==='rang'){ball(g.n,x,y,R0,g.d,{mood,tilt:last<.25?.3*g.d:-.1*g.d});push(x+g.d*22,y-46+3*sin(T*3),.12*sin(T*2),1,.5);dot(0,0,21,radial(0,0,22,'#fff0b8','#e8bf68','#a87a34'),K,3.2);dot(0,0,6,'#d9322e',K,2.2);pop();g.mz=[x+g.d*24,y-46]}
  else if(g.k==='tesla'){tesla(x,y,g.s??1,power(x,y)>.2?1:0);g.mz=[x,y-135*(g.s??1)];if(g.n)ball(g.n,x-g.d*52,y,20,g.d,{mood})}
  else if(g.k==='drone'){const u=T*.7+(g.sd??0),X=x+(g.rx??260)*cos(u),Y=y+(g.ry??60)*sin(u*1.7);falcon(X,Y,.1*cos(u),-sin(u)*(g.rx??260)>0?1:-1);g.mz=[X,Y+16]}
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
 LANTERNS=()=>lv.lan?.(t)??0;const blend=lv.pal2?.(t);sky(p,lv.skyO?.(t)||{});if(!SILO)lv.far?.(t)
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.0015*sin(t*.8),cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){ground(p);silh(lv,t,p);foreGrass(p,-2510,3712);pop();return}
 lv.behind?.(t);ground(p);lv.back?.(t);drawBridges(lv,t,0)
 structure({hut:lv.hut?.(t)});structureFront({hut:lv.hut?.(t)});innerLadders();outside(lv,t);deliveries(lv);lv.mid?.(t)
 drawGuns(lv)
 for(const n of S.crew){const p=where(n);if(lv.hide?.(n,t)||(lv.guns||[]).some(g=>g.n===n&&t>=(g.from??-9)&&t<=(g.to??1e9)))continue;drawBall(n,p,lv.look?.(n,t)||{})}
 lv.walls?.(t);drawHorde(false);drawHorde(true);drawShots();lv.front?.(t);foreGrass(p,-2510,3712)
 pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 weather(lv.air?.(t)||{});lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((q<.07||q>.13?1-q*2:.2)*.75);box(0,0,1920,1080,'#e8f4ff');pop()}})
 lv.over?.(t);if(bare)return
 hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv)
 if(lv.wrap!==0&&t>lv.dur-.34)shutters(E(lv.dur-.34,lv.dur-.02,t))
}
function drawBridges(lv,t){for(const b of BR)if(L>=b.from&&L<=b.to){const o=lv.bridge?.(b.id,t)??{};if(o===0||o.gone)continue;bridge(b,o)}}
function outside(lv,t){ // fittings that stay once they are built
 const has=(l,k)=>L>l||L===l&&(lv.parts?.[k]===undefined||t>=lv.parts[k]),grow=(l,k)=>L>l?1:L===l&&lv.parts?.[k]!==undefined?E(lv.parts[k],lv.parts[k]+.6,t):L===l?1:0
 if(has(2,'collar')&&L<3){pushTower('A');collar(-RH+16,258,grow(2,'collar'));pop()}else if(L>=3){pushTower('A');collar(-RH-4,300,L===3&&t<(lv.build?.armory??0)+.9?0:1);pop()}
 if(L>=5){pushTower('A');gallery(2,{k:grow(5,'gal')});if(L>=7){gallery(4,{D:440,k:grow(7,'gal4')});dish(212,-4*RH-34,.8,.3*sin(T*.4));antenna(-150,-5*RH+(L<11?0:-RH),90)}if(L>=6&&(L>6||S1(find('kitchen'))>=1))chimney(172,-3*RH-6,96);pop()}
 if(L>=9&&has(9,'winch')){pushTower('A');crane(150,-3*RH-4,1,{l:L>=14?200:120});ledge(206,-3*RH-7,1);pop()}
 if(L>=10&&has(10,'shaft')){pushTower('A');const h=4*RH*grow(10,'shaft');liftShaft(h,.5-.5*cos(liftA*.012+t*.55),lv.liftCrew?.(t));pop()}
 if(L>=8){pushTower('A');const y=hutY()-7;for(const d of [-1,1]){ledge(d*206,y,d,'#8a93a8');if(!lv.ownLight)searchlight(d*206,y,d>0?.35+.12*sin(t*.4):PI-.35+.12*sin(t*.5),({night:1,rain:1,violet:1,red:1,abyss:1,storm:1})[pal]?.3:0,900,.85)}
  if(L>12||L===12&&t>21.4){ledge(206,-5*RH-7,1);hornAt(206,-5*RH-7,lv.horn||[],L===12?E(21.4,21.8,t):1)}pop()}
 const nf=typeof lv.noflags==='function'?lv.noflags(t):lv.noflags
 if(L>=5&&(L<9||L>=13)&&!nf){const F0=crewFlags();const tb=topOf('B'),y=hutY()-150;if(tb>0)flagLine(20,y,TW.B.x,-tb*RH-160,60,F0.slice(0,L>=13?13:25),30)}
 if(L>=10&&!nf){const F0=crewFlags(),tc=topOf('C');if(tc>0)flagLine(TW.C.x-110,-tc*RH-78,-20,hutY()-150,50,L>=13?F0.slice(13):F0,30)}
}
let DK=null
function darkness(d,L0){
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(4,6,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
let ctxMain=null
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1)
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;L=lv.L;k+=lv.nohud||lv.hook?0:simulate(lv).kills.length})}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
// A dying zombie changes its tint on every frame, so each frame made a new picture and all of them were kept: thousands in one film.
// Now only the 40 last used stay; the others are given back at once.
const TINTED=new Map()
function tinted(n,col,a){const k=n+col+a;let v=TINTED.get(k);if(v)TINTED.delete(k);else v=tex(I[n].width,I[n].height,x=>{x.drawImage(I[n],0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,I[n].width,I[n].height)});TINTED.set(k,v);return v}
const tidyTints=()=>{for(const [k,v] of TINTED){if(TINTED.size<=40)break;v.width=v.height=0;TINTED.delete(k)}}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();tidyTints();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i];if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'watchtower',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,s.g.k,s.x,s.boss?1:0]),kills:S.Z.filter(z=>z.tk<lv.dur).map(z=>[z.tk,z.how,z.x0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],pours:lv.pours||[],drops:lv.drops||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}

}
