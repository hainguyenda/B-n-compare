window.makeTankFilm=async(O={})=>{
const BASE=O.base??'lola/',KS=O.scale??1;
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
// ===================== Words this film shares =====================
// World units: the ground is y=0, up is minus, the convoy drives to the right.
const W=1920,H=1080,F1='Lilita',{ceil}=Math
let L=1,cam={x:0,y:0,z:1}
const GL='#ffe08a',GD='#e0a032',GK='#7a4a18',SV='#cfd8e2',SK='#76828f',WL='#c98f58',WD='#7a4a28'
// three flat tones each: light, middle, dark
const OL=['#a7b06c','#6c7a45','#3e4a30'],OD=['#8b9660','#566339','#323c28'],ST=['#b4c0cb','#77848f','#434f5b'],SD=['#7f8b98','#4d5864','#2c343e'],RU=['#e09a62','#a85c34','#5f3222'],HZ=['#ffe588','#f0b02e','#a8681a'],RE=['#f08a6a','#c8443a','#7a2430'],CO=['#d9d8cf','#a9a89f','#6f6e6c'],SA=['#e8cf94','#bd9a5c','#7a5f3c']
const lit=(h,k)=>{const n=parseInt(h.slice(1,7),16),f=v=>clamp(round(k>0?v+(255-v)*k:v*(1+k)),0,255);return'#'+((1<<24)|(f(n>>16)<<16)|(f(n>>8&255)<<8)|f(n&255)).toString(16).slice(1)}
const mixc=(a,b,u)=>{const p=parseInt(a.slice(1,7),16),q=parseInt(b.slice(1,7),16),f=s=>round(mix(p>>s&255,q>>s&255,sat(u)));return'#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)}
const mix3=(A,B,u)=>u<=0?A:u>=1?B:A.map((v,i)=>mixc(v,B[i],u))
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
// values over time. [t,value,ease]: ease of the way INTO this key. 0 smooth, 1 wind up then fast, 2 fast then settle with a small overshoot, 3 even
const EASE=[u=>u*u*(3-2*u),u=>u*u*u,u=>1+(u-1)**3*2.4+(u-1)**2*1.4,u=>u]
function kv(Q,t){if(t<=Q[0][0])return Q[0][1];for(let i=1;i<Q.length;i++)if(t<Q[i][0]){const a=Q[i-1][1],b=Q[i][1],u=EASE[Q[i][2]||0]((t-Q[i-1][0])/(Q[i][0]-Q[i-1][0]));return Array.isArray(a)?a.map((v,j)=>mix(v,b[j],u)):mix(a,b,u)}return Q.at(-1)[1]}
const rivets=(P,r=3.4,f='#d8dccb')=>{if(!INKP)for(let i=0;i<P.length;i+=2){dot(P[i],P[i+1]+1,r+1.3,'#00000055');dot(P[i],P[i+1],r,f,K,1.6)}}
const rowR=(x0,y0,x1,y1,n)=>{const P=[];for(let i=0;i<n;i++)P.push(mix(x0,x1,i/(n-1)),mix(y0,y1,i/(n-1)));return P}
const seam=(P,w=3.4)=>nib(P,w,K,.5)
const streak=(x,y,l,w=7)=>{if(!INKP)poly([x-w/2,y,x+w/2,y,x+w*.16,y+l,x-w*.2,y+l*.8],'#7a3a1e66')}
function hazard(x,y,w,h,s=26,o=0){if(INKP)return;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='#f2b42e';c.fillRect(x,y,w,h);for(let i=-h-s;i<w+s*2;i+=s*2)poly([x+i+o,y+h,x+i+s+o,y+h,x+i+s+h+o,y,x+i+h+o,y],'#2a2420');c.restore()}
// the patch of the squad: a sun with a gear round it. It belongs to nobody but this crew
function patch13(x,y,r,a=0){if(INKP)return;push(x,y,a);const P=[];for(let i=0;i<20;i++){const q=i*TAU/20,z=i%2?r:r*.8;P.push(z*cos(q-.09),z*sin(q-.09),z*cos(q+.09),z*sin(q+.09))}poly(P,'#f5a32a',K,max(2,r*.1));dot(0,0,r*.58,'#fff1c0',K,max(1.6,r*.08));label('13',0,r*.05,r*.72,'#b5352c',null,0,'center',F1);pop()}
// the yellow tag that decides what gets crushed
function tag(x,y,a=0,s=1,o={}){push(x,y,a,s);if(o.glow)lite(0,0,120,'#ffe25a',o.glow);if(o.str!==0)line(0,-46,0,-26,K,3);poly([-44,-14,-26,-30,26,-30,44,-14,44,34,-44,34],'#ffd42e',K,4.6);poly([-44,-14,-26,-30,26,-30,44,-14,38,-12,24,-24,-24,-24,-38,-12],'#fff1a0');dot(0,-19,5,'#3a2a20',K,2);box(-38,-7,76,30,'#c8302c',K,2.6,3);label('SCRAP',0,9,25,'#fff6d8',null,0,'center',F1);pop()}
// dust, mud and sparks are functions of time: any frame can be drawn on its own
function kick(t,x,y,col,n=7,w=90,up=60,s=1,sd=0){for(let i=0;i<n;i++){const q=(t*1.25+i/n+rand(i+sd)*.3)%1;puff(x-w*q-20*rand(i*3+sd),y-8-up*q*(.5+.7*rand(i+sd*2)),(34+64*q)*s,i+sd,.5*(1-q)*(col?1:1),col)}}
function clods(t,x,y,d,n,col,v=420,sd=0,ink=3){for(let i=0;i<n;i++){const l=.5+.35*rand(i+sd),q=((t/l+rand(i*7+sd))%1)*l,a=-PI/2+(d||2.4*(rand(i*9+sd)-.5))*(.35+.8*rand(i*3+sd)),z=v*(.5+.6*rand(i*5+sd)),X=x+cos(a)*z*q,Y=y+sin(a)*z*q+900*q*q;if(Y<y+6)dot(X,Y,(4+6*rand(i+sd))*(1-q/l*.3),col,K,ink)}}
function sparks(x,y,q,n=12,v=520,sd=0,col='#ffd36a'){if(q<0||q>.55)return;for(let i=0;i<n;i++){const a=rand(i+sd)*TAU,z=v*(.3+.7*rand(i*3+sd)),f=p=>[x+cos(a)*z*p,y+sin(a)*z*p*.8+700*p*p],A=f(max(0,q-.04)),B=f(q);line(...A,...B,col,5*(1-q/.55)+1);line(...A,...B,'#fffbe0',2.4*(1-q/.55))}if(q<.12)lite(x,y,170,'#ffe08a',1-q/.12)}
function bits(x,y,q,n,draw,v=520,sd=0,life=1.3,a0=-PI,a1=0){if(q<0||q>life)return;for(let i=0;i<n;i++){const a=mix(a0,a1,(i+.5*rand(i+sd))/n),z=v*(.55+.6*rand(i*3+sd)),X=x+cos(a)*z*q,Y=min(-6,y+sin(a)*z*q+980*q*q);push(X,Y,q*(5+9*rand(i+sd))*(i%2?1:-1)*(Y>=-6?0:1),1);alpha(1-E(life-.3,life,q));draw(i);pop()}}
// ---------- the crew ----------
Object.assign(HOLD,{wheel:()=>[[25,-4+4*sin(T*5)],[25,8-4*sin(T*5)]],radio:(sd)=>[[24,-3+1.5*sin(T*11+sd)],[-15,-13]],sack:()=>[[15,-27],[-13,-27]],grab:()=>[[30,2],[28,10]],rip:()=>[[33+2*sin(T*34),-4],[31+2*sin(T*34),6]],hang:()=>[[9,-33],[-8,-33]],tagup:()=>[[20,-31],[-21,10]]})
let held=function(a,sd){if(['hammer','wrench','tea','lantern','tray','bucket','pot','saw','shovel'].includes(a)){push(8,0);tool(a,undefined,sd);pop()}else if(['crate','plank','log','ice','scope'].includes(a))tool(a,undefined,sd);else if(a==='sack'){push(0,-34,.05*sin(T*8+sd));sack(0,0,.62);pop()}else if(a==='tagup')tag(22,-54,.1*sin(T*6),.62,{glow:.35})}
function sack(x,y,s=1,a=0){push(x,y,a,s);blob([-34,-18,-10,-24,30,-22,38,0,30,22,-8,24,-36,18,-40,0],'#d8cdb4',K,4.4,.45);poly([-36,8,34,8,30,22,-8,24,-36,18],'#a8987c88');box(-20,-10,40,18,'#8b8f98',K,2.4,2);label('CEMENT',0,0,11,'#fff',null,0,'center',F1);pop()}
// n who, (x,y) where it touches the floor, d which way. o: r, act or hands (two points of the world), was+k (coming from another act), mood, run, air, tilt
function crew(n,x,y,d=1,o={}){const r=o.r??27,k=r/19,sd=ALL.indexOf(n),run=o.run||0,act=o.act||0,step=T*15+sd*1.7;let air=o.air||0;if(act==='cheer')air+=15*abs(sin(T*6+sd))
 const hop=(abs(sin(step))*7*run+air)*k,cy=y-r-hop,cx=x,get=a=>(a&&HOLD[a]?HOLD[a](sd):o.mood===1?HOLD.scared(sd):run?[[20+3*sin(step),8-7*sin(step)],[-20+3*sin(step),8+7*sin(step)]]:IDLE(sd)).map(([u,v])=>[u*d*k,v*k])
 let Hn=o.hands?o.hands.map(([u,v])=>{const X=u-cx,Y=v-cy,l=hypot(X,Y),m=39*k;return l>m?[X*m/l,Y*m/l]:[X,Y]}):get(act);if(o.k!==undefined&&o.k<1){const B=get(o.was);Hn=Hn.map((h,i)=>{const a0=atan2(B[i][1],B[i][0]),a1=a0+da(atan2(h[1],h[0]),a0),a=mix(a0,a1,o.k),l=mix(hypot(...B[i]),hypot(...h),o.k);return[l*cos(a),l*sin(a)]})}
 const A=[0,1].map(i=>arm(n,i,cx,cy,k,[cx+Hn[i][0],cy+Hn[i][1]],[.35*clamp(Hn[i][0]/12,-1,1),1]))
 ball(n,x,y,r,d,{run,gear:'@'+n,mood:act==='cheer'?3:o.mood||0,air,tilt:(o.tilt||0)+(act==='rip'?-.3*d:0),ns:o.ns})
 if(act){push(cx,cy,(o.tilt||0)*.6,k*d,k);held(act,sd);pop()}
 A.forEach(e=>hand(e[2],e[3],e.a,k))}
// ===================== Hats of the crew: home caps and army surplus =====================
const HATN={ph:['tanker','#8a5a34'],vn:['cone','#f0d898'],in:['turb','#f5a03a'],us:['helm','leaf','#3f6fc8'],kr:['helm','#5aa88a','#ffffff'],gb:['peak','#3c4f6e','#c8303a'],br:['helm','leaf','#ffd24a'],de:['gog','#4a4f5c'],ng:['beret','#2f9a5a'],it:['chef','#ffffff'],ca:['ush','#8a4a34'],fr:['beret','#3a4a8a'],mx:['wide','#c8803a','#e8404a'],id:['helm','#e8404a','#ffffff'],pl:['ush','#6f7d92'],au:['wide','#a8743f','cork'],se:['tuque','#2f6fb8','#ffd24a'],jp:['band','#ffffff'],ar:['cap','#7ac0f0'],th:['helm','#6a5ac8','#e8404a'],co:['wide','#f4e6c0','#3a3440'],tr:['fez','#c8303a'],za:['tanker','#3f7a5a'],eg:['nem','#2f6fb8'],sa:['scarf','#ffffff']}
function armyHat(n,d,a){const [k,co,c2]=HATN[n]||['helm',OL[1]];push(0,0,a-d*.04,d,1);let lx=11,ly=-17
 const dk=lit(co,-.24),lt=lit(co,.35)
 if(k==='hard'){c.beginPath();c.moveTo(-17,-9);c.bezierCurveTo(-18,-31,18,-33,18,-11);c.closePath();paint(vert(-30,22,lt,co,dk),K,2.3);curve([-19,-8,2,-12,24,-12],K,7);curve([-19,-8,2,-12,24,-12],dk,3.6);curve([-4,-27,-6,-20,-6,-12],dk,2.6);if(c2==='*')star(-3,-21,5,0,0);else if(c2==='+'){box(-8,-22,9,3,'#fff');box(-5,-25,3,9,'#fff')}else if(c2==='^')pathL([-10,-17,-5,-24,0,-17],GD,2.4);else if(c2)box(-14,-17,22,4,c2)}
 else if(k==='cone'){poly([-24,-8,0,-30,24,-10],grad(-20,-28,40,20,'#fff0c0',co,'#b98a44'),K,2.2);curve([-24,-8,0,-5,24,-10],K,3);for(let i=-2;i<3;i++)line(i*8,-9,0,-28,'#8a5f2c88',1.2);lx=10;ly=-15}
 else if(k==='bowl'){c.beginPath();c.arc(1,-14,13,PI,TAU);c.closePath();paint(co,K,2.3);box(-17,-16,37,5,co,K,2,2.5);box(-12,-20,26,4,'#c8404a')}
 else if(k==='gog'){c.beginPath();c.arc(0,-9,17,PI,TAU);c.closePath();paint(vert(-26,18,lt,co),K,2.3);curve([-17,-10,0,-15,19,-12],K,7);curve([-17,-10,0,-15,19,-12],'#8a5228',3.6);for(const x of [0,12]){dot(x,-16,5.6,GD,K,2);dot(x,-16,3.4,'#8fe0ff')}lx=-9;ly=-20}
 else if(k==='turb'){blob([-18,-9,-17,-24,0,-31,17,-25,19,-11,0,-14],co,K,2.3,.6);curve([-15,-13,0,-22,17,-15],lt,2.6);curve([-13,-21,2,-27,14,-23],lt,2.2);lx=5;ly=-23}
 else if(k==='nem'){blob([-17,-8,-15,-26,2,-29,17,-22,19,-9,4,-13],GL,K,2.3,.4);for(let i=0;i<4;i++)curve([-14+i*9,-9,-12+i*9,-20,-7+i*7,-27],co,3.2);poly([-17,-8,-24,8,-14,10,-10,-7],GL,K,2);pathL([-20,0,-12,2],co,2.6)}
 else if(k==='chef'){blob([-14,-13,-18,-27,-8,-35,2,-38,12,-35,19,-26,14,-13],vert(-37,26,'#ffffff','#d9dfee'),K,2.2);box(-14,-17,29,7,'#fff',K,2.1,2);ly=-14}
 else if(k==='tuque'){c.beginPath();c.arc(0,-12,16,PI,TAU);c.closePath();paint(co,K,2.3);box(-18,-15,37,7,c2||'#fff',K,2,3);dot(0,-30,6,c2||'#fff',K,2)}
 else if(k==='band'){curve([-18,-8,0,-16,19,-10],K,9);curve([-18,-8,0,-16,19,-10],co,5.2);poly([-17,-9,-31,-15,-29,-5],co,K,1.9);poly([-17,-8,-28,1,-22,5],co,K,1.9);ly=-15}
 else if(k==='feath'){curve([-18,-8,0,-16,19,-10],K,9);curve([-18,-8,0,-16,19,-10],GD,5);for(let i=-2;i<3;i++){push(i*5-3,-15,i*.26);blob([0,0,-6,-14,0,-27,6,-14],[co,'#ffd24a','#3f8ae0','#ffd24a',co][i+2],K,2,.7);pop()}ly=-14}
 else if(k==='cap'){c.beginPath();c.arc(0,-11,16,PI,TAU);c.closePath();paint(co,K,2.3);poly([8,-13,27,-10,26,-6,6,-8],dk,K,2);dot(0,-27,2.6,lt,K,1.4);lx=6;ly=-19}
 else if(k==='wide'){c.beginPath();c.ellipse(1,-11,27,6.4,-.04,0,TAU);paint(co,K,2.3);blob([-11,-12,-10,-27,1,-31,12,-27,13,-12],co,K,2.3,.5);curve([-11,-15,1,-18,13,-15],c2&&c2!=='cork'?c2:'#7a4726',4);if(c2==='cork')for(let i=-2;i<3;i++){const q=2*sin(T*6+i);line(1+i*11,-7,1+i*11+q,1,K,1.6);box(-2+i*11+q,0,6,6,'#e0b070',K,1.5,1)}lx=7;ly=-21}
 else if(k==='fez'){poly([-11,-12,-9,-32,11,-32,14,-12],co,K,2.3);curve([1,-32,-12,-32,-15,-20],GD,2.6);dot(-15,-19,2.6,GD,K,1.4);lx=5;ly=-20}
 else if(k==='scarf'){blob([-18,-7,-17,-25,0,-30,17,-24,19,-9,2,-12],co,K,2.3,.5);poly([-17,-8,-26,12,-15,15,-10,-6],co,K,2);curve([-17,-14,0,-19,18,-14],K,5.4);curve([-17,-14,0,-19,18,-14],'#3a3440',3);ly=-19}
 else if(k==='beret'){blob([-18,-12,-15,-24,4,-28,21,-20,15,-11,-2,-15],co,K,2.3,.6);line(2,-27,3,-33,K,3);lx=9;ly=-16}
 else if(k==='helm'){c.beginPath();c.moveTo(-19,-7);c.bezierCurveTo(-21,-33,19,-35,20,-10);c.quadraticCurveTo(2,-15,-19,-7);c.closePath();paint(vert(-32,26,OL[0],OL[1],OL[2]),K,2.4);c.save();c.clip();for(let i=-3;i<5;i++){line(-22+i*9,-4,-8+i*9,-34,'#2c35204d',1.3);line(-8+i*9,-4,-22+i*9,-34,'#2c35204d',1.3)}curve([-20,-10,0,-18,21,-13],c2||co,4.6);c.restore();curve([-22,-6,0,-14,24,-9],K,5.6);curve([-22,-6,0,-14,24,-9],OL[2],2.8);if(co==='leaf')for(const [x,y,r] of [[-9,-26,-.5],[1,-30,.1],[10,-26,.6]]){push(x,y,r);blob([0,4,-5,-4,0,-13,5,-4],'#7fae4a',K,1.7,.7);pop()}}
 else if(k==='tanker'){blob([-22,-11,-13,-13,-12,6,-19,10,-25,1],dk,K,2.2,.5);c.beginPath();c.moveTo(-19,-7);c.bezierCurveTo(-21,-33,19,-35,20,-10);c.quadraticCurveTo(2,-15,-19,-7);c.closePath();paint(vert(-32,26,lt,co,dk),K,2.4);c.save();c.clip();for(const x of [-9,1,11]){c.beginPath();c.moveTo(x-5,-6);c.quadraticCurveTo(x-3,-24,x*.6+1,-36);paint(null,K,7);paint(null,lt,3.8)}c.restore();curve([-21,-6,0,-14,23,-9],K,6);curve([-21,-6,0,-14,23,-9],'#e8b04a',3)}
 else if(k==='ush'){box(-19,-18,39,9,lt,K,2.3,4);c.beginPath();c.moveTo(-15,-17);c.bezierCurveTo(-15,-33,17,-33,17,-17);c.closePath();paint(co,K,2.3);blob([-22,-12,-12,-13,-11,6,-18,9,-24,1],lt,K,2.2,.5);star(2,-14,4,0,0)}
 else if(k==='peak'){blob([-20,-16,-15,-29,2,-33,22,-25,19,-13],vert(-33,20,lt,co,dk),K,2.3,.5);box(-17,-16,36,6,c2||'#c8303a',K,2,1.5);poly([6,-11,27,-8,25,-3,8,-6],'#22232c',K,2);dot(5,-20,3.6,'#ffd24a',K,1.6)}
 pop()}
{const g0=gear;gear=(k,d,a=0)=>k[0]==='@'?armyHat(k.slice(1),d,a):g0(k,d,a)}
// ===================== The garrison that nobody sent home: zombies in army surplus =====================
// kinds: 0 private with a net helmet · 1 cook with a ladle and a pot hat · 2 signaller with a radio on the back · 3 tyre man, wide and heavy · 4 parade drummer
const ZS2=[['#b9cfa0','#86a47c','#4f6a58'],['#d6c79a','#ab9a70','#6a5f4c'],['#a9c6d0','#7795a6','#465c70'],['#c6b6d0','#937fa4','#574a6c']]
const ZC2=[['#9aa468','#65713f','#39442b'],['#c8ab78','#94794f','#574531'],['#8c98a6','#5b6878','#343f4c'],['#b08a68','#7c5a42','#48332a']]
// pose: walk, run, push (hands stay on q.at), hang (hands hold q.at, feet dangle), fly, wade (in mud to the belt), look (up), sit
// o.at = the point both hands hold, in the zombie's own units
function zed(k,v,ph,pose,o={}){const sk=ZS2[(v+k)&3],cl=k===1?['#f4efe2','#cfc8b8','#8f897e']:k===4?['#e07a5a','#b0443a','#6a2630']:ZC2[v&3],a=ph*TAU,is=p=>pose===p,big=k===3
 const walk=is('walk')||is('wade'),run=is('run'),psh=is('push'),hg=is('hang'),fl=is('fly'),sit=is('sit'),look=is('look')
 const bob=walk?-3*abs(sin(a)):run?-7*abs(sin(a)):0,lean=run?.2:psh?.3:walk?.07+.03*sin(a):fl?-.2:hg?.05*sin(a):.02,hipY=-40,wd=big?1.3:1
 push(0,bob,0,big?1.16:1);const hx=0,hy=hipY+(sit?20:0)
 // legs: feet stay flat on the ground while they carry
 const foot=i=>{const q=a+(i?PI:0);if(fl)return[18*cos(a*2+i*2)+(i?14:-10),hipY+34+10*sin(a*2+i)];if(hg)return[(i?10:-6)+7*sin(a+i*2),hipY+40];if(sit)return[40+6*i,-4];if(psh)return[-18+26*sin(q),min(0,-13*cos(q))];if(run)return[34*sin(q),min(0,-24*cos(q))];if(walk)return[20*sin(q),min(0,-11*cos(q))];return[i?13:-11,0]}
 const leg=i=>{const [u,w]=foot(i),q=limb(hx+(i?8:-7)*wd,hy,u,w-9,20,20,[1,.1],[10*wd,8,7],i?cl:mix3(cl,['#22262c','#22262c','#22262c'],.3),{leg:1,ink:3.4,crease:0});push(q[2],q[3]+9,fl||hg?.5:max(-.5,min(0,w*.03)));blob([-10,-13,5,-14,9,-8,21,-5,20,2,-11,2],'#4a3a30',K,3.2,.4);line(-9,1,19,1,'#8a7260',2.4);pop()}
 if(!is('wade')){leg(0);leg(1)}
 push(hx,hy,lean)
 const sh=[2,-40],at=o.at?(()=>{const bs=big?1.16:1,X=o.at[0]/bs-hx,Y=(o.at[1]-bob)/bs-hy,C=cos(-lean),Z=sin(-lean);return[X*C-Y*Z,X*Z+Y*C]})():null
 const hnd=i=>at&&(psh||hg)?[at[0]+(hg?(i?7:-7):0),at[1]+(i?-8:10)]:fl?[(i?34:-34)+5*sin(a*3),-66-8*cos(a*3+i)]:run?[36+6*sin(a+i*PI),-34-9*cos(a+i*PI)]:is('wade')?[40+5*sin(a+i*PI),-40+5*cos(a+i*PI)]:look?[20,-20+i*6]:sit?[26,-12]:[28+12*sin(a+i*PI),-22-5*cos(a+i*PI)]
 const armZ=(i,ink=3.4)=>{const [u,w]=hnd(i),e=limb(sh[0]+(i?6:-4)*wd,sh[1]+6,u,w,21,20,i?[.1,1]:[-.1,1],[8.4*wd,7,6],i?cl:mix3(cl,['#22262c','#22262c','#22262c'],.3),{ink,crease:0});push(e[2],e[3],hg?-PI/2:e.a);dot(4,0,8.6,sk[1],K,3,7.6);for(const q of [-1,0,1])line(8,q*4.4,psh||hg?12:15,q*5.6,K,6.6),line(8,q*4.4,psh||hg?11:14,q*5.6,sk[0],3.4);pop();return e}
 if(k===2){box(-38,-52,24,42,'#56624a',K,3.6,3);box(-34,-46,16,10,'#1d2a24',K,2,1);dot(-26,-26,4,'#ff6a4a',K,2);line(-32,-52,-40+3*sin(a),-104,K,3.4);dot(-40+3*sin(a),-104,3.4,'#ff6a4a',K,1.8)}
 if(k===4){push(-6,-16);pop()}
 const e0=armZ(0)
 // coat
 cel([-17*wd,-46,15*wd,-48,21*wd,-18,17*wd,7,-16*wd,7,-22*wd,-16],cl,{sh:9,hi:4,ink:3.8,sm:.5});line(-19*wd,-5,19*wd,-5,K,8);line(-19*wd,-5,19*wd,-5,'#4a3426',4.4);box(1,-9,8,8,GD,K,1.8,1);if(k!==1)box(-15*wd,-30,12,11,cl[2],K,2,2);else{poly([-10,-34,12,-34,16,6,-12,6],'#fff',K,2.6);dot(6,-14,5,'#a8503a')}
 if(big){dot(0,-34,31,null,K,21,15);dot(0,-34,31,null,'#3b3f48',14,15);dot(0,-37,31,null,'#6d7480',3,13)}
 // head: a long loose jaw under a small skull, one bulging eye
 const tl=look?-.5:fl?-.35+.2*sin(a):psh?-.06+.05*sin(a*2):hg?-.3:.06*sin(a);push(8,-52,tl-lean*.5)
 blob([-20,-8,-19,-31,0,-42,20,-34,24,-17,33,-4,27,12,6,15,-12,8],radial(0,-12,40,...sk),K,4,.52);blob([2,1,14,-2,29,-1,29,6,15,11+2*sin(a),4,8],'#41151e',K,2.6,.5);for(const u of [6,15])poly([u,-1,u+7,-1,u+3.6,6],'#fff3c0',K,1.5);poly([20,9,26,8,23,1],'#fff3c0',K,1.5)
 dot(7,-18,9.6,'#fff8dc',K,3);dot(22,-17,6,'#fff8dc',K,2.8);const gz=look?[1,-4]:[3,1];dot(7+gz[0],-18+gz[1],3.1,'#3a1420');dot(22+gz[0]*.6,-17+gz[1]*.7,2.2,'#3a1420');if(!fl){line(-3,-29,14,-25,K,4);line(18,-25,28,-28,K,3.6)}pathL([-13,-4,-8,2,-12,7],sk[2],2.6)
 // on the head
 if(k===0||k===2){c.beginPath();c.moveTo(-24,-20);c.bezierCurveTo(-26,-58,26,-60,29,-27);c.quadraticCurveTo(4,-34,-24,-20);c.closePath();paint(vert(-56,36,...OL),K,3.8);c.save();c.clip();for(let i=-3;i<5;i++){line(-24+i*11,-16,-8+i*11,-58,'#242c1d55',1.8);line(-8+i*11,-16,-24+i*11,-58,'#242c1d55',1.8)}c.restore();curve([-28,-18,3,-31,34,-25],K,7);curve([-28,-18,3,-31,34,-25],OL[2],3.6);if(v&1){push(-4,-50,-.3);blob([0,5,-6,-5,0,-17,6,-5],'#86b04e',K,2,.7);pop()}if(k===2){curve([-20,-12,-25,-36,2,-52],K,5);dot(-20,-10,7,'#2c343e',K,2.6)}}
 else if(k===1){poly([-22,-22,-18,-50,22,-52,27,-27],hor(-22,50,SV,SK,'#56636f'),K,3.8);curve([-22,-24,2,-31,28,-28],K,3);curve([-20,-46,0,-64,24,-48],K,3.4)}
 else if(k===3){poly([-22,-22,-20,-34,24,-38,27,-26,2,-30],'#b5392f',K,3.2);poly([-20,-26,-34,-30,-32,-18],'#b5392f',K,2.6)}
 else{poly([-15,-26,-18,-66,20,-70,24,-32],vert(-68,42,'#e07a5a','#b0443a','#6a2630'),K,3.8);poly([8,-29,36,-28,34,-22,8,-24],'#22232c',K,2.6);line(-17,-44,22,-49,GD,5);blob([0,-68,-7,-84,2,-94,9,-82,5,-68],'#fff',K,2.6,.6)}
 pop()
 if(k===4){dot(16,-4,20,'#e8dcc0',K,3.6,9);poly([-4,-4,36,-4,33,20,-1,20],'#b0443a',K,3.6);pathL([-2,-2,6,18,14,-2,22,18,32,-2],GL,2.4)}
 const e1=armZ(1);if(k===1&&!psh&&!hg&&!fl){push(e1[2],e1[3],-.9);line(-4,0,34,0,K,7);line(-4,0,34,0,SV,3.4);dot(40,0,9,SV,K,3,7);pop()}
 pop();pop()}
// one zombie that lives in the world. s: {k,v,d,x(t),y(t),pose(t) -> [name,phase,at], out:{t,vx,vy,spin}}
const ZV=72 // one full step is this many units, so feet do not slide
function zput(z,t){const S=z.s||1;if(z.in!==undefined&&t<z.in)return;if(z.out&&t>=z.out.t){const q=t-z.out.t,x=z.x(z.out.t)+z.out.vx*q,y0=z.y?z.y(z.out.t):0,y=y0-z.out.vy*q+900*q*q;if(y>260||q>2.4)return;const land=(z.out.fl??1e9);if(y>land&&q>.2){push(x,land,1.45*z.d);c.scale(z.d*S,S);zed(z.k,z.v,.2,'sit');pop();return}push(x,y-46*S,z.out.spin*q);push(0,46*S,0,z.d*S,S);zed(z.k,z.v,t*1.6,'fly');pop();pop();return}
 const [p,ph,at]=z.pose(t),x=z.x(t),y=z.y?z.y(t):0;if(abs(x-cam.x)>1150/cam.z+120)return;if(p!=='hang'&&p!=='wade'&&!z.ns)dot(x,y+2,30*S,'#0f0a2e55',null,0,6*S);push(x,y,z.a?z.a(t):0,z.d*S,S);zed(z.k,z.v,ph,p,{at:at&&[(at[0]-x)/S*z.d,(at[1]-y)/S]});pop()}
// ===================== The road: Yard 13, the drowned fields, the salt desert =====================
const par=(p,fn)=>{push(cam.x*(1-p),cam.y*(1-p)*.6);fn();pop()} // a layer p: 1 = the ground, 0 = the sky
const seeX=(x,m=300,p=1)=>{const q=x-cam.x*p;return abs(q)<1000/cam.z+m}
function skyBox(...co){box(0,0,1920,1080,vert(0,1080,...co))}
function cloudBar(x,y,w,f,s=1){blob([x,y,x+w*.18,y-26*s,x+w*.42,y-15*s,x+w*.6,y-34*s,x+w*.86,y-12*s,x+w,y,x+w*.5,y+9*s],f,null,0,.5)}
// old army things that stand about. (0,0) = middle on the ground. k: 0 canvas truck, 1 small open car, 2 hull without tracks, 3 tail of a helicopter, 4 wheel stack
function wreck(k,x,y,s=1,d=1,sd=0,a=0){push(x,y,a,d*s,s);const T3=[OD,RU,ST,SA][sd&3]
 const tyre=(u,w,r,flat)=>{dot(u,w,r,'#2b2e36',K,5,flat?r*.82:r);dot(u,w,r*.55,T3[1],K,4);dot(u,w,r*.18,K)}
 if(k===0){cel([-170,-40,-170,-66,140,-66,140,-40],SD,{ink:4,sh:8});cel([-176,-66,-170,-176,-150,-190,20,-190,34,-176,34,-66],mix3(T3,CO,.25),{ink:5,sh:24,hi:10});if(!INKP){for(let i=0;i<4;i++)nib([-146+i*46,-186,-152+i*46,-130,-148+i*46,-68],4);poly([-110,-120,-70,-132,-60,-92,-96,-86],'#00000044',K,3)}cel([40,-66,40,-150,64,-164,106,-160,126,-112,168,-104,172,-66],T3,{ink:5,sh:16,hi:8,over(){streak(70,-100,34);streak(140,-96,26)}});poly([60,-148,96,-148,110,-114,60,-114],'#26323c',K,4);poly([64,-144,80,-144,70,-118,64,-118],'#5b7180');dot(164,-86,8,'#c8ccc4',K,3);tyre(-120,-28,28,1);tyre(-54,-28,28);tyre(120,-28,28,sd&1)}
 else if(k===1){cel([-96,-34,-98,-70,-20,-74,-10,-58,20,-58,34,-84,92,-78,98,-34],T3,{ink:5,sh:14,hi:7,over(){streak(-60,-64,26)}});line(30,-82,16,-128,K,8);line(30,-82,16,-128,SK,4);box(-64,-98,30,32,'#4a3a30',K,4,6);tyre(-58,-22,24);tyre(62,-22,24,1);dot(92,-62,7,'#c8ccc4',K,3)}
 else if(k===2){cel([-150,-14,-166,-60,-120,-100,70,-104,150,-66,140,-14],T3,{ink:5,sh:20,hi:9,over(){streak(-60,-90,44);streak(40,-90,30);seam([-120,-62,0,-58,140,-62])}});cel([-70,-100,-60,-146,20,-150,44,-102],T3,{ink:5,sh:16,hi:7});line(34,-128,150,-150,K,20);line(34,-128,150,-150,T3[1],11);for(let i=0;i<5;i++)dot(-110+i*54,-16,19,SD[1],K,4)}
 else if(k===3){cel([-30,0,-46,-60,10,-90,190,-150,206,-214,236,-214,238,-132,60,-34,40,0],T3,{ink:5,sh:18,hi:8,over(){streak(60,-90,36)}});push(222,-190,.5);box(-4,-62,8,124,SK,K,3,3);box(-62,-4,124,8,SK,K,3,3);dot(0,0,9,SD[1],K,3);pop();poly([-26,-52,10,-76,20,-46,-12,-30],'#26323c',K,4)}
 else for(let i=0;i<3+(sd%3);i++){const u=i%2?6:-4;dot(u,-16-i*26,44,'#2b2e36',K,4.6,17);dot(u,-20-i*26,24,'#15171c',K,3,8)}
 pop()}
function heap(x,y,w,h,f,sd=0,ink=0){const P=[x-w/2,y+6];for(let i=0;i<=12;i++){const u=i/12;P.push(x-w/2+w*u,y-h*pow(sin(PI*(.06+.88*u)),.9)*(.74+.32*rand(sd*9+i)))}P.push(x+w/2,y+6);poly(P,f,ink?K:null,ink)}
function craneFar(x,y,s,f){push(x,y,0,s);line(0,0,0,-360,f,16);line(0,-350,220,-410,f,12);line(0,-350,-90,-320,f,12);line(0,-420,220,-410,f,4);line(0,-420,0,-350,f,8);line(200,-404,200,-250,f,4);dot(200,-240,16,f);pop()}
function fenceY(x0,x1,gap){for(let x=x0;x<x1;x+=130){if(gap&&x>gap[0]&&x<gap[1])continue;if(!seeX(x))continue;const u=x+130;box(x-7,-176,14,178,SD[1],K,4,2);if(gap&&u>gap[0]&&u<gap[1])continue;c.save();c.beginPath();c.rect(x,-166,130,150);c.clip();for(let i=-2;i<9;i++){line(x+i*22,-166,x+i*22+80,-10,'#3c4650',3);line(x+i*22+80,-166,x+i*22,-10,'#3c4650',3)}c.restore();line(x,-168,u,-168,K,10);line(x,-168,u,-168,SK,5);curve([x,-190,x+30,-204,x+65,-188,x+100,-206,u,-190],K,4)}}
const LAND={
 yard:{sky(){skyBox('#2b3a5c','#6a5a78','#e08a5a','#ffcf7a');push(960-cam.x*.03,0);dot(430,640,300,'#ffe9a855');dot(430,640,170,'#fff3c8');pop();lite(1390-cam.x*.03,640,620,'#ffb45a',.6);for(let i=0;i<5;i++)cloudBar(-200+i*470-cam.x*.05,150+70*(i%3),420,i%2?'#a8687a88':'#f0a07a88',1)},
  far(){par(.25,()=>{for(let i=-4;i<7;i++)heap(i*520,40,760,250+90*rand(i+9),'#7a5a6e',i);craneFar(-500,-40,1.1,'#6a4c62');craneFar(900,-30,1.3,'#6a4c62')});par(.5,()=>{for(let i=-5;i<9;i++)heap(i*430+60,30,620,190+80*rand(i+30),'#5a4258',i+20);for(let i=-6;i<12;i++)if(seeX(i*300,300,.5))poly([i*300,-130,i*300+70,-176,i*300+150,-150,i*300+170,-90,i*300,-90],'#4c384e')})},
  mid(){for(let i=-6;i<9;i++){const x=i*390-60;if(!seeX(x,420)||(x>-420&&x<520))continue;for(let j=0;j<2+(rand(i+50)>.5?1:0);j++)wreck([2,0,1,2,0][(i+j*2+20)%5],x+30*rand(i*3+j),-20-j*118,1.06,(i+j)%2?1:-1,i*2+j+12,(rand(i*7+j)-.5)*.1)}},
  ground(){const x0=cam.x-1100/cam.z,w=2200/cam.z;box(x0,-22,w,1400,vert(-22,500,'#c08a5a','#8a5a44','#4a3038'));box(x0,-22,w,7,'#e0b07a');for(let i=floor(x0/170);i<(x0+w)/170;i++){const x=i*170;dot(x+60*rand(i),26+50*rand(i+3),54+30*rand(i+5),'#7a4e3e88',null,0,7);dot(x+90,90+70*rand(i+8),12,'#6a4436',null,0,6);if(i%3===0){dot(x+40,70,70,'#5a6a86',K,0,10);dot(x+30,68,40,'#9fb0c8',null,0,4)}}for(const y of [34,62])for(let x=floor(x0/46)*46;x<x0+w;x+=46)poly([x,y,x+26,y-5,x+30,y+2,x+5,y+7],'#6a4436aa')}},
 mud:{sky(){skyBox('#33475a','#5d7a80','#9fb59a','#d8cf9a');lite(1280-cam.x*.03,420,560,'#f4f0b0',.5);for(let i=0;i<6;i++)cloudBar(-260+i*420-cam.x*.05,120+66*(i%3),520,i%2?'#7f999a99':'#4b636f99',1.3);for(let i=0;i<46;i++){const q=(T*1.9+rand(i))%1,x=(rand(i*3)*2100-q*120)%2100;line(x,1080*q,x-16,1080*q+54,'#dceee233',3)}},
  far(){par(.3,()=>{for(let i=-5;i<8;i++)heap(i*480,30,700,110+60*rand(i+3),'#6d8a84',i);for(let i=-5;i<9;i++){const x=i*370+90*rand(i),h=230+120*rand(i+4);line(x,30,x+14,-h,'#58746f',15);line(x+8,-h*.6,x+80,-h*.9,'#58746f',8);line(x+10,-h*.7,x-60,-h*.95,'#58746f',7)}});par(.58,()=>{for(let i=-6;i<10;i++){const x=i*410+120*rand(i+7),h=260+150*rand(i+14);line(x,40,x-16,-h,'#3d5552',26);curve([x-10,-h*.55,x+60,-h*.7,x+120,-h*.68],'#3d5552',12);curve([x-10,-h*.72,x-80,-h*.86,x-96,-h],'#3d5552',11);line(x-16,-h,x+30,-h-70,'#3d5552',10)}heap(-700,30,520,90,'#4a625c',4);heap(1100,30,620,110,'#4a625c',8)})},
  mid(){for(const [k,x,a,s,d,sd] of [[3,-1150,.2,1.2,1,0],[0,-620,-.16,1.1,-1,3],[2,1180,.14,1.1,1,0],[1,760,-.2,1,1,2],[0,1700,.18,1.2,1,0]])if(seeX(x,400))wreck(k,x,46,s,d,sd,a)},
  ground(){const x0=cam.x-1100/cam.z,w=2200/cam.z;box(x0,-14,w,1400,vert(-14,460,'#8a6a48','#5c4434','#2c222a'));for(let i=floor(x0/120);i<(x0+w)/120;i++){const x=i*120;dot(x+50*rand(i),8+20*rand(i+4),60+40*rand(i+9),'#a8845a',null,0,6);dot(x+20,58+40*rand(i+2),44,'#4a362e',null,0,8)}},
  front(){const x0=cam.x-1100/cam.z,w=2200/cam.z,n=ceil(w/90)+2,s0=floor(x0/90)*90,P=[s0,600];for(let i=0;i<=n;i++)P.push(s0+i*90,26+7*sin(i*1.7+s0*.013+T*1.3));P.push(s0+n*90,600);poly(P,vert(20,300,'#7a5c40','#52392e','#2c222a'),K,5);for(let i=0;i<=n;i++){const x=s0+i*90,j=floor(x/90);dot(x+40,46+20*rand(j),34,'#a07c54',null,0,4.4);const q=(T*.7+rand(j*3))%1;if(rand(j*5)>.55){dot(x+20,50+24*rand(j+7),14*q+3,'#8a6a48',K,3*(1-q)+.6,8*q+2)}if(rand(j*11)>.78)for(let k=-1;k<2;k++)curve([x+k*9,40,x+k*12+3*sin(T*2+j),0,x+k*20+6*sin(T*2+j),-46-20*rand(j+k)],'#3c5a3c',6)}}},
 salt:{sky(){skyBox('#231a44','#6a2f5e','#d8583e','#ffb04a');const X=1180-cam.x*.03;dot(X,560,330,'#ffd06a33');dot(X,560,230,'#fff0b0');lite(X,560,760,'#ff8a3a',.6);for(let i=0;i<5;i++)box(X-250,590+i*30,500,7+i*3,'#d8583e');for(let i=0;i<6;i++)cloudBar(-260+i*430-cam.x*.05,130+80*(i%3),560,i%2?'#a0406099':'#4a255299',1.2)},
  far(){par(.22,()=>{for(const [x,w,h] of [[-1300,620,330],[-380,420,260],[520,700,390],[1500,520,300]])poly([x-w/2,40,x-w*.42,-h,x-w*.1,-h-26,x+w*.3,-h+10,x+w*.5,40],'#7a3350')});par(.48,()=>{for(let i=-5;i<9;i++){const x=i*520;poly([x-420,50,x-60,-90-50*rand(i),x+40,-96-50*rand(i),x+420,50],'#9a4448');poly([x-60,-90-50*rand(i),x+40,-96-50*rand(i),x+420,50,x+80,50],'#7a3348')}})},
  mid(){for(const [k,x,a,s,d,sd] of [[2,-1750,.12,1.2,1,3],[3,1900,.16,1.3,-1,1],[0,2500,-.1,1.2,1,3],[4,-1350,0,1.2,1,2]])if(seeX(x,500))wreck(k,x,26,s,d,sd,a)},
  ground(){const x0=cam.x-1100/cam.z,w=2200/cam.z;box(x0,-20,w,1600,vert(-20,620,'#ffb06a','#c05a4a','#4a2242'));box(x0,-20,w,8,'#ffe0a0');for(let i=floor(x0/210);i<(x0+w)/210;i++){const x=i*210;crk([x,20,x+50,36,x+90,28,x+140,52],7,'#8a3a44');crk([x+70,80,x+120,110,x+180,100],9,'#7a3040');dot(x+140*rand(i),140+60*rand(i+4),60,'#a04a4888',null,0,9)}}}}
// ===================== LOLA: one old tracked carrier, and everything that grew around her =====================
let ROLL=0 // how far the tracks have run
// a running track. x0..x1 the whole length, h its height, n road wheels, r their radius. Links stand still on the ground and run back over the top
function track(x0,x1,h,n,r,o={}){const e=h*.36,lf=h*.2,X0=x0+e,X1=x1-e,P=[],add=(x,y)=>P.push([x,y]),f0=X0+e*.6,f1=X1-e*.6
 for(let i=0;i<=16;i++)add(mix(f0,f1,i/16),0);for(let i=0;i<=9;i++){const a=mix(PI*.34,-PI/2,i/9);add(X1+e*cos(a),-lf-e+e*sin(a))}for(let i=1;i<12;i++){const u=i/12;add(mix(X1,X0,u),-lf-2*e+(o.sag??6)*sin(u*PI*n)*sin(u*PI))}for(let i=0;i<=9;i++){const a=mix(-PI/2,-PI*1.34,i/9);add(X0+e*cos(a),-lf-e+e*sin(a))}add(f0,0)
 const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const Z=S.at(-1),path=()=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()}
 path();c.fillStyle='#1d1b22';c.fill();c.lineJoin='round';path();c.strokeStyle=K;c.lineWidth=h*.2+9;c.stroke()
 // wheels: two sprockets, road wheels with rubber, little return rollers
 const wheel=(x,y,R,s=0)=>{const a=ROLL/R;dot(x,y,R+3,K);dot(x,y,R,'#33363f');dot(x,y,R*.76,o.col?o.col[1]:OL[1],K,max(2.4,R*.07));c.save();c.beginPath();c.arc(x,y,R*.72,0,TAU);c.clip();dot(x+R*.2,y+R*.24,R*.74,o.col?o.col[2]:OL[2]);dot(x-R*.1,y-R*.1,R*.62,o.col?o.col[1]:OL[1]);dot(x-R*.24,y-R*.28,R*.3,o.col?o.col[0]:OL[0]);c.restore();for(let i=0;i<6;i++){const q=a+i*TAU/6;dot(x+R*.46*cos(q),y+R*.46*sin(q),R*.085,K)}dot(x,y,R*.2,ST[1],K,max(2,R*.06));if(s)for(let i=0;i<10;i++){const q=a+i*TAU/10;push(x+R*.98*cos(q),y+R*.98*sin(q),q);box(-R*.08,-R*.1,R*.22,R*.2,ST[1],K,2);pop()}}
 for(let i=0;i<max(1,n-2);i++)dot(mix(X0,X1,(i+1)/(n-1)),-lf-2*e+h*.17,h*.07,ST[1],K,2.6)
 for(let i=0;i<n;i++){const x=mix(f0+r*.3,f1-r*.3,i/(n-1)),b=(o.bump||0)*max(0,sin(ROLL*.013+i*1.9))*5;wheel(x,-r-h*.07-b,r)}wheel(X0,-lf-e,e*.8,1);wheel(X1,-lf-e,e*.8,1)
 // the links
 const w=o.link??max(20,h*.24),N=round(Z/w),st=Z/N;let j=0;for(let i=0;i<N;i++){let s=(((i*st-ROLL)%Z)+Z)%Z;j=0;while(j<S.length-2&&S[j+1]<s)j++;const u=(s-S[j])/(S[j+1]-S[j]||1),a=atan2(P[j+1][1]-P[j][1],P[j+1][0]-P[j][0]);c.save();c.translate(mix(P[j][0],P[j+1][0],u),mix(P[j][1],P[j+1][1],u));c.rotate(a);c.fillStyle='#5a616d';c.strokeStyle=K;c.lineWidth=2.6;c.beginPath();c.rect(-st*.44,-h*.085,st*.88,h*.17);c.fill();c.stroke();c.fillStyle='#939ca8';c.fillRect(-st*.36,-h*.07,st*.72,h*.04);c.fillStyle='#3a404a';c.beginPath();c.rect(-st*.16,h*.07,st*.32,h*.075);c.fill();c.stroke();c.restore()}
 if(o.mud)for(let i=0;i<n*3;i++){const s=((i/(n*3)*Z-ROLL)%Z+Z)%Z;let q=0;while(q<S.length-2&&S[q+1]<s)q++;dot(P[q][0],P[q][1],h*.06+h*.05*rand(i),'#6e5138',K,2.4)}}
const skirt=(x0,x1,y,h,n,t=OL)=>{for(let i=0;i<n;i++){const a=mix(x0,x1,i/n),b=mix(x0,x1,(i+1)/n);cel([a+2,y,b-2,y,b-2,y+h*(.86+.14*rand(i+3)),a+6,y+h],t,{ink:4,sh:9,hi:5,r:5,over(){if(i%3===1)streak(mix(a,b,.4),y+6,h*.7)}});rivets([a+13,y+11,b-13,y+11],3)}}
// a lit room cut into the side, with somebody at work. k: radio med engine galley helm bunk load map
function room(x,y,w,h,k,who=[],o={}){const warm=k==='med'?['#e8f4f0','#a8c8c4']:k==='engine'?['#ffb45a','#8a3a24']:k==='radio'?['#9fd0b8','#2f5a54']:['#ffe2a0','#b0784a'];if(o.off)warm[0]='#3c4450',warm[1]='#232a34'
 box(x-7,y-7,w+14,h+14,SD[1],K,5,9);c.save();c.beginPath();c.roundRect(x,y,w,h,6);c.clip();box(x,y,w,h,vert(y,h,warm[1],warm[0],warm[1]));box(x,y+h-9,w,9,'#4a3a34');line(x,y+h-9,x+w,y+h-9,K,3);const b=y+h-9
 if(k==='radio'){for(let i=0;i<3;i++){box(x+6+i*w*.2,b-h*.66,w*.18,h*.62,'#4b5a50',K,3,3);dot(x+6+i*w*.2+w*.09,b-h*.5,w*.05,'#bff0d0',K,2);line(x+6+i*w*.2+w*.09,b-h*.5,x+6+i*w*.2+w*.09+w*.04*cos(-PI/2+.9*sin(T*3+i)),b-h*.5+w*.04*sin(-PI/2+.9*sin(T*3+i)),K,2);for(let j=0;j<3;j++)dot(x+11+i*w*.2+j*w*.055,b-h*.24,3,(floor(T*4)+i+j)%3?'#ff8a4a':'#8aff9a',K,1.4)}}
 if(k==='med'){box(x+w*.34,b-h*.3,w*.6,h*.12,'#fff',K,3,4);line(x+w*.4,b-h*.18,x+w*.4,b,K,5);line(x+w*.88,b-h*.18,x+w*.88,b,K,5);box(x+w*.06,b-h*.86,w*.2,w*.2,'#fff',K,3,3);box(x+w*.14,b-h*.86+w*.03,w*.04,w*.14,'#d83a3a');box(x+w*.09,b-h*.86+w*.08,w*.14,w*.04,'#d83a3a');line(x+w*.82,b-h*.3,x+w*.82,b-h*.84,K,4);box(x+w*.76,b-h*.86,w*.12,h*.2,'#bfe8ff',K,2.4,4)}
 if(k==='engine'){lite(x+w*.5,b-h*.4,w*.7,'#ff9a3a',.6+.2*sin(T*19));box(x+w*.06,b-h*.5,w*.86,h*.46,SD[1],K,4,6);for(let i=0;i<4;i++){const q=h*.14*sin(ROLL*.06+T*6+i*PI/2);box(x+w*(.13+i*.2),b-h*.68+q,w*.12,h*.26,ST[1],K,3,2);line(x+w*(.19+i*.2),b-h*.6+q,x+w*(.19+i*.2),b-h*.4,K,5)}dot(x+w*.5,b-h*.22,h*.13,'#ffb02e',K,3.4);dot(x+w*.5,b-h*.22,h*.07,'#fff0a0')}
 if(k==='galley'){box(x+w*.06,b-h*.36,w*.5,h*.34,SK,K,3,3);dot(x+w*.3,b-h*.37,w*.17,'#ff9a4a',K,3,h*.07);blob([x+w*.13,b-h*.36,x+w*.16,b-h*.12,x+w*.44,b-h*.12,x+w*.47,b-h*.36],'#4f5b6e',K,3,.4);puff(x+w*.3,b-h*.56-6*sin(T*2),w*.3,1,.5);for(let i=0;i<3;i++){line(x+w*(.62+i*.13),y,x+w*(.62+i*.13),y+h*.14,K,2.4);dot(x+w*(.62+i*.13),y+h*.22,w*.06,SV,K,2.4)}}
 if(k==='bunk')for(const q of [.34,.72]){box(x+w*.06,b-h*q,w*.7,h*.1,WL,K,3,2);box(x+w*.06,b-h*(q+.09),w*.68,h*.1,q>.5?'#6a86b0':'#b0605a',K,2.6,5);box(x+w*.08,b-h*(q+.15),w*.16,h*.1,'#fff',K,2.4,4)}
 if(k==='load'){for(let i=0;i<4;i++)dot(x+w*(.16+i*.17),b-h*.13,h*.12,'#ffb03a',K,3.4);for(let i=0;i<3;i++)dot(x+w*(.24+i*.17),b-h*.34,h*.12,'#ffb03a',K,3.4);line(x+w*.86,b,x+w*.86,y,K,9);line(x+w*.86,b,x+w*.86,y,HZ[1],4)}
 if(k==='helm'){dot(x+w*.76,b-h*.4,h*.24,null,K,11);dot(x+w*.76,b-h*.4,h*.24,null,WL,6);for(let i=0;i<4;i++){const a=.5*sin(T)+i*PI/2;line(x+w*.76,b-h*.4,x+w*.76+h*.3*cos(a),b-h*.4+h*.3*sin(a),K,5)}line(x+w*.76,b-h*.2,x+w*.76,b,K,9)}
 who.forEach(([n,u,d,op])=>crew(n,x+w*u,b+1,d||1,{r:o.r??h*.19,ns:1,...op}));
 c.restore();lite(x+w/2,y+h*.16,w*.5,warm[0],o.off?0:.3);line(x+w/2-7,y+3,x+w/2+7,y+3,'#fffbe0',5)}
// ---------- her face: one good eye, one patched eye, a dented nose. She keeps it from the first picture to the last ----------
function lolaBody(o={}){const op=o.open??1,wk=o.wake??1
 // flower in the stub gun: nobody ever took it out
 push(-44,-158,-.34);box(20,-13,104,26,hor(0,1,OL[1],OL[1]),K,5,5);box(20,-13,104,9,OL[0]);box(108,-17,24,34,OD[1],K,4.6,4);if(o.flower!==0){const q=.06*sin(T*3);push(130,0,.34+q);curve([0,0,16,-10,20,-32],K,7);curve([0,0,16,-10,20,-32],'#5f9a4a',3.6);for(let i=0;i<6;i++){const a=i*TAU/6+.2;dot(20+10*cos(a),-38+10*sin(a),7.4,'#ff8ab0',K,2.4)}dot(20,-38,6,'#ffe27a',K,2.2);pop()}pop()
 o.driver?.()
 cel([-96,-138,-88,-178,-60,-190,-20,-190,8,-176,16,-138],OL,{ink:5,sh:14,hi:7,r:14,over(){seam([-80,-164,-40,-160,2,-164]);streak(-62,-180,30)}});rivets(rowR(-82,-148,4,-148,6),3)
 cel([-148,-54,-158,-112,-130,-148,44,-152,92,-138,88,-52],OL,{ink:5.4,sh:24,hi:10,r:12,in(){poly([-150,-90,-60,-150,-10,-150,-70,-52,-150,-52],OD[1]);poly([20,-152,70,-150,40,-96,10,-110],OD[1])},over(){streak(-112,-128,52,9);streak(-20,-110,40);streak(60,-120,48,8)}})
 if(!INKP){cel([-58,-128,-4,-130,0,-72,-56,-70],RE,{ink:4,sh:9,hi:5,r:6,over(){streak(-30,-122,30)}});dot(-14,-100,4.6,SV,K,2.4);label('LOLA',-104,-98,31,'#f4f0d8','#3e4a30',5,'center',F1);seam([-140,-70,-70,-66]);seam([6,-66,84,-66]);rivets(rowR(-138,-134,-70,-138,5),3);rivets(rowR(12,-140,74,-138,4),3)}
 // the face plate
 cel([84,-140,138,-116,160,-80,150,-44,84,-48],[lit(OL[0],.16),OL[1],OL[2]],{ink:5.4,sh:16,hi:9,r:10,over(){poly([126,-112,150,-96,142,-88,122,-102],OL[2]);streak(106,-92,30)}})
 if(!INKP){crk([128,-116,136,-102,130,-94],6);for(let i=0;i<4;i++)box(96+i*12,-66,7,16,'#22262a',K,2,2);box(84,-46,72,12,ST[1],K,4,4);hazard(88,-43,64,6,10)
  const eye=(x,y,r,good)=>{dot(x,y,r+6,SD[1],K,4.4);dot(x,y,r,good&&wk?'#fff6c0':good?'#9aa08a':'#565c60',K,3);if(good){if(wk){dot(x+3,y,r*.34,'#3a2a14');lite(x,y,r*4,'#ffe28a',.9*wk)}else line(x-r*.6,y-2,x+r*.6,y+2,K,3)}else{push(x,y,-.3);box(-r*1.1,-4.6,r*2.2,9,'#f0c8a0',K,2.2,4);pop();push(x,y,.9);box(-r*1.1,-4.6,r*2.2,9,'#f0c8a0',K,2.2,4);pop()}}
  eye(102,-98,13,0);eye(140,-84,16,1)
  const br=o.brow??0;line(124,-112-3*br,158,-104+6*br,K,7)}
 // the hatch on the roof
 push(-96,-148);pop();if(op>0){push(-66,-188,-1.9*op+.2);box(-4,-9,62,12,OD[1],K,4.4,4);pop()}}
// the whole little carrier on her own tracks. (0,0) = ground under her middle
function lola(x,y,o={}){push(x,y,o.tilt||0,o.s||1);const b=(o.run||0)*(2*sin(ROLL*.06)+1.4*sin(ROLL*.1+1));if(!o.nosh)dot(0,4,180,'#0f0a2e66',null,0,13)
 push(0,b,(o.run||0)*.006*sin(ROLL*.045));for(const q of [-136,-108])box(q,-176-10*(q<-120),15,54,RU[1],K,4,3);lolaBody(o);pop();track(-166,156,82,5,19,{bump:o.run||0,mud:o.mud});box(-150,-84+b,296,13,OL[1],K,4.4,4);box(-150,-84+b,296,5,OL[0]);o.over?.();pop()
 if(o.wake){const X=x+150*(o.s||1),Y=y-90*(o.s||1);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.24*o.wake;poly([X,Y-8,X+520,Y-70,X+560,Y+120,X,Y+8],grad(X,0,540,0,'#ffe9a0','#ffe9a000'));c.restore()}}
// ---------- the lookout tower: steel legs, a cabin, a dish. (0,0) = its foot on the deck ----------
function tower(o={}){for(const [a,b] of [[-44,-30],[44,30]])line(a,0,b,-170,K,17),line(a,0,b,-170,OL[1],9);for(let i=0;i<4;i++){const y=-i*42,w=u=>mix(44,30,-u/170);line(-w(y),y,w(y-42),y-42,K,10);line(-w(y),y,w(y-42),y-42,ST[1],5);line(w(y),y,-w(y-42),y-42,K,10);line(w(y),y,-w(y-42),y-42,ST[1],5)}
 cel([-78,-166,-88,-186,88,-186,78,-166],OD,{ink:5,sh:7,hi:4});c.save();box(-66,-262,132,78,vert(-262,78,'#8a5a3a','#ffdc96'),K,5);o.who?.();c.restore();box(-72,-204,144,24,OL[1],K,5,3);box(-72,-204,144,8,OL[0]);rivets(rowR(-60,-190,60,-190,6),3);for(const q of [-66,0,62])box(q,-264,9,62,OL[1],K,4);label('EYE ONE',0,-191,15,'#f4f0d8',null,0,'center',F1)
 cel([-88,-262,-60,-296,60,-296,88,-262],OL,{ink:5.4,sh:10,hi:6,over(){streak(-20,-292,26)}});push(0,-296);line(0,0,0,-36,K,10);line(0,0,0,-36,ST[1],5);push(0,-44,0,cos((o.spin??T)*1.6),1);c.beginPath();c.ellipse(0,0,40,30,-.3,0,TAU);paint(ST[1],K,5);c.beginPath();c.ellipse(5,-2,29,21,-.3,0,TAU);paint(ST[0],K,2.6);line(0,0,34,-20,K,5);dot(36,-21,6,RE[1],K,3);pop();pop()}
// ---------- the soft gun: it throws foam, and only foam ----------
function thumper(s,a,o={}){push(0,0,0,s);push(20,-52,a);const k=o.kick||0;box(20-34*k,-29,176,58,vert(-29,58,...OL),K,6,8);for(const q of [60,118])box(q-34*k,-33,16,66,OD[1],K,5,4);box(178-34*k,-38,40,76,HZ[1],K,6,8);hazard(183-34*k,-34,30,68,15);dot(216-34*k,0,12,'#241a20',K,4,30);pop()
 cel([-104,0,-112,-30,-84,-86,-30,-112,34,-108,82,-74,98,-26,90,0],OL,{ink:6,sh:26,hi:12,r:22,in(){poly([-110,-40,-40,-112,10,-112,-40,0,-110,0],OD[1])},over(){seam([-96,-22,0,-16,92,-22]);streak(-40,-84,46,9);streak(44,-70,30)}});rivets(rowR(-88,-10,78,-10,8),4);patch13(-34,-58,27,-.1);if(o.lid){dot(38,-110,24,OD[1],K,4.6,9)}pop()}
// ---------- LEVEL 8: two decks, a tower at the stern, a plough at the bow ----------
function tankMid(x,y,o={}){push(x,y,o.tilt||0);const R=o.r||{};if(!o.nosh)dot(0,4,400,'#0f0a2e66',null,0,18)
 if(!o.notower){push(-262,-238);tower({who:o.top});pop()}else{for(const q of [-306,-218]){poly([q-9,-236,q-12,-272-10*rand(q+400),q+2,-262,q+12,-280,q+9,-236],OL[1],K,5)}if(o.fresh)for(const q of [-306,-218])sparks(q,-270,(T*2+rand(q+400))%.9,7,300,q)}
 for(const q of [-356,-332])box(q,-330,19,110,RU[1],K,5,4)
 // upper deck
 cel([-206,-232,-196,-392,-170,-412,78,-412,106,-384,112,-232],OL,{ink:6,sh:26,hi:11,r:14,in(){poly([-200,-300,-90,-412,-20,-412,-110,-232,-206,-232],OD[1])},over(){streak(-176,-396,70,10);streak(60,-396,54,9)}})
 room(-180,-374,122,106,'radio',R.radio||[]);room(-38,-374,122,106,'med',R.med||[])
 rivets(rowR(-186,-246,96,-246,11),3.4);push(-60,-412);thumper(.72,o.aim??-.16,{kick:o.kick});pop();o.roof?.()
 // the old lady rides in front as the driver's cab
 push(196,-196,0,.9);lolaBody({...o.lola});pop()
 // lower hull
 cel([-360,-92,-378,-170,-346,-238,300,-240,366,-190,372,-120,330,-88],OL,{ink:6.4,sh:30,hi:12,r:14,in(){poly([-378,-170,-300,-240,-180,-240,-260,-88,-370,-88],OD[1]);poly([120,-240,230,-240,160,-88,70,-88],OD[1])},over(){streak(-320,-224,90,11);streak(30,-226,70,9);streak(270,-214,76,11);seam([-360,-112,0,-106,350,-112])}})
 room(-300,-218,150,90,'engine',R.engine||[]);room(-118,-218,150,90,'galley',R.galley||[]);patch13(98,-166,44,.06);label('LOLA',208,-166,50,'#f4f0d8','#3e4a30',7,'center',F1);rivets(rowR(-340,-226,290,-228,16),3.6)
 track(-372,352,124,7,31,{mud:o.mud,bump:1});skirt(-330,310,-108,34,9)
 // the plough
 push(0,o.plough||0);line(330,-96,402,-84,K,26);line(330,-96,402,-84,SK,15);cel([388,-196,430,-176,420,-96,446,-14,402,-8,378,-92],ST,{ink:6,sh:14,hi:8,r:6});hazard(392,-60,30,38,12);pop()
 for(let i=0;i<5;i++){const u=-120+i*44;line(u,-412,u,-412,K,1)}o.over?.();pop()}
// ---------- LEVEL MAX: one fortress on four tracks ----------
function flagsOn(x0,y0,x1,y1,sag,list,s=1){const n=list.length,f=u=>[mix(x0,x1,u),mix(y0,y1,u)+sag*4*u*(1-u)];c.beginPath();for(let i=0;i<=20;i++){const p=f(i/20);i?c.lineTo(...p):c.moveTo(...p)}paint(null,K,5);list.forEach((n2,i)=>{const [x,y]=f((i+.5)/n);push(x,y,.08*sin(T*4+i*1.3),s);c.save();c.beginPath();const w=46,h=32,q=4*sin(T*5+i);c.moveTo(-w/2,2);c.lineTo(w/2,2);c.quadraticCurveTo(w/2+q,h*.5,w/2+q*.6,h);c.lineTo(-w/2+q*.6,h);c.quadraticCurveTo(-w/2+q,h*.5,-w/2,2);c.closePath();c.fillStyle='#fff';c.fill();c.save();c.clip();c.drawImage(flags[n2],-w/2-3,1,w+8,h+2);c.restore();paint(null,K,3.4);c.restore();pop()})}
function tankMax(x,y,o={}){push(x,y,o.tilt||0);const R=o.r||{},b=o.bob||0;dot(0,6,960,'#0f0a2e77',null,0,30)
 push(0,b)
 for(const q of [-800,-752,-704]){const h=150+20*((q/48)&1);box(q,-610-h,34,h+40,RU[1],K,6,5);box(q-5,-616-h,44,22,SD[1],K,5,5);for(let i=0;i<3;i++){const u=(T*.7+i/3+q*.01)%1;puff(q+17-130*u,-620-h-120*u,60+110*u,i,.5*(1-u),1)}}
 // mast with the dish
 for(const s of [-1,1])line(-400+s*50,-800,-400+s*14,-1080,K,18),line(-400+s*50,-800,-400+s*14,-1080,ST[1],9);for(let i=0;i<6;i++){const y=-800-i*46,w=u=>mix(50,14,(-800-u)/280);line(-400-w(y),y,-400+w(y-46),y-46,K,10);line(-400-w(y),y,-400+w(y-46),y-46,ST[1],5);line(-400+w(y),y,-400-w(y-46),y-46,K,10);line(-400+w(y),y,-400-w(y-46),y-46,ST[1],5)}
 push(-400,-1092,0,cos(T*1.2),1);c.beginPath();c.ellipse(0,0,84,60,-.25,0,TAU);paint(ST[1],K,7);c.beginPath();c.ellipse(8,-4,62,44,-.25,0,TAU);paint(ST[0],K,3);line(0,0,66,-36,K,8);dot(70,-38,10,RE[1],K,4);pop()
 flagsOn(-400,-1060,-850,-560,40,ALL.slice(0,9),1.25);flagsOn(-386,-1060,70,-960,50,ALL.slice(9,17),1.25);flagsOn(300,-900,880,-430,60,ALL.slice(17),1.25)
 // third deck and the old lady on top of everything: she is the bridge
 cel([-560,-610,-540,-760,-500,-800,250,-806,330,-740,360,-610],OL,{ink:8,sh:34,hi:15,r:20,in(){poly([-560,-700,-420,-806,-280,-806,-430,-610,-560,-610],OD[1]);poly([60,-806,190,-806,90,-610,-30,-610],OD[1])},over(){streak(-480,-780,90,14);streak(150,-790,100,14)}})
 room(-500,-762,180,126,'radio',R.radio||[]);room(-290,-762,180,126,'helm',R.helm||[]);room(-80,-762,180,126,'load',R.load||[]);rivets(rowR(-530,-626,330,-626,20),5)
 push(190,-770,0,1.42);lolaBody({...o.lola});pop();o.roof?.()
 push(-560,-610,0,-1,1);thumper(1.06,-.34,{kick:0,lid:1});pop()
 // second deck
 cel([-760,-396,-744,-570,-700,-612,520,-616,610,-548,640,-396],[lit(OD[0],.06),mixc(OD[1],ST[1],.28),mixc(OD[2],SD[2],.3)],{ink:8,sh:40,hi:16,r:22,in(){poly([-760,-500,-600,-616,-430,-616,-600,-396,-760,-396],lit(OD[1],-.16));poly([250,-616,430,-616,300,-396,130,-396],lit(OD[1],-.16))},over(){streak(-690,-590,110,15);streak(-30,-600,90,13);streak(470,-590,100,15)}})
 const Q=[['bunk',-690],['med',-490],['galley',-290],['engine',-90]];for(const [k,u] of Q)room(u,-572,176,132,k,R[k]||[]);rivets(rowR(-730,-412,610,-412,28),5)
 // where the tower used to stand: a plate of other steel, and the thumb of a statue that never let go
 cel([-744,-610,-738,-640,-610,-644,-600,-610],RU,{ink:5,sh:9,hi:5});gem([-690,-640,-700,-690,-676,-716,-650,-706,-640,-664,-650,-638],['#e6e4da','#c4c1b6','#a19e94','#7c7a74','#5b5a58'],{ink:5,sd:3});
 push(330,-612);thumper(1.5,o.aim??-.12,{kick:o.kick,lid:1});pop()
 // hull
 cel([-900,-150,-930,-280,-870,-398,720,-404,880,-310,930,-196,850,-140],OL,{ink:9,sh:48,hi:18,r:26,in(){poly([-930,-280,-780,-400,-560,-400,-740,-140,-900,-140],OD[1]);poly([-60,-400,120,-400,-40,-140,-230,-140],OD[1]);poly([560,-404,700,-404,600,-140,440,-140],OD[1])},over(){streak(-820,-370,150,18);streak(-360,-380,110,15);streak(380,-380,140,17);streak(740,-340,110,16);seam([-910,-190,0,-178,900,-190],6)}})
 rivets(rowR(-860,-378,700,-382,34),5.4);patch13(520,-286,74,.06);label('LOLA',706,-268,78,'#f4f0d8','#3e4a30',10,'center',F1);label('25',-780,-286,104,'#f4f0d8','#3e4a30',12,'center',F1)
 // the gate in the side: the rescue car lives here
 box(-430,-378,330,172,SD[1],K,8,12);c.save();c.beginPath();c.roundRect(-416,-364,302,148,6);c.clip();box(-416,-364,302,148,vert(-364,148,'#5a4438','#ffce7a'));for(let i=0;i<5;i++)line(-400+i*66,-364,-400+i*66,-216,'#00000030',9);R.gate?.();c.restore();lite(-265,-340,190,'#ffd68a',.6);push(-424,-206);hazard(0,-8,318,15,20);pop()
 room(-60,-356,170,116,'bunk',R.bunk2||[]);room(150,-356,170,116,'galley',R.galley2||[])
 for(const q of [-640,-560]){dot(q,-270,36,SD[1],K,6);push(q,-270,T*3);for(let i=0;i<5;i++){push(0,0,i*TAU/5);poly([4,-4,30,-12,30,6],ST[1],K,3);pop()}pop();dot(q,-270,8,HZ[1],K,3)}
 pop()
 for(const [a,z] of [[-900,-40],[30,880]])track(a,z,212,6,60,{bump:1.4,link:46,sag:5});push(0,b*.5);skirt(-880,-70,-186,64,8);skirt(60,850,-186,64,8);pop()
 // the ram
 push(0,b);line(860,-210,960,-170,K,44);line(860,-210,960,-170,SK,28);cel([930,-360,1010,-318,994,-180,1050,-26,958,-12,916,-170],ST,{ink:8,sh:24,hi:13,r:9});hazard(936,-120,62,66,20);for(let i=0;i<3;i++)cel([1000-4*i,-290+i*84,1068,-274+i*84,1002,-254+i*84],CO,{ink:5,sh:7,hi:4,r:5});for(const [u,v] of [[820,-372],[768,-384]]){dot(u,v,24,SD[1],K,6);dot(u+4,v,16,'#fff6c0');lite(u,v,150,'#ffe28a',.9)}pop()
 o.over?.();pop()}
// ===================== Two of the four bosses =====================
// THE SINKER: the field itself. set 0..1 how far it has turned to stone: [hand, arm, head, belly]
const MUD=['#b08a5c','#7c5a3e','#4a3430'],STONE=['#e4e1d6','#aeaaa0','#716e6a']
function sinker(x,y,o={}){const S=o.set||[0,0,0,0],br=(1-S[2])*6*sin(T*2),M=i=>mix3(MUD,STONE,S[i]),J=o.jaw||0,rim=S[2]>.5?null:'#d8c07a'
 const drip=(u,v,w,l,i)=>{const M3=M(3)[2];nib([u-w*1.7,v-6,u-w*.5,v+9,u+w*.9,v+4,u+w*1.8,v-9],9,M3,.1);nib([u-w*.7,v+22,u+w*.3,v+30,u+w*1.2,v+22],6,M3,.1)}
 const h=o.near||[-560,-400],hand2=()=>{push(h[0],h[1],o.grip??0);const g=o.close??1
 cel([-30,-74,56,-70,84,0,58,80,-24,84,-50,10],M(0),{ink:7,sh:22,hi:10,r:30});for(let i=0;i<4;i++){const v=-62+i*42;cel([-10,v-20,-84*g-10,v-24,-120*g-4,v-4,-98*g,v+17,0,v+18],M(0),{ink:6,sh:9,hi:5,r:16})}cel([20,-70,-18,-112,-64,-116,-70,-92,-30,-74,0,-40],M(0),{ink:6,sh:9,hi:5,r:16});if(S[0]>.3)crk([30,-50,10,-10,36,30,14,70],9*S[0]);pop()}
 push(x,y,0,o.d||1,1);if(o.only==='hand'){hand2();pop();return}
 // far arm lies on the mud
 {const h=o.far||[330,-70],e=limb(210,-250,h[0],h[1],190,190,[.6,-1],[66,56,46],M(1),{ink:7});push(h[0],h[1],0);for(let i=-1;i<3;i++)cel([-30+i*30,-30,-4+i*30,-34,6+i*34,34,-18+i*32,40],M(0),{ink:5,sh:9,hi:5,r:12});cel([-60,-44,50,-46,62,0,-56,8],M(0),{ink:6,sh:14,hi:7,r:22});pop()}
 // belly
 cel([-330,80,-322,-120,-230,-290,-60,-360,130,-340,270,-240,340,-90,350,80],M(3),{ink:8,sh:46,hi:20,r:60,sm:.9,rim,over(){for(let i=0;i<9;i++)dot(-240+i*62,-90+50*rand(i)-60*(i%3),22+10*rand(i+3),M(3)[2]+'99',null,0,14);if(S[3]>.1)for(let i=0;i<5;i++)crk([-200+i*100,-250+20*i,-180+i*96,-180,-210+i*104,-110,-180+i*100,-40],9*S[3])}})
 for(let i=0;i<7;i++)drip(-250+i*84,-130-40*(i%2),20,46,i)
 // head
 push(-20,-400+br,(o.nod||0)+(1-S[2])*.03*sin(T*1.4))
 cel([-200,70,-226,-40,-170,-160,-40,-206,110,-190,206,-100,224,20,180,96,0,120],M(2),{ink:8,sh:40,hi:18,r:60,sm:.9,rim,over(){if(S[2]>.1)for(const P of [[-120,-180,-96,-120,-130,-70,-110,-20],[90,-186,76,-130,110,-90],[170,-60,140,-20,160,30]])crk(P,10*S[2])}})
 // reeds and one old helmet grow on it
 for(let i=0;i<9;i++){const u=-120+i*28,q=(1-S[2])*.1*sin(T*2+i);push(u,-184+abs(u)*.12,q+(i-4)*.07);curve([0,10,3,-50,-4,-100-30*rand(i)],K,9);curve([0,10,3,-50,-4,-100-30*rand(i)],mixc('#6f9a4a','#8c8b80',S[2]),5);if(i%3===1)box(-10,-128-30*rand(i),13,38,mixc('#7a4a2a','#8c8b80',S[2]),K,3,6);pop()}
 // brow, eyes
 const ld=S[2]>.5?.3:o.lid??.25;look2(-72,-52,38,44,{col:S[2]>.55?['#d8d6cc','#b4b1a6','#8a877e']:['#f8ffb0','#d6e03a','#7a8a1a'],look:o.look||[-.6,.1],lid:ld,tl:.3,skin:M(2)[1],pu:.32,glow:S[2]>.5?0:.5});look2(62,-50,46,50,{col:S[2]>.55?['#d8d6cc','#b4b1a6','#8a877e']:['#f8ffb0','#d6e03a','#7a8a1a'],look:o.look||[-.6,.1],lid:ld,tl:-.3,skin:M(2)[1],pu:.32,glow:S[2]>.5?0:.5})
 cel([-136,-106,-24,-78,-20,-54,-130,-76],M(2),{ink:5,sh:8,hi:5,r:14});cel([10,-80,130,-112,128,-78,14,-54],M(2),{ink:5,sh:8,hi:5,r:14})
 // the mouth: wide, with roots for teeth
 const m=20+96*J;cel([-150,24,0,2,160,22,148,40+m*.6,70,52+m,-60,54+m,-138,42+m*.6],['#5a2a2c','#331419','#1c0a12'],{ink:7,sh:0,hi:0,r:30});for(let i=0;i<6;i++){const u=-122+i*46;cel([u,16,u+30,14,u+17,44+10*rand(i)],mix3(SA,STONE,S[2]),{ink:4,sh:5,hi:3,r:4})}for(let i=0;i<5;i++){const u=-96+i*44;cel([u,48+m,u+30,48+m,u+13,16+m-10*rand(i+4)],mix3(SA,STONE,S[2]),{ink:4,sh:5,hi:3,r:4})}
 o.mouth?.();pop()
 // near arm, and the hand that holds on
 limb(-190,-240,h[0]+46,h[1]+30,300,250,[-.3,-1],[84,66,52],M(1),{ink:8});pop()}
// ---------- THE SCRAPPER: Yard 13 got up and walked ----------
const SR=['#eaa05e','#b0592f','#652c26'],SB=['#ffd76a','#e0922a','#8f4e1e']
// the grab: hangs from (0,0), open 0..1. It has a lamp of its own
function grab(x,y,o={}){const p=o.open??.6,s=o.s||1;push(x,y,o.a||0,s);if(o.lamp){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.34*o.lamp;const col=o.col||'#ffd24a';poly([-20,70,20,70,150,480,-150,480],vert(70,410,col,col+'00'));c.restore()}
 cel([-46,0,-58,42,-40,74,40,74,58,42,46,0],SB,{ink:6,sh:13,hi:7,r:8});hazard(-44,30,88,17,15);dot(0,12,13,'#2a1a1c',K,4);dot(0,12,8,o.col||'#ffd24a');lite(0,12,60,o.col||'#ffd24a',.7)
 for(const d of [-1,1]){push(d*36,66,-d*(.16+.95*p));push(0,0,0,d,1);cel([-14,-10,20,-12,66,40,76,104,44,168,20,176,40,104,26,54,-10,24],ST,{ink:6,sh:12,hi:7,r:9});cel([24,172,48,158,38,196],CO,{ink:4,sh:5,hi:3,r:3});dot(0,0,11,SD[1],K,4);pop();pop()}
 push(0,70,0,1,1);cel([-15,-8,15,-8,19,70*(1-.3*p),0,112*(1-.3*p),-19,70*(1-.3*p)],ST,{ink:6,sh:10,hi:6,r:8});pop();pop()}
// a lattice beam between two points
function beam(x,y,u,v,w,t=SB){const l=hypot(u-x,v-y),a=atan2(v-y,u-x);push(x,y,a);for(const s of [-1,1]){line(0,s*w/2,l,s*w*.36,K,17);}const n=max(3,round(l/70));for(let i=0;i<n;i++){const p=l*i/n,q=l*(i+1)/n;line(p,-w/2,q,w*.4,K,11);line(p,-w/2,q,w*.4,t[2],6);line(p,w/2,q,-w*.4,K,11);line(p,w/2,q,-w*.4,t[2],6)}for(const s of [-1,1]){line(0,s*w/2,l,s*w*.36,t[1],9);line(0,s*w/2-2,l,s*w*.36-2,t[0],3)}pop()}
const cable=(x,y,u,v,w=7)=>{line(x,y,u,v,K,w+6);line(x,y,u,v,'#5a606a',w);line(x-1,y,u-1,v,'#98a0aa',w*.3)}
const jointB=(x,y,r)=>{dot(x,y,r,SB[1],K,7);dot(x-r*.15,y-r*.2,r*.55,SB[0]);dot(x,y,r*.34,SD[1],K,4)}
// faces left. o: look, brow (-1 puzzled .. 1 angry), jaw 0..1 (crusher), claw [x,y,open] in the world, tagged 0..1, walk phase, head [dx,dy,a]
function scrapper(x,y,o={}){const wk=o.walk||0,lk=o.look||[-.5,.1],bw=o.brow??.8,J=o.jaw||0,hd=o.head||[0,0,0],q=o.sq||1;push(x,y,o.tilt||0,2-q>1?1+(1-q)*.25:1,q);const bob=6*abs(sin(wk))
 dot(0,8,620,'#0f0a2e77',null,0,28)
 // legs: hydraulic, each foot is an old hull
 const leg=(u,i,far)=>{const s=sin(wk+i*PI/2),f=[u+50*s,-34-60*max(0,cos(wk+i*PI/2))];limb(u*.72,-330-bob,f[0],f[1]-30,190,180,[u<0?-1:1,-.2],[60,46,36],far?SD:SR,{ink:7,leg:1});push(f[0],f[1]+34);cel([-112,0,-124,-36,-88,-74,70,-78,116,-44,108,0],far?SD:OD,{ink:7,sh:18,hi:8,r:12});for(let j=0;j<4;j++)dot(-76+j*50,-16,17,SD[1],K,4);pop()};leg(-250,2,1);leg(330,0,1)
 push(0,-bob)
 // the heap on its back
 wreck(0,150,-740,1.25,-1,1,-.5);wreck(3,330,-690,1.5,1,0,-.3);wreck(2,40,-760,1.2,1,2,.24);wreck(4,420,-640,1.4,1,1,.3);wreck(1,260,-850,1.2,-1,0,.7)
 // the far beam of the arm
 const sh=[170,-760],cl=o.claw||[-760,-900,.5],C=[cl[0]-x,cl[1]-y+bob],el=o.elbow||[-60,-1370],tp=o.tip||[C[0],min(-1180,C[1]-170)]
 beam(...sh,...el,86);jointB(...sh,54)
 // body: a press with an open mouth
 cel([-420,-250,-450,-420,-400,-690,-340,-730,400,-730,452,-650,470,-400,430,-250],SR,{ink:9,sh:50,hi:20,r:26,in(){poly([-440,-420,-250,-730,-90,-730,-290,-250,-420,-250],'#9a4a2a')},over(){for(const u of [-360,330,400])streak(u,-700,170,18);seam([-430,-470,-330,-462]);seam([330,-470,460,-462])}})
 rivets(rowR(-390,-706,380,-706,18),6);label('YARD 13',10,-684,46,'#ffe9b0','#652c26',9,'center',F1)
 // the press chamber with its two plates
 box(-300,-648,610,330,SD[1],K,9,14);c.save();c.beginPath();c.roundRect(-284,-632,578,298,8);c.clip();box(-284,-632,578,298,vert(-632,298,'#1a0f18','#4a1f22'));lite(5,-360,300,'#ff6a2a',.5);for(let i=0;i<9;i++)poly([-280+i*66,-334,-250+i*66,-372-20*rand(i),-214+i*66,-334],'#6d4a42',K,3);o.inside?.()
 for(const d of [-1,1]){push(5+d*mix(292,26,J),-483,0,d,1);box(0,-160,330,320,SB[1],K,7);hazard(0,-160,44,320,30);for(let i=0;i<5;i++)cel([2,-140+i*60,-40,-118+i*60,2,-96+i*60],CO,{ink:5,sh:6,hi:4,r:4});pop()}c.restore()
 for(const [u,v] of [[-340,-590],[-340,-400],[350,-590],[350,-400]]){dot(u,v,21,SB[1],K,6);line(u-10,v,u+10,v,K,5)}
 // the head: the operator's cabin of the old crane, with two lamps for eyes
 push(-260+hd[0],-770+hd[1],hd[2]);beam(30,60,10,-50,84);cel([-190,-20,-206,-150,-160,-232,120,-236,160,-170,150,-16],SB,{ink:9,sh:32,hi:14,r:24,over(){streak(-150,-200,70,12);streak(110,-200,80,13)}})
 const eye=(u,v,r)=>{dot(u,v,r+15,SD[1],K,7);look2(u,v,r,r,{col:o.dead?['#c8c4b8','#8a867e','#5a5854']:['#fff6c0','#ff9a2e','#c8321a'],look:lk,lid:o.lid??.1,skin:SD[1],pu:.3,glow:o.dead?0:.7});push(u,v-r*.95,(u<-60?1:-1)*.34*bw);box(-r-20,-15,2*r+40,26,SR[1],K,6,5);box(-r-20,-15,2*r+40,9,SR[0]);pop()};eye(-118,-112,44);eye(30,-116,54)
 cel([-176,-40,110,-44,124,-4,-160,0],SD,{ink:6,sh:9,hi:5,r:6});for(let i=0;i<8;i++)box(-150+i*33,-34,18,26,'#1c141a',K,3,2);box(-120,-262,26,32,RE[1],K,5,5);lite(-107,-250,110,'#ff5a3a',.5+.5*sin(T*9));for(const u of [70,110])line(u,-236,u+14,-310,K,9)
 if(o.tagged)tag(-44,-186,-.08,1.9*(1+.5*(1-sat(o.tagged))),{str:0});o.brow2?.();pop()
 // near legs, and the arm in front
 leg(-330,0);leg(250,2);beam(...el,...tp,64);jointB(...el,44);jointB(...tp,24);cable(tp[0],tp[1],C[0],C[1]);grab(C[0],C[1],{open:cl[2],s:cl[3]||1.5,a:cl[4]||0,lamp:o.lamp??.5,col:o.lampc})
 pop();pop()}
// what is left of it: one neat cube
function cube(x,y,a=0,o={}){push(x,y,a);cel([-150,0,-156,-150,-140,-262,140,-266,154,-140,148,0],SR,{ink:8,sh:34,hi:14,r:16,in(){poly([-156,-150,-60,-266,20,-266,-50,0,-150,0],SB[1]);poly([60,-266,154,-250,154,-120,90,-80],OD[1]);poly([-20,0,40,-90,110,-60,120,0],SD[1])},over(){for(const P of [[-150,-90,-60,-110,20,-70,150,-100],[-60,-266,-40,-180,-80,-110],[60,-266,70,-170,40,-90,60,0]])seam(P,6);streak(-100,-230,70,12)}});for(const [u,v,r] of [[-62,-150,32],[40,-158,38]]){dot(u,v,r+10,SD[1],K,6);dot(u,v,r,'#ffe9a0',K,4);const P=[];for(let i=0;i<15;i++){const q=i*.95+T*4*(u<0?1:-1),z=i*r*.055;P.push(u+z*cos(q),v+z*sin(q))}pathL(P,K,4)}dot(-110,-46,26,'#2b2e36',K,5);dot(-110,-46,12,SD[1],K,3);hazard(-30,-60,90,24,16);tag(-10,-230,.06,1.1,{str:0});pop()}
// ===================== M1: Level 1, the Level 8 crisis, Level MAX =====================
// Everything is a function of the second t of its level, so any frame can be drawn on its own.
const arc=(a,b,u,h)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-h*4*u*(1-u)]
const meet=(f,g,t0,t1)=>{for(let t=t0;t<t1;t+=1/120)if(f(t)>=g(t))return t;return null}
// ---------- LEVEL 1 ----------
const A={x:t=>t<5.05?0:t<5.5?-30*E(5.05,5.5,t):-30+190*(t-5.5)+215*(t-5.5)**2,
 cl:t=>kv([[0,[650,-470,.95]],[.35,[650,-330,.95],1],[.55,[650,-318,0]],[.8,[650,-318,0]],[1.55,[690,-1150,0],1],[1.9,[300,-1000,.9]],[2.55,[120,-420,1]],[3.15,[110,-385,1]],[3.3,[96,-372,.7],2],[3.75,[150,-340,.5]],[4.0,[150,-345,.6]],[4.7,[420,-1180,.3],1]],t),
 ph:t=>t<4.25?[232,0]:t<4.72?arc([232,0],[-34,-176],(t-4.25)/.47,120):null}
