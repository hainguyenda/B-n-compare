window.makeTrainFilm=async(O={})=>{
const BASE=O.base??'train/',KS=O.scale??1;
const createCanvas=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;if(O.cpu){const g=el.getContext.bind(el);el.getContext=(k,o)=>g(k,{...o,willReadFrequently:true})}return el}
const {cos,sin,PI,sqrt,hypot,atan2,abs,min,max,floor,round,exp,pow}=Math,TAU=PI*2
const rand=i=>{let x=Math.imul((i*12371)|0,1597334677);x=Math.imul(x^(x>>>16),2246822519);return ((x^(x>>>13))>>>0)/4294967296}
const sat=x=>max(0,min(x,1)),ramp=(x,a,b)=>sat((x-a)/(b-a)),smooth=x=>x*x*(3-2*x),E=(a,b,t=T)=>smooth(ramp(t,a,b)),mix=(a,b,f)=>a+(b-a)*f
const vert=(y,h,...co)=>grad(0,y,0,h,...co),hor=(x,w,...co)=>grad(x,0,w,0,...co)
const K='#1c1115',gold='#ffbd27',white='#ffffff',teal='#6ff0ff',hot='#ff4038',ice='#d7eeff',I={},flags={};let c=null,T=0,F=0,SILO=null,SILOZ=0,DIM=0;const clamp=(a,l,h)=>min(h,max(l,a)),move=(a,b)=>E(a,b,T),pulse=(a,b,x,d)=>move(a,b)-move(x,d);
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
// ===================== The mountains: everything rolls past, the train stays in the middle of the picture =====================
// The train goes to the right. x,y are measured from the train; y=0 is the top of the rail, up is negative.
// DIST is how far the train has come, so a thing standing in the wood at X is seen at X-DIST.
const W=1920,H=1080,{ceil}=Math
let TR2=0,TUN=[],L=1,cam={x:0,y:0,z:1},pal='ember',DIST=0,SPD=300,BR=[],HILLK=1,SHEER=0
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
const lit=(co,k)=>{const n=parseInt(co.slice(1,7),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
const mixc=(a,b,k)=>{const p=s=>{const n=parseInt(s.slice(1,7),16);return[n>>16,n>>8&255,n&255]},A=p(a),B=p(b);return'#'+A.map((v,i)=>round(mix(v,B[i],k)).toString(16).padStart(2,'0')).join('')}
// Stored still pictures: only the ones in use are kept. Past 120 MB the picture not drawn for the longest time is given back.
const LAYER={},USED={};let DRAWN=0,HELD=0;const HOLDMAX=120*1048576
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=HOLDMAX)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=HOLDMAX||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// s sky top>low · cl cloud light,dark · m mountain far, snow · h hill far,near · t tree crowns · p pines · g grass light,dark · e earth · sun [x,y,r,colour] · sh shade over things [colour,strength]
const VAL={
 ember:{s:['#7f62b4','#e98a86','#ffc061'],cl:['#ffb27a','#c8648c'],m:['#7f7db8','#ffeadc'],h:['#6d5c92','#4c4a64'],t:['#f0472e','#ff8a22','#ffc02e'],p:['#33505a','#1f353f'],g:['#e2a03c','#a8641f'],e:['#6a5148','#46343a'],sun:[1380,330,74,'#ffe27a']},
 dawn:{s:['#5a4fa0','#d77a9e','#ffb98a'],cl:['#ffc6a8','#a85f96'],m:['#6f6cae','#ffe3e6'],h:['#5e5790','#403f63'],t:['#e8503a','#ff9a3a','#ffd05a'],p:['#2f4860','#1c2f42'],g:['#d59a4a','#94603a'],e:['#5c4a54','#3c3040'],sun:[420,380,66,'#fff0b0']},
 day:{s:['#3f97dc','#8ed0f0','#fff0c4'],cl:['#ffffff','#cfe2f0'],m:['#8fa9d4','#ffffff'],h:['#7f97b4','#5a7a72'],t:['#f04a30','#ff9420','#ffcf3a'],p:['#2f6a5e','#1e4a48'],g:['#f0b848','#bd7f28'],e:['#84685a','#5a4540'],sun:[1500,190,56,'#fffbd8']},
 gold:{s:['#e08a3a','#ffc05a','#fff0a8'],cl:['#fff0c0','#e8a05a'],m:['#c08a86','#fff4dc'],h:['#a4705e','#775043'],t:['#e8432a','#ff8f1e','#ffd23a'],p:['#5a5a3c','#3a3f2e'],g:['#f4c04a','#c07a24'],e:['#7e5a42','#543a30'],sun:[1100,300,92,'#fffbd0']},
 dusk:{s:['#3f2f78','#b4508a','#ff8a5a'],cl:['#ff9a7a','#7f3f86'],m:['#5a4f94','#f6c8d4'],h:['#4c3f78','#32304f'],t:['#d63f3a','#f07a2e','#ffb23a'],p:['#28405a','#18283c'],g:['#c4803e','#7e4c2e'],e:['#523e4c','#342838'],sun:[1560,420,88,'#ffcf6a'],sh:['#2a1a5a',.12]},
 fog:{s:['#8fa3ae','#c3cfc9','#eee6cf'],cl:['#eef2ea','#aebcbc'],m:['#a9b9c2','#dfe8e6'],h:['#97a9ad','#7a8d8c'],t:['#c8604a','#dd9450','#e4c070'],p:['#5a7674','#40585a'],g:['#bfa868','#8c7a4c'],e:['#73695e','#514a48'],sun:[980,260,60,'#fff8e0'],sh:['#c8d2cc',.22],fog:1},
 river:{s:['#2f86b8','#7fd0d8','#ffe4b0'],cl:['#fff6e4','#a8d4dc'],m:['#7a9fc4','#ffffff'],h:['#6c96a0','#46706e'],t:['#f2512e','#ff9e22','#ffd84a'],p:['#24665e','#154542'],g:['#e8b84a','#a87c2c'],e:['#75655c','#4e4342'],sun:[360,240,58,'#fff8d0']},
 rust:{s:['#5e3050','#c85a42','#ffa04a'],cl:['#ff9e64','#8e3e54'],m:['#7a4e6e','#ffd8bc'],h:['#663e56','#442c3c'],t:['#d8341f','#f0701c','#ffaa2a'],p:['#40404a','#282830'],g:['#c87f30','#80481e'],e:['#5a4038','#3a2a2c'],sun:[700,380,80,'#ffd06a'],sh:['#5a1a2a',.1]},
 storm:{s:['#1e2438','#3f4a68','#8d7f8c'],cl:['#7a8096','#2a3048'],m:['#46506e','#aab4c8'],h:['#384258','#262e40'],t:['#9e3a34','#b8662e','#c89040'],p:['#22343c','#141f28'],g:['#8a743e','#55452a'],e:['#443c40','#2a2630'],sh:['#101a3a',.3],rain:1},
 moon:{s:['#0d1436','#24346c','#5a5f9c'],cl:['#4c5a94','#1a2450'],m:['#38467e','#b8c8f0'],h:['#2a3560','#1a2342'],t:['#8a3448','#a8583a','#b8843c'],p:['#16283e','#0c1828'],g:['#5e5a5c','#363548'],e:['#302e44','#1e1c30'],sun:[1420,220,58,'#f4f6ff'],moon:1,sh:['#0e1a4a',.4]},
 snow:{s:['#5a86c0','#b4d4ec','#fff0e4'],cl:['#ffffff','#b8cde4'],m:['#90a8d0','#ffffff'],h:['#a4b8d4','#7d94b4'],t:['#d8483a','#f0903a','#ffd06a'],p:['#3a6478','#24465a'],g:['#f4f8ff','#c0d2ea'],e:['#8892a8','#5c6680'],sun:[520,220,52,'#fffdf0'],flakes:1},
 maple:{s:['#c0486a','#ff8a6a','#ffd49a'],cl:['#ffd0b0','#d86a7a'],m:['#a06a9a','#fff0ea'],h:['#8c4e74','#643a54'],t:['#e42a2a','#ff5a26','#ff9a2e'],p:['#46405a','#2c2a40'],g:['#f0903a','#b04e26'],e:['#6e4846','#4a3034'],sun:[1500,300,70,'#fff0b8']},
 teal:{s:['#1f5a78','#4fb0a8','#ffe0a0'],cl:['#ffe8c0','#5a9aa0'],m:['#4f86a0','#f4fff4'],h:['#3f7480','#29535c'],t:['#ea4e34','#ff9a2e','#ffd650'],p:['#1e5458','#113a40'],g:['#d8b04e','#94782e'],e:['#5e5a58','#3e3c42'],sun:[1220,260,64,'#fff4c0']},
 night:{s:['#070a20','#141c48','#3a2f6a'],cl:['#2a3468','#0e1434'],m:['#232c5a','#8494c8'],h:['#1a2146','#10152e'],t:['#5e2438','#74402e','#7e5c34'],p:['#0e1a2c','#070e1a'],g:['#3a3848','#222234'],e:['#24223a','#141226'],sun:[300,200,44,'#dfe6ff'],moon:1,sh:['#070d30',.55]},
 blood:{s:['#1a0a1e','#5a1628','#d8482a'],cl:['#a83a34','#2a0e24'],m:['#4a2440','#e89a8a'],h:['#381c34','#221222'],t:['#7e1f22','#a03a1e','#b86a24'],p:['#1c1622','#0f0c14'],g:['#7a4428','#43241e'],e:['#3a2428','#22161c'],sun:[960,300,130,'#ff7a3a'],sh:['#2a0820',.34]},
 home:{s:['#4a9ae4','#ffc4a8','#fff2b0'],cl:['#ffffff','#ffc8b0'],m:['#8aa0d8','#ffffff'],h:['#7f90b8','#5c7a7c'],t:['#f2432a','#ff9620','#ffd83e'],p:['#2c6a5a','#1c4a44'],g:['#f6c44e','#c4882c'],e:['#86695a','#5a4642'],sun:[1420,250,78,'#fff6b8']}}
const P=()=>VAL[pal]
// height of the ground at a place in the wood: the track rolls a little, so a long train bends
let HILL=X=>13*sin(X/530)+7*sin(X/231+1)
const gy=x=>HILL(x+DIST)*HILLK+SHEER*x
const gya=x=>(gy(x+40)-gy(x-40))/80
const inBR=X=>BR.find(b=>X>b[0]&&X<b[1])
// ---------- painted sheets for the distance ----------
function skyPic(p){const S=VAL[p];return layer('sky'+p,960,540,()=>{box(0,0,960,540,vert(0,440,...S.s));
 for(let i=0;i<9;i++){const y=26+i*34+14*rand(i*5),x=-60+1000*rand(i*7),w=130+240*rand(i*3);for(let j=0;j<5;j++){const u=x+(j-2)*w*.24+20*rand(i*9+j),v=y+(j%2?4:-3)+3*rand(j+i),q=w*(.28-.05*abs(j-2)),r=6+7*rand(i+j*3);c.globalAlpha=.5;dot(u,v+4,q,S.cl[1],null,0,r);c.globalAlpha=.85;dot(u,v,q,S.cl[0],null,0,r*.72);c.globalAlpha=1}}
 if(S.moon)for(let i=0;i<150;i++)dot(rand(i*3)*960,rand(i*7)*330,.5+1.1*rand(i*5)**3,i%4?'#ffffffcc':'#ffe0a0')})}
const TILE=2400
function peaks(S,R,n,base,h0,h1,col,snow,sd){const Q=[];for(let i=0;i<n;i++)Q.push([i*TILE/n+rand(sd+i)*TILE/n*.7,mix(h0,h1,rand(sd+i*3)),mix(1.05,1.6,rand(sd+i*5))]);Q.sort((a,b)=>a[1]-b[1]).reverse()
 for(const [x0,h,k] of Q)for(const o of [-TILE,0,TILE]){const x=x0+o,w=h*k;if(x+w<0||x-w>TILE)continue;const y=base-h,N=7,l=[],r=[];for(let j=1;j<=N;j++){const u=j/N;l.push([x-w*u+(rand(sd+j*3+x0)-.5)*26,y+h*u*(.94+.06*rand(j+x0))]);r.push([x+w*u+(rand(sd+j*7+x0)-.5)*26,y+h*u*(.94+.06*rand(j*5+x0))])}
  const all=[x,y,...r.flat(),...l.slice().reverse().flat()];poly(all,vert(y,h,lit(col,.12),mixc(col,S.s[2],.35)),lit(col,-.42),4)
  poly([x,y,...r.flat(),x+w*.2,base,x+w*.1,y+h*.55,x-w*.04,y+h*.3],lit(col,-.2)+'aa')
  if(snow){const z=h*.42,a=[x,y];r.slice(0,3).forEach(q=>a.push(...q));a.push(x+w*.3,y+z*1.02,x+w*.2,y+z*.72,x+w*.1,y+z*1.12,x-w*.02,y+z*.76,x-w*.12,y+z*1.18,x-w*.22,y+z*.8,x-w*.33,y+z*1.05);l.slice(0,3).reverse().forEach(q=>a.push(...q));poly(a,snow,lit(col,-.42),3);poly([x,y,r[0][0],r[0][1],r[1][0],r[1][1],x+w*.18,y+z*.7,x+w*.07,y+z*.62,x-w*.02,y+z*.35],lit(mixc(snow,col,.42),.05))}}}
const mountPic=p=>{const S=VAL[p];return layer('mount'+p,TILE,470,()=>{peaks(S,0,6,470,200,400,S.m[0],S.m[1],11);peaks(S,0,8,470,110,230,mixc(S.m[0],S.h[0],.55),mixc(S.m[1],S.m[0],.25),47)},.6)}
const pineShape=(x,y,h,a,b,ink)=>{const w=h*.27;box(x-h*.03,y-h*.12,h*.06,h*.13,lit(b,-.35));const q=[x,y-h];for(let i=1;i<=4;i++){const v=y-h+h*.23*i;q.push(x+w*(.28+.18*i),v,x+w*(.12+.14*i),v-h*.03)}const m=[];for(let i=4;i>=1;i--){const v=y-h+h*.23*i;m.push(x-w*(.12+.14*i),v-h*.03,x-w*(.28+.18*i),v)}q.push(...m.reduce((o,_,i)=>i%2?o:[...o,m[i],m[i+1]],[]));poly(q,a,ink,ink?2.4:0);poly([x,y-h,x+w*.46,y-h*.77,x+w*.2,y-h*.6,x+w*.82,y-h*.3,x+w*.3,y-h*.18,x+w*.05,y-h*.5],b)}
// a crown of leaves: several lobes under one outline, light from the upper left, single leaves cut out at the rim
const crown=(x,Y,r,co,ink,sd,lob,flat=1)=>{const L0=lob||[[0,0,.78],[-.55,.16,.56],[.56,.12,.58],[-.26,-.42,.56],[.34,-.4,.54],[.02,.42,.5]],leafy=(u,v,z,k)=>{const q=[],n=max(9,round(z/7.5));for(let i=0;i<n*2;i++){const a=i*PI/n+k,m=z*(i%2?.9:1.05)*(.96+.08*rand(sd+i*3+k*7));q.push(u+m*cos(a),v+m*sin(a)*flat)}return q}
 if(ink)L0.forEach(([a,b,z],k)=>poly(leafy(x+a*r,Y+b*r*flat,z*r,k),ink,ink,ink.length>7?3:7));L0.forEach(([a,b,z],k)=>poly(leafy(x+a*r,Y+b*r*flat,z*r,k),lit(co,-.26)));L0.forEach(([a,b,z],k)=>poly(leafy(x+a*r-r*.04,Y+b*r*flat-r*.06,z*r*.86,k),co));L0.forEach(([a,b,z],k)=>{if(b<.2)poly(leafy(x+a*r-r*.1,Y+b*r*flat-r*.13,z*r*.5,k),lit(co,.2))})
 for(let i=0;i<r*.34;i++){const a=rand(sd+i*3)*TAU,z=r*Math.sqrt(rand(sd+i*7))*.98,u=x+z*cos(a),v=Y+z*sin(a)*.8*flat,m=r*(.05+.035*rand(i));push(u,v,rand(i*5)*TAU);poly([0,-m*1.3,m*.35,-m*.3,m*1.2,-m*.2,m*.45,m*.3,m*.6,m*1.1,0,m*.55,-m*.6,m*1.1,-m*.45,m*.3,-m*1.2,-m*.2,-m*.35,-m*.3],lit(co,[-.42,.36,-.2,.55][i%4]));pop()}}
const maple=(x,y,r,co,ink,sd=0,trunk=1)=>{if(trunk){poly([x-r*.15,y,x-r*.07,y-r*1.1,x+r*.07,y-r*1.1,x+r*.17,y],'#5a3626',ink,ink?4:0);line(x-r*.03,y-r*.1,x-r*.01,y-r*.8,'#7a4c34',r*.04);for(const d of [-1,1]){line(x,y-r*.72,x+d*r*.45,y-r*1.3,ink||'#5a3626',r*.13);line(x,y-r*.72,x+d*r*.45,y-r*1.3,'#5a3626',r*.08)}}crown(x,y-r*1.55,r,co,ink,sd)}
const bushy=(x,y,r,co,ink,sd=0)=>crown(x,y-r*.3,r,co,ink,sd,[[0,-.1,.6],[-.62,.12,.46],[.64,.1,.48],[-1.1,.26,.32],[1.12,.24,.34]],.86)
const hillPic=p=>{const S=VAL[p];return layer('hill'+p,TILE,360,()=>{
 for(const [k,co,sd,y0,am] of [[0,S.h[0],3,150,56],[1,S.h[1],19,232,40]]){const f=x=>y0+am*sin(x/TILE*TAU*2+sd)+am*.5*sin(x/TILE*TAU*5+sd*2);const q=[0,360];for(let x=0;x<=TILE;x+=40)q.push(x,f(x));q.push(TILE,360);
  for(let i=0;i<(k?64:80);i++){const x=(i+.6*rand(sd+i))*TILE/(k?64:80),h=(k?74:46)*(.7+.6*rand(sd+i*3)),y=f(x)+8,pc=mixc(S.p[0],co,k?.35:.62);if(rand(sd+i*9)<(k?.36:.2)){crown(x,y-h*.2,h*.34,mixc(S.t[i%3],co,k?.3:.5),null,i)}else pineShape(x,y,h,pc,lit(pc,-.18))}
  poly(q,vert(y0-60,240,co,lit(co,-.16)))}
 for(let i=0;i<30;i++){const x=(i+rand(i*3))*TILE/30;crown(x,330+12*rand(i),26+16*rand(i*5),mixc(S.t[i%3],S.h[1],.18),null,i+50)}},.75)}
// the ravine under a bridge: cliffs, water, trees far below
const ravinePic=p=>{const S=VAL[p];return layer('rav'+p,2000,900,()=>{const co=mixc(S.h[1],S.e[0],.6),wat=S.sh?mixc('#7fdcf0',S.sh[0],S.sh[1]):'#7fdcf0';box(0,0,2000,900,vert(0,900,mixc(S.s[1],S.h[0],.55),S.h[0],S.h[1]))
 // far wall of the ravine with ledges
 const wall=(y0,am,co,sd,n)=>{const f=x=>{const m=abs(x-1000)/1000;return y0+(1-m**1.7)*am+34*sin(x*.013+sd)};const q=[0,900];for(let x=0;x<=2000;x+=50)q.push(x,f(x)+(rand(x+sd)-.5)*26);q.push(2000,900);poly(q,vert(y0,am+300,lit(co,.2),co,lit(co,-.34)),lit(co,-.5),5);for(let i=0;i<n;i++){const x=rand(i*3+sd)*2000,y=f(x)+40+rand(i*5+sd)*300,w=60+70*rand(i);poly([x-w,y,x-w*.5,y-18,x+w*.6,y-14,x+w,y+6,x+w*.7,y+30,x-w*.6,y+34],lit(co,i%2?.14:-.2),lit(co,-.45),3)}return f}
 {const far=mixc(S.h[0],co,.35),f0=wall(-30,90,lit(far,.12),29,20);for(let i=0;i<44;i++){const x=i*46+20*rand(i*3),y=f0(x)+14+40*rand(i*5);i%4?crown(x,y-14,17+10*rand(i),mixc(S.t[i%3],far,.42),null,i+80):pineShape(x,y+10,78,mixc(S.p[0],far,.45),mixc(S.p[1],far,.4))}for(let i=0;i<7;i++)dot(150+i*290,250+40*sin(i*2),210,lit(S.s[1],.2)+'44',null,0,34)}
 const f1=wall(70,330,lit(co,.16),3,26);for(let i=0;i<30;i++){const x=i*68+30*rand(i),y=f1(x)+26+50*rand(i*3);i%3?crown(x,y-20,28+18*rand(i),mixc(S.t[i%3],co,.18),lit(co,-.5),i):pineShape(x,y+14,110,mixc(S.p[0],co,.2),S.p[1],lit(co,-.5))}
 // three steps of falling water
 const cx=1010;for(const [x,y,w,h] of [[cx-90,330,120,190],[cx-20,500,170,190],[cx+60,670,220,190]]){poly([x-w*.5,y,x+w*.5,y-6,x+w*.6,y+h,x-w*.62,y+h],vert(y,h,'#ffffff',lit(wat,.4),wat),lit(co,-.5),5);for(let i=0;i<6;i++)line(x-w*.4+i*w*.16,y+14+10*rand(i),x-w*.46+i*w*.19,y+h-16,'#ffffffcc',5);for(let i=0;i<7;i++)dot(x-w*.6+i*w*.2,y+h,20+8*rand(i),'#ffffffdd',null,0,13)}
 const f2=wall(230,560,co,17,30);for(let i=0;i<34;i++){const x=i*60+30*rand(i*3+5);if(abs(x-1000)<230)continue;const y=f2(x)+30+60*rand(i*7);i%3?crown(x,y-24,36+22*rand(i*5),S.t[i%3],lit(co,-.6),i+60):pineShape(x,y+16,140,S.p[0],S.p[1],lit(co,-.6))}
 poly([700,900,820,846,1240,840,1420,900],wat,lit(co,-.5),5)},.62)}
// ---------- things standing beside the track ----------
const OBJ={ // [width,height,draw]  (0,0)=foot in the middle
 mapleA:[300,330,S=>maple(0,0,112,S.t[0],K,1)],mapleB:[260,300,S=>maple(0,0,96,S.t[1],K,7)],mapleC:[220,250,S=>maple(0,0,80,S.t[2],K,13)],
 pineA:[170,330,S=>pineShape(0,0,310,S.p[0],S.p[1],K)],pineB:[140,250,S=>{pineShape(-14,0,230,S.p[0],S.p[1],K);pineShape(34,0,150,lit(S.p[0],.08),S.p[1],K)}],
 bush:[190,90,S=>bushy(0,-12,58,S.t[1],K,4)],bushR:[190,90,S=>bushy(0,-12,56,S.t[0],K,9)],bushY:[190,90,S=>bushy(0,-12,60,mixc(S.t[2],S.t[1],.3),K,14)],
 rock:[170,90,S=>{const co=mixc('#8d8791',S.e[0],.3);poly([-76,4,-58,-40,-20,-68,26,-60,64,-30,78,4],vert(-68,72,lit(co,.18),lit(co,-.3)),K,5);poly([-50,-34,-20,-60,20,-54,2,-30],lit(co,.34));poly([26,-52,58,-26,66,0,30,0],lit(co,-.35)+'99')}],
 fence:[330,90,S=>{for(const x of [-140,-30,80]){box(x,-74,17,76,vert(-74,76,'#b8743c','#74421f'),K,4,2)}box(-160,-60,320,13,'#a8683a',K,4,3);box(-160,-34,320,13,'#96592e',K,4,3)}],
 sign:[120,150,S=>{box(-44,-70,11,72,'#8a5230',K,4);box(34,-70,11,72,'#8a5230',K,4);box(-54,-140,108,78,vert(-140,78,'#8e3436','#6a2028'),K,5,3);push(0,-101);for(const d of [-1,1]){line(d*24,24,-d*20,-20,K,11);line(d*24,24,-d*20,-20,'#e8dcc4',6);push(-d*20,-20,d*-.78);box(-13,-7,26,14,'#e8dcc4',K,3,2);pop()}pop()}],
 pole:[130,300,S=>{box(-6,-280,12,282,hor(-6,12,'#9a6238','#5e381f'),K,4,2);box(-50,-262,100,10,'#7e4c2a',K,4,2);box(-38,-232,76,9,'#7e4c2a',K,4,2);for(const x of [-42,42])box(x-5,-276,10,14,'#8fe0d8',K,3,3)}],
 logs:[260,130,S=>{for(const [x,y] of [[-78,-22],[-26,-22],[26,-22],[78,-22],[-52,-66],[0,-66],[52,-66],[-26,-108]]){dot(x,y,25,'#8a5230',K,5);dot(x-2,y-1,18,'#e8bf84','#a86c3a',3);dot(x-2,y-1,9,null,'#b87c46',3)}}],
 tower:[230,360,S=>{for(const x of [-70,60]){line(x,0,x*.72,-190,K,17);line(x,0,x*.72,-190,'#8a5a34',9)}line(-60,-40,56,-150,K,10);line(-60,-40,56,-150,'#a06a3e',5);box(-86,-300,172,112,hor(-86,172,'#c8804a','#8a4e2a','#5e331e'),K,6,5);for(let i=0;i<4;i++)box(-88,-290+i*27,176,6,'#4a4a5a',K,2);poly([-100,-298,0,-352,100,-298],'#3a7a78',K,6);line(70,-200,104,-176,K,13);line(70,-200,104,-176,'#8b97a8',7)}],
 shed:[520,360,S=>{const w='#4c4c5e';box(-220,-190,440,192,vert(-190,192,lit(w,.1),lit(w,-.25)),K,6);for(let i=0;i<14;i++)line(-206+i*32,-188,-206+i*32,0,'#2c2a3a88',3);poly([-250,-184,-130,-290,130,-290,250,-184],vert(-290,106,'#5e5a6e','#3a3648'),K,7);for(let i=0;i<9;i++)line(-120+i*30,-286,-226+i*56,-188,'#2c2a3a77',4);box(-150,-130,150,132,'#1a1220',K,6);for(const x of [-138,-102,-66,-30])box(x,-122,28,32,'#ffb43a',K,4);for(const [x,y] of [[60,-140],[134,-140]]){box(x,y,52,66,'#ffc04a',K,6);line(x+26,y,x+26,y+66,K,5);line(x,y+33,x+52,y+33,K,5)}box(-30,-326,60,44,'#5e5a6e',K,5);poly([-44,-322,0,-352,44,-322],'#3a3648',K,5)}],
 crane:[540,420,S=>{for(const x of [-90,30]){line(x,0,x+16,-240,K,15);line(x,0,x+16,-240,'#554a5e',8)}for(let i=0;i<4;i++)line(-86+4*i,-i*60,40+4*i,-60-i*60,'#554a5e',6);box(-110,-330,150,96,vert(-330,96,'#6a5c74','#3f3850'),K,6);box(-90,-310,40,40,'#ffb43a',K,5);box(-20,-310,40,40,'#ffb43a',K,5);poly([-124,-326,-36,-374,56,-326],'#7a4a3a',K,6);line(36,-300,196,-396,K,18);line(36,-300,196,-396,'#6a5a70',10);line(190,-394,190,-270,K,6);poly([150,-270,230,-270,216,-226,164,-226],'#7a5a44',K,5)}],
 mill:[360,330,S=>{box(-130,-150,260,152,vert(-150,152,'#6a5668','#3e3446'),K,6);poly([-150,-146,-90,-206,110,-206,152,-146],'#4a3e52',K,6);for(const x of [-60,10]){box(x-15,-300,30,100,hor(x-15,30,'#86606a','#4a3440'),K,5);box(x-20,-306,40,12,'#5a4450',K,4)}for(let i=0;i<4;i++)box(-108+i*58,-110,34,40,'#ffb43a',K,4)}],
 stump:[120,80,S=>{poly([-40,4,-30,-44,30,-44,42,4],hor(-40,82,'#a86a3c','#6a3c20'),K,5);dot(0,-44,30,'#e8bf84',K,5,9);dot(0,-44,16,null,'#b87c46',3,5)}],
 barrels:[180,120,S=>{for(const [x,y] of [[-46,0],[14,0],[-16,-58]]){box(x-26,y-58,52,58,hor(x-26,52,'#c87f48','#8a4c28'),K,5,8);box(x-28,y-46,56,7,'#4a4a5a',K,2);box(x-28,y-18,56,7,'#4a4a5a',K,2)}}],
 lampG:[70,190,S=>{box(-6,-120,12,122,'#4a5466',K,4,2);box(-18,-168,36,46,'#4fe89a',K,5,6);poly([-24,-166,0,-188,24,-166],'#2a6a62',K,5);box(-24,-124,48,9,'#2a6a62',K,4,2)}],
 lampR:[70,190,S=>{box(-6,-120,12,122,'#4a5466',K,4,2);box(-18,-168,36,46,'#ff5a4a',K,5,6);poly([-24,-166,0,-188,24,-166],'#7e2430',K,5);box(-24,-124,48,9,'#7e2430',K,4,2)}]}
function objPic(k,p=pal){const [w,h,fn]=OBJ[k],S=VAL[p],m=16;return layer('o'+k+p,w+2*m,h+2*m,()=>{push(w/2+m,h+m-6);fn(S);pop();const s=S.sh;if(s){c.globalCompositeOperation='source-atop';c.globalAlpha=s[1];c.fillStyle=s[0];c.fillRect(0,0,w+2*m,h+2*m);c.globalAlpha=1;c.globalCompositeOperation='source-over'}},1.3)}
const obj=(k,x,y,s=1,a=0)=>{const [w,h]=OBJ[k],m=16;push(x,y,a,s);c.drawImage(objPic(k),-w/2-m,-h-m+6,w+2*m,h+2*m);pop()}
// what grows beside the track; a level can ask for its own mix
const SCENE={wood:['mapleA','pineA','mapleB','bushR','pineB','rock','mapleC','bush','stump','pineA'],mill:['shed','logs','crane','barrels','mapleB','mill','fence','logs','sign'],line:['pole','bush','fence','mapleC','rock','pole','pineB','sign'],high:['pineA','rock','pineB','rock','stump','pineA'],town:['fence','lampG','mapleA','barrels','lampG','mapleC','tower','bush']}
let SCN='wood',FIX=[] // FIX: [name, place in the wood, scale, how far back]
const span=(x0,x1,step,fn)=>{for(let i=floor(x0/step);i<=ceil(x1/step);i++)fn(i,i*step)}
const edgeX=(m=60)=>[cam.x-960/cam.z-m,cam.x+960/cam.z+m]
function sheet(im,w,h,par,yb,z,o=0){const s=z*w/im.width,X=((-(DIST+o)*par*z-cam.x*par*z)%(w*z)+w*z)%(w*z);for(let x=X-w*z;x<W;x+=w*z)c.drawImage(im,x,yb-h*z,w*z+1,h*z)}
function sky(p,o={}){pal=p;const S=VAL[p];c.drawImage(skyPic(p),0,0,W,H)
 if(S.sun){const [x,y,r,co]=S.sun,X=x-cam.x*.02,Y=y-cam.y*.05;lite(X,Y,r*5,co,S.moon?.4:.7);dot(X,Y,r,co);if(!S.moon){c.save();c.beginPath();c.arc(X,Y,r,0,TAU);c.clip();c.globalAlpha=.5;for(let i=0;i<4;i++)box(X-r,Y+r*(.05+.26*i),2*r,r*(.06+.03*i),S.s[2]);c.restore()}else{dot(X-r*.3,Y-r*.2,r*.2,'#c8d2ee');dot(X+r*.3,Y+r*.25,r*.14,'#c8d2ee')}}
 const z=cam.z,yb=540+(gy(cam.x)-56-70*TR2-cam.y)*z,q=z**.42;sheet(mountPic(p),TILE,470,.035,yb-52*q,q*.94);sheet(hillPic(p),TILE,360,.13,yb+34*q,q*.92)
 if(S.fog||o.fog)for(let i=0;i<7;i++){const x=((i*420-T*16*(1+i%3)-DIST*.1)%2700+2700)%2700-400;c.globalAlpha=.5;dot(x,yb-90*q+30*sin(i*2),360,S.cl[0],null,0,60);c.globalAlpha=1}}
// ---------- the ground, with holes where a bridge crosses ----------
function ground(){const S=P(),[x0,x1]=edgeX(80),st=36,B=BR.filter(b=>b[1]-DIST>x0&&b[0]-DIST<x1),bot=cam.y+560/cam.z+40
 if(B.length){const im=ravinePic(pal),z=max(.9,cam.z*.82),Y=540+(gy(cam.x)-70-cam.y)*cam.z;for(const b of B){const a=960+(b[0]-DIST-cam.x)*cam.z,e=960+(b[1]-DIST-cam.x)*cam.z;c.save();c.setTransform(c.canvas.width/1920,0,0,c.canvas.width/1920,0,0);const mid=((b[0]+b[1])/2-DIST-cam.x)*.6*cam.z+960;c.beginPath();c.rect(a-90,0,e-a+180,1080);c.clip();c.fillStyle=VAL[pal].h[1];c.fillRect(a-90,Y,e-a+180,1100);for(let u=mid-1100*z-4400*z;u<1920;u+=2200*z)if(u+2200*z>0)c.drawImage(im,u,Y-14,2200*z+1,990*z);c.restore()}}
 const seg=[];let a=x0;for(const b of B){const u=b[0]-DIST,v=b[1]-DIST;if(u>a)seg.push([a,u,a===x0?0:1,1]);a=v}if(a<x1)seg.push([a,x1,a===x0?0:1,0])
 for(const [u,v,cl,cr] of seg){const top=[],n=max(2,ceil((v-u)/st));for(let i=0;i<=n;i++){const x=mix(u,v,i/n);top.push(x,gy(x)-58-70*TR2+4*sin((x+DIST)*.05)+3*sin((x+DIST)*.13))}
  const R=[];if(cr)for(let y=0;y<12;y++)R.push(v+[6,-10,4,-16,-2,-20][y%6]-y*5,gy(v)-24+y*66);else R.push(v,bot);const Lf=[];if(cl)for(let y=11;y>=0;y--)Lf.push(u-[6,-10,4,-16,-2,-20][y%6]+y*5,gy(u)-24+y*66);else Lf.push(u,bot)
  const Y=gy((u+v)/2);poly([...top,...R,...Lf],vert(Y-58,430,S.g[0],mixc(S.g[0],S.g[1],.6),S.g[1],lit(S.g[1],-.35)),K,4)
  if(cl||cr){c.save();c.beginPath();c.moveTo(top[0],top[1]);for(let i=2;i<top.length;i+=2)c.lineTo(top[i],top[i+1]);for(const Q of [R,Lf])for(let i=0;i<Q.length;i+=2)c.lineTo(Q[i],Q[i+1]);c.closePath();c.clip();for(const [on,x,d] of [[cl,u,1],[cr,v,-1]])if(on){const co=lit(S.e[0],.06);poly([x-d*60,gy(x)+30,x+d*170,gy(x)+42,x+d*150,gy(x)+200,x+d*190,gy(x)+420,x+d*170,bot,x-d*90,bot],vert(gy(x)+30,520,lit(co,.12),co,lit(co,-.4)),K,4);for(let j=0;j<16;j++){const y=gy(x)+52+floor(j/2)*62,w=52+30*rand(j*3),X=x+d*(j%2?96:18)+d*14*rand(j);blob([X-w*.5,y+4,X-w*.3,y-14,X+w*.35,y-12,X+w*.5,y+8,X+w*.34,y+26,X-w*.4,y+24],lit(co,j%3?.2:-.16),lit(co,-.45),3,.5)}}c.restore()}
  // ballast
  const A=[],Z=[];for(let i=0;i<=n;i++){const x=mix(u,v,i/n);A.push(x,gy(x)-24);Z.unshift(x,gy(x)+34)}poly([...A,...(()=>{const o=[];for(let i=0;i<Z.length;i+=2)o.push(Z[i],Z[i+1]);return o})()],vert(Y-24,58,lit(S.e[0],.14),S.e[1]),K,3.4)
  span(u+DIST,v+DIST,23,(i,X)=>{const x=X-DIST+9*rand(i);if(x<u+6||x>v-6)return;const y=gy(x)+(i%2?31:-20)+4*rand(i*3);dot(x,y,3+3*rand(i*7),lit(S.e[0],.3-.4*rand(i*5)),K,1.4,2.6+2*rand(i))})}
 // patches, turf and leaves on the ground
 span(x0+DIST,x1+DIST,190,(i,X)=>{const x=X-DIST+90*rand(i*3);if(inBR(x+DIST+130)||inBR(x+DIST-130))return;for(const [y,k] of [[88,0],[180,1],[300,2]])dot(x+80*rand(i+k*5),gy(x)+y+40*rand(i*7+k),70+60*rand(i*5+k),lit(i+k&1?S.g[1]:S.g[0],i+k&1?-.08:.16)+'77',null,0,11+8*rand(i+k))})
 span(x0+DIST,x1+DIST,58,(i,X)=>{const x=X-DIST+40*rand(i*3);if(inBR(x+DIST+30)||inBR(x+DIST-30))return;const y=gy(x)+54+150*rand(i*7)**1.4,s=.7+.6*rand(i*5)+(y-gy(x))*.002,co=i%3?S.g[0]:S.t[2];push(x,y,0,s);poly([-20,2,-17,-13,-11,-1,-6,-22,0,-2,7,-17,10,-1,18,-11,20,2],lit(co,i%2?.14:-.14));pathL([-20,2,-17,-13,-11,-1,-6,-22,0,-2,7,-17,10,-1,18,-11,20,2],lit(S.g[1],-.45),2.2);pop();if(i%4===0){push(x+30,y+18,rand(i)*3,s);leaf(8,S.t[i%2]);pop()}})
}
const leaf=(r,co)=>{poly([0,-r,r*.3,-r*.35,r,-r*.45,r*.55,r*.15,r*.7,r*.75,0,r*.45,-r*.7,r*.75,-r*.55,r*.15,-r,-r*.45,-r*.3,-r*.35],co,K,1.6);line(0,r*.4,0,r*1.2,K,1.6)}
function rails(gapA,gapB){const S=P(),[x0,x1]=edgeX(70),sh=S.sh,wd=sh?mixc('#8a5c3a',sh[0],sh[1]):'#8a5c3a',ir=sh?mixc('#9aa4b4',sh[0],sh[1]*.7):'#a4aebc'
 span(x0+DIST,x1+DIST,54,(i,X)=>{const x=X-DIST;if(X>gapA&&X<gapB)return;const y=gy(x),a=gya(x),b=inBR(X);push(x,y,a);poly([-15,20,9,20,19,-18,-3,-18],lit(wd,i%2?-.08:.06),K,3);poly([-15,20,9,20,9,b?29:26,-15,b?29:26],lit(wd,-.4),K,2.6);pop()})
 const run=(dy,w,co)=>{let on=0;const go=[];let q=[];for(let x=x0;x<=x1;x+=30){const X=x+DIST;if(X>gapA&&X<gapB){if(q.length>2)go.push(q);q=[];continue}q.push(x,gy(x)+dy)}if(q.length>2)go.push(q);for(const p of go){pathL(p,K,w+5);pathL(p,co,w);pathL(p.map((v,j)=>j%2?v-w*.24:v),lit(co,.5),w*.3)}}
 run(-13,4.4,ir);run(10,7,ir)}
// a second track behind ours. brk: from this place on it leads to the broken bridge
let R2E=1e12
function rails2(k=1){if(k<=0)return;let [x0,x1]=edgeX(70);x1=min(x1,R2E-DIST);if(x1<x0+60)return;const sh=P().sh,wd=sh?mixc('#7a5034',sh[0],sh[1]):'#7a5034',ir=sh?mixc('#8a94a4',sh[0],sh[1]*.7):'#949eac',o=-86*k;const q=[],r=[];for(let x=x0;x<=x1;x+=50){q.push(x,gy(x)+o-16);r.unshift(gy(x)+o+20,x)}poly([...q,...r.reduce((a,_,i)=>i%2?a:[...a,r[i+1],r[i]],[])],lit(P().e[1],.04),K,3);span(x0+DIST,x1+DIST,50,(i,X)=>{const x=X-DIST;if(inBR(X)&&0)return;const y=gy(x)+o;poly([-12,14,8,14,16,-13,-3,-13].map((v,j)=>v+(j%2?y:x)),lit(wd,i%2?-.1:.04),K,2.6)});for(const [dy,w] of [[-9,3.6],[7,5.4]]){const p=[];for(let x=x0;x<=x1;x+=40)p.push(x,gy(x)+o+dy);pathL(p,K,w+4.4);pathL(p,ir,w)}}
// a tunnel: TUN=[[from,to]] in places of the wood. back: rock wall with timber frames and lamps. front: the mouth we go in or out by
function tunnel(front){for(const [a0,b0] of TUN){const [x0,x1]=edgeX(300),a=a0-DIST,b=b0-DIST;if(b<x0||a>x1)continue;const S=P(),co=lit(S.e[1],-.1),top=cam.y-540/cam.z-60;if(!front){const u=max(a,x0),v=min(b,x1);poly([u,top,v,top,v,gy(v)-20,u,gy(u)-20],vert(-700,700,lit(co,-.5),co,lit(co,.16)));span(max(a0,x0+DIST),min(b0,x1+DIST),92,(i,X)=>{for(let j=0;j<6;j++){const x=X-DIST+50*rand(i*7+j),y=-70-j*120-60*rand(i*3+j);blob([x-44,y,x-26,y-32,x+30,y-28,x+46,y+4,x+20,y+30,x-30,y+26],lit(co,(rand(i*5+j)-.5)*.34),lit(co,-.5),4,.5)}});
   span(max(a0+60,x0+DIST),min(b0-60,x1+DIST),420,(i,X)=>{const x=X-DIST,y=gy(x);for(const u of [-170,170]){box(x+u-13,-430+y,26,400,hor(x+u-13,26,'#9a6238','#5e381f'),K,5,3)}box(x-210,-462+y,420,34,'#8a5230',K,5,4);line(x-160,-380+y,x-100,-432+y,K,16);line(x-160,-380+y,x-100,-432+y,'#8a5230',9);line(x+160,-380+y,x+100,-432+y,K,16);line(x+160,-380+y,x+100,-432+y,'#8a5230',9);if(!S0L)lantern2(x,-372+y,1.3)})}
  else for(const [x,d,on] of [[a,1,a>x0-500],[b,-1,b<x1+500]])if(on){const y=gy(x),far=d>0?x0-900:x1+900,w='#8d8791';// hill in front, with an arch
    const fo=d>0?1-sat((DIST+300-a0)/520):0;if(fo>0){push();alpha(fo);c.beginPath();c.moveTo(x-d*30,y+60);c.lineTo(x-d*46,y-420);c.quadraticCurveTo(x+d*60,y-640,x+d*420,top-300);c.lineTo(x+d*1500,top-300);c.lineTo(x+d*1500,y+60);c.closePath();
    paint(vert(y-700,760,S.g[0],lit(S.g[1],-.2)),K,8);bushy(x+d*150,y-420,70,S.t[0],K,3);bushy(x+d*330,y-560,90,S.t[1],K,8);bushy(x+d*120,y+40,60,S.t[2],K,12);pop()}for(let i=0;i<7;i++){const v=y+20-i*66;push(x-d*(34+i*2),v);box(-34,-60,68,62,lit(w,i%2?-.12:.06),K,5,7);pop()}box(x-54,y-470,130,44,lit(w,.1),K,6,6);bushy(x-d*70,y+30,46,S.t[2],K,12);bushy(x+d*10,y-478,54,S.t[1],K,15)}}}
let S0L=0
// timber legs under a bridge
function trestle(gapA=1e9,gapB=1e9){const S=P(),[x0,x1]=edgeX(140),wd=S.sh?mixc('#7a4a30',S.sh[0],S.sh[1]):'#7a4a30';for(const b of BR){if(b[1]-DIST<x0||b[0]-DIST>x1)continue
 span(max(b[0]+40,x0+DIST),min(b[1]-40,x1+DIST),236,(i,X)=>{if(X<b[0]+30||X>b[1]-30||X>gapA-20&&X<gapB+20)return;const x=X-DIST,y=gy(x)+30,d=min(620,(1-abs((X-(b[0]+b[1])/2)/((b[1]-b[0])/2))**3)*700+90);for(const [u,w,k] of [[34,13,-.3],[-34,13,-.3],[17,17,0],[-17,17,0]]){const q=[x+u,y,x+u*2.3,y+d];line(...q,K,w+7);line(...q,lit(wd,k),w);if(k>-.1)box(q[2]-24,q[3]-10,48,26,'#8d8791',K,5,5)}for(let j=1;j<6;j++){const v=y+j*110;if(v>y+d)break;const k=1+1.3*(v-y)/d;line(x-34*k,v,x+34*k,v,K,14);line(x-34*k,v,x+34*k,v,lit(wd,.12),8);line(x-34*k,v,x+30*k,v-104,K,10);line(x-34*k,v,x+30*k,v-104,lit(wd,-.12),5)}})
 const A=max(b[0],x0+DIST),Z=min(b[1],x1+DIST);const run=(u,v)=>{if(v-u<8)return;const q=[];for(let i=0;i<=8;i++){const x=mix(u,v,i/8)-DIST;q.push(x,gy(x)+32)}pathL(q,K,24);pathL(q,lit(wd,.1),16);pathL(q.map((t,i)=>i%2?t-4:t),lit(wd,.32),4)};if(gapB<A||gapA>Z)run(A,Z);else{run(A,gapA);run(gapB,Z)}}}
// things at their place in the wood, back to front. row 1 = far (slower), 0 = right behind the track
function scenery(row){const S=P(),set=SCENE[SCN];if(row===1){const par=.42,[x0,x1]=edgeX(420),k=.72;c.save();span((x0-cam.x)+(DIST+cam.x)*par,(x1-cam.x)+(DIST+cam.x)*par,170,(i,X)=>{const x=X-(DIST+cam.x)*par+cam.x+90*rand(i*3);const n=['pineA','mapleB','pineB','mapleA','pineA','mapleC'][floor(rand(i*7)*6)];obj(n,x,gy(x)-50-70*TR2+8*rand(i),k*(.75+.4*rand(i*5)))});c.restore();
  const [a,b]=edgeX(0);poly([a,gy(a)-64-70*TR2,b,gy(b)-64-70*TR2,b,gy(b)-30,a,gy(a)-30],S.g[1]+'88');return}
 const [x0,x1]=edgeX(300);span(x0+DIST,x1+DIST,330,(i,X)=>{const X1=X+150*rand(i*3);if(inBR(X1-90)||inBR(X1+90))return;if(FIX.some(f=>abs(f[1]-X1)<(f[4]??260)))return;const n=set[((i*7+floor(rand(i*5)*3))%set.length+set.length)%set.length],x=X1-DIST;obj(n,x,gy(x)-48-72*TR2,.86+.3*rand(i*9))})
 for(const [n,X,s,dy] of FIX)if(X-DIST>x0-300&&X-DIST<x1+300)obj(n,X-DIST,gy(X-DIST)-48-72*TR2+(dy??0),s??1)}
const LOW={wood:['bushR','rock','mapleS','bushY','stump','bush','rock'],mill:['logs','bushR','barrels','mapleS','rock','stump','bush'],line:['bush','fence','mapleS','rock','bushY'],high:['rock','pineS','rock','stump'],town:['bushY','fence','barrels','mapleS']}
Object.assign(OBJ,{mapleS:[250,150,S=>{bushy(34,-16,66,S.t[0],K,21);bushy(-46,-6,46,S.t[1],K,25)}],pineS:[200,190,S=>{pineShape(-46,0,150,S.p[0],S.p[1],K);pineShape(40,0,170,lit(S.p[0],.1),S.p[1],K)}]})
function lowRows(no){const set=LOW[SCN]||LOW.wood,[x0,x1]=edgeX(330);for(const [y,s,st,sd] of [[205,1.05,290,3],[345,1.5,350,8]]){if(no&&y<300)continue;if(cam.y+560/cam.z<y-150*s)continue;span(x0+DIST,x1+DIST,st,(i,X)=>{const X1=X+120*rand(i*3+sd);if(inBR(X1-120)||inBR(X1+120))return;const x=X1-DIST;obj(set[((i*5+floor(rand(i*7+sd)*4))%set.length+set.length)%set.length],x,gy(x)+y+24*rand(i*5+sd),s*(.85+.3*rand(i*9+sd)))})}}
// close things that rush by in front of everything
function near(k=0){if(k<=0||cam.z<1.3)return;const S=P(),par=1.55,b=1080+30;span((DIST*par)-1300,(DIST*par)+1300,620,(i,X)=>{const x=960+(X-DIST*par)+300*rand(i*3)-cam.x*.4;if(rand(i*11)>.62)return;push(x,b+(1-k)*200,0,1.5);poly([-90,30,-70,-60,-50,0,-30,-96,-6,0,20,-70,34,6,66,-44,84,30],lit(S.g[1],-.45));pop()})}
function weather(o={}){const S=P(),n=o.leaves??1,v=SPD+90;for(let i=0;i<22*n;i++){const z=.7+rand(i*3),x=((rand(i*7)*2300-(T*70+DIST*cam.z*.6)*z)%2300+2300)%2300-190,y=((rand(i*11)*1300+T*(60+50*z)+40*sin(T*1.6+i))%1240)-80;push(x,y,T*(1+rand(i))*(i%2?1:-1)+i,z);poly([0,-9,3,-3,9,-4,5,2,6,8,0,5,-6,8,-5,2,-9,-4,-3,-3],S.t[i%3],'#0006',1);pop()}
 if(S.rain||o.rain)for(let i=0;i<120;i++){const z=.6+rand(i*3),x=((rand(i*7)*2300-T*(500+SPD)*z)%2300+2300)%2300-190,y=((rand(i*11)*1300+T*1500*z)%1300)-110;line(x,y,x-9*z,y+34*z,'#cfe0ff77',2*z)}
 if(S.flakes||o.flakes)for(let i=0;i<110;i++){const z=.5+rand(i*3),x=((rand(i*7)*2300-(T*60+DIST*.5)*z)%2300+2300)%2300-190,y=((rand(i*11)*1300+T*110*z)%1240)-80;dot(x,y,3.4*z,'#ffffffdd')}
 if(S.fog||o.fog)for(let i=0;i<5;i++){const x=((i*560-T*60-DIST*.4)%2900+2900)%2900-500;c.globalAlpha=.26*(o.fog??1);dot(x,860+60*sin(i*3+T*.3),520,'#f0f2ea',null,0,120);c.globalAlpha=1}}
// ===================== Small loose things =====================
const sparks=(t0,x,y,n=10,co='#ffe07a',o={})=>{const q=T-t0,D=o.d??.8;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=(o.a??0)+(rand(i*3+t0)-.5)*(o.sp??TAU),v=(o.v??240)*(.4+.8*rand(i*7+t0)),e=1-exp(-3*q),l=16*(1-q/D),g=(o.g??260)*q*q;line(x+cos(a)*v*e*.8-(o.drag??0)*q,y+sin(a)*v*e*.8+g,x+cos(a)*(v*e*.8+l)-(o.drag??0)*q,y+sin(a)*(v*e*.8+l)+g,co,3.4*(1-q/D)+.5)}if(q<.12)lite(x,y,70,co,1-q/.12)}
const bits=(t0,x,y,n,co,o={})=>{const q=T-t0,D=o.d??1.6;if(q<0||q>D)return;for(let i=0;i<n;i++){const a=(o.a??-PI/2)+(rand(i*3+t0)-.5)*(o.sp??2.6),v=(o.v??330)*(.4+.8*rand(i*7+t0));push(x+cos(a)*v*q-(o.drag??0)*q,y+sin(a)*v*q+(o.g??640)*q*q,q*(3+5*rand(i))*(i%2?1:-1)+i);alpha(1-E(D*.7,D,q));const s=(o.s??1)*(.7+.8*rand(i*5));if(o.leaf)leaf(9*s,co[i%co.length]);else if(o.plank)box(-22*s,-4*s,44*s,8*s,co[i%co.length],K,2.6,1);else poly([-13*s,-8*s,5*s,-13*s,14*s,2*s,-2*s,12*s],co[i%co.length],K,2.4);pop()}}
const wave=(t0,x,y,col='#fff2c0',R=700,D=1.1,a0=-PI,a1=PI)=>{const q=T-t0;if(q<0||q>D)return;const r=R*(1-exp(-2.6*q));for(let j=0;j<3;j++){c.beginPath();c.arc(x,y,max(1,r-j*34),a0,a1);paint(null,[col,'#ffffff',col][j],(16-4*j)*(1-q/D))}}
const dust=(t0,x,y,n=6,s=1,drag=0)=>{const q=T-t0;if(q<0||q>1.1)return;for(let i=0;i<n;i++){const a=PI+PI*(i+.5)/n;puff(x+cos(a)*120*s*(1-exp(-3*q))-drag*q,y+sin(a)*50*s*(1-exp(-3*q))-10*q,(34+60*q)*s,i,.6*(1-q/1.1))}}
const rope=(pts,w=7,co='#d8a65a')=>{curve(pts,K,w+5,.6);curve(pts,co,w,.6);curve(pts,lit(co,.4),w*.3,.6)}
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
const GLOVE=['#ffffff','#d5ddf0']
function hand(x,y,a,k){push(x,y,a,k);dot(0,0,4.9,GLOVE[0],K,1.9);dot(2.4,-3.4,2.1,GLOVE[0],K,1.3);pop()}
let ARMK='' // tells the same person apart in two views
function arm(n,i,cx,cy,k,p,pole,tilt=0){rigKey=n+ARMK+(i?'·far':'·near')
 const a=atan2(p[1]-cy,p[0]-cx),s=[cx+12.5*k*cos(a+(i?-.3:.3)),cy+12.5*k*sin(a+(i?-.3:.3))],e=joint(...s,p[0],p[1],12.5*k,12.5*k,pole);rigKey=null
 for(const [q,w] of [[K,8.4],[GLOVE[1],4.8]]){c.beginPath();c.moveTo(s[0],s[1]);c.quadraticCurveTo(e[0]*1.5-(s[0]+e[2])*.25,e[1]*1.5-(s[1]+e[3])*.25,e[2],e[3]);c.lineCap='round';c.strokeStyle=q;c.lineWidth=w*k;c.stroke()}
 return e}
// both hands now, carried smoothly from what they did before. A change of job swings them round the ball, never through it
const HANDT=.62
// each hand is [x,y,angle]; the angle never wraps, so a second change of mind in the middle of a swing stays smooth
const atT=(t,f)=>{const q=T;T=t;const r=f();T=q;return r}
function pose(p,k,sd,cx,cy){const H=reach(p,p.d,k,sd,cx,cy),R=p.t0===undefined?H:atT(p.t0,()=>reach(p,p.d,k,sd,cx,cy));return H.map(([x,y],i)=>{const r=atan2(R[i][1],R[i][0]);return[x,y,r+da(atan2(y,x),r)]})}
function handsAt(p,k,r,sd,cx,cy,n=0){
 const H=pose(p,k,sd,cx,cy);if(p.t0===undefined||!p.prev||n>6||T>=p.t0+HANDT)return H
 const v=p.prev,q=v.st&&!v.moved?stBall(v.st):p.x===undefined?[cx,cy+r]:[p.x,p.y],x=q[0],y=q[1]-r,u=E(p.t0,p.t0+HANDT,T),a=handsAt(v,k,r,sd,x,y,n+1),A0=atT(p.t0,()=>handsAt(v,k,r,sd,x,y,n+1)),B0=atT(p.t0,()=>pose(p,k,sd,cx,cy))
 if(p.hands||v.hands)return H.map((h,i)=>{const X=mix(a[i][0],h[0],u),Y=mix(a[i][1],h[1],u);return[X,Y,atan2(Y,X)]})
 return H.map((h,i)=>{const e=B0[i][2]-A0[i][2],z=mix(a[i][2]+e-da(e,0),h[2],u),l=mix(hypot(a[i][0],a[i][1]),hypot(h[0],h[1]),u);return[l*cos(z),l*sin(z),z]})}
// ===================== The rescue train: one lime cart grows into an engine with seven working cars =====================
// Toy-like and round, drawn for this film. Every car has its own outline and its own job. (0,0) of a car = middle, on the rail.
const TL='#219a92',TD='#0f5f62',TK='#0a3f46',CR='#fdeecb',CD='#dcc08e',BS='#f4b731',BD='#b8741c',RD='#dc2f34',RK='#8e1a26',WD='#b4713c',WK='#74421f'
let PST={},DRV=0,SIG='g',CRN={},PUMP=1,FIRE=1,STM=1,WHI=0
let STG=null
const STAGE=()=>STG||(L<2?'cart':L<10?'pot':'big')
const SEQ=[['cart2',2,4],['hosp',3,99],['kitch',4,99],['store',5,99],['crane',6,99],['map',7,99],['bunk',9,99],['sig',11,99],['cab',7,8]]
let CARS=[]
const carsOf=(l,add=[],cut=[])=>SEQ.filter(q=>(l>=q[1]&&l<=q[2]||add.includes(q[0]))&&!cut.includes(q[0])).map(q=>q[0])
const CW=k=>k==='cart2'?158:240
const baseX=k=>{if(k==='loco')return 0;let x=-130;for(const q of CARS){if(q===k)return x-CW(q)/2;x-=CW(q)+10}return x-120}
const has=k=>(k==='loco'||CARS.includes(k))&&!PST[k]?.gone
function pod(k){const s=PST[k]||{},x=baseX(k)+(s.dx||0),w=k==='loco'?(STAGE()==='big'?110:60):76,o=k==='loco'&&STAGE()==='big'?106:0;const y0=gy(x+o-w),y1=gy(x+o+w);return[x,(y0+y1)/2+(s.dy||0)-(o?o*(y1-y0)/(2*w):0),atan2(y1-y0,2*w)+(s.rot||0)]}
const FL=k=>k==='loco'?(STAGE()==='cart'?-47:-52):k==='cart2'?-47:-50
const RF={hosp:-212,kitch:-206,store:-188,crane:-50,map:-216,bunk:-206,sig:-176,cab:-196,cart2:-47}
const roofY=k=>k==='loco'?(STAGE()==='big'?-226:-206):k==='store'&&PST.store?.open?-50:RF[k]
// a point of a car, carried along by its rocking
const at=(k,x,y)=>{const p=pod(k),C=cos(p[2]),Z=sin(p[2]);return[p[0]+x*C-y*Z,p[1]+x*Z+y*C]}
// ---------- wheels and frames ----------
function wheel(x,y,r,o={}){const a=(DIST+(o.d??0))/r,n=o.n??6;push(x,y);dot(0,0,r,o.rim??'#3c3a4c',K,o.w??4.4);dot(0,0,r*.8,o.in??'#1f1c2c',K,2);c.rotate(a);for(let i=0;i<n;i++){const q=i*TAU/n;line(0,0,r*.78*cos(q),r*.78*sin(q),K,r*.24);line(0,0,r*.76*cos(q),r*.76*sin(q),o.sp??'#8b97ab',r*.13)}dot(0,0,r*.27,o.hub??BS,K,2.6);if(o.cw){c.beginPath();c.arc(0,0,r*.78,.6,2.54);c.closePath();paint(o.sp??'#8b97ab',K,2.6)}pop()}
function under(w=236,co=TD,o={}){const h=w/2;box(-h,-50,w,17,vert(-50,17,lit(co,.12),lit(co,-.35)),K,5,4);for(const s of [-1,1]){const x=s*(h-46);box(x-38,-34,76,13,'#3b3748',K,4,4);wheel(x-21,-9,16);wheel(x+21,-9,16);dot(x,-27,5.5,BS,K,2.4)}for(const s of [-1,1]){box(s>0?h-3:-h-9,-44,12,9,'#57536a',K,3,2)}}
const frame=(ox,oy,ow,oh,or,ix,iy,iw,ih,ir,f,b=5)=>{c.beginPath();c.roundRect(ox,oy,ow,oh,or);c.roundRect(ix,iy,iw,ih,ir);c.fillStyle=f;c.fill('evenodd');c.strokeStyle=K;c.lineWidth=b;c.stroke()}
const shine=(x,y,w,h)=>{c.save();c.beginPath();c.roundRect(x,y,w,h,14);c.clip();c.globalAlpha=.2;poly([x+w*.06,y,x+w*.2,y,x+w*.04,y+h,x-w*.1,y+h],'#fff');poly([x+w*.27,y,x+w*.32,y,x+w*.16,y+h,x+w*.11,y+h],'#fff');c.restore()}
const rivets=(x0,x1,y,n,co=BS,r=2.6)=>{for(let i=0;i<n;i++)dot(mix(x0,x1,i/(n-1)),y,r,co,K,1.3)}
const lampPost=(x,y,co,on=1)=>{box(x-3,y-14,6,16,'#4b5468',K,2.6);box(x-9,y-36,18,23,on?co:'#4a4658',K,3.4,4);poly([x-12,y-35,x,y-46,x+12,y-35],lit(co,-.55),K,3);if(on)lite(x,y-25,54,co,.55);box(x-4,y-32,4,14,'#ffffff99',null,0,2)}
function smoke(x,y,k=1,s=1,dark=0){if(k<=0)return;for(let i=0;i<11;i++){const q=(T*1.05+i/11)%1,v=SPD*.55;puff(x-v*q*1.1-26*q,y-104*q*s-24*sin(q*2),(26+104*q)*s,i+q*.6,.95*k*(1-q)**.7,dark)}}
const jet=(x,y,a,k=1,l=120)=>{if(k<=.03)return;push(x,y,a);for(let i=0;i<9;i++){const q=(T*2.8+i/9)%1;puff(8+l*q*k,(rand(i*3)-.5)*46*q*k,(16+58*q)*k,i+q,.8*(1-q)*min(1,k*2))}pop()}
// ---------- LEVEL 1: the pump cart ----------
const CS=.72,small=fn=>{push(0,7,0,CS);c.translate(0,-7);fn();pop()}
const pumpA=()=>.3*sin(T*7.2)*PUMP
function cart(o={}){const G='#a8dc26',g2='#5f9412';for(const x of [-62,62])wheel(x,-16,23,{rim:G,in:'#2a3a18',sp:'#c8f04a',hub:'#5f9412',n:6});box(-96,-62,192,38,vert(-62,38,'#c2f03c',G,'#7fb41a'),K,5.4,6);box(-102,-68,204,11,'#cdf55a',K,4.4,4);push(0,-42,0,.62);mapleLeaf(24,RD);pop();rivets(-86,-40,-34,3,'#e8ffa0');rivets(40,86,-34,3,'#e8ffa0');box(94,-52,13,13,'#57536a',K,3,3);box(-107,-52,13,13,'#57536a',K,3,3)
 box(56,-104,10,38,hor(56,10,'#ffd86a','#b8741c'),K,3.4,3);dot(61,-106,8,'#ffd86a',K,3);lantern2(84,-68,1.1)}
const mapleLeaf=(r,co)=>poly([0,-r*1.2,r*.2,-r*.6,r*.52,-r*.78,r*.42,-r*.2,r*.84,-r*.46,r*.92,-r*.2,r*1.25,-r*.1,r*.7,r*.4,r*.8,r*.62,r*.1,r*.52,r*.1,r*1.1,-r*.1,r*1.1,-r*.1,r*.52,-r*.8,r*.62,-r*.7,r*.4,-r*1.25,-r*.1,-r*.92,-r*.2,-r*.84,-r*.46,-r*.42,-r*.2,-r*.52,-r*.78,-r*.2,-r*.6],co,lit(co,-.5),3)
function cartPump(){ // the rocking handle, in front of the driver. The grip is where his hands are
 const a=pumpA();poly([2,-68,-10,-112,4,-112,24,-68],'#8cc41c',K,4.4);poly([22,-68,2,-112,14,-114,40,-68],'#b6e832',K,4.4);push(3,-114,a);box(-36,-6,82,12,'#c2f03c',K,4.4,5);box(-42,-9,17,18,'#5f9412',K,3.6,5);dot(0,0,8,BS,K,3.4);pop()}
function lantern2(x,y,s=1,on=1){push(x,y,.04*sin(T*6+x),s);box(-13,-9,26,9,'#4b5468',K,3.4,3);box(-11,-38,22,30,on?'#ffd75a':'#6a6478',K,3.6,3);line(-4,-38,-4,-8,K,2);line(5,-38,5,-8,K,2);poly([-15,-37,-8,-50,8,-50,15,-37],'#4b5468',K,3.4);dot(0,-54,5,null,K,3);pop();if(on)lite(x,y-24*s,96*s,'#ffb63a',.7)}
// ---------- the teapot engine: LEVEL 2 to 9 ----------
function pot(o={}){const L5=L>=5&&!PST.loco?.nocow;smoke(133,-226,FIRE,.9);
 box(-122,-54,244,20,vert(-54,20,'#e4474a',RK),K,5.4,5);wheel(-74,-15,22,{sp:'#ffce5a',n:8});wheel(-4,-21,28,{sp:'#ffce5a',cw:1,n:8});wheel(70,-21,28,{sp:'#ffce5a',cw:1,n:8});const q=(DIST/28),rx=15*cos(q),ry=15*sin(q);line(-4+rx,-21+ry,70+rx,-21+ry,K,12);line(-4+rx,-21+ry,70+rx,-21+ry,'#c4cede',6);for(const x of [-4,70])dot(x+rx,-21+ry,5,BS,K,2.4)
 // canopy
 for(const x of [-114,-24])box(x,-186,8,134,BS,K,3.4,3)
 // spout and handle, a pot on wheels
 c.lineCap='round';curve([80,-94,118,-108,120,-164,134,-208],K,42,.6);curve([80,-94,118,-108,120,-164,134,-208],TL,31,.6);curve([74,-104,110,-118,111,-166,125,-206],lit(TL,.4),7,.6);push(135,-212,.14);box(-25,-13,50,18,BS,K,4.4,6);pop()
 curve([4,-152,-16,-170,-18,-104,4,-88],K,20,.6);curve([4,-152,-16,-170,-18,-104,4,-88],BS,11,.6)
 blob([42,-184,96,-162,108,-112,90,-64,42,-52,-6,-64,-24,-112,-12,-162],radial(42,-118,74,lit(TL,.42),TL,TD),K,6,.55);curve([-12,-86,16,-72,42,-68,70,-72,97,-88],CR,11,.5);curve([-12,-86,16,-72,42,-68,70,-72,97,-88],'#0002',3,.5);blob([6,-150,30,-168,40,-160,18,-138,4,-128],'#ffffff66')
 dot(42,-116,25,BS,K,4.4);dot(42,-116,18,FIRE?radial(42,-116,18,'#fff2a0','#ff9a2e','#d8421e'):'#2a2030',K,3);if(FIRE){lite(42,-116,60,'#ff9a3a',.7);for(let i=0;i<3;i++)line(30+i*12,-132,30+i*12,-100,K,3.4)}
 poly([8,-174,18,-196,66,-196,76,-174],BS,K,4.6);dot(42,-203,10,RD,K,4)
 // whistle
 box(84,-196,9,26,BS,K,3,2);poly([79,-196,98,-196,94,-210,83,-210],BS,K,3)
 box(-132,-204,124,16,vert(-204,16,CR,CD),K,5,7);for(let i=0;i<6;i++)poly([-130+i*20.4,-190,-109.6+i*20.4,-190,-111.6+i*20.4,-176,-120+i*20.4,-172,-128+i*20.4,-176],i%2?CR:RD,K,3)
 lantern2(112,-54,1.05);if(L5){for(let i=0;i<6;i++){const u=i/5;poly([118+4*u,-46+4*u,128+4*u,-46+4*u,138+36*u,4,122+34*u,4],i%2?CR:TL,K,3.4)}box(112,-50,24,9,BS,K,3.4,3)}else box(118,-50,14,14,'#57536a',K,3.4,3)
 if(WHI)jet(90,-212,-1.1,WHI,190)}
// ---------- the big engine: LEVEL 10 to MAX ----------
function big(o={}){smoke(196,-254,FIRE,1.25);smoke(122,-226,FIRE*.7,.9)
 box(-118,-54,330,19,vert(-54,19,TD,TK),K,5,4)
 wheel(-78,-13,20,{rim:TD,sp:CD});for(const x of [2,88,174])wheel(x,-29,36,{rim:'#4a3a3c',in:'#211a24',sp:'#d8a24a',hub:BS,cw:1,n:10,w:5});wheel(248,-11,18,{rim:TD,sp:CD})
 // boiler
 c.beginPath();c.moveTo(-8,-60);c.lineTo(-8,-186);c.lineTo(214,-186);c.bezierCurveTo(272,-186,300,-150,300,-112);c.bezierCurveTo(300,-84,290,-66,270,-56);c.closePath();paint(vert(-186,130,lit(TL,.34),TL,TD),K,6)
 for(const x of [40,96])box(x,-187,9,134,BS,K,3)
 // cream swoop
 c.beginPath();c.moveTo(-8,-84);c.lineTo(108,-84);c.bezierCurveTo(168,-86,170,-150,226,-162);c.bezierCurveTo(268,-170,302,-140,306,-104);c.bezierCurveTo(310,-76,300,-60,284,-52);c.lineTo(-8,-52);c.closePath();paint(vert(-160,110,lit(CR,.3),CR,CD),K,5)
 curve([112,-92,162,-98,176,-146,226,-158],BS,5,.5);box(6,-170,26,48,TD,K,3.6,4);box(58,-170,30,48,TD,K,3.6,4);box(110,-170,26,42,TD,K,3.6,4);for(const x of [11,63,115])box(x,-165,16,8,lit(TL,.5)+'88',null,0,3)
 // chimneys and dome
 box(178,-222,36,40,hor(178,36,'#ffe08a',BS,BD),K,5,4);poly([170,-222,222,-222,230,-248,162,-248],hor(162,68,'#ffe08a',BS,BD),K,5);box(172,-196,48,9,BD,K,3,3);blob([118,-184,112,-206,130,-220,148,-206,142,-184],hor(112,36,'#ffe08a',BS,BD),K,4.6);box(62,-206,24,24,'#4b5468',K,4,4);box(56,-212,36,9,'#4b5468',K,3.6,3)
 box(152,-206,8,24,BS,K,3,2);poly([147,-206,165,-206,161,-218,151,-218],BS,K,3);if(WHI)jet(156,-220,-1.2,WHI,230)
 // face lamp
 dot(262,-172,35,BS,K,5.6);dot(262,-172,28,CR,K,3.4);dot(264,-172,23,radial(264,-172,24,'#ffffff','#fff09a','#ffc23a'),K,3);adding(()=>{c.globalAlpha=.24*(o.beam??1);poly([288,-184,760,-300,760,-10,288,-160],hor(288,470,'#ffe9a0','#ffe9a000'))})
 // badge
 dot(232,-106,23,BS,K,4);dot(232,-106,17,'#fff',K,2.6);box(228,-118,8,24,RD);box(220,-110,24,8,RD)
 rivets(-2,268,-60,13)
 // cowcatcher
 for(let i=0;i<9;i++){const u=i/8;poly([222+66*u,-58+6*u,232+66*u,-58+6*u,262+94*u,4,244+92*u,4],i%2?CR:TL,K,3.6)}pathL([214,-60,304,-52],K,15);pathL([214,-60,304,-52],BS,8);pathL([240,5,362,5],K,11);pathL([240,5,362,5],BS,5)
 // rods
 const q=DIST/36,rx=19*cos(q),ry=19*sin(q);line(2+rx,-29+ry,174+rx,-29+ry,K,15);line(2+rx,-29+ry,174+rx,-29+ry,'#e8c67a',8);line(88+rx,-29+ry,226,-44,K,12);line(88+rx,-29+ry,226,-44,'#c4cede',6);box(208,-56,46,20,TD,K,4,4);for(const x of [2,88,174])dot(x+rx,-29+ry,6.4,BS,K,2.6)}
function bigCabBack(){box(-110,-196,106,148,vert(-196,148,'#5a2e2a','#7a4030','#3a2024'),K,4);box(-100,-184,52,60,VAL[pal].s[1],K,4,6);box(-30,-160,28,108,'#3b3748',K,4,6);dot(-16,-98,13,FIRE?radial(-16,-98,13,'#fff2a0','#ff9a2e','#d8421e'):'#2a2030',K,3);if(FIRE)lite(-16,-98,56,'#ff9a3a',.8);for(let i=0;i<3;i++)dot(-16,-150+i*15,4.6,'#fff',K,2)}
function bigCabFront(){c.beginPath();c.roundRect(-118,-202,122,154,10);c.roundRect(-104,-184,94,92,12);c.fillStyle=vert(-202,154,TL,TD);c.fill('evenodd');c.strokeStyle=K;c.lineWidth=5;c.stroke();c.beginPath();c.roundRect(-108,-188,102,100,14);paint(null,BS,4);box(-104,-82,94,26,CR,K,3.6,5);label('RESCUE',-57,-68,20,TD,null,0,'center','Lilita')
 c.beginPath();c.moveTo(-138,-196);c.bezierCurveTo(-120,-232,-30,-236,24,-198);c.lineTo(20,-190);c.lineTo(-136,-188);c.closePath();paint(vert(-230,40,lit(TL,.3),TL,TD),K,5.4);curve([-118,-206,-80,-220,-30,-220],'#ffffff77',5)}
// ---------- cars ----------
const wallpaper=(x,y,w,h,...co)=>box(x,y,w,h,vert(y,h,...co),K,4,12)
const CAR={
 cart2:{back(){small(cart)},front(){small(cartPump)}},
 hosp:{back(){under(236,TD);wallpaper(-106,-178,212,132,'#d8f6f8','#9fdde4','#74bcc8');for(let i=0;i<5;i++)line(-100+i*48,-176,-100+i*48,-50,'#ffffff55',3);
   box(66,-164,34,70,'#f4fdff',K,3.4,4);for(let i=0;i<3;i++){line(68,-142+i*22,98,-142+i*22,K,2.6);for(let j=0;j<3;j++)box(71+j*9,-153+i*22,6,10,['#ff6a6a','#ffd24a','#6ad08a','#7ab8ff'][(i+j*2)%4],K,1.6,1)}
   box(-34,-166,38,30,'#f4fdff',K,3.4,3);pathL([-30,-150,-22,-150,-18,-160,-12,-142,-8,-150,0,-150],RD,3);dot(-72,-160,15,'#fff6c0',K,3.4);lite(-72,-156,90,'#fffbd0',.5)},
  front(){frame(-118,-190,236,142,24,-102,-174,204,122,18,vert(-190,142,TL,TL,TD));box(-104,-54,208,9,CR,K,3.4,3);c.beginPath();c.moveTo(-126,-184);c.bezierCurveTo(-110,-222,110,-222,126,-184);c.closePath();paint(vert(-214,32,lit(TL,.32),TL),K,5.4);curve([-96,-202,-50,-210,-10,-210],'#ffffff88',5);dot(0,-214,30,CR,K,5);dot(0,-214,23,'#fff',K,3);box(-6,-230,12,32,RD);box(-16,-220,32,12,RD);frame(-107,-179,214,132,20,-102,-174,204,122,18,BS,2.4);shine(-102,-174,204,122)}},
 kitch:{back(){under(236,'#a8642c');wallpaper(-106,-178,212,132,'#ffcf7a','#f09a3e','#c8662a');for(let i=0;i<4;i++)for(let j=0;j<9;j++)box(-104+j*24,-108+i*15,22,13,(i+j)%2?'#ffe6b0':'#f4b45a',null);line(-92,-138,-14,-138,K,5);line(-92,-138,-14,-138,'#8b97a8',2.4);for(const [x,k] of [[-84,0],[-60,1],[-36,0]]){push(x,-137,.12*sin(T*2.4+x));if(k)line(0,0,0,18,K,4),dot(0,25,9,'#5d6478',K,3);else box(-3,0,6,14,'#5d6478',K,2),dot(0,21,8,'#8b97a8',K,3);pop()}box(20,-166,40,34,VAL[pal].s[1],K,4,4);line(40,-166,40,-132,K,3)},
  front(){frame(-118,-186,236,140,28,-102,-164,204,112,20,vert(-186,140,lit(CR,.3),CR,CD));box(-110,-54,220,10,'#c8662a',K,3.4,3);rivets(-96,96,-49,9);c.beginPath();c.moveTo(-122,-188);c.bezierCurveTo(-100,-214,100,-214,122,-188);c.closePath();paint(vert(-208,26,'#ffd98a','#d8903a'),K,5.2);for(let i=0;i<10;i++){const x=-112+i*22.4;c.beginPath();c.moveTo(x,-190);c.lineTo(x+22.4,-190);c.lineTo(x+22.4,-166);c.arc(x+11.2,-166,11.2,0,PI);c.closePath();paint(i%2?'#fff6e8':RD,K,3.4)}box(68,-238,20,40,'#4b5468',K,4,3);box(62,-244,32,9,'#4b5468',K,3.6,3);shine(-102,-150,204,98)}},
 store:{back(){const o=PST.store?.open;under(236,'#6a4424');if(!o)wallpaper(-108,-172,216,126,'#8a5a36','#6a4028','#452a20');else box(-108,-96,216,50,'#6a4028',K,4,4);const X=PST.store?.empty;for(let r=o?2:0;r<3;r++){const y=-134+r*36;box(-102,y,58,7,WD,K,3);for(let i=0;i<3&&!X;i++){const x=-92+i*19;if((r+i)%3===0)crate(x,y,17);else if((r+i)%3===1)dot(x,y-8,8,['#d8432e','#4aa04a','#f0b02e'][r],K,2.6);else box(x-6,y-17,12,17,['#7ab8ff','#ffe08a','#e87a4a'][r],K,2.4,2)}}if(!X)for(let i=0;i<6;i++){const x=58+(i%3)*17,y=-58-floor(i/3)*17;dot(x,y,9,WK,K,3);dot(x,y,5.4,'#e8bf84')}if(!o)lantern(4,-142,1.2)},
  front(){const o=PST.store?.open;if(!o){frame(-118,-178,236,132,8,-100,-160,200,108,6,vert(-178,132,WD,'#8a5230',WK));for(const s of [-1,1]){poly([s*118,-178,s*96,-178,s*96,-46,s*118,-46],'#8a5230',K,4);line(s*116,-172,s*98,-52,K,8);line(s*116,-172,s*98,-52,'#d8985a',4)}box(-126,-190,252,15,'#4b7a4a',K,5,5);
     // the luggage on the roof, with Canada's old cart on top
     box(-104,-222,56,34,'#c8442e',K,4.4,5);line(-76,-222,-76,-188,K,4);box(-46,-212,40,24,'#4a86c8',K,4.4,4);poly([-116,-190,-108,-226,-2,-216,4,-190],null,'#e8d8a8',3);if(!PST.store?.nocart){push(62,-190,0,.52);cart();push(3,-114,.12);box(-58,-6,100,12,'#c2f03c',K,4.4,5);dot(0,0,8,BS,K,3.4);pop();pop();line(10,-190,20,-226,'#e8d8a8',3);line(114,-190,104,-226,'#e8d8a8',3)}}
   else{poly([-118,-92,-96,-104,-82,-88,-60,-98,-40,-84,40,-84,58,-96,80,-86,102,-102,118,-90,118,-46,-118,-46],vert(-100,54,WD,WK),K,5);for(const x of [-100,-62,62,100]){box(x-6,-94,12,48,'#8a5230',K,3)}curve([-110,-96,-40,-78,40,-78,110,-96],'#e8d8a8',5)}
   if(o&&!PST.store?.nocart){push(66,-52,0,.6);cart();push(3,-114,.12);box(-36,-6,82,12,'#c2f03c',K,4.4,5);dot(0,0,8,BS,K,3.4);pop();pop()}
   box(-112,-54,224,9,'#4b7a4a',K,3.4,2)}},
 crane:{back(){under(236,RK);box(-118,-60,236,12,vert(-60,12,'#ffc93a','#d8901e'),K,4.4,3);c.save();c.beginPath();c.rect(-116,-58,232,8);c.clip();for(let i=0;i<14;i++)poly([-126+i*20,-50,-116+i*20,-60,-106+i*20,-60,-116+i*20,-50],'#2a2030');c.restore()
   box(-34,-190,128,132,vert(-190,132,RK,'#5a1220'),K,5,6)},
  front(){// rope drum between two red cheeks
   const w=CRN.turn??0;box(-26,-168,112,100,'#7a4a2a',K,4,8);for(let i=0;i<11;i++){const y=-164+((i*9.4+w*30)%103+103)%103;if(y<-72){line(-22,y,82,y+3,'#5e3a20',7);line(-22,y-1,82,y+2,i%2?'#e0b472':'#c8965a',5)}}box(-26,-168,112,100,null,K,4,8)
   for(const x of [-44,82]){poly([x,-56,x+4,-190,x+22,-190,x+26,-56],hor(x,26,lit(RD,.18),RD,RK),K,5);rivets(x+13,x+13.1,-74,2);dot(x+13,-118,14,BS,K,4);dot(x+13,-118,5,K)}box(-52,-78,168,20,RD,K,4.4,4);box(-48,-200,160,17,RD,K,5,5);rivets(-36,100,-191,6)}},
 map:{back(){under(236,'#6a4424');c.beginPath();c.moveTo(-106,-48);c.lineTo(-106,-150);c.bezierCurveTo(-90,-196,90,-196,106,-150);c.lineTo(106,-48);c.closePath();paint(vert(-190,140,'#e8b064','#c07a3a','#7e4a26'),K,4);for(let i=0;i<9;i++)line(-92+i*23,-178+abs(i-4)*3,-92+i*23,-50,'#7e4a2666',3)
   box(-34,-164,112,82,'#7e4a26',K,4.4,3);box(-28,-158,100,70,'#fff0c4',K,2.6);blob([-20,-120,-6,-148,24,-150,30,-126,8,-104,-14,-104],'#a8d8a0',null);blob([38,-150,64,-148,62,-110,44,-100,34,-126],'#a8d8a0',null);const q=(T*.5)%1;pathL([-18,-98,-4,-120,16,-114,30,-134,48,-126],'#d8432e',3.4);dot(-18,-98,4,TL,K,2);push(56,-138);line(-7,-7,7,7,RD,5);line(7,-7,-7,7,RD,5);pop()
   for(let i=0;i<5;i++)box(-98+i*10,-104-(i%2)*4,9,30+(i%2)*4,['#c8442e','#3a7ab0','#4a9a5a','#e0a83a','#8a4aa0'][i],K,2.4,1);box(-102,-74,58,7,WK,K,3);lantern(-66,-146,1.15)},
  front(){const torn=PST.map?.torn;c.beginPath();if(torn){c.moveTo(118,-48);c.lineTo(118,-152);c.bezierCurveTo(98,-206,20,-210,-34,-202);for(const [x,y] of [[-46,-178],[-62,-192],[-70,-166],[-88,-170],[-84,-142],[-104,-136],[-92,-112],[-112,-98],[-98,-78],[-118,-66],[-118,-48]])c.lineTo(x,y);c.closePath();c.moveTo(100,-56);c.lineTo(100,-148);c.bezierCurveTo(84,-186,20,-190,-28,-184);for(const [x,y] of [[-40,-160],[-58,-170],[-66,-146],[-76,-150],[-72,-126],[-90,-118],[-78,-98],[-96,-88],[-86,-56]])c.lineTo(x,y);c.closePath()}
   else{c.moveTo(-118,-48);c.lineTo(-118,-152);c.bezierCurveTo(-98,-210,98,-210,118,-152);c.lineTo(118,-48);c.closePath();c.roundRect(-100,-148,200,92,8);c.moveTo(-100,-148)}
   c.fillStyle=vert(-200,150,'#c8843e',WD,WK);if(!torn){c.beginPath();c.moveTo(-118,-48);c.lineTo(-118,-152);c.bezierCurveTo(-98,-210,98,-210,118,-152);c.lineTo(118,-48);c.closePath();c.moveTo(-100,-56);c.lineTo(-100,-148);c.bezierCurveTo(-84,-190,84,-190,100,-148);c.lineTo(100,-56);c.closePath()}c.fill('evenodd');c.strokeStyle=K;c.lineWidth=5;c.stroke()
   c.beginPath();if(torn){c.moveTo(126,-154);c.bezierCurveTo(104,-222,20,-226,-30,-218);c.lineTo(-40,-200);c.lineTo(-24,-198);c.bezierCurveTo(20,-206,90,-200,112,-150);c.closePath()}else{c.moveTo(-126,-154);c.bezierCurveTo(-104,-226,104,-226,126,-154);c.lineTo(112,-150);c.bezierCurveTo(92,-206,-92,-206,-112,-150);c.closePath()}paint(vert(-216,66,lit(TL,.3),TL,TD),K,5)
   if(torn===2){ // planks, a blue sheet and rope: it stays like this to the last picture
    poly([-120,-186,-28,-222,-20,-196,-52,-176,-70,-120,-118,-92],'#3f7fd0',K,4.6);for(const [a,b,u,v] of [[-112,-160,-36,-206],[-116,-128,-62,-160]])line(a,b,u,v,'#7ab0f0',4);for(const [x,y,a,w] of [[-92,-92,-.12,58],[-94,-70,.08,62]]){push(x,y,a);box(-w/2,-8,w,15,'#d8a066',K,4,2);dot(-w/2+7,0,2.4,K);dot(w/2-7,0,2.4,K);pop()}rope([-122,-176,-106,-140,-120,-104],5)}
   push(44,-216);box(-9,-16,18,18,BS,K,4,3);c.save();c.rotate(-.5+.25*sin(T*.7));box(-6,-27,52,17,'#3a7ab0',K,4,4);box(40,-31,12,25,BS,K,4,3);c.restore();pop()}},
 bunk:{back(){under(236,TD);wallpaper(-106,-176,212,130,'#ffe3a0','#ffb85a','#c8783a');box(-98,-118,86,9,WD,K,3.4,2);box(-98,-128,24,11,'#fff',K,2.6,4);line(-98,-164,-98,-50,K,6);line(-10,-164,-10,-50,K,6);line(-10,-164,-10,-50,WD,2.6);for(let i=0;i<4;i++)line(-10,-64-i*24,6,-64-i*24,K,5);box(28,-160,62,46,VAL[pal].s[1],K,4,5);poly([26,-162,52,-162,40,-138,26,-112],RD,K,3);poly([92,-162,66,-162,78,-138,92,-112],RD,K,3);lantern(10,-150,1.1)},
  front(){frame(-118,-188,236,142,22,-102,-172,204,120,14,vert(-188,142,lit(TL,.12),TL,TD));box(-118,-66,236,10,BS,K,3);c.beginPath();c.moveTo(-124,-184);c.bezierCurveTo(-110,-212,110,-212,124,-184);c.closePath();paint(vert(-208,26,CR,CD),K,5.2);push(-46,-206);for(let i=0;i<2;i++){dot(i*30,-12,14,'#fff',K,4);dot(i*30,-12,14,null,RD,5);dot(i*30,-12,6,CD,K,3)}pop();box(26,-216,78,9,'#c4cede',K,3.4,2);for(let i=0;i<6;i++)line(32+i*13,-216,32+i*13,-207,K,2.6);poly([-102,-172,-82,-172,-92,-130,-102,-96],RD,K,3.4);poly([102,-172,82,-172,92,-130,102,-96],RD,K,3.4);shine(-102,-172,204,120)}},
 sig:{back(){under(236,'#3a4a78');wallpaper(-92,-150,184,104,'#3f5a9a','#2c3f74','#1c2850');for(let i=0;i<8;i++)dot(-76+(i%4)*16,-130+floor(i/4)*16,4.6,['#ff5a4a','#ffd24a','#4fe89a','#7ab8ff'][(i+floor(T*3))%4],K,2);box(50,-138,34,42,VAL[pal].s[1],K,4,4)
   // the tall mast
   box(-8,-330,16,190,hor(-8,16,'#ffffff','#c4cede','#7a86a0'),K,4.6,3);for(let i=0;i<5;i++)box(-8,-320+i*38,16,17,RD,K,3)},
  front(){frame(-104,-162,208,116,12,-88,-146,176,94,10,vert(-162,116,'#5a78c0','#3f5a9a','#2a3c70'));box(-114,-174,228,17,'#ffd24a',K,5,5);box(-96,-54,192,9,'#ffd24a',K,3.4,2);
   const r=SIG==='r',g=SIG==='g';box(-27,-318,54,96,'#2a2c3c',K,5,12);for(const [y,on,co] of [[-294,r,'#ff3a34'],[-246,g,'#3aff9a']]){dot(0,y,20,on?radial(0,y,20,'#ffffff',co,lit(co,-.3)):mixc(co,'#1a1a28',.74),K,4);if(on)lite(0,y,130,co,.75);c.beginPath();c.arc(0,y,22,PI*1.05,PI*1.95);paint(null,K,7)}
   push(8,-206,r?0:.75);box(0,-9,82,18,RD,K,4,3);box(56,-9,10,18,'#fff');pop();for(const s of [-1,1]){push(s*84,-174);box(-6,-22,12,24,'#4b5468',K,3);dot(0,-30,11,s>0?(r?'#ff5a4a':'#5a2a34'):(g?'#4fe89a':'#2a5a48'),K,3.6);pop()}}},
 cab:{back(){under(222,RK);wallpaper(-98,-166,196,120,'#7a4030','#5a2e2a','#3a2024');box(38,-150,46,46,VAL[pal].s[1],K,4,4);lantern(-70,-134,1.2);lantern(70,-138,1.1)},
  front(){frame(-108,-176,216,130,8,-92,-156,184,104,8,vert(-176,130,'#c83a3a','#a02630',RK));for(let i=0;i<8;i++)line(-104+i*30,-56,-104+i*30,-47,'#0004',3);box(-120,-190,240,17,'#6a2028',K,5,5);box(-38,-224,76,36,'#b02c34',K,4.6,4);box(-28,-216,24,20,'#ffc04a',K,3.4,2);box(4,-216,24,20,'#ffc04a',K,3.4,2);box(-48,-234,96,13,'#6a2028',K,4.4,4);line(-128,-106,-108,-106,K,8);line(-128,-106,-108,-106,BS,4);line(-126,-106,-126,-48,K,8);line(-126,-106,-126,-48,BS,4);line(-118,-52,-138,-48,K,8)}}}
// the crane arm and its rope are drawn above everything: CRN={a: angle of the arm, hook:[x,y] in the frame of the train, load: fn}
const craneTip=()=>{const a=CRN.a??-.62,p=at('crane',34,-196),l=CRN.l??150,z=pod('crane')[2];return[p[0]+l*cos(a+z),p[1]+l*sin(a+z)]}
function craneArm(){if(!has('crane'))return;const p=at('crane',34,-196),t=craneTip(),b=at('crane',-10,-196),h=CRN.hook||[t[0],t[1]+58+4*sin(T*2)];const top=[mix(p[0],t[0],.3)-6,mix(p[1],t[1],.3)-30];line(...b,...top,K,10);line(...b,...top,'#8b97a8',4);pathL([...at('crane',26,-150),...top,...t],K,6);pathL([...at('crane',26,-150),...top,...t],'#e0b472',3)
 const a=atan2(t[1]-p[1],t[0]-p[0]),l=hypot(t[0]-p[0],t[1]-p[1]);push(...p,a);for(const s of [-1,1]){poly([-14,s*13-4,l,s*8-4,l,s*8+4,-14,s*13+4],s<0?lit(RD,.2):RK,K,4)}for(let i=0;i<6;i++){const u=i*l/6;line(u,i%2?11:-11,u+l/6,i%2?-10:10,K,9);line(u,i%2?11:-11,u+l/6,i%2?-10:10,RD,4.4)}dot(0,0,13,BS,K,4.4);pop();dot(t[0],t[1],17,'#4b5468',K,5);dot(t[0],t[1],7,BS,K,3)
 line(t[0]+4,t[1],h[0],h[1]-20,K,9);line(t[0]+4,t[1],h[0],h[1]-20,'#e0b472',5);push(h[0],h[1],CRN.sw??0);box(-11,-24,22,20,RD,K,4,5);c.beginPath();c.arc(0,8,12,-1.2,PI*.95);paint(null,K,11);c.beginPath();c.arc(0,8,12,-1.2,PI*.95);paint(null,'#c4cede',5);pop();CRN.load?.(h)}
// the red rescue basket. (0,0) = the hook above it
function basket(x,y,s=1,a=0,who){push(x,y,a,s);for(const u of [-52,52]){line(0,18,u,96,K,8);line(0,18,u,96,'#ffce5a',4)}who?.();poly([-62,92,62,92,48,142,-48,142],vert(92,50,lit(RD,.16),RD,RK),K,5);for(let i=0;i<7;i++)line(-50+i*16.6,96,-40+i*13.3,140,'#8e1a26',3);line(-56,116,56,116,'#8e1a26',3);box(-67,86,134,13,'#ff6a5a',K,4.4,5);pop()}
// ---------- the whole train, back to front ----------
const podOrder=()=>[...CARS].reverse().concat('loco').filter(has)
function inPod(k,fn){const p=pod(k),s=PST[k]?.k??1;push(p[0],p[1],p[2],s);fn();pop()}
function podBack(k){inPod(k,()=>{if(k==='loco'){const s=STAGE();if(s==='cart')small(cart);else if(s==='pot')pot();else bigCabBack()}else CAR[k].back()})}
function podFront(k){inPod(k,()=>{if(k==='loco'){const s=STAGE();if(s==='cart')small(cartPump);else if(s==='big'){big({beam:PST.loco?.beam});bigCabFront()}}else CAR[k].front()})}
function links(){const q=['loco',...CARS].filter(has);for(let i=1;i<q.length;i++){if(PST[q[i]]?.loose)continue;const a=at(q[i-1],q[i-1]==='loco'?(STAGE()==='cart'?-76:-118):-120,-40),b=at(q[i],q[i]==='cart2'?76:q[i]==='cab'?112:120,-40);line(...a,...b,K,14);line(...a,...b,'#8b97a8',7);if(q[i]!=='cart2'&&q[i-1]!=='loco'&&q[i]!=='crane'&&q[i-1]!=='crane'&&!PST[q[i-1]]?.open&&!PST[q[i]]?.open){const u=at(q[i-1],-114,-150),v=at(q[i],114,-54);poly([u[0],u[1],v[0],u[1],v[0],v[1],u[0],v[1]],'#2a2436',K,3.4)}}}
function toplamps(){const q=CARS.filter(k=>has(k)&&!['cart2','crane','cab','sig'].includes(k));q.forEach((k,i)=>inPod(k,()=>{if(k==='store'&&PST.store?.open)return;lampPost(108,(RF[k]??-200)+14,i%2?'#3aff9a':'#ff9a3a',PST.nolight?0:1)}))}
// ===================== Who works where =====================
const STN={ // place: car, x of the thing, kind, side it faces, height above the floor, first level, roof
 pump:['loco',-46,'none',1],drive:['loco',-28,'throttle',1],stoke:['loco',-64,'shovel',1],tow:['cart2',-46,'none',1],
 bed:['hosp',30,'bed',1],cabin:['hosp',-58,'kettle',-1],stove:['kitch',62,'stove',1],dough:['kitch',-62,'bowl',-1],shelf:['store',-62,'box',-1],chest:['store',52,'chest',1],
 winch:['crane',-58,'winch',1],mapw:['map',8,'pointer',1],globe:['map',74,'globe',1],bunkl:['bunk',62,'wheel',1],sigl:['sig',14,'levers',1],brake:['cab',62,'brake',1],
 f1:['hosp',-64,'flip',-1,0,4,1],f2:['store',-88,'flip',-1,0,5,1],f3:['map',-54,'flip',-1,0,7,1],f4:['bunk',-84,'flip',-1,0,9,1],f0:['kitch',-60,'flip',-1,0,4,1],f5:['kitch',46,'flip',1,0,10,1]}
const stUp=k=>k==='drive'?(STAGE()==='big'?40:0):k==='stoke'?(STAGE()==='big'?34:0):0
const stX=k=>{const s=STN[k];if(s[0]==='loco'&&STAGE()==='big')return k==='drive'?-10:-58;if(k==='f2'&&PST.store?.open)return -50;return s[1]}
const stFloor=k=>{const s=STN[k];return s[6]?roofY(s[0]):FL(s[0])-stUp(k)}
const stAt=k=>at(STN[k][0],stX(k),stFloor(k))
const stBall=k=>{const s=STN[k],d=k==='pump'?0:k==='tow'?0:37;return at(s[0],stX(k)-d*s[3],stFloor(k))}
let FIRED={} // seconds since each flipper last threw
const flipAng=k=>{const q=FIRED[k]??9;return q<.1?mix(.42,-.8,q/.1):q<.5?mix(-.8,.42,E(.12,.5,q)):.42+.03*sin(T*3)}
const PLACE={
 none:()=>{const a=pumpA(),g=l=>[(3-l*cos(a))*CS+46,7+(-114-l*sin(a)-7)*CS+47];return[g(34),g(20)]},
 throttle:()=>{const a=.5*sin(T*1.1),w=sat(WHI*1.3);return[[mix(2+16*sin(a),-6,w),mix(-26-16*cos(a),-62,w)],[-4,-14]]},
 shovel:()=>{const a=sin(T*3.2);return[[-6+9*a,-20-4*a],[4+9*a,-26-4*a]]},
 bed:()=>[[2+3*sin(T*2.3),-30],[-8+4*sin(T*1.7),-26]],kettle:()=>[[-2,-34+2*sin(T*2)],[-6,-18]],
 stove:()=>{const j=max(0,sin(T*3.6))**3;return[[-6,-40-9*j],[-12,-24]]},bowl:()=>[[2+6*cos(T*6),-34+2*sin(T*6)],[-9,-20]],
 box:()=>[[-2,-44+5*sin(T*1.8)],[-6,-28+5*sin(T*1.8)]],chest:()=>[[-4,-26+3*sin(T*2.2)],[2,-20]],
 winch:()=>{const a=-(CRN.turn??0)*4-T*(CRN.idle??.7);return[[2+13*cos(a),-34+13*sin(a)],[-6,-16]]},
 pointer:()=>[[-8,-44+6*sin(T*1.3)],[-14,-18]],globe:()=>[[-8,-34],[-9,-18]],
 wheel:()=>{const a=.6*sin(T*1.3);return[[2+14*cos(PI-.8+a),-34+14*sin(PI-.8+a)],[2+14*cos(PI+.9+a),-34+14*sin(PI+.9+a)]]},
 levers:()=>[[-6+3*sin(T*.9),-40],[2,-38+2*sin(T*1.4)]],
 brake:()=>{const a=(BRK??0)*5+.12*sin(T*1.2);return[[2+14*cos(PI-.8+a),-40+14*sin(PI-.8+a)],[2+14*cos(PI+.9+a),-40+14*sin(PI+.9+a)]]},
 flip:k=>{const a=flipAng(k);return[[10-27*cos(a),-28-27*sin(a)],[10-20*cos(a),-28-20*sin(a)]]}}
let BRK=0
// (0,0) = floor under the thing, x forward. Drawn here for this train only.
const THING={none(){},
 throttle(){if(WHI>0){const y=8*E(0,1,WHI);line(-6,-112,-6,-74+y,K,5);line(-6,-112,-6,-74+y,'#e8d8a8',2.4);dot(-6,-70+y,5.4,RD,K,2.6)}const a=.5*sin(T*1.1);line(2,-26,2+18*sin(a),-26-18*cos(a),K,9);line(2,-26,2+18*sin(a),-26-18*cos(a),BS,5);dot(2+18*sin(a),-26-18*cos(a),5.4,RD,K,2.4);dot(2,-26,5,'#8b97a8',K,2.4)},
 shovel(){const a=sin(T*3.2),x=9*a,y=-4*a;line(-14+x,-12+y,14+x,-32+y,K,9);line(-14+x,-12+y,14+x,-32+y,WD,5);poly([12+x,-38+y,30+x,-44+y,32+x,-30+y,18+x,-24+y],'#8b97a8',K,3);if(a>.2)dot(22+x,-41+y,7,'#2a2436',K,2.4,5)},
 bed(){box(-30,-22,78,8,'#c4cede',K,3.4,3);line(-22,-14,-22,0,K,5);line(40,-14,40,0,K,5);box(-28,-30,72,10,'#ffffff',K,3.2,5);box(30,-40,17,14,'#9fdde4',K,3,5);line(52,0,52,-92,K,5);line(52,0,52,-92,'#c4cede',2.4);box(43,-96,18,24,'#bff4ff',K,3,5);curve([52,-72,46,-52,34,-44],'#ff8a8a',2.4)},
 kettle(){box(-14,-20,30,20,CR,K,3.2,4);dot(1,-31,12,'#d8a24a',K,3.4,11);line(12,-32,21,-40,K,7);line(12,-32,21,-40,'#d8a24a',3.4);curve([-7,-40,1,-52,9,-40],K,3.6);puff(23,-50-7*sin(T*3),20,1,.4)},
 stove(){box(-14,-26,46,26,'#5d6478',K,3.8,5);dot(9,-13,8,'#ff9a3a',K,2.6);lite(9,-13,40,'#ff7a3a',.7);const j=max(0,sin(T*3.6))**3;push(0,-9*j,-.25*j);line(-8,-34,6,-32,K,7);line(-8,-34,6,-32,'#2a2436',4);poly([4,-36,34,-36,30,-28,8,-28],'#3b3748',K,3);pop();const y=-40-62*j;push(19,y,j*6);dot(0,0,13,'#f0b04a',K,3,4.4);dot(-2,-1.4,6,'#ffd88a',null,0,1.6);pop();puff(20,-66-9*sin(T*3),24,1,.3)},
 bowl(){box(-20,-22,42,22,WD,K,3.4,3);line(-12,-22,-12,0,K,3);line(14,-22,14,0,K,3);c.beginPath();c.arc(2,-34,16,0,PI);c.closePath();paint('#fff',K,3.4);dot(2,-34,16,'#ffe6a8',K,3,4.4);line(2+6*cos(T*6),-36,8+10*cos(T*6),-54,K,6);line(2+6*cos(T*6),-36,8+10*cos(T*6),-54,WD,3)},
 box(){const y=5*sin(T*1.8);crate(4,-26+y,24,'#d8985a')},
 chest(){box(-14,-24,42,24,'#4b7a4a',K,3.6,4);box(-16,-30,46,9,'#6aa060',K,3.2,4);box(2,-22,9,9,BS,K,2.2,2);for(let i=0;i<3;i++)dot(-6+i*13,-34,7,['#f0a03a','#d8432e','#f0c04a'][i],K,2.4)},
 winch(){box(-4,-34,16,34,RK,K,3.4,3);const a=-(CRN.turn??0)*4-T*(CRN.idle??.7);dot(2,-34,8,BS,K,3);line(2,-34,2+13*cos(a),-34+13*sin(a),K,8);line(2,-34,2+13*cos(a),-34+13*sin(a),'#c4cede',4);dot(2+13*cos(a),-34+13*sin(a),5,RD,K,2.4)},
 pointer(){const y=6*sin(T*1.3);line(-14,-38+y,34+10*sin(T*.8),-72+1.6*y,K,7);line(-14,-38+y,34+10*sin(T*.8),-72+1.6*y,'#ffe0a0',3.4)},
 globe(){box(-10,-12,24,12,WK,K,3.2,3);dot(2,-32,17,'#5ab0e8',K,3.4);c.save();c.beginPath();c.arc(2,-32,15,0,TAU);c.clip();const u=(T*14)%60;for(const o of [-60,0,60]){dot(-24+u+o,-36,9,'#6ac06a',null,0,7);dot(6+u+o,-24,11,'#6ac06a',null,0,6)}c.restore();c.beginPath();c.arc(2,-32,20,-1.2,1.9);paint(null,BS,4)},
 wheel(){line(2,0,2,-34,K,9);line(2,0,2,-34,'#c4cede',5);const a=.6*sin(T*1.3);push(2,-34,a);dot(0,0,14,null,K,8);dot(0,0,14,null,BS,4);for(let i=0;i<4;i++)line(0,0,14*cos(i*PI/2),14*sin(i*PI/2),K,4);dot(0,0,4,RD,K,2);pop()},
 levers(){box(-16,-10,68,10,'#2a2c3c',K,3.4,3);for(let i=0;i<4;i++){const on=i===(SIG==='r'?1:SIG==='g'?2:0),a=(i<2?.12*sin(T*(.9+i*.5)):0)+(on?-.35:.18),x=2+i*14;line(x,-8,x+30*sin(a),-8-32*cos(a),K,8);line(x,-8,x+30*sin(a),-8-32*cos(a),'#c4cede',4);dot(x+30*sin(a),-8-32*cos(a),5.4,['#7ab8ff',RD,'#4fe89a','#ffd24a'][i],K,2.4)}},
 brake(){line(2,0,2,-40,K,10);line(2,0,2,-40,'#4b5468',6);push(2,-40,BRK*5+.12*sin(T*1.2));dot(0,0,16,null,K,9);dot(0,0,16,null,RD,5);for(let i=0;i<3;i++)line(0,0,16*cos(i*TAU/3),16*sin(i*TAU/3),K,4.4);dot(0,0,4.4,BS,K,2);pop()},
 flip(k){const a=flipAng(k);poly([0,0,6,-30,16,-30,24,0],WK,K,3.4);push(10,-28,a);box(-30,-4,74,8,WD,K,3.2,4);c.beginPath();c.ellipse(52,-1,15,8,0,0,TAU);paint(WD,K,3.4);if((FIRED[k]??9)>.55)dot(53,-7,12,'#f0b04a',K,2.8,4.4);dot(0,0,4.6,BS,K,2.4);pop()}}
Object.assign(HOLD,{hug:()=>[[17,-5],[15,8]],sleep:()=>[[16,9],[-14,12]],tablet:()=>[[21,3],[15,11]],hang:()=>[[8,-33],[-6,-33]],reachout:(sd)=>[[33,-10+2*sin(T*8+sd)],[29,4]],hush:()=>[[14,4],[-19,10]],tug:(sd)=>[[32+4*sin(T*7+sd),-2],[24+4*sin(T*7+sd),4]],lamp:()=>[[24,-20],[-21,11]]})
const HAT2={us:'cap',de:'mirror',it:'chef',tr:'hard',gb:'specs',vn:'cone'}
function gear2(k,d,a){push(0,0,a-d*.04,d,1)
 if(k==='cap'){c.beginPath();c.moveTo(-15,-9);c.bezierCurveTo(-21,-26,-6,-30,2,-29);c.bezierCurveTo(16,-29,20,-20,15,-9);c.closePath();paint(vert(-30,22,'#4a5a8c','#28345e'),K,2.2);box(-16,-13,32,6,'#1c2444',K,2,2);poly([8,-9,25,-7,24,-3.6,8,-6],'#1c2444',K,1.8);dot(5,-18,3.6,BS,K,1.4)}
 else if(k==='goggles'){c.beginPath();c.moveTo(-17,-4);c.bezierCurveTo(-22,-24,-6,-25,2,-24);c.bezierCurveTo(12,-24,19,-18,17,-8);c.bezierCurveTo(6,-14,-8,-12,-17,-4);c.closePath();paint(vert(-25,20,'#a8683a','#6a3c20'),K,2.2);curve([-16,-10,0,-18,17,-13],K,5);for(const x of [2,14]){dot(x,-16.5,6,BS,K,2,5.4);dot(x,-16.5,3.8,'#8fd8ff',K,1.2,3.4);dot(x-1.2,-18,1.3,'#fff')}}
 else if(k==='mirror'){box(-18,-14,37,4.4,'#5d6478',K,1.8,2);dot(9,-17,6,'#f4fdff',K,2);dot(9,-17,2,K)}
 else if(k==='specs'){for(const x of [3.4,13.6])dot(x,.4,6.4,'#cff4ff44',BS,1.8);line(9.4,-.6,8.4,-.6,BS,1.8);line(-3,-.6,-15,-3,BS,1.6)}
 else if(k==='bandage'){curve([-18,-7,0,-15,18,-9],K,9);curve([-18,-7,0,-15,18,-9],'#fff',5.6);box(3,-17,9,8,'#fff',K,1.4,1);line(7.5,-15.4,7.5,-10.6,RD,2);line(5,-13,10,-13,RD,2)}
 else if(k==='scarf'){curve([-16,11,0,17,16,11],K,9);curve([-16,11,0,17,16,11],'#e8a82e',5.6);poly([-15,10,-34,6+4*sin(T*11),-33,15+4*sin(T*11+1),-14,16],'#e8a82e',K,2)}
 pop()}
{const g0=gear;gear=(k,d,a=0)=>['cap','goggles','mirror','specs','bandage','scarf'].includes(k)?gear2(k,d,a):g0(k,d,a)}
function held(a,sd){
 if(['hammer','wrench','tea','lantern','tray','bucket','pot','saw'].includes(a)){push(8,0);tool(a,undefined,sd);pop()}
 else if(a==='crate'||a==='plank'||a==='log')tool(a,undefined,sd)
 else if(a==='sleep'){const q=(T*.5+sd*.3)%1;push(14+10*q,-22-16*q,0,.7+.5*q);alpha(1-q);label('z',0,0,16,'#fff',K,4);pop()}
 else if(a==='tablet'){push(23,5,.3);box(-10,-11,20,20,'#fff0c4',K,2,2);pathL([-6,-4,0,-7,4,0,7,4],RD,2);pop()}
 else if(a==='lamp'){push(27,-20);lantern(0,14,.9);pop()}
 else if(a==='flag')tool('flag')}
// where both hands want to be, relative to the middle of the ball, in px
function reach(p,d,k,sd,cx,cy){
 if(p.st){const s=STN[p.st],g=PLACE[s[2]](p.st),z=pod(s[0])[2],[sx,sy]=stAt(p.st),C=cos(z),Z=sin(z);return g.map(([x,y])=>[sx+x*s[3]*C-y*Z-cx,sy+x*s[3]*Z+y*C-cy])}
 if(p.fight&&p.k==='act')return fhands(p.fight,cx,cy).map(([u,v])=>{const l=hypot(u,v)||1,m=39.5*k,n=21.5*k;return l>m?[u*m/l,v*m/l]:l<n?[u*n/l,v*n/l]:[u,v]})
 if(p.hands){return p.hands(T).map(([x,y])=>{const u=x-cx,v=y-cy,l=hypot(u,v),m=39*k;return l>m?[u*m/l,v*m/l]:[u,v]})}
 const carry=['crate','plank','log','tray','tea','lantern','lamp','bucket','pot','reachout','hang'].includes(p.act)
 if(p.k==='climb'&&!carry){const q=sin(T*13+sd);return[[10*k,(-32+7*q)*k],[-10*k,(-32-7*q)*k]]}
 if(p.k==='run'&&!carry){const q=sin(T*15+sd*1.7);return[[(20+3*q)*d*k,(8-7*q)*k],[(-20+3*q)*d*k,(8+7*q)*k]]}
 const h=p.act&&HOLD[p.act]?HOLD[p.act](sd):p.mood===1&&!p.act?HOLD.scared(sd):IDLE(sd);return h.map(([x,y])=>[x*d*k,y*k])}
const turnAll=(q,d)=>q&&{...q,d,prev:turnAll(q.prev,d)}
const BR0=27
function crewBall(n,p,o={}){
 const sd=ALL.indexOf(n),r=o.r??BR0,k=r/19,run=p.k==='run'?1:p.k==='climb'?.3:0,act=p.act,d=o.d??p.d,m=o.mood??p.mood??0
 let air=p.air||0;if(act==='cheer')air+=14*abs(sin(T*6+sd));if(act==='wave')air+=5*abs(sin(T*8+sd))
 const step=T*15+sd*1.7,hop=(abs(sin(step))*7*run+air)*k,sq=run*(.16*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.016*sin(T*3.6+sd*2),cx=p.x,cy=p.y-r*(1-sq)-hop
 const u=p.t0===undefined?1:E(p.t0,p.t0+.3,T),H=handsAt(o.d?turnAll(p,d):p,k,r,sd,cx,cy)
 const tilt=(o.tilt??0)+(p.tilt||0)+(p.a||0)*.7+(act==='tug'?-.32*d+.08*sin(T*7+sd):act==='pull'?-.3*d+.08*sin(T*6+sd):act==='push'?.2*d:act==='sleep'?1.35:act==='brace'?.1*sin(T*20+sd):0)
 const hard=['hammer','wrench','saw'].includes(act),g=o.gear??p.gear??(n==='ca'&&L<3?'goggles':HAT2[n]??(hard?'hard':p.st&&STN[p.st][2]==='stove'?'chef':0))
 const A=[0,1].map(i=>arm(n,i,cx,cy,k,[cx+H[i][0],cy+H[i][1]],[.35*clamp(H[i][0]/12,-1,1),1]))
 ball(n,p.x,p.y,r,d,{run,gear:g,mood:act==='cheer'?3:act==='sleep'?3:m,air,tilt,ns:p.ns||o.ns})
 if(act&&u>.35){push(cx,cy,(act==='sleep'?0:tilt*.6),k*d,k);held(act,sd);pop()}
 if(p.fight||p.wp)drawProp({...p,n},cx,cy,H,k)
 if(act!=='sleep')A.forEach(e=>hand(e[2],e[3],e.a,k))
 return A}
// ---------- places and ways ----------
// 'key' = a job · ['car',dx,up] inside · ['^car',dx,up] on its roof · ['x',x,y] free · t=>[x,y] moving
const podOf=q=>typeof q==='string'?STN[q][0]:typeof q==='function'||q[0]==='x'?null:q[0].replace('^','')
const isRoof=q=>typeof q==='string'?!!STN[q][6]:typeof q==='function'?false:q[0][0]==='^'
const pos0=(q,t=T)=>typeof q==='string'?stBall(q):typeof q==='function'?q(t):q[0]==='x'?[q[1],q[2]]:isRoof(q)?at(podOf(q),q[1]||0,roofY(podOf(q))-(q[2]||0)):at(q[0],q[1]||0,FL(q[0])-(q[2]||0))
const placeAt=(n,q,t=T)=>pos0(q,t)
const idx=k=>k==='loco'?-1:CARS.indexOf(k)
function way(a,b,o){const A=podOf(a),B=podOf(b);if(o?.direct||!A||!B)return[];const ra=isRoof(a),rb=isRoof(b),out=[],i0=idx(A),i1=idx(B),s=i1>i0?1:-1;if(ra!==rb){const side=i0===i1?(((typeof b==='string'?stX(b):b[1]||0)>0)?1:-1):-s,k=rb?B:A,e=i0===i1?side*112:(rb?s*112:-s*112);const F=f=>at(k,e,f);if(rb)out.push(['w',()=>F(FL(k))],['c',()=>F(roofY(k))]);else out.push(['w',()=>F(roofY(k))],['c',()=>F(FL(k))]);return out}
 for(let i=i0+s;i!==i1&&i0!==i1;i+=s){const k=i<0?'loco':CARS[i];out.push(['w',ra?()=>at(k,0,roofY(k)):()=>at(k,0,FL(k))])}return out}
const plen=P=>{let s=0;for(let i=1;i<P.length;i++)s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
const VR=250
const HOMEJ={ca:['pump',['^loco',-70,0]],us:['drive'],in:['tow','stoke'],de:['bed'],jp:['cabin'],it:['stove'],fr:['f1'],pl:['brake','shelf'],ph:[['cab',-40],'chest'],kr:[['crane',50,150]],tr:['winch'],mx:['f2'],gb:['mapw'],eg:['globe'],br:[['kitch',2],'tray'],vn:['f3'],se:[['bunk',-54,0],'sleep'],au:['f4'],ng:['chest'],sa:[['hosp',-14],'tea'],th:['dough'],id:[['sig',62],'tablet'],co:['f5'],ar:['bunkl'],za:['sigl']}
const LATEH={ph:[['bunk',8],'tea'],pl:['shelf']}
const okQ=q=>{const k=podOf(q);if(!k||!has(k))return false;if(typeof q==='string'){if(q==='pump')return L<2;if(q==='tow')return L===2;if(q==='stoke')return L>=3;if(q==='drive')return L>=2;if(STN[q][5]&&L<STN[q][5])return false}return true}
const homeOf=(n,lv)=>{const h=lv.home?.[n]??(L>8&&LATEH[n]||HOMEJ[n]);for(let i=0;i<h.length;i++)if(typeof h[i]!=='string'||STN[h[i]]){if(okQ(h[i]))return[h[i],typeof h[i]==='string'?0:typeof h[i+1]==='string'&&!STN[h[i+1]]?h[i+1]:0]}const q=CARS.filter(has);return[[q[ALL.indexOf(n)%max(1,q.length)]||'loco',(ALL.indexOf(n)%3-1)*46],'tea']}
const SPARE=['wave','tea','tablet','cheer','tray']
function track(n,lv,ds){ // -> [{t0,t1,a,b,via,k,act,mood,st,d,o}]
 const o=[],sc=ds?.length?withDuels(n,lv,ds):lv.crew?.[n],sd=ALL.indexOf(n);let t=-6,at0
 const stay=(t1,act,mood,d,op)=>{if(t1>t)o.push({t0:t,t1,a:at0,b:at0,k:'act',act,mood,st:typeof at0==='string'?at0:0,d,o:op});t=max(t,t1)}
 const go=(to,act,mood,op)=>{const q0=T;applyState(lv,max(0,min(t,lv.dur)));const via=way(at0,to,op);let from=placeAt(n,at0),cur=at0;const leg=(a,b,pa,pb,k)=>{const D=hypot(pb[0]-pa[0],pb[1]-pa[1]),dt=op?.dt??D/(op?.v??(k==='climb'?VR*.75:VR));if(dt>.03)o.push({t0:t,t1:t+dt,a,b,k,act,mood,o:op});t+=max(dt,.001)}
  for(const [w,f] of via){const p=f();leg(cur,f,from,p,w==='c'?'climb':'run');cur=f;from=p}leg(cur,to,from,placeAt(n,to),op?.jump||op?.k?op.k??'act':'run');applyState(lv,q0);T=q0;at0=to}
 if(sc){at0=sc[0][1];t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){const p=sc[i-1];stay(q[0],p[2],p[3],p[4],p[5]);if(q[5]?.cut)at0=q[1];else go(q[1],q[5]?.carry??(['crate','tray','lantern','lamp','plank','log','bucket','pot'].includes(q[2])?q[2]:0),q[3],q[5])}}const l=sc.at(-1);stay(1e4,l[2],l[3],l[4],l[5]);return o}
 const h=homeOf(n,lv);at0=h[0];const st=typeof at0==='string',main=st?0:h[1];t=-4-5*rand(sd*3+lv.L);let i=floor(4*rand(sd+lv.L*7))
 while(t<lv.dur+3){const w=5+5*rand(sd*9+i*5+lv.L);stay(t+w,main,0,sd%2?1:-1);if(!st&&main!=='sleep'&&i%2)stay(t+2.4+rand(sd+i),SPARE[(sd+i)%SPARE.length],3,i%4?1:-1);i++}
 return o}
function segI(q,t){let i=0;while(i<q.length-1&&q[i+1].t0<=t)i++;return i}
const PF=(n,q,t)=>typeof q==='function'?q(t):placeAt(n,q,t)
function legAt(n,s,t){const a=PF(n,s.a,t),b=PF(n,s.b,t),u=sat((t-s.t0)/max(.001,s.t1-s.t0)),z=s.o?.ease?E(0,1,u):u,j=s.o?.jump??0;return[mix(a[0],b[0],z),mix(a[1],b[1],z)-j*4*u*(1-u),b[0]-a[0],b[1]-a[1]]}
function faceOf(n,q,i,t){const s=q[i];if(s.st)return STN[s.st][3];if(s.k!=='act'){if(s.dir===undefined){const p=PF(n,s.b,s.t1),a=PF(n,s.a,s.t0);s.dir=abs(p[0]-a[0])>16?(p[0]<a[0]?-1:1):i>0?faceOf(n,q,i-1,s.t0-.01):1}return s.dir}if(s.d)return s.d;return i>0?faceOf(n,q,i-1,q[i-1].t1-.01):1}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;const i=segI(q,t),s=q[i],sd=ALL.indexOf(n);let x,y;const w=t-s.t0;if(s.k==='act'&&s.a===s.b)[x,y]=PF(n,s.a,t);else[x,y]=legAt(n,s,t);if(s.k==='act'&&s.o?.fight)x+=s.o.fight.d*lunge(s.o.fight,t)
 const k0=podOf(typeof s.b==='function'?(typeof s.a==='function'?['x',0,0]:s.a):s.b),fr=typeof s.a==='function'||typeof s.b==='function'
 const m={x,y,k:s.k,act:s.act,mood:s.mood,st:s.st,d:faceOf(n,q,i,t),t0:s.t0,fight:s.o?.fight,wp:s.o?.wp&&s.k!=='act'?s.o.wp:0,tilt:(s.o?.fight?(s.k==='act'?ftilt(s.o.fight,t):0):s.o?.tilt??0),a:k0&&has(k0)?pod(k0)[2]:0,hands:s.o?.hands,ns:!!s.o?.jump||s.o?.ns,gear:s.o?.gear,top:topOf(q,i)};let v=m
 for(let j=i-1;j>=0&&j>=i-5;j--){const p=q[j];v.prev={k:p.k,act:p.act,mood:p.mood,st:p.st,d:faceOf(n,q,j,p.t1-.01),t0:p.t0,hands:p.o?.hands,fight:p.o?.fight};v=v.prev}return m}
// is somebody running along the floor (inside the cars), looking past the points in between?
const lvIn=(q,i)=>{for(let j=i;j>=0;j--){const a=q[j].a;if(typeof a!=='function')return!isRoof(a)&&!!podOf(a)}return false}
// 0 inside a car (behind its frame) · 1 on a roof or outside, in front of the cars
const topOf=(q,i)=>{const s=q[i];if(s.o?.front)return 1;if(s.o?.in)return 0;if(s.k==='climb')return 1;const e=[s.a,s.b].filter(v=>typeof v!=='function');if(e.some(v=>v[0]==='x'))return 1;if(e.length)return e.some(isRoof)?1:0;if(s.k==='act')return 1;return lvIn(q,i)?0:1}
const sign=v=>v<0?-1:1
const HATS={us:'cap',de:'mirror',it:'chef',tr:'hard',gb:'specs',vn:'cone',ca:'goggles'}
// ===================== The sawmill zombies: round heads, torn work clothes, drawn for this film =====================
// kinds: 0 walker · 1 hat · 2 long thin one · 3 lumberjack with a log · 4 crawler · 5 flying squirrel
const ZSK=['#8fce45','#6cb654','#aed04e','#5aa86e'],ZH=[84,90,102,142,50,66],ZS=.8
function zdraw(k,v,ph,pose){ // (0,0) = its feet, facing right. ph 0..1 step, pose: run | grab | stand
 const co=ZSK[v&3],dk=lit(co,-.36),lt=lit(co,.28),a=ph*TAU,clb=pose==='climb',daze=pose==='daze',fall=pose==='fall',ears=pose==='ears',sit=pose==='sit',run=pose==='run',grab=pose==='grab'||clb||daze,nap=pose==='sleep'
 const cloth=['#8a5a34','#4a6a8a','#7a3a3e','#5a6a3a'][(v+k)&3],stroke=(p,w,q)=>{curve(p,K,w+7,.6);curve(p,q,w,.6)}
 const foot=(x,y,r=0)=>{push(x,y,r);blob([-9,-10,10,-9,18,-2,14,4,-10,4],lt,K,3.2,.6);pop()}
 const claw=(x,y,r,q=1)=>{push(x,y,r,q);blob([-9,-8,5,-10,12,0,5,10,-9,8],lt,K,3.2,.6);for(const i of [-1,0,1]){line(6,i*6,17,i*8,K,8);line(6,i*6,16,i*8,lt,4)}pop()}
 const face=(x,y,r,o={})=>{push(x,y,o.a??0,r/30);dot(0,0,31,radial(0,0,31,lt,co,dk),K,4.6,29);dot(-13,-14,8,lit(co,-.18),null,0,5);dot(-19,7,5,lit(co,-.18));pathL([-20,-22,-10,-16],dk,3);pathL([-18,-14,-12,-21],dk,3)
  const wy=grab?2:0;if(nap){for(const [u,w] of [[1,-6],[18,-7]]){c.beginPath();c.arc(u,w,8,.15,PI-.15);paint(null,K,4)}curve([4,13,12,16,20,13],K,4);dot(22,20,3.4,'#bff0ff',K,1.6,5)}else if(daze||sit)for(const [u,w,rr] of [[1,-6,10.6],[18,-7,9]]){dot(u,w,rr,'#fff6d8',K,3.4);const P=[];for(let i=0;i<13;i++){const b=i*.95+a*(u<9?1:-1),q=.6+i*.52;P.push(u+q*cos(b),w+q*sin(b))}pathL(P,K,2.4)}else if(ears)for(const [u,w,e] of [[1,-6,1],[18,-7,-1]])pathL([u-7*e,w-6,u+5*e,w,u-7*e,w+6],K,4.4);else for(const [u,w,rr] of [[1,-6,9.6],[18,-7,8]]){dot(u,w,rr,'#fff6a8',K,3.4);lite(u,w,20,'#ffe860',.32);dot(u+3.4,w+wy,2.5,K)}
  if(!nap){const m=run?.7+.3*sin(a*2):daze?.45:ears?.5:fall?1.35:1;blob([-2,8,12,6,25,7,23,12+9*m,10,15+10*m,0,12+7*m],'#3a1420',K,3.4,.6);for(const [u,w] of [[2,8],[10,7],[18,7]])poly([u,w,u+6,w,u+3,w+6],'#fff4d0',K,1.6);poly([6,14+9*m,12,15+9*m,9,8+9*m],'#fff4d0',K,1.6)}
  if(k===1)[()=>{box(-24,-46,44,20,'#b8372f',K,4,9);box(-28,-32,53,10,'#e8dcc4',K,3.4,4);dot(-2,-48,7,'#e8dcc4',K,3)},()=>{box(-22,-44,42,20,'#a49a86',K,4,6);box(-32,-28,64,8,'#a49a86',K,3.6,4);box(-22,-33,42,6,'#5a4a3a')},()=>{c.beginPath();c.arc(-2,-22,26,PI,TAU);c.closePath();paint('#f0b02e',K,4);box(-30,-25,62,8,'#f0b02e',K,3.4,3)},()=>{poly([-22,-24,-17,-52,14,-52,19,-24],'#8b97a8',K,4);line(-20,-32,18,-32,K,2.6)}][v&3]()
  else if(k===2){for(const u of [-14,-6,2])curve([u,-27,u-5,-38,u-12,-40],K,4.4)}
  else if(k===3){box(-26,-46,50,24,'#c8332e',K,4,9);box(-30,-28,60,10,'#8a1f22',K,3.4,4);blob([-16,14,4,24,28,16,24,34,6,42,-14,34],'#6a3c20',K,3.4,.6);blob([0,18,12,16,22,18,12,25],'#3a1420',null)}
  else if(k===0&&v&1){poly([-20,-22,-28,-38,-14,-29,-8,-42,0,-30,8,-40,12,-27],'#4a3a2a',K,3)}
  pop()}
 if(k===5){ // a squirrel that flies on its own skin
  const f=sin(a),W=lit('#8a6a4a',-.1);curve([-26,-6,-52,-22+6*f,-58,-48+8*f,-40,-52+6*f],K,21,.6);curve([-26,-6,-52,-22+6*f,-58,-48+8*f,-40,-52+6*f],'#7a5a3e',14,.6)
  poly([-30,2+8*f,-22,-18,20,-20,40,-2-8*f,16,8,-8,12+6*f],W,K,4);blob([-28,-4,-10,-18,16,-18,26,-6,10,6,-14,6],'#9a7a54',K,4,.6);claw(38,-2-8*f,.2,.62);claw(-28,6+8*f,2.6,.62);poly([18,-30,20,-46,30,-33],'#9a7a54',K,3.2);dot(28,-18,17,radial(28,-18,17,lt,co,dk),K,4);dot(31,-22,6,'#fff6a8',K,2.6);dot(33,-22,2,K);dot(41,-20,4.6,'#fff6a8',K,2.4);dot(43,-20,1.6,K);poly([32,-10,44,-11,40,-3],'#3a1420',K,2.4);poly([36,-11,42,-11,39,-4],'#fff4d0',K,1.6);return}
 if(k===4){ // crawls on its elbows
  const f=sin(a);stroke([-20,-12,-44,-8,-60,-4+3*f],12,cloth);foot(-62,-2,.4);blob([-28,-30,6,-34,16,-14,4,-2,-26,-4],cloth,K,4,.5);stroke([4,-18,28,-28-6*f,44+9*f,-6],9,co);claw(46+9*f,-5,.3,.9);stroke([-4,-12,14,-6,30-9*f,-3],9,co);claw(34-9*f,-3,.2,.9);face(20,-38+2*f,23,{a:-.05});return}
 const s=k===3?1.5:k===2?1.16:1,hy=k===2?-92:k===3?-76:-68;push(0,run?-3*abs(sin(a)):sit?20:0,grab?0:run?.13:sit?-.1:fall?-.08:.03,s)
 // legs
 const hip=k===2?-44:-30;for(const d of [1,-1]){if(sit){stroke([d*5,-30,16+d*5,-28-4*d,34+d*4,-23+2*d],k===3?13:10,d>0?lit(cloth,-.35):'#4a4a5e');foot(38+d*4,-22+2*d,-1.1);continue}const q=run?sin(a+(d>0?0:PI)):clb?1.5*sin(a+(d>0?0:PI)):fall?1.1*d+.35*sin(a*2+d):grab?.3*sin(a+d):.2*d,lf=run?max(0,cos(a+(d>0?0:PI))):clb?.9*max(0,sin(a+(d>0?0:PI))):fall?.55:0,fx=26*q*(grab?.5:1)+(grab?-6:0),fy=-4-15*lf+(grab?8:0);stroke([d*5,hip,d*5+fx*.5+7,(hip+fy)/2,fx,fy],k===3?13:10,d>0?lit(cloth,-.35):'#4a4a5e');foot(fx+4,fy,run?-.5*lf:0)}
 // far arm
 const U0=k===3?-104:-118,rch=clb?[[22,U0+13+13*sin(a)],[37,U0+13-13*sin(a)]]:daze?[[25,U0],[-31,-40+7*sin(a)]]:fall?[[45,-98+13*sin(a*2)],[-39,-97-13*sin(a*2)]]:ears?[[34,hy+3],[-25,hy+6]]:sit?[[27,-20],[-27,-17]]:nap?[[20,-20],[-16,-18]]:grab?[[24,k===3?-104:-118],[38,k===3?-96:-108]]:k===3?[[24,-104],[-22,-106]]:[[48,-58+5*sin(a)],[42,-40-5*sin(a)]];stroke([6,hy+34,(6+rch[0][0])/2+3,(hy+34+rch[0][1])/2+6,...rch[0]],8,dk)
 // body with a torn hem
 const t=k===2?-84:-60;blob([-19,t+4,16,t+4,22,-34,18,-22,-19,-22,-23,-36],cloth,K,4.4,.4);poly([-22,-30,-22,-16,-14,-24,-7,-13,0,-23,8,-13,14,-23,21,-16,21,-30],cloth,K,3.6);box(-19,-34,38,8,cloth);if(k===3){for(let i=0;i<3;i++)line(-20,t+14+i*12,20,t+14+i*12,'#2a1a1a66',4);line(-6,t+6,-6,-24,'#2a1a1a66',4);line(8,t+6,8,-24,'#2a1a1a66',4)}else if(v&1){box(-14,t+16,13,12,lit(cloth,.3),K,2.4);}
 face(5,hy,k===3?25:k===2?25:30,{a:clb?-.22+.06*sin(a):daze?-.5+.12*sin(a):fall?-.4:sit?.12*sin(a):grab?-.25:.04*sin(a)})
 stroke([-6,hy+36,(rch[1][0]-6)/2,(hy+36+rch[1][1])/2+8,...rch[1]],9,co);claw(...rch[0],grab?-1.3:-.1);claw(...rch[1],grab?-1.4:.1)
 if(k===3&&(run||pose==='stand')){push(2,-112,-.06);box(-56,-13,112,26,WD,K,4.4,8);dot(56,0,9,'#e8bf84',K,3.6,13);dot(56,0,4,null,'#a86c3a',2.4,7);line(-44,-4,30,-4,WK,3);pop()}
 pop()}
const ZBW=[230,250]
const zPic=(k,v,f,pose)=>layer('z'+k+v+pose+f,k===3?330:230,k===3?330:240,()=>{push(k===3?165:115,k===3?300:215);zdraw(k,v,f/8,pose);pop()},k===3?.9:1)
function zom(k,i,ph,pose,o={}){const n=pose==='grab'||pose==='ears'?4:8,f=((floor(ph*n)%n)+n)%n*(8/n),im=zPic(k,i&3,f,pose),w=k===3?330:230,h=k===3?330:240;push(0,0,o.a??0,(o.d??1)*(o.s??1)*ZS,(o.s??1)*ZS);c.drawImage(im,k===3?-165:-115,k===3?-300:-215,w,h);if(o.cake){dot(k===3?14:12,k===2?-106:k===3?-112:k===4?-40:-68,k===3?30:25,'#f0b04a',K,4,k===3?26:22);dot(k===3?10:8,k===2?-108:k===3?-116:k===4?-43:-72,14,'#ffd88a',null,0,11);for(let j=0;j<3;j++)box(-4+j*13,(k===2?-92:k===4?-28:-54),6,12+8*((T*1.3+j*.3)%1),'#c8641e',null,0,3)}pop()}
// ---------- how far the train has come ----------
const DT=1/30
function road(lv){return lv.rd??=(()=>{const n=ceil((lv.dur+9)/DT),D=new Float64Array(n+1),k=lv.v??320;const f=typeof k==='number'?()=>k:t=>keyed(k,t,1);let s=0;for(let i=0;i<=n;i++){D[i]=s;s+=f(i*DT-4)*DT}const z=D[round(4/DT)];for(let i=0;i<=n;i++)D[i]-=z;return{D,f}})()}
const distT=(lv,t)=>{const {D}=road(lv),u=clamp((t+4)/DT,0,D.length-1.001),i=floor(u);return mix(D[i],D[i+1],u-i)}
const spdT=(lv,t)=>road(lv).f(t)
const NOSE=()=>STAGE()==='cart'?76:STAGE()==='pot'?166:352
// ---------- who comes from where ----------
// {from,to,gap,mix,way:'chase'|'ahead'|'drop'|'glide', on:[cars], lane, orb: share that a pancake or a throw stops on the way, stop, stopHow, max, v}
// how a zombie leaves (z.how), always with a reason in the picture:
//  duel   somebody hits, shoves or bats it (fight.js) · splat a pancake from a flipper with a ball at it · toss something thrown by a ball
//  blast  the whistle: hands on its ears, then it lets go · slip soap on the rails · red it stops at the red lamp · bump the engine meets it
//  lag    nobody touched it: it keeps running and slowly falls behind
function simulate(lv){const Z=[],shots=[],A={list:[],by:{}};let id=0;const q0=T;applyState(lv,0);S.crew??=[]
 const add=z=>{z.id=z.id??id++;z.sd??=z.id*7+lv.L*31;z.h=ZH[z.k];Z.push(z);return z}
 // a zombie that comes only for this duel, from the edge of the picture to the blow
 const cast=d=>{const t=d.hits[0],z={k:d.k,d,how:'duel',tk:d.t,car:d.car,lane:48,way:d.mv};applyState(lv,t);
  if(d.mv==='bonk'){z.te=t-.42;z.ta=d.ta??t-2.5;z.D=(d.far??560)*(.9+.3*rand(d.t*3));z.t0=d.t0??z.ta-z.D/(d.v??250);if(d.t0!==undefined)z.D=250*(z.ta-z.t0)}else if(d.mv==='shove'){z.ta=t-1.75;z.t0=z.ta-.8}else if(d.mv==='swat'){z.k=5;z.ta=t;z.t0=t-2.1}
  d.z=add(z);return z}
 for(const f of lv.fight||[]){const[t,mv,car,zx,dd,n,o={}]=f,d=makeDuel(lv,{t,mv,car,zx,d:dd,k:0,hero:o.close?1:0,...o,hits:o.hits||(o.two?[t-(o.two===1?.95:o.two),t]:[t])});if(mv==='toss'&&o.fb===undefined)d.spot=[(o.ey!==undefined?'':'^')+car,zx,0];let g=null;for(const m of [].concat(n)){g=canGo(lv,m,d,A.by[m]||[]);if(g||o.force){addDuel(lv,A,d,m,g||{go:t-1.6});break}}
  if(!d.n){(lv.miss??=[]).push([t,mv,car,n]);continue}if(o.prop)continue;if(mv==='toss'){if(o.at)d.z=add({k:d.k,d,how:'toss',tk:d.t,t0:-9,way:'at',at:o.at,lane:48,car});else{const z=add({k:d.k,d,how:'toss',tk:d.t,way:'chase',car,lane:o.lane??56,hx:o.to??zx-d.d*-170});z.t0=t-2.6;z.ta=t+.5;z.D=620;d.z=z}}else cast(d)}
 lv.duels=A.list
 for(const [wi,w] of (lv.horde||[]).entries()){let t=w.from,nstay=0;while(t<w.to){const s=(id+wi*57)*7+lv.L*31,mx=w.mix||[0,1,0,2],k=w.way==='glide'?5:mx[floor(rand(s)*97)%mx.length],way=w.way||'chase';applyState(lv,max(0,t));const on=(w.on||[CARS.at(-1)||'loco']).filter(has),car=on[id%max(1,on.length)]||'loco',z={id:id++,k,t0:t,way,car,sd:s,lane:w.lane??[48,48,0][floor(rand(s+3)*3)],dx:(rand(s+4)-.5)*170};t+=w.gap*(.6+.8*rand(s+11))
  if(way==='ahead'){z.X=distT(lv,z.t0)+lv.X0+(w.far??1500)+rand(s+5)*200;z.lane=w.lane??0;let u=z.t0;while(u<z.t0+12&&z.X-lv.X0-distT(lv,u)>NOSE()+(z.lane?-500:8))u+=.05;z.ta=z.tk=u;z.how=z.lane?'gone':'bump';add(z);continue}
  if(way!=='chase'){const d=pickDuel(lv,A,{a:z.t0+(way==='glide'?2.1:2.3),b:z.t0+(way==='glide'?4.2:4.6),mv:way==='glide'?(id%3?'swat':'shove'):'shove',k:way==='glide'?5:k===3?1:k,cars:w.on});if(d){const m=cast(d);if(way==='glide')m.k=5,m.from='sky'}continue}
  const v=w.v??170;z.D=(w.far??1050)*(.85+.3*rand(s+6));z.ta=z.t0+z.D/(v*(.85+.35*rand(s+2)))
  if(w.how==='slip'||w.stopHow==='slip'&&z.ta>w.stop){z.tk=max(z.t0+.5,mix(z.t0,z.ta,.6+.35*rand(s+8)));z.how='slip';add(z);continue}
  if(w.stop&&rand(s+7)>=(w.orb??.6)&&z.ta<w.stop-.3&&nstay<(w.max??6)){nstay++;z.tk=w.stop+rand(s+1)*(w.spr??.5);z.how=w.stopHow??'blast';z.slot=nstay;add(z);continue}
  if(rand(s+7)<(w.orb??.6)){z.tk=min(mix(z.t0,z.ta,.55+.4*rand(s+8)),z.ta-.36);z.how='splat';add(z);continue}
  const d=lv.noduel?null:pickDuel(lv,A,{a:max(z.ta+1.5,3),b:z.ta+4,mv:'bonk',k:k===4?1:k===3?0:k,cars:w.on});if(d){cast(d);continue}
  z.tk=min(mix(z.t0,z.ta,.75+.15*rand(s+8)),z.ta-.36);z.how='lag';if(w.stop&&(w.stopHow??'blast')==='blast')z.bl=w.stop+rand(s+1)*.4;add(z)}}
 for(const [a,b,gap,mv='bonk',o={}] of lv.brawl||[])for(let t=a;t<b;t+=gap){const d=pickDuel(lv,A,{a:t,b:min(b,t+gap*.9),mv,k:[0,1,2,1][floor(rand(t*7)*97)%4],...o});if(d){if(mv==='toss')d.z=add({k:d.k,d,how:'toss',tk:d.t,way:'chase',car:d.car,lane:56,hx:d.zx+d.d*180,t0:d.t-2.6,ta:d.t+.5,D:620});else cast(d)}}
 for(const z of Z){if(!['chase','bonk','swat','shove'].includes(z.way)||z.how==='toss'&&z.way==='at')continue;const v=z.D/(z.ta-z.t0);for(let i=0;i<16;i++){applyState(lv,max(0,z.t0));const p=zpos0(z,z.t0),q=camFor(lv,max(0,z.t0)),X=960+(p.x-q[0])*q[2],Y=540+(p.y-q[1])*q[2];if(z.t0<-.3||X<-120||X>2040||Y<-90)break;if(z.D){z.D+=110;z.t0-=110/v}else z.t0-=.15}}
 // who works the flippers: no ball at the lever, no pancake
 for(const n of S.crew)if(A.by[n]?.length)S.tracks[n]=track(n,lv,A.by[n])
 const posts=lv.noflip?[]:['f1','f0','f2','f3','f4','f5'];let li=0
 for(const z of Z)if(z.how==='splat'){let b=null,m=1e9;if(z.tk>.5&&posts.length){applyState(lv,z.tk-.5);const p=zpos(z,z.tk);for(const f of posts){const s=STN[f];if(!has(s[0])||(PST[s[0]]?.k??1)<1||L<s[5]||f==='f2'&&PST.store?.open)continue;if(!S.crew.some(n=>{const w=where(n,z.tk-.5);return w&&w.st===f&&w.k==='act'}))continue;if(shots.some(q=>q.f===f&&abs(q.t-z.tk)<.62))continue;const e=stAt(f),d=hypot(e[0]-p[0],e[1]-p[1])+((p[0]-e[0])*s[3]<0?400:0)+80*rand(z.sd+f.charCodeAt(1));if(d<m){m=d;b=f}}}
   if(b)shots.push({t0:z.tk-.45,t:z.tk,z,f:b});else{z.how='lag';const w=(lv.horde||[]).find(w=>w.stop&&!w.stopHow&&z.t0>=w.from&&z.t0<w.to);if(w)z.bl=w.stop+rand(z.sd+1)*.4}}
 shots.sort((a,b)=>a.t0-b.t0);T=q0;Z.sort((a,b)=>a.t0-b.t0);return{Z,shots,duels:A.list,kills:Z.map(z=>leftAt(lv,z)).filter(t=>t>0&&t<lv.dur).sort((a,b)=>a-b)}}
let DISTat=t=>DIST
const stairs=(u,n)=>{const v=clamp(u,0,1)*n,i=min(n-1,floor(v));return(i+E(.25,.95,v-i))/n}
// before the blow -> {x,y,pose,a,d,ph}
function zpos0(z,t){const f=z.d
 if(z.way==='at')return z.at(t)
 if(z.way==='ahead'){const x=z.X-DISTat(t);return{x,y:gy(x)+z.lane+6,pose:'stand',a:0,d:-1}}
 if(z.way==='bonk'){const low=30+(z.k===2?12:0),e=at(z.car,f.zx,f.gy),x1=e[0],u=sat((t-z.t0)/(z.ta-z.t0));
  if(t<z.ta-.3){const x=x1-z.D*(1-u)-10;return{x,y:gy(x)+z.lane+5,pose:'run',a:0,d:1}}
  const y0=gy(x1)+low,g=max(0,y0-e[1]),n=max(1,round(g/34)),cu=(t-z.ta-.15)/(z.te-z.ta-.15),k=E(z.ta-.3,z.ta,t),up=cu>0&&cu<1&&g>20;let y=y0-g*stairs(cu,n),a=(f.d>0?.05:-.05)*sin(t*6+z.id);
  if(k<1){const x=mix(x1-z.D*(1-u)-10,x1,k);return{x,y:mix(gy(x)+z.lane+5,y0,k)-34*sin(k*PI),pose:'grab',a:-.1,d:1}}
  for(const h of f.hits)if(h<f.t&&t>=h){const q=t-h;y+=26*exp(-3.4*q)*(1-exp(-30*q));a+=-f.d*.3*exp(-4*q);if(q<.45)return{x:x1,y,pose:'daze',a,d:-f.d,q:q<.1?q:9,dz:1}}
  return{x:x1,y,pose:up?'climb':'grab',a,d:-f.d,ph:up?stairs(cu,n)*n/2:t*1.6}}
 if(z.way==='shove'){const R=q=>at(z.car,f.fb+f.d*q,f.ey),q=t-f.t,W=64;
  if(t<z.ta){const u=(z.ta-t)/.8;const e=R(W+92);return z.from==='sky'?{x:e[0]+f.d*620*u,y:e[1]-330*u,pose:'run',a:.2*sin(u*9),d:-f.d}:{x:e[0]+f.d*110*u,y:e[1]-700*u*(1-.3*(1-u)),pose:'fall',a:f.d*.5*u,d:-f.d}}
  let r=mix(W+92,W,E(z.ta+.3,f.t-.62,t));const b=t-(f.t-.62);if(b>0)r+=15*sin(min(1,b/.34)*PI);const push=lunge(f,t)+fpose(f,t,...ballAt(f,t))[0]+28;const e=R(max(r,q>-.14?push:0));const l=t-z.ta
  return{x:e[0],y:e[1],pose:l<.28?'grab':l<z.d.t-.62-z.ta&&z.k!==5?'run':z.k===5?'run':'stand',a:l<.2?0:q>-.14?f.d*.12:0,d:-f.d,sq:l<.2?1-.25*sin(l/.2*PI):1,ph:l*2.2}}
 if(z.way==='swat'){const u=1-(z.ta-t)/2.1,e=at(z.car,f.hx+f.d*14,f.hy+22);return{x:e[0]+f.d*980*(1-u),y:e[1]-470*(1-u)*(1-.5*u)+70*sin(u*PI*2),pose:'run',a:.16*cos(u*9),d:-f.d}}
 // chase: runs up from behind and holds on low
 const tail=z.lane===0,big=STAGE()==='cart'&&!CARS.length,u=sat((t-z.t0)/(z.ta-z.t0)),sl=(z.slot||z.id)%4,base=tail?at(CARS.at(-1)||'loco',big?-74:-118,0)[0]-22-30*sl:at(z.car,z.hx??(z.dx??0)*.6,0)[0],x=mix(base-z.D,base,u<.8?u*1.08:mix(.864,1,(u-.8)/.2)),ln=inBR(x+DIST)?min(z.lane,8):z.lane
 if(t<z.ta-.3)return{x,y:gy(x)+ln+5,pose:'run',a:0,d:1}
 const k=E(z.ta-.3,z.ta,t),hy=z.k===4?2:z.k===3?(big?20:52):z.k===2?(big?14:40):(big?6:30)+12*rand(z.sd+12),creep=tail?0:24*sat((t-z.ta)/max(3,z.tk-z.ta))
 return{x:mix(x,base,k),y:mix(gy(x)+z.lane+5,gy(base)+hy-(tail?big?16:40:0)-creep,k)-34*sin(k*PI),pose:'grab',a:(tail?.1:-.1)+.05*sin(t*5+z.id),d:1}}
// "left behind" is counted when it is true: a tired one still at the bumper of a slow cart does not count until it drops back or the whistle chases it off
function leftAt(lv,z){if(z.how!=='lag')return z.tk;let t=z.tk;const end=min(z.bl||1e9,lv.dur-.2);if(z.tk>=end||z.tk<0)return z.tk;const v0=spdT(lv,z.tk);while(t<end&&lagD(lv,z.tk,t-z.tk,v0,.28)<150)t+=.1;return min(t,end)}
const zpos=(z,t)=>{const p=zpos0(z,t);return[p.x,p.y,p.pose,p.a,p.d]}
const ballAt=(f,t)=>{const p=at(f.car,f.fb,f.ey);return[p[0]+f.d*lunge(f,t),p[1]-BR0]}
// a body on its own: it leaves the train with the train's speed, loses it, falls, bounces, sits down dizzy, and (when nothing carries it off) trots away
const lagD=(lv,t0,q,v0,k)=>distT(lv,t0+q)-distT(lv,t0)-v0*(1-exp(-k*q))/k
function loose(p,t0,q,o={}){const lv=S.lv,v0=spdT(lv,t0)*(o.v??1),x=p[0]+(o.vx??0)*(1-exp(-2*q))/2-lagD(lv,t0,q,v0,o.k??1.3),fl=gy(x)+(o.lane??50)+5,vy=o.vy??0,G=1500
 const h=fl-p[1],ql=h<=0&&vy>=0?0:(-vy+Math.sqrt(max(0,vy*vy+2*G*h)))/G;const xl=p[0]+(o.vx??0)*(1-exp(-2*ql))/2-lagD(lv,t0,ql,v0,o.k??1.3);if(q<ql||(o.lane??50)<200&&!o.solid&&inBR(xl+DISTat(t0+ql)))return{x,y:p[1]+vy*q+G*q*q/2,air:1,ql}
 const g=q-ql;let tl=t0+ql+1.7;if(g>1.7){while(tl<t0+q&&spdT(lv,tl)>=140)tl+=.1;const w=t0+q-tl;if(w>0){const X=x-250*w;return{x:X,y:gy(X)+(o.lane??50)+5,air:0,g,flee:1,ql}}};return{x,y:fl-(g<.42?26*abs(sin(g/.21*PI/1))*exp(-5*g):0),air:0,g,ql}}
function after(z,t){ // -> what is left of it, q seconds after the blow
 const q=t-z.tk,f=z.d;z.p0??=null;const p=zpos0(z,z.tk),P=[p.x,p.y],flip=p.d??1;
 const down=(r,o={})=>{if(r.flee)return{x:r.x,y:r.y,pose:'run',a:0,d:-1,cake:0,ph:t*2.4};if(r.air)return{x:r.x,y:r.y,pose:'fall',a:o.spin?o.spin*r.sp:o.a??0,d:o.d??flip,ph:t*2,cake:o.cake};const m=E(0,.16,r.g);return{x:r.x,y:r.y,pose:'sit',a:(1-m)*(o.a??0),d:o.d??flip,sq:r.g<.2?1-.3*sin(r.g/.2*PI):1,dz:r.g>.15,land:r.g,cake:o.cake,ph:t*1.3}}
 const drop=(p,t0,q,o)=>{const r=loose(p,t0,q,o);r.sp=q;return down(r,o)}
 if(z.how==='duel'){const s=f.d
  if(z.k===5){if(q<.07)return{...p,x:P[0]+6*sin(q*300),sq:.75};return drop(P,z.tk+.07,q-.07,{vx:s*980,vy:-560,spin:s*11,lane:z.id%2?60:80,k:1})}
  if(f.mv==='bonk'){const R=.62;if(q<R){const w=E(0,.1,q),e=at(z.car,f.zx,f.gy+8*w+26*E(.25,R,q)),b=s*(.34*w+.16*sin((q-.1)*13)*w);return{x:e[0]+s*20*w,y:e[1],pose:'daze',a:b*(1-.0*q),d:flip,sq:q<.12?1-.32*sin(q/.12*PI):1,dz:q>.1,ph:t*1.6}}
   const e=at(z.car,f.zx,f.gy+34),b=s*(.34+.16*sin((R-.1)*13));const cy=z.h*.42;return drop([e[0]+s*20-sin(b)*(94-cy),e[1]-(94-cy)*(1-cos(b))],z.tk+R,q-R,{vx:s*60,vy:-120,a:b+s*.5*sat((q-R)*2),lane:58,d:flip})}
  if(f.mv==='shove'){const R=.86,X=w=>{const r=max(lunge(f,z.tk+min(w,.12))+47+28,0)+36*(1-exp(-6*max(0,w-.1)));return at(z.car,f.fb+s*r,f.ey)};if(q<R){const e=X(q),te=E(.22,.4,q);return{x:e[0],y:e[1],pose:q<.16?'stand':'fall',a:s*(.3*E(0,.1,q)*(1-te)+te*.24*sin((q-.3)*16)),d:flip,sq:1,dz:0,ph:t*2.6}}
   const e=X(R);return drop(e,z.tk+R,q-R,{vx:s*110,vy:-260,a:s*1.1*sat((q-R)*2.4),lane:62,d:flip})}}
 if(z.how==='splat'||z.how==='toss'){const cake=z.how==='splat';if(z.way==='at')return z.d.fall?z.d.fall(q,p,t):drop(P,z.tk,q,{vy:60,vx:-30,lane:700});const mv=p.pose==='run'&&z.k!==5
  if(q<.62){const l=lagD(S.lv,z.tk,q,spdT(S.lv,z.tk),1.5),x=P[0]-l;return{x,y:gy(x)+(inBR(x+DISTat(t))?min(z.lane,8):z.lane)+5,pose:q<.1?'stand':'fall',a:-(.45*E(0,.1,q)*(1-E(.12,.3,q)))+.22*sin((q-.1)*12)*E(.1,.25,q),d:flip,cake,sq:q<.1?.86:1,dz:!cake&&q>.1,ph:t*2.4}}
  const x0=P[0]-lagD(S.lv,z.tk,.62,spdT(S.lv,z.tk),1.5),v0=S.lv,k0=exp(-1.5*.62);const l=lagD(S.lv,z.tk+.62,q-.62,spdT(S.lv,z.tk)*k0,2.4),x=x0-l,g=q-.62,fl=gy(x)+z.lane+5;if(inBR(x+DISTat(t)))return{x,y:gy(x)+8+750*g*g,pose:'fall',a:-1.2*sat(g*2),d:flip,cake,ph:t*2};if(g>2.2&&spdT(S.lv,z.tk+2.8)<140)return{x:x-250*(g-2.2),y:fl,pose:'run',a:0,d:-1,ph:t*2.4};return{x,y:fl-26*sin(sat(g/.22)*PI),pose:g<.12?'fall':'sit',a:-.7*sin(sat(g/.26)*PI),d:flip,cake,dz:g>.25&&!cake,land:g-.22,ph:t*1.3}}
 if(z.how==='blast'){const R=.55+.35*rand(z.sd+2);if(q<R)return{...p,x:P[0]+3*sin(q*70),y:P[1]-16*sin(sat(q/.16)*PI),pose:'ears',a:.12*sin(q*22),d:flip,ph:t*3};return drop(P,z.tk+R,q-R,{vx:-150-90*rand(z.sd),vy:-190,a:-.6*sat((q-R)*3),lane:max(z.lane,40)+16*rand(z.sd+5)})}
 if(z.how==='slip'){const l=lagD(S.lv,z.tk,q,spdT(S.lv,z.tk),1.1),x=P[0]-l,k=E(0,.28,q),fl=gy(x)+z.lane+5,Y=min(fl,mix(P[1],fl,E(0,.4,q)));return{x,y:Y-46*sin(sat(q/.42)*PI)-8*k,pose:q<.5?'fall':'daze',a:-1.45*k+.05*sin(t*9),d:flip,land:q-.42,ph:t*3}}
 if(z.how==='red'){const k=E(.5+.3*rand(z.sd),.85+.3*rand(z.sd),q),l=lagD(S.lv,z.tk,q,0,1),x=P[0]-l*E(.5,1,q),fl=gy(x)+z.lane+5;return{x,y:mix(P[1],fl,k*k),pose:'stand',a:0,d:flip,ph:.1}}
 if(z.how==='bump'){const r=loose(P,z.tk,q,{vx:540,vy:-(640+200*rand(z.sd+1)),lane:64+22*rand(z.sd+3),k:.9,solid:1});r.sp=q;return down(r,{spin:7,d:-1})}
 if(z.how==='gone')return zpos0(z,t)
 // lag: out of breath
 {if(z.bl&&t>z.bl){const e=after({...z,bl:0},z.bl),g=t-z.bl,x=e.x-lagD(S.lv,z.bl,g,spdT(S.lv,z.bl),3)-300*max(0,g-.5),y=gy(x)+(e.y-gy(e.x));return g<.5?{...e,x,pose:'ears',y:y-14*sin(sat(g/.16)*PI),a:.12*sin(g*22),ph:t*3}:{...e,x,y,pose:'run',d:-1,ph:t*2.8,a:0}}
  const v0=spdT(S.lv,z.tk),l=max(0,lagD(S.lv,z.tk,q,v0,.28)),x=P[0]-l-(v0<60?0:20*q),still=v0<60;return{x,y:gy(x)+(inBR(x+DISTat(t))?min(z.lane,8):z.lane)+5,pose:still?'stand':'run',a:still?0:.06*sin(q*3),d:1,ph:still?t*.8:z.sd*.13+t*mix(2.7,1.5,E(0,1.5,q)),pf:!still&&q>.5}}}
function drawZ(z,row){const t=T;if(t<z.t0)return;const q=t-z.tk;if(q>90)return
 const r=z.lane<0?0:(z.lane===0&&z.way==='chase'&&(q<=0||z.how==='lag'))?1:2;if(r!==row)return
 if(z.how==='slip'&&q>7||z.gone&&t>z.gone)return
 const p=q<=0?zpos0(z,t):after(z,t);if(!p)return;const X=960+(p.x-cam.x)*cam.z;if(X<-260){if(q>1&&SPD>100)z.gone=1e9;return}if(X>2240||p.y>1500)return
 const ph=((p.ph??(z.sd*.13+(p.pose==='run'?t*2.7*(z.k===3?.7:1):t*1.6)))%1+1)%1,air=p.pose==='fall'||p.pose==='grab'||p.pose==='climb'||p.pose==='daze'||z.k===5&&q<=0
 if(!air)dot(p.x,p.y+1,z.h*.34,'#1a0f1466',null,0,8);const sq=p.sq??1
 push(p.x,p.y);const cy=z.h*.42;if(p.a&&(p.pose==='fall'||abs(p.a)>.9)&&z.how!=='slip'){c.translate(0,-cy);c.rotate(p.a);c.translate(0,cy)}else if(p.pose==='daze'||p.pose==='climb'){c.translate(0,-94);c.rotate(p.a||0);c.translate(0,94)}else c.rotate(p.a||0);c.scale(2-sq,sq)
 zom(z.k,z.id,ph,z.k===5||z.k===4?'run':p.pose,{d:p.d,cake:p.cake});pop()
 if(p.dz){const h=z.k===2?86:z.k===3?100:z.k===4?44:z.k===5?30:70;let hx=p.x,hy=p.y-h-18+(p.pose==='sit'?16:0);if(p.pose==='daze'){hx+=sin(p.a||0)*-12;hy=p.y-h-14}birds(hx,hy,.95)}
 if(p.land>=0&&p.land<1)dust(t-p.land,p.x,p.y,5,.62,0)
 if((z.way==='chase'||z.way==='bonk')&&p.pose==='run'&&(z.id%2||p.pf))puff(p.x-34*(p.d??1),p.y-8,26+18*((t*3)%1),z.id,.4*(1-(t*3)%1))
 if(z.how==='splat')bits(z.tk,zpos0(z,z.tk).x+10,zpos0(z,z.tk).y-z.h*.6,6,['#f0b04a','#ffd88a'],{v:220,drag:SPD*.6})
 if(z.how==='bump'&&q>0&&q<.75){const e=zpos0(z,z.tk);bam(q,NOSE()+20,gy(NOSE())-44,.8)}}
const drawHorde=row=>{for(const z of S.Z)drawZ(z,row)}
function drawShots(){for(const s of S.shots){const u=(T-s.t0)/(s.t-s.t0);if(u<0||u>1.5)continue;const p=zpos0(s.z,s.t),y1=p.y-s.z.h*.6;if(u>1){if(T-s.t<.2)bam((T-s.t)*1,p.x+8,y1,.55);continue}const e=stAt(s.f),d=STN[s.f][3],a=[e[0]+d*40,e[1]-62],X=v=>mix(a[0],p.x+10,v),Y=v=>mix(a[1],y1,v)-90*sin(v*PI);for(let i=4;i>=1;i--){const v=max(0,u-i*.05);dot(X(v),Y(v),10-i*1.6,'#ffe08a66')}push(X(u),Y(u),T*16);dot(0,0,15,'#f0b04a',K,3.4,8);dot(-2,-2,7,'#ffd88a',null,0,3);pop()}
 for(const d of S.duels||[]){if(T<d.hits[0]-1||T>d.t+1.2)continue
  if(d.mv==='toss'){const p=zpos0(d.z,d.t),x1=p.x,y1=p.y-d.z.h*.72,u=(T-d.t+HOLDT)/HOLDT,b=at(d.spot[0].replace('^',''),d.spot[1]||0,d.ey),a=[b[0]+13*d.d,b[1]-BR0-49];if(u>=0&&u<1){push(mix(a[0],x1,u),mix(a[1],y1,u)-70*sin(u*PI),d.d*T*9);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}
   else if(u>=1&&T<d.t+1.1){const q=T-d.t,x=x1-d.d*130*q-lagD(S.lv,d.t,q,spdT(S.lv,d.t),1),y=y1-420*q+1300*q*q;if(d.w==='snow')bits(d.t,x1,y1,9,['#ffffff','#dcecff'],{v:260});else if(d.z.way==='at'||y<gy(x)+70){push(x,y,-d.d*q*12);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}}
   bam(T-d.t,x1,y1,.95);continue}
  if(d.mv==='shove'){const g=(T>d.t?1:0),e=ballAt(d,min(T,d.t+.05));bam(T-(d.t-.62),e[0]+d.d*62,e[1]-14,.5);bam(T-d.t+.02,ballAt(d,d.t+.04)[0]+d.d*66,e[1]-10,1.05);continue}
  for(const h of d.hits){if(T<h||T>h+.8)continue;const e=at(d.car,d.hx,d.hy);bam(T-h,e[0],e[1],h===d.t?1:.7);if(d.w==='pillow')bits(h,e[0],e[1],9,['#ffffff','#f0f4ff'],{v:200,g:160,d:1.3})}}}
// the balls that are fighting stand in front of the zombies they fight
function drawFighters(){for(const n of S.crew){const w=where(n);if(w?.fight&&w.k==='act'&&!S.lv.hide?.(n,T))crewBall(n,w,S.lv.look?.(n,T))}}
// ===================== Who knocks whom off the train =====================
// Nothing lets go of the train by itself. A zombie falls because somebody hit it, shoved it or threw something at it, and the picture shows
// the blow, the shock, the slipping hand and the fall. If nobody comes, it keeps climbing or runs out of breath behind the train.
// A duel: {t: the blow, hits:[...], n: who, mv: bonk|shove|swat|toss, car, zx: the zombie on the car, fb: the ball on the car, d: way it faces, w: prop, hx,hy: point of contact}
const WPN={ // toy props, drawn from the grip along +x. L: grip to the middle of what hits
 pan:{L:52,s:'pan',f(){line(0,0,36,0,K,12);line(0,0,36,0,WK,7);dot(53,0,21,'#6b7388',K,4.4);dot(53,0,14.5,'#4a5064');dot(47,-6,4.6,'#a9b3c6')}},
 mallet:{L:50,s:'bonk',f(){line(-4,0,50,0,K,12);line(-4,0,50,0,WD,7);box(34,-23,32,46,vert(-23,46,'#ff7a6a','#c8322a'),K,4.6,8);box(34,-23,32,9,BS,K,3,4);box(34,14,32,9,BS,K,3,4)}},
 broom:{L:56,s:'broom',f(){line(-12,0,44,0,K,10);line(-12,0,44,0,WD,5.6);poly([40,-10,46,-10,72,-22,74,20,46,10,40,10],'#f0c24a',K,4);for(const u of [-12,-3,6])line(50,u*.5,70,u*1.2,'#a86a1c',2.6);line(46,-10,46,10,RD,5)}},
 bat:{L:50,s:'bonk',f(){poly([-6,-5,22,-5,30,-11,70,-11,74,-6,74,8,70,12,30,12,22,5,-6,5],'#e8bf84',K,4.4);line(-4,0,18,0,'#3f7fd0',8);line(34,-2,66,-2,'#b98a50',2.6)}},
 stick:{L:58,s:'bonk',f(){line(-8,0,56,0,K,12);line(-8,0,56,0,'#e8bf84',7);curve([54,0,64,3,70,14,72,28],K,17);curve([54,0,64,3,70,14,72,28],'#2f3346',10);line(-8,0,6,0,'#2f3346',7)}},
 bread:{L:48,s:'broom',f(){blob([-8,-8,20,-11,58,-10,74,0,58,10,20,11,-8,8,-14,0],'#e0a04a',K,4.4,.5);for(const u of [8,24,40,56])line(u-4,-6,u+4,5,'#fff0c4',3.6)}},
 brolly:{L:52,s:'broom',f(){curve([-18,8,-22,0,-12,-4,0,0],K,9);curve([-18,8,-22,0,-12,-4,0,0],WD,4.6);blob([2,-6,30,-13,62,-7,76,0,62,7,30,13,2,6],'#3a5a9a',K,4.4,.5);line(8,0,70,0,'#8fb0e8',2.6);line(74,0,84,0,K,6)}},
 sword:{L:52,s:'bonk',f(){line(-12,0,8,0,K,11);line(-12,0,8,0,'#a83a2a',6);poly([12,-9,66,-8,80,0,66,8,12,9],'#d9a866',K,4.4);line(16,0,66,0,'#fff0c4',2.6);box(6,-19,9,38,BS,K,3.6,4)}},
 pin:{L:46,s:'bonk',f(){line(-8,0,76,0,K,12);line(-8,0,76,0,RD,7);box(14,-13,50,26,vert(-13,26,'#f4d8a4','#c89a5a'),K,4.4,9)}},
 pillow:{L:50,s:'soft',f(){blob([14,-24,44,-20,78,-26,72,0,78,26,44,20,14,24,20,0],'#fff6ea',K,4.6,.55);curve([26,-10,44,-7,62,-11],'#d8c8b8',3);for(const u of [-12,0,12])line(20,u,30,u*.6,'#7ab8ff',3.4)}},
 lid:{L:0,s:'lid',f(){}}}
const ARMED={ca:'stick',de:'pillow',jp:'sword',it:'pan',fr:'bread',pl:'mallet',ph:'broom',tr:'mallet',mx:'bat',kr:'mallet',gb:'brolly',eg:'sword',br:'pan',vn:'broom',se:'pillow',au:'bat',ng:'bat',sa:'brolly',th:'pan',id:'broom',co:'pan',ar:'bat',za:'mallet',in:'pin',us:'pin'}
const SHCOL={de:'#e8b428',se:'#3f7fd0',ar:'#7ac4f0',za:'#3a9a5a',ng:'#3a9a5a',mx:'#3a8a4a',gb:'#c8322a',eg:'#c8322a',sa:'#2f8a4a',kr:'#4a76c8',vn:'#d8322a',au:'#2f56a8'}
const shield=(n,k=1)=>{push(0,0,0,k);dot(0,0,13,SHCOL[n]||'#c8322a',K,5,38);c.beginPath();c.ellipse(-1,0,7,29,0,0,TAU);paint(null,'#fff0c4',3.6);dot(7,0,8,BS,K,3.6,10);pop()}
const THROWN={pumpkin(){dot(0,0,21,'#f08a2e',K,4.4,18);dot(0,0,8,null,'#b85a14',3,17);line(0,-17,4,-27,K,8);line(0,-17,4,-26,'#5a8a3a',4)},melon(){dot(0,0,22,'#4a9a4a',K,4.4,19);curve([-14,-10,-8,0,-14,10],'#2a6a34',4);curve([4,-16,10,0,4,16],'#2a6a34',4)},boot(){poly([-14,-22,6,-22,8,2,24,6,24,18,-14,18],'#8a5230',K,4.4);line(-14,-14,6,-14,BS,4)},can(){box(-14,-18,28,36,'#c4cede',K,4,5);box(-14,-7,28,15,RD,K,3)},snow(){dot(0,0,19,'#ffffff',K,4);dot(-5,-6,6,'#dcecff')},football(){dot(0,0,18,'#fff',K,4.4);poly([-6,-5,6,-5,4,7,-4,7],K)},cone(){for(let i=0;i<4;i++)poly([-13+i*2,-14+i*9,13-i*2,-14+i*9,8-i*2,-2+i*9,-8+i*2,-2+i*9],i%2?'#8a5230':'#a86a3a',K,3.4)},pot(){dot(0,0,20,'#6b7388',K,4.4,17);line(-26,-6,26,-6,K,8);line(-26,-6,26,-6,'#4a5064',4)}}
const HOLDT=.5 // seconds a thrown thing is in the air
const keyK=(Ks,t)=>{if(t<=Ks[0][0])return Ks[0][1];for(let i=1;i<Ks.length;i++)if(t<Ks[i][0]){const[a,A]=Ks[i-1],[b,B,ea]=Ks[i];let u=(t-a)/(b-a);u=ea==='in'?u**1.5:ea==='lin'?u:u*u*(3-2*u);return A.map((v,j)=>mix(v,B[j],u))}return Ks.at(-1)[1]}
const lunge=(d,t)=>d.mv==='shove'?42*E(-.1,.1,t-d.t)*(1-E(.35,.95,t-d.t))-9*E(-.36,-.18,t-d.t)*(1-E(-.1,.06,t-d.t)):d.mv==='toss'?10*E(-HOLDT-.12,-HOLDT+.04,t-d.t)*(1-E(-HOLDT+.2,0,t-d.t)):0
// where the prop is now, measured from the middle of the ball, x towards the zombie: [x,y,angle]
function fpose(d,t,cx,cy){
 if(d.mv==='shove'){const g=[36,-3,0];return keyK([[d.t-.4,g],[d.t-.16,[31,-1,-.1]],[d.t+.04,[47,-5,.06],'in'],[d.t+.34,[47,-5,.06]],[d.t+.8,g]],t)}
 if(d.mv==='toss'){const h=[2,-50,0];return keyK([[d.t-HOLDT-.5,h],[d.t-HOLDT-.12,[-13,-49,-.3]],[d.t-HOLDT,[13,-49,.2],'in'],[d.t-HOLDT+.2,[34,-24,.6]],[d.t-HOLDT+.7,[24,-8,0]]],t)}
 const H=at(d.car,d.hx,d.hy),u=(H[0]-cx)*d.d,v=H[1]-cy,L0=WPN[d.w].L,ac=atan2(v,u),hit=[u-L0*cos(ac),v-L0*sin(ac),ac],rest=[32,-6,-1.25],Ks=[[d.hits[0]-.62,rest]]
 for(const h of d.hits)Ks.push([h-.21,[-6,-37,-2.5]],[h,hit,'in'],[h+.08,hit],[h+.26,[hit[0]-3,hit[1]+7,ac+.42]]);Ks.push([d.t+.85,rest]);return keyK(Ks,t)}
const ftilt=(d,t)=>{let a=0;const hs=d.mv==='toss'?[d.t-HOLDT]:d.hits;for(const h of hs){const q=t-h;a+=-.32*E(-.5,-.2,q)*(1-E(-.16,0,q))+.36*E(-.1,.02,q)*(1-E(.2,.6,q))}return a*d.d}
function fhands(d,cx,cy){const[x,y,a]=fpose(d,T,cx,cy),m=(u,v)=>[d.d*u,v];if(d.mv==='shove')return[m(x-6,y-9),m(x-7,y+12)];if(d.mv==='toss'){const o=T<d.t-HOLDT;return o?[m(x+17,y+12),m(x-17,y+12)]:[m(x,y),m(x-14,y+8)]}return[m(x+15*cos(a),y+15*sin(a)),m(x+2*cos(a),y+2*sin(a))]}
function drawProp(p,cx,cy,H,k){ // called while the ball is drawn, between its body and its hands
 const d=p.fight,w=d?d.w:p.wp;if(!w)return
 if(!d||p.k!=='act'){if(d?.mv==='toss'){push(cx,cy-50);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop();return}const h=[cx+H[0][0],cy+H[0][1]];push(h[0],h[1],0);c.scale(p.d,1);if(w==='lid')shield(p.n,.95);else{c.rotate(-1.75);WPN[w].f()}pop();return}
 if(d.mv==='toss'){if(T<d.t-HOLDT){const[x,y,a]=fpose(d,T,cx,cy);push(cx+x*d.d,cy+y,a*d.d);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}return}
 let[x,y,a]=fpose(d,T,cx,cy);{ // the prop sits in the near hand, also while the arm still swings over from the run
  const u=p.t0===undefined?1:E(p.t0,p.t0+.36,T),hx=H[0][0]*d.d,hy=H[0][1];if(d.w==='lid'){x=hx+6;y=hy+9}else{const c0=p.prev&&p.prev.d!==d.d?-1.39:-1.75;a=mix(c0,a,u);const l=mix(0,15,u);x=hx-l*cos(a);y=hy-l*sin(a)}}
 if(d.w!=='lid')for(const h of d.hits){const q=T-h;if(q>-.17&&q<.1){ // the trail of the swing
  const a1=a,a0=max(-2.4,a-1.5*(1-sat(q/.1))),R=WPN[d.w].L+16;push(cx+x*d.d,cy+y);c.scale(d.d,1);c.beginPath();c.arc(0,0,R,a0,a1);c.arc(0,0,R*.52,a1,a0,true);c.closePath();const g=c.createLinearGradient(R*cos(a0),R*sin(a0),R*cos(a1),R*sin(a1));g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.8)');c.fillStyle=g;c.fill();pop()}}
 else if(abs(T-d.t)<.12){push(cx+(x-30)*d.d,cy+y);for(const v of [-22,-4,14])line(-d.d*56,v,-d.d*6,v,'#ffffffcc',5);pop()}
 push(cx+x*d.d,cy+y);c.scale(d.d,1);c.rotate(a);if(d.w==='lid')shield(d.n);else WPN[d.w].f();pop()}
// the flash of a blow: a paper star, a ring and little stars
function bam(q,x,y,s=1){if(q<0||q>.75)return;if(q<.2){const r=(24+36*E(0,.07,q))*s,P=[];for(let i=0;i<20;i++){const a=i*PI/10+.15,z=i%2?r*.52:r*(.86+.28*rand(i*7));P.push(x+z*cos(a),y+z*sin(a))}push();alpha(1-E(.12,.2,q));poly(P,'#fff6c8',K,(1.6+3.4*E(.01,.07,q))*s);const Q=P.map((v,i)=>i%2?y+(v-y)*.6:x+(v-x)*.6);poly(Q,'#ffb52e');pop()}
 const e=1-exp(-6*q);if(q>.045)for(let i=0;i<7;i++){const a=i*TAU/7+.4,l=26*(1-q/.75)*s;line(x+cos(a)*(40+70*e)*s,y+sin(a)*(40+70*e)*s,x+cos(a)*(40+70*e+l)*s,y+sin(a)*(40+70*e+l)*s,K,9*(1-q));line(x+cos(a)*(40+70*e)*s,y+sin(a)*(40+70*e)*s,x+cos(a)*(40+70*e+l)*s,y+sin(a)*(40+70*e+l)*s,'#ffe27a',5*(1-q))}
 for(let i=0;i<4;i++){const a=-PI/2+(i-1.5)*.62;star(x+cos(a)*150*e*s,y+sin(a)*120*e*s+150*q*q,(11-8*q)*s,q*7+i,0)}}
const birds=(x,y,s=1)=>{for(let i=0;i<3;i++){const a=T*6.5+i*TAU/3;star(x+30*s*cos(a),y+9*s*sin(a),(8.5+1.6*sin(a))*s,T*4+i,0)}}
// ---------- the plan: who can be there in time, where the camera is looking ----------
const EY=k=>roofY(k),HARD=['sleep','tug','push','brace','hang','reachout','hush','pull']
const GOAL={0:[94,-68],1:[94,-70],2:[109,-99],3:[125,-105],4:[94,-60]} // feet below the edge when the hands are on it, and the top of the head above the feet
const keysOf=(n,lv)=>{if(lv.crew?.[n])return lv.crew[n];const h=homeOf(n,lv);return[[-6,h[0],typeof h[0]==='string'?0:h[1],0,ALL.indexOf(n)%2?1:-1]]}
const VF=330
function camFor(lv,t){const a=camAt(lv.cam,t);let r=a;for(const d of lv.duels||[]){if(!d.close)continue;const k=E(d.hits[0]-(d.lead??2.1),d.hits[0]-(d.lead??2.1)+.8,t)*(1-E(d.t+(d.tail??1.5),d.t+(d.tail??1.5)+.9,t));if(k<=0)continue;const q=d.cam||at(d.car,d.zx-d.d*(d.mv==='shove'?20:26),d.ey+(d.cy??22));r=[mix(r[0],q[0],k),mix(r[1],q[1],k),exp(mix(Math.log(r[2]),Math.log(d.close),k))]}return r}
const busyAt=(lv,n,a,b)=>(lv.lines||[]).some(l=>l[1]===n&&l[0]<b&&l[0]+(l[3]??2.5)>a)
// tries to put ball n on the car for a blow at time t. returns the time it has to leave, or null
function canGo(lv,n,d,own){
 if(S.crew&&!S.crew.includes(n)||(lv.nofight||[]).includes(n))return null
 const j=(lv.news||[]).includes(n)?(lv.join?.[n]??0):-9,t=d.hits[0];if(t<j+2.4)return null
 const ks=keysOf(n,lv);let i=0;while(i<ks.length-1&&ks[i+1][0]<=t-.9)i++;const k=ks[i],nx=ks[i+1]
 if(typeof k[1]==='function'||HARD.includes(k[2])||nx&&nx[0]<d.t+.75)return null
 const pv=own.filter(q=>q.t<t).at(-1),nq=own.find(q=>q.t>t);if(nq&&nq.go<d.t+.7)return null
 const from=pv&&pv.t>k[0]&&pv.back>t-1.4?pv.spot:k[1];applyState(lv,max(0,t-.8));const P=[placeAt(n,from),...way(from,d.spot,{}).map(w=>w[1]()),placeAt(n,d.spot)];let len=0;for(let u=1;u<P.length;u++){const up=abs(P[u][1]-P[u-1][1])>abs(P[u][0]-P[u-1][0]);len+=hypot(P[u][0]-P[u-1][0],P[u][1]-P[u-1][1])/(VF*(up?.9:1))}
 let tr=0;const pk=ks[i-1];if(pk&&typeof pk[1]!=='function'&&!k[5]?.cut){applyState(lv,max(0,k[0]));const Q=[placeAt(n,pk[1]),...way(pk[1],k[1],{}).map(w=>w[1]()),placeAt(n,k[1])];for(let u=1;u<Q.length;u++){const up=abs(Q[u][1]-Q[u-1][1])>abs(Q[u][0]-Q[u-1][0]);tr+=hypot(Q[u][0]-Q[u-1][0],Q[u][1]-Q[u-1][1])/((k[5]?.v??VR)*(up?.75:1))}}
 const go=t-(d.mv==='toss'?HOLDT+.55:.75)-len-.05,lo=max(k[0]+tr+.15,pv?pv.t+.62:-9);if(go<lo||go<.2&&len>.1)return null;return{go,len,from}}
const SPOTS={hosp:[-92,92],kitch:[-92,92],store:[-92,92],crane:[-108,108],map:[-92,92],bunk:[-92,92],sig:[-80,80],cab:[-80,80],cart2:[-50,50]}
const roofUsers=(lv,t,car,x,own)=>{for(const f in STN){const s=STN[f];if(s[6]&&s[0]===car&&L>=s[5]&&abs(stX(f)-(s[3]*20)-x)<50&&!lv.noflip)return true}for(const n of S.crew){if(n===own)continue;const w=where(n,t);if(!w)continue;const p=at(car,x,EY(car));if(abs(w.x-p[0])<48&&abs(w.y-p[1])<40)return true}return car==='hosp'&&abs(x)<34}
function makeDuel(lv,o){ // o: t, mv, car, zx, d, n?, k, hero...  fills in the geometry
 applyState(lv,max(0,o.t));const ey=o.ey??EY(o.car),k=o.k??0,d={...o,k,ey,hits:o.hits||[o.t]}
 if(o.mv==='bonk'){const g=GOAL[k];d.fb=o.fb??o.zx-o.d*68;d.hx=o.zx+o.d*-4;d.gy=ey+g[0];d.hy=o.hy??d.gy+g[1]}
 else if(o.mv==='shove'){d.fb=o.zx-o.d*64;d.w='lid';d.hx=o.zx;d.hy=ey-40}
 else if(o.mv==='swat'){d.fb=o.zx-o.d*73;d.hx=o.zx;d.hy=ey-(o.up??46)}
 else{d.fb=o.fb??o.zx}
 d.spot=o.spot??['^'+o.car,d.fb,0];if(o.ey!==undefined)d.spot=[o.car,d.fb,0];return d}
function onScreen(lv,t,x,y,mx=230){const q=camFor(lv,t),X=960+(x-q[0])*q[2],Y=540+(y-q[1])*q[2];return X>mx&&X<1920-mx&&Y>190&&Y<1010}
function pickDuel(lv,A,o){ // the first moment between o.a and o.b when somebody can do it well
 for(let t=o.a;t<=o.b;t+=.25){if(t>lv.dur-1.6||(lv.quiet||[]).some(q=>t>q[0]&&t<q[1])||A.list.some(q=>abs(q.t-t)<(q.hero?2.3:o.gap??1.25)&&(!q.hero||t>q.hits[0]-2.3)))continue;let best=null
  applyState(lv,t);const cars=(o.cars||CARS).filter(k=>has(k)&&k!=='cart2'&&!PST[k]?.loose&&(PST[k]?.k??1)>=1)
  for(const car of cars){if(A.list.some(q=>q.car===car&&abs(q.t-t)<2.2))continue
   for(const zx of [-62,-20,22,64])for(const dd of [1,-1]){const fb=zx-dd*(o.mv==='bonk'?68:o.mv==='swat'?73:64),lim=SPOTS[car];if(o.mv!=='toss'&&(fb<lim[0]||fb>lim[1]))continue;if(o.way&&dd!==o.way)continue
    applyState(lv,t);const p=at(car,zx,EY(car));if(!onScreen(lv,t,p[0],p[1]))continue;applyState(lv,t-1.1);const p2=at(car,zx,EY(car));if(!onScreen(lv,t-1.1,p2[0],p2[1],120))continue;applyState(lv,t+.8);if(!onScreen(lv,t+.8,...at(car,zx,EY(car)),60))continue
    const d=makeDuel(lv,{...o,t,car,zx,d:dd,hits:null});if(o.mv==='toss')d.fb=zx,d.spot=['^'+car,zx,0]
    for(const n of o.who||S.crew){if(['us','in'].includes(n)||busyAt(lv,n,t-1.3,t+.7))continue;const own=A.by[n]||[];const g=canGo(lv,n,d,own);if(!g)continue;if(g.len>2.6)continue;applyState(lv,t-.5);if(roofUsers(lv,t-.5,car,d.fb,n)||o.mv==='shove'&&[30,80].some(q=>S.crew.some(m=>{if(m===n)return false;const w=where(m,t-.4),p=at(car,zx+dd*q,EY(car));return w&&abs(w.x-p[0])<44&&abs(w.y-p[1])<46})))continue
     const cost=g.len+1.1*own.length+.5*rand(ALL.indexOf(n)*7+lv.L*3+t*2)+(abs(zx)>50?.1:0);if(!best||cost<best.cost)best={cost,d,n,g}}}}
  if(best){return addDuel(lv,A,best.d,best.n,best.g)}}
 return null}
function addDuel(lv,A,d,n,g){d.n=n;d.go=g.go;d.back=d.t+(d.rest??.95);d.w=d.mv==='shove'?'lid':d.w??(d.mv==='toss'?(lv.throws||['pumpkin','boot','melon','can','pot'])[floor(rand(d.t*13)*97)%(lv.throws||[1,2,3,4,5]).length]:ARMED[n]);if(d.mv==='toss'&&n==='ar'&&!lv.throws)d.w='football'
 A.list.push(d);(A.by[n]??=[]).push(d);A.by[n].sort((a,b)=>a.t-b.t);return d}
// the script of one ball with its fights worked in
function withDuels(n,lv,ds){const ks=keysOf(n,lv),ev=ks.map(k=>[k[0],0,k]);ds.forEach((d,i)=>{ev.push([d.go,1,[d.go,d.spot,0,2,d.d,{fight:d,v:VF}]]);const k=ks.filter(k=>k[0]<=d.t+.7).at(-1),nx=ks.find(k=>k[0]>d.t+.7),nd=ds[i+1];if(!(nx&&nx[0]<d.back+.7)&&!(nd&&nd.go<d.back+1.0)){const{jump,cut,dt,...op}=k[5]||{};ev.push([d.back,2,[d.back,k[1],k[2],k[3],k[4],{...op,wp:d.mv==='toss'?0:d.w,v:VF*.8}]])}});return ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e[2])}
// ===================== The four that hunt the train. All invented for this film =====================
const GL=(x,y,r,col='#fff6a0',look=[0,0],cl=0)=>{dot(x,y,r,'#1a0a10',K,6);if(cl<.95){dot(x,y,r*.82,radial(x,y,r,'#ffffff',col,lit(col,-.45)),null,0,r*.82*(1-cl));dot(x+look[0]*r*.4,y+look[1]*r*.4,r*.3,'#1a0a10',null,0,r*.3*(1-cl))}lite(x,y,r*2.4,col,.5*(1-cl))}
const roar=(x,y,k,a=0,n=4)=>{if(k<=0)return;for(let i=0;i<n;i++){const q=(T*1.9+i/n)%1;push(x,y,a);alpha(k*(1-q));c.beginPath();c.arc(0,0,40+260*q,-.7,.7);paint(null,'#fff6d0',12*(1-q)+2);pop()}}
// ---------- LEVEL 4 · STUMPKIN: a dead stump that gallops on its roots ----------
// (0,0) = the ground under it, facing right. o: ph gallop, jaw 0..1, a:[[x,y],[x,y]] hands, hurt, sticky, up jump, flip
function stumpkin(x,y,o={}){const s=o.s??1,ph=o.ph??T*2.1,B=['#c08250','#8e5630','#5a331c'],D=['#8e5e3a','#643c22','#3e2414'],bob=o.still?0:-22*abs(sin(ph*PI)),jaw=o.jaw??.3;push(x,y+(o.up??0),o.rot??0,s)
 if(!o.up||o.up>-8)dot(0,6,190,'#1a0f1455',null,0,20)
 // root legs, far then near
 const legs=(set,col)=>set.forEach(([hx,of])=>{const a=(ph+of)*TAU,u=hx+72*cos(a)*(o.still?.15:1),v=-max(0,sin(a))*54*(o.still?0:1);limb(hx*.62,-96+bob,u,v-6,74,78,[hx>0?1:-1,-.7],[27,21,13],col,{leg:1,ink:5.5});for(const d of [-1,0,1])curve([u-4,v-8,u+d*14+8,v+1,u+d*26+14,v-2],K,13,.5),curve([u-4,v-8,u+d*14+8,v+1,u+d*26+14,v-2],col[1],7,.5)})
 legs([[-74,.5],[70,.02]],D)
 const A=o.a||[[110,-78+16*sin(T*3)],[208,-250+20*sin(T*2.6+1)]];limb(70,-206+bob,A[1][0],A[1][1],112,106,[.2,1],[19,15,11],D,{});twig(A[1][0],A[1][1],.2,D)
 // trunk
 const Y=bob;blob([-118,-60+Y,-104,-140+Y,-112,-236+Y,-88,-300+Y,86,-306+Y,112,-240+Y,102,-140+Y,120,-58+Y,60,-34+Y,-58,-34+Y],hor(-118,238,...B.slice().reverse().map((v,i)=>[B[1],B[0],B[2]][i])),K,8,.45)
 for(const [a,b,l,h] of [[-78,-250,70,1],[-88,-120,46,-1],[58,-270,50,1],[84,-110,40,-1],[-40,-70,30,1],[20,-280,34,-1]])curve([a,b+Y,a+7*h,b+l*.5+Y,a-3*h,b+l+Y],B[2],6)
 // the cut top: rings and splinters
 poly([-90,-296+Y,-102,-352+Y,-66,-318+Y,-52,-376+Y,-22,-322+Y,10,-392+Y,34,-324+Y,66,-366+Y,74,-316+Y,100,-338+Y,88,-298+Y],vert(-390+Y,96,'#ffe0a4','#c08250'),K,7);dot(-2,-302+Y,92,'#f0c88c',K,7,24);dot(-2,-302+Y,62,null,'#b87c46',5,15);dot(-2,-302+Y,32,null,'#b87c46',5,8);dot(-2,-302+Y,8,'#b87c46',null,0,4)
 // little house on a branch, somebody still lives there
 curve([-86,-250+Y,-150,-280+Y,-176,-300+Y],K,20);curve([-86,-250+Y,-150,-280+Y,-176,-300+Y],B[1],12);push(-170,-292+Y,.14*sin(T*3));line(0,0,0,18,K,4);poly([-26,38,0,14,26,38],RD,K,4.4);box(-20,36,40,38,'#7ab0c8',K,4.4);dot(0,54,11,'#1a0a10',K,3);if(sin(T*2.3)>-.2){dot(-3,53,3.4,'#fff6a0');dot(5,53,3.4,'#fff6a0')}pop()
 // toadstools
 for(const [a,b,r,q] of [[-104,-190,22,-.5],[-98,-158,15,-.4],[104,-206,19,.5]]){push(a,b+Y,q);c.beginPath();c.arc(0,0,r,PI,TAU);c.closePath();paint(vert(-r,r,'#c06ad8','#7a3a9a'),K,4.4);dot(-r*.4,-r*.45,r*.2,'#f4d8ff');dot(r*.3,-r*.55,r*.15,'#f4d8ff');pop()}
 // face
 const lk=o.look||[.7,.1],cl=o.hurt?.55:(T%4.1<.12?1:0);for(const [ex,r,q] of [[2,31,-.2],[70,26,.16]]){push(ex,-226+Y,q);GL(0,0,r,'#ffd24a',lk,cl);pop();curve([ex-r*1.2,-262+Y+(o.hurt?-10:ex?4:0),ex+r*.2,-(o.hurt?272:250)+Y,ex+r*1.2,-(o.hurt?256:262)+Y],K,15);curve([ex-r*1.2,-262+Y+(o.hurt?-10:ex?4:0),ex+r*.2,-(o.hurt?272:250)+Y,ex+r*1.2,-(o.hurt?256:262)+Y],B[2],8)}
 poly([30,-206+Y,48,-204+Y,60,-178+Y,40,-172+Y],B[0],K,5)
 const m=22+62*jaw;blob([-34,-158+Y,40,-166+Y,108,-152+Y,100,-140+m+Y,38,-124+m+Y,-22,-138+m+Y],'#2a0c14',K,7,.45);blob([2,-134+m+Y,44,-150+m*.8+Y,82,-136+m+Y,44,-128+m+Y],'#d8586a',null);for(let i=0;i<6;i++){const u=-26+i*23;poly([u,-159-3*sin(i)+Y,u+20,-160+Y,u+9,-138+jaw*8+Y],'#ffe6b0',K,3.4);if(i<5)poly([u+10,-134+m+Y,u+28,-134+m+Y,u+18,-152+m-jaw*6+Y],'#ffe6b0',K,3.4)}
 if(o.sticky>0){for(let i=0;i<6;i++){const u=-80+i*32,l=(40+50*rand(i))*o.sticky;box(u,-300+Y,17,l,'#c8641e',K,3.4,8);dot(u+8,-300+l+Y,11,'#e88a2e',K,3)}}
 limb(-70,-168+bob,A[0][0],A[0][1],146,138,[-.1,1],[23,18,13],B,{});twig(A[0][0],A[0][1],-.1,B);pop()}
function twig(x,y,a,B){push(x,y,a);for(const [u,v,w] of [[44,-34,10],[56,-6,10],[46,24,9],[4,-34,8]]){curve([0,0,u*.55,v*.75,u,v],K,w+8);curve([0,0,u*.55,v*.75,u,v],B[1],w)}dot(0,0,15,B[0],K,5);for(const [u,v,q] of [[48,-38,0],[60,-4,1]]){push(u,v,q+.2*sin(T*5));leaf(12,'#c8442e');pop()}pop()}
// ---------- LEVEL 8 · OLD BURROW: a blind mole as big as a barn ----------
// (0,0) = where it breaks the ground, facing right (d=-1 left). up: how many px of it are out. a: claw targets
function burrow(x,y,o={}){const F1C=['#8a6a9a','#5e4470','#38264a'],P=['#ffb0c0','#e87a96','#a84a6a'],up=o.up??300,s=o.s??1,jaw=o.jaw??.2;if(up<=2&&!o.free)return;push(x,y,0,(o.d??1)*s,s);
 if(!o.free){c.save();c.beginPath();c.rect(-900,-1200,1800,1206);c.clip()}push(0,-up+330,o.rot??0)
 // body
 blob([-150,40,-168,-120,-140,-250,-60,-330,40,-322,120,-250,140,-120,150,40,0,90],radial(-20,-160,240,...F1C),K,8,.5);for(let i=0;i<22;i++){const a=rand(i*3)*TAU,z=60+110*rand(i*5);line(z*cos(a)*.8-10,-130+z*sin(a),z*cos(a)*.8-22,-112+z*sin(a),F1C[2]+'aa',5)}blob([-70,70,-86,-60,-20,-120,60,-60,70,70],F1C[0]+'88',null)
 const A=o.a||[[190,-60+14*sin(T*4)],[-120,-30+14*sin(T*4+2)]];
 const paw=(px,py,r)=>{push(px,py,r);blob([-30,-26,18,-36,44,-14,44,18,16,36,-28,24],P[1],K,6);for(let i=0;i<5;i++){const q=(i-2)*.32;push(30,0,q);poly([4,-10,58,-3,4,10],'#fff0d0',K,4.4);pop()}pop()}
 limb(-96,-170,A[1][0],A[1][1],96,92,[-1,.6],[36,31,24],F1C,{});paw(A[1][0],A[1][1],o.pr?.[1]??2.4)
 // cracked miner's helmet
 poly([-78,-296,-60,-356,20,-374,74,-340,88,-286],vert(-374,90,'#ffd24a','#d8901e'),K,7);line(-90,-292,102,-282,K,20);line(-90,-292,102,-282,'#ffd24a',11);pathL([-20,-362,-8,-330,-26,-306],K,4);dot(48,-344,24,'#8b97a8',K,6);dot(50,-344,17,o.lamp===0?'#4a4a58':'#dffaff',K,3);if(o.lamp!==0){lite(50,-344,90,'#aef4ff',.8);adding(()=>{c.globalAlpha=.25;poly([60,-356,560,-520,560,-180,60,-332],hor(60,500,'#cffaff','#cffaff00'))})}
 // tiny eyes behind round glasses, one glass gone
 GL(18,-252,13,'#ff8a8a',[.4,.2],o.hurt?.7:0);dot(18,-252,25,'#cfe8ff44',K,6);dot(76,-256,22,null,K,6);line(43,-254,55,-255,K,5);line(-7,-254,-70,-262,K,5);GL(76,-256,11,'#ff8a8a',[.4,.2],o.hurt?.7:0)
 // muzzle, mouth, star nose
 blob([0,-226,60,-238,150,-222,168,-196,140,-168,50,-160,-6,-178],radial(70,-200,90,...P),K,7,.5);const m=16+70*jaw;blob([20,-170,80,-168,140,-176,136,-170+m,84,-150+m,30,-156+m],'#3a0c1c',K,6,.45);for(const u of [62,86])box(u,-172,22,30,'#fff0d0',K,4.4,4);poly([50,-152+m,66,-152+m,58,-172+m],'#fff0d0',K,3.4);poly([104,-156+m,120,-158+m,112,-176+m],'#fff0d0',K,3.4)
 for(let i=0;i<14;i++){const a=i*TAU/14+.1*sin(T*6+i),l=40+9*sin(T*9+i*2);for(const [w,q] of [[17,K],[9,i%2?'#ff9ab4':'#ff6a8e']])line(168+12*cos(a),-204+12*sin(a),168+l*cos(a),-204+l*sin(a),q,w)}dot(168,-204,19,'#ff8aa6',K,5);dot(161,-206,4,K);dot(175,-206,4,K);for(const q of [-1,1])for(let i=0;i<3;i++)curve([110,-190+q*4,70,-196+q*22+i*q*10,30,-190+q*40+i*q*16],K,2.6)
 limb(88,-160,A[0][0],A[0][1],100,96,[.9,.8],[38,33,26],F1C,{});paw(A[0][0],A[0][1],o.pr?.[0]??.5);if(o.free)curve([-130,40,-190,80,-240,40],K,26),curve([-130,40,-190,80,-240,40],P[1],16);pop()
 if(!o.free){c.restore();for(let i=0;i<9;i++){const u=-190+i*47;blob([u-34,12,u-24,-24-16*rand(i),u+14,-30-14*rand(i*3),u+38,10],lit(P0E(),i%2?.12:-.12),K,5)}for(let i=0;i<6;i++){const q=(T*1.7+i/6)%1;dot(-160+i*64,-20-130*q*(.5+rand(i))+190*q*q,9*(1-q*.4),lit(P0E(),.1),K,3)}}pop()}
const P0E=()=>VAL[pal].e[0]
// the ridge it pushes up while it swims under the grass
const mound=(x,y,k=1,d=1)=>{if(k<=0)return;push(x,y,0,1,k);poly([-230*d,8,-170*d,-14,-110*d,-20,-60*d,-46,0,-74,56*d,-52,96*d,-10,110*d,8],vert(-74,84,lit(P0E(),.18),lit(P0E(),-.3)),K,6);for(let i=0;i<8;i++)dot((-190+i*36)*d,-6-8*rand(i),9,lit(P0E(),.3*(rand(i)-.5)),K,2.6);pop();for(let i=0;i<6;i++){const q=(T*2.2+i/6)%1;dot(x+(20-90*q)*d+30*(rand(i)-.5),y-60-90*q*rand(i)+170*q*q,8*(1-q*.5),lit(P0E(),.12),K,2.6)}}
// ---------- LEVEL 12 · DUSTWING: a moth that wants every lamp ----------
// (0,0) = middle of its body. f: wings -1..1, a: six feet targets or null, wet 0..1
function dustwing(x,y,o={}){const s=o.s??1,f=o.f??sin(T*11),wet=o.wet||0;push(x,y,o.rot??0,s)
 const wing=(d,low)=>{push(d*30,low?16:-30,d*(low?.34:-.12)*(1)+d*f*.16);c.scale(d*(1-.34*abs(f)*(low?.7:1)),1+.1*f);const g=low?radial(120,70,190,'#e8c898','#a8785a','#5a3a4a'):radial(150,-60,250,'#f4dcb0','#b88a6a','#4e3450');
  if(low)blob([0,-10,90,-24,190,20,214,110,150,190,84,170,30,90],g,K,8,.55);else blob([0,0,60,-120,190,-216,316,-196,322,-96,270,-10,150,40,30,34],g,K,8,.5)
  // eyes painted on the wings
  const [ex,ey,r]=low?[132,92,40]:[214,-104,56];dot(ex,ey,r,'#3a2038',K,5);dot(ex,ey,r*.74,'#ffb03a',K,3);dot(ex,ey,r*.46,'#1a0a14');dot(ex-r*.2,ey-r*.24,r*.16,'#ffffff');
  if(low){for(let i=0;i<4;i++)dot(80+i*32,150+14*sin(i*2)-i*12,9,'#f4dcb0',null,0,9)}else{for(let i=0;i<6;i++)dot(286-i*12,-170+i*32,10,'#3a2038');curve([40,-30,120,-110,200,-176],'#4e345088',7);curve([50,0,140,-30,260,-50],'#4e345088',7)}
  if(wet)for(let i=0;i<5;i++){const q=(T*1.5+i/5)%1;dot(60+i*46,(low?120:20)+90*q,9*(1-q*.4),'#8fdcff',K,2.4,13*(1-q*.4))}pop()}
 for(const d of [-1,1]){wing(d,1)}for(const d of [-1,1])wing(d,0)
 for(let i=0;i<6;i++){const d=i%2?1:-1,h=floor(i/2),q=o.a?.[i]||[d*(46+22*h)+6*sin(T*5+i),92+20*h+8*sin(T*6+i*2)];limb(d*26,10+h*22,q[0],q[1],50,52,[d,-.5],[8,6.5,5],['#7a5a6a','#4e3450','#2e1c34'],{ink:4});curve([q[0]-6,q[1]-2,q[0],q[1]+10,q[0]+10*d,q[1]+6],K,6)}
 blob([-40,30,-34,120,0,176,34,120,40,30],vert(20,160,'#e8c898','#a8785a','#6a4450'),K,7,.5);for(let i=0;i<4;i++)curve([-34+i*3,62+i*26,0,74+i*27,34-i*3,62+i*26],'#6a4450',6)
 const fur=[];for(let i=0;i<26;i++){const a=i*TAU/26,z=(i%2?50:62);fur.push(z*cos(a),-6+z*.86*sin(a))}poly(fur,'#fff0d0',K,6)
 // head
 dot(0,-74,46,radial(0,-74,46,'#f4dcb0','#c89a7a','#7a5060'),K,7,42);for(const d of [-1,1]){for(const [w,q] of [[13,K],[6,'#c89a7a']])curve([d*16,-108,d*52,-160,d*104,-186+6*sin(T*4+d)],q,w);for(let i=1;i<7;i++){const u=i/7,ax=d*mix(16,104,u),ay=mix(-108,-186,u)-26*sin(u*PI*.8);line(ax,ay,ax+d*4,ay-30,K,8);line(ax,ay,ax+d*4,ay-30,'#e8c898',4);line(ax,ay,ax+d*22,ay+18,K,8);line(ax,ay,ax+d*22,ay+18,'#e8c898',4)}
  GL(d*24,-80,24,o.sleepy?'#a8b8d8':'#7affd8',o.look||[0,.2],o.hurt?.5:0)}
 poly([-12,-48,12,-48,7,-30,-7,-30],'#3a1424',K,4);for(const d of [-1,1])poly([d*12,-46,d*4,-46,d*7,-30],'#fff0d0',K,3);curve([0,-34,6*sin(T*3),-12,12,6,2,8,6,-4],'#c84a6a',7);pop()}
// sleepy dust that rains from its wings
const powder=(x,y,k=1,w=300)=>{if(k<=0)return;for(let i=0;i<34;i++){const q=(T*.6+rand(i*3))%1,u=x+(rand(i*7)-.5)*w-SPD*.12*q+20*sin(T*3+i),v=y+330*q;push(u,v);alpha(k*(1-q)*.95);dot(0,0,4+5*rand(i),i%3?'#ffe6a0':'#e8c0ff',null);pop();if(i%6===0)lite(u,v,22,'#ffe6a0',k*(1-q)*.7)}}
// ---------- LEVEL MAX · THE MIDNIGHT LIMITED: a dead express that runs on legs ----------
// (0,0) = the rail under its face, facing right. jaw 0..1, n carriages, ph steps, a: hook hands, red: it must stop
function midnight(x,y,o={}){const s=o.s??1,ph=o.ph??T*1.7,G=['#5a6478','#343c50','#1a1e2e'],GR='#7affb0',jaw=o.jaw??.25,n=o.n??3,hurt=o.hurt||0;push(x,y,o.rot??0,(o.d??1)*s,s)
 const leg=(hx,hy,of,col,k=1)=>{const a=(ph+of)*TAU,u=hx+(o.still?4*sin(of*9):46*cos(a)),v=-(o.still?0:max(0,sin(a))*32);limb(hx,hy,u,v-6,(-hy+20)*.54,(-hy+20)*.54,[1,-.3],[15*k,12*k,8*k],col,{leg:1,ink:5});blob([u-14,v-14,u+16,v-12,u+32,v+2,u-14,v+3],col[1],K,5)}
 // carriages: ribs with lit windows
 for(let i=n;i>=1;i--){const X=-210-(i-1)*286-14*sin(ph*2-i),Y=-12*abs(sin((ph-i*.22)*PI));for(let j=0;j<3;j++)leg(X+88-j*88,-70+Y,i*.21+j*.33+.5,[G[1],G[2],'#0e101a'],.8);line(X+128,-110+Y,X+168,-110,K,26);line(X+128,-110+Y,X+168,-110,G[1],14)
  c.beginPath();c.roundRect(X-134,-300+Y,268,226,[70,70,20,20]);paint(vert(-300+Y,226,'#4a5068','#2a3044','#141826'),K,8);for(let j=0;j<3;j++){const u=X-86+j*86;c.beginPath();c.roundRect(u-31,-250+Y,62,92,[30,30,8,8]);paint(vert(-250+Y,92,'#dfffe8',GR,'#2a8a5a'),K,6);lite(u,-204+Y,80,GR,.4);if((i+j)%2){push(u,-160+Y);c.save();c.beginPath();c.roundRect(-28,-86,56,84,20);c.clip();zom(0,i+j,.1,'stand',{d:j%2?1:-1,s:1.1});c.restore();pop()}else{line(u,-248+Y,u,-160+Y,K,5);line(u-30,-204+Y,u+30,-204+Y,K,5)}}
  for(let j=0;j<5;j++){const u=X-112+j*56;curve([u,-296+Y,u+14,-324+Y,u+4,-346+Y],K,15);curve([u,-296+Y,u+14,-324+Y,u+4,-346+Y],'#e8e0c8',8)}curve([X-120,-120+Y,X,-104+Y,X+120,-120+Y],'#b8742a',9);for(let j=0;j<3;j++)leg(X+110-j*88,-70+Y,i*.21+j*.33,G)}
 const b=-14*abs(sin(ph*PI));for(let i=0;i<9;i++){const q=(T*1.1+i/9)%1;const X=60-280*q,Y=-470-130*q;push(X,Y);alpha(.8*(1-q));dot(0,0,34+80*q,i%2?'#4a7a6a':'#2a4a4a');pop();if(i%3===0)lite(X,Y,70,GR,.4*(1-q))}
 for(let j=0;j<3;j++)leg(100-j*96,-86+b,j*.33+.5,[G[1],G[2],'#0e101a']);
 const A=o.a||[[60+20*sin(T*1.7),-560+26*sin(T*2)],[330,-380+22*sin(T*2.4+1)]],hook=(px,py,r)=>{push(px,py,r);dot(0,0,19,'#b8742a',K,6);c.beginPath();c.arc(30,10,27,-2.5,1.5);paint(null,K,20);c.beginPath();c.arc(30,10,27,-2.5,1.5);paint(null,'#c8ccd8',10);pop()};limb(40,-300+b,A[1][0],A[1][1],150,140,[.1,1],[22,18,14],[G[1],G[2],'#0e101a'],{});hook(A[1][0],A[1][1],.2)
 // engine body
 c.beginPath();c.moveTo(-170,-90+b);c.lineTo(-170,-380+b);c.lineTo(-40,-396+b);c.lineTo(-30,-344+b);c.lineTo(120,-344+b);c.bezierCurveTo(200,-340+b,236,-290+b,236,-216+b);c.bezierCurveTo(236,-150+b,200,-96+b,140,-90+b);c.closePath();paint(vert(-390+b,300,'#6a7690','#3a4258','#161a28'),K,9)
 box(-150,-356+b,92,86,vert(-356+b,86,'#dfffe8',GR,'#2a8a5a'),K,7,14);line(-104,-356+b,-104,-270+b,K,6);line(-150,-314+b,-58,-314+b,K,6);poly([-192,-376+b,-170,-416+b,-30,-424+b,-16,-388+b],G[1],K,7)
 poly([60,-340+b,50,-424+b,34,-456+b,126,-456+b,110,-424+b,102,-340+b],hor(34,92,'#6a7690','#2a3044'),K,8);for(let i=0;i<5;i++)poly([36+i*19,-452+b,45+i*19,-486-10*rand(i)+b,54+i*19,-452+b],'#e8e0c8',K,4);for(const u of [-8,136])curve([u,-342+b,u,-206+b,u-6,-92+b],'#b8742a',11);for(let i=0;i<7;i++)dot(10+i*20,-108+b,5,'#c8924a',K,2)
 // crown of a broken bell
 // face plate
 dot(150,-222+b,104,radial(150,-222+b,110,'#8a96b0','#4a546c','#1e2436'),K,9,116);const rd=o.red;GL(112,-262+b,35,rd?'#ff5a4a':GR,o.look||[.3,.2],hurt?.4:0);GL(196,-258+b,29,rd?'#ff5a4a':GR,o.look||[.3,.2],hurt?.4:0);for(const [ex,q] of [[112,.26],[196,-.22]]){push(ex,-302+b+(hurt?-12:0),hurt?-q:q);box(-44,-9,88,20,G[2],K,5,8);pop()}
 dot(154,-214+b,15,'#1a0a10',K,4,11);poly([146,-226+b,154,-240+b,164,-226+b],'#8a96b0',K,4)
 const m=20+88*jaw;blob([66,-184+b,150,-196+b,232,-180+b,236,-160+m+b,150,-128+m+b,70,-156+m+b],'#0c1a14',K,8,.4);lite(150,-150+m*.5+b,110,GR,.55*jaw+.1);for(let i=0;i<7;i++){const u=70+i*23;poly([u,-184-6*sin(i*.5)+b,u+21,-186-6*sin(i*.5)+b,u+10,-150+b],'#f0e8cc',K,4)}
 // cow catcher = lower jaw
 push(150,-150+m+b,.05*jaw);poly([-92,0,92,-6,130,74,-60,80],vert(0,80,'#6a7690','#2a3044'),K,8);for(let i=0;i<7;i++){poly([-84+i*25,4,-62+i*25,3,-72+i*25,-32],'#f0e8cc',K,4);line(-80+i*26,6,-52+i*28,74,K,7)}pop()
 for(let j=0;j<3;j++)leg(124-j*96,-86+b,j*.33,G,1.1);limb(-70,-330+b,A[0][0],A[0][1],170,160,[-.2,1],[26,21,16],G,{});hook(A[0][0],A[0][1],-.2);pop()}
// ===================== The story =====================
const LV=[],JOIN={};for(const n of ALL)JOIN[n]=99
const plate=(t,a,b,s,x=960,y=950,col)=>{const k=E(a,a+.25,t)*(1-E(b-.25,b,t));if(k<=0)return;c.font='54px '+F1;const w=c.measureText(s).width+120;push(x,y+60*(1-k));alpha(k);plaque(-w/2,-50,w,96,col);label(s,0,2,54,'#fff',K,10,'center',F1);pop()}
// a place in the wood, seen from the train: X counted from where the level begins
const wx=X=>X+S.lv.X0-DIST
const stand=(X,dy=0)=>()=>[wx(X),gy(wx(X))+dy]
const roll=(t,t0,t1,from)=>from*(1-E(t0,t1,t))+(t>t1-.02?9*sin((t-t1)*22)*exp(-(t-t1)*5):0)*(from<0?-1:1)
const tooth=(t0,x,y,s,col='#ffe08a')=>{const q=T-t0;if(q<0||q>1.1)return;push(x,y-60*q,.06*sin(q*20),(.7+.5*E(0,.15,q)));alpha(1-E(.8,1.1,q));label(s,0,0,56,col,K,12,'center',F1);pop()}
const stars=(x,y,n=4,r=34)=>{for(let i=0;i<n;i++){const a=T*4+i*TAU/n;star(x+r*cos(a),y+r*.36*sin(a),8,0,0)}}
// steam bursts out of the whistle and rolls over everybody
const toot=(t0,x,y)=>{wave(t0,x,y,'#fff6d8',900,1.2);const q=T-t0;if(q>=0&&q<1.5)for(let i=0;i<12;i++){const a=i*TAU/12+.2;puff(x+cos(a)*560*(1-exp(-2.4*q)),y+sin(a)*300*(1-exp(-2.4*q)),60+150*q,i,.7*(1-q/1.5))}}
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'ember',cam:[[0,0,0,1]],hook:[
 [9,17.4,2.2,{cam:q=>[-1590+2.6*sin(q*41),-60+2.2*sin(q*53+1),mix(1.35,1.75,E(.1,2.1,q))]}],
 [9,24.6,1.95,{cam:q=>[-1930,mix(70,130,E(0,.7,q)),mix(1.9,2.2,E(0,1.6,q))]}],
 [1,3,2,{sil:'#ffb04a',cam:q=>[-10,-90,2.4+.06*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,37,2,{sil:'#5af0d8',cam:q=>[-560-20*q,-130,1.02+.03*q],title:'LEVEL 10 ?',ask:[980,590]}],
 [14,5,2.2,{sil:'#ff8a5a',cam:q=>[-800-20*q,-140,.9-.02*q],title:'LEVEL 14 ?',ask:[980,590]}],
 [15,14,1.95,{sil:'#201018',cam:q=>[60,-170,.9],title:'LEVEL MAX ?',eyes:(q,op)=>{hookEye(700-8*q,430,118+8*q,op*.9,['#ffffff','#a8ffc8','#2a9a6a'],.22,[.16,.12]);hookEye(1210+8*q,430,96+8*q,op*.9,['#ffffff','#a8ffc8','#2a9a6a'],-.2,[-.1,.12])}}]],
 sfx:[[.05,'creak'],[.3,'alarmx'],[.8,'grind'],[1.6,'creak'],[2.2,'whoosh'],[2.6,'n_heart'],[3.2,'chop2'],[4.15,'thud'],[4.4,'drumfist'],[6.15,'thud'],[6.4,'drumfist'],[8.15,'thud'],[8.4,'drumfist'],[10.35,'eerie'],[10.5,'whistle'],[11.3,'drumfist']]})
// ---------- 1 ----------
const potAt=(x,o={})=>{const y=(gy(x-60)+gy(x+60))/2;push(x,y,atan2(gy(x+60)-gy(x-60),120));pot();ball('in',-96,-52,27,o.d??-1,{mood:o.m??0});ball('us',-52,-52,27,o.d??-1,{mood:o.m??0,gear:'cap'});if(o.wave){const a=arm('us',0,-52,-79,1.42,[-52-34,-79-34],[-.3,1]);hand(a[2],a[3],a.a,1.42)}pop()}
LV.push({num:'1',title:'ONE SMALL CART',L:1,dur:38,pal:'ember',scene:'mill',noflip:1,news:['ca'],v:[[-4,250],[5,250],[6.5,380],[15,360],[19.5,70],[25,0],[60,0]],sheer:t=>-.13*E(13.6,19,t),pump:t=>(1-E(7.3,7.6,t)*(1-E(8.7,9,t)))*(1-E(10.6,10.9,t)*(1-E(13.5,13.9,t)))*(1-E(15.2,15.5,t)*(1-E(16.5,16.8,t)))*(t<5.4?.7:t<15?1.1:t<24?.8:.12),
 fix:[['shed',-260,1.1,0],['crane',700,1,0],['sign',1130,1],['mill',1700,1.1]],
 cam:[[0,40,-120,1.9],[4.4,-30,-90,2.5],[7.4,-150,-90,2.0],[12,-60,-90,2.4],[16,-120,-110,1.7],[21,-40,-90,2.4],[26,60,-100,2.0],[29.6,130,-120,1.55],[38,150,-120,1.7]],
 crew:{ca:[[-3,'pump',0,3],[5.2,'pump',0,1],[9.4,'pump',0,2],[19,'pump',0,1],[27,['loco',-46],0,1,1],[30.8,['loco',-46],'cheer',3,1]]},
 throws:['cone','can'],fight:[[8.4,'toss','loco',-46,-1,'ca',{ey:-47,to:-250,k:0}],[12.6,'bonk','loco',-100,-1,'ca',{ey:-52,two:1.05,k:1,lane:48,lead:2.6}],[16.2,'toss','loco',-46,-1,'ca',{ey:-47,to:-240,k:0}]],
 horde:[{from:3.4,to:12,gap:1.5,mix:[0,1,0,4],orb:1,v:190,far:700},{from:14.6,to:27,gap:.52,mix:[0,1,2,4,0,3],lane:0,orb:.12,hold:30,v:230,far:760,stop:31.2,spr:.5}],
 lines:[[2.9,'ca','Last one out. Lights off!',1.9],[6,'ca','Oh no. They work here too.',2],[10.6,'ca','This cart seats ONE!',1.8],[17,'ca','Not a hill. Not NOW!',1.8],[21.6,'ca','My arms are noodles.',1.8],[26.4,'ca','Is that... a TEAPOT?',2],[32.6,'us','Need a push, buddy?',1.9],[35.2,'ca','Yes, please!',1.6]],
 warn:[[18.8,'TOO SLOW!',0,300]],spots:{us:t=>t>26?[potX1(t)-52,gy(potX1(t)-52)-52-27,34]:null},
 shake:[[5.6,4],[31,14]],look:(n,t)=>t<5?{}:{},whi:0,
 mid(t){const x=potX1(t);if(t>26){potAt(x,{m:t<31?2:3,wave:t>31.6});if(t>30.9&&t<33)jet(x+90,gy(x+90)-212,-1.4,1-E(32,33,t),200)}toot(31,x+90,-230);tooth(31,x-10,-330,'TOOOT!')},
 sfx:[[.5,'winch'],[2,'winch'],[5.4,'n_heart'],[5.6,'screech'],[9.8,'thud'],[14,'winch'],[18.6,'creak'],[21,'creak'],[25,'pfft'],[27.4,'whistle'],[29,'steam'],[31,'horn'],[31.1,'sonic']]})
const potX1=t=>mix(1250,250,E(26,30.4,t))
// ---------- 2 ----------
LV.push({num:'2',title:'THE TEAPOT ENGINE',L:2,dur:41,pal:'maple',scene:'wood',noflip:1,news:['us','in'],v:[[-4,120],[1,140],[6,430],[29,430],[31.4,300],[41,320]],whi:t=>E(15,15.2,t)*(1-E(16.6,17.6,t))+E(27.6,27.8,t)*(1-E(28.6,29.2,t)),
 cam:[[0,-60,-150,1.5],[4,-90,-110,2.1],[7.4,120,-130,1.6],[12,40,-130,1.9],[15,40,-170,1.25],[18.6,-10,-130,1.5],[27,-40,-140,1.35],[30.4,-200,-110,2.0],[35,-190,-105,2.3],[41,-120,-120,1.7]],
 crew:{us:[[-3,'drive'],[14.4,'drive',0,2],[18.4,'drive',0,3],[33.6,'drive',0,0]],ca:[[-3,['loco',-100],'cheer',3,1],[4.6,['^loco',-74,0],'wave',3,1],[9,['^loco',-74,0],'point',1,1],[17,['^loco',-74,0],'cheer',3,1],[21,['^loco',-74,0],0,0,-1],[30.8,['loco',-100],'point',1,-1]],
  in:[[-3,['cart2',-20],'log',0,1],[6.6,['cart2',40],'log',0,1],[8.4,['cart2',-36],'log',3,-1],[13,['cart2',20],'log',0,1],[17.4,['cart2',0],'cheer',3,1],[21,['cart2',-30],'log',0,1],[24,['cart2',36],'log',0,1],[27,['cart2',-10],0,1,-1],[30.4,['cart2',-10],0,4,-1,{tilt:-.25,gear:0}]]},
 throws:['can','boot'],fight:[[11.2,'bonk','cart2',-96,-1,'in',{ey:-47,k:1,close:2.3,lead:2.4,tail:1.3}],[22.9,'bonk','cart2',-96,-1,'in',{ey:-47,k:2,close:2.2,lead:2.3,tail:1.3}]],
 horde:[{from:-3,to:13.6,gap:.9,mix:[0,1,0,4],on:['cart2'],lane:0,orb:.6,hold:5,v:240,far:760,stop:15.3,spr:.8,max:3},{from:6,to:13,gap:1.5,way:'ahead',mix:[0,1,2],far:1300},{from:19,to:27,gap:.8,mix:[3,0,1,3],on:['cart2'],lane:0,orb:.35,hold:9,v:300,far:760,stop:27.8,spr:.4,max:4}],
 qr:[17.6,28.4],show:[[15.6,'STEAM WHISTLE','one toot moves everybody',[60,-240,90,80]]],warn:[[28.8,'LOG!',0,300]],
 lines:[[2.8,'us','Hold on to your hat!',1.7],[6.2,'in','More wood? More wood!',1.7],[9.8,'ca','They are ON the track!',1.7],[13,'us','Then I will say hello.',1.6],[20.6,'in','What a kind little pot.',1.8],[24.4,'ca','Nothing can stop us now.',1.9],[32.6,'in','I see three Canadas.',1.9],[36.4,'us','Doctor? DOCTOR!',2]],
 shake:[[6.2,4],[8,8],[10,8],[12,8],[15.2,14],[30.3,14]],
 mid(t){toot(15.1,90,-230);tooth(15.1,330,-300,'TOOOOT!');toot(27.7,90,-230);
  // the lumberjack's last log flies after them
  if(t>28.6&&t<31.6){const k=(t-28.6)/1.7,e=at('cart2',-10,-104);if(k<1){push(mix(-900,e[0],k),mix(-60,e[1],k)-330*sin(k*PI),t*9);box(-50,-13,100,26,WD,K,5,8);dot(50,0,9,'#e8bf84',K,3.6,13);pop()}else{const q=t-30.3;push(e[0]-260*q,e[1]-200*q+700*q*q,q*11);box(-50,-13,100,26,WD,K,5,8);dot(50,0,9,'#e8bf84',K,3.6,13);pop()}}
  sparks(30.3,...at('cart2',-10,-104),12,'#ffe07a',{v:300});if(t>30.4){const p=S.spot('in');if(p)stars(p.x,p.y-66)}},
 sfx:[[.6,'steam'],[3,'engine'],[8,'n_hit'],[10,'n_hit'],[12,'n_hit'],[15,'horn'],[15.2,'sonic'],[27.6,'horn'],[27.8,'sonic'],[28.8,'whoosh'],[30.3,'thud'],[31,'bell'],[36,'bell']]})
// ---------- 3 ----------
LV.push({num:'3',title:'IS THERE A DOCTOR?',L:3,dur:42,pal:'day',scene:'line',noflip:1,news:['de','jp'],join:{de:5,jp:5.3},v:[[-4,300],[2,300],[7,210],[13,230],[17,420],[42,430]],
 cam:[[0,-120,-130,1.6],[3.6,-420,-140,1.3],[8.6,-460,-130,1.45],[12.4,-380,-115,2.2],[17,-420,-120,1.8],[20.6,-560,-140,1.35],[26,-520,-120,1.9],[31,-600,-130,1.5],[35.6,-300,-120,1.7],[42,-260,-120,1.9]],
 pst:t=>({hosp:{dx:roll(t,1,8.6,-1150),loose:t<8.6}}),
 crew:{us:[[-3,'drive']],in:[[-3,['cart2',0],0,4,1,{tilt:-.2}],[9.6,['hosp',58,16],0,4,-1],[13.4,['hosp',58,16],0,3,-1,{gear:'bandage'}],[36.4,['hosp',10],'cheer',3,-1,{gear:'bandage'}]],
  ca:[[-3,['cart2',-44],'point',1,-1],[8.8,['cart2',-40],'cheer',3,-1],[18,['^hosp',-20],'point',1,-1],[22.6,['^hosp',40],'cheer',3,-1],[33,['hosp',-40],'tea',3,1]],
  de:[[-3,['hosp',-70],'wave',3,1],[9,['hosp',-14],'point',2,1],[12.6,'bed',0,2],[19.4,'bed',0,1],[23.4,'bed',0,3]],
  jp:[[-3,['hosp',20],'scared',1,-1],[8.8,'cabin'],[17.6,['hosp',-60],'bucket',2,-1],[20.6,['^hosp',-92],'bucket',2,-1],[31.4,['hosp',-60],'tea',3,1]]},
 horde:[{from:-4,to:8,gap:.7,mix:[0,1,2],on:['hosp'],lane:48,orb:.55,hold:4,v:260,far:620},{from:10,to:22,gap:.42,mix:[0,1,2,0,4,3],on:['hosp'],lane:0,orb:.1,hold:14,v:300,far:900,stop:22.2,stopHow:'slip',spr:2.4},{from:21,to:33,gap:.5,mix:[0,1,2,3],lane:0,on:['hosp'],orb:1,how:'slip',v:300,far:900}],
 fight:[[15.8,'bonk','hosp',-22,1,'ca',{k:1,two:1,close:2.1,lead:2.4,rest:1.7}]],noduel:1,
 show:[[9.6,'HOSPITAL CAR','bandages and tea',[-540,-216,270,220]]],warn:[[18.2,'THEY WANT IN!',0,320]],
 lines:[[3.4,'de','Wait for us, please!',1.7],[6.2,'jp','They want free medicine!',1.7],[10.8,'de','Which head hurts?',1.6],[14.6,'in','All three.',1.5],[17.2,'ca','No visitors today!',1.6],[20.8,'jp','Floor is wet. Be careful.',1.9],[27.4,'ca','They did say it was wet.',1.8],[32.4,'de','Healthy patient, clean rails.',1.9],[37,'in','I am hungry. Very hungry.',1.9]],
 shake:[[8.6,12],[39.4,8],[40.6,12]],
 mid(t){const p=at('hosp',-118,-30);if(t>21&&t<33){ // soap water runs out over the rails
   for(let i=0;i<10;i++){const q=(t*2.2+i/10)%1;const w=S.spot('jp')||{x:p[0],y:p[1]-170};dot(mix(w.x-40,p[0]-60-SPD*.3*q,q),mix(w.y-20,gy(p[0]-60),q*q),8,'#bff0ff',K,2.4)}
   for(let i=0;i<26;i++){const X=-((DIST*1+i*61)%1500),x=p[0]-20+X;if(x<cam.x-1200)continue;dot(x,gy(x)+8-4*rand(i),13+15*rand(i*3),['#ffffffdd','#cdf4ffdd','#ffe0f4dd'][i%3],'#6aa8c8',2,(9+8*rand(i)))}
   for(let i=0;i<8;i++){const q=(t*.5+i/8)%1;const x=p[0]-120-SPD*.5*q-60*rand(i);dot(x,gy(x)-30-190*q,12+10*rand(i*3),'#ffffff44','#ffffffcc',2.6)}}},
 sfx:[[1,'n_door'],[3,'bell'],[8.6,'crash'],[13,'harp'],[18.4,'screech'],[21.2,'splash'],[22.4,'n_door'],[23.4,'pfft'],[25,'pfft'],[27,'pfft'],[37,'drip'],[39.4,'thud'],[40.6,'boom']]})
// ---------- 4 · STUMPKIN ----------
const stumpX=t=>{const tail=at('kitch',-120,0)[0];return t<11?mix(tail-900,tail-190,E(2,10.4,t)):t<34?tail-190+(t>19&&t<25?-120*sin((t-19)/6*PI):0):tail-184-34*E(34,36.6,t)}
const stumpHold=t=>E(10.6,11.2,t)*(1-E(16.6,17.2,t))+E(24.8,25.4,t)*(1-E(36.5,36.6,t))
LV.push({num:'4',title:'STUMPKIN',L:4,dur:50,pal:'rust',scene:'wood',news:['it','fr'],join:{it:4,fr:4.3},xfire:[15.45,18.05,19.65,21.05,22.45,23.65].map(t=>[t,'f0']),boss:{name:'STUMPKIN',hp:[[3.4,1],[16,1],[24,.94],[30.6,.86],[33.6,.5],[36.6,.18],[38.2,0]]},
 v:[[-4,420],[9.6,360],[11.4,210],[17,330],[24.6,400],[26,170],[30,120],[36.5,110],[38.4,470],[50,430]],
 cam:[[0,-260,-130,1.3],[3,-1100,-190,1.05],[8.8,-820,-190,1.05],[12.4,-760,-150,1.35],[16,-900,-180,1.3],[20,-800,-170,1.15],[25.4,-860,-150,1.45],[30,-860,-140,1.5],[34,-960,-170,1.15],[37.4,-1000,-190,1.0],[40,-700,-160,1.2],[41.6,-480,-130,1.75],[50,-440,-125,1.95]],
 pst:t=>({kitch:{dx:roll(t,1,9.4,-1300)+8*sin(t*17)*stumpHold(t),loose:t<9.4,rot:-.05*stumpHold(t)}}),
 crew:{us:[[-3,'drive'],[11.4,'drive',0,1],[37,'drive',0,3]],in:[[-3,'stoke'],[38,['hosp',-90],'cheer',3,-1],[41,['kitch',-40],'tray',3,1]],ca:[[-3,['cart2',-30],'point',1,-1],[5,['^hosp',30],'wave',3,-1],[11.4,['^hosp',-20],'scared',1,-1],[20,['^kitch',86],'cheer',3,-1],[26,['^kitch',80],'scared',1,-1],[38.4,['kitch',-86],'tea',3,1]],de:[[-3,'bed',0,0],[25.4,['hosp',-80],'scared',1,-1],[38,['hosp',0],'cheer',3,-1]],jp:[[-3,'cabin'],[30,['^kitch',-20],0,2,-1],[37.6,['^kitch',-88],'cheer',3,-1],[41,['kitch',8],'tea',3,1]],
  it:[[-3,['kitch',30],'scared',1,-1],[9.6,'stove'],[25.4,['kitch',-20],'point',2,-1],[28,['kitch',-70],'push',2,-1],[31,['kitch',-70],'cheer',2,-1],[38.6,'stove']],fr:[[-3,['^kitch',0],'wave',1,1],[6,['^kitch',40],'scared',1,-1],[12.4,'f0',0,2],[37.6,'f0',0,3],[44,['^kitch',30],'tea',3,1]]},
 fight:[[36.55,'bonk','kitch',-118,-1,'jp',{prop:1,hy:-158,fb:-58,w:'mallet',hits:[33.8,34.5,35.2,35.9,36.55],close:1.5,cy:40,lead:1.5,tail:.35}],[44,'bonk','kitch',24,-1,['jp','ca'],{k:1,close:2.1,rest:1.1}]],
 horde:[{from:38.6,to:47,gap:.8,mix:[0,1,2,4],on:['kitch'],orb:1,v:330,far:800}],
 show:[[13.6,'PANCAKE FLIPPER','breakfast, very fast',[-840,-270,120,90]]],warn:[[10.9,'IT HAS THE KITCHEN!',0,890],[25.1,'IT WANTS SECONDS!',0,890]],
 lines:[[3.6,'fr','A TREE is chasing us!',1.8],[6.6,'it','Do not let it in my kitchen!',1.9],[12.6,'fr','Hungry? Then EAT!',1.6],[17.4,'fr','Oh no. He likes it.',1.7],[20.8,'ca','That is his ninth pancake.',1.9],[28,'it','Syrup. ALL of the syrup!',2],[33,'jp','Let! Go! Of! The! Train!',2.1],[39.4,'it','Now. Who is hungry?',1.7],[42.4,'in','Nine for me, please.',1.7],[46.2,'us','Folks? The fire is going out.',2]],
 shake:[[9.4,10],[11,14],[13,6],[25.2,16],[27.4,8],[36.6,20],[38,14]],
 back(t){if(t<2||t>39)return;const x=stumpX(t),y=gy(x),h=stumpHold(t),ow=t<36.5?[33.8,34.5,35.2,35.9].reduce((a,k)=>a+(t>k?exp(-7*(t-k))*(1-exp(-60*(t-k))):0),0):0,e=[at('kitch',-118-46*ow,-150-34*ow),at('kitch',-118,-70)],s=.86,off=t>36.6?t-36.6:0,mk=(p,dx,dy)=>[mix(dx,(p[0]-x)/s,h),mix(dy,(p[1]-y)/s,h)];const eat=t>16&&t<25,stick=E(30.4,33,t);
  const o={s,ph:t*mix(2.3,.7,stick),jaw:eat?abs(sin(t*7))*.8:h>.5?.35+.3*sin(t*9):.45+.3*sin(t*3),a:[mk(e[1],120,-80+20*sin(t*5)),mk(e[0],210,-240+24*sin(t*4))],sticky:stick,look:[.9,-.1],hurt:off||ow>.2?1:0,rot:-.05*ow};
  if(!off){// syrup threads between its roots and the rails
   if(stick>0)for(let i=0;i<9;i++){const u=x-120+i*30,l=40+50*rand(i);line(u,gy(u)+4,u+10*sin(t*6+i),gy(u)-l*abs(sin(t*3+i)),'#c8641e',9);line(u,gy(u)+4,u+10*sin(t*6+i),gy(u)-l*abs(sin(t*3+i)),'#ffb04a',3)}stumpkin(x,y,o)}
  else if(off<1.9){stumpkin(x-(SPD*.8+260)*off,min(y,y-420*off+620*off*off),{...o,rot:-off*5.4,still:1,s:s*(1-.12*off),up:0})}
  dust(36.6,x,y,8,1.6,200);dust(38,x-900,y,8,1.6,300)},
 mid(t){// pancakes that go straight into its mouth
  for(const k of [16,18.6,20.2,21.6,23,24.2]){const u=(t-k+.55)/.55;if(u<0||u>1)continue;const a=stAt('f0'),x=stumpX(k)+50,y=gy(x)-130;push(mix(a[0]-40,x,u),mix(a[1]-60,y,u)-120*sin(u*PI),t*13);dot(0,0,24,'#f0b04a',K,4,11);dot(-3,-3,12,'#ffd88a',null,0,5);pop()}
  for(const k of [16,18.6,20.2,21.6,23,24.2])bits(k,stumpX(k)+60,gy(stumpX(k))-130,7,['#f0b04a','#ffd88a'],{v:200,drag:160});tooth(16.1,stumpX(t),-420,'YUM?');tooth(21.7,stumpX(t),-420,'YUM!');
  // the syrup barrel empties over the rails
  if(t>28.2&&t<35){const p=at('kitch',-92,-66),q=E(28.6,29.2,t)*(1-E(33.6,34.4,t));push(p[0],p[1]-14,-1.35*E(28.2,28.8,t));box(-24,-30,48,56,hor(-24,48,'#c87f48','#8a4c28'),K,5,8);box(-26,-20,52,7,'#4a4a5a',K,2);box(-26,10,52,7,'#4a4a5a',K,2);pop();if(q>0)curve([p[0]-34,p[1]-10,p[0]-66,p[1]+16,p[0]-70-SPD*.08,gy(p[0])+6],K,30*q),curve([p[0]-34,p[1]-10,p[0]-66,p[1]+16,p[0]-70-SPD*.08,gy(p[0])+6],'#d87a24',21*q),curve([p[0]-36,p[1]-13,p[0]-60,p[1]+8,p[0]-68-SPD*.08,gy(p[0])],'#ffb85a',6*q);
   const l=(DISTat(t)-DISTat(max(28.8,0)));for(let i=0;i<10;i++){const x=p[0]-80-l*i/10;if(x<cam.x-1300)break;dot(x,gy(x)+7,34+14*rand(i),'#c8641e',K,3,9);dot(x-6,gy(x)+4,16,'#ffb04a',null,0,3)}}
  if(t>33.6&&t<36.6&&sin(t*13)>.7){const p=at('kitch',-124,-150);star(p[0],p[1]-20,16,t)}sparks(36.6,...at('kitch',-120,-120),14)},
 sfx:[[2.4,'roar'],[5,'thud'],[6.4,'thud'],[7.8,'thud'],[9.4,'crash'],[10.9,'grind'],[12,'creak'],[16.1,'drip'],[18.7,'drip'],[20.3,'drip'],[21.7,'drip'],[23.1,'drip'],[25.1,'roar'],[27.4,'creak'],[28.7,'splash'],[31,'pfft'],[33.8,'hammer'],[34.5,'hammer'],[35.2,'hammer'],[35.9,'hammer'],[36.6,'n_snap'],[37,'roar2'],[38.2,'boom'],[39,'win'],[47.6,'pfft']]})
// ---------- 5 ----------
const runner=(t)=>{const p=at('store',-150,0);return[p[0],gy(p[0])+8]}
LV.push({num:'5',title:'RUNNING ON EMPTY',L:5,dur:40,pal:'gold',scene:'mill',news:['pl','ph'],join:{pl:8.4,ph:8.7},v:[[-4,300],[2,260],[7.6,24],[12.2,30],[14,150],[21,170],[24,560],[40,520]],fire:t=>1-E(2.6,4.4,t)+E(20.8,21.6,t),
 cam:[[0,-60,-140,1.7],[4,-20,-120,2.4],[7,-420,-140,1.25],[9.6,-900,-140,1.35],[13.4,-700,-150,1.2],[16.6,-420,-125,1.6],[20.4,-60,-120,2.1],[23,-300,-150,1.2],[27,60,-140,1.45],[33,80,-150,1.3],[37,-420,-160,1.1],[40,-420,-160,1.05]],
 pst:t=>({store:{dx:roll(t,6,13.2,-1700),loose:t<13.2,nocart:t<34?1:0},loco:{nocow:t<26.6}}),
 crew:{us:[[-3,'drive'],[4.4,'drive',0,1],[21,'drive',0,3]],in:[[-3,'stoke',0,0],[3.4,['loco',-92],0,1,1],[7.6,['loco',-92],'reachout',1,-1],[21.6,'stoke',0,3]],ca:[[-3,['^hosp',0],'wave',3,1],[4.6,['^hosp',-40],'point',1,-1],[14,['hosp',88],'reachout',0,-1],[22,['^hosp',40],'cheer',3,1],[30,['^hosp',40],'cheer',3,1]],
  de:[[-3,'bed'],[13.6,['hosp',10],'reachout',0,-1],[22,'bed',0,3]],jp:[[-3,'cabin'],[13.4,['hosp',-76],'reachout',0,-1],[22,'cabin',0,3]],it:[[-3,'stove'],[13.2,['kitch',44],'reachout',0,-1],[22,'stove',0,3]],fr:[[-3,'f1'],[13,['kitch',-50],'reachout',0,-1],[22,'f0',0,3]],
  pl:[[-3,runner,'push',2,1,{ns:0}],[13.8,['store',-30],'log',2,1],[21.6,['store',-20],'cheer',3,1],[26,'shelf']],ph:[[-3,['store',10],'wave',3,1],[9,['store',-70],'scared',1,-1],[13,['store',60],'reachout',3,1],[21.6,'chest',0,3]]},
 horde:[{from:1.5,to:8,gap:.7,mix:[0,1,2],on:['hosp','kitch'],orb:.75,hold:5,v:230,far:800,stop:21.4},{from:3,to:18,gap:.55,mix:[0,1,2,4,3],lane:0,on:['store'],orb:.5,hold:8,v:190,far:760,stop:21.4,spr:1.4},{from:23.4,to:33.4,gap:.36,way:'ahead',mix:[0,1,0,2,3],far:1500}],
 fight:[[37,'bonk','store',18,-1,['ph','pl'],{k:2,two:1,close:2,lead:2.3}]],
 show:[[14.2,'STORE CAR','wood, apples, one spare hat',[-870,-200,240,170]],[27,'COWCATCHER','not for cows',[110,-60,80,70]]],warn:[[4.2,'NO WOOD! NO STEAM!',0,320]],
 lines:[[2.8,'in','This was the last log.',1.8],[6.6,'us','Come on, little pot...',1.7],[8.9,'pl','Need a push? I PUSH!',1.7],[11.4,'ph','We have forty logs!',1.6],[16.6,'it','Pass it on! Pass it on!',1.7],[20.2,'in','Eat, little pot. EAT!',1.6],[24.2,'us','Now we are COOKING!',1.7],[30.6,'ca','STRIKE!',1.5],[35,'pl','I like this train.',1.6]],
 shake:[[13.2,16],[21.4,10],[29,6],[30,6],[31,8],[32,6],[33,8]],
 inside(t){// logs go from hand to hand, all the way to the fire
  if(t>14.6&&t<22){const P=['pl','ph','fr','it','jp','de','ca','in'].map(n=>S.spot(n)).filter(Boolean);for(let j=0;j<7;j++){const u=(t-14.6)*1.15-j*.95;if(u<0||u>=P.length-1)continue;const i=floor(u),q=u-i,a=P[i],b=P[i+1];push(mix(a.x,b.x,q)+20,mix(a.y,b.y,q)-46-34*sin(q*PI),t*5+j);box(-20,-8,40,16,WD,K,3.6,6);dot(20,0,6,'#e8bf84',K,2.6,8);pop()}}},
 mid(t){if(t>21&&t<23.4)jet(0,-205,-PI/2,1-E(22.6,23.4,t),180);toot(21.4,90,-230);tooth(30.7,420,-330,'STRIKE!','#ff8a5a')},
 sfx:[[2.6,'poweroff'],[4.2,'alarmx'],[7.4,'pfft'],[9.4,'winch'],[13.2,'crash'],[15,'n_hit'],[16.2,'n_hit'],[17.4,'n_hit'],[18.6,'n_hit'],[19.8,'n_hit'],[21,'fire'],[21.4,'horn'],[22,'engine'],[26.6,'hammer'],[29,'n_hit'],[30.4,'win'],[34,'n_door']]})
// ---------- 6 ----------
const LEDGE=[-836,392] // where Korea sits, from the train when it has stopped
const kSpot=t=>[LEDGE[0]+3705-(DIST-S.lv.X0),LEDGE[1]+gy(-836)+(t>27?900*(t-27)**2:0)]
const bask=t=>{const p=at('crane',34,-196),x0=p[0]+126,y0=p[1]+6;return[x0+16*sin(t*1.5)*E(13,15,t)*(1-E(30,32,t)),t<12.6?y0:t<31?mix(y0,LEDGE[1]-148,E(12.8,18.4,t))-420*(E(22.4,24.6,t)*.34+E(26.6,28,t)*.33+E(28.6,30.4,t)*.33):mix(LEDGE[1]-148-420,y0+90,E(31,33,t))]}
LV.push({num:'6',title:'THE BIG HOOK',L:6,dur:46,pal:'river',scene:'high',news:['tr','mx','kr'],join:{tr:5,mx:5.3,kr:21},v:[[-4,380],[8,380],[11.5,0],[36,0],[39.4,440],[46,430]],br:[[2350,5700]],
 cam:[[0,-500,-170,1.05],[3.4,-1100,-190,1.2],[7,-900,-190,1.15],[9.4,-700,-60,1.0],[12.4,-860,-20,1.05],[17,-830,190,1.3],[20.4,-830,250,1.75],[24.6,-850,60,1.25],[28,-860,0,1.4],[32.4,-900,-120,1.65],[37,-760,-190,1.0],[46,-560,-190,1.0]],
 pst:t=>({crane:{dx:roll(t,1.4,7.2,-1300),loose:t<7.2}}),
 crn:t=>{const h=bask(t);return{a:t<8?-.62+.3*sin(t*3)*(1-E(6,8,t)):-.58,hook:t<9?null:[h[0],h[1]],sw:.05*sin(t*1.5),turn:-E(12.8,18.4,t)*5+(E(22.4,24.6,t)+E(26.6,28,t)+E(28.6,30.4,t))*2,idle:t>12&&t<33?0:.7,load:t<9?null:H=>{const fr=E(24.4,25,t)*(1-E(29,30,t));basket(H[0],H[1]+4,1,.05*sin(t*1.5)+.1*fr*sin(t*17),()=>{});if(fr>0)for(let i=0;i<6;i++){const a=i*1.05;line(H[0]+4,H[1]-60,H[0]+4+16*cos(a),H[1]-60+16*sin(a),K,5);line(H[0]+4,H[1]-60,H[0]+4+16*cos(a),H[1]-60+16*sin(a),'#e0b472',2.6)}}}},
 crew:{tr:[[-3,['crane',-92],'wave',3,1],[7.8,'winch'],[23.6,'winch',0,1],[31,'winch',0,3],[38,'winch',0,0]],mx:[[-3,['crane',50,150],'cheer',3,1],[9.6,['crane',50,150],'point',1,1],[24.8,['crane',60,150],'tug',2,1],[30.6,['crane',50,150],'cheer',3,1],[38.4,'f2']],
  kr:[[-3,kSpot,'wave',1,1],[18.8,kSpot,'cheer',3,1],[20.6,t=>[bask(t)[0],bask(t)[1]+106],0,1,1,{jump:60,dt:.5,ns:1}],[23,t=>[bask(t)[0],bask(t)[1]+106],0,1,1,{ns:1}],[33,['crane',-76],'cheer',3,-1,{jump:70,dt:.7}],[38,['crane',-88],'wave',3,-1]],
  ca:[[-3,['^store',-20],'wave',3,-1],[8.4,['^store',-80],'point',1,-1],[14,['^store',-80],'scared',1,-1],[31,['^store',-80],'cheer',3,-1]],pl:[[-3,'shelf'],[8.6,['store',-84],'scared',1,-1],[31,['store',-84],'cheer',3,-1]],us:[[-3,'drive'],[8.6,'drive',0,1],[31,'drive',0,3]]},
 hide:(n,t)=>false,
 horde:[{from:-3,to:7,gap:.7,mix:[0,1,2],on:['store','crane'],orb:.7,hold:2.6},{from:13,to:29,gap:1.0,way:'glide',on:['crane','store','crane'],orb:.6},{from:37.6,to:45,gap:.8,mix:[0,1,2,4],lane:0,on:['crane'],orb:.9,v:360,far:900}],
 fight:[[26.9,'swat','store',-146,-1,'ca',{close:1.9,lead:1.5,tail:.9,up:44}],[41.8,'bonk','crane',-30,-1,['tr','kr'],{k:0,two:1,close:2.1}]],
 show:[[33.4,'CRANE CAR','it reaches where hands can not',[-1110,-210,230,200]]],warn:[[8.6,'HELP! DOWN HERE!',0,320],[24.6,'THE ROPE!',0,300]],
 lines:[[3.4,'tr','Room for one crane?',1.6],[5.8,'mx','We heard the whistle!',1.7],[10.6,'kr','Hello? It is very wet here.',1.9],[13.4,'us','How did you get down there?',1.8],[17,'kr','I only wanted a photo.',1.8],[21.4,'tr','Hold on to the basket!',1.8],[25.2,'mx','They are eating the ROPE!',1.8],[28.4,'tr','Up! Up! UP!',1.6],[34,'kr','Thank you. Good photo, too.',2]],
 shake:[[7.2,12],[27,12],[24.6,6]],
 behind(t){// the last dry stone in the waterfall
  const p=kSpot(min(t,26.9)),x=p[0],y=p[1];const q=max(0,t-27),d=900*q*q;if(t>6.5){push(x,y);poly([-70,0,-52,-14,54,-12,74,4,60,120,86,420,-90,420,-56,130].map((v,i)=>i%2&&i<9?v+min(d,900):i%2?v+min(d,900):v),vert(0,420,'#8a93a4','#5a6274','#343c50'),K,6);pop();const Y=y+250;push(x,Y);poly([-1500,10,-900,-6,-300,8,0,-4,320,8,900,-8,1500,6,1500,500,-1500,500],vert(0,300,'#9fe4f4','#4aa8d0','#2a6a98'),K,6);for(let i=0;i<26;i++){const k=((i*131-t*150)%2600+2600)%2600-1300;line(k,34+(i%5)*38,k+70+40*rand(i),34+(i%5)*38,'#ffffffaa',6)}for(let i=0;i<9;i++){const k=(t*1.1+i/9)%1;dot((i-4)*30,6-26*k,20+20*k,'#ffffffcc',null,0,(20+20*k)*.6)}pop()}},
 mid(t){const h=bask(t);bits(27,h[0],LEDGE[1],10,['#8a93a4','#5a6274'],{v:300});if(t>33&&t<33.8)sparks(33,...at('crane',-76,-60),10)},
 sfx:[[.6,'winch'],[7.2,'crash'],[8.6,'alarmx'],[9,'grind'],[10.4,'grind'],[12.8,'winch'],[14.4,'winch'],[16,'winch'],[18.6,'n_hit'],[20.8,'whoosh'],[22.4,'winch'],[24.6,'chop2'],[25.6,'chop2'],[26.6,'winch'],[27,'crash'],[28.6,'winch'],[30.4,'winch'],[33,'thud'],[33.4,'win'],[37,'whistle']]})
// ---------- 7 ----------
const signZ=(x,o={})=>{const y=gy(x)-26;push(x,y);line(18,-30,18,-150,K,13);line(18,-30,18,-150,WD,7);box(-86,-214,208,72,'#fff0c4',K,5,6);label('SAFE STATION',18,-190,25,'#1a7a4a',null,0,'center',F1);label('THIS WAY  →',18,-162,22,'#c8322a',null,0,'center',F1);zom(1,2,.1,'stand',{s:1.1,d:-1});push(70,0);zom(0,1,.4,'stand',{s:1.1,d:-1});pop();pop();lantern2(x+118,y-20,1.5)}
const swX=4812 // where the switch stands
LV.push({num:'7',title:'LOST IN THE FOG',L:7,dur:42,pal:t=>t<29.8?'fog':'gold',scene:'high',news:['gb','eg'],join:{gb:4.6,eg:4.9},v:[[-4,330],[1,330],[5,240],[9,230],[16.5,230],[20,0],[25.2,0],[29,420],[42,470]],xfire:[[22.35,'f1'],[23.6,'f1']],
 fix:[['sign',820,1.2],['sign',2130,1.2],['sign',3300,1.2],['rock',4900,1.5]],
 cam:[[0,-700,-170,1.05],[3.4,-1250,-160,1.3],[7.6,-1150,-150,1.6],[11,-500,-170,1.1],[14,-1240,-190,1.7],[17.8,160,-160,1.25],[20.4,330,-170,1.25],[25,250,-170,1.25],[28.6,-300,-180,1.0],[32,-900,-170,1.0],[36,-1330,-140,1.7],[42,-1280,-150,1.45]],
 pst:t=>({map:{dx:roll(t,.8,6.6,-1200),loose:t<6.6},cab:{dx:roll(t,.8,6.6,-1200)+(t>6.6?7*sin((t-6.6)*20)*exp(-(t-6.6)*4):0)},loco:{}}),
 skyO:t=>({fog:t<29.8?1:0}),wx:t=>({fog:t<29.8?1.4:0,leaves:.5}),
 over(t){const k=E(28.2,29.7,t)*(1-E(29.9,31.4,t));if(k>0){push();alpha(k);box(0,0,1920,1080,'#dfe5df');for(let i=0;i<14;i++){const x=((i*397+t*(190+i%4*70))%2700)-390,y=90+(i*233)%900;dot(x,y,330+i%3*70,i%2?'#eef2ec':'#d2dad4',null,0,95+i%4*22)}pop()}},
 crew:{gb:[[-3,['map',-20],'lantern',1,1],[7.4,'mapw'],[17.4,['map',80],'point',1,1],[25.4,'mapw',0,3]],eg:[[-3,['map',46],'wave',3,1],[9.6,'globe'],[12.2,['^map',12],'point',0,1],[14,['^map',12],'point',1,1],[26,['^map',12],'cheer',3,1],[31,'globe']],
  pl:[[-3,'shelf'],[31.4,['cab',-46],'cheer',3,1],[35,['cab',-40],'tea',3,1]],ph:[[-3,'chest'],[30.6,['cab',36],'cheer',3,-1],[34.6,['cab',40],'wave',3,-1]],tr:[[-3,'winch']],fr:[[-3,'f1'],[18.4,'f1',0,1],[20.6,'f1',0,2],[24.2,'f1',0,3]],ca:[[-3,['^loco',-74],0,0,1],[17.8,['^loco',-74],'scared',1,1],[24.2,['^loco',-74],'cheer',3,1]],kr:[[-3,['crane',50,150],0,0,1],[25,['crane',50,150],'cheer',3,1]],us:[[-3,'drive'],[17.4,'drive',0,1],[25,'drive',0,3]]},
 horde:[{from:-2,to:16,gap:1.2,mix:[0,1,2],on:['cab','map'],orb:.7,hold:3},{from:24.6,to:36,gap:.34,mix:[0,1,2,0,4],on:['cab','map','crane'],orb:.75,v:240,far:800}],
 fight:[[11.3,'bonk','map',26,-1,['tr','kr','mx'],{k:1,close:2,lead:2.2,tail:1.1}],[39.2,'bonk','cab',18,-1,['ph','pl'],{k:0,two:1,close:2.1}]],
 quiet:[[14.6,32]],
 show:[[7.6,'MAP CAR','no more guessing',[-1366,-226,250,220]]],warn:[[18.4,'WRONG WAY! CLIFF!',0,320]],
 lines:[[2.9,'gb','Hello? You are going in circles.',2],[5.4,'us','We are not lost!',1.6],[8.6,'gb','You passed that sign three times.',2.1],[14.2,'eg','That station has TEETH.',1.9],[17,'eg','LEFT! Go LEFT!',1.4],[20.2,'fr','One switch. Two pancakes.',1.8],[22.75,'fr','...One pancake.',1.1],[25.2,'gb','Left it is. Splendid.',1.7],[32.4,'pl','Red car! We call the red car!',1.9],[36.6,'ph','It has a tiny balcony.',1.8]],
 shake:[[6.6,12],[18.6,6],[24.05,14]],
 behind(t){const a=wx(swX+520);if(a<1700){// the wrong line bends away to the right and ends in the air
   const q=[];for(let i=0;i<=12;i++){const u=i/12;q.push(wx(swX+240+u*900),gy(wx(swX+240+u*900))-30-78*u*u-10*u)}for(const [dy,w] of [[-9,4],[9,6]]){const p=q.map((v,i)=>i%2?v+dy*(1-.3*i/24):v);pathL(p,K,w+5);pathL(p,'#949eac',w)}for(let i=0;i<20;i++){const u=i/20,x=wx(swX+240+u*900),y=gy(x)-30-78*u*u-10*u;line(x-6,y+14,x+8,y-14,K,12);line(x-6,y+14,x+8,y-14,'#7a5034',6)}
   signZ(wx(swX+640));for(const u of [800,900])obj('lampG',wx(swX+u),gy(wx(swX+u))-90,1.1)}
  // the switch: a post with a lamp that turns from green to red
  const x=wx(swX),y=gy(x)-20,k=E(24,24.3,t);if(abs(x)<1900){box(x-16,y-14,32,16,'#4b5468',K,4,3);line(x,y-8,x+mix(44,-44,k),y-70,K,13);line(x,y-8,x+mix(44,-44,k),y-70,'#c4cede',7);dot(x+mix(44,-44,k),y-72,11,RD,K,4);box(x-13,y-118,26,36,k<.5?'#ff5a4a':'#4fe89a',K,4.4,5);lite(x,y-100,70,k<.5?'#ff5a4a':'#4fe89a',.8)}},
 mid(t){const X=wx(swX),L0=[X-40,gy(X)-92],a=stAt('f1');sparks(24.05,X-30,gy(X)-90,16,'#ffe07a',{v:300});tooth(24.05,X+20,-280,'CLANG!');
  if(t>17&&t<20.4)for(const k of ['loco',...CARS])for(const dx of [-70,70]){const p=at(k,dx,4);for(let i=0;i<3;i++){const q=rand(F+i*7+dx);line(p[0]-10-80*q,p[1]-34*q*rand(F+i),p[0]-28-110*q,p[1]-44*q*rand(F+i),i%2?'#ffe07a':'#ff9a3a',4)}}
  // the ones with the sign come running down the wrong line. The first pancake stops one of them, the second hits the switch
  for(let i=0;i<4;i++){const q=t-19-i*.3;if(q<0||t>34)continue;const st=t>22.9&&i===0,x=wx(swX+(st?430:max(290+i*70,600+i*40-130*q))),y=gy(x)-44;push(x,y);zom(i&1,i,st?.1:t*2.6+i*.3,st||x<=wx(swX+292+i*70)?'stand':'run',{d:-1,cake:st});pop()}
  for(const [k,u,v] of [[22.9,wx(swX+430),gy(wx(swX+430))-100],[24.05,L0[0]+84,L0[1]+10]]){const q=(t-k+.6)/.6;if(q<0||q>1)continue;push(mix(a[0]+30,u,q),mix(a[1]-70,v,q)-150*sin(q*PI),t*13);dot(0,0,20,'#f0b04a',K,4,9);dot(-3,-3,9,'#ffd88a',null,0,4);pop()}bits(22.9,wx(swX+430),-130,7,['#f0b04a','#ffd88a'],{v:220});bits(24.05,X+30,gy(X)-90,7,['#f0b04a','#ffd88a'],{v:220})},
 sfx:[[2.4,'bell'],[6.6,'crash'],[8.4,'n_door'],[12,'eerie'],[14,'screech'],[18.4,'alarmx'],[17.2,'grind'],[18.4,'grind'],[22.3,'whoosh'],[22.9,'n_hit'],[23.5,'whoosh'],[24.05,'crash'],[24.3,'n_switch'],[25,'horn'],[28,'whistle'],[33,'win']]})
// ---------- 8 · OLD BURROW ----------
const D8=3100
LV.push({num:'8',title:'OLD BURROW',L:8,dur:50,pal:'storm',scene:'wood',news:['br','vn'],boss:{name:'OLD BURROW',hp:[[3.4,1],[12.8,1],[13.4,.8],[26,.8],[28.6,.66],[31.4,.2],[33.4,0]]},
 v:[[-4,400],[6,400],[9.5,0],[41,0],[43.5,-190],[50,-210]],br:[[-1500,60]],gap:t=>t>2.9?[-900,-200]:null,
 cam:[[0,-900,-130,1.0],[4,-1200,-90,1.1],[6.4,-300,-120,1.05],[8.4,360,-160,1.1],[13,340,-160,1.15],[15.4,-300,-130,1.0],[18.6,-1300,-130,1.25],[24,-1420,-140,1.35],[27.6,-1500,-180,1.2],[31,-1660,-170,1.1],[33.4,-2100,-130,1.0],[36.4,-3120,-90,1.25],[40,-3230,-60,1.35],[42.4,-1200,-160,1.1],[45.4,-1300,-150,1.1]].map(k=>k),
 pst:t=>{const b=E(19.4,20.2,t)*(1-E(24,24.6,t)),go=E(31.6,37.6,t)**1.5;return{map:{torn:t>22.4?1:0,rot:.07*b*sin(t*13),dy:-10*b},cab:{loose:t>24,rot:-.12*b+.05*b*sin(t*17)-.32*E(36.6,37.6,t)+(t>37.6?.02*sin(t*2.4):0),dy:-26*b,dx:-90*E(24,26,t)-1670*go+(t>41?-(DISTat(t)-S.lv.X0-D8):0)}}},
 crew:{br:[[-3,['kitch',6],'cheer',3,1],[8.6,['^kitch',0],'scared',1,1],[16,['kitch',6],0,1,-1],[33,['^crane',-90,0],0,1,-1],[36.6,['map',-30],'point',2,-1]],vn:[[-3,'f3'],[17,'f3',0,1],[25,['^map',30],'point',2,-1],[26.6,['^map',10],'crate',2,-1],[28,['^map',-20],'cheer',2,-1],[33.4,['^map',-20],'scared',1,-1]],
  pl:[[-3,['cab',-46],'tea',3,1],[18.6,['cab',-46],'scared',1,-1],[33,['cab',-50],'scared',1,1],[38,['cab',30],'wave',1,1]],ph:[[-3,['cab',40],'wave',3,1],[18.6,['cab',40],'scared',1,-1],[33,['cab',46],'reachout',1,1],[38,['cab',-30],'scared',1,-1]],
  gb:[[-3,'mapw'],[19.6,['map',10],'scared',1,-1],[25.4,['map',50],'scared',1,-1],[36,['map',30],'scared',1,-1]],eg:[[-3,'globe'],[19.6,['map',70],'scared',1,-1]],us:[[-3,'drive'],[8.4,'drive',0,1],[12.4,'drive',0,2],[41,'drive',0,2]],ca:[[-3,['^loco',-74],'wave',3,-1],[7.6,['^loco',-74],'scared',1,1],[16,['^hosp',30],'scared',1,-1],[36,['^store',0],'point',1,-1]],fr:[[-3,'f1']]},
 whi:t=>E(12.4,12.6,t)*(1-E(13.4,13.8,t)),
 horde:[{from:-3,to:6,gap:.8,on:['map','cab'],orb:.8,hold:2,v:240},{from:14,to:22,gap:1.4,way:'glide',on:['store','kitch','hosp'],orb:.8,hold:3},{from:27,to:33,gap:1.3,way:'glide',on:['store','kitch'],orb:.8,hold:2}],
 warn:[[3,'THE BRIDGE!',0,320],[22.5,'IT BITES!',0,890],[33.2,'THE RED CAR!',0,320]],
 lines:[[3.8,'br','Good thing we already crossed.',1.9],[6.8,'ca','The ground is MOVING!',1.6],[10,'us','Sir? You are on our track.',1.8],[14.4,'ca','Where did it go?',1.5],[17,'vn','Under. It is UNDER us!',1.7],[20,'gb','Not my maps!',1.4],[24.9,'vn','A nose that big...',1.5],[26.8,'vn','...hates PEPPER.',1.5],[29,'ph','It is going to sneeze.',1.7],[34.8,'pl','We are going the WRONG way!',1.9],[38.6,'ph','Nobody. Move.',1.8],[43.4,'us','Hold on! We are coming back!',2]],
 shake:[[3,16],[8.2,22],[10.6,12],[12,12],[19.6,20],[22.4,22],[24,12],[31.2,24],[37.6,18]],
 behind(t){// planks of the broken bridge fall
  if(t>2.9&&t<5)for(let i=0;i<14;i++){const q=t-2.9-i*.03;if(q<0)continue;const x=wx(-850+i*48);push(x,gy(x)+20+900*q*q,q*(3+2*rand(i))*(i%2?1:-1));box(-50,-9,100,18,'#7a4a30',K,5,3);pop()}},
 back(t){if(t>19&&t<34){const x=-1396,out=330*E(19.4,20.2,t)*(1-E(32,33,t)),nz=t>28.5&&t<31.2,sn=t>=31.2,k=nz?E(28.5,31,t):0;if(out>2){const e=[at('map',-86,-206),at('cab',84,-200)];const g=E(20.2,21,t)*(1-E(24,24.8,t));
   const b=(p,dx,dy)=>[mix(dx,-(p[0]-x),g),mix(dy,(p[1]-gy(x))+out-330,g)];burrow(x,gy(x)-14,{d:-1,s:1.04,up:out+60*g,jaw:t>21.4&&t<22.6?1-abs(sin((t-21.4)*2.6)):nz?.2+.8*k:sn?1-E(31.2,31.9,t):.3+.15*sin(t*6),rot:nz?-.22*k+.03*sin(t*40)*k:sn?.3*(1-E(31.2,32.4,t)):.05*sin(t*3),lamp:1,a:[b(e[1],170,-70+20*sin(t*5)),b(e[0],-150,-60+20*sin(t*5+1))],hurt:nz||sn?1:0})}}},
 mid(t){
  if(t>3.2&&t<8.2){const x=t<7.4?mix(-2300,560,(t-3.2)/4.2):560;mound(x,gy(x)+58,E(3.2,3.6,t)*(1-E(8,8.3,t)),1)}
  if(t>=8.1&&t<14.8){const x=560,out=360*E(8.1,8.7,t)*(1-E(14,14.8,t)),hit=[10.6,12].map(h=>exp(-(((t-h)*5)**2))),w=max(...hit),toot1=t>12.5,cv=E(12.5,12.95,t);burrow(x,gy(x)+40,{d:-1,s:1.05,up:out,jaw:toot1?.9:.35+.3*sin(t*5),rot:toot1?.16*sin(t*24):-.04-.1*w,hurt:toot1?1:0,a:[[mix(mix(180,330,w),70,cv),mix(mix(-200+20*sin(t*4),-120,w),-255,cv)],[mix(-120,-70,cv),mix(-30+14*sin(t*4),-265,cv)]],pr:[mix(.5,-1.4,cv),mix(2.4,-1.7,cv)]})}
  if(t>15&&t<19.6){const x=mix(520,-1396,E(15.2,19.2,t));mound(x,gy(x)+58,E(15,15.4,t)*(1-E(19.3,19.6,t)),-1)}
  toot(12.5,90,-230);tooth(12.5,60,-330,'TOOOT!');sparks(10.6,170,-120,12);sparks(12,170,-120,12);
  // the pepper bag
  if(t>27.7&&t<28.5){const p=at('map',-20,-300),k=(t-27.7)/.8;push(mix(p[0],-1540,k),mix(p[1],-250,k)-110*sin(k*PI),t*7);blob([-18,-14,14,-18,22,8,8,24,-16,20],'#e8dcc4',K,5);label('PEPPER',2,4,9,'#3a2a20',null,0,'center',F1);pop()}
  if(t>28.4&&t<31.4)for(let i=0;i<30;i++){const q=(t*.7+rand(i*3))%1;dot(-1560+(rand(i)-.5)*240+30*sin(t*3+i),-330+160*q+(rand(i*7)-.5)*80,3.4+3*rand(i*5),i%2?'#3a2a24':'#8a6a4a')}
  tooth(28.7,-1660,-420,'Ah...');tooth(29.7,-1700,-440,'AAAH...');if(t>31.1){tooth(31.2,-1800,-420,'CHOOO!','#ff9ab4');wave(31.2,-1580,-220,'#dff6ff',1100,1.3,2.2,4.1);const q=t-31.2;if(q<1.8)for(let i=0;i<26;i++){const u=(q*1.3+rand(i))%1;const x=-1600-900*u,y=-210+(rand(i*3)-.5)*300*u;puff(x,y,50+110*u,i,.7*(1-u)*(1-E(1.1,1.8,q)))}}
  bits(22.4,...at('map',-110,-130),14,[WD,'#8a5230',TL,'#fff0c4'],{plank:1,v:420});sparks(24,...at('map',-126,-40),16);tooth(24,-1400,-300,'SNAP!');dust(37.6,wx(-160)-90,20,8,1.4)},
 sfx:[[2.9,'crash'],[3.2,'boom'],[4,'grind'],[5.6,'grind'],[8.1,'mega'],[8.4,'roar'],[9,'grind'],[10.6,'crash'],[12,'crash'],[12.5,'horn'],[12.6,'screech'],[14.6,'thud'],[15.6,'grind'],[17.4,'grind'],[19.5,'mega'],[20,'roar2'],[22.4,'crash'],[24,'n_snap'],[27.7,'whoosh'],[28.6,'n_cough'],[29.7,'eerie'],[31.2,'rocket'],[31.3,'sonic'],[33,'thud'],[34,'winch'],[36.4,'creak'],[37.6,'crash'],[39,'creak'],[42.6,'whistle']]})
// ---------- 9 · HOLD THE ROPE ----------
const D9=-1150
const slide=t=>-46*E(14.6,15.2,t)-60*E(19.8,20.4,t)
const fallC=t=>max(0,t-32.4)
// points along the living chain, from the edge (u=0) down to the one hanging on the railing (u=1)
const EDGE=()=>at('bunk',-132,-50)
const railP=t=>{const p=at('cab',-128,-100);return p}
const LINKS=['br','vn','kr','au']
// they come up the legs of the bridge, hand over hand; somebody on the roof drops something on each of them
const climb9=(i,tk,t)=>{const x=-1692+((i*47)%130),y0=[250,215,190,240,205][i],n=5.5,q=[4.6,4.6,7.3,5,8.2][i],e=[0,0,2.7,.6,3.3][i],u=(t-tk+q)/(q-e),y=y0+n*62*(1-stairs(u*(e?1:.94),6));return{x,y:max(y0,y),pose:u<1?'climb':'grab',a:.05*sin(t*5+i),d:i%2?1:-1,ph:t*1.1+i*.3}}
const chain=(i,t)=>{const a=EDGE(),up=E(26.4,31,t),e0=t<23.6?[a[0]-190,a[1]+120]:t<24.9?[mix(a[0]-190,phAt(t)[0]+44,E(23.6,24.9,t)),mix(a[1]+120,phAt(t)[1]-34,E(23.6,24.9,t))]:[phAt(t)[0]+44,phAt(t)[1]-34],u=(i+.4)/3.4,sag=26*sin(u*PI)*(1-up);return[mix(a[0]+10,e0[0],u),mix(a[1]-4,e0[1],u)+sag+5*sin(t*3+i)]}
const phAt=t=>{const r=railP(min(t,24.6)),f=t>24.6&&t<24.95?700*(t-24.6)**2:86*(t>=24.95?1:0),up=E(26.4,31,t),a=EDGE(),x0=r[0]-4,y0=r[1]+66+f;return[mix(x0+(t>24.95?60*sin((t-24.95)*2.2)*exp(-(t-24.95)*.5)*(1-up):0),a[0]-40,up),mix(y0,a[1],up)]}
LV.push({num:'9',title:'HOLD THE ROPE',L:9,dur:50,pal:'dusk',scene:'wood',addCars:['cab'],news:['se','au'],join:{se:3.4,au:3.7},v:[[-4,-230],[3.6,-230],[6.4,0],[38.4,0],[42,450],[50,460]],br:[[-4700,-2690]],gap:[-3700,-2960],
 cam:[[0,-1100,-150,1.05],[3.2,-1500,-140,1.25],[7,-1640,-90,1.2],[9.6,-1780,-50,1.5],[13,-1640,-70,1.35],[16.4,-1760,-10,1.3],[20.6,-1790,10,1.45],[24.2,-1800,60,1.75],[26.4,-1740,60,1.45],[31,-1640,-60,1.6],[32.4,-1760,120,1.05],[35.6,-1560,-110,1.6],[39.4,-1300,-140,1.35],[43,-1240,-150,1.5],[50,-1120,-170,1.15]],
 pst:t=>{const d=DISTat(t)-S.lv.X0,q=fallC(t);return{bunk:{dx:t<6.4?-(d-D9):t<8?7*sin((t-6.4)*22)*exp(-(t-6.4)*4):0,loose:t<6.4},cab:{dx:(t<6.4?-(d-D9):0)+slide(t)-120*q,dy:32*E(14.6,15.2,t)+40*E(19.8,20.4,t)+800*q*q,loose:1,gone:q>1.6,rot:-.3-.12*E(14.6,15.2,t)-.14*E(19.8,20.4,t)+.018*sin(t*2.3)-1.1*q},map:{torn:t>39.6?2:1}}},
 crew:{se:[[-3,['bunk',-50],'wave',3,1],[8,['bunk',-80],'point',1,-1],[13.4,['bunk',-96],'tug',2,-1],[31.6,['bunk',-60],'cheer',3,-1],[36.4,['bunk',-54],'tea',3,1]],au:[[-3,['^bunk',0],'wave',3,1],[8.4,['^bunk',-100],'point',1,-1],[12.6,t=>chain(3,t),'reachout',2,-1,{dt:1.2,ns:1,tilt:-.5}],[24.9,t=>chain(3,t),0,2,-1,{ns:1,tilt:-.6,hands:t=>chainH(3,t)}],[31.2,['bunk',10],'cheer',3,-1,{dt:.7,jump:40}]],
  br:[[-3,['map',-20],'point',1,-1],[8.6,t=>chain(0,t),0,2,-1,{ns:1,hands:t=>chainH(0,t),v:300}],[31.4,['bunk',-20],'cheer',3,-1]],vn:[[-3,['^map',10],'scared',1,-1],[8.8,t=>chain(1,t),0,2,-1,{ns:1,hands:t=>chainH(1,t),v:330}],[31.5,['bunk',50],'cheer',3,-1]],kr:[[-3,['crane',50,150],'point',1,-1],[8.9,t=>chain(2,t),0,2,-1,{ns:1,hands:t=>chainH(2,t),v:380}],[31.6,['bunk',80],'cheer',3,-1]],
  pl:[[-3,['cab',30],'wave',1,1],[8.4,['cab',50],'reachout',1,1],[15.6,['cab',70],'scared',1,1],[17.4,t=>{const a=EDGE();return[a[0]+30,a[1]]},'cheer',3,-1,{jump:90,dt:.9}],[19.4,['bunk',-70],'tug',2,-1],[36,['bunk',30],0,1,-1]],
  ph:[[-3,['cab',-40],'scared',1,1],[14.8,['cab',-90],'scared',1,1],[16.2,t=>phAt(t),'hang',1,1,{dt:.5,ns:1}],[24.95,t=>phAt(t),0,1,1,{dt:.05,ns:1,hands:t=>{const p=chain(3,t);return[[p[0]-22,p[1]-24],[p[0]-12,p[1]-16]]}}],[31.4,['bunk',-6],'scared',1,-1,{dt:.5}],[33.4,['bunk',-6],'cheer',3,-1]],
  tr:[[-3,'winch']],gb:[[-3,['map',30],'scared',1,-1],[31,['map',-20],'cheer',3,-1],[37.4,['map',-50],'hammer',2,-1],[41,['map',-46],'cheer',3,-1]],eg:[[-3,['map',70],'scared',1,-1],[31,['map',60],'cheer',3,-1],[37,['map',-6],'plank',2,-1],[40,['map',20],'tea',3,1]],us:[[-3,'drive',0,1],[31,'drive',0,3]],ca:[[-3,['^map',-10],'point',1,-1],[12,['bunk',-64],'tug',2,-1],[31.6,['^bunk',-40],'cheer',3,-1]]},
 horde:[{from:11,to:30,gap:1.7,way:'glide',on:['bunk','map','crane'],orb:.85,hold:3},{from:41,to:49,gap:.7,mix:[0,1,2,3],lane:0,on:['bunk'],orb:.9,v:300,far:760}],
 fight:[...[[12.4,['it','mx'],'pot',0],[16.3,['mx','de'],'melon',1],[21.3,['jp','fr'],'boot',2],[23.4,['de','it'],'pot',3],[28.7,['fr','de'],'melon',4]].map(([t,n,w,i])=>[t,'toss','bunk',-84,-1,n,{w,k:[0,1,2,1,0][i],big:1.45,...(i<2||i===4?{close:1.62,cam:[[-1668,-1690,0,0,-1684][i],[14,20,0,0,24][i]],lead:1.7,tail:.75}:{}),at:q=>climb9(i,t,q),fall:(q,p)=>({x:p.x-46*q,y:p.y+40*q+750*q*q,pose:q<.12?'daze':'fall',a:-2.2*q,d:1,ph:q*2,sq:q<.1?.8:1}),i}]),[46.6,'bonk','bunk',16,-1,['au','se'],{k:1,two:1,close:2.1}]],
 quiet:[[16.6,20.4],[23.8,27.4]],
 show:[[36.6,'RESCUE CAR','two beds, one very long rope',[-1616,-214,240,210]]],warn:[[8.4,'THE BRIDGE IS OUT!',0,320],[14.7,'IT IS SLIDING!',0,320],[24.7,'THE RAIL BROKE!',0,300]],
 lines:[[3.8,'au','Rescue team! Both of us!',1.8],[6.8,'pl','We are fine. We are NOT fine!',1.8],[10.2,'br','Everybody, hold hands!',1.7],[12.6,'se','I have the rope.',1.5],[16.6,'pl','Now I jump!',1.2],[19.4,'ph','Is it my turn?',1.6],[22.2,'au','Reach, mate. REACH!',1.8],[25.4,'au','GOTCHA!',1.4],[27.4,'br','PULL! Everybody PULL!',1.8],[34,'pl','My lunch was in there.',1.9],[37.8,'gb','A little draughty. Homely.',1.9],[43.6,'ph','I am never leaving this train.',2]],
 shake:[[6.4,12],[14.7,14],[19.9,14],[24.6,8],[34.4,20]],
 mid(t){// rope from the rescue car round everybody
  if(t>12.4&&t<31.4){const k=E(12.4,13.4,t),a=at('bunk',-112,-86),P=[a[0]+6,a[1]];for(let i=0;i<4;i++){const p=chain(i,t);P.push(p[0],p[1]-20)}const n=max(4,ceil(P.length*k/2)*2);rope(P.slice(0,n),7)}
  if(t>33.8&&t<36.4){const q=t-33.9;for(let i=0;i<10;i++){const a=-PI/2+(i-4.5)*.17;const v=520+160*rand(i);if(q>0)dot(-1980+cos(a)*v*q*.6,700+sin(a)*v*q+620*q*q,20*(1-q/2.6),'#c8f0ff',K,3)}}
  sparks(24.6,...railP(24.6),14);if(t>38&&t<40.6)sparks(38+floor((t-38)*2.2)/2.2,...at('map',-100,-90),7)},
 sfx:[[1,'grind'],[6.4,'crash'],[8,'creak'],[10,'creak'],[12.4,'whoosh'],[14.7,'grind'],[15,'creak'],[17.4,'whoosh'],[19.9,'grind'],[21.4,'n_heart'],[22.4,'n_heart'],[23.4,'n_heart'],[24.6,'n_snap'],[25,'n_hit'],[27.4,'winch'],[29,'winch'],[30.4,'winch'],[32.4,'creak'],[34.2,'crash'],[34.5,'splash'],[38,'hammer'],[38.6,'hammer'],[39.2,'hammer'],[41,'horn']]})
// each one holds the neighbour's hand on either side
const chainH=(i,t)=>{const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2-27],me=chain(i,t),up=i?chain(i-1,t):[EDGE()[0]+50,EDGE()[1]-26],dn=i<3?chain(i+1,t):[phAt(t)[0]+6,phAt(t)[1]-26];return[i<3?m(me,dn):[dn[0]+12,dn[1]-18],i?m(me,up):[up[0]-14,up[1]]]}
// ---------- 10 ----------
const SH=2194 // where the old engine shed stands
LV.push({num:'10',title:'THE BIG ENGINE',L:10,dur:42,pal:'teal',scene:'mill',news:['ng','sa'],join:{ng:7,sa:7.3},v:[[-4,430],[2,430],[5.6,0],[25.6,0],[29,170],[33,620],[42,560]],stage:t=>t<20.4?'pot':'big',tr2:t=>E(3,3.1,t)*1,
 fire:t=>t<2.6?1:t<24?0:1,cam:[[0,-300,-160,1.2],[3.4,60,-130,1.9],[6.4,360,-190,1.15],[10,470,-160,1.45],[14,560,-180,1.25],[18,340,-150,1.5],[21,240,-180,1.15],[25.6,60,-160,1.35],[29.4,160,-150,1.45],[33,240,-170,1.2],[37,-560,-190,.98],[42,-620,-190,.96]],
 pst:t=>({loco:t<20.4?{}:{dx:roll(t,21.4,25.4,560),loose:t<25.4,beam:t>27?1:0}}),
 crew:{us:[[-3,'drive',0,1],[9.4,['x',330,0],0,1,1,{dt:1.4,jump:40}],[13,()=>[wx(SH-30),gy(wx(SH-30))+34],'point',3,1,{dt:.7}],[20.6,'drive',0,2,1,{dt:.6,jump:60}],[27,'drive',0,3]],in:[[-3,['loco',-92],0,1,1],[15.6,['loco',-60],'lantern',2,1],[17,t=>[mix(-60,500,E(17,19.4,t)),mix(FL('loco'),gy(300)+30,E(17,17.6,t))],'lantern',2,1,{dt:.05}],[21,'stoke',0,2,1,{dt:.5,jump:60}],[27,'stoke',0,3]],
  ng:[[-3,()=>[wx(SH-60),gy(wx(SH-60))+34],'wave',3,-1],[9.6,()=>[wx(SH-150),gy(wx(SH-150))+40],'point',3,1,{dt:.8}],[14,()=>[wx(SH+90),gy(wx(SH+90))+40],'hammer',2,1],[22.4,['store',30],'cheer',3,1,{dt:1.4,jump:120}],[28,'chest']],sa:[[-3,()=>[wx(SH+120),gy(wx(SH+120))+44],'cheer',3,-1],[10,()=>[wx(SH-280),gy(wx(SH-280))+44],'tea',3,1,{dt:.9}],[14,()=>[wx(SH+210),gy(wx(SH+210))+44],'wrench',2,1,{dt:.6}],[22.8,['hosp',-14],'cheer',3,1,{dt:1.4,jump:120}],[29,['hosp',-14],'tea',3,1]],
  ca:[[-3,['^hosp',40],'point',1,1],[27,['^loco',-60],'cheer',3,1],[37,['^loco',-60],'wave',3,-1]]},
 horde:[{from:9,to:25,gap:.6,mix:[0,1,2,4,3],on:['bunk','map','crane','store'],orb:.7,hold:5,v:190,far:900,stop:27.1,spr:.8},{from:27.6,to:36.4,gap:.3,way:'ahead',mix:[0,1,3,2,0],far:1500}],
 fight:[[39.7,'bonk','store',20,-1,['mx','pl'],{k:3,two:1,ta:33,t0:30,close:2.0}]],
 show:[[25.7,'THE BIG ENGINE','it runs on teapot fire',[-120,-260,470,270]]],warn:[[3,'THE POT IS EMPTY!',0,320]],
 lines:[[5.6,'us','You did great, little pot.',1.9],[8,'ng','We have an engine. No fire.',2],[10.6,'us','We have a fire. No engine!',2],[13,'sa','Then what are we waiting for?',1.9],[16.6,'in','Careful. Hot. Careful. Hot.',2],[23,'ca','Bye, little pot. Thank you.',2],[28,'us','Everybody... hold ON!',1.7],[33.6,'ca','WOOOOOO!',1.5],[37.8,'it','My pans are flying!',1.7]],
 shake:[[2.6,14],[25.4,16],[29.4,6],[31,10],[32,10],[33,10],[34,10]],
 behind(t){// the shed; inside it something big waits under a sheet
  const x=wx(SH+80),y=gy(x)-20;if(x<2200&&x>-1900){push(x,y,0,1);poly([-420,0,-420,-300,-340,-380,0,-440,340,-380,420,-300,420,0],vert(-440,440,'#7a4a58','#4a2c3c','#2c1a28'),K,9);for(let i=0;i<17;i++)line(-400+i*50,-330+abs(i-8)*-4,-400+i*50,0,'#1a0f1855',5);c.beginPath();c.moveTo(-350,0);c.lineTo(-350,-250);c.bezierCurveTo(-300,-330,300,-330,350,-250);c.lineTo(350,0);c.closePath();paint('#1a1018',K,8);for(const u of [-200,0,200])lantern2(u,-250,1.4);poly([-470,-290,-350,-410,0,-480,350,-410,470,-290,440,-270,0,-440,-440,-270],vert(-480,210,'#3a7a78','#1f4a50'),K,8);box(-130,-372,260,56,'#fff0c4',K,6,6);label('ENGINE No. 25',0,-343,36,'#7a2a1c',null,0,'center',F1);pop()}
  // the little pot rolls onto the side line and says goodbye
  if(t>20.4&&t<36){const px=mix(0,-150,E(20.4,24,t))-(DISTat(t)-DISTat(25.6))*(t>25.6?1:0);push(px,gy(px)-86*E(20.4,22,t)-6,0,.94);FIRE=0;pot();FIRE=1;for(const [a,b,s] of [[22,-96,1],[62,-96,-1]]){}pop();if(t>22&&t<27)tooth(23.6,px+130,-300,'toot.','#fff')}},
 back(t){
  if(t<20.4){const x=wx(SH),y=(gy(x)+gy(x+200))/2,k=E(10.6,12.4,t);push(x,y);if(k<1){FIRE=0;}push(0,0);const f=FIRE,st=T;FIRE=0;bigCabBack();big({beam:0});bigCabFront();FIRE=f;pop();
    if(k<1){push(0,-260*k,0,1);alpha(1-E(.8,1,k));poly([-150,4,-160,-150,-130,-240,20,-250,180,-270,300,-230,350,-60,372,6].map((v,i)=>i%2&&i<15?v*(1-.3*k):v),vert(-270,280,'#c8b898','#8a7a64'),K,7);for(let i=0;i<6;i++)curve([-120+i*80,-220,-130+i*82,-110,-120+i*84,-10],'#6a5a4888',6);pop()}
    if(t>17.6){const q=E(19,20.2,t);dot(-16,-98,13*q,radial(-16,-98,14,'#fff2a0','#ff9a2e','#d8421e'));lite(-16,-98,80*q,'#ff9a3a',.9)}pop();if(t>14&&t<20)for(const [k0,dx] of [[14.4,60],[15.5,200],[16.6,120],[17.7,240],[18.8,30]])sparks(k0,x+dx,y-60,10,'#ffe07a',{v:220})}},
 mid(t){toot(27,156,-250);if(t>2.4&&t<6){jet(40,-200,-PI/2,1-E(4.4,6,t),200);jet(-10,-120,-2.6,1-E(4,5.6,t),160);const q=t-2.6;if(q>0&&q<2.4){push(42-220*q,-206-520*q+560*q*q,q*9);poly([-34,12,-24,-10,24,-10,34,12],BS,K,5);dot(0,-17,10,RD,K,4);pop()}}
  if(t>25.4&&t<27.4)jet(330,-20,.1,1-E(26.4,27.4,t),260),jet(250,-10,2.6,1-E(26.4,27.4,t),200);tooth(33.2,520,-330,'CRASH!','#ff8a5a')},
 whi:t=>E(26.8,27,t)*(1-E(28.4,29,t)),
 sfx:[[2.6,'boom'],[2.8,'steam'],[4,'poweroff'],[5.6,'pfft'],[10.8,'whoosh'],[12.4,'win'],[14.4,'hammer'],[15.5,'hammer'],[16.6,'hammer'],[17.7,'hammer'],[18.8,'hammer'],[19.4,'fire'],[22,'grind'],[25.4,'crash'],[26.8,'horn'],[27,'sonic'],[28,'engine'],[29.4,'thud'],[31,'n_hit'],[32,'n_hit'],[33,'crash'],[34,'n_hit'],[35,'n_hit'],[37,'whistle']]})
// ---------- 11 ----------
const RG=[[13.4,16.2],[17.8,20.4],[22,99]] // when the lamp is red
const redT=t=>RG.some(q=>t>=q[0]&&t<q[1])
const warp11=t=>{let r=t;for(const [a,b] of RG)if(t>a)r-=min(t,b)-a;return r}
const CROWD=Array.from({length:46},(_,i)=>({i,X:-1750+i*82+40*rand(i*3),lane:i%3===0?-52:i%3===1?56:84,t0:3.6+5*rand(i*7),k:[0,1,2,0,1,4,0][i%7],d:i%2?1:-1}))
function crowd(t,row){const w=warp11(t);for(const z of CROWD){if((z.lane<0?0:1)!==row)continue;const x=wx(z.X+D11)+(z.d>0?-1:1)*900*(1-sat((w-z.t0)/3.4));if(abs(x-cam.x)>1100/cam.z+80)continue;const mv=w<z.t0+3.4,red=redT(t),hop=!mv&&!red&&t>13?1:0,ph=w*2.4+z.i*.3;dot(x,gy(x)+z.lane+6,28,'#0a0a2055',null,0,7);push(x,gy(x)+z.lane+5-(hop?14*abs(sin(w*9+z.i)):0));zom(z.k,z.i,ph,mv||hop?'run':red?'run':'stand',{d:z.d,a:red&&t>13.4?.04*sin(z.i):0});pop()}}
const D11=2700
LV.push({num:'11',title:'RED MEANS STOP',L:11,dur:42,pal:'moon',scene:'line',news:['th','id'],join:{th:4.6,id:4.9},v:[[-4,420],[4,420],[9.143,0],[24.6,0],[27,120],[33.6,150],[36.6,520],[42,520]],sig:t=>t<13.4?(t<9?'g':0):redT(t)?'r':'g',warp:0,
 cam:[[0,-700,-180,1.0],[3.4,-1640,-200,1.15],[8,-900,-170,.98],[10.6,-1300,-150,1.25],[13,-1730,-200,1.55],[16.4,-1200,-170,1.05],[21.6,-1680,-190,1.4],[25,-700,-170,1.0],[29,-1100,-130,1.6],[33,-900,-160,1.1],[37,-1700,-190,1.3],[42,-1600,-190,1.2]],
 pst:t=>({sig:{dx:roll(t,1.2,7.4,-1200),loose:t<7.4}}),
 crew:{th:[[-3,['sig',-50],'wave',3,1],[12,['sig',-54],'scared',1,-1],[14.6,['sig',-54],'cheer',3,-1],[25,['^sig',-70],'hush',0,1],[33.6,['sig',-60],'cheer',3,-1],[38,['sig',-60],'wave',3,-1]],id:[[-3,['sig',50],'cheer',3,1],[9,'sigl',0,1],[14.6,'sigl',0,3],[34,'sigl',0,3]],za:[],us:[[-3,'drive'],[8.6,'drive',0,1],[25,'drive',0,0],[34,'drive',0,3]],ca:[[-3,['^loco',-60],'wave',3,-1],[7.6,['^loco',-60],'scared',1,1],[15,['^loco',-60],0,0,-1],[25,['^loco',-60],0,1,-1],[35,['^loco',-60],'cheer',3,-1]],gb:[[-3,'mapw'],[26,['map',-20],'hush',0,-1],[34.4,'mapw',0,3]],pl:[[-3,'shelf'],[25.6,['store',-20],'scared',1,1],[34.4,'shelf',0,3]],ar:[]},
 horde:[{from:-3,to:4,gap:.8,on:['sig','bunk'],orb:.7,hold:2}],
 show:[[14.4,'SIGNAL CAR','even zombies know the rules',[-1860,-340,220,300]]],warn:[[9,'THEY ARE EVERYWHERE!',0,320]],
 lines:[[3.2,'id','Wait! We have a lamp!',1.7],[7,'us','No, no, no. Not here.',1.7],[11,'th','Which one is the brake?',1.6],[12.8,'id','Red! Try RED!',1.2],[16.5,'th','And... green?',1.2],[20.5,'th','Green again!',1.2],[23,'id','Red. Red forever.',1.6],[26.8,'gb','Nobody honk. NOBODY.',1.8],[30.4,'pl','That one blinked at me.',1.7],[35,'th','They are still waiting.',1.8],[38.6,'id','So polite.',1.6]],
 shake:[[7.4,12]],
 behind(t){crowd(t,0)},mid(t){crowd(t,1);tooth(13.5,-1500,-300,'CLICK!','#ff8a7a');tooth(16.3,-1500,-300,'CLICK!','#8affc0');tooth(17.9,-1500,-300,'CLICK!','#ff8a7a');tooth(20.5,-1500,-300,'CLICK!','#8affc0');tooth(22.1,-1500,-300,'CLICK!','#ff8a7a')},
 dark:t=>.3,lamps(t){const s=at('sig',0,-270),r=redT(t);return[[s[0],s[1],SIG?520:60,1,r?'#ff4a3a':'#3aff9a'],[360,-150,420,.9,'#ffd87a'],...CARS.filter(k=>k!=='sig').map(k=>[...at(k,0,-110),210,.85,''])]},
 sfx:[[7.4,'crash'],[9,'alarmx'],[10,'screech'],[13.5,'n_switch'],[16.3,'poweron'],[16.5,'screech'],[17.9,'n_switch'],[20.5,'poweron'],[20.7,'screech'],[22.1,'n_switch'],[26,'n_heart'],[28,'n_heart'],[30,'n_heart'],[32,'n_heart'],[34.6,'engine'],[36,'win']]})
// ---------- 12 · DUSTWING ----------
const WT=39.2 // the water tower passes
const lamp12=t=>{const p=at('crane',34,-196),k=E(28.6,30.4,t)*(1-E(40.4,42,t)),x0=p[0]+126,y0=p[1]+6,s=E(30,31,t);return[x0+k*(40+150*sin((t-30)*1.55)*s),y0+k*(-30+46*sin((t-30)*3.1)*s)]}
const mothAt=t=>{const m=at('sig',0,-300);const K0=[[2.6,900,-900],[5.4,300,-430],[7.4,-900,-560],[9,-1750,-520],[24,-1750,-500],[26.4,-1500,-640],[29,-1250,-560]];const S=[m[0]+10*sin(t*2),m[1]-90+8*sin(t*5)],to=(a,b,q)=>[mix(a[0],b[0],q),mix(a[1],b[1],q)];if(t<9)return to([keyed(K0,t,1)+40*sin(t*2.6),keyed(K0,t,2)+50*sin(t*3.3)],S,E(8.1,9,t));if(t<24.5)return S;if(t<29.6)return to(S,[keyed(K0,t,1),keyed(K0,t,2)+40*sin(t*4)],E(24.5,25.5,t));const l=lamp12(max(30,t-.34));const q=E(29.6,30.6,t);const a=[l[0]-70+30*sin(t*4),l[1]-150+30*sin(t*5)],b=[-1250,-560+40*sin(t*4)];return[mix(b[0],a[0],q),mix(b[1],a[1],q)]}
LV.push({num:'12',title:'DUSTWING',L:12,dur:50,pal:'night',scene:'high',news:['co','ar'],join:{co:15.4,ar:15.8},boss:{name:'DUSTWING',hp:[[3.4,1],[24,1],[26,.86],[36,.7],[39.2,.7],[40,.12],[41.6,0]]},
 v:[[-4,480],[9,470],[14,150],[20,140],[25,300],[30,430],[50,480]],sig:t=>t<9?'g':t<25?0:'g',
 fix:[],cam:[[0,-600,-190,.98],[3.4,100,-260,1.0],[6.6,-500,-280,.98],[9.6,-1660,-260,1.15],[13,-1200,-190,1.2],[15,-560,-230,1.2],[18.6,-460,-160,1.6],[21,-900,-160,1.3],[24.4,-1500,-260,1.05],[28.6,-1000,-240,1.1],[33,-900,-260,1.15],[38,-960,-250,1.1],[41.4,-1100,-220,1.05],[44,-700,-150,1.4],[50,-600,-150,1.5]],
 crn:t=>{const l=lamp12(t),k=E(27.4,28.4,t)*(1-E(41.4,42,t));return{a:-.62+.1*sin((t-30)*1.55)*k,l:mix(150,190,k),hook:k>0?l:null,turn:sin(t)*k,load:k>0?H=>{lantern2(H[0],H[1]+92,1.5);line(H[0],H[1]+16,H[0],H[1]+28,K,6);lite(H[0],H[1]+60,170,'#ffcf5a',.8)}:null}},
 crew:(()=>{const o={},nap=(n,a,b,home,after)=>{o[n]=[[-3,home],[a,home,'sleep',3,1,{ns:1}],[b,home,'cheer',3,1],[b+2,after||home]]};o.us=[[-3,'drive'],[11,['loco',-40,0],'sleep',3,1],[19.4,'drive',0,3],[27,'drive']];nap('gb',10,22,['map',-30],'mapw');nap('eg',10.4,22.4,['map',50],'globe');nap('ng',11.6,19.8,['store',50],'chest');nap('pl',12,20,['store',-40],'shelf');nap('it',12.4,18,['kitch',40],'stove');nap('th',10.2,22.8,['kitch',-50],'dough');nap('de',13,18.6,['hosp',20],'bed');nap('jp',13.4,18.8,['hosp',-50],'cabin');nap('id',9.6,23.4,['sig',50],['sig',62]);nap('sa',12.8,19,['bunk',20],['hosp',-14]);
  o.tr=[[-3,'winch'],[12.6,['crane',-92],'sleep',3,1],[21.4,'winch',0,2],[41,'winch',0,3]];o.kr=[[-3,['crane',50,150]],[21.8,['crane',50,150],'point',2,1],[31,['crane',60,150],'point',2,1],[41,['crane',50,150],'cheer',3,1]];o.ca=[[-3,['^loco',-60],'wave',3,-1],[5,['^loco',-60],'scared',1,-1],[13.8,['^loco',-60],'sleep',3,-1],[20,['^loco',-60],'cheer',3,-1]];
  o.co=[[-3,()=>[wx(PX12),gy(wx(PX12))-330],'tray',3,-1],[14.8,['^kitch',-20],'tray',3,-1,{dt:.9,jump:120,ns:1}],[17.4,['kitch',10],'tray',3,1],[18.8,['hosp',0],'tray',3,1],[20.4,['kitch',10],'tray',3,-1],[21.6,['map',0],'tray',3,-1],[43,['kitch',0],'tray',3,1]];o.ar=[[-3,()=>[wx(PX12+70),gy(wx(PX12+70))-330],'cheer',3,-1],[15.1,['^kitch',60],'cheer',3,-1,{dt:.9,jump:120,ns:1}],[22.4,['^store',-20],0,2,-1],[26,['^store',-20],'cheer',3,-1],[43,['kitch',70],'tea',3,-1]];o.se=[[-3,['bunk',-54],'sleep']];o.in=[[-3,'stoke'],[11.6,['loco',-84,0],'sleep',3,-1],[19.6,'stoke',0,3]];o.ph=[[-3,['bunk',8],'tea',3,1],[9.8,['bunk',10],'sleep',3,-1],[23,['bunk',10],'cheer',3,-1]];return o})(),
 horde:[{from:-3,to:3,gap:.8,on:['sig','bunk'],orb:.8,hold:2},{from:12,to:24,gap:.55,mix:[0,1,2,3],on:['sig','bunk','map'],orb:.2,v:260,far:800},{from:28,to:36,gap:1.3,way:'glide',on:['map','bunk'],orb:.8,hold:2}],
 fight:[[21.8,'bonk','store',18,-1,['mx','fr','br'],{k:1,ta:14,close:2.1,lead:2.0,tail:1.0}]],
 warn:[[9.2,'IT TOOK OUR LIGHT!',0,890],[13.4,'DO NOT FALL ASLEEP!',0,890]],
 lines:[[3.6,'ca','What a pretty butterfl... no.',1.9],[7.2,'id','It likes our lamp too much.',1.8],[11.2,'th','I feel... so... sleepy.',1.8],[16,'co','COFFEE! Hot COFFEE!',1.8],[19.6,'us','I am AWAKE. I am VERY awake.',1.9],[22.2,'ar','It loves lamps, right?',1.3],[24,'ar','Then CATCH!',1.2],[27.2,'tr','More light? Coming up!',1.6],[32.6,'gb','Water tower, dead ahead!',1.8],[36.6,'tr','Follow the nice lamp...',1.8],[43.4,'co','Who wants a second cup?',1.7],[46.4,'us','Me. Me. Me. And me.',1.7]],
 shake:[[9.1,12],[39.2,22],[25.3,6]],dark:t=>.36*(1-E(42,46,t)),
 lamps(t){const l=lamp12(t),s=at('sig',0,-250),m=mothAt(t);return[[360,-150,430,.9,'#ffd87a'],...(SIG?[[s[0],s[1],330,.9,'#3aff9a']]:[]),...(t>27.4&&t<42?[[l[0],l[1]+60,480,1,'#ffcf5a']]:[]),[m[0],m[1],t<41?330:1,.7,''],...CARS.filter(k=>k!=='sig').map(k=>[...at(k,0,-110),210,.85,''])]},
 far(t){},behind(t){// a little station with a platform: coffee and football are waiting there
  const x=wx(PX12),y=gy(x)-40;if(abs(x-cam.x)<1500){for(const u of [-70,110]){box(x+u,y-290,20,290,WK,K,5,3)}line(x-60,y-10,x+116,y-270,K,14);line(x-60,y-10,x+116,y-270,WD,8);box(x-110,y-296,270,20,WD,K,5,4);box(x-120,y-430,290,22,RD,K,5,6);for(const u of [-104,146])box(x+u,y-410,12,116,'#fff0c4',K,4);label('COFFEE',x+25,y-446,34,'#ffe08a',K,8,'center',F1)}
  // the water tower
  const X=wx(TW12());if(abs(X-cam.x)<1700){const y=gy(X)-46;for(const u of [-90,70]){line(X+u,y,X+u*.7,y-330,K,22);line(X+u,y,X+u*.7,y-330,WK,13)}line(X-80,y-60,X+60,y-280,K,13);line(X-80,y-60,X+60,y-280,WD,7);box(X-130,y-560,260,240,hor(X-130,260,'#c8804a','#8a4e2a','#5e331e'),K,7,8);for(let i=0;i<5;i++)box(X-133,y-540+i*46,266,9,'#4a4a5a',K,3);poly([X-150,y-556,X,y-640,X+150,y-556],TL,K,7);label('WATER',X,y-440,46,'#fff0c4',K,10,'center',F1);if(t>WT){const q=t-WT;for(const [u,v] of [[-30,-400],[40,-450]]){dot(X+u,y+v,20,'#1a2a3a',K,4);curve([X+u,y+v,X+u+60,y+v+60+40*q,X+u+100,y+v+330],K,46,.5);curve([X+u,y+v,X+u+60,y+v+60+40*q,X+u+100,y+v+330],'#8fdcff',36,.5);curve([X+u,y+v-6,X+u+52,y+v+60+40*q,X+u+90,y+v+330],'#ffffffcc',9,.5)}}}},
 mid(t){const p=mothAt(min(t,WT));if(t>2.4&&t<44){const q=max(0,t-WT);const hold=t>9&&t<24.6,x=q?p[0]-(DISTat(t)-DISTat(WT))*.9:p[0],y=q?(q<.5?p[1]:min(gy(x)+30,p[1]+620*(q-.5)**2)):p[1],m=at('sig',0,-300),s=.92;const hk=E(8.7,9.2,t)*(1-E(24.3,24.8,t)),feet=hk>0?[0,1,2,3,4,5].map(i=>{const d=i%2?1:-1,h=floor(i/2);return[mix(d*(46+22*h)+6*sin(t*5+i),(m[0]-p[0])/s+d*18,hk),mix(92+20*h+8*sin(t*6+i*2),(m[1]-p[1])/s-20+i*13,hk)]}):null;
   if(!q)powder(p[0],p[1]+60,hold?1:.5,hold?1500:420);dustwing(x,y,{s,f:q?(q<.5?.3:.9*sin(t*17)*(y<0?1:.2)):sin(t*(hold?8:12)),a:feet,wet:q>0?1:0,hurt:q>0?1:0,rot:q?-.5*E(0,.5,q):.12*sin(t*2.2),look:t>28?[clamp((lamp12(t)[0]-p[0])/200,-.8,.8),.6]:[0,.3]})}
  if(t>=WT&&t<WT+1.6){const q=t-WT;for(let i=0;i<26;i++){const a=rand(i*3)*TAU,v=300+300*rand(i*7);dot(p[0]+cos(a)*v*q-SPD*q*.6,p[1]+sin(a)*v*q+700*q*q,15*(1-q/1.7)+3,'#9fe4ff',K,3)}}tooth(WT,p[0]+40,-560,'SPLASH!','#9fe4ff');
  // the football with a lamp tied to it
  if(t>24.9&&t<27.4){const q=(t-24.9)/1.1,a=at('store',-40,-200),m=mothAt(26);const u=min(1,q),x=mix(a[0],m[0]+20,u),y=mix(a[1],m[1]-20,u)-160*sin(u*PI)+(q>1?500*(q-1)**2:0);dot(x,y,19,'#fff',K,4.4);poly([x-7,y-5,x+7,y-5,x+4,y+8,x-4,y+8],K);lite(x,y,120,'#ffe07a',.9);if(q>.98&&q<1.2)star(x,y-30,20,t)}
  for(const n of ['us','it','de','jp','pl','ng','tr','gb'])if(0){}},
 sfx:[[3,'n_swarm'],[5.4,'eerie'],[9.1,'thud'],[9.3,'n_switch'],[10.4,'n_heart'],[12.6,'pfft'],[14.8,'whoosh'],[16,'bell'],[18,'splash'],[19.6,'engine'],[24.9,'n_hit'],[25.9,'n_hit'],[26,'screech'],[27.6,'winch'],[30,'poweron'],[31,'n_swarm'],[33,'n_swarm'],[35,'n_swarm'],[WT,'mega'],[WT+.1,'splash'],[40.6,'splash'],[41.6,'win']]})
const PX12=5350,TW12=()=>S.lv.tw??=(()=>{const l=lamp12(WT)[0]-40;return l+distT(S.lv,WT)})()
// ---------- 13 ----------
const chute=(t)=>{const k=E(27,27.8,t)*(1-E(37.4,38,t));if(k<=0)return;const a=at('sig',-112,-170),b=at('sig',-112,-60),X=a[0]-470+12*sin(t*5),Y=a[1]-120+16*sin(t*3.3),R=230*k*(1+.03*sin(t*21));for(const q of [-1,-.5,0,.5,1]){const u=[X+40*(1-q*q),Y+q*R];line(...(q<0?a:b),...u,K,7);line(...(q<0?a:b),...u,'#e8d8a8',3.4)}
 c.save();c.beginPath();c.moveTo(X+30,Y-R);c.bezierCurveTo(X-R*1.15,Y-R*1.05,X-R*1.15,Y+R*1.05,X+30,Y+R);c.bezierCurveTo(X-20,Y+R*.5,X-20,Y-R*.5,X+30,Y-R);c.closePath();c.fillStyle=CR;c.fill();c.clip();for(let i=0;i<5;i++)if(i%2===0){const y0=Y-R+i*R*.4;poly([X+60,y0,X-R*1.2,Y+(y0-Y)*.7,X-R*1.2,Y+(y0+R*.4-Y)*.7,X+60,y0+R*.4],RD)}c.restore();c.beginPath();c.moveTo(X+30,Y-R);c.bezierCurveTo(X-R*1.15,Y-R*1.05,X-R*1.15,Y+R*1.05,X+30,Y+R);c.bezierCurveTo(X-20,Y+R*.5,X-20,Y-R*.5,X+30,Y-R);c.closePath();paint(null,K,7);push(X-R*.5,Y,0,1.3);box(-24,-20,48,40,'#3f7fd0',K,4,3);pop()}
const lean13=t=>E(29.6,30.2,t)*(1-E(33.6,34.4,t))
LV.push({num:'13',title:'NO BRAKES',L:13,dur:46,pal:'snow',scene:'high',news:['za'],join:{za:6.6},v:[[-4,420],[5,420],[14,900],[27,980],[29,860],[36.6,260],[46,360]],sheer:t=>.12*E(4.6,8,t)*(1-E(33,37,t)),brk:t=>t<8?0:t<12.3?.25+.12*sin(t*20):0,roll:t=>.045*lean13(t),camslope:1,
 cam:[[0,-700,-190,1.0],[4,-1400,-150,1.25],[7.4,-1560,-140,1.5],[12.6,-1520,-130,1.75],[15.4,-300,-150,1.1],[19,-780,-140,1.5],[23,-800,-190,1.2],[26.2,-2000,-210,.95],[28.4,-2000,-210,.95],[30,-900,-190,.92],[34,-900,-190,.95],[38,-860,-140,1.4],[42,-800,-140,1.6],[46,-760,-150,1.4]],
 pst:t=>{const q=-.075*lean13(t),o={};for(const k of ['loco',...SEQ.map(s=>s[0])])o[k]={rot:q+.004*sin(t*50)*E(10,14,t)*(1-E(30,36,t)),dy:-7*lean13(t)};o.store={...o.store,open:t>22.9?1:0,empty:t>20.6?1:0};o.map={...o.map,torn:2};return o},
 crew:{za:[[-3,t=>[mix(-2600,-1750,E(2.4,6.2,t)),gy(-1750)+40],0,3,1,{ns:0}],[6.3,['^bunk',-40],'cheer',3,1,{dt:.7,jump:120,ns:1}],[7.8,'bunkl',0,2],[12.4,['bunk',20],0,1,1,{}],[15.4,['bunk',0],0,1,-1],[26.4,['sig',-60],'tug',2,-1],[34.6,['sig',-60],'cheer',3,-1]],
  us:[[-3,'drive'],[8,'drive',0,1],[30,'drive',0,2],[37,'drive',0,3]],pl:[[-3,'shelf'],[17,['store',-60],'crate',2,-1],[20.8,['store',-60],'cheer',3,-1],[23,['store',-50],'scared',1,1],[36.8,['store',-60],'cheer',3,1]],ng:[[-3,'chest'],[17,['store',10],'crate',2,-1],[20.8,['store',20],0,1,1],[23,['store',30],'scared',1,-1],[37,['store',20],0,0,-1]],mx:[[-3,'f2'],[14,['^store',-60],'scared',1,-1],[21.4,['kitch',-90],'scared',1,-1],[36.8,['store',76],'point',0,-1]],
  ca:[[-3,['^loco',-60],'wave',3,-1],[8.4,['^loco',-60],'scared',1,1],[30,['^loco',-60],'brace',2,-1],[36.8,['^loco',-60],'cheer',3,-1]],tr:[[-3,'winch'],[25.4,['sig',-20],'tug',2,-1],[36.8,['sig',-20],'cheer',3,-1]],se:[[-3,['bunk',-54],'sleep'],[25,['bunk',-54],'cheer',3,-1]],sa:[[-3,['bunk',-20],'tea'],[24.4,['sig',30],'tug',2,-1],[37,['sig',30],'cheer',3,-1]],ar:[[-3,'bunkl'],[7.2,['bunk',84],0,0,-1],[14,['bunk',80],'scared',1,-1]],it:[[-3,'stove'],[30,['kitch',-60],'brace',2,-1],[35,'stove']],de:[[-3,'bed'],[30,['hosp',-60],'brace',2,-1],[35,'bed']],gb:[[-3,'mapw'],[29.6,['map',-40],'brace',2,-1],[35,'mapw']]},
 look:(n,t)=>lean13(t)>.3&&!['us'].includes(n)?{tilt:-.28}:undefined,
 horde:[{from:-3,to:4,gap:.8,on:['sig','bunk'],orb:.7,hold:2},{from:9,to:30,gap:.55,way:'ahead',mix:[0,1,2,3,0],far:2000},{from:14,to:20,gap:1.2,mix:[0,1],on:['store','crane'],orb:.2,v:300}],
 throws:['snow'],fight:[[40.2,'bonk','crane',-26,-1,['tr','kr'],{k:0,two:1,close:2}]],
 warn:[[12.4,'NO BRAKES!',0,320],[22.8,'THE ROOF!',0,320],[29.7,'CURVE! LEAN!',0,320]],show:[[27.8,'TEAPOT TOWEL PARACHUTE','two bed sheets and hope',null]],
 lines:[[3.4,'za','Hello! I fix brakes!',1.7],[8.6,'us','Good. Please do. NOW.',1.7],[13.2,'za','I fixed it off.',1.8],[17.4,'pl','Throw out the heavy things!',1.8],[20.4,'ng','Not the apples!',1.4],[24.8,'se','I was sleeping on those sheets.',2],[31.2,'gb','LEAN! Lean, you lovely people!',2],[37.8,'mx','I liked that roof.',1.8],[41.2,'gb','Next on the map: a very dark hole.',2.3]],
 shake:[[8.4,4],[12.3,12],[22.9,20],[27.4,16],[29.8,10],[33.6,14]],
 back(t){chute(t)},
 mid(t){// sparks fly from every wheel while the brakes hold
  if(t>8&&t<12.3||t>28&&t<36)for(const k of ['loco',...CARS])for(const dx of [-70,70]){const p=at(k,dx,4);for(let i=0;i<4;i++){const q=rand(F+i*7+dx);line(p[0]-10-90*q,p[1]-40*q*rand(F+i),p[0]-30-130*q,p[1]-52*q*rand(F+i),i%2?'#ffe07a':'#ff9a3a',4)}if(F%3===0)lite(p[0]-20,p[1],50,'#ffb04a',.7)}
  // the brake wheel in South Africa's hands
  if(t>12.4&&t<26.4){const w=S.spot('za');if(w){push(w.x+30,w.y-34,.2*sin(t*6));dot(0,0,19,null,K,10);dot(0,0,19,null,RD,6);for(let i=0;i<3;i++)line(0,0,19*cos(i*TAU/3),19*sin(i*TAU/3),K,5);dot(0,0,5,BS,K,2);pop()}}
  if(t>5&&t<6.4){const w=S.spot('za');if(w){line(w.x-46,w.y+4,w.x+46,w.y+4,K,11);line(w.x-46,w.y+4,w.x+46,w.y+4,'#ff8a3a',6)}}
  // cargo goes overboard
  for(let i=0;i<9;i++){const q=t-17.8-i*.33;if(q<0||q>2.4)continue;const p=at('store',-130,-90),x=p[0]-(SPD*.5+80)*q,y=min(gy(x)+44,p[1]-190*q+640*q*q);push(x,y,q*6);i%3===1?dot(0,0,13,'#d8432e',K,4):i%3?crate(0,14,34):box(-22,-16,44,32,'#4a86c8',K,4,4);pop()}
  // the store roof takes off, old cart and all; the cart stays on its rope
  if(t>22.8&&t<25.6){const q=t-22.8,p=at('store',0,-190);push(p[0]-(420+SPD*.35)*q,p[1]-420*q+210*q*q,-q*3.1);box(-126,-10,252,17,'#4b7a4a',K,6,5);for(const x of [-104,104])box(x-9,6,18,70,'#8a5230',K,4);box(-90,-42,56,32,'#c8442e',K,4.4,5);pop()}bits(22.9,...at('store',0,-180),16,[WD,'#8a5230','#4b7a4a'],{plank:1,v:460,drag:400});tooth(27.5,-2100,-430,'FWOOMP!')},
 wx:t=>({flakes:1}),sfx:[[3.4,'whistle'],[8.1,'grind'],[9.6,'grind'],[11,'grind'],[12.3,'n_snap'],[13.4,'wind'],[16,'wind'],[18,'whoosh'],[19,'whoosh'],[20,'whoosh'],[22.9,'crash'],[23.2,'wind'],[27.4,'boom'],[28.4,'grind'],[29.8,'creak'],[31,'grind'],[33,'grind'],[35,'grind'],[37,'pfft'],[38,'steam']]})
// ---------- 14 ----------
const wake14=36.2
LV.push({num:'14',title:'SHHH!',L:14,dur:44,pal:'night',scene:'high',v:[[-4,420],[4.4,420],[9,120],[33,105],[37.4,460],[44,620]],tun:[[1250,8650]],nolamp:1,sig:t=>t<4.4?'g':0,fire:t=>t<5?1:.25,
 cam:[[0,60,-190,1.15],[4.4,-100,-190,1.1],[8.4,-900,-250,.95],[12,-1500,-190,1.4],[16,-520,-170,1.7],[21.6,-540,-130,2.1],[25.4,-520,-210,1.3],[29,-560,-230,1.5],[33.6,-700,-200,1.05],[37,-900,-190,.98],[41,-500,-190,1.0],[44,-400,-190,1.05]],
 pst:t=>({nolight:1,loco:{beam:t<4.6||t>36.6?1:.12}}),
 crew:(()=>{const o={};const sh=(n,p)=>{o[n]=[[-3,p],[5,p,'hush',1,1],[36.6,p,'scared',1,-1]]};sh('gb',['map',0]);sh('eg',['map',60]);sh('pl',['store',-60]);sh('ng',['store',10]);sh('mx',['store',66]);sh('de',['hosp',20]);sh('jp',['hosp',-50]);sh('br',['kitch',0]);sh('ca',['^loco',-60]);sh('id',['sig',50]);sh('za',['sig',-10]);sh('ph',['bunk',10]);sh('ar',['bunk',76]);sh('co',['^kitch',60]);sh('vn',['^map',0]);sh('au',['^bunk',-40]);sh('kr',['crane',50,150]);sh('fr',['^hosp',-20]);
  o.us=[[-3,'drive'],[5,'drive',0,1],[36.4,'drive',0,2]];o.th=[[-3,['kitch',-60],'tray',0,1],[5,['kitch',-60],'tray',1,1],[17.4,['kitch',-10],'tray',1,1],[21.4,['kitch',-10],'reachout',1,-1],[23,['kitch',-10],0,1,1],[36.6,['kitch',-40],'scared',1,-1]];o.it=[[-3,'stove'],[5,['kitch',70],'hush',1,-1],[21.8,['kitch',56],'scared',1,-1]];o.se=[[-3,['bunk',-54],'sleep'],[14.8,['bunk',-54],'sleep']];o.sa=[[-3,['bunk',-14],'hush',1,-1]];return o})(),
 lines:[[2.9,'gb','Two kilometres. Then daylight.',1.8],[5.8,'us','Lamps out. Nobody move.',1.8],[9.4,'ca','Do. Not. Look. Up.',2],[13,'se','ZZZZZ... ZZZZZ...',2],[17.2,'th','I will just move this pan.',2],[25.2,'it','Oh no. Oh no no no.',1.7],[31.2,'gb','...Splendid.',1.6],[37,'us','That is NOT our whistle.',1.9],[40,'id','They are running AWAY from it.',2]],warn:[[22,'CLANG!',0,340]],
 shake:[[21.9,16],[36.2,12],[38.4,8]],
 dark:t=>.5*E(3.6,5.4,t)*(1-E(41,43,t)),lamps(t){return[...['loco',...CARS].map(k=>[...at(k,k==='loco'?-56:0,-110),240,.92,'#ffcf7a']),[400,-150,t<4.6||t>36.6?520:180,.9,'#ffe9a0'],...(t>36&&t<44?[[cam.x-1000/cam.z,-240,700*E(36,40,t),1,'#5affa0']]:[])]},
 behind(t){// hundreds of them, hanging from the beams like bats
  const w=max(0,t-wake14),[x0,x1]=edgeX(140);span(max(1330+S.lv.X0,x0+DIST),min(8570+S.lv.X0,x1+DIST),78,(i,X)=>{const x=X-DIST+30*rand(i*3),y=-452+34*rand(i*7),blink=t>22.3&&t<30&&i%5===0;if(w>.35+.5*rand(i))return;push(x,gy(x)+y,PI+.05*sin(t*1.2+i));zom([0,1,2,0][i&3],i,.1,blink&&t>22.6&&t<27.6+rand(i)*2?'stand':'sleep',{d:i%2?1:-1,s:.95});pop();if(i%9===0){const q=(t*.35+rand(i))%1;push(x+14,gy(x)+y+110-40*q);alpha(1-q);label('z',0,0,34,'#cfe0ff',K,6);pop()}});
  span(max(1330+S.lv.X0,x0+DIST),min(8570+S.lv.X0,x1+DIST),150,(i,X)=>{if(w>.3)return;const x=X-DIST+40*rand(i*5);push(x,gy(x)-34);zom([0,2,1][((i%3)+3)%3],i+2,.1,'sleep',{d:i%2?1:-1});pop()})},
 mid(t){// one pan
  if(t>20.9&&t<24.4){const p=at('kitch',18,-96),q=t-20.9,fl=at('kitch',18,-50)[1];const y=q<1?p[1]-20+ (fl-p[1]+14)*q*q:fl-6-30*abs(sin((q-1)*9))*exp(-(q-1)*2.6);push(p[0]+18*q*(q<1?0:1),y,q<1?q*5:.3*sin((q-1)*26)*exp(-(q-1)*1.6));dot(0,0,19,'#5d6478',K,4,8);line(17,0,40,-3,K,9);line(17,0,40,-3,'#5d6478',4);pop();if(t>21.9)wave(21.9,p[0]+10,fl,'#ffe9a0',800,1.6)}
  const p=at('bunk',-54,-120);for(let i=0;i<3;i++){const q=(t*.6+i/3)%1;if(t<20||t>31){push(p[0]+30*q,p[1]-70*q,0,.6+.6*q);alpha((1-q)*.9);label('Z',0,0,40,'#fff',K,7);pop()}}
  // then something behind them all blows its whistle, and every zombie in the tunnel runs
  if(t>wake14){const w=t-wake14;for(let i=0;i<54;i++){const X=-2300+i*66+60*rand(i),v=520+260*rand(i*3),x=X+v*max(0,w-.5-.5*rand(i))-0*w,dr=min(1,w/.5),lane=[52,84,-44][i%3],y=mix(gy(x)-330,gy(x)+lane,dr*dr);if(abs(x-cam.x)>1150/cam.z)continue;push(x,y);zom([0,1,2,4][i&3],i,t*3.4+i*.3,'run');pop()}wave(36.1,-2400,-200,'#7affb0',2600,2.4,-.9,.9)}},
 sfx:[[1.4,'n_heart'],[5.2,'n_switch'],[8,'drip'],[10.4,'drip'],[13,'pfft'],[15,'pfft'],[18.6,'n_heart'],[20,'n_heart'],[21.9,'n_glass'],[22.05,'crash'],[23,'n_heart'],[24,'n_heart'],[25,'n_heart'],[27,'eerie'],[30.6,'pfft'],[36.1,'rocket'],[36.3,'roar2'],[37.4,'screech'],[38.4,'thud'],[39,'engine'],[42,'whistle']]})
// ---------- MAX · THE MIDNIGHT LIMITED ----------
const VMAX=[[-4,520],[26,520],[28,430],[32,500],[58,560],[62,640],[74,600],[78,400],[86,360]]
const M0={dur:86,v:VMAX},DM=t=>distT(M0,t)
const XSW=DM(63.4)+470,XBR=DM(67)+560,XBE=DM(74.6)-500 // the switch, the hole in the hills, its other side
const BK=[[3,-3700],[9.6,-1750],[14,-1150],[20,-760],[27,-1080],[31.8,-1080]]
const bossX=t=>t<32?keyed(BK,t,1)+16*sin(t*1.3):t<39?-1080-(DM(t)-DM(32)):t<52?mix(-1080-(DM(39)-DM(32)),-1900,E(39,45,t)):t<62?mix(-1900,150,E(52.4,59.5,t)):150+50*sin((t-62)*2)*(1-E(65,66,t))
const branch=X=>-150*E(XSW+40,XSW+1000,X)
const cartX=t=>t<52.4?-838:t<63.2?mix(-838,560,E(52.4,55.8,t)):t<70?mix(560,820,E(63.2,66,t)):mix(820,430,E(70,73,t))
const cartY=t=>{const x=cartX(t),X=x+DM(t),k=E(XSW+20,XSW+760,X);return gy(x)-86*(1-k)-(t<51.4?0:0)}
const lift=t=>{const p=at('store',66,-60),q=E(47.6,49.4,t),r=E(49.4,51.6,t),x=mix(p[0],-838,r);return[x,p[1]-112*sin(clamp(q*.5+r*.5,0,1)*PI)+(gy(-838)-86-p[1])*r]}
const drawCart=(x,y,a=0,ball0,mood=2)=>{push(x,y,a);small(cart);if(ball0){const p={x:-46,y:-47,k:'act',act:0,mood,st:0,d:1,hands:()=>{const a=pumpA(),g=l=>[(3-l*cos(a))*CS,7+(-114-l*sin(a)-7)*CS];return[g(34),g(20)]}};crewBall('ca',p,{gear:'goggles'})}small(cartPump);pop()}
const bfall=t=>max(0,t-68.7)
function limited(t,deep){if(t<2.6||t>75)return;const f=bfall(t);if(!!deep!==t>67.4)return;const x=bossX(t)+(f>0?(DM(68.7)-DM(t))*.55:0),X=x+DM(t),red=t>32&&t<38.6;
 const gap=X>XBR,air=t>67.4&&f<=0;const y0=gy(x)-86+branch(X),y=f>0?y0+(f<.9?0:760*(f-.9)**2):y0;
 const crn=t>27&&t<31.6,k=E(27,27.8,t)*(1-E(31,31.6,t)),ct=crn?craneTip():null,s=1;const o={s,ph:red?.2:t*(f>0?4.4:2.0),still:red,red,jaw:t<9?.3:red?.15+.1*sin(t*3):t>57&&t<66?.35+.6*abs(sin(t*4.4)):f>0?.9:.35+.25*sin(t*3),n:3,look:t>56?[.8,.3]:[.4,.6],hurt:f>.2?1:0,rot:f>.9?.42*E(.9,1.8,f):.02*sin(t*2)};
 if(ct)o.a=[undefined,[mix(330,(ct[0]-x)/s,k),mix(-380,(ct[1]-y)/s,k)]].map((v,i)=>v||[60,-560]);if(t>37&&t<39)o.a=[[mix(-140,240,E(37.6,38,t)),-560+60*E(37.6,38,t)],[330,-360]];if(f>0)o.a=[[160+40*sin(t*17),-560],[300+40*sin(t*17+2),-420]]
 if(red)for(let i=0;i<3;i++)jet(x+60+i*30,y-460,-PI/2,.6,130);lite(x+150,y-240,520,red?'#ff4a3a':'#5affa0',.4);midnight(x,y,o)
 if(f>.1&&f<1.2)tooth(68.8,x+160,y-560,'...?','#7affb0')}
LV.push({num:'MAX',title:'THE MIDNIGHT LIMITED',L:15,dur:86,pal:t=>t<71.9?'blood':'ember',scene:'high',tr2:1,r2end:XSW+60,xfire:[16.7,17.4,18,18.7,19.5].map(t=>[t,'f1']),boss:{name:'THE MIDNIGHT LIMITED',hp:[[3.4,1],[31,1],[33,.8],[38,.8],[64,.72],[68.8,.5],[71.8,.1],[72.4,0]]},v:VMAX,br:[[XBR,XBE]],
 cam:[[0,-1500,-200,1.0],[4,-2100,-220,.95],[9.4,-1500,-230,.95],[14.4,-900,-250,1.0],[19,-420,-250,1.05],[23.4,100,-200,1.15],[26.4,-860,-260,1.15],[31,-1100,-260,1.05],[33.6,-1600,-220,1.0],[37.4,-2100,-230,1.0],[39.4,-1600,-230,1.15],[42.6,-1180,-150,1.7],[46.6,-740,-130,1.9],[49.4,-800,-220,1.25],[52.2,-820,-200,1.4],[54.6,160,-190,1.05],[60,260,-210,1.15],[64,460,-190,1.25],[66.4,420,-220,1.0],[69,420,-200,.95],[71.4,380,40,.9],[74.4,300,-160,1.2],[78,-300,-190,1.0],[82,-840,-200,.88],[86,-840,-200,.88]],
 pst:t=>{const k=E(27,27.8,t)*(1-E(31,31.6,t));return{crane:{rot:-.09*k+.04*k*sin(t*15),dy:-16*k},store:{open:1,empty:1,nocart:t>47.6?1:0},loco:{}}},
 crn:t=>{if(t>47.2&&t<52){const l=lift(t),r=E(49.2,51.6,t)*(1-E(51.7,52,t)*0),e=1;return{a:mix(-.62,mix(-.42,-.7,r),e),l:mix(150,mix(312,172,r),e),hook:[l[0],l[1]-110],turn:t*2,load:H=>{for(const u of [-60,60])line(H[0],H[1]+14,H[0]+u,H[1]+66,K,8),line(H[0],H[1]+14,H[0]+u,H[1]+66,'#ffce5a',4);if(t<50.4)drawCart(H[0],H[1]+110,.05*sin(t*3),1,1)}}}if(t>45.9&&t<=47.2){const e=E(45.9,47.1,t),a=mix(-.62,-.42,e),l=mix(150,312,e),p=at('crane',34,-196),z=pod('crane')[2],g=lift(t);return{a,l,turn:mix(87.9646,94.4,e),hook:[mix(p[0]+l*cos(a+z),g[0],e),mix(p[1]+l*sin(a+z)+58+4*sin(t*2)*(1-e),g[1]-110,e)]}}const k=E(27,27.8,t)*(1-E(31,31.6,t));return{a:-.62-.16*k*(1+.3*sin(t*13)),l:150+18*k}},
 sig:t=>t<32?'g':t<38.4?'r':0,fire:1,whi:t=>E(23.4,23.6,t)*(1-E(24.6,25,t)),
 crew:(()=>{const o={},ch=(n,p,q=p)=>{o[n]=[[-3,p],[72.6,q,'cheer',3,1]]};o.us=[[-3,'drive',0,1],[23,'drive',0,2],[33,'drive',0,3],[39,'drive',0,1],[72.6,'drive',0,3]];
  o.ca=[[-3,['^loco',-60],'scared',1,-1],[33.4,['^loco',-60],'cheer',3,-1],[38.8,['^loco',-60],'scared',1,-1],[41.4,['^hosp',0],0,2,-1],[42.8,t=>{const p=at('store',66,-60);return[p[0]-46,p[1]-47]},'point',2,1,{ns:1}],[74.2,t=>[cartX(t)-40,gy(cartX(t))-47],'cheer',3,-1,{cut:1,ns:1}]];
  o.id=[[-3,['sig',62],'point',1,-1],[30.8,'sigl',0,2],[36,'sigl',0,3],[38.6,['sig',40],'scared',1,-1],[72.6,['sig',50],'cheer',3,1]];o.za=[[-3,'sigl',0,1],[30.4,['sig',-40],'point',2,1],[33.4,['sig',-40],'cheer',3,-1],[38.6,['sig',-40],'scared',1,1],[72.6,['sig',-30],'cheer',3,1]];
  o.tr=[[-3,'winch',0,1],[27.2,'winch',0,2],[33.6,['crane',-92],'cheer',3,-1],[39,'winch',0,1],[47,'winch',0,2],[72.6,'winch',0,3]];o.kr=[[-3,['crane',50,150],'scared',1,-1],[27,['crane',10,150],'brace',1,1],[33.6,['crane',50,150],'cheer',3,-1],[39,['crane',50,150],'point',1,-1],[47,['crane',50,150],'point',2,1],[72.6,['crane',50,150],'cheer',3,1]];
  o.gb=[[-3,'mapw',0,1],[33.6,['map',0],'cheer',3,-1],[39,'mapw',0,2],[66,['map',40],'point',2,1],[72.6,['map',20],'cheer',3,1]];o.eg=[[-3,'globe'],[12,['^map',30],'scared',1,-1],[33.6,['^map',30],'cheer',3,-1],[39.4,'globe',0,2],[72.6,['map',70],'cheer',3,1]];
  o.br=[[-3,['kitch',6],'scared',1,-1],[27.4,['store',-70],'tug',2,-1],[33.6,['store',-60],'cheer',3,-1],[40,['store',-70],0,1,1],[52.6,['^kitch',20],'cheer',2,1],[72.6,['kitch',10],'cheer',3,1]];o.mx=[[-3,'f2'],[40,['store',90],0,1,-1],[72.6,['store',60],'cheer',3,1]];o.fr=[[-3,'f1',0,2],[72.6,['^hosp',-20],'cheer',3,1]];o.vn=[[-3,'f3',0,2],[72.6,['^map',-20],'cheer',3,1]];o.au=[[-3,'f4',0,2],[72.6,['^bunk',-30],'cheer',3,1]];o.co=[[-3,'f5',0,2],[72.6,['^kitch',60],'cheer',3,1]];
  ch('pl',['store',-20]);ch('ng',['store',30]);ch('de',['hosp',30]);ch('jp',['hosp',-40]);ch('sa',['hosp',-86]);ch('it','stove',['kitch',60]);ch('th','dough',['kitch',-50]);ch('se',['bunk',-54]);ch('ph',['bunk',8]);ch('ar','bunkl',['bunk',70]);ch('in','stoke');return o})(),
 hide:(n,t)=>n==='ca'&&t>47.5&&t<74.2,spots:{ca:t=>t>47.5&&t<52?[lift(t)[0]-33,lift(t)[1]-64,40]:t>=52&&t<74.2?[cartX(t)-33,cartY(t)-64,40]:null},
 horde:[{from:11.6,to:30,gap:.9,way:'drop',mix:[0,1,2,0],on:['bunk','map','kitch','hosp','store'],hold:2.4},{from:8,to:31,gap:.8,mix:[0,1,2,3],on:['sig','bunk','map'],orb:.7,hold:3,v:260,far:900,stop:32.1,spr:.3,stopHow:'red',max:3},{from:40,to:62,gap:.8,mix:[0,1,2,4],on:['sig','bunk','map','crane'],orb:.8,hold:2,v:260,far:900}],
 fight:[[14.9,'shove','bunk',68,1,['ar','eg','gb'],{k:1,close:1.9,lead:2.2}],[21.2,'bonk','kitch',26,-1,['it','th'],{k:3,two:1,close:1.95,lead:2.4}],[25.4,'bonk','store',-20,1,['ng','pl'],{k:1}],[41.1,'bonk','sig',16,-1,['za','id'],{k:0}],[43.1,'bonk','bunk',22,-1,['se','ph'],{k:1}],[55.6,'bonk','hosp',-64,-1,['sa','de'],{k:0}],[58.6,'bonk','kitch',28,-1,['th','it'],{k:2}],[61.4,'shove','hosp',88,1,['jp','de'],{k:1}]],
 warn:[[9.6,'IT IS CATCHING UP!',0,890],[27.3,'IT HAS THE CRANE!',0,890],[38.6,'THE RED LAMP!',0,890],[58.4,'FASTER! FASTER!',0,890]],
 lines:[[5.4,'us','Another train? At midnight?',1.9],[8,'eg','That one has LEGS.',1.5],[12.4,'au','They are jumping over!',1.7],[17.2,'fr','It EATS the pancakes!',1.7],[21,'us','Louder. We need LOUDER.',1.8],[24.9,'us','...Its whistle is bigger.',1.9],[28.2,'tr','That is MY crane!',1.7],[30.3,'za','Wait. It is still a TRAIN!',1.7],[33,'id','RED! It has to STOP!',1.8],[35.3,'gb','Rules are rules. Splendid.',1.8],[40.6,'gb','Old line. Bridge is out.',2],[43,'gb','Somebody must throw the switch.',2.1],[45.4,'ca','I know a small, fast cart.',2.1],[50,'ca','Put me down! In FRONT of it!',1.8],[56,'ca','Hey! Midnight! TOO SLOW!',1.9],[60.8,'ca','Noodle arms... GO... GO!',1.9],[63.9,'ca','Goodbye!',1.2],[74.8,'us','Gotcha, buddy.',1.7],[77.4,'gb','Count! Everybody, count!',1.8],[80,'ca','...twenty-four, twenty-five.',2.1],[82.8,'us','Next stop: HOME.',2]],
 shake:[[10,8],[16,18],[19.6,18],[24.2,18],[27.2,20],[29.4,12],[31.4,12],[38.4,18],[53,6],[59,8],[60.4,8],[62,8],[64,16],[71.8,24]],flashes:[71.85],
 deep(t){limited(t,1);const q=t-71.8;if(q>0&&q<3){const x=300-300*q;for(let i=0;i<14;i++){const a=-PI/2+(i-6.5)*.2;puff(x+cos(a)*420*(1-exp(-2*q)),700+sin(a)*620*(1-exp(-2*q)),130+160*q,i,.95*(1-q/3))}lite(x,640,900,'#7affb0',1-q/1.2)}},
 behind(t){// the switch, the old line that bends away, and where it ends
  const sx=wx(XSW),k=E(64,64.25,t);if(sx<2300&&t<80){const S=P();const run=(f,x0,x1)=>{const A=[];for(let i=0;i<=26;i++){const x=mix(x0,x1,i/26);A.push(x,gy(x)-86+f(x+DIST-S0X()))}for(let i=0;i<A.length;i+=2)poly([A[i]-10,A[i+1]+14,A[i]+8,A[i+1]+14,A[i]+16,A[i+1]-13,A[i]-2,A[i+1]-13],'#5a3a2a',K,3);for(const [dy,w] of [[-9,4],[7,5.4]]){const p=A.map((v,i)=>i%2?v+dy:v);pathL(p,K,w+4.4);pathL(p,'#8a94a4',w)}};
   const e=wx(XBR);if(e>sx)run(branch,max(sx-20,cam.x-1300),min(e,cam.x+1500));const j=wx(XSW+780);run(X=>86*E(XSW+20,XSW+760,X),max(sx-20,cam.x-1300),j);
   if(e<cam.x+1500&&e>cam.x-1700){const y=gy(e)-86-150;for(const u of [-70,-20])line(e+u,y+20,e+u*1.6,y+180,K,20),line(e+u,y+20,e+u*1.6,y+180,'#5a3a2a',12);push(e-120,y-6);box(-9,-116,18,118,WK,K,5);box(-120,-206,240,92,'#fff0c4',K,6,6);label('BRIDGE OUT',0,-160,44,'#c8322a',null,0,'center',F1);pop();for(let i=0;i<4;i++){push(e+10+i*26,y+10+i*i*9,.5+i*.2);box(-14,-6,34,12,'#5a3a2a',K,3.6,2);pop()}}
   const y=gy(sx)-118;push(sx,y);box(-18,-10,36,16,'#4b5468',K,4,3);line(0,-6,mix(-46,46,k),-74,K,14);line(0,-6,mix(-46,46,k),-74,'#c4cede',8);dot(mix(-46,46,k),-76,13,RD,K,4);pop();sparks(64,sx,y-60,16,'#ffe07a',{v:360,drag:300});tooth(64,sx+60,y-170,'CLANG!')}
  limited(t,0);if(t>=50.4&&t<52){const l=lift(t);drawCart(l[0],l[1],.05*sin(t*3)*(1-E(51,51.6,t)),1,1)}if(t>=52&&t<63.9)drawCart(cartX(t),cartY(t),0,1,2)},
 back(t){if(t>=63.9&&t<71.4)drawCart(cartX(t),cartY(t),0,1,t>68?0:2)},
 mid(t){if(t>=71.4){const x=cartX(t);drawCart(x+(t>73?0:0),gy(x)-(t>73?14*exp(-(t-73)*3)*abs(sin((t-73)*12)):0),0,t<74.2,3)}
  toot(23.5,156,-250);tooth(23.5,120,-400,'TOOOT!');if(t>24&&t<26.6){const x=bossX(t);wave(24.1,x+150,-330,'#7affb0',2200,1.6);tooth(24.1,-180,-520,'WHOOOOO!','#7affb0')}
  // the old bell it throws at our lamp
  if(t>37.9&&t<38.5){const u=(t-37.9)/.55,m=at('sig',0,-280);push(mix(bossX(37.9)+240,m[0],u),mix(-560,m[1],u)-120*sin(u*PI),t*14);bell(0,0,40);pop()}sparks(38.42,...at('sig',0,-290),18,'#ff8a7a',{v:420});bits(38.42,...at('sig',0,-290),10,['#ff5a4a','#ffb0a0','#2a2c3c'],{v:300,drag:300});
  sparks(16,bossX(16)+240,-220,14);sparks(19.6,bossX(19.6)+240,-220,14);if(t>51.4&&t<52.2)sparks(51.6,-838,-80,12);tooth(71.9,420,-60,'BOOOOM!','#ffb04a')
  if(t>17&&t<21)for(const kk of [17.2,17.9,18.5,19.2,20]){const u=(t-kk+.5)/.5;if(u<0||u>1)continue;const a=stAt('f1'),x=bossX(kk)+150;push(mix(a[0]-40,x,u),mix(a[1]-60,-300,u)-110*sin(u*PI),t*13);dot(0,0,18,'#f0b04a',K,4,9);pop()}},
 dark:t=>t<71.9?.2:0,lamps(t){const m=bossX(t);return[[360,-150,520,.9,'#ffd87a'],[m+150,-330,620,1,''],...(SIG?[[...at('sig',0,-280),420,1,SIG==='r'?'#ff4a3a':'#3aff9a']]:[]),...['loco',...CARS].map(k=>[...at(k,0,-110),260,.9,'']),[cartX(t)+30,cartY(t)-70,300,t>47?.9:0,'']]},
 sfx:[[.6,'rocket'],[2.4,'eerie'],[4,'roar'],[7,'thud'],[8,'thud'],[9,'thud'],[10,'screech'],[13,'roar'],[16,'mega'],[17.3,'n_hit'],[18,'n_hit'],[19.6,'mega'],[23.5,'horn'],[24.1,'rocket'],[24.2,'roar2'],[27.2,'crash'],[28,'creak'],[29.4,'grind'],[31.4,'n_snap'],[32,'n_switch'],[32.1,'grind'],[33,'win'],[37.9,'whoosh'],[38.42,'n_glass'],[38.5,'poweroff'],[39.4,'roar2'],[41,'thud'],[46,'winch'],[47.6,'winch'],[49,'winch'],[50.4,'winch'],[51.6,'thud'],[53,'winch'],[55,'roar'],[57,'winch'],[58.6,'n_hit'],[59.8,'n_hit'],[61,'n_hit'],[62.2,'n_hit'],[64,'crash'],[64.2,'n_switch'],[66,'roar'],[68.8,'n_cough'],[69.6,'rocket'],[71.8,'mega'],[71.9,'boom'],[73,'n_hit'],[74,'win'],[79,'bell'],[83,'whistle']]})
const S0X=()=>S.lv.X0
// ---------- HOME ----------
const DH=1650
LV.push({num:'25',title:'MAPLE HAVEN',tag:'ALL',L:15,dur:25,pal:'home',scene:'town',nocard:1,nohud:1,nolow:1,v:[[-4,330],[1,330],[8,0],[60,0]],fix:[['mapleA',200,1.2,0,300],['tower',2300,1.1]],sig:'g',
 cam:[[0,-300,-190,.95],[5,-560,-170,1.0],[9,-1500,-150,1.45],[15.6,-150,-130,1.45],[18,-880,-120,1.22],[25,-880,-125,1.18]],
 pst:t=>({store:{open:1,empty:1,nocart:1}}),
 crew:(()=>{const o={};ALL.forEach((n,i)=>{const row=i%2,X=-1600+i*58,p=()=>[X,gy(X)+(row?112:152)];o[n]=[[-3,n==='us'?'drive':[['sig','bunk','map','crane','store','kitch','hosp'][min(6,floor(i/3.6))],n==='tr'?-90:((i%4)-1.5)*46],'wave',3,1],[8.2+i*.24,p,['cheer','wave','cheer','hug'][i%4],3,i%3?1:-1,{dt:.62,jump:70,ns:0}]]});return o})(),
 look:(n,t)=>({gear:n==='ca'?'goggles':undefined}),
 lines:[[4,'gb','Maple Haven. Exactly on the map.',2.1],[13,'ca','Twenty-five. All of us.',2],[16.4,'us','Where do we go next?',2]],
 cta:[17.6,'New survival every week!','SUBSCRIBE',7.2],
 behind(t){const x=wx(DH-400),y=gy(x)-40;push(x,y);box(-330,-230,660,232,vert(-230,232,'#ffe9b8','#e8b468'),K,8);for(const u of [-250,-110,110,250]){box(u-38,-180,76,100,'#8fd4ff',K,6,10);line(u,-180,u,-80,K,5)}box(-44,-190,88,190,'#8a3436',K,7,10);dot(28,-90,6,BS,K,2);poly([-390,-222,-260,-360,260,-360,390,-222],vert(-360,138,TL,TD),K,8);box(-60,-460,120,110,'#ffe9b8',K,7);poly([-84,-452,0,-540,84,-452],TL,K,7);dot(0,-404,36,'#fff',K,6);line(0,-404,0,-430,K,6);line(0,-404,20,-396,K,6);pop();
  
  for(let i=0;i<30;i++){const X=-1900+i*90;const yy=gy(X)-330-24*sin(i*.9);if(i<29)line(X,yy,X+90,gy(X+90)-330-24*sin((i+1)*.9),K,4);poly([X+20,yy,X+70,yy,X+45,yy+44],[RD,BS,TL,'#4a86c8'][i%4],K,3.6)}
  push(x-620,y);for(const u of [-150,150])box(u-9,-420,18,422,WK,K,5);box(-210,-520,420,110,vert(-520,110,'#1f8f88','#0c5054'),K,7,10);box(-199,-509,398,88,null,'#ffe08a',4,8);label('MAPLE HAVEN',0,-464,56,'#fff',K,10,'center',F1);pop();},
 mid(t){// platform
  const [a,b]=edgeX(40);poly([a,gy(a)+58,b,gy(b)+58,b,gy(b)+200,a,gy(a)+200],vert(gy(-700)+58,142,'#e0c090','#b08a58'),K,6);poly([a,gy(a)+58,b,gy(b)+58,b,gy(b)+72,a,gy(a)+72],'#fff0c4',K,4);span(a+DIST,b+DIST,120,(i,X)=>{const x=X-DIST;line(x,gy(x)+74,x-34,gy(x)+200,'#8a6a4466',5)})
  for(const n of S.crew){const w=where(n);if(t>8.2+ALL.indexOf(n)*.24-.05)crewBall(n,w,S.lv.look(n,t))}
  if(t>14.4){const k=E(14.4,14.9,t);push(-880,gy(-880)-330,0,k*(1+.02*sin(t*4)));plaque(-300,-62,600,124);label('25 / 25 SAFE',0,2,78,'#ffe08a',K,14,'center',F1);pop()}
  for(let i=0;i<60;i++){if(t<9)break;const x=-1900+((i*137)%2500),q=((t*.22+rand(i*3))%1);push(x+30*sin(t*2+i),gy(x)-640+860*q,t*3+i);box(-7,-4,14,8,[RD,BS,TL,'#4a86c8','#fff'][i%5],K,1.6);pop()}},
 hide:(n,t)=>t>8.2+ALL.indexOf(n)*.24-.05,
 sfx:[[1,'whistle'],[4,'grind'],[7.6,'steam'],[8.4,'n_door'],[9,'win'],[14.4,'card'],[17.6,'bell'],[20,'whistle']]})
// ===================== The opening, same pattern in every episode =====================
// about 4 s of real trouble (never a boss) > LEVEL 1 ? > LEVEL 10 ? > LEVEL 14 ? as black shapes > LEVEL MAX ? only eyes in the dark.
// A clip is [level index, start, seconds, {cam:q=>[x,y,zoom], badge:[text,x,y,delay], sil:'#rim', title, ask:[x,y], horde:1, eyes:()=>{}}]
let HCAM=null,SA=null,SB=null
function silh(lv,t,p){
 const m=ctxMain.canvas,k=min(1,1920/m.width),w=round(m.width*k),h=round(m.height*k),M=c.getTransform(),mn=c
 if(!SA||SA.width!==w){SA=createCanvas(w,h);SB=createCanvas(w>>2,h>>2)}
 const a=SA.getContext('2d'),b=SB.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,w,h);a.setTransform(M.a*k,M.b*k,M.c*k,M.d*k,M.e*k,M.f*k)
 a.save();c=a;DIM=1;train(lv,t,1)
 DIM=0;c=mn;a.restore();a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-in';a.fillStyle='#0c0508';a.fillRect(0,0,w,h)
 b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';b.clearRect(0,0,w,h);b.imageSmoothingQuality='high';b.drawImage(SA,0,0,w>>2,h>>2);b.globalCompositeOperation='source-in';b.fillStyle=SILO;b.fillRect(0,0,w,h)
 c.save();c.setTransform(m.width/1920,0,0,m.width/1920,0,0);c.globalCompositeOperation='lighter';for(const [r,al] of [[30,.07],[16,.11]])for(let i=0;i<8;i++){c.globalAlpha=al;c.drawImage(SB,r*cos(i*PI/4),r*sin(i*PI/4),1920,1080)}
 c.globalCompositeOperation='source-over';c.globalAlpha=.85;for(let i=0;i<8;i++)c.drawImage(SB,4*cos(i*PI/4),4*sin(i*PI/4),1920,1080);c.globalAlpha=1;c.drawImage(SA,0,0,1920,1080);c.restore()
 if(SILOZ){drawHorde(1);drawHorde(2)}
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
function plaque(x,y,w,h,col=['#1f8f88','#0c5054']){ // enamelled train sign: gold edge, cream line, two bolts
 box(x,y+6,w,h,'#12080a88',null,0,16);box(x,y,w,h,vert(y,h,'#ffe08a','#f0a82a','#b8741c'),K,5,16);box(x+7,y+7,w-14,h-14,vert(y,h,...col),K,3,11);c.save();c.beginPath();c.roundRect(x+9,y+9,w-18,h-18,9);c.clip();box(x,y,w,h*.44,'#ffffff1e');c.restore();for(const u of [x+17,x+w-17])dot(u,y+h/2,4,'#ffe08a',K,1.8)}
function cog(x,y,r,a=0){push(x,y,a);const q=[];for(let i=0;i<8;i++){const b=i*PI/4;for(const [u,z] of [[-.2,1],[-.14,1.28],[.14,1.28],[.2,1]])q.push(r*z*cos(b+u),r*z*sin(b+u))}poly(q,'#f0a82a',K,3.4);dot(0,0,r*.45,'#0c5054',K,3);pop()}
function hud(lv,o){
 if(o<=0)return;if(!clean){push(18,-150*(1-o));cog(38,80,25,DIST*.004);plaque(44,26,470,104);box(60,40,92,76,vert(40,76,'#fff2c4','#ffc23a'),K,3.4,10);label(lv.tag||'LEVEL',106,56,19,'#7a2a12',null,0,'center',F1);label(lv.num,106,88,lv.num.length>2?35:48,'#d8321e',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,166,63,lv.title.length>17?28:34,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',167,100,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-150*(1-o));plaque(1490,26,404,104);label('LEFT BEHIND',1516,58,24,'#ffe9b8',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1868,58,31,'#fff',K,6,'right',F1)
 {const u=sat((START[lv.i]+T-START[1])/(START[LV.length-1]-START[1]+10)),x0=1522,x1=1826,x=mix(x0,x1,u);line(x0,102,x1,102,K,9);line(x0,102,x1,102,'#6a4424',4);line(x0,102,x,102,'#ffd24a',4);for(let i=0;i<=15;i++)line(mix(x0,x1,i/15),96,mix(x0,x1,i/15),108,K,2.4);push(1851,100);poly([-15,-2,0,-17,15,-2],RD,K,3);box(-11,-2,22,15,CR,K,3);pop();push(x,97);box(-13,-8,18,13,'#a8dc26',K,2.6,3);box(2,-15,8,20,TL,K,2.6,2);dot(-8,6,3.6,'#fff',K,2);dot(5,6,3.6,'#fff',K,2);pop()}pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,74,['#8a2432','#430f1c']);label(b.name,1004,51,27,'#ffd9b0',K,6,'center',F1);box(646,70,716,16,'#1a0a12',K,3,7);if(h>.005)box(648,72,712*h,12,vert(72,12,'#ffb0a0','#ff3a4a','#b0123a'),null,0,5);pop()}}
}
// between two levels a carriage of the train rushes past the camera. k: 1 = it covers the picture; side -1 it is coming, 1 it is leaving
function carriage(k,side){if(k<=.001)return;const w=2500,x=side<0?-w*(1-k)-290:-290+w*(1-k);push(x,0);box(0,-20,w,1120,vert(-20,1120,TL,TL,TD),K,12);box(0,700,w,64,CR,K,8);box(0,722,w,18,BS,K,4);for(let i=0;i<6;i++){const u=60+i*405;box(u,130,330,440,K,null,0,54);box(u+10,140,310,420,vert(140,420,'#ffe9a0','#ffb04a','#d8702a'),BS,9,46);poly([u+20,150,u+110,150,u+60,300,u+20,420],RD,K,6);poly([u+310,150,u+220,150,u+270,300,u+310,420],RD,K,6);push(u+165,470);const n=ALL[(i*7+(S?.i??0)*3)%25];ball(n,0,60,82,1,{mood:3,ns:1});pop();box(u,552,330,26,WD,K,6,6)}for(let i=0;i<60;i++)dot(20+i*42,806,7,BS,K,3);box(0,980,w,120,TK,K,8);for(let i=0;i<9;i++){const u=130+i*290;dot(u,1050,108,'#3c3a4c',K,10);dot(u,1050,78,'#1f1c2c',K,5);for(let j=0;j<4;j++){const q=j*PI/4+T*9;line(u-74*cos(q),1050-74*sin(q),u+74*cos(q),1050+74*sin(q),'#ffce5a',12)}}pop()}
function levelCard(lv){
 if(T<.6&&lv.i>1)carriage(1-sat((T-.1)/.48)**1.6,1);if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#2a100cde');for(const y of [362,706]){box(0,y,1920,14,BS,K,4);for(let i=0;i<49;i++)box(i*40-((T*60)%40),y+16*(y<500?1:-1)-2,18,8,'#ffe08a55')}cog(150,540,92,T*.8);cog(1770,540,92,-T*.8);pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label('LEVEL '+lv.num,0,0,170,'#ffc93a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*230,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3,ns:1,gear:HATS[n]||0});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,(lv.boss?212:186)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#c23a2e','#7a1c1c']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5321e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5,z*.5);for(const e of [-1,1])for(const u of [-1,1]){const P=[e*p,u*(z-m),e*p,u*z,e*(p-m),u*z];pathL(P,K,15);pathL(P,BS,9);pathL(P,'#fff6ea',3)}pop()}}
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
const TV=(v,t,d)=>typeof v==='function'?v(t):v??d
function applyState(lv,t){ // everything about the train at one moment, worked out from the level
 T=t;L=lv.L;CARS=TV(lv.cars,t)||carsOf(L,lv.addCars,lv.cutCars);PST={...lv.pst?.(t)};if(L>=9)PST.map={torn:L>9?2:1,...PST.map};if(L>=14)PST.store={open:1,empty:1,...PST.store};for(const k in lv.build||{}){const b=lv.build[k];PST[k]={...PST[k],k:sat((t-b)/.6)}}
 DISTat=q=>lv.X0+distT(lv,q);DIST=DISTat(t);SPD=spdT(lv,t);BR=(lv.br||[]).map(b=>[b[0]+lv.X0,b[1]+lv.X0]);FIX=(lv.fix||[]).map(f=>[f[0],f[1]+lv.X0,f[2],f[3],f[4]]);SCN=TV(lv.scene,t,'wood');HILLK=TV(lv.hillk,t,1);SHEER=TV(lv.sheer,t,0);TR2=TV(lv.tr2,t,0);R2E=(lv.r2end??1e9)+lv.X0;TUN=(lv.tun||[]).map(b=>[b[0]+lv.X0,b[1]+lv.X0]);S0L=lv.nolamp?1:0;STG=TV(lv.stage,t,null)
 SIG=TV(lv.sig,t,'g');CRN=lv.crn?.(t)||{};PUMP=TV(lv.pump,t,1);FIRE=TV(lv.fire,t,1);WHI=TV(lv.whi,t,0);BRK=TV(lv.brk,t,0);CRN.turn??=0}
function setup(i){const lv=LV[i],q=T;S={i,lv,tracks:{},Z:[],shots:[],kills:[],duels:[]};lv.duels=[];FIRED={};
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n));S.crew=crew.filter(n=>!(lv.missing||[]).includes(n));for(const n of S.crew)S.tracks[n]=track(n,lv)
 Object.assign(S,simulate(lv));applyState(lv,0)
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const w=S.tracks[n]&&where(n);return w?{x:w.x,y:w.y,air:0}:null};T=q}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const d of S.duels){const q=T-d.t;if(q>=0&&q<.6)a+=(d.hero?7:3)*exp(-9*q)}return min(a,24)}
function props(roof){for(const k in STN){const s=STN[k];if(!!s[6]!==roof||!has(s[0])||(PST[s[0]]?.k??1)<1||L<(s[5]||0)||S.lv.noflip&&roof)continue;const [x,y]=stAt(k);push(x,y,pod(s[0])[2],s[3],1);THING[s[2]](k);pop()}}
function train(lv,t,sil){ // the whole train with everybody in it
 for(const f in STN)if(STN[f][6]){let b=9;for(const s of S.shots)if(s.f===f&&t>=s.t0)b=t-s.t0;for(const q of lv.xfire||[])if(q[1]===f&&t>=q[0])b=min(b,t-q[0]);FIRED[f]=b}
 links();const pods=podOrder();for(const k of pods)podBack(k);const top=[];if(!sil){props(false);lv.under?.(t)
  for(const n of S.crew){if(lv.hide?.(n,t))continue;const w=where(n);const o=lv.look?.(n,t);if(w.fight&&w.k==='act')continue;if(w.top)top.push([n,w,o]);else crewBall(n,w,o)}}
 lv.inside?.(t);for(const k of pods)podFront(k);toplamps();lv.fit?.(t);if(sil){if(!lv.nocrane)craneArm();return}props(true);for(const [n,w,o] of top)crewBall(n,w,o);if(!lv.nocrane)craneArm()}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;c=ctxMain;applyState(lv,t);F=round(t*60)
 const cm=HCAM||camFor(lv,t);cam={x:cm[0],y:cm[1],z:cm[2]};if(!HCAM){cam.x+=5*sin(t*.5)/cam.z;cam.y+=(4*sin(t*.63+1)+(SPD>30?1.1*sin(t*21):0))/cam.z;const p=lv.punch?.(t)||0;cam.z*=1+p;if(lv.camslope)cam.y+=SHEER*cam.x}
 const q=shaking(lv),p=typeof lv.pal==='function'?lv.pal(t):lv.pal,G=TV(lv.gap,t,null),g0=G?G[0]+lv.X0:1e9,g1=G?G[1]+lv.X0:1e9
 push(960,540,(lv.roll?.(t)??0));const rl=lv.roll?1.12:1;c.scale(rl,rl);c.translate(-960,-540);sky(p,lv.skyO?.(t)||{})
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,0,cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){ground();rails(1e9,1e9);silh(lv,t,p);pop();pop();weather({leaves:.5});return}
 scenery(1);lv.far?.(t);ground();lv.deep?.(t);trestle(g0,g1);scenery(0);tunnel(0);rails2(TR2);lv.behind?.(t);drawHorde(0);rails(g0,g1);drawHorde(1);lv.back?.(t);train(lv,t);drawHorde(2);drawFighters();lv.mid?.(t);drawShots();lowRows(lv.nolow);tunnel(1);lv.front?.(t);pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 near(TV(lv.near,t,0));weather(lv.wx?.(t)||{});pop();lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((1-q*2)*.75);box(0,0,1920,1080,'#fff4e0');pop()}})
 lv.over?.(t);if(bare)return;finish(lv,t)}
function finish(lv,t){hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv);if(lv.wrap!==0&&t>lv.dur-.45)carriage(sat((t-lv.dur+.45)/.43)**.7,-1)}
let ctxMain=null
let DK=null
function darkness(d,L0){
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(4,6,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1);for(const n in JOIN){const i=LV.findIndex(l=>(l.news||[]).includes(n));JOIN[n]=i<0?LV.length-2:i}
LV.forEach((lv,i)=>{lv.X0=lv.X0??i*30000})
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;if(!lv.nohud&&!lv.hook){setup(i);k+=S.kills.length}});S=null}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i];if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'rescue-train',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,'flip',0,0]),kills:S.Z.filter(z=>z.tk>0&&z.tk<lv.dur).map(z=>[z.tk,z.how,0]).sort((a,b)=>a[0]-b[0]),duels:S.duels.map(d=>[d.t,d.mv,d.mv==='toss'?'toss':WPN[d.w].s,d.hits.length>1?d.hits[0]:0,d.hero?1:0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}

}
