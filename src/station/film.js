window.makeStationFilm=async(O={})=>{
const BASE=O.base??'station/',KS=O.scale??1;
const createCanvas=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;if(O.cpu){const g=el.getContext.bind(el);el.getContext=(k,o)=>g(k,{...o,willReadFrequently:true})}return el}
const {cos,sin,PI,sqrt,hypot,atan2,abs,min,max,floor,round,exp,pow}=Math,TAU=PI*2
const rand=i=>{let x=Math.imul((i*12371)|0,1597334677);x=Math.imul(x^(x>>>16),2246822519);return ((x^(x>>>13))>>>0)/4294967296}
const sat=x=>max(0,min(x,1)),ramp=(x,a,b)=>sat((x-a)/(b-a)),smooth=x=>x*x*(3-2*x),E=(a,b,t=T)=>smooth(ramp(t,a,b)),mix=(a,b,f)=>a+(b-a)*f
const vert=(y,h,...co)=>grad(0,y,0,h,...co),hor=(x,w,...co)=>grad(x,0,w,0,...co)
const K='#1b1433',gold='#ffbd27',white='#ffffff',teal='#6ff0ff',hot='#ff4038',ice='#d7eeff',I={},flags={};let c=null,T=0,F=0,SILO=null,SILOZ=0,DIM=0;const clamp=(a,l,h)=>min(h,max(l,a)),move=(a,b)=>E(a,b,T),pulse=(a,b,x,d)=>move(a,b)-move(x,d);
const SOFT={},STREAK={},BEAM={},FLAME={};const hex=col=>col.slice(0,7);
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
function adding(fn){if(DIM)return;const o=c.globalCompositeOperation,g=c.globalAlpha;c.globalCompositeOperation='lighter';fn();c.globalCompositeOperation=o;c.globalAlpha=g}
function glow(x,y,r,col='#ffc65a',a=1,h=r){if(DIM||a<=.004||r<=0||h<=0)return;const g=c.globalAlpha;c.globalAlpha=g*sat(a);c.drawImage(soft(col),x-r,y-h,r*2,h*2);c.globalAlpha=g}
function lite(x,y,r,col,a=1,h=r){if(a>.01)adding(()=>glow(x,y,r,col,a,h))}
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
function shock(x,y,q,size,col=teal){
 if(q<0||q>.62)return
 const R=8+size*(1-exp(-5*q)),k=(1-q/.62)**1.6
 adding(()=>{push(x,y);alpha(.36*k);c.drawImage(halo,-R,-R,2*R,2*R);pop()});lite(x,y,R*.9,col,.34*k)
}
function bend(img,w,h,fx,n=9){
 const H=img.height/n,d=h/n
 for(let j=0;j<n;j++){const e=j<n-1?1:0,y=-h+j*d,b=fx(1-j/n),k=(fx(1-(j+1)/n)-b)/d;c.save();c.transform(1,0,k,1,b-y*k,0);c.drawImage(img,0,j*H,img.width,H+e,-w/2,y,w,d+e*.9);c.restore()}
}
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
const RAW='cl0 cl1 br0 br1 cr0 cr1'.split(' ');for(let a=0;a<3;a++)for(let b=0;b<6;b++)RAW.push('z'+a+b)
await Promise.all(RAW.map(async n=>{I[n]=await load('a/'+n+'.webp')}))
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
// ===================== High orbit: no ground anywhere, only the Earth turning far below =====================
const W=1920,H=1080,{ceil}=Math
let L=1,cam={x:0,y:0,z:1},pal='dawn',EUP=0 // EUP: how far the Earth has come up (a fall towards it)
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
const lit=(co,k)=>{const n=parseInt(co.slice(1,7),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
// Stored still pictures: only the ones in use are kept. Past 120 MB the picture not drawn for the longest time is given back.
const LAYER={},USED={};let DRAWN=0,HELD=0;const HOLDMAX=120*1048576
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=HOLDMAX)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=HOLDMAX||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// s sky · n nebula · o ocean light>dark · g land · k cloud · r air rim · sun [x,y,r,colour] · night: city lights
const VAL={
 dawn:{s:['#120c3c','#3a1f74','#a8487e'],n:['#ff8a6a','#7a4aff'],o:['#3f8fe0','#2458b0','#142c74'],g:['#5fae7a','#3a7a6a'],k:'#ffe3d6',r:'#ffb08a',sun:[1560,250,62,'#fff0c8']},
 day:{s:['#0a1a52','#1b4a9a','#3f8fd0'],n:['#5ad0ff','#7a7aff'],o:['#4ab8f4','#2a7fd8','#1a4aa0'],g:['#7fce6a','#4a9a5a'],k:'#ffffff',r:'#a8ecff',sun:[330,200,58,'#fffbe0']},
 dusk:{s:['#1c0f3a','#6a2a6a','#ff7a4a'],n:['#ffb04a','#ff4a8a'],o:['#7a6ad0','#4a3a98','#241c5a'],g:['#a87a6a','#6a4a62'],k:'#ffc89a',r:'#ff9a4a',sun:[1480,430,84,'#ffe6a0']},
 teal:{s:['#04243a','#0c5a6a','#2fa89a'],n:['#4affd0','#2a8aff'],o:['#3fd0c8','#1f8a9a','#0f4a62'],g:['#c8c86a','#8a8a4a'],k:'#f0fff4',r:'#8affe0',sun:[420,240,56,'#f8ffd8']},
 night:{s:['#040618','#0a1236','#1a2a62'],n:['#3a5aff','#8a3aff'],o:['#1a2f6a','#0f1c48','#080e2a'],g:['#22345a','#182548'],k:'#4a62a0',r:'#5a8aff',city:1},
 gold:{s:['#2a1640','#a04a4a','#ffb45a'],n:['#ffe07a','#ff7a5a'],o:['#5ab0d8','#3a78b0','#24487e'],g:['#d8b45a','#9a7a44'],k:'#fff0d0',r:'#ffe08a',sun:[1240,240,62,'#fffbe0']},
 royal:{s:['#140a4a','#3a2ab0','#7a6aff'],n:['#ff7ae0','#4ad0ff'],o:['#4aa0ff','#2a62e0','#1a34a0'],g:['#6ad09a','#3a8a7a'],k:'#f4f0ff',r:'#c0b0ff',sun:[1600,220,54,'#fff4ff']},
 frost:{s:['#062038','#145a86','#7ac8e8'],n:['#8affff','#aab8ff'],o:['#8ad8f4','#4a98cc','#2a5a94'],g:['#dff4ff','#a0c8e0'],k:'#ffffff',r:'#dffaff',sun:[380,180,50,'#ffffff'],aur:1},
 burn:{s:['#260a14','#8a2a1c','#ff8a3a'],n:['#ffc04a','#ff4a2a'],o:['#d87a5a','#9a4444','#5a2440'],g:['#e0a05a','#a0643a'],k:'#ffd8a8',r:'#ffb04a',sun:[1500,300,50,'#fff0c0']},
 flare:{s:['#2a0630','#8a1a6a','#ff5a7a'],n:['#ffd04a','#ff4ad0'],o:['#8a5ac8','#5a3490','#30205a'],g:['#c06a8a','#7a4468'],k:'#ffc0e0',r:'#ff8ad0',sun:[1560,300,96,'#fff0a0'],aur:1},
 violet:{s:['#0c0622','#24104a','#4a2a8a'],n:['#8a4aff','#ff4ab0'],o:['#3a3a98','#24246a','#141440'],g:['#4a4a8a','#30306a'],k:'#8a80d0',r:'#a080ff',city:1},
 toxic:{s:['#0a1a1c','#1a4a3a','#7ab04a'],n:['#c0ff4a','#4affb0'],o:['#4aa88a','#2a6e66','#184444'],g:['#a8b84a','#6a7a3a'],k:'#eaffc8',r:'#c8ff7a',sun:[360,260,48,'#f4ffc0']},
 wreck:{s:['#14060e','#4a141e','#b03a2a'],n:['#ff7a3a','#c02a4a'],o:['#6a4a78','#44305a','#241a3a'],g:['#8a5a52','#5a3a40'],k:'#d8a898',r:'#ff6a4a',sun:[1580,260,46,'#ffd0a0']},
 deep:{s:['#02030c','#060a1c','#0e1636'],n:['#1a2a6a','#2a1a5a'],o:['#12204a','#0a1430','#050a1c'],g:['#16264a','#101c38'],k:'#24345e',r:'#3a5ab0',city:1},
 eclipse:{s:['#090310','#24081e','#7a1a2e'],n:['#ff4a3a','#8a1a6a'],o:['#4a2a4a','#2c1a34','#160c1e'],g:['#5a3040','#3a2030'],k:'#8a5a62',r:'#ff7a4a',ecl:[960,300,150]},
 clear:{s:['#1a3aa0','#4a94e4','#bfeaff'],n:['#ffffff','#ffd0f0'],o:['#5ac8ff','#2f90e8','#1f58b8'],g:['#8ada6a','#54aa58'],k:'#ffffff',r:'#e0faff',sun:[1500,190,70,'#fffbe0']}}
const ER=1240
function skyPic(p){const S=VAL[p];return layer('sky'+p,480,270,()=>{box(0,0,480,270,vert(0,215,...S.s));for(let i=0;i<34;i++){const u=rand(i*3+7),x=480*u,y=150-150*u+(rand(i*7)-.5)*70,r=34+52*rand(i*5);glow(x,y,r,S.n[i%2],.13,r*.62)}for(let i=0;i<12;i++)glow(70+rand(i*9)*340,40+rand(i*4)*120,24+30*rand(i),S.n[1],.12)})}
const starPic=k=>layer('stars'+k,1920,1080,()=>{const n=[300,90][k];for(let i=0;i<n;i++){const x=rand(i*3+k*999)*1920,y=rand(i*7+k*555)*1080,r=(k?1.5:.6)+1.4*rand(i*11)**3;dot(x,y,r,['#ffffff','#ffffff','#ffe6b0','#bfe6ff'][i%4]);if(r>2.1){glow(x,y,r*7,'#cfe6ff',.6);line(x-r*4,y,x+r*4,y,'#ffffffaa',1);line(x,y-r*4,x,y+r*4,'#ffffffaa',1)}}})
// the face of the Earth, painted once per light and turned about its middle; clouds are a second sheet that slides over it
const earthPic=p=>{const S=VAL[p],R=ER;return layer('earth'+p,2*R,2*R,()=>{
 const g=c.createRadialGradient(R,R,R*.55,R,R,R);g.addColorStop(0,S.o[2]);g.addColorStop(.55,S.o[2]);g.addColorStop(.82,S.o[1]);g.addColorStop(1,S.o[0]);dot(R,R,R-1,g);c.save();c.beginPath();c.arc(R,R,R-1,0,TAU);c.clip()
 for(let i=0;i<11;i++){const a=i*TAU/11+.3*rand(i),r0=R*(.72+.2*rand(i*3)),n=16,P=[],m=[];const w=.13+.13*rand(i*5),h=R*(.07+.1*rand(i*7));for(let j=0;j<n;j++){const q=j*TAU/n,z=.62+.62*rand(i*31+j*3),aa=a+w*cos(q)*z,rr=r0+h*sin(q)*z;P.push(R+rr*cos(aa),R+rr*sin(aa));m.push(R+(rr*.985)*cos(aa),R+(rr*.985)*sin(aa))}blob(P,lit(S.o[0],.25),null,0,.6);blob(m,S.g[0],null,0,.6)
  for(let j=0;j<5;j++){const aa=a+w*(rand(i*9+j)-.5)*.9,rr=r0+h*(rand(i*13+j)-.5)*.9;blob([0,1,2,3,4,5,6].flatMap(q=>{const z=26+26*rand(i+j*7+q);return[R+rr*cos(aa)+z*cos(q*.9)*1.5,R+rr*sin(aa)+z*sin(q*.9)*.8]}),S.g[1],null,0,.6)}
  if(S.city)for(let j=0;j<60;j++){const aa=a+w*(rand(i*9+j*3)-.5)*1.5,rr=r0+h*(rand(i*13+j*5)-.5)*1.5,x=R+rr*cos(aa),y=R+rr*sin(aa);dot(x,y,1.5+2.4*rand(j),j%3?'#ffd98a':'#fff4d0');if(j%4===0)glow(x,y,20,'#ffb84a',.6)}}
 c.restore()},.72)}
const cloudPic=p=>{const S=VAL[p],R=ER;return layer('cloud'+p,2*R,2*R,()=>{c.save();c.beginPath();c.arc(R,R,R-1,0,TAU);c.clip();const sh=lit(S.o[2],-.1)
 const puffs=(a,r,l,w,n,sd)=>{const Q=[];for(let j=0;j<n;j++){const q=n>1?j/(n-1)*2-1:0,aa=a+l*q,rr=r+w*(rand(sd+j*3)-.5)*.7,z=w*(1-q*q*.8)*(.6+.55*rand(sd+j*7));Q.push([R+rr*cos(aa),R+rr*sin(aa),z,aa])}
  for(const [dx,co,al,k] of [[-9,sh,.35,1.04],[0,S.k,.96,1]]){c.globalAlpha=al;for(const [x,y,z,b] of Q){push(x+dx*cos(b),y+dx*sin(b),b+PI/2);dot(0,0,z*1.7*k,co,null,0,z*.62*k);pop()}}c.globalAlpha=.5;for(const [x,y,z,b] of Q){push(x-z*.24*cos(b),y-z*.24*sin(b),b+PI/2);dot(0,0,z*1.2,lit(S.k,-.14),null,0,z*.24);pop()}c.globalAlpha=1}
 for(let i=0;i<60;i++){const a=i*TAU/60+.08*rand(i*3),r=R*(.68+.31*rand(i*7));puffs(a,r,.035+.075*rand(i*5),15+22*rand(i*11),6+floor(6*rand(i)),i*41);if(i%3===0)puffs(a+.03,r-34,.03+.04*rand(i),10,5,i*17)}
 for(let i=0;i<3;i++){const a=i*TAU/3+.7,r=R*.84,x=R+r*cos(a),y=R+r*sin(a);push(x,y,a+PI/2,1,.6);for(const [w,co,al] of [[26,sh,.3],[17,S.k,.95]])for(let k=0;k<3;k++){c.globalAlpha=al;c.beginPath();for(let q=0;q<30;q++){const z=q*.13,d=8+z*22;c.lineTo(d*cos(z+k*TAU/3),d*sin(z+k*TAU/3))}c.strokeStyle=co;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}c.globalAlpha=1;dot(0,0,9,sh);pop()}c.restore()},.72)}
const LIMB=()=>[960-cam.x*.05,1080+795-EUP-cam.y*.06,ER*(.97+.03*cam.z)]
function sky(p,o={}){
 pal=p;const S=VAL[p],t=T+(S0T??0);c.drawImage(skyPic(p),0,0,W,H)
 for(const k of [0,1]){const v=[2.2,5][k],x=((-cam.x*[.03,.07][k]-t*v)%1920+1920)%1920,y=-cam.y*[.02,.05][k]%1080;push();alpha((S.city||S.ecl?1:.62)*(o.stars??1));for(const u of [x-1920,x])for(const w of y>0?[y-1080,y]:[y,y+1080])c.drawImage(starPic(k),u,w);pop()}
 if(S.aur)adding(()=>{for(let j=0;j<3;j++)for(let i=0;i<14;i++){const x=i*150-60+40*sin(t*.3+j),y=250+j*70+50*sin(i*.7+t*.5+j*2);glow(x,y,120,j%2?S.n[0]:S.n[1],.16,190)}})
 if(S.sun){const [x,y,r,co]=S.sun,X=x-cam.x*.03,Y=y-cam.y*.03;lite(X,Y,r*7,co,.62);lite(X,Y,r*3,co,.9);for(let i=0;i<10;i++){const a=i*TAU/10+t*.03,l=r*(2+.5*sin(t*1.7+i*2));adding(()=>{c.globalAlpha=.22;poly([X+cos(a-.09)*r,Y+sin(a-.09)*r,X+cos(a)*l,Y+sin(a)*l,X+cos(a+.09)*r,Y+sin(a+.09)*r],co)})}dot(X,Y,r,'#ffffff')}
 if(S.ecl){const [x,y,r]=S.ecl,X=x-cam.x*.03,Y=y-cam.y*.03;lite(X,Y,r*4,'#ff5a2a',.8);for(let i=0;i<18;i++){const a=i*TAU/18+t*.02,l=r*(1.5+.5*rand(i)+.12*sin(t*2+i));adding(()=>{c.globalAlpha=.3;poly([X+cos(a-.1)*r,Y+sin(a-.1)*r,X+cos(a)*l,Y+sin(a)*l,X+cos(a+.1)*r,Y+sin(a+.1)*r],'#ffb06a')})}dot(X,Y,r*1.05,'#ffd0a0');dot(X,Y,r,'#0a0410')}
 // one shooting star now and then
 {const q=(t%7.3)/.8;if(q<1&&!o.quiet){const x=300+1300*rand(floor(t/7.3)*3),y=60+240*rand(floor(t/7.3)*7);const u=E(0,1,q);push();alpha(sin(q*PI));line(x+u*330-150*sin(q*PI),y+u*90-41*sin(q*PI),x+u*330,y+u*90,'#ffffff',3);pop()}}
 const [X,Y,R]=LIMB(),k=R/ER;if(Y-R<1100){
  const g=c.createRadialGradient(X,Y,R*.985,X,Y,R*1.13);g.addColorStop(0,S.r+'ee');g.addColorStop(.12,S.r+'88');g.addColorStop(.45,S.r+'2c');g.addColorStop(1,S.r+'00');c.fillStyle=g;c.beginPath();c.rect(0,max(0,Y-R*1.14),W,1080);c.fill()
  push(X,Y,-t*.011,k);c.drawImage(earthPic(p),-ER,-ER,2*ER,2*ER);pop();push(X,Y,-t*.0165+1,k);c.drawImage(cloudPic(p),-ER,-ER,2*ER,2*ER);pop()
  dot(X,Y,R-3,null,S.r+'cc',7);dot(X,Y,R-14,null,S.r+'55',16);const h=c.createLinearGradient(0,Y-R,0,Y-R+520);h.addColorStop(0,S.o[2]+'00');h.addColorStop(1,S.o[2]+'aa');c.fillStyle=h;c.beginPath();c.arc(X,Y,R,PI*1.05,PI*1.95);c.lineTo(X+R,1080);c.lineTo(X-R,1080);c.fill()}
}
let S0T=0
// far junk that slides past at its own speed: gives depth when the camera moves
function driftBack(n=9){const S=VAL[pal];for(let i=0;i<n;i++){const z=.16+.2*rand(i*3+1),x=((rand(i*7)*2600-(T+S0T)*(7+22*z)-cam.x*z)%2600+2600)%2600-340,y=90+rand(i*11)*560-cam.y*z,s=.5+1.4*z;push(x,y,(T+S0T)*(.1+.2*rand(i))*(i%2?1:-1),s);alpha(.6);const co=lit(S.s[1],.12),d=lit(S.s[1],-.25);if(i%3===0){box(-12,-9,24,18,co,d,2,3);for(const e of [-1,1]){box(e>0?14:-44,-8,30,16,lit(S.n[0],-.45),d,2);line(e*29,-8,e*29,8,d,1.5)}}else if(i%3===1){blob([-16,-8,-4,-17,13,-12,18,3,8,15,-11,13,-19,4],co,d,2)}else{box(-3,-20,6,40,co,d,2);dot(0,-22,12,co,d,2,6)}pop()}}
function air2(o={}){ // near dust, ice, sparks and streaks in front of everything
 const S=VAL[pal],t=T+S0T;for(let i=0;i<26*(o.dust??1);i++){const z=1.3+rand(i*3),x=((rand(i*7)*2400-t*18*z-cam.x*z*.8)%2400+2400)%2400-240,y=((rand(i*11)*1300-t*4-cam.y*z*.8)%1300+1300)%1300-110;push();alpha(.35);dot(x,y,1.3*z,i%4?'#ffffff':S.n[0]);pop()}
 if(o.ice>0)for(let i=0;i<120*o.ice;i++){const z=.6+rand(i*3),x=((rand(i*7)*2500-t*(700+500*wind)*z)%2500+2500)%2500-300,y=((rand(i*11)*1400+t*130*z)%1400)-160;line(x,y,x+44*z,y-8*z,'#dff8ff99',2*z);if(i%7===0){push(x,y,t*3+i);poly([-7,-4,4,-8,9,3,-3,8],'#eafcff','#5a9ac8',1.6);pop()}}
 if(o.ember>0)for(let i=0;i<110*o.ember;i++){const z=.5+rand(i*3),x=((rand(i*7)*2300+t*90*z)%2300)-190,y=1160-((rand(i*11)*1300+t*(520+420*z))%1300);lite(x,y,12*z,'#ff8a2a',.8);line(x,y,x-4*z,y+34*z,i%3?'#ffb04a':'#fff0b0',2.4*z)}
 if(o.flare>0)for(let j=0;j<4;j++){const q=((t*.42+j/4)%1),x=2150-2500*q;adding(()=>{for(let i=0;i<12;i++)glow(x+60*sin(i*.8+j),i*100-10,120,j%2?'#ff7ae0':'#ffb04a',.2*o.flare*sin(q*PI),120)})}
}
let wind=.3
// ===================== Small loose things =====================
function rock(x,y,r,a=0,sd=0,co=['#a88a9a','#6a5270','#3a2c4a']){push(x,y,a);const n=9,P=[];for(let i=0;i<n;i++){const q=i*TAU/n,z=r*(.78+.34*rand(sd*7+i*3));P.push(z*cos(q),z*sin(q))}blob(P,radial(-r*.3,-r*.3,r*1.3,...co),K,max(2.4,r*.09),.42);for(let i=0;i<3;i++)dot(r*(rand(i*5+sd)-.5)*.9,r*(rand(i*9+sd)-.5)*.9,r*(.1+.09*rand(i)),co[2]+'99',null,0,r*(.08+.06*rand(i)));pop()}
const bubbleBall=(x,y,r,o={})=>{ // a ball of water that floats and wobbles
 const n=14,P=[];for(let i=0;i<n;i++){const q=i*TAU/n,z=r*(1+(o.w??.05)*sin(T*3.1+i*2.2+(o.sd??0))+(o.w??.05)*.6*sin(T*4.7-i*1.3));P.push(x+z*cos(q),y+z*sin(q))}blob(P,o.col??radial(x,y,r,'#c8f6ff','#5ac8f0','#2a86c8'),K,max(1.6,r*.08),.6);dot(x-r*.36,y-r*.4,r*.2,'#ffffffdd',null,0,r*.13);curve([x+r*.2,y+r*.72,x+r*.55,y+r*.5,x+r*.72,y+r*.12],'#ffffff88',max(1.4,r*.07))}
const sparks=(t0,x,y,n=10,co='#ffe07a',o={})=>{const q=T-t0,D=o.d??.8;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=(o.a??0)+(rand(i*3+t0)-.5)*(o.sp??TAU),v=(o.v??240)*(.4+.8*rand(i*7+t0)),e=(1-exp(-3*q))/3,l=16*(1-q/D);line(x+cos(a)*(v*e*3),y+sin(a)*v*e*3,x+cos(a)*(v*e*3+l),y+sin(a)*(v*e*3+l),co,3.4*(1-q/D)+.5)}if(q<.12)lite(x,y,70,co,1-q/.12)}
const bits=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??2;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=(o.a??0)+(rand(i*3+t0)-.5)*(o.sp??TAU),v=(o.v??190)*(.4+.8*rand(i*7+t0));push(x+cos(a)*v*q,y+sin(a)*v*q,q*(2+3*rand(i))*(i%2?1:-1)+i);alpha(1-E(D*.6,D,q));const s=(o.s??1)*(.7+.8*rand(i*5));poly([-13*s,-8*s,5*s,-13*s,14*s,2*s,-2*s,12*s],co[i%co.length],K,2.4);pop()}}
// air rushing out through a hole. a: direction, k: how hard
const leak=(x,y,a,k=1)=>{if(k<=.03)return;push(x,y,a);for(let i=0;i<9;i++){const q=(T*2.6+i/9)%1;puff(10+120*q*k,(rand(i*3)-.5)*46*q*k,(14+54*q)*k,i+q,.55*(1-q)*min(1,k*2))}for(let i=0;i<5;i++){const q=(T*3.4+i/5)%1;line(8+110*q*k,(i-2)*(3+16*q)*k,8+150*q*k,(i-2)*(3+22*q)*k,'#ffffffcc',3*(1-q))}pop()}
const lightRope=(P,o={})=>{ // a glowing safety line through points
 curve(P,K,(o.w??5)+4,.6);curve(P,o.col??'#ff9a3a',o.w??5,.6);curve(P,'#fff2b8',(o.w??5)*.36,.6)}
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
// ===================== The station: round pods on glass tubes, later one turning wheel, and only ONE airlock =====================
// Every pod hangs upright like a cabin of a big wheel, so nobody is ever turned over. (0,0) is the middle of the first can.
const PODS={core:[1],lock:[1],garden:[2],lens:[3],sun:[4],bots:[5],rope:[6,13],mess:[7],bunk:[7],tank:[10,13]} // from level .. last level
const PN=['garden','lens','sun','bots','rope','mess','bunk','tank'],FL={core:62,lock:44}
const A0={garden:-125,lens:-55,sun:0,bots:55,rope:125,mess:112,bunk:157,tank:202},A1={garden:-112.5,lens:-67.5,sun:-22.5,bots:22.5,rope:67.5,mess:112.5,bunk:157.5,tank:202.5}
const RIM={core:'#ff7a5a',lock:'#ff7a5a',garden:'#58d080',lens:'#b684ff',sun:'#ffc93a',bots:'#38ccc0',rope:'#ff9a3a',mess:'#ff72a4',bunk:'#5f8cff',tank:'#48d0ff'}
const sq=(a,w,h,n)=>1/((abs(cos(a))/w)**n+(abs(sin(a))/h)**n)**(1/n)
const SH={core:()=>112,garden:()=>92,lens:a=>84+7*cos(6*a),sun:a=>sq(a,88,84,3.4),bots:a=>86*(1+.09*sin(a))-3*cos(2*a),rope:a=>sq(a,97,75,5),mess:a=>84+6*cos(3*a-PI/2),bunk:a=>78+12*abs(cos(2.5*(a+PI/2))),tank:a=>82*(1+.26*max(0,-sin(a))**7),lock:a=>sq(a,74,64,5)}
const WALL={core:['#ffe6b8','#f0a874','#b0607a'],garden:['#c8f8e0','#5ac8a8','#1f7a7a'],lens:['#7a52c8','#4a2c94','#241556'],sun:['#ffe28a','#f0a040','#a04a3a'],bots:['#9af0e0','#3aa8a8','#1c5a74'],rope:['#ffb48a','#d8605a','#7a2a52'],mess:['#ffd0dc','#f07a9a','#9a3a6a'],bunk:['#4a62c0','#2a3a8a','#161c54'],tank:['#a8f4ff','#3fb0dc','#1a5a9a'],lock:['#f6f2ff','#b9b4d8','#6a6496']}
let RING=0,ROT=0,LX=-196,PST={},LOCK={out:0,in:0},AIRP=()=>1,POW=()=>1,SHIELD=0,HITS=[],FLOW=1 // state of the moment, set by each level
const has=(k,l=L)=>{const p=PODS[k];return l>=p[0]&&l<=(p[1]??99)&&!PST[k]?.gone}
const podAng=k=>((A0[k]+(A1[k]-A0[k])*RING)*PI/180)+ROT*RING
const podR=()=>mix(232,352,RING)
function pod(k){const s=PST[k]||{};if(k==='core')return[s.dx||0,s.dy||0];if(s.abs)return s.abs;if(k==='lock')return[LX+(s.dx||0),s.dy||0];const a=podAng(k),r=podR()*(s.r??1);return[r*cos(a)+(s.dx||0),r*sin(a)+(s.dy||0)]}
const hull=(k,o=0,n=72)=>{c.beginPath();for(let i=0;i<n;i++){const a=i*TAU/n,r=SH[k](a)+o;c.lineTo(r*cos(a),r*sin(a))}c.closePath()}
const edge=(k,a,o=12)=>{const p=pod(k),r=SH[k](a)+o;return[p[0]+r*cos(a),p[1]+r*sin(a)]}
const floorArt=(y,co)=>{poly([-130,y,130,y,130,140,-130,140],vert(y,60,...co));box(-130,y,260,5,'#ffffff55');for(let i=-5;i<6;i++)line(i*24,y+6,i*30,140,'#1b143333',2)}
const vent=(x,y,r,n=4)=>{dot(x,y,r,'#2a2450',K,2.4);for(let i=0;i<n;i++)line(x-r*.6,y-r*.5+i*r/(n-1),x+r*.6,y-r*.5+i*r/(n-1),'#8a80c0',1.8)}
const port=(x,y,r,co='#0f2a6a')=>{dot(x,y,r+5,'#fff6ea',K,2.6);dot(x,y,r,vert(y-r,2*r,co,'#3f8fd8'),K,2);dot(x-r*.3,y-r*.35,r*.22,'#ffffffcc');dot(x+r*.3,y+r*.1,1.2,'#fff');dot(x-r*.1,y+r*.35,1,'#fff')}
const INSIDE={
 core(){for(let i=0;i<9;i++){const a=-PI+.35+i*.3;line(70*cos(a),70*sin(a)-6,104*cos(a),104*sin(a)-2,'#ffffff55',6)}port(0,-52,24);box(-92,-28,34,40,'#4a3a7a',K,2.6,7);for(let i=0;i<3;i++)for(let j=0;j<2;j++)dot(-83+j*16,-18+i*12,4,['#5affa0','#ffd24a','#ff6a5a'][(i+j)%3],K,1.4);box(58,-34,30,20,'#fff6ea',K,2.4,5);curve([62,-24,68,-30,74,-20,82,-26],'#e0406a',2.6);wire(-74,-28,-30,-86,-20,'#e0406a',4);wire(74,-34,36,-84,-18,'#38ccc0',4);box(-46,14,92,7,'#fff6ea',K,2.2,3);for(let i=0;i<3;i++)box(-38+i*28,0,18,14,['#ff9a3a','#5ac8f0','#b684ff'][i],K,2,3)},
 garden(){for(const [x,s] of [[-60,1],[-30,.8],[34,.9],[64,1.1]]){for(let i=0;i<5;i++){const a=-PI/2+(i-2)*.42;curve([x,48,x+cos(a)*16*s,48+sin(a)*20*s,x+cos(a)*30*s,48+sin(a)*34*s],K,8);curve([x,48,x+cos(a)*16*s,48+sin(a)*20*s,x+cos(a)*30*s,48+sin(a)*34*s],i%2?'#4ac86a':'#8ae05a',4.6)}dot(x+4,24-6*s,4,['#ff7aa0','#ffd24a'][x>0?1:0],K,1.6)}for(let i=0;i<4;i++){const a=-2.6+i*.7;curve([84*cos(a),84*sin(a),64*cos(a+.1),64*sin(a+.1)+10,60*cos(a+.2),60*sin(a+.2)+26],'#3aa85a',4);dot(60*cos(a+.2),60*sin(a+.2)+28,5,'#8ae05a',K,1.6)}},
 lens(){for(let i=0;i<14;i++)dot((rand(i*3)-.5)*150,(rand(i*7)-.7)*110,1+1.6*rand(i),'#d8c0ff');for(const a of [-2.2,-1.57,-.94]){poly([20*cos(a),20*sin(a)-10,80*cos(a-.12),80*sin(a-.12)-10,80*cos(a+.12),80*sin(a+.12)-10],'#ffffff18')}box(-14,30,28,20,'#fff6ea',K,2.6,5);poly([-22,30,22,30,14,20,-14,20],'#b684ff',K,2.4)},
 sun(){dot(0,-34,30,'#fff6ea',K,3);dot(0,-34,23,'#3a2a5a',K,2);for(let i=0;i<9;i++){const a=PI*.8+i*PI*1.4/8;line(17*cos(a),-34+17*sin(a),21*cos(a),-34+21*sin(a),i>6?'#ff6a5a':'#ffe07a',2.4)}for(const x of [-66,48]){box(x,-30,20,46,'#fff6ea',K,2.4,8);for(let i=0;i<4;i++)box(x+4,-24+i*10,12,6,i<2?'#ffc93a':'#ff7a5a',K,1.2,2)}},
 bots(){for(const x of [-34,34]){box(x-17,-66,34,30,'#1c4a64',K,2.6,9);dot(x,-50,10,'#0f3048',K,2)}for(let i=0;i<4;i++){const x=-58+i*39;line(x,-26,x,-14,K,5);line(x,-26,x,-14,'#fff6ea',2.6);if(i%2)dot(x,-10,5,'#ff9a3a',K,2);else poly([x-6,-14,x+6,-14,x+3,-4,x-3,-4],'#ffc93a',K,1.8)}box(-70,-30,140,5,'#fff6ea',K,2,2)},
 rope(){for(const x of [-74,74]){box(x-9,-40,18,60,'#fff6ea',K,2.6,8);for(let i=0;i<4;i++)dot(x,-32+i*14,4,'#ff9a3a',K,1.5)}box(-30,30,60,18,'#fff6ea',K,2.6,6)},
 mess(){for(let j=0;j<4;j++)for(let i=0;i<7;i++)if((i+j)%2)box(-84+i*24,-76+j*24,24,24,'#ffffff1c');box(-62,-34,46,6,'#fff6ea',K,2,2);for(let i=0;i<3;i++){blob([-60+i*16,-34,-60+i*16,-46,-50+i*16,-46,-50+i*16,-34],['#ffc93a','#5ac8f0','#8ae05a'][i],K,1.8)}port(38,-40,15)},
 bunk(){for(let i=0;i<20;i++)dot((rand(i*3)-.5)*150,(rand(i*7)-.72)*110,1+1.3*rand(i),'#ffe6a0');dot(44,-44,12,'#ffe6a0',K,2);dot(50,-47,10,'#2a3a8a');for(const [x,y,co] of [[-46,-20,'#ff9a6a'],[46,-6,'#7ae0c0']]){curve([x-34,y,x,y+22,x+34,y],K,15);curve([x-34,y,x,y+22,x+34,y],co,10);line(x-34,y,x-40,y-26,'#ffffffaa',2);line(x+34,y,x+40,y-26,'#ffffffaa',2)}},
 tank(){for(let i=0;i<3;i++)curve([-60+i*50,46,-64+i*50,20,-54+i*50,-4,-62+i*50,-24],'#2a9a7a',7);for(let i=0;i<4;i++)dot(-60+i*38,42,9+4*rand(i),['#ff9a7a','#c8a0ff'][i%2],K,2,7)},
 lock(){for(let i=0;i<3;i++)poly([-30+i*18,-18,-18+i*18,-8,-30+i*18,2,-26+i*18,-8],'#ff7a5a',K,1.6);box(-34,-50,68,16,'#3a2f6a',K,2.6,8);for(let i=0;i<5;i++)line(-60,-30+i*14,-50,-30+i*14,'#6a6496',3),line(50,-30+i*14,60,-30+i*14,'#6a6496',3)}}