const fenceAt=980,tSm=meet(t=>A.x(t)+160,()=>fenceAt,5.5,9)
const AZ=[];[[0,0,0],[2,1,70],[1,0,150],[0,3,235],[3,2,330],[4,1,430],[0,2,520],[2,3,620],[1,1,700],[0,1,800]].forEach(([k,v,g],i)=>{const sp=238+8*(i%3),x0=-1060-g,stop=-205-62*(i>2?i-1:i),run=t=>x0+sp*(t-.6)
 const t1=meet(run,()=>stop,.6,9)||9,hang=i<2
 const z={k,v,d:1,x:t=>t<t1?run(t):hang&&t>=t1?A.x(t)-172-i*40:max(stop,min(run(t-.3),A.x(t)-230-62*i)),pose:t=>t<t1?['run',(run(t))/ZV*1.0]:hang?[t<5.5?'push':'hang',t*1.4,[A.x(t)-146,i?-92:-112]]:t>5.9?['run',t*2.4]:['look',t],y:t=>hang&&t>5.5?-34*E(5.5,5.8,t):0}
 if(hang)z.out={t:tSm+.12*i,vx:120-80*i,vy:520,spin:-7,fl:0,why:'the jolt at the fence'};AZ.push(z)})
;[[0,1,1120],[1,2,1230],[3,1,1330],[2,0,1450],[0,0,1560],[4,2,1640]].forEach(([k,v,x0],i)=>{const x=t=>x0-64*max(0,t-4.4),t1=meet(t=>A.x(t)+172,x,5.5,9);AZ.push({k,v,d:-1,x,in:0,pose:t=>t>tSm-.5&&i<3?['look',t]:['walk',x(t)/ZV],out:t1?{t:t1,vx:420+70*i,vy:640+60*(i%3),spin:7+i,why:'her nose'}:null})})
// ---------- LEVEL 8 ----------
const B={x:t=>kv([[0,-250],[1.5,0,3],[2.0,10],[3.5,-64],[5.6,-70],[6.15,-60],[6.5,-20,1],[8.6,760,1]],t),tilt:t=>kv([[0,.01],[1.55,.01],[1.9,-.05,2],[3.5,-.1],[5.9,-.1],[6.35,-.105],[6.65,.035,2],[7.1,0]],t),sy:t=>kv([[0,0],[1.9,0],[3.5,34],[6.3,34],[7,0]],t),
 roll:t=>t<1.9?B.x(t):B.x(1.9)+(t<6.3?330*(t-1.9):330*4.4+(B.x(t)-B.x(6.3))*1.1),
 pt:(t,u,v)=>{const a=B.tilt(t);return[B.x(t)+u*cos(a)-v*sin(a),B.sy(t)+u*sin(a)+v*cos(a)]},
 sx:-700,s:t=>kv([[0,620],[.55,620],[1.5,96,2]],t),brk:6.36}
