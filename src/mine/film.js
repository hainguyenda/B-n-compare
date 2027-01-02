window.makeMineFilm=async(O={})=>{
const BASE=O.base??'mine/',KS=O.scale??1;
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
// ===================== The mine: one round shaft, seven layers of the earth, a chamber of its own shape in every layer =====================
// World units: the grass is y=0, down is plus. The shaft stands at x=0. Floors never move: a place on a floor is the same place in the whole film.
const W=1920,H=1080,{ceil}=Math
const F1='Lilita'
let L=1,cam={x:0,y:0,z:1}
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
const lit=(co,k)=>{const n=parseInt(co.slice(1,7),16),q=[n>>16,n>>8&255,n&255].map(v=>clamp(round(k>0?mix(v,255,k):v*(1+k)),0,255));return'#'+q.map(v=>v.toString(16).padStart(2,'0')).join('')}
const LAYER={},USED={};let DRAWN=0,HELD=0;const HOLDMAX=130*1048576
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=HOLDMAX)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=HOLDMAX||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// colours of things people made: brass, old wood, enamel
const GD='#f2b33a',GL='#ffe3a0',GK='#a8661f',SV='#d3dbe4',SK='#7f8c9c',WD='#c07f45',WDN='#7a4726',WL='#e3ac6e',PK='#ff5f6d',CY='#57e6f2',CREAM='#fff3d8',TUB='#fdf6ec'
const sign=v=>v<0?-1:1
const edgeX=(m=60)=>[cam.x-960/cam.z-m,cam.x+960/cam.z+m],seeY=(a,b)=>b>cam.y-560/cam.z&&a<cam.y+560/cam.z
// ---------- the layers ----------
const FLS=['top','mud','rail','bone','ice','gem','glow','ember']
const FY={top:0,mud:420,rail:850,bone:1345,ice:1795,gem:2285,glow:2805,ember:3370,deep:4150}
const BAND=[['mud',0,505],['rail',505,935],['bone',935,1428],['ice',1428,1880],['gem',1880,2370],['glow',2370,2890],['ember',2890,3470],['deep',3470,5600]]
const ROCK={mud:['#d08a52','#a9653a','#77432a','#54301f'],rail:['#8296b4','#5d7392','#3e506c','#27354a'],bone:['#f0cf8c','#d3a762','#a4783f','#6e4a2a'],ice:['#cdf3fb','#8fd3ea','#549fca','#2c6590'],gem:['#b583e6','#8450be','#56308f','#351a5e'],glow:['#62c29c','#37907c','#1f625f','#103c42'],ember:['#a65a58','#783a44','#4c2431','#2e1420'],deep:['#3a3f78','#272a58','#181a3c','#0c0d22']}
const DEPTH=[[0,0],[420,40],[850,120],[1345,300],[1795,650],[2285,1200],[2805,2000],[3370,3000],[4150,4444]]
const depthAt=y=>{if(y<=0)return 0;for(let i=1;i<DEPTH.length;i++)if(y<=DEPTH[i][0])return round(mix(DEPTH[i-1][1],DEPTH[i][1],(y-DEPTH[i-1][0])/(DEPTH[i][0]-DEPTH[i-1][0])));return 4444+round((y-4150)*1.1)}
let BUILT={top:1},SHAFT=260,LIFTY=0,TUBAT=null,DARK=.3,LOST={} // BUILT[k] 0..1 how far a chamber is dug out · SHAFT how deep the hole is · LOST branches under rubble
const fi=k=>FLS.indexOf(k),pk=k=>BUILT[k]??0,has=k=>k==='street'||pk(k)>.98,reveal=(k,fn)=>{const q=pk(k);if(q<.03)return;c.save();if(q<.999){c.beginPath();c.rect(-1800*q-60,FY[k]-460,3600*q+120,560);c.clip()}fn();c.restore()}
const at=(k,x,y=0)=>[x,(FY[k==='street'?'top':k]??0)+y],FL=()=>0,pod=()=>[0,0,0]
const FH={top:200,mud:215,rail:235,bone:300,ice:250,gem:290,glow:315,ember:360},FW={top:200,mud:470,rail:560,bone:640,ice:560,gem:610,glow:670,ember:740},roofY=k=>-FH[k]
const SW=92,TH=158 // half the shaft · height of the side tunnels
// outline of one half of a chamber: [x, height] from the shaft to the tunnel
const PROF={mud:[[92,208],[150,228],[240,222],[330,236],[410,205],[470,160]],rail:[[92,196],[130,226],[215,250],[300,226],[330,206],[360,226],[440,250],[520,222],[560,160]],bone:[[92,236],[170,296],[300,326],[430,312],[560,246],[640,160]],ice:[[92,210],[150,262],[268,236],[330,276],[452,250],[520,196],[560,160]],gem:[[92,232],[176,310],[352,310],[420,262],[540,270],[610,160]],glow:[[92,232],[170,306],[320,342],[480,322],[600,250],[670,160]],ember:[[92,262],[190,350],[370,390],[550,362],[680,270],[740,160]]}
const SHARP={ice:1,gem:1}
function halfCave(k,s,g=0){ // g: grow the outline by g px (for the rim)
 const y=FY[k],p=PROF[k];c.moveTo(s*(SW-2),y+g);c.lineTo(s*(SW-2),y-p[0][1]-g)
 if(SHARP[k])for(const [x,h] of p)c.lineTo(s*x,y-h-g);else for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],z=p[i+2]||[b[0]+80,TH];c.quadraticCurveTo(s*b[0],y-b[1]-g,s*(i<p.length-2?(b[0]+z[0])/2:b[0]+30),y-(i<p.length-2?(b[1]+z[1])/2:TH)-g)}
 const e=p.at(-1)[0];for(let i=1;i<=18;i++){const x=e+i*150;c.lineTo(s*x,y-TH-g+10*sin(i*2.1+k.length))}c.lineTo(s*(e+2760),y+g);c.closePath()}
// ---------- rock ----------
const chip=(x,y,r,f,sd,w=3)=>{const p=[];for(let i=0;i<7;i++){const a=i*TAU/7+rand(sd+i)*.5,q=r*(.75+.4*rand(sd*3+i));p.push(x+q*cos(a),y+q*.72*sin(a))}blob(p,f,w?K+'55':null,w,.25)}
function gems(x,y,s,n,cols,a0=-PI/2,sp=1.5,sd=1,ink=4){for(let i=0;i<n;i++){const a=a0+(n>1?i/(n-1)-.5:0)*sp,l=s*(.6+.6*rand(sd+i*3)),w=s*(.15+.1*rand(sd+i)),co=cols[i%cols.length];push(x+6*(i-n/2),y,a+PI/2);poly([-w,4,-w*.9,-l*.72,0,-l,w*.9,-l*.72,w,4],co,K,ink);poly([-w,4,-w*.9,-l*.72,-w*.1,-l*.6,0,4],lit(co,.45));poly([w*.35,4,w*.3,-l*.55,w*.9,-l*.72,w,4],lit(co,-.25));pop()}}
const shroom=(x,y,s,co,sd=0,sw=0)=>{push(x,y,.05*sin(T*1.2+sd)*(sw?1:0)+.16*(rand(sd)-.5),s);curve([0,2,-5,-28,2,-56],K,25);curve([0,2,-5,-28,2,-56],'#f4ead0',16);curve([-5,2,-9,-28,-3,-52],'#ffffff',4);blob([-50,-50,-38,-88,2,-106,42,-88,54,-50,2,-60],radial(0,-80,62,lit(co,.35),co,lit(co,-.3)),K,5,.5);for(const [u,v,r] of [[-24,-72,9],[6,-90,8],[28,-70,10]])dot(u,v,r,lit(co,.7),null,0,r*.7);pop()}
const TILE=1500
const rockPic=i=>{const [k,y0,y1]=BAND[i],h=min(1500,y1-y0),[a,m,d]=ROCK[k];return layer('rock'+k,TILE,h,()=>{
 box(0,0,TILE,h,vert(0,h,a,m,d));const R=j=>rand(i*977+j)
 // big soft plates, seamless left to right
 for(let j=0;j<46;j++){const x=R(j)*TILE,y=R(j+50)*h,r=34+70*R(j+99);for(const o of [-TILE,0,TILE])chip(x+o,y,r,j%3?lit(m,.1+.14*R(j+7)):lit(d,.12),j*13+i,2.6)}
 if(k==='mud'){for(let j=0;j<15;j++){const x=R(j+200)*TILE,l=70+190*R(j+220),b=(R(j+230)-.5)*130;for(const [w,q] of [[17,K],[10,'#6a3c22'],[3,'#a06a3e']])curve([x,-6,x+b*.3,l*.4,x+b*.7,l*.7,x+b,l],q,w*(1-.4*R(j)));}
  for(let j=0;j<5;j++){const x=100+R(j+260)*1300,y=150+R(j+270)*260;push(x,y,R(j)*2);curve([-26,0,-9,-10,9,9,26,0],K,15);curve([-26,0,-9,-10,9,9,26,0],'#ff9a9a',8);dot(25,-1,2,K);pop()}
  for(const [x,y] of [[330,330],[1180,240]]){push(x,y,.4);poly([-18,-26,8,-26,10,2,32,8,32,24,-18,24],'#5d6b7c',K,4.4);pop()}}
 if(k==='rail'){for(let j=0;j<16;j++){const y=R(j+200)*h,x=R(j+210)*TILE;for(const o of [-TILE,0])pathL([x+o,y,x+o+260,y-60,x+o+520,y-66],lit(d,-.1)+'88',5)}for(let j=0;j<9;j++){const x=R(j+300)*TILE,y=60+R(j+310)*(h-120);gems(x,y,30,3,['#ffcf5a','#ffe08a'],-PI/2+R(j)*6,1.6,j,3.4)}}
 if(k==='bone'){for(let j=0;j<6;j++)pathL([0,h*(j+.5)/6,400,h*(j+.5)/6+16,900,h*(j+.5)/6-10,TILE,h*(j+.5)/6],lit(d,.1)+'77',7)
  for(const [x,y,s] of [[190,90,1],[1290,390,.8]]){push(x,y,0,s);for(const [w,q] of [[19,K],[10,CREAM]]){const P=[];for(let u=0;u<34;u++){const b=u*.38,z=5+u*1.5;P.push(z*cos(b),z*sin(b))}pathL(P,q,w)}pop()}
  push(760,420,.1);for(const [w,q] of [[24,K],[14,CREAM]]){curve([-180,0,-60,-20,60,-16,170,10],q,w);for(let j=0;j<7;j++)curve([-120+j*40,-14,-132+j*40,24,-112+j*40,56],q,w*.66)}pop()}
 if(k==='ice'){for(let j=0;j<12;j++){const x=R(j+200)*TILE,y=R(j+210)*h;poly([x,y,x+90,y-44,x+150,y+6,x+70,y+60],'#ffffff2e');pathL([x-40,y+50,x+30,y,x+120,y-70],'#ffffff66',4)}
  for(const [x,y,f] of [[240,110,1],[1180,350,-1]]){push(x,y,0,f*1.5,1.5);blob([-34,0,-8,-17,24,-10,34,0,24,10,-8,17],'#3f86b4',K+'99',3.4);poly([-30,0,-54,-17,-50,0,-54,17],'#3f86b4',K+'99',3.4);dot(20,-3,5,'#fff',K,2);pop()}}
 if(k==='gem')for(let j=0;j<20;j++){const x=R(j+200)*TILE,y=R(j+210)*h;gems(x,y,34+34*R(j),3+j%3,[['#ff7ad8','#ffb0ea'],['#5af0e0','#b0fff4'],['#ffd45a','#fff0b0']][j%3],-PI/2+(R(j+3)-.5)*5,1.5,j,3.6)}
 if(k==='glow'){for(let j=0;j<18;j++){const x=R(j+200)*TILE,y=R(j+210)*h;for(const o of [0])curve([x,y,x+60,y+34,x+130,y+10,x+200,y+46],'#a8ffd055',5);dot(x,y,6+8*R(j),'#b0ffdc')}for(let j=0;j<11;j++)shroom(R(j+300)*TILE,40+R(j+310)*(h-60),.34+.3*R(j),['#ff8ab8','#8ad8ff','#ffd06a'][j%3],j)}
 if(k==='ember')for(let j=0;j<15;j++){const x=R(j+200)*TILE,y=R(j+210)*h,P=[x,y,x+44,y+30,x+66,y+90,x+130,y+120];pathL(P,K,15);pathL(P,'#f0a030',8);pathL(P,'#fff0a8',3)}
 if(k==='deep'){for(let j=0;j<22;j++){const x=R(j+200)*TILE,y=R(j+210)*h;gems(x,y,50+50*R(j),3,['#3f5cb8','#5a8ae0'],-PI/2+(R(j+3)-.5)*6,1.3,j,4)}for(let j=0;j<8;j++){const x=R(j+400)*TILE,y=300+R(j+410)*1100;dot(x,y,46,null,'#5a68b866',8);dot(x,y,22,null,'#5a68b866',6)}}
 },.8)}
function strata(){const [x0,x1]=edgeX();for(let i=0;i<BAND.length;i++){const [k,y0,y1]=BAND[i];if(!seeY(y0-30,y1+30))continue;const v=rockPic(i),h=min(1500,y1-y0);for(let y=y0;y<y1;y+=h)for(let j=floor((x0-i*370)/TILE);j*TILE+i*370<x1;j++)c.drawImage(v,j*TILE+i*370,y,TILE+1,h+1)}
 for(let i=1;i<BAND.length;i++){const y=BAND[i][1];if(!seeY(y-40,y+40))continue;const P=[x0,y-64],Q=[];for(let x=floor(x0/60)*60;x<=x1+60;x+=60){const u=y+12*sin(x*.011+i*2)+7*sin(x*.031+i);P.push(x,u);Q.push(x,u)}P.push(x1+60,y-64);{const co=ROCK[BAND[i-1][0]][2],g=c.createLinearGradient(0,y-64,0,y-4);g.addColorStop(0,co+'00');g.addColorStop(1,co);poly(P,g)}pathL(Q,K,7);pathL(Q.map((v,j)=>j%2?v+7:v),lit(ROCK[BAND[i][0]][0],.25),5)}}
// ---------- chambers ----------
const inCave=(k,fn)=>{c.save();c.beginPath();halfCave(k,-1);halfCave(k,1);c.rect(-SW-4,FY[k]-PROF[k][0][1],2*SW+8,PROF[k][0][1]);c.clip();fn();c.restore()}
function cave(k){const q=pk(k);if(q<=0||!seeY(FY[k]-420,FY[k]+60))return;const y=FY[k],[a,m,d,b]=ROCK[k];c.save();if(q<1){c.beginPath();c.rect(-1800*q-60,y-460,3600*q+120,560);c.clip()}
 c.beginPath();halfCave(k,-1);halfCave(k,1);c.lineJoin='round';paint(null,K,15);paint(null,lit(a,.2),8)
 inCave(k,()=>{const g=c.createRadialGradient(0,y-120,60,0,y-120,1000);g.addColorStop(0,lit(b,.16));g.addColorStop(.5,b);g.addColorStop(1,lit(b,-.55));c.fillStyle=g;c.fillRect(-3600,y-430,7200,440);BACK[k]?.(y);box(-3600,y-16,7200,20,lit(d,-.1));box(-3600,y-16,7200,5,lit(m,.2))});c.restore()}
const post=(x,y,h,w=22,co=WD)=>{box(x-w/2,y-h,w,h,hor(x-w/2,w,lit(co,.18),co,lit(co,-.3)),K,4.4,3);line(x-w*.2,y-h+14,x-w*.2,y-16,lit(co,-.35),2.6)}
const beam=(x0,x1,y,w=22,co=WD)=>{box(x0,y-w/2,x1-x0,w,vert(y-w/2,w,lit(co,.25),co,lit(co,-.3)),K,4.4,3);for(let x=x0+16;x<x1;x+=90)dot(x,y,3.6,SK,K,2)}
let LOFF=null
const hangLamp=(x,y,l,col='#ffcf6a',s=1)=>{const off=LOFF&&LOFF(x,y);if(off)col='#4a4454';const a=.07*sin(T*1.5+x);push(x,y,a);line(0,0,0,l,K,4);push(0,l,0,s);poly([-17,8,17,8,9,-8,-9,-8],'#4a5668',K,4);dot(0,12,10,col,K,3.4);pop();pop();if(!off)lite(x-sin(a)*l,y+l+16,128*s,col,.62)}
const BACK={ // what stands at the back of every chamber: nothing here moves from its place
 mud(y){for(const s of [-1,1]){for(const x of [150,300,440]){post(s*x,y-10,200)}beam(Math.min(s*130,s*460),Math.max(s*130,s*460),y-206);for(let i=0;i<4;i++){const x=s*(200+i*60);curve([x,y-214,x+8,y-196+8*i,x-5,y-176+9*i],'#8a5a34',6)}}
  for(const [x,w] of [[-374,74],[226,66]]){box(x-w/2,y-120,w,8,WL,K,3.4);for(let i=0;i<3;i++){const u=x-w/2+14+i*21;box(u-7,y-142,14,22,['#d8584a','#5a9a8a','#e8b84a'][i],K,3,3)}}
  hangLamp(-226,y-204,34);hangLamp(372,y-204,34)},
 rail(y){for(const s of [-1,1])for(const x of [215,440]){const q=s*x;c.beginPath();c.moveTo(q-84,y-16);c.lineTo(q-84,y-120);c.arc(q,y-120,84,PI,TAU);c.lineTo(q+84,y-16);c.closePath();paint('#1c2838',K,5);for(let i=0;i<9;i++){const a=PI+i*PI/8;push(q+96*cos(a),y-120+96*sin(a),a+PI/2);box(-15,-12,30,24,i%2?'#8ea2c0':'#6f84a4',K,3.4,3);pop()}for(const e of [-1,1])for(let i=0;i<4;i++)box(q+e*96-12,y-112+i*25,24,24,i%2?'#8ea2c0':'#6f84a4',K,3.4,3)}
  hangLamp(-328,y-208,26,'#a8f0ff');hangLamp(328,y-208,26,'#a8f0ff')},
 bone(y){for(const s of [-1,1])for(let i=0;i<5;i++){const x=150+i*112,h=262+40*sin((i+.5)/5*PI);for(const [w,q] of [[35,K],[24,'#f6e6c2'],[7,'#ffffffaa']])curve([s*(x-40),y-h-40,s*(x+22),y-h*.72,s*(x+30),y-h*.34,s*(x+4),y-10],q,w,.6)}
  for(const s of [-1,1])for(let i=0;i<4;i++){const x=s*(205+i*112);dot(x,y-58,5,'#ffd070')}
  hangLamp(-300,y-318,70,'#ffdc8a',1.2);hangLamp(300,y-318,70,'#ffdc8a',1.2)},
 ice(y){for(const s of [-1,1]){for(let i=0;i<7;i++){const x=s*(140+i*62);icicles(Math.min(x,x+s*50),Math.max(x,x+s*50),y-PROF.ice.reduce((a,p)=>p[0]<abs(x)+30?p[1]:a,210)+(i%2?8:-6),54,i*9)}for(let i=0;i<4;i++)poly([s*(150+i*110),y-16,s*(190+i*110),y-120-30*(i%2),s*(240+i*110),y-16],'#7cc4e444',null)}
  hangLamp(-250,y-226,44,'#dffaff',1.1);hangLamp(260,y-226,44,'#dffaff',1.1)},
 gem(y){for(const s of [-1,1])for(let i=0;i<5;i++){const x=s*(165+i*98);gems(x,y-12,80+46*(i%2),4,[['#ff7ad8','#c85ae8'],['#4fe0d8','#8affee']][(i+(s>0?1:0))%2],-PI/2,1.1,i*7+s+2);lite(x,y-60,100,i%2?'#ff8ae0':'#6affee',.3)}
  for(const s of [-1,1])gems(s*350,y-322,62,5,['#ffd45a','#fff0b0','#ffb04a'],PI/2,1.5,4);lite(-350,y-280,150,'#ffe08a',.45);lite(350,y-280,150,'#ffe08a',.45)},
 glow(y){for(const s of [-1,1]){shroom(s*470,y-10,2.1,s>0?'#ff7ab0':'#5ac8ff',s+3,1);shroom(s*590,y-10,1.3,'#ffc85a',s+7,1);shroom(s*190,y-10,1.35,s>0?'#5ac8ff':'#ff7ab0',s+5,1);lite(s*470,y-190,190,s>0?'#ff8ac0':'#7ad8ff',.5);for(let i=0;i<7;i++){const x=s*(120+i*84);curve([x,y-360,x+6,y-310+10*(i%3),x-4,y-262+22*(i%3)],'#7affc8aa',4);dot(x-4,y-258+22*(i%3),6,'#d0ffec');lite(x-4,y-258+22*(i%3),34,'#8affd8',.6)}}},
 ember(y){for(const s of [-1,1]){for(const x of [180,420,660]){box(s*x-20,y-PROF.ember.reduce((a,p)=>p[0]<=x+20?p[1]:a,262)-30,40,460,hor(s*x-20,40,'#d8964a','#a8622c','#6a381c'),K,5);for(let i=0;i<5;i++)dot(s*x,y-50-i*62,5,GL,K,2.4)}
   dot(s*540,y-120,64,'#3a1a24',K,7);dot(s*540,y-120,50,radial(s*540,y-120,50,'#fff4b0','#ffb03a','#e0582a'),K,4);for(let i=-1;i<2;i++)line(s*540+i*22,y-166,s*540+i*22,y-74,K,7);lite(s*540,y-120,200,'#ffa03a',.55+.1*sin(T*5+s))}}}
// ---------- the shaft ----------
function shaft(){const y1=SHAFT,y0=max(0,cam.y-560/cam.z),y2=min(y1,cam.y+560/cam.z);if(y2<=y0)return
 for(const [k,a,b] of BAND){const u=max(a,y0),v=min(b,y2);if(v<=u)continue;const [,,d,bk]=ROCK[k];box(-SW,u,2*SW,v-u+1,hor(-SW,2*SW,lit(bk,-.4),lit(bk,.1),lit(bk,-.4)))}
 for(let y=floor(y0/118)*118+40;y<y2;y+=118){if(y>y1-20||y<12)continue;box(-SW+4,y,2*SW-8,13,vert(y,13,'#b87a44','#6a3e22'),K,3.6);for(const s of [-1,1])dot(s*(SW-14),y+6,3.4,SK,K,2)}
 for(const s of [-1,1]){let P=[];for(let y=y0;y<=y2+30;y+=30){const o=FLS.some(k=>k!=='top'&&has(k)&&y>FY[k]-PROF[k][0][1]&&y<FY[k]+4);if(o){if(P.length>3){pathL(P,K,12);pathL(P,'#ffffff44',3)}P=[];continue}P.push(s*(SW+3*sin(y*.07+s)),min(y,y1))}if(P.length>3){pathL(P,K,12);pathL(P,'#ffffff44',3)}}
 if(y1<cam.y+600/cam.z&&!HOLLOW){const P=[-SW,y1];for(let i=0;i<=8;i++)P.push(-SW+i*2*SW/8,y1-9*rand(i+3));P.push(SW,y1+22,-SW,y1+22);poly(P,ROCK[(BAND.find(b=>y1<b[2])||BAND[7])[0]][1],K,5)}}
const LDX=-58 // the ladder that everybody uses, one from top to bottom
function ladderAll(){const y0=max(-6,cam.y-560/cam.z),y2=min(SHAFT-4,cam.y+560/cam.z);if(y2<=y0||L<2)return;for(const u of [-13,13]){line(LDX+u,y0,LDX+u,y2,K,8);line(LDX+u,y0,LDX+u,y2,WL,3.6)}for(let y=ceil(y0/22)*22;y<y2;y+=22){line(LDX-13,y,LDX+13,y,K,6);line(LDX-13,y,LDX+13,y,WL,2.8)}}
function floorsFront(){ // the walkway over the shaft on every built floor: a wooden bridge with a hole for the lift
 for(const k of FLS){if(k==='top'||!has(k)||!seeY(FY[k]-30,FY[k]+60)||S?.lv.nobridge?.(k,T))continue;const y=FY[k],d=ROCK[k][2];box(-SW-18,y-6,2*SW+36,13,vert(y-6,13,WL,WD,WDN),K,4,3);for(let i=-3;i<4;i++)line(i*28,y-4,i*28,y+5,'#5a331888',2.6);for(const u of [-SW+6,SW-6])poly([u-10,y+8,u+10,y+8,u+(u<0?-10:10),y+30],SK,K,3.4)}}
// ---------- the lift and Squeaky, the bathtub on wheels ----------
function winchTop(x,y,a,s=1){push(x,y,a,s);dot(0,0,34,GK,K,5);dot(0,0,25,GD,K,3);for(let i=0;i<5;i++){const b=i*TAU/5;line(0,0,25*cos(b),25*sin(b),K,6)}dot(0,0,8,SV,K,3);pop()}
let SQ=0 // 0..1 how loud the wheel is
// (0,0) = top of the rail under the middle. o.a tilt, o.roll wheel angle, o.hide front
const TUBP=[-74,-62,-66,-34,-52,-14,52,-14,68,-36,80,-70]
function tub(x,y,o={},part=2){push(x,y,o.a??0,o.s??1)
 if(part!==1){blob([-78,-62,-58,-70,60,-76,84,-72,64,-62,-60,-54],'#b8ada0',K,4,.4)}
 if(part!==0){blob(TUBP,vert(-72,62,'#ffffff',TUB,'#d8cfc4'),K,5.4,.32);curve([-82,-62,-60,-57,56,-63,88,-76],K,16);curve([-82,-62,-60,-57,56,-63,88,-76],'#ffffff',8);
  poly([-60,-40,-38,-47,-29,-30,-52,-22],'#d8602e99');poly([30,-26,54,-44,60,-32,44,-18],'#d8602e88');curve([-20,-47,12,-50,34,-50],'#ffffff',5)
  curve([70,-68,76,-104,98,-104,98,-90],K,13);curve([70,-68,76,-104,98,-104,98,-90],GD,6.5);dot(75,-87,6,'#e8404a',K,2.6)
  for(const u of [-40,42]){push(u,-10);poly([-9,-8,9,-8,5,8,-5,8],GD,K,3.4);pop()}
  for(const [i,u] of [[0,-40],[1,42]]){const sq=i===0?SQ:0;push(u+(sq?1.6*sin(T*61):0),-4,(o.roll??0)+i);dot(0,0,19,SK,K,5);dot(0,0,11.5,'#c8702e',K,3);for(let j=0;j<4;j++)line(0,0,15*cos(j*PI/2),15*sin(j*PI/2),K,4);pop()}}
 pop()}
// the squeal: jagged rings that leave the bad wheel. Crystal and glass can't stand it
function squeal(x,y,k,R=260,n=4){if(k<=0)return;for(let i=0;i<n;i++){const q=(T*1.7+i/n)%1,r=30+R*q,P=[];for(let j=0;j<=44;j++){const a=j*TAU/44,z=r+(j%2?9:-9)*(1+q);P.push(x+z*cos(a),y+z*sin(a))}push();alpha(k*(1-q)**1.2);pathL(P,K,10*(1-q)+4);pathL(P,i%2?'#fff27a':'#ff8ad0',6*(1-q)+2);pop()}}
function cage(x,y,o={}){push(x,y,o.a??0);line(-50,-150,0,-196,K,7);line(50,-150,0,-196,K,7);line(-50,-150,0,-196,GD,3);line(50,-150,0,-196,GD,3);box(-62,-156,124,15,vert(-156,15,GL,GK),K,4.4,4);for(const u of [-54,54]){line(u,-142,u,0,K,11);line(u,-142,u,0,GD,5)}box(-66,-4,132,16,vert(-4,16,WL,WDN),K,4.6,4);hangLamp(0,-142,10,'#ffe08a',.6);pop()}
const rope=(x,y0,y1)=>{line(x,y0,x,y1,K,7);line(x,y0,x,y1,'#e8d2a0',3);for(let y=ceil(y0/16)*16;y<y1;y+=16)line(x-2,y,x+2,y+5,'#a8804a',2)}
// ---------- morning over the grass ----------
const skyPic=()=>layer('sky',960,540,()=>{box(0,0,960,540,vert(0,430,'#6fc8c8','#a8dcc8','#ffe6b0','#ffbf8a'));glow(690,330,300,'#fff6d0',.9,190);dot(690,330,44,'#fffbe6')
 poly([0,400,120,372,150,300,186,290,420,292,452,304,490,374,640,398,960,404,960,540,0,540],'#7fa8b0');poly([0,420,200,400,420,414,700,396,960,420,960,540,0,540],'#9cbc98')
 for(const [x,y,s] of [[90,404,.7],[560,392,.55],[880,412,.8]]){push(x,y,0,s);line(0,10,0,-50,'#5a7a6a',9);line(0,-34,-24,-62,'#5a7a6a',6);line(0,-34,26,-60,'#5a7a6a',6);dot(-4,-70,64,'#5a8a70',null,0,15);dot(24,-80,40,'#6a9a7a',null,0,11);pop()}})
function surface(){if(cam.y-540/cam.z>30)return;const px=.1*cam.x;c.drawImage(skyPic(),-40-px*.4,min(0,60-.25*(cam.y+150)),2000,1125);for(let i=0;i<5;i++){const x=((i*520+T*7-cam.x*.2)%2500+2500)%2500-260,y=110+i*67%230;push(x,y,0,1+.3*(i%3));alpha(.9);blob([-80,10,-50,-18,-12,-14,14,-36,54,-22,90,8],'#fffaf0',null);pop()}}
// the hollow under the last floor: nobody dug it
let HOLLOW=0
function abyss(k=1){if(!HOLLOW||!seeY(3440,5300))return;const P=[-240,3486,-620,3530,-1180,3680,-1650,3960,-1800,4400,-1700,4900,-900,5240,0,5300,900,5240,1700,4900,1800,4400,1650,3960,1180,3680,620,3530,240,3486,0,3478];blob(P,radial(0,4050,1700,'#3a3a86','#1b1c4c','#0a0a22'),K,16,.4);for(let i=0;i<15;i++){const a=PI+(i+.5)*PI/15,x=1640*cos(a),y=4300+770*sin(a);if(abs(x)<230)continue;gems(x,y,120+70*rand(i),4,[['#3f6ad0','#7ab0ff'],['#57e6f2','#b0f6ff'],['#8a5ad8','#c8a0ff']][i%3],a+PI,1.2,i,6);if(i%3===1)lite(x,y+50,200,'#57e6f2',.35)}}
function grass(){if(!seeY(-120,60))return;const [x0,x1]=edgeX();for(const [u,v] of [[x0,-SW-4],[SW+4,x1]]){poly([u,-4,v,-4,v,24,u,24],'#77b45a');line(u,24,v,24,'#4f8a42',6)}const P=[x0,16];for(let x=floor(x0/40)*40;x<=x1+40;x+=40)P.push(x,-10+4*sin(x*.02)),P.push(x+20,18+6*sin(x*.05));P.push(x1+40,-30,x0,-30);for(let x=floor(x0/34)*34;x<x1;x+=34){if(abs(x)<SW+10)continue;const h=12+10*rand(abs(x)|0);poly([x-7,0,x-2,-h,x+2,-4,x+6,-h*.8,x+10,0],'#8cc86a',K,2.6)}line(x0,0,-SW-6,0,K,5);line(SW+6,0,x1,0,K,5)}
function headframe(){if(!seeY(-320,20))return;for(const s of [-1,1]){push(s*96,0,-s*.2);post(0,0,262,20);pop()}beam(-82,82,-96,18);beam(-62,62,-204,18);for(const s of [-1,1]){line(s*80,-92,-s*52,-200,K,12);line(s*80,-92,-s*52,-200,WD,6)}box(-52,-264,104,14,WD,K,4.4,3);winchTop(0,-238,-LIFTY*.03,.82);
 push(-214,0,-.05);post(0,0,86,13);poly([-76,-132,70,-138,92,-112,72,-84,-74,-80],WL,K,5);label('MINE',-8,-108,48,'#7a3a1c',null,0,'center',F1);pop()
 push(206,0);box(-46,-58,92,58,vert(-58,58,'#e88a5a','#b85a38'),K,5,3);poly([-60,-54,-46,-92,48,-92,60,-54],'#4f9a94',K,5);box(-14,-40,28,40,'#5a3020',K,4,3);dot(8,-20,3,GD);pop()}
function darkness(d,L0){if(d<=.01)return
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(8,6,26,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));if(X<-R||X>480+R||Y<-R||Y>270+R)continue;const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.5,`rgba(0,0,0,${(a??1)*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'}
let DK=null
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
// ===================== What keeps the tunnels shut: every layer has its own door, made of what was found there =====================
const CC=['#ff5f6d','#f2b33a','#57e6f2','#8fd36a','#c88af0','#ffffff'],wide=()=>620
let GT={} // 'mud1' -> {op 0 shut..1 open, hp 1..0, t: last blow}
const gst=(k,s)=>GT[k+(s>0?'+':'-')]||{},gateX=k=>FW[k]+34
const jolt=(k,s)=>{let a=0;for(const q of S?.touch||[])if(q[4]===k&&q[5]===s){const w=T-q[0];if(w>0&&w<.5)a+=exp(-9*w)*sin(w*44)}for(const q of S?.lv.zap||[])if(q[1]===k&&q[2]===s){const w=T-q[0];if(w>-.3&&w<.6)a+=w<0?-.8*E(-.3,0,w):2.2*exp(-7*w)*cos(w*30)}const g=gst(k,s);if(g.t!==undefined&&T>g.t&&T<g.t+.7)a+=1.8*exp(-7*(T-g.t))*sin((T-g.t)*40);return a}
const gateAge=(k,s)=>{const lv=S?.lv;if(!lv)return 9;let a=9;const g=lv.dig?.[k];if(g)a=T-g[0]-(g[1]??2)*.94;if(lv.nogate)for(let d=.02;d<.36;d+=.02)if(T-d>=0&&lv.nogate(k,s,T-d)){a=min(a,d);break}return max(0,a)}
const gate=(k,s)=>{if(!has(k)||!seeY(FY[k]-240,FY[k]+40)||(LOST[k+(s>0?'+':'-')]||0)>=1)return;if(S?.lv.nogate?.(k,s,T))return;const g=gst(k,s),j=jolt(k,s),r=gateAge(k,s)/.34,up=r>=1?1:max(.04,1+2.2*(r-1)**3+1.2*(r-1)**2);push(s*FW[k]+s*-5*abs(j),FY[k],0,s,up);GATE[k]?.(g.op||0,g.hp??1,j,s);pop()}
const GATE={
 mud(op,hp,j){ // two old mattresses on springs behind planks: whoever pushes, flies
  push(0,0,.02*j);for(const u of [-22,22])for(const v of [-36,-78,-120]){const P=[];for(let i=0;i<9;i++)P.push(-44+i*5-3*j,v+(i%2?-8:8));pathL(P,K,7);pathL(P,SV,3)}
  for(let i=0;i<2;i++){const y=-8-i*72;push(4+4*j*(i?1:.4),y,0);blob([-12,0,-16,-34,-10,-68,16,-70,24,-34,18,2],i?'#f0e0d0':'#a8d4dc',K,5,.35);for(let u=-1;u<2;u++)pathL([-12,-34+u*18,20,-34+u*18],i?'#e0606a':'#4f8ea0',4);for(const v of [-50,-20])dot(5,v,3,K);pop()}
  if(hp>.3)for(const [y,a] of [[-40,.1],[-98,-.12]]){push(28,y,PI/2+a);box(-50,-9,100,18,vert(-9,18,WL,WD,WDN),K,4.6,3);for(const u of [-38,38])dot(u,0,3.6,SK,K,2);pop()}pop()},
 rail(op,hp,j){ // CHOMPY: a friendly enamel rock muncher
  const ch=.5+.5*sin(T*(abs(j)>.05?26:5)),q=10*ch;box(-66,-150,92,150,vert(-150,150,'#f0705a','#d8483e','#9a2c2e'),K,5.4,16);box(-58,-142,76,36,'#ffe3a0',K,4,10)
  for(const [x,r] of [[-38,14],[0,14]]){dot(x,-124,r,'#fff',K,4);const a=-2.2+1.6*abs(j)+.3*sin(T*2+x);line(x,-124,x+9*cos(a),-124+9*sin(a),'#d8302e',4);dot(x,-124,3,K)}
  for(let i=0;i<5;i++)dot(-56+i*18,-92,3.4,GL,K,2)
  poly([22,-100,70,-112-q*.3,74,-76-q*.5,22,-66],'#e85a4a',K,5);poly([22,-10,76,-8+q*.2,72,-44+q*.6,22,-52],'#c83e38',K,5);for(let i=0;i<4;i++){poly([26+i*12,-68-q*.4,38+i*12,-70-q*.4,32+i*12,-54-q*.3],CREAM,K,3);poly([26+i*12,-46+q*.5,38+i*12,-45+q*.5,32+i*12,-60+q*.4],CREAM,K,3)}
  push(-50,-158);box(-8,-26,16,28,SK,K,4);puff(0,-34-10*ch,22,1,.5);pop()},
 bone(op,hp,j){ // the head of something that died here long ago. it still bites
  const q=.1+.16*(.5+.5*sin(T*2.4))+.4*max(0,j)+op;push(-34,-52,-q*.55);blob([-52,-6,-64,-60,-30,-100,20,-104,54,-74,96,-60,104,-30,60,-20,0,-10],vert(-104,100,'#fff6dc','#ecd6a4','#b8935a'),K,6,.5);dot(8,-66,18,'#3a2418',K,5);dot(10,-64,7,'#ffb03a');lite(10,-64,60,'#ffb03a',.8);dot(84,-48,6,K,null,0,4);for(let i=0;i<5;i++)poly([22+i*17,-22,36+i*17,-25,30+i*17,-2],'#fffbe8',K,3.4);pathL([-40,-66,-22,-76],'#b8935a',5);pop()
  push(-34,-44,q*.5);blob([-50,0,-40,34,10,42,66,34,92,10,60,14,0,12],vert(0,42,'#ecd6a4','#b8935a'),K,6,.45);for(let i=0;i<4;i++)poly([20+i*17,16,34+i*17,14,28+i*17,-8],'#fffbe8',K,3.4);pop();dot(-62,-48,13,GD,K,5);dot(-62,-48,5,K)},
 ice(op,hp,j){ // three blocks of ice and a trumpet that plays snow
  for(let i=0;i<3;i++){push(3*j*(i-1),-i*52);box(-30,-52,58,52,grad(-30,-52,58,52,'#f4fdff','#a8e0f4','#5aa8d8'),K,5,7);poly([-22,-46,8,-46,-16,-22],'#ffffffaa');pathL([-8,-10,18,-34],'#ffffff99',4);pop()}
  if(hp<.7)pathL([-26,-118,-4,-96,-14,-74,16,-58,2,-30],K,4);push(-58,-104,-.1+.03*sin(T*3));line(0,20,0,104,K,12);line(0,20,0,104,SK,7);poly([-34,-12,20,-16,64,-36,64,36,20,16,-34,12],vert(-36,72,'#8fe0f0','#3f9ac0'),K,5);dot(64,0,9,'#eafcff',K,4.4,35);for(let i=0;i<5;i++){const q=(T*1.6+i/5)%1;dot(76+90*q,(rand(i+9)-.5)*50*q,6*(1-q*.4),'#fff',K,1.6)}pop()},
 gem(op,hp,j,s){ // light caught between two crystals
  gems(0,0,86,4,['#57e6f2','#c8fbff'],-PI/2,.9,3,4.6);gems(0,-TH-6,70,4,['#57e6f2','#c8fbff'],PI/2,.9,5,4.6);const k=(.5+.12*sin(T*6)+.4*abs(j))*hp;adding(()=>{for(let y=-20;y>-TH+10;y-=27)for(let x=0;x<2;x++){const P=[],r=17;for(let i=0;i<6;i++){const a=i*PI/3+PI/6;P.push(-8+x*28+(floor(-y/27)%2?14:0)+r*cos(a),y+r*sin(a))}c.globalAlpha=k*.75;poly(P,'#5ae8ff66','#c8fbff',4)}});lite(6,-80,130,'#5ae8ff',.5*hp)},
 glow(op,hp,j){ // the bouncer: a mushroom as wide as the tunnel
  push(-30,-74,PI/2+.03*sin(T*1.6),1+.1*j,1-.12*j);curve([0,70,0,30,0,0],K,64);curve([0,70,0,30,0,0],'#f4ead0',50);blob([-84,8,-72,-52,-20,-80,30,-78,78,-48,86,8,0,-8],radial(-10,-40,100,'#ffc0dc','#ff6aa8','#b8306e'),K,6.4,.5);for(const [u,v,r] of [[-44,-34,13],[4,-58,14],[46,-32,12],[-8,-22,8]])dot(u,v,r,'#fff0f6',null,0,r*.7);pop();lite(10,-74,130,'#ff8ac8',.45)},
 ember(op,hp,j){ // the sun door: a round plate of brass that shuts like an eye
  const q=op;box(-34,-TH-14,62,TH+14,vert(-TH,TH,'#c8823a','#8a4f22','#5a3018'),K,6,8);for(let i=0;i<5;i++)for(const u of [-26,20])dot(u,-14-i*32,4,GL,K,2);dot(-3,-80,58,GK,K,6);dot(-3,-80,47,radial(-3,-80,47,'#fff8c8','#ffc43a','#f07a2a'),K,4.6);for(let i=0;i<8;i++){const a=i*PI/4+T*.3,r0=20,r1=47;push(-3,-80,a);poly([r0,-7,r1,-15*(1-q),r1,15*(1-q),r0,7],GD,K,3.4);pop()}dot(-3,-80,17,'#8a4f22',K,4);lite(-3,-80,170,'#ffb03a',.6+.2*abs(j))}}
// ---------- machines in the chambers ----------
const nugget=(x,y,o={})=>{ // NUGGET, a small robot somebody left in the crystal layer
 const a=sin(T*9)*(o.run??0);push(x,y-abs(a)*4,0,(o.d??1)*(o.s??1),o.s??1);for(const u of [-15,15]){line(u,-26,u+8*a*sign(u),-5,K,12);line(u,-26,u+8*a*sign(u),-5,SK,6);box(u-10+8*a*sign(u),-9,24,10,'#3f4f66',K,3.4,4)}
 box(-32,-78,64,54,vert(-78,54,'#7ae0d8','#3fa8a8','#28706e'),K,5,14);box(-20,-64,42,20,'#15303a',K,3.4,6);for(const u of [-8,10])dot(u+2*sin(T),-54,5,'#ffe86a');lite(0,-54,40,'#ffe86a',.6);dot(0,-34,5,'#ff5f6d',K,2.4);line(0,-78,0,-96,K,6);dot(0,-99,7,'#ffd24a',K,3.4);lite(0,-99,40,'#ffd24a',.5+.4*sin(T*6));const g=o.dr??0;push(28,-52,-.1+.06*sin(T*30)*g);box(0,-9,22,18,SK,K,4,4);poly([22,-13,56+3*sin(T*40)*g,0,22,13],GD,K,4.4);for(let i=0;i<3;i++)line(27+i*9,-9+i*3,31+i*9,10-i*3,GK,3);pop();pop()}
const sunLamp=(x,y,o={})=>{ // the SUN LAMP: a brass daisy on wheels that throws warm light
 push(x,y);for(const u of [-34,34])dot(u,-15,16,SK,K,5),dot(u,-15,6,GD,K,3);box(-50,-40,100,20,vert(-40,20,GL,GK),K,5,5);push(0,-74,o.a??0);box(-62,-24,62,48,vert(-24,48,'#e8a04a','#a85f28'),K,5,10);for(let i=0;i<8;i++){const b=-1.25+i*.357;push(8,0,b);blob([6,-9,40,-17,56,0,40,17,6,9],i%2?'#ffd24a':'#ffb02e',K,4.4,.4);pop()}dot(10,0,26,radial(10,0,26,'#ffffff','#fff0a0','#ffb03a'),K,5);lite(16,0,150,'#ffe07a',.5+.5*(o.k??.3));pop();pop()}
const beamLight=(x,y,u,v,k,w=30,col='#ffe07a')=>{if(k<=0)return;const a=atan2(v-y,u-x),l=hypot(u-x,v-y);push(x,y,a);adding(()=>{for(const [q,z] of [[2.3,.25],[1.35,.4],[.7,.9]]){c.globalAlpha=z*k;box(0,-w*q/2,l,w*q,vert(-w*q/2,w*q,col+'00',q<1?'#ffffff':col,col+'00'))}});for(let i=0;i<9;i++){const q=(T*1.9+i/9)%1;star(l*q,(rand(i+5)-.5)*w*1.4,5+5*rand(i),T*3+i,0)}pop();lite(u,v,w*5,col,.8*k)}
const rails=(k,x0,x1)=>{const y=FY[k];for(let x=ceil(x0/38)*38;x<x1;x+=38)box(x-5,y-7,11,9,WDN,K,2.6);line(x0,y-9,x1,y-9,K,8);line(x0,y-9,x1,y-9,SV,3.4)}
const DECO={ // stands on the floor, behind the crew
 mud(){},rail(){if(L>4)hole4(1);rails('rail',-FW.rail+80,FW.rail-80)},
 bone(){if(L>8)ruin();if(!KNK&&L<9){knocks(258,FY.bone,{s:.74,wake:0,lid:S?.lv.peek?.(T)});realPillar()}},
 ice(){const y=FY.ice;for(const [x,co] of [[330,'#8fd3ea'],[410,'#cdf3fb']]){box(x-34,y-96,68,96,vert(y-96,96,'#eafcff',co),K,5,8);box(x-24,y-86,48,34,'#3f7fa8',K,3.4,4);dot(x-8,y-66,8,['#ff8a5a','#ffd24a'][x%3?1:0],K,2.6);dot(x+10,y-64,7,'#ff8ac0',K,2.6);line(x+24,y-44,x+24,y-22,K,5)}},
 gem(){if(L>9)knocks(-500,FY.gem,{s:.62,wake:0,lid:S?.lv.peek9?.(T)??1.05,look:[.5,-.2]});if(L!==10&&L!==12)nugget(430,FY.gem,{d:1,dr:.4,run:0})},
 glow(){const y=FY.glow;box(-330,y-58,70,58,WL,K,4.6,4);box(-322,y-82,54,26,'#fff',K,4,8);box(-300,y-78,10,18,'#e8404a');box(-306,y-74,22,10,'#e8404a')},
 ember(){const y=FY.ember;push(0,0);for(const s of [-1,1]){gearBig(s*330,y-250,62,T*.5*s);gearBig(s*420,y-300,40,-T*.78*s+.2)}pop();sunLamp(-330,y,{a:SUNA,k:SUNP})}}
let SUNA=-.1,KNK=0
function gearBig(x,y,r,a){push(x,y,a);const q=[];for(let i=0;i<12;i++){const b=i*PI/6;for(const [u,z] of [[-.13,1],[-.09,1.2],[.09,1.2],[.13,1]])q.push(r*z*cos(b+u),r*z*sin(b+u))}poly(q,GK,K,5);dot(0,0,r*.68,'#6a381c',K,4);for(let i=0;i<4;i++)line(0,0,r*.7*cos(i*PI/2),r*.7*sin(i*PI/2),K,13),line(0,0,r*.7*cos(i*PI/2),r*.7*sin(i*PI/2),GD,6);dot(0,0,r*.22,SV,K,4);pop()}
// ===================== The night shift that never went home: zombies of this mine =====================
// kinds: 0 digger with a lamp hat and a pick · 1 bearded one under a bucket, with a shovel · 2 long thin foreman with a lantern
//        3 rock zombie, a heap of stones · 4 crystal zombie, gems grow out of its back
const ZSK=['#9dbb9a','#c0a88a','#8fb0c0','#c6bf7c'],ZH=[98,96,140,146,104],ZS=.8
const GOAL={0:[94,-70],1:[94,-70],2:[116,-104],3:[126,-108],4:[96,-74]}
const ZCLOTH=[['#c8553a','#3f7a86','#b8862e','#6a5a9a'],['#8a5a34','#4f6e4a','#7a3f4a','#46617e'],['#2f4a5c','#5a3a4c','#2f4a5c','#5a3a4c'],['#8d8577','#7f8a92','#a08a6c','#8d8577'],['#7a4ab8','#2f9a98','#c04a9a','#7a4ab8']]
function zdraw(k,v,ph,pose){ // (0,0) = its feet, facing right
 const co=k===3?['#b3a58c','#9aa7b0','#c9ab7c','#b3a58c'][v&3]:k===4?['#b48ae0','#7ad8d0','#ec94d4','#b48ae0'][v&3]:ZSK[v&3],dk=lit(co,-.36),lt=lit(co,.3),a=ph*TAU,cloth=ZCLOTH[k][v&3],cd=lit(cloth,-.32)
 const is=p=>pose===p,up=is('climb')||is('grab')||is('daze'),run=is('run')||is('march'),shv=is('push'),swg=is('swing'),lgh=is('laugh')||is('cheer2'),sit=is('sit'),rst=is('rest'),rdy=is('ready'),hrt=is('hurt'),fall=is('fall'),hpp=is('hop'),ears=is('ears'),clb=is('climb'),hack=is('hack')
 const S3=k===3?1.34:k===2?1.1:1.02,hy=k===2?-106:k===3?-78:-72,hip=k===2?-50:-32
 const limbZ=(p,w,q)=>{curve(p,K,w+7,.6);curve(p,q,w,.6)}
 const stone=(x,y,r,sd,f=co)=>{const P=[];for(let i=0;i<7;i++){const b=i*TAU/7+rand(sd+i)*.4,z=r*(.86+.26*rand(sd*5+i));P.push(x+z*cos(b),y+z*.9*sin(b))}poly(P,f,K,4);poly([P[8],P[9],P[10],P[11],P[12],P[13],x,y],lit(f,.28));poly([P[0],P[1],P[2],P[3],P[4],P[5],x,y],lit(f,-.24))}
 const boot=(x,y,r=0)=>{push(x,y,r);if(k===3)stone(3,-5,13,v+3,dk);else if(k===4)poly([-11,4,-9,-12,4,-16,20,-4,18,4],dk,K,3.6);else{blob([-10,-16,6,-16,9,-9,21,-6,20,5,-11,5],'#4a3426',K,3.4,.4);line(-10,3,20,3,'#8a6a4a',3)}pop()}
 const paw=(x,y,r)=>{push(x,y,r);if(k===3)stone(4,0,13,v+9,lt);else if(k===4)for(const q of [-.5,0,.5])poly([0,-5,20*cos(q),20*sin(q),0,5],lt,K,3);else{dot(4,0,10.5,lt,K,3.4,9);for(const i of [-1,0,1]){line(9,i*5.4,18,i*7.4,K,8);line(9,i*5.4,17,i*7.4,lt,4)}}pop()}
 const tool=(x,y,r)=>{if(k===3||k===4)return;push(x,y,r);if(k===0){line(-16,0,42,0,K,11);line(-16,0,42,0,WL,5.6);curve([30,-36,46,-14,48,2,44,18,28,36],K,16,.6);curve([30,-36,46,-14,48,2,44,18,28,36],SV,8.6,.6)}else if(k===1){line(-18,0,36,0,K,11);line(-18,0,36,0,WL,5.6);blob([34,-13,52,-15,68,0,52,15,34,13],SK,K,3.8,.4)}else{line(0,0,0,22,K,4);poly([-11,22,11,22,9,48,-9,48],'#ffdf8a',K,3.6);box(-13,17,26,7,SK,K,3,2);box(-12,46,24,6,SK,K,3,2)}pop();if(k===2)lite(x+30*sin(-r),y+36,70,'#ffc85a',.5)}
 const head=(x,y,r,tl)=>{push(x,y,tl,r/30)
  if(k===4){gems(-16,8,58,4,[co,lt,dk],-2.5,1.5,v+2,3.6)}
  if(k===3){poly([-30,-20,-14,-38,16,-36,33,-18,36,12,22,32,-16,34,-34,12],co,K,4.8);poly([-30,-20,-14,-38,16,-36,2,-14],lit(co,.3));poly([36,12,22,32,-16,34,4,16],lit(co,-.24));pathL([-22,0,-12,8,-16,20],dk,3.6);blob([-34,-20,-22,-40,2,-44,20,-38,8,-32,-14,-28],'#7ab05a',K,3.4,.5)}
  else if(k===4){poly([-26,-24,-4,-40,24,-30,35,-4,28,24,4,36,-22,26,-34,0],co,K,4.8);poly([-26,-24,-4,-40,0,-10,-34,0],lit(co,.42));poly([35,-4,28,24,4,36,8,4],lit(co,-.26))}
  else blob([-24,-30,4,-36,28,-24,31,-4,40,12,30,30,2,35,-26,26,-34,2],radial(0,0,42,lt,co,dk),K,4.8,.55) // a bean with a big lower jaw
  if(k<3){dot(-20,10,8,'#4a4038aa',null,0,5);dot(12,-24,7,'#4a403899',null,0,4);pathL([-26,-6,-18,-2],dk,3)}
  // one big eye, one small
  const E2=[[6,-9,12],[25,-9,7.6]],ey=k===3?'#ffb03a':k===4?'#fffbe0':'#fff7d8'
  if(is('daze')||sit||hrt)for(const [u,w,rr] of E2){dot(u,w,rr,'#fff6d8',K,3.2);const P=[];for(let i=0;i<13;i++){const b=i*.95+a*(u<9?1:-1),q=.6+i*rr*.055;P.push(u+q*cos(b),w+q*sin(b))}pathL(P,K,2.4)}
  else if(ears)for(const [u,w,e] of [[6,-9,1],[25,-9,-1]])pathL([u-8*e,w-7,u+6*e,w,u-8*e,w+7],K,4.4)
  else if(lgh){for(const [u,w,rr] of E2){c.beginPath();c.arc(u,w+3,rr*.8,PI*1.06,PI*1.94);paint(null,K,4)}}
  else{for(const [u,w,rr] of E2){dot(u,w,rr,ey,K,3.4);if(k>2)lite(u,w,26,ey,.5);dot(u+3.4,w+(up?-3:1),rr*.3,'#3a1420')}line(-6,-22,16,-19,K,6);line(20,-19,34,-20,K,5)}
  const m=fall||hrt||hpp?1.5:swg||lgh?1.4:hack?.7+.5*sat(sin(a)):run?.6+.3*sin(a*2):.85
  blob([-8,13,10,11,33,13,32,18+9*m,14,21+11*m,-6,18+8*m],'#3a1018',K,3.4,.55);const tc=k===4?'#e8fbff':k===3?'#e8dcc0':'#fff3c0'
  for(const u of [0,13])poly([u,11,u+11,12,u+6,20],tc,K,1.8);poly([22,19+8*m,31,17+8*m,27,7+6*m],tc,K,1.8);poly([2,20+8*m,12,21+9*m,7,10+7*m],tc,K,1.8)
  // what it wears
  if(k===0){c.beginPath();c.moveTo(-30,-16);c.bezierCurveTo(-32,-50,26,-56,32,-22);c.closePath();paint(['#f2b33a','#e86a4a','#5ab0a8','#e8dcc0'][v&3],K,4.4);poly([-36,-14,42,-26,44,-18,-34,-6],lit(['#f2b33a','#e86a4a','#5ab0a8','#e8dcc0'][v&3],-.2),K,3.8);dot(18,-38,10,SK,K,3.6);dot(19,-38,6.4,'#fff6c0');lite(20,-38,54,'#fff0a0',.55);pathL([-12,-44,-4,-34,-10,-28],K,3)}
  else if(k===1){poly([-27,-14,-21,-56,20,-58,32,-20],hor(-27,60,SV,SK,'#56636f'),K,4.4);line(-25,-26,29,-32,K,3);curve([-27,-14,-44,-40,-10,-74,20,-58],K,4);blob([-10,20,8,15,34,18,30,42,20,56,8,44,-4,58,-14,40],['#8a5a34','#c8c0b0','#5a4034','#b8753a'][v&3],K,4,.4);blob([6,20,24,20,16,28],'#3a1018')}
  else if(k===2){poly([-26,-26,26,-34,30,-26,-24,-16],'#3a3440',K,4);poly([-18,-28,-20,-58,18,-62,20,-32],'#3a3440',K,4);line(-19,-36,20,-41,'#e8a83a',6);curve([2,14,16,10,32,16,40,10],K,7);curve([2,14,16,10,32,16,40,10],'#5a4438',3.4)}
  pop()}
 const bob=run||is('march')?-4*abs(sin(a)):sit||rst?22:rdy?8:0,sw=run?.12:shv?.04:hack?mix(-.2,.26,E(.1,.5,ph))*(ph>.5?1-E(.5,.95,ph):1):sit?-.12:fall?-.1:clb?-.05:.02
 push(0,bob,sw,S3)
 for(const d of [1,-1]){if(sit||rst){limbZ([d*6,-30,18+d*5,-28-4*d,38+d*4,-22+2*d],11,d>0?cd:cloth);boot(40+d*4,-20+2*d,-1.1);continue}const q=run?.66*sin(a+(d>0?0:PI)):shv?.5*sin(a+(d>0?0:PI))-.35:swg||hack?.62*d:rdy?.75*d:hpp?.8*d:clb?1.4*sin(a+(d>0?0:PI)):fall?1.1*d+.35*sin(a*2+d):up?.3*sin(a+d):.26*d,lf=run?max(0,cos(a+(d>0?0:PI))):clb?.9*max(0,sin(a+(d>0?0:PI))):shv?.5*max(0,cos(a+(d>0?0:PI))):hpp?.7:fall?.55:0,fx=26*q*(up?.5:1)-(up?6:0),fy=-4-14*lf+(up?8:0);if(k===4){const f=d>0?dk:co;poly([d*7-7,hip,d*7+8,hip,fx+8,fy-4,fx-6,fy-4],f,K,4)}else limbZ([d*7,hip,d*7+fx*.5+6,(hip+fy)/2,fx,fy],k===3?14:11,k===3?(d>0?dk:co):d>0?cd:cloth);boot(fx+3,fy,run?-.5*lf:0)}
 const U0=k===3?-118:k===2?-126:-118,A=(u,l,r)=>[u+l*cos(r),-58+l*sin(r)]
 const hk=hack?mix(-2.25,-.05,E(.14,.5,ph))+(ph>.5?-2.2*E(.55,1,ph):0):0
 const rch=hack?[A(8,40,hk),A(4,27,hk+.25)]:shv?[[46,-74+2*sin(a)],[42,-54-2*sin(a)]]:swg?(()=>{const u=ph<.5?E(.12,.5,ph):1,w=ph>.5?E(.5,.95,ph):0;return[[mix(mix(-40,50,u),18,w),mix(-92,-58,u)+14*w-46*sin(u*PI)],[mix(34,-20,u),mix(-58,-44,u)]]})():lgh?[[19,-40+3*sin(a*2)],[2,-36-3*sin(a*2)]]:rst?[[30,-34],[24,-26]]:rdy?[[24,-34],[-26,-40]]:hrt?[[34,-96+8*sin(a*3)],[-34,-90-8*sin(a*3)]]:hpp?[[36,-98],[-32,-96]]:clb?[[22,U0+15+13*sin(a)],[37,U0+15-13*sin(a)]]:is('daze')?[[25,U0+4],[-33,-44+7*sin(a)]]:up?[[23,U0+2],[38,U0+10]]:fall?[[46,-100+13*sin(a*2)],[-40,-98-13*sin(a*2)]]:ears?[[36,hy-4],[-26,hy]]:sit?[[27,-22],[-28,-18]]:[[44,-60+6*sin(a)],[34,-42-6*sin(a)]]
 const t=hy+28,arm=(p,z,f,w)=>{if(k===4){const d=atan2(p[1]-z[1],p[0]-z[0]),n=[-sin(d)*6.5,cos(d)*6.5];poly([z[0]+n[0],z[1]+n[1],p[0]+n[0]*.7,p[1]+n[1]*.7,p[0]-n[0]*.7,p[1]-n[1]*.7,z[0]-n[0],z[1]-n[1]],f,K,4)}else limbZ([...z,(z[0]+p[0])/2+4,(z[1]+p[1])/2+8,...p],w,f)}
 arm(rch[0],[8,t+8],k>2?dk:cd,k===3?13:10)
 if(k===3){stone(-2,-48,31,v+1);stone(12,-36,18,v+5,lit(co,-.1));blob([-26,-66,-10,-80,12,-76,2,-66],'#7ab05a',K,3.4,.5)}
 else if(k===4){gems(-14,-46,62,5,[co,lt,dk],-2.55,1.7,v+1,4);poly([-18,t+4,14,t+2,22,-44,12,-26,-14,-26,-24,-46],co,K,4.6);poly([-18,t+4,14,t+2,-4,-44,-24,-46],lit(co,.36))}
 else{blob([-20,t+2,16,t+2,26,-46,20,-25,-20,-25,-27,-46],k===2?cloth:lt,K,4.6,.4);if(k!==2){blob([-25,-54,24,-54,22,-25,-21,-25],cloth,K,4,.3);for(const u of [-13,11]){line(u,t+6,u+2,-50,K,9);line(u,t+6,u+2,-50,cloth,4.6);dot(u+2,-49,3.4,GD,K,2)}box(-4,-46,13,11,cd,K,2.4,2)}else{for(let i=0;i<3;i++)dot(9,t+14+i*13,3.2,GD,K,2);poly([-20,t+4,-4,t+2,4,t+20],lt,K,3)}}
 head(6,hy,k===3?29:k===2?25:30,clb?-.2+.06*sin(a):is('daze')?-.5+.12*sin(a):fall?-.42:sit?.12*sin(a):up?-.22:shv?.1+.05*sin(a):lgh?-.24+.08*sin(a*2):hrt?-.3:swg?.1:hack?-.12+.3*E(.2,.5,ph)*(1-E(.55,.95,ph)):.05*sin(a))
 const th=hack?hk+.1:run?-.95+.1*sin(a):shv||swg?-1.2:-1.1;if(k<3&&!sit&&!fall&&!ears&&!up&&!hrt&&!hpp&&!rst&&!lgh)tool(rch[0][0],rch[0][1],k===2?.14*sin(a):th)
 arm(rch[1],[-9,t+9],k>2?co:lt,k===3?14:11);paw(...rch[0],up?-1.3:hack?hk:-.1);paw(...rch[1],up?-1.4:hack?hk:.1)
 pop()}
function zom(k,i,ph,pose,o={}){push(0,0,o.a??0,(o.d??1)*(o.s??1)*ZS,(o.s??1)*ZS);zdraw(k,i&3,((ph%1)+1)%1,pose);pop()}
const stepDust=(x,y,d,t,s=1)=>{for(let i=0;i<2;i++){const q=(t*2.3+i*.5)%1;puff(x-d*(16+34*q),y-6-12*q,(16+20*q)*s,i,.34*(1-q))}}
// ===================== What a crowd of zombies wants =====================
// Nobody stands and waves any more. A squad has a wall in front of it (the tower, a truck, a boss, the dome, a row of balls) and works on it:
// heave (hands on the wall, or on the back of the one in front) · charge (back off, run, crash into it, bounce, sit, get up) ·
// leap (jump to the ledge, peep, hop down again) · stack (one climbs on the shoulders of another). Each one starts and ends with the hands on the wall.
// OLD: the hook keeps the pictures it was approved with, so it plays the levels as they were
let OLD=0
const HANDX=41,GAPX=62 // middle of a zombie to the wall · to the back of the one in front
const PH_LEN={hack:3.2,heave:2.9,charge:3.3,leap:3.1,stack:3.7}
function squad(lv,o){ // o: {s, W:t=>edge of the wall (as |x| from o.c), kinds, sd, H:t=>height of the ledge or 0, c: middle}
 const q={s:o.s,f:o.f,plan:[],c:o.c||0},N=Math.ceil((lv.dur+14)*20);q.tab=new Float32Array(N+2);q.tH=new Float32Array(N+2);for(let i=0;i<N+2;i++){const t=i/20-10;applyState(lv,clamp(t,0,lv.dur));q.tab[i]=o.W?(typeof o.W==='function'?o.W(clamp(t,0,lv.dur)):o.W):gateX(o.f);q.tH[i]=o.H||0}
 q.H=t=>q.tH[clamp(floor((t+10)*20),0,N)]
 q.W=t=>{const u=clamp((t+10)*20,0,N),i=floor(u);return mix(q.tab[i],q.tab[i+1],u-i)};q.V=t=>(q.W(t+.05)-q.W(t-.05))/.1
 const mv=new Float32Array(N+2),sm=new Float32Array(N+2);for(let i=1;i<=N;i++)mv[i]=abs(q.tab[i+1]-q.tab[i-1])*10>55?1:0;for(let i=0;i<N+2;i++){let a=0;for(let k=-5;k<=5;k++)a=max(a,mv[clamp(i+k,0,N)]);sm[i]=a}for(let i=0;i<N+2;i++){let a=0;for(let k=-7;k<=7;k++)a+=sm[clamp(i+k,0,N+1)];mv[i]=a/15}q.M=t=>{const u=clamp((t+10)*20,0,N),i=floor(u);return mix(mv[i],mv[i+1],u-i)} // 0 the wall stands · 1 it moves
 const K=o.kinds||(o.f!=='top'?['hack','charge','heave','hack','charge','heave']:0)||['hack','charge','heave','hack','stack','charge','heave'];let t=-10+3*rand(o.sd*5+1),i=floor(rand(o.sd*3+2)*K.length);while(t<lv.dur+3){const k=K[i%K.length],D=PH_LEN[k]*(.92+.2*rand(o.sd+i*7));q.plan.push({t,D,k});t+=D;i++}
 return q}
const phaseAt=(q,t)=>{let i=0;while(i<q.plan.length-1&&q.plan[i+1].t<=t)i++;return q.plan[i]}
const BACKOFF=(j,p)=>104+34*rand(p.t*3+1) // the whole file backs off together, so nobody runs through anybody
const crashT=j=>1.5+.07*min(j,4)
function working(z,t){ // -> state with the hands on the wall
 const Q=z.sq,s=Q.s,j=z.j,p=phaseAt(Q,t),u=(t-p.t)*PH_LEN[p.k]/p.D,W=Q.W(t),m=Q.M(t),X0=W+HANDX+j*GAPX,in_=-s
 let dx=0,y=z.lane,pose='push',a=in_*(.13+.05*sin(t*6.9+j*.8)),d=in_,ph=t*1.15+j*.21,sq=1,dz=0
 const heave=()=>{const w=sin(u*7.2-j*.55);dx=-5*max(0,w)+7*max(0,-w);a=in_*(.16+.1*w)}
 if(p.k==='heave'||p.k==='hack'&&z.k===2)heave()
 else if(p.k==='hack'){pose='hack';a=0;ph=u*1.25+j*.17;dx=-3}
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
function crashes(Z,lv){const o=[];for(const z of Z){if(z.way!=='raid')continue;for(const p of z.sq.plan){if(p.k!=='charge')continue;const t=p.t+crashT(z.j)*p.D/PH_LEN.charge;if(t<max(0,z.ta+.3)||t>min(z.tk,lv.dur)||z.err&&t>z.err.t-z.err.go&&t<z.err.t+1.25+z.err.home)continue;if(z.sq.M(t)>.1)continue;o.push([t,z.sq.c+z.sq.s*(z.sq.W(t)+z.j*GAPX),z.lane-52,z.j,z.sq.f,z.sq.s])}}return o.sort((a,b)=>a[0]-b[0])}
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
const STN={ // place: floor, x of the thing, kind, side it faces
 crank:['mud',150,'crank',1],loop:['rail',-170,'lever',-1],pot:['ice',-210,'pot',1],prism:['gem',-250,'prism',-1],robo:['gem',210,'remote',1],bedm:['glow',-190,'bed',-1],bellow:['ember',230,'bellow',1],sun:['ember',-430,'sunw',-1]}
const stX=k=>STN[k][1],stFloor=()=>0
const stAt=k=>at(STN[k][0],stX(k),0)
const stBall=k=>{const s=STN[k];return at(s[0],stX(k)-38*s[3],0)}
let CRANKA=0,SUNP=0 // crank angle, and how bright the sun lamp is charged
const PLACE={crank:()=>[[2+16*cos(CRANKA),-46+16*sin(CRANKA)],[2-16*cos(CRANKA),-46-16*sin(CRANKA)]],lever:()=>{const a=.5*sin(T*1.7);return[[2+24*sin(a),-8-34*cos(a)],[-4+16*sin(a),-8-22*cos(a)]]},
 pot:()=>[[6+12*cos(T*4),-62+3*sin(T*4)],[-8,-34]],prism:()=>[[-2,-52+5*sin(T*1.6)],[-4,-30-5*sin(T*1.6)]],remote:()=>[[-14,-34+2*sin(T*9)],[-22,-26-2*sin(T*9)]],bed:()=>[[2+3*sin(T*2.3),-30],[-8+4*sin(T*1.7),-26]],
 bellow:()=>{const q=12*sin(T*3);return[[-2,-52+q],[-6,-34+q*.4]]},sunw:()=>{const a=T*.8;return[[2+15*cos(PI-.8+a%1),-44+15*sin(PI-.8+a%1)],[2+15*cos(PI+.9+a%1),-44+15*sin(PI+.9+a%1)]]}}
const THING={
 crank(){for(const u of [-12,12])line(u,0,2,-46,K,10),line(u,0,2,-46,WD,5);dot(2,-46,13,GK,K,4);line(2-16*cos(CRANKA),-46-16*sin(CRANKA),2+16*cos(CRANKA),-46+16*sin(CRANKA),K,10);line(2-16*cos(CRANKA),-46-16*sin(CRANKA),2+16*cos(CRANKA),-46+16*sin(CRANKA),SV,5);for(const e of [-1,1])dot(2+e*16*cos(CRANKA),-46+e*16*sin(CRANKA),5.4,'#e8404a',K,2.4)},
 lever(){box(-20,-14,44,14,SK,K,3.6,3);const a=.5*sin(T*1.7);line(2,-10,2+28*sin(a),-10-40*cos(a),K,10);line(2,-10,2+28*sin(a),-10-40*cos(a),SV,5);dot(2+28*sin(a),-10-40*cos(a),8,'#e8404a',K,3)},
 pot(){for(const u of [-18,20])line(u,0,u,-16,K,7);blob([-34,-40,-28,-12,30,-12,36,-40],'#47566b',K,4.6,.5);dot(0,-41,36,'#ffb25a',K,4,9);for(let i=0;i<4;i++)dot(-18+i*12,-43+2*sin(T*5+i),4.4,['#e8503a','#7ab05a','#fff0c0','#c8702e'][i]);line(6+12*cos(T*4),-44,10+20*cos(T*4),-76,K,8);line(6+12*cos(T*4),-44,10+20*cos(T*4),-76,WL,4);puff(4,-72-8*sin(T*2),34,1,.45);lite(0,-4,60,'#ff9a3a',.6)},
 prism(){line(-4,0,-4,-26,K,11);line(-4,0,-4,-26,SK,6);gems(-2,-22,64,3,['#8affee','#ffffff','#5ae0e8'],-PI/2+.06*sin(T*1.6),.7,3,4)},
 remote(){box(-28,-36,24,18,'#3f4f66',K,3.4,3);line(-16,-36,-12,-58,K,3);dot(-12,-60,4,'#ff5a5a',K,2)},
 bed(){box(-34,-22,84,9,WL,K,3.6,3);line(-26,-14,-26,0,K,6);line(42,-14,42,0,K,6);box(-32,-31,78,11,'#ffffff',K,3.4,5);box(30,-42,18,15,'#ffb0c8',K,3,5)},
 bellow(){const q=12*sin(T*3);poly([-22,-8,34,-14,34,-34,-22,-50+q],'#a8503a',K,4.6);for(let i=0;i<3;i++)pathL([-14+i*14,-9-i,-14+i*14,-45+q+i*4-q*i*.3],'#6a2c24',3);line(-22,-50+q,38,-34,K,9);line(-22,-50+q,38,-34,WL,5);line(-26,-6,38,-13,K,9);line(-26,-6,38,-13,WL,5);poly([34,-28,56,-26,56,-20,34,-18],GD,K,3.4)},
 sunw(){line(2,0,2,-44,K,11);line(2,0,2,-44,SK,6);push(2,-44,(T*.8)%1);dot(0,0,16,null,K,10);dot(0,0,16,null,GD,5);for(let i=0;i<4;i++)line(0,0,16*cos(i*PI/2),16*sin(i*PI/2),K,4.4);pop()}}
// ---------- hats of the day shift: every country brought its own, and every hat has a lamp ----------
const HATN={za:['hard','#f58a2e'],vn:['cone','#f0d898'],us:['hard','#3f6fc8','*'],gb:['bowl','#2f3546'],pl:['hard','#f4f4f0','#e8404a'],de:['gog','#4a4f5c'],in:['turb','#f5a03a'],eg:['nem','#2f6fb8'],it:['chef','#ffffff'],ca:['tuque','#d83a3a'],se:['tuque','#2f6fb8','#ffd24a'],jp:['band','#ffffff'],kr:['hard','#7ad0a8','+'],br:['feath','#2fa05a'],ng:['cap','#2f9a5a'],th:['hard','#6a5ac8','^'],id:['band','#e8404a'],ph:['wide','#e8c274'],mx:['wide','#c8803a','#e8404a'],co:['wide','#f4e6c0','#3a3440'],tr:['fez','#c8303a'],sa:['scarf','#ffffff'],au:['wide','#a8743f','cork'],ar:['cap','#7ac0f0'],fr:['beret','#3a4a8a']}
function mineHat(n,d,a){const [k,co,c2]=HATN[n]||['hard',GD];push(0,0,a-d*.04,d,1);let lx=11,ly=-17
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
 dot(lx,ly,5.6,SK,K,2);dot(lx+1,ly,3.5,'#fffbd8');lite(lx+3,ly,24,'#fff0a0',.7);pop()}
Object.assign(HOLD,{brush:(sd)=>[[26+4*sin(T*8+sd),0],[20,12]],spoon:(sd)=>[[26,-6-12*abs(sin(T*6+sd))],[-20,8]],hug:()=>[[17,-5],[15,8]],sleep:()=>[[16,9],[-14,12]],hang:()=>[[8,-33],[-6,-33]],reachout:(sd)=>[[33,-10+2*sin(T*8+sd)],[29,4]],hush:()=>[[14,4],[-19,10]],tug:(sd)=>[[32+4*sin(T*7+sd),-2],[24+4*sin(T*7+sd),4]],clap:(sd)=>{const q=8*abs(sin(T*7+sd));return[[22,-8+q*.3],[22-q*.6,4]]},lamp:()=>[[24,-20],[-21,11]],lookup:()=>[[24,-18],[-21,11]]})
let held=function(a,sd){
 if(['hammer','wrench','tea','lantern','tray','bucket','pot','saw','shovel'].includes(a)){push(8,0);tool(a,undefined,sd);pop()}
 else if(a==='crate'||a==='plank'||a==='log'||a==='ice')tool(a,undefined,sd)
 else if(a==='scope')tool(a,undefined,sd)
 else if(a==='brush'){push(26+4*sin(T*8+sd),0);line(-4,0,12,0,K,5);line(-4,0,12,0,WL,2.6);blob([12,-5,22,-4,26,0,22,4,12,5],'#f4e6c8',K,2,.4);pop()}
 else if(a==='sleep'){const q=(T*.5+sd*.3)%1;push(14+10*q,-22-16*q,0,.7+.5*q);alpha(1-q);label('z',0,0,16,'#fff',K,4);pop()}
 else if(a==='lamp'){push(27,-20);lantern(0,14,.9);pop()}
 else if(a==='spoon'){push(26,-6-12*abs(sin(T*6+sd)),-.9);line(-4,0,20,0,K,5);line(-4,0,20,0,SV,2.6);dot(27,0,9,SV,K,2.2,6.6);pop()}}
{const g0=gear;gear=(k,d,a=0)=>k[0]==='@'?mineHat(k.slice(1),d,a):g0(k,d,a)}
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
const storey=q=>fi(podOf(q)==='street'?'top':podOf(q))
function way(a,b,o){if(o?.direct||!podOf(a)||!podOf(b))return[];const i=storey(a),j=storey(b);if(i===j)return[];const P=k=>()=>at(FLS[k],LDX,0);return[['w',P(i)],['c',P(j)]]}
const plen=P=>{let s=0;for(let i=1;i<P.length;i++)s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
const VR=250
const HOMEJ={za:['crank'],vn:[['mud',-200],'lamp'],us:['loop'],gb:[['rail',330],'tea'],pl:[['rail',-300],'hammer'],de:[['rail',420],'wrench'],in:[['bone',-180],'scope'],eg:[['bone',-380],'brush'],it:['pot'],ca:[['ice',300],'ice'],se:[['ice',-360],'hammer'],jp:['prism',['ice',-420],'wrench'],kr:['robo',['ice',130],'hammer'],br:[['gem',-420],'cheer',['bone',-330],'plank'],ng:[['gem',430],'crate'],th:[['glow',-300],'bucket',['ice',-120],'bucket'],id:[['glow',280],'tray',['rail',400],'bucket'],ph:['bedm',['rail',-120],'tray'],mx:[['glow',-540],'crate',['bone',-470],'hammer'],co:[['glow',560],'bucket',['gem',-470],'crate'],tr:['bellow',['gem',330],'hammer'],sa:[['ember',-250],'wrench',['gem',120],'tea'],au:['sun'],ar:[['ember',560],'hammer',['glow',420],'hammer'],fr:[['ember',330],'plank',['glow',110],'tea']}
const okQ=q=>{const k=podOf(q);if(!k||!has(k))return false;if(typeof q==='string'&&STN[q][5]&&L<STN[q][5])return false;return true}
const homeOf=(n,lv)=>{const h=lv.home?.[n]??HOMEJ[n];for(let i=0;i<h.length;i++)if(typeof h[i]!=='string'||STN[h[i]]){if(okQ(h[i]))return[h[i],typeof h[i]==='string'?0:typeof h[i+1]==='string'&&!STN[h[i+1]]?h[i+1]:0]}const q=FLS.filter(k=>k!=='top'&&has(k)),k=q[ALL.indexOf(n)%max(1,q.length)];return[k?[k,(ALL.indexOf(n)%5-2)*FW[k]*.3]:['street',-200-60*(ALL.indexOf(n)%5),0],'juice']}
const SPARE=['wave','tea','clap','cheer','lamp']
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
const topOf=(q,i)=>{const s=q[i];if(s.o?.front)return 1;if(s.o?.in)return 0;if(s.k==='climb')return 0;const e=[s.a,s.b].filter(v=>typeof v!=='function');if(e.some(v=>v[0]==='x'||v[0]==='street'))return 1;if(e.length)return e.some(v=>isRoof(v)||podOf(v)==='top')?1:0;if(s.k==='act')return 1;return lvIn(q,i)?0:1}


// ---------- nobody stands inside somebody else: a ball that would share a spot takes the nearest free one ----------
const KEEP=['push','pull','tug','patch','hug','hang','carry','reachout']
function spread(lv){const q0=T,G=[] // {n, f, x, t0, t1, refs, fix, home}
 for(const n of S.crew){const q=S.tracks[n];let g=null;for(const s of q){if(s.k!=='act'||s.a!==s.b||s.t1<0||s.t0>lv.dur){if(s.k!=='act'||s.a!==s.b)g=null;continue}const t0=max(0,s.t0),t1=min(lv.dur,s.t1),tm=(t0+t1)/2;applyState(lv,tm);const w=where(n,tm);if(!w||lv.hide?.(n,tm)||inRide(lv,n,tm)){g=null;continue}
   const fn=typeof s.a==='function'||typeof s.a==='string'||s.a[0]==='x'||s.o?.fight,fix=fn||KEEP.includes(s.act)||(lv.fix||[]).includes(n);
   if(g&&abs(g.x-w.x)<3&&abs(g.y-w.y)<6&&abs(g.t1-t0)<.06){g.t1=t1;g.refs.push(s.a);g.fix||=fix;continue}
   G.push(g={n,x:w.x,y:w.y,t0,t1,refs:[s.a],fix,home:lv.crew?.[n]?0:1,f:s.a[0]})}}
 G.sort((a,b)=>(b.fix?4:0)-(a.fix?4:0)||a.home-b.home||(b.t1-b.t0)-(a.t1-a.t0));const ok=(g,x)=>!done.some(o=>o.n!==g.n&&abs(o.y-g.y)<40&&min(o.t1,g.t1)-max(o.t0,g.t0)>.35&&abs(o.x-x)<gap);let gap=47;const done=[],map=new Map()
 for(const g of G){gap=47;if(!g.fix&&!ok(g,g.x))find:for(gap of [47,38,30])for(let d=6;d<200;d+=6){const a=g.x<0?[d,-d]:[-d,d],h=a.map(u=>g.x+u).find(x=>ok(g,x)&&(g.f==='street'||abs(x)<(FW[g.f]??900)-46));if(h!==undefined){for(const r of g.refs)map.set(r,h-g.x);g.x=h;break find}}done.push(g)}
 if(map.size){const mv=new Map(),f=p=>{const d=map.get(p);if(d===undefined)return p;if(!mv.has(p)){const r=[...p];r[1]+=d;mv.set(p,r)}return mv.get(p)};for(const n of S.crew)for(const s of S.tracks[n]){s.a=f(s.a);s.b=f(s.b)}for(const n of S.crew){const q=S.tracks[n];for(let i=0;i<q.length-1;i++){const s=q[i],e=q[i+1];if(s.k==='act'&&e.k==='act'&&Array.isArray(s.b)&&Array.isArray(e.a)&&s.b[0]===e.a[0]&&abs(s.b[1]-e.a[1])>6&&abs(s.b[1]-e.a[1])<200&&[...mv.values()].some(v=>v===s.b||v===e.a)){const D=abs(s.b[1]-e.a[1])/VR;if(e.t1-e.t0>D+.1){q.splice(i+1,0,{t0:e.t0,t1:e.t0+D,a:s.b,b:e.a,k:'run',act:0,mood:e.mood,o:{dt:D}});e.t0+=D;i++}continue}if(s.k!=='run'||s.o?.dt||s.o?.jump||typeof s.a==='function'||typeof s.b==='function'||!(map.has(s.a)||map.has(s.b)||[...mv.values()].some(v=>v===s.a||v===s.b)))continue;const D=abs(s.b[1]-s.a[1]);if(s.a[0]!==s.b[0])continue;const t1=s.t0+D/(s.o?.v??VR);if(t1>s.t1&&t1<q[i+1].t1-.1){s.t1=t1;q[i+1].t0=t1}}}}T=q0}
// ===================== Who knocks whom off the tower =====================
// Nothing lets go by itself. A zombie falls only because a ball touched it with something, and the picture shows the blow, the shock,
// the slipping hand and the fall. Everything here is a party toy: soft, silly, made up.
// d (a duel): {t: the touch, hits, n: who, mv: bonk|shove|swat|toss|horn, car: floor, s: side -1|1, w: toy}
const WPN={ // soft mine toys, drawn from the grip along +x. L: grip to the middle of what touches
 shovel:{L:54,s:'pan',f(){line(-10,0,42,0,K,12);line(-10,0,42,0,WL,6.4);blob([38,-16,58,-18,76,0,58,18,38,16],SV,K,4.4,.4);curve([46,-8,60,-8],'#fff',3)}},
 gpan:{L:52,s:'pan',f(){line(-4,0,32,0,K,12);line(-4,0,32,0,WDN,6.4);dot(56,0,25,GD,K,4.6,22);dot(56,0,16,GK,K,2.6,13);dot(50,-4,4,GL);dot(62,5,3,GL)}},
 plunger:{L:50,s:'soft',f(){line(-10,0,42,0,K,11);line(-10,0,42,0,WL,6);blob([38,-10,52,-20,66,-22,66,22,52,20,38,10],'#e8503a',K,4.4,.4)}},
 mallet:{L:50,s:'bonk',f(){line(-4,0,48,0,K,12);line(-4,0,48,0,WL,7);box(32,-27,38,54,vert(-27,54,'#8ad8d0','#3f8f8c'),K,4.6,10);box(32,-27,38,9,'#fff',K,2.6);box(32,18,38,9,'#fff',K,2.6)}},
 map:{L:46,s:'soft',f(){box(-10,-11,88,22,vert(-11,22,'#fff0c8','#d8b878'),K,4.4,9);dot(78,0,5,'#d8b878',K,3.6,11);line(20,-10,20,10,'#e8404a',5);line(46,-10,46,10,'#e8404a',5)}},
 duster:{L:52,s:'broom',f(){line(-10,0,36,0,K,11);line(-10,0,36,0,WDN,6);for(let i=-3;i<4;i++)blob([34,0,54,i*9-6,76,i*8,54,i*9+6],i%2?'#ff9ac0':'#ffd0e0',K,2.8,.6)}},
 pipe:{L:50,s:'bonk',f(){line(-8,0,58,0,K,17);line(-8,0,58,0,SK,10);box(50,-20,20,40,SV,K,4.2,4);line(-4,-3,46,-3,'#ffffff99',3)}},
 lid:{L:0,s:'lid',f(){}},horn:{L:0,s:'horn',f(){}}}
const ARMED={za:'shovel',vn:'duster',us:'mallet',gb:'map',pl:'mallet',de:'pipe',in:'map',eg:'duster',it:'gpan',ca:'shovel',se:'mallet',jp:'duster',kr:'plunger',br:'gpan',ng:'shovel',th:'gpan',id:'gpan',ph:'plunger',mx:'plunger',co:'gpan',tr:'mallet',sa:'pipe',au:'plunger',ar:'pipe',fr:'plunger'}
const shield=(n,k=1)=>{push(0,0,0,k);dot(0,0,13,SK,K,5,38);c.beginPath();c.ellipse(-1,0,7,29,0,0,TAU);paint(null,SV,3.6);dot(7,0,8,GD,K,3.6,10);pop()} // the lid of an old boiler
const THROWN={potato(){blob([-18,-8,-4,-17,16,-12,19,6,4,16,-15,12],'#d0a060',K,4.2,.6);dot(-4,-3,2.4,'#8a5a30');dot(8,4,2.4,'#8a5a30')},boot2(){poly([-14,-22,6,-22,8,2,24,6,24,18,-14,18],'#8a5230',K,4.4);line(-14,-14,6,-14,GD,4)},can(){box(-14,-18,28,36,SV,K,4,5);box(-14,-7,28,15,'#e8404a',K,3)},snow(){dot(0,0,19,'#ffffff',K,4);dot(-5,-6,6,'#dcecff')},sock(){blob([-8,-22,8,-22,8,0,22,10,16,20,-8,12],'#f4f0e0',K,4,.3);line(-8,-15,8,-15,'#e8404a',5)}}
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
function tryDuel(lv,A,o){let best=null;for(const n of o.who||S.crew){if(!o.who&&(['za'].includes(n)||busyAt(lv,n,o.t-1.3,o.t+.7)))continue;const d=makeDuel(lv,o),g=canGo(lv,n,d,A.by[n]||[]);if(!g||!o.who&&g.len>3)continue;const cost=g.len+1.1*(A.by[n]||[]).length+.5*rand(ALL.indexOf(n)*7+lv.L*3+o.t*2);if(!best||cost<best.cost)best={cost,d,n,g}}return best?addDuel(lv,A,best.d,best.n,best.g):null}
function addDuel(lv,A,d,n,g){d.n=n;d.go=g.go;d.back=d.t+(d.rest??.95);d.w=d.mv==='shove'?'lid':d.mv==='horn'?'horn':d.w??(d.mv==='toss'?(lv.throws||['potato','boot2','can','sock','snow'])[floor(rand(d.t*13)*97)%(lv.throws||[1,2,3,4,5]).length]:ARMED[n]); A.list.push(d);(A.by[n]??=[]).push(d);A.by[n].sort((a,b)=>a.t-b.t);return d}
// the script of one ball with its fights worked in
function withDuels(n,lv,ds){const ks=keysOf(n,lv),ev=ks.map(k=>[k[0],0,k]);ds.forEach((d,i)=>{ev.push([d.go,1,[d.go,d.spot,0,2,d.d,{fight:d,v:VF}]]);const k=ks.filter(k=>k[0]<=d.t+.7).at(-1),nx=ks.find(k=>k[0]>d.t+.7),nd=ds[i+1];if(!(nx&&nx[0]<d.back+.7)&&!(nd&&nd.go<d.back+1.0)){const{jump,cut,dt,...op}=k[5]||{};ev.push([d.back,2,[d.back,k[1],k[2],k[3],k[4],{...op,wp:d.mv==='toss'?0:d.w,v:VF*.8}]])}});return ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e[2])}
// ===================== Where the zombies come from and how they leave =====================
// z.way: path (street, ledge by ledge, up to where a ball waits) · fly (under balloons) · walk (a crowd in the square) · at (written by hand)
// z.how: duel · slide (paper, rainbow, dome: the ground under it goes) · fling (pendulum, crystal ball, spring) · ears (the bell) · go (walks off) · dance (stays)
const G0=1500,ZL=12 // lane of the street, in front of the tower
const route=(k,s,D,end)=>({x:s*(FW[k]+12+D*200),y:FY[k],k:'run',s})
const ballAt=(f,t)=>{const p=at(f.car,f.fb,f.mv==='horn'?0:f.ey);return[p[0]+f.d*lunge(f,t),p[1]-BR0]}
function zpos0(z,t){const f=z.d
 if(z.way==='raid'){if(z.err?.first&&t<z.err.t+1.25+z.err.home)return errand(z,t);if(t<z.ta){const e=working(z,z.ta),dir=e.x>z.x0?1:-1,st=z.stairs?sat((t-z.t0)/1.1):1;if(st<1)return{x:z.x0+dir*20*st,y:mix(-84,z.lane,st),pose:'run',a:0,d:dir,ph:t*2.2+z.sd*.13,al:st*2};const t1=z.t0+(z.stairs?1.1:0),u=sat((t-t1)/(z.ta-t1));return{x:mix(z.x0+(z.stairs?dir*20:0),e.x,u),y:mix(z.lane,e.y,sat(u*4-3)),pose:'run',a:0,d:dir,ph:t*max(1.35,2.5*min(1,z.v/235))+z.sd*.13}}const zp=zapAt(z,t);if(zp)return zp;return z.next&&t>=z.next[0][0]?later(z,t):errand(z,t)||working(z,t)}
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
 if(z.how==='slide'){const R=z.R??1.05,s=z.s||sign(P[0]),x1=(z.sx??wide()+150)*s+230*rand(z.sd)*s,k=sat(q/R);if(k<1)return{x:mix(P[0],x1,k**1.4),y:mix(P[1],z.lane,k**2),pose:q<.1?'stand':'fall',a:s*.9*E(0,.3,q)+.1*sin(q*20),d:flip,ph:t*2.4};return drop([x1,z.lane],z.tk+R,q-R,flip,{vx:s*60,vy:-150,a:s*.6})}
 if(z.how==='fling')return drop(P,z.tk,q,flip,{vx:z.vx??420,vy:z.vy??-620,out:z.out,spin:z.spin??(sign(z.vx??1)*8),lane:z.lane||ZL,sit:z.sit,stay:z.stay})
 if(z.how==='stay')return zpos0(z,t)
 if(z.how==='ears'){const R=.7+.3*rand(z.sd+2);if(q<R)return{...p,x:P[0]+3*sin(q*70),y:P[1]-16*sin(sat(q/.16)*PI),pose:'ears',a:.1*sin(q*22),d:flip,ph:t*3};return drop(P,z.tk+R,q-R,flip,{vx:sign(P[0])*(150+90*rand(z.sd)),vy:-210,a:sign(P[0])*.6*sat((q-R)*3),lane:z.lane})}
 if(z.how==='go'){const s=z.out??(sign(P[0]));return{x:P[0]+s*170*q,y:P[1],pose:'run',a:0,d:s,ph:t*2.2}}
 return zpos0(z,t)}
const zst=(z,t)=>{const p=t<=z.tk?zpos0(z,t):after(z,t);return p}
function drawZ(z,row){const t=T;if(t<z.t0||z.t1&&t>z.t1)return;const p=zst(z,t);if(!p)return;const r=z.row===5?(t<=z.tk?5:1):z.row??(z.way==='walk'&&z.lane%1===0&&t<=z.tk?0:1);if(r!==row)return
 const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-cam.y)*cam.z;if(X<-160||X>2080||Y<-160||Y>1350)return
 const ph=(((p.ph??t)+0)%1+1)%1,air=['fall','grab','climb','daze'].includes(p.pose)&&!(p.land>=0);if(!air)dot(p.x,p.y+1,34,'#0a081a77',null,0,8)
 if(p.bl)balloons(p.x+4,p.y-104,p.bl,1,z.id)
 if(p.skid)for(let i=0;i<2;i++)puff(p.x-p.d*(14+10*i),p.y-4,20+6*i,i,.4);
 const sq=p.sq??1;push(p.x,p.y);if(p.al<1)alpha(p.al);if(p.pose==='fall'&&p.a){c.translate(0,-46);c.rotate(p.a);c.translate(0,46)}else if(p.pose==='daze'||p.pose==='climb'||p.pose==='grab'){c.translate(0,-96);c.rotate(p.a||0);c.translate(0,96)}else c.rotate(p.a||0);c.scale(2-sq,sq);zom(z.k,z.id,ph,z.k===4?'run':p.pose,{d:p.d});pop()
 if(p.page||p.cake){push(p.x+p.d*30,p.y-34,.1*p.d*sin(T*1.7+z.sd));if(p.page){c.scale(.36,.36);box(-52,-58,104,112,'#fffaf0',K,8,5);box(-52,-58,104,24,'#e8324a',K,6);dot(0,14,18,['#ffb02e','#7ad0ff','#ff8ac0'][z.sd%3],K,6)}else{poly([-14,8,16,8,16,-10],'#ffc4de',K,3.4);line(-6,0,14,-1,'#fff',3)}pop()}
 if(p.pose==='hack'&&ph>.47&&ph<.62&&(z.j??0)<2){const w=(ph-.47)/.15;sparkle(p.x+p.d*52,p.y-62,w*.34,7,'#ffe08a',.9);for(let i=0;i<3;i++)dot(p.x+p.d*(46-30*w*rand(i+z.id)),p.y-60-34*w+60*w*w+12*i,4.5*(1-w),'#c8b090',K,1.6)}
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
 for(const g of lv.raid||[]){const Q=[0,1].map(l=>squad(lv,{...g,sd:(g.sd??0)*17+lv.L*5+l*3+(g.s>0?40:0)}));(lv.sqs??=[]).push(...Q);const cnt=[0,0];for(let i=0;i<g.n;i++){const l=g.one?0:i%2,j=cnt[l]++,sd=(i+1)*13+lv.L*31+(g.sd??0)*7,t0=g.from+i*(g.gap??.3),q=Q[l],z={k:(g.mix||[0,1,2,0,1,3])[i%(g.mix||[1,2,3,4,5,6]).length],way:'raid',sq:q,j,lane:FY[g.f||'top']+(l?20:6),sd,t0,stairs:g.stairs,x0:g.x0??(q.c+g.s*(q.W(t0)+(g.far??1200))),how:g.how||'stay',tk:(typeof g.until==='function'?0:g.until??1e4)+(g.spr??.3)*rand(sd+5),vx:g.vx&&(g.vx+90*(rand(sd+7)-.5)),vy:g.vy&&(g.vy-160*rand(sd+8)),out:g.out,R:g.R,spin:g.spin,sit:g.sit,sx:g.sx,i1:i,n1:g.n,v:g.v??240};if(g.next)z.next=g.next.map(([t,a,x,h])=>[t+(h?.spr??.5)*rand(sd+9),a,typeof x==='function'?x(i):x,h||{}]);q.n=j+1;const v=g.v??240;z.ta=t0;for(let k=0;k<4;k++)z.ta=t0+(z.stairs?1.1:0)+abs(working(z,z.ta).x-z.x0)/v;if(g.from<-5)z.ta=-5;if(typeof g.until==='function')z.tk=g.until(z);add(z)}}
 for(const e of lv.errand||[]){const [t,n,s,o={}]=e;applyState(lv,t);const w=where(n,t+.001);let best=null;if(o.stay)w.x=o.x0;if(o.first){const q=(lv.sqs||[]).find(q=>q.s===s)||squad(lv,{s,sd:t*3+1});const z={v:240,k:o.k??1,way:'raid',sq:q,j:q.n??0,lane:23,sd:floor(t*7),t0:t-(o.lead??5),ta:t,how:o.how||'stay',tk:o.until??1e4,vx:o.vx,vy:o.vy};q.n=(q.n??0)+1;add(z);best={z,D:0,first:1}}else for(const z of Z){if(z.way!=='raid'||z.err||z.k===3||z.ta>t-.9||z.tk<t+2.6)continue;const D=abs(working(z,t-1).x-(w.x+s*62));if(sign(working(z,t-1).x-w.x)!==s&&!o.any)continue;if(!best||D<best.D)best={z,D}}if(!best){miss.push([lv.num,t,'errand',n]);continue}const z=best.z;z.err={t,s,x:w.x+s*62,y:w.y+10,go:clamp(best.D/270,.5,2.4)+.3,home:clamp((best.first?abs(working(z,t+2.5).x-w.x-s*62):best.D)/230,.5,2.6),first:best.first};addKnock(lv,A,{n,t,s:-s,D:o.D??190,h:o.h??80,dur:o.dur??2.3,wall:o.wall,help:o.help,stay:o.stay,up:o.up,car:o.car,ey:o.ey,at:[w.x,w.y+(o.stay?(o.up||0):0)]})}
 for(const [t,n,s,o={}] of lv.knock||[]){applyState(lv,t);const w=where(n,t+.001);addKnock(lv,A,{n,t,s,D:o.D,h:o.h,dur:o.dur,wall:o.wall,at:[w.x,w.y]})}
 for(const z of lv.zeds?.()||[])add({how:'dance',tk:1e4,t0:-1,...z})
 zapPlan(lv,Z);for(const n of S.crew)if(A.by[n]?.length)S.tracks[n]=track(n,lv,A.by[n])
 if(!OLD)Z.sort((a,b)=>(a.way==='raid'?a.lane:0)-(b.way==='raid'?b.lane:0));const touch=OLD?[]:crashes(Z,lv);T=q0;return{Z,knocks:A.knocks||[],helps:A.helps||[],touch,duels:A.list,shots:[],miss,kills:Z.map(z=>z.tk).filter(t=>t>0&&t<lv.dur).sort((a,b)=>a-b)}}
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
// ===================== The four bosses. All invented for this film; no two share a body, a stone or a way to move =====================
const EYE=(x,y,r,col,look=[0,0],op=1)=>{dot(x,y,r,'#150a10',K,r*.16+2);if(op>.04){c.save();c.beginPath();c.ellipse(x,y,r*.86,r*.86*op,0,0,TAU);c.clip();dot(x,y,r*.9,radial(x,y,r,'#ffffff',col,lit(col,-.5)));dot(x+look[0]*r*.4,y+look[1]*r*.4,r*.3,'#1a0a10');c.restore();lite(x,y,r*2.6,col,.55*op)}}
// ---------- LEVEL 4 · THE NIGHT SHIFT: the miner who never clocked out ----------
// (0,0) = the floor between his boots, he faces left. o: d, A:[near fist, far claw], brow -1 worried .. 1 furious, jaw 0..1, look, lean, sq, lamp, ph walking, head turn
const NS={skin:['#b4d2bd','#6f9a8c','#3c6064'],cloth:['#f4bd4e','#c37f2a','#7c4722'],cloth2:['#8a5a34','#5f3a26','#3a221c'],rock:['#c3cad8','#8089a4','#464c6c'],rock2:['#a7a3b4','#6c6880','#3c3852'],hat:['#ffe070','#eca322','#a25a18'],boot:['#8d6a58','#5b4038','#34232a'],R5:['#dfe5ee','#b3bacd','#8a93ae','#686f90','#464c6c']}
function nightShift(x,y,o={}){const A=o.A||[[-40,-46],[-262,-120]],br=sin(T*1.7)*4,br2=o.brow??.8,J=o.jaw??.25,ph=o.ph??0,wk=o.walk??0,RIM='#7fe6ff'
 const foot=(u,s)=>{const q=sin(ph*PI+s)*wk,l=max(0,cos(ph*PI+s))*26*wk;return[u-30*q,-l]}
 push(x,y,o.rot||0,(o.d??1)*(o.s??1)*(1+(o.sq||0)*.5),(o.s??1)*(1-(o.sq||0)))
 figure(4.5,()=>{
  // far claw: thin, all long splinters
  {const S=[-70,-236+br],e=joint(...S,...A[1],104,112,[-.3,-1]);bone(S[0],S[1],e[0],e[1],[[-.12,20,16],[.3,34,20],[.75,24,24],[1.04,18,20]],NS.rock2,{sh:14,rim:RIM,rw:4});
   bone(e[0],e[1],e[2],e[3],[[-.2,10,14],[0,26,24],[.35,34,26],[.8,20,18],[1,16,16]],NS.rock2,{sh:14,rim:RIM,rw:4,over:()=>crk([e[0],e[1]-10,mix(e[0],e[2],.3),mix(e[1],e[3],.3)+6,mix(e[0],e[2],.5),mix(e[1],e[3],.5)-4],5)});
   push(e[2],e[3],e.a);const g=o.grip??.5;for(const [u,a,l] of [[10,-.62+.5*g,70],[-2,.05+.25*g,82],[-14,.72,66]]){push(4,-u,a);cel([-6,-14,l*.45,-17,l,2+12*g,l*.5,13,-6,13],NS.rock,{r:4,sh:9,hi:4});pop()}cel([-16,-26,16,-24,22,4,10,26,-18,24,-26,0],NS.rock2,{r:7,sh:12});pop()}
  // boots
  for(const [u,s,t] of [[86,PI,1],[-22,0,0]]){const [fx,fl]=foot(u,s);bone(t?74:-6,-116,fx+4,fl-34,[[-.1,40,40],[.5,38,36],[1,32,32]],NS.cloth,{sh:16});
   push(fx,fl);cel([-64,0,-68,-20,-52,-40,-26,-46,-24,-66,34,-66,38,-30,42,0],NS.boot,{r:10,sh:14,hi:6,over:()=>{facP([-70,-9,44,-9,44,2,-70,2],'#2a1a20');nib([-22,-46,0,-40,34,-44],5);for(const q of [-8,8])nib([q-12,-58,q+2,-50],4,'#f4bd4e')}});pop()}
  // what grew on his back while he worked: broken props and slate
  const H=(o.lean||0);push(40,-120,H);push(-40,120+br);
  for(const [P,t] of [[[70,-420,84,-520,122,-536,142,-420],NS.rock2],[[140,-400,196,-500,232,-482,214,-360],NS.rock],[[186,-340,272,-398,292,-366,226,-270],NS.rock2],[[2,-410,4,-486,36,-496,60,-420],NS.rock]])cel(P,t,{r:5,sh:16,hi:7,rim:RIM,rw:4});
  {push(150,-410,.42);cel([-15,-150,15,-144,16,0,-16,0],['#e2aa68','#a86c38','#643a22'],{r:3,sh:9,over:()=>{nib([-4,-140,-2,-70,-5,-10],4,'#643a22');nib([7,-110,6,-60],3,'#643a22')}});cel([-52,-132,46,-120,44,-96,-54,-108],['#e2aa68','#a86c38','#643a22'],{r:3,sh:7});const sw=.16*sin(T*2.3)-.34;push(-42,-110,sw);nib([0,0,1,20,0,40],5);cel([-26,38,26,38,28,76,-28,76],['#ff8a72','#d8413c','#8a1f30'],{r:7,sh:9,over:()=>facP([-28,50,28,50,28,55,-28,55],'#ffe0b0')});cel([-9,30,9,30,9,40,-9,40],NS.rock,{r:3,sh:3,hi:0,ink:3});pop();pop()}
  // the hump
  cel([-96,-226,-96,-296,-52,-372,26,-440,116,-452,194,-394,226,-290,208,-178,160,-104,80,-82,-20,-84,-84,-112,-108,-172],NS.skin,{sm:.5,sh:34,hi:12,rim:RIM,rw:6,over:()=>{
   facP([-130,-176,-60,-196,20,-186,120,-206,240,-236,260,-40,-130,-40],NS.cloth[1]);facP([-130,-120,-40,-112,60,-120,140,-150,240,-236,260,-40,-130,-40],NS.cloth[2]);nib([-130,-176,-60,-196,20,-186,120,-206,240,-236],9);
   facP([-64,-190,-34,-196,54,-400,20,-404],NS.cloth[1]);facP([-46,-192,-34,-196,54,-400,42,-402],NS.cloth[2]);nib([-66,-188,-30,-280,18,-408],6);nib([-32,-196,6,-290,56,-402],6);dot(-46,-188,13,GL,K,5);
   facP([92,-172,142,-184,150,-136,100,-124],NS.cloth2[0]);for(const q of [0,1,2])nib([100+q*16,-180-q*4,104+q*16,-166-q*4],4);nib([92,-172,142,-184,150,-136,100,-124,92,-172],5);
   nib([118,-380,160,-348,182,-300],7,NS.skin[2]);nib([92,-352,134,-322,150,-280],6,NS.skin[2]);nib([70,-322,104,-296,116,-262],5,NS.skin[2])}});
  // ---- the head hangs low in front
  push(-116,-244,(o.head||0)+.03*sin(T*1.7));
  // mouth and jaw
  const ja=.06+.42*J;cel([34,-34,-110,-26,-120,34+44*J,-20,56+30*J,40,20],['#4a1420','#3a0e1c','#240812'],{r:10,sh:0,hi:0,in:()=>{facP([-96,40+40*J,-40,18+36*J,10,34+30*J,-20,80,-100,90],'#c8505a')}});
  teeth([[-98,-22,-78,-24,-82,-2+4*J,-95,-3+4*J],[-64,-22,-42,-22,-46,0+4*J,-60,0+4*J],[-28,-20,-8,-20,-12,-2,-24,-2]]);
  push(26,-16,-ja);teeth([[-146,20,-118,18,-122,-22,-138,-30],[-108,22,-84,22,-88,-4,-103,-6],[-74,24,-50,24,-55,2,-70,0]]);
  cel([26,-18,40,14,22,56,-40,76,-112,74,-156,48,-166,16,-142,8,-110,20,-60,24,-18,14,6,-4],NS.skin,{r:16,sh:20,hi:9,rim:RIM,rw:4,over:()=>{for(let i=0;i<13;i++){const u=-140+rand(i+4)*150,v=30+rand(i+30)*36;dot(u,v,4.5,NS.skin[2])}nib([-150,30,-120,44,-84,46],5,NS.skin[2])}});pop();
  // skull
  cel([54,-34,50,-88,4,-122,-64,-122,-112,-96,-124,-58,-116,-22,-92,-12,-40,-16,6,-8,40,-6],NS.skin,{r:18,sh:22,hi:9,over:()=>{facP([-126,-84,-80,-96,-26,-92,8,-72,-8,-44,-60,-36,-122,-46],NS.skin[2]);nib([2,-20,24,-34,30,-58],6);nib([-4,-34,-26,-26,-44,-28],5,NS.skin[2])}});
  // the far ear is a handle, the near one is torn
  cel([34,-76,66,-100,82,-74,70,-44,40,-36],NS.skin,{r:12,sh:12,hi:5,over:()=>nib([48,-72,64,-76,62,-54],5)});
  const sk=NS.skin[1],L=o.look||[-.5,.2],ld=o.lid??.22;look2(-94,-62,17,21,{look:L,lid:ld,tl:-.34*br2,skin:NS.skin[2],low:.22,col:['#fff6c0','#ffd02e','#e0760e'],pu:.34,glow:.35});look2(-34,-60,26,28,{look:L,lid:ld,tl:.34*br2,skin:sk,low:.2,col:['#fff6c0','#ffd02e','#e0760e'],pu:.32,glow:.4});
  // brow: one thick ridge
  const b=br2*13;cel([-126,-86-b*.3,-112,-102-b*.4,-66,-92+b,-4,-108-b*.5,20,-92-b*.4,14,-74-b*.3,-64,-70+b*.8,-118,-76-b*.1],NS.skin,{r:9,sh:9,hi:6});
  // nose: a potato that met a door
  push(-10,16);cel([-74,-56,-92,-64,-130,-50,-154,-26,-146,-6,-112,2,-82,-6,-66,-30],NS.skin,{r:20,sh:17,hi:9,over:()=>{nib([-122,-14,-112,-6,-102,-10],6)}});pop();
  // helmet, with the piece that fell out
  cel([-122,-98,-112,-146,-72,-184,-34,-190,-22,-170,-8,-186,26,-168,52,-128,56,-84,-20,-102],NS.hat,{r:10,sh:22,hi:10,rim:RIM,rw:5,over:()=>{crk([-22,-172,-34,-148,-22,-134,-40,-112,-34,-100],9);crk([-34,-148,-54,-142,-62,-128],5);crk([-22,-134,0,-128],4);nib([-98,-116,-88,-148,-64,-168],7,'#fff3b0')}});
  cel([-144,-92,-128,-108,-40,-112,40,-94,68,-74,60,-62,20,-76,-50,-92,-130,-82],NS.hat,{r:7,sh:9,hi:5});
  // the lamp: cracked glass
  cel([-120,-128,-106,-160,-78,-158,-70,-130,-86,-108,-112,-108],['#dfe7ef','#9aa7b8','#566074'],{r:8,sh:9});
  if(!INKP){const on=o.lamp??1;dot(-98,-134,19,K,null,0,21);dot(-98,-134,15,on>.3?'#fff6c4':'#8a8468',null,0,17);crk([-110,-146,-98,-134,-104,-122],4);crk([-98,-134,-84,-138],3.4);crk([-98,-134,-92,-120],3);lite(-102,-134,70,'#fff0a0',.9*on)}
  pop();
  pop();pop();
  // near arm: a landslide with a fist
  {const S=[86,-276+br],e=joint(...S,...A[0],122,128,[1,.25]);
   bone(S[0],S[1],e[0],e[1],[[-.1,40,44],[.3,56,50],[.8,46,42],[1.05,30,32]],NS.R5,{gem:1,k:.55,sd:3,r:6,rim:RIM,over:()=>{crk([S[0]+20,S[1]+20,mix(S[0],e[0],.5),mix(S[1],e[1],.5)+14,mix(S[0],e[0],.62),mix(S[1],e[1],.62)-12],6)}});
   bone(e[0],e[1],e[2],e[3],[[-.16,24,28],[.04,56,46],[.42,78,58],[.84,66,62],[1,44,46]],NS.R5,{gem:1,k:.56,sd:8,r:6,rim:RIM,over:()=>{const m=q=>[mix(e[0],e[2],q),mix(e[1],e[3],q)];crk([...m(.1),m(.3)[0]+16,m(.3)[1]+6,m(.5)[0]-8,m(.5)[1]+4,m(.66)[0]+10,m(.66)[1]],8)}});
   // shoulder boulder
   push(S[0],S[1]);gem([-66,-18,-40,-66,18,-82,68,-46,80,8,44,54,-10,64,-58,34],NS.R5,{k:.58,ox:-8,oy:-8,sd:5,r:6,rim:RIM,over:()=>{crk([-4,-82,6,-44,-14,-22,8,2,-2,20],9)}});pop();
   push(e[2],e[3],o.fistA??(e.a-PI/2)*.5);gem([-84,-30,-56,-66,10,-70,66,-48,84,-2,70,44,12,58,-54,54,-88,24],NS.R5,{k:.62,oy:-16,sd:11,r:7,rim:RIM,over:()=>{for(const [u,q] of [[-46,0],[-10,1],[26,2]])nib([u,-4+q*2,u-5,26,u+3,60],9);nib([-84,-4,-30,-12,20,-8,70,-14],8)}});gem([20,-46,58,-34,64,2,36,20,0,6,0,-22],NS.R5,{k:.55,sd:2,r:6});pop()}
 })
 pop()}
// ---------- LEVEL 8 · MISTER KNOCKS: everybody thought he was a pillar ----------
// (0,0) = the floor between his feet; he faces us, a little to the left. Slabs of old sea floor, one on the other, and each slab moves a beat later.
// wake 0..1 (0 = a pillar with a nose), A:[left fist, right fist], jaw, brow, look, lean, sq, ph + walk, head, cap
const MK={a:['#ffe9b8','#e0b56e','#9a6a3c'],b:['#f0bd84','#c5814a','#83492e'],c:['#d8c6a4','#a28a6a','#63503f'],d:['#c08a66','#8a5440','#55302c'],R:['#fff0c6','#ecc888','#cf9c58','#a06f3e','#6c452c'],R2:['#f2c896','#d29560','#aa6a42','#7c4730','#522c26']}
function knocks(x,y,o={}){if(bare===1&&HCAM)return;const w=o.wake??1,A=o.A||[[-215,-70],[205,-74]],ln=o.lean||0,J=(o.jaw||0)*w,br=sin(T*1.5)*3*w,bw=o.brow??.8,ph=o.ph||0,wk=o.walk||0,RIM='#8fe0d0',sg=v=>mix(.58,1,v),W=sg(w)
 const lag=i=>ln*(i*26)+2.2*sin(T*1.5-i*.5)*w
 push(x,y,o.rot||0,(o.s??1)*(1+(o.sq||0)*.45),(o.s??1)*(1-(o.sq||0)))
 // a slab: outline, colour, bands of sediment inside
 const slab=(P,t,bands,o2={})=>cel(P,t,{r:6,sh:17,hi:8,rim:RIM,rw:5,ink:5,...o2,over:()=>{for(const [v,h,f] of bands){const Q=[-300,v];for(let i=0;i<=8;i++)Q.push(-280+i*70,v+6*sin(i*1.9+v));for(let i=8;i>=0;i--)Q.push(-280+i*70,v+h+5*sin(i*2.3+v));c.save();c.globalAlpha*=.34;facP(Q,f);c.restore()}o2.more?.()}})
 const arm=i=>{const d=i?1:-1,S=[d*(176*W)+lag(4),-252+br],e=joint(...S,...A[i],112,112,[d,.35]);
  bone(S[0],S[1],e[0],e[1],[[-.1,36,36],[.3,46,46],[.8,40,40],[1.06,26,28]],i?MK.R2:MK.R,{gem:1,k:.55,sd:4+i,r:6,rim:RIM});
  bone(e[0],e[1],e[2],e[3],[[-.14,24,24],[.06,46,44],[.5,i?54:64,i?50:58],[.92,i?48:58,i?46:54],[1.02,34,34]],i?MK.R2:MK.R,{gem:1,k:.56,sd:9+i,r:6,rim:RIM,over:()=>{const m=q=>[mix(e[0],e[2],q),mix(e[1],e[3],q)];crk([...m(.05),m(.25)[0]+12,m(.25)[1]+8,m(.45)[0]-10,m(.45)[1],m(.6)[0]+6,m(.6)[1]+4],7)}});return e}
 const hand=(i,e)=>{const d=i?1:-1;push(e[2],e[3],(o.fa?.[i])??(e.a-PI/2)*.7,d*(i?.86:1.12),i?.86:1.12);gem([-62,-46,-20,-72,38,-66,74,-34,80,16,52,54,-8,64,-58,46,-76,4],i?MK.R2:MK.R,{k:.64,oy:-16,sd:14+i,r:7,rim:RIM,over:()=>{for(const u of [-34,2,38])nib([u,-8,u+5,22,u-3,66],9);nib([-76,-6,-20,-14,30,-8,80,-16],8);crk([20,-66,8,-44,24,-30,12,-16],7)}});gem([-70,-30,-36,-44,-10,-22,-18,10,-50,20,-76,2],i?MK.R2:MK.R,{k:.52,sd:6,r:6});pop()}
 figure(4.5,()=>{
  // feet: two stumps
  for(const [u,s] of [[60,0],[-62,PI]]){const q=sin(ph*PI+s)*wk,l=max(0,cos(ph*PI+s))*26*wk,fx=u*mix(.62,1,w)-28*q;cel([fx-40,-90,fx+38,-90,fx+50,-46-l,fx+64,-l,fx-66,-l,fx-50,-44-l],u>0?MK.d:MK.b,{r:7,sh:17,hi:7,rim:RIM,over:()=>{for(const g of [-28,2,32])nib([fx+g,-22-l,fx+g-3,2-l],8);crk([fx-10,-88,fx+2,-66,fx-14,-50],6)}})}
  let eb;if(w>.25){eb=arm(1)}
  push(lag(0),0);slab([-88*W-8,-78,-98*W,-112,-60,-122,40,-118,96*W,-110,90*W+6,-76,40,-64,-40,-66],MK.d,[[-100,10,'#ffd9a0']]);pop();
  push(lag(1),br*.3);slab([-104*W,-116,-116*W,-150,-70,-164,54,-160,112*W,-152,108*W,-114,50,-104,-60,-106],MK.c,[[-146,8,'#fff4d8'],[-128,8,'#4a342c']]);pop();
  push(lag(2),br*.6);slab([-132*W,-158,-152*W,-192,-138*W,-214,-40,-222,80,-216,150*W,-204,146*W,-162,70,-146,-70,-150],MK.b,[[-204,9,'#ffe6b0'],[-178,12,'#6a3424']],{more:()=>crk([96*W,-216,84*W,-190,100*W,-176,86*W,-150],8)});pop();
  // the shoulder slab: wide as a door
  push(lag(3),br);slab([-180*W,-204,-218*W,-236,-226*W,-282,-184*W,-316,-130*W,-322,-70,-296,70,-298,136*W,-320,196*W,-306,228*W,-270,218*W,-228,176*W,-200,60,-208,-70,-204],MK.a,[[-284,10,'#b8783e'],[-256,14,'#fff6d6'],[-232,9,'#9a5a34']],{sh:24,hi:10,more:()=>{crk([-160*W,-318,-142*W,-280,-156*W,-252,-140*W,-228],9);crk([170*W,-314,156*W,-274,172*W,-250],8)}});
  // moss hangs over the edge, and one fern
  for(const [u,v,s] of [[-176*W,-312,1],[150*W,-316,.8]]){push(u,v,0,s);cel([-34,2,-30,-14,-8,-20,18,-18,40,-8,44,8,32,14,26,30,16,14,4,18,-4,38,-12,16,-24,20],['#c2dd6a','#7fa83c','#466a2a'],{r:7,sh:8,hi:4,ink:4});pop()}pop();
  // ---- head: a cliff with an opinion
  push(lag(4)-14,br*1.3,(o.head||0));const hs=mix(.9,1,w);push(0,-246,0,hs);push(0,246);
  // jaw
  const jy=6+34*J;if(w>.1)cel([-84,-190,84,-190,78,-150+jy,-78,-150+jy],['#4a1a16','#351012','#200a0c'],{r:6,sh:0,hi:0,in:()=>facP([-50,-142+jy,-10,-166+jy*.6,44,-160+jy*.6,60,-130+jy,-50,-120+jy],'#b5573c')});
  if(w>.1)teeth([[-66,-194,-44,-194,-46,-170+jy*.2,-60,-168+jy*.2],[-34,-194,-12,-194,-18,-174+jy*.2,-30,-174+jy*.2],[16,-194,40,-194,34,-168+jy*.2,20,-170+jy*.2],[48,-194,66,-194,62,-176,52,-176]],['#fffbe8','#f0dfb4','#b8986a']);
  push(0,jy);if(w>.1)teeth([[-80,-148,-56,-150,-60,-182,-74,-180],[-50,-150,-24,-152,-30,-172,-44,-174],[-2,-152,20,-152,16,-174,4,-172],[46,-150,72,-150,66,-184,52,-180]],['#fffbe8','#f0dfb4','#b8986a']);
  slab([-98,-162,-62,-154,-10,-150,50,-154,92,-164,98,-136,78,-108,38,-88,8,-96,-30,-84,-74,-104,-102,-132],MK.c,[[-140,7,'#fff4d8'],[-122,8,'#4a342c']],{sh:15});
  // stalactite beard
  for(const [u,l] of [[-54,26],[-28,40],[4,30],[34,44],[60,22]])cel([u-13,-100,u+13,-102,u+2+3*sin(T*2+u),-98+l],MK.a,{r:3,sh:6,hi:3,ink:4});pop();
  // skull slab
  cel([-94,-176,-112,-232,-104,-286,-84,-322,-20,-332,48,-334,88,-314,106,-270,100,-214,88,-176,48,-186,30,-178,-42,-180,-66,-170],MK.a,{r:8,sh:24,hi:10,rim:RIM,rw:5,over:()=>{for(const [v,h,f] of [[-318,9,'#b8783e'],[-204,8,'#9a5a34']]){c.save();c.globalAlpha*=.34;facP([-130,v,-40,v+6,40,v-4,130,v+4,130,v+h+4,40,v+h-2,-40,v+h+8,-130,v+h],f);c.restore()}
   facP([-112,-262,-20,-252,-14,-206,-50,-196,-104,-206],'#7a4a30');facP([14,-252,104,-264,102,-206,54,-196,22,-206],'#7a4a30');crk([60,-334,52,-314,68,-300,58,-286],7);crk([-100,-196,-82,-190,-74,-198],5)}});
  const op=sat((w-.15)*1.6),L=o.look||[-.3,.2],ld=mix(1.05,o.lid??.2,op);if(op>0){const e1={look:L,lid:ld,skin:'#b98550',low:.18*op,col:['#f4ffd0','#9fe35a','#3f9a3a'],pu:.34,glow:.4*op};look2(-56,-228,27,24,{...e1,tl:.3*bw});look2(58,-228,24,22,{...e1,tl:-.3*bw})}else{nib([-84,-226,-56,-218,-30,-226],7,MK.a[2]);nib([32,-226,58,-218,82,-226],7,MK.a[2])}
  // brow: one overhanging ledge, bent in the middle when he is cross
  const b=bw*16*w;cel([-132,-262-b*.3,-124,-292-b*.5,-70,-294-b*.2,-8,-272+b*.6,60,-298-b*.2,122,-290-b*.5,130,-260-b*.3,70,-250,20,-236+b*.7,-12,-232+b*.7,-60,-248],MK.R.length?MK.b:MK.b,{r:7,sh:12,hi:8,over:()=>{crk([-72,-294,-62,-274,-76,-262],6);crk([88,-294,80,-272],5)}});
  // nose: the part he could never hide
  gem([-14,-250+b*.3,18,-250+b*.3,30,-214,54,-188,40,-164,-8,-158,-40,-170,-44,-190,-22,-214],MK.R,{k:.5,oy:12,ox:2,sd:3,r:8,over:()=>{nib([-28,-172,-20,-164,-10,-168],6);nib([22,-168,32,-166,38,-174],6)}});
  // roof stone he has carried for a thousand years
  if(o.cap!==0){cel([-128,-320,-150,-352,-112,-358,-98,-384,-34,-366,-6,-388,46,-380,58,-362,112,-370,140,-336,118,-318,60,-314,-40,-316],MK.d,{r:6,sh:13,hi:8,rim:RIM,rw:5,over:()=>{crk([-50,-362,-42,-344,-56,-330],6);crk([64,-368,70,-346],5)}});cel([-40,-356,-34,-370,-8,-378,20,-378,38,-364,30,-352,16,-358,4,-346,-8,-356,-24,-346],['#c2dd6a','#7fa83c','#466a2a'],{r:6,sh:6,hi:4,ink:4})}
  pop();pop();pop();
  if(w>.25){hand(1,eb);hand(0,arm(0))}
 })
 pop()}
// ---------- LEVEL 12 · LADY FACETS: a queen of quartz on six needles ----------
// (0,0) = her waist. F = six feet [[x,y]..] near front, near middle, near back, far front, far middle, far back; she faces left
// jaw, brow, look, lid, lean (the upper body), head, glow, tail (the big stone behind her), spread of the collar 0..1
const LF={V:['#f7e0ff','#d19bff','#9a58ea','#6a34bd','#3e1a7c'],VD:['#a67ad8','#7a4bb8','#57309a','#3e1f78','#27124f'],Q:['#ffffff','#e4f8ff','#b4dcf6','#82a8d8','#56709f'],P:['#ffd9f4','#ff9ade','#dd58bd','#a0348f','#64205f'],face:['#fdeaff','#d9b0f4','#8f60c6']}
function ladyFacets(x,y,o={}){const F=o.F||[[-235,170],[-40,182],[330,170],[-165,150],[120,150],[400,145]],RIM='#ff9ae8',bw=o.brow??.7,J=o.jaw||0,hv=5*sin(T*2.1),sp=o.spread??1
 push(x,y,o.rot||0,(o.d??1)*(o.s??1),o.s??1);push(0,hv)
 const leg=(i)=>{const far=i>2,R=far?LF.VD:LF.V,S=[[-34,8],[6,14],[46,6],[-20,0],[22,4],[58,-4]][i],[u,v]=F[i],e=joint(...S,u,v-hv,182,262,[i%3===0?-.35:i%3===2?.35:clamp((u-20)/140,-1,1)*.3,-1],1)
  bone(S[0],S[1],e[0],e[1],[[0,10,10],[.35,24,20],[.8,18,16],[1,9,9]],R,{gem:1,k:.45,sd:i+2,r:2,ink:4.4,rim:far?null:RIM});
  bone(e[0],e[1],u,v-hv,[[-.1,5,5],[.04,22,22],[.24,26,20],[.7,12,10],[1,1.5,1.5]],R,{gem:1,k:.42,sd:i+5,r:2,ink:4.4,rim:far?null:RIM});
  push(e[0],e[1],e.a);gem([-20,0,-6,-20,16,-14,24,4,8,20,-12,16],far?LF.VD:LF.P,{k:.5,sd:i,ink:4.4,r:2});pop()}
 figure(4.5,()=>{
  for(const i of [5,4,3])leg(i)
  // the great stone she carries behind her, cut like a brilliant
  push(60,-6,(o.tail||0)+.03*sin(T*2.1-.6));for(const [u,v,l,a] of [[120,-118,84,.25],[196,-128,110,.5],[262,-92,86,.85]]){push(u,v,a);gem([-22,10,-26,-l*.6,0,-l,24,-l*.62,20,10],LF.Q,{k:.4,sd:l,ink:4.4,r:2,ox:-3});pop()}
  gem([-26,-10,26,-92,110,-142,214,-140,296,-82,322,4,280,84,188,122,86,106,6,54],LF.V,{k:.74,sd:7,ox:-4,oy:-4,r:4,rim:RIM,over:()=>{const O=[-26,-10,26,-92,110,-142,214,-140,296,-82,322,4,280,84,188,122,86,106,6,54],cx=150,cy=-16,I=[];for(let i=0;i<10;i++){const j=(i+1)%10;I.push(cx-12+((O[i*2]+O[j*2])/2-cx)*.46,cy-10+((O[i*2+1]+O[j*2+1])/2-cy)*.46)}for(let i=0;i<10;i++){const j=(i+1)%10,h=(i+9)%10,a=[cx-4+(O[i*2]-cx)*.74,cy-4+(O[i*2+1]-cy)*.74],b=[cx-4+(O[j*2]-cx)*.74,cy-4+(O[j*2+1]-cy)*.74],g=i<4?[1,0,1,2][i]:[2,3,4,3,3,2][i-4];facP([...a,...b,I[i*2],I[i*2+1]],LF.V[g]);facP([...a,I[i*2],I[i*2+1],I[h*2],I[h*2+1]],LF.V[min(4,max(0,g+(i%2?1:-1)))])}facP(I,LF.V[1]);facP([I[18],I[19],I[0],I[1],I[2],I[3],I[4],I[5],cx-20,cy-14],LF.V[0]);adding(()=>{c.globalAlpha=.35+.12*sin(T*3);dot(120,-20,86,radial(150,0,86,'#ff9aea','#ff5ac800'))});facP([92,-70,140,-84,120,-50,84,-42],'#ffffffcc')}});pop();
  // ---- upper body, upright like a queen on a balcony
  push(-4,0,(o.lean||0));
  // the collar: a fan of quartz
  for(const [a,l,w] of [[-1.5,128,18],[1.46,134,19],[-1.1,170,21],[1.08,178,21],[-.68,206,22],[.7,212,23],[-.3,214,20],[.32,218,20]]){push(6,-128,a*(.55+.45*sp)+.02*sin(T*2.4+a*3));gem([-w*.5,0,-w,-l*.62,-w*.2,-l,w,-l*.66,w*.6,0],LF.Q,{k:.4,sd:round(l),ink:4.4,r:2,rim:RIM});pop()}
  // bodice
  gem([-34,22,-52,-22,-38,-62,-66,-104,-46,-142,6,-154,56,-140,70,-102,40,-60,50,-20,34,24,0,40],LF.VD,{k:.5,sd:4,r:4,rim:RIM,ox:-4});
  gem([0,-140,26,-112,0,-60,-26,-112],LF.P,{k:.48,r:2,ink:4});if(!INKP)lite(0,-106,66,'#ff7ade',.45);
  // ---- head
  push(-6,-176,(o.head||0)+.03*sin(T*2.1));
  // side locks, hanging prisms that swing
  for(const d of [1,-1]){push(d*50,-26,-.16*sin(T*2.3+d)-(o.sway||0));gem([-9,0,9,0,14,46,0,84,-13,48],LF.Q,{k:.4,sd:d+5,ink:4,r:2});pop()}
  // crown
  for(const [u,a,l,w] of [[-52,-.5,62,13],[52,.5,62,13],[-29,-.24,92,15],[29,.24,92,15],[0,0,124,18]]){push(u,-64,a);gem([-w*.7,8,-w,-l*.58,0,-l,w,-l*.58,w*.7,8],LF.Q,{k:.38,sd:round(l)+round(u),ink:4.4,r:2,ox:-2});pop()}
  // the mask of her face
  cel([-64,-34,-54,-70,0,-82,54,-70,64,-34,52,14,18,56,0,68,-18,56,-52,14],LF.face,{r:5,sh:15,hi:7,rim:RIM,rw:4,over:()=>{facP([0,-82,54,-70,64,-34,26,-44],'#e9c8fa');facP([0,-82,-54,-70,-64,-34,-26,-44],'#fff4ff');facP([52,14,18,56,0,68,8,30],'#a87ad6');facP([-64,-34,-52,14,-30,24,-44,-14],'#c79aea')}});
  gem([-60,-58,-26,-66,0,-86,26,-66,60,-58,40,-76,0,-104,-40,-76],LF.P,{k:.5,sd:3,ink:4.4,r:3});
  const L=o.look||[-.4,.3],ld=o.lid??.3,E0={look:L,lid:ld,skin:'#6d3fae',low:.16,col:['#e8ffff','#5ff0f4','#1f9ad0'],slit:1,pu:.5,glow:.35};
  look2(-29,-20,22,15,{...E0,rot:.3,tl:.34*bw});look2(29,-20,22,15,{...E0,rot:-.3,tl:-.34*bw});
  for(const d of [1,-1]){nib([d*10,-28,d*30,-43,d*56,-46],8);nib([d*48,-32,d*62,-42,d*72,-40],6);nib([d*46,-22,d*58,-26,d*68,-22],5);nib([d*12,-44-5*bw*-1,d*30,-56,d*52,-54-5*bw],6,'#5a2a94')}
  nib([-3,-10,-8,10,0,14],4,'#7a48b4');
  if(J>.12){cel([-22,26,0,31,22,24,15,32+22*J,0,38+24*J,-14,32+22*J],['#7a1a5a','#4a0f3e','#2c0826'],{r:5,sh:4,hi:0,ink:4});teeth([[-15,27,-7,29,-11,37+4*J],[7,29,15,26,11,37+4*J]],LF.Q,2.4)}else{nib([-22,24,-6,35,10,34,26,20],7,'#5a1450');teeth([[9,33,17,30,14,43]],LF.Q,2.4)}
  dot(-38,8,4,'#ff7ade');
  pop();pop();
  for(const i of [2,1,0])leg(i)
 })
 pop();if(!INKP)adding(()=>{c.globalAlpha=.25*(o.glow??1);dot(-10,-200,210,radial(60,-120,210,'#c88aff','#c88aff00'))})
 pop()}
// ---------- LEVEL MAX · THE BIG BELOW: it dug the first hole in the world, and it was still in it ----------
// C = control points of its body, tail first, neck last; the head hangs on the neck (o.ha = its angle). jaw, brow, look, lid,
// brk(i) 0..1 = plate i has burst, ck = cracks on the head, n plates, up = the side with the crystals (1/-1)
const BB={S:['#9fc4cc','#4f7d92','#274358'],S2:['#86aab8','#3e6880','#1e3549'],B:['#f3d9a8','#c79a63','#835637'],O:['#fff0c0','#ffc15a','#ff8a2e','#d4521c','#8a2c16'],U:['#f0feff','#a4ecff','#4cb8ff','#2270d8','#1b3f94'],R5:['#c9dfe4','#8fb3c0','#5d8a9e','#3a6178','#223c50'],soft:['#eafff2','#9df0d8','#4fb6b0']}
const spline=(C,m)=>{const n=C.length,Q=[];for(let i=0;i<m;i++){const u=i/(m-1)*(n-1),k=min(n-2,floor(u)),t=u-k,g=j=>C[clamp(j,0,n-1)],p0=g(k-1),p1=g(k),p2=g(k+1),p3=g(k+2),f=q=>.5*(2*p1[q]+(p2[q]-p0[q])*t+(2*p0[q]-5*p1[q]+4*p2[q]-p3[q])*t*t+(3*p1[q]-p0[q]-3*p2[q]+p3[q])*t*t*t);Q.push([f(0),f(1)])}return Q}
function bigBelow(x,y,o={}){const C=o.C||[[700,900],[760,560],[560,300],[300,210],[150,60]],n=o.n||13,up=o.up??-1,bw=o.brow??.9,J=o.jaw??.4,brk=o.brk||(()=>0),RIM='#6fe8ff',ck=o.ck||0
 push(x,y,o.rot||0,(o.d??1)*(o.s??1),o.s??1)
 const Q=spline(C,n+2),seg=(i)=>{const [a,b]=Q[i],[u,v]=Q[i+1],g=atan2(v-b,u-a),d=hypot(u-a,v-b),f=i/(n-1),w=mix(96,150,sat(f*1.6))*(1+.025*sin(T*3-i*.7)),B=brk(i),L=d*.78+22;push((a+u)/2,(b+v)/2,g,1,up)
  // the soft one that lives in there
  cel([-L*.7,-w*.8,0,-w*.9,L*.7,-w*.78,L*.8,0,L*.7,w*.78,0,w*.88,-L*.7,w*.8,-L*.6,0],BB.soft,{sm:.5,sh:26,hi:9,ink:5,over:()=>{if(B<.5)return;facP([-L,w*.34,L,w*.34,L,w*1.1,-L,w*1.1],'#eafff288');for(const [u,v,z] of [[-.2,-.42,.15],[.28,-.3,.1],[.1,-.66,.08]])dot(L*u,w*v,w*z,BB.soft[2]);nib([L*.62,-w*.7,L*.5,0,L*.62,w*.72],6,BB.soft[2])}});
  if(B<.5){
   // crystals along the back, orange and blue in turn
   const z=w*(i%2?.9:.66),R=i%2?BB.O:BB.U;push(-4,-w*.92,-.34);gem([-z*.34,16,-z*.4,-z*.5,-z*.1,-z*1.06,z*.24,-z*.56,z*.36,16],R,{k:.42,sd:i+2,r:3,ox:-3,rim:i%2?'#ffe2a0':RIM});pop();push(L*.42,-w*.8,.1);gem([-z*.18,12,-z*.2,-z*.3,0,-z*.58,z*.16,-z*.3,z*.2,12],i%2?BB.U:BB.O,{k:.4,sd:i,r:2});pop();
   // belly plate, then the stone scale over it
   cel([-L*.66,w*.1,L*.66,w*.1,L*.74,w*.66,L*.46,w*1.0,-L*.5,w*1.0,-L*.7,w*.6],BB.B,{r:10,sh:17,hi:7,rim:'#ffd27a',rw:4,over:()=>{for(const q of [-.22,.2])nib([L*q,w*.5,L*q+5,w*.74,L*q-2,w*1.02],6,BB.B[2])}});
   cel([-L*.78,-w*.5,-L*.52,-w*1.02,L*.3,-w*1.1,L*.74,-w*.72,L*.92,-w*.1,L*.66,w*.4,L*.2,w*.24,-L*.2,w*.46,-L*.66,w*.2],i%2?BB.S:BB.S2,{r:9,sh:24,hi:10,rim:RIM,rw:5,over:()=>{facP([-L*.5,-w*.94,L*.28,-w*1.02,L*.1,-w*.6,-L*.4,-w*.5],'#ffffff2e');crk([-L*.1,-w*1.08,-L*.02,-w*.72,-L*.18,-w*.5,-L*.06,-w*.3],8);nib([L*.5,-w*.6,L*.66,-w*.16,L*.5,w*.2],6,BB.S[2]);if(B>0){const gl=(P)=>{crk(P,16*B);crk(P,8*B,'#e9fff6')};gl([-L*.6,-w*.5,-L*.2,-w*.3,-L*.1,w*.1,L*.3,0,L*.7,w*.2]);gl([L*.2,-w*1.08,L*.1,-w*.6,L*.34,-w*.3,L*.3,0])}}});
  }
  pop()}
 figure(6,()=>{
  for(let i=0;i<n;i++)seg(i)
  const [hx,hy]=Q[n+1],HB=brk(n);push(hx,hy,(o.ha||0),1,1);if(o.baby){babyHead(o);pop();return}
  const gl=P=>{if(ck>0){pathL(P,K,20*ck);pathL(P,'#c8fff0',11*ck)}}
  // horns behind: two long blades of crystal, blue running into orange
  const horn=(P,R,sd)=>gem(P,R,{k:.44,sd,r:3,ox:-6,oy:4,rim:R===BB.O?'#ffe2a0':RIM})
  if(HB<.5){horn([-60,-130,-14,-176,92,-246,210,-280,330,-356,262,-232,150,-150,40,-84],BB.U,3);horn([262,-232,210,-280,330,-356],BB.O,2);
  horn([-10,-60,60,-96,170,-108,268,-70,160,-34,40,-4],BB.O,5)}else for(const [u,v,w] of [[10,-140,30],[40,-50,26]])gem([u-w,v+14,u-w*.6,v-16,u,v-6,u+w*.5,v-26,u+w,v+12],BB.U,{k:.4,sd:u,r:2});
  // cheek frill of slate
  cel([-30,-40,64,-60,120,-6,92,40,112,86,40,104,6,150,-50,110],BB.S2,{r:8,sh:24,hi:9,rim:RIM,over:()=>{nib([10,-20,60,0,90,-6],7,BB.S[2]);nib([0,30,50,44,84,40],7,BB.S[2]);nib([-10,70,16,90,30,100],6,BB.S[2])}});
  // throat
  const ja=.05+.5*J;cel([-10,-20,-330,-20,-330*cos(ja)-10,20+330*sin(ja),-100,120,10,80],['#5a1838','#380f2c','#1e081c'],{r:10,sh:0,hi:0,in:()=>{dot(-60,46,120,radial(-60,46,120,'#ff9a3a','#ff5a2a55','#ff5a2a00'));facP([-300,40+300*ja,-180,30+150*ja,-60,40,-40,110,-200,120+150*ja],'#c44a6a')}});
  // the lower jaw: one huge quarry block
  push(-4,22,-ja);for(const [u,l,w] of [[-372,62,24],[-318,40,19],[-262,54,22],[-204,38,19],[-150,46,20]])cel([u-w,18,u-w*.5,-l*.7,u,-l,u+w*.5,-l*.6,u+w,18],['#fff6da','#eed9a4','#b08f60'],{r:4,sh:9,hi:4});
  cel([34,-14,56,40,20,96,-60,128,-170,140,-280,128,-372,96,-424,44,-416,4,-360,12,-250,20,-130,20,-40,4],BB.B,{r:9,sh:32,hi:12,rim:'#ffd27a',rw:5,over:()=>{facP([-412,14,-250,28,-120,30,-30,10,-70,60,-230,72,-380,56],'#ffe9bd55');crk([-250,24,-236,54,-258,74,-240,104],9);crk([-110,26,-122,56,-104,76],7);for(let i=0;i<9;i++)dot(-360+i*40,92+10*rand(i),5,BB.B[2]);gl([-340,14,-322,50,-346,80,-326,112]);gl([-60,10,-90,50,-66,84,-90,124])}});
  for(const [u,v,l] of [[-330,112,44],[-250,132,56],[-166,140,50]])cel([u-16,v-8,u+18,v-6,u+8,v+l],BB.S,{r:4,sh:10,hi:5});
  pop();
  // upper teeth
  for(const [u,l,w] of [[-396,40,20],[-340,62,24],[-286,36,18],[-232,46,20],[-178,32,17]])cel([u-w,-20,u+w,-22,u+w*.3,l*.7-14,u-w*.1,l-8,u-w*.5,l*.6-14],['#fff6da','#eed9a4','#b08f60'],{r:4,sh:9,hi:4});
  // the far eye looks over the bridge of the nose
  const L=o.look||[-.6,-.3],ld=o.lid??.18,E0={look:L,lid:ld,col:['#fff8c8','#ffcf3a','#ff7a1e'],slit:1,pu:.42,low:.1};cel([-262,-100,-262,-140,-236,-166,-196,-170,-170,-140,-176,-100],BB.S,{r:10,sh:10,hi:5});look2(-226,-130,25,26,{...E0,skin:BB.S[2],tl:-.3*bw,glow:.5});gem([-270,-136-6*bw,-250,-166-4*bw,-210,-182,-176,-168+4*bw,-182,-150+10*bw,-226,-158+6*bw],BB.R5,{k:.5,sd:2,r:4});
  // skull
  cel([40,-60,26,-128,-36,-178,-110,-176,-168,-146,-214,-112,-290,-112,-350,-122,-408,-104,-440,-62,-428,-20,-380,-6,-300,-18,-210,-8,-120,16,-30,30,36,10],BB.S,{r:13,sh:34,hi:13,rim:RIM,rw:6,over:()=>{facP([-290,-112,-350,-122,-408,-104,-420,-76,-340,-86,-250,-84,-200,-104],'#ffffff30');facP([-210,-60,-90,-58,-60,-96,-90,-140,-180,-120],BB.S[2]);nib([-60,-10,-96,-34,-180,-38,-250,-28],8,BB.S[2]);nib([-330,-28,-280,-40,-220,-36],6,BB.S[2]);for(const [u,v] of [[20,-30],[-8,-6],[8,-70]])dot(u,v,8,BB.S[2]);gl([-60,-178,-70,-150,-40,-120,-20,-60,-46,-20,-30,20]);gl([-340,-120,-320,-90,-346,-66,-320,-40,-336,-14]);gl([-214,-112,-204,-80,-230,-56,-206,-20]);gl([-406,-100,-392,-64,-412,-30])}});
  look2(-124,-92,40,39,{...E0,skin:BB.S[1],tl:.3*bw,glow:.55});
  // nostril, breathing
  nib([-412,-74,-396,-88,-376,-80],9);nib([-420,-52,-404,-44,-388,-48],6,BB.S[2]);
  // the brow: a roof of slate over the eye
  const b=bw*18;gem([-196,-112+b,-170,-150+b*.5,-96,-178-b*.3,-10,-170-b*.6,22,-140-b*.4,-30,-132-b*.3,-90,-130-b*.1,-150,-104+b],BB.R5,{k:.5,sd:4,r:5,rim:RIM});
  // nose horn
  if(HB<.5){push(-330,-114,-.42);gem([-34,10,-30,-40,-6,-112,22,-44,34,8],BB.O,{k:.42,sd:6,r:3,rim:'#ffe2a0'});pop();push(-268,-112,-.24);gem([-22,8,-20,-28,0,-66,18,-28,22,8],BB.U,{k:.4,sd:2,r:3});pop()}
  pop()
 })
 if(!INKP&&J>.3){const [hx,hy]=Q[n+1];lite(hx-60,hy+50,180,'#ff8a3a',.5*J)}
 pop()}
// what was inside all that stone: soft, round, and very sorry about the floor
function babyHead(o={}){const J=o.jaw||0,S=['#f2fff6','#a6f2dc','#5cc4ba'],L=o.look||[-.5,0],ld=o.lid??0
 for(const [u,v,a,s] of [[-40,-128,.35,1],[-128,-150,-.02,.9]]){push(u,v,a,s);cel([-24,16,-20,-26,0,-52,20,-26,26,16],['#fffbe8','#f4dca8','#c49a5c'],{sm:.5,sh:9,hi:5,ink:5});pop()}
 cel([66,-50,20,-122,-80,-158,-196,-150,-300,-112,-366,-46,-358,26,-288,76,-160,104,-40,98,56,62],S,{sm:.55,sh:30,hi:12,rim:'#7fe8ff',rw:5,over:()=>{facP([-380,30,-260,46,-120,54,60,40,60,130,-400,130],'#f6fff4aa');for(const [u,v,r] of [[10,-50,11],[-16,-86,8],[20,-10,7],[-60,-122,9]])dot(u,v,r,'#5cc4ba');dot(-226,16,30,'#ff9ab8aa',null,0,18);dot(-76,20,34,'#ff9ab8aa',null,0,20)}})
 if(ld>.9){for(const [u,v,r] of [[-262,-50,30],[-142,-46,42]]){nib([u-r,v-4,u-r*.5,v+12,u+r*.5,v+12,u+r,v-4],11);for(const q of [-.75,0,.75])nib([u+r*q,v+9-5*q*q,u+r*q*1.25,v+24-7*q*q],7)}}else{const E0={look:L,lid:ld,skin:'#7fd8c8',col:['#ffffff','#f2fff8','#bfe6da'],pu:.66,low:.06};look2(-262,-58,33,40,{...E0,tl:.16});look2(-142,-54,46,50,{...E0,tl:-.16})
 if(!INKP&&ld<.5)for(const [u,v,r] of [[-262,-58,33],[-142,-54,46]]){dot(u+L[0]*r*.5+r*.16,v+L[1]*r*.5+r*.24,r*.15,'#ffffff')}
 }nib([-346,-22,-336,-30,-326,-24],6);nib([-318,-34,-308,-40,-300,-32],5)
 if(J>.25){cel([-300,36,-250,42,-214,34,-226,42+44*J,-256,52+56*J,-288,44+40*J],['#8a2a4a','#6a1c3a','#3a0e22'],{r:12,sh:6,hi:0,ink:5});teeth([[-272,40,-254,41,-262,56]],undefined,3)}else{nib([-312,26,-280,46,-236,48,-200,32],9);teeth([[-266,46,-248,47,-256,62]],undefined,3)}
 nib([-188,-112,-150,-122,-112,-112],8,'#3a9a92');nib([-296,-108,-266,-114,-240,-106],7,'#3a9a92')}
// ===================== The story: one bathtub on wheels, and everything it woke up =====================
let ctxMain=null,S=null
const LV=[],JOIN={};for(const n of ALL)JOIN[n]=0
const crewAt=(n,x,y,o={})=>crewBall(n,{x,y,k:o.k||'act',act:o.act||0,mood:o.m??0,d:o.d??1,hands:o.hands,ns:o.ns??1,air:o.air,tilt:o.tilt,t0:undefined},{r:o.r,gear:o.gear})
const dust=(t0,x,y,n,s=1,w=120)=>{const q=T-t0;if(q<0||q>1.5)return;for(let i=0;i<n;i++){const a=rand(i+t0*7),d=(a-.5)*2*w*(1-exp(-3*q));puff(x+d,y-20-70*q*rand(i+3)-10*i%30,(40+70*q)*s,i,.75*(1-q/1.5))}}
const rubble=(x,y,r,sd,k,a=0)=>{const [l,m,d]=ROCK[k];push(x,y,a);const P=[];for(let i=0;i<7;i++){const b=i*TAU/7+rand(sd+i)*.5,z=r*(.8+.35*rand(sd*3+i));P.push(z*cos(b),z*.86*sin(b))}poly(P,m,K,max(3,r*.1));poly([P[6],P[7],P[8],P[9],P[10],P[11],0,0],lit(l,.1));poly([P[0],P[1],P[2],P[3],P[12],P[13],0,0],d);pop()}
// a crack is a dark wedge in the rock: wide where it starts, thin at its end, with one light edge
const crackLine=(P,w,k=1)=>{const n=P.length/2,L=[],R=[];for(let i=0;i<n;i++){const a=Math.max(0,i-1)*2,b=Math.min(n-1,i+1)*2,dx=P[b]-P[a],dy=P[b+1]-P[a+1],h=hypot(dx,dy)||1,u=w*(1-i/(n-1))*k;L.push(P[i*2]-dy/h*u,P[i*2+1]+dx/h*u);R.unshift(P[i*2]+dy/h*u,P[i*2+1]-dx/h*u)}push(2.5,2.5);alpha(.35);poly([...L,...R],'#ffe3b0',null,0);pop();poly([...L,...R],'#2a150d',null,0)}
const wallCrack=(x,y,k,s=1,sd=1)=>{if(k<=0)return;for(let i=0;i<5;i++){const a=-2.2+i*1.1+rand(sd+i)*.5,P=[x,y];let u=x,v=y;const n=5;for(let j=1;j<=n;j++){const b=a+(rand(sd*7+i*5+j)-.5)*1.5,r=(13+12*rand(i+j+sd))*k;u+=s*r*cos(b);v+=s*s/s*r*sin(b);P.push(u,v)}crackLine(P,6.5,.4+.6*k)}}
// ---------- acting helpers ----------
// keys [[t,value(s),how]..]: how 0 soft · 1 speeds up (a blow) · 2 shoots past and settles (a landing)
const kv=(ks,t)=>{let i=0;while(i<ks.length-1&&t>=ks[i+1][0])i++;if(t<=ks[0][0]||i===ks.length-1)return ks[t<=ks[0][0]?0:i][1];const [a,u]=ks[i],[b,v,h]=ks[i+1],q=(t-a)/(b-a),k=h===1?q**2.6:h===2?1+2.2*(q-1)**3+1.2*(q-1)**2:q*q*(3-2*q);return Array.isArray(u)?u.map((w,j)=>Array.isArray(w)?w.map((z,n)=>mix(z,v[j][n],k)):mix(w,v[j],k)):mix(u,v,k)}
const hopAt=(t,t0,h=40,d=.5)=>{const q=(t-t0)/d;return q>0&&q<1?h*4*q*(1-q):0}
const ringAt=(t,t0,x,y,R=300,w=14,col='#fff6dc')=>{const q=(t-t0)/.42;if(q<0||q>1)return;push();alpha(.8*(1-q)**1.4);c.beginPath();c.ellipse(x,y,R*(.3+.7*(1-(1-q)**3)),R*(.3+.7*(1-(1-q)**3))*.9,0,0,TAU);paint(null,K,w*.8*(1-q)+5);paint(null,col,w*.8*(1-q)+1);pop()}
// the star of a blow: two frames of comic ink
const bamAt=(t,t0,x,y,r=90,col='#ffe27a')=>{const q=(t-t0)/.16;if(q<0||q>1)return;const P=[],R=r*(.7+.5*q);for(let i=0;i<20;i++){const a=i*TAU/20+.2,z=i%2?R*.5:R*(.9+.35*rand(i+t0*9));P.push(x+z*cos(a),y+z*sin(a))}poly(P,col,K,7);const Q=P.map((v,i)=>mix(v,i%2?y:x,.45));poly(Q,'#fffdf0')}
// stones thrown from a place, under gravity, with a floor to bounce on
const throwAt=(t,t0,x,y,n,o={})=>{const q=t-t0;if(q<0||q>(o.life??1.5))return;for(let i=0;i<n;i++){const a=mix(o.a0??-2.9,o.a1??-.25,rand(i*3+t0*5)),v=(o.v??620)*(.45+.75*rand(i*7+t0*3)),g=1500,vx=v*cos(a),vy=v*sin(a);let u=x+vx*q,w=y+vy*q+g*q*q/2;const fl=o.fl;if(fl!==undefined&&w>fl){const tb=(-vy+Math.sqrt(max(0,vy*vy+2*g*(fl-y))))/g,z=q-tb;u=x+vx*tb+vx*.35*min(z,.5);w=fl-max(0,130*z-700*z*z)}push();alpha(1-E((o.life??1.5)-.3,o.life??1.5,q));o.gem?(push(u,w,q*9*(rand(i)-.5)*2),gem([-15*(o.r??1),0,-5,-24*(o.r??1),14*(o.r??1),-9,12,15*(o.r??1),-6,20*(o.r??1)],o.gem,{k:.45,sd:i,ink:4,r:2}),pop()):rubble(u,w-8,(13+20*rand(i+9))*(o.r??1),i+3,o.k||'bone',q*8*(rand(i)-.5));pop()}}

// ---------- the doors hit back: every floor in its own way. lv.zap=[[t,floor,side,how many]] ----------
const ZGO=.52,ZLEN=3.5
function zapPlan(lv,Z){for(const [t,f,s,n=3,o={}] of lv.zap||[]){const L0=Z.filter(z=>z.way==='raid'&&z.sq.f===f&&z.sq.s===s&&t>z.ta+.2&&t<z.tk-.1).map(z=>[abs(working(z,t).x),z]).sort((a,b)=>a[0]-b[0]).slice(0,n);L0.forEach(([,z],i)=>(z.zaps??=[]).push({t:t+.045*i,D:(o.D??230)+70*i+40*rand(z.sd),h:28+16*rand(z.sd+1)}))}}
function zapAt(z,t){if(!z.zaps)return null;let q=null;for(const k of z.zaps)if(t>=k.t&&t<k.t+ZLEN)q=k;if(!q)return null;const b=working(z,q.t),s=z.sq.s,w=t-q.t,X=b.x+s*q.D
 if(w<ZGO){const u=w/ZGO;return{x:mix(b.x,X,1-(1-u)**2),y:z.lane-q.h*sin(u*PI),pose:'fall',a:s*(.5*u+.9*sin(u*PI)),d:-s,ph:t*2}}
 const g=w-ZGO;if(g<1.25)return{x:X,y:z.lane-(g<.3?12*abs(sin(g/.15*PI))*exp(-6*g):0),pose:'sit',a:.05*sin(g*14)*exp(-g),d:-s,sq:g<.16?1-.25*sin(g/.16*PI):1,dz:1,land:g}
 const e=working(z,q.t+ZLEN),u=(g-1.25)/(ZLEN-ZGO-1.25);return{x:mix(X,e.x,u),y:z.lane,pose:'run',a:0,d:-s,ph:t*2.3+z.sd*.1}}
// what the blow of a door looks like. (0,0) is the foot of the door, +x is out
const GFX={
 mud(q){for(let i=0;i<3;i++){const P=[];for(let j=0;j<=10;j++)P.push(10+j*9*(1+.6*sin(min(1,q*6)*PI)),-30-i*42+(j%2?-11:11));pathL(P,K,8);pathL(P,SV,4)}bam(q,86,-76,1.25)},
 rail(q){bam(q,96,-70,1.2);for(let i=0;i<8;i++){const u=q*(260+200*rand(i));rubble(70+u,-70-80*q*rand(i+4)+300*q*q,9+7*rand(i+7),i,'rail',q*9)}},
 bone(q){bam(q,80,-60,1.3);if(q<.2)for(const u of [-26,0,26])line(70,-60+u,130,-60+u*1.8,'#fffbe8',7)},
 ice(q){const k=1-E(.5,.9,q);for(let i=0;i<22;i++){const u=sat(q*3.2-rand(i)*.5);if(u<=0)continue;dot(20+430*u*(.5+.5*rand(i+5)),-104+(rand(i+9)-.5)*150*u+40*u,(9+9*rand(i+2))*k,i%3?'#ffffff':'#bff0ff',K,2.4)}for(let i=0;i<4;i++)puff(70+330*q*(i+1)/2,-80,80+120*q,i,.5*k)},
 gem(q){const k=1-E(.15,.6,q);adding(()=>{for(let i=0;i<2;i++){c.globalAlpha=.8*k;const x=20+(360-90*i)*(1-exp(-5*q));c.beginPath();c.ellipse(x,-80,26,78,0,0,TAU);paint(null,'#9af6ff',16*k+3)}});bam(q,70,-80,1.1)},
 glow(q){bam(q,84,-76,1.25);for(let i=0;i<10;i++)dot(60+300*q*rand(i),-90-120*q*rand(i+3)+180*q*q,7*(1-q),['#ffc0dc','#ffffff'][i%2],K,2)},
 ember(q){const k=1-E(.25,.7,q);adding(()=>{for(let i=-2;i<3;i++){push(0,-80,i*.13);c.globalAlpha=.75*k;poly([0,-7,460,-34,460,34,0,7],hor(0,460,'#fff6c0','#ffc84a88','#ffb03a00'));pop()}});lite(60,-80,260,'#ffd070',k);bam(q,84,-80,1.1)}}
function drawZaps(){for(const [t,f,s] of S.lv.zap||[]){const q=T-t;if(q<0||q>.9||!seeY(FY[f]-240,FY[f]+40))continue;push(s*FW[f],FY[f],0,s,1);GFX[f](q);pop()}}
const ZSND={mud:'n_boing',rail:'chop2',bone:'n_bonk',ice:'n_whoosh',gem:'harp',glow:'n_boing',ember:'charge'}
// ---------- a zombie led by hand: keys [[t,x,y,what it does there]..], it runs between two keys ----------
const pz=(k,keys,o={})=>({k,way:'at',row:o.row??1,t0:o.t0??keys[0][0],t1:o.t1,tk:o.tk??1e4,how:o.how||'stay',vx:o.vx,vy:o.vy,out:o.out,lane:o.lane??keys.at(-1)[2],sd:o.sd??floor(keys[0][0]*7+keys[0][1]),spin:o.spin,sit:o.sit,stay:o.stay,at:t=>{let i=0;while(i<keys.length-1&&t>=keys[i+1][0])i++;const a=keys[i],b=keys[i+1];
 if(!b)return{x:a[1],y:a[2],pose:a[3]||'stand2',a:0,d:o.d??(a[1]>0?-1:1),ph:t*(a[4]??1)+(o.ph||0)};const u=sat((t-a[0])/(b[0]-a[0])),dx=b[1]-a[1],dy=b[2]-a[2],mv=abs(dx)+abs(dy)>8;
 if(!mv)return{x:a[1],y:a[2],pose:a[3]||'stand2',a:0,d:a[5]??o.d??(a[1]>0?-1:1),ph:t*(a[4]??1)+(o.ph||0)};const p=b[5]==='hop'?'hop':b[5]==='fall'?'fall':abs(dy)>abs(dx)*1.4?'climb':'run';return{x:a[1]+dx*u,y:a[2]+dy*(p==='hop'||p==='fall'?u*u:u)-(p==='hop'?60*sin(u*PI):0),pose:p,a:p==='fall'?sin(t*9)*.4:0,d:abs(dx)<4?(o.d??1):sign(dx),ph:t*2.3+(o.ph||0),dz:b[5]==='fall'}}})
const gone=(t,t0,d=.4)=>1-E(t0,t0+d,t)
// something in the air from one hand to another
const flyTo=(t,t0,d,x0,y0,x1,y1,h,fn,sp=9)=>{const u=(t-t0)/d;if(u<0||u>1)return;push(mix(x0,x1,u),mix(y0,y1,u)-h*4*u*(1-u),sp*(u-.5));fn();pop()}
const crate0=(x,y,s=44,a=0)=>{push(x,y,a);crate(0,0,s);pop()}
// light that is switched: k 0..1
const bulb=(x,y,co,k=1,r=10,g=.8)=>{dot(x,y,r,k>.3?co:'#4a4454',K,3);if(k>.3){dot(x-r*.25,y-r*.25,r*.35,'#fff');lite(x,y,r*6,co,g*k)}}
// speech of a whole floor: a sign on two chains
const board2=(x,y,w,h,s,fs=26,col='#fff3d8',ink='#7a2a12')=>{line(x-w*.35,y-h/2-26,x-w*.35,y-h/2,K,5);line(x+w*.35,y-h/2-26,x+w*.35,y-h/2,K,5);box(x-w/2,y-h/2,w,h,col,K,5,8);label(s,x,y+1,fs,ink,null,0,'center',F1)}
const TUBY=-12
// Squeaky on a floor: lv.tub=t=>[x, y of the rail, wheel angle, tilt]; lv.tubin=[[name,t0,t1,dx,{m,d,act}]..]
function drawTub(lv,t){const q=lv.tub?.(t);if(!q)return;const [x,y,ro=0,a=0]=q;push(x,y,a);tub(0,TUBY,{roll:ro},1);for(const [n,t0,t1,dx,o={}] of lv.tubin||[])if(t>=t0&&t<t1)crewAt(n,dx,-69+(o.dy||0),{m:typeof o.m==='function'?o.m(t):o.m,d:typeof o.d==='function'?o.d(t):o.d??1,act:typeof o.act==='function'?o.act(t):o.act,air:o.air?.(t)});lv.tubload?.(t);tub(0,TUBY,{roll:ro},2);pop()}
// the lift: lv.cage=t=>[x,y,tilt], lv.ride=[[name,t0,t1,dx,{..}]]
function drawCage(lv,t){const q=lv.cage?.(t);if(!q)return;const [x,y,a=0,cut]=q;if(!cut){const tx=x+196*sin(a),ty=y-196*cos(a);rope(0,-232,ty);if(abs(tx)>3)0}push(x,y,a);cage(0,0);for(const [n,t0,t1,dx,o={}] of lv.ride||[])if(t>=t0&&t<t1)crewAt(n,dx,-4,{m:typeof o.m==='function'?o.m(t):o.m,d:typeof o.d==='function'?o.d(t):o.d??1,act:typeof o.act==='function'?o.act(t):o.act,air:o.air?.(t)});lv.cageload?.(t);pop()}
const inRide=(lv,n,t)=>[...(lv.ride||[]),...(lv.tubin||[])].find(r=>r[0]===n&&t>=r[1]&&t<r[2])
function rideSpot(lv,n,t){const r=(lv.ride||[]).find(r=>r[0]===n&&t>=r[1]&&t<r[2]);if(r){const p=lv.cage(t);return{x:p[0]+r[3],y:p[1],top:60,air:0}}const u=(lv.tubin||[]).find(r=>r[0]===n&&t>=r[1]&&t<r[2]);if(u){const p=lv.tub(t);return{x:p[0]+u[3],y:p[1]-69,top:56,air:0}}return null}
const LV_=L=>LV.find(l=>l.L===L)||LV[0]

// somebody sleeps
const zzz=(x,y,t,s=1,n=3)=>{for(let i=0;i<n;i++){const q=(t*.42+i/n)%1;push(x+70*s*q+12*sin(q*7),y-150*s*q,.12*sin(q*6),s*(.5+.9*q));alpha(sat(q*6)*(1-q*q));label('Z',0,0,52,'#fff',K,10,'center',F1);pop()}}
// ===================== LEVEL 1 · the smallest mine in the world =====================
const tubY=t=>t<12.75?-52+3*sin(t*2.2):t<13.75?mix(-52,250,((t-12.75)/1)**1.7):250-26*abs(sin((t-13.75)*9))*exp(-5*(t-13.75))
const POPS=[[-430,10.3,1,0],[-560,10.5,1,1],[-300,10.8,1,2],[420,10.4,-1,1],[560,10.7,-1,0],[690,10.95,-1,3],[-700,11.05,1,0],[820,11.2,-1,2]]
const popper=(i,t)=>{const [x0,t0,d,k]=POPS[i],q=t-t0;if(q<0)return;const up=E(0,.5,q),x1=-d*(150+i%4*52),w=sat((q-.75)/(abs(x0-x1)/300)),x=mix(x0,x1,w),sq=SQ>.2&&w>=1;if(q<1.6){for(let j=0;j<4;j++)blob([x0-54+j*26,4,x0-42+j*26,-16-9*rand(j+i),x0-24+j*26,-18,x0-12+j*26,4],lit('#a9653a',(j%2?.1:-.1)),K,4)}
 c.save();c.beginPath();c.rect(x-200,-400,400,402);c.clip();push(x,q<.5?mix(112,-26*sin(up*PI),up):0);zom(k,i,t*(w<1?2.5:1.2)+i*.3,q<.6?'hop':w<1?'run':sq?'ears':t%5<2.5?'look':'laugh',{d});pop();c.restore();if(w<1&&q>.7)stepDust(x,0,d,t+i);if(q<.7)for(let j=0;j<7;j++)dot(x0+(rand(j+i)-.5)*130*q*2,-10-150*q*rand(j+3)+230*q*q,7*(1-q),'#a9653a',K,2)}
const bx1=(s,t)=>s<0?mix(360,112,E(14.6,25,t)):mix(390,106,E(15.2,29.2,t))
const burrow1=(s,t)=>{if(t<14.2)return;const x1=bx1(s,t),y=300,plug=s<0?E(26.4,26.8,t):E(33.6,34.6,t);push(0,0,0,s,1);blob([760,y-150,520,y-170,x1+80,y-150,x1,y-112,x1-4,y-40,x1+10,y+2,520,y+10,760,y+8],'#3a2114',K,13,.3);pop()
 const back=s<0?t-26.45:t-31.6,sl=back>0?(s<0?250*(1-exp(-3.2*back)):330*(1-exp(-1.5*back))):0,ears=SQ>.3
 for(let i=0;i<4;i++){const x=s*(x1+52+i*74+sl),on=back>0;push(x,y);if(on)zom([0,1,3,2][(i+(s>0?1:0))%4],i+(s>0?4:0),t*1.6+i*.27,back<.9?'fall':back<2.6?'sit':'look',{d:-s,a:back<.9?s*.5*sin(back*5):0});else zom([0,1,3,2][(i+(s>0?1:0))%4],i+(s>0?4:0),t*1.3+i*.27,ears?'ears':s>0&&t>29.3&&i===0?'swing':i<2?'hack':'push',{d:-s});pop();if(on&&back>.5&&back<2.8)birds(x,y-76,.9)
  if(i===0&&!on&&!ears){const ph=(t*1.3)%1;if(ph>.47&&ph<.66){const w=(ph-.47)/.19;sparkle(s*(x1+4),y-66,w*.4,8,'#ffe08a',1);for(let j=0;j<4;j++)rubble(s*(x1+10+40*w*rand(j)),y-70-60*w+120*w*w+10*j,8,j,'mud',w*5)}}}lite(s*(x1+130),y-90,150,'#ffd070',.5)
 if(plug>0){const P=[[150,-26,44],[206,-30,50],[168,-84,42],[226,-96,46],[128,-70,34],[262,-30,44],[196,-134,38]];P.forEach(([u,v,r],i)=>{const q=sat(plug*1.6-i*.08);if(q>0)rubble(s*u,mix(y-240,y+v,q*q),r,i*5+(s>0?40:0),'mud',q*3)});if(s<0)for(const [u,v] of [[140,-60],[206,-70],[180,-20]])gems(-u,y+v,24*plug,3,['#ffffff','#d8f6ff'],-PI/2,1.4,u,3)}}
const QZ=[-106,196] // the quartz in the wall beside the bath
LV.push({num:'1',title:'THIS MINE IS MINE',L:1,dur:43,news:['za'],count:1,has:0,card:6,shaft:t=>330,dark:t=>.04+.1*E(13,15,t),
 cam:[[0,10,-105,1.2],[3,10,-125,1.75],[6,40,-122,1.95],[9.4,10,-105,1.36],[12,0,-95,1.3],[13.9,0,120,1.5],[16,0,196,1.85],[20,-60,200,1.85],[23,0,200,1.7],[25.4,-50,194,1.85],[28.6,20,200,1.75],[31.4,90,200,1.75],[35,0,186,1.7],[37.4,0,160,1.6],[39.6,0,-70,.92],[43,0,-80,.8]],lift:t=>tubY(t),sq:t=>.5*pulse(6.1,6.3,6.9,7.1)+E(12.85,13,t)*(1-E(14.3,14.8,t))+E(25,25.2,t)*(1-E(27,27.4,t)),hide:()=>true,
 lines:[[3.0,'za','This mine is mine.',1.6],[4.8,'za','It has one lift.',1.3],[7.3,'za','She squeaks. She has character.',1.8],[9.3,'za','Nobody will ever find it.',1.3],[11.1,'za','...Hello?',.9],[12.1,'za','We are closed!',.75],[15.5,'za','Occupied!',1.4],[18.2,'za','That is a private wall.',1.8],[21.3,'za','Two tunnels. One bathtub.',1.9],[23.8,'za','Squeaky. Sing.',1.2],[27.5,'za','Crystal hates her. Noted.',1.8],[29.6,'za','Other side. Of course.',1.3],[31.2,'za','BATH TIME!',1.4],[35.6,'za','Mine is still mine.',1.7],[40.0,'za','I may need a bigger bath.',2.2]],warn:[[13.0,'SQUEEEAK!',0,196]],shake:[[10.4,7],[13.75,13],[20,4],[26.5,14],[29.2,8],[34,8]],
 spots:{za:t=>[0,tubY(t)-79,60]},
 zeds:()=>[-1,1].flatMap(s=>[0,1,2,3,4,5,6].map(i=>pz([0,1,2,0,3,1,0][i],[[37.5+.15*i,s*(1000+90*i),12+6*(i%3)],[40.6+.12*i,s*(190+74*i),12+6*(i%3),i%2?'look':'push',1.3]],{sd:i*3+s,t0:37}))),
 behind(t){burrow1(-1,t);burrow1(1,t);if(t>13&&t<27.5){const k=E(25.2,26.3,t);if(t<26.45){gems(QZ[0],QZ[1]+10,46,5,['#ffffff','#d8f6ff','#b8e8fa'],0,1.9,3,3.6);if(k>0)wallCrack(QZ[0]-20,QZ[1],k,.7,3)}}},
 mid(t){const y=tubY(t),hand=E(24.8,25,t)*(1-E(27.1,27.4,t)),a=t<12.75?.05*sin(t*1.9):t<13.9?.1*sin(t*15):.03*sin(t*3)*exp(-(t-13.9))+.03*hand*sin(t*30),m=t<10.2?0:t<12?1:t<15?1:t<17?0:t<24?1:t<28?2:t<29.4?0:t<31?1:t<35?2:0;
  for(const s of [-1,1])line(s*64,y-66,0,-232,K,7),line(s*64,y-66,0,-232,'#e8d2a0',3);
  // a lamp with a glass: the first thing Squeaky ever broke
  if(t<14){line(150,0,150,-92,K,9);line(150,0,150,-92,WD,4);push(150,-104);box(-13,-16,26,32,t>6.5?'#c8c0a0':'#ffe9a0',K,4,5);box(-16,-22,32,8,SK,K,3.4,3);if(t>6.5){crk([-12,-14,-2,-2,-8,6,4,14],4);crk([-2,-2,12,-6],3)}pop();if(t<=6.5)lite(150,-104,80,'#ffe08a',.7);if(t>6.45&&t<7)for(let i=0;i<6;i++){const q=t-6.45;dot(150+90*q*(rand(i)-.5)*2,-100-60*q+400*q*q,3.4,'#fff',K,1.4)}}
  push(0,y,a);tub(0,0,{},1);crewAt('za',-6,-63+(t>13&&t<14?9:0),{m,d:t<5?1:t<9.2?1:t<11?-1:t<12.5?1:t<15?1:t<17?(sin(t*3)>0?1:-1):t<20?-1:t<23?(sin(t*4)>0?1:-1):t<28?-1:t<36?1:t<39?-1:1,act:t>4.7&&t<6?'point':t>6&&t<7.2?'wave':t>12.8&&t<14?'hang':t>16.5&&t<23?'shovel':t>24.8&&t<27.3?'push':t>31&&t<35?'push':t>35.4&&t<37.6?'tea':0});tub(0,0,{roll:t>12.75&&t<14.2?t*16:hand>0||t>6&&t<7?t*13:0},2)
  if(t>17)for(let i=0;i<min(6,(t-17)*1.2);i++)rubble(-40+i*16,-60+4*(i%2),10,i,'mud');pop();if(t>13.5)dust(13.75,0,258,6,1,90);
  // the quartz gives up, and takes the left tunnel with it
  throwAt(t,26.45,QZ[0]-10,QZ[1],16,{gem:['#ffffff','#e6f7ff','#b9def5','#86acd8','#5a74ac'],v:420,a0:-3.6,a1:.4,r:.9,life:1.1});bamAt(t,26.45,QZ[0]-14,QZ[1],70,'#e8fbff');dust(26.5,-170,300,8,1.3,130)
  // the right wall: an arm first, then the tap
  wallCrack(-96,232,E(17,24.6,t)*gone(t,26.4),1,3);wallCrack(96,226,E(18,29,t)*gone(t,33.6),-1,5);throwAt(t,29.2,100,240,8,{k:'mud',v:320,a0:2.4,a1:4.1,fl:322,r:.6});
  const w=E(31.3,31.5,t)*(1-E(34,34.4,t));if(w>0)for(let i=0;i<46;i++){const u=((t*2.6+i/46)%1),x=100+330*u,yy=y-92-40*u+190*u*u+(rand(i)-.5)*46*u;dot(x,yy,(7+10*u)*w,i%3?'#8fdcf4':'#ffffff',i%3?'#2c6590':null,2)}if(t>31.6)for(let i=0;i<5;i++){const u=(t*.8+i*.2)%1;puff(170+80*i,290-60*u,50+40*u,i,.5*(1-u)*w)}},
 front(t){for(let i=0;i<POPS.length;i++)popper(i,t);squeal(-40,tubY(t)-2,SQ,t<8?120:330,t<8?2:4)},
 sfx:[[3.2,'creak'],[5,'winch'],[6.1,'screech'],[6.5,'n_glass'],[10.3,'n_snap'],[10.6,'n_snap'],[10.9,'thud'],[12.75,'zip'],[12.9,'screech'],[13.3,'creak'],[13.75,'crash'],[15.6,'chop'],[16.6,'chop'],[17.4,'chop2'],[18.6,'chop'],[19.6,'chop'],[20.6,'chop2'],[21.6,'chop'],[22.6,'chop'],[25,'screech'],[25.7,'screech'],[26.4,'n_glass'],[26.5,'crash'],[29.2,'chop2'],[31.3,'splash'],[32.2,'splash'],[33,'steam'],[34,'crash'],[38,'n_swarm'],[40.6,'drumfist']]})
// ===================== LEVEL 2 · OIL IT! =====================
const barrel=(x,y,a=0,s=1)=>{push(x,y,a,s);blob([-30,-36,0,-40,30,-36,38,0,30,36,0,40,-30,36,-38,0],hor(-38,76,WL,WD,WDN),K,5,.35);for(const v of [-22,20])curve([-36,v,0,v+5,36,v],K,10),curve([-36,v,0,v+5,36,v],SV,5);for(const u of [-12,12])line(u,-36,u*1.2,36,'#5a331899',2.6);pop()}
// barrels: [when it goes over the edge, side, where it stops, what then]
const BAR=[[4.4,-1,210],[7.0,1,210,'us'],[11.6,-1,210],[20.4,1,400],[23.2,-1,400],[25.6,1,400],[31.3,-1,386,'up'],[31.9,1,386,'up'],[32.5,-1,386,'up'],[33.1,1,386,'up'],[33.7,-1,386,'up']]
const bar2=(t)=>{for(const [i,[t0,s,y1,w]] of BAR.entries()){const q=t-t0;if(q<-2.6)continue;if(q<0){const x=s*(70+260*-q);barrel(x,-36,x/38);continue}const g=1500,T1=Math.sqrt(2*(y1+36)/g);if(q<T1){barrel(s*mix(70,10,sat(q*4)),-36+g*q*q/2,q*7*s);continue}const r=q-T1;if(w==='up'){ // bounced: out of the shaft like a cork, and onto somebody's head
   const v0=1420,y=y1-v0*r+g*.5*r*r,out=y<-60&&r>.3?1:0,x=s*10+(r>.38?-s*(r-.38)*520:0);if(y<30||r<1.0){if(y<-20||r<.9)barrel(x,min(y,r>.9?-30:1e9),r*9)}else if(r<2.2)barrel(x,-30,r*9);continue}
  if(r<.8){bamAt(t,t0+T1,0,y1,70);for(let j=0;j<8;j++){const a=-PI*rand(j+i),v=260+240*rand(j*3);push(v*cos(a)*r,y1+v*sin(a)*r+700*r*r,r*9+j);box(-22,-6,44,12,j%2?WL:WD,K,3.6,3);pop()}}}}
const t2y=t=>t<4.85?232:t<7.5?232+14*sin((t-4.85)*20)*exp(-5*(t-4.85)):t<12?232+14*sin((t-7.5)*20)*exp(-5*(t-7.5)):t<12.8?232+14*sin((t-12)*20)*exp(-5*(t-12)):mix(232,414,E(18.6,20,t))
const t2x=t=>mix(0,-150,E(19.2,20.2,t))
const MATT=t=>E(28.6,30.2,t) // the spare mattress goes under the shaft
LV.push({num:'2',at:'mud',title:'OIL IT!',L:2,dur:45,news:['vn','us'],has:1,dig:{mud:[15.2,2.2]},shaft:t=>mix(300,424,E(14.6,16.6,t)),dark:t=>.1+.22*E(13,17,t),
 cam:[[0,0,-60,.95],[3,0,-60,1.0],[4.6,0,90,1.3],[6.6,0,0,1.1],[7.8,0,170,1.62],[10.6,-10,150,1.55],[14,0,210,1.5],[17.6,0,300,1.2],[20.6,0,300,1.24],[24,-90,310,1.34],[27.8,-60,310,1.4],[30.6,0,300,1.3],[31.6,0,260,1.15],[32.6,0,-40,.95],[35.6,0,-50,.95],[37.4,-60,300,1.34],[41,-60,320,1.5],[45,0,300,1.1]],
 crew:{za:[[-3,['x',0,1000]],[20.2,['mud',112],0,1,1,{cut:1}],[21,'crank',0,0]],us:[[-3,['x',0,1000]],[14.6,t=>[-60,min(420,mix(300,424,E(14.6,16.6,t))-3)],'hammer',2,-1,{cut:1}],[17.6,['mud',-250],'hammer',0,-1],[28.2,['mud',-120],'push',2,1,{v:200}],[30.2,['mud',-130],'cheer',3,1],[34,['mud',-230],'hammer',0,-1],[37.6,['mud',-90],'point',0,-1]],
  vn:[[-3,['x',-58,-1500],'lamp'],[9.4,['x',-58,-10],'lamp',0,1,{cut:1}],[9.5,['x',-58,196],'lamp',0,1,{direct:1,k:'climb',v:150}],[11.3,['x',-58,196],'lamp',1,1],[17.8,['mud',-200],'lamp',0,-1,{direct:1}],[26.6,['mud',-110],0,0,1],[28.2,['mud',-96],'push',2,1,{v:120}],[30.2,['mud',-96],'cheer',3,1],[34.4,['mud',-200],'lamp',0,1],[40,['mud',-200],'wave',3,1]]},
 tub:t=>[t2x(t),t2y(t),t>18.6&&t<20.3?t*12:0,t<18?.05*sin(t*2):0],tubin:[['za',-9,20.2,-16,{m:t=>t<6?1:t<14?1:0,d:t=>sin(t*2)>0?1:-1,act:t=>t>4.3&&t<5.6||t>11.5&&t<12.6?'scared':t>14.6&&t<18?'shovel':0}],['us',7.6,14.6,26,{m:t=>t<9?3:0,d:-1,act:t=>t<9?'cheer':t>11.5&&t<12.6?'scared':'hammer',air:t=>hopAt(t,7.6,60,.5)}]],
 sq:t=>E(18.7,18.9,t)*(1-E(20.1,20.5,t))*.8,
 raid:[{f:'top',s:-1,n:8,from:-14,gap:.2,W:()=>150,mix:[0,1,2,0,3,1,0,2],until:z=>32.95+.5*(z.j%3)+.12*z.j,how:'fling',vx:-430,vy:-520,kinds:['heave','hack','heave','charge']},{f:'top',s:1,n:8,from:-14,gap:.2,W:()=>150,mix:[1,0,2,3,0,1,0,2],until:z=>33.55+.5*(z.j%3)+.12*z.j,how:'fling',vx:430,vy:-520,kinds:['hack','heave','charge','heave']},
  {f:'mud',s:-1,n:6,from:19.4,gap:.35,far:700,mix:[0,1,3,0,2,1]},{f:'mud',s:1,n:6,from:20.4,gap:.35,far:700,mix:[1,0,2,0,3,0]}],
 zap:[[24.6,'mud',-1,3],[36.6,'mud',1,3],[39.2,'mud',-1,4]],
 lines:[[3.0,'za','Good morning. We are still closed.',1.5],[5.2,'za','Not in the BATH!',1.4],[7.9,'us','Free delivery!',1.3],[9.5,'vn','I followed the noise.',1.5],[11.0,'vn','Next one. NOW!',.9],[12.9,'us','Your wheel. Oil it.',1.2],[14.4,'za','Never.',1.0],[15.8,'us','Then we go sideways!',1.6],[19.0,'vn','Oil it. Please.',1.3],[21.6,'za','Two rooms! A palace!',1.7],[24.9,'us','Doors made of MATTRESS.',1.9],[27.2,'vn','I have an idea. It bounces.',1.6],[31.0,'za','Return to sender.',1.5],[37.8,'us','Now oil it.',1.3],[39.6,'za','She is singing.',1.5],[41.8,'vn','She is not.',1.5]],
 warn:[[32.9,'BOING!',1,210]],show:[[22.4,'MATTRESS DOORS','WHO PUSHES, FLIES']],shake:[[4.9,10],[7.5,12],[12.05,10],[15.4,8],[16.6,8],[20.95,8],[23.7,8],[26.1,8]],
 back(t){const y=t2y(t),x=t2x(t);if(t<19)for(const s of [-1,1])line(x+s*64,y-76,0,-232,K,7),line(x+s*64,y-76,0,-232,'#e8d2a0',3);else rope(0,-232,300);
  if(t>14.8&&t<17.4)for(const s of [-1,1]){dust(15.2,s*200,400,8,1.4,200);dust(16.2,s*330,400,8,1.4,200)}},
 mid(t){const m=MATT(t);if(t>27.4){const x=mix(-260,0,m),d=t>31?[31.3,31.9,32.5,33.1,33.7].reduce((a,q)=>{const r=t-q-.75;return r>0&&r<.5?a+22*exp(-7*r)*cos(r*30):a},0):0;push(x,414);for(const u of [-50,0,50]){const P=[];for(let i=0;i<7;i++)P.push(u+(i%2?-8:8),-4-i*(4-d*.1));pathL(P,K,6);pathL(P,SV,2.6)}box(-78,-46+d,156,22,'#a8d4dc',K,5,9);for(const u of [-44,0,44])dot(u,-35+d,3,K);pop()}
  bar2(t);for(const q of [31.3,31.9,32.5,33.1,33.7])ringAt(t,q+.75,0,372,120,10,'#c8fbff');
  if(t>7&&t<7.9)bamAt(t,7.5,20,150,90);if(t>34.6)for(const [x,q] of [[-190,33],[190,33.5],[-250,34]])bamAt(t,q,x,-70,60)},
 front(t){squeal(t2x(t)-36,t2y(t)-16,SQ,240,4)},
 lamps:t=>[[0,t2y(t)-60,260,.9,'']],
 sfx:[[3.4,'roll'],[4.85,'n_bonk'],[6.2,'roll'],[7.5,'crash'],[10.8,'roll'],[12.05,'n_bonk'],[14.9,'chop'],[15.6,'chop'],[16.2,'chop2'],[18.7,'screech'],[19.4,'screech'],[19.4,'roll'],[20.95,'crash'],[22.4,'roll'],[23.75,'crash'],[24.9,'roll'],[26.15,'crash'],[28.8,'creak'],[30.4,'roll'],[32.05,'n_boing'],[32.65,'n_boing'],[33.25,'n_boing'],[33.85,'n_boing'],[34.45,'n_boing'],[33.1,'n_bonk'],[33.8,'n_bonk'],[34.4,'n_bonk']]})
// ===================== LEVEL 3 · MIND THE GAP =====================
const w3=t=>keyed([[0,504],[24.6,504],[26.2,250],[31.3,232],[31.75,300],[32.5,560],[34,560],[36.5,504]],t,1)
const t3=t=>{const y=keyed([[0,414],[15.2,414],[17.2,844],[28.6,844],[30.6,414],[38,414],[40.4,844]],t,1),x=keyed([[0,-150],[14,-150],[15.2,0],[17.2,0],[18.4,-230],[26.4,-230],[28.4,0],[30.9,0],[31.3,-40],[32.3,-430],[33.6,-430],[37.6,0],[40.4,0],[42.4,-230]],t,1);return[x,y,x/19+(t>30.9&&t<32.4?t*9:0)]}
const brick=(x,y,a=0)=>{push(x,y,a);box(-13,-7,26,14,'#c8603a',K,3,2);line(-9,-3,7,-3,'#e8906a',2);pop()}
LV.push({num:'3',at:'rail',title:'MIND THE GAP',L:3,dur:45,news:['gb','pl'],has:2,dig:{rail:[11.2,2.2]},shaft:t=>mix(424,854,E(7.4,12,t)),dark:t=>.3,
 cam:[[0,0,300,1.0],[3,-190,310,1.5],[6.6,-120,310,1.4],[9,0,560,1.1],[12.6,0,720,1.16],[14.4,-280,760,1.66],[17.4,-60,740,1.3],[20.2,260,750,1.5],[23.4,160,740,1.3],[25.4,-200,310,1.4],[28,-60,600,1.0],[30.8,-80,380,1.2],[32.4,-340,320,1.5],[35.6,-330,320,1.5],[38.2,-100,500,1.0],[41,-160,720,1.34],[45,0,600,.8]],
 crew:{za:[[-3,['mud',-60],0,0,-1],[6.6,['mud',-40],'shovel',0,1],[15.2,['x',0,0],0,0,1,{cut:1}],[17.3,['rail',-120],0,0,-1,{cut:1}],[19,['rail',-140],'cheer',3,1],[24.8,['rail',-120],0,1,1],[30.9,['x',0,0],0,0,1,{cut:1}],[34,['mud',-300],0,0,-1,{cut:1}],[38,['mud',-120],'cheer',3,1]],
  vn:[[-3,['mud',-330],'lamp',0,-1],[24.9,['mud',-190],0,1,-1],[25.8,['mud',-176],'push',1,-1],[31.3,['mud',-60],0,1,-1,{v:400}],[33.4,['mud',-300],'cheer',3,-1],[36,['mud',-330],'lamp',0,-1]],
  us:[[-3,['mud',-400],'push',2,-1],[6.4,['mud',-20],'hammer',0,1,{v:300}],[12,['rail',60],0,0,1],[14,['rail',120],0,0,1],[18,'loop',0,0],[24.9,'loop',0,1],[38,'loop',0,0]],
  gb:[[-3,['rail',-310],'tea',0,1],[18.6,['rail',230],'tea',0,1,{v:300}],[21,['rail',330],0,0,1],[21.9,['rail',330],'wave',0,1],[23.4,['rail',330],'tea',0,1]],
  pl:[[-3,['rail',-460],'hammer',0,-1],[16.2,['rail',-380],0,0,1],[18,['rail',-330],'hammer',0,1],[25.6,['rail',-300],'crate',2,1],[28.6,['x',0,0],0,0,1,{cut:1}],[33.5,['mud',-370],'hammer',2,-1,{cut:1}],[38,['mud',-370],'cheer',3,1],[40,['mud',-390],'hammer',0,-1]]},
 nogate:(k,s,t)=>k==='mud'&&s<0&&t>24.5&&t<36.4,
 tub:t3,tubin:[['za',15.2,17.3,-14,{m:3,d:1,act:'cheer'}],['za',30.9,33.6,10,{m:2,d:-1,act:'push'}],['pl',28.6,33.5,-36,{m:2,d:-1,act:'hang'}]],sq:t=>E(15.3,15.5,t)*(1-E(17,17.4,t))*.5+E(30.9,31,t)*(1-E(32.6,33,t)),
 raid:[{f:'mud',s:-1,n:9,from:-14,gap:.2,W:w3,mix:[0,1,2,0,3,1,0,2,1]},{f:'mud',s:1,n:6,from:-14,gap:.2},{f:'rail',s:1,n:7,from:16.4,gap:.3,far:800,mix:[0,1,3,0,2,1,0]},{f:'rail',s:-1,n:6,from:19,gap:.3,far:800}],
 zap:[[4.4,'mud',-1,3],[22.3,'rail',1,4],[23.6,'rail',1,2],[29.4,'rail',-1,3],[41.4,'mud',-1,4],[42.6,'rail',1,4]],
 lines:[[3.0,'us','The mattress is tired.',1.5],[5.1,'vn','So am I.',1.0],[6.6,'za','Then we go DOWN.',1.5],[9.4,'us','Deeper! DEEPER!',1.4],[13.9,'gb','You are late.',1.2],[15.4,'gb','So is the 8:15 train.',1.7],[17.6,'pl','I fixed the arches. Nobody asked.',2.0],[20.0,'gb','That is Chompy. He likes rocks.',1.9],[22.6,'gb','And biscuits.',1.2],[24.9,'vn','They are in the BEDROOM!',1.6],[27.0,'pl','Bricks. In the bath. Go.',1.5],[29.4,'za','She was born for this!',1.3],[33.9,'pl','Nobody leans on my wall.',1.8],[38.2,'pl','Now oil that wheel.',1.5],[40.0,'za','No.',.9],[42.3,'gb','My train came. It is a bath.',2.2]],
 warn:[[24.5,'THE WALL IS GONE!'],[31.1,'SQUEEEAK!',0,930]],show:[[20.6,'CHOMPY','ROCK IN, TROUBLE OUT']],shake:[[5.6,6],[8,8],[9.4,8],[10.8,10],[11.4,10],[24.5,18],[31.7,14],[32.3,18]],
 back(t){const [x,y]=t3(t);if(abs(x)<30&&y>300)for(const s of [-1,1])line(x+s*60,y-88,0,-232,K,7),line(x+s*60,y-88,0,-232,'#e8d2a0',3);else rope(0,-232,t<14?300:y-140);
  if(has('rail')){board2(-318,666,190,48,'NEXT TRAIN: 1974',20);box(-356,826,92,12,WL,K,4,3);for(const u of [-340,-280])line(u,838,u,850,K,7)}
  for(const q of [8,9.4,10.8])dust(q,0,mix(424,854,E(7.4,12,q)),8,1.3,110);if(t>11)for(const s of [-1,1])dust(11.4,s*240,846,9,1.5,230)},
 mid(t){ // the barricade nobody believes in
  if(t>25.2&&t<31.8){const x=-w3(t)+30;push(x-6,420,.06*sin(t*8));blob([-14,0,-18,-60,-10,-122,18,-124,26,-60,20,2],'#f0e0d0',K,5,.3);for(const v of [-30,-62,-94])pathL([-14,v,22,v],'#e0606a',4);pop()}
  // a wall, one brick after another
  if(t>32.2){const n=floor(44*E(33,36.4,t));for(let i=0;i<n;i++){const r=floor(i/4);brick(-500+(i%4)*27+(r%2?13:0),412-r*14.5)}if(t<33.2)for(let i=0;i<14;i++){const q=sat((t-32.25-i*.03)/.5);if(q>0&&q<1)brick(-430-70*q-10*(i%3),350-90*sin(q*PI)+50*q,q*8+i)}}
  if(t>24.5)throwAt(t,24.5,-470,360,12,{k:'mud',v:560,a0:-1.6,a1:.5,fl:418});bamAt(t,31.72,-300,360,100);ringAt(t,31.72,-300,360,260,14);bamAt(t,32.3,-500,360,90);
  flyTo(t,21.5,.7,330,800,530,790,60,()=>rubble(0,0,14,3,'rail'));flyTo(t,23,.55,330,800,530,790,50,()=>{dot(0,0,10,'#e8b870',K,3);dot(-2,-2,2,K)})},
 tubload(t){if(t>26.4&&t<32.3)for(let i=0;i<min(14,(t-26.4)*8);i++)brick(-44+(i%5)*22,-62-floor(i/5)*13)},
 front(t){const [x,y]=t3(t);squeal(x-36,y-16,SQ,300,4)},
 sfx:[[5.6,'n_snap'],[7.6,'chop'],[8.4,'chop2'],[9.2,'chop'],[10,'chop2'],[10.8,'crash'],[13.7,'bell'],[15.3,'screech'],[16.2,'screech'],[19,'chop2'],[22,'chop2'],[24.5,'mega'],[26.6,'hammer'],[27.1,'hammer'],[28.7,'winch'],[29.6,'winch'],[30.95,'screech'],[31.5,'screech'],[31.72,'crash'],[32.3,'boom'],[33.4,'hammer'],[34,'hammer'],[34.6,'hammer'],[35.2,'hammer'],[35.8,'hammer'],[36.4,'n_good'],[40.2,'screech']]})
// what a very large miner leaves behind: the roof of the right hall is higher since that night
const hole4=b=>{push();alpha(b);blob([150,846,140,700,176,560,270,492,400,486,540,520,690,640,720,846],'#1b2434',K,11,.4);blob([190,846,184,712,214,590,290,524,400,516,530,552,650,660,676,846],vert(500,350,'#24314a','#121a2c'),null,0,.4);pop();poly([100,846,760,846,760,862,100,862],ROCK.rail[1],K,5);if(L>4){for(const [x,h,a] of [[230,300,.03],[420,352,-.04],[590,250,.05]]){push(x,846,a);post(0,0,h,18);pop()}push(330,500,.04);beam(-130,150,0,18);pop();hangLamp(330,512,40,'#a8f0ff')}}
// the one pillar of the fossil hall that really is a pillar
const PX=448
const realPillar=(t=-9)=>{push(PX,1345,(t>2.05?.02*exp(-6*(t-2.05))*sin(t*60):0)+(t>2.3?.03*exp(-6*(t-2.3))*sin(t*60):0));cel([-30,-60,-34,0,34,0,30,-60],MK.d,{r:5,sh:12});cel([-25,-170,-29,-58,28,-58,25,-170],MK.c,{r:5,sh:12});cel([-25,-262,-27,-166,27,-166,26,-262],MK.b,{r:5,sh:12});cel([-44,-318,-50,-286,-30,-258,30,-258,50,-286,44,-318],MK.c,{r:5,sh:12});if(t>2.05)crackLine([-25,-150,-6,-138,-12,-120,10,-108],7,E(2.05,2.1,t));if(t>2.3)crackLine([-25,-156,2,-170,-6,-190,20,-204],8,E(2.3,2.35,t));pop()}
// ===================== LEVEL 4 · THE NIGHT SHIFT: the miner who never clocked out =====================
const O4=10.6 // the first seconds of the boss were staged on their own clock
const X4=u=>kv([[.55,560],[.95,372,1],[1.15,360,2],[2.05,360],[2.5,232],[2.75,214],[3.5,214],[3.9,262,0],[4.02,312,1],[4.3,300,2],[6.2,300],[7.0,236],[7.8,172],[8.6,140],[11,150],[20,150],[20.9,70],[21.8,-20],[22.6,-86],[30.4,-86],[31.4,-60],[36.4,560],[38.6,1000]],u)
const S4=.68
const A4=u=>{const s=S4,X=X4(u),w=(x,y)=>[(x-X)/s,(y-850)/s],near=kv([[.5,[60,-330]],[.95,[30,-470]],[1.1,[34,-474]],[1.18,[-96,-400],1],[1.24,[-118,-44]],[1.9,[-118,-44]],[2.3,[-20,-120]],[2.75,[-60,-46]],[3.45,[-60,-46]],[3.85,[60,-90]],[4.5,[20,-50]],[7.6,[-10,-60]],[8.6,[40,-420]],[9.1,[46,-440]],[9.2,[-96,-380],1],[9.28,[-124,-44]],[10.4,[-124,-44]],[11.4,[-30,-60]],[15,[-30,-52]],[15.6,[10,-150]],[16.2,[-30,-52]],[22,[0,-60]],[23.4,[20,-400]],[24.8,[30,-470]],[25.0,[-120,-392],1],[26.3,[-118,-388]],[28.4,[-60,-180]],[30,[-36,-50]],[38,[-30,-50]]],u),
 far=kv([[.9,[-210,-300]],[1.3,[-250,-150]],[2.5,[-230,-210]],[2.72,[-236,-330]],[2.95,w(54,628),1]],u);let f=far;if(u>2.95&&u<4.02){const [a,b,g]=cg4u(u);f=w(a+54*cos(g)+72*sin(g),b+54*sin(g)-72*cos(g))}else if(u>=4.02)f=kv([[4.02,w(96,640)],[4.14,w(150,600),2],[4.6,[-250,-250]],[5.5,[-262,-215]],[9.2,[-250,-170]],[13,[-240,-200]],[13.6,[-170,-330]],[14.4,[-250,-190]],[26.8,[-250,-200]],[27.6,[-196,-400]],[28.6,[-200,-404]],[29.6,[-250,-230]],[30.2,[-262,-210]],[30.9,[-210,-300]]],u);return[near,f]}
const cg4u=u=>u<4.02?kv([[0,[0,690,0]],[2.95,[0,692,0]],[3.06,[-7,692,-.07],1],[3.3,[5,693,.05]],[3.5,[0,694,0]],[3.8,[24,700,.12]],[4.02,[46,706,.24],1]],u):u<4.36?[mix(46,-6,(u-4.02)/.34),mix(706,844,((u-4.02)/.34)**2),mix(.24,-.3,(u-4.02)/.34)]:[-8,844-18*abs(sin((u-4.36)*11))*exp(-5*(u-4.36)),-.14-.16*exp(-5*(u-4.36))]
const cg4=t=>{const u=t-O4;if(u>-.1)return[...cg4u(u),u>4.02?1:0];return[0,keyed([[0,360],[3.2,360],[6,844],[6.9,844],[8.0,300],[8.5,300],[10.4,690]],t,1),.02*sin(t*2)]}
const CLK=[-330,664],clockA=t=>mix(-PI/6-.02,0,E(33.6,35.4,t))+.01*sin(t*9)*E(33,33.4,t)*(1-E(35.5,35.7,t)) // five minutes to five, for fifty years
function clock4(t){const [x,y]=CLK,r=t-35.5,sh=r>0&&r<3?3*sin(t*70)*exp(-1.4*(r%.9)*3):0;push(x+sh,y);line(0,-70,0,-40,K,7);dot(0,0,50,WDN,K,6);dot(0,0,40,'#fff6dc',K,4);for(let i=0;i<12;i++){const a=i*PI/6;line(31*sin(a),-31*cos(a),36*sin(a),-36*cos(a),K,i%3?2.4:5)}line(0,0,20*sin(PI*5/6),-20*cos(PI*5/6),K,8);const a=clockA(t);line(0,0,31*sin(a),-31*cos(a),K,6);dot(0,0,5,'#e8404a',K,2.4);for(const s of [-1,1]){push(s*26,-50,s*.4);blob([-15,8,-13,-8,0,-15,13,-8,15,8],GL,K,4,.5);pop()}line(0,-62,r>0?10*sin(t*50):0,-52,K,6);pop();if(r>0&&r<2.8)for(let i=0;i<3;i++)ringAt(t,35.5+.9*i,x,y,260,12,'#ffe9a0')}
LV.push({num:'4',at:'rail',spots:{big:t=>t>35.9&&t<38?[X4(t-O4)-70,850-330,10]:null},title:'THE NIGHT SHIFT',L:4,dur:53,news:['de','ph'],has:2,dark:t=>.36-.1*E(11.5,11.8,t)+.06*pulse(36,38,46,48),
 boss:{name:'THE NIGHT SHIFT',hp:[[11.85,1],[35.5,1],[37.2,0]]},
 cam:[[0,0,660,1.05],[3,-200,750,1.55],[4.4,-90,690,1.35],[6.4,-120,740,1.6],[8.6,0,640,1.3],[10.6,150,735,1.5],[11.3,190,730,1.56],[11.85,170,720,1.62],[12.8,120,715,1.7],[13.6,90,705,1.78],[14.5,110,705,1.78],[15,60,720,1.66],[16.6,60,720,1.5],[18.6,-20,715,1.46],[20,-60,720,1.56],[22,-90,720,1.5],[24.2,0,720,1.68],[25.6,-40,720,1.62],[27,-270,700,1.95],[29,-210,710,1.66],[30.4,-190,712,1.6],[31.4,-240,705,1.5],[32.6,-300,690,2.1],[33.5,-334,674,2.7],[35.6,-334,674,2.75],[36.2,-210,690,1.7],[37.8,-190,700,1.62],[39.6,-140,710,1.55],[42,0,710,1.3],[45,200,720,1.1],[47.6,-120,735,1.5],[53,-140,735,1.66]],
 cage:cg4,ride:[['de',-9,6.5,-16,{m:0,d:-1,act:t=>t>4.6?'point':'wrench'}],['ph',8.2,17,14,{m:t=>t<10.6?0:t<14.5?1:1,d:t=>t<11?-1:1,act:t=>t<10.6?'tray':t>13.5&&t<15.2?'hang':0,air:t=>hopAt(t,O4+1.24,20)+hopAt(t,O4+4.36,26)}]],
 crew:{za:[[-3,'crank'],[16.8,'crank',0,1]],us:[[-3,'loop'],[11.4,'loop',0,1],[17.4,['rail',-210],0,1,1],[29.8,['rail',-286],0,0,-1,{v:300}],[31,['rail',-292],'push',2,-1],[35.6,['rail',-292],'scared',1,1],[38,['rail',-230],'wave',0,1],[47.6,['rail',-60],'hammer',0,1]],vn:[[-3,['mud',-200],'lamp',0,1],[16,['mud',-160],'lamp',1,1],[21.6,['rail',-250],'lamp',0,1],[29,['rail',-226],'lamp',1,1],[36,['rail',-226],'lamp',0,1],[47,['rail',-226],'lamp',0,1]],
  gb:[[-3,['rail',-346],'tea',0,1],[11.6,t=>[-346,850-hopAt(t,O4+1.24,34)],'tea',1,1],[17,['rail',-430],'tea',1,1],[26.4,['rail',-414],'point',0,1],[30.4,['rail',-392],'brace',1,1],[38,['rail',-400],'tea',0,1]],
  pl:[[-3,['rail',-190],'hammer',0,1],[11.3,t=>[-190-14*E(.9,1.1,t-O4),850-hopAt(t,O4+1.24,56)],0,1,1],[17.6,['rail',-262],0,1,1],[21.4,['rail',-240],0,2,1],[23,['rail',-250],'cheer',1,1],[29.6,['rail',-330],'hammer',0,-1,{v:300}],[32,['x',-330,758],0,2,1,{jump:60,dt:.5,direct:1}],[33.2,['x',-330,758],'push',2,-1,{cut:1}],[35.6,['x',-330,758],'scared',1,1,{cut:1}],[39.6,['rail',-290],0,0,1,{jump:20,dt:.5,direct:1}],[41,['rail',-280],'wave',3,1]],
  de:[[-3,['x',0,9999]],[6.5,['rail',-80],0,0,-1,{cut:1}],[7.4,['rail',-262],'wrench',0,1],[11.35,t=>[-262,850-hopAt(t,O4+1.24,46)],'wrench',1,1],[17.6,['rail',-330],0,1,1],[23.6,['rail',-300],'point',0,1],[30.6,['rail',-372],'push',2,1],[35.6,['rail',-372],0,1,1],[38.4,['rail',-340],0,0,1],[46,['rail',-310],'wrench',0,-1]],
  ph:[[-3,['x',0,9999]],[17,['x',-8,846],0,1,-1,{cut:1}],[17.3,['rail',-160],'tray',1,1,{direct:1}],[20.4,['rail',-196],'tray',1,1],[29,['rail',-180],'tray',0,1],[32.4,['rail',-250],'tray',1,1],[39.4,['rail',-190],'tray',0,1],[40.8,['rail',-190],'wave',3,1]]},
 knock:[[19.95,'us',-1,{D:150,h:80,dur:2.2}],[19.97,'vn',-1,{D:1,h:30,dur:.01}]],
 nogate:(k,s,t)=>k==='rail'&&s>0&&t>11.2,
 raid:[{f:'rail',s:-1,n:6,from:-14,gap:.2,until:40.5,how:'go',out:-1,spr:1},{f:'mud',s:1,n:5,from:-14,gap:.2,until:40,how:'go',out:1,spr:1},{f:'mud',s:-1,n:5,from:-14,gap:.2,mix:[1,0,3,2],until:40,how:'go',out:-1,spr:1},{f:'rail',s:1,n:7,from:16,gap:.3,far:700,W:t=>max(330,X4(t-O4)+150),until:41.6,how:'go',out:1,spr:1.2,kinds:['heave','charge']}],
 zap:[[5.2,'rail',-1,3],[7.6,'mud',1,3],[18.4,'mud',-1,3],[22.4,'rail',-1,3]],
 lines:[[3.0,'gb','Nine o’clock. All quiet.',1.5],[4.7,'de','These lamps are not in a line.',1.7],[6.8,'us','He has been here one minute.',1.5],[8.6,'ph','Lunch is here!',1.3],[O4+1.45,'pl','He never clocked out.',1.35],[O4+3.05,'ph','Please be the repair man.',1.0],[O4+4.42,'de','That was not lunch.',1.1],[17.6,'ph','It WAS lunch!',1.2],[21.6,'us','Hitting him does NOTHING!',1.55,46],[23.3,'de','Look! He started work in 1974.',1.8,46],[25.25,'ph','Why does he never go home?',1.7,46],[27.1,'gb','That clock is STUCK at 4:55!',1.8,46],[29.0,'vn','Make it 5:00, and he can go HOME!',2.0,46],[31.15,'pl','Push the hand! PUSH!',1.5,46],[36.1,'big','Five o’clock? HOME!',1.7],[38.0,'vn','You can go home now.',1.3],[39.4,'ph','Take this. For the bus.',1.6],[43.0,'pl','Good night, boss.',1.6],[47.6,'us','We need a new rope.',1.5],[49.6,'gb','Five o’clock. All quiet.',1.9]],rise:{ph:t=>t<16?-172:0},warn:[[35.5,'5:00! SHIFT OVER!',1,930]],shake:[[10.9,4],[O4+.95,20],[O4+1.24,26],[O4+2.5,8],[O4+4.02,14],[O4+4.36,20],[17.4,6],[18.3,6],[19.88,26],[31.5,6],[32.4,6],[42.4,5],[43.4,5]],
 back(t){clock4(t);const u=t-O4;if(u>=4.02){const [cx,cy,g]=cg4u(u),tx=cx+196*sin(g),ty=cy-196*cos(g),q=u-4.02,P=[0,-232,20*sin(q*9)*exp(-q),120,-30*sin(q*7)*exp(-q),300,14*sin(q*8)*exp(-q*.3),470-60*(1-exp(-6*q))],V=[tx,ty,tx+14*sin(q*12)*exp(-q*.4),ty-26,tx+34*sin(q*9+1)*exp(-q*.4),ty-52*exp(-q)];for(const Z of [P,V]){curve(Z,K,8);curve(Z,'#e8d2a0',4)}}
  if(t>26.6&&t<41){const on=t>35.35,q=t-35.35;push(CLK[0]-98,CLK[1]+4,on?0:.02*sin(t*9),1+(on?.5*exp(-6*q):0));box(-44,-22,88,44,on?'#2f9a6a':'#e8404a',K,5,8);label(on?'5:00':'4:55',0,1,34,'#fff',K,6,'center',F1);pop();line(CLK[0]-54,CLK[1]+4,CLK[0]-48,CLK[1]+4,K,8)}
  if(t>29.8){const n=min(2,floor((t-29.8)*2));for(let i=0;i<=n;i++)crate0(-330,850-46*i,46)}},
 mid(t){const u=t-O4,X=X4(u),s=S4,k=E(.2,.8,u),b=E(.8,1.0,u);if(u<-.5)return;
  if(b>0&&u<37)0;if(b>0){const q=b;hole4(q)}
  if(u<1&&k>0)for(const P of [[430,640,404,612,420,584,392,556],[430,640,470,612,462,580,498,552],[430,640,396,664,376,650,350,672],[430,640,468,668,500,660,524,690]])crackLine(P.map((v,j)=>mix(P[j%2],v,k)),9,k)
  // the zombies and the small ones stand in front of the hole again
  if(b>0){drawHorde(0);drawHorde(1);for(const n of ['us','vn','gb','pl','de','ph'])if(!inRide(LV_(4),n,t)){const w=where(n);if(w.x>90&&w.y>700)crewBall(n,w)}}
  if(u>.62&&u<39){push();if(u<.95){c.beginPath();c.rect(150,440,560,420);c.clip()}
   const st=(u>1.24&&u<1.5?.1*exp(-9*(u-1.24)):0)+(u>9.28&&u<9.6?.1*exp(-9*(u-9.28)):0)+(u>.95&&u<1.12||u>8.6&&u<9.15?-.05:0),pull=E(3.5,3.85,u)*(1-E(3.9,4.02,u)),walk=(u>.6&&u<.95)||(u>2.05&&u<2.75)||(u>6.3&&u<8.5)||(u>20&&u<22.6)||u>31.4?1:u>3.85&&u<4.2?.8:0,sad=E(25.2,26.6,u),home=u>31;
   const tn=.14+.86*sat(abs(u-31)/.15);push(X*(1-tn),0,0,tn,1);nightShift(X,850,{s,d:home?-1:1,A:A4(u),sq:st,ph:u<1.2?u*3:u<3?(u-2.05)*2.9:u<4.4?-(u-3.85)*2.4:u<10?(u-6.3)*2:u<23?(u-20)*2.1:(u-31.4)*2.3,walk,
    rot:-.07*pull+kv([[.9,.1],[1.24,-.12,1],[1.6,0,2],[3.5,0],[3.85,-.1],[4.02,.17,1],[4.5,.02,2],[8.6,.02],[9.1,.1],[9.28,-.13,1],[9.8,0,2],[23,0],[24.8,.08],[25,-.05,1],[26,0]],u),lean:kv([[.9,.12],[1.24,-.1,1],[1.7,0],[8.6,0],[9.1,.12],[9.28,-.1,1],[10,0],[24.8,.1],[25,-.04,1],[28,.05]],u),
    head:kv([[1.1,.1],[1.24,-.16,1],[1.6,.04,2],[2.3,.1],[2.9,.28],[3.85,.1],[4.02,.34,1],[4.5,.05],[4.8,-.06],[5.05,.08],[5.3,-.04],[6,.02],[9.1,.14],[9.28,-.16,1],[10,0],[11.3,.1],[11.6,-.05],[12,.1],[12.4,-.05],[13.4,.16],[14.4,.05],[24,.06],[25.3,.1],[26.2,.34],[28,.36],[28.8,-.1],[29.6,-.12],[30.4,.05]],u),
    jaw:kv([[.8,.2],[1.0,.9],[1.24,.1,1],[1.5,.2],[3.5,.15],[3.85,.05],[4.05,1,1],[4.4,.3],[4.7,.8],[4.9,.3],[5.1,.85],[5.3,.3],[5.5,.7],[6,.2],[8.8,.7],[9.28,.1,1],[11.3,.8],[11.5,.3],[11.7,.8],[11.9,.3],[12.1,.8],[12.6,.2],[24.6,.8],[25,.3,1],[26.4,.5],[28,.12]],u),
    brow:mix(u>4.5&&u<6?.45:1,-1.05,sad),lid:kv([[.9,.05],[1.6,.25],[3.5,.3],[3.85,.42],[4.02,.1,1],[4.6,.38],[9,.1],[10,.3],[24.8,.1],[25.2,.0,1],[26.4,.02],[28,.24],[30,.34]],u),look:[kv([[1.3,-.6],[2.0,-.7],[2.7,-.5],[4.1,-.5],[4.4,-.7],[26,-.7],[28.6,-.5]],u),kv([[1.3,.5],[2.0,.2],[2.5,-.7],[4.0,-.6],[4.4,.5],[24,.3],[25.4,-.5],[28.4,-.6],[29,.5]],u)],grip:kv([[2.6,0],[2.95,.2],[3.05,1,1],[4.2,.3],[29.9,.1],[30.1,1]],u),lamp:(u>1.24&&u<1.5)||(u>25.1&&u<25.5)?(sin(u*90)>0?1:.1):1});pop();
   // the card on his belt, and later the lunch
   if(u>11&&u<31){const g=.14*sin(t*2);push(X+4*s,850-170*s,g);line(0,0,0,26,K,4);box(-24,24,48,34,'#fff3d8',K,4,4);label('1974',0,42,20,'#c8302e',null,0,'center',F1);pop()}
   if(u>30.1){const h=A4(u)[1],d=home?-1:1;push(X+d*h[0]*s,850+h[1]*s,.1*sin(t*5));box(-20,4,40,28,'#d8413c',K,4,6);box(-7,-4,14,8,SK,K,3,3);pop()}pop()}
  if(u>1&&u<39){const d=u>31?-1:1,hx=X-d*(98+116)*s,hy=850-(244+134)*s,a=PI-.1+kv([[1,.0],[1.5,-.34],[2.2,-.1],[2.9,.42],[4.1,.3],[4.5,-.5],[5.5,-.4],[9,-.4],[12,-.3],[13.4,.1],[24,-.3],[26.4,.24],[28.4,.2],[29,-.5],[30.6,-.2]],u);push(hx,hy,d>0?a:PI-a);adding(()=>{c.globalAlpha=.34;poly([0,-9,520,-120,520,120,0,9],hor(0,520,'#fff3b0','#ffe98a66','#ffe98a00'))});pop()}
  {const q=u-.9;if(q>0&&q<1.5)for(const [vx,vy,P,co] of [[520,-620,[-40,-34,30,-40,44,10,20,40,-36,30],'#e8404a'],[300,-820,[-26,-20,26,-26,20,26,-22,22],'#e8404a'],[640,-420,[-22,-30,30,-10,8,30,-24,20],SV],[120,-700,[-15,-15,15,-15,15,15,-15,15],GD]]){const w=800+vy*q+1400*q*q;if(w<900){push(560+vx*q,min(836,w),q*7);cel(P,[lit(co,.3),co,lit(co,-.35)],{r:5,sh:9});pop()}}}
  const H1=360-118*s-10;throwAt(u,.9,430,640,16,{k:'rail',v:760,a0:-3.3,a1:.2,fl:846,life:1.7});dust(O4+.9,400,760,9,1.7,200);
  bamAt(u,1.24,H1,820,92);ringAt(u,1.24,H1,836,330,16);throwAt(u,1.24,H1,840,9,{k:'rail',v:520,fl:846,r:.7});dust(O4+1.24,H1,846,7,1.1,210);wallCrack(282,852,E(1.24,1.34,u)*.9,1,6);
  bamAt(u,4.02,92,514,64,'#fff2c0');bamAt(u,4.36,-10,846,80);dust(O4+4.36,0,850,7,1,150);
  const H2=142-124*s;bamAt(u,9.28,H2,822,100);ringAt(u,9.28,H2,838,360,16);throwAt(u,9.28,H2,840,12,{k:'rail',v:640,fl:846,r:.8});dust(O4+9.28,H2,846,8,1.2,230);wallCrack(H2-12,856,E(9.28,9.4,u)*.8,1,9);
  for(const q of [2.3,2.62,7,7.8,8.5,20.9,21.8,22.5,32.3,33.2,34.1])dust(O4+q,X4(q)+20,850,3,.7,60);
  for(const [q,n] of [[21.55,0],[22.05,1],[22.55,2]]){flyTo(t,q,.42,-236,806,X+10,700,70,()=>brick(0,0),18);bamAt(t,q+.42,X+6,700,44);const r=t-q-.42;if(r>0&&r<.6){push(X-10-190*r,700-120*r+900*r*r,r*12);brick(0,0);pop()}}
  flyTo(t,40.3,.4,-176,806,X4(29.7)-262*s*.7,700,60,()=>box(-20,-14,40,28,'#d8413c',K,4,6),4)
  if(t>33&&t<35.5)for(let i=0;i<3;i++)line(-392-10*i,640+18*i,-410-14*i,636+20*i,'#fff',4)},
 lamps:t=>{const u=t-O4,X=X4(u);return[[X,640,u<0?0:E(.6,1,u)*330,.95,''],[X-230,760,u<0?0:E(1,1.3,u)*260,.8,''],[0,640,200,.9,''],[-330,680,230,.9,'']]},
 sfx:[[3.4,'tick'],[3.9,'tock'],[4.4,'tick'],[4.9,'tock'],[6,'bell'],[8.2,'winch'],[9.4,'winch'],[10.5,'n_stomp'],[10.9,'drumfist'],[11.1,'grind'],[11.5,'mega'],[11.82,'boom'],[11.9,'roar'],[12.9,'n_stomp'],[13.2,'n_stomp'],[13.55,'creak'],[14,'winch'],[14.3,'creak'],[14.6,'n_snap'],[14.62,'zip'],[14.96,'crash'],[15.3,'roar2'],[17.6,'n_stomp'],[18.4,'n_stomp'],[19.1,'n_stomp'],[19.5,'charge'],[19.88,'boom'],[21.97,'n_bonk'],[22.47,'n_bonk'],[22.97,'n_bonk'],[22.2,'roar2'],[26.8,'tick'],[27.3,'tock'],[27.8,'tick'],[31.5,'n_stomp'],[32.4,'n_stomp'],[33.1,'n_stomp'],[33.8,'creak'],[34.6,'creak'],[34.4,'charge'],[35.5,'bell'],[36.4,'bell'],[37.3,'bell'],[42.9,'n_stomp'],[43.8,'n_stomp'],[44.7,'n_stomp'],[47.9,'hammer'],[48.5,'hammer']]})
// ===================== LEVEL 5 · SOMEBODY LIVED HERE =====================
const sk5=(s,t)=>s<0?keyed([[0,150],[23.2,150],[26.4,640]],t,1):keyed([[0,-60],[27.6,-60],[30.9,640]],t,1)
const RK=[[-430,0],[-340,1],[-250,2],[340,3],[540,1]]
LV.push({num:'5',at:'bone',title:'SOMEBODY LIVED HERE',L:5,dur:45.5,news:['in','eg'],has:3,dig:{bone:[9.4,2.2]},shaft:t=>mix(854,1349,E(5.4,10,t)),dark:t=>.34,peek:t=>t>39.2&&t<41.2?mix(1.05,.35,pulse(39.3,39.7,40.9,41.1)):undefined,
 cam:[[0,0,720,1.0],[3,-60,740,1.5],[6,0,960,1.1],[10.4,0,1190,1.0],[12,120,1230,1.45],[15,60,1250,1.5],[17,-330,1270,1.7],[19,-250,1260,1.5],[21.4,-100,1250,1.3],[23.6,-250,1250,1.4],[26.6,-480,1260,1.5],[28.4,100,1250,1.3],[31,480,1260,1.5],[33.4,0,1240,1.0],[36,210,1230,1.5],[39.3,250,1210,1.9],[41.4,120,1240,1.5],[45.5,0,1100,.84]],
 crew:{us:[[-3,['rail',-60],'hammer',0,1],[9.5,['bone',-30],0,0,1,{v:430}],[11.6,['bone',-90],0,0,1],[19.4,['bone',-40],0,1,-1],[23.4,['bone',-60],'push',2,-1],[24,t=>[-sk5(-1,t)+92,1345],'push',2,-1,{dt:.3}],[27,['bone',-500],'cheer',3,1],[29,['bone',-420],'hammer',0,-1]],
  za:[[-3,'crank']],pl:[[-3,['rail',-300],'hammer',0,-1],[12,['rail',-300],'hammer',0,-1]],de:[[-3,['rail',420],'wrench',0,1],[13,['bone',-120],0,0,1,{v:420}],[19.6,['bone',-10],0,1,-1],[27.4,['bone',20],0,2,1],[28.2,t=>[sk5(1,t)-96,1345],'push',2,1,{dt:.4}],[31.4,['bone',520],'wrench',0,1]],
  vn:[[-3,['rail',80],'lamp',0,-1],[13.6,['bone',-30],'lamp',0,1,{v:420}],[18.6,['bone',20],'lamp',1,-1],[22,['bone',-20],'lamp',1,-1],[24.2,['bone',-20],'lamp',0,-1],[36,['bone',120],'lamp',0,1]],
  in:[[-3,['bone',60],'scope',0,1],[13.4,['bone',60],'scope',0,-1],[16.4,['bone',-150],'scope',0,-1],[18.3,['bone',-110],0,1,-1],[19.2,['bone',60],0,1,-1,{v:420}],[22.4,['bone',70],'point',0,-1],[27.6,t=>[sk5(1,t)-142,1345],'push',2,1,{dt:.5}],[31.6,['bone',440],'cheer',3,-1],[35,['bone',110],0,0,1],[38,['bone',90],'scope',0,1]],
  eg:[[-3,['x',182,1249],'brush',0,1],[12.4,['x',182,1249],'wave',0,-1],[14,['x',182,1249],'brush',0,1],[17.4,['x',182,1249],0,1,-1],[21.6,['x',182,1249],'scared',1,-1],[24.8,['x',182,1249],0,0,-1],[33,['x',182,1249],'brush',0,1]]},
 nogate:(k,s,t)=>k==='bone'&&(s<0?t<26.5:t<31),
 zeds:()=>RK.map(([x,i])=>pz(3,[[17.9+.15*i,x,1353,'look'],[18.9+.1*i,x,1353,'look',1.4],[20.2+.1*i,x<0?-130-34*i:470,1353,'swing',1.2],[23.6,x<0?-250-64*i:480+50*(i-1),1353,'push',1.2],[x<0?24:29,x<0?-300-90*i:470+60*(i>2?i-3:0)*0+50*(i-1)*.5,1353,'push',2]],{tk:x<0?[24.1,24.5,24.85][i]:29.4+.1*i,how:'fling',vx:x<0?-520:520,vy:-240,sd:i*5,t0:17.9+.15*i})),
 raid:[{f:'rail',s:1,n:6,from:-14,gap:.2},{f:'rail',s:-1,n:6,from:-14,gap:.2},{f:'mud',s:-1,n:5,from:-14,gap:.2},{f:'mud',s:1,n:5,from:-14,gap:.2},{f:'bone',s:-1,n:8,from:20.5,gap:.25,far:900,W:t=>max(460,sk5(-1,t)+34),mix:[3,0,1,3,2,0,3,1]},{f:'bone',s:1,n:8,from:22,gap:.25,far:900,W:t=>max(560,sk5(1,t)+34),mix:[0,3,1,0,3,2,1,3]}],
 zap:[[4.2,'rail',-1,3],[26.7,'bone',-1,4],[31.3,'bone',1,4],[34.4,'bone',-1,4],[35,'bone',1,4],[42.6,'rail',1,3],[43.4,'bone',-1,4],[44,'mud',-1,3]],
 lines:[[3.0,'us','This floor sounds empty.',1.5],[4.7,'za','Nobody is down there.',1.4],[12.3,'eg','Shoes off, please.',1.5],[14.0,'in','You are standing on a rib.',1.6],[15.8,'in','Those rocks were not here.',1.6],[18.9,'vn','They were not ROCKS.',1.5],[20.7,'de','Where are the doors?!',1.3],[22.3,'in','That skull still bites.',1.6],[24.2,'us','Then PUSH!',1.1],[27.6,'de','And the other one!',1.3],[32.0,'in','Ten million years. Still angry.',1.9],[35.6,'eg','What a lovely nose.',1.6],[37.4,'in','Pillars have no nose.',1.6],[39.9,'eg','This one does.',1.3],[42.2,'in','Your cart needs oil.',1.5],[43.9,'za','We KNOW.',1.3]],
 warn:[[18.1,'THE ROCKS STAND UP!']],show:[[33.4,'THE OLD JAWS','TWO DOORS WITH TEETH']],shake:[[6,8],[7.4,8],[8.8,10],[18,10],[26.5,12],[31,12]],
 cage:t=>[0,keyed([[0,844],[12,844],[13.4,1339],[45,1339]],t,1),0],
 back(t){if(pk('bone')>=.55)for(const [u,v] of [[176,0],[172,-46]])crate0(u,1345+v,46);for(const q of [6,7.4,8.8])dust(q,0,mix(854,1349,E(5.4,10,q)),8,1.3,110);dust(9.9,-160,1345,9,1.5,200);dust(9.9,60,1345,7,1.4,150);if(t>9)for(const s of [-1,1])dust(9.7,s*260,1340,10,1.6,260);
  for(const s of [-1,1]){const on=s<0?t<26.5:t<31;if(!on||t<9.95)continue;const x=sk5(s,t),v=(sk5(s,t+.05)-sk5(s,t-.05))/.1;if(s>0&&t<27.5&&t>23)0;push(s*x,1345+(v>20?-3*abs(sin(t*20)):0),0,s,1);GATE.bone(0,1,v>20?.5*sin(t*22):0,s);pop();if(v>20)for(let i=0;i<2;i++)puff(s*(x-60-14*i),1338,26,i,.5)}
  reveal('bone',()=>{if(t<18.1)for(const [x,i] of RK)if(t<17.9+.15*i){const w=t>16.6?2.4*sin(t*40+i):0;rubble(x+w,1322,34,i*7+1,'bone');blob([x-26+w,1306,x-10+w,1290,x+14+w,1292,x+22+w,1304],'#7ab05a',K,3.4,.5)}})},
 mid(t){
  for(let i=0;i<5;i++){const [x]=RK[i];dust(17.9+.15*i,x,1348,4,.9,70)}},
 sfx:[[5.6,'chop'],[6.4,'chop2'],[7.2,'chop'],[8,'chop2'],[8.8,'crash'],[13,'winch'],[14.4,'shaker'],[15.4,'shaker'],[17.2,'n_snap'],[17.9,'grind'],[18.2,'grind'],[23.6,'creak'],[24.6,'grind'],[25.6,'grind'],[26.5,'boom'],[28.2,'grind'],[29.4,'grind'],[31,'boom'],[36,'shaker'],[37,'shaker'],[39.4,'eerie']]})
// ===================== LEVEL 6 · THE FRIDGE =====================
const IB=[[-470,0,0],[-360,1,0],[150,2,0],[232,0,0],[500,3,1]] // blocks of old ice with somebody in them: x, kind
const melt=t=>E(18,23,t),Y6=1795
const wind6=t=>E(28.9,29.3,t)*(1-E(32.4,33,t))
LV.push({num:'6',at:'ice',title:'THE FRIDGE',L:6,dur:45,news:['it','ca'],has:4,dig:{ice:[8.4,2.2]},shaft:t=>mix(1349,1799,E(5,9,t)),dark:t=>.28,
 cam:[[0,0,1220,1.0],[3,-60,1250,1.5],[5.4,0,1400,1.1],[9.6,0,1680,1.0],[11,-330,1710,1.6],[13.6,-120,1700,1.4],[16.4,-260,1710,1.55],[19.4,140,1710,1.5],[22.4,160,1710,1.4],[24.4,-60,1710,1.25],[27.4,-380,1710,1.55],[29.2,-60,1710,1.1],[32.6,100,1700,1.1],[35.4,-120,1710,1.4],[38.6,-160,1705,1.5],[41.4,0,1720,1.5],[45,0,1560,.84]],
 crew:{us:[[-3,['bone',-60],0,0,1],[5,t=>[0,mix(1345,1795,E(5,9,t))],'hammer',0,1,{dt:.4}],[9.6,['ice',90],0,0,-1],[17.4,['ice',60],0,0,1],[22.6,['ice',20],0,1,1],[24.4,['ice',-60],0,1,1,{v:380}],[26.4,['ice',-500],0,1,1,{v:380}],[33.6,['ice',120],'cheer',3,1],[36.6,['ice',110],'tea',0,-1]],za:[[-3,['bone',-130],0,0,1],[12.6,['ice',20],0,0,-1,{v:420}],[22.8,['ice',-90],0,1,1],[26.2,['ice',-540],0,1,1,{v:380}],[34,['ice',20],'tea',3,-1]],
  ca:[[-3,['ice',-420],'hold2',0,1],[13,['ice',-420],'hold2',0,1],[22.6,['ice',-420],0,0,1],[26.2,['ice',-446],0,2,1],[28.6,['ice',-446],'brace',2,1],[33,['ice',-420],'cheer',3,1],[36,['ice',-400],'hold2',0,1]],
  it:[[-3,['x',0,9999]],[14.4,['ice',-80],'pot',0,-1,{cut:1}],[16,'pot',0,0],[22.5,'pot',0,1],[24.8,'pot',0,2],[33.6,'pot',0,0]],
  de:[[-3,['bone',520],'wrench',0,1],[35,['ice',200],'tea',0,-1,{v:420}]],ph:[[-3,['rail',-120],'tray'],[13,['ice',-20],'tray',0,1,{v:420}],[22.8,['ice',-120],'tray',1,1],[26,['ice',-486],'tray',1,1,{v:380}],[34.6,['ice',-120],0,0,-1],[36.8,['ice',-120],'tea',3,-1]],vn:[[-3,['bone',-240],'lamp'],[35.4,['ice',64],'tea',3,-1,{v:420}]]},
 nogate:(k,s,t)=>k==='ice'&&t<33.2,nogad:(k,t)=>k==='pot'&&t<15.8,
 cage:t=>[0,keyed([[0,1339],[9.4,1339],[10.4,700],[11.6,700],[14.2,1789],[45,1789]],t,1),0],ride:[['it',11,14.4,0,{m:0,d:-1,act:'pot'}]],
 zeds:()=>IB.map(([x,k],i)=>{const e=x<0?-620-50*i:0,o=24.2+.3*i;return pz(k,[[22.6+.2*i,x,Y6+8,'sit'],[23.6+.2*i,x,Y6+8,'look',1.3],[o+1.2,x<0?-120+52*i:120+46*(i-2),Y6+8,'swing',1.3],[28.4,x<0?-116+52*i:130+50*(i-2),Y6+8,'swing',1.3]],{tk:29.3+.18*(x<0?i:i-1),how:'slide',out:1,sd:i*3,t0:22.6+.2*i,lane:Y6+8})}).map(z=>({...z,s:1,sx:900,R:1.5})),
 raid:[{f:'bone',s:1,n:6,from:-14,gap:.2,mix:[3,0,1,2]},{f:'bone',s:-1,n:6,from:-14,gap:.2,mix:[0,3,1,2]},{f:'rail',s:1,n:5,from:-14,gap:.2},{f:'rail',s:-1,n:5,from:-14,gap:.2},{f:'ice',s:1,n:7,from:20,gap:.3,far:900,W:t=>600,until:29.9,how:'slide',sx:900,R:1.4},{f:'ice',s:1,n:7,from:31.4,gap:.25,far:1000,sd:4},{f:'ice',s:-1,n:7,from:28,gap:.3,far:900}],
 zap:[[4,'bone',-1,3],[34.6,'ice',1,4],[36.4,'ice',-1,4],[39.6,'bone',1,4],[42,'ice',1,4],[43.2,'ice',-1,4]],
 lines:[[3.0,'de','Was that a zombie?',1.3],[4.5,'za','That was my stomach.',1.5],[6.4,'us','We need a kitchen. Deeper.',1.7],[10.8,'ca','Close the door, eh?',1.4],[12.4,'ca','You let the warm in.',1.5],[14.3,'it','Who ordered the pasta?',1.6],[16.6,'ph','Finally. Lunch.',1.4],[18.6,'us','Nice statues.',1.3],[20.6,'it','They are... dripping.',1.5],[23.4,'za','They were IN the fridge?!',1.6],[25.2,'it','Nobody touch my sauce!',1.5],[27.3,'ca','I will call the wind.',1.6],[33.6,'us','Strike!',1.1],[36.8,'ph','LUNCH.',1.6],[39.0,'it','Less oil, more salt.',1.5],[40.8,'za','Nobody say oil.',1.5],[42.8,'ca','It melts from BELOW. Strange.',2.0]],
 warn:[[22.5,'THE FOOD WAKES UP!']],show:[[33.3,'SNOW TRUMPETS','ONE NOTE, NO GUESTS']],shake:[[3,9],[5.4,8],[6.8,8],[8.2,10],[22.6,10],[28.9,8]],
 back(t){for(const q of [5.4,6.8,8.2])dust(q,0,mix(1349,1799,E(5,9,q)),8,1.3,110);reveal('ice',()=>{
  // the fishing hole
  if(t<26||t>35){push(-370,Y6-2);dot(0,0,26,'#1d5a80',K,4,7);pop();const w=S.spot('ca');if(w){line(w.x+22,w.y-40,w.x+62,w.y-74,K,5);line(w.x+22,w.y-40,w.x+62,w.y-74,WL,2.4);line(w.x+62,w.y-74,-370,Y6-4+3*sin(t*3),'#ffffffcc',2)}}
  const m=melt(t);for(const [x,k] of IB){if(t>22.6+.2*IB.findIndex(b=>b[0]===x))continue;push(x,Y6);alpha(1);push(0,6);zom(k,x&3,.1,'look',{d:1});pop();const h=118*(1-.16*m),w=62*(1-.12*m);alpha(.72);box(-w,-h,2*w,h,grad(-w,-h,2*w,h,'#f4fdff','#a8e0f4','#5aa8d8'),K,5,14*m+6);alpha(1);box(-w,-h,2*w,h,null,K,5,14*m+6);poly([-w+10,-h+10,-w+40,-h+10,-w+14,-h+46],'#ffffffaa');if(m>.05){for(let i=0;i<4;i++){const u=(t*1.1+i*.27)%1;dot(-w+20+i*28,-h*.5+h*.5*u,4,'#bff0ff',K,1.6)}poly([-w-26*m,0,w+26*m,0,w,-7*m,-w,-7*m],'#8fd3ea',K,3)}if(m>.5)crk([-w+6,-h*.5,-10,-h*.6,4,-h*.3,30,-h*.44],7*(m-.5)*2,'#ffffff');pop()}})},
 mid(t){for(const [i,[x]] of IB.entries())throwAt(t,22.6+.2*i,x,Y6-60,12,{gem:['#ffffff','#e6f7ff','#b9def5','#86acd8','#5a74ac'],v:420,fl:Y6,r:.9});
  // the long horn of the mountains
  const u=E(26,27.2,t)*(1-E(33,33.5,t));if(u>0){const w=wind6(t),d=1+.06*w*sin(t*40);push(-418,Y6-26,-.16*u,u*d,u);curve([0,0,90,-4,180,2],K,22);curve([0,0,90,-4,180,2],'#c98a4e',13);poly([170,-14,262,-58,262,62,170,16],hor(170,92,'#c98a4e','#8a5228'),K,5);dot(262,2,12,'#ffe3a0',K,5,58);pop()
   if(w>0){push();alpha(w);for(let i=0;i<70;i++){const q=(t*1.9+i/70)%1,x=-150+1000*q;dot(x,Y6-46+(rand(i)-.5)*(90+150*q)+10*sin(t*9+i),(5+10*rand(i+3)),i%4?'#ffffff':'#bff0ff',K+'aa',2)}for(let i=0;i<9;i++){const q=(t*1.5+i/9)%1;puff(-140+980*q,Y6-60+40*sin(i*3),110+130*q,i,.5*(1-q))}for(let i=0;i<7;i++){const q=(t*2.3+i/7)%1;line(-130+900*q,Y6-110+i*17,-20+900*q,Y6-112+i*17,'#ffffff',5)}pop()}}
  // the pot goes round
  for(const [q,x] of [[35.6,-120],[36.1,60],[36.6,110],[37.1,200]])flyTo(t,q-.1,.5,-206,Y6-80,x,Y6-50,70,()=>{blob([-14,0,-10,10,10,10,14,0],'#fff',K,3.4,.5);dot(0,0,13,'#ffb25a',K,3,4)},0)},
 sfx:[[3,'n_heart'],[3.2,'eerie'],[5.2,'chop'],[6,'chop2'],[6.8,'chop'],[7.6,'chop2'],[8.4,'crash'],[12.6,'winch'],[18.2,'drip'],[19,'drip'],[19.6,'drip'],[20.2,'drip'],[20.8,'drip'],[21.4,'drip'],[22.6,'n_glass'],[22.9,'n_glass'],[23.2,'n_glass'],[25.6,'n_bonk'],[28.9,'n_bigbell'],[28.95,'wind'],[30.4,'wind'],[31.4,'wind'],[35.6,'drip'],[36.1,'drip'],[36.6,'drip'],[42.9,'drip'],[43.8,'eerie']]})
// ===================== LEVEL 7 · KNOCK KNOCK =====================
const KC=258,kS=.74
const garland=(P,n,on,sd=0)=>{curve(P,K,6);curve(P,'#3f5a4a',2.6);const Q=spline(P.reduce((a,v,i)=>(i%2?a.at(-1).push(v):a.push([v]),a),[]),n);Q.forEach(([x,y],i)=>{const k=on(i/(n-1));bulb(x,y+9,CC[(i+sd)%6],k,8.5,.22)})}
const inv=(t,L)=>L.some(([a,b])=>t>=a&&t<b)?1:0
const DR7=[[6.6,22.6],[26,26.5],[30.2,31.5],[32.4,33.7],[34.6,35.9]],DL7=[[7.8,22.2],[26.1,26.4]]
const walk7=t=>{let s=0;for(const [a,b] of [[7,13.4],[16.2,17.6]])s+=clamp(t-a,0,b-a);return s},back7=t=>{let s=0;for(const [a,b] of DR7.slice(2))s+=clamp(t-a,0,b-a);return s}
const z7=i=>{const kd=[0,2,1,4,3,0,1][i];return{k:kd===4?0:kd,way:'at',row:i%2,t0:6.8,sd:i*9+2,lane:1351+8*(i%3),tk:36.1+.07*i,how:'fling',vx:560,vy:-250,at:t=>{const x0=820+74*i,w=walk7(t),x=x0-90*w,b=back7(t),X=max(x,118+62*i)+112*b*(1-.07*i),mv=t<22?(inv(t,[[7,13.4],[16.2,17.6]])&&x>118+62*i):t>30&&inv(t,DR7),d=t>29.9?1:-1;return{x:min(X,560+10*i),y:1351+8*(i%3),pose:mv?'run':t>29.9&&t<30.2?'look':(i%3===0?'swing':i%3===1?'hop':'stand2'),a:mv?0:d*.1,d,ph:mv?t*1.5+i*.2:.3+.13*i}}}}
LV.push({num:'7',at:'bone',title:'KNOCK KNOCK',L:7,dur:45.5,news:['jp','mx','id'],has:4,dark:t=>.5+.3*E(6.6,7.6,t)-.34*E(36.2,37,t),off:(k,x,t)=>k==='bone'&&inv(t,x>0?DR7:DL7),peek:t=>t>40.4?mix(1.05,.1,pulse(40.6,41,43.7,44)):undefined,
 cam:[[0,0,1180,1.0],[3,-20,1235,1.55],[6.4,120,1225,1.4],[8.6,0,1230,1.3],[11.6,120,1240,1.55],[14.4,0,1240,1.8],[16.4,40,1240,1.7],[19,0,1180,1.2],[21,-40,1230,1.5],[24,60,1210,1.15],[27,-60,1230,1.6],[29.6,200,1235,1.35],[35.8,420,1240,1.45],[38,120,1230,1.3],[40.4,150,1230,1.6],[42,250,1205,2.0],[45.5,240,1205,2.1]],
 crew:{in:[[-3,['bone',-90],'scope',0,1],[5,['bone',-90],0,1,1],[24,['bone',-110],0,0,1],[39,['bone',60],'scope',0,1]],eg:[[-3,['bone',120],'brush',0,1],[6.6,['bone',-40],0,1,1],[39.6,['bone',140],'brush',0,1,{v:180}]],za:[[-3,['bone',-150],'tea',0,1],[6.5,['bone',-150],0,1,1],[20,['bone',-170],0,0,1],[37.4,['bone',-60],'tea',0,1]],us:[[-3,['bone',-230],'hammer',0,1],[7.2,['bone',-206],0,1,1],[25,['bone',-230],0,0,1],[30,['bone',-230],'cheer',3,1],[38,['bone',-230],0,0,1]],
  vn:[[-3,['bone',-300],'lamp',0,1],[10.4,['bone',-4],'lamp',1,1,{v:210}],[18.6,['bone',-4],'lamp',1,1],[24.6,['bone',-50],'lamp',0,1],[38,['bone',-120],'lamp',0,1]],
  jp:[[-3,['x',0,9999]],[20.2,['bone',-130],0,0,1,{cut:1}],[22.4,['bone',-264],'wave',3,1],[26.2,['bone',-264],0,1,1],[29.2,['bone',-264],'clap',0,1],[37.6,['bone',-264],'cheer',3,1]],mx:[[-3,['x',0,9999]],[20.3,['bone',50],0,0,1,{cut:1}],[21,['bone',-70],'cheer',3,1],[25,['bone',-76],0,0,1],[37.8,['bone',-76],'cheer',3,1]],id:[[-3,['x',0,9999]],[20.4,['bone',20],'point',0,1,{cut:1}],[26.5,['bone',20],0,0,1],[27.2,['bone',20],'point',0,1],[30,['bone',20],'clap',0,1],[37,['bone',20],'wave',3,1],[39,['bone',-10],0,0,1]]},
 cage:t=>[0,keyed([[0,844],[16.6,844],[19.6,1339],[45,1339]],t,1),0],ride:[['jp',15,20.2,-26,{m:0,d:1,act:'lamp'}],['mx',15,20.3,26,{m:3,d:1,act:'cheer'}],['id',15,20.4,2,{m:0,d:1}]],
 zeds:()=>[0,1,2,3,4,5,6].map(z7),
 raid:[{f:'bone',s:-1,n:7,from:-14,gap:.2,mix:[0,3,1,2]},{f:'bone',s:1,n:5,from:33,gap:.3,far:900,sd:3},{f:'rail',s:1,n:6,from:-14,gap:.2},{f:'rail',s:-1,n:6,from:-14,gap:.2},{f:'ice',s:1,n:6,from:-14,gap:.2},{f:'ice',s:-1,n:6,from:-14,gap:.2}],
 zap:[[36.05,'bone',1,0],[24.4,'bone',-1,3],[21.4,'ice',1,3],[39.2,'bone',1,3]],
 lines:[[3.2,'in','Somebody is knocking.',1.4],[4.8,'eg','From INSIDE the wall.',1.5],[6.4,'za','Who is there?',1.1],[8.4,'us','Somebody took the light.',1.5],[10.4,'eg','I can hear feet.',1.3],[13.7,'vn','Stop.',.9],[14.9,'vn','They only walk in the dark!',1.7],[17.7,'za','Please do not blink.',1.2],[19.4,'mx','Did somebody say PARTY?',1.5],[22.8,'jp','Four hundred bulbs.',1.5],[26.6,'id','Turn it off. On purpose.',1.7],[28.6,'us','On PURPOSE?!',1.1],[30.2,'id','Walk...',.9],[31.5,'id','Stop.',.8],[32.4,'id','Walk...',.9],[33.7,'id','Stop.',.8],[34.6,'id','Walk...',.9],[35.95,'id','Dinner.',1.2],[38.0,'mx','Best game ever.',1.3],[40.0,'za','Who keeps knocking?',1.4],[41.7,'eg','Nobody. Just the pillar.',1.8]],
 warn:[[2.75,'KNOCK! KNOCK!',0,930],[39.3,'KNOCK! KNOCK!',0,930]],show:[[23,'PARTY LIGHTS','ZOMBIES STOP IN LIGHT']],shake:[[2.8,6],[3.1,6],[5.9,5],[39.35,6],[39.65,6],[36.1,12]],
 back(t){const on=u=>t>20.6+u*1.8&&!inv(t,[[26,26.5]])?1:0;if(t>19.8){const k=u=>on(u);garland([-SW+8,1000,-SW+20,1090,-SW+4,1180,-SW+16,1290],9,u=>on(0),1);garland([-92,1120,-200,1128,-300,1092,-420,1116,-540,1150],15,u=>on(u)&&!inv(t,DL7),0);garland([92,1120,200,1128,300,1092,420,1116,540,1150],15,u=>on(u)&&!inv(t,DR7),3)}},
 glowing(t){if(t<36&&inv(t,DR7)||t>6.6&&t<22.6)for(const z of S.Z)if(z.way==='at'&&t>=z.t0){const p=zst(z,t);for(const [u,v] of [[8,-66],[24,-66]]){dot(p.x+p.d*u,p.y+v*(z.k===2?1.5:1),5,'#ffd83a');lite(p.x+p.d*u,p.y+v*(z.k===2?1.5:1),24,'#ffb02e',.6)}}},
 lamps:t=>[...(t>13.3&&t<22?[[10,1290,250,.95,'']]:[]),...(t>21.2&&!inv(t,DL7)?[[-220,1260,430,.95,'']]:[]),...(t>21.8&&!inv(t,DR7)?[[260,1260,430,.95,'']]:[]),...(t>29.5&&t<36.5?[[-60,1260,330,.95,'']]:[]),...(t>40?[[KC,1200,260,.9,'']]:[])],
 sfx:[[2.8,'n_bonk'],[3.1,'n_bonk'],[5.9,'n_bonk'],[6.6,'poweroff'],[7.8,'poweroff'],[8.6,'eerie'],[11,'n_heart'],[12,'n_heart'],[13,'n_heart'],[13.5,'n_switch'],[16.2,'n_switch'],[17.4,'winch'],[21,'poweron'],[22.2,'magic'],[26,'zap'],[26.5,'poweron'],[30.2,'n_switch'],[31.5,'poweron'],[32.4,'n_switch'],[33.7,'poweron'],[34.6,'n_switch'],[35.9,'poweron'],[36.05,'chop2'],[36.1,'crash'],[39.35,'n_bonk'],[39.65,'n_bonk'],[41,'eerie'],[43,'harp']]})
// ===================== LEVEL 8 · MISTER KNOCKS: everybody thought he was a pillar =====================
const O8=12.4,FL8=39.9 // the staged part starts here · the bridge gives way here
const X8=u=>kv([[5.9,KC],[8.2,KC],[9.6,206],[12,206],[13,206],[20.2,206],[21.6,120],[23.4,8],[40,0]],u)
const B8=u=>{const X=X8(u),w=(x,y)=>[(x-X)/kS,(y-1345)/kS];return[kv([[1.2,[-110,-120]],[1.5,[-250,-250]],[1.75,[-225,-78],2],[2.3,[-225,-90]],[2.85,[-236,-166]],[3.05,[-262,-60],1],[3.6,[-225,-74],2],[4.5,[-225,-80]],[4.85,[-138,-168]],[5.0,[-58,-176],1],[5.12,[-116,-170]],[5.26,[-58,-176],1],[5.6,[-200,-90]],[8,[-225,-80]],[10.2,[-250,-330]],[10.9,[-236,-380]],[11.1,[-292,-70],1],[11.9,[-225,-78],2],[19,[-225,-80]],[23.4,[-225,-90]],[24.2,w(-118,1210)],[24.35,w(-138,1206),1],[24.5,w(-116,1210)],[24.65,w(-138,1206),1],[24.9,w(-112,1214)],[26.3,[-214,-376]],[26.9,[-206,-390]],[27.1,[-250,-40],1],[28,[-120,-130]]],u),
  kv([[1.2,[110,-120]],[1.5,[250,-250]],[1.75,[215,-80],2],[1.95,[197,-182]],[2.05,[227,-190],1],[2.2,[195,-182]],[2.3,[227,-190],1],[2.42,[197,-182]],[2.52,[276,-250]],[2.66,[262,-340]],[2.86,[100,-376]],[2.96,[94,-380]],[3.01,[224,-372],1],[3.05,[240,-223]],[3.13,[248,-223]],[3.6,[210,-142]],[4.5,[200,-90]],[4.85,[110,-180]],[5.0,[52,-176],1],[5.12,[104,-184]],[5.26,[52,-176],1],[5.6,[190,-90]],[25,[205,-84]],[26.3,[214,-376]],[26.9,[206,-390]],[27.1,[250,-40],1],[28,[120,-130]]],u)]}
const FALL=[[600,3.42,54,-50],[520,3.5,62,-48],[452,3.56,46,-40],[560,3.64,50,-136],[486,3.72,52,-138],[430,3.82,40,-106],[520,3.9,46,-206],[590,3.96,40,-200],[470,4.0,34,-212],[556,4.06,36,-262]]
const ruin=(u=99)=>{const y0=1345;if(u>3.05){for(let i=0;i<9;i++){const k=E(3.08+abs(i-3)*.05,3.4+abs(i-3)*.05,u),P=[PX-130+i*40,y0-316+rand(i)*14];for(let q=1;q<5;q++)P.push(P[q*2-2]+(rand(i*3+q)-.5)*46*k,P[q*2-1]-(18+10*rand(i+q))*k);if(k>0)crackLine(P,8,k)}cel([PX-30,y0-58,PX-12,y0-44,PX+4,y0-62,PX+28,y0-50,PX+34,y0,PX-34,y0],MK.d,{r:5,sh:12})}
 for(const [i,[fx,t0,r,ly]] of FALL.entries()){const q=u-t0;if(q<0)continue;const h=330+ly,tl=.38,y=q<tl?y0-340+h*(q/tl)**2:y0+ly-8*abs(sin((q-tl)*12))*exp(-7*(q-tl));rubble(fx-88,y,r*1.15,i*7+2,'bone',q<tl?q*5:tl*5)}}
const fall8=t=>{const q=t-FL8;if(q<0)return 1345;const y=1345+.5*1500*q*q;return min(y,2283)}
const FT8=FL8+Math.sqrt(2*(2283-1345)/1500)
const door8=(x,y,a=0,s=1)=>{push(x,y,a,s);box(-44,-150,88,150,WL,K,5,4);box(-34,-140,68,136,'#3f8f8c',K,4,4);for(const v of [-128,-64])box(-24,v,48,48,'#57b0aa',K,3,3);dot(22,-72,6,GL,K,3);for(const u of [-38,38])line(u,0,u*1.5,0,K,9);pop()}
LV.push({num:'8',at:'bone',title:'MISTER KNOCKS',L:8,dur:54,news:['kr','br'],has:4,knk:t=>t>O8-.1?1:0,shaft:t=>t<FL8+.8?1799:mix(1799,2292,sat((t-FL8-.8)/.32)),dark:t=>.34-.1*E(O8+1.3,O8+1.6,t)+.14*E(O8+3.6,O8+4.2,t)+.1*E(46,48,t),
 peek:t=>t>8.4&&t<12.5?mix(1.05,.25,pulse(8.5,8.8,9.9,10.1)):undefined,
 boss:{name:'MISTER KNOCKS',hp:[[O8+1.6,1],[FL8+.4,1],[FT8,0]]},lost:t=>({'bone+':.9*E(O8+3.6,O8+4.1,t)}),nobridge:(k,t)=>k==='bone'?t>FL8:k==='ice'?t>FL8+.72:0,
 cam:[[0,0,1200,1.0],[3,300,1235,1.5],[6,330,1230,1.6],[8.4,240,1215,1.8],[10.6,180,1225,1.6],[O8,240,1215,1.62],[O8+.9,240,1205,1.7],[O8+1.7,290,1200,1.72],[O8+2.6,330,1195,1.72],[O8+3.05,350,1195,1.66],[O8+4,400,1200,1.5],[O8+4.7,520,1210,1.62],[O8+6.1,500,1212,1.72],[20.4,150,1225,1.5],[24,60,1230,1.45],[27,-60,1235,1.5],[30,-90,1235,1.6],[33,-60,1230,1.5],[36.6,-60,1230,1.7],[38.2,-20,1270,2.0],[39.5,-20,1262,1.95],[FL8+.5,0,1420,1.25],[FL8+1.0,0,1950,1.05],[FT8+.3,0,2150,1.15],[44,0,2130,1.35],[46,-60,1260,1.45],[49,420,1250,1.5],[51.6,580,1270,2.1],[54,590,1275,2.3]],
 crew:{za:[[-3,'crank'],[20,['bone',-140],0,1,1,{v:460}],[29,['bone',-190],0,1,1],[43,['bone',-130],'point',1,1],[47,['bone',-110],0,1,1]],vn:[[-3,['mud',-200],'lamp',0,1],[19.4,['bone',-200],'lamp',1,1,{v:520}],[43.2,['bone',-172],'lamp',1,1]],us:[[-3,'loop'],[20.4,['bone',-250],'hammer',1,1,{v:460}],[23,['bone',-250],'cheer',1,1],[29.6,['bone',-270],0,1,1],[43.4,['bone',-230],0,1,1]],gb:[[-3,['rail',180],'tea',0,1]],
  pl:[[-3,['bone',556],'hammer',0,-1],[O8+2.9,t=>[556+38*E(3.1,3.4,t-O8),1345-hopAt(t,O8+3.05,40)],0,1,-1],[O8+4.3,['bone',594],'hammer',1,-1],[28,['bone',594],'push',1,-1]],
  de:[[-3,['bone',508],'wrench',0,-1],[O8+1.9,['bone',508],'wrench',1,-1],[O8+2.9,t=>[508+44*E(3.08,3.4,t-O8),1345-hopAt(t,O8+3.05,44)],0,1,-1],[O8+4.3,['bone',552],'scared',1,-1],[27,['bone',552],'hammer',1,-1]],
  kr:[[-3,['bone',380],'scope',0,-1],[7.2,['bone',606],'hammer',0,1],[O8+2.9,t=>[606+30*E(3.1,3.5,t-O8),1345-hopAt(t,O8+3.05,36)],0,1,-1],[O8+4.2,['bone',636],'push',1,1]],
  in:[[-3,['bone',120],'scope',0,1],[O8+1.4,t=>[120-30*E(1.5,1.8,t-O8),1345-hopAt(t,O8+1.5,40)],0,1,1],[O8+2.3,t=>[90-230*E(2.3,3,t-O8),1345-hopAt(t,O8+3.05,40)],0,1,1],[20.5,['bone',-96],0,1,1],[25,['bone',-320],0,1,1,{v:420}]],eg:[[-3,['x',182,1249],'brush',0,1],[O8+1.3,t=>{const q=max(0,t-O8-1.5);return[182-190*(1-exp(-2.4*q)),min(1345,1345-96-430*q+1150*q*q)]},0,1,1],[O8+2.6,['bone',-190],'scared',1,1],[22.4,['bone',-380],0,1,1,{v:420}]],
  br:[[-3,['bone',150],'wave',3,1],[10.2,['bone',-330],0,0,1,{v:330}],[20,['bone',-330],0,1,1],[27.8,['bone',-330],0,2,1],[29.4,['bone',-230],'push',2,1],[30.8,['bone',-196],'push',2,1,{v:60}],[32.4,['bone',-210],'cheer',3,1],[36.8,['bone',-260],'scared',1,1],[43,['bone',-280],0,1,1]],
  mx:[[-3,['bone',-470],'hammer',0,-1]],it:[[-3,'pot']],ca:[[-3,['ice',300],'ice',0,1]],jp:[[-3,['ice',-360],'hammer',0,-1]],ph:[[-3,['rail',-400],'crate',0,-1]],id:[[-3,['rail',400],'bucket',0,1]]},
 knock:[[O8+11.1,'in',-1,{D:170,h:90,dur:2.3}],[O8+11.14,'us',-1,{D:120,h:80,dur:2.2}]],
 raid:[{f:'rail',s:1,n:6,from:-14,gap:.2},{f:'rail',s:-1,n:6,from:-14,gap:.2,mix:[1,0,3,2]},{f:'bone',s:-1,n:6,from:-14,gap:.2,mix:[0,3,1,2]},{f:'bone',s:1,n:8,from:-14,gap:.2,mix:[3,0,1,2,0]},{f:'ice',s:1,n:5,from:-14,gap:.2},{f:'ice',s:-1,n:5,from:-14,gap:.2}],
 zap:[[4.6,'bone',1,3],[9,'bone',-1,3],[26,'bone',-1,3],[22,'rail',1,3],[46.4,'bone',-1,3]],
 lines:[[3.0,'kr','I checked every pillar.',1.4],[4.6,'kr','This one holds the roof.',1.5],[6.3,'br','And this one?',1.0],[7.5,'kr','That one holds NOTHING.',1.6],[10.3,'br','Then why is it here?',1.4],[O8+.15,'eg','This pillar has a nose.',1.15],[O8+1.85,'in','Pillars do not knock.',1.1],[O8+4.45,'kr','We are in the small part!',1.5],[19.6,'za','THREE of us are in there!',1.6],[21.8,'us','Hey! PILLAR!',1.1],[25.1,'us','Hitting him does NOTHING!',1.5,46],[26.75,'br','But he LOVES to knock...',1.5,46],[28.4,'br','So give him a DOOR!',1.4,46],[29.95,'za','On those old boards? They BREAK!',1.75,46],[31.8,'br','Exactly.',.95,46],[32.95,'br','Oh no. Visitors.',1.4],[34.95,'br','We cannot HEAR you!',1.5],[37.1,'vn','Who is there?',1.1],[38.35,'za','The boards! One more!',1.35],[43.3,'za','...He knocked himself out.',1.7],[45.6,'vn','Quiet. Where are our three?',1.8],[48.2,'za','Korea? Poland? Germany?',1.8]],warn:[[O8+3.06,'KNOCK!',0,940],[FL8+.1,'HE BROKE HIS OWN FLOOR!',1,930]],shake:[[O8+1.45,14],[O8+2.05,5],[O8+2.3,6],[O8+3.05,26],[O8+3.5,16],[O8+3.72,20],[O8+3.95,16],[O8+5,6],[O8+5.26,6],[21.2,6],[21.9,6],[23.5,24],[33.4,7],[34.2,7],[35,8],[36.75,5],[37.05,5],[39.5,20],[FL8,14],[FL8+.77,18],[FT8,26]],
 glowing(t){if(t>FT8+.9)zzz(70,2283-210,t,1.1)},
 back(t){const u=t-O8;for(const [i,[a,v]] of [[176,0],[172,-46]].entries()){const q=u-1.5;if(q>1.1)continue;const z=max(0,q);crate0(a-(240+60*i)*z,min(1345,1345+v-200*z+900*z*z),46,-z*4)}
  if(t>=O8-.1){if(u<=3.05)realPillar(u);else{const q=u-3.05,y=1345;for(const [i,[v,co]] of [[-114,MK.c],[-210,MK.b],[-290,MK.c]].entries()){const a=PX+(560-90*i)*q*(1-.25*q),w=min(y-22,y+v-(160-60*i)*q+1300*q*q);if(q<.9){push(a,w,q*(7-i*2));cel([-26,-40,26,-38,28,36,4,44,-26,34],co,{r:6,sh:12});pop()}}ruin(u)}}
  if(t>24)rope(0,-232,1100);else rope(0,-232,1100)
  // the old boards: one more crack for every knock
  for(const [i,q] of [33.4,34.2,35,36.75,37.05,38.4].entries())if(t>q&&t<FL8){const x=[-70,46,-20,84,-104,12][i];crk([x-8,1334,x+12,1346,x-9,1356,x+10,1374],9*min(1,(t-q)*8),K);throwAt(t,q,x,1356,5,{k:'bone',v:210,a0:.2,a1:2.9,life:.9,r:.5})}
  // three taps, very small, from behind the stones
  if(t>49.6)for(const q of [50.2,50.9,51.6]){ringAt(t,q,520,1290,90,8,'#ffe9a0')}},
 mid(t){const u=t-O8,y0=1345;if(u<-.1)return
  // the door of Brazil
  if(t>28.4&&t<FL8+.5){const x=keyed([[28.4,-560],[29.4,-196],[30.8,-162],[60,-162]],t,1),q=t-39.5;door8(x-(q>0?240*q:0),1345-(q>0?200*q-500*q*q:0),q>0?-q*4:t>36.7&&t<37.3?.04*sin(t*60):0)}
  const X=X8(u),y=fall8(t),w=kv([[1.28,0],[1.5,.5,1],[1.72,1,2],[27.35,1],[27.75,0]],u),wk=(u>8.2&&u<9.6)||(u>20.2&&u<23.4)?1:0,hit=u>27.1?.07*exp(-8*(u-27.1)):u>11.1&&u<12?.08*exp(-8*(u-11.1)):0,land=t>FT8?.12*exp(-7*(t-FT8)):0;
  knocks(X,y,{s:kS,wake:w,A:B8(u),ph:(u-8.2)*1.5,walk:wk,sq:kv([[1.3,0],[1.45,.1],[1.6,-.07],[1.8,0]],u)+(u>3.05&&u<5?.06*exp(-8*(u-3.05)):0)+hit+land,
   rot:kv([[2.42,0],[2.9,-.13],[3.05,.17,1],[3.6,.02,2],[10.2,.05],[10.9,.14],[11.1,-.16,1],[11.9,0,2],[26.3,0],[26.9,.04],[27.1,0,1]],u)+(t>FL8?.16*sin((t-FL8)*5)*(t<FT8?1:exp(-5*(t-FT8))):0),lean:kv([[2.42,0],[2.9,-.6],[3.05,.15,1],[3.7,0,2],[10.9,.5],[11.1,-.3,1],[12,0]],u),
   head:kv([[1.5,0],[1.9,.1],[2.4,.1],[2.9,-.08],[3.05,.16,1],[3.8,0],[4.5,-.1],[6.1,-.06],[8,0],[10.9,.1],[11.1,-.12,1],[12,0],[23.6,0],[24.3,-.14],[25.2,-.14],[25.6,.12],[26.2,.1],[26.9,0]],u),
   jaw:kv([[1.5,.0],[1.65,.7],[1.9,.15],[2.45,.1],[2.9,.5],[3.05,1,1],[3.5,.3],[4.7,.2],[5.0,.7],[5.15,.3],[5.3,.8],[6.1,.5],[7,.1],[10.9,.6],[11.1,1,1],[12,.2],[23.4,.1],[24.9,.25],[26.3,.5],[26.9,.9],[27.1,1],[27.5,.9]],u),brow:kv([[1.5,-.2],[1.8,1],[3.6,1],[4.6,.5],[7,1],[20,1],[22.6,.2],[24.2,-.3],[25.4,-.2],[26.4,1],[27.3,1],[27.5,-1]],u),lid:kv([[1.3,.3],[1.5,.0],[1.9,.22],[2.9,.35],[3.05,.02,1],[3.8,.3],[11,.1],[12,.3],[23,.2],[25,.1],[27.4,-.1]],u),
   look:[kv([[1.5,-.7],[1.9,.8],[3.4,.8],[4.4,-.5],[4.7,.6],[6.6,.6],[7.4,-.7],[40,-.7]],u),kv([[1.5,.3],[2.9,-.1],[3.5,-.5],[4.3,.1],[8,.5],[24,.4],[27.3,.9]],u)]});
  throwAt(u,1.47,KC-90,y0-170,8,{k:'bone',v:560,a0:-3.3,a1:-1.9,fl:y0,r:.9});throwAt(u,1.48,KC+90,y0-180,8,{k:'bone',v:560,a0:-1.3,a1:.1,fl:y0,r:.9});dust(O8+1.45,KC,y0-60,9,1.5,190);
  for(const q of [2.05,2.3]){bamAt(u,q,PX-26,1204,40);ringAt(u,q,PX-22,1204,120,9);throwAt(u,q,PX-10,1120,4,{k:'bone',v:160,fl:y0,r:.5})}
  bamAt(u,3.05,PX-4,1180,96);ringAt(u,3.05,PX,1180,420,20);throwAt(u,3.05,PX,1180,14,{k:'bone',v:900,a0:-1.3,a1:.7,fl:y0});
  for(const [i,[fx,t0]] of FALL.entries())if(i%2)dust(O8+t0+.38,fx-88,y0-30,4,1.2,120);
  for(const q of [5.0,5.26]){bamAt(u,q,KC-2,1216,44);throwAt(u,q,KC,1216,5,{k:'bone',v:260,fl:y0,r:.5})}
  // the slam beside the shaft
  const hx=206-292*kS;bamAt(u,11.1,hx,1300,110);ringAt(u,11.1,hx,1320,340,16);throwAt(u,11.1,hx,1340,12,{k:'bone',v:560,fl:1345,r:.7});dust(O8+11.1,hx,1345,8,1.2,220);
  for(const q of [21.9,22.4])flyTo(t,q,.45,-240,1300,150,1190,80,()=>{push(0,0,0,.8);tool('hammer',undefined,1);pop()},16),bamAt(t,q+.45,150,1190,40);
  // knock knock, like a gentleman. then like himself
  for(const q of [24.35,24.65]){bamAt(u,q,-142,1206,40);ringAt(u,q,-142,1206,110,9)}bamAt(u,27.1,-10,1330,130);ringAt(u,27.1,0,1340,380,18)
  // the bridge is made of wood, and he is not
  if(t>34.5&&t<FL8)for(const [a,q] of [[-40,34.6],[20,35.4],[56,36.4]])crk([a,1338,a+8,1348,a-4,1358],7*E(q,q+.3,t));
  const planks=(y,tb)=>{const q=t-tb;if(q<0||q>1.3)return;for(let i=0;i<9;i++){push((i-4)*24+(i-4)*60*q,y-180*q*rand(i)+900*q*q,q*(i%2?7:-6));box(-30,-6,60,12,i%2?WL:WD,K,4,3);pop()}bamAt(t,tb,0,y,80)};planks(1345,FL8);planks(1795,FL8+.775)
  if(t>FT8){dust(FT8,0,2285,12,2,260);ringAt(t,FT8,0,2280,420,18,'#f0c8ff');throwAt(t,FT8,0,2280,14,{gem:['#f7e0ff','#d19bff','#9a58ea','#6a34bd','#3e1a7c'],v:620,fl:2288})}},
 front(t){if(t>O8+3.9){push();alpha(E(O8+3.9,O8+4.4,t));lite(594,1345-96,120,'#ffd070',.4+.08*sin(t*9));pop()}},
 lamps:t=>[[t<O8?KC:X8(t-O8),t<FL8?1345-170:fall8(t)-120,300,.95,''],[PX,1345-180,240*(1-E(O8+3.05,O8+3.5,t)),.9,''],[0,2240,t>FT8-.3?360:0,.9,'']].concat(t>O8+3.8?[[594,1345-50,180,1,'']]:[]),
 sfx:[[33.4,'creak'],[34.2,'creak'],[35,'n_snap'],[36.75,'creak'],[38.4,'n_snap'],[42.4,'pfft'],[44.2,'pfft'],[3.6,'hammer'],[8.6,'eerie'],[O8+.2,'shaker'],[O8+.7,'shaker'],[O8+1.3,'eerie'],[O8+1.48,'grind'],[O8+1.6,'roar'],[O8+2.05,'n_bonk'],[O8+2.05,'n_hammer'],[O8+2.3,'n_bonk'],[O8+2.3,'n_hammer'],[O8+2.5,'charge'],[O8+3.05,'mega'],[O8+3.07,'boom'],[O8+3.4,'grind'],[O8+3.72,'crash'],[O8+3.95,'boom'],[O8+4.1,'crash'],[O8+5,'n_bonk'],[O8+5.26,'n_bonk'],[O8+5.5,'roar2'],[21.2,'n_stomp'],[21.9,'n_stomp'],[22.35,'n_bonk'],[22.85,'n_bonk'],[23,'charge'],[23.5,'boom'],[29,'grind'],[30.2,'creak'],[33.4,'n_stomp'],[34.2,'n_stomp'],[35,'n_stomp'],[35.1,'creak'],[36.75,'n_bonk'],[37.05,'n_bonk'],[38.7,'charge'],[39.5,'mega'],[FL8,'n_snap'],[FL8+.05,'zip'],[FL8+.77,'crash'],[FT8,'boom'],[50.2,'tock'],[50.9,'tock'],[51.6,'tock']]})
// ===================== LEVEL 9 · TAP THREE TIMES =====================
// the way up to them: from the ice kitchen, round the bad rock, into the little room
const RT=[[400,1770],[500,1742],[590,1660],[628,1560],[612,1450],[596,1352]],rtAt=(u)=>{const Q=rtQ??=spline(RT,41),i=clamp(u,0,1)*40,a=min(39,floor(i));return[mix(Q[a][0],Q[a+1][0],i-a),mix(Q[a][1],Q[a+1][1],i-a)]};let rtQ=null
const dg9=t=>keyed([[0,0],[13.6,0],[17,.34],[20,.6],[24,.86],[26.6,1]],t,1)
const sl9=(t,t0)=>1-sat((t-t0)/1.25)**1.3
const tb9=t=>t<26.8?null:t<29.2?rtAt(.96*E(26.8,29.2,t)):t<35.2?rtAt(.96):rtAt(.96*(1-sat((t-35.2)/1.1)**1.4))
const kx9=t=>keyed([[0,0],[5.0,0],[7.0,-500],[99,-500]],t,1)
LV.push({num:'9',at:'bone',title:'TAP THREE TIMES',L:9,peek9:t=>t>7&&t<9?.3:1.05,dur:45.5,news:['se','th'],has:5,dig:{gem:[3.6,1.6]},dark:t=>.46-.1*E(37,39,t),nobridge:(k,t)=>k==='gem'?0:t<8,
 cam:[[0,560,1270,1.9],[3,560,1265,2.0],[5,0,2100,1.1],[7.6,0,2170,1.4],[10,-60,1500,.9],[12,300,1690,1.4],[15,420,1700,1.5],[18,600,1270,1.9],[20.6,520,1560,1.15],[24,620,1290,1.7],[27,560,1450,1.1],[29.6,600,1330,1.6],[32.4,560,1470,1.15],[35.4,600,1380,1.4],[36.6,520,1560,1.2],[38.4,240,1710,1.5],[42,200,1710,1.6],[45.5,0,1950,.8]],
 crew:{kr:[[-3,['bone',622],'hammer',1,-1],[30.2,t=>rtAt(sl9(t,30.2)),'cheer',1,-1,{dt:.05,front:1}],[31.6,['ice',250],'cheer',3,-1,{v:300}],[41.4,['ice',210],'point',0,-1]],de:[[-3,['bone',572],0,1,-1],[9,['bone',572],'scared',1,1],[31.7,t=>rtAt(sl9(t,31.7)),'scared',1,-1,{dt:.05,front:1}],[33.1,['ice',310],'cheer',3,-1,{v:300}]],pl:[[-3,['bone',672],'push',1,1],[33.6,t=>rtAt(sl9(t,33.6)),'cheer',2,-1,{dt:.05,front:1}],[35,['ice',360],0,1,1],[38.2,['ice',360],'cheer',3,-1]],
  se:[[-3,['ice',-360],'hammer',0,-1],[10,['ice',330],'scope',0,1,{v:420}],[12.6,['ice',352],'scope',0,1],[14,t=>{const p=rtAt(dg9(t)*.93-.03);return[p[0],p[1]+4]},'hammer',2,1,{dt:.4,front:1}],[26.7,['ice',300],0,0,1,{v:420}],[38,['ice',150],'cheer',3,1]],
  th:[[-3,['ice',-120],'bucket',0,1],[11,['ice',270],'bucket',0,1,{v:420}],[14.6,t=>{const p=rtAt(max(0,dg9(t)*.93-.2));return[p[0],p[1]+4]},'shovel',2,1,{dt:.4,front:1}],[26.8,['ice',250],0,0,1,{v:420}],[28.4,['ice',250],'tug',2,1],[30,['ice',200],'wave',3,1],[38,['ice',100],'cheer',3,1]],
  br:[[-3,t=>[kx9(t)+92,2285],'push',2,-1],[7.2,['gem',-400],'cheer',3,-1]],in:[[-3,t=>[kx9(t)+146,2285],'push',2,-1],[7.3,['gem',-340],'wave',3,-1]],
  za:[[-3,['bone',300],0,1,1],[9,['bone',290],'scope',1,1],[12.4,['ice',60],0,1,1,{v:420}],[26.6,['ice',190],'push',2,1],[28,['ice',190],'cheer',2,1],[38,['ice',50],'cheer',3,1]],vn:[[-3,['bone',240],'lamp',1,1],[12.8,['ice',120],'lamp',1,1,{v:420}],[38,['ice',0],'lamp',3,1]],us:[[-3,['bone',180],'shovel',1,1],[13,['ice',-20],0,1,1,{v:420}],[38,['ice',-50],'cheer',3,1]],ca:[[-3,['ice',400],'ice',0,1],[10,['ice',-60],0,0,1],[35.6,['ice',430],0,2,1,{v:460}],[36.4,['ice',400],'push',2,1],[38.6,['ice',410],'cheer',3,-1]],it:[[-3,'pot',0,0],[39,['ice',-110],'tray',3,1]]},
 zeds:()=>[0,1,2].map(i=>pz([0,3,1][i],[[33.6+.25*i,880+60*i,1352],[34.8+.25*i,700-34*i,1352,'swing',1.4],[35.5+.2*i,640,1352,'look'],[36.2+.25*i,rtAt(.8-.16*i)[0],rtAt(.8-.16*i)[1]+30,'daze',1,'fall']],{sd:i*5,t0:33.6+.25*i,d:-1})),
 raid:[{f:'bone',s:-1,n:7,from:-14,gap:.2,mix:[0,3,1,2]},{f:'bone',s:1,n:8,from:-14,gap:.2,W:t=>t<34.6?784:704,mix:[3,0,1,2,0]},{f:'ice',s:1,n:6,from:-14,gap:.2},{f:'ice',s:-1,n:6,from:-14,gap:.2},{f:'rail',s:1,n:5,from:-14},{f:'rail',s:-1,n:5,from:-14}],
 zap:[[16.4,'ice',1,3],[22,'bone',-1,3],[40,'ice',1,4],[41.4,'ice',-1,3]],nogate:(k,s,t)=>k==='gem',
 lines:[[3.0,'de','My lamp is getting tired.',1.5],[5.0,'br','PUSH! He makes a good pillar.',1.5],[7.4,'vn','He holds the roof now. Good.',1.7],[10.4,'se','Shh. I hear tapping.',1.5],[12.2,'se','Three taps. Three friends.',1.6],[14.2,'th','Then we dig round.',1.4],[17.0,'kr','I can hear digging!',1.4],[18.7,'pl','So can THEY.',1.3],[21.0,'th','Left! Hard rock! Left!',1.4],[23.8,'de','The wrong side is faster.',1.6],[26.7,'se','HELLO! Going down?',1.5],[30.0,'kr','Korea first!',1.1],[31.6,'de','Is this slide INSPECTED?',1.4],[33.2,'pl','Nobody follows me!',1.2],[36.9,'ca','Cork it with snow!',1.3],[38.6,'za','Count! Everybody COUNT!',1.5],[40.3,'de','Twenty-two? No... eighteen. Correct.',1.8],[43.0,'kr','Something blinks down there.',2.0]],
 warn:[[34.8,'THEY ARE INSIDE!',0,210]],show:[[39.0,'ALL SAFE','NOBODY LEFT BEHIND']],shake:[[3.6,8],[15,5],[17.6,5],[20,5],[22,6],[26.6,10],[34.7,16],[36.4,10]],
 glowing(t){if(t<8.4)zzz(kx9(t)+60,2285-200,t,1)},
 back(t){{const x=kx9(t),mv=t>5&&t<7;push(x,2285+(mv?-3*abs(sin(t*9)):0),mv?-.05+.05*sin(t*9):0);knocks(0,0,{s:.62,wake:0,lid:S?.lv.peek9(t)??1.05,look:[.5,-.2]});pop();if(t>7&&t<7.9)dust(7,-500,2285,7,1.3,150)} // he stands on his head and is useful at last
  // the little room behind the stones
  if(t<36){push();c.beginPath();pop()}
  const u=dg9(t);if(u>0){const Q=[];for(let i=0;i<=24;i++){const p=rtAt(u*i/24);Q.push(p[0],p[1]-24)}curve(Q,K,104,.5);curve(Q,lit(ROCK.ice[0],.1),92,.5);curve(Q,'#1d4468',80,.5);if(u<1){const p=rtAt(u),q=(t*2.4)%1;dust(floor(t*2.4)/2.4,p[0],p[1],3,.7,50);for(let i=0;i<4;i++)rubble(p[0]-20-30*q*rand(i),p[1]+10+60*q*q,8+5*rand(i),i,'ice',q*8)}}
  for(const q of [3.4,4.1,4.8,9.2,9.9,10.6])ringAt(t,q,588,1290,100,8,'#ffe9a0')
  rope(0,-232,1560)},
 mid(t){const p=tb9(t);if(p){const a=t<29.2?.5-1.9*E(27.4,28.4,t):t<35.2?-1.45:-1.45+1.9*E(35.2,36.2,t);push(p[0]-(t>29?14:0),p[1],t<29.2||t>35.2?a*.55:0);tub(0,-10,{roll:t*9},1);tub(0,-10,{roll:t*9},2);pop();line(p[0]-10,p[1]-60,470,1730,K,6);line(p[0]-10,p[1]-60,470,1730,'#e8d2a0',3)}
  if(t>34.6)throwAt(t,34.7,760,1280,14,{k:'bone',v:520,a0:-3.6,a1:-1.2,fl:1345});bamAt(t,34.7,740,1290,90)
  // the cork
  if(t>36.3){const k=E(36.4,37.6,t),q=rtAt(.12);for(let i=0;i<14;i++){const u=sat((t-36.3)*2-i*.1);if(u>0)dot(mix(400,q[0]-20+50*rand(i),u),mix(1740,q[1]-40+50*rand(i+4)-i*4,u)-40*sin(u*PI),(17+9*rand(i))*k+4,'#ffffff',K,3.4)}for(let i=0;i<3;i++){const q2=rtAt(.4+.16*i);birds(q2[0],q2[1]-70,.7)}}},
 front(t){if(t<36)lite(600,1345-80,130*gone(t,35),'#ffd070',.34+.08*sin(t*9)-.1*E(20,28,t));if(t>24&&t<34.7)wallCrack(742,1290,E(20,34,t),1.1,4)},
 lamps:t=>[[610,1290,t<36?210-40*E(12,26,t):0,1,''],[rtAt(dg9(t))[0],rtAt(dg9(t))[1]-20,t>13.6?190:0,1,''],[0,2180,420,.9,''],[430,2230,t>40?170+60*sin(t*6):0,.9,'']],
 sfx:[[5.1,'n_stomp'],[5.6,'grind'],[6.3,'grind'],[7,'thud'],[3.4,'tock'],[4.1,'tock'],[4.8,'tock'],[3.7,'grind'],[9.2,'tock'],[9.9,'tock'],[10.6,'tock'],[14,'chop'],[14.9,'chop2'],[15.8,'chop'],[16.7,'chop2'],[17.6,'chop'],[18.9,'chop2'],[20,'chop'],[21,'chop2'],[22,'chop'],[23,'chop2'],[24,'chop'],[25,'chop2'],[26.6,'crash'],[27,'winch'],[28,'winch'],[30.2,'zip'],[31.7,'zip'],[33.6,'zip'],[34.7,'mega'],[35.2,'screech'],[36.4,'wind'],[37.2,'n_good'],[43,'tick'],[43.6,'tick'],[44.2,'tick']]})
// ===================== LEVEL 10 · TOO MANY DIAMONDS =====================
const FYG=2285
const gh10=t=>E(6.6,8,t)*(1-E(20.6,22.4,t)) // how strong the false ones are
const wL10=t=>keyed([[0,1500],[5.4,760],[7.6,400],[9,360],[26.9,360],[28.2,644]],t,1),wR10=t=>keyed([[0,1500],[5.6,780],[8,560],[24.8,560],[26.4,644]],t,1)
const ng10=t=>t<23?[430,0]:t<24.6?[430,0]:t<26.4?[mix(430,540,E(24.8,26.4,t)),1]:t<28.4?[mix(540,470,E(27.2,28.4,t)),.6]:[470,.3]
const t10=t=>[t<32?-999:keyed([[32,70],[34.6,70],[36.1,-120],[45,-120]],t,1),FYG,t<34.6?0:t<36.1?t*13:t>39.4&&t<41.6?t*15:0]
LV.push({num:'10',at:'gem',title:'TOO MANY DIAMONDS',L:10,dur:45,news:['tr','co'],has:5,dark:t=>.34+.22*E(20,22,t)*(1-E(28,29,t)),nogate:(k,s,t)=>k==='gem'&&t<27.9,nodeco:1,
 cam:[[0,0,2130,1.0],[3,380,2215,1.7],[5.6,0,2180,1.1],[8.4,-180,2190,1.35],[11,-140,2190,1.5],[14.4,-60,2195,1.6],[17.6,-180,2195,1.5],[20,-200,2180,1.45],[22.6,380,2205,1.8],[25,440,2200,1.55],[27,0,2170,1.05],[30.4,-60,2190,1.3],[33,40,2205,1.7],[35.4,-60,2200,1.5],[37,-110,2210,1.9],[40.4,-120,2210,2.0],[42.6,-110,2205,1.7],[45,0,2060,.84]],
 crew:{kr:[[-3,['gem',372],'wrench',0,1],[23.2,['gem',360],'wave',3,1],[26,['gem',360],'cheer',3,1],[29,'robo',0,0]],us:[[-3,['gem',-90],'hammer',0,-1],[6.4,['gem',-120],'hammer',1,-1],[10.8,['gem',-130],0,1,-1],[18.2,['gem',-160],'cheer',2,-1],[30,['gem',-60],0,0,1],[35.4,['gem',-10],'point',1,-1],[37,['gem',-40],0,0,-1],[42,['gem',-40],'cheer',3,-1]],
  vn:[[-3,['gem',-30],'lamp',0,-1],[19.8,['gem',-30],0,0,-1],[33,['gem',-220],'lamp',0,1]],jp:[[-3,'prism',0,0],[7,'prism',0,1],[20,'prism',0,2],[29,'prism',0,0],[34.9,'prism',0,1],[39,'prism',0,0]],za:[[-3,['gem',60],0,0,-1],[6.4,['gem',40],0,1,-1],[30.6,['gem',150],0,0,-1],[33.2,['gem',150],'wave',3,-1],[34.5,t=>[t10(t)[0]+98,FYG],'push',3,-1,{dt:.1}],[36.3,['gem',-20],0,1,-1],[39.6,['gem',-26],0,0,-1],[43,['gem',-30],'hug',1,-1]],
  co:[[-3,['x',0,9999]],[13.4,['gem',-54],0,0,-1,{cut:1}],[14.6,['gem',-90],'point',0,-1],[18,['gem',-90],0,0,-1],[30,['gem',-470],'crate',0,1,{v:360}]],tr:[[-3,['x',0,9999]],[13.6,['gem',50],0,0,-1,{cut:1}],[17.2,['gem',-200],'hammer',2,-1,{v:340}],[20.6,['gem',-180],'hammer',0,-1],[30,['gem',100],0,0,-1],[36.6,['gem',-210],0,0,1],[37.8,['gem',-196],'pot',0,1],[41.6,['gem',-210],'cheer',3,1]],br:[[-3,['gem',300],'cheer',1,-1]]},
 cage:t=>[0,keyed([[0,1700],[10.4,1700],[13,2279],[45,2279]],t,1),0],ride:[['co',-9,13.4,-20,{d:-1,act:'case'}],['tr',-9,13.6,20,{d:-1,act:'hammer'}]],
 raid:[{f:'gem',s:-1,n:9,from:1,gap:.2,far:500,W:wL10,mix:[4,4,0,4,1,4,2,4,0]},{f:'gem',s:1,n:8,from:1.5,gap:.2,far:500,W:wR10,mix:[4,0,4,1,4,4,2,4]},{f:'ice',s:1,n:6,from:-14,gap:.2},{f:'ice',s:-1,n:6,from:-14,gap:.2},{f:'bone',s:-1,n:6,from:-14,gap:.2}],
 zap:[[28.3,'gem',-1,5],[28.6,'gem',1,5],[31.6,'gem',-1,3],[36.9,'gem',1,3],[39.8,'gem',-1,4],[43,'gem',1,4],[43.8,'ice',-1,3]],
 tub:t=>t<32?null:t10(t),sq:t=>E(34.6,34.8,t)*(1-E(36.1,36.5,t)),
 lines:[[3.0,'kr','It blinks. It is a ROBOT.',1.5],[5.0,'kr','Give me ten minutes.',1.3],[7.2,'us','Why are there so MANY?',1.4],[10.9,'us','I hit it! It was not there!',1.6],[13.3,'co','I sell emeralds.',1.1],[14.6,'co','No shadow? Fake.',1.5],[16.5,'tr','So I hit the ones with feet.',1.6],[18.6,'vn','More light makes more of them!',1.6],[20.4,'jp','Then give it all to me.',1.5],[23.2,'kr','Good morning, Nugget.',1.5],[26.8,'jp','And now... a door.',1.4],[30.6,'za','Squeaky wants to see it too!',1.6],[35.0,'jp','STOP! My crystals!',1.2],[36.3,'us','OIL. IT.',1.1],[37.7,'tr','My grandmother’s olive oil.',1.6],[40.4,'za','She is... quiet.',1.5],[42.7,'za','I miss her already.',1.9]],rise:{za:t=>t>34&&t<37?30:0},
 warn:[[34.7,'SQUEEEAK!',0,930]],show:[[28.8,'LIGHT SHIELDS','PLUS ONE SMALL ROBOT']],shake:[[5.8,5],[25.2,8],[28.3,10],[34.8,8]],
 back(t){const [x,r]=ng10(t),on=t>23;push(x,FYG+(on?0:6),on?0:.16);nugget(0,0,{d:1,dr:on?1:0,run:r&&t<28.4?1:0});pop();if(t>5&&t<23){const q=(t*1.3)%1;sparkle(402,FYG-40,q*.5,6,'#ffe08a',.8)}},
 mid(t){ // mirrors everywhere: every zombie has friends that are not there
  // the mirrors show three more of them than there are: pale, back to front, and they never touch the floor
  const g=gh10(t);if(g>0)for(const z of S.Z){if(z.way!=='raid'||z.sq.f!=='gem'||z.j>1)continue;const p=zst(z,t),i=z.j*2+(z.sd%2),s=z.sq.s,x=s*(FW.gem-160-116*(z.j)-30*(z.sd%2))+14*sin(t*.9+i*2),y=FYG+2-16*(z.sd%2)+5*sin(t*2+i);if(abs(x)<190)continue;lite(x,y-60,90,'#bff6ff',.5*g);push(x,y);alpha(g*(.62+.16*sin(t*7+i*2)));zom(4,z.id+i,t*1.2+i*.3,i%2?'swing':'push',{d:-(p.d||1)});pop();push(x,y-62);alpha(.8*g);for(const u of [-1,1])line(-40,u*44+12*sin(t*1.3+i),40,u*44-22+12*sin(t*1.3+i),'#e8fdff',3);pop()}
  // the hammer goes straight through
  flyTo(t,9.8,.8,-120,FYG-50,-420,FYG-70,70,()=>tool('hammer',undefined,1),16);if(t>10.2&&t<10.7)ringAt(t,10.2,-250,FYG-80,80,8,'#c8fbff');
  // all the light of the room goes into one stone
  const k=E(20.4,21.6,t)*(1-E(28,28.6,t)),px=-252,py=FYG-60;if(k>0)for(const [a,b] of [[-350,FYG-190],[350,FYG-190],[-60,FYG-40]])beamLight(a,b,px,py,k*.6,12,'#dffcff');
  const o=E(26.9,27.3,t)*(1-E(29,29.6,t));if(o>0){beamLight(px,py,-600,FYG-80,o,20,'#8af4ff');beamLight(px,py,600,FYG-80,o,20,'#8af4ff')}
  if(t>34.9&&t<36.6)for(const s of [-1,1])for(const [a,b] of [[610,-60],[610,-110],[350,-250]])crk([s*a-12,FYG+b,s*a+4,FYG+b+14,s*a-8,FYG+b+30],6,'#fff');
  // oil, at last
  const p=E(37.9,38.2,t)*(1-E(39.6,39.9,t));if(t>37.4&&t<41){push(-178,FYG-74,mix(0,.9,p));poly([-12,-26,12,-26,10,10,-10,10],'#7a9a3a',K,4);line(0,-26,0,-38,K,8);line(0,-26,0,-38,GD,4);pop();if(p>0)for(let i=0;i<8;i++){const u=(t*2.2+i/8)%1;dot(-166+6*u,FYG-64+44*u*u,5*(1-.4*u),'#d8c04a',K,1.8)}}
  if(t>40&&t<44)for(let i=0;i<4;i++){const u=(t*.6+i/4)%1;star(-120+60*cos(i*2+t),FYG-70-60*u,7*(1-u),t*2+i,1)}},
 front(t){const q=t10(t);if(t>34)squeal(q[0]-36,FYG-16,SQ,420,5)},
 lamps:t=>[[ng10(t)[0],FYG-60,t>23?220:110,.9,'']],
 sfx:[[3.6,'n_hammer'],[4.4,'n_hammer'],[7,'harp'],[9.8,'n_whoosh'],[10.4,'n_glass'],[11,'winch'],[17.8,'n_bonk'],[18.6,'n_glass'],[20.4,'magic'],[21.4,'poweroff'],[23.1,'poweron'],[25,'engine'],[26,'chop2'],[26.9,'charge'],[28,'magic'],[34.7,'screech'],[35.5,'screech'],[36,'n_glass'],[38,'drip'],[38.5,'drip'],[39,'drip'],[39.8,'n_good'],[42.6,'harp']]})
// ===================== LEVEL 11 · DO NOT LICK THE WALLS =====================
const FYW=2805
const wL11=t=>keyed([[0,1500],[17,900],[20,520],[24,330],[27.6,330],[29.4,704]],t,1),wR11=t=>keyed([[0,1500],[18,900],[21,560],[25,400],[30.8,400],[32.2,704]],t,1)
const NAP=[['br',14.4],['it',15.6],['us',16.8],['vn',18.0],['th',18.8]],napX={br:-250,it:-80,us:70,vn:150,th:-170}
const isNap=(n,t)=>{const q=NAP.find(q=>q[0]===n);return q&&t>q[1]&&t<35.4}
const fan11=t=>E(26.4,27,t)*(1-E(34.4,35,t))
const zz=(x,y,t,s=1)=>{for(let i=0;i<2;i++){const q=(t*.5+i*.5)%1;push(x+18*q+8,y-50*q,0,(.7+.6*q)*s);alpha(1-q);label('z',0,0,30,'#fff',K,6,'center',F1);pop()}}
LV.push({num:'11',at:'glow',title:'DO NOT LICK THE WALLS',L:11,dur:45.5,news:['ng','fr'],has:6,dig:{glow:[8,2.2]},shaft:t=>mix(2289,2809,E(5,8.6,t)),dark:t=>.36,nogate:(k,s,t)=>k==='glow'&&(s<0?t<29.2:t<32),nogad:(k,t)=>k==='bedm'&&t<36.4,
 cam:[[0,0,2170,1.0],[3,-60,2200,1.5],[5.6,0,2420,1.1],[9.2,0,2640,.95],[11,290,2720,1.55],[13.6,0,2710,1.3],[16,-60,2720,1.45],[19.4,0,2700,1.1],[22,20,2720,1.5],[24.6,-40,2720,1.45],[27.6,0,2700,1.12],[29.6,-420,2715,1.35],[31.8,380,2715,1.3],[34,0,2690,1.0],[36.8,-170,2720,1.55],[40.6,0,2725,1.5],[43,0,2740,1.5],[45.5,0,2600,.84]],
 crew:{th:[[-3,['gem',-20],'bucket',0,1],[10,['glow',-170],0,0,1,{v:500}],[18.8,['glow',-170],0,0,1],[35.4,['glow',-300],'bucket',0,1]],us:[[-3,['gem',60],'hammer',0,-1],[9.6,['glow',70],0,0,1,{v:500}],[16.8,['glow',70],0,0,1],[35.4,['glow',60],0,1,1],[39.4,['glow',60],'tea',3,1]],br:[[-3,['gem',-120],0,3,1],[10.4,['glow',-250],0,0,-1,{v:500}],[13,['glow',-260],'wave',3,-1],[14.4,['glow',-250],0,0,1],[35.6,['glow',-250],0,1,1],[39.8,['glow',-90],'tea',3,1]],it:[[-3,['gem',-180],0,0,1],[10.8,['glow',-80],0,0,1,{v:500}],[15.6,['glow',-80],0,0,1],[35.5,['glow',-30],'tea',3,1]],vn:[[-3,['gem',120],'lamp',0,-1],[11,['glow',150],'lamp',0,1,{v:500}],[18,['glow',150],0,0,-1],[35.4,['glow',150],'lamp',0,-1]],
  fr:[[-3,['glow',330],'tea',0,-1],[13,['glow',330],'wave',0,-1],[19.4,['glow',300],0,1,1],[24,['glow',240],0,1,1],[33.6,['glow',260],'cheer',3,-1],[38.6,['glow',110],'tray',3,-1]],
  ng:[[-3,['x',0,9999]],[21.4,['glow',-10],0,0,1,{cut:1}],[23.2,['glow',-20],0,1,-1],[25.4,['glow',-40],'push',2,-1],[30,['glow',0],'push',2,1],[34.6,['glow',-10],'cheer',3,1],[40,['glow',0],'crate',0,1]],ph:[[-3,['gem',200],'tray',0,-1],[24.2,['glow',40],0,1,1,{v:520}],[26,['glow',30],'pull',2,-1],[30.2,['glow',40],'pull',2,1],[35.2,['glow',-120],0,0,-1],[36.6,'bedm',0,0]]},
 hide:(n,t)=>isNap(n,t),
 cage:t=>[0,keyed([[0,2279],[10,2279],[12,1700],[18,1700],[21.2,2799],[45,2799]],t,1),0],ride:[['ng',13,21.4,0,{m:t=>t<19?0:1,d:1}]],
 raid:[{f:'glow',s:-1,n:9,from:12,gap:.25,far:700,W:wL11,mix:[0,1,4,2,0,3,1,4,0],next:[[33.2,'rest',i=>-(780+46*i),{spr:.8}]]},{f:'glow',s:1,n:9,from:13,gap:.25,far:700,W:wR11,mix:[1,4,0,3,0,2,4,1,0],next:[[33.6,'rest',i=>780+46*i,{spr:.8}]]},{f:'gem',s:1,n:7,from:-14,gap:.2,mix:[4,0,4,1,4,2]},{f:'gem',s:-1,n:7,from:-14,gap:.2,mix:[4,1,4,0]},{f:'ice',s:1,n:5,from:-14},{f:'ice',s:-1,n:5,from:-14}],
 zap:[[4.2,'gem',-1,4],[29.6,'glow',-1,5],[32.3,'glow',1,5],[42,'gem',1,4],[43.4,'gem',-1,4]],
 lines:[[3.0,'th','It smells SWEET down there.',1.5],[4.8,'us','Sweet is never good.',1.3],[10.8,'fr','Bonjour. Do not lick the walls.',1.7],[13.0,'br','Too late!',1.0],[14.9,'fr','Blue mushrooms. Good night.',1.5],[17.0,'us','I am not slee...',1.3],[19.4,'fr','Oh. And now guests.',1.4],[21.5,'ng','Why is everybody in BED?',1.5],[23.4,'fr','Do not breathe!',1.1],[24.8,'ng','I brought a fan.',1.3],[27.4,'ph','PULL!',1.0],[29.9,'fr','Pink ones are for the door!',1.5],[33.8,'ng','Now THEY have a nap.',1.6],[36.9,'ph','The hospital is open.',1.5],[39.0,'fr','Breakfast?',1.1],[41.2,'us','Did I miss it?',1.3],[43.2,'vn','The floor is warm. Too warm.',2.0]],
 warn:[[19.0,'EVERYBODY IS ASLEEP!']],show:[[33,'BOUNCER MUSHROOMS','NOT ON THE LIST, NOT IN']],shake:[[5.4,8],[6.8,8],[8.2,10],[29.5,10],[32.2,10]],
 back(t){for(const q of [5.4,6.8,8.2])dust(q,0,mix(2289,2809,E(5,8.6,q)),8,1.3,110);if(t>7.9)for(const s of [-1,1])dust(8.2,s*260,2798,10,1.6,260);reveal('glow',()=>{
  // the picnic of somebody who knows the place
  if(t<36){push(372,FYW);poly([-60,0,60,0,50,-8,-50,-8],'#fff',K,3);for(let i=0;i<4;i++)box(-50+i*26,-8,13,7,'#e8404a');blob([-20,-10,-24,-34,24,-34,20,-10],WL,K,4,.2);curve([-16,-34,0,-56,16,-34],K,8);curve([-16,-34,0,-56,16,-34],WD,4);pop()}
  for(const [n,t0] of NAP)if(isNap(n,t)){const x=napX[n],u=E(t0,t0+.5,t);crewAt(n,x,FYW-4*u,{act:u>.4?'sleep':0,m:0,d:x<0?1:-1,tilt:0});if(u>=1)zz(x+10,FYW-62,t+x)}})},
 mid(t){ // blue sleep dust
  const k=E(12,16,t)*(1-E(33,35,t)),f=fan11(t);if(k>0)for(let i=0;i<60;i++){const s=i%2?1:-1,x0=s*(60+430*rand(i)),d=(t*.16+rand(i*3))%1,x=x0+s*f*((t*300+i*70)%700)*1,y=FYW-20-240*d+14*sin(t*1.4+i);push();alpha(k*.8*sin(d*PI));dot(x,y,5+4*rand(i+2),'#8fd8ff','#2c6590',1.8);lite(x,y,20,'#8fd8ff',.4);pop()}
  if(k>0)for(let i=0;i<7;i++){push();alpha(.25*k*(1-f));blob([-470+i*150,FYW-10,-500+i*150,FYW-90-30*sin(t+i),-400+i*150,FYW-130,-320+i*150,FYW-80,-340+i*150,FYW-8],'#5ac8ff',null,0,.5);pop()}
  // the fan of Nigeria: a wheel, four blades, two people
  if(t>24.4&&t<36.4){const x=keyed([[24.4,0],[25.4,0],[29.6,0],[36,0]],t,1),d=t<29.8?-1:1;push(x+d*64,FYW,0,d,1);for(const u of [-26,26])line(u,0,0,-74,K,11),line(u,0,0,-74,WD,5);push(6,-76,0,.55,1);dot(0,0,54,null,K,11);dot(0,0,54,null,SV,5);for(let i=0;i<4;i++){push(0,0,t*(4+34*f)+i*PI/2);blob([0,-8,24,-26,48,-14,46,10,10,8],['#3fb08a','#ffffff'][i%2],K,4,.4);pop()}dot(0,0,10,GD,K,4);pop();pop();if(f>.1)for(let i=0;i<8;i++){const q=(t*2.2+i/8)%1;push();alpha(f*(1-q)*.9);line(x+d*(120+560*q),FYW-130+i*15,x+d*(200+600*q),FYW-132+i*15,'#eafcff',5);pop()}}
  if(t>33.8)for(const z of S.Z)if(z.way==='raid'&&z.sq.f==='glow'&&z.j%2===0){const p=zst(z,t);if(p.pose==='rest')zz(p.x+20,p.y-90,t+z.sd,.9)}},
 lamps:t=>[[330,FYW-50,180,.9,'']],
 sfx:[[5,'chop'],[5.8,'chop2'],[6.6,'chop'],[7.4,'chop2'],[8.2,'crash'],[11,'harp'],[13.2,'drip'],[14.5,'n_eerie'],[15.7,'thud'],[16.9,'thud'],[18.1,'thud'],[18.9,'thud'],[19,'eerie'],[19.6,'winch'],[26.5,'engine'],[27.4,'wind'],[28.6,'wind'],[30.2,'wind'],[31.4,'wind'],[33.4,'n_eerie'],[36.7,'n_good'],[39.6,'drip'],[43.4,'n_heart'],[44.3,'n_heart']]})
// ===================== LEVEL 12 · LADY FACETS: the queen of quartz =====================
const O12=12.2,fS=.6,FY12=2285
const f12X=u=>kv([[-1.1,1300],[-.1,720],[0,700],[.5,520,0],[.62,520],[1.05,330,0],[1.2,330],[1.6,196,0],[2.5,196],[2.95,214],[3.1,170,1],[3.5,186,2],[4.0,186],[4.35,150],[5.4,150],[6.1,250],[6.5,250],[7.1,330],[12.6,330],[13.2,390],[15.4,390],[16.1,250],[16.5,250],[17.1,120],[22.4,120],[22.9,190],[25.2,190],[25.8,270],[28.6,270],[29.1,380],[29.3,380],[30.4,620],[31.5,1150]],u)
// feet: two threes, one stands while the other steps; every foot stays where it was put
const f12F=u=>{const X=f12X(u),H=[[-235,182],[-40,182],[330,182],[-165,166],[120,166],[400,166]],y0=-182*fS;return H.map(([a,v],i)=>{const g=(i%2)*.11,st=.22,k=floor((u+g)/st),f=sat(((u+g)/st-k)*1.7),p=f12X(k*st-g),b=f12X((k+1)*st-g),x=mix(p,b,f*f*(3-2*f)),l=abs(b-p)>2?sin(f*PI)*52:0;return[(x+a*fS-X)/fS,v-l]})}
const cg12=t=>{const u=t-O12;if(u<-.1)return[0,keyed([[0,1700],[3,1700],[5.4,2258],[6.6,2258],[7.6,1700],[8.6,1700],[11.4,2258]],t,1),0];if(u<3.1)return[0,2258+5*sin(u*2),.03*sin(u*1.7)];const q=u-3.1,T1=.62;return[...(q<T1?[0,mix(2258,2799,(q/T1)**2),.12*q]:[0,2799-20*abs(sin((q-T1)*10))*exp(-5*(q-T1)),.1]),1]}
const eat12=t=>E(19.2,21,t)*(1-E(41.4,43,t)) // how much of the light she has swallowed
const ng12=t=>{if(t<24.6)return[430,0,0];if(t<26)return[mix(470,500,E(24.6,26,t)),0,0];const q=t-26.25;if(q<0)return[500,0,0];if(q<.7)return[500+150*q/.7*0+260*q,-260*q+560*q*q*1.1,q*9];return[680,0,1.5]}
const sing12=t=>E(35.6,35.9,t)*(1-E(41.8,42.4,t))
const note=(x,y,s,co)=>{push(x,y,.15*sin(T*4+x),s);dot(-6,10,8,co,K,3,6);line(2,8,2,-20,K,6);line(2,8,2,-20,co,3);curve([2,-20,14,-16,14,-4],K,6);curve([2,-20,14,-16,14,-4],co,3);pop()}
LV.push({num:'12',at:'gem',title:'LADY FACETS',L:12,dur:54,news:['sa','ar'],has:6,dark:t=>.36+.3*eat12(t),off:(k,x,t)=>k==='gem'&&t>19.6&&t<42.4,
 nogate:(k,s,t)=>k==='gem'&&t>20.4,
 boss:{name:'LADY FACETS',hp:[[O12+.7,1],[36.4,1],[38.4,.72],[41.6,.45],[43.6,.45]]},
 cam:[[0,0,2160,1.0],[3.4,-60,2190,1.5],[6,-120,2195,1.6],[8.6,200,2190,1.35],[O12,330,2150,1.62],[O12+.6,330,2150,1.62],[O12+1.5,170,2145,1.72],[O12+2.5,120,2140,1.8],[O12+3.05,110,2145,1.84],[O12+3.35,60,2230,1.5],[O12+3.75,40,2420,1.22],[O12+4.1,60,2330,1.32],[O12+4.5,90,2170,1.8],[O12+5.2,90,2155,1.95],[19.4,200,2160,1.4],[21.6,260,2155,1.5],[24.6,430,2170,1.55],[26.6,440,2165,1.5],[28.4,-60,2180,1.4],[30.4,-180,2195,1.7],[33,-220,2200,1.9],[35.4,-80,2170,1.4],[38,60,2150,1.5],[41,160,2150,1.5],[43,300,2170,1.3],[45.4,-60,2190,1.4],[48.4,-160,2200,1.7],[51,0,2760,1.5],[54,0,2500,.8]],
 crew:{jp:[[-3,'prism',0,0],[O12+.4,'prism',0,1],[O12+1.0,t=>[-210-30*E(1,1.4,t-O12),FY12],0,2,1],[O12+3.0,['gem',-240],'scared',1,1],[21,['gem',-300],0,1,1],[36,['gem',-300],'cheer',2,1],[43,['gem',-260],0,0,1]],kr:[[-3,'robo',0,0],[O12-.6,['gem',-310],'wrench',1,1,{v:460}],[23.6,['gem',-290],'point',2,1],[27,['gem',-310],0,1,1],[36.3,['gem',-330],'cheer',2,1]],br:[[-3,['gem',-400],'cheer',3,1],[O12,['gem',-400],'plank',1,1],[35.8,['gem',-400],'cheer',2,1]],
  sa:[[-3,['x',0,9999]],[5.6,['gem',-50],0,0,-1,{cut:1}],[6.6,['gem',-90],'tea',0,-1],[O12+.3,['gem',-130],'tea',1,1],[36.4,['gem',-150],'cheer',2,1],[44,['gem',-120],'tea',0,1]],ar:[[-3,['x',0,9999]],[5.7,['gem',40],0,0,-1,{cut:1}],[6.8,['gem',-150],'wave',3,-1],[O12,['gem',-180],0,1,1,{v:420}],[36.6,['gem',-190],'cheer',2,1],[44.4,['gem',-170],0,0,1]],
  tr:[[-3,['glow',240],'hammer',0,-1]],ng:[[-3,['glow',430],'crate',0,1]],it:[[-3,['gem',-470],'tray',0,1],[28.6,['gem',-250],'tray',1,1],[30.4,['gem',-250],0,2,1],[33.8,['gem',-250],'cheer',2,1],[43,['gem',-230],'wave',3,1]],us:[[-3,['gem',-80],0,0,1],[9,['gem',-220],'hammer',0,1],[36.2,['gem',-220],'cheer',2,1],[45,['gem',-70],'point',0,1]],
  th:[[-3,['glow',-300],'bucket'],[O12+3.5,t=>[-300,2805-hopAt(t,O12+3.72,40)],0,1,1],[18,['glow',-170],0,1,1]],ph:[[-3,['glow',-200],0,0,1],[O12+3.4,t=>[-200-40*E(3.5,3.7,t-O12),2805-hopAt(t,O12+3.72,50)],0,1,1],[18.4,['glow',-110],'push',2,1],[49,['glow',-120],0,0,1]],
  za:[[-3,['glow',200],'tea',0,-1],[18.6,['glow',110],0,1,-1],[48,['glow',130],0,0,1],[51,['glow',130],'hug',1,1]],vn:[[-3,['gem',90],'lamp',0,1],[O12-.4,['gem',-350],'lamp',1,1,{v:520}],[36.8,['gem',-360],'cheer',2,1],[45.6,['gem',-320],'lamp',0,1]],
  fr:[[-3,['x',0,9999]],[19,['glow',-30],0,1,1,{cut:1}]],co:[[-3,['x',0,9999]],[19,['glow',34],0,1,-1,{cut:1}]]},
 cage:cg12,ride:[['sa',-9,5.6,-20,{d:-1,act:'tea'}],['ar',-9,5.7,22,{d:-1}],['fr',8,19,-20,{m:1,d:1,air:t=>t>O12+3.1&&t<O12+3.72?34*E(3.1,3.4,t-O12):hopAt(t,O12+3.72,30)}],['co',8,19,20,{m:1,d:t=>t>O12+2.4&&t<O12+3.1?1:-1,air:t=>t>O12+3.1&&t<O12+3.72?44*E(3.1,3.4,t-O12):hopAt(t,O12+3.72,40)}]],
 raid:[{f:'gem',s:-1,n:7,from:-14,gap:.2,mix:[4,0,4,3,1],W:t=>mix(644,560,E(21,23,t))+84*E(44,46,t)},{f:'gem',s:1,n:8,from:-14,gap:.2,mix:[4,4,0,4,1,4],W:t=>mix(644,720,E(10.4,11.4,t)),sd:2},{f:'glow',s:1,n:7,from:-14,gap:.2,mix:[4,1,3,0,2]},{f:'glow',s:-1,n:7,from:-14,gap:.2},{f:'ice',s:1,n:6,from:-14,gap:.2},{f:'ice',s:-1,n:6,from:-14,gap:.2}],
 zap:[[4.6,'gem',-1,4],[7.6,'gem',1,4],[27.6,'glow',-1,3],[49.6,'glow',1,4]],
 lines:[[3.2,'ar','Is there a pitch down here?',1.5],[5.0,'sa','At last. Somewhere cool.',1.5],[6.8,'kr','Everything works. I checked.',1.5],[8.8,'jp','The crystals are humming.',1.5],[10.6,'us','Why do they BOW?',1.3],[O12+.95,'fr','She is wearing our whole budget.',1.45],[O12+2.5,'co','Not the rope. Not the rope.',.85],[O12+4.35,'jp','Light only feeds her.',1.3],[19.0,'fr','The lift is now a chair.',1.5],[20.8,'jp','She is EATING the light!',1.5],[23.6,'kr','Nugget! Defend!',1.2],[26.6,'kr','...Nugget, rest.',1.1],[27.9,'jp','Light feeds her. Drills do NOTHING!',1.75,46],[29.75,'it','My glass shakes when I sing HIGH.',1.7,46],[31.5,'us','And SHE is made of glass!',1.4,46],[32.95,'it','LAAAAAA!',.95],[35.2,'us','The glass BROKE! Now ALL of us!',1.6,46],[37.4,'sa','LAAAA!',1.3],[39.0,'br','LA LA LAAAA!',1.5],[43.6,'ar','And stay out!',1.3],[45.4,'jp','She only cracked. We need LOUDER.',1.7],[47.5,'us','What is louder than THIS?',1.6],[49.8,'za','...I know somebody.',1.8]],rise:{fr:t=>t<18?-172:0,co:t=>t<18?-172:0},
 warn:[[36.35,'SHE HATES HIGH NOTES!',1,930]],shake:[[9,4],[10,4],[11,5],[O12+.5,4],[O12+1.05,4],[O12+1.6,5],[O12+3.1,14],[O12+3.72,22],[26.25,14],[33.2,6],[36.3,8],[39,8],[41.6,10]],
 back(t){const u=t-O12,[cx,cy,a]=cg12(t);if(u>=3.1){const q=u-3.1,A=[0,FY.ice-20],B=[18*sin(q*11)*exp(-1.5*q),2030-70*(1-exp(-5*q))];curve([...A,-14*sin(q*9)*exp(-q),1890,...B],K,8);curve([...A,-14*sin(q*9)*exp(-q),1890,...B],'#e8d2a0',4);const P=[cx,cy-196,cx+16*sin(q*12)*exp(-q*.4),cy-226-60*min(1,q*2),cx+30*sin(q*9)*exp(-q*.4),cy-240-40*min(1,q*2)];curve(P,K,8);curve(P,'#e8d2a0',4)}
  if(t<99){const [x,y,r]=ng12(t);push(x,FYG+y-(r?30:0),r);nugget(0,r?30:0,{d:x<480&&t>24?-1:t>24.4&&t<26.4?-1:1,dr:t>24.4&&t<26.3?1:t<O12?.4:0,run:t>24.6&&t<26?1:0});pop();if(t>27&&t<46)birds(680,FYG-80,.9)}},
 mid(t){const u=t-O12;if(u<-1.1||u>31.5)return;const tn=min(1,...[24.3,27].map(q=>.12+.88*sat(abs(t-q)/.13)));const X=f12X(u),F=f12F(u),y=FY12-182*fS,pain=sing12(t)*(t>36?1:.4),T3=36.3;
  const up=u>2.35&&u<3.75;if(up){const w=kv([[2.35,F[0]],[2.8,[-96,-400]],[2.98,[-60,-420]],[3.1,[(-14-X)/fS,-222],1],[3.26,[(-50-X)/fS,-120],2],[3.45,[(-40-X)/fS,-110]],[3.75,F[0]]],u);F[0]=w}
  // both hands over the ears
  {const e=E(36.3,36.7,t)*(1-E(41.3,41.7,t));if(e>0){F[0]=[mix(F[0][0],-92+5*sin(t*33),e),mix(F[0][1],-300,e)];F[3]=[mix(F[3][0],64+5*sin(t*35),e),mix(F[3][1],-300,e)]}}
  // the flick that ends the career of a small robot
  const v=t-25.6;if(v>0&&v<1.3){const w=kv([[0,F[2]],[.4,[300,-120]],[.55,[290,-140]],[.66,[200,120],1],[.8,[330,60],2],[1.3,F[2]]],v);F[2]=w}
  const bk=E(2.35,2.85,u)*(1-E(2.98,3.1,u));
  push(X*(1-tn),0,0,tn,1);ladyFacets(X,y+14*bk,{s:fS,d:t>24.3&&t<27?-1:1,F:t>24.3&&t<27?F.map(([a,b])=>[a,b]):F,lean:kv([[0,-.1],[1.6,-.06],[2.0,.06],[2.35,.02],[2.9,.24],[3.1,-.26,1],[3.6,-.06,2],[4.0,-.05],[4.35,-.3],[5.2,-.26],[6,-.05],[8,.14],[10.8,.14],[12,0],[15.4,0],[17,-.12],[23.6,-.1],[24.4,.2],[26,.1],[28,.22],[29,.1]],u)+.05*pain*sin(t*31),head:kv([[0,0],[1.6,0],[1.95,.24],[2.4,.1],[2.9,.16],[3.1,-.14,1],[4.0,0],[4.4,-.24],[4.7,-.1],[4.9,-.26],[5.1,-.12],[6,0],[8,.2],[10.8,.1],[14,-.1],[18,.1],[21,.14],[24,-.1],[24.5,.3],[27,.2],[29,0]],u)+.08*pain*sin(t*27),tail:kv([[2.35,0],[2.9,-.1],[3.1,.09,1],[3.6,0,2]],u),sway:kv([[0,.5],[.6,-.3],[1.05,.5],[1.3,-.3],[1.6,.5],[2,0],[3,-.3],[3.12,.7,1],[3.7,0]],u)+.5*pain*sin(t*15),
   jaw:kv([[2.9,0],[3.1,.9,1],[3.5,.2],[4.4,.1],[4.55,.9],[4.68,.3],[4.8,.9],[4.94,.3],[5.06,.9],[5.6,.2],[7.4,.9],[8.6,.9],[9.4,.1],[14,.5],[14.6,.1],[20.9,.05],[24.1,1],[29,.8]],u),brow:kv([[0,.5],[1.9,.3],[2.4,.6],[3.0,1.2],[4.3,.4],[7,.8],[12,.9],[20.8,.6],[24.1,-.6],[28,-.9]],u),lid:kv([[0,.2],[1.7,.42],[2.4,.46],[2.95,.3],[3.1,.0,1],[3.6,.3],[4.5,.5],[6,.3],[8,.1],[10,.4],[16,.4],[20.8,.3],[24.1,.0],[29,.1]],u),look:[kv([[0,-.6],[1.9,-.7],[2.5,-.8],[4,-.5],[20,-.7]],u),kv([[0,.3],[1.9,.5],[2.5,.0],[3.3,.6],[4.3,.9],[7,-.4],[10,.2]],u)],spread:kv([[0,.35],[1.6,.4],[1.95,1.12,2],[2.3,1],[4.3,1],[4.6,1.15],[7,1.3],[9,1.1],[23.8,1],[24.2,.3],[29,.2]],u),glow:1+.9*eat12(t)});pop();
  // the first cracks anybody ever saw in her
  if(t>T3){const k=E(T3,T3+.2,t),hx=X-10*fS,hy=y-290*fS;crk([hx,hy-60*fS,hx+12,hy-34*fS,hx-4,hy-14*fS,hx+8,hy+8*fS],7*k,'#ffffff');if(t>38.6)crk([X+150*fS,y-130*fS,X+120*fS,y-70*fS,X+170*fS,y-30*fS,X+130*fS,y+30*fS],9,'#ffffff');if(t>40.6)crk([X+230*fS,y-90*fS,X+240*fS,y-20*fS,X+200*fS,y+40*fS],8,'#ffffff')}
  for(const q of [T3,38.6,40.6,41.6])throwAt(t,q,X,y-(q===T3?300:60)*fS,7,{gem:LF.Q,v:420,fl:FY12,r:.6});
  for(let i=1;i<9;i++){const s=i*.22,d=abs(f12X(s)-f12X(s-.22));if(d>14)for(const j of [0,2,4])sparkle(f12X(s)+[-235,-40,330][j/2]*fS,FY12-4,u-s,5,'#ffd6ff',.8)}
  const b=E(1.62,1.72,u)*(1-E(2.3,2.45,u));if(b>0){const x0=-206,y0=FY12-34,x1=X+86*fS,y1=y-40*fS;beamLight(x0,y0,x1,y1,b*.8,15,'#fff6d0');adding(()=>{['#ff5a6a','#ffb04a','#fff27a','#6aff9a','#5ac8ff','#b07aff'].forEach((q,i)=>{const a=-1.25+i*.3+.05*sin(t*6),l=300;c.globalAlpha=.5*b;poly([x1,y1,x1+l*cos(a-.07),y1+l*sin(a-.07),x1+l*cos(a+.07),y1+l*sin(a+.07)],q)})});lite(x1,y1,70,'#ffffff',.6*b)}
  // every lamp of the room, straight into the big stone
  const e=E(19.2,20,t)*(1-E(22.6,23.4,t));if(e>0)for(const [a,z] of [[-350,FYG-190],[350,FYG-190],[-610,FYG-80],[610,FYG-80],[-250,FYG-60]])beamLight(a,z,X+150*fS,y-10*fS,e*.7,12,'#fff0ff');
  if(u>3.08&&u<3.3){const q=(u-3.08)/.22;push();alpha(1-q);blob([176,1920,96,1960,10,2036,-60,2118,0,2062,110,1990],'#ffffff',K,4,.5);pop()}
  bamAt(u,3.1,0,2042,66,'#ffd6ff');throwAt(u,3.1,0,2044,9,{gem:LF.Q,v:460,fl:FY12,r:.6});bamAt(u,3.72,0,2800,90);ringAt(u,3.72,0,2798,300,14);dust(O12+3.72,0,2805,8,1.2,190);throwAt(u,3.72,0,2798,8,{k:'glow',v:480,fl:2803,r:.7});
  bamAt(t,26.26,540,FYG-70,90);
  // the note
  if(t>32.8&&t<42.6){const all=t>35.8,who=all?['it','us','sa','ar','jp','br','kr','vn']:['it'];for(const [i,n] of who.entries()){const w=S.spot(n);if(!w)continue;for(let j=0;j<(all?2:3);j++){const q=(t*.8+j/(all?2:3)+i*.13)%1;push();alpha(1-q);note(w.x+30+(X-w.x-60)*q*.8,w.y-70-50*sin(q*5+i),1+.3*(i%2),CC[(i+j)%6]);pop()}}if(all)for(let i=0;i<3;i++){const q=(t*1.1+i/3)%1;push();alpha(.5*(1-q)*sing12(t));c.beginPath();c.arc(-240,FYG-50,80+520*q,-.5,.5);paint(null,'#ffffff',7);pop()}}
  const g=E(28.4,28.8,t)*(1-E(43,43.6,t));if(g>0){const w=S.spot('it');push(w.x+34+(t>29?1.6*sin(t*60):0),w.y-46);c.scale(1.9,1.9);if(t<34.3)poly([-12,-34,12,-34,8,-12,-8,-12],'#dff6ff',K,3);else poly([-10,-22,-4,-17,0,-23,5,-16,10,-22,8,-12,-8,-12],'#dff6ff',K,3);if(t<34.3)poly([-10,-28,10,-28,8,-13,-8,-13],'#c8304a');line(0,-12,0,2,K,3);line(-7,3,7,3,K,3.4);pop();throwAt(t,34.3,w.x+34,w.y-96,12,{gem:LF.Q,v:330,life:.9,r:.45});ringAt(t,34.3,w.x+34,w.y-96,130,9)}},
 lamps:t=>{const u=t-O12;return[[f12X(u),FY12-150,u>-.2&&u<30?330:0,.95,''],[0,cg12(t)[1]-60,210,.9,''],[-250,FYG-40,t>28?300:0,.9,'']]},
 sfx:[[3.6,'winch'],[8.8,'harp'],[9,'n_glass'],[10,'n_glass'],[11,'n_glass'],[11.4,'eerie'],[O12+.1,'n_glass'],[O12+.3,'chop'],[O12+.75,'n_glass'],[O12+.95,'chop'],[O12+1.3,'n_glass'],[O12+1.5,'chop'],[O12+1.65,'harp'],[O12+2.4,'charge'],[O12+3.02,'n_whoosh'],[O12+3.1,'n_snap'],[O12+3.12,'zip'],[O12+3.72,'crash'],[O12+4.5,'n_glass'],[O12+4.75,'harp'],[O12+5,'n_glass'],[19.4,'charge'],[20.6,'poweroff'],[24.7,'engine'],[26.25,'n_bonk'],[26.95,'crash'],[28.9,'harp'],[33,'magic'],[34.3,'n_glass'],[36,'magic'],[36.3,'n_glass'],[37.4,'magic'],[38.6,'n_glass'],[39,'magic'],[40.6,'n_glass'],[41.6,'n_glass'],[41.8,'roar2'],[42.4,'n_glass'],[42.8,'n_glass']]})
// ===================== LEVEL 13 · THE WARM FLOOR =====================
const FYE=3370
const breath=t=>5*sin(t*2.1)*E(12,15,t) // the whole floor goes up and down
const t13=t=>[0,keyed([[0,2793],[11,2793],[14.4,3370],[22,3370],[24.4,2793],[26.2,2793],[28.6,3370],[42,3370]],t,1),0,0]
const sunOn=t=>E(31.6,32.6,t)
LV.push({num:'13',at:'ember',title:'THE WARM FLOOR',L:13,dur:43,news:['au'],has:7,dig:{ember:[9,2.4]},shaft:t=>mix(2809,3374,E(5,9.6,t)),dark:t=>.4-.14*sunOn(t),sun:t=>sunOn(t),suna:t=>-.1-1.1*E(33,34,t)*(1-E(38,39,t)),nodrawsun:t=>t<24,nogate:(k,s,t)=>k==='ember'&&t<(s<0?29:30),nogad:(k,t)=>k==='sun'&&t<24,
 cam:[[0,0,2690,1.0],[3,-40,2720,1.5],[5.8,0,2960,1.0],[9.8,0,3160,.95],[12,290,3280,1.55],[15.4,120,3270,1.35],[18.4,-60,3280,1.4],[21,-200,3270,1.4],[23.4,-60,3000,.95],[26,20,2800,1.1],[28.4,-200,3260,1.25],[31,-330,3280,1.7],[32.6,-240,3260,1.3],[34.4,0,2300,.44],[37.4,0,2300,.42],[39,-60,3280,1.4],[43,-120,3300,1.7]],
 crew:{us:[[-3,['glow',-60],'hammer',0,1],[11,['ember',-130],0,0,1,{v:560}],[24,['ember',-300],'hammer',0,-1],[33,['ember',-250],'cheer',3,1]],za:[[-3,['glow',40],0,0,-1],[14.5,['ember',60],0,0,1,{cut:1}],[30,['ember',40],'tea',0,-1],[38.6,['ember',-60],0,0,-1]],vn:[[-3,['glow',-170],'lamp',0,1],[11.6,['ember',-210],'lamp',0,1,{v:560}],[37.8,['ember',-170],'lamp',1,-1]],
  au:[[-3,['ember',330],'pot',0,-1],[13.4,['ember',330],'wave',3,-1],[16,['ember',330],'pot',0,-1],[20.4,['ember',-240],0,0,-1,{v:420}],[24,'sun',0,0],[36.5,['ember',-250],0,0,1],[38.6,['ember',-200],'sleep',0,1]],
  sa:[[-3,['glow',110],'tea',0,-1],[14.6,['ember',-40],'tea',0,1,{cut:1}],[19,['ember',-70],'wrench',0,-1],[28.9,['ember',-250],'wrench',0,-1],[33,['ember',-180],'cheer',3,-1]],tr:[[-3,['glow',200],'hammer',0,-1],[12.4,['ember',190],0,0,1,{v:560}],[14.4,'bellow',0,0]],
  jp:[[-3,'prism',0,0],[24,['glow',70],'lamp',0,-1,{v:560}],[28.7,['ember',-380],'hammer',0,-1,{cut:1}],[32.8,['ember',-390],'cheer',3,1]],fr:[[-3,['glow',300],'tray'],[13.4,['ember',420],'tray',0,-1,{v:560}]],ar:[[-3,['glow',420],0,0,-1],[14,['ember',520],'hammer',0,1,{v:560}]]},
 tub:t=>t13(t),tubin:[['za',11,14.5,-20,{m:1,d:1}],['sa',11,14.6,24,{m:0,d:-1,act:'tea'}],['jp',26.2,28.7,0,{m:0,d:-1,act:'lamp'}]],
 raid:[{f:'glow',s:1,n:7,from:-14,gap:.2,mix:[4,1,3,0,2]},{f:'glow',s:-1,n:7,from:-14,gap:.2,mix:[0,4,1,3]},{f:'gem',s:1,n:7,from:-14,gap:.2,mix:[4,0,4,1]},{f:'gem',s:-1,n:7,from:-14,gap:.2,mix:[4,1,4,0]},{f:'ice',s:1,n:6,from:-14},{f:'ice',s:-1,n:6,from:-14},{f:'bone',s:-1,n:6,from:-14},{f:'rail',s:1,n:6,from:-14},{f:'rail',s:-1,n:6,from:-14},{f:'mud',s:1,n:6,from:-14},{f:'mud',s:-1,n:6,from:-14},
  {f:'ember',s:-1,n:8,from:16,gap:.3,far:900,mix:[3,0,1,3,2]},{f:'ember',s:1,n:8,from:17,gap:.3,far:900,mix:[0,3,1,2,3]}],
 zap:[[4.4,'glow',-1,3],[30.2,'ember',-1,4],[31,'ember',1,4],[34.6,'glow',-1,5],[34.8,'glow',1,5],[35,'gem',-1,5],[35.1,'gem',1,5],[35.3,'ice',1,5],[35.5,'ice',-1,5],[35.7,'bone',-1,5],[35.9,'rail',1,5],[36,'rail',-1,5],[36.3,'mud',1,5],[36.4,'mud',-1,5],[41,'ember',1,4]],
 lines:[[3.0,'us','No lift. Warm floor. Good idea?',1.6],[4.9,'za','It is never a good idea.',1.5],[11.9,'au','G’day! Hungry?',1.3],[13.4,'au','No fire. The floor cooks it.',1.7],[15.8,'sa','Floors should not do that.',1.6],[17.8,'vn','It goes up... and down.',1.6],[19.9,'au','Found a sun. It is off.',1.5],[21.8,'us','It needs a lens.',1.3],[24.4,'jp','I have a lens.',1.2],[26.6,'jp','Why does she not squeak?',1.5],[28.4,'sa','Doors first. Then the sun.',1.5],[30.6,'au','Right. Everybody squint!',1.4],[37.3,'us','Seven floors. ALL ours.',1.6],[39.2,'au','Shh. It has a heartbeat.',1.9],[41.3,'za','Floors should not do THAT.',1.6]],
 warn:[],show:[[32.4,'THE SUN LAMP','BREAKFAST AT MIDNIGHT']],shake:[[5.4,8],[6.8,8],[8.4,10],[18,4],[20,4],[32,8],[38.8,5],[39.7,5],[40.6,6],[41.5,6],[42.4,7]],
 back(t){for(const q of [5.4,6.8,8.4])dust(q,0,mix(2809,3374,E(5,9.6,q)),8,1.3,110);if(t>8.9)for(const s of [-1,1])dust(9.2,s*300,3362,10,1.7,300);const [,y]=t13(t);rope(0,-232,y-90);
  if(t<37)reveal('ember',()=>{push(392,FYE);box(-44,-10,88,8,SK,K,3.4,3);for(let i=0;i<4;i++){blob([-36+i*22,-14,-30+i*22,-22,-18+i*22,-22,-14+i*22,-14],'#c8603a',K,3,.5);puff(-26+i*22,-40-20*((t+i*.4)%1),24,i,.35)}pop()})
  if(t>28.5&&t<31)for(const s of [-1,1])dust(s<0?29:30,s*740,FYE,8,1.3,120)},
 mid(t){if(t>18&&has('ember')){const q=(t*.5)%1;for(const s of [-1,1])for(let i=0;i<4;i++)puff(s*(200+150*i),FYE+6-30*q,60+30*q,i,.16*(1-q))}
  // the small sun goes up the shaft and through every floor
  const k=sunOn(t),a=E(33.2,34.2,t)*(1-E(38,38.8,t));if(a>0){beamLight(-280,FYE-90,-4,FYE-110,a,34);beamLight(0,FYE-110,0,-120,a,60);for(const f of ['glow','gem','ice','bone','rail','mud'])lite(0,FY[f]-100,420,'#ffe07a',.5*a);lite(0,-140,300,'#ffe07a',.8*a)}
  if(t>28.7&&t<31.6){push(-262,FYE-84);gems(0,10,40,3,['#8affee','#ffffff','#5ae0e8'],-PI/2,.8,3,4);pop()}
  for(const q of [38.8,39.7,40.6,41.5,42.4]){const w=t-q;if(w>0&&w<.6)for(const s of [0,.16]){const z=w-s;if(z>0){push();alpha(.6*(1-z/.6));c.beginPath();c.ellipse(-120,FYE+20,80+600*z,16+40*z,0,0,TAU);paint(null,'#ffb03a',8);pop()}}}},
 lamps:t=>[[0,t13(t)[1]-50,220,.9,''],[-330,FYE-80,sunOn(t)*620,.95,'']],
 sfx:[[5,'chop'],[5.9,'chop2'],[6.8,'chop'],[7.7,'chop2'],[8.5,'crash'],[11.2,'winch'],[13,'winch'],[16,'fire'],[18,'n_heart'],[20,'n_heart'],[22.4,'winch'],[24.5,'winch'],[26.6,'winch'],[29,'n_door'],[30,'n_door'],[31.6,'poweron'],[32.2,'charge'],[33.4,'magic'],[34.2,'mega'],[38.8,'n_heart'],[39.7,'n_heart'],[40.6,'n_heart'],[41.5,'n_heart'],[42.4,'n_heart']]})
// ===================== LEVEL 14 · ALL SEVEN DOORS =====================
// what every floor has too much of, and who needs it: [when it goes, from floor, to floor, what, who throws]
const GIVE=[[21.0,'ice','rail','snow'],[22.4,'mud','bone','pillow'],[23.8,'bone','gem','bone'],[25.2,'glow','mud','shroom'],[26.6,'gem','ice','bulb'],[28.0,'ember','glow','coal'],[29.4,'rail','ember','brick']]
const GOOD={snow(){dot(0,0,20,'#fff',K,4);dot(-6,-6,6,'#dcecff')},pillow(){blob([-26,-16,26,-16,30,16,-30,16],'#f0e0d0',K,4.6,.3);pathL([-20,0,20,0],'#e0606a',4)},bone(){curve([-24,0,24,0],K,18);curve([-24,0,24,0],CREAM,9);for(const u of [-26,26])for(const v of [-7,7])dot(u,v,9,CREAM,K,3.4)},shroom(){shroom(0,40,.62,'#ff7ab0',2)},bulb(){lite(0,0,70,'#ffe08a',.8);dot(0,-4,18,'#fff6c0',K,4);box(-8,12,16,12,SK,K,3,2)},coal(){lite(0,0,80,'#ff8a3a',.8);blob([-18,-6,-6,-18,14,-14,20,6,4,18,-16,12],'#e0582a',K,4.4,.3);dot(0,0,8,'#ffd070')},brick(){for(let i=0;i<4;i++)brick(-13+(i%2)*26,-8+floor(i/2)*15)}}
const DF=['mud','rail','bone','ice','gem','glow','ember']
const need14=(f)=>{const g=GIVE.find(g=>g[2]===f);return g?g[0]+1.1:99}
LV.push({num:'14',at:'ember',title:'ALL SEVEN DOORS',L:14,dur:51,has:7,dark:t=>.36+.3*E(44.5,46.5,t),sun:t=>.3+.7*pulse(34,35,40,42),suna:-1.2,
 cam:[[0,0,1900,.46],[3,0,1900,.5],[5.4,-150,310,1.3],[7,0,320,1.3],[7.6,300,740,1.3],[9.4,200,745,1.3],[10,-420,1230,1.3],[11.6,-360,1235,1.3],[12.2,330,1690,1.3],[13.8,260,1695,1.3],[14.4,-430,2175,1.3],[16,-360,2180,1.3],[16.6,420,2690,1.3],[18,340,2695,1.3],[18.6,-400,3250,1.2],[20,-200,3240,1.2],[21.2,0,1560,.9],[22.6,0,900,.9],[24.2,0,1800,.9],[25.6,0,1500,.74],[27,0,2020,.9],[28.4,0,3080,.9],[30.4,0,2500,.7],[32,0,3220,1.15],[33.9,0,3240,1.0],[34.45,0,3200,.86],[34.95,0,2660,.86],[35.45,0,2160,.86],[35.95,0,1670,.86],[36.4,0,1220,.86],[36.95,0,730,.86],[37.5,0,330,.86],[38.5,0,1790,.34],[40.4,0,1790,.34],[42.6,0,3240,1.2],[46,0,3300,1.5],[48.6,0,3420,1.3],[51,0,3560,1.2]],
 crew:{za:[[-3,['ember',-60],0,0,1],[19,['ember',-60],0,1,-1],[33,['ember',-70],'cheer',2,1],[41,['ember',-70],'tea',3,1],[44.4,['ember',-100],0,1,1]],vn:[[-3,['mud',-330],'lamp',0,-1],[5,['mud',-380],'push',1,-1],[32,['mud',-340],'cheer',2,-1],[41,['ember',-200],'lamp',0,1,{v:1500}],[44.4,['ember',-200],'lamp',1,1]],us:[[-3,['mud',330],'hammer',0,1],[5,['mud',380],'push',1,1],[22,['mud',80],0,2,-1,{v:500}],[23,['mud',330],'cheer',2,1]],gb:[[-3,['rail',330],'tea',0,1],[7.6,['rail',390],'wave',1,1],[29,['rail',90],0,2,-1,{v:600}],[30.6,['rail',380],'tea',0,1]],in:[[-3,['bone',-430],'scope',0,-1],[9.8,['bone',-480],'push',1,-1],[23.4,['bone',-90],0,2,1,{v:600}],[25,['bone',-460],'cheer',2,-1]],
  ca:[[-3,['ice',360],'ice',0,1],[12,['ice',430],'push',1,1],[20.6,['ice',90],'crate',2,-1,{v:600}],[22.4,['ice',420],'cheer',2,1]],jp:[[-3,'prism',0,0],[14.2,'prism',0,1],[32,'prism',0,2]],kr:[[-3,'robo',0,0],[26,['gem',90],0,2,-1,{v:600}],[27.6,'robo',0,2]],ng:[[-3,['glow',430],'crate',0,1],[16.4,['glow',560],'push',1,1],[32,['glow',500],'cheer',2,1]],fr:[[-3,['glow',200],'tray'],[24.8,['glow',90],0,2,-1,{v:600}],[26.4,['glow',300],'cheer',2,1]],au:[[-3,'sun',0,0],[18.4,'sun',0,1],[34,'sun',0,2],[44.6,'sun',0,1]],sa:[[-3,['ember',-250],'wrench'],[27.6,['ember',-90],0,2,1,{v:600}],[29.4,['ember',-250],'cheer',2,-1],[44.6,['ember',-270],0,1,1]],tr:[[-3,'bellow',0,0],[44.6,'bellow',0,1]]},
 raid:DF.flatMap((f,i)=>[1,-1].filter(s=>!(f==='bone'&&s>0)).map(s=>({f,s,n:f==='ember'||f==='glow'?10:9,from:-14,gap:.15,sd:i*3+(s>0?1:0),mix:f==='gem'?[4,0,4,3,1]:f==='glow'?[4,1,3,0,2]:f==='ember'?[3,4,0,3,2,1,4]:[0,1,2,3]}))).concat([1,-1].map(s=>({f:'top',s,n:12,from:-14,gap:.1,W:()=>150,mix:[0,1,2,3,1,0]}))),
 zap:[[34.2,'ember',-1,7],[34.35,'ember',1,7],[34.7,'glow',-1,7],[34.85,'glow',1,7],[35.2,'gem',-1,7],[35.35,'gem',1,7],[35.7,'ice',-1,7],[35.85,'ice',1,7],[36.2,'bone',-1,7],[36.7,'rail',-1,7],[36.85,'rail',1,7],[37.2,'mud',-1,7],[37.35,'mud',1,7],[39,'ember',-1,7],[39,'ember',1,7],[39.1,'glow',-1,7],[39.1,'glow',1,7],[39.2,'gem',-1,7],[39.2,'gem',1,7],[39.3,'ice',-1,7],[39.3,'ice',1,7],[39.4,'bone',-1,7],[39.5,'rail',-1,7],[39.5,'rail',1,7],[39.6,'mud',-1,7],[39.6,'mud',1,7]],
 gt:t=>({}),
 lines:[[3.0,'za','Everybody is here. EVERYBODY.',1.7],[5.3,'vn','No more bounce!',1.3],[7.7,'gb','Chompy is full!',1.3],[10.1,'in','Toothache! TOOTHACHE!',1.3],[12.3,'ca','The trumpet froze!',1.3],[14.5,'jp','My light is going out!',1.3],[16.7,'ng','He fell asleep. AGAIN.',1.3],[18.6,'au','Sun is stuck, mate!',1.3],[20.1,'za','SHARE! What have you got?',1.3],[21.6,'ca','Cold lunch for Chompy!',1.3],[23.0,'us','A pillow for the jaw!',1.2],[24.4,'in','A bone for the prism!',1.2],[25.8,'fr','Fresh bounce, going up!',1.2],[27.1,'kr','Light for the trumpet!',1.1],[28.4,'sa','Coffee for the mushroom!',1.3],[29.8,'gb','And bricks for the sun!',1.2],[32.2,'za','Ready? All of them. NOW!',1.7],[41.2,'za','Seven doors. Zero guests.',1.7],[44.6,'sa','Why is my tea falling?',1.6],[47.2,'vn','Nobody move.',1.4]],
 warn:[[34.1,'ALL SEVEN DOORS!',1,210]],shake:[[20.2,6],[34.2,10],[35.2,10],[36.2,10],[37.2,12],[39.2,20],[43.6,8],[45,10],[46.4,14],[48.2,18]],
 back(t){const y=3370;rope(0,-232,y-96);for(const u of [-1,1])gearBig(u*60,300,0,0)},
 mid(t){ // tired doors smoke a little; the help arrives, and they stand up straight
  for(const [i,f] of DF.entries()){const on=t>need14(f),t0=5+2.3*i;for(const s of [-1,1]){if(f==='bone'&&s>0)continue;const x=s*(FW[f]-20),y=FY[f];if(t>t0&&!on)for(let j=0;j<3;j++){const q=(t*.7+j/3)%1;push();alpha(.6*(1-q));dot(x+20*sin(j*3+t),y-150-50*q,9+14*q,'#8a8a9a',K,2);pop()}if(on){const q=t-need14(f);if(q<1.2)for(let j=0;j<6;j++)star(x+70*cos(j)*q,y-80+60*sin(j*2)*q-30*q,13*(1-q/1.2),t*3+j,1)}}}
  for(const [t0,a,b,w] of GIVE){const u=(t-t0)/1.1;if(u<0||u>1)continue;const ya=FY[a]-70,yb=FY[b]-60,x=26*sin(u*PI*2);push(x,mix(ya,yb,u*u*(3-2*u)),t*5,2,2);GOOD[w]();pop()}
  // every floor at once
  for(const q of [34.2,39])for(const [i,f] of DF.entries()){const w=q===39?t-39-.08*i:t-34.2-.5*i;if(w>0&&w<.7){lite(0,FY[f]-100,700,'#fff0b0',.5*(1-w/.7))}}
  // then something under the last floor takes a breath
  if(t>43){const k=E(43.4,50,t);wallCrack(-60,FYE+40,k,2.2,3);wallCrack(120,FYE+60,k,2,6);wallCrack(-330,FYE+60,k*.9,1.8,8);wallCrack(360,FYE+50,k*.9,1.8,12);for(let i=0;i<7;i++){const q=(t*.9+i/7)%1;if(t>45)rubble(-90+30*i,FYE+10+380*q*q,10+6*rand(i),i,'ember',q*6)}}},
 over(t){},
 last(t){const k=E(49.3,49.8,t);if(k>0&&t<50.7){ // two lights, far below
   push();alpha(k*.9);box(0,0,1920,1080,'#06040e');pop();const o=E(49.8,50.1,t);for(const [x,r] of [[820,44],[1080,62]]){push();dot(x,620,r,'#ffcf3a',K,6,r*.86*o);dot(x-8,614,r*.3,K,null,0,r*.5*o);lite(x,620,r*3.4,'#ffcf3a',.6*o);pop()}}},
 sfx:[[5,'n_boing'],[7.5,'n_cough'],[10,'n_bonk'],[12.2,'n_glass'],[14.4,'poweroff'],[16.6,'eerie'],[18.5,'creak'],...GIVE.flatMap(g=>[[g[0],'n_whoosh'],[g[0]+1.1,'n_good']]),[32.6,'charge'],[34.2,'mega'],[36,'boom'],[39,'mega'],[39.1,'boom'],[43.6,'grind'],[45,'grind'],[46.4,'crash'],[48.2,'boom'],[49.9,'n_heart']]})
// ===================== LEVEL MAX · THE BIG BELOW: it dug the first hole in the world, and it was still in it =====================
const O15=12,SQ0=45.2 // the staged arrival · the moment the wheel finds its voice
const bbN=t=>{const u=t-O15;if(t<SQ0+4.6)return kv([[0,[760,5300]],[1.2,[760,5000]],[2.15,[330,4130],0],[2.5,[300,4060]],[3.0,[330,4080]],[3.45,[520,4230]],[3.6,[536,4244]],[3.8,[330,3812],1],[4.0,[372,3880],2],[4.8,[392,3900]],[6.4,[470,4020]],[8.4,[420,3960]],[10.4,[400,3920]],[11.2,[560,4180]],[11.5,[572,4196]],[11.75,[318,3800],1],[12,[366,3880],2],[13.4,[420,3960]],[17,[520,4160]],[20,[440,4060]],[23,[520,4150]],[26.6,[430,3990]],[28.2,[560,4200]],[28.6,[574,4214]],[28.85,[310,3796],1],[29.1,[360,3872],2],[30.4,[392,3900]],[SQ0-O15+4.6,[384,3890]]],u)
 const v=t-SQ0;return kv([[4.6,[384,3890]],[5.4,[400,3905]],[5.9,[470,3990]],[6.5,[440,3980]],[7.0,[500,4060]],[7.8,[520,4110]],[10,[430,4060]],[12,[360,4010]],[18,[330,3990]]],v)}
const bbA=t=>{const u=t-O15;if(t<SQ0+4.6)return kv([[0,.5],[2.0,.55],[2.3,.2],[2.5,.5],[3.0,.42],[3.45,.18],[3.8,.82,1],[4.0,.66,2],[4.8,.6],[6.4,.3],[8.4,.46],[10.4,.5],[11.2,.18],[11.75,.82,1],[12,.66,2],[13.4,.4],[17,.2],[20,.34],[23,.14],[26.6,.42],[28.2,.16],[28.85,.82,1],[29.1,.66,2],[30.4,.6],[SQ0-O15+4.6,.56]],u);const v=t-SQ0;return kv([[4.6,.56],[5.4,.5],[5.9,.2],[6.2,.34],[6.5,.16],[6.7,.32],[7.0,.16],[7.8,.1],[10,.3],[12,.42],[18,.46]],v)}
const bbC=t=>{const [x,y]=bbN(t),a=bbA(t),s=sin(t*1.6),d=1300*(1-E(O15+.5,O15+2.1,t));return[[-1300,5150+d],[-520,4860+d+30*s],[260,4760+d-30*s],[860,4560+d*.8],[930,4230+d*.5+24*s],[mix(x,930,.42)+150*sin(a),mix(y,4230,.3)+150*cos(a)*.5],[x+20,y+16]]}
const BRK=i=>SQ0+5.6+(16-i)*.065 // plates burst from the neck down to the tail; the horns go last
const HBRK=SQ0+6.7,x0i=(Q,i)=>Q[i+1][0],y0i=(Q,i)=>Q[i+1][1]
const fed=t=>E(O15+8.4,O15+10,t)*(1-E(SQ0+5,SQ0+6,t)) // it drinks sunlight
const HEADB=SQ0+7.9
const beast=(t)=>{const sh=t>SQ0+4.7&&t<SQ0+6?9*sin(t*70)*E(SQ0+4.7,SQ0+5,t):0,u=t-O15,v=t-SQ0,late=v>4.6;
 const f=fed(t);if(f>0){const Q=spline(bbC(t),19);for(let i=2;i<17;i+=2)lite(x0i(Q,i),y0i(Q,i),260,'#ffd86a',.35*f)}
 bigBelow(sh,0,{C:bbC(t),ha:bbA(t),n:17,baby:t>HEADB,
  jaw:late?kv([[4.6,.25],[5.0,.2],[5.3,1],[5.9,.7],[6.3,1],[7.3,.7],[7.8,1],[8.3,.6],[9,.1],[11.6,.1],[13.4,.1],[13.7,.8],[14.3,.8],[14.7,.1]],v):kv([[1.8,.2],[2.2,.25],[2.4,1,0],[2.85,.95],[3.1,.3],[3.5,.15],[3.72,.9,1],[3.82,.3,1],[4.3,.45],[4.6,.25],[5.4,.5],[8.4,.7],[9.6,1],[10.4,.5],[11.3,.2],[11.65,.9,1],[11.77,.3,1],[12.6,.5],[13.4,1],[14.2,.9],[15,.3],[20,.2],[23,.3],[28,.2],[28.75,.9,1],[28.87,.3,1],[30,.5],[34,.4]],u)+(u>2.35&&u<2.9||u>13.4&&u<14.4?.05*sin(t*50):0),
  brow:late?kv([[4.6,1],[4.9,-.3],[5.4,-1.1],[7.3,-1.3],[9,-1.2],[12,-.9]],v):1,lid:late?kv([[4.6,.24],[5.0,-.1],[7.9,-.1],[9,-.1],[9.2,.95],[9.35,-.1],[10.4,-.1],[10.55,.95],[10.7,-.05],[13,.1],[14.6,.45],[17,1.02]],v):kv([[1.8,.3],[2.3,.1],[3.0,.28],[3.5,.36],[3.8,.1,1],[4.5,.26],[8.4,.5],[10,.3],[11.3,.36],[11.75,.1,1],[13,.24],[13.5,.08],[15,.3],[28.4,.36],[28.85,.1,1],[30,.26]],u),
  look:late?[kv([[4.6,-.7],[5.4,-.5],[7.3,.5],[8.6,-.4],[9.6,.4],[11,-.6]],v),kv([[4.6,-.5],[5.4,-.4],[7.3,.7],[9,.2],[11,-.5]],v)]:[kv([[1.8,-.5],[4.5,-.7],[17,.2],[20,-.6]],u),kv([[1.8,-.6],[4.5,-.5],[17,-.2],[20,-.6]],u)],
  ck:E(SQ0+4.9,SQ0+5.7,t),brk:i=>{const b=i>=17?HBRK:BRK(i);return t>b?1:.45*E(b-.7,b-.05,t)}})}
const wash=t=>t>32&&t<44.4
const CLEAN=[[33.0,'sa','sand'],[34.6,'it','soap'],[36.2,'ca','snow'],[37.8,'eg','brush']]
LV.push({num:'MAX',title:'THE BIG BELOW',L:15,dur:63,card:4444,has:7,hollow:1,shaft:3500,dark:t=>.4-.14*E(O15+1.7,O15+2.2,t),
 boss:{name:'THE BIG BELOW',hp:[[O15+2,1],[SQ0+5,1],[SQ0+5.5,.72],[SQ0+6.8,.1],[SQ0+7.6,0]]},sun:t=>.3+.7*E(8.6,9.2,t)*(1-E(SQ0-10,SQ0-8,t)),suna:t=>mix(-.1,.5,E(7,8.4,t)),
 cam:[[0,0,3240,1.1],[3,-40,3280,1.6],[5.6,0,3480,1.0],[7.4,-120,3280,1.4],[9.4,0,3560,.95],[11.2,60,3800,.9],[O15+.5,160,4000,.86],[O15+1.2,260,4150,.9],[O15+1.7,300,4230,.86],[O15+2.3,210,4090,.86],[O15+3.0,240,4060,.86],[O15+3.5,300,4060,.84],[O15+3.8,90,3770,.86],[O15+4.4,30,3630,1.02],[O15+5.2,0,3500,1.22],[19.4,100,3760,.82],[22.6,160,3820,.84],[O15+11.5,260,3960,.82],[O15+11.8,60,3720,.88],[25.4,160,3840,.8],[27,0,2400,.4],[28.6,0,2400,.42],[30,-20,3320,1.5],[32.4,0,3330,1.7],[35,-20,3330,1.75],[38.6,0,3340,1.6],[40.2,180,3800,.84],[O15+28.9,40,3680,.94],[42.4,0,3400,1.4],[44.6,-10,3330,1.85],[SQ0+.9,-10,3330,1.8],[SQ0+2.2,0,2300,.44],[SQ0+3.1,0,2350,.43],[SQ0+3.9,50,3690,.84],[SQ0+4.9,70,3700,.84],[SQ0+5.6,180,3800,.84],[SQ0+6.5,330,3960,.84],[SQ0+7.8,290,3960,.96],[SQ0+9.4,190,3900,1.12],[SQ0+11.8,160,3840,1.0],[SQ0+14.6,110,3760,.9],[63,100,3740,.86]],
 rise:{za:t=>t>SQ0-15&&t<SQ0+2?0:0},
 crew:{za:[[-3,['ember',-112],0,0,1],[6,['ember',-112],0,1,1],[O15+3.7,t=>[-112,FYE-hopAt(t,O15+3.8,60)],0,1,1],[O15+5,['ember',-98],0,1,1],[O15+11.6,t=>[-98,FYE-hopAt(t,O15+11.75,60)],0,1,1],[25,['ember',-98],0,2,1],[29.6,['ember',-98],'push',2,1],[31.6,['ember',-98],0,1,1],[32.8,['ember',-98],'patch',2,1],[44.4,['ember',-98],'push',2,1],[SQ0+8.2,['ember',-98],0,0,1],[SQ0+12,['ember',-98],'tea',3,1]],
  vn:[[-3,['ember',-196],'lamp',0,1],[O15+3.6,t=>[-196,FYE-hopAt(t,O15+3.8,56)],0,1,1],[O15+4.4,['ember',-184],'point',1,1],[O15+6.4,['ember',-184],'lamp',1,1],[O15+11.6,t=>[-184,FYE-hopAt(t,O15+11.75,56)],0,1,1],[25,['ember',-170],'lamp',1,1],[32.6,['ember',-160],0,1,1],[44.2,['ember',-146],'push',2,1],[SQ0+8.4,['ember',-160],'lamp',0,1],[SQ0+12,['ember',-160],'wave',3,1]],
  us:[[-3,['ember',110],0,0,-1],[O15+3.6,t=>[110+50*E(3.8,4.1,t-O15),FYE-hopAt(t,O15+3.8,64)],0,1,-1],[O15+5,['ember',150],'scared',1,-1],[30,['ember',130],0,1,-1],[32.8,['ember',112],'patch',2,-1],[44.3,['ember',112],'pull',2,-1],[SQ0+8.4,['ember',130],0,0,-1],[SQ0+12,['ember',130],'cheer',3,-1]],
  sa:[[-3,['ember',-270],'wrench',0,1],[O15+3.6,t=>[-270,FYE-hopAt(t,O15+3.8,44)],0,1,1],[O15+4.5,['ember',-262],'scared',1,1],[32.4,['ember',-214],'bucket',2,1],[34.4,['ember',-250],'cheer',2,1],[SQ0+9,['ember',-230],'tea',0,1]],tr:[[-3,['ember',210],'bucket',0,-1],[O15+3.6,t=>[210+20*E(3.8,4,t-O15),FYE-hopAt(t,O15+3.8,48)],0,1,-1],[O15+4.5,['ember',232],'scared',1,-1],[31,['ember',200],0,0,-1],[44,['ember',180],'cheer',2,-1]],
  au:[[-3,'sun',0,0],[20,'sun',0,2],[27,'sun',0,1],[SQ0+9,'sun',0,0]],it:[[-3,'pot',0,0],[30.6,['ember',176],'bucket',2,-1,{v:1400}],[44,['ember',240],'cheer',2,-1]],ca:[[-3,['ice',300],'ice'],[31,['ember',-300],'crate',2,1,{v:1400}],[44,['ember',-310],'cheer',2,1]],eg:[[-3,['bone',-380],'brush'],[32,['ember',62],0,0,-1,{v:1600}],[36.8,['ember',62],'brush',2,-1],[44,['ember',290],'cheer',2,-1]],
  gb:[[-3,['gem',120],'tea',0,1]],de:[[-3,['ember',640],'wrench',2,1],[28.6,['ember',420],0,1,-1]],kr:[[-3,'robo']],jp:[[-3,'prism']]},
 nobridge:(k,t)=>k==='ember'&&t>O15+28.87&&t<SQ0+11.6,
 raid:DF.flatMap((f,i)=>[1,-1].filter(s=>!(f==='bone'&&s>0)).map(s=>({f,s,n:f==='ember'?9:8,from:-14,gap:.15,sd:i*3+(s>0?1:0),until:O15+14.2+.12*(7-i),how:'go',out:s,spr:.9,mix:f==='gem'?[4,0,4,3,1]:f==='glow'?[4,1,3,0,2]:f==='ember'?[3,4,0,3,2,1,4]:[0,1,2,3]}))).concat([1,-1].map(s=>({f:'top',s,n:12,from:-14,gap:.1,W:()=>150,until:O15+15.6,how:'go',out:s,spr:1}))),
 zap:[[4.8,'ember',-1,4],[7,'ember',1,4],[20.4,'ember',-1,5],[21.4,'ember',1,5]],
 lines:[[3.0,'sa','My tea is at the bottom now.',1.5],[4.8,'za','We have a bottom?',1.2],[6.6,'au','I will light it up.',1.4],[9.6,'vn','There are two lights already.',1.6],[O15+4.0,'vn','That is not a floor.',1.3],[O15+5.8,'au','More sun! FULL sun!',1.4],[20.2,'us','It is... drinking it?',1.4],[22.0,'au','Oops.',1.0],[24.75,'it','Our singing only CRACKED the lady.',1.8,46],[26.7,'jp','We need something LOUDER.',1.6,46],[28.45,'za','I know somebody VERY loud.',1.6,46],[30.2,'za','Squeaky! Crack his shell!',1.3,46],[31.9,'us','No squeak. We OILED her!',1.3,46],[33.25,'vn','Then wash it OFF!',.95,46],[34.2,'sa','Sand!',.9],[35.7,'it','Soap!',.9],[37.2,'ca','Snow!',.9],[38.7,'eg','And a brush.',1.0],[43.3,'za','Please, old girl.',1.5],[SQ0+.55,'us','LOUDER!',.9],[SQ0+8.7,'vn','It is... a BABY.',1.4],[SQ0+10.4,'za','We woke somebody up.',1.6],[SQ0+12.6,'za','Shhh. Sleep.',1.4],[SQ0+15.2,'us','Can we KEEP it?',1.8]],
 warn:[[SQ0+2.1,'SQUEEEEEEAK!',0,930],[SQ0+6.9,'THE SHELL BROKE!',1,930]],shake:[[1.5,5],[10.8,6],[O15+.9,6],[O15+1.5,8],[O15+2.3,16],[O15+3.8,26],[O15+4.1,10],[O15+11.75,26],[O15+13.5,16],[O15+28.85,26],[SQ0+1.6,6],[SQ0+2.4,10],[SQ0+5.7,10],[SQ0+6.1,14],[SQ0+6.7,16],[SQ0+7.9,12]],
 tub:t=>{const jm=hopAt(t,O15+3.8,30,.4)+hopAt(t,O15+11.75,34,.4)+hopAt(t,O15+28.85,40,.45);return[4,FYE-jm,t>29.8&&t<31.2?t*12:t>44.5&&t<SQ0+6?t*(t>SQ0+1?16:6):0,.16*[O15+3.8,O15+11.75,O15+28.85].reduce((a,q)=>a+(t>q&&t<q+.6?exp(-6*(t-q))*sin((t-q)*22):0),0)]},
 sq:t=>.25*E(SQ0,SQ0+.1,t)*(1-E(SQ0+.5,SQ0+.6,t))+E(SQ0+1.5,SQ0+2.1,t)*(1-E(SQ0+6.6,SQ0+7.2,t)),
 glowing(t){if(t>SQ0+13.6){const [x,y]=bbN(t);zzz(x-250,y-210,t,1.5)}},
 back(t){const y=FYE;rope(0,-232,y-96);rails('ember',-250,-90);
  const o=E(9.2,9.6,t)*(1-E(O15+1.02,O15+1.14,t));if(o>0)for(const [u,v,r] of [[-60,-150,30],[40,-120,44]])EYE(300+u,4250+v+60*(1-E(O15+.5,O15+1.1,t)),r,'#ffcf3a',[-.3,-.6],o*(t%2.3<.12?.1:1));
  const s=E(8.6,9.2,t)*(1-E(SQ0-10,SQ0-8,t));if(s>0){const [x,yy]=bbN(t),hit=t>O15+5.6&&t<O15+20;const tx=hit?x-120:60,ty=hit?yy-90:4240;beamLight(-290,y-90,-6,y-110,s,26);beamLight(0,y-110,0,3500,s,46);beamLight(0,3500,tx,ty,s*.8,hit?60:44)}
  if(t>O15+.9)beast(t);if(!(t>O15+28.87&&t<SQ0+11.6))box(-120,y-6,240,16,vert(y-6,16,WL,WDN),K,4.6,4);rails('ember',-118,118)},
 mid(t){const I=[0,3500];for(const q of [3.8,11.75,28.85].map(v=>v+O15)){bamAt(t,q,I[0]-10,I[1]+14,170);ringAt(t,q,I[0],I[1],560,24);throwAt(t,q,I[0],I[1]+10,18,{k:'ember',v:900,a0:.1,a1:3.0,life:1.6,r:1.3});dust(q,0,3510,9,1.8,260)}
  if(t>O15+3.8){const k=E(O15+3.8,O15+3.95,t);wallCrack(-250,3474,k,1.5,4);wallCrack(250,3474,k,1.5,8);wallCrack(-90,3420,k*.8,1.1,5);wallCrack(96,3424,k*.8,-1.1,7)}
  for(const q0 of [O15+3.85,O15+11.8,O15+28.9])for(let i=0;i<5;i++){const q=t-q0-i*.16;if(q>0&&q<1.15){push((i%2?70:-60)+i*10,3420+560*q*q,q*5+i);crate(0,18,44);pop()}}
  // it roars, and even the other side goes home
  for(const q of [O15+2.35,O15+13.4])for(let i=0;i<3;i++){const [x,y]=bbN(t),w=t-q-.18*i;if(w>0&&w<.8){push();alpha(.7*(1-w/.8));c.beginPath();c.ellipse(x-240,y-170,80+700*w,60+560*w,0,0,TAU);paint(null,'#ffd9a0',14);pop()}}
  // washing day
  if(wash(t)){for(const [q,n,w] of CLEAN){const a=S.spot(n);if(a&&w!=='brush')for(let i=0;i<14;i++){const u=(t-q-i*.05)/.5;if(u>0&&u<1){const x=mix(a.x,-36+16*sin(i),u),y=mix(a.y-50,FYE-20,u)-70*sin(u*PI);dot(x,y,w==='soap'?10+6*rand(i):7,w==='sand'?'#f0cf8c':w==='soap'?'#dff6ff':'#ffffff',K,2)}}}
   for(let i=0;i<12;i++){const u=(t*.8+i/12)%1;push();alpha((1-u)*.9*E(34.8,35.6,t));dot(-70+150*rand(i)+10*sin(t*3+i),FYE-14-90*u,6+10*rand(i+3),'#eafcff','#5aa8d8',2.4);pop()}}
  // green oil on both wheels, less and less of it
  {const o=E(29,29.3,t)*(1-E(33.4,42,t));if(o>.02)for(const s of [-1,1]){const x=s*40-2,y=FYE-20;push(x,y);alpha(min(1,o*1.6));blob([-20,-12,0,-22,20,-12,18,8,8,22,2,8,-8,20,-18,8],'#a8b83a',K,3.4,.5);dot(-7,-9,4,'#eaf27a');for(let i=0;i<3;i++){const q=(t*.9+i/3)%1;dot(-10+10*i,14+34*q*q,4.6*(1-q*.4),'#a8b83a',K,2)}pop()}}
  if(t>42&&t<44.4){const u=(t-42)/2.4;star(-36,FYE-30,18*sin(u*PI),t*2,1)}
  // the shell comes off
  if(t>SQ0+5.6){const Q=spline(bbC(t),19);for(let i=0;i<17;i++){const b=BRK(i);if(t>b&&t<b+1.5){const [x,y]=spline(bbC(b),19)[i+1];throwAt(t,b,x,y-40,5,{gem:i%2?BB.O:BB.U,v:760,life:1.4,r:1.9});throwAt(t,b+.01,x,y,4,{k:'deep',v:560,life:1.4,r:1.8});ringAt(t,b,x,y,210,12,'#c8fff0')}if(t>b-.02&&t<b+.5)lite(x0i(Q,i),y0i(Q,i),170,'#a8ffe8',.3*(1-E(b,b+.5,t)))}}
},
 front(t){if(t>HBRK&&t<HBRK+1){const [x,y]=bbN(HBRK);throwAt(t,HBRK,x+70,y-190,9,{gem:BB.U,v:820,life:1.2,r:2.4});throwAt(t,HBRK,x+150,y-80,7,{gem:BB.O,v:820,life:1.2,r:2.4});throwAt(t,HBRK,x-300,y-170,5,{gem:BB.O,v:640,life:1.2,r:1.7});ringAt(t,HBRK,x-20,y-120,420,20,'#c8fff0')}
   if(t>HEADB&&t<HEADB+1.3){const [x,y]=bbN(HEADB);throwAt(t,HEADB,x-200,y-90,16,{k:'deep',v:820,a0:-3.3,a1:.2,life:1.3,r:2.3});throwAt(t,HEADB,x-160,y-60,8,{gem:BB.R5,v:700,life:1.3,r:2.2});ringAt(t,HEADB,x-170,y-60,420,18,'#c8fff0');bamAt(t,HEADB,x-180,y-60,240,'#eafff2')}
  const big=t>SQ0+1.5;squeal(-36,FYE-16,SQ,big?900:150,big?6:2);
  // every door sings along, floor after floor
  if(big&&t<SQ0+7)for(const [i,f] of DF.entries()){const k=SQ*E(SQ0+1.6+.16*(6-i),SQ0+2+.16*(6-i),t);if(k>0)for(const s of [-1,1])if(!(f==='bone'&&s>0))squeal(s*(FW[f]-30),FY[f]-80,k*.9,420,3)}},
 lamps:t=>{const [x,y]=bbN(t);return[[x-200,y-60,620,t>O15+1.6?E(O15+1.6,O15+2.1,t)*.95:0,''],[820,4400,620,.75*E(O15+1.2,O15+2,t),''],[0,3400,420,.95,''],[0,3560,360,.8*E(O15+3.6,O15+3.9,t),''],[60,4240,t>8.8&&t<O15+2?420:0,.5,'']]},
 sfx:[[1.5,'grind'],[8.6,'poweron'],[9.4,'n_heart'],[10.3,'n_heart'],[11.2,'n_heart'],[O15,'n_heart'],[O15+1.2,'eerie'],[O15+1.5,'grind'],[O15+1.9,'grind'],[O15+2.35,'roar'],[O15+3.3,'charge'],[O15+3.72,'n_whoosh'],[O15+3.8,'mega'],[O15+3.82,'boom'],[O15+4.1,'crash'],[O15+6,'charge'],[O15+8.4,'charge'],[O15+9.6,'roar2'],[O15+11.3,'charge'],[O15+11.75,'mega'],[O15+12,'crash'],[O15+13.4,'roar'],[O15+14.2,'n_swarm'],[O15+15.4,'n_swarm'],[30,'n_whoosh'],[33,'shaker'],[34.6,'splash'],[36.2,'n_whoosh'],[37.8,'shaker'],[38.6,'shaker'],[O15+28.4,'charge'],[O15+28.85,'boom'],[O15+29.1,'crash'],[SQ0,'n_bonk'],[SQ0+.1,'creak'],[SQ0+1.5,'screech'],[SQ0+2.1,'screech'],[SQ0+2.7,'screech'],[SQ0+3.3,'screech'],[SQ0+3.9,'screech'],[SQ0+4.5,'screech'],[SQ0+5.1,'screech'],[SQ0+5.3,'roar2'],[SQ0+5.6,'n_glass'],[SQ0+5.8,'n_glass'],[SQ0+6,'crash'],[SQ0+6.2,'n_glass'],[SQ0+6.4,'boom'],[SQ0+6.7,'n_glass'],[SQ0+6.8,'mega'],[SQ0+7.9,'n_pop2'],[SQ0+7.95,'crash'],[SQ0+8.2,'harp'],[SQ0+10.4,'harp'],[SQ0+12,'n_heart'],[SQ0+15,'win']]})
// ===================== After the last level: twenty-five cups of tea =====================
const YE=4470,ENDX=[-640,-566,-492,-418,-344,-270,-196,-122,122,196,270,344]
const seat=i=>i<12?[ENDX[i],YE]:i<24?[ENDX[i-12]+(i<20?34:-34),YE-76]:[0,YE]
const EORD=['vn','us','gb','pl','de','ph','in','eg','it','ca','jp','mx','id','kr','br','se','th','tr','co','ng','fr','sa','ar','au']
LV.push({num:'MAX',title:'THE DEEP MINE FORTRESS',L:16,dur:27,nocard:1,noopen:0,hudT:.6,has:7,hollow:1,shaft:3500,dark:t=>.26,nozk:1,only:ALL.slice(),count:25,wrap:0,at:'deep',
 cam:[[0,-60,4330,1.16],[3,-40,4320,1.1],[7.4,40,4250,.95],[11,330,4230,.88],[22.6,330,4230,.88],[27,200,4180,.8]],
 crew:Object.fromEntries(EORD.map((n,i)=>{const [x,y]=seat(i),d=x<0?1:-1,A=['tea','wave','cheer','tea','clap','tea'][i%6];return[n,[[-3,['x',x,y],A==='cheer'||A==='wave'?0:A,0,d],[1.2+.07*i,['x',x,y],'cheer',3,d],[3.4+.05*i,['x',x,y],A,A==='tea'?0:3,d],[10.7,['x',x,y],0,1,d],[11.9+.03*i,['x',x,y],'cheer',2,d],[13.8,['x',x,y],A,3,d]]]})),
 tub:t=>[0,YE-76,0,.03*sin(t*1.6)],tubin:[['za',-9,99,-8,{m:t=>t<4.2?0:t<6?1:3,d:t=>t<6?1:-1,act:t=>t>6.4&&t<8?'wave':t>13?'cheer':'tea'}]],
 lines:[[1.2,'gb','Twenty-five cups of tea.',1.7],[4.5,'us','Was that the DOOR?',1.3],[6.3,'za','OCCUPIED!',1.5],[9.6,'vn','So... shall we oil her?',1.6],[11.5,'us','NO!',1.3],[11.5,'de','NO!',1.3],[11.6,'mx','NO!',1.3],[14.6,'za','Good girl, Squeaky.',1.8],[18.6,'br','Who wants to dig deeper?',1.8],[20.8,'pl','Sit down, Brazil.',1.7]],
 warn:[[3.6,'KNOCK! KNOCK!',0,930]],qr:[11,23.4,1],
 sfx:[[.4,'win'],[3.7,'n_bonk'],[4,'n_bonk'],[11.2,'n_new'],[11.6,'n_good'],[14.4,'screech'],[24,'harp']],sq:t=>.3*pulse(14.3,14.4,14.9,15.2),
 back(t){ // the old shell makes a very good roof
  {const G=[-1500,YE+86];for(let i=0;i<=30;i++)G.push(-1500+100*i,YE+86+10*sin(i*1.9));G.push(1500,YE+900,-1500,YE+900);blob(G,vert(YE+80,500,'#3c3d86','#15163c'),K,7,.3);for(let i=0;i<9;i++){const x=-980+235*i;gems(x,YE+92,34+30*rand(i+2),3,[['#3f6ad0','#7ab0ff','#22408a'],['#57e6f2','#b0f6ff','#2a8a9c'],['#8a5ad8','#c8a0ff','#4f2f90']][i%3],-PI/2,.9,i,3)}}
  {const A=[];for(let i=0;i<=24;i++){const a=PI+.06+i*(PI-.12)/24;A.push(776*cos(a)-40,YE+40+540*sin(a))}curve(A,K,74);curve(A,'#223a52',60);curve(A,'#35586e',30)}
  for(let i=0;i<15;i++){const a=PI+.16+i*(PI-.32)/14,x=780*cos(a)-40,y=YE+10+520*sin(a);push(x,y,a-PI/2+PI);cel([-62,-26,-20,-44,44,-38,66,-4,40,30,-30,34,-66,10],i%2?BB.S:BB.S2,{r:9,sh:18,hi:9,rim:'#6fe8ff',rw:4});pop();push(x*1.05,YE+10+(y-YE-10)*1.07,a+PI/2);const R=i%2?BB.O:BB.U;gem([-22,10,-26,-38,-4,-84,18,-42,24,10],R,{k:.42,sd:i+2,r:3});pop();if(i%3===1)lite(x*1.05,y-40,150,i%2?'#ffb04a':'#7ad8ff',.4)}
  const P=[];for(let i=0;i<=8;i++){const a=PI+.3+i*(PI-.6)/8;P.push(700*cos(a)-40,YE-10+420*sin(a)+(i%2?34:0))}garland(P,29,()=>1,2);
  // somebody very big, very soft, asleep behind them
  const br=sin(t*1.1),C=[[1900,4560],[1620,4440],[1220,4330],[820,4290],[560,4330],[430,4372+4*br]];bigBelow(0,0,{C,ha:-.1+.02*br,n:13,baby:1,brk:()=>1,lid:t>3.7&&t<6.6?mix(1.02,.1,pulse(3.8,4.1,6,6.5)):t>14.3&&t<16?mix(1.02,.3,pulse(14.4,14.6,15.4,15.9)):1.02,jaw:.05,look:[-.6,.3]});
  for(let i=0;i<3;i++){const q=(t*.3+i/3)%1;push(170+70*q+14*sin(q*7),4250-170*q,0,1.1+.9*q);alpha(1-q);label('z',0,0,40,'#fff',K,7,'center',F1);pop()}
  // the long table
  box(-700,YE,1110,20,vert(YE,20,WL,WD,WDN),K,5,5);for(const u of [-660,-340,-20,300])box(u,YE+20,26,60,WDN,K,4);box(-700,YE-76,1110,14,vert(YE-76,14,WL,WD,WDN),K,4,4)
  nugget(470,YE+76,{s:1.1,d:-1,dr:.2})},
 over(t){const k=E(7.6,8,t)*(1-E(23.6,24.1,t));if(k>0){push(t>10.9?700-0*t:960,0,0,1);push(mix(0,0,0),-170*(1-k));plaque(-440,150,880,128,['#2f7a7c','#174648']);label('THANK YOU FOR WATCHING!',0,194,58,'#ffe3a0',K,10,'center',F1);label('More countries. More floors. See you down there.',0,247,29,'#fff',K,6,'center',F1);pop();pop()}},
 last(t){const k=E(26,26.9,t);if(k>0){push();alpha(k);box(0,0,1920,1080,'#0a0612');pop()}}})
// ===================== The opening, same pattern in every episode =====================
// about 4 s of real trouble (never a boss) > LEVEL 1 ? > LEVEL 10 ? > LEVEL 14 ? as black shapes > LEVEL MAX ? only eyes in the dark.
// A clip is [level index, start, seconds, {cam:q=>[x,y,zoom], badge:[text,x,y,delay], sil:'#rim', title, ask:[x,y], horde:1, eyes:()=>{}}]
// the whole mine as one black shape with a bright edge: how deep it is, not what is in it
function silh(lv,t){const [x0,x1]=edgeX();box(x0,cam.y-560/cam.z,x1-x0,1120/cam.z,'#0a0612b8');const draw=()=>{c.beginPath();for(const k of FLS)if(k!=='top'&&has(k)){halfCave(k,-1);halfCave(k,1)}c.rect(-SW,-10,2*SW,SHAFT+10);c.moveTo(-120,0);c.lineTo(-40,-262);c.lineTo(40,-262);c.lineTo(120,0);c.closePath()};c.lineJoin='round';adding(()=>{for(const [w,a] of [[90,.1],[54,.16],[30,.3]]){c.globalAlpha=a;draw();c.strokeStyle=SILO;c.lineWidth=w;c.stroke()}});draw();paint(null,SILO,13);draw();c.fillStyle='#0c0508';c.fill();if(SILOZ){drawHorde(0);drawHorde(1)}}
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
// real trouble first: the wall bursts, the bathtub charges, eyes in the dark. Then four promises
{const k=L=>LV.findIndex(l=>l.L===L)+1
LV.unshift({num:'?',title:'',L:.5,dur:12.3,nohud:1,nocard:1,wrap:0,cam:[[0,0,0,1]],hook:[
 [k(9),34.35,1.5,{cam:q=>[600+10*q,1330,1.5+.12*q],badge:['THEY ARE INSIDE!',960,150,.25]}],
 [k(3),31.05,1.45,{cam:q=>[-150-150*sat(q),352,1.75]}],
 [k(7),12.0,1.25,{cam:q=>[160,1262,1.9+.16*q]}],
 [k(1),4.9,1.8,{cam:q=>[20,-108,2.0+.08*q],title:'LEVEL 1 ?',sil0:1}],
 [k(10),27.5,1.9,{cam:q=>[0,2190,1.02+.06*q],title:'LEVEL 10 ?'}],
 [k(14),37.0,2.0,{cam:q=>[0,1800+40*q,.33],title:'LEVEL 14 ?',sil:'#ffc24a',horde:1}],
 [k(15),11,2.4,{cam:q=>[300,4200,.9],title:'LEVEL MAX ?',eyes:(q,o)=>{const a=o*(1-.9*E(1.35,1.4,q)*(1-E(1.43,1.52,q)));for(const [x,r,s] of [[800,58,.2],[1090,84,-.2]])hookEye(x,520,r,a,['#fff8c8','#ffcf3a','#e0601a'],s,[-.2+.34*sin(q*1.5),.1])}}]],
 sfx:[[0,'mega'],[1.5,'screech'],[2.3,'crash'],[2.95,'eerie'],[3.4,'n_heart'],[4.2,'n_new'],[6,'n_new'],[7.9,'n_new'],[9.9,'n_heart'],[10.7,'n_heart'],[11.3,'n_heart']]})}
// ===================== The player: turns the story into pictures =====================
let S0={},START=[0],DUR=0,KB=[],bare=0,clean=0
const camKey=k=>typeof k[1]==='string'?(()=>{const p=at(k[1],0,0);return[p[0]+k[2],p[1]+k[3],k[4]]})():[k[1],k[2],k[3]]
const camAt=(ks,t)=>{let i=0;while(i<ks.length-1&&t>=ks[i+1][0])i++;const a=camKey(ks[i]);if(t<ks[0][0]||i===ks.length-1)return a;const b=camKey(ks[i+1]),u=E(ks[i][0],ks[i+1][0],t);return a.map((v,j)=>j===2?exp(mix(Math.log(v),Math.log(b[2]),u)):mix(v,b[j],u))}
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
// ---------- signs of this film: a board of old oak in a brass frame, with rivets ----------
function plaque(x,y,w,h,col=['#7a4a2a','#4a2a18']){box(x,y+6,w,h,'#0a061288',null,0,12);box(x,y,w,h,vert(y,h,GL,GD,GK),K,5,12);box(x+7,y+7,w-14,h-14,vert(y,h,...col),K,3,7);for(let i=1;i<3;i++)line(x+14,y+h*i/3,x+w-14,y+h*i/3,'#00000030',3);for(const [u,v] of [[x+14,y+14],[x+w-14,y+14],[x+14,y+h-14],[x+w-14,y+h-14]])dot(u,v,4,GL,K,1.8)}
const num=v=>String(v).replace(/\B(?=(\d{3})+$)/g,',')
function hud(lv,o){if(o<=0)return
 if(!clean){push(18,-150*(1-o));plaque(8,26,504,104);box(24,40,94,76,vert(40,76,'#fff2c4','#ffc23a'),K,3.4,8);label('LEVEL',71,56,19,'#7a2a12',null,0,'center',F1);label(lv.num,71,88,lv.num.length>2?35:48,'#c8401e',K,lv.num.length>2?4:7,'center',F1)
 c.font='33px '+F1;label(lv.title,132,63,min(33,33*360/c.measureText(lv.title).width),'#fff',K,7,'left',F1);label(S.count()+' / 25 COUNTRIES',133,101,23,GL,K,5,'left',F1);pop()
 // the depth board and the long ruler: where are we, and which floors are ours
 const y=cam.y,D=depthAt(lv.depthY?lv.depthY(T):y);push(0,-150*(1-o));plaque(1560,26,334,104);label('DEPTH',1727,54,24,GL,K,5,'center',F1);label(num(D)+' M',1727,95,46,'#fff',K,9,'center',F1);pop()
 push(170*(1-o),0);const y0=170,y1=900,X=1868,tot=4150,Y=v=>mix(y0,y1,sat(v/tot));box(X-17,y0-12,34,y1-y0+24,GK,K,4.4,10);for(const [k,a,b] of BAND){const u=Y(a),v=Y(min(b,tot));if(v>u)box(X-10,u,20,v-u,ROCK[k][0],null)}box(X-10,y0,20,y1-y0,null,K,3);for(const k of FLS){if(k==='top')continue;const on=has(k),lo=LOST[k+'+']||LOST[k];box(X-26,Y(FY[k])-4,18,8,on?(lo?'#e8404a':GL):'#4a3a34',K,2.4,2)}const m=Y(clamp(y,0,tot));push(X-30,m);poly([-34,-15,-6,-15,12,0,-6,15,-34,15],'#e8404a',K,4);dot(-18,0,6,'#fff',K,2);pop();pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(596,26,800,74,['#8a2c34','#4a141e']);label(b.name,996,51,27,'#ffe0c0',K,6,'center',F1);box(626,70,740,16,'#1a0a12',K,3,7);if(h>.005)box(628,72,736*h,12,vert(72,12,'#ffb0a0','#ff4a4a','#b0123a'),null,0,5);pop()}}}
// between two levels the folding gate of the lift slides shut in front of the camera. k 0..1 covered
function liftGate(k){if(k<=.001)return;for(const s of [-1,1]){push(s<0?0:1920,0,0,s<0?1:-1,1);const w=962*sat(k);box(0,0,w,1080,hor(0,w,'#2a1a14','#4a2e20','#2a1a14'));c.save();c.beginPath();c.rect(0,0,w,1080);c.clip();const n=6,g=w/n;for(let i=0;i<=n;i++){const x=i*g;for(let j=-1;j<8;j++){for(const q of [1,-1]){line(x,j*180+(q>0?0:180),x+g,j*180+(q>0?180:0),K,26);line(x,j*180+(q>0?0:180),x+g,j*180+(q>0?180:0),GK,15);line(x,j*180+(q>0?0:180)-4,x+g,j*180+(q>0?180:0)-4,GL,3)}}}for(let i=0;i<=n;i++){const x=i*g;line(x,0,x,1080,K,30);line(x,0,x,1080,GD,18);line(x-4,0,x-4,1080,GL,4);for(let j=0;j<7;j++)dot(x,j*180,11,SV,K,5)}c.restore();line(w,0,w,1080,K,44);line(w,0,w,1080,SK,30);line(w-7,0,w-7,1080,SV,6);pop()}}
function levelCard(lv){if(T<.5&&lv.i>0&&!lv.noopen)liftGate(1-E(.06,.5,T));if(T>2.7||lv.nocard)return;const q=sat((T-.36)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push(960,440,0,1+.6*(1-q)**2);alpha(q*f);const w=max(880,lv.title.length*46+150);for(const u of [-w/2+70,w/2-70]){line(u,-430,u,-190,K,15);line(u,-430,u,-190,'#e8d2a0',7)}plaque(-w/2,-190,w,360);label(num(lv.card??depthAt(FY[lv.at||'top']))+' METERS DOWN',0,-122,48,'#8ff0f6',K,11,'center',F1);label('LEVEL '+lv.num,0,-14,132,GL,K,24,'center',F1);label(lv.title,0,106,min(70,(w-90)/lv.title.length*1.9),'#fff',K,14,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*240,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,54,i%2?-1:1,{mood:3,ns:1,gear:'@'+n});label(NAME[n],0,54,31,'#fff',K,8,'center',F1);pop()})}
function showNew(lv){for(const [t0,text,good,wy] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t);push(960,wy??(252+(lv.boss?18:0)),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+130;poly([-w/2-26,-46,w/2+30,-52,w/2+12,46,-w/2-10,52],good?vert(-50,100,'#3fb08a','#1a6a56'):vert(-50,100,'#ff7a3a','#b8321e'),K,7);label(text,0,2,64,'#fff',K,12,'center',F1);pop()}
 for(const [t0,name,sub] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t);c.font='52px '+F1;const w=max(520,c.measureText(name).width+190);push(960,(lv.boss?216:190)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#2f7a7c','#174648']);box(-w/2+16,-30,92,sub?66:54,GL,K,3.4,8);label('NEW',-w/2+62,sub?4:-2,32,'#7a3a12',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,GL,K,5,'left',F1);pop()}
 if(lv.qr){const [t0,t1,sd]=lv.qr;if(T>t0&&T<t1){const k=E(t0,t0+.4,T)*(1-E(t1-.35,t1,T));sd<0?qrCard(26,150,k,13,-1):qrCard(1386,150,k)}}}
function talk(lv){
 for(const [t0,n,text,len,sz] of lv.lines||[]){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??54)-(p.air||0)-TV((lv.rise||{})[n],T,0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);const fs=n==='big'?56:sz||37;c.font=fs+'px '+F1;const w=c.measureText(text).width+52,bx=clean?clamp(X,w/2+232,1688-w/2):clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-50-fs/2,w,48+fs/2,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint(n==='big'?'#efe6ff':'#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],n==='big'?'#efe6ff':'#fff',K,5);box(a-14,-12,28,9,n==='big'?'#efe6ff':'#fff');label(text,0,-26-fs*.22,fs,'#2a1430',null,0,'center',F1);pop()}
}
const buried=w=>{if(!HOLLOW&&abs(w.x)<=SW&&w.y>SHAFT+44&&w.y<5000)return 1;for(const k of FLS)if(k!=='top'&&pk(k)<.55&&w.y-FY[k]<34&&w.y-FY[k]>-130&&abs(w.x)>SW-10)return 1;return 0}
// ---------- One picture ----------
const TV=(v,t,d)=>typeof v==='function'?v(t):v??d
function applyState(lv,t){T=t;L=lv.L;BUILT={top:1};const n=lv.has||0;for(let i=1;i<FLS.length;i++)BUILT[FLS[i]]=i<=n?1:0;for(const k in lv.dig||{})BUILT[k]=E(lv.dig[k][0],lv.dig[k][0]+(lv.dig[k][1]??2),t);SHAFT=TV(lv.shaft,t,n?FY[FLS[n]]+4:260);LOST=TV(lv.lost,t,L>8?{'bone+':1}:{});LOFF=lv.off?(x,y)=>{for(const k in LAMPS)if(y<FY[k]&&y>FY[k]-400)return lv.off(k,x,t);return 0}:null;DARK=TV(lv.dark,t,.34);SUNP=TV(lv.sun,t,.3);SUNA=TV(lv.suna,t,-.1);KNK=TV(lv.knk,t,0);CRANKA=TV(lv.crank,t,t*2);GT=lv.gt?.(t)||{};LIFTY=TV(lv.lift,t,0);SQ=TV(lv.sq,t,0);HOLLOW=lv.hollow||0}
function setup(i){const lv=LV[i],q=T;S={i,lv,tracks:{},Z:[],shots:[],kills:[],duels:[]};lv.duels=[]
 const crew=lv.only||ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n));S.crew=crew.filter(n=>!(lv.missing||[]).includes(n));applyState(lv,0);for(const n of S.crew)S.tracks[n]=track(n,lv);spread(lv)
 Object.assign(S,simulate(lv));lv.duels=S.duels;applyState(lv,0)
 S.count=()=>lv.count??S.crew.length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const r=rideSpot(lv,n,T);if(r)return r;const w=S.tracks[n]&&where(n);return w?{x:w.x,y:w.y,air:0}:null};T=q}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const d of S.duels){const q=T-d.t;if(q>=0&&q<.6)a+=(d.hero?7:3)*exp(-9*q)}return min(a,26)}
const gadgets=()=>{for(const k in STN){const s=STN[k];if(S.lv.nogad?.(k,T))continue;if(!seeY(FY[s[0]]-200,FY[s[0]]+20))continue;reveal(s[0],()=>{const [x,y]=stAt(k);push(x,y,0,s[3],1);THING[s[2]](k);pop()})}}
const LAMPS={mud:[[-226,-160],[372,-160]],rail:[[-328,-170],[328,-170]],bone:[[-300,-230],[300,-230]],ice:[[-250,-170],[260,-170]],gem:[[-350,-200],[350,-200],[-260,-50],[300,-50]],glow:[[-470,-150],[470,-150],[-190,-100],[190,-100]],ember:[[-540,-120],[540,-120],[-330,-90],[0,-140]]}
function lampList(lv){const o=[];for(const k in LAMPS)if(has(k)&&seeY(FY[k]-500,FY[k]+200))for(const [x,y] of LAMPS[k])if(!lv.off?.(k,x,T)&&!(LOST[k+(x>0?'+':'-')]>=.5))o.push([x,FY[k]+y,330,.95,'']);for(const k in LAMPS)if(has(k)&&seeY(FY[k]-300,FY[k]+100))for(const s of [-1,1])o.push([s*(FW[k]+120),FY[k]-60,230,.72,'']);for(const n of S.crew){const w=where(n);if(w&&seeY(w.y-100,w.y+100))o.push([w.x+w.d*30,w.y-40,120,.7,''])}return o.concat(lv.lamps?.(T)||[])}
function paint1(i,t){if(!S||S.i!==i)setup(i);const lv=S.lv;c=ctxMain;applyState(lv,t);F=round(t*60)
 const cm=HCAM||camFor(lv,t);if(!HCAM&&!lv.nozk&&cm[2]>1.1)cm[2]*=1+.1*sat((cm[2]-1.1)*5);cam={x:cm[0],y:cm[1],z:cm[2]};if(!HCAM){cam.x+=4*sin(t*.5)/cam.z;cam.y+=3*sin(t*.63+1)/cam.z;cam.z*=1+(lv.punch?.(t)||0)}
 const q=shaking(lv);surface();push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,0,cam.z);c.translate(-cam.x,-cam.y)
 strata();if(SILO){silh(lv,t);pop();return}abyss();for(const k of FLS)if(k!=='top')cave(k);lv.behind?.(t);shaft();headframe();for(const k of FLS)if(k!=='top'&&seeY(FY[k]-460,FY[k]+30))reveal(k,DECO[k]);ladderAll();drawCage(lv,t);lv.back?.(t)
 drawHorde(0);for(const k of FLS)if(k!=='top')for(const s of [-1,1])gate(k,s);gadgets()
 for(const n of S.crew){if(lv.hide?.(n,t)||inRide(lv,n,t))continue;const w=where(n);if(inFight(w)||buried(w))continue;crewBall(n,w,lv.look?.(n,t))}
 floorsFront();drawHorde(1);drawFighters();drawZaps();drawTub(lv,t);lv.mid?.(t);drawShots();grass();lv.front?.(t);pop()
 const d=DARK;if(d>0)darkness(d,lampList(lv))
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,0,cam.z);c.translate(-cam.x,-cam.y);lv.glowing?.(t);pop()
 lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((1-q*2)*.75);box(0,0,1920,1080,'#fff4e0');pop()}})
 lv.over?.(t);if(bare)return;hud(lv,(lv.nohud?0:1)*E(lv.hudT??2.2,(lv.hudT??2.2)+.4,t));showNew(lv);talk(lv);levelCard(lv);lv.last?.(t);if(lv.wrap!==0&&t>lv.dur-.42)liftGate(E(lv.dur-.42,lv.dur-.03,t))}
const evOf=(lv,i)=>{setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:[],kills:S.Z.filter(z=>z.tk>0&&z.tk<lv.dur).map(z=>[z.tk,z.how,0]).sort((a,b)=>a[0]-b[0]),duels:S.duels.map(d=>[d.t,d.mv,d.mv==='toss'?'toss':WPN[d.w].s,d.hits.length>1?d.hits[0]:0,d.hero?1:0]),build:Object.values(lv.dig||{}).map(r=>r[0]),rings:[],show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:[...(lv.sfx||[]),...(lv.zap||[]).map(q=>[q[0],ZSND[q[1]]])],knocks:(S.knocks||[]).map(k=>[k.t,k.wall&&k.tw<9?k.t+k.tw:0,k.t+.46*TFLY,k.t+k.dur-.5]),touch:(S.touch||[]).map(q=>[q[0],q[1],q[3]]),news:(lv.news||[]).length,nocard:lv.nocard}}
let HCAM=null
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1);for(const n in JOIN){const i=LV.findIndex(l=>(l.news||[]).includes(n));JOIN[n]=i<0?LV.length-2:i}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i],lv=LV[i];if(lv.hook){const [j,u,a0,h]=clipAt(lv,q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(lv,q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'deep-mine-fortress',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who]&&r.who!=='big')throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();const b=base0[i];if(q.lines)lv.lines=q.lines.map((r,k)=>{const o=b.lines[k];return[+r.at,r.who,String(r.say),...(o&&o[1]===r.who?o.slice(3):[])]});if(q.signs)lv.warn=q.signs.map((r,k)=>[+r.at,String(r.text).toUpperCase(),r.good?1:0,...(b.warn[k]?b.warn[k].slice(3):[])])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{hookev:lv.hook.map(h=>evOf(LV[h[0]],h[0])),start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0,nocard:1};return evOf(lv,i)})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}

}
