window.makeNewYearFilm=async(O={})=>{
const BASE=O.base??'newyear/',KS=O.scale??1;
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
await Promise.all([['Lilita','f/lilita.woff2'],['Talk','f/talk.woff2']].map(async([n,f])=>document.fonts.add(await new FontFace(n,`url(${BASE}${f})`).load())))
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
// ===================== The city square on the last night of the year =====================
// World units: the pavement is y=0, up is minus. The clock tower stands at x=0.
const W=1920,H=1080,{ceil}=Math
let L=1,cam={x:0,y:0,z:1}
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
const lit=(co,k)=>{const n=parseInt(co.slice(1,7),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
const mixc=(a,b,k)=>{const p=s=>{const n=parseInt(s.slice(1,7),16);return[n>>16,n>>8&255,n&255]},A=p(a),B=p(b);return'#'+A.map((v,i)=>round(mix(v,B[i],sat(k))).toString(16).padStart(2,'0')).join('')}
const LAYER={},USED={};let DRAWN=0,HELD=0;const HOLDMAX=130*1048576
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=HOLDMAX)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=HOLDMAX||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// colours of this film: midnight, gold, silver and two neons
const NV='#1b2358',ND='#0f1538',NL='#2f3c8a',GD='#f4b93a',GL='#ffe08a',GK='#b5741c',SV='#cfd9ee',SK='#8492b8',PK='#ff4f9a',CY='#4fe3ff',CREAM='#fff4d6'
let LP=1,GLOWT=1,BACKT=0,DAWN=0,SHOWN=1 // LP city power 0..1 · GLOWT light of the tower · BACKT time runs backwards · DAWN
const on=(i,sd=0)=>LP>=1?1:LP<=0?0:(rand(i*7+sd)*.96+.02<LP?1:0) // one block after another goes dark
const flick=i=>LP>0&&LP<1&&rand(floor(T*14)+i*31)>.8?.4:1
const edgeX=(m=60)=>[cam.x-960/cam.z-m,cam.x+960/cam.z+m]
const span=(x0,x1,step,fn)=>{for(let i=floor(x0/step);i<=ceil(x1/step);i++)fn(i,i*step)}
// ---------- sky ----------
const skyPic=(v=L<6?0:L<11?1:2)=>layer('sky'+v,960,540,()=>{box(0,0,960,540,vert(0,540,...[['#070a26','#141750','#33277a','#7a3a8e','#c25a86'],['#05112e','#0c2152','#1d3f86','#2f7a9e','#7ac0a8'],['#0c0626','#231048','#4a1a6a','#9a3a62','#f09a4a']][v]));for(let i=0;i<150;i++){const x=rand(i)*960,y=rand(i+200)**1.5*380,r=.4+1.3*rand(i+400)**3;dot(x,y,r,i%7?'#dfe6ff':'#ffe6a8')}})
const dawnPic=()=>layer('dawn',960,540,()=>{box(0,0,960,540,vert(0,540,'#3a4fa8','#8a78c8','#f0a0a8','#ffd08a','#ffe9b8'));glow(480,500,420,'#fff0b0',.9,260)})
function sky(o={}){c.drawImage(skyPic(),0,0,W,H);if(DAWN>0){push();alpha(DAWN);c.drawImage(dawnPic(),0,0,W,H);pop()}
 if(DAWN<1){for(let i=0;i<26;i++){const x=(rand(i+900)*2100-cam.x*.012+4e4)%2100-90,y=rand(i+950)**1.4*560,q=.5+.5*sin(T*(1+rand(i))+i);push(x,y,0,(.6+.9*q)*(1+rand(i+3)));alpha((1-DAWN)*(.35+.6*q));poly([0,-7,1.6,-1.6,7,0,1.6,1.6,0,7,-1.6,1.6,-7,0,-1.6,-1.6],i%4?'#eaf0ff':'#ffe08a');pop()}}
 if(o.beams!==0)for(const [x,a0,s,co] of [[260,-.5,.31,'#8fb4ff'],[1610,.45,.27,'#ff9ad0'],[980,.05,.22,'#ffe08a']]){const a=a0+.34*sin(T*s+x),A=.16*LP*(1-DAWN);if(A<.01)continue;adding(()=>{push(x-cam.x*.05,930,a);alpha(A);poly([-9,0,-120,-1250,120,-1250,9,0],vert(-1250,1250,co+'00',co+'66',co));pop()})}
}
// ---------- the skyline: stepped towers, spires and domes ----------
const TILE=2400
const bld=(x,w,h,k,base,co,ink)=>{ // k: roof
 const y=base-h,r=[];if(k===0){for(let i=0;i<3;i++)r.push([x+w*.13*i,y-h*.09*i,w*(1-.26*i)])
  for(const q of r)box(q[0],q[1],q[2],base-q[1],co,ink,3);line(x+w/2,y-h*.18,x+w/2,y-h*.42,ink,8);line(x+w/2,y-h*.18,x+w/2,y-h*.42,co,3)}
 else if(k===1){box(x,y,w,h,co,ink,3);c.beginPath();c.ellipse(x+w/2,y,w*.5,w*.42,0,PI,TAU);paint(co,ink,3);line(x+w/2,y-w*.42,x+w/2,y-w*.72,ink,6)}
 else if(k===2){box(x,y,w,h,co,ink,3);poly([x,y,x+w/2,y-h*.32,x+w,y],co,ink,3);dot(x+w/2,y-h*.32-6,6,co,ink,3)}
 else if(k===3){poly([x,base,x,y,x+w*.6,y-h*.12,x+w,y,x+w,base],co,ink,3)}
 else{box(x,y,w,h,co,ink,3);box(x+w*.2,y-22,w*.6,22,co,ink,3);for(let i=0;i<3;i++)line(x+w*(.3+.2*i),y-22,x+w*(.3+.2*i),y-46,ink,4)}}
const skySet=(sd,n,h0,h1)=>{const q=[];for(let i=0;i<n;i++)q.push([i*TILE/n+rand(sd+i)*36,TILE/n*mix(.74,1.04,rand(sd+i*3)),mix(h0,h1,rand(sd+i*5)),floor(rand(sd+i*9)*4.99)]);return q}
const SKY1=skySet(11,17,150,430),SKY2=skySet(67,12,120,330)
const linePic=(id,Q,co,ink,h)=>layer('line'+id,TILE,h,()=>{for(const [x,w,b,k] of Q)for(const o of [-TILE,0,TILE])bld(x+o,w,b,k,h,co,ink)})
const winPic=(id,Q,h,g)=>layer('win'+id+g,TILE,h,()=>{Q.forEach(([x,w,b,k],bi)=>{if(bi%4!==g)return;for(const o of [-TILE,0,TILE]){const nx=max(2,floor(w/21));for(let j=0;j<floor(b/26)-1;j++)for(let i=0;i<nx;i++){const r=rand(bi*91+i*7+j*13);if(r<.36)continue;box(x+o+12+i*(w-20)/nx,h-b+18+j*26,9,13,r<.8?'#ffd98a':r<.92?'#ffb0d8':'#a8ecff')}}})})
function sheet(im,par,yb,z,w=TILE,al=1){const s=z*w/im.width,h=im.height*s,X=((-cam.x*par*z)%(w*z)+w*z)%(w*z);push();alpha(al);for(let x=X-w*z;x<W;x+=w*z)c.drawImage(im,x,yb-h,w*z+1,h);pop()}
function skyline(){const z=.55+.45*cam.z**.55,hy=540-cam.y*cam.z;for(const [id,Q,co,ink,h,par,up,k] of [['a',SKY1,'#2b2766','#1c1a4a',620,.10,64,.82],['b',SKY2,'#1d2058','#10123a',480,.22,26,1]]){const y=mix(560,hy,.62+par)+up*.2,zz=z*k,dw=DAWN*.5
  sheet(linePic(id,Q,mixc(co,'#c890b8',dw),mixc(ink,'#7a5a98',dw),h),par,y,zz);for(let g=0;g<4;g++){const a=(LP>=1?1:sat((LP-g*.22)/.2))*(LP<1&&rand(floor(T*11)+g)>.86?.45:1)*(1-DAWN*.8);if(a>.02)sheet(winPic(id,Q,h,g),par,y,zz,TILE,a)}
  if(y<H)box(0,y-1,W,H-y+1,mixc(co,'#c890b8',dw))}
}
// ---------- the pavement ----------
const paveT=()=>layer('pave',480,520,()=>{box(0,0,480,520,vert(0,520,'#4a4c92','#34366f','#1e2050'));for(let j=0;j<6;j++){const y=[0,26,66,128,222,360][j],h=[26,40,62,94,138,160][j],n=[8,6,4,3,2,2][j],w=480/n;for(let i=0;i<n;i++)if((i+j)%2)box(i*w,y,w,h,'#ffffff0c');line(0,y,480,y,'#15173f',2.4+j*.5);for(let i=0;i<=n;i++)line(i*w,y,i*w,y+h,'#15173f99',2+j*.4)}box(0,0,480,8,GD);box(0,8,480,4,'#15173f')})
let HOLES=[] // [x0,x1]: open pavement (the metro level)
function ground(){const [x0,x1]=edgeX(20),im=paveT();span(x0,x1,480,(i,x)=>c.drawImage(im,x,0,481,520));if(cam.y+560/cam.z>515)box(x0,515,x1-x0,cam.y+600/cam.z-500,'#1e2050');line(x0,0,x1,0,K,4)
 // light of the tower lies on the wet stones
 if(GLOWT>0){const w=wide();lite(0,70,w*1.7,'#ffb84a',.30*GLOWT,150)}if(LP>0&&DAWN<1)span(x0,x1,640,(i,x)=>lite(x+210,60,260,i%2?'#ff6ab0':'#6ad8ff',.16*LP*on(i,5),80))
 if(DAWN>0){push();alpha(DAWN*.35);box(x0,0,x1-x0,520,'#ffd9a0');pop()}}
// ---------- street furniture ----------
const lampOn=i=>on(i,3)*flick(i)
function lamp(x,i=0){push(x,0);box(-9,-12,18,12,'#2a3170',K,4,3);line(0,-12,0,-236,K,13);line(0,-12,0,-236,'#3d489a',7);for(const y of [-70,-160])box(-8,y,16,8,GD,K,3,3);curve([0,-232,-30,-262,-46,-236],K,10,.6);curve([0,-232,30,-262,46,-236],K,10,.6);curve([0,-232,-30,-262,-46,-236],GD,5,.6);curve([0,-232,30,-262,46,-236],GD,5,.6);const q=lampOn(i);for(const u of [-46,46]){dot(u,-216,19,q?'#fff2b8':'#4a5590',K,4);if(q)lite(u,-216,120,'#ffd070',.55*q)}dot(0,-246,8,GD,K,3.4);pop()}
function cart(x,co=PK,w='POPCORN'){push(x,0);for(const u of [-46,46]){dot(u,-20,20,'#2a2f5c',K,4.4);dot(u,-20,8,GD,K,2.6)}box(-72,-92,144,62,co,K,5,8);box(-72,-74,144,12,CREAM,K,3);for(const u of [-62,62]){line(u,-92,u,-178,K,9);line(u,-92,u,-178,GL,4.4)}for(let i=0;i<6;i++){c.beginPath();c.moveTo(-84+i*28,-178);c.lineTo(-56+i*28,-178);c.lineTo(-56+i*28,-160);c.arc(-70+i*28,-160,14,0,PI);c.closePath();paint(i%2?CREAM:co,K,3)}box(-88,-190,176,14,GD,K,4,5);label(w,0,-52,24,'#fff',K,5,'center',F1);for(let i=0;i<7;i++)dot(-42+i*14,-98-6*rand(i),10,'#fff6d8',K,2.6);pop()}
function booth(x){push(x,0);box(-66,-196,132,196,'#6a3aa8',K,5,10);box(-54,-150,66,150,'#2a1450',K,4);for(let i=0;i<5;i++)poly([-54+i*13,-150,-41+i*13,-150,-43+i*13,-34,-52+i*13,-34],i%2?PK:'#c8307a',K,2.4);box(20,-150,34,48,'#a8ecff',K,3.4,4);box(20,-90,34,60,CREAM,K,3,3);for(let i=0;i<3;i++)box(25,-85+i*18,24,14,[CY,GD,PK][i],K,2);box(-70,-210,140,34,GD,K,4.4,8);label('PHOTOS',0,-192,24,'#5a1a6a',null,0,'center',F1);pop()}
function bench(x){push(x,0);for(const u of [-48,48])box(u-5,-34,10,34,GK,K,3.4);box(-66,-44,132,12,'#3f8f9a',K,4,4);box(-66,-78,132,12,'#3f8f9a',K,4,4);for(const u of [-48,48])line(u,-44,u,-78,K,6);pop()}
function planter(x,co='#3aa88a'){push(x,0);poly([-44,0,-52,-40,52,-40,44,0],NL,K,4.4);box(-56,-50,112,13,GD,K,3.6,4);for(const [u,v,r] of [[-26,-72,28],[24,-74,28],[0,-94,32]])dot(u,v,r,co,K,4);for(let i=0;i<6;i++)dot(-34+i*14,-70-22*rand(i+7),4,i%2?GL:PK,K,1.6);pop()}
function speakers(x,s=1){push(x,0,0,s);const b=1+.06*max(0,sin(T*12))*LP;box(-46,-168,92,168,'#23285e',K,5,8);for(const [y,r] of [[-118,26],[-50,36]]){dot(0,y,r,'#10132f',K,4.4);dot(0,y,r*.62*b,'#4a55a8',K,3);dot(0,y,r*.22,GD,K,2)}pop()}
const PROPS={lamp,cart,booth,bench,planter,speakers}
// ['kind',x,...args]: the square itself, always the same
const PLACES=[['lamp',-420,1],['planter',-640],['cart',-930,PK,'POPCORN'],['lamp',-1180,2],['bench',-1010],['booth',-1330],['lamp',430,3],['bench',620],['cart',770,'#2f9fb0','HOT COCOA'],['lamp',900,4],['speakers',-520],['lamp',-1860,5],['planter',-1660],['lamp',1640,6],['planter',1500],['lamp',-2300,7],['lamp',2240,8]]
function street(){const [x0,x1]=edgeX(260),w=wide();for(const [k,x,...a] of PLACES)if(x>x0&&x<x1&&abs(x)>w+90&&!HOLES.some(h=>x>h[0]&&x<h[1])){dot(x,2,64,'#0a0c2a55',null,0,8);PROPS[k](x,...a)}}
// ---------- landmarks ----------
const neon=(t,x,y,s,co,q,w=8)=>{if(q>0){label(t,x,y,s,'#fff',co,w,'center',F1);lite(x,y,s*t.length*.36,co,.42*q,s*1.1)}else label(t,x,y,s,'#4a4f86',K,w*.7,'center',F1)}
const HX=1960,HWD=250,HTOP=-1500 // the Grand Hotel: glass lift on its left face
function hotel(){if(HX-HWD-320>edgeX()[1])return;const q=on(41),im=layer('hotel'+(q?1:0),720,1660,()=>{push(360,1650);for(const [w,y0,y1] of [[250,-1290,0],[190,-1410,-1290],[120,-1500,-1410]]){box(-w,y0,2*w,y1-y0,hor(-w,2*w,'#3a3f8e','#4d54ac','#2a2e70'),K,6);box(-w-10,y0-12,2*w+20,18,GD,K,4.4,5)}
  for(let j=0;j<12;j++)for(let i=0;i<4;i++){const x=-150+i*96,y=-1240+j*98,o=q&&rand(j*5+i)>.3;c.beginPath();c.moveTo(x,y+64);c.lineTo(x,y+20);c.arc(x+28,y+20,28,PI,TAU);c.lineTo(x+56,y+64);c.closePath();paint(o?vert(y-8,72,'#fff0b0','#ffb84a'):'#1c2054',K,4);line(x+28,y-6,x+28,y+64,K,2.6)}
  c.beginPath();c.moveTo(-60,0);c.lineTo(-60,-70);c.arc(0,-70,60,PI,TAU);c.lineTo(60,0);c.closePath();paint('#a8307a',K,5);pop()});c.drawImage(im,HX-360,-1650);neon('GRAND HOTEL',HX,-1345,54,PK,q);
 // rails of the lift
 for(const u of [-292,-262]){line(HX+u,0,HX+u,-1290,K,11);line(HX+u,0,HX+u,-1290,SV,5)}for(let y=-60;y>-1290;y-=90){line(HX-292,y,HX-250,y,K,8);line(HX-292,y,HX-250,y,SK,3.4)}}
// lift cabin: y = its floor. a: tilt, sl: one cable snapped
function liftBack(y,a=0){push(HX-330,y,a);line(-20,-150,-20,-1290-y,K,7);line(20,-150,20,-1290-y,K,7);line(-20,-150,-20,-1290-y,SV,3);line(20,-150,20,-1290-y,SV,3);box(-86,-156,172,156,'#ffdf9a33',null);box(-86,-10,172,18,GD,K,5,5);pop()}
function liftFront(y,a=0){push(HX-330,y,a);box(-86,-156,172,156,'#bfeaff2a',K,5,12);for(const u of [-28,28])line(u,-152,u,-8,'#ffffff55',4);poly([-70,-140,-40,-140,-66,-30,-78,-30],'#ffffff44');box(-94,-172,188,22,GD,K,5,8);box(-94,-6,188,16,GD,K,5,5);pop()}
const CX=1130,CTOP=-560 // Star Cinema: roof garden on top
let SIGN='THE END OF 2026'
function cinema(){const [x0,x1]=edgeX(420);if(CX<x0||CX>x1)return;const q=on(23),im=layer('cinema',760,640,()=>{push(380,630);box(-290,-560,580,560,hor(-290,580,'#7a2f7e','#9a409a','#54205e'),K,6);for(let i=0;i<7;i++){box(-290+i*88,-560,20,250,'#54205e',null);box(-290+i*88,-560,6,250,'#b85ab0',null)}box(-306,-576,612,24,GD,K,5,6);box(-200,-120,400,120,'#1c1440',K,5);for(let i=0;i<4;i++)box(-186+i*96,-112,84,112,'#5a3a90',K,4);for(let i=0;i<4;i++)dot(-116+i*96,-52,6,GD,K,2.4);box(-280,-104,64,90,CREAM,K,4);box(216,-104,64,90,CREAM,K,4);dot(-248,-62,20,PK,K,3);dot(248,-62,20,CY,K,3);pop()});c.drawImage(im,CX-380,-630)
 push(CX,0);poly([-330,-150,-300,-250,300,-250,330,-150],vert(-250,100,GL,GD,GK),K,6);box(-286,-236,572,72,q?CREAM:'#6a6a92',K,4.4,4);label(SIGN,SIGN[0]==='2'?30:0,-199,SIGN[0]==='2'?48:50,'#c2246a',null,0,'center',F1);for(let i=0;i<20;i++){const o=q&&(i+floor(T*5))%3;dot(-312+i*33,-155,7,o?'#fff6c0':'#7a6a4a',K,2.4);if(o)lite(-312+i*33,-155,26,'#ffd070',.5)}push(0,-430);star(0,0,84,.04*sin(T*2),q?1:0);pop();neon('STAR',-170,-430,72,CY,q,10);neon('CINEMA',185,-430,64,CY,q,10);pop()}
function roofGarden(){push(CX,CTOP-14);box(182,-150,108,150,'#54205e',K,5,6);box(174,-164,124,20,GD,K,4.4,5);box(202,-126,68,126,'#120c2c',K,4);for(let i=0;i<9;i++){line(-280+i*70,0,-280+i*70,-44,K,8);line(-280+i*70,0,-280+i*70,-44,SV,3.6)}line(-290,-44,290,-44,K,9);line(-290,-44,290,-44,GD,4.4);pop()}
const MX=-900 // the metro stairs, zombies come out of it
function metro(front){const [x0,x1]=edgeX(260);if(MX<x0||MX>x1)return;push(MX,0);if(!front){poly([-104,0,104,0,104,-104,-104,-104],'#0b0d28',K,5);for(let i=0;i<6;i++)box(-100,-16*i-14,200,14,mixc('#3a3f86','#0b0d28',i/6),K,2)}
 else{for(const u of [-112,112]){line(u,0,u,-190,K,14);line(u,0,u,-190,'#2f9a78',8);dot(u,-196,11,GD,K,4)}curve([-112,-172,-60,-226,0,-236,60,-226,112,-172],K,17,.6);curve([-112,-172,-60,-226,0,-236,60,-226,112,-172],'#2f9a78',10,.6);box(-74,-212,148,44,'#1d6a58',K,5,14);neon('METRO',0,-189,34,'#4fe3a0',on(12),5);box(-122,-60,18,60,'#1d6a58',K,4);box(104,-60,18,60,'#1d6a58',K,4)}pop()}
// ---------- confetti, streamers, bunting ----------
const CC=[PK,GD,CY,'#8aff9a','#ffffff','#b58aff']
function bitsOf(x0,x1,y0,y1,n,sd,v=60,al=1,back=0){for(let i=0;i<n;i++){const s=rand(i+sd),q=((T*v*(back?-1:1)*(.6+.8*rand(i*3+sd))/(y1-y0)+rand(i*7+sd))%1+1)%1,x=mix(x0,x1,s)+26*sin(T*1.7+i*2),y=mix(y0,y1,q);push(x,y,T*(1.4+2*s)+i,1,abs(cos(T*(3+3*s)+i))*.9+.1);alpha(al);box(-6,-4,12,8,CC[i%6]);pop()}}
function weather(o={}){const n=o.n??14;if(n)bitsOf(-60,1980,-40,1120,n,40,o.v??52,.9,BACKT>.5)}
function bunting(a,b,sag,ns,o={}){const n=ns.length,P=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)+sag*4*u*(1-u)+3*sin(T*2+u*9)],k=o.k??1,M=26,q=[];for(let i=0;i<=M;i++){const u=i/M;if(u<=k)q.push(...P(u))}if(q.length<4)return;pathL(q,K,6);pathL(q,GL,2.4)
 ns.forEach((m,i)=>{const u=(i+.5)/n;if(u>k)return;const [x,y]=P(u),s=o.s??1;push(x,y,.1*sin(T*3+i),s);c.beginPath();c.moveTo(-17,0);c.lineTo(17,0);c.lineTo(17,25);c.lineTo(0,34);c.lineTo(-17,25);c.closePath();c.save();c.clip();c.drawImage(flags[m],-22,0,44,33);c.restore();paint(null,K,3);pop()});if(o.bulb)for(let i=0;i<=n;i++){const u=i/n;if(u>k)continue;const [x,y]=P(u);dot(x,y+7,6.5,CC[i%6],K,2.2);if(o.bulb>.1)lite(x,y+7,34,CC[i%6],.55*o.bulb)}}
// ---------- cartoon fireworks: hearts, stars, rings and flowers made of dots ----------
function firework(x,y,t,o={}){const up=o.up??.8;if(t<0)return;if(t<up){const u=t/up,v=1-(1-u)**2,Y=mix(o.y0??y+620,y,v);for(let i=0;i<7;i++)dot(x+5*sin(i+T*30),Y+i*17,7-i*.8,i%2?GL:'#fff');lite(x,Y,60,GL,.8);return}
 const q=t-up,D=o.D??2.2;if(q>D)return;const R=(o.r??230)*(1-exp(-3.6*q)),f=1-E(D*.45,D,q),co=o.co||PK,co2=o.co2||GL,fall=70*q*q,shape=o.shape||'ring';if(q<.3)lite(x,y,R*2+120,co,1-q/.3)
 const pt=(a,k)=>{if(shape==='heart'){const s=sin(a);return[x+R*k*1.05*s**3,y-R*k*(.82*cos(a)-.32*cos(2*a)-.13*cos(3*a)-.06*cos(4*a))+fall]}const m=shape==='star'?(()=>{const z=((a+PI/2)/(TAU/5)%1+1)%1,w=abs(z-.5)*2;return mix(.45,1.05,w)})():shape==='flower'?.72+.32*cos(a*6):1;return[x+cos(a)*R*k*m,y+sin(a)*R*k*m+fall]}
 for(const [k,n,cl,r] of [[1,40,co,8.5],[.62,24,co2,6.5],[.28,10,'#ffffff',5]])for(let i=0;i<n;i++){const a=i*TAU/n+(shape==='ring'?k:0),[u,v]=pt(a,k),tw=.6+.4*sin(T*16+i*2.1),[u2,v2]=pt(a,k*.86);push();alpha(f*.6);line(u2,v2,u,v,cl,r*.7*f);pop();dot(u,v,r*f*tw,cl);if(i%4===0)lite(u,v,30*f,cl,.5*f)}}
// darkness with holes of light
let DK=null
function darkness(d,L0){DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(5,6,30,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a,,ry] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4;x.save();x.translate(X,Y);x.scale(1,(ry||r)/r);const g=x.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.5,`rgba(0,0,0,${(a??1)*.78})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-R,-R,2*R,2*R);x.restore()}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'}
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
// ===================== The Midnight Clock: a street clock that is only the tip of a buried tower =====================
const FLS=['clock','works','bell','kit','conf','pend','gate']
const FH={clock:392,works:172,bell:186,kit:176,conf:186,pend:336,gate:214},FW={clock:112,works:196,bell:252,kit:300,conf:336,pend:470,gate:640}
let PR={},TILTT=0 // PR[k] 0..1: how far floor k has come out of the ground
const fi=k=>FLS.indexOf(k),pk=k=>k==='clock'?1:PR[k]??0
const baseY=k=>{let y=0;for(let i=fi(k)+1;i<FLS.length;i++)y-=FH[FLS[i]]*pk(FLS[i]);return y+(k==='clock'?0:FH[k]*(1-pk(k)))}
const bottomK=()=>{for(let i=FLS.length-1;i>0;i--)if(pk(FLS[i])>.5)return FLS[i];return'clock'}
const wide=()=>{let w=84;for(const k of FLS)if(k!=='clock')w=max(w,mix(84,FW[k]+(k==='gate'?56:12),sat(pk(k)*3)));return w}
const towerH=()=>-baseY('clock')+FH.clock
const at=(k,x,y=0)=>k==='street'?[x,y]:[x,baseY(k)+y]
const FL=()=>0,roofY=k=>-FH[k],pod=()=>[0,0,0],has=k=>k==='street'||pk(k)>.98
// state of the machines, set by the level
let GA=0,CLK=-15,CLKON=1,KA=0,BELLQ=9,PA=0,DOORK=0,RNG=0,DOMEK=0,MASTK=0,XB=1,CURT=[0,0],FLG=0,DJ=0,SHRED=1,HORNX=1,HANDPULL=0,CRACKK=0,SECH=null
const arch=(x,w,h,y0=-4)=>{const r=w/2,k=min(r,h*.6);c.moveTo(x-r,y0);c.lineTo(x-r,y0-h+k);c.ellipse(x,y0-h+k,r,k,0,PI,TAU);c.lineTo(x+r,y0);c.closePath()}
const rrect=(x,y,w,h,r)=>{c.moveTo(x+r,y);c.roundRect(x,y,w,h,r)}
const circ=(x,y,r)=>{c.moveTo(x+r,y);c.arc(x,y,r,0,TAU);c.closePath()}
const HOLE={ // openings of every floor, each floor its own pattern
 works:()=>{rrect(-172,-146,344,142,40)},
 bell:()=>{c.moveTo(-104,-4);c.bezierCurveTo(-86,-60,-104,-110,-60,-150);c.lineTo(60,-150);c.bezierCurveTo(104,-110,86,-60,104,-4);c.closePath();arch(-170,104,124);arch(170,104,124)},
 kit:()=>{arch(-198,164,140);arch(0,196,146);arch(198,164,140)},
 conf:()=>{rrect(-310,-154,192,150,26);rrect(-96,-154,192,150,26);rrect(118,-154,192,150,26)},
 pend:()=>{arch(-322,226,282);arch(0,360,306);arch(322,226,282)},
 gate:()=>{arch(-420,300,176);arch(0,392,160);arch(420,300,176)}}
const OUT={
 works:()=>{rrect(-196,-172,392,172,10)},
 bell:()=>{c.moveTo(-252,0);c.bezierCurveTo(-232,-60,-228,-110,-250,-186);c.lineTo(250,-186);c.bezierCurveTo(228,-110,232,-60,252,0);c.closePath()},
 kit:()=>{c.moveTo(-284,0);c.bezierCurveTo(-312,-50,-312,-120,-290,-176);c.lineTo(290,-176);c.bezierCurveTo(312,-120,312,-50,284,0);c.closePath()},
 conf:()=>{c.moveTo(-336,0);for(let i=1;i<=6;i++)c.lineTo(-336+(i%2?13:0),-31*i);c.lineTo(336,-186);for(let i=5;i>=0;i--)c.lineTo(336-(i%2?13:0),-31*i);c.closePath()},
 pend:()=>{rrect(-470,-336,940,336,6)},
 gate:()=>{c.moveTo(-694,0);c.lineTo(-694,-20);c.lineTo(-666,-20);c.lineTo(-666,-44);c.lineTo(-640,-60);c.lineTo(-640,-214);c.lineTo(640,-214);c.lineTo(640,-60);c.lineTo(666,-44);c.lineTo(666,-20);c.lineTo(694,-20);c.lineTo(694,0);c.closePath()}}
const TONE={works:['#1f6f78','#124650'],bell:['#8a3f6a','#54244a'],kit:['#e08a5a','#a85440'],conf:['#c04a90','#7a2a66'],pend:['#3a48a8','#1f2766'],gate:['#a8344a','#641c34']}
const wall=k=>layer('wall'+k,2*FW[k]+140,FH[k]+10,()=>{const w=FW[k],h=FH[k],[a,b]=TONE[k];push(w+70,h+5);box(-w+12,-h+8,2*w-24,h-8,vert(-h,h,a,b));c.save();c.beginPath();c.rect(-w+12,-h+8,2*w-24,h-8);c.clip()
 if(k==='works'){for(let i=-8;i<9;i++)line(i*24,-h,i*24,0,'#ffffff12',2);for(let i=1;i<7;i++)line(-w,-i*24,w,-i*24,'#ffffff12',2);for(const [x,y,r] of [[-120,-118,30],[128,-60,24]])dot(x,y,r,null,'#ffffff30',3);box(56,-140,60,44,'#0f3c44',K,3,3);pathL([64,-108,78,-126,92,-112,108,-132],CY,3)}
 if(k==='bell'){for(let i=0;i<14;i++){const x=-250+i*38;box(x,-h,3,h,'#3a1838')}for(const x of [-206,-150,146,202]){box(x-22,-136,44,86,'#fff0d0',K,3);line(x,-136,x,-50,K,2);line(x-22,-93,x+22,-93,K,2)}for(const x of [-176,176]){dot(x,-150,14,'#ff6a5a',K,3);box(x-6,-138,12,5,GD,K,2)}}
 if(k==='kit'){for(let j=0;j<8;j++)for(let i=-15;i<15;i++)box(i*24+(j%2)*12,-h+8+j*24,23,23,(i+j)%3?'#ffffff14':'#ffffff26');for(const x of [-232,-172,168,232])for(let i=0;i<3;i++){box(x-30,-120+i*0,60,6,'#7a3a2a',K,2.4);dot(x-18+i*18,-130,8,[CY,PK,GD][i],K,2.4)}}
 if(k==='conf')for(let i=-18;i<19;i++)poly([i*46,-h,i*46+23,-h,i*46+3,0,i*46-20,0],'#ffffff16')
 if(k==='pend'){for(let i=0;i<46;i++){const x=rand(i+60)*960-480,y=-rand(i+90)*320;star(x,y,3+5*rand(i),rand(i)*3,0)}for(let i=0;i<7;i++){const a=PI+(i+.5)*PI/7,x=165*cos(a),y=-70+215*sin(a);dot(x,y,15,'#dfe6ff',K,2.6);if(i!==3){c.save();c.beginPath();c.arc(x,y,14,0,TAU);c.clip();dot(x+(i-3)*9,y,14,'#2a3478');c.restore()}}}
 if(k==='gate'){for(let i=-13;i<14;i++)poly([i*48,-h,i*48+24,-h-0,i*48+24,0,i*48,0],'#ffffff10');for(const x of [-300,300]){box(x-40,-150,80,70,GD,K,4,4);box(x-32,-142,64,54,'#2a1440',K,2.4);star(x,-114,20,0,0)}}
 c.restore();box(-w+12,-14,2*w-24,14,k==='gate'?'#3a1428':'#5a3a2a',K,3);pop()},1.25)
const shell=k=>layer('shell'+k,2*FW[k]+160,FH[k]+60,()=>{const w=FW[k],h=FH[k];push(w+80,h+44)
 c.beginPath();OUT[k]();HOLE[k]();c.save();c.clip('evenodd');box(-w-80,-h-4,2*w+160,h+8,vert(-h,h,'#3d49a0','#232b6c','#171c4c'));for(let i=-14;i<15;i++)line(i*48,-h,i*48,0,'#ffffff10',3);if(k==='conf')for(let i=0;i<7;i++)box(-w-10,-h+i*31,2*w+20,15,'#ffffff12');if(k==='pend')for(let i=-20;i<21;i++)for(let j=0;j<8;j++)if((i+j)%2)dot(i*26,-20-j*42,3,'#ffffff1c');c.restore()
 c.beginPath();OUT[k]();paint(null,K,6)
 for(const [q,z] of [[K,15],[GD,9],[GL,2.6]]){c.beginPath();HOLE[k]();c.save();paint(null,q,z);c.restore()}
 // cornice: every floor has its own edge
 const cw=w+6;box(-cw,-h-6,2*cw,20,vert(-h-6,20,GL,GD,GK),K,4.4,5)
 if(k==='works')for(let i=-9;i<=9;i++)poly([i*20-7,-h-6,i*20-5,-h-17,i*20+5,-h-17,i*20+7,-h-6],GD,K,3)
 if(k==='bell')for(const s of [-1,1])curve([s*cw,-h+4,s*(cw+22),-h-4,s*(cw+26),-h-22],K,11,.6),curve([s*cw,-h+4,s*(cw+22),-h-4,s*(cw+26),-h-22],GD,5.5,.6)
 if(k==='kit')for(let i=-12;i<=12;i++){c.beginPath();c.arc(i*27.4,-h+14,13.7,0,PI);c.closePath();paint(i%2?CREAM:'#e8506a',K,2.8)}
 if(k==='conf')for(let i=-14;i<=14;i++)poly([i*29-14,-h+14,i*29+14,-h+14,i*29,-h+34],CC[(i+20)%6],K,2.6)
 if(k==='pend')for(const x of [-207,207,-456,456]){box(x-14,-h+14,28,h-14,vert(-h,h,GL,GD,GK),K,4);for(const y of [-h+16,-24])box(x-20,y,40,14,GD,K,3.4,3)}
 if(k==='gate'){for(const x of [-236,236,-606,606]){box(x-16,-h+14,32,h-14,vert(-h,h,GL,GD,GK),K,4.4);box(x-22,-24,44,24,GD,K,3.6,3)}for(const s of [-1,1])for(let i=0;i<3;i++)0
  box(-150,-h+18,300,38,GL,K,5,10);box(-143,-h+24,286,26,'#7a1440',K,2.4,6);label('MIDNIGHT',0,-h+38,25,GL,null,0,'center',F1)}
 pop()},1.25)
const LX={works:-136,bell:190,kit:-254,conf:276,pend:-412,gate:552} // ladders
const ladder=(x,h)=>{for(const u of [-13,13]){line(x+u,0,x+u,-h-8,K,9);line(x+u,0,x+u,-h-8,SV,4)}for(let y=-14;y>-h;y-=20){line(x-13,y,x+13,y,K,7);line(x-13,y,x+13,y,SV,3)}}
function gearW(x,y,r,n,a,co=GD){push(x,y,a);c.beginPath();for(let i=0;i<n;i++){const b=i*TAU/n,w=TAU/n;for(const [u,z] of [[-.3,.86],[-.2,1.06],[.2,1.06],[.3,.86]])c.lineTo(r*z*cos(b+u*w),r*z*sin(b+u*w))}c.closePath();paint(co,K,4.4);dot(0,0,r*.62,lit(co,-.3),K,3);for(let i=0;i<4;i++){const b=i*PI/2;line(0,0,r*.6*cos(b),r*.6*sin(b),K,9);line(0,0,r*.6*cos(b),r*.6*sin(b),co,4.6)}dot(0,0,r*.2,SV,K,3);pop()}
function bigBell(x,y,a=0,s=1){push(x,y,a,s);line(0,-16,0,8,K,10);c.beginPath();c.moveTo(-46,92);c.bezierCurveTo(-46,60,-40,8,0,4);c.bezierCurveTo(40,8,46,60,46,92);c.closePath();paint(hor(-46,92,'#8ab89a','#5a9a84','#2f6a60'),K,5);box(-50,84,100,14,'#6fae94',K,4,5);line(-41,50,41,50,'#2f6a60',4);line(-34,28,34,28,'#2f6a60',3);for(let i=-3;i<4;i++)dot(i*11,39,3,'#bfe6c8');dot(0,66,13,'#8ab89a',K,3);dot(-20,30,7,'#ffffff44',null,0,18);pop()}
const BACK={
 works(){const a=GA;gearW(-58,-84,46,12,a);gearW(22,-52,30,8,-a*1.5+.2,'#d9785a');gearW(76,-100,34,9,a*1.36,SV);gearW(128,-52,26,7,-a*1.75,GD);line(0,-172,0,-120,K,14);line(0,-172,0,-120,SV,7)},
 bell(){line(-70,-150,70,-150,K,14);line(-70,-150,70,-150,'#c8323a',8);const q=BELLQ,a=q<4?.2*exp(-.8*q)*sin(q*7):0;bigBell(0,-146,a,1.06);if(L<3||L===3&&T<33.6)return;const s=q<.5?0:.5+.5*sin(T*.9);push(-70-26*s,-74);line(-22,-60,-22,0,K,4);line(22,-60,22,0,K,4);box(-46,-9,92,18,WDN,K,4,8);pop()},
 kit(){box(-270,-58,130,46,'#c84a5a',K,4,6);box(-270,-64,130,12,CREAM,K,3.4,4);push(-206,-64);for(let i=0;i<4;i++)dot(0,-9-i*15,28-i*5,['#ff9ac4','#ffd88a','#a8ecff','#fff'][i],K,3.2,8);dot(0,-68,7,'#e8323c',K,2.6);pop();for(let i=0;i<5;i++){const x=-64+i*32,y=-126+4*sin(T*2+i);line(x,-150,x,y,K,3);dot(x,y+13,13,['#8492b8',GD,'#8492b8','#d9785a','#8492b8'][i],K,3);dot(x,y+13,7,'#5a6488')}},
 conf(){for(const x of [-236,10]){const a=T*3*SHRED;box(x-66,-52,132,40,'#6a2a8a',K,4,6);push(x,-86,a);dot(0,0,38,'#ff7ab8',K,4.4);for(let i=0;i<6;i++)poly([0,0,36*cos(i*PI/3),36*sin(i*PI/3),36*cos(i*PI/3+.5),36*sin(i*PI/3+.5)],CC[i],null);dot(0,0,9,GD,K,3);pop();if(SHRED)for(let i=0;i<9;i++){const q=(T*1.2+i/9)%1;push(x+44+36*q+6*sin(i),-92+76*q*q,T*5+i);box(-5,-3,10,6,CC[i%6],K,1.4);pop()}}for(const x of [-152,84,170]){poly([x-30,-12,x-36,-46,x+36,-46,x+30,-12],NL,K,4);for(let i=0;i<8;i++)box(x-32+i*8,-56-7*rand(i+x),9,11,CC[i%6],K,1.6)}},
 pend(){hourglass(-352,-14,1);for(const [x,l] of [[300,.5],[336,.8],[372,.62]]){const y=-330+230*(l+.1*sin(T*.3+x));line(x,-336,x,y,K,6);line(x,-336,x,y,GL,2.6);box(x-13,y,26,54,vert(y,54,GL,GD,GK),K,4,6)}},
 gate(){for(let i=0;i<24;i++){const x=-612+i*52,o=DJ&&(i*7+floor(T*4))%5<3;box(x,-14,51,14,o?CC[(i+floor(T*4))%6]:'#4a2050',K,2.6);if(o)lite(x+24,-10,46,CC[(i+floor(T*4))%6],.4*DJ)}push(-440,-14);box(-74,-58,148,58,'#2a1a66',K,5,8);for(let i=0;i<9;i++){const h=8+30*DJ*abs(sin(T*7+i*1.3));box(-62+i*14,-8-h,10,h,CC[i%6])}for(const u of [-36,36]){dot(u,-66,26,'#10132f',K,4,8);dot(u,-66,8,PK,K,2,3)}pop();for(const x of [-560,-330,330,596])speakers(x,.62);push(0,-200);line(0,0,0,18,K,6);mirrorBall(0,46,28);pop()}}
const WDN='#a86a3a'
function mirrorBall(x,y,r,o=1){push(x,y);dot(0,0,r,radial(0,0,r,'#ffffff','#a8c4f0','#5a68a8'),K,max(3,r*.1));c.save();c.beginPath();c.arc(0,0,r-2,0,TAU);c.clip();const a=T*.8;for(let j=-3;j<=3;j++)line(-r,j*r/3.4,r,j*r/3.4,'#2f3a7a77',1.8);for(let i=0;i<8;i++){const b=(i*PI/8+a)%PI,u=cos(b)*r;c.beginPath();c.ellipse(0,0,abs(u),r,0,u>0?-PI/2:PI/2,u>0?PI/2:PI*1.5);paint(null,'#2f3a7a77',1.8)}for(let i=0;i<5;i++){const u=rand(i+floor(T*3))*1.6-.8,v=rand(i*3+floor(T*3))*1.4-.7;dot(u*r,v*r,r*.13,'#fff')}c.restore();pop();if(o>0)lite(x,y,r*3.4,'#cfe0ff',.5*o)}
function hourglass(x,y,s=1,q=(T*.05)%1){push(x,y,0,s);for(const v of [-120,-6])box(-42,v-8,84,16,GD,K,4,5);for(const u of [-34,34]){line(u,-114,u,-10,K,8);line(u,-114,u,-10,GK,4)}c.beginPath();c.moveTo(-26,-112);c.bezierCurveTo(-28,-70,-4,-70,-4,-60);c.bezierCurveTo(-4,-50,-28,-50,-26,-12);c.lineTo(26,-12);c.bezierCurveTo(28,-50,4,-50,4,-60);c.bezierCurveTo(4,-70,28,-70,26,-112);c.closePath();paint('#cfeaff55',K,4);poly([-20*(1-q)-3,-104+30*q,20*(1-q)+3,-104+30*q,3,-64,-3,-64],'#f0b64a');line(0,-62,0,-14,'#f0b64a',2.6);poly([-22,-14,0,-18-24*q,22,-14],'#f0b64a');pop()}
function pendulum(){push(0,-318,PA);line(0,0,0,212,K,15);line(0,0,0,212,GD,8);dot(0,232,52,radial(0,232,52,'#fff2b8',GD,GK),K,5.4);dot(0,232,36,null,GK,3.4);star(0,232,26,0,1);pop();dot(0,-318,13,SV,K,4)}
// ---------- the clock itself ----------
function dial(x,y,r,m,o={}){const on=o.on??CLKON;push(x,y);if(on>0)lite(0,0,r*2.1,'#ffd88a',.55*on);dot(0,0,r*1.17,vert(-r,2*r,GL,GD,GK),K,6);dot(0,0,r*1.02,mixc('#7a7ea8','#fff6dc',on),K,4.4);for(let i=0;i<60;i++){const a=i*TAU/60,b=i%5===0;line(r*(b?.84:.92)*sin(a),-r*(b?.84:.92)*cos(a),r*.97*sin(a),-r*.97*cos(a),K,b?5:2)}
 if(r>70)for(let i=1;i<=12;i++){const a=i*TAU/12;label(i,r*.68*sin(a),-r*.68*cos(a)+2,r*.23,i===12?'#d02a6a':'#2a2450',null,0,'center',F1)}
 const ha=m/720*TAU,ma=m/60*TAU,hd=(a,l,w,co)=>{push(0,0,a);poly([-w,r*.12,-w*1.3,-l*.55,0,-l,w*1.3,-l*.55,w,r*.12],co,K,4);pop()};hd(ha,r*.52,r*.055,'#2a2450');hd(ma+(o.jit??0),r*.86,r*.045,o.hc||'#d02a6a');if(o.sec!=null){push(0,0,o.sec/60*TAU);line(0,r*.2,0,-r*.9,K,6);line(0,r*.2,0,-r*.9,'#ff8a2a',3);pop()}dot(0,0,r*.09,GD,K,4)
 if(CRACKK>0)pathL([-r*.7,-r*.5,-r*.4,-r*.2,-r*.45,r*.1,-r*.1,r*.3,-r*.15,r*.8],K,3)
 c.beginPath();c.ellipse(-r*.34,-r*.4,r*.4,r*.22,-.7,0,TAU);paint('#ffffff30');pop()}
const DIALY=-238,DR=136
function clockHead(sil){ // (0,0) = its foot
 poly([-84,0,-74,-34,-58,-46,-58,-104,58,-104,58,-46,74,-34,84,0],vert(-104,104,'#3d49a0','#1d245e'),K,5.4);box(-90,-10,180,12,GD,K,4,4);box(-64,-52,128,10,GD,K,3.4,3)
 // cuckoo doors
 const o=CUCK;box(-26,-46,52,0,GD);c.beginPath();c.moveTo(-26,-12);c.lineTo(-26,-34);c.arc(0,-34,26,PI,TAU);c.lineTo(26,-12);c.closePath();paint(o>.05?'#ffcf6a':'#0f1538',K,3.6);for(const s of [-1,1]){push(s*26,-12,0,s*-(1-.8*o),1);poly([0,0,0,-24,26,-46,26,0],'#c8323a',K,3);dot(19,-20,3,GD,K,1.6);pop()}
 for(const s of [-1,1]){curve([s*58,-100,s*108,-92,s*128,-126,s*106,-144,s*94,-126],K,15,.6);curve([s*58,-100,s*108,-92,s*128,-126,s*106,-144,s*94,-126],GD,8,.6)}
 dial(0,DIALY,DR,CLK,{jit:HANDPULL,sec:SECH})
 // crown: a small copper dome with a lantern
 poly([-50,DIALY-DR-6,-40,DIALY-DR-22,40,DIALY-DR-22,50,DIALY-DR-6],GD,K,4.4);{const q=DIALY-DR-22;c.beginPath();c.moveTo(-34,q);c.bezierCurveTo(-34,q-34,-12,q-36,0,q-52);c.bezierCurveTo(12,q-36,34,q-34,34,q);c.closePath();paint(vert(q-52,52,'#7fe0c4','#2f9a88'),K,4.4)}
 const top=DIALY-DR-70-190*MASTK;line(0,DIALY-DR-68,0,top,K,12);line(0,DIALY-DR-68,0,top,SV,6);if(MASTK<=0||sil)dot(0,top-6,9,GD,K,3.6)}
let CUCK=0
function crystal(x,y,r=46,g=1,a=T*.6){push(x,y,a);const P=n=>Array.from({length:n},(_,i)=>[r*cos(i*TAU/n),r*sin(i*TAU/n)]),A=P(10);poly(A.flat(),radial(0,0,r,'#ffffff','#a8f0ff','#6a8aff','#b06aff'),K,5);for(let i=0;i<10;i++){const p=A[i],q=A[(i+3)%10];line(p[0],p[1],q[0],q[1],'#ffffffaa',2.4)}for(let i=0;i<10;i++)poly([A[i][0],A[i][1],A[(i+1)%10][0],A[(i+1)%10][1],A[i][0]*.55,A[i][1]*.55],['#ffffff55','#ff8ad044','#8affea44'][i%3]);pop();if(g>0){lite(x,y,r*4.6,'#a8e8ff',.6*g);for(let i=0;i<8;i++){const b=i*PI/4+T*.35;push(x,y,b);alpha(.22*g);poly([-5,-r,5,-r,22,-r*3.6,-22,-r*3.6],'#dff8ff');pop()}}}
const mastTop=()=>[0,baseY('clock')+DIALY-DR-70-190*MASTK]
function starRing(front){if(RNG<=0)return;const y=baseY('clock')+DIALY+6,n=14;push(0,y,-.09);c.beginPath();c.ellipse(0,0,300*RNG,70*RNG,0,front?0:PI,front?PI:TAU);paint(null,'#ffe08a55',13);c.beginPath();c.ellipse(0,0,300*RNG,70*RNG,0,front?0:PI,front?PI:TAU);paint(null,'#fff6cc',3);for(let i=0;i<n;i++){const a=i*TAU/n+T*1.5,s=sin(a);if((s>=0)!==!!front)continue;star(300*RNG*cos(a),70*RNG*s,(15+6*s)*RNG,T*3+i,1)}pop()}
const ringAt=a=>{const u=300*cos(a),v=70*sin(a),z=-.09;return[u*cos(z)-v*sin(z),baseY('clock')+DIALY+6+u*sin(z)+v*cos(z)]}
// a dome of light from the mirror ball: things slide off it like rain off an umbrella
function dome(){if(DOMEK<=0)return;const k=DOMEK,R=(wide()+230)*k,Q=(towerH()+110)*k;push();alpha(.9*sat(k*2));c.beginPath();c.ellipse(0,6,R,Q,0,PI,TAU);c.closePath();const g=c.createRadialGradient(0,0,Q*.5,0,0,Q*1.05);g.addColorStop(0,'#a8d8ff00');g.addColorStop(.75,'#a8d8ff12');g.addColorStop(1,'#d8c8ff55');c.fillStyle=g;c.fill();paint(null,'#f0f4ff',5);for(let j=1;j<5;j++){c.beginPath();c.ellipse(0,6,R,Q*j/5,0,PI,TAU);paint(null,'#ffffff30',2.6)}for(let i=1;i<9;i++){c.beginPath();c.ellipse(0,6,R*abs(cos(i*PI/9)),Q,0,i<5?-PI/2:PI,i<5?0:PI*1.5);paint(null,'#ffffff30',2.6)}for(let i=0;i<34;i++){const a=PI+rand(i+7)*PI,q=.5+.5*rand(i+80),tw=sat(sin(T*4+i*2));if(tw>0){push(R*cos(a)*q,6+Q*sin(a)*q,.4);alpha(tw*.8);box(-9,-7,18,14,CC[i%6]);pop()}}pop()}
function rainbow(a,b,h,k=1,w=13){if(k<=0)return;const co=['#ff5a6a','#ff9a3a','#ffe14a','#6ae07a','#4ab8ff','#a07aff'];const N=40;for(let j=-1;j<6;j++){const q=[];for(let i=0;i<=N*k;i++){const u=i/N,x=mix(a[0],b[0],u),y=mix(a[1],b[1],u)-h*4*u*(1-u),dx=b[0]-a[0],dy=b[1]-a[1]-h*4*(1-2*u),l=hypot(dx,dy),o=(j-2.5)*w;q.push(x-dy/l*o,y+dx/l*o)}if(q.length<4)continue;if(j<0){const m=[];for(let i=0;i<=N*k;i++){const u=i/N;m.push(mix(a[0],b[0],u),mix(a[1],b[1],u)-h*4*u*(1-u))}c.lineCap='butt';pathL(m,K,w*6+11);pathL(m,'#fff',w*6+3)}else{c.lineCap='butt';pathL(q,co[j],w+.8)}}c.lineCap='round'}
const rainAt=(a,b,h,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-h*4*u*(1-u)]
// paper pours over the edge of a floor
function curtain(s,k){if(k<=0)return;const y0=baseY('conf')-FH.conf+4,x=s*FW.conf,y1=mix(y0,0,sat(k*1.6));push();alpha(sat(k*3));for(let i=0;i<150;i++){const q=(rand(i)+T*(1.1+.5*rand(i+9)))%1,X=x+s*(6+74*rand(i*3))+10*sin(T*3+i),Y=mix(y0,0,q);if(Y>y1)continue;push(X,Y,T*4+i,1,abs(cos(T*5+i))*.8+.2);box(-9,-6,18,12,CC[i%6],K,1.8);pop()}pop();const h=66*sat((k-.35)*1.6);if(h>2){blob([x-s*30,2,x+s*10,-h,x+s*90,-h*.8,x+s*190,2],'#ffd8ec',K,4,.5);for(let i=0;i<34;i++)box(x+s*(-6+170*rand(i))-7,-h*.8*rand(i+4),14,9,CC[i%6],K,1.6)}}
// ---------- the whole tower ----------
const vis=k=>pk(k)>.01
const rising=()=>FLS.some(k=>k!=='clock'&&PR[k]>.001&&PR[k]<.999)
function floorBack(k){const im=wall(k);c.drawImage(im,-FW[k]-70,-FH[k]-5,2*FW[k]+140,FH[k]+10);push();BACK[k]();pop();ladder(LX[k],FH[k]);if(GLOWT<1){push();alpha(.62*(1-GLOWT));box(-FW[k]+12,-FH[k]+8,2*FW[k]-24,FH[k]-8,'#0a0d30');pop()}else if(GLOWT>0){lite(0,-FH[k]*.55,FW[k]*.9,'#ffcf7a',.17*GLOWT,FH[k]*.6)}}
function floorFront(k){c.drawImage(shell(k),-FW[k]-80,-FH[k]-44,2*FW[k]+160,FH[k]+60);const n=round(FW[k]/19);for(let i=-n;i<=n;i++){const x=i*FW[k]/n,o=GLOWT>0&&(i+n+floor(T*4))%3?GLOWT:0;dot(x,-FH[k]+4,4.6,o?'#fffbe0':'#7a6a4a',K,1.8);if(o&&i%2===0)lite(x,-FH[k]+4,20,'#ffd070',.5*o)}if(k==='gate')doors()}
function doors(){const k=DOORK;for(const s of [-1,1]){push(s*196,-4,0,-s*(1-.86*k),1);c.beginPath();c.moveTo(0,0);c.lineTo(0,-66);c.bezierCurveTo(30,-128,110,-158,196,-160);c.lineTo(196,0);c.closePath();paint(vert(-160,160,'#b8405a','#7a2038'),K,5);for(let i=0;i<3;i++)dot(48+i*52,-52-i*20,11,GD,K,3.4);dot(180,-70,8,GL,K,3);pop()}}
function towerBack(){starRing(0);heralds();for(let i=FLS.length-1;i>0;i--){const k=FLS[i];if(!vis(k))continue;push(0,baseY(k));floorBack(k);if(k==='pend')pendulum();pop()}}
function towerFront(){for(let i=FLS.length-1;i>0;i--){const k=FLS[i];if(!vis(k))continue;push(0,baseY(k));floorFront(k);pop()}}
function clockAll(){push(0,baseY('clock'));clockHead();pop();if(MASTK>0&&XB){const [x,y]=mastTop();crystal(x,y-34,46,GLOWT)}starRing(1)}
const collar=()=>{const w=wide()+34;for(const s of [-1,1]){box(s>0?w-34:-w-12,-12,46,16,GD,K,4,5)}if(rising()){for(let i=0;i<10;i++){const s=i%2?1:-1,q=(T*1.4+i*.37)%1;puff(s*(w-20+90*q),-10-50*q,60+60*q,i,.6*(1-q))}}}
// flags and lights run across the square, from the tower to its neighbours
const flagLine=(k=1,b=1)=>{if(k<=0)return;const e=has('conf')?at('conf',0,-FH.conf):at(bottomK()==='clock'?'clock':bottomK(),0,-150),w=has('conf')?FW.conf:FW.kit;bunting([-w,e[1]+6],[-1500,-330],e[1]>-300?46:150,ALL.slice(0,13),{k,bulb:b,s:1.3});bunting([w,e[1]+6],[CX-300,CTOP-20],110,ALL.slice(13),{k,bulb:b,s:1.3})}
const flagPole=o=>{if(FLG<=0&&!o)return;line(-1500,0,-1500,-340,K,14);line(-1500,0,-1500,-340,SV,7);dot(-1500,-346,12,GD,K,4)}
// two golden trumpets, the arms of the tower, and two little pavilions on the wide floor
const heralds=()=>{if(!vis('conf'))return;push(0,baseY('conf')-FH.conf*.52);for(const s of [-1,1]){push(s*(FW.conf-8),0,0,s,1);curve([0,26,60,30,96,0,140,-46],K,24,.6);curve([0,26,60,30,96,0,140,-46],GD,15,.6);curve([4,22,60,25,92,-3,134,-46],GL,4,.6);push(140,-46,-.82);poly([-6,-9,34,-16,72,-46,72,46,34,16,-6,9],vert(-46,92,GL,GD,GK),K,5.4);c.beginPath();c.ellipse(72,0,15,46,0,0,TAU);paint('#a8307a',K,5);c.beginPath();c.ellipse(72,0,8,30,0,0,TAU);paint('#5a1444');pop();poly([54,36,94,14,88,74,70,62,56,82],PK,K,4);pop()}pop()}
const pavilions=()=>{if(!vis('gate'))return;push(0,baseY('gate')-FH.gate);for(const s of [-1,1]){push(s*520,0);for(const u of [-34,34]){box(u-7,-96,14,90,CREAM,K,4)}box(-24,-90,48,84,GLOWT>.1?'#ffcf6a':'#20265e',K,3);box(-46,-10,92,12,GD,K,4,3);box(-48,-104,96,14,GD,K,4,3);c.beginPath();c.moveTo(-42,-104);c.bezierCurveTo(-50,-150,-14,-158,0,-190);c.bezierCurveTo(14,-158,50,-150,42,-104);c.closePath();paint(hor(-42,84,'#7fe0c4','#4ab8a0','#2f8a7a'),K,5);star(0,-200,13,0,1);pop()}pop()}
// ===================== The party zombies: dressed up for a ball that ended long ago =====================
// kinds: 0 gentleman · 1 lady in sequins · 2 very tall waiter · 3 big crooner · 4 crawler with a paper blower · 5 floats under balloons
const ZSK=['#8fdcb4','#b7a4e0','#74c8c6','#c4dc8a'],ZH=[104,112,140,150,48,104],ZS=.8
const GOAL={0:[96,-74],1:[98,-76],2:[116,-104],3:[126,-108],4:[96,-60],5:[96,-74]} // feet below the edge while the hands hold it · middle of the head above the feet
function zdraw(k,v,ph,pose){ // (0,0) = its feet, facing right
 const co=ZSK[v&3],dk=lit(co,-.34),lt=lit(co,.3),a=ph*TAU,clb=pose==='climb',grab=pose==='grab',daze=pose==='daze',fall=pose==='fall',sit=pose==='sit',run=pose==='run',ears=pose==='ears',dance=pose==='dance',bang=pose==='bang',wave=pose==='wave',up=clb||grab||daze,shv=pose==='push',swg=pose==='swing',lgh=pose==='laugh',rst=pose==='rest',mrc=pose==='march',ch2=pose==='cheer2',twi=pose==='twist',rdy=pose==='ready',hrt=pose==='hurt',lok=pose==='look',hpp=pose==='hop',joy=lgh||mrc||ch2||twi
 const suit=[['#2f3a78','#8a2f5a','#3a6a5a','#5a3a80'],['#d83a7a','#c89a2a','#3a7ad8','#8a3ad0'],['#22264a','#3a2246','#22264a','#3a2246'],['#f4f0ff','#ffe0b0','#d8f0ff','#ffd0e4'],['#7a4a8a','#3a6a8a','#8a5a3a','#3a6a5a'],['#3a6a5a','#5a3a80','#2f3a78','#8a2f5a']][k][v&3]
 const limbZ=(p,w,q)=>{curve(p,K,w+7,.6);curve(p,q,w,.6)}
 const shoe=(x,y,r=0)=>{push(x,y,r);blob([-9,-9,6,-10,22,-3,20,4,-10,4],k===1?PK:k===3?'#fff':'#1a1830',K,3.2,.6);if(k!==1)box(-4,-13,12,6,k===3?GD:'#fff',K,2);pop()}
 const mitt=(x,y,r)=>{push(x,y,r);dot(3,0,9.4,lt,K,3.2,8.4);for(const i of [-1,0,1]){line(8,i*5,17,i*7,K,7.6);line(8,i*5,16,i*7,lt,3.6)}pop()}
 const head=(x,y,r,tl)=>{push(x,y,tl,r/30) // a gumdrop: narrow on top, a big jaw below
  c.beginPath();c.moveTo(-14,-34);c.bezierCurveTo(8,-42,24,-30,25,-10);c.bezierCurveTo(26,4,36,8,33,22);c.bezierCurveTo(28,36,-18,38,-27,20);c.bezierCurveTo(-32,2,-28,-28,-14,-34);c.closePath();paint(radial(0,0,40,lt,co,dk),K,4.6)
  pathL([-20,-14,-11,-9],dk,3);pathL([-19,-7,-10,-14],dk,3);dot(-16,14,6,lit(co,-.2),null,0,4)
  if(daze||sit)for(const [u,w,rr] of [[4,-10,10.4],[21,-9,8.6]]){dot(u,w,rr,'#fff6d8',K,3.2);const P=[];for(let i=0;i<13;i++){const b=i*.95+a*(u<9?1:-1),q=.6+i*.5;P.push(u+q*cos(b),w+q*sin(b))}pathL(P,K,2.3)}
  else if(ears)for(const [u,w,e] of [[4,-10,1],[21,-9,-1]])pathL([u-7*e,w-6,u+5*e,w,u-7*e,w+6],K,4.2)
  else if(dance||wave||joy){for(const u of [4,21]){c.beginPath();c.arc(u,-7,7,PI*1.08,PI*1.92);paint(null,K,4)}}
  else for(const [u,w,rr] of [[4,-10,10],[21,-9,8.4]]){dot(u,w,rr,'#ffffff',K,3.2);dot(u+3,w+(up?-3:1),3.1,'#7a1f4a');c.beginPath();c.arc(u,w,rr+.6,PI*(fall?1.25:1.02),PI*(fall?1.75:1.98));c.closePath();paint(dk,K,2.6)} // sleepy lids
  const m=fall||hrt||hpp?1.4:swg?1.5:run?.55+.3*sin(a*2):dance||wave?.9:ears?.4:.8;if(dance||wave||joy){c.beginPath();c.arc(12,11,14,.1,PI-.1);c.closePath();paint('#4a1530',K,3.2);poly([4,12,10,12,7,18],'#fff',K,1.5);poly([15,12,21,12,18,18],'#fff',K,1.5)}else{blob([-6,14,8,12,26,13,25,18+8*m,12,20+9*m,-4,18+7*m],'#4a1530',K,3.2,.6);for(const u of [0,19])poly([u,18+7*m,u+6,18+7*m,u+3,10+6*m],'#fffbe0',K,1.8)} // two teeth from below
  // what it wears on its head: everybody has a party hat
  if(k===2){box(-22,-40,48,8,'#22264a',K,3.4,3);poly([-15,-40,-18,-78,22,-78,19,-40],'#22264a',K,4);box(-16,-50,36,9,PK,K,2.4)}
  else if(k===3){blob([-26,-22,-30,-44,-8,-54,20,-52,40,-40,34,-28,12,-32,-8,-24],'#2a1f4a',K,4,.6);push(12,-10);for(const u of [-8,9])star(u,0,13,-.1,0);pop();poly([-24,-44,-8,-84,8,-50],GD,K,3.4);dot(-8,-86,6,'#fff',K,2.4)}
  else if(k===1){const h=['#ff9a4a','#5a2a7a','#ffe07a','#d83a5a'][v&3];blob([-26,-4,-36,4,-37,-22,-22,-42,4,-46,26,-36,33,-20,24,-24,2,-32,-16,-22],h,K,4,.6);curve([-32,-20,-6,-36,30,-24],K,9,.6);curve([-32,-20,-6,-36,30,-24],GD,5,.6);push(-22,-32,-.3);blob([0,4,-9,-18,-3,-46,9,-24],PK,K,3.2,.7);line(0,0,-1,-36,'#fff',2);pop()}
  else{const h=[PK,CY,GD,'#8affa0'][v&3];push(2,-36,k===4?.3:-.12);poly([-17,2,0,-44,17,2],h,K,4);pathL([-10,-14,9,-20],'#fff',4);pathL([-14,-4,13,-9],'#fff',4);dot(0,-46,7,'#fff',K,3);pop()}
  pop()}
 if(k===4){const f=sin(a);limbZ([-20,-12,-46,-9,-64,-4+3*f],12,'#2a2648');shoe(-68,-3,.4);blob([-30,-30,4,-36,18,-16,4,-2,-28,-3],suit,K,4.2,.5);poly([-8,-34,14,-34,18,-6,2,-10,-8,-4],'#fff',K,3);limbZ([6,-18,30,-27-6*f,46+9*f,-6],9,co);mitt(48+9*f,-5,.2);limbZ([-4,-12,14,-6,32-9*f,-3],9,co);mitt(36-9*f,-3,.2);head(20,-46+2*f,22,.02);line(38,-34,66+10*max(0,f),-38,K,9);line(38,-34,66+10*max(0,f),-38,PK,5);return}
 const s=k===3?1.28:k===2?1.1:1,bob=dance?-5*abs(sin(a)):run||mrc?-3*abs(sin(a)):lgh?-3*abs(sin(a*2)):sit||rst?22:rdy?7:0,sway=dance||twi?.13*sin(a):swg?mix(-.22,.3,E(.1,.5,ph)):rst?-.08:run?.1:sit?-.12:fall?-.1:clb?-.05:.02,hy=k===2?-104:k===3?-84:k===1?-76:-74
 push(0,bob,sway,s);const hip=k===2?-48:-34
 for(const d of [1,-1]){if(sit||rst){limbZ([d*5,-32,18+d*5,-30-4*d,38+d*4,-24+2*d],9,'#2a2648');shoe(42+d*4,-22+2*d,-1.1);continue}const q=run||mrc?.62*sin(a+(d>0?0:PI)):shv?.5*sin(a+(d>0?0:PI))-.35:swg?.62*d:rdy?.75*d:hpp?.8*d:ch2?.5*d:twi?.42*d+.3*sin(a+d):clb?1.4*sin(a+(d>0?0:PI)):fall?1.1*d+.35*sin(a*2+d):up?.3*sin(a+d):dance?.55*d+.3*sin(a+d):.24*d,lf=run||dance||mrc?max(0,cos(a+(d>0?0:PI))):clb?.9*max(0,sin(a+(d>0?0:PI))):shv?.5*max(0,cos(a+(d>0?0:PI))):hpp?.7:fall?.55:0,fx=26*q*(up?.5:1)-(up?6:0),fy=-4-13*lf+(up?8:0);limbZ([d*6,hip,d*6+fx*.5+6,(hip+fy)/2,fx,fy],k===3?12:9,k===3?lit(suit,d>0?-.14:0):k===1?lt:d>0?'#2a2648':'#3a3560');shoe(fx+3,fy,run?-.5*lf:0)}
 const U0=k===3?-116:k===2?-126:-128,rch=shv?[[45,-74+2*sin(a)],[41,-56-2*sin(a)]]:swg?(()=>{const u=ph<.5?E(.12,.5,ph):1,v=ph>.5?E(.5,.95,ph):0;return[[mix(mix(-40,50,u),18,v),mix(-92,-58,u)+14*v-46*sin(u*PI)],[mix(34,-20,u),mix(-58,-44,u)]]})():lgh?[[19,-40+3*sin(a*2)],[2,-36-3*sin(a*2)]]:rst?[[30,-34],[24,-26]]:mrc?[[45,-72+3*sin(a)],[43,-62+3*sin(a)]]:ch2?[[26,hy-30],[-20,hy-30]]:twi?[[30*cos(a*.5)+8,-62],[-30*cos(a*.5)-4,-50]]:rdy?[[24,-34],[-26,-40]]:hrt?[[34,-96+8*sin(a*3)],[-34,-90-8*sin(a*3)]]:lok?[[25,hy-3],[-20,-40]]:hpp?[[36,-98],[-32,-96]]:clb?[[22,U0+15+13*sin(a)],[37,U0+15-13*sin(a)]]:daze?[[25,U0+4],[-33,-44+7*sin(a)]]:grab?[[23,U0+2],[38,U0+10]]:fall?[[46,-100+13*sin(a*2)],[-40,-98-13*sin(a*2)]]:ears?[[36,hy-4],[-26,hy]]:sit?[[27,-22],[-28,-18]]:dance?[[34,hy-26+12*sin(a)],[-30,hy-22-12*sin(a)]]:wave?[[40+8*sin(a),hy-34],[-22,-44]]:bang?[[34+15*max(0,sin(a)),-84-8*max(0,-sin(a))],[34+15*max(0,-sin(a)),-62-8*max(0,sin(a))]]:[[46,-66+6*sin(a)],[36,-46-6*sin(a)]]
 const t=hy+30;limbZ([7,t+8,(7+rch[0][0])/2+4,(t+8+rch[0][1])/2+7,...rch[0]],9,lit(suit,-.3))
 if(k===1){blob([-17,t+2,15,t+2,18,-46,27,-18,12,-12,0,-16,-12,-11,-27,-18,-18,-46],suit,K,4.4,.4);for(let i=0;i<13;i++)dot(-14+rand(i)*28,t+10+rand(i+9)*(-24-t),2.4,'#ffffffaa');curve([-22,t+16,-12,t+2,4,t+8,20,t,26,t+22],K,16,.7);curve([-22,t+16,-12,t+2,4,t+8,20,t,26,t+22],'#fff0fa',10,.7)}
 else{const w=k===3?26:18;blob([-w,t+2,w-2,t+2,w+3,-38,w-1,-24,-w,-24,-w-4,-38],suit,K,4.4,.4);poly([-4,t+2,w-3,t+2,w-3,-36,6,-30],k===3?GD:'#ffffff',K,3);if(k===3){for(let i=0;i<4;i++)star(5,t+14+i*11,5,0,0);for(const u of [-w-2,w])for(let i=0;i<4;i++)line(u,t+12+i*8,u+(u<0?-8:8),t+17+i*8,GL,3)}else{poly([-w+1,-30,-w-8,-6,-6,-26],suit,K,3.6);push(6,t+8);poly([0,0,-10,-7,-10,7],PK,K,2.6);poly([0,0,10,-7,10,7],PK,K,2.6);dot(0,0,3.4,PK,K,2);pop();for(let i=0;i<2;i++)dot(8,t+22+i*11,2.2,K)}}
 head(5,hy,k===3?27:k===2?25:28,clb?-.2+.06*sin(a):daze?-.5+.12*sin(a):fall?-.42:sit?.12*sin(a):grab?-.22:shv?.12+.05*sin(a):lok?.14*sin(a):rst?-.16+.08*sin(a):lgh?-.24+.08*sin(a*2):hrt?-.3:swg?.1:dance?.1*sin(a+1):.05*sin(a))
 limbZ([-7,t+9,(rch[1][0]-7)/2,(t+9+rch[1][1])/2+9,...rch[1]],9,suit);mitt(...rch[0],up?-1.3:dance?-1:-.1);mitt(...rch[1],up?-1.4:dance?-2:.1)
 if(k===2&&(run||pose==='stand'||pose==='stand2'||lok||dance)){const [u,w]=rch[0];push(u+8,w-14,dance?.1*sin(a):0);dot(0,0,36,SV,K,3.6,6);for(let i=0;i<3;i++){poly([-20+i*16,-6,-24+i*16,-26,-8+i*16,-26,-12+i*16,-6],'#ffd0ec',K,2.4);dot(-16+i*16,-26,8,PK,K,2,3)}pop()}
 pop()}
const zPic=(k,v,f,pose)=>layer('z'+k+v+pose+f,240,250,()=>{push(120,220);zdraw(k,v,f/8,pose);pop()},1.12)
function zom(k,i,ph,pose,o={}){push(0,0,o.a??0,(o.d??1)*(o.s??1)*ZS,(o.s??1)*ZS);zdraw(k===5?0:k,i&3,ph,pose);pop() /* drawn anew in every picture: 60 different poses a second, no stop-motion */}
function balloons(x,y,n,s=1,sd=0){for(let i=0;i<n;i++){const u=(i-(n-1)/2)*25+5*sin(T*2+i+sd),v=-74-18*((i*7)%3)+4*sin(T*2.6+i*2);line(0+x,y,x+u*s,y+v*s+22*s,'#ffffffcc',2);push(x+u*s,y+v*s,.1*sin(T*2+i),s);dot(0,0,19,CC[(i+sd)%6]==='#ffffff'?'#ff8a4a':CC[(i+sd)%6],K,3.6,23);dot(-6,-8,5,'#ffffffaa',null,0,7);poly([-4,23,4,23,0,18],K);pop()}}
// ===================== What a crowd of zombies wants =====================
// Nobody stands and waves any more. A squad has a wall in front of it (the tower, a truck, a boss, the dome, a row of balls) and works on it:
// heave (hands on the wall, or on the back of the one in front) · charge (back off, run, crash into it, bounce, sit, get up) ·
// leap (jump to the ledge, peep, hop down again) · stack (one climbs on the shoulders of another). Each one starts and ends with the hands on the wall.
// OLD: the hook keeps the pictures it was approved with, so it plays the levels as they were
let OLD=0
const HANDX=41,GAPX=62 // middle of a zombie to the wall · to the back of the one in front
const PH_LEN={heave:2.9,charge:3.3,leap:3.1,stack:3.7}
function squad(lv,o){ // o: {s, W:t=>edge of the wall (as |x| from o.c), kinds, sd, H:t=>height of the ledge or 0, c: middle}
 const q={s:o.s,plan:[],c:o.c||0},N=Math.ceil((lv.dur+14)*20);q.tab=new Float32Array(N+2);q.tH=new Float32Array(N+2);for(let i=0;i<N+2;i++){const t=i/20-10;applyState(lv,clamp(t,0,lv.dur));q.tab[i]=o.W?o.W(clamp(t,0,lv.dur)):wide()+4;const b=bottomK();q.tH[i]=o.noH?0:b!=='clock'&&pk(b)>.98&&!rising()?FH[b]:0}
 q.H=t=>q.tH[clamp(floor((t+10)*20),0,N)]
 q.W=t=>{const u=clamp((t+10)*20,0,N),i=floor(u);return mix(q.tab[i],q.tab[i+1],u-i)};q.V=t=>(q.W(t+.05)-q.W(t-.05))/.1
 const mv=new Float32Array(N+2),sm=new Float32Array(N+2);for(let i=1;i<=N;i++)mv[i]=abs(q.tab[i+1]-q.tab[i-1])*10>55?1:0;for(let i=0;i<N+2;i++){let a=0;for(let k=-5;k<=5;k++)a=max(a,mv[clamp(i+k,0,N)]);sm[i]=a}for(let i=0;i<N+2;i++){let a=0;for(let k=-7;k<=7;k++)a+=sm[clamp(i+k,0,N+1)];mv[i]=a/15}q.M=t=>{const u=clamp((t+10)*20,0,N),i=floor(u);return mix(mv[i],mv[i+1],u-i)} // 0 the wall stands · 1 it moves
 const K=o.kinds||['charge','heave','leap','charge','stack','heave'];let t=-10+3*rand(o.sd*5+1),i=floor(rand(o.sd*3+2)*K.length);while(t<lv.dur+3){const k=K[i%K.length],D=PH_LEN[k]*(.92+.2*rand(o.sd+i*7));q.plan.push({t,D,k});t+=D;i++}
 return q}
const phaseAt=(q,t)=>{let i=0;while(i<q.plan.length-1&&q.plan[i+1].t<=t)i++;return q.plan[i]}
const BACKOFF=(j,p)=>104+34*rand(p.t*3+1) // the whole file backs off together, so nobody runs through anybody
const crashT=j=>1.5+.07*min(j,4)
function working(z,t){ // -> state with the hands on the wall
 const Q=z.sq,s=Q.s,j=z.j,p=phaseAt(Q,t),u=(t-p.t)*PH_LEN[p.k]/p.D,W=Q.W(t),m=Q.M(t),X0=W+HANDX+j*GAPX,in_=-s
 let dx=0,y=z.lane,pose='push',a=in_*(.13+.05*sin(t*6.9+j*.8)),d=in_,ph=t*1.15+j*.21,sq=1,dz=0
 const heave=()=>{const w=sin(u*7.2-j*.55);dx=-5*max(0,w)+7*max(0,-w);a=in_*(.16+.1*w)}
 if(p.k==='heave')heave()
 else if(p.k==='charge'){const B=BACKOFF(j,p),c=crashT(j)
  if(u<.16){dx=0;pose='stand2';a=0}
  else if(u<.86){const w=E(.16,.86,u);dx=B*w;pose='run';d=s;a=s*.06;ph=t*2.1+j*.2}
  else if(u<1.08){dx=B+10*sin(sat((u-.86)/.22)*PI);pose='ready';d=in_;a=s*.12;sq=.9}
  else if(u<c){const w=(u-1.08)/(c-1.08);dx=B*(1-w**1.55);pose='run';a=in_*.24;ph=t*3.1+j*.2}
  else{const q=u-c,R=30+13*min(j,3),f=j%2===0; // the crash: flat against it, thrown back, down on the seat (every other one only staggers)
   if(q<.07){dx=-6;sq=1.24;pose='push';a=0}
   else if(q<.45){const w=(q-.07)/.38;dx=R*(1-(1-w)**2);y=z.lane-(f?26:12)*sin(w*PI);pose=f?'fall':'hurt';a=s*(f?.5:.22)*sin(w*PI*.8);dz=q>.2}
   else if(f&&q<1.12){dx=R;pose='sit';sq=q<.57?1-.26*sin((q-.45)/.12*PI):1;a=.05*sin(q*16);dz=1}
   else if(!f&&q<.8){dx=R;pose='hurt';a=s*.12*sin(q*15);dz=1}
   else{const w=E(f?1.12:.8,3.28-c,q);dx=R*(1-w);pose=w<1?'run':'push';a=in_*.1*w;ph=t*1.9+j*.2;d=in_}}}
 else if(p.k==='leap'){const H=Q.H(p.t+.3),can=H>120&&H<230&&j<2,g=GOAL[z.k][0];
  if(!can||z.k===3)heave()
  else{const t0=.55*j,w=u-t0,yh=-H+g,xh=12-HANDX-j*GAPX; // feet hang below the ledge, both hands on it
   if(w<0||w>2.45)heave();else if(w<.34){pose='ready';sq=1-.16*sin(w/.34*PI*.5);dx=14*sin(w/.34*PI);a=0}
   else if(w<.72){const e=(w-.34)/.38;dx=xh*e;y=mix(z.lane,yh,1-(1-e)**2);pose='climb';a=0;ph=e*.5}
   else if(w<1.75){const e=w-.72,up=26*sin(sat(e/1.03)*PI);dx=xh;y=yh-up;pose=up>14?'climb':'grab';a=.05*sin(e*9);ph=e*1.1}
   else{const e=(w-1.75)/.42;if(e<1){dx=xh*(1-e);y=mix(yh,z.lane,e*e);pose='hop';a=0}else{pose='ready';sq=1-.2*sin(sat((w-2.17)/.28)*PI);a=0;dx=0}}}}
 else if(p.k==='stack'){ // the second one climbs on the shoulders of the first and slaps at the ledge
  if(j===1&&Q.n>1){const w=u-.25,xs=-GAPX+4,ys=-74;if(w<0)heave();else if(w<.3){pose='ready';sq=1-.14*sin(w/.3*PI)}else if(w<.74){const e=(w-.3)/.44;dx=xs*e;y=z.lane+ys*e-46*sin(e*PI);pose='hop'}
   else if(w<2.7){const e=w-.74;dx=xs+5*sin(e*5.5);y=z.lane+ys+2*sin(e*13);pose='climb';a=.09*sin(e*5.5+.6);ph=e*1.5}else{const e=(w-2.7)/.42;if(e<1){dx=xs*(1-e);y=z.lane+ys*(1-e)-30*sin(e*PI);pose='hop'}else heave()}}
  else if(j===0){pose='push';const on=u>.99&&u<2.95;a=in_*.1+(on?.06*sin(u*5.5):0);sq=on?.93+.02*sin(u*13):1;dx=on?3*sin(u*5.5):0}
  else heave()}
 if(m>.02){ // the wall itself runs: after it, or shoved back by it
  const v=Q.V(t);dx*=1-m;y=mix(y,z.lane,m);if(m>.5){sq=1;dz=0;d=in_;if(v>20){pose='push';a=in_*.28;ph=t*2.6+j*.2;return{x:Q.c+s*(X0+dx),y,pose,a,d,ph,sq,dz,skid:v>60}}pose='run';a=in_*.1;ph=t*2.4+j*.17}}
 return{x:Q.c+s*(X0+dx),y,pose,a,d,ph,sq,dz}}
// one of them leaves the wall to go for a ball that is down in the street
function errand(z,t){const e=z.err;if(!e)return null;const t0=e.t-e.go,t1=e.t+1.25,t2=t1+e.home;if(t<t0&&!e.first||t>t2)return null
 if(e.first&&t<e.t-.28)return{x:e.x+e.s*(40+245*(e.t-.28-t)),y:e.y,pose:'run',a:-e.s*.08,d:-e.s,ph:t*2.7}
 if(t<e.t-.28){const b=working(z,t0),w=(t-t0)/(e.go-.28),X=e.x+e.s*40;return{x:mix(b.x,X,w),y:mix(b.y,e.y,E(0,.6,w)),pose:'run',a:0,d:X>b.x?1:-1,ph:t*2.7}}
 if(t<t1)return swipe(e.x+e.s*40,e.x,e.y,-e.s,t-e.t,t)
 const b=working(z,t2),w=(t-t1)/e.home,X=e.x;return{x:mix(X,b.x,w),y:mix(e.y,b.y,w),pose:'run',a:0,d:b.x>X?1:-1,ph:t*2.4}}
// a big slap: q seconds from the touch. xa: where he winds up, xb: where he stands when it lands
function swipe(xa,xb,y,d,q,t){if(q<0){const w=E(-.28,0,q);return{x:mix(xa,xb,w),y,pose:'swing',a:d*(-.16+.36*w),d,ph:.02+.48*sat((q+.28)/.28)**1.4}}
 if(q<.3)return{x:xb+d*8*E(0,.12,q),y,pose:'swing',a:d*.2*(1-q/.3),d,ph:.5+.45*q/.3};return{x:xb+d*8,y:y-7*abs(sin((q-.3)*9)),pose:'laugh',a:-d*.08,d,ph:q*1.8}}
// ---------- a ball gets a real knock: thrown, it bounces and rolls fast, lies dizzy, shakes itself and comes back ----------
// k: {n, t, s: way it flies, D: how far, h: first bounce, dur, wall: distance to something hard on the way, help: who pulls it back}
const TFLY=.74
function knock(k,t){const q=t-k.t;if(q<-1e-6||q>k.dur+1e-6)return null;const back=k.dur-(k.ret??.55),f=q=>{const u=sat(q/TFLY);return 1-(1-u)**2.3}
 const P=d=>k.wall&&d>k.wall?k.wall-(d-k.wall)*.55:d,D1=k.D1=P(k.D),turns=max(1,round(k.D/27/TAU*1.25));let x,y=0,rot=0,ph
 if(q<TFLY){const u=q/TFLY,g=f(q);x=P(k.D*g);y=u<.46?-k.h*sin(u/.46*PI)+(k.up||0)*(1-u/.46):u<.76?-.42*k.h*sin((u-.46)/.3*PI):-.14*k.h*sin((u-.76)/.24*PI);rot=k.s*TAU*turns*g;ph='roll'}
 else if(q<back){x=D1;ph='dizzy'}else{const w=E(back,k.dur,q);x=k.stay?D1:D1*(1-w);y=-16*abs(sin(w*PI*2))*(k.help?.4:1);ph='back'}
 const v=(P(k.D*f(q+.01))-P(k.D*f(q-.01)))/.02,b=min(abs(q-.46*TFLY),abs(q-.76*TFLY),k.wall?abs(q-(k.tw??=(()=>{for(let i=0;i<60;i++)if(k.D*f(i/60*TFLY)>=k.wall)return i/60*TFLY;return 9})())):9)
 return{dx:k.s*(k.stay?x-D1:x),dy:y,rot,ph,q,v:k.s*v,flat:q<TFLY?E(.07,0,b)*.24:0,k}}
const knockOf=(n,t)=>{for(const k of S.knocks||[])if(k.n===n&&t>=k.t&&t<=k.t+k.dur)return k;return null}
function rolling(n,p,r){ // the ball while it tumbles: speed lines, a trail and the hands tucked in
 const K0=p.kn,k=r/19,cx=p.x,cy=p.y-r,sp=sat(abs(K0.v)/520),dir=sign(K0.v||1);if(p.y0!==undefined)dot(cx,p.y0+1,r*(1-min(.4,-K0.dy/260)),'#0f0a2e66',null,0,r*.2)
 if(sp>.12){push();for(let i=3;i>0;i--){alpha(.13*sp*(4-i)/3);dot(cx-dir*i*20*sp,cy+(i%2?2:-2),r*.94,'#ffffff')}alpha(.85*sp);for(const [u,l] of [[-17,60],[-3,92],[12,70]])line(cx-dir*(r+10),cy+u,cx-dir*(r+10+l*sp),cy+u,'#ffffff',5);pop()}
 push(cx,cy+r*K0.flat,0,1+K0.flat,1-K0.flat);c.rotate(K0.rot);ball(n,0,r,r,p.d,{ns:1,mood:1,gear:'@'+n});for(const [u,v] of [[13,13],[-13,13]])hand(u*k,v*k,0,k);pop()}
// what a knock leaves in the picture: the flash of the touch, dust where it bounces, stars over the dizzy one, the toy it dropped
function drawKnocks(){for(const k of S.knocks||[]){const q=T-k.t;if(q<-.02||q>k.dur)continue;const [x,y]=k.at;if(q<.8)bam(q,x-k.s*22,y-34,1.25)
  const yb=y-(k.up||0),D=[[.46*TFLY,.72],[.76*TFLY,.94]];if(k.wall&&k.tw<9)D.push([k.tw,-1]);for(const [tb,g] of D){const w=q-tb;if(w<0||w>.42)continue;if(g<0){bam(w,x+k.s*(k.wall+24),y-40,.8);continue}const X=x+knock(k,k.t+tb).dx+(k.stay?k.s*k.D1:0);for(let i=0;i<3;i++)puff(X+(i-1)*22*(1+w*2),yb-5,26*(1+w*2),i,.55*(1-w/.42))}
  if(k.w&&q<k.dur){push(k.px??x,y-9,k.s*.12);if(q<.3)c.translate(-k.s*20*q/.3,-70*sin(q/.3*PI)),c.rotate(q*14);if(k.w==='lid')c.rotate(1.5),shield(k.n,.9);else c.translate(-26,0),WPN[k.w]?.f();pop()}
  if(q>TFLY*.8&&q<k.dur-.3){const w=where(k.n);if(w)birds(w.x,w.y-74,1.1)}}}
// ---------- the crash of a charge: dust, a small flash ----------
function crashes(Z,lv){const o=[];for(const z of Z){if(z.way!=='raid')continue;for(const p of z.sq.plan){if(p.k!=='charge')continue;const t=p.t+crashT(z.j)*p.D/PH_LEN.charge;if(t<max(0,z.ta+.3)||t>min(z.tk,lv.dur)||z.err&&t>z.err.t-z.err.go&&t<z.err.t+1.25+z.err.home)continue;if(z.sq.M(t)>.1)continue;o.push([t,z.sq.c+z.sq.s*(z.sq.W(t)+z.j*GAPX),z.lane-52,z.j])}}return o.sort((a,b)=>a[0]-b[0])}
function drawTouch(){for(const [t,x,y,j] of S.touch||[]){const q=T-t;if(q<0||q>.6)continue;bam(q,x,y,j?.42:.62);for(let i=0;i<2;i++)puff(x+(i?16:-10),y+50,22*(1+q*2),i,.5*(1-q/.6))}}
// ---------- other things to do ----------
const tri=u=>{u=((u%2)+2)%2;return u<1?u:2-u}
// after the raid: another thing to do, from a moment on. z.next=[[t,act,x,{g}]]
function later(z,t){let i=z.next.length-1;while(i>=0&&t<z.next[i][0])i--;if(i<0)return null;const at=k=>{const [,act,x,g]=z.next[k],q={...z,x1:x,g:{n:z.n1,...g},i:z.i1};return u=>ACTS[act](q,u)}
 const [t0]=z.next[i],to=at(i),from=i?at(i-1)(t0):errand(z,t0)||working(z,t0),D=abs(to(t0).x-from.x),dt=max(.5,D/250),w=(t-t0)/dt;if(w>=1)return to(t);const e=to(t0+dt);return{x:mix(from.x,e.x,w),y:mix(from.y,e.y,w),pose:'run',a:0,d:e.x>from.x?1:-1,ph:t*2.4+z.sd*.1}}
const ACTS={
 // walks round something, stops, bends towards it, has a sniff
 prowl(z,t){const P=5.4+1.6*rand(z.sd+3),u=((t/P+rand(z.sd))%1+1)%1,A=(z.g.amp??95),k=u<.36?E(0,.36,u):u<.5?1:u<.86?1-E(.5,.86,u):0,mv=u<.36||u>=.5&&u<.86;const o=k*A*(z.sd%2?1:-1),d=u<.36?(z.sd%2?1:-1):u<.5?(z.x1>(z.g.mid??0)?-1:1):u<.86?(z.sd%2?-1:1):(z.x1>(z.g.mid??0)?-1:1);return{x:z.x1+o,y:z.lane,pose:mv?'run':'look',a:mv?0:d*.1*sin(t*2.2+z.sd),d,ph:mv?t*1.7:t*.7+z.sd}},
 // really dances: travels, turns, jumps on the beat, the arms change with the step
 disco(z,t){const B=t*1.95,b=floor(B),f=B-b,m=(floor(b/4)+z.sd)%3,A=z.g.amp??46,o=A*(tri(B/4+rand(z.sd))-.5)*2,d=tri(B/4+rand(z.sd)+.001)>=tri(B/4+rand(z.sd))?1:-1;return{x:z.x1+o,y:z.lane-(m===1?20:9)*abs(sin(f*PI)),pose:m===0?'march':m===1?'cheer2':'twist',a:.12*sin(B*PI),d:m===2&&b%2?-d:d,ph:B*.5}},
 // follows a line of friends, both hands on the shoulders in front
 march(z,t){const g=z.g,V=70,A=g.amp??190,P=2*A/V,u=t/P+(g.ph??0),x=(g.mid??(g.x[0]+g.x[1])/2)+(tri(u-z.i*GAPX*1.04/V/P*0)-.5)*2*A,d=tri(u+.002)>tri(u)?1:-1,H=t>(g.jump??1e9)?1:0,n=g.n;const f=t*1.6;return{x:x+(z.i-(n-1)/2)*52,y:z.lane-(H?40*abs(sin((t-g.jump)*PI)):6*abs(sin(f*TAU))),pose:H?'cheer2':'march',a:.05*sin(f*TAU),d,ph:f}},
 // sits down on the kerb and looks at a page of the old year
 rest(z,t){return{x:z.x1,y:z.lane,pose:'rest',a:.03*sin(t*1.3+z.sd),d:z.x1>0?-1:1,ph:t*.35+z.sd*.2,page:z.sd%3!==1}},
 munch(z,t){return{x:z.x1,y:z.lane,pose:'rest',a:.02*sin(t*5+z.sd),d:z.x1>(z.g.mid??0)?-1:1,ph:t*1.4+z.sd*.2,cake:1}}}
// ===================== Who works where =====================
let CARS=FLS // the shared crew code calls the floors "cars"
const STN={ // place: floor, x of the thing, kind, side it faces, height, first level
 key:['clock',112,'key',-1],log:['bell',-124,'log',1,0,3],drum:['bell',184,'drum',-1,0,4],stove:['kit',214,'stove',1,0,5],cocoa:['kit',-160,'cocoa',-1,0,5],bowl:['kit',34,'bowl',1,0,5],
 crank:['conf',-168,'crank',-1,0,6],lever:['conf',222,'lever',1,0,6],sand:['pend',-306,'sand',-1,0,10],chain:['pend',300,'chain',1,0,10],dj:['gate',-384,'dj',-1,0,13],wheel:['gate',476,'wheel',1,0,13]}
const stX=k=>STN[k][1],stFloor=()=>0
const stAt=k=>at(STN[k][0],stX(k),0)
const stBall=k=>{const s=STN[k];return at(s[0],stX(k)-(s[2]==='key'?44:37)*s[3],0)}
const PLACE={ // both hands, x forward from the thing
 key:()=>[[-29-8*cos(KA),-52+9*sin(KA)],[-26+8*cos(KA),-31-8*sin(KA)]],
 log:()=>{const q=1.5*sin(T*.9);return[[-20+q,-50],[-22+q,-37]]},drum:()=>[[-6,-52-12*abs(sin(T*8))],[-14,-52-12*abs(sin(T*8+1.5))]],
 stove:()=>{const j=max(0,sin(T*3.6))**3;return[[-6,-40-9*j],[-12,-24]]},cocoa:()=>[[-4,-40+3*sin(T*2)],[-12,-22]],bowl:()=>[[2+6*cos(T*6),-38+2*sin(T*6)],[-9,-22]],
 crank:()=>{const a=T*4*SHRED;return[[2+14*cos(a),-44+14*sin(a)],[-10,-22]]},lever:()=>{const a=-.5+1.1*max(...CURT.map(v=>sat(v*4)));return[[4+30*sin(a),-8-32*cos(a)],[-4+20*sin(a),-8-22*cos(a)]]},
 sand:()=>[[-6,-52+4*sin(T*1.7)],[-8,-30]],chain:()=>[[0,-46+13*sin(T*3)],[2,-34-13*sin(T*3)]],dj:()=>[[-2+8*sin(T*5),-68],[-14+6*sin(T*3.7),-66]],
 wheel:()=>{const a=.6*sin(T*1.3)+DOORK*4;return[[2+14*cos(PI-.8+a),-40+14*sin(PI-.8+a)],[2+14*cos(PI+.9+a),-40+14*sin(PI+.9+a)]]}}
const THING={
 key(){line(0,0,0,-52,K,12);line(0,0,0,-52,GK,6);line(0,-52,46,-52,K,13);line(0,-52,46,-52,SV,7);push(0,-52,KA);for(const s of [-1,1]){c.beginPath();c.ellipse(s*31,0,27,20,0,0,TAU);c.save();paint(null,K,17);c.restore();paint(null,GD,9.4);c.beginPath();c.ellipse(s*31,0,27,20,0,PI,TAU);paint(null,GL,3)}dot(0,0,10,GD,K,3.6);pop()},
 log(){const s=BELLQ<.5?0:.5+.5*sin(T*.9),x=12-26*s,q=1.5*sin(T*.9);line(x,-72,-20+q,-52,K,6);line(-20+q,-52,-24+q,-18,K,6);line(x,-72,-20+q,-52,GL,2.8);line(-20+q,-52,-24+q,-18,GL,2.8);dot(-24+q,-16,5,PK,K,2.4)},drum(){poly([-24,-40,24,-40,18,0,-18,0],'#d8323a',K,4);for(let i=-1;i<2;i++)line(i*14-6,-38,i*12+4,-4,GL,2.6);dot(0,-41,25,CREAM,K,3.4,7);const q=x=>-52-12*abs(sin(T*8+x));line(-6,q(0),2,-42,K,7);line(-6,q(0),2,-42,WDN,3.6)},
 stove(){box(-14,-26,50,26,'#5d6478',K,3.8,5);dot(11,-13,8,'#ff9a3a',K,2.6);const j=max(0,sin(T*3.6))**3;push(0,-9*j,-.25*j);line(-8,-34,6,-32,K,7);line(-8,-34,6,-32,'#2a2436',4);poly([4,-36,36,-36,32,-28,8,-28],'#3b3748',K,3);pop();push(20,-40-56*j,j*6);dot(0,0,12,'#e8a05a',K,3,10);dot(0,0,4,'#a85440',K,2);pop();puff(22,-64-9*sin(T*3),24,1,.3)},
 cocoa(){box(-16,-30,44,30,'#c84a5a',K,3.6,5);dot(6,-44,16,'#8492b8',K,3.6,15);line(-8,-44,-16,-34,K,6);line(-8,-44,-16,-34,SV,3);poly([-22,-24,-8,-24,-10,-10,-20,-10],'#fff',K,2.6);puff(6,-68-8*sin(T*2),22,2,.45)},
 bowl(){box(-20,-24,44,24,WDN,K,3.4,3);c.beginPath();c.arc(2,-36,17,0,PI);c.closePath();paint('#fff',K,3.4);dot(2,-36,17,'#ffc4de',K,3,4.6);line(2+6*cos(T*6),-38,8+10*cos(T*6),-56,K,6);line(2+6*cos(T*6),-38,8+10*cos(T*6),-56,WDN,3)},
 crank(){box(-12,-30,30,30,'#6a2a8a',K,3.4,4);const a=T*4*SHRED;dot(2,-44,7,SV,K,3);line(2,-44,2+14*cos(a),-44+14*sin(a),K,8);line(2,-44,2+14*cos(a),-44+14*sin(a),SV,4);dot(2+14*cos(a),-44+14*sin(a),5.4,PK,K,2.4)},
 lever(){box(-14,-12,36,12,'#2a2f5c',K,3.4,3);const a=-.5+1.1*max(...CURT.map(v=>sat(v*4)));line(4,-8,4+34*sin(a),-8-36*cos(a),K,9);line(4,-8,4+34*sin(a),-8-36*cos(a),SV,4.6);dot(4+34*sin(a),-8-36*cos(a),7,PK,K,3)},
 sand(){},chain(){line(0,-150,0,-6,K,6);line(0,-150,0,-6,GL,2.8);dot(0,-6,5,PK,K,2.4)},dj(){},
 wheel(){line(2,0,2,-40,K,10);line(2,0,2,-40,SK,6);push(2,-40,.6*sin(T*1.3)+DOORK*4);dot(0,0,15,null,K,9);dot(0,0,15,null,GD,5);for(let i=0;i<3;i++)line(0,0,15*cos(i*TAU/3),15*sin(i*TAU/3),K,4.4);dot(0,0,4.4,PK,K,2);pop()}}
// ---------- party hats: 25 different ones ----------
const HATN={gb:['bowler','#2a2f5c',PK],us:['top','#c8323a','#fff'],in:['turb',PK,GD],jp:['band',GD,'#e8323c'],kr:['cone',CY,'#fff'],ph:['crown',GD,'#e8323c'],id:['cone','#ff8a3a','#fff'],it:['chef','#fff',PK],fr:['beret','#e8323c',GD],br:['feather','#3ad07a',GD],ar:['top','#5ab0f0',GD],mx:['wide','#f0c04a',PK],co:['cone','#ffe14a','#3a6ae8'],tr:['fest','#8a3ad0',GD],de:['alpine','#3a9a5a','#e8323c'],au:['wide','#c89a5a','#fff'],vn:['conical','#f0d898','#e8323c'],th:['spire',GD,PK],pl:['flower',PK,GD],eg:['band','#3a7ad8',GD],se:['candle',GD,'#fff'],za:['cone','#3ad07a','#ffb02e'],ng:['cap2','#3ad07a','#fff'],sa:['cone','#8affa0','#fff'],ca:['tuque','#e8323c','#fff']}
function partyHat(n,d,a){const [k,co,c2]=HATN[n]||['cone',PK,'#fff'];push(0,0,a-d*.05,d,1)
 const pom=(x,y,q=3.6,cl=c2)=>dot(x,y,q,cl,K,1.6)
 if(k==='cone'){poly([-11,-13,1,-41,14,-14],co,K,2.2);pathL([-7,-20,8,-24],c2,2.6);pathL([-3,-28,6,-31],c2,2.2);pom(1,-42,4.4)}
 else if(k==='bowler'){c.beginPath();c.arc(1,-15,12,PI,TAU);c.closePath();paint(co,K,2.2);box(-16,-17,35,5,co,K,2,2.5);box(-11,-20,24,4,c2);star(9,-19,5,0,0)}
 else if(k==='top'){poly([-10,-15,-12,-37,14,-37,12,-15],co,K,2.2);box(-16,-17,35,5,co,K,2,2.5);box(-11,-23,24,6,c2,K,1.4);star(1,-29,5,0,0)}
 else if(k==='turb'){blob([-18,-10,-16,-24,0,-31,16,-25,18,-11,0,-15],co,K,2.2,.6);curve([-15,-14,0,-22,16,-15],lit(co,.4),2.4);curve([-13,-21,2,-27,13,-23],lit(co,.4),2);dot(4,-22,4,c2,K,1.6);curve([4,-26,7,-36,2,-42],K,5);curve([4,-26,7,-36,2,-42],c2,2.4)}
 else if(k==='band'){curve([-18,-9,0,-17,18,-11],K,8);curve([-18,-9,0,-17,18,-11],co,4.6);for(const x of [-7,10]){const w=3*sin(T*7+x);line(x*.7,-15,x+w,-33,K,2.6);star(x+w,-36,7,T*2,0)}}
 else if(k==='crown'){poly([-14,-12,-17,-31,-7,-22,1,-35,9,-22,18,-31,16,-12],co,K,2.2);for(const x of [-8,1,10])pom(x,-16,2.4)}
 else if(k==='chef'){blob([-13,-14,-17,-26,-8,-33,1,-36,10,-33,17,-25,13,-14],vert(-36,24,'#ffffff','#d9dfee'),K,2.1);box(-13,-17,26,6,c2,K,2,2);star(12,-28,5,0,0)}
 else if(k==='beret'){blob([-17,-13,-14,-24,4,-28,20,-20,14,-12,-2,-16],co,K,2.2,.6);line(2,-27,3,-33,K,3);star(-8,-20,5,.3,0)}
 else if(k==='feather'){curve([-18,-9,0,-17,18,-11],K,8);curve([-18,-9,0,-17,18,-11],c2,4.6);for(let i=-2;i<3;i++){push(i*5,-15,i*.26);blob([0,0,-6,-14,0,-28,6,-14],[PK,co,CY,co,PK][i+2],K,2,.7);pop()}}
 else if(k==='wide'){c.beginPath();c.ellipse(1,-12,26,6,0,0,TAU);paint(co,K,2.2);blob([-10,-13,-9,-27,1,-31,11,-27,12,-13],co,K,2.2,.5);curve([-10,-16,1,-19,12,-16],c2,3.4);for(let i=-2;i<3;i++)pom(1+i*10,-7,2)}
 else if(k==='fest'){poly([-10,-14,-8,-35,10,-35,12,-14],co,K,2.2);pathL([-9,-24,11,-24],c2,3);star(1,-19,4.4,0,0);curve([1,-35,14,-36,16,-24],c2,2.4)}
 else if(k==='alpine'){blob([-13,-14,-9,-30,4,-34,13,-22,15,-14],co,K,2.2,.4);curve([-17,-12,0,-16,20,-11],K,6.6);curve([-17,-12,0,-16,20,-11],lit(co,-.2),3.6);poly([10,-20,20,-40,15,-19],c2,K,1.8)}
 else if(k==='conical'){poly([-23,-9,0,-29,23,-9],grad(-20,-28,40,20,'#fff0c0','#e8c274','#b98a44'),K,2);dot(0,-9.4,23,'#e8c274',K,1.8,4.6);curve([-15,-13,0,-17,15,-13],c2,2.6);star(0,-20,5,0,0)}
 else if(k==='spire'){poly([-12,-13,-8,-25,-3,-27,1,-45,5,-27,10,-25,14,-13],co,K,2.2);pathL([-8,-22,10,-22],c2,2.4);pom(1,-18,2.6)}
 else if(k==='flower'){for(let i=0;i<5;i++){const x=-14+i*7,y=-14-7*sin((i+.5)*PI/5);dot(x,y,5.4,[PK,GD,CY,PK,'#fff'][i],K,1.8);dot(x,y,1.8,K)}}
 else if(k==='candle'){curve([-18,-9,0,-17,18,-11],K,8);curve([-18,-9,0,-17,18,-11],co,4.6);for(let i=-1;i<2;i++){box(i*9-1.6,-29,4.4,14,'#fff',K,1.6);dot(i*9+.6,-33,3,'#ffb03a',K,1.4,4.4)}}
 else if(k==='cap2'){blob([-15,-13,-13,-27,2,-30,15,-26,16,-13],co,K,2.2,.4);pathL([-13,-19,15,-20],c2,3);for(let i=-1;i<2;i++)dot(i*8+1,-24,2,c2)}
 else if(k==='tuque'){c.beginPath();c.arc(0,-13,15,PI,TAU);c.closePath();paint(co,K,2.2);box(-17,-16,35,6,c2,K,2,3);dot(0,-30,6,c2,K,2)}
 pop()}
{const g0=gear;gear=(k,d,a=0)=>k[0]==='@'?partyHat(k.slice(1),d,a):g0(k,d,a)}
Object.assign(HOLD,{maraca:(sd)=>[[24,-16-9*sin(T*14)],[-20,-14+9*sin(T*14)]],lampx:()=>[[22,-24],[16,2]],spoon:(sd)=>[[26,-6-12*abs(sin(T*6+sd))],[-20,8]],hug:()=>[[17,-5],[15,8]],sleep:()=>[[16,9],[-14,12]],hang:()=>[[8,-33],[-6,-33]],reachout:(sd)=>[[33,-10+2*sin(T*8+sd)],[29,4]],hush:()=>[[14,4],[-19,10]],tug:(sd)=>[[32+4*sin(T*7+sd),-2],[24+4*sin(T*7+sd),4]],clap:(sd)=>{const q=8*abs(sin(T*7+sd));return[[22,-8+q*.3],[22-q*.6,4]]},trump:()=>[[31,-6],[24,3]],juice:()=>[[25,-10],[-21,11]],case:()=>[[24,9],[-20,8]],paper:(sd)=>[[24,-20-9*abs(sin(T*6+sd))],[20,-12]],lookup:()=>[[24,-18],[-21,11]]})
let held=function(a,sd){
 if(['hammer','wrench','tea','lantern','tray','bucket','pot','saw'].includes(a)){push(8,0);tool(a,undefined,sd);pop()}
 else if(a==='crate'||a==='plank'||a==='log')tool(a,undefined,sd)
 else if(a==='sleep'){const q=(T*.5+sd*.3)%1;push(14+10*q,-22-16*q,0,.7+.5*q);alpha(1-q);label('z',0,0,16,'#fff',K,4);pop()}
 else if(a==='tablet'){push(23,5,.3);box(-10,-11,20,20,'#fff0c4',K,2,2);pathL([-6,-4,0,-7,4,0,7,4],RD,2);pop()}
 else if(a==='lamp'){push(27,-20);lantern(0,14,.9);pop()}
 else if(a==='flag')tool('flag')
 else if(a==='trump'){poly([18,-2,40,-5,58,-17,58,11,40,1,18,1],GD,K,2.6);pathL([24,-2,46,-4],PK,2.6)}
 else if(a==='maraca'){for(const [x,y] of [[24,-16-9*sin(T*14)],[-20,-14+9*sin(T*14)]]){line(x,y,x+4,y-12,K,4.4);line(x,y,x+4,y-12,WDN,2.2);dot(x+6,y-19,8,x>0?'#ff8a3a':CY,K,2.2,9.4)}}
 else if(a==='lampx'){push(20,-22,-.62);poly([-6,-6,14,-12,14,12,-6,6],GD,K,2.2);dot(14,0,5,'#fffbe0',K,1.8,12);pop()}
 else if(a==='spoon'){push(26,-6-12*abs(sin(T*6+sd)),-.9);line(-4,0,20,0,K,5);line(-4,0,20,0,SV,2.6);dot(27,0,9,SV,K,2.2,6.6);pop()}
 else if(a==='juice'){push(26,-12);poly([-6,-9,6,-9,2,3,-2,3],'#ffe07acc',K,1.8);line(0,3,0,11,K,2.2);line(-4,11,4,11,K,2.2);pop()}
 else if(a==='case'){push(24,17);box(-15,-10,30,21,'#a8542e',K,2.4,3);box(-5,-15,10,6,null,K,2);line(-7,-10,-7,11,GD,2.4);line(7,-10,7,11,GD,2.4);pop()}
 else if(a==='paper'){for(let i=0;i<7;i++){const q=(T*1.6+i/7+sd*.1)%1;push(24+30*q+4*sin(i*9),-24-34*sin(q*PI*.8)+26*q,T*6+i);box(-4,-2.6,8,5.2,CC[i%6],K,1.2);pop()}}}
// where both hands want to be, relative to the middle of the ball, in px
function reach(p,d,k,sd,cx,cy){
 if(p.st){const s=STN[p.st],g=PLACE[s[2]](p.st),z=pod(s[0])[2],[sx,sy]=stAt(p.st),C=cos(z),Z=sin(z);return g.map(([x,y])=>[sx+x*s[3]*C-y*Z-cx,sy+x*s[3]*Z+y*C-cy])}
 if(p.fight&&p.k==='act')return fhands(p.fight,cx,cy).map(([u,v])=>{const l=hypot(u,v)||1,m=39.5*k,n=21.5*k;return l>m?[u*m/l,v*m/l]:l<n?[u*n/l,v*n/l]:[u,v]})
 if(p.hands){return p.hands(T).map(([x,y])=>{const u=x-cx,v=y-cy,l=hypot(u,v),m=39*k;return l>m?[u*m/l,v*m/l]:[u,v]})}
 const carry=['crate','plank','log','tray','tea','lantern','lamp','bucket','pot','reachout','hang','juice','case','trump','paper','lookup'].includes(p.act)
 if(p.k==='climb'&&!carry){const q=sin(T*13+sd);return[[10*k,(-32+7*q)*k],[-10*k,(-32-7*q)*k]]}
 if(p.k==='run'&&!carry){const q=sin(T*15+sd*1.7);return[[(20+3*q)*d*k,(8-7*q)*k],[(-20+3*q)*d*k,(8+7*q)*k]]}
 const h=p.act&&HOLD[p.act]?HOLD[p.act](sd):p.mood===1&&!p.act?HOLD.scared(sd):IDLE(sd);return h.map(([x,y])=>[x*d*k,y*k])}
const turnAll=(q,d)=>q&&{...q,d,prev:turnAll(q.prev,d)}
const BR0=27
function crewBall(n,p,o={}){
 if(p.kn&&p.kn.ph==='roll'){rolling(n,p,o.r??BR0);return[]}
 const sd=ALL.indexOf(n),r=o.r??BR0,k=r/19,run=p.k==='run'?1:p.k==='climb'?.3:0,act=p.act,d=o.d??p.d,m=o.mood??p.mood??0
 let air=p.air||0;if(act==='cheer')air+=14*abs(sin(T*6+sd));if(act==='wave')air+=5*abs(sin(T*8+sd))
 const step=T*15+sd*1.7,hop=(abs(sin(step))*7*run+air)*k,sq=run*(.16*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.016*sin(T*3.6+sd*2),cx=p.x,cy=p.y-r*(1-sq)-hop
 const u=p.t0===undefined?1:E(p.t0,p.t0+.3,T),H=handsAt(o.d?turnAll(p,d):p,k,r,sd,cx,cy)
 const tilt=(o.tilt??0)+(p.tilt||0)+(p.a||0)*.7+(act==='tug'?-.32*d+.08*sin(T*7+sd):act==='pull'?-.3*d+.08*sin(T*6+sd):act==='push'?.2*d:act==='sleep'?1.35:act==='brace'?.1*sin(T*20+sd):0)
 const g=o.gear??p.gear??(L<(HATFROM[n]??0)?0:'@'+n)
 const A=[0,1].map(i=>arm(n,i,cx,cy,k,[cx+H[i][0],cy+H[i][1]],[.35*clamp(H[i][0]/12,-1,1),1]))
 ball(n,p.x,p.y,r,d,{run,gear:g,mood:act==='cheer'?3:act==='sleep'?3:m,air,tilt,ns:p.ns||o.ns})
 if(act&&u>.35){push(cx,cy,(act==='sleep'?0:tilt*.6),k*d,k);held(act,sd);pop()}
 if(p.fight||p.wp)drawProp({...p,n},cx,cy,H,k)
 if(act!=='sleep')A.forEach(e=>hand(e[2],e[3],e.a,k))
 return A}
// ---------- places and ways ----------
// 'key' = a job · ['kit',dx,up] on that floor · ['^kit',dx,up] on the ledge above it · ['street',x,0] · ['x',x,y] free · t=>[x,y] moving
const HATFROM={}
const podOf=q=>typeof q==='string'?STN[q][0]:typeof q==='function'||q[0]==='x'?null:q[0].replace('^','')
const isRoof=q=>typeof q!=='string'&&typeof q!=='function'&&q[0][0]==='^'
const pos0=(q,t=T)=>typeof q==='string'?stBall(q):typeof q==='function'?q(t):q[0]==='x'?[q[1],q[2]]:isRoof(q)?at(podOf(q),q[1]||0,roofY(podOf(q))-(q[2]||0)):at(q[0],q[1]||0,-(q[2]||0))
const placeAt=(n,q,t=T)=>pos0(q,t)
// storeys: a ledge above floor k is as high as the floor above it
const storey=q=>{const k=podOf(q);if(k==='street')return fi(bottomK());return fi(k)-(isRoof(q)?1:0)}
const ladX=i=>i<=0?-74:LX[FLS[i]]
function way(a,b,o){if(o?.direct||!podOf(a)||!podOf(b))return[];let i=storey(a);const j=storey(b),out=[];while(i!==j){const dn=j>i,m=dn?i+1:i,x=ladX(m);const P=u=>()=>u<0?at('clock',x,-FH.clock):at(FLS[u],x,0),n=dn?i+1:i-1;out.push(['w',P(i)],['c',P(n)]);i=n}return out}
const plen=P=>{let s=0;for(let i=1;i<P.length;i++)s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
const VR=250
const HOMEJ={gb:['key'],us:[['^works',-160],'lookup'],in:[['works',-70],'wrench'],jp:['log'],kr:['drum',['works',60],'tea'],ph:[['bell',0],'clap'],id:[['^bell',228],'trump'],it:['stove'],fr:['bowl'],ar:['crank'],br:[['conf',60],'paper'],mx:[['^kit',-276],'wave'],co:[['conf',-40],'case'],tr:[['kit',110],'tray'],de:[['works',96],'hammer'],au:[['^conf',310],'lookup'],vn:['cocoa'],th:[['bell',-190],'lantern'],pl:['chain'],eg:['sand'],se:[['pend',160],'juice'],za:['lever'],ng:['dj',['pend',-170],'clap'],sa:[['pend',-60],'tray'],ca:[['gate',120],'juice']}
const okQ=q=>{const k=podOf(q);if(!k||!has(k))return false;if(typeof q==='string'&&STN[q][5]&&L<STN[q][5])return false;return true}
const homeOf=(n,lv)=>{const h=lv.home?.[n]??HOMEJ[n];for(let i=0;i<h.length;i++)if(typeof h[i]!=='string'||STN[h[i]]){if(okQ(h[i]))return[h[i],typeof h[i]==='string'?0:typeof h[i+1]==='string'&&!STN[h[i+1]]?h[i+1]:0]}const q=FLS.filter(k=>k!=='clock'&&has(k)),k=q[ALL.indexOf(n)%max(1,q.length)];return[k?[k,(ALL.indexOf(n)%5-2)*FW[k]*.3]:['street',-200-60*(ALL.indexOf(n)%5),0],'juice']}
const SPARE=['wave','juice','clap','cheer','trump']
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
 const m={x,y,k:s.k,act:s.act,mood:s.mood,st:s.st,d:faceOf(n,q,i,t),t0:s.t0,fight:s.o?.fight,wp:s.o?.wp&&s.k!=='act'?s.o.wp:s.o?.wpa||0,tilt:(s.o?.fight?(s.k==='act'?ftilt(s.o.fight,t):0):s.o?.tilt??0),a:k0&&has(k0)?pod(k0)[2]:0,hands:s.o?.hands,ns:!!s.o?.jump||s.o?.ns,gear:s.o?.gear,top:topOf(q,i)};let v=m
 const K=OLD?null:knockOf(n,t);if(K){const kn=knock(K,t);Object.assign(m,{y0:m.y,x:m.x+kn.dx,y:m.y+kn.dy,kn,fight:null,act:0,wp:0,hands:null,st:0,top:1,a:0,ns:0});if(kn.ph==='back'){m.k='run';m.d=-K.s;m.mood=2;m.t0=K.t+K.dur-.55;m.tilt=0;m.y0=undefined;m.prev={k:'act',act:0,mood:1,st:0,d:-K.s,t0:K.t}}else{m.k='act';m.mood=1;m.d=-K.s;m.t0=K.t;m.tilt=kn.ph==='dizzy'?.26*sin((kn.q-TFLY)*11)*exp(-1.1*(kn.q-TFLY)):0;m.prev=undefined}return m}
 if(!OLD&&m.k==='act'&&!m.fight&&m.act!=='sleep')for(const k of S.knocks||[]){const q=t-k.t;if(q<.05||q>1.35||k.n===n||k.by===n)continue;const u=(k.x9??=k.at[0]+k.s*(k.D1??0)*.5),h=abs(k.at[1]-(k.up||0)-m.y);if(abs(u-m.x)<430&&h<215){m.mood=1;if(!m.st&&(!m.act||'stand clap wave cheer dance lookup'.includes(m.act)))m.d=u>m.x?1:-1;m.air=(m.air||0)+17*abs(sin((q-.05)*7.25))*(1-E(.75,1.35,q))}break} // friends see it and jump
 if(!OLD){let L0=null;for(const k of S.knocks||[])if(k.n===n&&t>k.t+k.dur&&t<k.t+k.dur+.7)L0=k;if(L0&&s.k==='act'&&s.t0<L0.t){m.t0=L0.t+L0.dur;m.prev={k:'run',act:0,mood:2,st:0,d:m.d,t0:L0.t+L0.dur-.55};return m}}
 for(let j=i-1;j>=0&&j>=i-5;j--){const p=q[j];v.prev={k:p.k,act:p.act,mood:p.mood,st:p.st,d:faceOf(n,q,j,p.t1-.01),t0:p.t0,hands:p.o?.hands,fight:p.o?.fight};v=v.prev}return m}
// is somebody running along the floor (inside the cars), looking past the points in between?
const lvIn=(q,i)=>{for(let j=i;j>=0;j--){const a=q[j].a;if(typeof a!=='function')return!isRoof(a)&&!!podOf(a)}return false}
// 0 inside a car (behind its frame) · 1 on a roof or outside, in front of the cars
const topOf=(q,i)=>{const s=q[i];if(s.o?.front)return 1;if(s.o?.in)return 0;if(s.k==='climb')return 0;const e=[s.a,s.b].filter(v=>typeof v!=='function');if(e.some(v=>v[0]==='x'||v[0]==='street'))return 1;if(e.length)return e.some(v=>isRoof(v)||podOf(v)==='clock')?1:0;if(s.k==='act')return 1;return lvIn(q,i)?0:1}
const sign=v=>v<0?-1:1
// ===================== Who knocks whom off the tower =====================
// Nothing lets go by itself. A zombie falls only because a ball touched it with something, and the picture shows the blow, the shock,
// the slipping hand and the fall. Everything here is a party toy: soft, silly, made up.
// d (a duel): {t: the touch, hits, n: who, mv: bonk|shove|swat|toss|horn, car: floor, s: side -1|1, w: toy}
const WPN={ // drawn from the grip along +x. L: grip to the middle of what touches
 glow:{L:50,s:'soft',f(){line(-8,0,74,0,K,17);line(-8,0,74,0,CY,11);line(-4,-2,70,-2,'#e8ffff',4);box(-12,-8,18,16,NL,K,3,3);lite(36,0,70,CY,.5)}},
 squeak:{L:50,s:'bonk',f(){line(-4,0,50,0,K,12);line(-4,0,50,0,GL,7);box(32,-30,38,60,vert(-30,60,'#ff8ac0',PK),K,4.6,10);for(const u of [-20,14])box(32,u,38,7,'#fff',K,2.6);dot(51,-30,18,'#ffb0d8',K,3.6,6);dot(51,30,18,'#c8307a',K,3.6,6)}},
 maraca:{L:54,s:'bonk',f(){line(-8,0,36,0,K,11);line(-8,0,36,0,WDN,6);dot(55,0,24,'#ff8a3a',K,4.6,19);curve([38,-10,55,-14,72,-10],GL,4);curve([38,10,55,14,72,10],CY,4)}},
 spoon:{L:56,s:'pan',f(){line(-10,0,44,0,K,12);line(-10,0,44,0,SV,7);dot(60,0,23,SV,K,4.6,16);dot(60,0,14,SK,null,0,9)}},
 foam:{L:46,s:'soft',f(){blob([-6,-16,24,-22,42,-14,82,-10,84,2,46,6,40,20,4,20,-10,8],'#5ab0f0',K,4.6,.5);label('1',18,1,28,'#fff',K,4,'center',F1)}},
 fan:{L:46,s:'broom',f(){for(let i=-3;i<4;i++){const a=i*.2;poly([0,0,74*cos(a-.1),74*sin(a-.1),74*cos(a+.1),74*sin(a+.1)],i%2?PK:'#ffd0e4',K,3)}dot(0,0,6,GD,K,3)}},
 brolly:{L:52,s:'broom',f(){curve([-18,8,-22,0,-12,-4,0,0],K,9);curve([-18,8,-22,0,-12,-4,0,0],GK,4.6);blob([2,-6,30,-13,62,-7,76,0,62,7,30,13,2,6],'#8a3ad0',K,4.4,.5);for(let i=0;i<5;i++)dot(16+i*12,i%2?-4:4,2.6,GL);line(74,0,84,0,K,6)}},
 star:{L:50,s:'soft',f(){line(-8,0,30,0,K,11);line(-8,0,30,0,'#fff',6);star(54,0,28,PI/2,0);dot(48,-5,3,K);dot(58,-5,3,K)}},
 baton:{L:54,s:'soft',f(){line(-8,0,40,0,K,11);line(-8,0,40,0,GD,6);for(let i=-3;i<4;i++)curve([40,0,58,i*7,76+4*sin(T*9+i),i*11],K,7),curve([40,0,58,i*7,76+4*sin(T*9+i),i*11],CC[i+3>5?0:i+3],4)}},
 lid:{L:0,s:'lid',f(){}},horn:{L:0,s:'horn',f(){}}}
const ARMED={gb:'brolly',us:'foam',in:'star',jp:'fan',kr:'glow',ph:'baton',id:'maraca',it:'spoon',fr:'baton',br:'maraca',ar:'squeak',mx:'maraca',co:'squeak',tr:'spoon',de:'squeak',au:'foam',vn:'fan',th:'star',pl:'squeak',eg:'baton',se:'glow',za:'foam',ng:'maraca',sa:'star',ca:'glow'}
const shield=(n,k=1)=>{push(0,0,0,k);dot(0,0,13,GD,K,5,38);c.beginPath();c.ellipse(-1,0,7,29,0,0,TAU);paint(null,GL,3.6);dot(7,0,8,GK,K,3.6,10);pop()} // a big brass cymbal
const THROWN={cake(){box(-20,-10,40,22,'#ffe0ec',K,4,5);box(-20,-14,40,9,PK,K,3,4);dot(0,-19,6,'#e8323c',K,2.6)},ball(){dot(0,0,21,CC[floor(T*3)%6],K,4.4);curve([-18,-8,0,-2,18,-8],'#fff',4)},cushion(){star(0,0,25,0,0);dot(-6,-3,2.6,K);dot(6,-3,2.6,K)},donut(){dot(0,0,21,'#ff8ac0',K,4.4,18);dot(0,0,8,'#7a2a66',K,3,7);for(let i=0;i<6;i++)dot(14*cos(i),11*sin(i),2.4,CC[i])},orange(){dot(0,0,17,'#ff9a2e',K,4.4);poly([0,-16,12,-26,10,-13],'#4fae5a',K,2.6)}}
const HOLDT=.5 // seconds a thrown thing is in the air
const keyK=(Ks,t)=>{if(t<=Ks[0][0])return Ks[0][1];for(let i=1;i<Ks.length;i++)if(t<Ks[i][0]){const[a,A]=Ks[i-1],[b,B,ea]=Ks[i];let u=(t-a)/(b-a);u=ea==='in'?u**1.5:ea==='lin'?u:u*u*(3-2*u);return A.map((v,j)=>mix(v,B[j],u))}return Ks.at(-1)[1]}
const hornAt=(cx,cy,d,f,act)=>{const q=act&&f?T-f.t:-9,a=act&&f?fpose(f,T,cx,cy)[2]:-.5;push(cx+18*d,cy-4,0);c.scale(d,1);c.rotate(a);poly([0,-4,16,-5,32,-12,32,12,16,5,0,4],GD,K,3.6);if(q<-.05||q>1)dot(40,0,12,'#ff5a9a',K,3.6);pop()}
const lunge=(d,t)=>d.mv==='help'?0:d.mv==='shove'?42*E(-.1,.1,t-d.t)*(1-E(.35,.95,t-d.t))-9*E(-.36,-.18,t-d.t)*(1-E(-.1,.06,t-d.t)):d.mv==='toss'?10*E(-HOLDT-.12,-HOLDT+.04,t-d.t)*(1-E(-HOLDT+.2,0,t-d.t)):0
// where the prop is now, measured from the middle of the ball, x towards the zombie: [x,y,angle]
function fpose(d,t,cx,cy){
 if(d.mv==='shove'){const g=[36,-3,0];return keyK([[d.t-.4,g],[d.t-.16,[31,-1,-.1]],[d.t+.04,[47,-5,.06],'in'],[d.t+.34,[47,-5,.06]],[d.t+.8,g]],t)}
 if(d.mv==='toss'){const h=[2,-50,0];return keyK([[d.t-HOLDT-.5,h],[d.t-HOLDT-.12,[-13,-49,-.3]],[d.t-HOLDT,[13,-49,.2],'in'],[d.t-HOLDT+.2,[34,-24,.6]],[d.t-HOLDT+.7,[24,-8,0]]],t)}
 if(d.mv==='horn'){const q=t-d.t;return[27,-8,-.12-.16*E(-.5,-.15,q)*(1-E(-.1,.05,q))]}
 const H=at(d.car,d.hx,d.hy),u=(H[0]-cx)*d.d,v=H[1]-cy,L0=WPN[d.w].L,ac=atan2(v,u),hit=[u-L0*cos(ac),v-L0*sin(ac),ac],rest=[32,-6,-1.25],Ks=[[d.hits[0]-.62,rest]]
 for(const h of d.hits)Ks.push([h-.21,[-6,-37,-2.5]],[h,hit,'in'],[h+.08,hit],[h+.26,[hit[0]-3,hit[1]+7,ac+.42]]);Ks.push([d.t+.85,rest]);return keyK(Ks,t)}
const ftilt=(d,t)=>{if(d.mv==='help')return 0;let a=0;const hs=d.mv==='toss'?[d.t-HOLDT]:d.hits;for(const h of hs){const q=t-h;a+=-.32*E(-.5,-.2,q)*(1-E(-.16,0,q))+.36*E(-.1,.02,q)*(1-E(.2,.6,q))}return a*d.d}
function fhands(d,cx,cy){if(d.mv==='help'){const w=where(d.knock.n),u=w.x-cx,v=w.y-27-cy;if(abs(u)<92&&w.kn&&w.kn.ph!=='back')return[[u-26*sign(u),v-9],[u-26*sign(u),v+9]];return[[d.d*22,-12+4*sin(T*9)],[-d.d*21,10]]}const[x,y,a]=fpose(d,T,cx,cy),m=(u,v)=>[d.d*u,v];if(d.mv==='shove')return[m(x-6,y-9),m(x-7,y+12)];if(d.mv==='horn')return[m(31,-6),m(23,4)];if(d.mv==='toss'){const o=T<d.t-HOLDT;return o?[m(x+17,y+12),m(x-17,y+12)]:[m(x,y),m(x-14,y+8)]}return[m(x+15*cos(a),y+15*sin(a)),m(x+2*cos(a),y+2*sin(a))]}
function drawProp(p,cx,cy,H,k){ // called while the ball is drawn, between its body and its hands
 const d=p.fight,w=d?d.w:p.wp;if(!w||p.kn||d?.mv==='help')return;if(w==='horn'){hornAt(cx,cy,p.d,d,p.k==='act');return}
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
// ---------- the plan ----------
const EY=k=>roofY(k),HARD=['sleep','tug','push','brace','hang','reachout','hush','pull'],HOLEY=-58
const keysOf=(n,lv)=>{if(lv.crew?.[n])return lv.crew[n];const h=homeOf(n,lv);return[[-6,h[0],typeof h[0]==='string'?0:h[1],0,ALL.indexOf(n)%2?1:-1]]}
const VF=330
function camFor(lv,t){const a=camAt(lv.cam,t);let r=a;for(const d of lv.duels||[]){if(!d.close)continue;const k=E(d.hits[0]-(d.lead??2),d.hits[0]-(d.lead??2)+.8,t)*(1-E(d.t+(d.tail??1.4),d.t+(d.tail??1.4)+.9,t));if(k<=0)continue;const q=d.mv==='bop'?[d.zx-d.s*30,-120]:d.mv==='horn'?at(d.car,d.s*(FW[d.car]+20),-70):at(d.car,d.s*(FW[d.car]-20),d.ey+(d.cy??10));r=[mix(r[0],q[0],k),mix(r[1],q[1],k),exp(mix(Math.log(r[2]),Math.log(d.close),k))]}return r}
const busyAt=(lv,n,a,b)=>(lv.lines||[]).some(l=>l[1]===n&&l[0]<b&&l[0]+(l[3]??2.5)>a)
function canGo(lv,n,d,own){
 if(S.crew&&!S.crew.includes(n)||(lv.nofight||[]).includes(n))return null
 const j=(lv.news||[]).includes(n)?(lv.join?.[n]??0):-9,t=d.ram?d.ram+.25:d.hits[0];if(t<j+(d.ram?.6:2.4))return null
 const ks=keysOf(n,lv);let i=0;while(i<ks.length-1&&ks[i+1][0]<=t-.9)i++;const k=ks[i],nx=ks[i+1]
 if(typeof k[1]==='function'||HARD.includes(k[2])||nx&&nx[0]<d.t+.75)return null
 const pv=own.filter(q=>q.t<t).at(-1),nq=own.find(q=>q.t>t);if(nq&&nq.go<d.t+.7)return null
 const from=pv&&pv.t>k[0]&&pv.back>t-1.4?pv.spot:k[1];applyState(lv,max(0,t-.8));const P=[placeAt(n,from),...way(from,d.spot,{}).map(w=>w[1]()),placeAt(n,d.spot)];let len=0;for(let u=1;u<P.length;u++){const up=abs(P[u][1]-P[u-1][1])>abs(P[u][0]-P[u-1][0]);len+=hypot(P[u][0]-P[u-1][0],P[u][1]-P[u-1][1])/(VF*(up?.9:1))}
 let tr=0;const pk=ks[i-1];if(pk&&typeof pk[1]!=='function'&&!k[5]?.cut){applyState(lv,max(0,k[0]));const Q=[placeAt(n,pk[1]),...way(pk[1],k[1],{}).map(w=>w[1]()),placeAt(n,k[1])];for(let u=1;u<Q.length;u++){const up=abs(Q[u][1]-Q[u-1][1])>abs(Q[u][0]-Q[u-1][0]);tr+=hypot(Q[u][0]-Q[u-1][0],Q[u][1]-Q[u-1][1])/((k[5]?.v??VR)*(up?.75:1))}}
 const go=t-(d.mv==='toss'?HOLDT+.55:.75)-len-.05,lo=max(k[0]+tr+.15,pv?pv.t+.62:-9);if(go<lo||go<.2&&len>.1)return null;return{go,len,from}}
function makeDuel(lv,o){applyState(lv,max(0,o.t));const s=o.s,ey=o.car==='street'?0:EY(o.car),k=o.k??0,d={...o,d:s,k,ey,hits:o.hits||[o.t]},W=FW[o.car],g=GOAL[k];d.zx=s*(W+12)
 if(o.mv==='bonk'){d.fb=d.zx-s*68;d.hx=d.zx-s*4;d.gy=ey+g[0];d.hy=d.gy+g[1]}
 else if(o.mv==='shove'){d.zx=s*(W-2);d.fb=d.zx-s*64;d.w='lid';d.hx=d.zx;d.hy=ey-40}
 else if(o.mv==='swat'){d.zx=s*(W+48);d.fb=d.zx-s*73;d.hx=d.zx;d.hy=ey-66}
 else if(o.mv==='horn'){d.w='horn';d.fb=s*(W-68);d.zx=s*(W+34);d.hx=d.zx;d.hy=HOLEY}
 else if(o.mv==='bop'){d.ey=0;d.zx=o.x;d.fb=o.x-s*72;d.hx=o.x-s*8;d.hy=-72}
 else{d.fb=o.fb??s*(W-30);d.zx=o.x??s*(W+300)}
 d.spot=o.spot??(o.mv==='bop'?['street',d.fb,0]:o.mv==='horn'?[o.car,d.fb,0]:['^'+o.car,d.fb,0]);return d}
function tryDuel(lv,A,o){let best=null;for(const n of o.who||S.crew){if(!o.who&&(['gb','us'].includes(n)||busyAt(lv,n,o.t-1.3,o.t+.7)))continue;const d=makeDuel(lv,o),g=canGo(lv,n,d,A.by[n]||[]);if(!g||!o.who&&g.len>3)continue;const cost=g.len+1.1*(A.by[n]||[]).length+.5*rand(ALL.indexOf(n)*7+lv.L*3+o.t*2);if(!best||cost<best.cost)best={cost,d,n,g}}return best?addDuel(lv,A,best.d,best.n,best.g):null}
function addDuel(lv,A,d,n,g){d.n=n;d.go=g.go;d.back=d.t+(d.rest??.95);d.w=d.mv==='shove'?'lid':d.mv==='horn'?'horn':d.w??(d.mv==='toss'?(lv.throws||['cake','ball','cushion','donut','orange'])[floor(rand(d.t*13)*97)%(lv.throws||[1,2,3,4,5]).length]:ARMED[n]); A.list.push(d);(A.by[n]??=[]).push(d);A.by[n].sort((a,b)=>a.t-b.t);return d}
// the script of one ball with its fights worked in
function withDuels(n,lv,ds){const ks=keysOf(n,lv),ev=ks.map(k=>[k[0],0,k]);ds.forEach((d,i)=>{ev.push([d.go,1,[d.go,d.spot,0,2,d.d,{fight:d,v:VF}]]);const k=ks.filter(k=>k[0]<=d.t+.7).at(-1),nx=ks.find(k=>k[0]>d.t+.7),nd=ds[i+1];if(!(nx&&nx[0]<d.back+.7)&&!(nd&&nd.go<d.back+1.0)){const{jump,cut,dt,...op}=k[5]||{};ev.push([d.back,2,[d.back,k[1],k[2],k[3],k[4],{...op,wp:d.mv==='toss'?0:d.w,v:VF*.8}]])}});return ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e[2])}
// ===================== Where the zombies come from and how they leave =====================
// z.way: path (street, ledge by ledge, up to where a ball waits) · fly (under balloons) · walk (a crowd in the square) · at (written by hand)
// z.how: duel · slide (paper, rainbow, dome: the ground under it goes) · fling (pendulum, crystal ball, spring) · ears (the bell) · go (walks off) · dance (stays)
const G0=1500,ZL=54 // lane of the street, in front of the tower
// a point D seconds before the end of the climb to the ledge of floor k on side s
function route(k,s,D,end){ // end: feet below the ledge
 let i=fi(k),x=FW[k]+12,y=baseY(k)-FH[k]+end;const VC=140,VR=215;let len=FH[k]-end;let first=1
 for(let g=0;g<14;g++){const down=len/VC;if(D<=down)return{x:s*x,y:y+D*VC,k:D>0&&len>0?'climb':'grab',s};D-=down;y+=len;const nxt=FLS[i+1];if(!nxt||pk(nxt)<.5){return{x:s*(x+D*VR+14*sat(D*2)),y:ZL*sat(D*1.6),k:'run',s}}
  const run=(FW[nxt]-FW[FLS[i]])/VR;if(D<=run)return{x:s*(x+D*VR),y,k:'run',s};D-=run;x=FW[nxt]+12;i++;len=FH[nxt]}
 return{x:s*x,y:0,k:'run',s}}
const ballAt=(f,t)=>{const p=at(f.car,f.fb,f.mv==='horn'?0:f.ey);return[p[0]+f.d*lunge(f,t),p[1]-BR0]}
function zpos0(z,t){const f=z.d
 if(z.way==='raid'){if(z.err?.first&&t<z.err.t+1.25+z.err.home)return errand(z,t);if(t<z.ta){const e=working(z,z.ta),dir=e.x>z.x0?1:-1,st=z.stairs?sat((t-z.t0)/1.1):1;if(st<1)return{x:z.x0+dir*20*st,y:mix(-84,z.lane,st),pose:'run',a:0,d:dir,ph:t*2.2+z.sd*.13,al:st*2};const t1=z.t0+(z.stairs?1.1:0),u=sat((t-t1)/(z.ta-t1));return{x:mix(z.x0+(z.stairs?dir*20:0),e.x,u),y:mix(z.lane,e.y,sat(u*4-3)),pose:'run',a:0,d:dir,ph:t*max(1.35,2.5*min(1,z.v/235))+z.sd*.13}}return z.next&&t>=z.next[0][0]?later(z,t):errand(z,t)||working(z,t)}
 if(z.way==='rush'){const s=f.s,x0=f.fb+s*104,y=z.lane,D=f.ram-.28-t;if(D>0)return{x:x0+s*240*D,y,pose:'run',a:-s*.08,d:-s,ph:t*2.7};const q=t-f.ram,p=swipe(x0,f.fb+s*62,y,-s,q,t);if(q>.3)p.x=mix(f.fb+s*54,f.zx,E(.3,1.1,q));if(t>f.t-.62){p.pose='hurt';p.y=y;p.a=s*.1*E(f.t-.62,f.t-.3,t)}return p}
 if(z.way==='at'){return z.at(t)}
 if(z.way==='path'){const s=f.s,mv=f.mv
  if(mv==='bonk'){const D=z.ta-t,e=at(f.car,f.zx,f.gy);if(D>0){const r=route(f.car,s,D,GOAL[z.k][0]);return{x:r.x,y:r.y,pose:r.k,a:r.k==='climb'?.05*sin(t*6+z.id):0,d:-s,ph:r.k==='climb'?-D*1.5:t*(z.k===3?1.7:2.4)}}
   let y=e[1]-10*abs(sin((t-z.ta)*3)),a=s*.05*sin(t*6+z.id);for(const h of f.hits)if(h<f.t&&t>=h){const q=t-h;y+=26*exp(-3.4*q)*(1-exp(-30*q));a+=-s*-.3*exp(-4*q);if(q<.45)return{x:e[0],y,pose:'daze',a,d:-s,dz:1}}return{x:e[0],y,pose:'grab',a,d:-s,ph:t*1.6}}
  if(mv==='horn'){const D=z.ta-t,i=fi(f.car),n=FLS[i+1];if(D>0){let r;if(n&&pk(n)>=.5){r=D<.25?null:route(n,s,D-.25,6);if(!r){const e=at(f.car,f.zx,0);return{x:mix(e[0],s*(FW[n]+12),D/.25),y:e[1]-10*sin(D/.25*PI),pose:'run',a:0,d:-s,ph:t*2.4}}}else r={x:f.zx+s*D*215,y:ZL*sat(D*1.4),k:'run'};return{x:r.x,y:r.y,pose:r.k,a:0,d:-s,ph:r.k==='climb'?-D*1.5:t*2.4}}
   const e=at(f.car,f.zx,0),w=t-z.ta;return{x:e[0]-s*9*E(.2,.8,w),y:e[1],pose:'stand',a:-s*-.02-s*.10*E(.3,.9,w)*(1+.3*sin(w*4)),d:-s,ph:.2+.1*sin(w*3)}}
  if(mv==='shove'){const hang=z.ta-.55,D=hang-t;if(D>0){const r=route(f.car,s,D,GOAL[z.k][0]);return{x:r.x,y:r.y,pose:r.k,a:0,d:-s,ph:r.k==='climb'?-D*1.5:t*2.4}}const u=E(hang,z.ta,t),a0=at(f.car,s*(FW[f.car]+12),f.ey+GOAL[z.k][0]),R=q=>at(f.car,f.fb+s*q,f.ey),q=t-f.t,W=64;if(u<1){const e=R(W+4);return{x:mix(a0[0],e[0],u*u),y:mix(a0[1],e[1],1-(1-u)**2)-14*sin(u*PI),pose:'climb',a:0,d:-s,ph:t*2}}
   if(f.ram&&t<f.t-.7){const w=t-f.ram,e=R(W+4);if(w>-.28){const p=swipe(e[0],e[0]-s*13,e[1],-s,w,t);if(w>.3)p.x=mix(e[0]-s*21,e[0],E(.3,.8,w));return p}return{x:e[0],y:e[1],pose:'ready',a:-s*.06*sin(t*5),d:-s,ph:t}}
   let r=W+4;const b=t-(f.t-.62);if(b>0)r+=12*sin(min(1,b/.34)*PI)*0;const push=lunge(f,t)+fpose(f,t,...ballAt(f,t))[0]+28,e=R(max(r,q>-.14?push:0));return{x:e[0],y:e[1],pose:'stand',a:q>-.14?s*.12:0,d:-s,ph:(t-z.ta)*1.2}}}
 if(z.way==='fly'){const u=sat(1-(z.ta-t)/(z.ta-z.t0)),e=at(f.car,f.zx,f.ey+30),w=1-(1-u)**1.6;return{x:e[0]+f.s*(z.D||900)*(1-w),y:e[1]-(z.up??420)*(1-w)+12*sin(t*2.2+z.id)*(1-E(f.t-.8,f.t-.1,t)),pose:'fall',a:.1*sin(t*2+z.id),d:-f.s,bl:4,ph:t*.8}}
 // a crowd: comes in, takes its place, does something there
 const g=z.g,dir=z.x1>z.x0?1:-1,t1=z.t0+(g.stairs?1.1:0),u=sat((t-t1)/(z.ta-t1)),x=mix(z.x0+(g.stairs?dir*20:0),z.x1,u);const st=g.stairs?sat((t-z.t0)/1.1):1;if(st<1)return{x:z.x0+dir*20*st,y:mix(-84,z.lane,st),pose:'run',a:0,d:dir,ph:t*2.2+z.sd*.13,al:st*2};if(u<1)return{x,y:z.lane,pose:'run',a:0,d:dir,ph:t*2.2+z.sd*.13}
 if(ACTS[g.act]&&!OLD){const e=ACTS[g.act](z,t);const w=E(z.ta,z.ta+.8,t);if(w<1){const e0=ACTS[g.act](z,z.ta);e.x=mix(z.x1,e.x,w)}return e}
 const face=g.face??(z.x1>0?-1:1),b=t*(g.bpm??1)+(g.act==='dance'?(z.sd%5)*.03:z.sd*.37);return{x,y:z.lane,pose:typeof g.act==='function'?g.act(t,z):g.act||'stand',a:0,d:g.act==='dance'?(floor(t/2)%2?-face:face):face,ph:b}}
// flies through the air and comes down in the street: bounce, sits dizzy, gets up, walks off (or dances)
function loose(P,t0,q,o={}){const vx=o.vx??0,vy=o.vy??0,fl=o.lane??ZL,h=fl-P[1],ql=(-vy+Math.sqrt(max(0,vy*vy+2*G0*h)))/G0,X=P[0]+vx*ql;if(q<ql)return{x:P[0]+vx*q,y:P[1]+vy*q+G0*q*q/2,air:1,ql};const g=q-ql,x=X+vx*.18*(1-exp(-5*g)),sit=o.sit??1.9;if(g>sit&&!o.stay){const s=o.out??(vx?sign(vx):x<0?-1:1);return{x:x+s*150*(g-sit),y:fl,g,flee:s,ql}}return{x,y:fl-(g<.42?28*abs(sin(g/.21*PI))*exp(-5*g):0),g,ql}}
const landed=(r,q,flip,o)=>{const t=T;if(r.flee)return{x:r.x,y:r.y,pose:o.dance?'dance':'run',a:0,d:r.flee,ph:t*2.2};if(r.air)return{x:r.x,y:r.y,pose:'fall',a:o.spin?o.spin*q:(o.a??0),d:flip,ph:t*2};const m=E(0,.16,r.g);return{x:r.x,y:r.y,pose:'sit',a:(1-m)*(o.spin?0:o.a??0),d:flip,sq:r.g<.2?1-.3*sin(r.g/.2*PI):1,dz:r.g>.15,land:r.g,ph:t*1.3}}
const drop=(P,t0,q,flip,o)=>landed(loose(P,t0,q,o),q,flip,o)
const outV=(P,vy)=>{const h=ZL-P[1],tf=(-vy+Math.sqrt(vy*vy+2*G0*h))/G0,s=sign(P[0]);return s*max(150,(wide()+120-abs(P[0]))/max(.3,tf))} // far enough out to miss the ledges below
function after(z,t){const q=t-z.tk,f=z.d,p=zpos0(z,z.tk),P=[p.x,p.y],flip=p.d??1
 if(z.how==='duel'){const s=f.s
  if(f.mv==='bonk'){const R=.66,b0=w=>s*(.34*w+.16*sin((q-.1)*13)*w);if(q<R){const w=E(0,.1,q),e=at(f.car,f.zx,f.gy+8*w+26*E(.25,R,q));return{x:e[0]+s*20*w,y:e[1],pose:'daze',a:b0(w),d:flip,sq:q<.12?1-.32*sin(q/.12*PI):1,dz:q>.1,ph:t*1.6}}const e=at(f.car,f.zx+s*20,f.gy+34),b=s*(.34+.16*sin((R-.1)*13));return drop(e,z.tk+R,q-R,flip,{vx:outV(e,-140),vy:-140,a:b+s*.5*sat((q-R)*2)})}
  if(f.mv==='shove'){const R=.8,X=w=>at(f.car,f.fb+s*(68+34*(1-exp(-6*w))),f.ey);if(q<R){const e=X(q),te=E(.22,.4,q);return{x:e[0],y:e[1],pose:q<.16?'stand':'fall',a:s*(.3*E(0,.1,q)*(1-te)+te*.24*sin((q-.3)*16)),d:flip,ph:t*2.6}}const e=X(R);return drop(e,z.tk+R,q-R,flip,{vx:outV(e,-260),vy:-260,a:s*1.1*sat((q-R)*2.4)})}
  if(f.mv==='horn'){const R=.16;if(q<R)return{x:P[0]+s*70*q/R,y:P[1],pose:'stand',a:s*.3*q/R,d:flip,sq:.84};const e=[P[0]+s*70,P[1]];return drop(e,z.tk+R,q-R,flip,{vx:max(260,abs(outV(e,-330)))*s,vy:-330,a:s*.9*sat((q-R)*3)})}
  if(f.mv==='swat'){if(q<.08)return{...p,x:P[0]+6*sin(q*300),sq:.8};const w=q-.08,tl=4.2,fl=ZL-p.y,k=sat(w/tl),x=P[0]+s*330*(1-exp(-1.6*w)),y=P[1]-70*sin(sat(w/.7)*PI)*(1-k)+fl*k**1.25;if(k<1)return{x,y,pose:'fall',a:s*2.2*sin(w*5)*exp(-1.1*w)+.12*sin(w*3),d:flip,bl:w<.1?4:1,dz:w<1.6,ph:t*1.2};return landed({x,y:ZL,g:w-tl,...(w-tl>1.9?{flee:s,x:x+s*150*(w-tl-1.9)}:{})},q,flip,{})}
  if(q<.7)return{x:P[0]+f.d*26*E(0,.12,q),y:P[1],pose:'daze',a:f.d*(.3*E(0,.1,q)+.1*sin(q*14)),d:flip,sq:q<.12?.84:1,dz:q>.1,ph:t*2};return drop([P[0]+f.d*26,P[1]],z.tk+.7,q-.7,flip,{vx:f.d*60,vy:-200,lane:P[1]})}
 if(z.how==='slide'){const R=z.R??1.05,s=z.s||sign(P[0]),x1=(z.sx??wide()+150)*s+230*rand(z.sd)*s,k=sat(q/R);if(k<1)return{x:mix(P[0],x1,k**1.4),y:mix(P[1],ZL,k**2),pose:q<.1?'stand':'fall',a:s*.9*E(0,.3,q)+.1*sin(q*20),d:flip,ph:t*2.4};return drop([x1,ZL],z.tk+R,q-R,flip,{vx:s*60,vy:-150,a:s*.6})}
 if(z.how==='fling')return drop(P,z.tk,q,flip,{vx:z.vx??420,vy:z.vy??-620,out:z.out,spin:z.spin??(sign(z.vx??1)*8),lane:z.lane||ZL,sit:z.sit,stay:z.stay})
 if(z.how==='stay')return zpos0(z,t)
 if(z.how==='ears'){const R=.7+.3*rand(z.sd+2);if(q<R)return{...p,x:P[0]+3*sin(q*70),y:P[1]-16*sin(sat(q/.16)*PI),pose:'ears',a:.1*sin(q*22),d:flip,ph:t*3};return drop(P,z.tk+R,q-R,flip,{vx:sign(P[0])*(150+90*rand(z.sd)),vy:-210,a:sign(P[0])*.6*sat((q-R)*3),lane:max(z.lane||0,40)})}
 if(z.how==='go'){const s=z.out??(sign(P[0]));return{x:P[0]+s*170*q,y:P[1],pose:'run',a:0,d:s,ph:t*2.2}}
 return zpos0(z,t)}
const zst=(z,t)=>{const p=t<=z.tk?zpos0(z,t):after(z,t);return p}
function drawZ(z,row){const t=T;if(t<z.t0||z.t1&&t>z.t1)return;const p=zst(z,t);if(!p)return;const r=z.row===5?(t<=z.tk?5:1):z.row??(z.way==='walk'&&z.lane<20&&t<=z.tk?0:1);if(r!==row)return
 const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-cam.y)*cam.z;if(X<-160||X>2080||Y<-160||Y>1350)return
 const ph=(((p.ph??t)+0)%1+1)%1,air=['fall','grab','climb','daze'].includes(p.pose)&&!(p.land>=0);if(!air)dot(p.x,p.y+1,34,'#0a0c2a66',null,0,8)
 if(p.bl)balloons(p.x+4,p.y-104,p.bl,1,z.id)
 if(p.skid)for(let i=0;i<2;i++)puff(p.x-p.d*(14+10*i),p.y-4,20+6*i,i,.4);
 const sq=p.sq??1;push(p.x,p.y);if(p.al<1)alpha(p.al);if(p.pose==='fall'&&p.a){c.translate(0,-46);c.rotate(p.a);c.translate(0,46)}else if(p.pose==='daze'||p.pose==='climb'||p.pose==='grab'){c.translate(0,-96);c.rotate(p.a||0);c.translate(0,96)}else c.rotate(p.a||0);c.scale(2-sq,sq);zom(z.k,z.id,ph,z.k===4?'run':p.pose,{d:p.d});pop()
 if(p.page||p.cake){push(p.x+p.d*30,p.y-34,.1*p.d*sin(T*1.7+z.sd));if(p.page){c.scale(.36,.36);box(-52,-58,104,112,'#fffaf0',K,8,5);box(-52,-58,104,24,'#e8324a',K,6);dot(0,14,18,['#ffb02e','#7ad0ff','#ff8ac0'][z.sd%3],K,6)}else{poly([-14,8,16,8,16,-10],'#ffc4de',K,3.4);line(-6,0,14,-1,'#fff',3)}pop()}
 if(p.dz)birds(p.x,p.y-ZH[z.k]*.8-20+(p.pose==='sit'?18:0),.95)
 if(p.land>=0&&p.land<.6)for(let i=0;i<4;i++)puff(p.x+(i-1.5)*28*(1+p.land),p.y-6,34*(1+p.land),i,.5*(1-p.land/.6))}
const o_lane=d=>18
// the ball of a duel gets it first: the knock hangs on the duel, a friend may come to fetch it
function ramOf(lv,A,d){const s=d.s,W=d.car==='street'?(d.wallAt??(applyState(lv,d.ram),wide())):0,sp=at(d.car,d.fb,d.ey);applyState(lv,d.ram);const P=at(d.car,d.fb,d.ey),D=d.D??(d.car==='street'?250:190),wall=d.car==='street'?max(30,abs(d.fb)-W-27):undefined;addKnock(lv,A,{n:d.n,t:d.ram,s:-s,D:wall?max(D,wall+90):D,h:d.h??92,dur:d.t-.72-d.ram,wall,at:P,w:d.w,help:d.help,car:d.car,ey:d.ey})}
function addKnock(lv,A,k){(A.knocks??=[]).push(k);if(!k.help)return;knock(k,k.t+.01);const x1=k.at[0]+k.s*k.D1,t=k.t+TFLY+.05,car=k.car&&k.car!=='street'?'^'+k.car:'street',o={mv:'help',t:k.t+k.dur-.5,hits:[t],car:k.car||'street',s:k.s,ey:k.ey||0,spot:[car,x1+k.s*46,0],d:-k.s,knock:k,x1};for(const n of [].concat(k.help)){if(n===k.n)continue;const g=canGo(lv,n,o,A.by[n]||[]);if(!g||g.go<k.t-2.5)continue;o.n=n;o.go=g.go;o.back=o.t+.5;o.w=0;k.by=n;(A.by[n]??=[]).push(o);A.by[n].sort((a,b)=>a.t-b.t);(A.helps??=[]).push(o);return}k.nohelp=1}
const drawHorde=row=>{for(const z of S.Z)drawZ(z,row)}
// what flies between a ball and a zombie, and the flash of every touch
function drawShots(){for(const d of S.duels||[]){if(T<d.hits[0]-1||T>d.t+1.2)continue
  if(d.mv==='toss'){const p=zpos0(d.z,d.t),x1=p.x,y1=p.y-72,u=(T-d.t+HOLDT)/HOLDT,b=at(d.car,d.fb,d.ey),a=[b[0]+13*d.d,b[1]-BR0-49];if(u>=0&&u<1){push(mix(a[0],x1,u),mix(a[1],y1,u)-90*sin(u*PI),d.d*T*9);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}else if(u>=1&&T<d.t+1){const q=T-d.t;push(x1-d.d*130*q,y1-420*q+1300*q*q,-d.d*q*12);c.scale(d.big||1,d.big||1);THROWN[d.w]();pop()}bam(T-d.t,x1,y1,.95);continue}
  if(d.mv==='horn'){const q=T-d.t,l=172*E(-.13,.02,q)*(1-E(.28,.75,q)),y=at(d.car,0,HOLEY)[1],x=d.s*(FW[d.car]-10);if(l>2){const w=5*sin(T*50)*E(.02,.1,q);poly([x,y-11,x+d.s*l,y-13+w,x+d.s*l,y+13+w,x,y+11],PK,K,4);for(let i=1;i*26<l;i++)poly([x+d.s*(i*26-13),y-12+w*.5,x+d.s*(i*26),y-12+w*.5,x+d.s*(i*26),y+12+w*.5,x+d.s*(i*26-13),y+12+w*.5],GL);dot(x+d.s*l,y+w,15*(1-.55*E(0,.05,q)),'#ff8ac0',K,4)}else dot(x+d.s*8,y,13,'#ff8ac0',K,4);bam(q,x+d.s*(l+16),y,.95);continue}
  if(d.mv==='shove'){const e=ballAt(d,min(T,d.t+.05));bam(T-d.t+.02,ballAt(d,d.t+.04)[0]+d.d*66,e[1]-10,1.05);continue}
  for(const h of d.hits){if(T<h||T>h+.8)continue;const e=at(d.car,d.hx,d.hy);bam(T-h,e[0],e[1],h===d.t?1:.7)}
  if(d.mv==='swat'){const q=T-d.t;if(q>0&&q<1.1){const e=at(d.car,d.hx,d.ey-150);for(let i=0;i<3;i++){push(e[0]+(i-1)*34+d.s*60*q,e[1]-240*q-i*20,.2*sin(T*6+i));dot(0,0,19,CC[(i+d.z.id+1)%6],K,3.6,23);pop()}}}}}
const inFight=w=>w&&(w.kn||w.fight&&w.fight.mv!=='horn')&&(w.k==='act'||w.kn)
function drawFighters(){for(const n of S.crew){const w=where(n);if(inFight(w)&&!S.lv.hide?.(n,T))crewBall(n,w,S.lv.look?.(n,T))}if(!OLD){drawKnocks();drawTouch()}}
// ---------- one level's zombies ----------
// lv.fight: [[t,mv,floor,side,who|[who..]|0,{k,hits,close,x..}]] · lv.fill: [[from,to,gap,mv,floor,side|0]] (somebody free takes it)
// lv.crowd: [{n,from,gap,x:[a,b],side,far,act,until,spr,how,mix,lane,v,...}]
function simulate(lv){lv.sqs=[];const Z=[],A={list:[],by:{}};let id=0;const q0=T;applyState(lv,0);S.crew??=[]
 const add=z=>{z.id=z.id??id++;z.sd??=z.id*7+lv.L*31;Z.push(z);return z},miss=[]
 const cast=d=>{const z={k:d.k,d,how:'duel',tk:d.t,way:d.mv==='swat'?'fly':'path',lane:ZL},h=d.hits[0];if(d.ram&&d.mv==='bop'){z.way='rush';z.lane=o_lane(d);z.g={};z.ta=d.ram;z.t0=d.ram-(d.far??1300)/240}else if(d.mv==='toss'||d.mv==='bop'){z.way='walk';z.g={act:'run',face:-sign(d.zx)};z.x1=d.zx;z.x0=d.zx+sign(d.zx)*(d.far??900);z.ta=h;z.t0=h-(d.far??900)/190-(d.mv==='bop'?.4:0);if(d.mv==='bop'){z.ta=h-.4;z.g.act='stand';z.g.face=-d.s}else d.d=sign(d.zx)}
   else if(d.mv==='swat'){z.k=d.k||0;z.ta=h-.5;z.t0=z.ta-(d.fly??5);z.D=d.D;z.up=d.up}else{z.ta=h-(d.hang??(d.mv==='horn'?1.5:d.mv==='shove'?(d.ram?d.t-d.ram+.95:1.3):1.5));z.t0=z.ta-(d.lead0??11)}d.z=add(z);return z}
 for(const [t,mv,car,s,who,o={}] of lv.fight||[]){const d=tryDuel(lv,A,{t,mv,car,s,who:who?[].concat(who):null,k:0,...o});if(d){if(d.ram)ramOf(lv,A,d);d.hero=!!d.close;cast(d)}else miss.push([lv.num,t,mv,car,who])}
 for(const [a,b,gap,mv,car,side=0,o={}] of lv.fill||[]){let i=0;for(let t=a;t<b;t+=gap,i++){const s=side||(i%2?1:-1);if(A.list.some(q=>q.car===car&&q.s===s&&abs(q.t-t)<2.4))continue;const d=tryDuel(lv,A,{t,mv,car,s,k:[0,1,2,1,0,3][floor(rand(t*7+i)*97)%6],...o});if(d)cast(d)}}
 for(const g of lv.crowd||[])for(let i=0;i<g.n;i++){const sd=(i+1)*13+lv.L*31+(g.sd??0),x1=mix(g.x[0],g.x[1],g.n>1?i/(g.n-1):.5)+(g.jit??18)*(rand(sd)-.5),side=g.side??sign(x1),x0=g.x0??x1+side*(g.far??1100),t0=g.from+i*(g.gap??.25),v=g.v??(190+40*rand(sd+1)),z={k:(g.mix||[0,1,2,0,1,3])[i%(g.mix||[1,2,3,4,5,6]).length],g,way:'walk',x0,x1,t0,ta:t0+abs(x1-x0)/v+(g.stairs?1.1:0),lane:g.lane??[20,58,96][i%3],sd,how:g.how||'go',tk:(g.until??1e4)+(g.spr??.3)*rand(sd+5),row:g.row,vx:g.vx&&(g.vx+90*(rand(sd+7)-.5)),vy:g.vy&&(g.vy-160*rand(sd+8)),out:g.out,s:g.s,sx:g.sx,R:g.R,sit:g.sit,stay:g.stay,t1:g.t1};if(g.hit)z.tk=g.hit(x1,z);if(g.pop){z.t0=g.pop;z.ta=g.pop}add(z)}
 for(const g of lv.raid||[]){const Q=[0,1].map(l=>squad(lv,{...g,sd:(g.sd??0)*17+lv.L*5+l*3+(g.s>0?40:0)}));(lv.sqs??=[]).push(...Q);const cnt=[0,0];for(let i=0;i<g.n;i++){const l=g.one?0:i%2,j=cnt[l]++,sd=(i+1)*13+lv.L*31+(g.sd??0)*7,t0=g.from+i*(g.gap??.3),q=Q[l],z={k:(g.mix||[0,1,2,0,1,3])[i%(g.mix||[1,2,3,4,5,6]).length],way:'raid',sq:q,j,lane:g.lanes?g.lanes[l]:l?52:23,sd,t0,stairs:g.stairs,x0:g.x0??(q.c+g.s*(q.W(t0)+(g.far??1200))),how:g.how||'stay',tk:(typeof g.until==='function'?0:g.until??1e4)+(g.spr??.3)*rand(sd+5),vx:g.vx&&(g.vx+90*(rand(sd+7)-.5)),vy:g.vy&&(g.vy-160*rand(sd+8)),out:g.out,R:g.R,spin:g.spin,sit:g.sit,sx:g.sx,i1:i,n1:g.n,v:g.v??240};if(g.next)z.next=g.next.map(([t,a,x,h])=>[t+(h?.spr??.5)*rand(sd+9),a,typeof x==='function'?x(i):x,h||{}]);q.n=j+1;const v=g.v??240;z.ta=t0;for(let k=0;k<4;k++)z.ta=t0+(z.stairs?1.1:0)+abs(working(z,z.ta).x-z.x0)/v;if(g.from<-5)z.ta=-5;if(typeof g.until==='function')z.tk=g.until(z);add(z)}}
 for(const e of lv.errand||[]){const [t,n,s,o={}]=e;applyState(lv,t);const w=where(n,t+.001);let best=null;if(o.stay)w.x=o.x0;if(o.first){const q=(lv.sqs||[]).find(q=>q.s===s)||squad(lv,{s,sd:t*3+1});const z={v:240,k:o.k??1,way:'raid',sq:q,j:q.n??0,lane:23,sd:floor(t*7),t0:t-(o.lead??5),ta:t,how:o.how||'stay',tk:o.until??1e4,vx:o.vx,vy:o.vy};q.n=(q.n??0)+1;add(z);best={z,D:0,first:1}}else for(const z of Z){if(z.way!=='raid'||z.err||z.k===3||z.ta>t-.9||z.tk<t+2.6)continue;const D=abs(working(z,t-1).x-(w.x+s*62));if(sign(working(z,t-1).x-w.x)!==s&&!o.any)continue;if(!best||D<best.D)best={z,D}}if(!best){miss.push([lv.num,t,'errand',n]);continue}const z=best.z;z.err={t,s,x:w.x+s*62,y:o.stay?16:max(16,w.y+12),go:clamp(best.D/270,.5,2.4)+.3,home:clamp((best.first?abs(working(z,t+2.5).x-w.x-s*62):best.D)/230,.5,2.6),first:best.first};addKnock(lv,A,{n,t,s:-s,D:o.D??190,h:o.h??80,dur:o.dur??2.3,wall:o.wall,help:o.help,stay:o.stay,up:o.up,car:o.car,ey:o.ey,at:[w.x,w.y+(o.stay?(o.up||0):0)]})}
 for(const [t,n,s,o={}] of lv.knock||[]){applyState(lv,t);const w=where(n,t+.001);addKnock(lv,A,{n,t,s,D:o.D,h:o.h,dur:o.dur,wall:o.wall,at:[w.x,w.y]})}
 for(const z of lv.zeds?.()||[])add({how:'dance',tk:1e4,t0:-1,...z})
 for(const n of S.crew)if(A.by[n]?.length)S.tracks[n]=track(n,lv,A.by[n])
 if(!OLD)Z.sort((a,b)=>(a.way==='raid'?a.lane:0)-(b.way==='raid'?b.lane:0));const touch=OLD?[]:crashes(Z,lv);T=q0;return{Z,knocks:A.knocks||[],helps:A.helps||[],touch,duels:A.list,shots:[],miss,kills:Z.map(z=>z.tk).filter(t=>t>0&&t<lv.dur).sort((a,b)=>a-b)}}
// ===================== Four hosts of the worst party in town =====================
// ---------- 1. BALLOON HOUND: a parade dog twisted out of balloons that nobody took home ----------
const HB=['#ff8ac8','#ff4fa6','#b8246e']
function bub(x,y,u,v,r,co=HB,hl=1){const a=atan2(v-y,u-x),l=hypot(u-x,v-y);push((x+u)/2,(y+v)/2,a);c.beginPath();c.ellipse(0,0,l/2+r*.62,r,0,0,TAU);paint(vert(-r,2*r,...co),K,6);if(hl){c.beginPath();c.ellipse(-l*.12,-r*.52,l*.26+r*.2,r*.17,0,0,TAU);paint('#ffffffb8');dot(l*.3,-r*.4,r*.1,'#ffffffb8')}pop()}
const knotAt=(x,y,r=9)=>dot(x,y,r,HB[2],K,4)
// w: walk phase · j: jaw 0..1 · air: 1 full .. 0 empty · look
function hound(x,y,s=1,o={}){const w=o.w??0,j=o.j??0,d=o.d??1,air=o.air??1,b=5*sin(w*2);push(x,y,o.a??0,s*d,s*(.35+.65*air));const leg=(lx,ph,co)=>{const a=.32*sin(w+ph),kx=lx+90*sin(a),ky=-205+b+92*cos(a),fx=kx+84*sin(a*.4-.12*max(0,sin(w+ph+1))),fy=min(-26,ky+84);bub(lx,-205+b,kx,ky,34,co);bub(kx,ky,fx,fy,31,co);knotAt(kx,ky,8);bub(fx-4,fy+4,fx+34,fy+8,22,co)}
 const F=HB.map(q=>lit(q,-.22));leg(-128,PI,F);leg(112,0,F)
 // tail with the knot that keeps the air in
 const tw=.24*sin(w*2+1);bub(-176,-244+b,-232+20*tw,-316+b,25);bub(-232+20*tw,-316+b,-250+60*tw,-396+b,31);knotAt(-232+20*tw,-316+b);const kx=-254+74*tw,ky=-436+b;poly([kx-13,ky-16,kx+13,ky-16,kx+4,ky+6,kx-4,ky+6],GL,K,4);dot(kx,ky+6,8,GD,K,4)
 bub(-150,-226+b,-20,-232+b,62);bub(-4,-232+b,120,-226+b,60);knotAt(-12,-232+b,12);for(let i=0;i<4;i++)line(-122+i*16,-196+b-6,-116+i*16,-180+b-6,K,4);line(-128,-190+b,-66,-190+b,K,4)
 leg(-150,.2,HB);leg(134,PI+.2,HB)
 bub(140,-262+b,176,-340+b,36);knotAt(136,-256+b)
 const hx=188,hy=-396+b;push(hx,hy,(o.ha??0)+.05*sin(w));bub(-34,-34,-62,-130,27);bub(2,-44,10,-142,27);knotAt(-28,-26);knotAt(4,-36)
 push(8,18,.62*j);bub(0,12,118,20,25,F);for(let i=0;i<4;i++)poly([34+i*24,2,52+i*24,2,43+i*24,-20],'#fffbe0',K,3.4);pop()
 bub(-34,-6,18,-6,52);push(12,0,-.26*j);bub(22,-10,136,-6,34);for(let i=0;i<5;i++)poly([44+i*21,16,60+i*21,15,52+i*21,36],'#fffbe0',K,3.4);dot(150,-24,15,'#2a1440',K,4);pop()
 const L=o.look??0;dot(-14,-24,23,'#fff',K,5,26);dot(-8+7*L,-20,8,'#7a1f4a');pathL([-38,-46,6,-38],K,8);dot(30,-26,17,'#fff',K,5,20);dot(34+5*L,-22,6.4,'#7a1f4a');pathL([18,-46,46,-50],K,7);pop();pop();return[x+d*s*kx,y+s*(.35+.65*air)*ky]}
// the empty balloon whizzes about like every balloon that slips out of your fingers
const zipAt=q=>{const a=q*4.4;return[620*sin(a*.9)*exp(-.12*q)+300*sin(a*2.1),-560+330*cos(a*1.27)-60*q,a*1.6]}
// ---------- 2. TANGLE: every string of lights ever thrown into a box ----------
const TG=['#6a4ab8','#43307e']
function tangle(x,y,s=1,o={}){const u=o.un??0,R=230*(1-.8*u),n=ceil(34*(1-u*.7)),t=o.t??T,rl=o.roll??0;push(x,y,0,s);if(u<.98){lite(0,0,R*2.2,'#ffd070',.5*(1-u*.6));
 const arms=o.arms??1;for(let i=0;i<4;i++){const sd=i%2?1:-1,a=(i<2?-.55:.35)+.2*sin(t*1.6+i*2),L=(o.reach?.[i]??(230+40*sin(t*1.1+i)))*arms*(1-u*.6);if(L<30)continue;const q=[];for(let j=0;j<=8;j++){const v=j/8,r=R*.8+L*v;q.push(sd*r*cos(a+.18*sin(t*3+j*.9+i)*v),r*sin(a+.18*sin(t*3+j*.9+i)*v))}pathL(q,K,20);pathL(q,TG[0],12);for(let j=1;j<8;j++){const k=(i*3+j)%6;dot(q[j*2],q[j*2+1]+10,9,CC[k],K,3);lite(q[j*2],q[j*2+1]+10,40,CC[k],.5)}
  const e=[q[16],q[17]],b=atan2(q[17]-q[15],q[16]-q[14]);push(e[0],e[1],b);box(0,-24,44,48,'#2a3170',K,5,10);line(44,-11,68,-11,K,11);line(44,11,68,11,K,11);line(44,-11,68,-11,SV,5);line(44,11,68,11,SV,5);pop()}
 dot(0,0,R*.96,'#1d1440',K,6);push(0,0,rl);for(let i=0;i<n;i++){const a=rand(i+3)*TAU,b=a+1.2+1.8*rand(i+40),r1=R*(.72+.34*rand(i+70)),r2=R*(.72+.34*rand(i+90)),m=R*(.15+.7*rand(i+110)),am=(a+b)/2,q=[r1*cos(a),r1*sin(a),m*cos(am),m*sin(am),r2*cos(b),r2*sin(b)];curve(q,K,13,.9);curve(q,i%3?TG[0]:TG[1],7,.9)}for(let i=0;i<n;i++){const a=rand(i+13)*TAU,r=R*Math.sqrt(rand(i+31)),o1=(i+floor(t*3))%4>0,cl=CC[i%6];dot(r*cos(a),r*sin(a),11,o1?cl:lit(cl,-.5),K,3,14);if(o1)lite(r*cos(a),r*sin(a),52,cl,.6)}pop()
 const k=R/230,L=o.look||[0,0];for(const [ex,er] of [[-78,54],[78,46]]){push(ex*k,-46*k,0,k);dot(0,0,er,'#fff6d0',K,8);for(let i=-1;i<2;i++){c.beginPath();c.ellipse(0,0,er*abs(i*.55),er,0,0,TAU);if(i)paint(null,'#e8c88a',3)}dot(L[0]*er*.4,L[1]*er*.4,er*.38,'#7a1f4a',K,4);pathL([-er*1.1,-er*.95+(ex<0?-4:26),er*1.1,-er*.95+(ex<0?26:-4)],K,15);pop()}
 const jw=o.jaw??.5;push(0,70*k,0,k);blob([-110,-16,0,-30,110,-16,92,30+44*jw,0,54+60*jw,-92,30+44*jw],'#2a0f20',K,8,.6);for(let i=0;i<6;i++){box(-88+i*32,-26,15,30,SV,K,4,2)}for(let i=0;i<5;i++)box(-70+i*32,24+48*jw-(i===0||i===4?14:0),15,28,SV,K,4,2);pop()}pop();return R*s}
// ---------- 3. LAYER CAKE: ordered for midnight, baked much too early ----------
let CKL=null
function cakeBoss(x,y,s=1,o={}){const B=o.bite??0,j=o.jaw??.3,w=o.w??0,W0=760,H0=860;if(!CKL)CKL=createCanvas(W0,H0);const keep=c,g=CKL.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W0,H0);c=g;init();push(W0/2,H0-40)
 const st=30*sin(w);for(const d of [-1,1]){const f=max(0,sin(w+(d>0?0:PI)))*22;blob([d*110-54,-70,d*110+54,-70,d*110+64,-8-f,d*110-60,-8-f],'#ffe6f2',K,7,.5)}
 const drip=(W,y,co,sd)=>{const n=round(W/30),q=[-W-6,y-8];for(let i=0;i<=n*2;i++){const u=-W+i*W/n;q.push(u,y+(i%2?14:30+26*rand(i+sd)))}q.push(W+6,y-8);blob(q,co,K,6,.5)}
 const tier=(W,y,h,co,fr,sd)=>{box(-W,y-h,2*W,h,hor(-W,2*W,lit(co,.12),co,lit(co,-.2)),K,7,14);box(-W+4,y-h*.42,2*W-8,h*.16,lit(co,-.3));for(let i=0;i<9;i++)dot(-W+20+i*(2*W-40)/8,y-h*.7+18*rand(i+sd),7,CC[(i+sd)%6],K,3);c.beginPath();c.ellipse(0,y-h,W,W*.13,0,0,TAU);paint(fr,K,7);drip(W,y-h+4,fr,sd);for(let i=0;i<=6;i++){const u=-W+i*W/3;dot(u,y+2,19,'#fff',K,5,15)}}
 tier(250,-52,190,'#e8a06a','#ff9ac8',3);
 // the mouth is where the first two tiers do not quite meet
 const o1=74*j;blob([-196,-252,0,-268,196,-252,200,-236+4,0,-214,-200,-232],'#4a1530',K,6,.5);push(0,-o1,-.05*j+.03*sin(w));poly([-190,-244,190,-244,196,-240+o1,-196,-240+o1],'#4a1530',K,6);for(let i=0;i<8;i++)poly([-176+i*46,-246,-140+i*46,-246,-158+i*46,-246+30*sat(j*2.4)],'#fffbe0',K,4);tier(190,-244,170,'#8a4a34','#fff0dc',21)
 for(const [u,r] of [[-74,42],[66,36]]){dot(u,-330,r,radial(u,-330,r,'#ff8a9a','#e8324a','#8a1028'),K,6);dot(u+8,-326,r*.42,'#fff',K,4);dot(u+12,-324,r*.2,K);curve([u,-330-r,u+6,-330-r-24,u+22,-330-r-34],K,7);pathL([u-r*1.1,-330-r*(u<0?1.15:.75),u+r*1.1,-330-r*(u<0?.75:1.15)],K,11)}
 tier(122,-420,140,'#ffc4de','#9ae8ff',37);for(let i=0;i<5;i++){const u=-84+i*42,f=1+.2*sin(T*17+i*2);box(u-7,-640,14,72,CC[i%6],K,4,3);line(u-7,-624,u+7,-632,'#fff',4);blob([u-10,-642,u-12,-656*1,u,-676-8*f,u+12,-656,u+10,-642],'#ffb03a',K,4,.6)}pop();pop()
 // spoonfuls that are gone
 if(B>0){g.setTransform(1,0,0,1,W0/2,H0-40);const P=[];for(let i=0;i<70;i++){const v=rand(i+300),sd=i%2?1:-1;P.push([sd*(305-250*(i/70)-24*rand(i)),-90-560*v,34+22*rand(i+20)])}const n=B*70;for(let i=0;i<n;i++){const [u,v,r]=P[i],z=r*sat(n-i);g.globalCompositeOperation='destination-out';for(const q of [0,1,2]){g.beginPath();g.arc(u+(q-1)*r*.6,v+(q%2)*r*.4,z,0,TAU);g.fill()}}}
 c=keep;push(x,y,o.a??0,s*(1+.02*sin(w*2)),s*(1-.02*sin(w*2))*(1-.5*E(.5,1,B)));c.translate(st*.3,0);for(let i=0;i<3&&B<.95;i++)lite(-60+i*60,-690,150,'#ffb03a',.4*(1-E(.6,.94,B)));
 // arms of cream
 for(const d of [-1,1]){const r=[...(o.arm?.[d>0?1:0]||[d*(330+20*sin(T*2+d)),-250+30*sin(T*1.6+d)])];const ak=1-E(.6,.76,B);if(ak>.02){const r1=[mix(d*190,r[0],ak),mix(-330,r[1],ak)];r[0]=r1[0];r[1]=r1[1];curve([d*180,-330,d*290,-360,r[0],r[1]],K,56,.7);curve([d*180,-330,d*290,-360,r[0],r[1]],'#fff0dc',44,.7);dot(r[0],r[1],36,'#fff0dc',K,6);for(let i=-1;i<2;i++)dot(r[0]+d*22,r[1]+i*22,15,'#fff0dc',K,5)}}
 c.drawImage(CKL,-W0/2,-H0+40);pop()}
// ---------- 4. OLD 2026: the year itself, and it does not want to go ----------
const page=(x,y,a,s,n,cl='#e8324a')=>{push(x,y,a,s);box(-24,-28,48,56,'#fffaf0',K,4,3);box(-24,-28,48,15,cl,K,3);label(n,0,10,28,'#2a2450',null,0,'center',F1);pop()}
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']
const SKO=['#d8d2f0','#aea6d2','#7a72a8'],COAT=['#5a4f9a','#3a3272','#231d4e']
// m: 0 stubborn · 1 sad · 2 smiling. j: jaw. hat: 0 its own top hat, 1 also a paper party hat
function oldHead(x,y,s,o={}){const m=o.m??0,j=o.j??0,t=T;push(x,y,o.a??0,s)
 // beard: a year of calendar pages
 for(let r=5;r>=0;r--){const n=6-abs(r-2)*.6|0||1,w=[150,172,164,136,96,46][r];for(let i=0;i<n;i++){const u=n>1?-w+2*w*i/(n-1):0,sw=.12*sin(t*1.8+r*.6+i*1.3);page(u+6*sin(t*1.5+r),118+r*52,sw+u*.0014,1.18,(r*7+i*5)%31+1,['#e8324a','#4a7ad8','#2f9a78','#c88a1a'][(r+i)%4])}}
 blob([-150,-96,-120,-196,0,-226,120,-196,150,-96,158,20,120,96,0,122,-120,96,-158,20],radial(0,-60,230,...SKO),K,9,.55);for(const d of [-1,1]){blob([d*150,-50,d*196,-70,d*200,-10,d*158,20],SKO[1],K,7,.6);dot(d*96,40,34,m===2?'#ff9ac0':'#c89ac8',null,0,22)}
 for(let i=0;i<3;i++)curve([-70,-150+i*15,0,-160+i*15,70,-150+i*15],SKO[2],4)
 // eyes are two stopped clocks
 for(const d of [-1,1]){const ex=d*62,ey=-60;dot(ex,ey,46,'#fffbe8',K,7);for(let i=0;i<12;i++){const a=i*TAU/12;line(ex+37*cos(a),ey+37*sin(a),ex+42*cos(a),ey+42*sin(a),K,3)}const g=o.go?t*3:0;line(ex,ey,ex+26*sin(-.1+g),ey-26*cos(-.1+g),K,7);line(ex,ey,ex+17*sin(-.35+g*.1),ey-17*cos(-.35+g*.1),'#d0246a',7);dot(ex,ey,6,K)
  if(m===2){c.beginPath();c.arc(ex,ey+30,46,PI*1.15,PI*1.85);c.lineTo(ex+60,ey+70);c.lineTo(ex-60,ey+70);c.closePath();c.save();c.beginPath();c.arc(ex,ey,49,0,TAU);c.clip();dot(ex,ey+76,54,SKO[1],K,6);c.restore()}else{c.save();c.beginPath();c.arc(ex,ey,49,0,TAU);c.clip();push(ex,ey,m===1?d*.34:d*-.3);box(-70,-90,140,m===1?62:58,SKO[1],K,6);pop();c.restore()}
  const by=m===1?[-130,-112]:m===2?[-128,-128]:[-104,-130];blob([d*20,ey+by[0]+60-6,d*66,ey-74,d*118,ey+by[1]+66,d*112,ey+by[1]+84,d*64,ey-54,d*24,ey+by[0]+78],'#f0ecff',K,6,.5)
  if(m===1&&o.tear){const q=(t*.5+(d>0?.5:0))%1;blob([ex+d*20,ey+44+110*q,ex+d*20+11,ey+66+110*q,ex+d*20,ey+78+110*q,ex+d*20-11,ey+66+110*q],'#9fe8ff',K,4,.6)}}
 blob([-34,-30,0,-52,34,-30,44,24,0,46,-44,24],lit(SKO[1],.06),K,7,.6);dot(-10,-8,10,'#ffffff55')
 // mouth and moustache of torn paper
 if(m!==2) dot(0,86+8*j,34,'#4a1530',K,6,8+30*j)
 blob([0,48,60,34,130,54,176,34,150,84,70,88,0,68,-70,88,-150,84,-176,34,-130,54,-60,34],'#f0ecff',K,7,.5);for(const d of [-1,1])for(let i=0;i<3;i++)curve([d*(24+i*30),58,d*(50+i*30),72,d*(74+i*28),70],SKO[2],3.4)
 if(m===2){c.beginPath();c.arc(0,84,52+6*j,.12,PI-.12);c.closePath();paint('#4a1530',K,7);c.save();c.clip();dot(0,140,34,'#ff7a9a',null,0,20);box(-40,84,80,14,'#fff');c.restore()}
 // top hat with its number
 push(0,-190,-.09+(o.tip??0));box(-196,-26,392,40,'#1d1a44',K,8,18);poly([-126,-22,-146,-250,146,-250,126,-22],hor(-146,292,'#3a3272','#4d4494','#231d4e'),K,8);box(-134,-86,268,62,GD,K,6);label('2026',0,-54,62,'#7a1440',K,0,'center',F1);poly([-146,-250,-90,-262,-40,-244,20,-266,80,-246,146,-250,120,-232,-120,-232],'#1d1a44',K,6);if(o.hat>0){push(70,-262,.24,o.hat);poly([-54,8,0,-140,54,8],PK,K,7);pathL([-36,-40,30,-60],'#fff',10);pathL([-46,-12,44,-26],'#fff',10);dot(0,-144,20,GL,K,6);pop()}pop();pop()}
function oldBody(x,y,s,o={}){push(x,y,o.a??0,s);blob([-420,900,-400,260,-300,90,-120,40,120,40,300,90,400,260,420,900],vert(0,900,...COAT),K,10,.4);for(const d of [-1,1]){poly([d*30,60,d*220,110,d*150,420,d*20,520],lit(COAT[0],.08),K,7);for(let i=0;i<4;i++)page(d*(250+30*(i%2)),220+i*120,d*.1+.05*sin(T+i),1.5,MON[(i*3+(d>0?1:0))%12],'#8a72d8')}pop()}
// one arm: shoulder -> hand, in front of the tower
function oldArm(sx,sy,hx,hy,d,o={}){const e=limb(sx,sy,hx,hy,o.l1??330,o.l2??330,[d,.5],[74,60,44],COAT,{ink:6});push(e[2],e[3],e.a+(o.r??0),1,d<0?-1:1);box(-34,-52,34,104,'#fffaf0',K,6,8);blob([-6,-50,60,-56,92,-20,88,34,40,56,-6,48],GLOVE[0],K,7,.5);const g=o.grip??1;for(let i=0;i<4;i++){const v=-42+i*27;curve([66,v,110,v,mix(140,98,g),v+mix(4,20,g),mix(150,66,g),v+mix(6,20,g)],K,34,.6);curve([66,v,110,v,mix(140,98,g),v+mix(4,20,g),mix(150,66,g),v+mix(6,20,g)],'#ffffff',22,.6)}pop();return e}
// ===================== The story: fifteen minutes to midnight =====================
const LV=[],JOIN={};for(const n of ALL)JOIN[n]=0
const sumK=(k,t,a=0)=>{let s=0;for(let i=1;i<k.length;i++){const a0=k[i-1][0],b0=k[i][0];if(t<=a0)break;const u=min(t,b0);s+=(u-a0)*(k[i-1][1]+mix(k[i-1][1],k[i][1],(u-a0)/(b0-a0)))/2}return s} // turning speed -> angle
const crewAt=(n,x,y,o={})=>crewBall(n,{x,y,k:o.k||'act',act:o.act||0,mood:o.m??0,d:o.d??1,hands:o.hands,ns:1,air:o.air,tilt:o.tilt,t0:undefined},{r:o.r})
// ---------- the opening: real pictures from later, never the last host and never midnight ----------
const INTRO=3.6 // seconds of the comment and the hearts, before the hook
LV.push({num:'?',title:'',L:11,intro:INTRO,dur:INTRO+11.5,nohud:1,hook:[
 [11,9.6,2.1,{cam:q=>[mix(1060,770,q/2.1),-165,mix(1.5,1.62,q/2.1)],badge:['RUN!',960,150,.9]}],[5,14.62,1.95,{cam:q=>[1690+10*sin(q*50)*(1-E(.2,.7,q)),mix(-880,-650,E(.2,.85,q)),mix(1.32,1.5,q/2)],badge:['THE ROPE!',960,130,.25]}],
 [1,3,2,{sil:'#ffb84a',cam:q=>[10,-190,1.9+.05*q],title:'LEVEL 1 ?',ask:[1290,560]}],
 [9,34,2,{sil:'#5af0e8',cam:q=>[0,-560,.86+.02*q],title:'LEVEL 9 ?',ask:[1420,590]}],
 [13,38,2,{sil:'#ff6ab0',cam:q=>[0,-780,.62+.012*q],title:'LEVEL 13 ?',ask:[1440,600]}],
 [15,2.6,1.45,{sil:'#201018',cam:q=>[0,-400,.9],title:'LEVEL MAX ?',year:'2026',eyes:(q,op)=>{hookEye(720-8*q,430,112+8*q,op*.9,['#ffffff','#ffe0a0','#c8801a'],.16,[.1,.1]);hookEye(1200+8*q,430,112+8*q,op*.9,['#ffffff','#ffe0a0','#c8801a'],-.16,[-.1,.1])}}]],
 intro_sfx:[[.02,'n_good'],[.3,'whoosh'],[.9,'whoosh'],[1.32,'n_stomp'],[1.62,'whoosh'],[1.78,'n_pop2'],[1.84,'win'],[1.95,'n_pop2'],[2.12,'n_pop2'],[2.3,'n_pop2'],[2.5,'magic'],[2.62,'harp']],
 sfx:[[.05,'n_crash'],[.4,'roll'],[1,'alarmx'],[1.5,'thud'],[2.28,'n_snap'],[2.5,'creak'],[3.2,'screech'],[4.1,'thud'],[4.4,'drumfist'],[6.1,'thud'],[6.4,'drumfist'],[8.1,'thud'],[8.4,'drumfist'],[10.1,'eerie'],[10.2,'bell']]})
const ez=(a,b,u)=>mix(a,b,sat(u)*sat(u)*(3-2*sat(u)))
// ---------- 1 · 11:45 ----------
LV.push({num:'1',title:'THE LITTLE STREET CLOCK',L:1,dur:42,min0:-15,news:['gb'],has:0,rise:{works:[33.4,2.8]},lp:t=>1-E(6.6,10.2,t),
 key:t=>sumK([[0,1.4],[6,1.4],[8,0],[11.2,0],[12,1.6],[14.6,1.6],[15,0],[24.2,0],[25,3],[29,7],[33.4,12],[36.4,2],[42,1.2]],t),
 cam:[[0,40,-190,1.5],[4,60,-170,1.75],[6.4,0,-300,.86],[10.4,0,-300,.86],[12,-560,-150,1.35],[14.6,-300,-150,1.5],[20,40,-150,1.55],[24,60,-170,1.5],[28,40,-190,1.25],[32.6,20,-190,1.3],[36,0,-280,1.05],[42,30,-330,1.2]],
 crew:{gb:[[-3,'key',0,0],[8.6,'key',0,1],[11,'key',0,0],[15,'key',0,1],[24.4,'key',0,1],[36.6,'key',0,1],[38,['works',178,172],'lookup',1,1]]},
 fight:[[18,'bop','street',-1,'gb',{x:-215,close:1.75,far:1700}],[22.6,'bop','street',1,'gb',{x:290,k:1,close:1.75,far:900}]],
 crowd:[{n:7,from:10.6,gap:.7,x0:-900,stairs:1,x:[-560,-190],act:'stand',until:33.6,how:'fling',vx:-330,vy:-560,spr:.35,mix:[0,2,1,0,3,1,0],v:120},{n:6,from:17,gap:.6,x:[200,560],side:1,far:1100,act:'stand',until:33.6,how:'fling',vx:330,vy:-560,spr:.35,mix:[1,0,2,0,1,3],v:150},{n:4,from:-9,x:[-1500,-1250],act:'dance'}],
 lines:[[3,'gb','Fifteen minutes. Plenty of time.',2.3],[9.4,'gb','Who switched off the year?',2.2],[12.6,'gb','Oh. Guests.',1.7],[19.8,'gb','You are NOT on the list!',1.9],[25.4,'gb','Wind, wind, wind...',2],[29.6,'gb','Why is the ground humming?',2.2],[37.8,'gb','It is only the TOP!',2.4]],
 warn:[[7.4,'BLACKOUT!'],[24.2,'THEY WANT THE LIGHT!']],shake:[[33.4,14],[36.3,9]],
 sfx:[[.6,'winch'],[2.6,'winch'],[5,'bell'],[6.6,'poweroff'],[7.6,'poweroff'],[8.6,'poweroff'],[10.4,'eerie'],[12,'winch'],[25,'winch'],[27,'winch'],[29,'engine'],[31,'engine'],[33.4,'grind'],[36.2,'thud'],[37.4,'poweron']]})
// ---------- 2 · 11:46 ----------
LV.push({num:'2',title:'SOMEBODY LIVES INSIDE',L:2,dur:42,min0:-14,news:['in','us'],join:{in:3.2,us:10.4},has:1,rise:{bell:[37.6,2.6]},
 ga:t=>sumK([[0,.6],[27.6,.6],[28,0],[34.4,0],[35.2,1.6],[43,1.2]],t),key:t=>sumK([[0,1.2],[13,1.2],[13.2,0],[34.4,0],[35.2,2.6],[43,1.4]],t),
 cam:[[0,30,-280,1.25],[3.4,-60,-110,1.9],[6.2,-40,-120,1.8],[7.4,640,-150,1.3],[10,330,-160,1.4],[13,120,-170,1.45],[20,-60,-190,1.4],[24.6,60,-190,1.45],[28,-20,-110,1.9],[34,-10,-110,1.95],[37.4,0,-260,1.05],[43,0,-330,1.05]],
 crew:{gb:[[-3,'key',0,0],[13.4,['works',178,172],'lookup',1,1],[34.4,'key',0,0]],in:[[-3,['works',-64],'wrench',0,1],[3.2,['works',-20],'wave',3,1],[6.4,['works',-64],'wrench',0,1],[28.2,['works',-10],0,1,1],[30,['works',0],'tug',2,1],[33.4,['works',-14],'cheer',3,1],[35.4,['works',-64],'hammer',0,1]],us:[[-3,['street',1700,0],0,1,-1],[4.4,['street',250,0],0,1,-1,{v:275}],[9.7,['works',110],'cheer',3,-1,{v:275}]]},
 fight:[[16.4,'horn','works',1,'us',{close:1.75}],[20.4,'horn','works',-1,'us',{k:1}],[23.6,'bonk','works',1,'gb',{k:0,close:1.65}],[26.4,'bonk','works',-1,'us',{k:2}]],
 crowd:[{n:7,from:4.6,gap:.32,x0:2050,x:[320,640],act:'bang',until:36.6,how:'go',out:1,mix:[0,1,2,3,0,1,2],v:262},{n:5,from:9,gap:.5,x:[-620,-330],act:'bang',until:36.6,how:'go',mix:[1,0,3,0,2]}],
 lines:[[3.3,'in','You finally wound it!',2],[5.5,'in','I oil these gears every day.',2],[7.6,'us','Party behind me! BAD party!',2.1],[11.4,'us','Is this thing a house?',2],[14,'gb','Every turn, one more floor.',2.1],[17.2,'us','Happy new... GET OFF!',1.8],[28.6,'in','The gears are stuck!',2],[32,'in','Who drops a HAT in a clock?',2.3],[40.2,'us','And what is under THIS one?',2.4]],
 warn:[[29,'NO GEARS! NO FLOORS!']],show:[[14.6,'PARTY HORN','UNROLLS IN YOUR FACE']],shake:[[37.6,9],[40.1,8]],
 inside(t){if(t>27.6&&t<35.4){const y=at('works',0,0)[1],q=E(33.2,33.7,t);push(mix(24,-14,q),y-66-46*q,-.3+q*.3);poly([-20,14,0,-34,20,14],PK,K,4);pathL([-12,-4,10,-12],'#fff',4);dot(0,-36,6,'#fff',K,2.4);pop()}},
 sfx:[[3.1,'n_snap'],[5,'hammer'],[9.8,'thud'],[27.7,'grind'],[28,'creak'],[31,'creak'],[33.3,'n_pop2'],[34.6,'winch'],[35.4,'engine'],[37.6,'grind'],[40.2,'thud']]})
// ---------- 3 · 11:47 ----------
const CB0=[-1900,-820],CB1=[-60,-590],cbY=(x,sg=0)=>mix(CB0[1],CB1[1],(x-CB0[0])/(CB1[0]-CB0[0]))+sg*sin((x-CB0[0])/(CB1[0]-CB0[0])*PI)
const g3x=t=>t<20?-1290:mix(-1290,-372,E(20,29.4,t)),g3sag=t=>40-34*E(17.4,17.7,t)+16*exp(-3*max(0,t-17.6))*sin(max(0,t-17.6)*17)*(t>17.6?1:0),g3at=t=>{const x=g3x(t),k=E(28,29.6,t);return[x,mix(cbY(x,g3sag(t))+190,at('bell',0,-FH.bell)[1],k),.05*sin(t*1.3)*(1-k)+(t>17.6&&t<22?.12*exp(-1.4*(t-17.6))*sin((t-17.6)*8):0)]}
function gondola(x,y,a,front){push(x,y,a);if(!front){line(0,-190,0,-140,K,11);line(0,-190,0,-140,SV,5);dot(0,-190,15,GD,K,4.4);box(-84,-140,168,134,'#3a2a6a',K,5,20);box(-66,-40,132,14,WDN,K,3.4,4)}else{c.beginPath();c.roundRect(-92,-146,184,146,24);c.roundRect(-76,-128,68,96,14);c.roundRect(8,-128,68,96,14);c.fillStyle='#e8465a';c.fill('evenodd');paint(null,K,5);box(-92,-26,184,12,GD,K,3.4);box(-92,-150,184,16,'#a82a48',K,4.4,8)}pop()}
const g3z=(i,x0,v,sd)=>({k:i%2,way:'at',row:1,t0:2,tk:17.72+.1*i,how:'fling',vx:-70-30*i,vy:-190,spin:-5,sd,at:t=>{const x=min(-1420-i*95,x0+v*(t-2)),y=cbY(x,g3sag(t));return{x,y:y+100,pose:'grab',a:.1*sin(t*5+i),d:1,ph:t*2}}})
LV.push({num:'3',title:'THE LAST CABLE CAR',L:3,dur:45,min0:-13,news:['jp','kr'],join:{jp:29.6,kr:29.6},has:2,
 key:t=>sumK([[0,1.2],[16.6,1.2],[17.4,1],[20,4],[29,4],[30,1],[46,1]],t),ga:t=>sumK([[0,.6],[19,.6],[20,2.2],[29,2.2],[30,.6],[46,.6]],t),rings:[37.4,41.2],
 cam:[[0,0,-330,1],[2.9,-1240,-640,1.35],[7.6,-1300,-640,1.45],[9,-160,-420,1.15],[12.6,-60,-430,1.4],[16.2,-60,-430,1.4],[17.2,-1380,-650,1.25],[19.6,-1290,-620,1.25],[23,-760,-560,1.0],[28.6,-330,-420,1.25],[32,-120,-300,1.6],[36.6,-20,-290,1.6],[38.4,0,-230,.92],[46,0,-330,.95]],
 crew:{gb:[[-3,'key',0,0]],us:[[-3,['bell',-60],'lookup',0,-1],[8.6,['^bell',-226],'point',1,-1],[12.8,['^bell',-150],'tug',2,-1],[20,['^bell',-214],'cheer',3,-1],[31,['works',60],'clap',3,1]],in:[[-3,['works',-64],'wrench',0,1],[9.4,['^bell',-216,0],0,1,-1],[11.4,['^bell',-216],'hammer',0,1],[17.2,['works',-64],'wrench',0,1]],
  jp:[[-3,t=>{const g=g3at(t);return[g[0]-34,g[1]-10]},'scared',1,-1,{in:1}],[29.8,['^bell',-226],0,3,1,{direct:1}],[31.2,'log',0,0]],kr:[[-3,t=>{const g=g3at(t);return[g[0]+36,g[1]-10]},'scared',1,-1,{in:1}],[30.2,['^bell',-214],0,3,1,{direct:1}],[32.2,'drum',0,3]]},
 hide:(n,t)=>(n==='jp'||n==='kr')&&t<29.8,
 zeds:()=>[g3z(0,-1890,46,5),g3z(1,-1960,44,18),g3z(2,-2040,43,31)],
 fight:[[25.4,'bonk','bell',1,'us',{k:0}],[35.4,'horn','bell',1,['in','us'],{}]],
 crowd:[{n:6,from:-9,x:[300,640],act:'bang',until:37.5,how:'ears',spr:.25,mix:[0,1,2,0,3,1]},{n:7,from:-9,x:[-660,-290],act:'bang',until:37.5,how:'ears',spr:.25,mix:[2,0,1,3,0,1,0]},{n:5,from:33,gap:.3,x:[340,560],act:'bang',until:41.3,how:'ears',mix:[1,0,2,0,1]}],
 lines:[[3.2,'kr','Is it moving?',1.6],[4.9,'jp','No. But THEY are.',1.9],[9.6,'us','Two friends on a string!',2],[12.6,'in','Our gears can pull it.',1.9],[17.9,'jp','WHOA!',1.3],[21.4,'us','Reel them in!',1.8],[29.9,'jp','Lovely ride. Never again.',2],[32.6,'jp','This bell has no voice.',1.9],[35.4,'jp','May I?',1.4],[42.4,'kr','I felt that in my teeth.',2.1]],
 warn:[[6.2,'THEY ARE ON THE CABLE!'],[37.5,'BONG!',1,330]],show:[[33.4,'MIDNIGHT BELL','ZOMBIES HATE IT']],shake:[[17.5,6],[37.4,15],[41.2,12]],
 spots:{jp:t=>t<29.8?[g3at(t)[0]-34,g3at(t)[1]-27,120]:null,kr:t=>t<29.8?[g3at(t)[0]+36,g3at(t)[1]-27,120]:null},
 behind(t){const q=[];for(let i=0;i<=24;i++){const x=mix(CB0[0],CB1[0],i/24);q.push(x,cbY(x,g3sag(t)))}line(-1900,0,-1900,-840,K,26);line(-1900,0,-1900,-840,'#3d489a',16);for(let i=0;i<7;i++)pathL([-1912,-110*i-40,-1888,-110*i-100],GD,5);box(-1950,-856,100,24,GD,K,5,6);pathL(q,K,9);pathL(q,SV,4)},
 back2(t){if(t<34){const g=g3at(t),v=t>30.4?-700*E(30.6,34,t):0;gondola(g[0]+v,g[1]+(t>30.4?-60*E(30.6,34,t):0),g[2],0);if(t<29.8)for(const [n,u] of [['jp',-34],['kr',36]])crewAt(n,g[0]+u*1.16,g[1]-30,{act:t<17?0:'scared',m:t<17.4?1:t<20?1:3,d:-1});gondola(g[0]+v,g[1]+(t>30.4?-60*E(30.6,34,t):0),g[2],1)}},
 front(t){const y=at('bell',0,-100)[1];for(const r of [37.4,41.2]){const q=t-r;if(q>0&&q<1.3)for(let i=0;i<3;i++){const R=(q-i*.12)*1150;if(R>0){c.beginPath();c.ellipse(0,y,R,R*.62,0,0,TAU);push();alpha((1-q/1.3)*.8);paint(null,i?'#ffe9a8':'#ffffff',12-i*3);pop()}}}},
 sfx:[[2.9,'wind'],[6,'creak'],[11.6,'hammer'],[14,'hammer'],[17.4,'zip'],[17.6,'thud'],[20,'winch'],[23,'winch'],[26,'winch'],[29.4,'thud'],[31.6,'horn'],[37.4,'bell'],[41.2,'bell']]})
// ---------- 4 · 11:48 · BALLOON HOUND ----------
const h4x=t=>keyed([[0,2500],[3,2100],[10.6,590],[21.4,590],[24.2,800],[30,820]],t,1),h4bite=t=>{let j=.25+.25*sin(t*3);for(const b of [11.2,14.4,20.6])j=max(j,E(b-.5,b,t)*(1-E(b+.05,b+.2,t)));return j}
const h4w=t=>t<10.6?t*4:42.4+(t-10.6)*3
const h4spin=t=>t>27&&t<31.4?t-27:-1,h4d=t=>{const q=h4spin(t);return q<0?-1:-cos(q*q*2.6)},h4off=t=>t>=31.4
const H4={x:t=>h4x(t),knot:t=>{const d=h4d(t),w=h4w(t),b=5*sin(w*2),kx=-254+74*.24*sin(w*2+1);return[h4x(t)+d*1.15*kx,1.15*(-436+b)]},back:(t,u)=>[h4x(t)-(-1)*0+h4d(t)*1.15*u,1.15*(-292+5*sin(h4w(t)*2))]}
const z4=t=>{const q=t-31.4,p=zipAt(q);return q<7.2?[mix(H4.knot(31.4)[0],p[0],E(0,.8,q)),mix(-430,p[1],E(0,.8,q)),p[2],1-.86*sat(q/7)]:[mix(zipAt(7.2)[0],-420,E(7.2,8.4,q)),mix(zipAt(7.2)[1],-8,sat((q-7.2)/1.2)**2),mix(zipAt(7.2)[2],PI*8,E(7.2,8.4,q)),.14]}
LV.push({num:'4',title:'BALLOON HOUND',L:4,dur:49,min0:-12,news:['ph','id'],join:{ph:36.6,id:37},has:2,boss:{name:'BALLOON HOUND',hp:[[5,1],[31.3,1],[31.7,.6],[39,0]]},
 key:t=>t*.8,rings:[16.6],
 cam:[[0,0,-330,1],[2.9,1500,-300,.95],[6,1150,-330,.95],[10.4,330,-350,.98],[16,300,-360,1.0],[20.8,330,-360,1.05],[24.4,950,-420,1.35],[27,980,-380,1.15],[31.2,800,-380,1.0],[33,200,-560,.62],[38.4,40,-560,.62],[41,-330,-140,1.5],[45,-330,-140,1.55],[47.4,0,-330,.95],[49,0,-330,.95]],
 crew:{gb:[[-3,'key',0,0]],us:[[-3,['^bell',226],'lookup',0,1],[9.6,['bell',80],0,1,1],[25,['^bell',226],'lookup',1,1]],in:[[-3,['works',-64],'wrench',0,1]],jp:[[-3,'log',0,0]],
  ph:[[-3,t=>H4.back(t,-40),'hold',1,-1],[21.6,t=>H4.back(t,-40),'point',0,1],[23.4,t=>H4.back(t,-150),'hold',0,1],[25.4,t=>{const k=H4.knot(t);return[k[0]-h4d(t)*24,k[1]+30]},'tug',2,1,{dt:.9}],[31.4,t=>{const z=z4(t);return[z[0]-30,z[1]+60]},'hang',1,1,{dt:.05}],[36.2,['^works',-150],'cheer',3,-1,{jump:60,dt:.8,direct:1}],[41.4,['^bell',-226],'lookup',3,-1]],
  id:[[-3,t=>H4.back(t,70),'hold',1,-1],[21.8,t=>H4.back(t,20),0,0,-1],[24.4,t=>H4.back(t,-110),'hold',0,1],[26,t=>{const k=H4.knot(t);return[k[0]+h4d(t)*30,k[1]+34]},'tug',2,-1,{dt:.8}],[31.4,t=>{const z=z4(t);return[z[0]+34,z[1]+64]},'hang',1,-1,{dt:.05}],[36.4,['^bell',214],'cheer',3,1,{jump:70,dt:.9,direct:1}],[38,['^bell',-150],0,0,-1],[41,['street',-330,0],'hold2',3,-1],[45.4,['street',-330,0],'cheer',3,-1]]},
 fight:[[8.6,'bonk','bell',-1,0,{k:1}],[23.8,'horn','bell',-1,['kr','jp'],{}]],
 crowd:[{n:5,from:-9,x:[-620,-330],act:'bang',until:16.7,how:'ears',mix:[0,1,2,0,3]},{n:6,from:2,x:[1500,1900],act:'dance',until:32,how:'go',out:1},{n:4,from:20,gap:.5,x:[-560,-340],act:'bang',until:33.4,how:'go',out:-1}],
 lines:[[3.4,'id','NICE DOG! NICE DOG!',2],[5.8,'ph','We only wanted ONE balloon!',2.1],[9.4,'us','It is eating our clock!',2],[17.6,'jp','It did not even blink.',1.9],[21.8,'ph','Wait. It is full of AIR.',2],[24.3,'id','And all air has a KNOT.',2],[27.6,'ph','PULL!',1.4],[29.4,'id','PULL MORE!',1.4],[42.2,'id','Small dog. Small teeth.',2],[45,'ph','Can we keep him?',1.8],[46.9,'gb','He is on the list.',1.6]],
 warn:[[8.4,'IT WANTS TO PLAY!'],[11.4,'CHOMP!',0,330],[31.5,'PFFFFFFT!',1,330]],shake:[[11.2,16],[14.4,16],[20.6,18],[31.4,10],[16.6,8]],
 mid(t){if(!h4off(t)){const x=h4x(t),w=h4w(t);hound(x,0,1.15,{w,j:h4bite(t),d:h4d(t),look:-.2});if(t>25&&t<31.4){const k=H4.knot(t);for(let i=0;i<4;i++){const q=(t*3+i/4)%1;line(k[0]+20*cos(i*2),k[1]-20-40*q,k[0]+26*cos(i*2),k[1]-32-52*q,'#fff',5*(1-q))}}}
  else{const z=z4(t);if(t<39.9){for(let i=0;i<8;i++){const y=z4(max(31.41,t-.04*i-.03));puff(y[0],y[1],50+22*i,i,.55*(1-i/8))}push(z[0],z[1],z[2]);hound(0,150*z[3]*1.15,1.15*max(.14,z[3]),{w:t*9,j:1,d:1,look:.4});pop()}else{const k=E(43.6,44.2,t),q=E(40,41.4,t);if(t<43.6)push(-420,-4),blob([-46,0,-30,-14,10,-10,44,-16,50,0,0,4],'#ff4fa6',K,5,.6),knotAt(52,-8,6),pop();if(t>43.2)hound(-420,0,.2*sat((t-43.2)/.5)*(1+.2*sin(sat((t-43.2)/.5)*PI)),{w:t*3+sin(t*3),j:.4+.4*sin(t*5),d:1})}}
  for(const b of [11.2,14.4,20.6]){const q=t-b;if(q>0&&q<.7)bam(q,170,-455,1.6)}},
 behind(t){},sfx:[[3,'n_whistle'],[5,'thud'],[6.2,'thud'],[7.4,'thud'],[8.6,'thud'],[10.8,'roar'],[11.2,'n_snap'],[14.4,'n_snap'],[16.6,'bell'],[20.6,'n_snap'],[25.6,'creak'],[27.2,'creak'],[29,'creak'],[31.4,'pfft'],[32.4,'pfft'],[33.4,'pfft'],[34.4,'pfft'],[36,'pfft'],[37.4,'pfft'],[39.8,'n_pop2'],[43.4,'n_pop2'],[44.2,'win']]})
// ---------- 5 · 11:49 ----------
const L5y=t=>keyed([[0,-930],[14.8,-930],[15.4,-660],[22.4,-660],[29.4,0],[60,0]],t,1)+(t>15.4&&t<22?18*exp(-1.6*(t-15.4))*sin((t-15.4)*11):0),L5a=t=>-.1*E(14.8,15,t)*(1-E(22.4,24,t))+(t>15.3?.06*exp(-1.2*(t-15.3))*sin((t-15.3)*8):0)
const g5x=t=>keyed([[29.6,1600],[30.6,1600],[38.6,420]],t,1)
const cart5=(x,w)=>{push(x,0,.02*sin(T*18)*w);for(const u of [-40,40]){dot(u,-14,14,'#2a2f5c',K,4);dot(u,-14,5,GD,K,2)}box(-58,-36,116,10,SV,K,4,3);box(-58,-74,116,10,SV,K,4,3);for(const u of [-54,54])line(u,-26,u,-96,K,8),line(u,-26,u,-96,GL,4);dot(-24,-86,24,'#e8a05a',K,4,14);dot(24,-88,22,'#fff0d0',K,4,16);dot(24,-102,7,PK,K,3);for(let i=0;i<4;i++)dot(-36+i*24,-46,11,['#ff9a4a','#ff8ac0','#ffe07a','#8aff9a'][i],K,3);pop()}
LV.push({num:'5',title:'GOING DOWN?',L:5,dur:46,min0:-11,news:['it','fr'],join:{it:38.6,fr:39},has:2,rise:{kit:[22.4,6.6]},
 key:t=>sumK([[0,.8],[20.6,.8],[21.4,1],[22.6,7],[29,7],[30,.8],[47,.8]],t),ga:t=>sumK([[0,.6],[21.4,.6],[22.4,2.4],[29,2.4],[30,.6],[47,.6]],t),
 cam:[[0,0,-330,.95],[2.8,1690,-900,1.3],[6.6,1700,-900,1.35],[8.4,1500,-420,.7],[10.6,250,-400,1.15],[13.6,250,-400,1.15],[14.6,1690,-760,1.2],[17.6,1690,-640,1.3],[19.4,1690,-640,1.3],[20.8,60,-560,1.3],[22.6,900,-560,.62],[28.6,900,-520,.62],[30,1540,-130,1.45],[33,1200,-140,1.2],[38,330,-180,1.15],[41,0,-330,1.1],[47,0,-420,.88]],
 crew:{gb:[[-3,'key',0,0],[21,'key',0,2]],us:[[-3,['^bell',226],'lookup',0,1],[9.4,['^bell',226],'point',1,1],[21.2,['clock',60],'push',2,1],[30,['^bell',226],'wave',3,1],[40,['works',60],'clap',3,1]],
  it:[[-3,t=>[1630-34,L5y(t)-6],'scared',1,-1],[29.8,['street',1570,0],0,1,-1,{direct:1}],[30.6,t=>[g5x(t)+92,0],'push',2,-1,{dt:.4}],[38.8,['street',330,0],'cheer',3,-1],[40.6,'stove',0,0]],
  fr:[[-3,t=>[1630+36,L5y(t)-6],'hug',1,-1],[29.8,['street',1700,0],0,1,-1,{direct:1}],[30.6,t=>[g5x(t)+150,0],'push',2,-1,{dt:.4}],[38.9,['street',392,0],'cheer',3,-1],[40.9,'bowl',0,0]]},
 hide:(n,t)=>(n==='it'||n==='fr')&&t<29.8,
 zeds:()=>[0,1].map(i=>({k:i*2,way:'at',row:1,t0:1,tk:15.02+.05*i,how:'fling',vx:-240-120*i,vy:-160,spin:-4,sd:i*17+3,at:t=>({x:1600+i*70,y:-930-172-(i?0:0)+0,pose:t<8?'stand':'bang'==='x'?'':'run',a:0,d:i?-1:1,ph:t*1.4})})),
 fight:[[12.2,'bonk','bell',1,['kr','jp','id'],{k:0}],[18.4,'horn','bell',-1,0,{}],[42.4,'bonk','kit',1,0,{k:3,close:1.5}]],
 crowd:[{n:5,from:-9,x:[-560,-330],act:'bang',until:24,how:'slide',mix:[0,1,2,0,1]},{n:7,from:28.8,gap:.35,x0:2700,x:[560,980],act:'stand',until:40,how:'dance',v:196,mix:[0,2,3,1,0,1,2]}],
 lines:[[3,'fr','Room service. For whom?',1.9],[5.2,'it','The lift stopped.',1.7],[9.6,'us','People in a glass box!',2],[11.8,'gb','Then we need a rope.',1.8],[15.7,'it','MAMMA MIA!',1.6],[17.8,'fr','One rope left. ONE.',1.8],[20.8,'gb','When we go up...',1.6],[24,'us','...they come DOWN!',2],[29.8,'it','Save the dessert!',1.8],[33.4,'fr','Faster! They smell cream!',2],[41.2,'it','At last. A kitchen.',1.9],[44,'fr','Soup for nine!',1.9]],
 warn:[[14.9,'SNAP!',0,330],[31.4,'DINNER IS RUNNING!']],show:[[41.8,'THE KITCHEN','HOT SOUP, COLD NIGHT']],shake:[[14.8,14],[15.4,16],[22.4,6],[29.4,10]],
 behind(t){const y=L5y(t),a=L5a(t);liftBack(y,a);if(t<29.8){crewAt('it',1630-34,y-10,{act:t<14.8?0:'scared',m:t<14.8?0:t<24?1:3,d:-1});crewAt('fr',1630+36,y-10,{act:t<14.8?'tray':'scared',m:t<14.8?0:t<24?1:3,d:-1})}liftFront(y,a);
  if(t>12.6){const top=at('clock',0,-340),k=E(12.6,14.2,t),e=[1630,-1300],f=[1630,y-172],m=[mix(top[0],e[0],k),mix(top[1],e[1],k)];wire(top[0],top[1],m[0],m[1],60*(1-E(22,23,t)),K,10);wire(top[0],top[1],m[0],m[1],60*(1-E(22,23,t)),GL,4.4);if(k>=1){line(e[0],e[1],f[0],f[1],K,10);line(e[0],e[1],f[0],f[1],GL,4.4);dot(e[0],e[1],20,GD,K,5);dot(e[0],e[1],7,K)}}},
 mid(t){if(t>29.8&&t<40.4)cart5(g5x(t),1);if(t>38.6){}},spots:{it:t=>t<29.8?[1596,L5y(t)-37,120]:null,fr:t=>t<29.8?[1666,L5y(t)-37,120]:null},
 sfx:[[2.9,'n_bell'],[8.6,'creak'],[12.6,'zip'],[14.8,'n_snap'],[15.4,'thud'],[17.4,'creak'],[21.4,'winch'],[22.4,'grind'],[24,'winch'],[26,'winch'],[28,'winch'],[29.4,'thud'],[30,'n_bell'],[31,'roll'],[33,'roll'],[35,'roll'],[39,'win'],[41.6,'fire']]})
// ---------- 6 · 11:50 ----------
const t6x=t=>keyed([[0,1230],[19.8,1230],[25.4,560],[60,560]],t,1)
function paperTruck(x,o={}){push(x,0);const q=o.run?2*sin(T*30):0;box(-190,-78+q,300,26,'#2a3170',K,5,4);box(-186,-214+q,240,140,hor(-186,240,'#ff8a3a','#ffb04a','#d8642a'),K,6,18);push(-66,-146+q,0,o.flip?-1:1,1);label('CONFETTI',0,0,46,'#fff',K,9,'center',F1);pop();poly([-170,-214+q,-196,-262+q,64,-262+q,38,-214+q],GD,K,5);for(let i=0;i<13;i++)box(-178+i*18,-272+q-10*rand(i),15,16,CC[i%6],K,2.4);
 blob([60,-78+q,60,-170+q,110,-182+q,150,-150+q,164,-78+q],'#e8465a',K,6,.3);poly([76,-108+q,76,-154+q,108,-162+q,134,-142+q,140,-108+q],'#bfeaff',K,4.4);if(o.crew)o.crew(q);box(-196,-60+q,364,14,'#1b2358',K,4,4);for(const u of [-130,-60,116]){push(u,-28,-x*.03);dot(0,0,29,'#1a1830',K,5);dot(0,0,13,SV,K,3.4);line(-10,0,10,0,K,3);pop()}dot(160,-84+q,9,'#ffe9a0',K,3);if(o.lights)lite(190,-84,120,'#ffe9a0',.6);pop()}
LV.push({num:'6',title:'PAPER RAIN',L:6,dur:44,min0:-10,news:['ar','br'],join:{ar:26.4,br:26.8},has:3,rise:{conf:[27.4,3.4]},
 key:t=>sumK([[0,.8],[26.6,.8],[27.6,6],[30.8,6],[31.6,.8],[46,.8]],t),curt:t=>{const k=E(36.4,37,t)*(1-E(40,41,t));return[k,k]},shred:t=>t>31.6?1.6:1,
 cam:[[0,0,-420,.88],[2.8,1240,-170,1.45],[6.4,1240,-170,1.5],[8,300,-300,.95],[12,60,-420,1.15],[16,-60,-400,1.2],[19,900,-220,1.0],[25,420,-240,1.05],[28,0,-430,.86],[32,0,-160,1.5],[35.4,40,-160,1.5],[37,0,-330,.95],[41,0,-330,.92],[46,0,-460,.84]],
 crew:{gb:[[-3,'key',0,0],[27,'key',0,2]],ar:[[-3,t=>[t6x(t)+104,-86],0,1,1],[25.8,['street',420,0],0,1,-1,{direct:1}],[31.4,['conf',-60],'clap',3,-1],[33.4,'crank',0,2]],br:[[-3,t=>[t6x(t)-60,-262],'lookup',1,1],[8.4,t=>[t6x(t)-60,-262],'wave',1,-1],[25.8,['street',360,0],0,1,-1,{direct:1}],[31.2,['conf',150],'lookup',3,1],[34.6,'lever',0,2]],
  it:[[-3,'stove',0,0],[33.6,['conf',24],'paper',3,1],[41.6,'stove',0,3]],fr:[[-3,'bowl',0,0]]},
 hide:(n,t)=>(n==='ar'||n==='br')&&t<25.8,
 fight:[[10.6,'toss','kit',1,['kr','ph'],{x:560,w:'donut',far:1700}],[13.4,'bonk','kit',-1,0,{k:1,close:1.55}],[16.6,'swat','kit',1,0,{fly:5.5,D:1000,up:500}],[24,'bonk','kit',1,0,{k:2}]],
 crowd:[{n:9,from:-9,x:[1010,1560],act:'bang',until:19.9,how:'go',out:1,mix:[0,1,2,3,0,1,2,0,1],spr:.8},{n:8,from:21,gap:.35,x0:-1500,x:[-560,-352],act:'bang',until:36.95,how:'slide',spr:.35,jit:8,mix:[0,1,2,0,3,1,0,2],lane:40},{n:8,from:21,gap:.35,x0:1900,x:[352,560],act:'bang',until:36.95,how:'slide',spr:.35,jit:8,mix:[1,0,3,2,0,1,2,0],lane:40}],
 zeds:()=>[-1,1].flatMap(s=>[0,1,2].map(i=>({k:i,way:'at',row:1,s,sd:i*9+(s>0?40:0),t0:20,tk:37.05+.18*i,how:'slide',R:.8,at:t=>{if(t<32+i*.4){const X=FW.conf+16+i*3,x=X+(2500-X)*(1-sat((t-20)/(8+i*.5)));return{x:s*x,y:x<X+90?-10*0+mix(8,60,sat((x-X)/90)):60,pose:x>X+1?'run':'stand',a:0,d:-s,ph:t*(x>X+1?2.2:.8)}}const y=mix(8,[-70,-128,-150][i],sat((t-32-i*.4)/3));return{x:s*(FW.conf+16+i*3),y,pose:t<35+i*.4?'climb':'grab',a:0,d:-s,ph:t*1.4}}}))),
 lines:[[3,'br','We brought confetti!',1.8],[5,'ar','Nine tons of it.',1.7],[8.6,'us','That truck is full of PAPER?',2],[11.8,'gb','Paper cannot stop them.',1.9],[18.2,'ar','Hold my hat.',1.5],[20.4,'br','BEEP BEEP!',1.6],[29,'in','Make room. New floor!',1.9],[33.2,'ar','Old 2026 papers. All of them.',2],[35,'br','Who wants to say it?',1.5],[37.4,'br','HAPPY NEW YEAR!',2],[41.4,'gb','I was wrong about paper.',2.1]],
 warn:[[22.2,'BOTH SIDES!'],[36.8,'PAPER RAIN!',1,330]],show:[[31.8,'CONFETTI HALL','PULL THE LEVER']],shake:[[19.8,6],[27.4,8],[30.8,9],[36.9,8]],
 mid(t){const x=t6x(t);if(t<33){push(0,0);const run=t>19.8&&t<25.4;push(t>27?900*E(27.6,30,t):0,0);if(t<25.8){crewAt('br',x-60,-250,{act:t<8?'lookup':'wave',m:t<19?1:3,d:t<18?1:-1})}push(2*x,0,0,-1,1);paperTruck(x,{flip:1,run,lights:run,crew:q=>{if(t<25.8){push(104,-86+q,0,-1,1);ball('ar',0,0,24,1,{ns:1,mood:t<18?1:2,gear:'@ar'});pop();c.save();c.globalAlpha=.25;poly([76,-108+q,76,-154+q,108,-162+q,134,-142+q,140,-108+q],'#bfeaff');c.restore()}}});pop();pop();pop();if(run)for(let i=0;i<6;i++)puff(x+220+i*40,-20,50+14*i,i,.5*(1-i/6))}},
 spots:{ar:t=>t<25.8?[t6x(t)-104,-120,70]:null,br:t=>t<25.8?[t6x(t)-60,-290,70]:null},
 sfx:[[3,'n_swarm'],[8.2,'thud'],[17.4,'horn'],[19.8,'engine'],[20.6,'horn'],[22,'engine'],[24,'engine'],[25.4,'screech'],[27.4,'grind'],[31,'thud'],[33.6,'winch'],[36.2,'thud'],[36.5,'n_swarm'],[36.9,'wind'],[37.6,'horn'],[38.4,'wind']]})
// ---------- 7 · 11:51 · under the square ----------
const DY=336,c7=t=>t<26.6?-1650:-1650-70*(t-26.6)**2.1 // the last train
const mx7=t=>t<19?null:t<24.8?[mix(-1010,-1790,(t-19)/5.8),DY-70*E(21.1,21.7,t)]:t<25.4?[mix(-1790,-1840,(t-24.8)/.6),mix(DY-70,DY-242,E(24.8,25.4,t))]:t<28?[mix(-1840,-1040,(t-25.4)/2.6),DY-242]:t<28.7?[mix(-1040,-880,(t-28)/.7),mix(DY-242,DY,((t-28)/.7)**2)-60*sin((t-28)/.7*PI)]:[-880,DY]
function metroCar(x,front,o=1){push(x,DY);if(!front){box(-330,-214,660,200,'#2a2560',K,5,20);box(-316,-200,632,186,vert(-200,186,'#4a3f8a','#2a2560'),null);for(let i=0;i<8;i++){line(-290+i*82,-196,-290+i*82,-160,K,5);dot(-290+i*82,-152,11,null,K,7);dot(-290+i*82,-152,11,null,GL,3)}if(o)lite(0,-120,330,'#ffd88a',.35)}
 else{c.beginPath();c.roundRect(-344,-240,688,226,26);for(const [u,w,h] of [[-318,120,112],[-150,130,112],[20,130,112],[196,124,112]])c.roundRect(u,-196,w,h,14);c.fillStyle='#2f9a9e';c.fill('evenodd');c.save();c.clip('evenodd');box(-344,-60,688,24,CREAM);box(-344,-240,688,18,'#1d6a70');c.restore();c.lineWidth=6;c.strokeStyle=K;c.stroke();label('LAST TRAIN',0,-48,22,'#1d4a5a',null,0,'center',F1);for(const u of [-240,-150,150,240]){dot(u,-10,24,'#1a1830',K,5);dot(u,-10,9,SV,K,3)}box(-350,-26,700,14,'#1b2358',K,4,5)}pop()}
function under7(t){const k=E(2.7,3.6,t)*(1-E(36.4,37.6,t));if(k<=0)return;push();alpha(k);const [x0,x1]=edgeX(40);box(x0,12,x1-x0,1100,vert(12,700,'#2a2350','#171334','#0e0b24'));span(x0,x1,220,(i,x)=>{for(let j=0;j<3;j++)dot(x+180*rand(i*5+j),60+rand(i*7+j)*620,10+16*rand(i+j),'#ffffff0a')})
 // tunnel
 box(-2700,36,2214,300,vert(36,300,'#1f5a68','#17404e'),K,7);for(let x=-2690;x<-500;x+=60)for(let j=0;j<4;j++)if((x/60+j)%2)box(x,70+j*44,58,42,'#ffffff0d');box(-2700,120,2214,16,CREAM,K,3);box(-2700,DY,2214,30,'#2a2f5c',K,5);for(let x=-2680;x<-500;x+=70)box(x,DY+30,44,12,WDN,K,3);
 for(const x of [-2300,-1250,-860]){box(x-110,52,220,50,'#1d2468',K,5,10);label('MIDNIGHT SQ.',x,78,28,'#fff',K,5,'center',F1);dot(x,176,0,'#fff')}for(const x of [-2100,-1050,-700]){line(x,36,x,60,K,6);poly([x-26,60,x+26,60,x+16,78,x-16,78],GD,K,4);const f=rand(floor(t*7)+x)>.1?1:.82;lite(x,90,150,'#ffe0a0',.5*f)}
 // the sleeping hall under the tower
 const G=GLOWT;GLOWT=.25;push(0,DY);const im=wall('pend');c.drawImage(im,-FW.pend-70,-FH.pend-5,2*FW.pend+140,FH.pend+10);BACK.pend();ladder(LX.pend,FH.pend);const p=PA;PA=.02*sin(t);pendulum();PA=p;box(-470,-336,940,336,'#0a0d3055');for(const [n,x] of [['pl',-150],['eg',196]]){push();alpha(.9);ball(n,x,0,27,1,{mood:3,ns:1,tilt:.25,gear:'@'+n});pop();const q=(t*.5+x)%1;push(x+20+16*q,-60-50*q,0,1+.6*q);alpha(1-q);label('z',0,0,30,'#fff',K,6,'center',F1);pop()}pop();push(0,DY);floorFront('pend');pop();GLOWT=G
 // the hatch
 const o=E(19.4,20.2,t);box(-500,DY-120,36,120,'#0b0d28',K,4);push(-488,DY-120,0,1-.85*o,1);box(-6,0,34,120,GD,K,5,6);dot(16,60,8,GK,K,3);pop();if(o>0)lite(-470,DY-60,150,GL,.5*o);
 metroCar(c7(t),0,1);pop()}
const conga=i=>({k:[0,1,2,3,0,1,0][i],way:'at',row:1,t0:7+.3*i,sd:i*11,at:t=>{const wait=-1010+70+i*66,L0=mix(-700,wait,sat((t-7-.3*i)/2.6));if(t<18.6)return{x:L0,y:DY-4+(i%2)*10,pose:t<9.6+.3*i?'run':t<17.4?'bang'&&'run':'dance',a:0,d:-1,ph:t*(t<9.6+.3*i?2.2:t<17.4?.6:1.2)};const go=t-18.9-.36*(i+1),x=go<0?wait:max(-1880+(6-i)*78-0*70,wait-134*go);const X=t>26.6?x+(c7(t)+1650):x;return{x:X,y:DY-16*E(-1290,-1340,X<-1290?-1340:-1290)-(X<-1320?16:0),pose:'dance',a:0,d:-1,ph:t*1.25+i*.12}}})
LV.push({num:'7',title:'NEXT STOP: NOBODY',L:7,dur:45.2,min0:-9,news:['mx','co','tr'],join:{mx:37,co:34.6,tr:33.8},has:4,xray:1,key:t=>t*.8,
 cam:[[0,0,-420,.86],[2.5,0,-420,.86],[4.4,-1640,170,1.6],[8,-1600,170,1.55],[11.6,-1000,170,1.5],[14.8,-640,170,1.75],[17.4,-760,170,1.6],[20,-1100,160,1.35],[24.6,-1660,130,1.4],[28,-1420,130,1.15],[30.2,-700,150,1.4],[32,-300,180,1.35],[35,-300,60,1.25],[37.6,0,-200,1.1],[41,0,-300,1.0],[47,0,-420,.84]],
 crew:{gb:[[-3,'key',0,0]],mx:[[-3,['x',-1720,DY-76],'wave',0,1,{in:1}],[8.6,['x',-1720,DY-76],0,1,1,{in:1}],[12,['x',-1010,DY],0,1,1,{front:1}],[17.2,['x',-1010,DY],'maraca',3,1,{front:1}],[19,mx7,'maraca',3,-1,{dt:.05,front:1}],[24.8,mx7,0,2,-1,{dt:.05,front:1}],[25.4,mx7,0,3,1,{dt:.05,front:1}],[29,['pend',-440],0,3,1,{v:300}],[31,['conf',-100],'cheer',3,-1]],
  co:[[-3,['x',-1610,DY-76],'case',0,-1,{in:1}],[11.6,['x',-660,DY],'case',1,-1,{front:1}],[20.6,['pend',-420],'case',3,1],[27.6,['conf',-20],'case',3,-1]],tr:[[-3,['x',-1500,DY-76],0,0,-1,{in:1}],[10.4,['x',-540,DY],0,0,1,{front:1}],[14.6,['x',-540,DY],'hammer',0,1,{front:1}],[20.2,['pend',-360],'lookup',3,1],[26.4,['kit',110],'tray',3,-1]]},
 hide:(n,t)=>['mx','co','tr'].includes(n)&&t>2&&t<36.6,
 fight:[[39.4,'bonk','conf',1,0,{k:2}],[41.6,'horn','conf',-1,0,{k:1}]],crowd:[{n:4,from:-9,x:[380,640],act:'bang',until:1e4},{n:4,from:-9,x:[-640,-380],act:'bang',until:1e4}],zeds:()=>[0,1,2,3,4,5,6].map(conga),
 lines:[[4.6,'mx','Last train of the year.',1.8],[6.6,'co','Then why is nobody driving?',2],[9,'mx','Ah. They missed it too.',1.8],[12.6,'tr','This wall is TICKING.',2],[15.4,'co','Hurry up, please!',1.6],[17.4,'mx','Everybody knows the conga.',2],[20.6,'tr','A palace! Under the street!',2.1],[25.2,'mx','Thank you for travelling!',2],[30.2,'co','Did that clock just snore?',2.1],[36.8,'tr','Good evening. Is it dinner?',2.1],[42.4,'gb','They came from the FLOOR?',2]],
 warn:[[10.2,'MIND THE GAP!'],[26.4,'DOORS CLOSING!',1,330]],shake:[[26.6,5]],
 deep:under7,inside(t){},
 front(t){const k=E(2.7,3.6,t)*(1-E(36.4,37.6,t));if(k<=0)return;const x=c7(t);const inC=w=>w.x<x+335&&w.x>x-335&&w.y>DY-130;for(const n of ['mx','co','tr']){const w=where(n);if(w&&inC(w))crewBall(n,w)}
  for(const z of S.Z)if(z.way==='at'){const p=zst(z,t);if(t>=z.t0&&p.x<x+350&&p.x>x-350&&p.x<-1320)drawZ(z,1)}push();alpha(k);metroCar(x,1);pop();
  for(const n of ['mx','co','tr']){const w=where(n);if(w&&!inC(w)&&w.y>20)crewBall(n,w)}for(const z of S.Z)if(z.way==='at'){const p=zst(z,t);if(t>=z.t0&&!(p.x<x+350&&p.x<-1320))drawZ(z,1)}},
 sfx:[[3,'n_heart'],[4.4,'creak'],[7,'eerie'],[10.4,'thud'],[12,'bell'],[14.8,'hammer'],[15.8,'hammer'],[16.8,'hammer'],[17.4,'shaker'],[18.4,'shaker'],[19.4,'shaker'],[20.4,'shaker'],[20,'n_door'],[21.4,'shaker'],[22.4,'shaker'],[23.4,'shaker'],[26.4,'n_bell'],[26.7,'engine'],[28.2,'engine'],[28.7,'thud'],[31,'eerie']]})
// ---------- 8 · 11:52 · TANGLE ----------
const T8={x:t=>keyed([[0,-2700],[3,-2300],[7,-1830],[9.4,-1830],[14.4,-880],[60,-880]],t,1),un:t=>E(28.4,42,t)*.999,y:t=>-235+190*E(28.4,42,t),s:1}
const cord8=t=>{const x=T8.x(t),u=T8.un(t);return[x+230*(1-.8*u)*.7,-20]}
LV.push({num:'8',title:'TANGLE',L:8,dur:50,min0:-8,news:['de'],join:{de:15.4},has:4,boss:{name:'TANGLE',hp:[[5,1],[28.4,1],[42,0]]},
 key:t=>sumK([[0,.8],[17,.8],[20,.1],[27.6,.1],[28.4,3],[34,7],[42,7],[43,.8],[53,.8]],t),glow:t=>1-.82*E(17.2,20,t)*(1-E(29.6,33,t)),flg:t=>E(33,42.6,t),
 cam:[[0,0,-420,.86],[2.9,-1520,-300,1.35],[5.6,-1640,-260,1.05],[9,-1500,-220,1.0],[13.4,-560,-230,1.0],[16.6,-520,-230,1.15],[20.4,-560,-260,1.0],[22,-300,-160,1.5],[24,-420,-130,1.45],[27.4,-300,-160,1.35],[29.4,-420,-300,.92],[36,-300,-380,.8],[42.6,-60,-430,.72],[44.8,-740,-90,1.6],[46.4,-740,-90,1.6],[47.6,0,-420,.8],[53,0,-430,.74]],
 crew:{gb:[[-3,'key',0,0],[27.6,'key',0,2]],de:[[-3,['x',-1500,-352],'hammer',0,-1],[6.6,['x',-1500,-352],0,1,-1],[8.4,['x',-1470,0],0,1,1,{dt:.7}],[9.1,['street',-200,0],0,1,1,{v:290}],[15,['conf',-200],0,1,-1],[20.8,['conf',-250],'point',0,-1],[27.4,['^works',-60],'push',2,1],[42.8,['^works',-60],'cheer',3,1]],
  co:[[-3,['conf',-40],'case',0,1],[23.4,['street',-640,0],0,1,-1,{v:300}],[25.1,['street',-360,0],'tug',2,-1,{v:260}],[29.4,['conf',-240],'tug',2,-1],[43,['conf',-40],'cheer',3,1]],tr:[[-3,['kit',110],'tray',0,-1],[24.4,['street',-300,0],0,0,-1,{v:300}],[26,['street',-310,0],'tug',2,-1],[29.6,['conf',-150],'tug',2,-1],[43.6,['kit',110],'tray',3,-1]]},
 fight:[[12.6,'bonk','conf',1,0,{k:1}],[33.4,'swat','conf',1,0,{fly:6}],[37,'bonk','kit',1,0,{k:0,lead0:14}]],
 crowd:[{n:5,from:-9,x:[380,700],act:'bang',until:1e4},{n:5,from:3,x0:-3100,x:[-1700,-1400],act:'dance',until:1e4,row:0}],
 lines:[[3.2,'de','WHO took all the lamps?',2],[5.6,'de','Ah. THAT took them.',1.9],[10,'de','Not orderly! NOT ORDERLY!',2.1],[15.8,'us','It eats electricity!',1.8],[19,'in','Our gears are going slow!',1.9],[21.4,'de','Every tangle has an END.',2.1],[25.4,'co','GOT IT!',1.4],[27.8,'gb','Wind it! WIND IT!',1.8],[43.2,'de','Coiled. Labelled. Finished.',2.2],[45.3,'ph','It is so small now.',1.8],[47.4,'de','Twenty-five flags. Correct.',2.1]],
 warn:[[7,'IT STEALS LIGHT!'],[17.4,'IT PLUGGED IN!'],[34,'IT IS UNRAVELLING!',1,330]],show:[[42.8,'25 FLAGS','THE CITY CAN SEE US']],shake:[[4,5],[14.4,9],[17.2,8],[28.6,8]],
 back2(t){flagPole(1);const x=T8.x(t),y=T8.y(t),u=T8.un(t),r=230*(1-.8*u);if(t<17)return;const pl=[-FW.conf+4,-96],k=E(16.4,17.2,t)*(1-E(28.6,29.2,t));if(k>0){const q=[];for(let i=0;i<=16;i++){const v=i/16;if(v>k)break;q.push(mix(x+r*.8,pl[0]-40,v),mix(y+40,pl[1],v)+70*sin(v*PI)+8*sin(t*8+v*9))}if(q.length>3){pathL(q,K,20);pathL(q,TG[0],12);for(let i=1;i<q.length/2;i+=2){const g=((t*2-i/16)%1+1)%1;dot(q[i*2],q[i*2+1]+8,9,CC[i%6],K,3);if(t>17.4)lite(q[i*2],q[i*2+1]+8,60*(1-g)+10,GL,.7)}const e=q.length;push(q[e-2],q[e-1]);box(-6,-24,44,48,'#2a3170',K,5,10);pop()}}},
 mid(t){const x=T8.x(t),y=T8.y(t),u=T8.un(t);if(u<.99)tangle(x,y,1,{un:u,roll:t<14.4?(x+2700)/230:sumK([[28,0],[30,3],[36,9],[42,11]],t),arms:t<16.4?1:t<28.6?.9:.5,reach:t>16.2&&t<29?[null,0,null,null]:undefined,look:[t>16?.6:.4,.1],jaw:.4+.4*sin(t*4)});
  // the loose end
  const c0=cord8(t);if(t>20&&t<28){const w=S.spot('co'),h=t>25&&w?[w.x-20,w.y-26]:null;if(!h){const q=[c0[0],c0[1],c0[0]+60,2,c0[0]+120,14,c0[0]+170,6];curve(q,K,15,.7);curve(q,TG[0],9,.7);push(c0[0]+176,4,.2);box(0,-14,30,28,'#2a3170',K,4,6);line(30,-6,46,-6,K,7);line(30,6,46,6,K,7);pop();if(t>20.8)for(let i=0;i<8;i++){const a=i*PI/4+t*2;line(c0[0]+196+44*cos(a),4+44*sin(a),c0[0]+196+60*cos(a),4+60*sin(a),GL,5)}}else{const q=[c0[0],c0[1],mix(c0[0],h[0],.5),14,h[0],h[1]];curve(q,K,15,.6);curve(q,TG[0],9,.6)}}
  if(t>=28&&u<.99){const q=[c0[0],c0[1]-20,mix(c0[0],-FW.conf,.5),-150+20*sin(t*20),-FW.conf,-110];curve(q,K,14,.6);curve(q,TG[0],8,.6);for(let i=0;i<6;i++){const v=(i/6+t*1.4)%1;dot(mix(c0[0],-FW.conf,v),mix(c0[1]-20,-110,v)-46*sin(v*PI),8,CC[i],K,2.6);lite(mix(c0[0],-FW.conf,v),mix(c0[1]-20,-110,v)-46*sin(v*PI),40,CC[i],.6)}}
  if(u>=.99){const b=t-42,X=-880+150*(1-exp(-1.4*b)),Y=-34-60*abs(sin(b*4))*exp(-1.6*b);tangle(X,Y,.62,{un:.86,arms:0,roll:b*2*exp(-b*.8),look:[.5*sin(t*1.3),0],jaw:.1,t:t*.5})}},
 lamps:t=>[[0,-300,900,.9*GLOWT+.12],[T8.x(t),T8.y(t),620,.95]],dark:t=>.55*(1-GLOWT),
 sfx:[[3,'hammer'],[4,'thud'],[5.4,'zap'],[7,'eerie'],[8.4,'zip'],[10,'thud'],[12,'thud'],[14.4,'thud'],[17.2,'zap'],[18.2,'poweroff'],[19.4,'zap'],[23,'zap'],[25.2,'n_pop2'],[28.4,'winch'],[29,'zip'],[30.6,'poweron'],[31,'winch'],[33,'engine'],[36,'engine'],[39,'zip'],[42,'n_pop2'],[42.8,'win']]})
// ---------- 9 · 11:53 · RAINBOW ----------
const R9=()=>[[FW.conf-26,-FH.conf-10],[CX-296,CTOP-26],150],rb9=t=>E(18.4,21.4,t)*(1-E(30.4,30.7,t)),sl9=(t,t0)=>{const [a,b,h]=R9(),u=1-sat((t-t0)/2.3)**1.35,p=rainAt(a,b,h,u);return[p[0],p[1]-40]}
const lant9=(i,t)=>{const q=t-3.6-i*.7;return q<0?null:[CX-190+i*46+30*sin(q*.8+i),CTOP-90-78*q]}
const ring9=(i,tc)=>({k:i%2,way:'at',row:1,t0:28,tk:tc+4.6,how:'fling',vx:i%2?-560:620,vy:-260,spin:i%2?-7:7,sd:i*21+4,at:t=>{const a0=i%2?PI:0;if(t<tc){const u=(tc-t)/6,s=i%2?-1:1,p=ringAt(a0);return{x:p[0]+s*900*u,y:p[1]+60-420*u*(1-u*.3)+10*sin(t*2+i),pose:'fall',a:.1*sin(t*2),d:-s,bl:4,ph:t*.8}}const q=t-tc,p=ringAt(a0+q*3.1);return{x:p[0],y:p[1]+56,pose:'fall',a:.5*sin(q*6),d:cos(a0+q*3.1)>0?-1:1,ph:t*2,dz:1}}})
LV.push({num:'9',title:'RAINBOW EXPRESS',L:9,dur:45,min0:-7,news:['au','vn','th'],join:{au:24.6,vn:26.4,th:28.2},has:4,key:t=>t*.8,ring:t=>E(35,36,t),
 cam:[[0,0,-430,.84],[2.9,1040,-640,1.45],[6.6,1030,-700,1.3],[8.8,420,-560,.86],[12.4,80,-330,1.25],[16.6,60,-300,1.3],[18.6,560,-440,.92],[22.4,660,-460,1.05],[28.6,560,-440,1.05],[31,620,-300,1.05],[33.2,560,-200,1.05],[35,0,-900,1.1],[38,0,-880,.92],[43.6,0,-700,.78],[47,0,-520,.78]],
 crew:{gb:[[-3,'key',0,0]],us:[[-3,['^conf',300],'lookup',0,1],[14.6,['^conf',250],'clap',0,1],[22,['^conf',246],'cheer',3,1],[34,['works',60],'clap',3,1]],de:[[-3,['works',96],'hammer',0,1],[10.4,['^conf',206],0,0,1],[17.6,['^conf',206],'lampx',0,1],[29.4,['^conf',206],'lampx',2,1],[33,['works',96],'hammer',0,1]],it:[[-3,'stove',0,0]],
  au:[[-3,['x',CX-250,CTOP-14],'lookup',0,-1],[9,['x',CX-250,CTOP-14],0,1,1],[21,['x',CX-262,CTOP-14],0,3,-1],[22.3,t=>sl9(t,22.3),'cheer',3,-1,{dt:.05}],[24.6,['^conf',300],'cheer',3,1,{dt:.3}],[27,['^conf',150],'cheer',3,1],[33.6,['^conf',310],'lookup',0,1]],
  vn:[[-3,['x',CX-196,CTOP-14],'wave',0,-1],[9,['x',CX-206,CTOP-14],0,1,1],[22.6,['x',CX-262,CTOP-14],0,3,-1],[24.1,t=>sl9(t,24.1),'cheer',3,-1,{dt:.05}],[26.4,['^conf',300],'cheer',3,1,{dt:.3}],[28,['conf',100],'cheer',3,1],[31,['^works',-60],'star',3,1]],
  th:[[-3,['x',CX-140,CTOP-14],'hold',0,-1],[6.4,['x',CX-150,CTOP-14],0,1,1],[24.4,['x',CX-262,CTOP-14],0,3,-1],[25.9,t=>sl9(t,25.9),'cheer',3,-1,{dt:.05}],[28.2,['^conf',300],'cheer',3,1,{dt:.3}],[30,['conf',160],'cheer',3,1]]},
 zeds:()=>[...[0,1,2,3,4].map(i=>({k:[0,1,3,2,0][i],way:'at',row:1,t0:4+i*.9,sd:i*13,tk:i<3?30.75+.06*i:1e4,how:'fling',vx:-40+50*i,vy:-60,spin:1.5,at:t=>{const X=mix(CX+236,CX+20+i*50,sat((t-4.6-i*.9)/(7-i*.7))),go=27.3+i*.7,al=(t-4-i*.9)*2;if(i>2||t<go)return{al,x:t>28&&i>2?X-80*sat((t-28)/2):X-(i<3?(X-CX+286)*E(25.2+i*.6,go,t):0),y:CTOP-14,pose:t<4.6+i*.9+(7-i*.7)||i<3&&t>25.2+i*.6&&t<go?'run':'stand',a:0,d:-1,ph:t*(t<12||t>25?2:.7)};const [a,b,h]=R9(),u=mix(1,[.36,.55,.74][i],sat((t-go)/2.2)),p=rainAt(a,b,h,u);if(t>30.45)return{x:p[0],y:p[1]-30,pose:'stand',a:0,d:t<30.6?-1:1,ph:0};return{x:p[0],y:p[1]+12-44*sat((t-go)*4),pose:'fall',a:-.5*sat((t-go)*4),d:-1,ph:t}}})),ring9(0,37.6),ring9(1,38.4),ring9(2,40)],
 fight:[[7.4,'bonk','conf',-1,0,{k:2}],[13.6,'horn','conf',1,['mx','ar','br'],{}],[42.2,'swat','kit',1,0,{fly:5}]],
 crowd:[{n:5,from:-9,x:[-700,-380],act:'bang',until:1e4},{n:4,from:-9,x:[420,700],act:'bang',until:1e4}],
 lines:[[3.1,'th','Up you go, little lights.',2],[5.4,'vn','Somebody will see them.',1.8],[8,'au','Somebody did.',1.7],[10.4,'us','Lanterns! On the cinema!',1.9],[12.6,'gb','Too far to jump.',1.7],[14.8,'it','I have steam.',1.5],[16.4,'de','I have light.',1.5],[18.8,'br','We have a RAINBOW!',2],[22.4,'au','WOOOHOOO!',1.6],[28.6,'us','They are coming too!',1.6],[30.4,'de','Lights... off.',1.4],[34.2,'vn','A star for the clock.',1.8],[41.4,'th','That is a very nice hat rack.',2.2]],
 warn:[[9.2,'NOWHERE TO RUN!']],show:[[35.2,'STAR RING','CATCHES FLYING GUESTS']],shake:[[31.7,9]],
 behind(t){if(t<33||1){for(let i=0;i<4;i++){const p=lant9(i,t);if(p&&t<16){push(p[0],p[1],.06*sin(t*2+i));blob([-22,20,-26,-14,0,-30,26,-14,22,20],vert(-30,50,'#ffb04a','#ffe9a0'),K,4,.5);dot(0,22,15,'#ff8a3a',K,3,4);pop();lite(p[0],p[1],110,'#ffb04a',.7)}}}},
 back2(t){roofGarden();for(const n of ['th','vn','au'])if(0)0;},
 fit(t){const s=E(14.8,17,t)*(1-E(32,33,t));if(s>0)for(let i=0;i<16;i++){const q=(t*.35+i/16)%1;puff(230+(170+40*sin(i*5))*q+20*sin(t+i*3),-FH.conf-90-230*q+30*sin(i*7),70+110*q,i,.42*s*sin(q*PI))}
  const k=rb9(t);if(t>17.4&&t<30.7){const g=E(17.4,18.4,t);const [a]=R9();push(238,-FH.conf-52,-.62);alpha(.55*g);poly([0,-8,420,-90,420,90,0,8],hor(0,420,'#ffffffcc','#ffffff00'));pop()}if(k>0){const [a,b,h]=R9();rainbow(a,b,h,k,12);for(let i=0;i<10;i++){const u=((i/10+t*.4)%1)*k,p=rainAt(a,b,h,u);star(p[0]+20*sin(i*4),p[1]+26*cos(i*3),7,t*3+i,1)}}if(t>30.4&&t<31.2){const [a,b,h]=R9();for(let i=0;i<30;i++){const p=rainAt(a,b,h,i/30);dot(p[0]+20*sin(i*9),p[1]+60*(t-30.4)+20*cos(i*5),7*(1-(t-30.4)/.8),['#ff5a6a','#ffe14a','#6ae07a','#4ab8ff'][i%4])}}},
 sfx:[[3.6,'fire'],[4.3,'fire'],[5,'fire'],[9.2,'eerie'],[15,'steam'],[17.4,'n_switch'],[18.4,'magic'],[20,'magic'],[22.3,'zip'],[24.1,'zip'],[25.9,'zip'],[30.4,'n_switch'],[31.7,'thud'],[35,'magic'],[37.6,'n_pop2'],[38.4,'n_pop2'],[40,'n_pop2']]})
// ---------- 10 · 11:54 · THE PENDULUM ----------
const P10=t=>{const A=keyed([[0,0],[20.4,0],[22.4,.14],[24.4,.32],[26.4,.52],[28.6,.74],[60,.74]],t,1);return A*sin((t-20.4)*2.35)}
const bobX=a=>-232*sin(a)
const hit10=(x,z)=>{for(let t=max(27,z.ta+.15);t<42;t+=1/60){const b=bobX(P10(t));if(abs(b-x*.92)<14&&sign(b-bobX(P10(t-.05)))===sign(x))return t}return 33}
LV.push({num:'10',title:'WAKE THE PENDULUM',L:10,dur:44.4,min0:-6,news:['pl','eg'],join:{pl:9.4,eg:9.6},has:4,rise:{pend:[4,4.6]},
 key:t=>sumK([[0,.8],[3.2,.8],[4,6],[8.6,6],[9.4,.6],[47,.8]],t),pend:P10,clkon:t=>1-.75*E(12,13,t)*(1-E(28.4,29.4,t)),clk:t=>-6+min(t,12.2)/44.4+max(0,t-28.6)*(32.2/15.8)/44.4,stuck:t=>t>12.2&&t<28.6,
 cam:[[0,0,-430,.84],[3,0,-330,.84],[8.8,0,-480,.72],[10.6,0,-150,1.45],[12,0,-560,.78],[14.4,0,-1000,1.35],[16.4,0,-150,1.3],[20,0,-150,1.4],[28.4,0,-150,1.3],[30,0,-170,1.0],[36,0,-190,.92],[41,-120,-300,.84],[47,0,-560,.64]],
 crew:{gb:[[-3,'key',0,0],[3,'key',0,2],[12.4,['works',60],0,1,-1],[15.4,['pend',-60],'lookup',1,1],[19.8,['pend',-110],'push',2,1],[30.4,['pend',-260],'cheer',3,1],[37,'key',0,0]],
  pl:[[-3,['pend',-150],'sleep',3,1],[9.6,['pend',-150],0,1,1],[16.4,['pend',-76],'push',2,1],[30,['pend',-240],'cheer',3,1],[38,'chain',0,0]],eg:[[-3,['pend',196],'sleep',3,-1],[9.9,['pend',196],0,0,-1],[18,['pend',76],'push',2,-1],[30,['pend',240],'cheer',3,-1],[36,'sand',0,0]],
  tr:[[-3,['kit',110],'tray',0,-1],[15.4,['pend',112],'push',2,-1],[30.2,['pend',290],'cheer',3,-1],[38,['kit',110],'tray',0,-1]],us:[[-3,['^works',-160],'lookup',0,-1],[13.8,['pend',146],'push',2,-1],[30.4,['pend',330],'cheer',3,-1],[38,['^conf',290],'lookup',0,1]],mx:[[-3,['^kit',-276],'wave',0,-1],[15.4,['pend',-146],'push',2,1],[30.6,['pend',-300],'cheer',3,1]]},
 fight:[[35.4,'bonk','pend',1,0,{k:1}],[38.4,'shove','pend',-1,0,{k:3}],[41.6,'horn','pend',1,0,{}]],
 crowd:[{n:4,from:26,gap:.9,side:-1,x0:-1200,x:[-150,-60],lane:-2,row:5,act:'stand',hit:hit10,how:'fling',vx:-520,vy:-520,spin:-7,v:210,jit:4},{n:4,from:26.4,gap:.9,side:1,x0:1200,x:[60,150],lane:-2,row:5,act:'stand',hit:hit10,how:'fling',vx:520,vy:-520,spin:7,v:210,jit:4},{n:4,from:-9,x:[-900,-640],act:'stand',until:1e4},{n:4,from:-9,x:[640,900],act:'stand',until:1e4}],
 lines:[[3,'gb','One more floor. The big one.',2],[9.8,'pl','Is it morning?',1.6],[11,'eg','Is it 1927?',1.5],[13.4,'in','The clock STOPPED!',1.8],[16.6,'pl','This thing makes it tick.',1.9],[18.4,'eg','It never moved. We sleep.',1.9],[20.4,'gb','Everybody... PUSH!',1.7],[24.4,'us','Again! AGAIN!',1.5],[27.4,'mx','It is SWINGING!',1.6],[33,'eg','Please mind the pendulum.',2],[41.8,'pl','Now I am awake.',1.8]],
 warn:[[12.4,'11:54 AND STUCK!'],[30.2,'TICK! TOCK!',1,330]],show:[[9,'THE PENDULUM HALL','ASLEEP FOR 100 YEARS']],shake:[[4,9],[8.6,12]],
 inside(){drawHorde(5)},sfx:[[4,'grind'],[6,'winch'],[8.6,'thud'],[12.2,'poweroff'],[12.6,'creak'],[21,'creak'],[22.4,'creak'],[23.8,'tick'],[25.1,'tock'],[26.5,'tick'],[27.8,'tock'],[29.1,'tick'],[30.4,'tock'],[31.8,'tick'],[33.1,'tock'],[34.4,'tick'],[35.8,'tock'],[28.6,'poweron']]})
// ---------- 11 · 11:55 · THE CRYSTAL BALL ----------
const B11=t=>t<3?1840:t<16.6?keyed([[3,1840],[5.6,1840],[14.8,672],[16.6,672]],t,1):672
const mast11=()=>mastTop(),lift11=t=>E(23,40,t)
const pos11=t=>{if(t<20.8)return[B11(t),-150];const m=mast11(),k=sat((t-20.8)/2.4),top=[660,-150];if(t<23.2)return[mix(672,660,k),-150];const u=lift11(t),y=mix(-150,m[1]-34,u),x=mix(660,0,E(.52,1,u))+ (1-u)*10*sin(t*2)*E(23,24,t);return[x,y]}
const ballHit=x=>{for(let t=5.6;t<16;t+=1/60)if(B11(t)-170<x)return t;return 1e4}
LV.push({num:'11',title:'THE BALL GOES UP',L:11,dur:46.4,min0:-5,news:['se','za'],join:{se:15.6,za:15.9},has:5,mast:t=>E(18.4,20.4,t),xb:t=>t>=40.6?1:0,
 key:t=>sumK([[0,.8],[22.6,.8],[23,5],[40,5],[41,.8],[49,.8]],t),
 cam:[[0,0,-560,.64],[2.9,1800,-180,1.2],[5.6,1760,-180,1.2],[10,1100,-180,1.1],[14.8,720,-190,1.15],[17.6,560,-240,1.05],[19.4,0,-1290,1.0],[22.4,500,-260,.95],[25,480,-420,.9],[31,420,-760,.9],[37,120,-1240,1.0],[41,0,-1330,1.15],[43.4,0,-1000,.62],[49,0,-760,.58]],
 crew:{gb:[[-3,'key',0,0],[22.4,'key',0,2]],se:[[-3,['street',1730,0],'push',1,1],[5.6,t=>[B11(t)-240,0],0,1,-1,{dt:.2}],[14.8,['street',430,0],0,1,1],[16,['street',488,0],'push',3,1],[20.8,['^conf',290],'cheer',3,1]],za:[[-3,['street',1700,0],'push',1,1],[5.6,t=>[B11(t)-310,0],0,1,-1,{dt:.2}],[14.8,['street',380,0],0,1,1],[16.1,['street',540,0],'push',3,1],[21.2,'lever',0,0]],
  tr:[[-3,['kit',110],'tray',0,-1],[10.4,['street',560,0],0,1,1],[13.4,['street',524,0],'push',2,1],[21,['street',560,0],'cheer',3,1],[24,['^pend',430],'pull',2,1],[41,['kit',110],'tray',0,-1]],us:[[-3,['^conf',290],'lookup',0,1],[8.6,['street',500,0],'push',1,1],[14.6,['street',470,0],'push',2,1],[21,['^pend',392],'pull',2,1],[41,['^conf',290],'cheer',3,1]],pl:[[-3,['pend',330],0,0,1],[9,['street',470,0],0,1,1],[13.4,['street',430,0],'push',2,1],[21,['pend',420],'pull',2,1],[41,'chain',0,0]],mx:[[-3,['^kit',-276],'wave',0,-1],[9.4,['street',400,0],0,1,1],[13.6,['street',392,0],'push',2,1],[21,['pend',360],'pull',2,1],[41,['^kit',-276],'cheer',3,-1]]},
 fight:[[28.4,'swat','kit',1,['kr','jp','ph'],{fly:6,k:0,close:1.35}],[33,'swat','works',1,['id','ph','jp','in'],{fly:6,k:1,close:1.4}],[36,'swat','bell',-1,0,{fly:6,k:0}],[43.4,'bonk','pend',-1,0,{k:2,lead0:14}]],
 crowd:[{n:9,from:-9,x:[1420,760],side:1,act:'dance',hit:ballHit,how:'fling',vx:190,vy:-1000,spin:9,out:1,mix:[0,1,2,0,3,1,0,2,1],jit:10,lane:44},{n:5,from:-9,x:[-900,-560],act:'bang',until:1e4},{n:5,from:20,gap:.6,x:[720,1000],side:1,act:'stand',until:1e4}],
 lines:[[3.1,'se','One crystal ball. As ordered.',1.9],[4.9,'za','Why is it... rolling?',1.5],[6.8,'se','RUN! RUN! RUN!',1.6],[9.6,'us','STOP IT WITH YOUR FACE!',1.8],[15.6,'se','Delivery complete.',1.6],[19.8,'in','And the pole goes UP!',1.7],[22.8,'gb','Slowly. It is glass.',1.8],[26,'us','Heave! And... HEAVE!',1.8],[31,'jp','Do not pop near it!',1.7],[41.6,'th','I can see my house.',1.9],[43.8,'gb','Every New Year needs a ball.',2.1]],
 warn:[[5.7,'IT IS LOOSE!'],[10.4,'STRIKE!',1,330],[24.6,'GUESTS FROM ABOVE!']],show:[[41.2,'THE CRYSTAL BALL','THE WHOLE CITY LOOKS UP']],shake:[[14.8,16],[20.4,6],[8,5],[10,5],[12,5]],
 mid(t){if(t<40.6){const [x,y]=pos11(t);if(t>21.4){const m=mast11();line(m[0],m[1]-6,x,y,K,10);line(m[0],m[1]-6,x,y,GL,4.4);line(m[0]+8,m[1]-6,470,-FH.pend-30,K,9);line(m[0]+8,m[1]-6,470,-FH.pend-30,GL,4)}const s=mix(150,46,lift11(t));dot(x,2,s*.9*(1-lift11(t)),'#0a0c2a66',null,0,16);if(t>5.6&&t<14.9)for(let i=0;i<4;i++)puff(x+120+i*44,-20,60+16*i,i,.5*(1-i/4));crystal(x,y,s,.5+.5*sat(t/40),(B11(t)-1840)/150+t*.0)}if(t>40.5&&t<42)firework(mast11()[0],mast11()[1]-34,t-40.5,{up:.01,r:520,shape:'star',co:'#a8ecff',co2:GL,D:1.5})},
 sfx:[[3,'n_bell'],[5.6,'n_snap'],[6.4,'roll'],[7.4,'roll'],[8.4,'roll'],[9.4,'roll'],[10.4,'roll'],[11.4,'roll'],[12.4,'roll'],[13.4,'roll'],[14.8,'boom'],[18.4,'winch'],[20.4,'thud'],[23,'winch'],[26,'creak'],[29,'winch'],[32,'creak'],[35,'winch'],[38,'winch'],[40.5,'magic'],[40.8,'win']]})
// ---------- 12 · 11:56 · LAYER CAKE ----------
const K12=t=>keyed([[0,2600],[3,2100],[12,1040],[60,1040]],t,1),b12=t=>keyed([[0,0],[25,0],[29,.22],[33,.5],[37,.78],[40.4,1],[60,1]],t,1)
const SPN=['us','pl','mx','tr','it','fr','br','co','kr','de','za','se'],eat12=i=>{const s=i%2?1:-1,a=i*.7;return[1040+s*(230+(i%6)*34-0*i),i%4>1?26:0]}
const cream=[[13.4,[190,-1010]],[16.6,[-60,-1180]]]
LV.push({num:'12',title:'LAYER CAKE',L:12,dur:50.4,min0:-4,news:['ng','sa'],join:{ng:39.4,sa:39.8},has:5,boss:{name:'LAYER CAKE',hp:[[5,1],[25,1],[40.4,0]]},
 key:t=>sumK([[0,.8],[13.4,.8],[14,0],[47,0],[47.4,1],[54,.8]],t),
 cam:[[0,0,-760,.58],[2.9,1900,-320,.95],[6,1500,-340,.92],[11,820,-420,.8],[13,300,-760,.86],[15,160,-1050,1.3],[17.6,120,-1050,1.3],[20,900,-360,.9],[23,980,-300,1.05],[26,1040,-280,1.12],[34,1040,-260,1.18],[38.6,1040,-240,1.3],[42.6,1000,-170,1.55],[44.8,900,-170,1.4],[46.6,0,-900,.66],[54,0,-760,.6]],
 crew:{gb:[[-3,'key',0,0],[13.6,'key',0,1],[21,'key','spoon',3],[44,'key',0,0]],ng:[[-3,['x',1040,-430],0,3,1],[38.8,['x',1010,-150],'cheer',3,-1,{jump:120,dt:.9}],[40.6,['street',960,0],'cheer',3,-1,{jump:40,dt:.6}],[45.4,['street',560,0],'drum',3,-1]],sa:[[-3,['x',1080,-430],0,3,-1],[39,['x',1080,-150],'cheer',3,1,{jump:130,dt:.9}],[41,['street',1130,0],'cheer',3,-1,{jump:40,dt:.6}],[45.6,['street',640,0],'juice',3,-1]],
  ...Object.fromEntries(SPN.map((n,i)=>[n,[[-3,[['kit','conf','pend','bell'][i%4],(i%5-2)*80],i%3?'juice':'clap',0,i%2?1:-1],[19.6+.12*i,['street',620-i*18,0],'spoon',2,1,{v:460}],[24+.08*i,['street',...eat12(i)],'spoon',3,i%2?-1:1,{v:330}],[41.6+.1*i,['street',eat12(i)[0]*.92+40,eat12(i)[1]],i%3?'cheer':'hug',3,i%2?-1:1],[46+.1*i,[['kit','conf','pend','bell'][i%4],(i%5-2)*80],'juice',3,1,{v:460}]]]))},
 hide:(n,t)=>(n==='ng'||n==='sa')&&t<38.8,
 fight:[[9.6,'bonk','pend',-1,['au','vn','th'],{k:1}],[30.6,'horn','pend',-1,0,{}]],
 crowd:[{n:6,from:2,x0:3000,x:[1620,2000],act:'dance',until:1e4},{n:5,from:-9,x:[-900,-560],act:'bang',until:1e4}],
 lines:[[3.4,'it','Who baked THAT?',1.7],[5.4,'fr','Nobody. It baked itself.',1.9],[9,'us','It is coming to the party!',1.9],[14.2,'gb','My key! It is STICKY!',1.8],[17.4,'in','Frosting in the gears!',1.8],[19.6,'it','Friends. It is only CAKE.',2.1],[22,'it','SPOONS!',1.6],[27.6,'fr','A little dry.',1.6],[31.4,'pl','This is my kind of fight.',1.8],[35,'de','Save me a corner piece!',1.7],[40.2,'ng','SURPRISE!',1.6],[42.6,'sa','We waited inside for hours.',2],[45,'us','Best. Cake. Ever.',1.8]],
 warn:[[7,'DESSERT IS SERVED!'],[13.2,'SPLAT!',0,330],[24.6,'EVERYBODY EAT!',1,330]],show:[[46.8,'ONE CANDLE LEFT','WE KEEP IT FOR LATER']],shake:[[4,7],[6,7],[8,7],[10,7],[12,9],[13.4,12],[16.6,12]],
 mid(t){const x=K12(t),B=b12(t),w=t<12?t*3:t<25.6?36+(t-12)*1.2:52.3+(t-25.6)*.6;if(B<1){const arm=t>12.4&&t<17?[null,[-330-60*sin((t-12.6)*3),-420-120*abs(sin((t-12.6)*1.96))]]:null;cakeBoss(x,0,1.05,{bite:B*.96,jaw:.35+.35*sin(t*3)*(B<.6?1:.3),w,arm:arm&&[arm[1],null]})}
  for(const [t0,p] of cream){const u=(t-t0+1)/1;if(u>0&&u<1){const X=mix(x-380,p[0],u),Y=mix(-520,p[1],u)-260*sin(u*PI);for(let i=0;i<5;i++)dot(X+26*i*(p[0]<x?1:-1)*.6,Y+10*i*.4,34-5*i,'#fff0dc',i?null:K,5)}if(t>=t0&&t<24){const f=1-E(22.6,24,t),q=E(0,.15,t-t0);push(p[0],p[1],0,q*f);blob([-60,-10,-30,-44,10,-30,40,-50,66,-6,40,40,10,30,-10,64,-36,34,-66,30],'#fff0dc',K,6,.6);dot(-14,-8,12,'#ffffff');pop();bam(t-t0,p[0],p[1],1.4)}}
  if(t>25&&t<40.6)for(let i=0;i<14;i++){const q=(t*1.6+i*.37)%1,s=i%2?1:-1,X=x+s*(210+90*rand(i))+s*120*q,Y=-60-220*rand(i+4)-120*q+300*q*q;if(q<.85)box(X,Y,12,10,['#ffc4de','#e8a06a','#fff0dc'][i%3],K,2,3)}
  if(t>=38.6&&t<40.4)burst;if(B>=1||t>40.2){const q=t-40.3;if(t<46){blob([x-150,2,x-120,-14,x-20,-8,x+60,-18,x+150,2],'#ffc4de',K,4,.5)}const cy=q<.8?mix(-420,-14,sat(q/.8)**2):-14,h=S.spot('ng'),hold=t>43.4&&h;const hk=h?E(43,43.6,t):0;push(h?mix(x+70,h.x+30,hk):x+70,h?mix(cy,h.y-34,hk)-60*sin(hk*PI):cy);box(-9,-70,18,70,PK,K,4,3);line(-9,-50,9,-58,'#fff',4);blob([-11,-72,-13,-88,0,-110-9*abs(sin(t*9)),13,-88,11,-72],'#ffb03a',K,4,.6);lite(0,-92,120,'#ffb03a',.7);pop()}},
 sfx:[[3,'thud'],[4,'thud'],[6,'thud'],[8,'thud'],[10,'thud'],[12,'thud'],[12.6,'whoosh'],[13.4,'n_snow'],[15.8,'whoosh'],[16.6,'n_snow'],[22,'horn'],[25,'munch'],[26,'munch'],[27,'munch'],[28,'munch'],[29,'munch'],[30,'munch'],[31,'munch'],[32,'munch'],[33,'munch'],[34,'munch'],[35,'munch'],[36,'munch'],[37,'munch'],[38,'munch'],[39,'n_pop2'],[39.4,'win']]})
// ---------- 13 · 11:57 · ONE IS MISSING ----------
const C13=-2050,s13=t=>t<22.2?[C13,-96]:t<22.8?[mix(C13,C13+112,(t-22.2)/.6),mix(-96,-40,(t-22.2)/.6)-70*sin((t-22.2)/.6*PI)]:t<32.6?[mix(C13+112,-760,E(22.8,24,t)*.0+max(0,t-23)/9.6),-40]:[-760,0],k13=t=>t<14.6?-620:t<22.2?max(C13+112,-620-330*(t-15.2>0?t-15.2:0)):s13(t<22.8?22.8:t)[0]
LV.push({num:'13',title:'ONE IS MISSING',L:13,dur:45.4,min0:-3,news:['ca'],join:{ca:34.4},has:5,rise:{gate:[9.6,3.4]},door:t=>E(14.6,15.8,t)*(1-E(34.2,35,t)),dj:t=>E(15,16,t),dome:t=>E(37,39.4,t),
 key:t=>sumK([[0,.8],[9,.8],[9.6,6],[13,6],[14,.8],[49,.8]],t),
 cam:[[0,0,-760,.6],[2.9,0,-1100,1.3],[5.4,C13,-170,1.5],[8.6,C13,-170,1.6],[10,0,-420,.72],[13.4,0,-420,.7],[15,0,-120,1.15],[18.6,-900,-150,.95],[21,C13+60,-150,1.5],[22.6,C13+80,-150,1.45],[26,-1600,-150,1.25],[31,-1000,-160,1.15],[34.4,-420,-160,1.2],[37,0,-640,.62],[42,0,-800,.56],[49,0,-800,.54]],
 crew:{gb:[[-3,'key',0,0]],ng:[[-3,['pend',-170],'clap',0,-1],[13.4,'dj',0,3]],co:[[-3,['conf',-40],'case',0,1],[6.4,['street',-524,0],'case',1,-1,{v:300}],[14.4,t=>[k13(t)+96,0],'push',2,-1,{dt:.3}],[22.6,t=>[k13(t)+96,0],'tug',2,1,{dt:.1}],[32.6,['street',-560,0],'cheer',3,-1]],tr:[[-3,['street',-760,0],'lookup',0,-1],[15,['street',C13+20,30],0,2,-1,{v:330}],[21.6,t=>[k13(t)-84,0],'push',2,1,{dt:.4}],[32.6,['street',-640,0],'cheer',3,1]],
  ca:[[-3,t=>s13(t),'hold',0,1],[32.6,['street',-700,0],'cheer',3,1,{jump:70,dt:.6}],[35.4,['gate',120],'juice',3,-1]]},
 look:(n,t)=>n==='ca'&&t<31.4?{gear:'@ca'}:undefined,
 fight:[[27.6,'bop','street',-1,'us',{x:-880,far:1500}],[40.4,'bonk','gate',1,0,{k:1,lead0:14}]],
 crowd:[{n:8,from:-9,x:[C13-330,C13+330],act:'stand',until:16.4,spr:1.6,how:'go',out:1,mix:[0,1,2,3,0,1,2,0]},{n:7,from:15.6,gap:.4,x0:1500,side:1,x:[150,560],lane:-3,row:5,act:'dance',until:1e4,v:260},{n:6,from:14.4,gap:.35,x0:-2100,side:-1,x:[-560,-150],lane:-3,row:5,act:'dance',until:1e4,v:350},{n:8,from:33,gap:.3,x:[-1500,-1000],act:'bang',until:1e4,far:900,v:240}],
 zeds:()=>[-1,1,-1,1].map((s,i)=>({k:i%2,way:'at',row:1,t0:34,tk:41+.8*i,how:'slide',s,sx:1030,R:1.4,sd:i*31,at:t=>{const T0=41+.8*i,u=sat(1-(T0-t)/5),R=wide()+230,Q=towerH()+110,b=[.74,.6,.86,.5][i],X=s*R*Math.sqrt(1-b*b),Y=6-Q*b;return{x:X+s*760*(1-u),y:Y-300*(1-u)+20,pose:u>.99?'daze':'fall',a:.1*sin(t*3),d:-s,bl:t<T0-.02?4:0,ph:t}}})),
 lines:[[3.2,'gb','Twenty-four. Count again!',1.9],[5.8,'ca','I am a statue.',1.6],[7.6,'ca','Statues do not sneeze.',1.8],[11,'us','He is out THERE?',1.7],[14.2,'ng','Doors open. Music ON.',1.8],[18.4,'ng','Dance floor is that way!',1.8],[21.4,'tr','Excuse me. Moving art.',1.8],[25,'ca','Ah... aah...',1.6],[27.6,'ca','ACHOO!',1.3],[33.4,'co','Statue delivered!',1.7],[36.2,'gb','Twenty-five. All of us.',2.1],[42.4,'us','Two minutes. EASY.',2]],
 warn:[[8.4,'CANADA IS OUTSIDE!'],[28.2,'IT SNEEZED!']],show:[[38.4,'DOME OF LIGHT','NOTHING GETS IN']],shake:[[9.6,10],[13,12],[27.7,7]],
 inside(){drawHorde(5)},
 mid(t){const [x,y]=s13(t);if(t<32.6){{const x=C13;poly([x-64,0,x-54,-22,x-54,-86,x+54,-86,x+54,-22,x+64,0],'#cfd9ee',K,5);box(x-66,-98,132,16,SV,K,4.4,4);box(x-44,-66,88,28,GD,K,3.4,3);label('ART',x,-51,24,'#7a1440',null,0,'center',F1)}{const x=k13(t);box(x-66,-34,132,14,WDN,K,4.4,4);for(const u of [-44,44])dot(x+u,-12,13,'#2a2f5c',K,4);line(x+64,-28,x+100,-40,K,6)}
   const p=where('ca');if(p&&t<31.4){push();alpha(.62*(1-E(27.6,31.4,t)));dot(p.x,p.y-27,28,'#dfe6f6');pop()}}
  if(t>27.6&&t<28.4)for(let i=0;i<9;i++)puff(x+60+190*(t-27.6)*(1+rand(i)),-70+60*(rand(i+4)-.5),34,i,.7*(1-(t-27.6)/.8))},
 sfx:[[3,'n_heart'],[8.4,'eerie'],[9.6,'grind'],[11,'winch'],[13,'thud'],[14.6,'n_door'],[15.4,'beat'],[16.4,'beat'],[17.4,'beat'],[18.4,'beat'],[19.4,'beat'],[20.4,'beat'],[22.2,'roll'],[24.2,'roll'],[26.2,'roll'],[27.6,'n_pop2'],[28.2,'alarmx'],[29.2,'roll'],[31.2,'roll'],[34.4,'win'],[37,'magic'],[41,'n_thump'],[42,'n_thump']]})
// ---------- 14 · 11:58 · time runs back ----------
const L14c=t=>keyed([[0,-2],[9,-1.8],[9.6,-1.8]],t,1)+(t<9.6?0:t<35?-6.2*((t-9.6)/25.4)**1.15:0)+(t<35?0:keyed([[35,-6.2],[37.6,-6.2],[42.4,.76],[60,.76]],t,1))
const un14=(i,s,x0,k)=>{const ts=11.4+i*1.5,ta=1.15;return{k:i%4,way:'at',row:1,t0:-9,s,sd:i*19+2,tk:31.1+.1*i,how:'fling',vx:s*330,vy:-260,at:t=>{const P=at('kit',s*(FW.kit+12),-FH.kit+GOAL[i%4][0]),q=t-ts;if(q<0)return{x:x0,y:ZL,pose:'sit',a:0,d:-s,dz:1,ph:t*1.3};const r=ta-q;if(r>0){const u=1-r/ta;return{x:mix(x0,P[0],u),y:mix(ZL,P[1],u)-240*sin(u*PI)*(1-u*.4),pose:'fall',a:s*2*(1-u),d:-s,ph:-t*2}}return{x:P[0],y:P[1],pose:'grab',a:.05*sin(t*5),d:-s,ph:t}}}}
const HOME3={gb:['key'],us:[['^works',-160],'lookup'],in:[['works',-64],'wrench'],jp:['log'],kr:['drum'],ph:[['bell',-10],'clap'],id:[['^bell',228],'trump'],it:['stove'],fr:['bowl'],tr:[['kit',110],'tray'],vn:['cocoa'],mx:[['^kit',-272],'wave'],de:[['works',96],'hammer'],au:[['^bell',-222],'lookup'],th:[['bell',-190],'lantern']}
LV.push({num:'14',title:'TICK... TOCK?',L:14,dur:48,min0:-2,news:[],home:HOME3,clk:L14c,back:t=>E(9.4,10.4,t)*(1-E(37.6,38.4,t)),pr:t=>({works:1,bell:1,kit:1,conf:1-E(28,31,t),pend:1-E(20,24.6,t),gate:1-E(14,17.4,t)}),
 key:t=>sumK([[0,.8],[9,.8],[9.8,-3],[35.6,-6],[37.4,0],[38.4,6],[42.2,6],[42.6,0],[60,0]],t),ga:t=>sumK([[0,.6],[9,.6],[9.8,-2],[37,-2],[38.4,2],[42.2,2],[42.6,0],[60,0]],t),flg:t=>1-E(18,21,t),ring:t=>1-E(24,26,t),dome:t=>1-.02*(1-abs(cos(t*30)))*E(9.6,9.8,t)-.98*E(10.5,10.8,t),dj:t=>1-E(12.4,13,t),glow:t=>1-.45*E(12,31,t)+(t>12&&t<34?.12*sin(t*23)*rand(floor(t*8)):0),mast:t=>1-E(32,34,t),jit:t=>t>42.4?.016*sin(t*40)*exp(-.4*((t-42.4)%2.6)*3):0,stuck:t=>t>42.4,
 pend:t=>.62*sin(t<9.4?t*1.9:9.4*1.9-(t-9.4)*1.9),
 cam:[[0,0,-780,.55],[2.8,0,-780,.57],[7.2,0,-1520,1.35],[10.6,0,-1520,1.4],[12.4,0,-300,.8],[17.4,0,-340,.85],[21,0,-420,.8],[27,0,-420,.8],[31.4,0,-460,.86],[34.4,60,-640,1.35],[37.4,60,-600,1.4],[40,60,-660,1.25],[42.6,-20,-760,1.6],[45,-60,-800,1.7],[48,-60,-800,1.8]],
 crew:{gb:[[-3,'key',0,0],[9.8,'key',0,1],[33.4,'key',0,2]],us:[[-3,['^works',-160],'cheer',3,-1],[9.6,['^works',-160],'lookup',1,-1],[33.6,['^works',-60],'push',2,1]],in:[[-3,['works',-64],'wrench',0,1],[33,['works',-26],'push',2,1]],de:[[-3,['works',96],'hammer',0,1],[33,['works',72],'pull',2,1]],
  ng:[[-3,'dj',0,3],[12.6,['kit',56],0,1,1,{v:520}],[30,['kit',56],'clap',0,1]],sa:[[-3,['gate',-240],'cheer',3,1],[12.4,['works',30],0,1,1,{v:520}],[33,['works',30],'push',2,1]],ca:[[-3,['gate',120],'cheer',3,-1],[12.2,['bell',110],0,1,-1,{v:560}],[30,['bell',110],'lookup',1,-1]],se:[[-3,['gate',240],'cheer',3,1],[12.5,['kit',-80],0,1,1,{v:560}],[29,['kit',-80],'lookup',1,1]],
  pl:[[-3,'chain',0,0],[18.4,['bell',60],0,1,-1,{v:460}],[30,['bell',60],'lookup',1,-1]],eg:[[-3,'sand',0,0],[18.2,['bell',-60],0,1,1,{v:460}],[30,['bell',-60],'lookup',1,1]],
  ar:[[-3,'crank',0,0],[26,['kit',-40],0,1,1,{v:400}]],br:[[-3,['conf',60],'paper',3,1],[26.2,['kit',150],0,1,-1,{v:400}]],co:[[-3,['conf',-40],'case',0,1],[25.8,['^kit',250],'case',1,1,{v:400}]],za:[[-3,'lever',0,0],[26,['^kit',214],'lookup',1,1,{v:400}]]},
 crowd:[{n:6,from:-9,x:[150,540],lane:-3,row:5,act:'dance',until:12.8,how:'go',out:1},{n:6,from:-9,x:[-540,-150],lane:-3,row:5,act:'dance',until:12.8,how:'go',out:-1},{n:6,from:20,gap:.5,x:[420,760],act:'stand',until:1e4},{n:6,from:20,gap:.5,x:[-760,-420],act:'stand',until:1e4}],
 zeds:()=>[un14(0,1,760),un14(1,-1,-790),un14(2,1,900),un14(3,-1,-930)].map((z,i)=>({...z,tk:31.1+.1*i})).slice(0,2),
 lines:[[3,'us','Two minutes. We WON!',1.8],[5.2,'ca','Is the clock... shaking?',1.9],[9.8,'gb','No. No no no. BACKWARDS!',2.1],[12.4,'us','My confetti is falling UP!',2],[15,'ng','Out! The dance floor sinks!',1.9],[18.2,'pl','Not the pendulum!',1.8],[22,'eg','We just woke up!',1.7],[26.4,'ar','UP! EVERYBODY UP!',1.8],[32.2,'in','Three floors. Gone.',1.9],[34.6,'gb','All together. Turn it BACK!',2],[38.6,'us','It is working! Eleven fifty-nine!',2.2],[43.2,'gb','Something is HOLDING it.',2.2]],
 warn:[[9.6,'TIME IS GOING BACK!'],[14.2,'FLOOR LOST!'],[20.2,'FLOOR LOST!'],[28.2,'FLOOR LOST!'],[42.5,'STUCK!',0,330]],shake:[[9.6,10],[17.4,12],[24.6,14],[31,16],[42.4,12]],
 inside(){drawHorde(5)},fit(t){const y=at('clock',0,DIALY)[1];if(t>9.6&&t<37.6)for(let i=0;i<3;i++){const q=((t*.6+i/3)%1);push();alpha(.5*(1-q));dot(0,y,DR+20+(1-q)*420,null,'#ff8ae0',10*(1-q)+2);pop()}
  if(t>44.6){const k=E(44.6,45.8,t),e=CLK/60*TAU,hx=DR*.8*sin(e),hy=y-DR*.8*cos(e);oldArm(-640-1100*(1-k),y+330,mix(-1700,hx,k),mix(y+100,hy,k),-1,{grip:E(45.6,46.2,t)})}},
 sfx:[[3,'win'],[7.4,'tick'],[8.4,'tock'],[9.4,'grind'],[9.8,'rewind'],[11.6,'rewind'],[13,'poweroff'],[14,'grind'],[17.4,'thud'],[18.4,'rewind'],[20,'grind'],[24.6,'thud'],[26,'rewind'],[28,'grind'],[31,'boom'],[33.6,'n_heart'],[36,'creak'],[38,'winch'],[39.4,'winch'],[41,'winch'],[42.4,'n_snap'],[44.6,'eerie'],[46,'drumfist'],[47,'drumfist']]})
// ---------- MAX · 11:59 · OLD 2026 ----------
const XM=t=>keyed([[0,-1],[3,-1],[7.4,-.8],[12,-.8],[19,-1.6],[22.6,-1.6],[31.6,-.45],[32.6,-.45],[33.6,-1.1],[74.2,-1.1],[78,-1/6]],t,1)+(t>78?min(t-78,60)/60:0)
const HATP=[-400,-1010],oU=t=>E(3,6.6,t),oGone=t=>E(82.6,88,t)
const oldAt=t=>{const y0=at('kit',0,0)[1]*0,lift=at('clock',0,0)[1]+534,u=oU(t),s=1.05;return{x:-430+6*sin(t*.8)+(t>22&&t<32.6?40*E(22,31,t)*(1+.2*sin(t*6)):0),y:-1010+lift*.72+1500*(1-u)+7*sin(t*1.1),s,a:(t>22&&t<32.6?.1*E(22,30,t):.05*sin(t*.7))}}
const mood=t=>t<47.6?0:t<66?1:2
const icons={plane(){poly([-30,4,20,-6,34,2,20,8,-26,10],'#e8465a',K,3);poly([-6,4,-20,24,-8,24,12,6],SV,K,2.6);poly([-28,4,-36,-14,-26,-14,-18,2],SV,K,2.6)},sub(){dot(0,4,30,'#8a5ad8',K,3,16);box(-8,-20,16,12,'#8a5ad8',K,2.6,3);dot(-10,4,5,'#a8ecff',K,2);dot(8,4,5,'#a8ecff',K,2)},train(){box(-28,-10,30,22,'#2f9a9e',K,3,3);box(2,0,24,12,'#2f9a9e',K,3,3);box(16,-14,7,14,'#2f9a9e',K,2.6);for(const u of [-20,-2,16])dot(u,16,6,GD,K,2.4)},moon(){dot(0,2,20,'#dfe6ff',K,3);dot(-6,-4,4,'#b8c4e8');dot(7,6,5,'#b8c4e8')},tower(){for(const u of [-10,10])line(u,20,u*.6,-14,WDN,5);poly([-20,-14,0,-28,20,-14],'#3aa88a',K,3)},ship(){poly([-30,4,30,4,20,20,-22,20],'#8492b8',K,3);line(0,4,0,-22,K,4);poly([0,-22,18,-12,0,-6],'#e8465a',K,2.4)}}
const memo=(x,y,k,a=0,s=1)=>{push(x,y,a,s);box(-52,-58,104,112,'#fffaf0',K,5,5);box(-52,-58,104,24,'#e8324a',K,4);label('2026',0,-45,19,'#fff',null,0,'center',F1);push(0,12,0,1.15);icons[k]();pop();pop()}
const PG=[['plane',36.4,520,'br'],['sub',38.6,-560,'au'],['train',41,640,'ca'],['moon',42.4,-700,'jp'],['ship',43.6,420,'tr'],['tower',44.6,-440,'vn']]
const PULL=['us','tr','pl','mx','za','ng','sa','se','eg','de'],pullX=(i,t)=>470+i*62+90*E(24,31.4,t)+7*sin(t*6+i*.3)*(t>23&&t<32)
const ROPE=t=>{const y=at('clock',0,DIALY)[1],e=CLK/60*TAU;return[DR*.86*sin(e),y-DR*.86*cos(e)]}
const FWK=[[88.1,-700,-1000,'star',PK,GL,330],[88.5,760,-1080,'ring',CY,'#ffffff',340],[89.3,-1250,-820,'heart',PK,'#ffd0e4',280],[89.9,1300,-900,'flower',GL,PK,320],[90.8,-300,-1420,'ring',GL,CY,330],[91.3,420,-1400,'heart','#ff6a8a',GL,300],[92.2,-1000,-1250,'flower','#8aff9a',CY,330],[92.9,1050,-1300,'star',CY,PK,330],[93.8,0,-1560,'star',GL,'#ffffff',380],[94.7,-800,-900,'heart','#b58aff',PK,290],[95.2,800,-960,'ring','#ff9a4a',GL,330],[96.2,-1300,-1150,'star',GL,CY,310],[96.7,1350,-1180,'heart',PK,'#ffffff',290],[97.6,-420,-1300,'flower',CY,GL,340],[98.2,480,-1240,'star','#8aff9a',GL,340],[99.2,0,-1500,'ring',PK,CY,380]]
for(let i=0;i<34;i++){const x=(i%2?1:-1)*(420+1250*rand(i*7+3)),y=-1050-900*rand(i*5+1);FWK.push([88.3+i*.38,x,y,['star','ring','heart','flower'][i%4],[PK,CY,GL,'#8aff9a','#b58aff','#ff9a4a'][i%6],[GL,'#ffffff',PK][i%3],300+130*rand(i)])}
const showFW=(t,k=0)=>{for(const [t0,x,y,shape,co,co2,r] of FWK)firework(x,y,t-t0+.8+k,{shape,co,co2,r,y0:-200})}
const shutterY=t=>-1
LV.push({num:'MAX',title:'THE YEAR THAT STAYED',L:15,dur:97,min0:-1,news:[],wrap:0,home:{...HOME3,ar:[['kit',-40],'clap'],br:[['kit',150],'wave'],co:[['^kit',256],'case'],ca:[['bell',110],'juice'],se:[['kit',-80],'lookup']},boss:{name:'OLD 2026',hp:[[7,1],[64,1],[66,.75],[72,.3],[74.6,0]]},
 clk:XM,sec:t=>t>74?((t<78?mix(-6,-10,E(74.2,78,t)):t-88)+60)%60:null,clkon:t=>t<74?.55+.1*sin(t*3):1,glow:t=>t<74?.62:1,lp:t=>t<88?0:sat((t-88)/.9),pr:t=>{const g=(a)=>E(a,a+1.5,t);return{works:1,bell:1,kit:1,conf:g(74.8),pend:g(75.6),gate:g(76.4)}},
 key:t=>sumK([[0,0],[74.2,0],[75,9],[78,4],[88,4],[101,1]],t),ga:t=>sumK([[0,0],[74.2,0],[75,4],[78,1.6],[101,1]],t),pend:t=>t>76?.62*sin((t-76)*PI):0,flg:t=>E(75.6,78,t),ring:t=>E(76.4,77.8,t),mast:t=>E(76,77.6,t),dj:t=>t>78?1:0,door:t=>E(77.4,78.4,t),stuck:t=>t>7.4&&t<74.2,jit:t=>t>7&&t<74?.012*sin(t*31):0,
 cam:[[0,0,-620,.74],[2.9,0,-620,.74],[6.8,-140,-760,.68],[9.4,-300,-1040,1.0],[12.4,-300,-1040,1.0],[14.4,-60,-700,.76],[17,-300,-1040,1.05],[20.4,240,-750,.7],[23,300,-750,.68],[27.6,700,-150,1.3],[29.4,240,-750,.7],[33,160,-750,.7],[35.4,0,-750,.7],[38,440,-190,1.4],[40.4,-420,-190,1.35],[43,430,-190,1.4],[45.6,40,-620,1.0],[47.6,-420,-1010,1.15],[51,-400,-1010,1.25],[53.4,60,-560,1.15],[57.6,-60,-660,.8],[60.4,160,-740,.7],[63.4,-280,-1130,.82],[67,-360,-1110,.98],[72.6,-340,-1110,1.0],[74.4,-20,-880,1.15],[75.6,0,-860,.62],[78,0,-960,.46],[79.2,0,-960,.46],[80.8,0,-1000,1.2],[82.8,0,-990,1.3],[84.5,-60,-980,.46],[87.6,0,-980,.45],[89,0,-1190,.42],[101,0,-1190,.43]],
 crew:{gb:[[-3,'key',0,2],[12,['works',178,172],'lookup',1,-1],[44.6,['works',178,172],'lookup',0,-1],[74.6,'key',0,3]],...Object.fromEntries(PULL.map((n,i)=>[n,[[-3,HOME3[n]&&typeof HOME3[n][0]!=='string'?HOME3[n][0]:[['kit','bell','works'][i%3],(i%5-2)*56],i%2?'lookup':0,1,i%2?-1:1],[17.4+.1*i,['street',470+i*62,0],0,2,-1,{v:430}],[22.4,t=>[pullX(i,t),i%2?14:0],'pull',2,-1,{dt:.3}],[32.6,['street',640+i*70,i%2?14:0],0,1,-1,{jump:50+20*(i%3),dt:.55}],[34.2,['street',600+i*62,0],'lookup',1,-1],[53.6+.1*i,[['kit','bell','works','kit','bell'][i%5],(i%5-2)*62+(i>4?30:0)],['tray','clap','star','paper','lantern'][i%5],3,i%2?-1:1,{v:430}],[78.4,[['kit','bell','works','kit','bell'][i%5],(i%5-2)*62+(i>4?30:0)],'cheer',3,i%2?-1:1]]])),
  br:[[-3,['kit',150],'wave',1,1],[33.8,['street',420,0],'lookup',0,1,{v:360}],[53,['kit',150],'paper',3,1]],au:[[-3,['^bell',-222],'lookup',1,-1],[34.4,['street',-470,0],'lookup',0,-1,{v:360}],[53,['^bell',-222],'cheer',3,-1]],ca:[[-3,['bell',110],0,1,1],[35.4,['street',560,0],'lookup',0,1,{v:380}],[53,['bell',110],'juice',3,1]],vn:[[-3,'cocoa',0,0],[38.4,['street',-380,0],'lookup',0,-1,{v:380}],[52,'cocoa',0,3]],
  co:[[-3,['^kit',256],'case',1,1],[56,['^works',-150],'hold',3,-1,{v:400}],[63,['^works',-150],'cheer',3,-1]],it:[[-3,'stove',0,0],[54.6,['^kit',262],'tray',3,1],[78,['kit',214],'cheer',3,1]]},
 fight:[[25.6,'bonk','kit',-1,['kr','ph','th'],{k:2,lead0:15}],[29.8,'horn','kit',1,['fr','it','ar'],{k:1}],[42.6,'bonk','kit',1,['kr','id','ph'],{k:0,lead0:14}]],
 crowd:[{n:7,from:-9,x:[-1000,-380],act:(t,z)=>t<58+z.sd%3?'stand':'dance',until:1e4},{n:9,from:-9,x:[1150,1800],act:(t,z)=>t<59+z.sd%4?'stand':'dance',until:1e4}],
 lines:[[4.4,'old','NOT YET.',1.8],[8.6,'old','This clock is MINE.',2.2],[12.6,'us','Who IS that?',1.6],[14.6,'gb','That is... this YEAR.',2],[17.2,'old','No tomorrow. Only ME.',2.2],[20.2,'us','Rope! Grab the hand!',1.8],[24,'pl','PULL! PUUULL!',1.8],[27.6,'se','It is moving!',1.6],[34,'old','LEAVE ME ALONE!',2],[36.8,'br','His beard is made of days.',2],[39.2,'au','Our submarine is in here.',2],[41.8,'ca','And my little train!',1.8],[44.8,'gb','He kept ALL of it.',1.9],[48.6,'old','Tomorrow you forget me.',2.6],[52.2,'gb','Nobody ever said goodbye.',2.2],[55,'it','Then why do we stand here?',2],[57.4,'ng','One party. For ONE guest.',2.1],[64.6,'old','...For me?',2],[67.2,'jp','For every day of it.',2],[69.6,'old','Will you remember?',2.2],[72,'gb','All three hundred sixty-five.',2.1],[74.3,'old','Then... go on.',1.9]],
 warn:[[7.2,'IT WILL NOT LET GO!'],[21.8,'EVERYBODY PULL!'],[32.5,'SNAP!',0,330],[60.4,'THANK YOU, 2026!',1,300],[75.8,'TEN SECONDS!',1,330]],
 spots:{old:t=>{const o=oldAt(t);return[o.x+230,o.y-40,40]},jp:t=>null},shake:[[4,14],[6.6,16],[7.4,10],[32.5,14],[34,12],[74.2,8],[75,8],[76,9],[77,9],[88,12]],flashes:[88],
 sky(t){},far(t){},
 behind(t){if(t>88)showFW(t);const g=oGone(t);if(t<3||g>=1)return;const o=oldAt(t);push();alpha(1-g);const y=o.y+190;oldBody(o.x+130,y,1.35);oldHead(o.x,o.y,o.s,{a:o.a,m:mood(t),j:(()=>{const l=LV[15].lines.find(l=>l[1]==='old'&&t>=l[0]&&t<l[0]+(l[3]??2.4));return l?abs(sin(t*9)):0})(),hat:E(63.3,63.7,t)*(1+.2*sin(sat((t-63.4)/.5)*PI)),tear:t>47.6&&t<62,go:t>74});pop()},
 fit(t){const o=oldAt(t),g=oGone(t),y=at('clock',0,DIALY)[1];if(t<3||g>=1)return;const rel=E(74.2,75.4,t),tip=ROPE(t);push();alpha(1-g);const wv=t>77.6?70*sin(t*5):0;
  oldArm(o.x-250,o.y+330,mix(tip[0]-34,o.x-420+wv,rel),mix(tip[1]-6+(1-oU(t))*1500,o.y-330,rel),-1,{grip:1-rel});
  if(t<75.2){oldArm(o.x+590,o.y+470,190,y+20+(1-oU(t))*1500,1,{grip:1-rel*.6,l1:260,l2:260})}pop();
  // rope of the tug of war
  if(t>21&&t<33.4){const e=[pullX(0,t)-34,-30];if(t<32.5){const k=E(21,22.2,t),q=[mix(e[0],tip[0],k),mix(e[1],tip[1],k)];line(e[0],e[1],q[0],q[1],K,13);line(e[0],e[1],q[0],q[1],GL,6)}else{const w=t-32.5;curve([e[0]+200*w,-20,e[0]-120+300*w,-120-160*w,e[0]-260+500*w,-260+420*w],K,13,.8);curve([e[0]+200*w,-20,e[0]-120+300*w,-120-160*w,e[0]-260+500*w,-260+420*w],GL,6,.8)}line(e[0],-30,pullX(9,t),-30,K,12);line(e[0],-30,pullX(9,t),-30,GL,5.4)}
  if(g>0)for(let i=0;i<90;i++){const s=rand(i+7),u=sat((t-82.6-2.4*rand(i))/3);if(u<=0||u>=1)continue;const x=o.x-380+900*rand(i*3+1)+160*u*sin(i+t),Y=o.y-420+1100*rand(i*5+2)-620*u*u;push(x,Y,t*3*s+i);alpha(sin(u*PI));if(i%3)star(0,0,9+9*s,0,1);else box(-14,-16,28,32,'#fffaf0',K,2.6,2);pop()}},
 mid(t){// the pages of the beard come down like leaves
  for(const [k,t0,x,n] of PG){const q=t-t0+1.8;if(q<0||t>54)continue;const o=oldAt(t0),u=sat(q/2.6),X=mix(o.x+60,x,u)+60*sin(q*2.4)*(1-u),w=u>=1?S.spot(n):null,near=w&&abs(w.x-x)<120;memo(near?w.x:X,near?w.y-96:mix(o.y+300,-60,u*u),k,(1-u)*sin(q*3)*.6,near?.95:.9)}
  // the paper hat thrown to him
  if(t>61.6&&t<63.35){const o=oldAt(t),u=(t-61.6)/1.75,a=at('works',-150,-FH.works-70),b=[o.x+60,o.y-470],s=mix(.3,1,u);push(mix(a[0],b[0],u),mix(a[1],b[1],u)-240*sin(u*PI),u*TAU+.24,s);poly([-54,8,0,-140,54,8],PK,K,7);pathL([-36,-40,30,-60],'#fff',10);dot(0,-144,20,GL,K,6);pop()}
  // his cake with the last candle
  if(t>56.6&&t<82){const o=oldAt(t),k=E(56.6,60,t),p=at('kit',-FW.kit-70,-FH.kit-20),y=mix(p[1]+500,p[1],k);if(k>0){for(const u of [-26,26])line(p[0]+u,y,p[0]+u*.4,y-190,'#ffffffcc',3);balloons(p[0],y-150,5,1,2);dot(p[0],y+4,58,SV,K,5,11);box(p[0]-42,y-50,84,50,'#8a4a34',K,5,8);blob([p[0]-46,y-46,p[0]-30,y-62,p[0],y-56,p[0]+30,y-62,p[0]+46,y-46,p[0]+24,y-32,p[0],y-42,p[0]-24,y-32],'#fff0dc',K,4,.6);box(p[0]-6,y-102,12,42,PK,K,3.4,2);blob([p[0]-8,y-104,p[0],y-132-6*abs(sin(t*9)),p[0]+8,y-104],'#ffb03a',K,3,.6);lite(p[0],y-116,120,'#ffb03a',.8)}}
  if(t>59.4&&t<76){const k=E(59.4,61,t)*(1-E(75,76,t)),a=[FW.kit+10,-FH.kit-150],b=[CX-280,CTOP-30],N='THANK YOU, 2026!';for(let i=0;i<N.length;i++){const u=(i+1)/(N.length+1);if(u>k)break;const x=mix(a[0],b[0],u),y=mix(a[1],b[1],u)+90*4*u*(1-u)*.7;push(x,y,.06*sin(t*3+i),1.25);poly([-24,0,24,0,24,56,0,70,-24,56],CC[i%6]==='#ffffff'?'#ff8a4a':CC[i%6],K,4);label(N[i],0,30,42,'#fff',K,7,'center',F1);pop()}}
 },
 over(t){if(t>=77.9&&t<88){const q=t-78,n=10-floor(q),f=q-floor(q);if(q>=0){const z=1+.55*(1-sat(f/.16))**2,last=n<=3;push(1500,420,0,z);alpha(1-E(.8,1,f)*.7);dot(0,0,190,'#0a0c30cc',K,12);c.beginPath();c.arc(0,0,176,-PI/2,-PI/2+TAU*(1-f));paint(null,last?PK:GD,20);label(String(n),0,8,n===10?210:260,last?'#ffd0e4':GL,K,30,'center',F1);pop()}}
  if(t>88.5){const q=sat((t-88.5)/.3),b=.03*sin(t*6);push(960,176,0,.74*(1+.7*(1-q)**2)*(1+b));alpha(q);label('WE MADE IT TO',0,-90,104,'#fff',K,24,'center',F1);label('2027!',6,68,250,K,K,46,'center',F1);label('2027!',0,60,250,GL,K,34,'center',F1);pop()}},
 wx:t=>({n:t>88?70:16,v:t>88?120:52}),
 sfx:[[3,'boom'],[4,'thud'],[4.4,'roar2'],[6.6,'boom'],[7.4,'n_snap'],[8.6,'roar'],[12,'rewind'],[17.2,'roar'],[21,'zip'],[24,'creak'],[26,'creak'],[28,'creak'],[30,'creak'],[32.5,'n_snap'],[33,'thud'],[34,'roar'],[36,'n_page'],[38.2,'n_page'],[40.6,'n_page'],[43,'n_page'],[48.6,'n_heart'],[56.8,'fire'],[59.6,'zip'],[60.6,'win'],[61.6,'whoosh'],[63.4,'n_pop2'],[66,'magic'],[74.2,'n_pop2'],[74.8,'grind'],[75.6,'grind'],[76.4,'grind'],[77.6,'poweron'],...Array.from({length:10},(_,i)=>[78+i,i>6?'bell':'tick']),[88,'bell'],[88.05,'mega'],[88.2,'win'],[89,'fw'],[89.8,'fw'],[90.6,'fw'],[91.4,'fw'],[92.2,'fw'],[93,'fw'],[93.8,'fw'],[94.6,'fw'],[95.4,'fw'],[96.2,'fw'],[97,'fw'],[97.8,'fw'],[98.6,'fw'],[99.4,'fw'],[100.2,'fw']]})
// ---------- 00:00 · the first morning ----------
LV.push({num:'25',title:'HELLO, 2027',L:16,dur:28.6,min0:0,flashes:[0],nohud:1,nocard:1,wrap:0,news:[],has:6,lp:t=>1-.8*E(7.6,12,t),glow:1,dawn:t=>E(6.6,12.6,t),flg:1,ring:1,mast:1,dj:1,door:1,clk:t=>.25+t*.02+E(6.8,12.6,t)*420,key:t=>t*.5,pend:t=>.62*sin((t+25)*PI),
 cam:[[0,0,-1190,.43],[3,0,-1100,.45],[6.6,300,-200,1.15],[9.6,-300,-200,1.1],[12.2,430,-760,.52],[29,430,-790,.5]],
 crew:{gb:[[-3,'key',0,3],[2.6,['street',360,0],'cheer',3,-1,{v:520}],[6.4,['street',360,0],'juice',3,1]],us:[[-3,['street',250,0],'cheer',3,1]],ca:[[-3,['street',470,0],'hold2',3,-1]],ph:[[-3,['street',-240,0],'wave',3,-1]],th:[[-3,['street',-340,0],'cheer',3,-1]],id:[[-3,['street',-430,0],'trump',3,-1]]},
 crowd:[{n:7,from:-9,x:[560,900],act:'dance',until:1e4},{n:7,from:-9,x:[-900,-520],act:'dance',until:1e4},{n:5,from:-9,x:[1100,1500],act:'dance',until:1e4}],
 lines:[[4,'us','What do we do in 2027?',1.9],[6.2,'gb','The same. Together.',1.9],[8.6,'ph','Zombies are on the list now.',2],[9.8,'th','Good morning, 2027.',2.2]],
 behind(t){for(const [t0,x,y,shape,co,co2,r] of FWK){const q=t-(t0-88)*.72+1.4;if(t0<98)firework(x,y,q,{shape,co,co2,r,y0:-200})}},
 sky(t){if(DAWN>.05){const y=860-300*E(7,22,t);push();alpha(DAWN);lite(330,y,520,'#ffd88a',.9);dot(330,y,92,'#fff6cc',null);pop()}},
 mid(t){hound(560,20,.24,{w:t*4,j:.5+.4*sin(t*6),d:-1})},
 over(t){const k=E(12.4,13.1,t)*(1-E(27.8,28.3,t));if(k>0){qrCard(1392,172,k,12);push(640,150-300*(1-k));c.font='66px '+F1;const w=900;box(-w/2,-92,w,196,'#0a0c30e6',K,8,40);box(-w/2+12,-80,w-24,172,null,GD,6,30);bulbs(-w/2,-92,w,196,5);label('Help our little crew',0,-28,64,'#fff',K,12,'center',F1);label('start 2027 with you',0,48,72,GL,K,14,'center',F1);pop()}
  if(t<3.4){const q=1-E(2.6,3.3,t);push(960,176,0,.74);alpha(q);label('WE MADE IT TO',0,-90,104,'#fff',K,24,'center',F1);label('2027!',6,68,250,K,K,46,'center',F1);label('2027!',0,60,250,GL,K,34,'center',F1);pop()}const f=E(27.95,28.55,t);if(f>0){push();alpha(f);box(0,0,1920,1080,'#0a0c30');pop()}},
 wx:t=>({n:round(mix(60,20,E(6,14,t))),v:90}),
 sfx:[[.2,'fw'],[1,'fw'],[1.8,'fw'],[2.6,'fw'],[3.4,'fw'],[4.4,'fw'],[5.4,'fw'],[7.4,'magic'],[12.6,'n_new'],[21,'bell']]})
// ===================== 28/12: zombies with a purpose, Vietnam from level 2 =====================
// The levels above stay as they were written: the hook of 15.1 s plays from them (LV0). What the film itself shows is patched here.
const LV0=LV.map(l=>({...l}))
const lvl=(L,o)=>{const i=LV.findIndex((l,k)=>k&&l.L===L);LV[i]={...LV[i],...(typeof o==='function'?o(LV[i]):o)}}
const say=(ls,ch)=>{const o=ls.filter(l=>!ch.some(c=>c[0]===l[0]&&c[1]===0));for(const c of ch)if(c[1]!==0){const k=o.findIndex(l=>l[0]===c[0]);if(k>=0)o[k]=c;else o.push(c)}return o.sort((a,b)=>a[0]-b[0])}
// the lantern of the Vietnamese mid-autumn feast: a red star in a ring on a stick, with a yellow star in the middle
HOLD.starlamp=()=>[[25,-13],[-21,11]];const held0=held
held=function(a,sd){if(a!=='starlamp')return held0(a,sd);line(25,-8,25,-40,K,4.6);line(25,-8,25,-40,WDN,2.4);push(25,-54,.08*sin(T*3));lite(0,0,74,'#ff6a4a',.75);dot(0,0,17,null,K,5);dot(0,0,17,null,'#ffcf3a',2.6);const P=[],Q=[];for(let i=0;i<10;i++){const b=-PI/2+i*PI/5;P.push((i%2?7:17)*cos(b),(i%2?7:17)*sin(b));Q.push((i%2?3.2:8)*cos(b),(i%2?3.2:8)*sin(b))}poly(P,'#e8242c',K,2);poly(Q,'#ffe14a');for(const u of [-9,9])line(u*.5,15,u*.7,25,'#ffcf3a',2);pop()}
// ---------- 1 ----------
lvl(1,l=>({crew:{gb:[[-3,'key',0,0],[8.6,'key',0,1],[11,'key',0,0],[20.6,'key',0,1],[24.4,'key',0,1],[36.6,'key',0,1],[38,['works',178,172],'lookup',1,1]]},
 fight:[[18.9,'bop','street',-1,'gb',{x:-318,ram:16.7,close:1.6,far:1300,lead:2.9}],[22.6,'bop','street',1,'gb',{x:330,k:1,close:1.6,far:900}]],
 crowd:[{n:4,from:-9,x:[-1500,-1250],act:'prowl'}],
 raid:[{s:-1,n:8,from:11.2,gap:.62,x0:-900,stairs:1,W:()=>126,v:112,until:33.6,how:'fling',vx:-330,vy:-560,spr:.35,mix:[0,2,1,0,3,1,0,1],kinds:['charge','heave','stack','charge','heave'],noH:1},
  {s:1,n:8,from:16.2,gap:.5,x0:1500,W:()=>214,v:215,until:33.6,how:'fling',vx:330,vy:-560,spr:.35,mix:[1,0,2,0,1,3,0,1],kinds:['heave','charge','heave','charge','stack'],noH:1}]}))
// ---------- 2 : Vietnam comes with a lantern ----------
lvl(2,l=>({news:['in','us','vn'],join:{in:3.2,us:10.4,vn:21.4},
 crew:{...l.crew,in:[[-3,['works',-64],'wrench',0,1],[3.2,['works',-20],'wave',3,1],[6.4,['works',-64],'wrench',0,1],[28.2,['works',-10],0,1,1],[30,['works',0],'tug',2,1],[33.4,['works',-14],'cheer',3,1],[35.4,['works',-64],'hammer',0,1]],
  vn:[[-3,['street',-1900,0],'starlamp',3,1],[12.6,['street',-470,0],0,3,1,{v:255,carry:'starlamp'}],[18.9,['^works',-150],0,1,1,{cut:1}],[21.4,['^works',-150],'starlamp',3,-1],[28.8,['works',44],0,0,-1],[30.3,['works',50],'pull',2,-1],[33.4,['works',62],'cheer',3,-1],[35.6,['^works',-160],'starlamp',3,-1]]},
 fight:[[16.4,'horn','works',1,'us',{close:1.75}],[20.4,'horn','works',-1,'us',{k:1}],[23.6,'bonk','works',1,'gb',{k:0,close:1.65}],[26.6,'bonk','works',-1,'vn',{k:2,close:1.6}]],
 errand:[[18.9,'vn',-1,{first:1,stay:1,x0:-470,up:172,D:320,h:150,dur:2.4,help:['in'],car:'works',ey:-172,k:0}]],
 crowd:[],
 raid:[{s:1,n:8,from:4.6,gap:.3,x0:2050,v:275,until:37.75,how:'fling',vx:340,vy:-500,spr:.4,mix:[0,1,2,3,0,1,2,0]},{s:-1,n:7,from:9,gap:.45,far:1500,until:37.75,how:'fling',vx:-340,vy:-500,spr:.4,mix:[1,0,3,0,2,1,0]}],
 lines:say(l.lines,[[19.7,'vn','Is this the New Year party?',1.9],[22.4,'vn','I brought a light!',1.7],[26.9,'vn','And a fan.',1.4]]),
 warn:l.warn}))
// ---------- 3 ----------
lvl(3,l=>({crew:{...l.crew,vn:[[-3,['^bell',206],'starlamp',0,1],[34.4,['bell',40],'clap',3,-1]]},
 fight:[[13.4,'shove','bell',1,'vn',{ram:11.1,k:0,close:1.6,lead:3,tail:.9}],[25.4,'bonk','bell',1,'us',{k:0}],[33.7,'shove','bell',1,['in','us'],{ram:31.5,k:1}],[35.4,'horn','bell',1,['in','us'],{}]],crowd:[],
 raid:[{s:1,n:7,from:-9,until:37.5,how:'ears',spr:.25,mix:[0,1,2,0,3,1,0]},{s:-1,n:8,from:-9,until:37.5,how:'ears',spr:.25,mix:[2,0,1,3,0,1,0,1],sd:2},{s:1,n:6,from:32,gap:.3,x0:1700,until:41.3,how:'ears',mix:[1,0,2,0,1,0],sd:3,W:t=>wide()+4+200*(1-E(37.6,38.6,t))}]}))
// ---------- 4 ----------
lvl(4,l=>({crew:{...l.crew,vn:[[-3,['^bell',-206],'starlamp',0,-1]]},
 fight:[[8.6,'bonk','bell',-1,0,{k:1}],[15.4,'shove','bell',-1,['vn','kr','jp'],{ram:13.1,k:0,close:1.35,lead:2.8,tail:.7}],[23.8,'horn','bell',-1,['kr','jp'],{}],[31.2,'shove','bell',-1,['vn','kr'],{ram:29,k:1}]],crowd:[],
 raid:[{s:-1,n:6,from:-9,until:16.7,how:'ears',mix:[0,1,2,0,3,1]},{s:1,n:8,from:1.5,gap:.2,x0:2900,v:330,W:t=>t<10.6?h4x(t)+330:keyed([[10.6,920],[13.4,256],[60,256]],t,1),until:31.6,how:'go',out:1,spr:.8,mix:[0,1,2,0,1,0,2,1],sd:1},{s:-1,n:6,from:18.5,gap:.35,until:33.2,how:'go',out:-1,sd:2},{s:1,n:4,from:-9,until:10.7,how:'fling',vx:360,vy:-520,sd:3}]}))
// ---------- 5 ----------
lvl(5,l=>({crew:{...l.crew,vn:[[-3,['^bell',-206],'starlamp',0,-1],[30.6,'cocoa',0,0]]},
 fight:[[12.2,'bonk','bell',1,['kr','jp','id'],{k:0}],[13.4,'shove','bell',-1,['vn','ph'],{ram:11.1,k:1,close:1.5,lead:2.7,tail:.4}],[18.4,'horn','bell',-1,0,{}],[42.4,'bonk','kit',1,0,{k:3,close:1.5}]],crowd:[],
 errand:[[34.9,'fr',1,{D:150,h:96,dur:1.9}]],
 raid:[{s:-1,n:7,from:-9,until:24,how:'slide',mix:[0,1,2,0,1,0,2]},{s:1,n:5,from:-9,until:z=>{const x=304+HANDX+z.j*GAPX;for(let t=31;t<39;t+=.02)if(g5x(t)-92<x)return t;return 38.5},how:'fling',vx:-60,vy:-860,spin:7,out:-1,mix:[1,0,2,0,1],sd:2},{s:1,n:9,from:28.2,gap:.22,x0:2900,v:300,W:t=>t<38.6?g5x(t)+182:mix(602,304,E(38.6,40.6,t)),mix:[0,2,1,1,0,1,2,0,3],sd:3},{s:-1,n:5,from:30,gap:.4,sd:4}],
 lines:say(l.lines,[[44,'fr','Soup for ten!',1.9]])}))
// ---------- 6 ----------
lvl(6,l=>({fight:[[10.6,'toss','kit',1,['kr','ph'],{x:560,w:'donut',far:1700}],[11.4,'shove','kit',-1,['vn','mx','id','fr','jp'],{ram:9.1,k:0}],[13.4,'bonk','kit',-1,0,{k:1,close:1.55}],[16.6,'swat','kit',1,0,{fly:5.5,D:1000,up:500}],[24,'bonk','kit',1,0,{k:2}]],
 errand:[[28.9,'br',1,{wall:40,D:210,h:90,dur:1.9}]],crowd:[],
 raid:[{s:-1,n:5,from:-9,W:t=>-(t6x(min(t,25.4))-205),until:z=>20.1+.16*z.j,how:'fling',vx:-460,vy:-600,mix:[0,1,2,0,1],noH:1},{s:1,n:6,from:-9,W:t=>t6x(t)+205,until:z=>27.75+.12*z.j,how:'fling',vx:480,vy:-560,mix:[3,0,1,2,0,1],noH:1,sd:1},
  {s:-1,n:9,from:20.4,gap:.3,x0:-1700,until:36.95,how:'slide',spr:.35,mix:[0,1,2,0,3,1,0,2,0],sd:2},{s:1,n:9,from:20.4,gap:.3,x0:1950,v:310,until:36.95,how:'slide',spr:.35,mix:[1,0,3,2,0,1,2,0,1],sd:3},{s:-1,n:5,from:-9,until:27.5,how:'slide',sd:5}]}))
// ---------- 7 ----------
const conga7=i=>{const z=conga(i),f=z.at,sd=i*11;return{...z,at:t=>{const p=f(t),w0=9.6+.3*i;if(t>17.9||t<w0)return p;const q=(t*.42-i*.13)%1,k=E(.0,.16,q)*(1-E(.3,.75,q));if(i===3&&t>15.4&&t<17.8){const w=t-16.2,X=-660-62;if(w<-.28)return{...p,x:mix(p.x,X-40,E(15.4,15.88,t)),pose:'run',d:1,ph:t*2.4};if(w<1){return{...swipe(X-40,X,p.y,1,w,t)}}return{...p,x:mix(X,p.x,E(17.2,17.8,t)),pose:'run',d:-1,ph:t*2.4}}return{...p,x:p.x-16*k,pose:k>.12?'push':'look',d:-1,a:-.12*k+.05*sin(t*1.8+sd),ph:t*(k>.12?1.4:.6)+i*.2}}}}
lvl(7,l=>({fight:[[39.4,'bonk','conf',1,0,{k:2}],[40.4,'shove','conf',-1,0,{ram:38.1,k:0}],[41.9,'horn','conf',-1,0,{k:1}]],crowd:[],raid:[{s:1,n:7,from:-9},{s:-1,n:7,from:-9,sd:1}],zeds:()=>[0,1,2,3,4,5,6].map(conga7),knock:[[16.2,'co',1,{D:84,h:60,dur:1.8}]]}))
// ---------- 8 ----------
lvl(8,l=>({fight:[[12.6,'bonk','conf',1,0,{k:1}],[33.4,'swat','conf',1,0,{fly:6}],[37,'bonk','kit',1,0,{k:0,lead0:14}],[41.2,'shove','conf',1,0,{ram:38.9,k:0}]],
 crew:{...l.crew,de:[[-3,['x',-1500,-352],'hammer',0,-1],[6.6,['x',-1500,-352],0,1,-1],[8.4,['x',-1470,0],0,1,1,{dt:.7}],[9.1,['street',-200,0],0,1,1,{v:290}],[16.4,['conf',-200],0,1,-1],[20.8,['conf',-250],'point',0,-1],[27.4,['^works',-60],'push',2,1],[42.8,['^works',-60],'cheer',3,1]]},join:{de:16.8},
 errand:[[14,'de',-1,{first:1,D:230,h:110,dur:2.2,k:0,lead:12}],[27.1,'tr',-1,{first:1,D:120,h:84,dur:1.7,k:1,lead:6}]],crowd:[],
 raid:[{s:1,n:7,from:-9},{s:-1,n:7,from:2.4,gap:.2,x0:-3300,v:300,W:t=>-(T8.x(t)-235*(1-.8*T8.un(t))),until:42.2,how:'go',out:-1,spr:.7,noH:1,kinds:['charge','heave','charge'],sd:1},{s:-1,n:5,from:-9,until:14.4,how:'fling',vx:-300,vy:-480,sd:2,kinds:['heave','charge','leap']}]}))
// ---------- 9 : Vietnam is inside now and sees the lanterns first ----------
let Q9=null
lvl(9,l=>({news:['au','th'],join:{au:24.6,th:26.4},
 crew:{...l.crew,au:[[-3,['x',CX-250,CTOP-14],'lookup',0,-1],[9,['x',CX-184,CTOP-14],'push',2,1],[21,['x',CX-262,CTOP-14],0,3,-1],[22.3,t=>sl9(t,22.3),'cheer',3,-1,{dt:.05}],[24.6,['^conf',300],'cheer',3,1,{dt:.3}],[27,['^conf',150],'cheer',3,1],[33.6,['^conf',310],'lookup',0,1]],
  th:[[-3,['x',CX-140,CTOP-14],'hold',0,-1],[6.4,['x',CX-138,CTOP-14],'brace',2,1,{wpa:'lid'}],[23.4,['x',CX-262,CTOP-14],0,3,-1],[24.1,t=>sl9(t,24.1),'cheer',3,-1,{dt:.05}],[26.4,['^conf',300],'cheer',3,1,{dt:.3}],[28.2,['conf',160],'cheer',3,1]],
  vn:[[-3,'cocoa',0,0],[8.6,['^conf',150],'point',1,1],[16.6,['^conf',90],'starlamp',3,1],[29.4,['^works',-60],0,3,1],[31,['^works',-60],'star',3,1]]},
 zeds(){Q9=squad(LV[9],{s:1,W:t=>CX-138+44,kinds:['charge','heave','charge'],noH:1,sd:3});return l.zeds().map((z,i)=>{if(i>4)return z;const f=z.at,T1=23.7+.12*i,y0=CTOP-14,ta=6.8+i*.7,m={sq:Q9,j:i,lane:y0,k:z.k,sd:z.sd};return{...z,at:t=>{if(t>=T1+1.5)return f(t);const w0=working(m,ta);if(t<ta){const u=sat((t-4-i*.4)/(ta-4-i*.4));return{al:(t-4-i*.4)*2,x:mix(CX+236,w0.x,u),y:y0,pose:'run',a:0,d:-1,ph:t*2.4}}if(t<T1)return working(m,t);const a=working(m,T1),b=f(T1+1.5);return{x:mix(a.x,b.x,(t-T1)/1.5),y:mix(a.y,b.y,(t-T1)/1.5),pose:'run',a:0,d:b.x>a.x?1:-1,ph:t*2.2}},t0:4+i*.4}})},
 fight:[[7.4,'bonk','conf',-1,0,{k:2}],[13.6,'horn','conf',1,['mx','ar','br'],{}],[14.9,'shove','conf',-1,['co','kr','jp','id','fr'],{ram:12.6,k:0}],[42.2,'swat','kit',1,0,{fly:5}]],crowd:[],
 raid:[{s:-1,n:7,from:-9},{s:1,n:7,from:-9,sd:1}],
 lines:say(l.lines,[[5.4,'au','Will anybody see them?',1.8],[8,'th','Somebody did.',1.7],[10.4,'vn','Lanterns! On the cinema!',1.9]]),
 sfx:l.sfx.filter(q=>q[0]!==25.9)}))
// ---------- 10 ----------
lvl(10,l=>({fight:[...l.fight,[33.7,'shove','pend',1,0,{ram:31.4,k:0}]],crowd:[...l.crowd.slice(0,2).map(g=>({...g,act:'look'}))],raid:[{s:-1,n:7,from:-9},{s:1,n:7,from:-9,sd:1}]}))
// ---------- 11 ----------
const panic11=x=>{for(let u=5.6;u<16;u+=1/30)if(B11(u)-170<x+250)return u;return 99},flee11=x=>{const ts=panic11(x);for(let t=5.6;t<16;t+=1/60)if(B11(t)-170<x-55*max(0,t-ts))return t;return 1e4}
lvl(11,l=>({fight:[[26.6,'shove','pend',-1,0,{ram:24.3,k:0}],...l.fight],crowd:[{...l.crowd[0],n:10,act:'run11',hit:x=>flee11(x)}],raid:[{s:-1,n:8,from:-9},{s:1,n:8,from:19.4,gap:.35,x0:2300,sd:1}]}))
ACTS.run11=(z,t)=>{const ts=z.ts??=panic11(z.x1);if(t>ts)return{x:z.x1-55*(t-ts),y:z.lane-10*abs(sin(t*13+z.sd)),pose:t-ts<.3?'hurt':'run',a:.1*sin(t*9),d:-1,ph:t*3};return ACTS.disco({...z,g:{...z.g,amp:26*(1-E(ts-.6,ts,t))}},t)}
// ---------- 12 ----------
lvl(12,l=>({fight:[[9.6,'bonk','pend',-1,['au','vn','th'],{k:1}],[49,'shove','pend',-1,['vn','id','jp','ph','ca'],{ram:46.8,k:0}],[30.6,'horn','pend',-1,0,{}]],
 errand:[[31.2,'it',1,{first:1,wall:150,D:240,h:100,dur:2.1,k:0,lead:6}]],crowd:[],
 raid:[{s:1,n:9,from:1.4,gap:.16,x0:3300,v:320,W:t=>K12(t)+262,noH:1,kinds:['heave','charge','heave'],next:[[24.2,'munch',i=>1560+i*62,{mid:1040}]]},{s:-1,n:8,from:-9,sd:1}]}))
// ---------- 13 ----------
lvl(13,l=>({crowd:[{...l.crowd[0],act:'prowl',mid:C13,amp:80,n:9},{...l.crowd[1],act:'disco',n:8},{...l.crowd[2],act:'disco',n:7}],
 errand:[[29.9,'tr',-1,{first:1,D:180,h:96,dur:1.9,k:0,lead:8}]],
 raid:[{s:-1,n:11,from:32,gap:.24,x0:-2300,v:280,W:t=>max(wide()+4,(wide()+234)*DOMEK),kinds:['charge','heave','charge'],noH:1}]}))
// ---------- 14 ----------
lvl(14,l=>({crowd:l.crowd.slice(0,2).map(g=>({...g,act:'disco',amp:30})),raid:[{s:1,n:9,from:18.4,gap:.35},{s:-1,n:9,from:18.4,gap:.35,sd:1}]}))
// ---------- MAX ----------
const wMR=t=>t<17.4?wide()+4:t<33?(t<20.2?mix(wide()+4,1062,E(17.4,20.2,t)):t<22.4?mix(1062,pullX(9,22.4)+34,E(20.2,22.4,t)):t<32.5?pullX(9,t)+34:mix(pullX(9,32.5)+34,1330,E(32.5,33,t))):1330
lvl(15,l=>({fight:[[16,'shove','kit',1,['kr','ph','th','jp','id'],{ram:13.7,k:0}],[21.8,'shove','kit',-1,['ph','th','jp','kr','id'],{ram:19.5,k:1}],...l.fight],crowd:[],
 errand:[[28,'de',1,{D:46,h:170,dur:1.6}]],
 raid:[{s:-1,n:10,from:-9,next:[[33.8,'rest',i=>-(370+i*74),{spr:1.2}],[57.6,'march',0,{mid:-1090,amp:120,jump:78,spr:.01}]]},{s:1,n:11,from:-9,W:wMR,sd:1,next:[[34.4,'rest',i=>1260+i*70,{spr:1.2}],[57.8,'march',0,{mid:1090,amp:110,jump:78,spr:.01}]]}]}))
// ===================== The opening, same pattern in every episode =====================
// about 4 s of real trouble (never a boss) > LEVEL 1 ? > LEVEL 10 ? > LEVEL 14 ? as black shapes > LEVEL MAX ? only eyes in the dark.
// A clip is [level index, start, seconds, {cam:q=>[x,y,zoom], badge:[text,x,y,delay], sil:'#rim', title, ask:[x,y], horde:1, eyes:()=>{}}]
let HCAM=null,SA=null,SB=null
function silh(lv,t){
 const m=ctxMain.canvas,k=min(1,1920/m.width),w=round(m.width*k),h=round(m.height*k),M=c.getTransform(),mn=c
 if(!SA||SA.width!==w){SA=createCanvas(w,h);SB=createCanvas(w>>2,h>>2)}
 const a=SA.getContext('2d'),b=SB.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,w,h);a.setTransform(M.a*k,M.b*k,M.c*k,M.d*k,M.e*k,M.f*k)
 a.save();c=a;DIM=1;tower(lv,t,1)
 DIM=0;c=mn;a.restore();a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-in';a.fillStyle='#0c0508';a.fillRect(0,0,w,h)
 b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';b.clearRect(0,0,w,h);b.imageSmoothingQuality='high';b.drawImage(SA,0,0,w>>2,h>>2);b.globalCompositeOperation='source-in';b.fillStyle=SILO;b.fillRect(0,0,w,h)
 c.save();c.setTransform(m.width/1920,0,0,m.width/1920,0,0);c.globalCompositeOperation='lighter';for(const [r,al] of [[30,.07],[16,.11]])for(let i=0;i<8;i++){c.globalAlpha=al;c.drawImage(SB,r*cos(i*PI/4),r*sin(i*PI/4),1920,1080)}
 c.globalCompositeOperation='source-over';c.globalAlpha=.85;for(let i=0;i<8;i++)c.drawImage(SB,4*cos(i*PI/4),4*sin(i*PI/4),1920,1080);c.globalAlpha=1;c.drawImage(SA,0,0,1920,1080);c.restore()
 if(SILOZ){drawHorde(0);drawHorde(1)}
}
const hookBadge=(s,q,x=960,y=130)=>{if(q<=0)return;const g=sat(q/.16);push(x,y,-.022+.006*sin(q*9),1+.5*(1-g)**2);alpha(g);c.font='78px '+F1;const w=c.measureText(s).width+124;box(-w/2,-58,w,116,vert(-58,116,'#ff4f8a','#a01452'),K,8,58);label(s,0,3,78,'#fff',K,14,'center',F1);pop()}
const hookTitle=(s,q,y=140)=>{if(q<=0)return;const g=sat(q/.17);push(960,y,0,1+.7*(1-g)**2);alpha(g);label(s,6,9,146,K,K,34,'center',F1);label(s,0,0,146,'#ffd24a',K,28,'center',F1);pop()}
const hookAsk=(q,x,y,col)=>{if(q<=0)return;const z=1+.45*sin(sat(q/.3)*PI)*(1-sat(q/.3))+.05*sin(q*7);push(x,y,0,z);alpha(sat(q/.12));lite(0,0,230,col,.5);label('?',0,0,250,col,K,30,'center',F1);pop()}
// one eye in the dark. op 0..1 how far it is open, slant: angry brow, look: where the pupil sits
function hookEye(x,y,r,op,C,slant=0,look){if(op<=.01)return;lite(x,y,r*3,C[1],.36*op);push(x,y,slant);c.beginPath();c.ellipse(0,0,r*1.12,max(.5,r*.86*op),0,0,TAU);c.save();c.clip();if(slant){c.beginPath();c.rect(-r*2,-r*(.02+.34*op),r*4,r*3);c.clip()}const G=c.createRadialGradient(0,0,2,0,0,r*1.1);G.addColorStop(0,C[0]);G.addColorStop(.45,C[1]);G.addColorStop(1,C[2]);c.fillStyle=G;c.fillRect(-r*1.3,-r*1.3,r*2.6,r*2.6);if(look){dot(look[0]*r,look[1]*r,r*.3,'#05060c');dot(look[0]*r-r*.1,look[1]*r-r*.1,r*.07,'#ffffff')}c.restore();pop();if(!look)lite(x,y,r*1.1,C[0],.5*op)}
// the old year's number burning in gold above the eyes
function hookYear(s,k,q){if(k<=0)return;push();alpha(k);lite(960,186,470,'#ffb02e',.34+.04*sin(q*5),148);for(const [w,a] of [[64,.07],[44,.1],[28,.16]]){push();alpha(k*a);label(s,960,192,230,'#ffc23a','#ffb02e',w,'center',F1);pop()}
 label(s,960,192,230,K,K,26,'center',F1);label(s,960,192,230,vert(104,170,'#fffbe0','#ffe07a','#f5a81c'),'#fff3b8',5,'center',F1);pop()}
function hookOver(lv,t){let a=0,k=0;while(k<lv.hook.length-1&&t>=a+lv.hook[k][2])a+=lv.hook[k++][2];const o=lv.hook[k][3]||{},q=t-a
 if(o.badge)hookBadge(o.badge[0],q-(o.badge[3]??.1),o.badge[1],o.badge[2])
 if(o.eyes){box(0,0,1920,1080,'rgba(3,4,10,.94)');o.eyes(q,E(.16,.42,q)*(1-.94*E(1.0,1.05,q)*(1-E(1.07,1.15,q))))}
 if(o.year)hookYear(o.year,E(.2,.46,q),q)
 if(o.title)hookTitle(o.title,q-(o.eyes?.12:0),o.eyes?940:140);if(o.ask)hookAsk(q-.3,o.ask[0],o.ask[1],o.sil)
 const w=1-q/.14;if(k&&w>0){push();alpha(.95*w);box(0,0,1920,1080,'#fffaee');pop()}
 const f=E(lv.dur-lv.intro-.12,lv.dur-lv.intro-.01,t);if(f>0){push();alpha(f);box(0,0,1920,1080,'#03080e');pop()}}
// ===================== Before the hook: a real comment, and the channel's thank-you =====================
// The words are the viewer's own, letter for letter, from the Zombie Watchtower episode. No like or reply numbers are shown.
// Behind it runs the picture that the hook starts with, 3.6 s earlier, so the last frame here flows into the hook's first frame.
const ASKED={who:'@陽光群島-j2w',say:'New year fortress please'}
const F2='Talk'
let IA=null
function softBack(k){ // the scene out of focus
 if(k<=0)return;const m=ctxMain.canvas;IA??=createCanvas(520,310);const a=IA.getContext('2d');a.imageSmoothingQuality='high';a.globalCompositeOperation='copy';a.filter='blur(4.5px)';a.drawImage(m,20,20,480,270);a.filter='none'
 push();alpha(k);c.imageSmoothingQuality='high';c.drawImage(IA,32,32,456,246,0,0,1920,1080);c.imageSmoothingQuality='low';box(0,0,1920,1080,'rgba(16,10,58,.46)');pop()}
const HCOL=[['#ff5a78','#f0214a'],['#ff8fbc','#ff4f8f'],['#ff6f9a','#e8265c'],['#ffb6d3','#ff7fb2']]
function heart(x,y,r,rot=0,i=0,ink=1,sx=1){if(r<6)return;push(x,y,rot,sx,1);const p=(s)=>{c.beginPath();c.moveTo(0,r*.95*s);c.bezierCurveTo(-r*1.5*s,r*.05*s,-r*1.12*s,-r*1.02*s,-r*.46*s,-r*.88*s);c.bezierCurveTo(-r*.16*s,-r*.82*s,0,-r*.58*s,0,-r*.42*s);c.bezierCurveTo(0,-r*.58*s,r*.16*s,-r*.82*s,r*.46*s,-r*.88*s);c.bezierCurveTo(r*1.12*s,-r*1.02*s,r*1.5*s,r*.05*s,0,r*.95*s);c.closePath()}
 p(1);const g=HCOL[i&3];paint(vert(-r,2*r,...g),ink?K:null,max(2,r*.11));push(-r*.45,-r*.44,-.6);dot(0,0,r*.24,'#ffffffcc',null,0,r*.13);pop();pop()}
function smiley(x,y,r){dot(x,y,r,radial(x,y,r,'#ffe98a','#ffcf3a','#f5a81c'));for(const d of [-1,1]){dot(x+d*r*.56,y+r*.14,r*.2,'#ff7a6a88',null,0,r*.13);c.beginPath();c.arc(x+d*r*.36,y-r*.08,r*.17,PI*1.08,PI*1.92);c.lineCap='round';c.strokeStyle='#6a3a10';c.lineWidth=r*.1;c.stroke()}c.beginPath();c.arc(x,y+r*.04,r*.48,.16*PI,.84*PI);c.stroke()}
// the channel's own face: the little Earth with dark glasses, here with a party hat
const LAND=[[-15.5,-9,-10,-14,-3,-14.5,-1,-10,-5,-7,-4,-3,-8,-1,-9,3,-13,-1,-17,-3],[-8,4,-3,4,0,8,-3,13,-5,18,-8,13,-10,8],[5,-16,11,-15,17,-9,18,-3,13,-2,9,-5,5,-6,4,-11],[7,1,13,0,16,4,13,11,9,14,6,8,5,4]]
function kaiBall(x,y,r,o={}){const k=r/19,cy=y-r*(1-(o.sq||0));o.shade!==0&&dot(x,y+4,r*(1.02-.3*(o.up||0)),'#0f0a2e66',null,0,r*.17)
 const H=o.hands,A=H.map((h,i)=>arm('kai',i,x,cy,k,[x+h[0]*k,cy+h[1]*k],[.4*(i?-1:1),1]))
 lite(x,cy,r*2,'#ffd88a',.35);push(x,cy,o.tilt||0,k*(1+(o.sq||0)*.8),k*(1-(o.sq||0)));dot(0,0,18.6,radial(0,0,20,'#6fd0ff','#2a8fe8','#134f9e'),K,2.5)
 c.save();c.beginPath();c.arc(0,0,17.4,0,TAU);c.clip();for(const q of LAND)blob(q,'#58c84a','#1f7a34',1);c.beginPath();c.arc(-4,-5,24,0,TAU);c.rect(40,-30,-80,60);c.fillStyle='#0a1a5a3a';c.fill('evenodd');dot(-7,-12,6,'#ffffff44',null,0,3);c.restore()
 // glasses and a big smile
 c.beginPath();c.moveTo(-6.4,6.4);c.quadraticCurveTo(2.6,8.2,11.6,6);c.quadraticCurveTo(9.4,14.4,2.8,14.4);c.quadraticCurveTo(-4,14.4,-6.4,6.4);c.closePath();paint('#7a1430',K,1.8);c.save();c.clip();dot(3,14.6,5,'#ff7a8a',null,0,3.4);box(-6,5.4,18,3.1,'#fff');c.restore()
 line(-17.6,-4.4,-9,-3.6,K,3);for(const d of [0,1]){push(-3.6+d*12.6,-.6,d?.03:-.02);poly([-7,-4.6,5.8,-4.6,5,3.6,2.6,5,-3.8,5,-6.2,3.4],'#15151c',K,2);poly([-4.6,-3.2,-1.8,-3.2,-4,3,-5.4,2],'#ffffffaa');poly([-.6,-3.2,.8,-3.2,-1.6,3.8,-2.8,3.8],'#ffffff66');pop()}line(1.8,-3.6,4,-3.6,K,3)
 push(-2,-14,-.16);poly([-9.6,1.4,0,-23,9.6,1.4],PK,K,2.4);c.save();c.beginPath();c.moveTo(-9.6,1.4);c.lineTo(0,-23);c.lineTo(9.6,1.4);c.closePath();c.clip();for(let i=0;i<4;i++)poly([-14,-3-i*8,14,-9-i*8,14,-6-i*8,-14,0-i*8],GL);c.restore();dot(0,2,10.4,GD,K,2,3);dot(0,-23,4,'#fff',K,2);pop();pop()
 A.forEach(e=>hand(e[2],e[3],e.a,k))}
const KX=1440,KY=945,KR=152
function introOver(t){
 const RING=2.46,out=1-E(2.62,2.92,t);softBack(1-E(2.76,3.3,t))
 const air=t<1.32?sat((t-.86)/.46):1,X=mix(1830,KX,air),lift=t<1.32?150*4*air*(1-air)+(1-air)*-420:t<2.5?26*abs(sin((t-1.32)*5.6))*sat((t-1.62)/.1):26*abs(sin((2.5-1.32)*5.6))*(1-sat((t-2.5)/.12)),Y=KY-lift
 const sq=t>1.32?.2*exp(-9*(t-1.32))*cos((t-1.32)*22):-.05*sin(air*PI),thr=sat((t-1.52)/.12),k=KR/19
 const HY=Y-KR-37*k // the big heart rides on his palms until he throws it
 const w=t-1.64,sway=sin((t-1.64)*9)
 const hold=[[12.5,-33],[-12.5,-33]],open=[[25+2*sway,-19-3*sway],[-25+2*sway,-19+3*sway]],hs=hold.map((p,i)=>[mix(p[0],open[i][0],E(1.6,1.8,t)),mix(p[1]-3*sin(thr*PI),open[i][1],E(1.6,1.8,t))])
 const from=[KX,KY-KR-37*k-40]
 // hearts: one burst from the big heart, then a stream out of both open hands. The golden ring of light turns each one into confetti
 const kids=(front,conf)=>{for(let i=0;i<190;i++){const st=i>=80,b=st?1.7+.8*(i-80)/110:1.77+.05*rand(i),fr=(i%5)===0;if(fr!==front)continue;const q=t-b;if(q<0)continue
   const a=st?-PI/2+(i%2?1:-1)*(.1+1.35*rand(i*3+1)):TAU*rand(i*7+2),v=(st?1150:1500)*(.35+1.35*rand(i*5+3)),wx=i%3?1:1.9,sx=cos(a)<0?wx:1,o=st?[KX+(i%2?25:-25)*k,KY-KR-19*k]:from,e=(1-exp(-1.9*q))/1.9
   const at=q=>{const e=(1-exp(-1.9*q))/1.9;return[o[0]+v*cos(a)*1.25*sx*e+16*sin(q*5+i),o[1]+v*sin(a)*.82*e-46*q]}
   const p0=at(max(0,RING-b)),tm=max(b,RING+hypot(p0[0]-KX,p0[1]-(KY-KR))/3100),r=(17+38*rand(i*11+5)**1.6)*(fr?1.25:1)
   if(t<tm){if(conf)continue;const p=at(q),z=sat(q/.13);heart(p[0],p[1],r*z*(1+.08*sin(t*11+i)),.32*sin(q*4+i),floor(rand(i*13+2)*4))}
   else{if(!conf)continue;const u=t-tm,p=at(tm-b),fade=1-E(3.2,3.56,t);if(fade<=0)continue;push();alpha(fade);if(u<.2)lite(p[0],p[1],r*3.2,'#ffe08a',(1-u/.2)*.4);for(let j=0;j<3;j++){const ang=TAU*rand(i*3+j*17),s=130+260*rand(i+j*31),x=p[0]+s*cos(ang)*(1-exp(-3*u))/3*1.6,y=p[1]+s*sin(ang)*(1-exp(-3*u))/3*1.6+240*u*u;if(j===2&&i%3===0)star(x,y,r*.42,u*4+i);else{push(x,y,u*7+i+j,1,cos(u*13+i*2+j));box(-r*.32,-r*.17,r*.64,r*.34,CC[(i+j)%6],K,2,2);pop()}}pop()}}}
 kids(false,0)
 // the channel says thank you
 if(t>.86&&out>0){push();alpha(out);kaiBall(X,Y,KR,{hands:hs,sq,tilt:t<1.32?-.25*(1-air):.05*sway*E(1.6,1.8,t),shade:t<1.2?0:1,up:sat(lift/200)})
  if(t<1.8){const g=t<1.64?1:0,fly=w>0?w*500:0;const pop=w>0?sat(w/.14):0;if(pop<1)heart(X,HY+10-3*k*sin(thr*PI)-fly,(92+24*sin(sat((t-1.32)/.2)*PI))*(1+.5*pop),.04*sin(t*20),0)}
  const n=sat((t-1.34)/.16);if(n>0){push(KX,1000,0,n);box(-222,-30,444,62,'#171c50ee',GL,4,31);label('COUNTRIES BY KAI',0,2,43,'#fff',K,8,'center',F1);pop()}pop()}
 kids(true,0)
 // the comment
 const cd=1+.035*exp(-7*t)*cos(t*24)-.0,cy=100-14*E(.9,1.2,t)
 if(out>0){push(960,cy+165,0,cd*(1+.12*(1-out)));alpha(out);const L=-700;box(L+8,-151,1400,330,'#05031a77',null,0,44);box(L,-165,1400,330,'#ffffff',K,8,44)
  dot(L+118,-70,62,vert(-132,124,'#9a6af0','#6a34c8'),null);label('陽',L+118,-68,70,'#fff',null,0,'center',F2)
  label(ASKED.who,L+206,-96,52,'#23262f',null,0,'left',F2);label('commented on Zombie Watchtower',L+206,-36,38,'#5d6472',null,0,'left',F2)
  const s=88;c.font=s+'px '+F2;const w0=c.measureText(ASKED.say).width,w1=c.measureText('New year fortress').width,x0=-(w0+126)/2,m=E(.22,.62,t);box(x0-10,52,(w1+20)*m,58,'#ffe27a',null,0,12);label(ASKED.say,x0,78,s,'#101218',null,0,'left',F2);smiley(x0+w0+78,78,46);pop()}
 if(t>1.72&&out>0){const q=t-1.72,g=sat(q/.15);push(620,700,-.05+.012*sin(q*7),(1+.55*(1-g)**2)*(1+.1*(1-out)));alpha(g*out);c.font='230px '+F1;const wd=c.measureText('For you!').width;label('For you!',-70+7,12,230,K,K,46,'center',F1);label('For you!',-70,0,230,'#fff','#e8265c',40,'center',F1);label('For you!',-70,0,230,'#fff',null,0,'center',F1);heart(-70+wd/2+112,2,74*(1+.1*sin(q*13)),.12,0);pop()}
 // the ring of light and the glow that becomes the city's own light
 const rq=t-RING;if(rq>0&&rq<.62){push();alpha(1-sat(rq/.62));dot(KX,KY-KR,3100*rq,null,'#ffe9a0',34*(1-rq));dot(KX,KY-KR,3100*rq,null,'#ffffff',12);pop()}
 const gl=E(2.5,2.82,t)*(1-E(2.82,3.3,t));if(gl>0){push();alpha(.3*gl);box(0,0,1920,1080,'#fff');adding(()=>{alpha(.62*gl);box(0,0,1920,1080,'#ffb84a');box(0,0,1920,1080,'#5a3a20')});pop()}
 if(t>=RING){kids(false,1);kids(true,1)}
}
// ===================== The player: turns the story into pictures =====================
let S=null,S0={},START=[0],DUR=0,KB=[],bare=0,clean=0 // clean: vertical Shorts crop the sides, so only the boss bar stays
// a camera key is [t,x,y,zoom] or [t,'floor',dx,dy,zoom]: it then rides with that floor while the tower grows
const camKey=k=>typeof k[1]==='string'?(()=>{const p=at(k[1],0,0);return[p[0]+k[2],p[1]+k[3],k[4]]})():[k[1],k[2],k[3]]
const camAt=(ks,t)=>{let i=0;while(i<ks.length-1&&t>=ks[i+1][0])i++;const a=camKey(ks[i]);if(t<ks[0][0]||i===ks.length-1)return a;const b=camKey(ks[i+1]),u=E(ks[i][0],ks[i+1][0],t);return a.map((v,j)=>j===2?exp(mix(Math.log(v),Math.log(b[2]),u)):mix(v,b[j],u))}
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
const F1='Lilita'
// ---------- signs of this film: midnight enamel, gold edge, bulbs ----------
function plaque(x,y,w,h,col=['#33409a','#171c50']){box(x,y+6,w,h,'#06082288',null,0,18);box(x,y,w,h,vert(y,h,GL,GD,GK),K,5,18);box(x+7,y+7,w-14,h-14,vert(y,h,...col),K,3,12);c.save();c.beginPath();c.roundRect(x+9,y+9,w-18,h-18,10);c.clip();box(x,y,w,h*.42,'#ffffff1c');c.restore()}
const bulbs=(x,y,w,h,n=3.4,al=1)=>{const st=40,q=[];for(let u=x+20;u<x+w-10;u+=st)q.push([u,y],[u,y+h]);for(let v=y+22;v<y+h-10;v+=st)q.push([x,v],[x+w,v]);q.forEach(([u,v],i)=>{const o=(i+floor(T*n))%3;dot(u,v,6.4,o?'#fffbe0':'#8a6a3a',K,2.2);if(o)lite(u,v,24,'#ffd070',.55*al)})}
const mm=v=>String(v).padStart(2,'0')
const hudClock=lv=>{const m=lv.clk?lv.clk(T):lv.min0+sat(T/lv.dur);return m} // minutes before midnight, minus
function hud(lv,o){if(o<=0)return;if(!clean){push(18,-150*(1-o));plaque(8,26,512,104);const m=hudClock(lv);dial(64,78,40,m,{on:1});box(116,40,92,76,vert(40,76,'#fff2c4','#ffc23a'),K,3.4,10);label('LEVEL',162,56,19,'#7a2a12',null,0,'center',F1);label(lv.num,162,88,lv.num.length>2?35:48,'#d0246a',K,lv.num.length>2?4:7,'center',F1)
 c.font='33px '+F1;label(lv.title,222,63,min(33,33*282/c.measureText(lv.title).width),'#fff',K,7,'left',F1);label(S.count()+' / 25 COUNTRIES SAFE',223,100,23,GL,K,5,'left',F1);pop()
 push(0,-150*(1-o));const s=Math.ceil(max(0,-m*60)-1e-6),bk=BACKT>.5,stuck=lv.stuck?.(T);plaque(1512,26,382,104,bk?['#8a2464','#3a0f30']:undefined);label(bk?'TIME IS GOING BACK':'MIDNIGHT IN',1703,54,bk?25:24,bk?'#ffb0d8':GL,K,5,'center',F1);label(mm(floor(s/60))+':'+mm(floor(s%60)),1703,95,50,stuck&&T%1<.5?'#ff6a8a':'#fff',K,9,'center',F1);pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,74,['#a02a6a','#4a0f38']);label(b.name,1004,51,27,'#ffe0f0',K,6,'center',F1);box(646,70,716,16,'#1a0a22',K,3,7);if(h>.005)box(648,72,712*h,12,vert(72,12,'#ffc0e0',PK,'#b0125a'),null,0,5);pop()}}}
// between two levels a clock hand sweeps round and wipes the picture away. k 0..1 covered
function sweepWipe(k,side){if(k<=.001)return;const a0=-PI/2,q=sat(k)*TAU;c.save();c.beginPath();c.moveTo(960,540);if(side<0)c.arc(960,540,1300,a0,a0+q);else c.arc(960,540,1300,a0+TAU-q,a0+TAU);c.closePath();c.clip();box(0,0,1920,1080,vert(0,1080,'#1d2468','#0b0e30'));for(let i=0;i<60;i++){const a=i*TAU/60,b=i%5===0;line(960+(b?640:690)*cos(a),540+(b?640:690)*sin(a),960+740*cos(a),540+740*sin(a),b?GD:'#4a55a8',b?18:7)}for(const r of [770,610])dot(960,540,r,null,GD,r>700?22:4);for(let i=0;i<40;i++)star(rand(i+5)*1920,rand(i+50)*1080,6+8*rand(i),i,0);c.restore()
 const a=side<0?a0+q:a0+TAU-q;for(const e of (k<.999?[a]:[]))for(const [cl,w] of [[K,34],[GL,20]])line(960,540,960+1180*cos(e),540+1180*sin(e),cl,w);dot(960,540,46,GD,K,9)}
function levelCard(lv){if(T<.55&&lv.i>1)sweepWipe(1-sat((T-.08)/.44),1);if(T>2.7||lv.nocard)return;const q=sat((T-.36)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push(960,440,0,1+.6*(1-q)**2);alpha(q*f);const w=max(860,lv.title.length*46+140);box(-w/2,-190,w,360,'#0a0c30ee',K,8,34);box(-w/2+12,-178,w-24,336,null,GD,6,26);bulbs(-w/2,-190,w,360,6,q*f);label('11:'+(60+lv.min0),0,-116,70,CY,K,12,'center',F1);label('LEVEL '+lv.num,0,-12,132,GL,K,24,'center',F1);label(lv.title,0,104,min(70,(w-90)/lv.title.length*1.9),'#fff',K,14,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*240,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);adding(()=>{alpha(.5);poly([-22,-330,22,-330,120,66,-120,66],vert(-330,396,'#ffe08a00','#ffe08a66','#ffe08aaa'))});ball(n,0,18,54,i%2?-1:1,{mood:3,ns:1,gear:'@'+n});label(NAME[n],0,54,31,'#fff',K,8,'center',F1);pop()})}
function showNew(lv){for(const [t0,name,sub] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t);c.font='52px '+F1;const w=max(520,c.measureText(name).width+190);push(960,(lv.boss?216:190)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#c23a7a','#6a1446']);box(-w/2+16,-30,92,sub?66:54,GL,K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#8a1a52',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,GL,K,5,'left',F1);pop()}
 for(const [t0,text,good,wy] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t),under=(lv.show||[]).some(r=>r[0]<t0+1.9&&r[0]+2.6>t0);push(960,wy??(under?322:252)+(lv.boss?18:0),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+130;box(-w/2,-50,w,100,good?vert(-50,100,'#2fb08a','#146a56'):vert(-50,100,'#ff4f8a','#a01452'),K,7,50);box(-w/2+9,-41,w-18,82,null,'#ffffff66',3,41);label(text,0,2,64,'#fff',K,12,'center',F1);pop()}
 if(lv.qr){const [t0,t1,sd]=lv.qr;if(T>t0&&T<t1){const k=E(t0,t0+.4,T)*(1-E(t1-.35,t1,T));sd<0?qrCard(26,150,k,13,-1):qrCard(1386,150,k)}}}
function talk(lv){
 for(const [t0,n,text,len] of lv.lines||[]){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??54)-(p.air||0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);const fs=n==='old'?56:37;c.font=fs+'px '+F1;const w=c.measureText(text).width+52,bx=clean?clamp(X,w/2+232,1688-w/2):clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-50-fs/2,w,48+fs/2,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint(n==='old'?'#efe6ff':'#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],n==='old'?'#efe6ff':'#fff',K,5);box(a-14,-12,28,9,n==='old'?'#efe6ff':'#fff');label(text,0,-26-fs*.22,fs,'#2a1430',null,0,'center',F1);pop()}
}
// ---------- One picture ----------
const TV=(v,t,d)=>typeof v==='function'?v(t):v??d
function applyState(lv,t){ // the whole machine at one moment, worked out from the level
 T=t;L=lv.L;PR={};const n=lv.has||0;for(let i=1;i<FLS.length;i++)PR[FLS[i]]=i<=n?1:0;for(const k in lv.rise||{})PR[k]=E(lv.rise[k][0],lv.rise[k][0]+(lv.rise[k][1]??2.4),t);Object.assign(PR,lv.pr?.(t)||{})
 LP=TV(lv.lp,t,L<2?1:0);GLOWT=TV(lv.glow,t,1);BACKT=TV(lv.back,t,0);DAWN=TV(lv.dawn,t,0);CLK=lv.clk?lv.clk(t):(lv.min0??-15)+sat(t/lv.dur);CLKON=TV(lv.clkon,t,GLOWT);KA=TV(lv.key,t,0);GA=TV(lv.ga,t,t*.55);BELLQ=9;for(const r of lv.rings||[])if(t>=r)BELLQ=t-r
 PA=TV(lv.pend,t,L>10?.62*sin(t*1.9):0);DOORK=TV(lv.door,t,0);RNG=TV(lv.ring,t,L>=9?1:0);DOMEK=TV(lv.dome,t,0);MASTK=TV(lv.mast,t,L>11?1:0);XB=TV(lv.xb,t,1);CURT=TV(lv.curt,t,[0,0]);FLG=TV(lv.flg,t,L>8?1:0);DJ=TV(lv.dj,t,L>13?1:0);SHRED=TV(lv.shred,t,1);HANDPULL=TV(lv.jit,t,0);CRACKK=TV(lv.crack,t,0);SECH=TV(lv.sec,t,null);CUCK=TV(lv.cuck,t,0);HOLES=TV(lv.holes,t,[])}
function setup(i){const lv=(OLD?LV0:LV)[i],q=T;S={i,old:OLD,lv,tracks:{},Z:[],shots:[],kills:[],duels:[]};lv.duels=[]
 const JN=OLD?JOIN0:JOIN,crew=ALL.filter(n=>JN[n]<lv.i||(lv.news||[]).includes(n));S.crew=crew.filter(n=>!(lv.missing||[]).includes(n));applyState(lv,0);for(const n of S.crew)S.tracks[n]=track(n,lv)
 Object.assign(S,simulate(lv));lv.duels=S.duels;applyState(lv,0)
 S.count=()=>lv.count?.(T)??ALL.filter(n=>JN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const w=S.tracks[n]&&where(n);return w?{x:w.x,y:w.y,air:0}:null};T=q}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const d of S.duels){const q=T-d.t;if(q>=0&&q<.6)a+=(d.hero?7:3)*exp(-9*q)}if(rising())a+=3.2;return min(a,24)}
const gadgets=clockSide=>{for(const k in STN){const s=STN[k];if((s[0]==='clock')!==clockSide||!has(s[0])||L<(s[5]||0))continue;const [x,y]=stAt(k);push(x,y,0,s[3],1);THING[s[2]](k);pop()}}
function tower(lv,t,sil){const cl=rising()&&!lv.xray;if(cl){c.save();c.beginPath();c.rect(-3000,-6000,6000,6000);c.clip()}
 towerBack();gadgets(false);const top=[];if(!sil){lv.under?.(t);for(const n of S.crew){if(lv.hide?.(n,t))continue;const w=where(n),o=lv.look?.(n,t);if(OLD?w.fight&&w.fight.mv!=='horn'&&w.k==='act':inFight(w))continue;if(w.top)top.push([n,w,o]);else crewBall(n,w,o)}}
 lv.inside?.(t);towerFront();if(cl)c.restore();collar();pavilions();if(CURT[0])curtain(-1,CURT[0]);if(CURT[1])curtain(1,CURT[1]);clockAll();gadgets(true);if(L>=5&&!lv.nopup){const p=at('works',-106,-FH.works);hound(p[0],p[1],.105,{w:T*3+sin(T)*2,j:.3+.3*sin(T*2)})}lv.fit?.(t);for(const [n,w,o] of top)crewBall(n,w,o)}
function paint1(i,t){if(!S||S.i!==i||S.old!==OLD)setup(i);const lv=S.lv;c=ctxMain;applyState(lv,t);F=round(t*60)
 const cm=HCAM||camFor(lv,t);cam={x:cm[0],y:cm[1],z:cm[2]};if(!HCAM){cam.x+=4*sin(t*.5)/cam.z;cam.y+=3*sin(t*.63+1)/cam.z;cam.z*=1+(lv.punch?.(t)||0)}
 const q=shaking(lv);push(960,540,(lv.roll?.(t)??0));const rl=lv.roll?1.12:1;c.scale(rl,rl);c.translate(-960,-540);sky(lv.skyO?.(t)||{});lv.sky?.(t);skyline()
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,0,cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){ground();silh(lv,t);pop();pop();return}
 lv.far?.(t);hotel();SIGN=lv.L>15||lv.L===15&&t>89.2?'2027 STARTS NOW':'THE END OF 2026';cinema();lv.behind?.(t);metro(0);ground();lv.deep?.(t);street();drawHorde(0);metro(1);lv.back2?.(t);flagPole();flagLine(FLG,GLOWT);tower(lv,t);dome();drawHorde(1);drawFighters();lv.mid?.(t);drawShots();lv.front?.(t);pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 weather(lv.wx?.(t)||{});pop();lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((1-q*2)*.75);box(0,0,1920,1080,'#fff4e0');pop()}})
 if(BACKT>0){push();alpha(.16*BACKT);box(0,0,1920,1080,'#b02ab0');pop()}
 lv.over?.(t);if(bare)return;hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv);lv.last?.(t);if(lv.wrap!==0&&t>lv.dur-.45)sweepWipe(sat((t-lv.dur+.45)/.43),-1)}
let ctxMain=null
const evOf=(lv,i)=>{setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:[],kills:S.Z.filter(z=>z.tk>0&&z.tk<lv.dur).map(z=>[z.tk,z.how,0]).sort((a,b)=>a[0]-b[0]),duels:S.duels.map(d=>[d.t,d.mv,d.mv==='toss'?'toss':d.mv==='swat'?'pop':WPN[d.w].s,d.hits.length>1?d.hits[0]:0,d.hero?1:0]),build:Object.values(lv.rise||{}).map(r=>r[0]),rings:lv.rings||[],show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],knocks:(S.knocks||[]).map(k=>[k.t,k.wall&&k.tw<9?k.t+k.tw:0,k.t+.46*TFLY,k.t+k.dur-.5]),touch:(S.touch||[]).map(q=>[q[0],q[1],q[3]]),news:(lv.news||[]).length}}
const JOIN0={...JOIN};for(const n in JOIN0){const i=LV0.findIndex(l=>(l.news||[]).includes(n));JOIN0[n]=i<0?LV0.length-2:i}
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});LV0.forEach((lv,i)=>lv.i=i);DUR=START.at(-1);for(const n in JOIN){const i=LV.findIndex(l=>(l.news||[]).includes(n));JOIN[n]=i<0?LV.length-2:i}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();let q=t-START[i];const pre=q-(LV[i].intro||0);if(pre<0){const h=LV[i].hook[0];bare=1;SILO=null;HCAM=h[3].cam(0);OLD=1;try{paint1(h[0],h[1]+pre)}finally{bare=0;HCAM=null;OLD=0}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;introOver(q);ctx.restore();return}if(LV[i].intro){q=pre;const g=Math.round(pre*60)/60;if(abs(g-pre)<1e-6)q=g};if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;OLD=1;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null;OLD=0}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'new-year-fortress',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who]&&r.who!=='old')throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{hookev:(()=>{OLD=1;try{return lv.hook.map(h=>evOf(LV0[h[0]],h[0]))}finally{OLD=0}})(),start:START[i],intro:lv.intro,intro_sfx:lv.intro_sfx,dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};return evOf(lv,i)})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}

}