B.tw=t=>B.pt(min(t,B.brk),-262,-238)
B.hand=t=>{const g=B.pt(min(t,B.brk),-262-34,-238-92),r=[-250,-700+B.s(t)*.5];return t<1.45?r:t<1.85?[mix(r[0],g[0]-40,EASE[1]((t-1.45)/.4)),mix(r[1],g[1],EASE[1]((t-1.45)/.4))]:[g[0]-40,g[1]]}
B.set=t=>[E(5.75,6.25,t),E(5.5,6.1,t),E(5.05,5.7,t),E(5.3,6.1,t)]
B.mouth=t=>[B.sx+22,B.s(t)-330]
B.jaw=t=>kv([[0,.1],[.9,.2],[1.5,.9],[2.1,.35],[3.2,.4],[3.7,1],[4.95,1],[5.1,.06,2],[5.35,.16],[5.5,.1]],t)
const SACKS=[[3.75,'vn',-150],[4.1,'br',52],[4.45,'vn',-150]]
const BZ=[];[[0,0,470],[1,1,560],[3,0,660],[2,2,780],[0,3,900],[4,0,1010],[1,2,1130],[0,1,1260]].forEach(([k,v,x0],i)=>{const stop=t=>B.x(t)+448+64*i,w=t=>x0-58*t,x=t=>max(w(t),min(stop(t),w(1.9)+400)),y=66+14*(i%2),t1=i<6?meet(t=>B.x(t)+436,t=>w(t)<B.x(6.3)+448+64*i?B.x(6.3)+448+64*i:w(t),6.4,8.6):null
 const X=t=>{const q=w(t),s=B.x(min(t,6.3))+448+62*i;return max(q,s)};const hit=meet(t=>B.x(t)+434,X,6.35,8.6);BZ.push({k,v,d:-1,ns:1,front:1,x:X,y:()=>y,pose:t=>X(t)>w(t)+2?['wade',t*.9,0]:['wade',X(t)/60],out:hit?{t:hit,vx:380+60*i,vy:620+50*(i%3),spin:6+i,why:'the plough'}:null})})