const FLOORC={core:['#c98a7a','#7a4a6a'],garden:['#8a6a4a','#4a3a4a'],lens:['#6a4ab8','#2f1c6a'],sun:['#d8804a','#7a3a4a'],bots:['#2f8a94','#164a64'],rope:['#a84a5a','#5a2048'],mess:['#d8688a','#7a3060'],bunk:['#3a4ca0','#1a2260'],tank:['#e8c88a','#a07a5a'],lock:['#8a84b4','#4a4478']}
function shell(k){hull(k,17);paint(K);hull(k,12);paint(grad(-90,-90,180,180,'#fffdf4','#f4e4dc','#b8a4c4'));hull(k,2);paint(K);c.save();hull(k,0);c.clip();const w=c.createRadialGradient(-20,-40,10,0,0,125);WALL[k].forEach((q,i)=>w.addColorStop([0,.55,1][i],q));box(-140,-150,280,300,w);if(FL[k]||k!=='tank'||1)floorArt((FL[k]??48),FLOORC[k]);INSIDE[k]();c.restore();hull(k,1.5);paint(null,RIM[k],6);
 const n=k==='core'?10:8;for(let i=0;i<n;i++){const a=(i+.5)*TAU/n,r=SH[k](a)+7;dot(r*cos(a),r*sin(a),3,'#8a7a9a',null);dot(r*cos(a)-.8,r*sin(a)-.8,1.4,'#fff')}
 if(k==='core'){hull(k,7);paint(null,'#ff7a5a',4.4)}}
const lampCol=v=>v>.6?'#4affa0':v>.28?'#ffc93a':'#ff3a4a'
function podLamp(k,x,y){ // the lamp on every roof: green, there is air · amber, thin · red, none
 const v=AIRP(k),r=v<.28,on=POW(k)>.15||r,b=r?(.45+.55*(sin(T*10)>0?1:0)):1,co=on?lampCol(v):'#4a4668';push(x,y);box(-9,-3,18,9,'#fff6ea',K,2.4,3);c.beginPath();c.moveTo(-8,-3);c.quadraticCurveTo(-11,-20,0,-23);c.quadraticCurveTo(11,-20,8,-3);c.closePath();paint(co,K,2.6);dot(-3,-13,2.4,'#ffffffcc');pop();if(on)lite(x,y-12,(r?74:44)*b,co,(r?1:.6)*b)}
// moving things behind the crew
const LIVE={
 core(){const v=AIRP('core');for(let i=0;i<9;i++){const k=['core',...PN][i],on=has(k),x=-32+(i%5)*16+(i>4?8:0),y=30+0;0}dot(0,-52,0,'#0000')},
 garden(){bubbleBall(0,-16+5*sin(T*.9),34,{sd:1});for(let i=0;i<5;i++){const a=i*TAU/5+T*.25,x=20*cos(a),y=-16+5*sin(T*.9)+20*sin(a);curve([0,-16+5*sin(T*.9),x*.6+3,y*.6-6,x,y],'#2a9a4a',4);dot(x,y,7,i%2?'#8af06a':'#5ad85a',K,1.8,5.4);if(i%2)dot(x*1.2,y+3,3.4,'#ff5a6a',K,1.3)}for(let i=0;i<4;i++){const q=(T*.24+i/4)%1,a=i*2.4;dot(40*cos(a)*(.7+.5*q)+8*sin(T+i),-10-64*q,(2+2.6*rand(i)),'#d8fbffcc',K,1)}for(const [i,s] of [[0,1],[1,-1]]){const a=T*.5*s+i*2.2;bubbleBall(62*cos(a),-20+26*sin(a),7+2*i,{sd:i,w:.08})}},
 lens(){const g=.6+.4*sin(T*2);push(0,-18+3*sin(T*1.3),T*.4);lite(0,0,70,'#ff9af0',.5*POW('lens')*(.5+SHIELD*.5));poly([0,-30,20,-8,12,24,-12,24,-20,-8],grad(-20,-30,40,54,'#ffffff','#ffb0f0','#8a6aff'),K,3);poly([0,-30,6,-6,-20,-8],'#ffffffaa');poly([6,-6,20,-8,12,24],'#7ae0ffaa');line(0,-30,6,-6,K,1.6);line(6,-6,-12,24,K,1.6);line(6,-6,12,24,K,1.6);pop();if(POW('lens')>.4&&SHIELD>.1)for(let i=0;i<6;i++){const a=i*TAU/6+T*.3;adding(()=>{c.globalAlpha=.3*g;line(26*cos(a),-18+26*sin(a),78*cos(a),-18+78*sin(a),['#ff9af0','#ffe07a','#7ae0ff'][i%3],5)})}},
 sun(){const p=POW('sun'),a=PI*.8+PI*1.4*sat(p*(.8+.04*sin(T*7)));line(0,-34,17*cos(a),-34+17*sin(a),'#ff5a4a',4);dot(0,-34,4,'#ffe07a',K,1.6);if(p>.3)for(const x of [-56,58])lite(x,-10,26,'#ffc93a',.5)},
 bots(){for(const [i,x] of [[0,-34],[1,34]])if(!(PST.botsOut>i))fixie(x,-50,.42,{sleep:1,sd:i})},
 rope(){push(0,-6,T*(PST.reel??.3));dot(0,0,34,'#8a3a4a',K,4);dot(0,0,29,'#ff9a3a',K,2.4);for(let i=0;i<4;i++)dot(0,0,26-i*5,null,i%2?'#ffd27a':'#d86a1a',2.6);dot(0,0,8,'#fff6ea',K,2.4);for(let i=0;i<3;i++){const a=i*TAU/3;line(8*cos(a),8*sin(a),24*cos(a),24*sin(a),K,5);line(8*cos(a),8*sin(a),24*cos(a),24*sin(a),'#fff6ea',2.6)}pop()},
 mess(){for(let i=0;i<4;i++){const a=T*(.3+.1*i)+i*1.7;bubbleBall(48*cos(a)*(.5+.13*i),-34+13*sin(a*1.3+i),6+2.6*(i%3),{sd:i,w:.1,col:['#ff9a4a','#ffd24a','#ff7a5a','#8ae05a'][i]})}},
 bunk(){lite(44,-44,34,'#ffe6a0',.4*POW('bunk'))},
 tank(){c.save();hull('tank',0);c.clip();const y=-26;c.beginPath();c.moveTo(-120,120);for(let x=-120;x<=120;x+=12)c.lineTo(x,y+4*sin(x*.05+T*2.2)+2*sin(x*.11-T*3));c.lineTo(120,120);c.closePath();c.fillStyle='#4ad8ff66';c.fill();for(let x=-120;x<=108;x+=12)line(x,y+4*sin(x*.05+T*2.2)+2*sin(x*.11-T*3),x+12,y+4*sin((x+12)*.05+T*2.2)+2*sin((x+12)*.11-T*3),'#ffffffcc',3);for(let i=0;i<2;i++){const u=(T*(.16+.05*i)+i*.5)%1,x=(i?1:-1)*(70-140*u),d=i?-1:1;push(x,14+i*16+4*sin(T*3+i),0,d*(i?1:1),1);poly([-10,0,-18,-6,-18,6],['#ff8a3a','#ffd24a'][i],K,1.8);dot(0,0,10,['#ff8a3a','#ffd24a'][i],K,1.8,6.4);dot(5,-1,1.6,K);pop()}c.restore()},
 lock(){0}}
// tubes: air runs along them as light, away from the garden
function tube(x,y,u,v,w,k=1,flow=1,sd=0){const d=hypot(u-x,v-y);if(d<2)return;const a=atan2(v-y,u-x);push(x,y,a);box(0,-w/2-4,d,w+8,K);box(0,-w/2,d,w,vert(-w/2,w,'#e4f6ff','#4a86b8','#1f3f74'));box(0,-w/2+3,d,w*.24,'#ffffff77');if(flow>.02){const n=max(2,round(d/26));for(let i=0;i<n;i++){const q=((i/n+T*.55+sd)%1),X=q*d;dot(X,0,w*.2,'#aaffff');adding(()=>glow(X,0,w*.8,'#4af0ff',.7*flow))}}for(let i=1;i<floor(d/44);i++){box(i*44-3.5,-w/2-3,7,w+6,'#fff6ea',K,2.2,2)}pop()}
function wheel(){ // the oxygen ring: one big glass loop round everything
 const k=RING;if(k<=.02)return;const R=podR(),a0=-PI/2,a1=a0+TAU*k,arc=(r,w,q)=>{c.beginPath();c.arc(0,0,r,a0,a1);c.strokeStyle=q;c.lineWidth=w;c.lineCap='butt';c.stroke()}
 arc(R,40,K);arc(R,32,'#f8ecdc');arc(R,22,K);arc(R,17,'#1f5a94');const f=FLOW;if(f>.05){adding(()=>{c.globalAlpha=.4*f;arc(R,30,'#4ae8ff')});c.globalAlpha=1;arc(R,8,mixc('#2a5a86','#7af8ff',f));for(let i=0;i<30;i++){const a=(i/30+T*.03)*TAU+ROT;if((a-a0)%TAU>TAU*k)continue;dot(R*cos(a),R*sin(a),4.4,'#ffffff');if(i%2)lite(R*cos(a),R*sin(a),26,'#7af8ff',.6*f)}}
 for(let i=0;i<24;i++){const a=(i+.5)*TAU/24+ROT;if(((a-a0)%TAU+TAU)%TAU>TAU*k)continue;push(R*cos(a),R*sin(a),a);box(-20,-5,40,10,'#ff7a5a',K,2.6,3);pop()}
 if(PST.breaks)for(const [a,w] of PST.breaks){c.beginPath();c.arc(0,0,R,a+ROT-w,a+ROT+w);c.strokeStyle='#0d0a24';c.lineWidth=44;c.lineCap='butt';c.stroke();for(const e of [-1,1]){const q=a+ROT+e*w;push(R*cos(q),R*sin(q),q);poly([-22,0,-12,e*-9,-3,e*3,6,e*-10,13,e*2,22,e*-5,22,e*8,-22,e*8],'#f8ecdc',K,3);pop();if(sin(T*13+e)>.3)lite(R*cos(q),R*sin(q),40,'#7af8ff',.9)}}}
const mixc=(a,b,k)=>{const f=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=f(a),B=f(b);return'#'+A.map((v,i)=>clamp(round(mix(v,B[i],sat(k))),0,255).toString(16).padStart(2,'0')).join('')}
function neck(){const x0=-108,x1=LX+76,n=max(1,round((x0-x1)/20));if(x1>x0-2)return;const p=pod('lock');push(x1,p[1]*.5,atan2(-p[1],x0-x1));const d=x0-x1;box(-4,-33,d+8,66,K);box(-4,-28,d+8,56,vert(-28,56,'#fff6ea','#d8c0c8','#8a74a0'));box(0,-17,d,34,'#22306e',K,2.4);box(0,-17,d,10,'#ffffff22');for(let i=0;i<=n;i++){box(i*d/n-4,-31,8,16,'#ff7a5a',K,2,3);box(i*d/n-4,15,8,16,'#ff7a5a',K,2,3)}pop()}
function lockDoors(){ // the one airlock: an outer and an inner door, never open together. Lamps tell which
 const [x,y]=pod('lock'),o=LOCK.out??0,i=LOCK.in??0,j=LOCK.shake??0;push(x+j*2*sin(T*70),y)
 const leaf=(X,k,co)=>{const h=39*(1-k);box(X-9,-44,18,88,'#1a1440',K,2.6,4);for(const e of [-1,1]){box(X-7,e<0?-42:42-h,14,h,co,K,2.8,3);if(h>10)line(X-3,e*(42-h*.5)-6,X-3,e*(42-h*.5)+6,'#ffffff99',2.6)}}
 leaf(-74,o,vert(-42,84,'#ff9a7a','#e0503a'));leaf(74,i,vert(-42,84,'#9ae8ff','#3a8ac8'))
 // a big round collar with the lamp: the thing everybody looks for from outside
 push(-86,0);c.beginPath();c.ellipse(0,0,13,58,0,0,TAU);paint(vert(-58,116,'#fff6ea','#ff7a5a','#a8405a'),K,4);c.beginPath();c.ellipse(-1,0,7,45,0,0,TAU);paint(o>.05?'#0d0a24':'#5a2a52',K,3);if(o>.05)c.save(),c.beginPath(),c.ellipse(-1,0,6,44*o,0,0,TAU),paint(vert(-44,88,'#aaf4ff','#5ac8f0')),c.restore();pop()
 const on=LOCK.lamp??(o>.05?'r':'g'),co={g:'#4affa0',r:'#ff3a4a',a:'#ffc93a',n:'#4a4668'}[on];push(-58,-74);box(-20,-2,40,14,'#fff6ea',K,2.8,4);dot(0,-8,13,co,K,3.4);dot(-4,-12,3.6,'#ffffffcc');pop();if(on!=='n')lite(x*0-58,-82,on==='r'?110:80,co,on==='r'?.6+.4*sin(T*11):.75)
 push(14,-74);box(-34,-13,72,24,'#3a2f6a',K,2.8,7);label('AIRLOCK 1/1',2,0,11.5,'#ffe08a',null,0,'center','Lilita');pop();pop()}
// a robot hand travels round its shoulder, never through it: a is the resting hand, b the reach
function armSwing(i,a,b,k){const sx=i?20:-20,A=Math.atan2(a[1]-4,a[0]-sx),B=Math.atan2(b[1]-4,b[0]-sx),R=Math.atan2(10,i?14:-14),d=Math.atan2(sin(B-R),cos(B-R))+R-A,r=mix(hypot(a[0]-sx,a[1]-4),hypot(b[0]-sx,b[1]-4),k);return[sx+r*cos(A+d*k),4+r*sin(A+d*k)]}
function fixie(x,y,s=1,o={}){ // the repair robot: one big eye, two thin arms, a puff of air to steer with. o.a [hand,hand] targets, relative
 const sd=o.sd??0,b=o.sleep?0:4*sin(T*2.4+sd);push(x,y+b,o.tilt??0,s);if(!o.sleep){const q=(T*3+sd)%1;puff(0,34+30*q,16+20*q,sd,.35*(1-q));poly([-10,26,10,26,6,36,-6,36],'#3a2f6a',K,3)}
 const H=o.a||[[-34,14+3*sin(T*3+sd)],[34,14-3*sin(T*3+sd)]];if(!o.sleep)H.forEach(([u,v],i)=>{const sx=(i?1:-1)*20;rigKey='fix'+sd+i+(o.key||'');const e=joint(sx,4,u,v,26,26,[(i?1:-1),.5]);rigKey=null;for(const [q,w] of [[K,11],['#fff6ea',6]]){pathL([sx,4,e[0],e[1],e[2],e[3]],q,w)}dot(e[0],e[1],5,'#ff9a3a',K,2);push(e[2],e[3],e.a);poly([0,-7,12,-9,8,-3,8,3,12,9,0,7],'#ffc93a',K,2.6);pop()})
 dot(0,0,28,radial(0,0,28,'#aaf8ec','#38ccc0','#1a7a8a'),K,4);box(-29,-4,58,8,'#fff6ea',K,2.6,4);dot(0,-2,17,'#1a1440',K,3.4);if(o.sleep)line(-9,-1,9,-1,'#7af8ff',3);else{const l=o.look||[4*sin(T*.9+sd),2*cos(T*.7+sd)],bl=(T+sd)%3.7<.1;if(bl)line(-9,-2,9,-2,'#7af8ff',3.4);else{dot(l[0],-2+l[1],9.5,'#7af8ff');dot(l[0],-2+l[1],4,'#0d0a24');dot(l[0]-3,-5+l[1],2.6,'#fff')}}
 line(0,-28,0,-38,K,5);line(0,-28,0,-38,'#fff6ea',2.4);dot(0,-41,5,o.sad?'#ff3a4a':'#ffc93a',K,2.4);pop();if(!o.sleep)lite(x,y-2,46*s,'#7af8ff',.35)}
// light tulips: glass flowers on the hull with a little star inside. They throw balls of light, nothing more
function tulip(x,y,a,k=0,s=1,co='#ffd24a'){push(x,y,0,s);line(0,18,0,0,K,12);line(0,18,0,0,'#fff6ea',6.6);push(0,-4,a);const o=.16+.3*k;dot(14,0,15,'#fff2b8',K,2);
 for(const e of [-1,1]){push(-2,0,e*o);blob([-4,0,4,-17*e,22,-25*e,42,-19*e,50,-6*e,34,-7*e,16,-2*e],e<0?'#ff9ad8':'#e86cc4',K,3.2,.5);curve([8,-15*e,22,-20*e,37,-15*e],'#ffffffaa',2.6);pop()}dot(22+10*k,0,8+5*k,co,K,2.6);dot(20+10*k,-3,2.6,'#fff');dot(-2,0,9,'#fff6ea',K,3);pop();pop();lite(x+24*s*cos(a),y+24*s*sin(a),(38+64*k)*s,co,.6+.4*k)}
const TUL=[['core',-90,1,1],['core',-20,1,3],['garden',-130,2],['lens',-60,3],['sun',-15,4],['bots',40,5],['rope',130,6,12],['bunk',170,7]] // where they sit: pod, angle in degrees, from level, last level
const tulips=()=>TUL.filter(q=>L>=q[2]&&L<=(q[3]??99)&&has(q[0]))
const tulAt=(q)=>{const a=(q[0]==='core'?q[1]*PI/180:podAng(q[0])+(q[1]>90?.35:-.35)*0+((q[1]*7)%3-1)*.18),e=edge(q[0],a,20);return[e[0],e[1],a]}
function shield(k){ // the light shield: a soap-bubble skin, all colours, that ripples where something hits it
 if(k<=.02)return;const rx=mix(330,650,RING),ry=mix(330,480,RING),cx=mix(-40,-60,RING);push(cx,0,0,mix(.35,1,k),mix(.35,1,k));alpha(k);const g=c.createRadialGradient(0,0,rx*.72,0,0,rx);g.addColorStop(0,'#ffffff00');g.addColorStop(.72,'#9af0ff12');g.addColorStop(.88,'#ff9af022');g.addColorStop(1,'#ffe07a55');push(0,0,0,1,ry/rx);dot(0,0,rx,g);pop()
 for(let i=0;i<26;i++){const a=i*TAU/26+T*.05,b=a+TAU/26*1.06,co=['#ff9af0','#ffe07a','#8affc0','#7ae0ff','#b684ff'][floor((i+T*2.2)%5+5)%5];c.beginPath();c.ellipse(0,0,rx,ry,0,a,b);c.strokeStyle=co;c.lineWidth=5+2.4*sin(i*1.7+T*3);c.lineCap='butt';c.stroke();c.beginPath();c.ellipse(0,0,rx-9,ry-9,0,a,b);c.strokeStyle=co+'44';c.lineWidth=12;c.stroke()}
 c.beginPath();c.ellipse(0,0,rx-34,ry-34,0,-2.5,-1.75);c.strokeStyle='#ffffff99';c.lineWidth=13;c.lineCap='round';c.stroke();c.beginPath();c.ellipse(0,0,rx-34,ry-34,0,-1.6,-1.5);c.stroke()
 for(const [t0,x,y] of HITS){const q=T-t0;if(q<0||q>.9)continue;push(x-cx,y);for(let j=0;j<3;j++){const r=(20+190*q)*(1-j*.25);dot(0,0,r,null,['#ffffff','#ffe07a','#ff9af0'][j],6*(1-q/.9),r*.9)}pop();lite(x-cx,y,120,'#ffe07a',1-q/.9)}pop()}
const shieldR=a=>{const rx=mix(330,650,RING),ry=mix(330,480,RING);return 1/Math.sqrt((cos(a)/rx)**2+(sin(a)/ry)**2)}
// sun wings, taken from a beaten satellite. They stick out beyond the sun pod and turn with it. k 0..1 how far they are open
function sunWings(k,tilt=0){if(k<=.02||!has('sun'))return;const p=pod('sun'),a=RING>.5?podAng('sun'):podAng('sun')*RING;push(p[0],p[1],a);line(84,0,84+44*k,0,K,17);line(84,0,84+44*k,0,'#fff6ea',9);for(const e of [-1,1]){push(128*k+10,e*8,e*.16*(1-k)+tilt);for(let j=0;j<2;j++){const y=e>0?j*80:-78-j*80;box(-22,y,64*k+4,78,K,null,0,7);box(-18,y+4,60*k,70,vert(y,70,'#8ab0ff','#3a5ad8','#1f2a86'),null,0,4);for(let i=1;i<3;i++)line(-18,y+4+i*23,-18+60*k,y+4+i*23,'#cfe0ff99',2);line(-18+30*k,y+4,-18+30*k,y+74,'#cfe0ff99',2);const g=(T*.3+j*.3)%1;if(POW('sun')>.4){c.globalAlpha=.4;line(-14+60*k*g,y+8,-14+60*k*g-8,y+70,'#ffffff',5);c.globalAlpha=1}}pop()}pop()}
// water all round a pod: it takes the heat
function wetSkin(k,w){if(w<=.02)return;const n=40;const P=o=>{const Q=[];for(let i=0;i<n;i++){const a=i*TAU/n,r=SH[k](a)+o*w+3*sin(T*3+i*1.7)+2*sin(T*4.4-i*1.1);Q.push(r*cos(a),r*sin(a))}return Q};blob(P(31),'#5ad0ff3a',K,3,.6);blob(P(28),null,'#dffaffcc',3,.6);for(let i=0;i<3;i++){const a=T*(.4+.1*i)*(i%2?1:-1)+i*2,r=SH[k](a)+18;push(r*cos(a),r*sin(a),a+(i%2?PI/2:-PI/2));poly([-7,0,-13,-5,-13,5],'#ff8a3a',K,1.6);dot(0,0,8,['#ff8a3a','#ffd24a','#ff72a4'][i],K,1.6,5);dot(4,-1,1.3,K);pop()}curve([-.5,-.42,-.3,-.62,-.02,-.74].map(v=>v*150*1.02),'#ffffffcc',6)}
// one pod: shell, moving things. The people come next, then what is in front of them
function podBack(k){const [x,y]=pod(k),s=PST[k]||{},b=s.k??1;if(b<=0)return;push(x,y,s.rot||0,b<1?(1+.25*sin(b*PI))*b:1);const w=k==='core'?270:240;c.drawImage(layer('pod'+k,w,w+20,()=>{c.translate(w/2,w/2+10);shell(k)},2),-w/2,-w/2-10,w,w+20);LIVE[k]();pop()}
function podFront(k){const [x,y]=pod(k),s=PST[k]||{},b=s.k??1;if(b<.98)return;const p=POW(k);push(x,y,s.rot||0)
 if(p<.99){hull(k,0);c.fillStyle=`rgba(5,6,30,${.68*(1-p)})`;c.fill()}
 if(s.ice>0){c.save();hull(k,13);c.clip();c.globalAlpha=.55*s.ice;box(-140,-140,280,280,'#bff0ff');c.globalAlpha=1;for(let i=0;i<9;i++){const a=i*TAU/9+.3,r=SH[k](a)+12;poly([r*cos(a-.2),r*sin(a-.2),r*cos(a+.2),r*sin(a+.2),r*(1-.45*s.ice*(.6+.6*rand(i)))*cos(a+.03),r*(1-.45*s.ice*(.6+.6*rand(i)))*sin(a+.03)],'#eafcff','#8ac8e8',2)}c.restore();for(let i=0;i<8;i++){const x=-70+i*20,h=(12+22*rand(i*3))*s.ice,yy=sqrt(max(0,SH[k](PI/2)**2-x*x))+10;poly([x-6,yy-4,x+6,yy-4,x,yy+h],'#dff8ff','#5a9ac8',2)}}
 if(s.wet)wetSkin(k,s.wet)
 if(s.scorch>0){hull(k,13);c.globalAlpha=.5*s.scorch;c.fillStyle='#ff5a2a';c.fill();c.globalAlpha=1;lite(0,0,190,'#ff6a3a',.5*s.scorch)}
 if(s.crack>0){const n=5;push(s.cx??-40,s.cy??-46);for(let i=0;i<n;i++){const a=i*TAU/n+.4,l=(24+30*rand(i*3))*s.crack,P=[0,0];for(let j=1;j<4;j++)P.push(cos(a+.5*(rand(i*5+j)-.5))*l*j/3,sin(a+.5*(rand(i*7+j)-.5))*l*j/3);pathL(P,'#0a1030',5);pathL(P,'#ffffff',2.4)}pop()}
 c.save();hull(k,-6);c.clip();c.globalAlpha=.2;c.beginPath();c.ellipse(-34,-52,60,20,-.6,0,TAU);c.fillStyle='#fff';c.fill();c.restore()
 if(k!=='lock')podLamp(k,0,-SH[k](-PI/2)-14);pop()}
const spokes=()=>{for(const k of PN)if(has(k)){const s=PST[k]||{};if((s.k??1)<.5||s.cut)continue;const p=pod(k),a=atan2(p[1],p[0]),d=hypot(...p),q=k==='garden'?-1:1,A=[104*cos(a),104*sin(a)],B=[(d-86)*cos(a),(d-86)*sin(a)];if(d>190)q>0?tube(...A,...B,30,1,FLOW*AIRP(k),rand(d|0)):tube(...B,...A,30,1,FLOW,.3)}}
// flags of everybody on board, on a string round the first can
function bunting(){const N=ALL.filter(n=>JOIN[n]<=L&&S&&JOIN[n]<S.lv.i+((S.lv.news||[]).includes(n)?1:0)).slice(0,25);if(RING<.5||!N.length)return;const n=N.length;N.forEach((k,i)=>{const a=-PI/2+(i-(n-1)/2)*(TAU*.9/25),r=140,x=r*cos(a),y=r*sin(a);push(x,y,a+PI/2+.1*sin(T*3+i));box(-11,-1.5,22,16,K,null,0,1.5);c.drawImage(flags[k],-9.6,0,19.2,13);pop()})}
// ===================== People on board: where they work, how they float and fly =====================
const STN={ // place: pod, x of the thing, kind, side it faces
 valve:['core',80,'valve',1],panel:['core',-80,'desk',-1],plant:['garden',58,'plants',1],plant2:['garden',-58,'plants',-1],scope:['lens',-54,'peri',-1],dial:['lens',56,'wheel',1],lever:['sun',58,'lever',1],desk:['sun',-58,'desk',-1],
 bench:['bots',58,'bench',1],crank:['bots',-56,'crank',-1],reel:['rope',56,'crank',1],brake:['rope',-58,'lever',-1],stove:['mess',56,'stove',1],prep:['mess',-58,'bench',-1],pump:['tank',56,'valve',1],flood:['tank',-56,'wheel',-1],door:['lock',44,'lever',1]}