;[[0,2,-1010],[2,1,-1120],[1,3,-1240],[0,0,-1330],[3,3,-1450],[4,3,-1540]].forEach(([k,v,x0],i)=>BZ.push({k,v,d:1,ns:1,front:1,x:t=>x0+46*min(t,5.6)+(t>7?30*(t-7):0),y:()=>68+14*(i%2),pose:t=>t>5.6&&t<7.6?['look',t]:['wade',(x0+46*t)/60]}))
// ---------- LEVEL MAX ----------
const C={tx:t=>kv([[0,-60],[.55,-50],[.85,-30],[1.8,70],[4.35,150],[4.75,120],[6.2,120],[8.4,210]],t),tilt:t=>kv([[0,0],[.5,0],[.7,.022,2],[4.3,.03],[4.55,-.012,2],[4.9,0]],t),bob:t=>t<4.35?kv([[0,0],[.55,0],[.66,26,2],[4.35,20]],t):kv([[4.35,20],[4.52,-16],[4.7,12],[4.9,0]],t),bx:1560,
 hold:t=>[C.tx(t)+322,-792+C.bob(t)],head:t=>kv([[0,[0,0,0]],[1.4,[-10,0,-.03]],[4.05,[0,0,0]],[4.14,[26,6,.1],2],[4.5,[0,0,0]],[5.25,[0,0,0]],[5.55,[10,-120,.08]],[6.15,[236,330,.2],1]],t),tagT:4.08,
 jaw:t=>kv([[0,0],[.8,.0],[1.3,.32],[1.5,.1,2],[2.1,.34],[2.3,.1,2],[2.9,.3],[3.1,0,2],[6.1,0],[6.3,.72,1],[6.42,.5],[6.6,.9,1],[6.7,.75],[6.85,1,1]],t),sq:t=>t<6.3?1:kv([[6.3,1],[6.38,.86,1],[6.58,.84],[6.66,.6,1],[6.84,.58],[6.95,.3,1]],t),
 cubeY:t=>kv([[6.95,-150],[7.05,-210],[7.22,0,1],[7.3,-26],[7.4,0]],t)}
C.hd=t=>{const h=C.head(t);return[C.bx-260+h[0],-770+h[1],h[2]]}
C.brow=t=>{const h=C.hd(t);return[h[0]-44,h[1]-186]}
C.claw=t=>{const g=C.hold(t),o=(x,y,p,s=1.5,a=0)=>[x,y,p,s,a];if(t<.32)return o(g[0]+kv([[0,120],[.32,0]],t),-1220+100*t,1.1,1.75);if(t<.55)return o(g[0],mix(-1188,g[1]-120,EASE[1]((t-.32)/.23)),1.1,1.75);if(t<4.3)return o(g[0],g[1]-120,mix(1.1,.5,E(.55,.68,t)),1.75);const h=C.hd(t),top=[h[0]-20,h[1]-420];if(t<4.6)return o(g[0],g[1]-120-160*E(4.3,4.6,t),mix(.5,1.1,E(4.3,4.45,t)),1.75);if(t<5.2){const q=arc([C.hold(4.6)[0],C.hold(4.6)[1]-280],top,E(4.6,5.2,t),150);return o(q[0],q[1],1,mix(1.75,1.5,E(4.6,5.2,t)))}return o(top[0],top[1]+30*E(5.2,5.3,t),mix(1,.2,E(5.22,5.36,t)),1.5,h[2])}
C.seat=t=>[C.tx(t)+190-34*1.42,C.bob(t)-770-176*1.42]
C.phA=t=>t<3.0?null:t<3.3?[C.seat(3)[0]+150*E(3,3.3,t),C.seat(3)[1]+24+90*0]:t<C.tagT?arc([C.seat(3)[0]+150,C.seat(3)[1]+24],[C.brow(4.08)[0]-112,C.brow(4.08)[1]+52],(t-3.3)/(C.tagT-3.3),170):t<4.55?[C.brow(t)[0]-112,C.brow(t)[1]+52]:t<5.25?arc([C.brow(4.55)[0]-112,C.brow(4.55)[1]+52],[C.tx(5.25)+430,-760],(t-4.55)/.7,130):[C.tx(t)+430,C.bob(t)-760]
C.tagP=t=>{const s=C.seat(t);return[s[0]+34+66*sin((t-1.7)*4.2),s[1]-96-18*cos((t-1.7)*8.4)]}
const CZ=[];for(let i=0;i<14;i++){const u=-860+i*128+20*(i%3),hang=i%3===0;CZ.push({k:[0,1,0,2,3,0,4][i%7],v:i,d:1,s:1.25,front:1,x:t=>t<7?C.tx(t)+u:C.tx(7)+u-(260+20*(i%4))*(t-7),y:t=>hang&&t<7?-46+C.bob(t)*.5:8+10*(i%2),pose:t=>t<7?hang?['hang',t+i*.3,[C.tx(t)+u+6,-124+C.bob(t)*.5]]:['push',t*1.1+i*.37,[C.tx(t)+u+46,-74]]:['run',t*2.3+i*.3]})}
CZ.forEach((z,i)=>{const d0=z.d;Object.defineProperty(z,'d',{get(){return T<7.02?d0:-1}})})
for(let i=0;i<9;i++)CZ.push({k:[0,3,1,0,2,4,0,1,3][i],v:i+1,d:-1,s:1.25,front:i%2,x:t=>t<7?2160+i*84-60*t+0:2160+i*84-420+330*(t-7),y:()=>10+12*(i%2),pose:t=>t<4.1?['walk',(2160+i*84-60*t)/90]:t<7?['look',t]:['run',t*2.4+i*.2]})
CZ.slice(14).forEach(z=>Object.defineProperty(z,'d',{get(){return T<7?-1:1}}))
const crewMax={radio:[['gb',.72,-1,{act:'radio'}],['se',.9,-1,{act:'phone'}]],helm:[['de',.45,1,{act:'wheel'}],['tr',.16,1,{act:'cheer'}]],load:[['br',.3,1,{act:'push'}],['za',.66,1,{act:'push'}]],bunk:[['id',.5,1,{act:'wave'}]],med:[['fr',.2,1,{act:'tea'}],['co',.72,-1,{act:'wave'}]],galley:[['it',.8,-1,{act:'pot'}]],engine:[['us',.2,1,{act:'wrench'}],['ng',.82,-1,{act:'shovel'}]],bunk2:[['th',.55,1,{act:'hammer'}]],galley2:[['mx',.3,1,{act:'tray'}],['ar',.8,-1,{act:'cheer'}]]}
const LV=[
 {num:'1',title:'NOT SCRAP!',dur:8,land:'yard',zone:0,count:1,news:['ph'],Z:AZ,
  cam:t=>kv([[0,[400,-345,1.0]],[1.5,[410,-345,1.02]],[2.1,[130,-262,1.44]],[3.9,[126,-248,1.56]],[4.3,[40,-260,1.4]],[5.3,[-20,-270,1.3]],[6.1,[A.x(6.1)+120,-290,1.14]],[8.1,[A.x(8.1)+40,-310,1.06]]],t).map((v,i)=>i===0&&t>5.3?mix(v,A.x(t)+150,E(5.3,6.1,t)):v),
  back(t){fenceY(-2200,fenceAt+2400,t>tSm?[fenceAt-150,fenceAt+150]:null);if(t<tSm){box(fenceAt-76,-196,10,196,SD[1],K,4);push(fenceAt-20,-120,-.05);box(-110,-34,220,68,HZ[1],K,5,5);label('YARD 13',0,0,46,'#5f3222',null,0,'center',F1);pop()}
   wreck(2,-420,0,1.1,1,1,.03);wreck(1,-700,0,1.1,-1,3);const c1=A.cl(t),up=t>.55?c1[1]+318:0;if(t<1.7){push(650,up,t>.55?.06*sin(t*9):0);wreck(0,0,0,1.0,-1,2);tag(-120,-70,.1*sin(t*5),.8);pop()}
   if(t>1.66&&t<2.7)bits(700,-760,t-1.68,8,i=>i%3?box(-12,-8,24,16,RU[1],K,3,2):dot(0,0,13,'#2b2e36',K,3),240,3,1.3,-PI*.9,-PI*.1)},
  main(t){const X=A.x(t),p=A.ph(t),wk=E(4.86,4.95,t)*(t<5.02||t>5.1?1:.2);ROLL=X+(t>5.05&&t<5.5?-60*(t-5.05):0);
   if(t>4.95)for(let i=0;i<4;i++){const u=((t-4.95)*1.3+i/4)%1;puff(X-132-90*u,-190-90*u,40+80*u,i,.55*(1-u),1)}if(t>5.1)kick(t,X-120,0,0,8,170,70,1.1,3)
   lola(X,0,{wake:wk,run:t>4.9?1:0,lola:0,brow:t>4.9?.6:0,open:t<4.9?1:.9,tilt:t>5.05?kv([[5.05,0],[5.5,.02],[5.75,-.06,2],[6.3,-.01],[tSm,-.01],[tSm+.08,.05],[tSm+.35,0]],t):0,driver:()=>{if(!p)crew('ph',-34,-170,1,{r:30,ns:1,mood:t<6.4?2:3,act:t>6.7?'tagup':0,k:E(6.7,6.9,t),was:0});},
    over:()=>{if(t<2.98)tag(176,-52,t>2.45?-.34+.05*sin(t*50):.06*sin(t*2.4),1,{glow:t>2.1?.3:0})}})
   if(p){const rip=t>2.35&&t<2.98,got=t>=2.98;crew('ph',p[0],p[1],t<1.5?1:-1,{r:30,act:rip?'rip':t>=4.25?0:0,hands:got&&t<4.25?[[p[0]+46,p[1]-22],[p[0]-18,p[1]-22]]:0,mood:t<1.5?1:got?0:2,tilt:got&&t<3.9?-.1:0,air:t<1.9&&t>1.66?18*sin((t-1.66)*13):0});if(got)tag(p[0]+52,p[1]+2,.3,.62)}
   if(t>2.95&&t<3.35)burst(184,-60,t-2.97,-PI/2,'#ffe27a',10,360,4,3)},
  front(t){const q=A.cl(t),hit=t>3.12,a=t>3.3&&t<4.1?.16*sin((t-3.3)*9):.05*sin(t*2.2);if(t<4.8){cable(q[0]+30,q[1]-1400,q[0],q[1],8);grab(q[0],q[1],{open:q[2],a,s:1.12,lamp:t>1.9?(hit?.5*(.6+.4*sin(t*30)):1):.7,col:hit?'#9fd8ff':'#ffd24a'});if(t>3.35&&t<4.3){const k=E(3.35,3.5,t)*(1-E(4.1,4.3,t));push(q[0]+96,q[1]-34,.1,k);label('?',0,0,110,'#9fd8ff',K,20,'center',F1);pop()}}
   if(t>.5&&t<.9)kick(t,650,0,0,6,160,40,1,2);if(t>tSm){bits(fenceAt-20,-90,t-tSm,11,i=>i%3?box(-34,-7,68,14,i%2?SK:WL,K,4,2):box(-30,-18,60,36,HZ[1],K,4,3),760,5,1.5,-PI*.62,-PI*.06);sparks(fenceAt,-70,t-tSm,14,700)}},
  spot:(n,t)=>{const p=A.ph(t);return p?[p[0],p[1]-76]:[A.x(t)-34,t>6.7?-345:-262]},
  lines:[[.3,'ph','It eats everything with a tag!',1.45],[1.9,'ph','No. Not this one.',1.2],[3.25,'ph','What tag?',.95],[5.35,'ph','Come on, old lady!',1.3],[6.85,'ph','Keeping this.',1.15]],
  warn:[[4.3,'ZOMBIES!',0],[tSm+.06,'SHE STILL RUNS!',1]],shake:[[.36,8],[.62,5],[1.68,13],[5.5,4],[tSm,14]],flashes:[2.98],
  sfx:[[.1,'winch'],[.36,'clank'],[.7,'creak'],[1.66,'crunch'],[1.95,'winch'],[2.55,'servo'],[2.5,'rip'],[2.98,'pop'],[3.3,'servo'],[3.9,'winch'],[4.28,'jump'],[4.86,'lampon'],[4.92,'engine'],[5.5,'tracks'],[tSm,'crash'],[tSm+.1,'hit'],[6.9,'tracks']]},
 {num:'8',title:'THE SINKER',dur:8.9,warp:u=>u<2.6?u:u<3.8?2.6+(u-2.6)*.5:u-.6,land:'mud',zone:2,count:15,news:['id','pl'],Z:BZ,boss:{name:'THE SINKER',hp:[[1.2,1],[3.75,1],[4.2,.72],[4.55,.46],[4.9,.2],[5.7,0]]},
  cam:t=>{const a=kv([[0,[60,-330,1.02]],[1.3,[-220,-345,.92]],[2.9,[-270,-345,.95]],[3.5,[-400,-360,1.1]],[5.0,[-430,-360,1.16]],[5.9,[-380,-370,1.0]],[6.9,[-120,-360,.86]],[8.5,[-10,-370,.8]]],t);return a},
  back(t){const S=B.set(t),y=B.s(t);if(y<600){sinker(B.sx,y,{d:-1,only:'body',set:S,jaw:B.jaw(t),look:t<3.6?[-.7,-.2]:[-.4,-.3],lid:t<1.3?.5:t>4.95&&t<5.3?.85:.18,nod:t>5.0&&t<5.3?.06*sin((t-5)*30):0,near:[-(B.hand(t)[0]-B.sx),B.hand(t)[1]-y],far:[360,-40],
     mouth(){if(t>4.25&&t<6)for(let i=0;i<6;i++){const u=((t-4.25)*.9+i/6)%1;puff(-40+30*i-80*u,60-120*u,60+110*u,i,.5*(1-u)*(1-E(5.4,6,t)))}}});if(t<2.2)clods(t,B.sx,20,0,16,MUD[1],760*(1-E(1.5,2.2,t)),3,4)}
   if(t>=B.brk){const p=B.tw(t),a=B.tilt(B.brk);push(p[0],p[1],a);tower({spin:B.brk,who:()=>{crew('pl',-26,-186,1,{r:23,ns:1,mood:1,act:t>7.1?'wave':0});crew('id',28,-186,1,{r:23,ns:1,mood:1})}});pop();sinkHand(t)}},
  main(t){ROLL=B.roll(t);const up=t>1.9&&t<6.3?1:0;tankMid(B.x(t),B.sy(t),{tilt:B.tilt(t)+(up?.006*sin(t*37):0),notower:t>=B.brk,fresh:t<B.brk+1.1,mud:1,aim:-.16,nosh:1,top(){crew('pl',-26,-186,t>1.3?-1:1,{r:23,ns:1,mood:t>1.3?1:0,act:t<1.2?'scope':0});crew('id',28,-186,-1,{r:23,ns:1,mood:t>1.5?1:0})},
     r:{radio:[['gb',.8,-1,{act:'phone',mood:up}]],med:[['fr',.24,1,{act:up?'brace':'tea',mood:up}]],engine:[['de',.16,1,{act:'wrench',mood:2*up}],['ng',.86,-1,{act:'shovel',mood:2*up}]],galley:[['it',.84,-1,{act:'pot',mood:up}]]},
     lola:{wake:1,brow:up,open:1,driver:()=>crew('ph',-34,-168,up?-1:1,{r:30,ns:1,mood:up?2:t>6.6?3:0})},
     roof(){const th=s=>{const q=t-s;return q>-.5&&q<0?'sack':0};const v=th(3.75)||th(4.45),b=th(4.1);crew('vn',-144,-410,t>1.5&&t<6.6?-1:1,{r:30,act:v||(t>5.6&&t<6.5?'cheer':t>6.9?'point':0),mood:t>1.5&&t<3?1:0,air:v?0:0});crew('br',34,-410,t>1.5&&t<6.6?-1:1,{r:30,act:b||(t>5.7&&t<6.5?'cheer':0),mood:t>1.5&&t<3?1:0});if(t<4.4)for(let i=0;i<2;i++)sack(-96+i*6,-424-i*26*(t<3.9?1:0),.55);}})
   if(t>1.85&&t<B.brk)sinkHand(t);if(t>=1.45&&t<=1.85)sinkHand(t)
   if(up){const q=B.pt(t,-330,0),r=B.pt(t,300,0);clods(t,q[0],30,-1,12,MUD[1],640,9,4);clods(t,r[0]-120,40,-1,9,MUD[1],520,21,4)}else if(t>6.3)clods(t,B.x(t)-330,30,-1,11,MUD[1],560,5,4)
   for(const [s,n,u] of SACKS){const q=(t-s)/.52;if(q>0&&q<1){const a=B.pt(s,u,-470),b=B.mouth(t),p=arc(a,b,q,110);sack(p[0],p[1],.62,-q*7)}const h=t-s-.52;if(h>0&&h<.7){const b=B.mouth(t);for(let i=0;i<7;i++)puff(b[0]+60*cos(i*.9+s*9)*(1+h*2),b[1]+40*sin(i*.9+s*9)*(1+h*2)-50*h,90+150*h,i,.75*(1-h/.7))}}
   if(t>=B.brk&&t<B.brk+.5){const p=B.tw(t);sparks(p[0]-40,p[1]-10,t-B.brk,14,640,3);sparks(p[0]+50,p[1]-10,t-B.brk,14,640,8)}},
  front(){},
  spot:(n,t)=>{if(n==='pl'||n==='id'){if(t>=B.brk){const p=B.tw(t);return[p[0]+(n==='pl'?-26:28),p[1]-300]}return B.pt(t,-262+(n==='pl'?-26:28),-540)}return n==='vn'?B.pt(t,-112,-486):n==='br'?B.pt(t,34,-490):n==='ph'?B.pt(t,166,-420):n==='de'?B.pt(t,-270,-210):B.pt(t,0,-420)},
  lines:[[.15,'pl','The mud has eyes.',1.25],[2.0,'ph','It is pulling us under!',1.05],[3.0,'br','It is only mud...',.95],[3.92,'vn','Feed it CEMENT!',1.15],[6.5,'vn','Nice statue.',.95],[7.5,'pl','We are still UP HERE!',1.35]],
  warn:[[5.72,'TURNED TO STONE!',1],[7.02,'THE TOWER IS GONE!',0]],shake:[[1.0,9],[1.85,16],[2.6,6],[3.1,6],[4.95,8],[B.brk,13]],
  sfx:[[.1,'tracks'],[.9,'rumble'],[1.3,'roar'],[1.85,'splat'],[2.1,'grind'],[3.1,'creak'],[3.75,'whoosh'],[4.1,'whoosh'],[4.27,'poof'],[4.45,'whoosh'],[4.62,'poof'],[4.97,'poof'],[5.02,'gulp'],[5.3,'crackle'],[5.7,'crackle'],[B.brk,'snap'],[6.45,'tracks'],[7.0,'hit'],[7.3,'hit']]},
 {num:'MAX',title:'THE SCRAPPER',dur:8.3,land:'salt',zone:4,count:25,news:[],Z:CZ,boss:{name:'THE SCRAPPER',hp:[[0,1],[6.3,1],[6.42,.66],[6.7,.33],[6.95,0]]},
  cam:t=>kv([[0,[520,-690,.53]],[1.45,[560,-690,.555]],[1.85,[640,-940,.86]],[3.0,[650,-950,.9]],[3.6,[790,-960,.92]],[4.15,[1060,-930,.98]],[4.55,[1060,-900,.86]],[5.3,[1160,-830,.66]],[6.3,[1180,-650,.7]],[7.0,[1150,-560,.72]],[8.4,[880,-640,.6]]],t),
  back(t){for(let i=0;i<14;i++){const u=(t*.35+rand(i))%1;puff(-1500+4200*rand(i*3)+700*u,-40-60*rand(i),260+200*u,i,.22*sin(u*PI))}},
  main(t){const wk=t<1.5?t*3:t<4?4.5:4.5;if(t<6.95){const tg=t>=C.tagT?min(1,(t-C.tagT)/.1):0,eye=t<1.6?[-.8,.3]:t<3.1?(()=>{const p=C.tagP(t),h=C.hd(t);return[-.5+.9*sin((t-1.7)*4.2),.05-.2*cos((t-1.7)*8.4)]})():t<C.tagT?[-.8,-.1]:t<5?[-.1,-.95]:[.3,-.6],cl=C.claw(t),el=t<4.6?[-60,-1400]:t<5.3?[mix(-60,40,E(4.6,5.2,t)),-1440]:[60,mix(-1440,-1000,E(5.55,6.15,t))];
    scrapper(C.bx,0,{walk:wk,claw:cl,elbow:el,tip:t<4.6?[cl[0]-C.bx+30,-1290]:[cl[0]-C.bx+(t<5.3?20:0),min(-980,cl[1]-170)],look:eye,brow:t<C.tagT?(t>1.6&&t<3.1?.3:1):-1,jaw:C.jaw(t),head:t<5.95?C.head(t):[9999,0,0],lid:t>5.3?.05:.1,tagged:tg,sq:C.sq(t),tilt:t>4.1&&t<4.5?.03*sin((t-4.1)*16):0,lampc:t>=C.tagT?'#ffd24a':'#ffb45a',lamp:.6,
     inside(){if(t>=5.95){const h=C.head(t);push(mix(-20,5,E(5.95,6.2,t)),mix(-560,-470,E(5.95,6.2,t)),h[2],1.0);cel([-150,-70,-120,-130,110,-130,140,-40,120,90,-150,90],SB,{ink:7,sh:22,hi:10,r:20});look2(-70,-10,34,34,{col:['#fff6c0','#ff9a2e','#c8321a'],look:[0,-.3],lid:0,pu:.24});look2(50,-12,42,42,{col:['#fff6c0','#ff9a2e','#c8321a'],look:[0,-.3],lid:0,pu:.24});tag(-10,-92,-.08,1.3,{str:0});pop()}}});
    if(t>6.28)for(const s of [6.34,6.62,6.9]){sparks(C.bx,-420*C.sq(t),t-s,22,1100,s*7);bits(C.bx,-460*C.sq(s),t-s,7,i=>i%2?dot(0,0,26,'#2b2e36',K,5):box(-26,-16,52,32,i%4?RU[1]:SB[1],K,5,3),900,s*3,1.3,-PI*.95,-PI*.05)}}
   else{const y=C.cubeY(t);cube(C.bx,y,t<7.2?.05:0)}
   if(t>6.5&&t<8)for(let i=0;i<12;i++){const u=sat((t-6.55-i*.02)/1.3);puff(C.bx+(i-5.5)*130*(1+u*.8),-40-110*u*rand(i),200+240*u,i,.7*(1-u))}
   ROLL=C.tx(t)*1+(t>.7&&t<4.3?-260*(t-.7):-260*3.6)+(t>7?(t-7)*60:0);const held=t>.6&&t<4.3?1:0,A2=C.phA(t)
   tankMax(C.tx(t),0,{tilt:C.tilt(t),bob:C.bob(t),aim:t<4.6?-.14:-.14,kick:0,r:{...crewMax,gate(){crew('au',-330,-216,1,{r:34,act:'wrench',ns:1,mood:held});crew('ca',-200,-216,-1,{r:34,act:'crate',ns:1,mood:held})}},
     lola:{wake:1,brow:1,open:1,driver(){if(t<3)crew('ph',-34,-168,1,{r:30,ns:1,mood:2,hands:t>1.5?(()=>{const p=C.tagP(t),s=C.seat(t),k=1/1.42;return[[-34+(p[0]-s[0])*k-4,-176+(p[1]-s[1])*k+22],[-54,-186]]})():0})}},
     roof(){crew('vn',-20,-804,1,{r:36,act:t>6.95?'cheer':t>3.0&&t<3.5?'point':0,mood:held});crew('kr',-90,-804,1,{r:36,act:t>6.95?'cheer':'brace',mood:held});crew('jp',-640,-614,1,{r:34,act:t>7?'cheer':'scope',ns:1})}})
   if(held){kick(t,C.tx(t)-880,0,0,9,300,100,2.2,3);sparks(C.hold(t)[0]-40,C.hold(t)[1]+70,(t*2)%.8,9,520,floor(t*2)*7)}
   crew('in',C.tx(t)+560,C.bob(t)-404,1,{r:34,act:t>7?'cheer':'push',mood:held});crew('eg',C.tx(t)+640,C.bob(t)-404,1,{r:34,act:t>7?'cheer':'brace',mood:held});crew('sa',C.tx(t)-820,C.bob(t)-398,1,{r:34,act:t>7?'cheer':'tug',mood:held});crew('pl',C.tx(t)-560,C.bob(t)-804,1,{r:34,act:t>7?'cheer':'lookup',mood:held});
   if(t>1.5&&t<3){const p=C.tagP(t);tag(p[0],p[1],.2*sin((t-1.7)*4.2),1.05,{str:0,glow:.55})}},
  front(t){if(t>=.3&&t<4.6||1){const cl=C.claw(t);if(t<4.62){cable(cl[0]+30,-1290,cl[0],cl[1],9);grab(cl[0],cl[1],{open:cl[2],s:cl[3],lamp:.35,col:'#ffb45a'})}}
   if(t>.55&&t<1.2)sparks(C.hold(t)[0],C.hold(t)[1]-10,t-.56,24,900,4)
   const p=C.phA(t);if(p){const fly=t>3.3&&t<C.tagT,on=t>=C.tagT&&t<4.55;crew('ph',p[0],p[1],t<4.6?1:t<6?1:1,{r:42,mood:t<5?2:3,act:t>6.95?'cheer':0,hands:fly?[[p[0]+70,p[1]-60],[p[0]+10,p[1]-110]]:on?[[p[0]+60,p[1]-40],[p[0]+56,p[1]-70]]:0,tilt:fly?.5*sin((t-3.3)*4):t>4.55&&t<5.25?-(t-4.55)*9:0,ns:1});if(t<C.tagT)tag(p[0]+(fly?74:40),p[1]-(fly?96:120),.3+(fly?(t-3.3)*1.4:0),1.1,{str:0,glow:.5})}
   if(t>=C.tagT&&t<C.tagT+.5){const q=C.brow(t);sparks(q[0],q[1],t-C.tagT,20,800,2,'#fff0a0');shock(q[0],q[1],t-C.tagT,420,'#ffe27a')}},
  spot:(n,t)=>n==='ph'?(()=>{const p=C.phA(t);return p?[p[0],p[1]-100]:[C.seat(t)[0],C.seat(t)[1]-150]})():n==='vn'?[C.tx(t)-20,-890]:n==='us'?[C.tx(t)-30,-500]:n==='za'?[C.tx(t)+60,-690]:n==='sa'?[C.tx(t)-700,-500]:n==='big'?[C.hd(t)[0]-60,C.hd(t)[1]-300]:[C.tx(t),-820],
  lines:[[.75,'sa','It followed us from the yard!',1.0,46],[1.85,'vn','It wants your TAG!',1.1,46],[2.7,'ph','Then it can WEAR it.',1.25,46],[4.35,'big','...SCRAP?',.95],[7.15,'ph','Told you. NOT scrap.',1.25,46]],
  warn:[[4.12,'TAGGED!',1],[6.98,'SCRAP ACCEPTED!',1]],shake:[[.55,22],[1.3,8],[2.15,8],[4.1,8],[4.52,14],[6.34,18],[6.62,20],[6.92,26],[7.22,18]],flashes:[C.tagT],
  sfx:[[.05,'servo'],[.55,'clank'],[.6,'crash'],[1.0,'grind'],[1.4,'roar2'],[2.2,'servo'],[3.3,'boing'],[3.4,'whoosh'],[C.tagT,'slap'],[4.3,'clank'],[4.5,'thud'],[4.7,'servo'],[5.25,'clank'],[5.6,'winch'],[6.3,'crunch'],[6.6,'crunch'],[6.9,'boom'],[7.22,'thud'],[7.3,'win']]}
]
// times written in story seconds, turned into seconds of the level
{const lv=LV[1],real=u=>u<2.6?u:u<3.2?2.6+(u-2.6)*2:u+.6;for(const k of['warn','sfx'])lv[k].forEach(q=>q[0]=real(q[0]));lv.boss.hp.forEach(q=>q[0]=real(q[0]))}
function sinkHand(t){const y=B.s(t),h=B.hand(t),g=t>=1.85?1:mix(.5,1,E(1.7,1.85,t));sinker(B.sx,y,{d:-1,only:'hand',set:B.set(t),near:[-(h[0]-B.sx),h[1]-y],close:g,grip:t<1.85?-.3:0})}
// ===================== The player =====================
let DUR=0,clean=0,S=null;const START=[0]
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1)
// boards: armour plate with a painted edge and stencil letters
function plate(x,y,w,h,t=OL){box(x+4,y+8,w,h,'#0a061277',null,0,10);box(x,y,w,h,vert(y,h,lit(t[1],.12),t[1],t[2]),K,5,10);box(x+5,y+5,w-10,5,lit(t[0],.1)+'aa',null,0,3);for(const [u,v] of [[x+14,y+14],[x+w-14,y+14],[x+14,y+h-14],[x+w-14,y+h-14]])dot(u,v,4.4,SV,K,2)}
const ZONES=['YARD','CITY','MUD','SNOW','SALT']
function hud(lv,o){if(o<=0)return;push(20,-160*(1-o));plate(8,24,500,108);hazard(24,38,10,80,10);c.save();box(44,40,92,78,'#f4f0d8',K,4,6);label('LEVEL',90,56,20,'#4a5234',null,0,'center',F1);label(lv.num,90,90,lv.num.length>2?36:50,'#c8442a',K,lv.num.length>2?4:6,'center',F1);c.restore();c.font='34px '+F1;label(lv.title,152,64,min(34,34*340/c.measureText(lv.title).width),'#fff',K,7,'left',F1);label(lv.count+' / 25 COUNTRIES',153,103,24,'#ffd76a',K,5,'left',F1);pop()
 push(0,-160*(1-o));plate(1472,24,420,92);line(1510,62,1854,62,K,11);line(1510,62,1854,62,'#c8b98a',5);ZONES.forEach((z,i)=>{const X=1510+i*86,on=i<=lv.zone;dot(X,62,i===lv.zone?15:10,i===lv.zone?'#ff7a3a':on?'#ffd76a':'#59624a',K,4);label(z,X,96,18,i===lv.zone?'#ffd0a0':'#e8ecd8',K,4,'center',F1)});pop()
 if(lv.boss){const b=lv.boss,h=kv(b.hp,T),a=E(b.hp[0][0]-.1,b.hp[0][0]+.3)*(1-E(b.hp.at(-1)[0]+.9,b.hp.at(-1)[0]+1.3));if(a>0){push(0,-140*(1-a));plate(600,24,790,78,['#d8705a','#8e3630','#511c24']);label(b.name,995,49,29,'#ffe6c8',K,6,'center',F1);box(630,70,730,18,'#1c0c12',K,3.4,5);if(h>.005)box(632,72,726*h,14,vert(72,14,'#ffc8a0','#ff6a3a','#b8241a'),null,0,4);pop()}}}