const stAt=k=>{const s=STN[k],p=pod(s[0]);return[p[0]+s[1],p[1]+(FL[s[0]]??48)-1]}
const stBall=k=>{const a=stAt(k);return[a[0]-31*STN[k][3],a[1]]}
const THING={
 valve(){box(-4,-24,8,24,'#fff6ea',K,2.6,3);const a=.7*sin(T*2);push(-2,-30,a);dot(0,0,13,null,K,8);dot(0,0,13,null,'#38ccc0',4.4);for(let i=0;i<3;i++){const q=i*TAU/3;line(0,0,12*cos(q),12*sin(q),K,5);line(0,0,12*cos(q),12*sin(q),'#38ccc0',2.4)}dot(0,0,4,'#ffc93a',K,1.8);pop()},
 desk(){poly([-16,-20,18,-24,18,0,-12,0],'#fff6ea',K,2.8);poly([-13,-20,15,-23.4,15,-14,-12,-11],'#2a2460',K,1.8);for(let i=0;i<4;i++)dot(-7+i*6,-17-i*.7,1.9,['#5affa0','#ffd24a','#ff6a5a','#5ac8f0'][(i+floor(T*2))%4]);line(12,-24,12,-40,K,4);dot(12,-43,6,'#5affa0',K,2.4)},
 plants(){box(-10,-12,22,12,'#fff6ea',K,2.6,4);for(let i=0;i<3;i++){const a=-PI/2+(i-1)*.55+.05*sin(T*2+i);curve([1,-12,1+12*cos(a),-12+14*sin(a),1+20*cos(a),-12+24*sin(a)],K,6);curve([1,-12,1+12*cos(a),-12+14*sin(a),1+20*cos(a),-12+24*sin(a)],'#5ad85a',3.4)}dot(-6,-33,4,'#ff5a6a',K,1.6);dot(10,-36,4,'#ffd24a',K,1.6)},
 peri(){box(-5,-62,12,62,'#fff6ea',K,2.8,4);box(-8,-40,18,18,'#b684ff',K,2.6,5);line(-9,-31,-14,-27,K,5);line(7,-29,14,-25,K,5);dot(1,-31,4.6,'#2a1a5a',K,2)},
 wheel(){box(-3,-22,7,22,'#fff6ea',K,2.6,3);const a=.45*sin(T*1.3);push(0,-27,a);dot(0,0,13,'#7ae0ff55',K,7);dot(0,0,13,null,'#ffc93a',3.6);for(let i=0;i<4;i++){const q=i*PI/2;line(0,0,13*cos(q),13*sin(q),K,4)}dot(0,0,4,'#ff72a4',K,1.8);pop()},
 lever(){box(-12,-7,28,8,'#3a2f6a',K,2.6,3);const a=.02+.28*sin(T*1.7)+(PST.lever??0);line(2,-6,2+30*sin(a),-6-30*cos(a),K,7);line(2,-6,2+30*sin(a),-6-30*cos(a),'#fff6ea',3.6);dot(2+30*sin(a),-6-30*cos(a),6,'#ff5a4a',K,2.4)},
 crank(){box(-6,-32,24,32,'#fff6ea',K,2.6,6);dot(4,-25,9,'#ff9a3a',K,2.4);line(4,-25,4+8*cos(T*6),-25+8*sin(T*6),K,5);dot(4+8*cos(T*6),-25+8*sin(T*6),3.6,'#ffc93a',K,1.8)},
 stove(){box(-14,-22,28,22,'#fff6ea',K,2.6,6);dot(0,-11,6,'#ff7a3a',K,2);lite(0,-11,18,'#ff7a3a',.7);blob([-13,-22,-15,-36,-11,-39,9,-39,13,-36,11,-22],'#ff72a4',K,2.6,.4);puff(0,-48-6*sin(T*3),17,1,.4)},
 bench(){box(-15,-20,32,5,'#fff6ea',K,2.6,2);line(-10,-15,-10,0,K,4);line(12,-15,12,0,K,4);dot(8,-25,6,'#38ccc0',K,2.2);dot(8,-25,2.4,'#1a1440');box(-8,-24,8,4,'#ffc93a',K,1.6,1)}}
Object.assign(HOLD,{pack:(sd)=>[[14,-29+1.5*sin(T*7+sd)],[-14,-29+1.5*sin(T*7+sd)]],bub:()=>[[16,-27],[-16,-27]],weld:()=>[[26,2],[22,12]],fly:(sd)=>[[24+3*sin(T*7+sd),-9],[-21,6+5*sin(T*7+sd)]],tow:(sd)=>[[-25,3+1.5*sin(T*6+sd)],[-29,-6]],hang:()=>[[6,-31],[-3,-32]],reachout:(sd)=>[[31,-12+2*sin(T*8+sd)],[27,4]],hug:()=>[[17,-5],[15,8]],sleep:()=>[[16,9],[-14,12]],swim:(sd)=>[[25*cos(T*2+sd),-6+14*sin(T*2+sd)],[-23,7+8*sin(T*2+sd)]],drink:()=>[[21,-2],[19,8]],tablet:()=>[[21,3],[15,11]]})
function held(a,sd){
 if(['hammer','wrench','phone','tea','lantern','tray'].includes(a)){push(8,0);tool(a,undefined,sd);pop()}
 else if(a==='drum'){push(28,8);box(-10,-9,20,17,'#ff72a4',K,2.4,6);dot(0,-9,10,'#fff6ea',K,2,3.2);pop();for(const [i,x] of [[0,24],[1,34]])line(x-2,-18-8*abs(sin(T*9+sd+i*1.5)),x+2,2,K,3)}
 else if(a==='pack'){box(-15,-51,30,21,vert(-51,21,'#fff6ea','#cdb8cc'),K,2.8,6);box(-15,-43,30,5,'#ff7a5a',K,1.6);dot(0,-40.5,4.4,'#7af8ff',K,1.8)}
 else if(a==='bub')bubbleBall(0,-45,17,{sd})
 else if(a==='weld'){line(22,8,34,-4,K,7);line(22,8,34,-4,'#ffc93a',3.6);if(sin(T*31+sd)>-.3){for(let i=0;i<4;i++){const q=rand(F+i*7+sd),b=-2.2+2.2*rand(F*3+i);line(36,-6,36+22*q*cos(b),-6+22*q*sin(b),'#aaffff',2)}lite(36,-6,34,'#7af8ff',.9)}}
 else if(a==='sleep'){const q=(T*.5+sd*.3)%1;push(14+10*q,-22-16*q,0,.6+.5*q);alpha(1-q);label('z',0,0,16,'#fff',K,4);pop()}
 else if(a==='tablet'){push(23,5,.3);box(-8,-10,16,19,'#1a1440',K,2,3);box(-5,-7,10,12,'#5affa0',null,0,1);pop()}
 else if(a==='drink'){push(25,1,-.4);box(-5,-10,10,15,'#fff6ea',K,2,4);line(0,-10,-5,-18,'#ff72a4',2.4);pop()}
 else if(a==='flag')tool('flag')
}
// where both hands want to be, relative to the middle of the ball, in px
function reach(p,d,k,sd,cx,cy){
 if(p.st){const s=STN[p.st],g=PLACE[s[2]](),[sx,sy]=stAt(p.st);return g.map(([x,y])=>[sx+x*s[3]-cx,sy+y-cy])}
 if(p.hands){return p.hands(T).map(([x,y])=>{const u=x-cx,v=y-cy,l=hypot(u,v),m=39*k;return l>m?[u*m/l,v*m/l]:[u,v]})}
 const go=p.k==='run'||p.k==='fly',carry=['pack','bub','tray','tea','lantern','tow','reachout','hang'].includes(p.act)
 if(p.k==='run'&&!carry){const q=sin(T*15+sd*1.7);return[[(20+3*q)*d*k,(8-7*q)*k],[(-20+3*q)*d*k,(8+7*q)*k]]}
 const h=p.k==='fly'&&!carry?HOLD.fly(sd):p.act&&HOLD[p.act]?HOLD[p.act](sd):p.mood===1&&!p.act?HOLD.scared(sd):IDLE(sd);return h.map(([x,y])=>[x*d*k,y*k])
}
const turnAll=(q,d)=>q&&{...q,d,prev:turnAll(q.prev,d)}
function crewBall(n,p,o={}){
 const sd=ALL.indexOf(n),r=o.r??21,k=r/19,run=p.k==='run'?1:0,act=p.act,d=o.d??p.d,m=o.mood??p.mood??0
 let air=p.air||0;if(act==='cheer')air+=(ZERO?6:16)*abs(sin(T*6+sd));if(act==='wave')air+=5*abs(sin(T*8+sd))
 const step=T*15+sd*1.7,hop=(abs(sin(step))*7*run+air)*k,sq=run*(.16*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.016*sin(T*3.6+sd*2),cx=p.x,cy=p.y-r*(1-sq)-hop
 const u=p.t0===undefined?1:E(p.t0,p.t0+.3,T),H=handsAt(o.d?turnAll(p,d):p,k,r,sd,cx,cy)
 const tilt=(o.tilt??0)+(p.tilt||0)+(act==='pull'?-.3*d+.08*sin(T*6+sd):act==='push'?.2*d:act==='tow'?.3*d:act==='sleep'?.16*sin(T+sd):act==='brace'?.1*sin(T*20+sd):0)
 const hard=['hammer','weld','wrench'].includes(act)||p.st&&['crank','valve','bench'].includes(STN[p.st][2]),suit=o.suit??p.suit,g=suit?0:o.gear??(HATS[n]??(hard?'hard':act==='tray'||p.st&&STN[p.st][2]==='stove'?'chef':0))
 if(suit){push(cx,cy,tilt,k);box(-d*24-9,-13,18,27,'#fff6ea',K,3,6);box(-d*24-9,-3,18,5,'#ff7a5a',K,1.6);pop();if(p.k==='fly'||suit===2)for(let i=0;i<3;i++){const q=(T*3+i/3+sd*.1)%1;puff(cx-d*(26+30*q)*k,cy+(16+26*q)*k,(9+17*q)*k,i,.45*(1-q))}}
 const A=[0,1].map(i=>arm(n,i,cx,cy,k,[cx+H[i][0],cy+H[i][1]],[.35*clamp(H[i][0]/12,-1,1),1]))
 ball(n,p.x,p.y,r,d,{run,gear:g,mood:act==='cheer'?3:act==='sleep'?3:m,air,tilt,ns:ZERO||suit||p.ns||p.k==='fly'})
 if(suit){push(cx,cy,0,k);dot(0,0,26.5,'#bfeaff2e',K,2.6);dot(0,0,24.6,null,'#ffffff88',1.6);curve([-15,-14,-7,-20,3,-21],'#ffffffdd',3.6);dot(13,13,2.6,'#ffffff99');pop()}
 if(act&&u>.35){push(cx,cy,tilt*.6,k*d,k);held(act,sd);pop()}
 A.forEach((e,i)=>hand(e[2],e[3],e.a,k))
 return A}
// ---------- Places and ways ----------
let ZERO=1 // 1: nothing holds you down
const podOf=q=>typeof q==='string'?STN[q][0]:typeof q==='function'||q[0]==='x'?null:q[0]
const pos0=(q,t=T)=>typeof q==='string'?stBall(q):typeof q==='function'?q(t):q[0]==='x'?[q[1],q[2]]:(()=>{const p=pod(q[0]);return[p[0]+(q[1]||0),p[1]+(FL[q[0]]??48)-1-(q[2]||0)]})()
const placeAt=(n,q,t=T)=>{const p=pos0(q,t);if(ZERO&&typeof q!=='string'&&typeof q!=='function'){const s=ALL.indexOf(n);return[p[0]+4*sin(t*.8+s),p[1]-13+7*sin(t*1.1+s*2)]}return p}
const mid=k=>()=>{const p=pod(k);return[p[0],p[1]+20]},hubP=()=>[0,22],doorOut=()=>[LX-120,20],lockIn=()=>[LX,22],neckIn=()=>[-96,22]
const inward=k=>k==='core'?[hubP]:k==='lock'?[lockIn,neckIn]:[mid(k),hubP]
function way(a,b,o){const A=podOf(a),B=podOf(b);if(o?.direct||A===B)return[];const out=A?inward(A):[doorOut,lockIn,neckIn],inn=B?inward(B).slice().reverse():[neckIn,lockIn,doorOut];const w=[...out,...inn];return w.filter((f,i)=>f!==w[i-1])}
const plen=(P)=>{let s=0;for(let i=1;i<P.length;i++)s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
const VR=190,VF=330
// the job everybody comes home to
const HOMEJ={ca:['valve','valve'],in:['plant'],eg:[['garden',-2,58],'bub'],gb:['scope'],fr:['dial'],de:['lever'],jp:['desk'],us:['bench'],pl:['crank'],it:['stove'],mx:['reel'],kr:['prep'],se:['brake'],br:[['core',0],'drum'],vn:['plant2'],ph:[['bunk',-46,34],'sleep'],au:[['bunk',30,0],'hammer'],ng:['pump'],sa:[['sun',0,60],'tablet'],co:[['bots',0,8],'weld'],ar:[['lens',0,-2],'wrench'],th:[['mess',0,62],'tray'],id:['flood'],za:[['bunk',-24,0],'tea'],tr:['panel']}
const EARLY={it:[['core',30],'tray'],us:['bench'],mx:['reel'],kr:['prep'],se:['brake'],tr:['panel']},LATE={mx:[['bots',0,60],'tablet'],se:[['mess',4,0],'tea'],ng:[['garden',2,2],'pack'],id:[['core',26,58],'tablet']}
const homeOf=(n,lv)=>{const h=lv.L>13&&LATE[n]?LATE[n]:lv.L<7&&EARLY[n]?EARLY[n]:HOMEJ[n],k=podOf(h[0]);return PODS[k]&&lv.L>=PODS[k][0]&&lv.L<=(PODS[k][1]??99)&&!(lv.away||[]).includes(k)?h:[['core',(ALL.indexOf(n)%5-2)*22,50],'tablet']}
const SPARE=['wave','wrench','tea','tablet','hammer','drink','cheer','phone']
function track(n,lv){ // -> [{t0,t1,a,b,via,k,act,mood,st,d,o}]
 const o=[],sc=lv.crew?.[n],sd=ALL.indexOf(n);let t=-6,at
 const stay=(t1,act,mood,d,op)=>{if(t1>t)o.push({t0:t,t1,a:at,b:at,k:'act',act,mood,st:typeof at==='string'?at:0,d,o:op});t=max(t,t1)}
 const go=(to,act,mood,op)=>{const q0=T;T=max(0,t);const via=way(at,to,op),P=[placeAt(n,at),...via.map(f=>f()),placeAt(n,to)],same=podOf(at)&&podOf(at)===podOf(to),k=same&&!lv.zero?'run':'fly',D=plen(P);T=q0;const dt=op?.dt??D/(op?.v??(k==='run'?VR:VF));if(dt>.04)o.push({t0:t,t1:t+dt,a:at,b:to,via,k,act,mood,o:op,fast:op?.v>500});t+=max(dt,.001);at=to}
 if(sc){at=sc[0][1];t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){const p=sc[i-1];stay(q[0],p[2],p[3],p[4],p[5]);if(q[5]?.jump){at=q[1]}else go(q[1],q[5]?.carry??(['pack','bub','tray','tow'].includes(q[2])?q[2]:0),q[3],q[5])}}const l=sc.at(-1);stay(1e4,l[2],l[3],l[4],l[5]);return o}
 const h=homeOf(n,lv);at=h[0];const st=typeof at==='string',main=h[1]&&!st?h[1]:0;t=-4-5*rand(sd*3+lv.L);let i=floor(4*rand(sd+lv.L*7))
 while(t<lv.dur+3){const w=5+5*rand(sd*9+i*5+lv.L);stay(t+w,st?0:main,0,sd%2?1:-1);if(i%4===3&&!lv.calm&&podOf(at)!=='core'){const back=at;go(['core',(sd%3-1)*26,14+(sd%2)*30],0,0);stay(t+.7,'pack',3,1);go(back,'pack',0)}else if(!st&&i%2){stay(t+2.6+rand(sd+i),SPARE[(sd+i)%SPARE.length],3,i%4?1:-1)}i++}
 return o}
function segI(q,t){let i=0;while(i<q.length-1&&q[i+1].t0<=t)i++;return i}
function legAt(n,s,t){const P=[placeAt(n,s.a,t),...(s.via||[]).map(f=>f()),placeAt(n,s.b,t)];const D=plen(P),u=sat((t-s.t0)/max(.001,s.t1-s.t0));let z=D*(s.fast?u:E(0,1,u)*.35+u*.65);for(let i=1;i<P.length;i++){const l=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(z<=l||i===P.length-1){const q=l?min(1,z/l):1;return[mix(P[i-1][0],P[i][0],q),mix(P[i-1][1],P[i][1],q),P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]]}z-=l}return[...P[0],0,0]}
function faceOf(n,q,i,t){const s=q[i];if(s.st)return STN[s.st][3];if(s.k!=='act'){if(s.dir===undefined){const q0=T,m=s.t0+.5*(s.t1-s.t0),p=placeAt(n,s.b,s.t1),a=placeAt(n,s.a,s.t0);T=q0;s.dir=abs(p[0]-a[0])>24?(p[0]<a[0]?-1:1):typeof s.b==='string'?STN[s.b][3]:i>0?faceOf(n,q,i-1,s.t0-.01):1}return s.dir}if(s.d)return s.d;return i>0?faceOf(n,q,i-1,q[i-1].t1-.01):1}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;const i=segI(q,t),s=q[i],sd=ALL.indexOf(n);let x,y,dy=0;if(s.k==='act')[x,y]=placeAt(n,s.a,t);else{const g=legAt(n,s,t);x=g[0];y=g[1];dy=abs(g[3])>abs(g[2])?sign(g[3]):0}
 const out=s.k!=='act'?(x<LX-60&&(!podOf(s.a)||!podOf(s.b))):!podOf(s.a),so=s.o?.suit,z=ZERO||s.k==='fly'
 const m={x,y,k:s.k,act:s.act,mood:s.mood,st:s.st,d:faceOf(n,q,i,t),t0:s.t0,suit:so??(out?1:0),tilt:(s.o?.tilt??0)+(z&&s.k==='act'&&!s.st?.1*sin(t*.7+sd):0),hands:s.o?.hands,ns:s.a&&(s.a[2]>4)};let v=m
 for(let j=i-1;j>=0&&j>=i-5;j--){const p=q[j];v.prev={k:p.k,act:p.act,mood:p.mood,st:p.st,d:faceOf(n,q,j,p.t1-.01),t0:p.t0,hands:p.o?.hands};v=v.prev}return m}
const sign=v=>v<0?-1:1
// ===================== The drifters: zombies in fishbowl helmets, floating in from every side =====================
COAT.void=['#4a5ac8',.3];COAT.dust=['#c87a5a',.3];COAT.frozen=['#9ae8ff',.5];COAT.slime=['#8aff5a',.38]
const ZK=[104,104,104,150,70,120] // 0-2 drifters · 3 brute · 4 crawler · 5 one riding a rock
function drifter(k,i,h,o={}){ // (0,0) = its middle, facing left
 const im=n=>o.coat?coated(n,o.coat):I[n],ph=T*2.2+i*1.3
 if(k===5){rock(8,44,44,T*.5+i,i);push(0,-22);drifter(i%3,i,h*.86,o);pop();return}
 if(k===4){const g=im(sin(ph*2)>0?'cr0':'cr1'),w=h*g.width/g.height;push(0,0,-.3+.15*sin(ph));c.drawImage(g,-w/2,-h/2,w,h);pop();fish(-w*.36,-h*.2,h*.33);return}
 const n=k===3?'br'+(sin(ph)>0?0:1):o.grab?(sin(T*8+i)>0?'cl0':'cl1'):'z'+k+(floor(ph*1.2)%6),g=im(n),w=h*g.width/g.height;push(0,0,(o.grab?-.1:-.34)+.12*sin(ph*.8));bend2(g,w,h,ph,o.shake);pop();const a=(o.grab?-.1:-.34)+.12*sin(ph*.8);fish(sin(a)*h*.33-cos(a)*w*.05,-cos(a)*h*.33,h*(k===3?.2:.21))}
const bend2=(g,w,h,ph,sh)=>{c.translate(0,h*.5);bend(g,w,h,v=>h*(.05*sin(ph*1.7)*(1-v)*(1-v))+(sh??0)*sin(T*83+v*4))}
function fish(x,y,r){dot(x,y,r,'#bff4ff30',K,2.6);dot(x,y,r-2.4,null,'#dffaff99',1.6);curve([x-r*.6,y-r*.45,x-r*.2,y-r*.78,x+r*.25,y-r*.8],'#ffffffcc',2.6);pathL([x+r*.2,y+r*.1,x+r*.5,y-r*.1,x+r*.55,y+r*.3],'#ffffffaa',1.6)}
// waves: {from,to,gap,mix,on:[pods],orb:0..1 share caught by light on the way,hold:s they cling,how,v,side:[a0,a1] degrees,far}
function simulate(lv){const Z=[],shots=[];let id=0;const q0=T,w0=[RING,ROT,LX,PST];L=lv.L
 for(const w of lv.horde||[]){let t=w.from,j=0;while(t<w.to){const s=id*7+lv.L*31,on=(w.on||['core']),k=on[id%on.length],kind=(w.mix||[0,1,2])[floor(rand(s)*97)%(w.mix||[0,1,2]).length];applyState(lv,max(0,t));const pa=k==='core'?0:podAng(k),sp=w.side?mix(w.side[0],w.side[1],rand(s+1))*PI/180:k==='core'?mix(-2.6,2.6,rand(s+1)):pa+(rand(s+1)-.5)*(w.sp??1.5);
   const v=(w.v??200)*(.8+.45*rand(s+2)),D=w.far??1080,trav=D/v,z={id:id++,k:kind,t0:t,ta:t+trav,on:k,a:sp,D,h:ZK[kind]*(.92+.16*rand(s+3)),sd:s,sw:(rand(s+4)-.5)*120,coat:w.coat,bow:(rand(s+6)-.5)*.5}
   const orb=rand(s+5)<(w.orb??.6);z.tk=orb?t+trav*(.5+.42*rand(s+8)):t+trav+(w.hold??3)*(.5+.9*rand(s+9));z.how=orb?'orb':(w.how??'fling');if(w.stop&&z.tk>w.stop){z.tk=max(w.stop+rand(s)*.5,t+.3);z.how=w.stopHow??'fling'}if(w.from>-1&&0)0;Z.push(z)
   t+=w.gap*(.6+.8*rand(s+11));j++}}
 T=q0;[RING,ROT,LX,PST]=w0
 // the shield turns them back
 for(const z of Z)if(lv.shieldT){for(let u=.1;u<1;u+=.04){const t=mix(z.t0,z.ta,u);if(t>=z.tk)break;if(t<0||lv.shieldT(t)<.7)continue;applyState(lv,t);const p=zpos(z,t);if(hypot(p[0]+50,p[1])<shieldR(atan2(p[1],p[0]+50))+20){z.tk=t;z.how='bounce';z.hx=p[0];z.hy=p[1];break}}}
 applyState(lv,0);const tl=tulips();if(tl.length)for(const z of Z)if(z.how==='orb'&&z.tk>.4){shots.push({t0:z.tk-.42,t:z.tk,z,g:0})}
 shots.sort((a,b)=>a.t0-b.t0);shots.forEach(s=>{applyState(lv,s.t0);const p=zpos(s.z,s.t);let b=0,m=1e9;tl.forEach((q,i)=>{const e=tulAt(q),d=hypot(e[0]-p[0],e[1]-p[1])+(da(atan2(p[1]-e[1],p[0]-e[0]),e[2])**2)*160;if(d<m){m=d;b=i}});s.g=b;s.x=tulAt(tl[b])[0]})
 return{Z,shots,tl,kills:Z.map(z=>z.tk).filter(t=>t>0&&t<lv.dur).sort((a,b)=>a-b),hits:Z.filter(z=>z.how==='bounce'&&z.hx!==undefined).map(z=>[z.tk,z.hx,z.hy])}}
function zpos(z,t){const e=edge(z.on,z.a+(z.on==='core'||!RING?0:0),z.k===3?52:38),u=sat((t-z.t0)/(z.ta-z.t0)),r=z.D*(1-u),a=z.a+z.bow*(1-u),s=z.sw*sin(u*PI);return[e[0]+r*cos(a)-sin(a)*s,e[1]+r*sin(a)+cos(a)*s]}
function drawZ(z,front){const t=T;if(t<z.t0||t>z.tk+1.9)return;const cl=z.t0,at=min(t,z.tk),p=zpos(z,at),q=t-z.tk,grab=at>=z.ta-.05;if((z.id%3===0)!==!front&&!grab)return;if(grab&&!front)return
 const cx=pod(z.on)[0],d=p[0]<cx?-1:1 // sprites face left
 const X=960+(p[0]-cam.x)*cam.z;if(q<0&&(X<-240||X>2160))return
 if(q<=0){push(p[0]+(grab?2*sin(t*11+z.id):0),p[1],0,d,1);drifter(z.k,z.id,z.h,{coat:z.coat,grab});pop();if(grab&&sin(t*9+z.id)>.86)sparkleAt(z,p);return}
 if(z.how==='bubble'){const u=min(1,q/.3),Y=p[1]-46*q,X0=p[0]+(p[0]<cx?-1:1)*70*q;if(q<1.6){alpha(1-E(1.2,1.6,q));push(X0,Y,.3*sin(q*3),d*(1-.2*q),1-.2*q);drifter(z.k,z.id,z.h,{coat:z.coat});pop();const r=(z.h*.62)*(.4+.6*u);dot(X0,Y,r,'#8ae8ff33',K,3);dot(X0,Y,r-4,null,'#ffffff99',2.4);curve([X0-r*.6,Y-r*.4,X0-r*.3,Y-r*.7,X0+r*.1,Y-r*.76],'#ffffffdd',5);c.globalAlpha=1}else if(q<1.85)sparks(z.tk+1.6,X0,Y,8,'#bff4ff',{d:.25,v:200});return}
 // knocked away: it tumbles off, shrinks towards the Earth and burns up as a shooting star
 const a0=z.how==='fling'?z.a+1.2:z.a,v=z.how==='orb'?210:380,X1=p[0]+cos(a0)*v*q,Y1=p[1]+sin(a0)*v*q+190*q*q,s=max(.12,1-.5*q);if(q<1.25){push(X1,Y1,(z.id%2?1:-1)*q*(z.how==='orb'?3:6),d*s,s);alpha(1-E(.9,1.25,q));drifter(z.k,z.id,z.h,{coat:z.coat,shake:z.how==='zap'?4:0});pop()}
 if(q>.6){const k=q-.6,l=90*sin(sat(k/1.25)*PI);const dx=cos(a0)*v,dy=sin(a0)*v+380*q,m=hypot(dx,dy);line(X1-dx/m*l,Y1-dy/m*l,X1,Y1,'#ff9a3a',6*(1-k/1.3)+.5);line(X1-dx/m*l*.6,Y1-dy/m*l*.6,X1,Y1,'#fff4c0',2.6);lite(X1,Y1,34,'#ffb04a',1-k/1.3)}
 if(z.how==='orb'){if(q<.5){const r=16+90*q;for(let i=0;i<7;i++){const b=i*TAU/7+z.id;push(p[0]+cos(b)*r,p[1]+sin(b)*r,b);alpha(1-q/.5);blob([-9,0,0,-6,13,0,0,6],['#ffd24a','#ff9ad8','#7af8ff'][i%3],K,2);pop()}lite(p[0],p[1],110,'#ffe07a',1-q/.5)}}}
const sparkleAt=(z,p)=>{const e=edge(z.on,z.a,8);{const q=T-floor(T*4)/4;for(let i=0;i<4;i++){const a=z.a+(i-1.5)*.5;line(e[0]+cos(a)*(8+90*q),e[1]+sin(a)*(8+90*q),e[0]+cos(a)*(16+110*q),e[1]+sin(a)*(16+110*q),'#ffe07a',2.6)}}}
const drawHorde=f=>{for(const z of S.Z)drawZ(z,f)}
function drawTulips(){S.tl.forEach((q,i)=>{if(!has(q[0])||(PST[q[0]]?.k??1)<1)return;const e=tulAt(q);let a=e[2]+.25*sin(T*.8+i),k=0;const sh=S.shots.filter(s=>s.g===i),n=sh.findIndex(s=>s.t0>T-.05),nx=sh[n<0?sh.length-1:n],pv=sh[(n<0?sh.length:n)-1];const aim=s=>{const p=zpos(s.z,s.t);return atan2(p[1]-e[1],p[0]-e[0])};if(nx&&nx.t0>=T-.05){const a1=pv&&T-pv.t0<1.2?aim(pv):a,w=E(max(pv?pv.t0+.05:nx.t0-.6,nx.t0-.6),nx.t0-.05,T);a=a1+da(aim(nx),a1)*w}else if(pv&&T-pv.t0<1.2)a=a+da(aim(pv),a)*(1-E(.5,1.2,T-pv.t0));if(pv&&T-pv.t0<.25)k=1-(T-pv.t0)/.25;if(POW(q[0])<.2)k=0;tulip(e[0],e[1],a,k,1,POW(q[0])<.2?'#4a4668':'#ffd24a')})}
function drawShots(){for(const s of S.shots){const u=(T-s.t0)/(s.t-s.t0);if(u<0||u>1)continue;const e=tulAt(S.tl[s.g]),p=zpos(s.z,s.t),x=mix(e[0],p[0],u),y=mix(e[1],p[1],u)-26*sin(u*PI);for(let i=5;i>=0;i--){const v=max(0,u-i*.045),X=mix(e[0],p[0],v),Y=mix(e[1],p[1],v)-26*sin(v*PI);dot(X,Y,8-i,i?['#ffd24a99','#ff9ad877','#7af8ff66'][i%3]:'#ffffff',i?null:K,2)}lite(x,y,44,'#ffe07a',.95)}}
// ===================== Four big things that live in orbit, four different shapes =====================
function fangs(pts,h,flip=1,co='#fff6d8'){for(let i=0;i<pts.length-1;i++){const [x,y]=pts[i],[u,v]=pts[i+1],a=atan2(v-y,u-x);poly([x,y,u,v,(x+u)/2-sin(a)*h*flip*(i%2?.75:1),(y+v)/2+cos(a)*h*flip*(i%2?.75:1)],co,K,3)}}
function bigEye(x,y,r,o={}){const op=o.open??1,co=o.col||['#fffbe0','#ffd24a','#e8602a'];lite(x,y,r*2.2,co[1],.35*op);dot(x,y,r+4,K);c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();dot(x,y,r,radial(x,y,r,...co));const l=o.look||[0,0];dot(x+l[0]*r*.5,y+l[1]*r*.5,r*(o.pup??.36),K);dot(x+l[0]*r*.5-r*.14,y+l[1]*r*.5-r*.16,r*.13,'#fff');const h=2*r*(1-op);box(x-r-2,y-r-2,2*r+4,h,o.lid||'#5a3a6a',K,3);if(op<1)box(x-r-2,y+r-h*.35,2*r+4,h,o.lid||'#5a3a6a',K,3);c.restore();if(o.brow)line(x-r*1.1,y-r*(1.0-.45*o.brow),x+r*1.1,y-r*(1.0+.45*o.brow),K,9)}
// 1 · DISHFACE: a dead satellite. Its dish is a mouth, its sun panels flap like wings
function dishface(x,y,o={}){
 const d=o.d??1,f=o.flap??sin(T*3.4),op=o.open??(.3+.2*sin(T*4)),hurt=o.hurt??0;push(x,y,(o.rot??0)+.04*sin(T*1.7),d*(o.s??1),o.s??1)
 for(const e of [-1,1]){if(e<0?o.noL:o.noR)continue;push(-70+6*sin(T),e*96,e*(.35+.3*f)-.1);line(0,0,0,e*46,K,17);line(0,0,0,e*46,'#c8b8d0',9);for(let j=0;j<3;j++){push(0,e*(62+j*92),e*.13*f*(j+1));box(-62,e>0?0:-86,124,86,K,null,0,6);box(-56,e>0?5:-81,112,76,vert(e>0?5:-81,76,'#5a8aff','#2a3aa8','#1a1a5a'));for(let i=1;i<4;i++)line(-56+i*28,e>0?5:-81,-56+i*28,e>0?81:-5,'#aac8ff88',2);line(-56,e*43,56,e*43,'#aac8ff88',2);if(hurt>0&&(j+e)%2===0)poly([-20,e*20,8,e*36,-6,e*60,24,e*70],'#0a0a2a',K,2);pop()}pop()}
 // the body: a crumpled gold box
 poly([-150,-92,-40,-108,52,-88,62,84,-48,104,-146,86],grad(-150,-100,200,200,'#ffe08a','#d8903a','#7a3a3a'),K,8);for(let i=0;i<16;i++){const u=-134+rand(i*3)*180,v=-84+rand(i*7)*170;poly([u,v,u+26*rand(i),v-12,u+20,v+16],i%2?'#fff0b055':'#5a203055')}for(const v of [-60,56])for(let i=0;i<6;i++)dot(-130+i*34,v+(i%2)*6,4,'#7a5a4a',K,2)
 box(-128,-28,58,52,'#3a2f5a',K,5,6);for(let i=0;i<3;i++)line(-120+i*16,-18,-120+i*16,14,i===floor(T*3)%3?'#ff5a4a':'#6a5a8a',6)
 // cables that hang and grab. o.a: where the two plugs are, in its own frame
 const H=o.a||[[150+20*sin(T*1.3),150+16*sin(T*1.9)],[40+20*sin(T*1.1+1),190+14*sin(T*1.6)]];H.forEach(([u,v],i)=>{const sx=i?-30:30;const e=limb(sx,80,u,v,o.al??95,o.al??95,[i?-1:.4,1],[13,10,8],['#8a7ab8','#5a4a8a','#2f2458'],{ink:4.5});push(u,v,e.a);box(-4,-17,30,34,'#ff7a5a',K,5,6);for(const q of [-8,8])box(26,q-3.5,17,7,'#ffe07a',K,3,2);pop()})
 // neck and dish: the big round mouth
 box(46,-22,52,44,'#8a7a9a',K,6,6);push(118,0,.06*sin(T*2.3));c.beginPath();c.ellipse(0,0,64,142,0,0,TAU);paint(hor(-64,128,'#c8b8d8','#fff6ea','#a090b8'),K,9);c.beginPath();c.ellipse(10,0,48,122,0,0,TAU);paint(hor(-38,96,'#8a7ab0','#e8dcf0'),K,4);for(const r of [.75,.5])c.beginPath(),c.ellipse(10,0,48*r,122*r,0,0,TAU),paint(null,'#6a5a9a88',3)
 c.beginPath();c.ellipse(16,20,30+6*op,(34+52*op),0,0,TAU);c.save();paint('#2a0a24',K,6);c.clip();blob([0,60,16,40+20*op,36,60,34,110,2,110],'#e8486a',K,3);c.restore();const N=9,up=[],dn=[];for(let i=0;i<=N;i++){const a=PI*1.08+i*PI*.84/N,b=PI*.92-i*PI*.84/N;up.push([16+(30+6*op)*cos(a),20+(34+52*op)*sin(a)]);dn.push([16+(30+6*op)*cos(b),20+(34+52*op)*sin(b)])}fangs(up,17+8*op,1);fangs(dn,13+6*op,-1)
 pop()
 // two eyes on bent antennas
 for(const [i,ex,ey,r] of [[0,70,-170,31],[1,150,-186,24]]){const u=ex+7*sin(T*2+i*2),v=ey+5*sin(T*2.6+i);curve([90+i*24,-92,ex-14+i*20,-130,u,v],K,15);curve([90+i*24,-92,ex-14+i*20,-130,u,v],'#c8b8d8',7);bigEye(u,v,r,{look:o.look||[.7,.3],open:o.eyes??1,lid:'#8a6a4a',brow:o.angry?(i?-.8:.8):0,col:hurt>.5?['#ffffff','#ff9a8a','#c8203a']:undefined})}
 if(hurt>0)for(let i=0;i<3;i++)if(sin(T*17+i*3)>.4)lightning(-60+i*60,-90+i*40,-20+i*70,40,'#7af8ff',.8*hurt,i,1)
 pop()}