function levelCard(lv){if(T>1.5)return;const q=sat((T-.12)/.16),f=1-E(1.25,1.45,T);if(q<=0||f<=0)return;push(mix(-760,40,1-(1-q)**3)-60*(1-f),882,0,.84);alpha(f);plate(0,0,720,196);hazard(18,18,26,160,20);label('LEVEL '+lv.num,70,70,92,'#ffd76a',K,18,'left',F1);c.font='60px '+F1;label(lv.title,72,148,min(60,60*600/c.measureText(lv.title).width),'#fff',K,13,'left',F1);pop()
 ;(lv.news||[]).forEach((n,i)=>{const s=sat((T-.45-i*.1)/.18);if(s<=0)return;push(930+i*180,930,0,.9*s*(1+.25*sin(s*PI)));alpha(f);ball(n,0,34,46,1,{mood:3,ns:1,gear:'@'+n});label(NAME[n],0,66,30,'#fff',K,8,'center',F1);pop()})}
function signs(lv){for(const [t0,text,good] of lv.warn||[]){const t=T-t0;if(t<0||t>1.5)continue;const q=sat(t/.12),f=1-E(1.28,1.5,t);push(960,lv.boss?196:212,good?0:.01*sin(T*40)*(1-sat(t*2)),1+.6*(1-q)**2);alpha(q*f);c.font='70px '+F1;const w=c.measureText(text).width+150;box(-w/2+5,-44,w,100,'#0a061266',null,0,8);box(-w/2,-52,w,100,good?vert(-52,100,'#7fae4a','#3f6a34'):vert(-52,100,'#ff8a3a','#b8321e'),K,7,8);hazard(-w/2+10,-42,24,80,16);hazard(w/2-34,-42,24,80,16);label(text,0,1,68,'#fff',K,13,'center',F1);pop()}}
function talk(lv){for(const [t0,n,text,len,sz] of lv.lines||[]){const t=T-t0,D=len??2;if(t<0||t>D)continue;const p=lv.spot?.(n,lv.warp?lv.warp(T):T);if(!p)continue;const X=960+(p[0]-cam.x)*cam.z,Y=540+(p[1]-cam.y)*cam.z,q=sat(t/.1),f=1-E(D-.14,D,t),big=n==='big',fs=big?60:sz||44;c.font=fs+'px '+F1;const w=c.measureText(text).width+56,bx=clamp(X,w/2+20,1900-w/2),by=clamp(Y,232,1010)
  push(bx,by,0,q*(1+.12*sin(q*PI)));alpha(f);const h=fs+28;c.beginPath();c.roundRect(-w/2,-h-16,w,h,24);const a=clamp(X-bx,-w/2+34,w/2-34),bg=big?'#ffe0a8':'#fff';paint(bg,K,5.4);poly([a-14,-19,a+14,-19,a+2,4],bg,K,5.4);box(a-14,-28,29,10,bg);label(text,0,-h/2-14,fs,'#2a1a20',null,0,'center',F1);pop()}}