// 2 · FROSTFANG: a comet with a wolf's head, and a tail as long as the sky
function frostfang(x,y,o={}){
 const d=o.d??1,s=o.s??1,op=o.open??.3,m=o.melt??0,run=T*7;push(x,y,o.rot??0);c.scale(d*s,s)
 // tail of gas and ice
 for(let j=0;j<5;j++){const P=[-60,(j-2)*34];for(let i=1;i<9;i++)P.push(-60-i*118*(1-m*.5),(j-2)*(34-i*1.2)+26*sin(T*4-i*.8+j*1.7)*(i/5));const co=['#4a9ae0','#7ad8ff','#e8fcff','#9ae0ff','#5a8ae8'][j];c.globalAlpha=.5*(1-m*.6);curve(P,co,52-6*abs(j-2)*2,.6);c.globalAlpha=1}for(let i=0;i<22;i++){const q=(T*(.7+.5*rand(i))+rand(i*3))%1,X=-80-900*q,Y=(rand(i*7)-.5)*190*(1+.4*q);push(X,Y,T*3+i);alpha((1-q)*(1-m));poly([-10,-5,6,-10,12,4,-4,10],'#eafcff','#4a8ac0',2.6);pop()}
 // mane of crystals
 for(let i=0;i<15;i++){const a=PI*.42+i*PI*1.15/14,l=(150+70*rand(i*5)+14*sin(T*5+i))*(1-.55*m),w=.2;poly([80*cos(a-w)-20,80*sin(a-w)*1.1,l*cos(a)-50,l*sin(a)*.95,80*cos(a+w)-20,80*sin(a+w)],i%2?grad(-150,-120,120,240,'#d8f8ff','#5aa8e0'):grad(-150,-120,120,240,'#ffffff','#8ad0f8'),'#2a5a9a',4)}
 // paws running on nothing
 for(const [i,px] of [[0,10],[1,-40]]){const a=run+i*2.4,u=px+92*cos(a)+30,v=132+34*sin(a);const e=limb(px,60,u,v,62,62,[-1,.2],[30,22,17],['#f4fdff','#a8dcf8','#4a8ac8'],{ink:5});push(u,v,.2);blob([-24,-14,18,-18,34,0,26,18,-22,18],'#f4fdff',K,5,.5);for(let j=0;j<3;j++)poly([14+j*7,8+j*-7,34+j*4,12-j*8,16+j*6,16-j*8],'#4a6ab0',K,2.4);pop()}
 // head
 blob([-86,-70,-20,-104,52,-88,88,-46,84,40,20,92,-66,80,-104,10],grad(-90,-100,150,200,'#ffffff','#bfe8fc','#5a9ad8'),K,7,.5);for(const [ex,ey,q] of [[-42,-92,-.35],[34,-98,.12]]){push(ex,ey,q);poly([-24,10,-8,-78,26,6],grad(-20,-70,40,80,'#ffffff','#8ac8f0'),K,6);poly([-8,2,-4,-48,12,0],'#5a7ac8');pop()}
 const j=op*.75;push(40,30,j);blob([-30,-4,60,2,128,6,140,18,120,34,30,44,-30,34],vert(0,44,'#bfe8fc','#4a8ac8'),K,6,.4);fangs([[128,8],[108,6],[88,5],[68,3],[48,2]],24,-1);pop();if(op>.12){poly([44,22,150,18,40+128*cos(j)-6*sin(j),30+128*sin(j),44,46],'#1a1040');blob([56,34,96,34+30*j,126,40+56*j,96,48+54*j,60,46+20*j],'#e8608a',K,3)}
 blob([20,-40,90,-34,158,-14,172,8,156,24,60,30,10,24],grad(20,-40,140,70,'#ffffff','#d8f4ff','#7ab8e8'),K,6.5,.4);fangs([[52,27],[74,28],[96,27],[118,26],[140,24],[158,18]],30,1);blob([146,-20,172,-18,180,-4,164,6,146,0],'#2a2a5a',K,4);dot(154,-13,4,'#ffffff99')
 bigEye(36,-32,22,{look:o.look||[.7,.1],open:(o.eyes??.72),col:['#ffffff','#5af0ff','#1a7ad8'],lid:'#bfe8fc',brow:-.7,pup:.3});for(let i=0;i<3;i++)curve([90+i*20,2,86+i*20,12,92+i*20,20],'#5a9ad8',3)
 if(m>0)for(let i=0;i<9;i++){const q=(T*1.4+i/9)%1;dot(-60+i*26,70+120*q,8*(1-q)+2,'#8ae0ff',K,2)}
 lite(60,-20,240,'#8ae8ff',.24);pop()}
// 3 · GLOBULA: a living drop of slime. You can see everything it has swallowed
function globula(x,y,o={}){
 const s=o.s??1,sx=(o.sx??1)*s,sy=(o.sy??1)*s,n=22,P=[],w=o.w??1;for(let i=0;i<n;i++){const a=i*TAU/n,r=260*(1+.045*w*sin(T*2.6+i*1.9)+.03*w*sin(T*4.1-i*1.1)+(o.bulge?o.bulge(a):0));P.push(r*cos(a)*sx,r*sin(a)*sy)}
 push(x,y);for(let i=0;i<7;i++){const a=PI*.12+i*PI*.76/6,X=240*cos(a)*sx,Y=236*sin(a)*sy,l=(150+80*rand(i*3))*s,Q=[X,Y];for(let j=1;j<5;j++)Q.push(X+cos(a)*j*18+26*sin(T*2.4+i*1.3-j*.8)*(j/3),Y+j*l/4);curve(Q,K,(27-i%2*6)*s);curve(Q,'#58c84a',(18-i%2*6)*s);curve(Q,'#c8ff7a88',(6)*s)}
 blob(P,(()=>{const R=270*max(sx,sy),g=c.createRadialGradient(-70*sx,-90*sy,20,0,0,R);g.addColorStop(0,o.solid?'#d8ff8a':'#e8ffb055');g.addColorStop(.6,o.solid?'#7ae04a':'#7ae04a66');g.addColorStop(1,o.solid?'#2f8a4a':'#2f8a4aaa');return g})(),K,9,.6)
 for(let i=0;i<11;i++){const q=(T*.13+rand(i*3))%1,a=i*2.4;dot(170*cos(a)*sx*(.4+.6*rand(i)),(170-340*q)*sy*.8,(8+13*rand(i*7))*s,'#eaffb055','#2f8a4a88',2.4)}
 c.save();c.globalAlpha=.7;curve([-190*sx,-110*sy,-120*sx,-190*sy,-10*sx,-214*sy],'#ffffff',20*s);dot(70*sx,-196*sy,11*s,'#fff');c.restore()
 const L0=o.look||[0,.2],eo=o.eyes??1;for(const [i,ex,ey,r] of [[0,-104,-60,46],[1,-2,-96,58],[2,104,-48,38]]){const X=ex*sx+8*sin(T*1.3+i*2),Y=ey*sy+7*sin(T*1.7+i);bigEye(X,Y,r*s,{open:eo,look:L0,lid:'#58b84a',col:['#ffffff','#ffe0f0','#ff7ab8'],pup:.4});curve([X,Y+r*s,X*.8,Y+r*s+40*s,X*.5,Y+90*s],'#ff9ac888',5*s)}
 const op=o.open??.25,my=66*sy,mw=130*sx,mh=(18+90*op)*sy;blob([-mw,my-8,-mw*.4,my+4,mw*.4,my+4,mw,my-8,mw*.55,my+mh,0,my+mh*1.18,-mw*.55,my+mh],'#1c4a2a',K,7*s,.5);if(op>.12)blob([-mw*.5,my+mh*.9,0,my+mh*.55,mw*.5,my+mh*.9,0,my+mh*1.1],'#ff7ab8',K,3);const D=[];for(let i=0;i<=7;i++){const u=-1+i*2/7;D.push([u*mw*.86,my-4+10*(1-u*u)])}fangs(D,18*s+16*op*s,1,'#eaffd0');pop()}
// 4 · OLD BREATHLESS: empty, wrinkled and out of breath. It puts its lips on a door and drinks the air, and grows
// fill 0..1 how much air it holds · lips [x,y] where the mouth is · hands [[x,y],[x,y]] what it holds on to · flow -1..1 which way the air runs
function breathless(x,y,o={}){
 const f=o.fill??0,R=mix(150,430,f),w=1-f,d=o.d??1,n=40,P=[],strain=sat((f-.72)/.28),hv=.02*sin(T*(1.6+3*f));push(x,y,o.rot??0)
 const rr=a=>{const wr=w*w*.17*(sin(a*7+1)+.6*sin(a*13+2)+.5*sin(a*19));return R*(1+hv+wr*(.75+.25*sin(T*1.5+a*3))+.012*strain*sin(T*31+a*9))}
 // tattered fins
 for(const e of [-1,1]){const q=.4*sin(T*(3+6*f)+e);push(-d*R*.55,e*R*.62,e*(.4+q));for(let i=0;i<4;i++)poly([0,0,-d*(70+20*i),e*(26+i*32),-d*(36+22*i),e*(50+i*36)],i%2?'#8a4a9a':'#a85ab0',K,5);pop()}
 for(let i=0;i<n;i++){const a=i*TAU/n,r=rr(a);P.push(r*cos(a)*(1-.06*w),r*sin(a)*(1+.16*w))}
 blob(P,(()=>{const g=c.createRadialGradient(-R*.35,-R*.45,R*.08,0,0,R*1.12);const A=f>.6?['#ffd0e8','#e070b0','#7a2a7a']:['#d090c8','#8a4a94','#3a1c58'];g.addColorStop(0,A[0]);g.addColorStop(.5,A[1]);g.addColorStop(1,A[2]);return g})(),K,10,.7)
 // wrinkles close as it fills
 for(let i=0;i<13;i++){const a=i*TAU/13+.2,l=w*R*.6;if(w<.06)break;curve([rr(a)*.94*cos(a),rr(a)*.98*sin(a),(R*.94-l*.5)*cos(a+.14),(R*.94-l*.5)*sin(a+.14),(R*.92-l)*cos(a+.02),(R*.92-l)*sin(a+.02)],'#2a1040',3+7*w)}
 // stretch marks, patches and stitches appear when it is too full
 for(const [a,q,sz] of [[-2.2,.62,46],[.9,.66,58],[2.4,.6,40]]){const X=R*q*cos(a),Y=R*q*sin(a),z=sz*(.6+.7*f);push(X,Y,a);box(-z/2,-z/2,z,z,a>0?'#5ab8a8':'#ffb04a',K,5,6);for(let i=0;i<4;i++)for(const e of [-1,1]){line(-z*.36+i*z*.24,e*z/2-6,-z*.36+i*z*.24,e*z/2+6,K,3.4);line(e*z/2-6,-z*.36+i*z*.24,e*z/2+6,-z*.36+i*z*.24,K,3.4)}pop()}
 if(strain>0)for(let i=0;i<7;i++){const a=i*TAU/7+.5,P2=[];for(let j=0;j<5;j++)P2.push((R*(.95-j*.13))*cos(a+.05*sin(j*2+i)),(R*(.95-j*.13))*sin(a+.05*sin(j*2+i)));curve(P2,'#ffd0f0',2+3*strain)}
 // a crown of dead aerials
 for(let i=0;i<5;i++){const a=-PI/2+(i-2)*.3+.08*d,b=rr(a)*.98,l=(54+30*(i%2))*(1+.3*f);line(b*cos(a),b*sin(a),(b+l)*cos(a),(b+l)*sin(a),K,13);line(b*cos(a),b*sin(a),(b+l)*cos(a),(b+l)*sin(a),'#c8c0d8',6);dot((b+l)*cos(a),(b+l)*sin(a),9,i%2?'#ff5a4a':'#ffd24a',K,4);if(sin(T*3+i)>.5)lite((b+l)*cos(a),(b+l)*sin(a),36,'#ff5a4a',.8)}
 pop()
 // arms: long, thin, with sucker fingers
 const HD=o.hands||[[x+d*R*1.5,y-R*.9],[x+d*R*1.4,y+R]];const ARM=i=>{const e0=i?1:-1,sx=x+d*R*.42,sy=y+e0*R*.62,[u,v]=HD[i],D=hypot(u-sx,v-sy),l=max(170,D*.56);rigKey='bre'+i;const e=limb(sx,sy,u,v,l,l,[-d*.3,e0],[34,25,19],f>.6?['#ffb0dc','#c860a0','#6a2468']:['#b878b8','#7a3f86','#32184c'],{ink:6});rigKey=null;push(u,v,e.a);for(let j=0;j<4;j++){const q=(j-1.5)*.42+.05*sin(T*3+j),X=46*cos(q),Y=46*sin(q);line(6*cos(q),12*sin(q),X,Y,K,22);line(6*cos(q),12*sin(q),X,Y,'#c878b8',13);dot(X,Y,13,'#ffb0dc',K,4);dot(X,Y,5.5,'#7a2a6a')}dot(0,0,22,'#a858a0',K,5);pop()};ARM(0);ARM(1)
 // the trunk: what it swallows can be seen going down
 const bx=x+d*R*.72,by=y+R*.12,[lx,ly]=o.lips||[bx+d*150,by+60+20*sin(T*2)],sag=o.taut?10:60*sin(T*1.1)*.4+44,N=20,Q=[],flow=o.flow??0;for(let i=0;i<=N;i++){const u=i/N,k=1-u;Q.push([k*k*bx+2*k*u*((bx+lx)/2)+u*u*lx,k*k*by+2*k*u*((by+ly)/2+sag)+u*u*ly])}
 const TW=u=>mix(R*.3,34,sat(u*1.5))+(abs(flow)>.05?17*abs(flow)*max(0,sin((u*3+T*2.4*(flow>0?1:-1))*TAU)):3*sin(u*30+T*2));for(const [ex,q] of [[7,K],[0,null]])for(let i=0;i<=N;i++)dot(Q[i][0],Q[i][1],TW(i/N)+ex,q||(i%2?(f>.6?'#e884c0':'#9a5aa4'):(f>.6?'#c8609c':'#7a4088')))
 if(abs(flow)>.05)for(let i=0;i<5;i++){const u=((i/5+T*.8*(flow>0?-1:1))%1+1)%1,q=Q[floor(u*N)];lite(q[0],q[1],60,'#7af8ff',.8*abs(flow))}
 {const p=Q[N],q=Q[N-2],a=o.taut?(d>0?0:PI):atan2(p[1]-q[1],p[0]-q[0]);push(p[0],p[1],a);const m=o.pop??1;c.beginPath();c.ellipse(8,0,20,62*m,0,0,TAU);paint('#ff9ac8',K,7);c.beginPath();c.ellipse(15,0,11,46*m,0,0,TAU);paint('#2a0a24',K,4);for(let i=0;i<8;i++){const b=i*TAU/8;poly([15+10*cos(b),44*m*sin(b),15+10*cos(b+.5),44*m*sin(b+.5),15+4*cos(b+.25),27*m*sin(b+.25)],'#fff6d8',K,2.4)}pop()}
 // eyes: half shut and tired when empty, popping out when full
 const ex=x+d*R*.3,ey=y-R*.34,es=mix(38,66,f),lk=o.look||[d*.7,.2];for(const [q,m] of [[-1,1],[1,.8]]){const X=ex+q*es*1.18+(q<0?0:8),Y=ey+(q>0?-8:0)+3*sin(T*2+q);bigEye(X,Y,es*m*(1+.12*strain),{open:o.eyes??mix(.55,1,f),look:lk,lid:f>.6?'#c8609c':'#6a3478',col:strain>.4?['#ffffff','#ffd0d0','#ff5a6a']:['#fffbe0','#ffe07a','#e88a2a'],pup:mix(.4,.2,f),brow:o.scared?-.0:q*-.7*(o.angry??1)})}
 if(o.sweat)for(let i=0;i<4;i++){const q=(T*1.6+i/4)%1;dot(ex+(i-1.5)*60,ey-es*1.6+90*q,8*(1-q)+3,'#9ae8ff',K,2.4)}}
// ===================== The story =====================
const LV=[],JOIN={};for(const n of ALL)JOIN[n]=99
const plate=(t,a,b,s,x=960,y=950,col)=>{const k=E(a,a+.25,t)*(1-E(b-.25,b,t));if(k<=0)return;c.font='54px '+F1;const w=c.measureText(s).width+120;push(x,y+60*(1-k));alpha(k);plaque(-w/2,-50,w,96,col||['#1fa08a','#14526a']);label(s,0,2,54,'#fff',K,10,'center',F1);pop()}
// a round glass capsule that brings people. d: which way its nose points
function capsule(x,y,o={}){const co=o.col||'#ff72a4',d=o.d??1;push(x,y+4*sin(T*1.6+x*.01),(o.rot??0)+.03*sin(T*1.3));c.scale(d*(o.s??1),o.s??1);if(o.v>0)for(let i=0;i<4;i++){const q=(T*3.4+i/4)%1;puff(-70-100*q*o.v,6*sin(i*2),20+30*q,i,.6*(1-q))}
 poly([-64,-34,-92,-46,-86,0,-92,46,-64,34],'#fff6ea',K,5);blob([-70,-34,-20,-52,40,-46,78,-16,78,16,40,46,-20,52,-70,34],vert(-52,104,lit(co,.35),co,lit(co,-.4)),K,6,.5);dot(6,-6,41,'#bfeaff',K,6);dot(6,-6,41,vert(-46,82,'#1f3f8a','#4a9ae0'))
 c.save();c.beginPath();c.arc(6,-6,39,0,TAU);c.clip();c.scale(d,1);(o.crew||[]).forEach(([n,u,m],i)=>ball(n,(6+u)*d,24,20,o.face?.[i]??d,{mood:m??0,ns:1}));c.restore();curve([-22,-26,-6,-38,14,-40],'#ffffffcc',6);box(66,-19,14,38,'#ff7a5a',K,4,4);dot(-46,0,6,o.lamp===2?'#ff3a4a':'#4affa0',K,2.6);pop();if(o.lamp)lite(x-46*d,y,50,o.lamp===2?'#ff3a4a':'#4affa0',.7)}
const arrive=(t,t0,t1,x0,x1)=>x1+(x0-x1)*(1-E(t0,t1,t))
const sosRings=(t0,x,y,n=3,col='#ff6a5a')=>{for(let i=0;i<n;i++){const q=T-t0-i*.5;if(q>0&&q<1.5)dot(x,y,30+420*q,null,col,9*(1-q/1.5))}}
// stones from the dark: they come in, and break on the shield if it is up. w: {from,to,gap,on:[pods],from side}
const stones=(w,t)=>{for(let i=0;w.from+i*w.gap<w.to;i++){const t0=w.from+i*w.gap+.3*rand(i*7),q=t-t0;if(q<-1.3||q>1.6)continue;const k=w.on[i%w.on.length];if(!has(k))continue;const a=(w.a??-.9)+(rand(i*3)-.5)*(w.sp??1.1),e=edge(k,a,6),r=20+16*rand(i*5),up=S.lv.shieldT?.(t0)>.6;let D=0;if(up){for(D=0;D<900;D+=8){const x=e[0]+D*cos(a),y=e[1]+D*sin(a);if(hypot(x+50,y)>shieldR(atan2(y,x+50)))break}}const hx=e[0]+D*cos(a),hy=e[1]+D*sin(a);
 if(q<0){const u=-q/1.3;rock(hx+cos(a)*1300*u,hy+sin(a)*1300*u,r,t*3+i,i);if(u<.5){push();alpha(.4);line(hx+cos(a)*(1300*u+30),hy+sin(a)*(1300*u+30),hx+cos(a)*(1300*u+150),hy+sin(a)*(1300*u+150),'#ffe6c0',r*.5);pop()}}
 else if(up){for(let j=0;j<3;j++)dot(hx,hy,20+150*q*(1-j*.2),null,['#fff','#ffe07a','#ff9af0'][j],max(.1,6*(1-q)));for(let j=0;j<10;j++){const b=a+(rand(j+i)-.5)*2.6;dot(hx+cos(b)*280*q*(.5+rand(j)),hy+sin(b)*280*q*(.5+rand(j)),max(.1,7*(1-q/1.2)),['#ffd24a','#7af8ff','#ff9ad8'][j%3],q<1?K:null,2)}if(q<.3)lite(hx,hy,150,'#ffe07a',1-q/.3)}
 else{bits(t0,hx,hy,8,['#a88a9a','#6a5270','#fff6ea'],{a,sp:2.4,v:260});sparks(t0,hx,hy,10,'#fff2b8')}}}