// between two levels the blast door drops shut
function door(k){if(k<=.001)return;for(const s of [-1,1]){push(0,s<0?0:1080,0,1,s<0?1:-1);const h=544*sat(k);box(0,0,1920,h,vert(0,h,OL[2],OL[1],OL[2]));for(let i=0;i<8;i++)line(i*274,0,i*274,h,'#00000055',8);hazard(0,h-46,1920,40,40);line(0,h,1920,h,K,12);line(0,h-50,1920,h-50,K,8);pop()}}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1)a+=s*exp(-5*q)}return min(a,28)}
function paint1(lv,t0){const t=lv.warp?lv.warp(t0):t0;T=t;F=round(t*60);L=lv.i;const cm=lv.cam(t);cam={x:cm[0]+3*sin(t*.9),y:cm[1]+2*sin(t*1.1+1),z:cm[2]};const G=LAND[lv.land],q=shaking(lv),sx=sin(F*3.9)*q,sy=cos(F*4.7)*q
 G.sky();push(960+sx,540+sy,0,cam.z);c.translate(-cam.x,-cam.y);G.far();G.mid();G.ground();lv.back?.(t);for(const z of lv.Z)if(!z.front)zput(z,t);lv.main(t);for(const z of lv.Z)if(z.front)zput(z,t);G.front?.();lv.front?.(t);pop()
 // edges of the picture a little darker, so the eye stays on the crew
 box(0,0,1920,1080,(()=>{const g=c.createRadialGradient(960,520,520,960,540,1180);g.addColorStop(0,'#1a0a2000');g.addColorStop(1,'#1a0a2066');return g})())
 for(const k of lv.flashes||[]){const q=t-k;if(q>=0&&q<.3){push();alpha((1-q/.3)*.55);box(0,0,1920,1080,'#fff4d0');pop()}}
 T=t0;if(!clean){hud(lv,E(.0,.3,t));signs(lv);talk(lv);levelCard(lv);door(max(lv.i?1-E(0,.22,t0):0,lv.i<LV.length-1?E(lv.dur-.2,lv.dur-.01,t0):0))}}