const wave=(t0,x,y,col='#7af8ff',R=900,D=1.3)=>{const q=T-t0;if(q<0||q>D)return;const r=R*(1-exp(-2.6*q));for(let j=0;j<3;j++)dot(x,y,max(1,r-j*26),null,[col,'#ffffff',col][j],(16-4*j)*(1-q/D))}
const sunray=(x,y,u,v,w0,w1,k)=>{if(k<=0)return;const a=atan2(v-y,u-x)+PI/2;adding(()=>{for(const [m,al] of [[1,.3],[.6,.4],[.25,.6]]){c.globalAlpha=al*k;poly([x+cos(a)*w0*m,y+sin(a)*w0*m,u+cos(a)*w1*m,v+sin(a)*w1*m,u-cos(a)*w1*m,v-sin(a)*w1*m,x-cos(a)*w0*m,y-sin(a)*w0*m],'#ffe88a')}c.globalAlpha=1})}
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'dawn',cam:[[0,0,0,1]],hook:[
 [13,30.2,2.15,{cam:q=>{const k=E(.1,2.1,q);return[-690+2.6*sin(q*41),6+2.2*sin(q*53+1),mix(2.05,3.35,k)]}}],
 [9,19.6,2,{cam:q=>{const p=chain(19.6+q);return[(p.us[0]+p.au[0])/2+14,(p.us[1]+p.au[1])/2+14,mix(2.9,3.7,E(0,.7,q))-.9*E(.85,1.9,q)]}}],
 [1,33.4,2,{sil:'#ff9a8a',cam:q=>[-70,-30,1.75+.05*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,36,2,{sil:'#5af0ff',cam:q=>[-60,-20,1.1+.03*q],title:'LEVEL 10 ?',ask:[980,590]}],
 [14,5,2.2,{sil:'#ffb04a',cam:q=>[-80,-10,1.0-.03*q],title:'LEVEL 14 ?',ask:[980,590]}],
 [15,14,1.95,{sil:'#201018',cam:q=>[60,-170,.9],title:'LEVEL MAX ?',eyes:(q,op)=>{hookEye(690-8*q,430,120+8*q,op*.9,['#ffffff','#ffe07a','#e8602a'],-.16,[.2,.1]);hookEye(1230+8*q,430,92+8*q,op*.9,['#ffffff','#ffe07a','#e8602a'],.16,[-.2,.1])}}]],
 sfx:[[.05,'creak'],[.3,'alarmx'],[.8,'grind'],[1.5,'creak'],[2.15,'whoosh'],[2.5,'n_heart'],[3,'n_snap'],[3.3,'steam'],[4.15,'thud'],[4.4,'drumfist'],[6.15,'thud'],[6.4,'drumfist'],[8.15,'thud'],[8.4,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'ONE SMALL CAN',L:1,dur:40,pal:'dawn',news:['ca'],
 cam:[[0,30,-6,2.5],[4.6,-10,-4,2.55],[7,-60,-10,1.5],[13,-40,0,1.35],[17.4,30,-20,2.0],[25,10,0,2.35],[29,-60,-6,1.9],[33,-160,-30,1.12],[40,-240,-20,1.05]],
 crew:{ca:[[-3,['core',22],'drink',3,-1],[5.7,['core',-46,14],'scared',1,-1],[8.4,'panel',0,2],[17.9,['core',34,46],'reachout',1,1],[27.6,'panel',0,1],[31,['core',-20,10],'wave',1,-1],[36,['core',-40,16],'cheer',3,-1]]},
 horde:[{from:3.2,to:15,gap:.95,mix:[0,1,2,0,4],v:210,orb:.72,hold:4.5,side:[-160,160],far:1100},{from:15,to:33,gap:.62,mix:[0,1,2,4,5],orb:.55,hold:7,v:230,stop:0,side:[-150,150]}].map(w=>({...w,stop:undefined})),
 air:t=>mix(.97,.9,sat(t/17))-.55*E(17.6,31,t),lock:t=>({out:0,in:0,lamp:t>28?'r':'g'}),alarm:t=>E(17.6,18,t),
 pst:t=>({core:{crack:E(17.5,17.8,t),cx:58,cy:-58,rot:.05*sin(t*9)*exp(-max(0,t-17.5)*1.6)*(t>17.5?1:0)}}),
 warn:[[18.2,'THE AIR IS LEAKING!',0,300],[29.8,'S.O.S.!',0,300]],
 lines:[[2.9,'ca','Best view in the world.',2],[6,'ca','Who knocks... out HERE?',2],[10,'ca','Sorry! We are closed!',2],[14.6,'ca','So, so sorry!',1.7],[19.4,'ca','My air! That is ALL my air!',2.1],[24,'ca','One hand is not enough.',2],[31.6,'ca','HELLO? ANYBODY?',2],[36.4,'ca','Lights! I see LIGHTS!',2.2]],
 shake:[[5.4,6],[17.5,22]],
 mid(t){if(t>16.2&&t<17.5){const k=(t-16.2)/1.3;rock(mix(1100,90,k),mix(-700,-100,k),34,t*4,3)}bits(17.5,92,-92,9,['#a88a9a','#6a5270','#fff6ea'],{v:330});sparks(17.5,92,-92,16,'#fff2b8',{v:420});if(t>17.6)leak(80,-84,-.8,E(17.6,17.9,t)*(t>18.8&&t<27.6?.45:1));sosRings(29.6,-254,-82);sosRings(32,-254,-82);
  if(t>34){const x=arrive(t,34,42,-1500,-420);capsule(x,60,{crew:[['in',-14,3],['eg',14,3]],v:1,lamp:1})}},
 sfx:[[1,'drip'],[5.4,'n_heart'],[5.6,'thud'],[6.6,'screech'],[17.5,'crash'],[17.8,'steam'],[20,'steam'],[23,'steam'],[28,'n_switch'],[29.6,'horn'],[32,'horn'],[34.6,'engine']]})
// ---------- 2 ----------
const door=(t,L0)=>{const o={out:0,in:0};for(const [k,a,b] of L0){const v=E(a,a+.45,t)*(1-E(b-.45,b,t));o[k]=max(o[k],v)}return o} // [which door, opens, shut again]
LV.push({num:'2',title:'SOMETHING GREEN',L:2,dur:45,pal:'day',news:['in','eg'],join:{in:5.4,eg:5.7},
 cam:[[0,-130,0,1.5],[3.4,-230,0,1.9],[8,-120,0,2.0],[10.4,-40,-30,1.1],[15,-60,-90,1.5],[18.6,-100,-180,2.3],[23,-40,-60,1.25],[31,-90,-120,1.7],[36,-30,-40,1.0],[41,-20,-20,1.5],[45,-20,-40,1.35]],
 pst:t=>{const k=E(9.4,15,t);return{garden:{dx:760*(1-k),dy:-420*(1-k),cut:t<15.2?1:0,rot:.25*(1-k)*sin(t*2)+.05*sin(t*18)*exp(-max(0,t-15.1)*2)*(t>15.1?1:0),wobble:1}}},
 lock:t=>door(t,[['out',3.6,6.3],['in',7,9.2]]),air:t=>.35-.24*E(2,14.8,t)+.86*E(15.6,27,t),flow:t=>E(15.2,17,t),airp:(k,t)=>k==='garden'?1:t<15.6?.35-.24*E(2,14.8,t):mix(.1,1,E(15.6,21,t)),
 crew:{ca:[[-3,['core',-44,16],'scared',1,-1],[4,['core',-30,16],'wave',1,-1],[9.4,['core',-36,20],'cheer',3,-1],[14,'panel',0,0],[27.4,'panel',0,1],[37,['core',10,14],'drink',3,1]],
  in:[[3.6,['x',-350,30],0,3,1],[4.9,['lock',-22],'wave',3,1],[8,['core',36,14],'cheer',3,-1],[13,['core',40,30],'point',3,1],[16.6,'plant'],[27,['garden',30,16],'scared',1,1],[34.6,['garden',34,10],'pull',2,1],[38,'plant']],
  eg:[[3.6,['x',-350,30],0,3,1],[5.4,['lock',22],'cheer',3,1],[8.3,['core',0,50],'wave',3,1],[16.9,['garden',-34,40],'bub',3,-1],[27,['garden',-34,20],'scared',1,-1],[34.4,['garden',-36,14],'push',2,-1],[38,['garden',-10,58],'cheer',3,1]]},
 hide:(n,t)=>n!=='ca'&&t<(n==='in'?4.5:5),
 horde:[{from:-3,to:22,gap:1.5,mix:[0,1,2],side:[-70,60],orb:.8,hold:2},{from:16,to:33.6,gap:.42,mix:[0,1,2,4,0,3],on:['garden','garden','garden','core'],sp:3.4,orb:.24,hold:30,stop:35,v:270}],
 qr:[17.2,28],show:[[17.4,'SPHERE GARDEN','plants breathe out, we breathe in',[-245,-300,230,230]]],warn:[[28.2,'THEY WANT THE SALAD!',0,300]],
 lines:[[2.9,'ca','You came! Come in, come in!',1.7],[6.5,'in','One door at a time, please.',1.9],[9.8,'eg','We brought you a plant.',1.8],[12.4,'ca','A... plant?',1.4],[19.6,'in','Now breathe.',1.6],[23.4,'ca','It smells like Tuesday!',1.8],[30.8,'eg','Too much air in here now!',1.8],[33.2,'in','Good. Let it OUT.',1.6],[37.6,'ca','Your salad is very strong.',2],[41.6,'eg','Is it raining?',1.7]],
 shake:[[4,6],[15.1,14],[35,14]],
 mid(t){const x=t<10?arrive(t,-1,3.4,-1300,-368):-368-900*E(10,13.4,t);capsule(x,6,{crew:t<4.4?[['in',-14,3],['eg',14,3]]:[],v:t<3.4||t>10?1:0,lamp:1,d:t>10?-1:1});if(t>3.8&&t<6.2)leak(-292,0,PI,.35*(1-E(4.6,6.2,t)));if(t>9.4&&t<15.2){const p=pod('garden');for(const d of [-1,1])puff(p[0]+110,p[1]+d*40-20*((t*3)%1),30+40*((t*3)%1),d,.4)}
  sparks(15.1,-66,-100,14,'#7af8ff');if(t>35&&t<37.4){const p=pod('garden');for(let i=0;i<6;i++){const a=-2.4+i*.75;leak(p[0]+100*cos(a),p[1]+100*sin(a),a,E(35,35.2,t)*(1-E(36.6,37.4,t)))}}wave(35,...pod('garden'),'#8affc0',620);if(t>40)stones({from:41.6,to:45,gap:.9,on:['core']},t)},
 sfx:[[1,'engine'],[3.8,'n_door'],[4.2,'steam'],[7,'n_door'],[9.4,'engine'],[15.1,'thud'],[15.4,'poweron'],[18,'win'],[24,'n_swarm'],[28.3,'screech'],[35,'steam'],[35.1,'sonic'],[41.8,'thud'],[42.7,'thud']]})
// ---------- 3 ----------
LV.push({num:'3',title:'CATCH THE LIGHT',L:3,dur:45,pal:'dusk',news:['gb','fr'],join:{gb:15.4,fr:15.8},
 cam:[[0,-40,-30,1.2],[5,-20,-50,1.45],[9.4,40,-60,1.0],[15.4,90,-130,1.55],[18.6,134,-190,2.3],[21,-20,0,.98],[28,-30,-10,1.05],[32.6,-10,-20,1.6],[36,100,-170,2.0],[40,-20,-20,1.05],[45,60,-10,.95]],
 pst:t=>{const k=E(9,15,t);return{lens:{dx:900*(1-k),dy:-360*(1-k),cut:t<15.2?1:0,rot:.3*(1-k)*sin(t*2.4)},garden:{crack:E(4.4,4.6,t),cx:-20,cy:-60},core:{crack:.9*E(7.3,7.5,t),cx:52,cy:-60}}},
 power:(k,t)=>{const f=sin(t*23)>0?1:.5;return t<31?1:t<33?mix(1,.16,E(31,33,t))*f:t<37?(k==='lens'?1:.12):t<37.6?f:k==='lens'?.9:.55},
 shieldT:t=>E(19.6,20.5,t)*(t>33?.86+.14*sin(t*9):1),air:t=>.95-.32*E(4.5,19,t)+.2*E(22,30,t),alarm:t=>E(4.4,4.8,t)*(1-E(20,21,t)),
 crew:{gb:[[9,['lens',-20,10],'scared',1,1],[15.2,'scope'],[28,['lens',-22,16],'tea',3,1],[33.6,'scope']],fr:[[9,['lens',30,10],'brace',1,1],[15.4,'dial'],[23,['lens',30,20],'cheer',3,-1],[31.4,'dial',0,1]],
  ca:[[-3,['core',20,10],'scared',1,1],[4.8,['core',30,50],'reachout',1,1],[10.4,['core',0,16],'phone',1,1],[20.6,['core',-10,20],'cheer',3,1],[27,'panel'],[34,['core',10,14],'phone',1,1]],in:[[-3,'plant'],[4.6,['garden',-30,52],'reachout',1,-1],[21,'plant']],eg:[[-3,['garden',-20,30],'scared',1,-1],[21,['garden',-20,40],'cheer',3,1],[26,['garden',-30,50],'bub']]},
 horde:[{from:-8,to:43,gap:.62,mix:[0,1,2,5,4],on:['core','garden'],sp:2.6,orb:.45,hold:6}],
 show:[[21.6,'LIGHT SHIELD','a bubble made of colours',[-370,-330,660,660]]],warn:[[5.2,'STAR STONES!',0,300],[31.4,'THE LIGHTS ARE GOING OUT!',0,300]],
 lines:[[2.9,'eg','That is not rain.',1.5],[7.6,'ca','Sorry, stop! Sorry, STOP!',1.8],[11.6,'gb','Hold on, please! Prism coming!',2],[16.6,'fr','One crystal. A little light.',1.9],[23.8,'eg','Pretty!',1.4],[26,'gb','And strong. Tea?',1.6],[33.4,'fr','Shield or lights. Not both.',2.2],[38.6,'ca','We need more power.',1.8],[41.8,'in','Then who is THAT for?',1.8]],
 shake:[[4.4,14],[5.8,9],[7.3,14],[8.7,9],[10.1,9],[15.1,8]],
 mid(t){stones({from:4.4,to:29.6,gap:1.4,on:['garden','core','garden']},t);sparks(15.1,70,-104,12,'#7af8ff');if(t>4.6&&t<21)leak(...edge('garden',-1.7,0),-1.7,.5);if(t>7.4&&t<21)leak(84,-84,-.8,.5)},
 far(t){if(t>39){const k=E(39,45,t);push(mix(1500,980,k),-250);const on=sin(t*7)>0;dot(0,0,8,on?'#ff3a4a':'#5a2a3a',K,3);if(on)lite(0,0,90,'#ff3a4a',.9);pop()}},
 sfx:[[2,'whoosh'],[4.4,'crash'],[5.8,'thud'],[7.3,'n_glass'],[8.7,'thud'],[10.1,'thud'],[15.1,'thud'],[19.6,'charge'],[20.5,'sonic'],[31.2,'poweroff'],[37,'n_switch'],[40.4,'drip'],[41.6,'drip'],[42.8,'drip'],[43.6,'n_heart']]})
// ---------- 4 · DISHFACE ----------
const dishAt=t=>{const K0=[[0,1300,-260],[5.4,420,-150],[9,330,-70],[17.6,330,-70],[20,520,-260],[23,120,-560],[25.6,-620,-420],[28,-760,120],[30.2,-300,470],[31.8,160,300],[33,262,196],[36.4,262,196],[37.6,420,420],[41,900,1500]];return[keyed(K0,t,1),keyed(K0,t,2)]}
const PK=t=>E(7.8,8.7,t)*(1-E(17.4,18.4,t))
LV.push({num:'4',title:'DISHFACE',L:4,dur:52,pal:'teal',news:['de','jp'],join:{de:13.6,jp:14},boss:{name:'DISHFACE',hp:[[3.4,1],[24,.92],[33,.7],[36.2,.3],[37.4,.08],[38.4,0]]},
 cam:[[0,60,-40,1.0],[3,300,-90,1.0],[6.6,270,-90,1.35],[9.6,210,-40,1.6],[13,40,-10,1.05],[18.4,200,-80,1.1],[22,60,-190,.82],[27,-240,0,.76],[30.6,20,120,.9],[33.2,190,130,1.35],[38,200,120,1.1],[41.4,130,0,1.4],[46,60,0,1.15],[52,40,0,1.0]],
 pst:t=>{const k=E(10.4,14.8,t);return{sun:{dx:-60*(1-k)+300*(1-k),dy:760*(1-k),cut:t<15?1:0,rot:.2*(1-k)*sin(t*3)},garden:{},core:{}}},
 power:(k,t)=>k==='sun'?1:t<9?1:t<17.4?mix(1,.06,E(9,11,t)):t<42?.3+.2*(sin(t*19)>0?1:0)*(1-E(24,30,t)):mix(.4,1,E(42,42.8,t)),shieldT:t=>.9*(1-E(9,9.8,t))+E(43,44,t),air:t=>.95-.35*E(9,30,t)+.3*E(42,48,t),wingK:t=>E(38.6,41.6,t),alarm:t=>E(9,9.4,t)*(1-E(17,18,t)),
 crew:{de:[[9.8,['sun',-22,10],'phone',2,-1],[15.4,['core',36,20],'point',2,1],[24,'lever'],[36,['sun',26,10],'cheer',3,1],[38.4,t=>[pod('sun')[0]+128,pod('sun')[1]-6+4*sin(t*3)],'weld',2,1,{suit:1,direct:1}],[45,'lever']],jp:[[9.8,['sun',26,14],'drum',3,1],[17.4,['sun',22,16],'phone',2,1],[36,['sun',-20,40],'cheer',3,1],[42.4,'desk']],
  ca:[[-3,['core',36,16],'wave',3,1],[5.8,['core',30,20],'scared',1,1],[10,'panel',0,1],[17.6,['core',-10,30],0,0,1],[34,['core',30,14],'cheer',3,1],[44,'valve']],gb:[[-3,'scope'],[9.4,['lens',-20,14],'lantern',1,-1],[34,['lens',-20,14],'cheer',3,1],[44,'scope']],fr:[[-3,'dial'],[9.8,['lens',28,14],'scared',1,1],[34,['lens',28,14],'cheer',3,1],[43,'dial']]},
 horde:[{from:-6,to:10,gap:.8,mix:[0,1,2],on:['garden','lens'],orb:.7,hold:3},{from:9,to:38,gap:.5,mix:[0,1,2,4,3],on:['garden','core','lens'],sp:2.4,orb:.18,hold:12,v:240,stop:43.6,stopHow:'bounce'}],
 show:[[42.8,'SUN WINGS','shield AND lights',[300,-190,130,380]]],warn:[[9.2,'IT EATS ELECTRICITY!',0,320]],
 lines:[[3.2,'ca','Oh, a satellite! Hello!',1.8],[6.4,'gb','I do not think it is ours.',1.9],[12,'jp','Who wants MUSIC?',1.6],[15.6,'de','It turned its head. See?',1.9],[18,'jp','It likes my radio.',1.7],[20.6,'jp','Then go and FETCH!',1.7],[27.2,'fr','It is coming back FAST!',1.7],[34,'de','Too wide for our door.',1.9],[39,'de','May we keep the wings?',1.9],[44.6,'fr','Shield AND lights!',1.8],[47.8,'ca','It is dripping. Is it dripping?',2]],
 shake:[[8.9,14],[14.9,10],[32.9,22],[36.4,16],[37.4,18],[42.4,6]],
 back(t){if(t<38)return;},
 mid(t){const [x,y]=dishAt(t);if(t<44){const p=[mix(100,0,0),0],plug=t>8.6&&t<17.8,fly=t>18.2&&t<32,stuck=t>=32.6&&t<36.6;const d=t<18.6?-1:t<20?-1:t<28?-1:1,off=t>37.2;
   const c0=[96,44],c1=[90,-52];push(0,0);dishface(x,y,{d,s:.92,open:plug?.8+.2*sin(t*13):fly?.9:stuck?.4+.5*abs(sin(t*9)):.25+.15*sin(t*3),flap:stuck?.4*sin(t*34):sin(t*(fly?9:3.4)),rot:off?(t-37.2)*2.6:fly?.25*sin(t*2):stuck?.05*sin(t*40):0,noL:t>36.3,noR:t>36.5,angry:t>20,hurt:stuck||off?1:0,eyes:t<4?.6:1,al:mix(95,170,PK(t)),a:t<20?[[(x-c0[0])/.92,(c0[1]-y)/.92],[(x-c1[0])/.92,(c1[1]-y)/.92]].map((q,i)=>{const w=i?[40+20*sin(t*1.1+1),190+14*sin(t*1.6)]:[150+20*sin(t*1.3),150+16*sin(t*1.9)],k=PK(t);return[mix(w[0],q[0],k),mix(w[1],q[1],k)]}):undefined,look:t>17.4&&t<32?[.9,-.5*sin(t)]:undefined});pop();
   if(plug)for(let i=0;i<10;i++){const u=(t*1.4+i/10)%1;for(const q of [c0,c1]){const X=mix(q[0],x-60,u),Y=mix(q[1],y+60,u)+26*sin(u*PI);dot(X,Y,6,'#ffe07a',K,1.6);lite(X,Y,28,'#ffe07a',.8)}}}
  // the radio they throw for it
  if(t>19.4&&t<33.6){const q=dishAt(min(t+1.1,33)),k=E(19.4,20.6,t),X=mix(230,q[0]+(t<28?-150:120),k),Y=mix(-10,q[1]-20,k);push(X,Y,t*2.4);box(-24,-17,48,34,'#ff72a4',K,4,7);dot(-9,2,9,'#2a1a4a',K,2.4);dot(12,-3,4,'#5affa0',K,1.6);line(14,-17,24,-38,K,5);line(14,-17,24,-38,'#fff6ea',2.4);pop();for(let i=0;i<3;i++){const e=(t*1.6+i/3)%1;push(X+30+20*e,Y-30-60*e,.2*sin(t*4+i));alpha(1-e);label('♪',0,0,40,'#ffe07a',K,7);pop()}}
  // two wings float home
  if(t>36.3&&t<41.6)for(const e of [-1,1]){const k=E(37.4,41,t),q=pod('sun');push(mix(230,q[0]+158,k),mix(196+e*150,q[1]+e*86,k)-60*sin(k*PI),mix(e*1.2+t,0,k)+0);for(let j=0;j<2;j++)box(-30,-76+j*78,60,74,vert(-76+j*78,74,'#8ab0ff','#3a5ad8','#1f2a86'),K,4.4,6);pop()}
  bits(36.4,240,190,14,['#ffe08a','#d8903a','#5a8aff','#c8b8d0'],{v:300});sparks(33,200,150,20,'#fff2b8',{v:400});sparks(42.6,340,0,16,'#ffe07a',{v:300});wave(43.4,-40,0,'#ff9af0',700)},
 sfx:[[1,'drip'],[2.2,'drip'],[3.4,'drip'],[5,'eerie'],[8.9,'thud'],[9.1,'zap'],[9.6,'poweroff'],[11,'roar'],[12,'drum'],[14.9,'thud'],[17.6,'screech'],[19.6,'whoosh'],[24,'roar'],[29,'whoosh'],[32.9,'mega'],[33.3,'grind'],[36.4,'crash'],[37.4,'boom'],[38.2,'win'],[42.6,'poweron'],[43.4,'sonic'],[48.6,'steam']]})
// ---------- 5 ----------
const HOLES=[['garden',-1.9,3.4,20.6],['core',2.2,4.6,22.6],['sun',.6,6,24.2],['lens',-.7,7.6,26],['core',-1.0,9.2,27.6]] // pod, angle, starts, mended
LV.push({num:'5',title:'LOOSE SCREWS',L:5,dur:44,pal:'night',news:['us','pl'],join:{us:13,pl:13.3},
 cam:[[0,0,0,1.3],[4,-60,-70,1.7],[7,0,0,1.5],[10.6,110,130,1.05],[15,133,190,2.2],[18.6,60,60,1.25],[21,-60,-120,1.9],[24.4,110,-20,1.6],[28.6,60,40,1.1],[31,360,-250,1.7],[36.6,240,-120,1.15],[40,130,190,2.0],[44,20,0,1.05]],
 pst:t=>{const k=E(9.4,14.6,t);return{bots:{dx:700*(1-k),dy:560*(1-k),cut:t<14.8?1:0,rot:.3*(1-k)*sin(t*2)},botsOut:t>17.4&&t<40.6?2:0}},shieldT:t=>.0,
 air:t=>.92-.5*E(3.4,21,t)+.48*E(24,35,t),
 crew:{ca:[[-3,'valve'],[4.8,['core',-60,16],'reachout',1,-1],[9.4,['core',40,62],'reachout',1,1],[13.6,['core',-60,16],'reachout',1,-1],[23,['core',0,18],'drink',3,1]],in:[[-3,'plant'],[3.8,['garden',-24,58],'reachout',1,-1],[21,['garden',10,20],'cheer',3,1],[25,'plant']],eg:[[-3,['garden',-10,50],'bub'],[5,['garden',22,10],'hold2',1,-1],[21,['garden',-10,50],'cheer',3]],
  gb:[[-3,'scope'],[7.8,['lens',30,58],'reachout',1,1],[26.4,'scope']],fr:[[-3,'dial'],[8,['lens',0,20],'point',1,1],[27,'dial']],de:[[-3,'lever'],[6.2,['sun',36,6],'reachout',1,1],[24.8,'lever']],jp:[[-3,'desk'],[7,['sun',-10,40],'scared',1,1],[25,'desk']],
  us:[[9,['bots',26,12],'wave',3,1],[16.4,'bench'],[29.6,['bots',26,20],'point',1,1],[37,['bots',20,20],'cheer',3,1],[40.8,['bots',24,14],'hug',3,-1]],pl:[[9,['bots',-26,12],'hammer',2,-1],[16.2,'crank'],[30,['bots',-22,20],'scared',1,1],[37,['bots',-24,20],'cheer',3,1]]},
 horde:[{from:-6,to:42,gap:.75,mix:[0,1,2,4,5],on:['garden','lens','sun','core','bots'],sp:2,orb:.7,hold:4}],
 show:[[18.6,'FIXIE ROBOTS','they never use the door',[45,100,180,180]]],warn:[[4.6,'WE ARE FULL OF HOLES!',0,300],[30.4,'THEY TOOK FIXIE!',0,300]],
 lines:[[2.9,'ca','Who is whistling?',1.4],[5.6,'de','Not me. That is the WALL.',1.8],[8.4,'ca','I only have two hands!',1.8],[10.8,'us','Somebody call a repair crew?',1.9],[15,'pl','Go, Fixie. GO!',1.6],[22.8,'ca','Oh, you are GOOD.',1.7],[32.6,'pl','Nobody touches my robot.',1.9],[35.2,'us','Fixie... SPIN!',1.5],[38,'pl','Good robot.',1.6],[40.6,'jp','Mayday? Who says mayday?',2]],
 shake:[[3.4,5],[4.6,5],[6,5],[7.6,5],[9.2,5],[14.7,10],[36,10]],
 mid(t){for(const [k,a,t0,t1] of HOLES){const e=edge(k,a,2);if(t>t0&&t<t1)leak(e[0],e[1],a,E(t0,t0+.3,t)*(t>t1-.8?(t1-t)/.8:1)*.8);if(t>=t1){push(e[0],e[1],a+PI/2);box(-16,-9,32,18,'#fff6ea',K,3,4);for(const q of [-9,9])dot(q,0,2.6,'#ff9a3a',K,1.2);pop()}sparks(t1,e[0],e[1],12,'#7af8ff')}
  sparks(14.7,70,102,12,'#7af8ff');
  if(t>17.4&&t<40.8){const b=pod('bots'),hm=i=>[b[0]+(i?34:-34),b[1]-52],J=[[[17.4,'h'],[19,0],[20.8,0],[22.2,2],[24.4,2],[26,'f'],[29.6,'z'],[36.2,'s'],[39.4,'h']],[[17.6,'h'],[20,1],[22.8,1],[24,3],[26.2,3],[26.8,4],[27.8,4],[30,'n'],[38,'n'],[40.4,'h']]];J.forEach((q,i)=>{const at=v=>v==='h'?hm(i):v==='f'?[300,-190]:v==='z'?[400+20*sin(t*3),-260+14*sin(t*4)]:v==='s'?[400,-260]:v==='n'?[250,-30]:(()=>{const h=HOLES[v],e=edge(h[0],h[1],44);return e})();let j=0;while(j<q.length-1&&t>=q[j+1][0])j++;const A=at(q[j][1]),B=q[j+1]?at(q[j+1][1]):A,nx=q[j+1]?q[j+1][0]:t+1,go=q[j+1]&&q[j+1][1]!==q[j][1]?E(max(q[j][0],nx-1.5),nx,t):0,x=mix(A[0],B[0],go),y=mix(A[1],B[1],go);const w=typeof q[j][1]==='number'&&!go?HOLES[q[j][1]]:null;let a;if(w){const e=edge(w[0],w[1],4),kk=E(q[j][0],q[j][0]+.8,t)*(1-E(nx-2.1,nx-1.4,t));a=[armSwing(0,[-34,14+3*sin(t*3+i)],[(e[0]-x)/.9-6,(e[1]-y)/.9+4],kk),armSwing(1,[34,14-3*sin(t*3+i)],[(e[0]-x)/.9+8,(e[1]-y)/.9-6],kk)];if(sin(t*37+i)>-.2){sparks(floor(t*8)/8,e[0],e[1],6,'#aaffff',{d:.2,v:160});lite(e[0],e[1],60,'#7af8ff',.9)}}
    const sp=i===0&&t>35.6&&t<37.4;fixie(x,y,.9,{sd:i,a:i===0&&t>35.2&&t<38?(()=>{const k=E(35.2,35.6,t)*(1-E(37.4,37.9,t));return[[mix(-34,-44,k),mix(14+3*sin(t*3),0,k)],[mix(34,44,k),mix(14-3*sin(t*3),0,k)]]})():a,tilt:sp?(t-35.6)**2*9:0,sad:i===0&&t>29.6&&t<35.6,look:w?[(edge(w[0],w[1])[0]-x)*.12,(edge(w[0],w[1])[1]-y)*.1]:undefined})})}
  if(t>27.4&&t<38)for(let i=0;i<3;i++){const a=i*TAU/3+t*.4,k=E(27.4,29.4,t),f=max(0,t-36-i*.14),r=mix(700,72,k)+520*f,x=400+20*sin(t*3)*(f?0:1)+r*cos(a+f*3),y=-260+r*sin(a+f*3);push(x,y,f*7,x>400?1:-1,1);alpha(1-E(.8,1.5,f));drifter(i,i+5,96,{grab:!f});pop()}if(t>35.8&&t<37.2)for(let j=0;j<3;j++)dot(400,-260,60+60*j+10*sin(t*40),null,'#ffffff88',4)},
 far(t){if(t>39){const k=E(39,44,t);capsule(mix(-1500,-820,k),mix(-760,-560,k),{s:.6,col:'#ff9a3a',crew:[['it',-14,1],['mx',14,1]],lamp:2,rot:.4})}},
 sfx:[[3.4,'steam'],[4.6,'steam'],[6,'steam'],[7.6,'steam'],[9.2,'steam'],[9.4,'engine'],[14.7,'thud'],[17.4,'n_switch'],[19.2,'zip'],[20.6,'n_good'],[22.6,'hammer2'],[24.2,'n_good'],[26,'hammer2'],[27.6,'win'],[29.6,'screech'],[35.8,'whoosh'],[36.2,'n_snap'],[41,'alarmx']]})
// ---------- 6 ----------
const LK=(i,t)=>{const a0=-2.05+.1*sin(t*.9)-.1*E(15,17.4,t),r=48+i*62;return[-282+r*cos(a0+.05*i*sin(t*1.3))*E(8+i*1.1,9.6+i*1.1,t),-6+r*sin(a0+.05*i*sin(t*1.3))*E(8+i*1.1,9.6+i*1.1,t)]}
const TIP=t=>{const p=LK(3,t);return[p[0]-30*cos(1.09),p[1]-30*sin(1.09)]}
const capAt=t=>{if(t<18.6){const k=(t-3)/15.6;return[mix(-1650,-150,k),mix(-840,-470,sin(k*PI/2))-90*k]}if(t<21.4){const k=(t-18.6)/2.8;return[mix(-150,190,k),mix(-560,-566,k)]}const a=-1.25+(4.4)*E(21.4,33,t)*.999,r=mix(597,470,E(22,33,t));if(t<33)return[r*cos(a)-0,r*sin(a)];return[mix(-470*1,-372,E(33,34.6,t)),mix(470*sin(3.15),0,E(33,34.6,t))]}
LV.push({num:'6',title:'THE LONG ROPE',L:6,dur:48,pal:'gold',news:['it','mx'],join:{it:36,mx:36.3},
 cam:[[0,-200,-120,.85],[4,-560,-330,.95],[8.4,-280,-40,1.6],[12.6,-380,-180,1.35],[17,-360,-330,1.35],[19.8,-160,-390,1.15],[21.4,-60,-330,1.0],[25,60,0,.84],[30,-80,60,.86],[34,-330,0,1.3],[37,-160,60,1.15],[41,-133,190,2.0],[44.6,-60,0,1.05],[48,0,0,1.0]],
 lock:t=>({...door(t,[['out',7,36]]),in:door(t,[['in',4.6,6.6],['in',36.6,39]]).in}),
 pst:t=>{const k=E(36.4,40.4,t);return{rope:{dx:-560*(1-k),dy:-120*(1-k)+140*sin(k*PI),cut:t<40.4?1:0,gone:t<34.6,rot:.2*(1-k)},reel:t>40?3:.3}},shieldT:()=>0,
 crew:{ca:[[-3,'valve'],[3.2,['core',-60,16],'phone',1,-1],[5,['lock',-20],0,2,-1],[7.6,t=>{const p=LK(0,t);return[p[0],p[1]+21]},'hang',2,-1,{suit:1,direct:1,hands:t=>{const p=LK(1,t),q=LK(0,t);return[[(p[0]+q[0])/2,(p[1]+q[1])/2],[-276,-26]]}}],[34.8,['lock',-10],'cheer',3,-1,{direct:1}],[39,['core',0,14],'cheer',3,1]],
  us:[[-3,'bench'],[2.4,['lock',10],0,2,-1],[8.6,t=>{const p=LK(1,t);return[p[0],p[1]+21]},'hang',2,-1,{suit:1,direct:1,hands:t=>{const p=LK(1,t),q=LK(2,t),r=LK(0,t);return[[(p[0]+q[0])/2,(p[1]+q[1])/2],[(p[0]+r[0])/2,(p[1]+r[1])/2]]}}],[34.6,['lock',24],'cheer',3,-1,{direct:1}],[39.4,'bench']],
  pl:[[-3,'crank'],[2.6,['core',-50,20],0,2,-1],[5.2,['lock',34],0,2,-1],[9.6,t=>{const p=LK(2,t);return[p[0],p[1]+21]},'hang',2,-1,{suit:1,direct:1,hands:t=>{const p=LK(2,t),q=LK(3,t),r=LK(1,t);return[[(p[0]+q[0])/2,(p[1]+q[1])/2],[(p[0]+r[0])/2,(p[1]+r[1])/2]]}}],[34.4,['core',-40,20],'cheer',3,-1,{direct:1}],[39.6,'crank']],
  de:[[-3,'lever'],[2.6,['core',-20,40],0,2,-1],[5.6,['lock',0,30],0,2,-1],[10.6,t=>{const p=LK(3,t);return[p[0],p[1]+21]},'reachout',2,-1,{suit:1,direct:1,hands:t=>{const p=LK(3,t),r=LK(2,t),q=TIP(t),u=t<17.6?E(14.6,16.8,t):1;return[t>20.8?q:[p[0]+mix(-14,-20,u),p[1]-mix(20,31,u)],[(p[0]+r[0])/2,(p[1]+r[1])/2]]}}],[34.2,['core',30,20],'cheer',3,-1,{direct:1}],[39.8,'lever']],
  it:[[36,['lock',0],'cheer',3,1],[38.4,['core',20,30],'tray',3,1]],mx:[[36,['lock',20],'wave',3,1],[41,'reel']]},
 hide:(n,t)=>(n==='it'||n==='mx')&&t<36,look:(n,t)=>['ca','us','pl','de'].includes(n)&&t>8&&t<34?{d:-1}:0,
 horde:[{from:-6,to:46,gap:.62,mix:[0,1,2,4,3],on:['garden','lens','sun','bots','core'],sp:1.8,orb:.62,hold:5}],
 show:[[41,'LIFELINE','for the next time somebody misses',[-240,100,220,200]]],warn:[[3.6,'THEY CAN NOT STOP!',0,300],[17.9,'MISSED!',0,250]],
 lines:[[2.9,'ca','They will fly right past us!',1.9],[6.2,'us','Everybody, hold hands!',1.7],[13,'de','A little more... A LITTLE MORE...',2.2],[18.6,'mx','CATCH!',1.3],[21,'de','GOT IT!',1.4],[24.4,'it','MAMMA MIAAAAA!',2],[30.6,'gb','They are wrapping us like a gift.',2.2],[36.4,'it','Is this the pizza station?',1.9],[42.4,'mx','Next time, a longer rope.',2]],
 spots:{mx:t=>t<34?[...capAt(t),70]:null,it:t=>t<34?[...capAt(t),70]:null},
 shake:[[17.6,8],[20.9,10],[34.6,12],[40.3,10]],
 mid(t){const [x,y]=capAt(t),out=t<36;if(t>2.6&&t<41){const f=t>35?(t-35):0,q=capAt(t+.05),r=t<33?atan2(q[1]-y,q[0]-x):0;const X=x-900*E(37,41,t),Y=y;
   if(t>18.6&&t<34.4){const p=TIP(t),k=E(18.8,20.8,t),e=[mix(x,p[0],k),mix(y,p[1],k)-120*sin(k*PI)],m=t<20.8?[(x+e[0])/2,(y+e[1])/2+30]:[(x+p[0])/2+20*sin(t*3),(y+p[1])/2+(t<22?40*(1-E(20.8,22,t)):0)];lightRope([x,y,...m,...(t<20.8?e:p)],{w:6});if(t<20.8)dot(e[0],e[1],11,'#ffc93a',K,4)}
   push(0,0);capsule(X,Y,{col:'#ff9a3a',rot:t>33?0:clamp(da(r,0),-1.2,1.2)*(abs(da(r,0))>PI/2?0:1),d:t>37?-1:t<21.6||t>31?1:abs(da(r,0))>PI/2?-1:1,crew:t<35.6?[['it',-14,t>20.8?3:1],['mx',14,t>20.8?3:1]]:[],lamp:t<20.8?2:1,v:t<20?.6:0});pop()}
  sparks(20.8,...TIP(20.8),14,'#ffe07a');wave(25,300,0,'#ffc93a',300,.7);sparks(40.3,-60,100,12,'#7af8ff')},
 sweeps:1,
 sfx:[[2.8,'alarmx'],[4.6,'n_door'],[7,'n_door'],[7.3,'steam'],[14.8,'creak'],[17.6,'whoosh'],[18.6,'zip'],[20.9,'n_snap'],[21.6,'whoosh'],[25,'whoosh'],[28.6,'whoosh'],[34.6,'thud'],[35.6,'win'],[36.6,'n_door'],[40.3,'thud']]})
// ---------- 7 ----------
const SPINA=t=>{const w=q=>q<28?0:q<31?mix(0,1.5,(q-28)/3):q<34?1.5:q<37?mix(1.5,.045,(q-34)/3):.045;let s=0;const n=60,a=28;if(t<=a)return 0;for(let i=0;i<n;i++)s+=w(a+(t-a)*(i+.5)/n)*(t-a)/n;return s}
LV.push({num:'7',title:'MAKE IT SPIN',L:7,dur:48,pal:'royal',news:['kr','se'],join:{kr:9.8,se:10.1},ring:t=>E(22,27,t),lx:t=>mix(-196,-566,E(22,26.4,t)),turn:SPINA,zero:t=>t<29.4?1:0,
 cam:[[0,0,0,1.0],[4,-60,150,1.7],[8,-120,60,.95],[12,-86,215,2.1],[16,0,0,1.15],[20,0,0,1.5],[22,-40,0,.95],[27,-110,0,.82],[31,-110,0,.78],[35,-60,0,.85],[38.6,'mess',10,-4,2.2],[43,-60,0,.85],[48,-40,0,.8]],
 pst:t=>{const k=E(4.6,9.4,t),m=E(5.4,10.4,t);const A=(x)=>x;return{mess:{dx:-(880)*(1-k)+(RING<1?-10*(1-RING):0),dy:(620)*(1-k),r:mix(1.62,1,RING),cut:t<9.6||RING<.98?(t<27?1:0):0},bunk:{dx:-900*(1-m),dy:-300*(1-m),r:mix(1.86,1,RING),cut:t<27?1:0}}},
 air:t=>.8-.2*E(10,22,t)+.35*E(29,36,t),shieldT:()=>0,
 crew:{kr:[[4,['mess',-20,10],'scared',1,-1],[13,['mess',-30,20],'tray',1,1],[21,['mess',-30,30],'brace',1,1],[30,'prep',0,0],[36.4,['mess',-26,0],'cheer',3,1]],se:[[4,['bunk',10,10],'brace',1,1],[13,['core',30,40],'point',2,-1],[16.4,['core',26,30],'tablet',2,-1],[21,'brake'],[36,['rope',-20,0],'cheer',3,1]],
  it:[[-3,['core',20,20],'tray',1,1],[11,['mess',30,20],'tray',1,-1],[30,'stove'],[36.4,['mess',30,0],'cheer',3,-1]],ph:0,ca:[[-3,['core',-30,30],0,1,1],[5,['core',-20,60],'scared',1,1],[18.4,['core',-10,20],'wave',0,1],[21.4,'valve',0,2],[31,'valve'],[36,['core',0,0],'cheer',3,1]],
  us:[[-3,['bots',10,60],'sleep',3,1],[6,['bots',-14,20],'sleep',3,1],[17,'bench',0,2]],pl:[[-3,'crank'],[21,'crank',0,2]],mx:[[-3,'reel'],[21,'reel',0,2]]},
 horde:[{from:-7,to:26,gap:.34,mix:[0,1,2,4,3],on:['garden','lens','sun','bots','rope','core'],sp:2.6,orb:.2,hold:40,v:230,stop:31},{from:33,to:46,gap:.8,mix:[0,1,2],on:['garden','sun','bots'],orb:.8,hold:2,far:900}],
 show:[[36,'OXYGEN RING','now there is a down',[-370,-370,740,740]]],warn:[[14,'THEY WILL NOT LET GO!',0,300],[24,'HOLD ON TO SOMETHING!',0,250]],
 lines:[[2.9,'it','Come back, soup!',1.5],[5.4,'ca','Which way is up?',1.6],[11,'kr','We brought a kitchen. It floats.',2.1],[14.8,'us','Zzz... five more minutes...',1.9],[17.4,'se','You need a DOWN.',1.7],[19.8,'se','So... we spin.',1.6],[28,'se','Now!',1.2],[32,'gb','WHEEEEE!',1.6],[37,'it','The soup is IN the bowl!',2],[41,'kr','I love floors.',1.7],[44,'jp','Is it getting cold in here?',2]],
 shake:[[9.6,8],[10.6,8],[22,14],[26.8,14],[29.4,12]],
 look:(n,t)=>t>28&&t<29.6?{mood:1}:0,
 back(t){if(t<27)for(const [k,a] of [['mess',9.4],['bunk',10.4]])if(t>a){const p=pod(k);lightRope([...edge('core',atan2(p[1],p[0]),0),(p[0])*.6,(p[1])*.6+16*sin(t*2+a),p[0]*.75,p[1]*.75],{w:5})}},
 mid(t){sparks(26.8,0,-352,16,'#7af8ff');for(let i=0;i<8;i++)sparks(26.8+i*.02,352*cos(i*PI/4),352*sin(i*PI/4),9,'#7af8ff');wave(28.6,0,0,'#7af8ff',820);if(t>30&&t<35)for(let i=0;i<10;i++){const a=t*1.5+i*TAU/10,r=470+12*sin(i*3);c.beginPath();c.arc(0,0,r,a,a+.34);c.strokeStyle='#ffffff66';c.lineWidth=7*E(30,31,t)*(1-E(34,35,t));c.lineCap='round';c.stroke()}
  if(t<29.6)for(let i=0;i<9;i++){const x=90*cos(i*2.1+t*.5),y=60*sin(i*1.7+t*.7)-10;if(i<4)bubbleBall(x*.8,y,7+2*(i%3),{sd:i,w:.12,col:['#ff9a4a','#ffd24a','#ff7a5a','#8ae05a'][i]});else if(i<6){push(x*.7,y,t+i);box(-9,-7,18,14,'#fff6ea',K,2.4,4);dot(9,0,5,null,K,2.4);pop()}}},
 far(t){if(t>42){const k=E(42,48,t);push(mix(1100,300,k),-520-30*k);for(let j=0;j<3;j++)line(0,0,220+70*j,-50-22*j,['#8ae8ff55','#c8f8ff77','#ffffff'][j],16-6*j);dot(0,0,9,'#fff');lite(0,0,90,'#8ae8ff',1);pop()}},
 sfx:[[2,'drip'],[3.6,'drip'],[9.6,'thud'],[10.6,'thud'],[14,'screech'],[22,'mega'],[22.4,'grind'],[24.4,'grind'],[26.8,'n_door'],[28,'winch'],[28.6,'sonic'],[30,'whoosh'],[31.2,'whoosh'],[32.6,'whoosh'],[36,'win'],[37.4,'splash'],[43.4,'eerie']]})
delete LV.at(-1).crew.ph
// ---------- 8 · FROSTFANG ----------
const TR8=t=>t<10?t*.045:t<14?.45+.18*sin((t-10)/4*PI/2)*.64:t<41?.45+.1152:.5652+.045*(t-41)*E(41,44,t)
const wolf=t=>{const K0=[[0,1500,-700],[3,900,-560],[7.6,-1500,-420],[8.6,-1500,700],[11,300,470],[13,1000,60],[14.4,700,360],[15.6,560,330],[25.8,560,330],[27,740,300],[29,900,-60],[31.4,620,-330],[36,520,-380],[39,560,-400],[41,900,-560],[45,1900,-900]];return[keyed(K0,t,1),keyed(K0,t,2)]}
const B8=()=>[352*cos(.61),352*sin(.61)]
LV.push({num:'8',title:'FROSTFANG',L:8,dur:52,pal:'frost',news:['br','vn'],join:{br:2.2,vn:2.4},rotFix:4.145-TR8(20),turn:TR8,boss:{name:'FROSTFANG',hp:[[4,1],[30.4,.96],[33,.7],[37,.25],[39.6,0]]},
 cam:[[0,-120,0,.86],[4,60,-160,.78],[8.6,-60,60,.8],[12,60,60,.85],[15.4,440,260,1.35],[20,420,250,1.45],[24.4,330,230,1.6],[26.4,470,310,1.15],[29,330,60,.9],[31.6,180,-140,1.0],[37,300,-180,1.05],[41,120,-40,.85],[45.4,1200,580,1.7],[48,1200,590,1.5],[52,840,400,.95]],
 pst:t=>{const ic=.95*E(10,14,t)*(1-E(36,43,t)),o={};for(const k of ['core',...PN])o[k]={ice:ic*(k==='sun'?(1-.7*E(29,30.4,t)):1)};const b=B8();o.bunk={...o.bunk,cut:t>25.6?1:0,crack:E(16,18,t),cx:40,cy:-40};if(t>25.7){const k=1-exp(-(t-25.7)*.12);o.bunk.abs=[mix(b[0],1450,k),mix(b[1],700,k)];o.bunk.rot=.5*sin((t-25.7)*.8)}else if(t>15.6)o.bunk.dx=7*sin(t*31)*E(15.6,16.4,t);o.breaks=undefined;return o},
 flow:t=>1-.95*E(11,14,t)+.95*E(39,42,t),air:t=>.95-.4*E(12,36,t)+.3*E(40,47,t),airp:(k,t)=>k==='bunk'&&t>25.7?.5:.95,wind:t=>E(9,12,t),dustO:t=>({ice:E(8,11,t)*(1-E(38,42,t))}),shieldT:()=>0,wingTilt:t=>.0+.5*sin(t*6)*exp(-max(0,t-30.4)*2)*(t>30.4?1:0),
 crew:{kr:[[-3,['bunk',-42,10],'tea',3,1],[13,['bunk',-42,10],0,4,1],[16,['bunk',-42,10],'scared',1,1]],it:[[-3,['bunk',2,0],'drink',3,-1],[13,['bunk',2,0],0,4,-1],[16,['bunk',2,0],'scared',1,1]],fr:[[-3,['bunk',46,12],'wave',3,-1],[13,['bunk',46,12],0,4,1],[16,['bunk',46,12],'brace',1,1]],us:[[-3,['bunk',0,56],'sleep',3,1],[15.8,['bunk',0,56],'scared',1,1]],
  mx:[[-3,'reel'],[16.6,['rope',46,14],'pull',2,1],[26,['rope',30,10],'scared',1,1]],se:[[-3,'brake'],[16.8,['rope',10,40],'pull',2,1],[26,['rope',0,40],'point',1,1]],
  vn:[[-3,['lock',10],'tray',3,1],[2.2,['core',20,10],'tray',3,1],[14,['core',20,10],'tray',4,1],[24.8,['sun',20,2],'tray',2,1],[38,['sun',20,2],'cheer',3,1],[43,'plant2']],br:[[-3,['lock',34],'drum',3,1],[2.6,['core',-14,0],'drum',3,1],[13,['core',-14,0],0,4,1],[36.6,['core',-14,0],'drum',3,1]],
  de:[[-3,'lever'],[12.6,'lever',0,4],[26.8,['sun',34,30],'drink',3,-1],[29.4,'lever',0,2]],jp:[[-3,'desk'],[12.8,'desk',0,4],[28,'desk',0,2]]},
 horde:[{from:-6,to:9,gap:.7,mix:[0,1,2],on:['garden','lens','bots'],orb:.8,hold:2,far:900},{from:12,to:50,gap:.7,mix:[0,1,2,4],coat:'frozen',on:['garden','lens','bots','mess'],orb:.5,hold:5,far:900}],
 warn:[[12.4,'THE WHEEL IS FROZEN!',0,320],[25.9,'THE ROPE SNAPPED!',0,320]],show:[[31.8,'SUN MIRROR','hot soup first, then hot light',null]],
 lines:[[3,'br','Did you see that? It WAVED.',1.9],[7.2,'vn','That was not a wave.',1.7],[13.6,'gb','M-my t-tea is a st-stone.',2],[16.8,'us','It is biting our BEDROOM!',1.9],[20.6,'mx','PULL! Pull them back!',1.8],[27.6,'vn','Hot soup. Drink. NOW.',1.8],[30.4,'de','Ha! I feel my hands!',1.7],[33.6,'jp','Good morning, sunshine.',1.8],[40.2,'br','Bad dog. Go home.',1.7],[45.8,'fr','We can still see you!',1.8],[48.4,'ca','Four beds. Four friends. Go!',2]],
 shake:[[7.4,6],[11,14],[15.6,16],[18,8],[21,8],[25.7,22],[37,8]],
 far(t){if(t<8.2){const [x,y]=wolf(t);frostfang(x,y,{d:-1,s:.42,open:.4})}},
 back(t){if(t>15.8&&t<25.7){const a=pod('rope'),b=pod('bunk');lightRope([a[0]+40,a[1]+20,(a[0]+b[0])/2,(a[1]+b[1])/2+6*sin(t*40),b[0]-60,b[1]+50],{w:7})}if(t>=25.7&&t<27.4){const a=pod('rope'),b=pod('bunk'),k=t-25.7;lightRope([a[0]+40,a[1]+20,a[0]+120*(1-k*.4),a[1]+40+120*k,a[0]+100,a[1]+80+190*k],{w:7});lightRope([b[0]-60,b[1]+50,b[0]-120,b[1]+20-90*k,b[0]-170+40*k,b[1]-20-60*k],{w:7})}},
 mid(t){const [x,y]=wolf(t),m=E(32,39.4,t);if(t>=8.2&&t<45){const d=t<13?1:t<29?-1:-1,bite=t>15.6&&t<25.8;frostfang(x+(bite?12*sin(t*17):0),y+(bite?6*sin(t*13):0),{d,s:t>39?mix(.42,.3,E(39,41,t)):mix(1,.42,m),open:bite?.35+.25*abs(sin(t*6)):t<13?.5:t>32?.7:.2,melt:m,eyes:t>38?1:.72,look:t>38?[-.7,-.5]:undefined,rot:bite?.06*sin(t*17):0});if(t<13)for(let i=0;i<8;i++)puff(x-120-60*i,y+60*sin(i*2+t*3),90,i,.3)}
  if(t>30.4&&t<40){const w=pod('sun'),k=E(30.4,31.4,t)*(1-E(39.2,40,t));sunray(-1100,-760,w[0]+150,w[1],90,40,.5*k);sunray(w[0]+150,w[1],x-30,y,22,62,k);lite(w[0]+150,w[1],170,'#fff2b8',k);if(t>32)for(let i=0;i<7;i++){const q=(t*.9+i/7)%1;puff(x+(i-3)*40,y-60-150*q,50+80*q,i,.5*(1-q)*(1-m*.5))}}
  sparks(25.7,...B8(),22,'#eafcff',{v:420});bits(25.7,...B8(),10,['#eafcff','#fff6ea','#ffc93a'],{v:260})},
 sfx:[[4,'whoosh'],[5.6,'wind'],[9.6,'wind'],[11,'roar'],[12,'n_glass'],[13,'poweroff'],[15.6,'crash'],[16.4,'roar2'],[18,'creak'],[21,'creak'],[23.6,'creak'],[25.7,'n_snap'],[25.8,'mega'],[30.4,'charge'],[31.4,'fire'],[33,'steam'],[35.4,'steam'],[39.4,'screech'],[41,'winch'],[45.6,'n_heart']]})
// ---------- 9 ----------
const HOMEB=()=>{const a=podAng('bunk'),r=podR();return[r*cos(a),r*sin(a)]}
const adr=t=>{ // the lost pod: falls, is caught, and is wound home by the wheel
 const f=[1080+90*sin(t*.4)+14*(t<25?t-10:15),520+16*(t<25?t:25)+12*sin(t*1.7)];if(t<27)return t>24.4?[f[0]+4*sin(t*50),f[1]+3*sin(t*43)]:f;const h=HOMEB(),k=E(27,38,t)*.7+.3*sat((t-27)/11);return[mix(f[0],h[0],k)+0,mix(f[1],h[1],k)-210*sin(k*PI)*0]}
const gapA=t=>190-40*E(12,16,t)-116*E(17,20,t)+90*E(20.4,21.15,t)-124*E(22.4,24.1,t)
const chain=t=>{const p=adr(t),a=atan2(-120-p[1],300-p[0]),u=[cos(a),sin(a)],at=d=>[p[0]+u[0]*d,p[1]+u[1]*d],g=max(0,gapA(t));return{p,a,u,back:t>29.5?E(29.5,36,t):0,us:at(128),au:at(128+62+g),f:[0,1,2].map(i=>at(128+62+g+84+i*88)),cap:at(128+62+g+84+3*88+60),m:at(128+31+(g>1?0:0)),m2:at(128+31+g)}}
LV.push({num:'9',title:'FOUR FRIENDS ADRIFT',L:9,dur:50,pal:t=>'burn',news:['ph','au'],
 cam:[[0,200,120,.72],[3.4,1100,590,2.0],[7,1150,630,1.9],[10,560,300,.88],[14,960,500,1.25],[18,1110,640,1.9],[25,1190,720,2.1],[27.4,1040,600,1.4],[30,40,10,1.0],[38,-80,30,1.05],[42,'bunk',30,-6,2.2],[50,'bunk',40,-10,2.0]],
 eup:t=>150*E(0,14,t)+130*E(14,25,t)-280*E(27,37,t),turn:t=>.045*t+(t>26?.9*E(27,31,t)*(t-27)-0*t:0)*(t<38?1:1),
 pst:t=>({bunk:{abs:adr(t),cut:t<38.2?1:0,rot:t<38?.13*sin(t*1.1)*(1-E(24,38,t)):0}}),
 airp:(k,t)=>k==='bunk'?(t<38.2?max(.03,.5-.022*t):E(38.4,41,t)):.95,air:t=>t<38?max(.04,.46-.02*t):mix(.05,.9,E(38.4,43,t)),dustO:t=>({ember:E(9,20,t)*(1-E(27,30,t))}),
 crew:{kr:[[-3,['bunk',-42,10],'scared',1,-1],[26,['bunk',-42,10],'cheer',3,-1]],it:[[-3,['bunk',2,0],'scared',1,-1],[39,['bunk',0,0],'cheer',3,-1]],fr:[[-3,['bunk',46,12],'brace',1,-1],[39,['bunk',46,12],'wave',3,-1]],
  us:[[-3,['bunk',0,56],'point',1,-1],[15.4,t=>{const q=chain(t);return[q.us[0],q.us[1]+21]},'reachout',2,-1,{suit:1,direct:1,dt:.7,hands:t=>{const q=chain(t);const r=mix(mix(31,37+1.6*sin(t*15),E(16.6,18,t)),31,E(23.4,24.2,t));return[[q.us[0]+q.u[0]*r,q.us[1]+q.u[1]*r],[q.us[0]-q.u[0]*32,q.us[1]-q.u[1]*32]]}}],[38.4,['bunk',24,50],'cheer',3,-1,{direct:1}]],
  au:[[-3,t=>{const q=chain(t);return[q.au[0],q.au[1]+21]},'reachout',2,1,{suit:1,hands:t=>{const q=chain(t);const r=mix(mix(31,37+1.6*sin(t*13+1),E(16.6,18,t)),31,E(23.4,24.2,t));return[[q.au[0]-q.u[0]*r,q.au[1]-q.u[1]*r],[q.au[0]+q.u[0]*31,q.au[1]+q.u[1]*31]]}}],[38.4,['bunk',-20,52],'cheer',3,1,{direct:1}]],ph:[[40,['lock',0],'cheer',3,1],[42.6,['core',20,10],'wave',3,1]]},
 hide:(n,t)=>n==='ph'&&t<40.4||n==='au'&&t<12.4,look:(n,t)=>n==='au'&&t<38?{d:1}:n==='us'&&t>15&&t<38?{d:-1}:0,
 horde:[{from:-4,to:46,gap:.8,mix:[0,1,2,4],on:['garden','lens','sun'],orb:.8,hold:2,far:900}],
 lock:t=>door(t,[['out',39,41],['in',42,43.6]]),join:{ph:40.4,au:12.4},
 warn:[[14.4,'THE ROPE IS TOO SHORT!',0,250]],show:[[28.6,'THE BIG WINCH','the wheel pulls them home',[-380,-380,760,760]]],
 lines:[[3.4,'it','I can see my house getting BIGGER.',2.4],[6.4,'kr','The lamp is going red.',1.9],[10.4,'ph','Taxi! Who called a taxi?',1.8],[17.4,'au','Reach, mate! REACH!',1.9],[21.4,'us','I... can... not...',1.6],[24.9,'au','GOTCHA!',1.4],[26.8,'ca','The wheel! Wind them IN!',1.8],[33,'fr','Slower! SLOWER!',1.6],[41.2,'it','Group hug. Right now.',1.9],[45,'us','I am never sleeping again.',2]],shake:[[24.1,14],[27,14],[38.2,16]],spots:{ph:t=>t<30?[...chain(t).cap,70]:null},
 sfx:[[1,'eerie'],[4,'n_heart'],[6,'engine'],[8,'alarmx'],[12.6,'zip'],[16,'fire'],[19,'fire'],[21,'n_heart'],[22.6,'n_heart'],[24.1,'n_snap'],[24.3,'win'],[27,'winch'],[28,'grind'],[30,'winch'],[33,'winch'],[38.2,'thud'],[39,'n_door'],[41,'win']],
 mid(t){const q=chain(t),r=pod('rope');if(t<39){const bk=E(29.6,36.4,t),e=t<6?0:E(6,12,t),cap=t<12.4?[mix(r[0],q.cap[0],e),mix(r[1]+60,q.cap[1],e)]:[mix(q.cap[0],LX-190,bk),mix(q.cap[1],0,bk)];if(t>6&&t<39){if(t>27){const w=[];for(let i=0;i<5;i++)w.push(352*cos(podAng('rope')+i*.32),352*sin(podAng('rope')+i*.32));lightRope([r[0],r[1],...w],{w:6})}const M=[(r[0]+cap[0])/2,(r[1]+cap[1])/2+(t<14?70*(1-e):0)];if(t<29.8)lightRope([r[0],r[1],...M,cap[0],cap[1]],{w:6});else lightRope([r[0],r[1],(r[0]+q.p[0])/2,(r[1]+q.p[1])/2,q.p[0],q.p[1]],{w:6});capsule(cap[0],cap[1],{d:t<26?1:-1,col:'#ffc93a',crew:t<12.4?[['ph',-14,2],['au',14,2]]:[['ph',0,2]],v:1,lamp:1,rot:(q.a+PI)*(1-bk)})}
   if(t>12.4)q.f.forEach((p,i)=>{const w=[q.u[0]*44,q.u[1]*44],h=pod('bots'),z=E(29.6+i*.3,35+i*.3,t);if(z>=1)return;fixie(mix(p[0],h[0],z),mix(p[1],h[1],z),mix(1,.5,z),{a:[[-w[0],-w[1]],[w[0],w[1]]].map((v,j)=>{const g=j?[34,14-3*sin(T*3+i)]:[-34,14+3*sin(T*3+i)],kk=E(29.6+i*.3,30.6+i*.3,t);return armSwing(j,g,v,1-kk)}),sd:i,look:[-q.u[0]*6,-q.u[1]*6]})})}
  if(t>19&&t<30){const a=E(19,23,t)*(1-E(27,30,t));for(let i=0;i<7;i++){const b=q.a+PI+(i-3)*.33;push(q.p[0]+100*cos(b),q.p[1]+100*sin(b),b);alpha(a);const l=90+50*sin(t*17+i*2);blob([-30,-20,l*.4,-14,l,0,l*.4,14,-30,20],i%2?'#ff7a2a88':'#ffd24a88',null,0,.5);pop()}lite(q.p[0]+60,q.p[1]+80,260,'#ff7a2a',.8*a)}
  if(t>24&&t<24.8)lite(q.m[0],q.m[1],200*(1-(t-24)/.8),'#fff2b8',1);if(t>38.2){const h=HOMEB();sparks(38.2,h[0],h[1],16,'#7af8ff')}sparks(24.1,q.m[0],q.m[1],16,'#fff2b8',{v:300})}})
// ---------- 10 ----------
const FL10=t=>[5,11,17,24,29.6,35].reduce((m,q)=>max(m,E(q-.8,q+.3,t)*(1-E(q+1.6,q+3.2,t))),0)
const wetOf=(k,t)=>{const i=['core',...PN].indexOf(k);return E(19.4+i*.32,20.6+i*.32,t)}
LV.push({num:'10',title:'SUNBURN',L:10,dur:46,pal:'flare',news:['ng','sa'],join:{ng:13.4,sa:13.7},
 cam:[[0,-60,0,.86],[4,'garden',0,0,1.7],[8,-60,0,.84],[11.6,-160,-40,.86],[14.6,'tank',0,0,2.1],[18.6,-60,0,.86],[24,-60,0,.88],[27,'mess',0,0,1.9],[31,-60,0,.86],[37.6,-60,0,.95],[41,-560,0,1.9],[46,-566,-4,2.3]],
 pst:t=>{const k=E(8.6,13.4,t),o={},f=FL10(t);for(const q of ['core',...PN]){const w=wetOf(q,t);o[q]={scorch:f*(1-w)*.95,wet:w}}o.tank={...o.tank,dx:-900*(1-k),dy:-420*(1-k),cut:t<13.5?1:0};return o},
 power:(k,t)=>{const f=FL10(t)*(1-wetOf(k,t));return 1-.85*f*(sin(t*31+k.length*3)>-.2?1:.3)},air:t=>.92-.3*E(5,18,t)+.3*E(20,30,t),dustO:t=>({flare:FL10(t),ember:.0}),shieldT:()=>0,alarm:t=>FL10(t)*(1-E(20,21,t)),
 lock:t=>({out:E(41.6,42.4,t),in:0,lamp:t>41.6?'a':undefined}),
 crew:{ng:[[9,['tank',24,10],'wave',3,1],[14.6,'pump'],[25,['tank',20,30],'swim',3,1],[30,'pump']],sa:[[9,['tank',-24,16],'point',2,-1],[14,['core',26,20],'point',2,1],[18.6,'panel',0,2],[24,['core',-20,14],'tablet',3,-1]],
  in:[[-3,'plant'],[4.8,['garden',10,20],'hold2',1,1],[21,'plant']],eg:[[-3,['garden',-2,58],'bub'],[5,['garden',-26,20],'scared',1,1],[21.4,['garden',-2,58],'bub',3]],kr:[[-3,'prep'],[26,['mess',-24,30],'swim',3,1],[34,'prep']],it:[[-3,'stove'],[26.4,['mess',26,20],'cheer',3,-1],[33,'stove']]},
 horde:[{from:-10,to:19,gap:.5,mix:[0,1,2,4],on:['garden','lens','sun','bots','rope','mess'],orb:.6,hold:4,far:900},{from:18,to:44,gap:.42,mix:[0,1,2,3,4],on:['garden','lens','sun','bots','rope','mess'],orb:.12,hold:.5,how:'bubble',far:900}],
 show:[[21.6,'WATER COATS','for people and for tomatoes',[-470,-470,940,940]]],warn:[[5.2,'THE SUN IS ANGRY!',0,300]],
 lines:[[2.9,'au','Who turned up the heating?',1.7],[5.8,'in','My tomatoes are COOKED!',1.8],[8.6,'jp','Shade! Sun! Shade! SUN!',1.9],[11.4,'ng','Hot day? We have water.',1.8],[15.4,'sa','I know this sun. Cover up!',2],[18.2,'ng','Open the pump!',1.4],[25.4,'kr','There is a fish in my soup.',1.9],[28,'it','Good. Free fish.',1.7],[32,'gb','They are in BUBBLES. How lovely.',2.1],[36.4,'sa','Cool. Very cool.',1.7],[42.6,'ca','Who opened the door?',2]],
 shake:[[5,10],[11,10],[13.4,10],[17,10],[24,5],[35,5]],
 mid(t){sparks(13.4,...pod('tank'),14,'#7af8ff');if(t>19&&t<23.4)['core',...PN].forEach((k,i)=>{const q=t-(19.2+i*.32),a=pod('tank'),b=pod(k);if(q>0&&q<.7&&k!=='tank'){for(let j=0;j<4;j++){const u=sat(q/.6-j*.08);bubbleBall(mix(a[0],b[0],u),mix(a[1],b[1],u)-60*sin(u*PI),13-j*2,{sd:j})}}});const f=FL10(t);if(f>.2)for(const k of ['core',...PN])if(wetOf(k,t)>.8){const p=pod(k);for(let i=0;i<3;i++){const q=(t*1.2+i/3)%1;puff(p[0]+(i-1)*50,p[1]-100-70*q,26+40*q,i,.5*f*(1-q))}}
  if(t>41.8){const k=E(42.4,45.6,t);push(LX-190+130*k,14+4*sin(t*2),0,-1,1);drifter(1,4,84,{});box(-13,-2,26,30,'#fff6ea',K,3,6);box(-13,8,26,5,'#ff7a5a',K,1.4);pop()}},
 sfx:[[4.6,'charge'],[5.2,'fire'],[10.8,'fire'],[13.4,'thud'],[16.8,'fire'],[18.4,'winch'],[19.4,'splash'],[20.6,'splash'],[21.8,'splash'],[23.8,'fire'],[24.4,'steam'],[29.6,'steam'],[35,'steam'],[41.6,'n_door'],[43,'eerie'],[44.4,'n_heart']]})
// ---------- 11 ----------
const PATH11=[[0,()=>[LX-150,16]],[2.4,()=>[LX-150,16]],[4,()=>[LX-30,16]],[5.4,()=>[LX-30,16]],[7.4,()=>[-60,30]],[9.4,()=>pod('garden')],[13,()=>pod('garden')],[15.4,()=>[0,20]],[17.4,()=>pod('mess')],[23.6,()=>pod('mess')],[25,()=>[0,10]],[26.6,()=>pod('sun')],[28,()=>pod('sun')],[29.4,()=>[0,10]],[31,()=>[-250,10]],[32,()=>[-330,10]],[33.6,()=>[LX+10,16]],[36.4,()=>[LX+10,16]]]
const stow=t=>{let i=0;while(i<PATH11.length-1&&t>=PATH11[i+1][0])i++;const a=PATH11[i][1]();if(i===PATH11.length-1)return a;const b=PATH11[i+1][1](),u=sat((t-PATH11[i][0])/(PATH11[i+1][0]-PATH11[i][0]));return[mix(a[0],b[0],E(0,1,u)),mix(a[1],b[1],E(0,1,u))]}
function stowaway(x,y,t,o={}){const d=o.d??1;push(x,y,o.rot||0,d,1);push(0,-4,0,-1,1);drifter(1,4,92,{grab:o.grab});pop();box(-17,2,30,32,'#fff6ea',K,3,7);box(-17,14,30,6,'#ff7a5a',K,1.6);label('HELLO',-2,8.5,7.5,'#1b1433',null,0,'center',F1);if(o.soup){box(8,4,20,13,'#ff72a4',K,2.6,5);puff(18,-8,14,1,.4)}pop()}
LV.push({num:'11',title:'ONE TOO MANY',L:11,dur:48,pal:'violet',news:['co','ar'],join:{co:3.6,ar:3.8},
 cam:[[0,-600,0,1.7],[3.6,-590,0,2.1],[7,-300,0,1.4],[10,'garden',0,-4,2.1],[13.6,'garden',0,-4,2.2],[15.4,-40,10,1.7],[18.6,'mess',0,-4,2.0],[23.4,'mess',0,-4,2.4],[25,0,0,1.1],[29.6,-60,0,1.05],[32,-420,0,1.6],[36.4,-590,0,2.0],[39,-420,0,1.0],[43,-30,0,1.6],[48,-60,0,.9]],
 lock:t=>{const o=door(t,[['out',1.4,4.4],['in',5,7.6],['in',30.6,33.8]]);o.out=max(o.out,E(35.8,36,t)*(1-E(38.6,39,t)));return{...o,lamp:t>35.6&&t<38.8?'r':undefined}},air:t=>.95,shieldT:()=>0,
 power:(k,t)=>t<7?1:t<24?(k==='mess'&&t>21.6?1:.5+.42*sin(t*1.7+k.length*2)*(sin(t*23)>-.7?1:.2)):1,alarm:t=>E(21.8,22.2,t)*(1-E(37,39,t)),wingTilt:()=>0,
 crew:{co:[[1.6,['x',-756,24],'wave',3,1],[2.4,['lock',10],'wave',3,1],[5.6,['core',30,14],'cheer',3,-1],[11,['core',30,14],'tea',0,-1],[23,['core',40,10],'scared',1,-1],[38.6,['core',30,14],'cheer',3,-1]],ar:[[1.6,['x',-716,24],'cheer',3,1],[2.2,['lock',34],'cheer',3,1],[5.4,['core',-10,50],'wave',3,-1],[11,['core',-10,50],'tablet',0,-1],[23,['core',10,50],'scared',1,-1],[38.6,['core',-10,50],'cheer',3,1]],
  ca:[[-3,['core',-40,10],'tablet',0,-1],[14.8,['core',-46,10],'tablet',1,1],[31,'panel',0,2],[38.4,['core',-46,10],'cheer',3,1]],in:[[-3,'plant'],[9.8,['garden',40,14],'wrench',0,1],[13.4,['garden',40,14],'point',1,-1],[17,'plant']],eg:[[-3,['garden',-40,40],'bub'],[14,['garden',-30,50],'hold2',1,1]],
  kr:[[-3,'prep'],[17,['mess',-46,20],'tray',0,1],[21.8,['mess',-60,30],'scared',1,1],[38.4,['mess',-30,10],'cheer',3,1]],it:[[-3,'stove'],[17,['mess',52,20],'tray',0,-1],[21.8,['mess',60,30],'scared',1,-1],[38.4,['mess',30,10],'cheer',3,-1]],th:0,jp:[[-3,'desk'],[26,['sun',-40,50],'scared',1,1],[30,'desk']],de:[[-3,'lever'],[26.2,['sun',50,40],'scared',1,-1],[29,'lever',0,2]]},
 horde:[{from:-6,to:46,gap:1.1,mix:[0,1,2],on:['garden','lens','sun','bots','tank'],orb:.8,hold:2,far:900}],
 show:[[39.4,'A DOOR IN EVERY POD','shut one, save the rest',[-470,-470,940,940]]],warn:[[22,'THAT IS NOT A FRIEND!',0,250]],
 lines:[[2.6,'co','Coffee delivery!',1.6],[5.8,'ar','And football!',1.4],[10.4,'eg','Hello, new friend! Quiet, hm?',2],[13.4,'in','He ate my cactus.',1.7],[15.8,'ca','We are twenty-one. I count twenty-two.',2.3],[18.8,'it','More soup, tall man?',1.9],[21.6,'kr','He has no FLAG!',1.6],[25.4,'co','AAAAAAH!',1.4],[27,'de','Out! Out of my office!',1.6],[29.8,'ca','Shut the doors. All of them.',2],[34,'ca','Sorry. Not on the list.',1.8],[37,'ar','GOOOOOAL!',1.6],[43.6,'ca','Now I count at the door.',2]],
 shake:[[21.8,14],[33.8,12],[36,18]],
 inside(t){if(t<36){const [x,y]=stow(t),q=stow(t+.05),d=q[0]<x-1?-1:q[0]>x+1?1:(t>17&&t<23.6)||t<5?1:-1;stowaway(x,y+18,t,{d,soup:t>17.6&&t<21.8,grab:t>24&&t<31,rot:t>24&&t<33?.1*sin(t*16):0})}},
 fit(t){if(t>29.6&&t<44)for(const k of PN)if(has(k)){const p=pod(k),a=atan2(p[1],p[0])+PI,s=E(29.8,30.4,t),r=SH[k](a);push(p[0]+r*cos(a),p[1]+r*sin(a),a);box(-6,-24*s,14,48*s,'#ff7a5a',K,3.4,4);line(1,-14*s,1,14*s,'#fff6ea',3);pop()}
  if(t>36){const q=t-36;if(q<2.2){leak(LX-90,0,PI,1-E(1.2,2.2,q));stowaway(LX-40-900*q,10+60*q*q,t,{d:-1,grab:1,rot:q*7})}}},
 sfx:[[1.4,'n_door'],[5,'n_door'],[8,'eerie'],[13.2,'creak'],[15.4,'n_heart'],[17.6,'drip'],[20,'n_heart'],[21.8,'screech'],[24.6,'whoosh'],[26.6,'screech'],[30,'n_door'],[30.3,'n_door'],[30.6,'n_door'],[33.8,'n_door'],[36,'mega'],[36.2,'steam'],[37.2,'win'],[43.6,'n_good']]})
delete LV.at(-1).crew.th
const flameBit=(x,y,l,i,a)=>{push(x,y);alpha(a);blob([-15,20,-11,-l*.5,4*sin(T*9+i),-l,11,-l*.5,15,20,0,28],i%2?'#ff7a2a':'#ffd24a',null,0,.5);pop()}
// ---------- 12 · GLOBULA ----------
const glob=t=>{const K0=[[0,1700,300],[4,1150,190],[8.4,420,60],[24,420,60],[28,200,40],[31,-560,30],[33.4,-930,0],[37.6,-930,0],[38.4,-1000,-20],[41,-2100,-300]];return[keyed(K0,t,1),keyed(K0,t,2)]}
LV.push({num:'12',title:'GLOBULA',L:12,dur:52,pal:'toxic',news:['th','id'],join:{th:1.8,id:2},boss:{name:'GLOBULA',hp:[[3.4,1],[15,1],[25,.95],[35,.6],[38,.2],[39.6,0]]},turn:t=>t<8.6?t*.045:t<31?.387:.387+.045*(t-31),
 cam:[[0,60,0,.84],[5,420,60,.86],[9.4,260,30,1.0],[13,330,40,1.7],[17,200,30,.95],[21,'tank',0,0,1.8],[25,-20,20,.82],[31,-420,20,.86],[34.6,-760,0,1.35],[38,-700,0,1.2],[40.6,-560,0,.86],[45,-60,0,.86],[52,-60,0,.9]],
 pst:t=>{const o={},g=glob(t);for(const k of PN)if(has(k)){o[k]={}}if(t>9.4&&t<30)for(const k of ['lens','sun','bots'])o[k]={crack:.9*E(12,20,t)*(1-E(28,30,t)),cx:20,cy:-30,rot:.06*sin(t*2+k.length)};return o},
 lock:t=>{const o={out:E(29,29.8,t)*(1-.72*E(33.2,33.7,t))*(1-E(38.6,39,t)),in:E(37.4,37.7,t)*(1-E(39.4,40,t))};return{...o,shake:t>33.4&&t<38?1:0,lamp:t>29&&t<39?'r':undefined}},
 air:t=>.94-.44*E(10,37,t)+.4*E(40,47,t),airp:(k,t)=>['lens','sun','bots'].includes(k)?.95-.75*E(10,24,t)+.7*E(30,36,t):.95,shieldT:t=>.9*E(3,4,t)*(1-E(7.6,8.2,t)),alarm:t=>E(8.4,9,t)*(1-E(39,40,t)),
 crew:{th:[[-3,['core',20,20],'wave',3,1],[9,['core',20,20],'scared',1,1],[20,['tank',10,44],'point',2,-1],[32,['core',-46,20],'push',2,-1],[38.8,['core',-20,20],'cheer',3,-1]],id:[[-3,['core',-20,30],'tray',3,1],[9.2,['core',-20,30],'scared',1,1],[19,'flood',0,2],[33,'flood',0,2],[39,['tank',-20,20],'cheer',3,1]],ng:[[-3,'pump'],[21.6,'pump',0,2],[39,['tank',24,20],'cheer',3,-1]],
  gb:[[-3,'scope'],[9.6,['lens',-24,10],'tea',4,-1],[30,'scope']],fr:[[-3,'dial'],[9.6,['lens',26,14],'scared',1,1],[30,'dial']],de:[[-3,'lever'],[9.8,['sun',26,10],'push',2,1],[30,'lever']],jp:[[-3,'desk'],[9.8,['sun',-24,14],'hold2',1,1],[30,'desk']],
  ca:[[-3,'panel'],[28,'panel',0,2],[34.4,['core',-60,20],'push',2,-1],[38.8,['core',-46,10],'cheer',3,-1]],br:[[-3,['core',0,0],'drum'],[32.6,['core',-76,14],'push',2,-1],[38.8,['core',0,0],'drum',3]],tr:0},
 horde:[{from:-8,to:9,gap:.6,mix:[0,1,2],on:['garden','rope','mess','bunk'],orb:.7,hold:2.4,far:900},{from:9,to:50,gap:.75,mix:[0,1,2,4],coat:'slime',on:['garden','rope','mess','bunk'],orb:.7,hold:3,far:900}],
 show:[[42.6,'JELLY BUMPERS','it left some. It bounces!',[-460,-460,920,920]]],warn:[[8.8,'IT SWALLOWED THREE PODS!',0,320]],
 lines:[[3,'th','Is that... dessert?',1.7],[6.6,'id','Dessert does not have eyes.',1.9],[11.4,'gb','It is rather warm in here.',1.9],[14.6,'de','It is melting my screws!',1.8],[17.6,'th','It drinks the water. Look!',1.9],[20,'id','Thirsty? Follow the fish!',1.9],[25.4,'jp','It is letting go!',1.6],[28.6,'ca','Open the door. Just a bit.',1.9],[31.6,'fr','A BIT?!',1.3],[34.2,'ca','Shut it! SHUT IT!',1.6],[36.2,'br','It is a CORK!',1.5],[39.2,'th','Pop.',1.3],[44.8,'id','My floor is bouncy now.',1.9],[48.6,'jp','The radar is... full.',2]],
 shake:[[8.5,16],[14,8],[30,10],[33.4,18],[37.8,24]],
 back(t){},
 mid(t){const [x,y]=glob(t),w=t>8&&t<30;if(t<41.4){let sx=1,sy=1,b;if(t>27&&t<33.6){sx=1.25+.1*sin(t*5);sy=.8}if(t>=33.4&&t<37.8){sx=1.12+.05*sin(t*22);sy=.95+.05*sin(t*19)}if(t>37.8){sx=1.7;sy=.55}const s=t<8.4?mix(.62,1.12,E(4,8.4,t)):t<30?1.12:mix(1.12,.86,E(30,33,t));
   if(t>=32&&t<38){push(LX-110,0);for(const [q,z] of [[K,52],['#7ae04a',42],['#d8ff8a',14]]){c.beginPath();c.moveTo(-260,-20);c.quadraticCurveTo(-60,20*sin(t*9),64,0);c.strokeStyle=q;c.lineWidth=z*(t>33.5?.8:1);c.lineCap='round';c.stroke()}for(let i=0;i<4;i++){const u=(t*1.4+i/4)%1;dot(-230+290*u,0,9,'#ffffff88')}pop()}
   globula(x,y,{s,sx,sy,open:t>22&&t<33?.8:t>33.4&&t<37.8?.95:t>37.8?1:.25+.2*sin(t*2),look:t>20&&t<31?[-1,.1]:t>33?[1,0]:[-.2,.2],w:t>33.4&&t<37.8?2.4:1.2,solid:0,eyes:t>12&&t<17?.6:1})}
   // the trail of water and fish that leads it round to the door
   if(t>20.4&&t<33.4){const a=pod('tank');for(let i=0;i<9;i++){const u=i/8,k=E(20.4+i*.28,21.6+i*.28,t),e=[mix(mix(420,-300,u),-760,sat((u-.6)*2.5))-(u>.5?60:0),-250+(u>.6?250*((u-.6)/.4):-40*sin(u*9))],X=mix(a[0],e[0],k),Y=mix(a[1],e[1],k),g=glob(t);if(k<=0||(t>25&&g[0]-240<X&&t>26))continue;bubbleBall(X,Y+6*sin(t*2+i),20,{sd:i});push(X,Y+6*sin(t*2+i),0,i%2?1:-1,1);poly([-6,0,-12,-5,-12,5],'#ff8a3a',K,1.6);dot(0,0,7,'#ff8a3a',K,1.6,4.6);pop()}}
   if(t>38&&t<40)for(let i=0;i<26;i++){const q=t-38,a=PI+(rand(i)-.5)*1.9,v=260+420*rand(i*3);bubbleBall(LX-110+cos(a)*v*q,sin(a)*v*q,(7+12*rand(i*7))*(1-q/2.4),{sd:i,col:'#8ae85a'})}wave(37.8,LX-100,0,'#c8ff7a',700)},
 fit(t){const k=E(40.6,43,t);if(k>0)for(const q of PN)if(has(q)){const p=pod(q),a=podAng(q);for(const e of [-.5,0,.5]){const r=SH[q](a+e)+16;blob([0,1,2,3,4,5].flatMap(i=>{const b=i*TAU/6,z=15*k*(1+.12*sin(t*3+i+e*9));return[p[0]+r*cos(a+e)+z*cos(b),p[1]+r*sin(a+e)+z*sin(b)]}),'#8ae85acc',K,3,.6);dot(p[0]+r*cos(a+e)-4,p[1]+r*sin(a+e)-5,3*k,'#fff')}}},
 sfx:[[2.4,'drip'],[4,'splash'],[6.4,'splash'],[8.5,'splash'],[8.7,'mega'],[12,'n_glass'],[14,'creak'],[18,'n_glass'],[20.4,'splash'],[22,'drip'],[23,'drip'],[25,'splash'],[29,'n_door'],[31,'splash'],[33.4,'n_door'],[33.6,'roar2'],[36,'creak'],[37.8,'boom'],[38,'splash'],[39.4,'win'],[43,'zip'],[48.8,'drip'],[50,'drip']]})
delete LV.at(-1).crew.tr
// ---------- 13 ----------
const jam=t=>{ // the friend who is still outside when the door gives up: where he is
 if(t<24)return[mix(760,-300,E(17,24,t)),mix(-560,-660,E(17,24,t))+30*sin(t*1.3)];if(t<27.6)return[mix(-300,-700,E(24,27.6,t)),mix(-660,26,E(24,27.6,t))];if(t<33)return[-700+4*sin(t*13)-7*E(30,33,t),26+3*sin(t*7)];return[mix(-707,-600,E(33,33.4,t)),mix(26,43,E(33,33.4,t))]}
const JH=t=>[-658+3*sin(t*11)-3*E(30,33,t),4+2*sin(t*9)] // where the hands hold each other
LV.push({num:'13',title:'THE DOOR IS STUCK',L:13,dur:52,pal:'wreck',news:['za','tr'],
 cam:[[0,-420,0,1.15],[4.4,-60,-20,.92],[9,160,40,1.0],[14.6,60,40,.95],[18,300,-250,1.05],[22.6,-120,-320,1.1],[25.6,-650,-40,1.7],[28,-684,-4,2.4],[33,-680,0,2.6],[34.4,-650,0,2.0],[38,-120,20,.86],[46,-60,10,1.0],[52,-20,0,1.3]],
 lock:t=>({out:t<2.6?1:t<26?0:t<33.5?.62-.26*E(28.6,32.6,t)+.02*sin(t*31):0,in:t>1&&t<4?1:t>36&&t<38?1:0,shake:t>28.4&&t<33.5?1:0,lamp:t>28.4&&t<33.6?'r':undefined}),alarm:t=>E(4.6,5,t)*(1-E(36,38,t)),
 crew:{za:[[-3,['lock',0],'cheer',3,1],[3,['core',10,10],'wave',3,1],[8,['core',20,56],'brace',1,1]],tr:[[-3,['lock',30],'wave',3,1],[2.6,['core',-24,10],'cheer',3,1],[24.4,['lock',-40],'reachout',1,-1],[27.6,['lock',-52],'pull',2,-1,{hands:t=>{const h=JH(t);return[[h[0]+3,h[1]-3],[h[0]+5,h[1]+7]]}}],[33,['lock',12],'cheer',3,-1]],
  ar:[[-3,['core',0],'drum'],[24.8,['lock',10],'reachout',1,-1],[27.8,['lock',0],'hug',2,-1],[32.9,['lock',50],'cheer',3,-1]],
  br:[[-3,jam,'fly',1,-1,{suit:2}],[27.4,jam,'reachout',1,1,{suit:1,direct:1,jump:1,hands:t=>{const h=JH(t);return[[h[0]-3,h[1]+1],[h[0]-5,h[1]+8]]}}],[33,jam,'brace',1,1,{suit:1,jump:1}],[34.4,['lock',-34],'cheer',3,1,{suit:1,jump:1}],[36.4,['core',0,0],'cheer',3,1]],
  mx:[[-3,'reel'],[8.4,['rope',30,14],'scared',1,1],[10.4,['core',30,20],'scared',1,1],[36,['core',30,10],'cheer',3,-1]],se:[[-3,'brake'],[8.8,['rope',-20,14],'point',1,1],[10.9,['core',50,56],'scared',1,-1],[36,['core',50,56],'cheer',3,-1]],
  ng:[[-3,'pump'],[12,['tank',20,30],'swim',1,-1],[14.2,['core',-10,64],'scared',1,1],[36.4,['core',-10,64],'cheer',3]],id:[[-3,'flood'],[12.2,['tank',-10,30],'bub',1,1],[14.8,['core',-60,56],'bub',1,1],[36.4,['core',-60,56],'bub',3]]},
 horde:[{from:3,to:44,gap:.42,mix:[0,1,2,3,4],on:['garden','lens','sun','mess'],orb:.65,hold:3,far:900}],air:t=>.94-.42*E(6,32,t)+.2*E(36,46,t),turn:t=>.045*t,shieldT:()=>0,sfx13:0,
 airp:(k,t)=>k==='rope'?.95-.9*E(7,10.6,t):k==='tank'?.95-.9*E(11,14.6,t):.9,power:(k,t)=>(k==='rope'&&t>11.6)||(k==='tank'&&t>15.6)?.05:t<30?(sin(t*17+k.length)>-.85?1:.3):1,
 pst:t=>{const o={rope:{crack:E(6.8,7.2,t),cx:20,cy:-20},tank:{crack:E(10.8,11.2,t),cx:-10,cy:-10},garden:{},breaks:t>15.2?[[A1.rope*PI/180,.3*E(15.2,15.6,t)],[A1.tank*PI/180,.3*E(16.4,16.8,t)]]:undefined};
  for(const [k,t0,vx,vy] of [['rope',15.2,60,150],['tank',16.4,-120,110]])if(t>t0){const a=A1[k]*PI/180+LV[13].rot0+.045*t0,q=t-t0;o[k]={...o[k],abs:[352*cos(a)+vx*q,352*sin(a)+vy*q+4*q*q],cut:1,rot:.25*q,bare:1,gone:q>13,scorch:E(3,7,q)}}return o},
 warn:[[5.2,'WRECK STORM!',0,300],[28.4,'THE DOOR IS JAMMED!',0,250]],show:[],
 lines:[[2.9,'za','Any room for two more?',1.8],[6.6,'mx','Hole! HOLE!',1.4],[9,'ca','Out of there! Shut it behind you!',2],[12.6,'id','I am NOT leaving my fish!',1.9],[16.6,'se','Bye bye, rope room.',1.8],[19.6,'gb','Wait. Who is still OUTSIDE?',2],[23,'br','Coming! COMING!',1.6],[25.8,'tr','Brazil! Give me your hand!',2],[30.6,'br','They have my backpack!',1.8],[33.9,'ar','And STAY out!',1.6],[38.6,'ca','Count. Everybody. Now.',1.8],[41.4,'tr','Twenty-five.',1.5],[45,'ca','Six pods. One wheel. All of us.',2.3]],
 shake:[[5,14],[6.8,18],[9,12],[10.8,18],[13,10],[15.2,16],[16.4,16],[33.5,18]],
 mid(t){for(let i=0;i<34;i++){const t0=3.4+i*.62+.4*rand(i*7),q=(t-t0)/1.9;if(q<0||q>1||t0>25)continue;const y=-760+1500*rand(i*3),x=1500-3200*q,s=.7+.8*rand(i*5);push(x,y+240*q,t*(2+3*rand(i))+i,s);if(i%4===0){box(-46,-15,92,30,'#8a84b4',K,5,4);for(let j=0;j<3;j++)line(-28+j*26,-15,-28+j*26,15,K,3)}else if(i%4===1){for(let j=0;j<2;j++){box(-40+j*42,-24,38,48,'#3a5ad8',K,4.4);line(-21+j*42,-24,-21+j*42,24,'#8ab0ff',2)}}else if(i%4===2)rock(0,0,26,0,i);else{dot(0,0,24,'#fff6ea',K,5);dot(0,0,12,'#2a1a4a',K,3);line(20,0,54,-10,K,7)}pop()}
  for(const [q,k] of [[6.8,'rope'],[10.8,'tank']]){const p=pod(k);bits(q,p[0],p[1],10,['#fff6ea','#ff9a3a','#8a84b4'],{v:260});sparks(q,p[0],p[1],16,'#fff2b8',{v:380})}
  if(t>7&&t<15.2)leak(...edge('rope',-.6,0),-.6,1);if(t>11&&t<16.4)for(let i=0;i<8;i++){const q=(t*.7+i/8)%1,p=pod('tank');bubbleBall(p[0]+(60+300*q)*cos(-1.4+i*.5),p[1]+(60+300*q)*sin(-1.4+i*.5),(14-9*q),{sd:i})}for(const k of ['rope','tank'])if(PST[k]?.scorch>0&&!PST[k].gone){const p=pod(k);for(let i=0;i<5;i++)flameBit(p[0]+(i-2)*34,p[1]-60,60+20*sin(t*13+i),i,PST[k].scorch)}},
 dustO:t=>({ember:0}),
 fit(t){if(t>25&&t<37){const A=[[-754,-22,1],[-782,66,2],[-946,-96,0],[-1016,20,3]];const p=jam(t);A.forEach(([x,y,k],i)=>{const q=E(25+i*.4,28.6+i*.5,t),X=t<33.4?mix(-1500-i*90,x,q):x+190*E(33.4,33.62+i*.05,t)-30*E(33.6,34,t)-120*E(34.6,37,t),Y=y+6*sin(t*5+i);push(X,Y,0,-1,1);drifter(k,i+3,ZK[k],{grab:1});pop()})
   if(t>28.4&&t<33.4&&sin(t*23)>.2)sparks(floor(t*9)/9,-642,-46+92*(floor(t*9)%2),6,'#ffe07a',{v:170,d:.3})}
  sparks(33.5,-642,0,18,'#fff2b8',{v:360})},
 sfx:[[1.2,'n_door'],[4.8,'alarmx'],[5,'crash'],[6.8,'mega'],[7.2,'steam'],[9,'thud'],[10.8,'n_glass'],[11,'splash'],[13,'crash'],[15.2,'n_snap'],[16.4,'n_snap'],[17,'boom'],[20,'n_heart'],[24.6,'whoosh'],[26.4,'n_door'],[28.4,'grind'],[29.4,'creak'],[30.4,'screech'],[31.4,'creak'],[32.4,'creak'],[33.4,'mega'],[33.6,'n_door'],[41.4,'win']]})
// ---------- 14 ----------
LV.push({num:'14',title:'TOO QUIET',L:14,dur:48,pal:'deep',news:[],
 cam:[[0,-60,0,.86],[4,'sun',60,0,1.6],[9,0,10,2.0],[14,-60,0,.86],[21,-60,0,.9],[24,'lens',0,-6,2.2],[29,-60,-40,.8],[33.6,-560,0,1.5],[38,-590,0,2.0],[41.6,-600,0,2.2],[44.6,-640,-10,2.3],[48,-690,-10,2.5]],
 pst:t=>({breaks:[[A1.rope*PI/180,.3*(1-E(3,10,t))],[A1.tank*PI/180,.3*(1-E(4,11,t))]].filter(q=>q[1]>.02),botsOut:t<12?2:0}),air:t=>mix(.7,.96,E(2,12,t)),shieldT:t=>.9*E(12.4,13.4,t)*(1-E(43.4,43.8,t)),
 skyO:t=>({stars:1-.9*E(26,33,t),quiet:1}),power:(k,t)=>t<34?1:mix(1,.55,E(34,36,t))*(sin(t*13)>-.92?1:.4),lock:t=>({out:0,in:0,lamp:t>34?'a':'g',shake:[34.4,35.6,36.8].some(q=>t>q&&t<q+.16)?2:0}),
 crew:{ca:[[-3,['core',-46,10],'tablet',0,1],[8,['core',-30,0],'drink',3,1],[21.6,'panel'],[34.8,['core',-60,14],'scared',1,-1],[39,['lock',10],'point',1,-1],[44.4,['lock',26],'scared',1,-1]],it:[[-3,'stove'],[6,['core',20,0],'tray',3,-1],[22,'stove']],kr:[[-3,'prep'],[6.4,['core',50,40],'tray',3,-1],[22,'prep']],
  br:[[-3,['core',4,54],'drum',3,1],[22,['core',4,54],0,0,1],[35,['core',10,54],'scared',1,-1]],gb:[[-3,'scope'],[26,'scope',0,1]],fr:[[-3,'dial'],[25.6,['lens',28,14],'point',1,-1]],de:[[-3,'lever'],[2,t=>[352*cos(ROT+A1.rope*PI/180)+44,352*sin(ROT+A1.rope*PI/180)],'weld',0,-1,{suit:1,direct:1}],[11,'lever']]},
 horde:[],warn:[[15.6,'HERE THEY COME!',0,300]],
 lines:[[3,'de','Two rooms less. No holes left.',2],[8.6,'it','Dinner! Everybody sit!',1.7],[11.4,'br','We have no chairs.',1.6],[18,'us','They are not even LOOKING at us.',2.2],[21.4,'pl','They are running away.',1.8],[25.2,'gb','Somebody is turning off the stars.',2.2],[29.6,'fr','That is not dark. That is BIG.',2.2],[37.6,'ca','Zombies do not knock.',2],[41,'ca','Who... is it?',1.8],[45.4,'ca','It is breathing.',1.8]],
 shake:[[34.4,10],[35.6,12],[36.8,14],[43.6,8]],
 mid(t){if(t>14&&t<26)for(let i=0;i<34;i++){const q=(t-14.4-.22*i)/3.4;if(q<0||q>1)continue;const y=-620+1240*rand(i*3);push(mix(-1500,1600,q),y+30*sin(t*3+i),0,-1,1);drifter([0,1,2,4,3][i%5],i,ZK[[0,1,2,4,3][i%5]],{});pop()}
  if(t<12){const e=['rope','tank'].map(k=>{const a=ROT+A1[k]*PI/180;return[352*cos(a),352*sin(a)]});e.forEach((p,i)=>{const x=p[0]-40,y=p[1]-46;fixie(x,y,.9,{sd:i,a:[[34,40],[44,30]]});sparks(floor(t*7+i)/7,p[0],p[1],6,'#aaffff',{d:.2,v:170});lite(p[0],p[1],60,'#7af8ff',.7)})}for(const q of [34.4,35.6,36.8])wave(q,LX-90,0,'#ffc93a',260,.6)},
 over(t){const k=E(27,34,t);if(k>0){push();alpha(.72*k);const g=c.createRadialGradient(330-(1-k)*700,500,120,330-(1-k)*700,500,900);g.addColorStop(0,'#02020a');g.addColorStop(.62,'#02020aee');g.addColorStop(1,'#02020a00');c.fillStyle=g;c.globalAlpha=1;if(t<33.6)0;c.restore();c.save();pop()}},
 far(t){const k=E(26,36,t);if(k>0){const x=mix(-2600,-1350,k);push(x,-60);const g=c.createRadialGradient(0,0,200,0,0,640);g.addColorStop(0,'#010108');g.addColorStop(.8,'#010108');g.addColorStop(1,'#01010800');dot(0,0,640,g);pop();if(t>43.4&&!SILO){const q=E(43.4,44.4,t);for(const [d,r] of [[0,34],[78,27]]){dot(-1100+d,-90-d*.1,r,'#ffe07a',K,5,r*q);dot(-1086+d,-88-d*.1,r*.4,K,null,0,r*.4*q);lite(-1100+d,-90,130,'#ffd24a',.5*q)}}}},
 back(t){if(t>42){const q=E(42,47.4,t),x=mix(-1000,-716,q);for(let i=9;i>=0;i--)dot(x-i*30,8*sin(i+t*2),40+i*3,i%2?'#3a2250':'#2c1a40',K,5);c.beginPath();c.ellipse(x+10,0,18,60,0,0,TAU);paint('#8a4a78',K,6);c.beginPath();c.ellipse(x+16,0,9,42,0,0,TAU);paint('#12040e',K,3)}},
 sfx:[[3,'hammer2'],[5,'hammer2'],[7,'hammer2'],[8.4,'bell'],[12.6,'charge'],[14.6,'screech'],[17,'n_swarm'],[19,'n_swarm'],[26,'eerie'],[31,'eerie'],[34.4,'drum'],[35.6,'drum'],[36.8,'drum'],[40.6,'n_heart'],[42,'n_heart'],[43.4,'n_heart'],[45,'wind'],[46.6,'wind']]})
// ---------- MAX · OLD BREATHLESS ----------
const TRX=t=>t<6?t*.045:t<8.2?.27+.05*sin((t-6)/2.2*PI/2):t<51?.32:t<57?.32+.03*(t-51)**2/6:t<66.4?.5+.115*(t-57)**2:t<76?10.66+(2.16*(t-66.4)-.11*(t-66.4)**2):21.26+.045*(t-76)
const FILL=t=>t<66.4?.34*E(4.4,13,t)+.26*E(13,22,t)+.03*E(36,50,t)+.37*E(56.4,66,t):1-.93*E(66.4,73,t)
const MXAIR=t=>.95-.36*E(4,14,t)-.22*E(14,22,t)-.1*E(22,34,t)+.05*E(39,44,t)-.24*E(56.6,66,t)+.86*E(70,80,t)
const OBPOS=t=>{const f=FILL(t),R=mix(150,430,f);const y0=-60-30*E(56,66,t);if(t<4.2)return[mix(-1700,-668-190-R*.72,E(0,4.1,t)),y0-120*(1-E(0,4.1,t))];const x=-668-190-R*.72;if(t<66.4)return[x+(t>62?6*sin(t*47):0),y0+(t>62?6*sin(t*39):0)];const q=t-66.4,w=5.2*q;return q<5.6?[-1170+170*q+(520+40*q)*sin(w*.55),-90-120*q+430*sin(w*.8)*(1-q/9)]:[mix(-1170+170*5.6+744*sin(16.016),900,E(5.6,8.4,q)),mix(-90-120*5.6+430*sin(23.296)*(.378),1500,E(5.6,8.4,q)**1.5)]}
const HANDK=[[[0,-1500,-600],[6.4,-900,-560],[8,-330,-292],[23.4,-330,-292],[24.1,-420,-420],[24.9,-330,-292],[42.6,-330,-292],[44,-150,-520],[45.4,190,-470],[46.6,330,-230],[47.2,346,-70],[48.6,346,-60],[50.2,-100,-520],[53,-700,-560],[57,-760,-620],[66.4,-820,-700]],[[0,-1500,600],[6.8,-820,560],[8.2,-246,262],[49.4,-246,262],[51,-420,470],[54,-760,480],[58,-800,520],[66.4,-860,560]]]
const hands=t=>HANDK.map(k=>[keyed(k,t,1),keyed(k,t,2)])
const ORDER=['bots','garden','lens','mess','lock','core','sun']
const choiceK=t=>t<30.6?0:t<31.7?1:t<33?0:t<34?1:t<35.4?0:1 // 0 lights and shield, 1 air for the far pod
LV.push({num:'MAX',title:'OLD BREATHLESS',L:15,dur:86,pal:t=>t<74.6?'eclipse':'dawn',news:[],rotFix:1.0036-.32,turn:TRX,boss:{name:'OLD BREATHLESS',hp:[[3.4,1],[56.4,1],[60,.8],[64,.45],[66.4,.12],[74,0]]},
 cam:[[0,-640,0,1.9],[4.4,-690,0,1.8],[7,-400,-20,.74],[12,-400,-20,.72],[15,-560,0,1.3],[18.6,-460,-20,.76],[23,-330,-170,1.35],[26,'bunk',0,0,2.3],[29,'bunk',0,0,2.3],[30.4,'sun',0,60,2.0],[35.6,'sun',0,60,2.05],[37.4,-100,0,.86],[39.6,'bunk',0,0,2.2],[42.6,'bunk',0,0,2.2],[44.4,-300,-120,.74],[46.8,120,-100,1.0],[49,60,-60,.95],[51.4,-260,40,.8],[54,40,0,2.1],[56.4,40,0,2.1],[58.6,-440,-20,.7],[63,-520,-40,.66],[66.3,-560,-40,.68],[69,-480,-60,.62],[73,-120,60,.64],[75.4,-60,0,.84],[79,0,0,1.7],[83,-60,0,.86],[86,-60,0,.82]],
 lock:t=>{const o=E(3.9,4.4,t)*(1-E(67.6,68,t));return{out:o,in:0,lamp:t>3.9&&t<68?'r':undefined,shake:t>13&&t<23||t>60&&t<66.4?1:0}},
 air:MXAIR,airp:(k,t)=>k==='bunk'?(t<24.4?.9:t<35.6?max(.03,.55-.09*(t-24.4))+(choiceK(t)?.34:0):mix(.05,1,E(38.6,41.4,t))):t<70?MXAIR(t)*1.3+.12:mix(.3,1,E(74.6+PN.indexOf(k)*.3,75.4+PN.indexOf(k)*.3,t)),
 power:(k,t)=>{if(k==='bunk')return 1;if(t<35.4)return t>30&&choiceK(t)?.12:t>13&&t<23&&sin(t*21+k.length)>.8?.4:1;const i=ORDER.indexOf(k),off=E(35.6+i*.28,35.9+i*.28,t),on=E(74.8+i*.3,75.2+i*.3,t);return max(.2,1-.8*off*(1-on))},
 shieldT:t=>t>30&&t<35.4&&choiceK(t)?.1:.95*(1-E(35.5,36.2,t)),flow:t=>t<56.4?.8:1,alarm:t=>E(4,4.6,t)*(1-E(74.6,75,t)),
 dark:t=>.46*E(35.6,38,t)*(1-E(74.4,75,t)),lamps:t=>{const o=OBPOS(t),R=mix(150,430,FILL(t)),l=[[960-960,-370,300,.6,'']];const b=pod('bunk');l.push([b[0],b[1],240,.95,'#4affa0'],[o[0]+R*.3,o[1]-R*.3,240,.8,''],[o[0]+R*.2,o[1],R*1.6,.42,'']);const g=E(56.6,62,t);if(g>0)l.push([0,0,520,.75*g,'#4ae8ff'],[-600,0,320,.8*g,'#4ae8ff']);if(t>53&&t<58)l.push([40,20,220,.8,'#ffe07a']);return l},
 pst:t=>({bunk:{cut:t>24.3&&t<37.4?1:0,dx:t>23.4&&t<24.9?-26*sin((t-23.4)/1.5*PI):0,dy:t>23.4&&t<24.9?-34*sin((t-23.4)/1.5*PI):0,crack:E(24,24.3,t),cx:30,cy:-46},lens:{crack:E(46.8,47.2,t),cx:0,cy:-20,gone:t>48.2,bare:1},lever:t>35.4?1.0:choiceK(t)&&t>30?.9:-.5,core:{},botsOut:0}),
 crew:{...Object.fromEntries(ALL.filter(n=>!['ca','de','jp','gb','fr','ar','ph','au','za','co'].includes(n)).map((n,i)=>{const h=homeOf(n,{L:15,away:[]}),st=typeof h[0]==='string'?STN[h[0]]:null,p=st?[st[0],st[1]-31*st[3],0]:h[0],d=i%2?1:-1;return[n,[[-3,h[0],h[1],0,st?0:d],[8.2+rand(i)*.5,p,'brace',1,-1],[12+rand(i*3),h[0],h[1],0,st?0:d],[36.4+rand(i),p,'scared',1,-1],[54.6+rand(i)*.8,p,'push',2,1],[67+rand(i)*.6,p,'cheer',3,d],[79+2*rand(i),h[0],h[1],3,st?0:d]]]})),
  ca:[[-3,['core',-46,10],'scared',1,-1],[9,'panel',0,1],[22,['core',-46,10],'point',1,-1],[28.4,['sun',4,10],'scared',1,1],[33.8,['sun',10,10],'pull',2,1],[36.4,['sun',4,10],0,1,1],[51.4,['core',40,10],'point',2,-1],[54.2,'valve',0,2],[66.8,['core',-30,10],'pull',2,-1],[70,['core',-10,10],'cheer',3,-1]],
  de:[[-3,'lever'],[36.8,['sun',34,30],'scared',1,1],[54.4,['sun',34,10],'push',2,1],[67,['sun',34,10],'cheer',3,1],[76,'lever',0,3]],jp:[[-3,'desk'],[36.8,['sun',-34,30],'scared',1,-1],[54.4,['sun',-30,10],'push',2,1],[67,['sun',-30,10],'cheer',3,1],[76,'desk',0,3]],
  gb:[[-3,'scope'],[40.4,['core',56,54],'scared',1,1],[54.4,['core',56,54],'push',2,1],[67,['core',56,54],'cheer',3,1]],fr:[[-3,'dial'],[40.8,['core',20,64],'scared',1,1],[54.6,['core',20,64],'push',2,1],[67,['core',20,64],'cheer',3,1]],ar:[[-3,['lens',0,-2],'wrench'],[41.2,['core',-56,60],'scared',1,1],[54.8,['core',-56,60],'push',2,1],[67,['core',-56,60],'cheer',3,1]],
  ph:[[-3,['bunk',-46,34],'sleep',3],[8.2,['bunk',-46,20],'scared',1,-1],[26,['bunk',-46,10],0,1,1],[40.4,['bunk',-46,10],'cheer',3,1],[54.6,['bunk',-46,10],'push',2,1],[67,['bunk',-46,10],'cheer',3,1]],au:[[-3,['bunk',44,0],'hammer'],[8.4,['bunk',44,0],'brace',1,-1],[25,['bunk',44,0],'hold2',1,-1],[40.6,['bunk',44,0],'cheer',3,-1],[54.6,['bunk',44,0],'push',2,1],[67,['bunk',44,0],'cheer',3,-1]],za:[[-3,['bunk',0,0],'tea'],[8.6,['bunk',0,0],'scared',1,-1],[26,['bunk',0,0],0,1,1],[40.8,['bunk',0,0],'hug',3,1],[54.6,['bunk',0,0],'push',2,1],[67,['bunk',0,0],'cheer',3,1]],co:[[-3,['bots',0,8],'weld'],[8.2,['bunk',0,56],'scared',1,-1],[25,['bunk',0,56],'wave',1,1],[41,['bunk',0,56],'cheer',3,1],[54.6,['bunk',0,56],'push',2,1],[67,['bunk',0,56],'cheer',3,1]]},
 horde:[{from:3,to:35,gap:.6,mix:[0,1,2,3,4,5],on:['garden','lens','sun','bots'],orb:.6,hold:3,far:900},{from:37,to:64,gap:.55,mix:[0,1,2,4],on:['garden','sun','bots','mess'],orb:0,hold:30,far:900,stop:59.6}],
 qr0:0,show:[[57.4,'EVERYBODY PUSH!','the wheel blows, it can not stop drinking',null]],warn:[[4.7,'IT IS DRINKING OUR AIR!',0,320],[24.6,'NO AIR IN THE BEDROOM!',0,320],[36,'LIGHTS OFF. SHIELD OFF.',0,320],[63.4,'TOO MUCH!',1,320]],
 lines:[[6.6,'ca','Its mouth is on our only DOOR!',2.1],[10,'pl','It is stopping the wheel!',1.8],[14.6,'br','It gets BIGGER!',1.6],[18,'us','The light just makes it burp!',1.9],[26.4,'za','The lamp is red. We are locked in.',2.2],[30.2,'de','Power for ONE. Lights, or their air.',2.3],[33.2,'ca','Then we sit in the dark.',2],[40.4,'ph','Air! I can taste it!',1.8],[44.6,'gb','It can not see us now.',1.8],[48.2,'fr','My beautiful lens...',1.8],[51,'mx','It let go of the wheel!',1.9],[53.6,'ca','You want air? Take ALL of it!',2.2],[60.8,'it','PUUUUUSH!',1.7],[64.4,'jp','It can not swallow!',1.6],[69.4,'br','BYE BYE, BALLOON!',2],[76.4,'ca','One, two... twenty-five.',1.9],[79.6,'de','Lights on. Everybody breathe.',2],[82.8,'ca','Now. Who closes the door?',2.2]],
 shake:[[4.2,18],[8.1,18],[13.4,10],[17,10],[20.6,12],[24,20],[35.5,8],[47.1,22],[60,8],[62,10],[64,14],[65.4,16],[66.4,24],[67.9,14]],flashes:[74.5],
 back(t){if(t>66.4&&t<75){const [x,y]=OBPOS(t),q=t-66.4,s=mix(1,.16,E(1,8.2,q));for(let i=0;i<12;i++){const p=OBPOS(max(66.4,t-i*.07)),z=s*(1-i/14);puff(p[0]+40*sin(i*3),p[1]+30*cos(i*5),(130+20*i)*z,i,.55*(1-i/12))}
   push(x,y,q*3.4,s);breathless(0,0,{fill:FILL(t),lips:[330+30*sin(t*31),70*sin(t*37)],flow:-1,hands:[[260+60*sin(t*19),-420],[240+60*sin(t*23),430]],scared:1,angry:0,look:[sin(t*9),cos(t*9)]});pop();
   if(q>6.4){const v=OBPOS(t-.12);for(const [w,cc] of [[70,'#ff7a2a'],[40,'#ffd24a'],[16,'#ffffff']])line(x,y,x-(x-v[0])*7,y-(y-v[1])*7,cc,w*s*2);lite(x,y,420,'#ffb04a',.9)}}
  else if(t<66.4){const [x,y]=OBPOS(t),h=hands(t),f=FILL(t),blind=t>36.6&&t<56;breathless(x,y,{fill:f,lips:t<4.2?[mix(x+280,-668,E(3,4.1,t)),mix(y+80,0,E(3,4.1,t))]:[-668,0],taut:t>4.1?1:0,flow:t<4.4?0:t>56.4?1.7:t>36&&t<50?.4:1,hands:h,look:blind?[.9*sin(t*1.7),.7*sin(t*1.1)]:t>60?[sin(t*17)*.4,-.6]:[.8,.15],eyes:blind?.9:undefined,sweat:t>58,scared:t>60?1:0,angry:t>58?0:1})}},
 mid(t){if(t<66.4&&t>4.3){for(let i=0;i<8;i++){const u=(t*.9+i/8)%1,x=mix(LX+60,LX-90,u);lite(x,16*sin(i*3+t*4),46,'#7af8ff',.7*sin(u*PI));dot(x,16*sin(i*3+t*4),5,'#dffcff')}}
  // light it swallows comes back as a burp
  if(t>17.4&&t<20.6)for(let i=0;i<5;i++){const u=(t-17.4-i*.3)/1.1;if(u<0||u>1)continue;const [x,y]=OBPOS(t),R=mix(150,430,FILL(t));dot(mix(-300,x+R*.6,u),mix(-120,y+20,u),16*(1-u*.4),'#ffe07a',K,4);lite(mix(-300,x+R*.6,u),mix(-120,y+20,u),80,'#ffe07a',.9)}
  bits(24.1,...pod('bunk'),9,['#fff6ea','#7af8ff','#5f8cff'],{v:240});sparks(24.1,...pod('bunk'),16,'#aaffff',{v:340});if(t>24.3&&t<37.4){const p=pod('bunk'),a=atan2(p[1],p[0]),r=[(hypot(...p)-90)*cos(a),(hypot(...p)-90)*sin(a)];leak(r[0],r[1],a+PI,.6);leak(112*cos(a),112*sin(a),a,.5)}
  if(t>46.9&&t<50){const a=podAng('lens'),q=[352*cos(a),352*sin(a)];bits(47.1,q[0],q[1],18,['#b684ff','#fff6ea','#ff9af0','#7ae0ff'],{v:300,d:2.6});sparks(47.1,q[0],q[1],22,'#ff9af0',{v:420})}
  if(t>57&&t<67)for(let i=0;i<12;i++){const a=t*(1+.12*(t-57))+i*TAU/12,r=462+10*sin(i*3);c.beginPath();c.arc(0,0,r,a,a+.3);c.strokeStyle='#aaf8ff88';c.lineWidth=8*E(57,59,t);c.lineCap='round';c.stroke()}
  wave(66.4,-700,0,'#ffffff',1100);sparks(67.9,-642,0,20,'#fff2b8',{v:380});if(t>66.4&&t<67.8)leak(-650,0,PI,1);wave(74.6,0,0,'#ffe07a',1300,1.6)},
 over(t){ // the choice, shown as one switch between two pictures
  const k=E(29.6,30.1,t)*(1-E(37,37.5,t));if(k>0){const m=choiceK(t);push(960,930+220*(1-k));plaque(-430,-96,860,180,['#3f55c0','#141a52']);for(const [x,on] of [[-270,!m],[270,m]]){box(x-126,-78,252,144,on?'#fff2c4':'#2a2f6a',K,5,22);}
    push(-270,-14,0,1);{const on=!m;dot(-44,0,34,on?'#ffe07a':'#4a4f8a',K,5);box(-58,30,28,16,'#c8b8d0',K,4,4);if(on)lite(-44,0,90,'#ffe07a',.8);dot(50,4,42,on?'#9af0ff66':'#3a3f7a',K,5);curve([20,-16,34,-32,54,-34],on?'#fff':'#5a5f9a',5)}pop();
    push(270,-14);{const on=m;box(-66,-34,50,72,on?'#5affa0':'#4a4f8a',K,5,16);line(-41,-34,-41,-48,K,8);for(const [i,x] of [[0,12],[1,58]]){ball(['ph','za'][i],x,40,22,1,{mood:on?3:1,ns:1})}if(on)for(let i=0;i<4;i++)dot(-10+22*((t*2+i/4)%1),-10+i*11,4,'#7af8ff')}pop();
    const a=mix(-.75,.75,choiceS(t));line(0,40,96*sin(a),40-112*cos(a),K,30);line(0,40,96*sin(a),40-112*cos(a),'#fff6ea',17);dot(96*sin(a),40-112*cos(a),25,'#ff5a4a',K,6);dot(0,42,27,'#ffc93a',K,6);label('OR',0,8,0.1,'#fff');pop()}},
 sfx:[[1,'eerie'],[4.1,'mega'],[4.5,'steam'],[8,'crash'],[8.4,'winch'],[11,'steam'],[14,'creak'],[17.6,'charge'],[20.6,'roar2'],[24.1,'n_snap'],[24.4,'steam'],[26,'n_heart'],[28,'n_heart'],[30.6,'n_switch'],[31.7,'n_switch'],[33,'n_switch'],[34,'n_switch'],[35.4,'mega'],[35.7,'poweroff'],[37,'poweroff'],[39,'steam'],[40.6,'win'],[43,'eerie'],[45,'creak'],[47.1,'crash'],[47.4,'n_glass'],[50.4,'whoosh'],[54.6,'winch'],[56.4,'sonic'],[58,'wind'],[60,'creak'],[62,'creak'],[63.4,'creak'],[64.8,'creak'],[66.4,'boom'],[66.6,'whoosh'],[67.8,'n_door'],[68.2,'whoosh'],[69.8,'whoosh'],[71.4,'whoosh'],[73.4,'mega'],[74.6,'poweron'],[75.4,'win'],[79,'n_good']]})
const choiceS=t=>{let v=0;for(const [q,z] of [[30.6,1],[31.7,0],[33,1],[34,0],[35.4,1]])v=mix(v,z,E(q-.12,q+.12,t));return v}
// ---------- The end ----------
const O1=8.2,O2=12.4,O3=15.2,O4=18.2
function runs(parts,x,y,s,a,rise=0){if(a<=0)return;push(x,y+rise*(1-a));alpha(a);c.font=s+'px '+F1;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';const w=parts.map(([t])=>c.measureText(t).width);let k=-w.reduce((p,q)=>p+q,0)/2;for(const [i,[t,col]] of parts.entries()){c.lineWidth=s*.22;c.strokeStyle='#141a4a';c.strokeText(t,k,3);c.fillStyle=col;c.fillText(t,k,0);k+=w[i]}pop()}
function subButton(x,y,k,t){push(x,y,0,k*(1+.018*sin(t*4)));const w=480,h=110;lite(0,0,330,'#ffb347',.45,150);box(-w/2,-h/2+9,w,h,'#5a0c26',K,6,h/2);box(-w/2,-h/2,w,h,vert(-h/2,h,'#ff4a55','#d5172c'),K,6,h/2);box(-w/2+30,-h/2+11,w-60,15,'#ffffff40',null,0,8);c.font='66px '+F1;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#7a0f22';c.strokeText('SUBSCRIBE',0,5);c.fillStyle='#fff';c.fillText('SUBSCRIBE',0,2);pop()}
const OUTPOS=ALL.map((n,i)=>i<13?[90+i*145,742-26*sin(i/12*PI)]:[162+(i-13)*145,952-20*sin((i-13)/11*PI)])
LV.push({num:'25',tag:'ALL',title:'CLOSED DOOR',L:15,dur:24,pal:'clear',nohud:1,nocard:1,wrap:0,
 cam:[[0,-60,60,1.0],[4.6,-60,300,.72],[24,-60,310,.7]],pst:t=>({lens:{gone:1}}),air:()=>.98,lock:()=>({out:0,in:0}),shieldT:t=>.9*E(1,2,t),
 crew:Object.fromEntries(ALL.map((n,i)=>[n,[[-3,['core',0],0,0]]])),hide:()=>true,
 over(t){
  const up=E(1.2,2.6,t);ALL.forEach((n,i)=>{const [x,y]=OUTPOS[i],m=floor((t+i*.7)/2.6),ac=j=>(j+i)%3?'wave':'cheer',d=i%2?1:-1;crewBall(n,{x,y:y+500*(1-up)+7*sin(t*1.4+i),k:'act',act:ac(m),mood:3,d,t0:m*2.6-i*.7,prev:{k:'act',act:ac(m-1),d}},{r:42,suit:1})})
  const a=sat((t-.6)/.35)*(1-E(O1-.5,O1-.1,t));if(a>0){push(960,112,-.012+.008*sin(t*1.4),1+.7*(1-sat((t-.6)/.35))**2);alpha(a);label('EVERYBODY IS INSIDE!',0,0,122,'#ffd24a',K,26,'center',F1);pop()}
  const b=E(2.4,2.9,t)*(1-E(O1-.5,O1-.1,t));if(b>0){push(960,214);alpha(b);label('25 COUNTRIES. FIVE ROOMS. ONE DOOR, AND IT IS SHUT.',0,0,44,'#fff',K,11,'center',F1);pop()}
  const nm=up*E(2.2,2.8,t);if(nm>0){push();alpha(nm);for(const [i,n] of ALL.entries()){const [x,y]=OUTPOS[i];label(NAME[n],x,y+30+7*sin(t*1.4+i),NAME[n].length>11?16.5:20,'#fff',K,5.5,'center',F1)}pop()}
  if(t<O1)return
  // the board and the button step aside for the QR card
  const as=E(O2-.1,O2+.5,t);push(mix(960,646,as),56,0,mix(1,.84,as));push(-960,-56)
  const g=E(O1,O1+.5,t),h=mix(236,330,E(O2-.1,O2+.4,t));push(960,56+h/2,0,.94+.06*g);push(-960,-56-h/2);alpha(g*.95);box(250,63,1420,h,'#0a0f3066',null,0,34);box(250,56,1420,h,vert(56,h,'#3f55c0ee','#1b2264f2'),K,6,34);box(262,68,1396,h-24,null,'#fff6ea',2.6,24);pop();pop()
  const f1=1-E(O2-.4,O2-.05,t);runs([['Thank you for ','#fff'],['flying with us.','#ffe08a']],960,132,82,E(O1+.2,O1+.6,t)*f1,18);runs([['It means more than you know.','#e0f0ff']],960,232,62,E(O1+1.1,O1+1.5,t)*f1,18)
  runs([["We're a small channel, and every subscriber",'#fff']],960,126,62,E(O2+.2,O2+.6,t),18);runs([['is ','#fff'],['one more green lamp on the station.','#8affc0']],960,206,68,E(O2+.7,O2+1.1,t),18);runs([['Subscribe to ','#fff'],['Countries by Kai','#ffe08a'],[' and turn yours on?','#fff']],960,308,60,E(O3+.1,O3+.5,t),18)
  // a green pod lamp floats up and becomes the button
  if(t>O2-.6&&t<O3+.5){const e=E(O2-.6,O3-.4,t),X=mix(1500,960,e)+16*sin(t*2)*(1-e),Y=mix(1160,520,e);push(X,Y,.12*sin(t*2.4),3.4);alpha(1-E(O3+.1,O3+.45,t));lite(0,-10,60,'#4affa0',.9);box(-10,-3,20,10,'#fff6ea',K,2.4,3);c.beginPath();c.moveTo(-9,-3);c.quadraticCurveTo(-13,-24,0,-27);c.quadraticCurveTo(13,-24,9,-3);c.closePath();paint('#4affa0',K,2.8);dot(-3,-16,3,'#fff');pop()}
  if(t>O3){const q=t-O3,k=sat(q/.5),z=k>=1?1:1+2.4*(k-1)**3+1.4*(k-1)**2,al=1-sat(q/.9);if(al>0){lite(960,520,520*(.4+q),'#8affc0',.85*al);for(let i=0;i<22;i++){const u=i*TAU/22,d=(160+320*rand(i+4))*(1-exp(-4.2*q));dot(960+cos(u)*d*1.3,520+sin(u)*d*.5+60*q*q,9*al+1,i%2?'#ffe08a':'#8affc0',K,2)}}subButton(960,mix(520,476,E(0,.5,q)),max(.05,z),t);if(t>O4){push();alpha(E(O4,O4+.4,t)*.9);box(470,560,980,80,'#1b2264',K,4,24);pop();runs([['Watch another survival','#ffe08a'],[' while we look for the next door.','#fff']],960,600,42,E(O4,O4+.4,t),14)}}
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
// a camera key is [t,x,y,zoom] or [t,'pod',dx,dy,zoom]: it then stays with that pod while the wheel turns
const camKey=k=>typeof k[1]==='string'?(()=>{const p=pod(k[1]);return[p[0]+k[2],p[1]+k[3],k[4]]})():[k[1],k[2],k[3]]
const camAt=(ks,t)=>{let i=0;while(i<ks.length-1&&t>=ks[i+1][0])i++;const a=camKey(ks[i]);if(t<ks[0][0]||i===ks.length-1)return a;const b=camKey(ks[i+1]),u=E(ks[i][0],ks[i+1][0],t);return a.map((v,j)=>j===2?exp(mix(Math.log(v),Math.log(b[2]),u)):mix(v,b[j],u))}
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
const F1='Lilita'
function plaque(x,y,w,h,col=['#3f55c0','#1b2264']){ // enamelled board with a light edge
 box(x,y+6,w,h,'#0a061f88',null,0,20);box(x,y,w,h,vert(y,h,...col),K,5,20);c.save();c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,17);c.clip();box(x,y,w,h*.42,'#ffffff1c');c.restore();box(x+6,y+6,w-12,h-12,null,'#fff6eacc',2.4,15);for(const u of [x+15,x+w-15])dot(u,y+h/2,3.6,'#7af8ff',K,1.6)}
function hud(lv,o){
 if(o<=0)return;if(!clean){push(0,-140*(1-o));plaque(26,26,470,104);box(38,38,96,80,vert(38,80,'#fff2c4','#ffc23a'),K,3.4,14);label(lv.tag||'LEVEL',86,55,19,'#7a2a12',null,0,'center',F1);label(lv.num,86,88,lv.num.length>2?36:50,'#e0402a',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,150,63,lv.title.length>17?29:35,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',151,101,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-140*(1-o));plaque(1514,26,380,104,['#2f7f9e','#17305c']);label('ZOMBIES DOWN',1538,57,23,'#cfe6ff',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1870,57,31,'#fff',K,6,'right',F1)
 {const q=sat(lv.air?.(T)??.96),hot=q<.36;label('AIR',1538,101,25,hot&&sin(T*9)>0?'#ff8a7a':'#8fffe8',K,4,'left',F1);box(1588,91,200,20,'#0f1a30',K,2.6,9);if(q>.02)box(1590,93,196*q,16,hor(1590,196,hot?'#ff5a3a':'#4affc0',hot?'#ffb04a':'#4ab8ff'),null,0,7);label(round(q*100)+'%',1870,101,27,hot?'#ffb0a0':'#fff',K,5,'right',F1)}pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#8a2a4a','#3a1030']);label(b.name,1004,48,27,'#ffd9b0',K,6,'center',F1);box(644,66,720,17,'#0a0c2a',K,3,8);if(h>.005)box(646,68,716*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function shutters(k){ // the airlock iris closes over the picture between two levels: k=1 closed, 0 open
 if(k<=.001)return;const r=1180*(1-k)**.8,n=10,a0=k*1.5;c.save();c.beginPath();c.rect(-10,-10,1940,1100);if(r>2){for(let i=0;i<=n;i++){const a=a0-i*TAU/n;i?c.lineTo(960+r*cos(a),540+r*sin(a)):c.moveTo(960+r*cos(a),540+r*sin(a))}c.closePath()}const g=c.createRadialGradient(960,540,0,960,540,1150);g.addColorStop(0,'#fff6ea');g.addColorStop(.5,'#ff9a7a');g.addColorStop(1,'#8a3a62');c.fillStyle=g;c.fill('evenodd');c.clip('evenodd')
 for(let i=0;i<n;i++){const a=a0+i*TAU/n,x=960+r*cos(a),y=540+r*sin(a),b=a+PI/2+.42;line(x,y,x+1500*cos(b),y+1500*sin(b),K,15);line(x+5,y+5,x+1500*cos(b)+5,y+1500*sin(b)+5,'#ffffff55',5);const u=x+230*cos(b+.2)+0,v=y+230*sin(b+.2);dot(u,v,10,'#ffc93a',K,4)}c.restore()
 if(r>2){c.beginPath();for(let i=0;i<=n;i++){const a=a0+i*TAU/n;c.lineTo(960+r*cos(a),540+r*sin(a))}c.closePath();paint(null,K,16);paint(null,'#7af8ff',5)}}
function levelCard(lv){
 if(T<.55&&lv.i>0)shutters(1-E(.12,.55,T));if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#0d0a2edc');for(const y of [366,708]){box(0,y,1920,8,'#fff6ea',K,3);box(0,y+2.4,1920,3.2,'#7af8ff')}pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label('LEVEL '+lv.num,0,0,170,'#ffc93a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*230,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3,ns:1,gear:HATS[n]||0});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,(lv.boss?212:186)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#1fa08a','#14526a']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5321e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5,z*.5);for(const e of [-1,1])for(const u of [-1,1]){const P=[e*p,u*(z-m),e*p,u*z,e*(p-m),u*z];pathL(P,K,15);pathL(P,'#7af8ff',9);pathL(P,'#fff6ea',3)}pop()}}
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
function applyState(lv,t){ // everything about the station at one moment, worked out from the level
 T=t;L=lv.L;ZERO=lv.zero?(typeof lv.zero==='function'?lv.zero(t):lv.zero):L<7?1:0;RING=lv.ring?lv.ring(t):L>=8?1:0;ROT=(lv.rot0||0)+(lv.turn?lv.turn(t):L>=8?t*.045:0);LX=lv.lx?lv.lx(t):L>=8?-566:-196
 PST={...lv.pst?.(t)};for(const k in lv.build||{}){const b=lv.build[k];PST[k]={...PST[k],k:sat((t-b)/.9)}}
 POW=lv.power?k=>lv.power(k,t):()=>1;AIRP=lv.airp?k=>lv.airp(k,t):()=>sat((lv.air?.(t)??.96)*1.05);LOCK=lv.lock?.(t)||{out:0,in:0};SHIELD=lv.shieldT?.(t)??0;FLOW=lv.flow?.(t)??1;EUP=lv.eup?.(t)??0;wind=lv.wind?.(t)??.3}
function setup(i){const lv=LV[i],q=T;S={i,lv,tracks:{},Z:[],shots:[],tl:[],hits:[],kills:[]};Object.assign(S,simulate(lv));applyState(lv,0)
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n));S.crew=crew.filter(n=>!(lv.missing||[]).includes(n));for(const n of S.crew)S.tracks[n]=track(n,lv)
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const w=S.tracks[n]&&where(n);return w?{x:w.x,y:w.y,air:0}:null};T=q}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}return min(a,24)}
const podList=()=>['lock',...PN,'core'].filter(k=>has(k))
function boat(lv,t,sil){ // the whole station with everybody in it
 sunWings(lv.wingK?lv.wingK(t):L>4?1:0,lv.wingTilt?.(t)??0);wheel();spokes();if(!PST.lock?.gone)neck();const pods=podList();for(const k of pods)podBack(k)
 if(!sil){for(const k in STN){const p=STN[k][0];if(!has(p)||(PST[p]?.k??1)<1||L<(STN[k][4]||0)||PST[p]?.bare)continue;const [x,y]=stAt(k);push(x,y,0,STN[k][3],1);THING[STN[k][2]]();pop()}}
 lv.under?.(t);const out=[];if(!sil)for(const n of S.crew){if(lv.hide?.(n,t))continue;const w=where(n);if(w.suit){out.push([n,w]);continue}const sad=!w.mood&&(AIRP(podOf(S.tracks[n][segI(S.tracks[n],t)].a)||'core')<.3||(lv.alarm?.(t)??0)>.4);crewBall(n,w,{mood:sad?1:undefined,...lv.look?.(n,t)})}
 lv.inside?.(t);for(const k of pods)podFront(k);if(has('lock'))lockDoors();if(!sil)bunting();lv.fit?.(t);if(!sil)drawTulips();for(const [n,w] of out)crewBall(n,w,lv.look?.(n,t))}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;c=ctxMain;applyState(lv,t);HITS=S.hits;F=round(t*60);S0T=START[i]
 const cm=HCAM||camAt(lv.cam,t);cam={x:cm[0],y:cm[1],z:cm[2]};if(!HCAM&&!lv.boss&&lv.L>=9&&RING>=1)cam.z*=1+.12*E(.78,.84,cm[2])*(1-E(.96,1.3,cm[2]));if(!HCAM){cam.x+=6*sin(t*.5)/cam.z;cam.y+=5*sin(t*.63+1)/cam.z;const p=lv.punch?.(t)||0;cam.z*=1+p}
 const q=shaking(lv),p=typeof lv.pal==='function'?lv.pal(t):lv.pal
 sky(p,lv.skyO?.(t)||{});driftBack();push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.004*sin(t*.4)+(lv.roll?.(t)??0),cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){silh(lv,t,p);pop();air2({dust:.6});return}
 lv.far?.(t);drawHorde(false);lv.back?.(t);boat(lv,t);drawHorde(true);lv.mid?.(t);drawShots();shield(SHIELD);lv.front?.(t);pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 air2(lv.dustO?.(t)||{});lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((q<.07||q>.13?1-q*2:.2)*.75);box(0,0,1920,1080,'#e8f4ff');pop()}})
 lv.over?.(t);if(bare)return;finish(lv,t)}
function finish(lv,t){hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv);if(lv.wrap!==0&&t>lv.dur-.34)shutters(E(lv.dur-.34,lv.dur-.02,t))}
let ctxMain=null
let DK=null
function darkness(d,L0){
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(4,6,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1);for(const n in JOIN){const i=LV.findIndex(l=>(l.news||[]).includes(n));JOIN[n]=i<0?LV.length-2:i}
{let r=0;for(const lv of LV){lv.rot0=r=lv.rotFix??r;if(!lv.hook)r+=lv.turn?lv.turn(lv.dur):lv.L>=8?lv.dur*.045:0}}
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;S={lv};k+=lv.nohud||lv.hook?0:simulate(lv).kills.length});S=null}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i];if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'station',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,'tulip',s.x||0,0]),kills:S.Z.filter(z=>z.tk>0&&z.tk<lv.dur).map(z=>[z.tk,z.how,0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}

}