const base0=LV.map(lv=>({title:lv.title,lines:lv.lines.map(q=>q.slice()),warn:lv.warn.map(q=>q.slice())}))
return{dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news})),
 draw(ctx,t,o){clean=o?.clean?1:0;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();paint1(LV[i],t-START[i]);ctx.restore()},
 getScript:()=>({version:1,film:'zombie-tank-m1',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:lv.news.map(n=>NAME[n]),lines:lv.lines.map(([t,n,s])=>({at:+t.toFixed(2),who:n,say:s})),signs:lv.warn.map(([t,s,g])=>({at:+t.toFixed(2),text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);if(q.title!==undefined&&(typeof q.title!=='string'||q.title.length>26))throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`);for(const r of q.signs||[])if(!(r&&r.at>=0&&r.at<lv.dur)||typeof r.text!=='string'||r.text.length>30)throw Error(`Level ${q.level}: bảng chữ cần "at" trong level và tối đa 30 ký tự.`);for(const r of q.lines||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who]&&r.who!=='big')throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i],b=base0[i];if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map((r,k)=>{const o=b.lines[k];return[+r.at,r.who,String(r.say),...(o&&o[1]===r.who?o.slice(3):[])]});if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])})},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;LV[i].lines=b.lines.map(q=>q.slice());LV[i].warn=b.warn.map(q=>q.slice())})},
 events:()=>LV.map((lv,i)=>({start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,sfx:lv.sfx,warn:lv.warn.map(q=>[q[0],q[2]]),shake:lv.shake.map(q=>[lv.warp&&q[0]>2.6?q[0]+.6:q[0],q[1]]),falls:lv.Z.filter(z=>z.out&&z.out.t<lv.dur).map(z=>[z.out.t+(lv.warp?.6:0),z.out.why]),lines:lv.lines.map(q=>q[0]),zombies:lv.Z.length})),
 test(ctx,fn){c=ctx;init();return eval(fn)}}

}
