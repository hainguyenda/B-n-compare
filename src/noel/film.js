window.makeNoelFilm=async(O={})=>{
const BASE=O.base??'noel/',KS=O.scale??1;
const createCanvas=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;return el}
const {cos,sin,PI,sqrt,hypot,atan2,abs,min,max,floor,round,exp,pow}=Math,TAU=PI*2
const rand=i=>{let x=Math.imul((i*12371)|0,1597334677);x=Math.imul(x^(x>>>16),2246822519);return ((x^(x>>>13))>>>0)/4294967296}
const sat=x=>max(0,min(x,1)),ramp=(x,a,b)=>sat((x-a)/(b-a)),smooth=x=>x*x*(3-2*x),E=(a,b,t=T)=>smooth(ramp(t,a,b)),mix=(a,b,f)=>a+(b-a)*f
const vert=(y,h,...co)=>grad(0,y,0,h,...co),hor=(x,w,...co)=>grad(x,0,w,0,...co)
const K='#1b1433',gold='#ffbd27',white='#ffffff',teal='#6ff0ff',hot='#ff4038',ice='#d7eeff',I={},flags={};let c=null,T=0,F=0;const clamp=(a,l,h)=>min(h,max(l,a)),move=(a,b)=>E(a,b,T),pulse=(a,b,x,d)=>move(a,b)-move(x,d);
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
function adding(fn){const o=c.globalCompositeOperation,g=c.globalAlpha;c.globalCompositeOperation='lighter';fn();c.globalCompositeOperation=o;c.globalAlpha=g}
function glow(x,y,r,col='#ffc65a',a=1,h=r){if(a<=.004||r<=0||h<=0)return;const g=c.globalAlpha;c.globalAlpha=g*sat(a);c.drawImage(soft(col),x-r,y-h,r*2,h*2);c.globalAlpha=g}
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
function adding(fn){const o=c.globalCompositeOperation,g=c.globalAlpha;c.globalCompositeOperation='lighter';fn();c.globalCompositeOperation=o;c.globalAlpha=g}
function glow(x,y,r,col='#ffc65a',a=1,h=r){if(a<=.004||r<=0||h<=0)return;const g=c.globalAlpha;c.globalAlpha=g*sat(a);c.drawImage(soft(col),x-r,y-h,r*2,h*2);c.globalAlpha=g}
function lite(x,y,r,col,a=1,h=r){if(a>.01)adding(()=>glow(x,y,r,col,a,h))}
function tracer(x,y,l,w,rot=0,col='#ff9a1f',a=1){
 if(l<2)return
 c.save();c.translate(x,y);if(rot)c.rotate(rot);alpha(a);const t=streakTex(col);c.drawImage(t,-l,-w/2,l,w)
 c.globalCompositeOperation='lighter';c.globalAlpha*=.8;c.drawImage(t,-l,-w/2,l,w);c.restore()
}
function tinted(n,col,a){return TINT[n+col+a]??=tex(I[n].width,I[n].height,x=>{x.drawImage(I[n],0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,I[n].width,I[n].height)})}
function adding(fn){const o=c.globalCompositeOperation,g=c.globalAlpha;c.globalCompositeOperation='lighter';fn();c.globalCompositeOperation=o;c.globalAlpha=g}
function glow(x,y,r,col='#ffc65a',a=1,h=r){if(a<=.004||r<=0||h<=0)return;const g=c.globalAlpha;c.globalAlpha=g*sat(a);c.drawImage(soft(col),x-r,y-h,r*2,h*2);c.globalAlpha=g}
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
const RAW='br0 br1 cr0 cr1 ba0 ba1 bat0 bat1 dig0 dig1 ex0 ex1 ex2 ex3'.split(' ');for(let a=0;a<3;a++)for(let b=0;b<6;b++)RAW.push('z'+a+b)
await Promise.all(RAW.map(async n=>{I[n]=await load('a/'+n+'.webp')}))
// Frozen zombies: cold tint, snow lying on every upper edge
for(const n of RAW)if(!n.startsWith('ex')){const im=I[n],w=im.width,h=im.height
 const rim=tex(w,h,x=>{x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#f4fbff';x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out';x.drawImage(im,0,5);x.drawImage(im,-1,6);x.drawImage(im,1,7)})
 I[n]=tex(w,h,x=>{x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=n.startsWith('bat')?'#4aa0ff42':'#3f9dff36';x.fillRect(0,0,w,h);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e8f8ff30');g.addColorStop(.5,'#7ac4ff00');g.addColorStop(1,'#0b205870');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.9;x.drawImage(rim,0,0)})
}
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
function puff(x,y,w,rot,a,dark=0){if(a<=.01||w<1)return;const g=c.globalAlpha;c.save();c.translate(x,y);c.rotate(rot*1.7+w*.004);c.globalAlpha=g*sat(a*1.45);c.drawImage(CLOUD[dark?1:0][abs(floor(rot*3))&3],-w*.72,-w*.72,w*1.44,w*1.44);c.restore()}
function snowcap(x0,x1,y,h=9,sd=0){ // a lying drift with a soft lower edge
 const n=max(2,round((x1-x0)/26)),p=[x0-4,y+2];for(let i=0;i<=n;i++)p.push(mix(x0,x1,i/n),y-h*(.55+.5*rand(sd+i))*(i===0||i===n?.45:1));p.push(x1+4,y+2)
 for(let i=n;i>=0;i--)p.push(mix(x0,x1,i/n),y+3+(i%2?5:1)*rand(sd+i*3)*h*.16)
 blob(p,vert(y-h,h+6,'#ffffff','#f1f8ff','#b9d6f5'),K,2.2,.6)
}
function icicles(x0,x1,y,l=16,sd=0){for(let x=x0,i=0;x<x1;x+=11+7*rand(sd+i),i++){const h=l*(.35+.75*rand(sd+i*5));poly([x-4,y,x+4,y,x+.5,y+h],vert(y,h,'#f4fcff','#9ad6ff'),'#4a7fb5',1.2)}}
// ===================== The red hat everybody wears =====================
// Origin: middle of the white brim. w: brim width. d: side the tip falls to.
function hatShape(w,k,style){
 const W=w/2,h=w*.62,tx=w*(.66+.03*k),ty=-w*(.24-.05*k),dirty=style>0
 const red=dirty?['#e2503f','#b8232a','#7a1326']:['#ff6a50','#ec2430','#a30f28']
 c.beginPath();c.moveTo(-W*.94,0);c.bezierCurveTo(-W*.92,-h*.62,-W*.35,-h*1.12,w*.08,-h*1.1);c.bezierCurveTo(w*.42,-h*1.06,w*.62,-h*.78,tx+w*.06,ty-w*.02);c.lineTo(tx-w*.09,ty+w*.05);c.bezierCurveTo(w*.5,-h*.5,w*.42,-h*.56,W*.84,-h*.3);c.lineTo(W*.94,0);c.closePath()
 paint(grad(-W*.5,-h,w*.7,h,...red),K,w*.062)
 c.save();c.clip();c.beginPath();c.moveTo(w*.3,-h*1.1);c.quadraticCurveTo(w*.18,-h*.55,w*.5,-h*.36);c.lineTo(w*.9,-h*.2);c.lineTo(w*.8,-h*1.1);c.closePath();c.fillStyle='#5e071d55';c.fill();curve([w*.06,-h*1.04,w*.13,-h*.66,w*.3,-h*.42],'#7d0a2055',w*.03);curve([-W*.66,-h*.34,-W*.42,-h*.78,-W*.02,-h*.96],'#ffb09a99',w*.05);if(dirty){box(-w*.2,-h*.62,w*.17,w*.15,'#8b3f2e','#4a1a1a',w*.02);line(-w*.24,-h*.52,-w*.17,-h*.5,'#e8c9a0',w*.02);line(-w*.08,-h*.64,-w*.02,-h*.6,'#e8c9a0',w*.02)}c.restore()
 if(style===2)for(let i=0;i<4;i++)poly([-W*.7+i*W*.42,0,-W*.5+i*W*.42,0,-W*.6+i*W*.42,w*(.16+.1*(i%2))],'#c9efff','#4a7fb5',w*.02)
 // brim: one thick roll of fur
 c.beginPath();const n=8,A=W*1.08,at=(i)=>[mix(-A,A,i/n),.035*w*cos((i/n-.5)*PI)];c.moveTo(-A,-w*.05);for(let i=0;i<n;i++){const [a]=at(i),[b]=at(i+1);c.quadraticCurveTo((a+b)/2,-w*.185-w*.03*sin((i+.5)/n*PI),b,-w*.085)}
 c.quadraticCurveTo(A+w*.07,w*.02,A,w*.09);for(let i=n-1;i>=0;i--){const [a]=at(i+1),[b]=at(i);c.quadraticCurveTo((a+b)/2,w*.175+w*.02*(i%2),b,w*.085)}c.quadraticCurveTo(-A-w*.07,w*.02,-A,-w*.05);c.closePath()
 paint(vert(-w*.16,w*.32,'#ffffff',dirty?'#e4edf1':'#fbfdff',dirty?'#9fb3c4':'#b4cbe6'),K,w*.055)
 dot(tx,ty+w*.045,w*.125,radial(tx,ty+w*.045,w*.13,'#ffffff',dirty?'#e2eaf0':'#f4f9ff',dirty?'#92a8bd':'#a9c3e2'),K,w*.05)
}
const HATS={}
function hat(x,y,w,d=1,sway=0,style=0,rot=0){ // sway -1..1
 const k=clamp(round(sway*3)+3,0,6),key=style+'_'+k,q=HATS[key]??=(()=>{const v=createCanvas(400,280),o=c;c=v.getContext('2d');init();c.translate(150,190);hatShape(150,(k-3)/1.5,style);c=o;return v})()
 push(x,y,rot,w/150*d,w/150);c.drawImage(q,-150,-190);pop()
}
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
 hat(-d*1.2,-12.6,30,-d,(o.sway??0)+.5*sin(T*2.6+sd)+run*.8*sin(step*2),0,-d*.05)
 pop()
}
// ===================== Presents and hand tools =====================
const PAPER=[['#e8323c','#ffd24a'],['#2fa866','#fff3d8'],['#3c7ff0','#ffe27a'],['#fff3e0','#e8323c'],['#a24ae0','#7ff0ff'],['#ffb52e','#c9243c'],['#23b8c4','#ffffff']]
function gift(x,y,s,i=0,rot=0,hh=0){ // origin: middle of its floor
 const [a,b]=PAPER[abs(i)%7],h=s*(hh||.72+.3*rand(i+3)),w=s
 push(x,y,rot);box(-w/2,-h,w,h,a,K,max(1.3,s*.07),s*.06);box(-w/2+1,-h*.24,w-2,h*.22,'#1b143330');box(-s*.09,-h,s*.18,h,b);box(-w/2+1,-h*.62,w-2,s*.15,b);box(-w*.54,-h-s*.02,w*1.08,h*.24,a,K,max(1.3,s*.07),s*.05);box(-s*.09,-h,s*.18,h*.22,b)
 for(const d of [-1,1])blob([0,-h,d*s*.2,-h-s*.26,d*s*.34,-h-s*.12,d*s*.2,-h+s*.02],b,K,max(1.1,s*.055));dot(0,-h-s*.02,s*.08,b,K,max(1,s*.05));box(-w*.44,-h*.7,s*.09,h*.5,'#ffffff3d');pop()
}
let candleGlow=1
function candle(x,y,h=20,on=1){box(x-3.4,y-h,6.8,h,hor(x-4,8,'#fff8e8','#e2cfae'),K,1.5,1.5);if(on>.05){const f=1+.14*sin(T*17+x);push();alpha(on);lite(x,y-h-6,h*2.4,'#ffa63c',.55*candleGlow);blob([x,y-h-13*f,x+3.6,y-h-5,x,y-h-1,x-3.6,y-h-5],'#ffd35a','#ff8a1e',1.4);dot(x,y-h-4,1.7,'#fff');pop()}}
function lantern(x,y,s=1,on=1){push(x,y,.08*sin(T*2+x),s);line(0,-22,0,-17,K,2.4);poly([-8,-16,8,-16,5,-20,-5,-20],'#c9243c',K,1.8);box(-7,-16,14,17,on>.1?'#ffdf8a':'#46506e',K,2,2);line(0,-16,0,1,'#8a4a1e',1.6);box(-9,0,18,4,'#c9243c',K,1.8,1);pop();if(on>.1)lite(x,y-8*s,44*s,'#ffb347',.6*on)}
function candy(x,y,h,w=9,d=1,rot=0){push(x,y,rot,d,1);const go=(col,l)=>{c.beginPath();c.moveTo(0,0);c.lineTo(0,-h+h*.2);c.arc(h*.17,-h+h*.2,h*.17,PI,TAU+.35);paint(null,col,l)};go(K,w+5);go('#fff',w);c.save();c.setLineDash([w*.9,w*.9]);c.lineCap='butt';go('#e8263a',w);c.restore();line(-w*.22,-2,-w*.22,-h+h*.2,'#ffffff88',w*.16);pop()}
// What a ball holds in front of itself. (0,0) = ball centre, facing right.
function tool(a,q,sd=0){
 if(a==='hammer'){const s=abs(sin(T*7+sd));push(16,2,-1.1+1.35*s);box(-2,-20,4.4,24,'#a0622e',K,1.6,1);box(-8,-28,17,10,'#8b97b0',K,2,2);pop();if(s>.93)sparkle(31,13,.05+.2*rand(F+sd),5)}
 else if(a==='wrench'){push(15,2,.5*sin(T*5+sd)-.4);box(-2.4,-20,5,24,'#a9b6cc',K,1.8,2);dot(0,-22,6,'#a9b6cc',K,1.8);dot(0,-25,3,K);pop()}
 else if(a==='gift'){gift(0,-24+2*sin(T*9+sd),25,sd)}
 else if(a==='giftf'){gift(24,16,23,sd)}
 else if(a==='log'){push(0,-24,.1*sin(T*7));box(-19,-6,38,12,'#8a5228',K,2,5);dot(19,0,5,'#e0b070',K,1.8,6);pop()}
 else if(a==='bucket'){push(20,6,.15*sin(T*6));poly([-9,-9,9,-9,6,9,-6,9],'#9fb2cc',K,2);dot(0,-9,9,'#7fd4ff',K,1.8,3);wire(-9,-9,9,-9,-16,K,1.8);pop()}
 else if(a==='rifle'||a==='shoot'){push(9,5,q||0);box(-12,-4,18,8,'#8a5228',K,2,3);box(4,-4.4,27,6.4,'#e8eef8',K,1.9,2);for(let i=0;i<3;i++)box(9+i*7,-4,3.4,5.6,'#e8263a');box(29,-6,5,9,'#ffce45',K,1.7,1);dot(2,-9,6,'#f4fbff',K,1.7);pop()}
 else if(a==='torch'||a==='candle'){candle(20,10,18,q??1)}
 else if(a==='lantern')lantern(21,8,1,q??1)
 else if(a==='shovel'){push(17,4,.5+.5*sin(T*5+sd));box(-2,-24,4,32,'#a0622e',K,1.5,1);poly([-8,8,8,8,6,22,0,26,-6,22],'#a9b6cc',K,1.9);pop()}
 else if(a==='ice'){box(-17,-46,34,26,grad(-17,-46,34,26,'#f2fdff','#9fdcf8','#4f9fdc'),K,2.2,4);poly([-12,-42,8,-42,-8,-28],'#ffffff88')}
 else if(a==='saw'){push(20,4,.12*sin(T*12));box(-6,-22,10,9,'#8a5228',K,1.8,2);poly([-3,-14,4,-14,12,22,2,24],'#c6d2e6',K,1.8);pop()}
 else if(a==='flag'){line(15,10,15,-34,K,4);line(15,10,15,-34,'#e8d8b0',1.8)}
 else if(a==='phone'){box(12,-6,9,15,'#c9243c',K,2,3);wire(16,9,22,26,8,K,1.6)}
 else if(a==='crank'){const u=T*6+sd;line(20,2,20+11*cos(u),2+11*sin(u),K,6);line(20,2,20+11*cos(u),2+11*sin(u),'#a9b6cc',3);dot(20+11*cos(u),2+11*sin(u),4,'#e8263a',K,1.7)}
 else if(a==='star'){star(0,-34,20,.1*sin(T*4))}
 else if(a==='bell'){push(18,-4,.5*sin(T*13+sd));bell(0,0,16);pop()}
 else if(a==='tray'){box(4,-3,30,4,'#a9b6cc',K,1.7,1);for(let i=0;i<3;i++)ginger(10+i*9,-3,9)}
}
function sparkle(x,y,q,n=8,col='#ffd36a',r=1){if(q<0||q>.6)return;for(let i=0;i<n;i++){const a=i*TAU/n+rand(i)*2,d=(12+30*rand(i+3))*(1-exp(-6*q))*r;line(x+cos(a)*d*.6,y+sin(a)*d*.6+60*q*q,x+cos(a)*d,y+sin(a)*d+60*q*q,col,2.4*(1-q/.6)+.4)}}
function star(x,y,r,rot=0,on=1){push(x,y,rot);if(on>.05)lite(0,0,r*3.4,'#ffd24a',.75*on);const p=[],m=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.47:r;p.push(q*cos(a),q*sin(a))}poly(p,on>.05?radial(0,0,r,'#fff6c4','#ffd23a','#ff9d1c'):'#6a7596',K,max(1.6,r*.1));for(let i=0;i<5;i++)poly([0,0,p[i*4],p[i*4+1],p[i*4+2],p[i*4+3]],on>.05?'#fff6c488':'#94a0c044');pop()}
function bell(x,y,s,on=1){push(x,y,0,s/20);c.beginPath();c.moveTo(-12,10);c.quadraticCurveTo(-8,4,-8,-4);c.quadraticCurveTo(-8,-14,0,-15);c.quadraticCurveTo(8,-14,8,-4);c.quadraticCurveTo(8,4,12,10);c.closePath();paint(hor(-12,24,'#ffe58a','#ffc22e','#b9720e'),K,2.4);dot(0,13,3.6,'#b9720e',K,2);box(-13,8,26,4,'#ffd24a',K,2,2);dot(0,-17,3,'#ffd24a',K,1.8);pop()}
function ginger(x,y,s){push(x,y,0,s/20);dot(0,-26,6.6,'#c47a35',K,2);blob([-4,-20,4,-20,13,-16,5,-10,8,0,1,-3,-8,0,-5,-10,-13,-16],'#c47a35',K,2);dot(-2.4,-27,1.3,'#fff');dot(2.4,-27,1.3,'#fff');dot(0,-15,1.5,'#fff');dot(0,-10,1.5,'#fff');pop()}
// ===================== Frozen zombies =====================
// 0-2 walkers, 3 brute, 4 crawler, 5 present thief, 6 bat, 7 snowman, 8 ghost reindeer, 9 digger
const HATPOS={z0:[.52,.155,.5,-.06],z1:[.47,.085,.42,-.04],z2:[.49,.15,.5,-.06],br:[.5,.165,.3,0],cr:[.375,.13,.25,-.08],ba:[.38,.075,.42,-.05],bat0:[.27,.545,.17,-.3],bat1:[.3,.11,.19,.05],dig0:[.5,.19,.46,.1],dig1:[.5,.08,.42,-.04]}
const ZH=[112,112,112,150,62,112,84,118,150,112]
function hatted(img,key,w,h,sd,o){ // sprite faces left: (−w/2,−h) is its top left corner
 const p=HATPOS[key];hat(-w/2+p[0]*w,-h+p[1]*h,p[2]*w,1,.6*sin(T*5+sd)+(o.sway??0),1,p[3])
}
function zed(k,i,h,dist,o={}){
 const tk=o.tint,im=n=>tk?tinted(n,...tk):I[n]
 if(k<3){const ph=((dist/(h*.86)+rand(i*3+1))%1+1)%1,n='z'+k+floor(ph*6)%6,img=im(n),s=sin(ph*TAU),w=h*img.width/img.height,lean=o.lean??0;push(0,o.still?0:-abs(s)*h*.045);bend(img,w,h,v=>h*(.034*s*v-.05*v*v+lean*v*v)+(o.shake??0)*sin(T*83+v*4));if(!o.bare)push(h*(.034*s-.05+lean),0),hatted(img,'z'+k,w,h,i,o),pop();pop()}
 else if(k===3){const ph=dist/(h*.7)+rand(i),n='br'+(sin(ph*TAU)>0?0:1),img=im(n),w=h*img.width/img.height,s=sin(ph*TAU);push(0,o.still?0:-abs(s)*h*.03,o.still?0:.035*s);c.drawImage(img,-w/2,-h,w,h);if(!o.bare)hatted(img,'br',w,h,i,o);pop()}
 else if(k===4){const n='cr'+(sin(dist*.13+i)>0?0:1),img=im(n),w=h*img.width/img.height;push(3*sin(dist*.13+i),0);c.drawImage(img,-w/2,-h,w,h);if(!o.bare)hatted(img,'cr',w,h,i,o);pop()}
 else if(k===5){const n='ba'+(sin(dist*.11+i)>0?0:1),img=im(n),w=h*img.width/img.height;push(0,-abs(sin(dist*.11+i))*3);c.drawImage(img,-w/2,-h,w,h);if(!o.empty)gift(-w*.25,-h*.1,w*.62,i,-.06,.98);if(!o.bare)hatted(img,'ba',w,h,i,o);pop()}
 else if(k===6){const f=sin(T*13+i*2)>0?0:1,n='bat'+f,img=im(n),w=h*(f?1:1.08)*img.width/img.height;push(0,-h*.12*sin(T*13+i*2));c.drawImage(img,-w/2,-h*.55,w,h);if(!o.bare){const p=HATPOS[n];hat(-w/2+p[0]*w,-h*.55+p[1]*h,p[2]*w*1.25,1,.4*sin(T*9+i),1,p[3])}pop()}
 else if(k===7)snowman(i,h,dist,o)
 else if(k===8)stag(i,h,dist,o)
 else {const f=sin(T*6+i)>0?0:1,img=im('dig'+f),H=f?h*.9:h,w=H*img.width/img.height;c.drawImage(img,-w/2,-H,w,H);if(!o.bare)hatted(img,'dig'+f,w,H,i,o)}
 if(tk&&k>6)0
}
function twig(x,y,l,a,sd,w=5){push(x,y,a);for(const [col,q] of [[K,w+3.4],['#6b4226',w]]){line(0,0,l,0,col,q);line(l*.62,0,l*.84,-l*.22,col,q*.7);line(l,0,l*1.22,-l*.14,col,q*.7);line(l,0,l*1.2,l*.12,col,q*.7);line(l,0,l*1.26,0,col,q*.6)}pop()}
function snowman(i,h,dist,o={}){ // faces left, hops
 const u=h/118,ph=o.still?0:abs(sin(dist*.045+i)),sq=o.still?0:.13*(1-ph)**2,arm=.35*sin(T*5+i),S=o.tint?[o.tint[0],o.tint[0],o.tint[0]]:['#ffffff','#dcecff','#8fb2dd']
 push(0,-ph*13*u,o.lean??0,u*(1+sq),u*(1-sq))
 twig(26,-64,34,-.35-arm*.6,i,5)
 blob([-34,-3,-41,-24,-30,-46,0,-52,31,-45,41,-22,33,-3,0,3],radial(0,-24,48,...S),K,3.4)
 dot(6,-18,4.6,'#3a3550',K,1.6);dot(4,-34,4.2,'#3a3550',K,1.6);curve([-30,-20,-22,-30,-24,-38],'#7ea6d488',2.4);poly([14,-8,20,-16,26,-6],'#7ea6d466')
 blob([-25,-46,-30,-62,-20,-78,1,-83,22,-77,30,-61,23,-46,0,-40],radial(0,-62,36,...S),K,3.4)
 dot(-2,-56,4,'#3a3550',K,1.6);dot(-3,-68,3.6,'#3a3550',K,1.6)
 poly([-26,-80,24,-80,27,-71,-24,-70],'#2f8a55',K,2.6);for(let j=0;j<4;j++)line(-16+j*11,-79,-14+j*11,-71,'#e8f4d8',2.4);push(15,-73,.25+.14*sin(T*4+i));poly([-5,0,6,0,5,26,1,21,-3,27],'#2f8a55',K,2.4);pop()
 blob([-19,-80,-25,-94,-17,-109,1,-113,18,-108,24,-93,17,-80,0,-76],radial(0,-94,30,...S),K,3.4)
 for(const [x,r] of [[-14,6],[3,6.8]]){dot(x,-98,r,'#1c1836',K,2);dot(x-1,-98,r*.52,'#6ff0ff');if(!o.bare)lite(x-1,-98,r*3,'#4fd8ff',.8)}
 line(-22,-107,-9,-103,K,3.4);line(-1,-104,11,-108,K,3.4)
 poly([-8,-93,-33,-88,-9,-85],'#ff8a26',K,2.2);line(-19,-91,-20,-88,'#a84a10',1.6)
 blob([-19,-82,-8,-84,8,-84,13,-82,4,-76,-10,-75],'#2a0f2c',K,2);for(let j=0;j<5;j++)poly([-15+j*6,-83,-10+j*6,-83,-12.6+j*6,-77],'#e8fbff')
 twig(-22,-64,36,PI-.12+arm*.5,i,5)
 if(!o.bare)hat(0,-107,40,1,.6*sin(T*5+i),1,.03)
 pop()
}
// ---------- Ghost reindeer: bone, blue fire and torn harness ----------
function leg(x,y,a,b,l,m,col,w){const u=x+cos(a)*l,v=y+sin(a)*l,p=u+cos(b)*m,q=v+sin(b)*m;for(const [k,z] of [[K,w+4],[col,w]]){line(x,y,u,v,k,z*1.25);line(u,v,p,q,k,z*.8)}poly([p-w*.8,q-1,p+w*.8,q-1,p+w,q+w*.9,p-w,q+w*.9],'#2a2350',K,1.8);return[p,q]}
function antler(x,y,d,s,col='#e8dcc0'){push(x,y,0,s*d,s);for(const [k,w] of [[K,9],[col,5]]){curve([0,0,14,-18,16,-40,34,-60],k,w);curve([13,-18,30,-24,38,-38],k,w*.8);curve([16,-38,2,-50,3,-64],k,w*.75);curve([26,-52,42,-54,50,-66],k,w*.7)}pop()}
function stag(i,h,dist,o={}){ // faces left, gallops
 const u=h/150,g=o.still?0:dist*.052+i,s=o.still?.3:1,bob=o.still?0:5*sin(g*2),B=o.tint?[o.tint[0],o.tint[0],o.tint[0]]:o.gold?['#fff8dc','#ffcf72','#c0702c']:['#d9fbff','#7fc8ee','#3a5aa8'],glowc=o.gold?'#ffd86a':'#4fdcff',far=o.gold?'#a8602a':'#4c74b8'
 if(!o.bare)for(let j=0;j<8;j++){const e=(T*1.5+j/8+i*.1)%1;push();alpha(.5*(1-e));dot((44+80*e)*u,(-78+12*sin(j*3+T*5)-10*e)*u,(15-9*e)*u,glowc,null,0,(8-5*e)*u);pop()}
 push(0,bob*.6*u,(o.lean??0)+.03*sin(g*2),u)
 leg(30,-62,PI/2+.75*sin(g+2.4)*s,PI/2+.5*sin(g+3.3)*s+.35,28,30,far,7);leg(-26,-60,PI/2+.75*sin(g+.6)*s,PI/2+.5*sin(g+1.6)*s-.1,27,30,far,7)
 blob([-38,-70,-34,-92,-8,-97,24,-95,44,-86,46,-66,30,-54,0,-52,-26,-54],grad(-20,-97,20,45,...B),K,3.6)
 for(let j=0;j<4;j++)curve([-14+j*12,-92,-17+j*12,-76,-10+j*12,-60],o.gold?'#ffffff55':'#1b2a6688',2.6)
 blob([42,-90,56,-100,60,-88,50,-78],B[0],K,2.6)
 leg(36,-64,PI/2+.75*sin(g)*s,PI/2+.5*sin(g+.9)*s+.35,29,31,B[1],8);leg(-20,-62,PI/2+.75*sin(g+3.2)*s,PI/2+.5*sin(g+4.2)*s-.1,28,31,B[1],8)
 const nod=3*sin(g*2+1)
 blob([-22,-92,-32,-72,-46,-80,-58,-106+nod,-44,-118+nod,-32,-112+nod],grad(-50,-115,20,45,...B),K,3.4)
 poly([-46,-94,-24,-100,-22,-91,-44,-84],'#c9243c',K,2.4);bell(-37,-79,10)
 for(let j=0;j<5;j++){const e=.6+.4*sin(T*9+j*2);curve([-34+j*4,-112+j*7,-20+j*5,-122+j*8-6*e,-10+j*6,-116+j*9-8*e],glowc,4)}
 antler(-42,-122+nod,1,.72,B[0]);antler(-56,-122+nod,-1,.6,B[1])
 blob([-40,-124+nod,-58,-128+nod,-72,-116+nod,-90,-104+nod,-92,-94+nod,-78,-92+nod,-60,-98+nod,-44,-104+nod],grad(-80,-128,30,36,'#ffffff',B[0],B[1]),K,3.2)
 dot(-88,-99+nod,4.6,'#ff4038',K,2);if(o.gold){dot(-61,-113+nod,6.6,'#fff',K,2);dot(-63,-113+nod,3.4,'#2a1430');dot(-64,-114.4+nod,1.2,'#fff')}else{dot(-61,-113+nod,6,'#1b1640',K,2);dot(-62,-113+nod,3,glowc)};if(!o.bare){lite(-62,-113+nod,18,glowc,.9);lite(-88,-99+nod,14,'#ff4038',.8)}
 if(!o.gold)for(let j=0;j<4;j++)poly([-84+j*7,-93+nod,-79+j*7,-94+nod,-81+j*7,-87+nod],'#fff',K,1)
 if(!o.bare)hat(-52,-124+nod,30,1,.8*sin(T*6+i),o.gold?0:1,.1)
 pop()
}
// How each one goes down. (0,0) = its feet, facing left.
function fall(style,q,h,draw,sd){
 const out=1-E(1.05,1.5,q)
 if(style==='shot'||style==='sonic'){
  const big=style==='sonic',land=big?.95:.44,f=min(1,q/land),X=(big?250:56)*(1-exp(-(big?2:4.5)*q)),up=q<land?(big?270:80)*q*(1-q/land):0,a=big?1.45*f+(sd%2?TAU*f:0):1.47*f**1.8
  push(X,-up-(q>land*.7?h*.1*E(land*.7,land,q):0),a);alpha(out);draw({lean:.2*sin(q*10)*exp(-3.4*q)-.03,still:1});pop()
  if(q>land)for(let i=0;i<4;i++){const k=q-land;puff(X+h*.4+(i-1.5)*34*(1+k),-6-22*k,24+58*k,i,.5*(1-E(.1,.7,k)))}
 }else if(style==='boom'){const v=150+130*rand(sd),X=v*(1-exp(-1.5*q))/1.5*(1.2),y=-(330+130*rand(sd+3))*q+520*q*q,gy=min(0,y);push(X,gy,(sd%2?1:-1)*min(q,.9)*5.5);alpha(out);c.translate(0,h*.35);draw({still:1,sway:sin(q*20)});pop()}
 else if(style==='melt'){const k=E(.05,1,q);push(0,0,0,1+.7*k,1-.93*k);alpha(out);draw({still:1,shake:2*(1-k)});pop();push();alpha(out*.9);dot(0,1,h*.5*k,'#bfeaff',null,0,h*.07*k);pop();for(let i=0;i<4;i++)puff((i-1.5)*h*.14,-h*.5*(1-k)-70*q,16+36*q,i,.4*(1-E(.6,1.2,q)))}
 else if(style==='zap'){ // turned to golden dust by light
  const k=E(.12,.8,q);push();alpha(1-k);draw({still:1,shake:2});adding(()=>{alpha(.7*(1-abs(q-.2)*3));draw({tint:['#fff2b0',1],still:1,bare:1})});pop();for(let i=0;i<12;i++){const e=q*(.7+.6*rand(i+sd));dot((rand(i+sd*3)-.5)*h*.7+18*sin(e*8+i),-h*rand(i*3+sd)-150*e*e,3*(1-e/1.4),i%3?'#ffd86a':'#fff')}}
 else{ // ice: frozen solid, cracks, falls apart
  if(q<.4){draw({tint:['#a8ecff',.72],still:1})}else{const k=q-.4;for(let i=0;i<13;i++){const a=-PI*rand(sd+i),v=110+260*rand(sd+i+3),y=-h*(.15+.7*rand(i+sd))+sin(a)*v*k+430*k*k;push(cos(a)*v*k,min(0,y),k*8*(i%2?1:-1));alpha(out);poly([-9,5,0,-13,10,4],i%2?'#d9f7ff':'#8fdcff','#4aa8d8',1.4);pop()}}}
 }

// ===================== Bosses. All face left, feet at (0,0) =====================
function shard(x,y,l,w,a,k=0){push(x,y,a);const C=k?['#eafcff','#7fd2f5','#2f78c4']:['#ffffff','#a9e4ff','#4d9fe0'];poly([-w/2,0,-w*.34,-l*.62,0,-l,w*.38,-l*.55,w/2,0],C[1],K,max(2,w*.09));poly([-w/2,0,-w*.34,-l*.62,0,-l,-w*.04,0],C[0]);poly([w*.14,0,0,-l,w*.38,-l*.55,w/2,0],C[2]);line(-w*.2,-l*.1,-w*.1,-l*.6,'#ffffffbb',max(1.4,w*.05));poly([-w/2,0,-w*.34,-l*.62,0,-l,w*.38,-l*.55,w/2,0],null,K,max(2,w*.09));pop()}
function hurtTint(hit){if(hit>0)adding(()=>{alpha(.5*hit)})}
// 1 · SNOWMAUL: a mountain of dirty snow that swallowed a village
// o {t, arm 0..1 (raise), mouth 0..1, melt 0..1, hit, walk}
function snowmaul(o={}){
 const w=o.walk??0,st=T*2.6,ph=sin(st)*w,m=o.melt??0,mouth=o.mouth??.4,S=['#ffffff','#dbe9fb','#86a6d4'],hit=o.hit??0
 push(3*hit*sin(T*70),0,.018*ph,1+.25*m,1-.62*m)
 const treeArm=(x,y,a,b,far)=>{push(x,y,a);for(const [q,z] of [[K,42],[far?'#4a2c1e':'#6e4429',33]]){line(0,0,-110,0,q,z)}line(-10,-8,-104,-8,'#9a6a40',5);for(let i=0;i<4;i++)line(-20-i*24,8,-32-i*24,11,'#3d2416',3);for(const e of [-1,1])for(let i=0;i<2;i++){poly([-40-i*34,e*16,-66-i*30,e*(40-i*8),-56-i*34,e*14],'#2f7a50',K,2.6)}
  push(-110,0,b);for(const [q,z] of [[K,34],[far?'#4a2c1e':'#6e4429',26]])line(0,0,-86,0,q,z);line(-6,-6,-78,-6,'#9a6a40',4);for(const [v,l] of [[-.62,60],[-.1,74],[.42,60]]){push(-84,0,v);for(const [q,z] of [[K,20],['#6e4429',13]])line(0,0,-l*.6,0,q,z);shard(-l*.6,0,30,15,-PI/2);pop()}pop();pop()}
 const up=o.arm??0
 treeArm(78,-250+4*ph,-.15-1.9*up+.08*sin(T*2),-.5+.9*up,1)
 // lower lump
 blob([-128,-6,-152,-62,-128,-122,-60,-150,30,-152,118,-124,150,-60,130,-6,0,6],radial(0,-80,175,...S),K,5)
 for(let i=0;i<9;i++)curve([-120+i*28,-30-20*rand(i),-108+i*28,-20-20*rand(i),-94+i*28,-32-20*rand(i)],'#7f9fcf88',3)
 // swallowed things: a sledge, a road sign, a cabin window
 push(74,-52,.3);poly([-40,0,34,0,44,-12,38,-20,-40,-14],'#c9243c',K,3);for(const x of [-26,12])line(x,0,x,12,K,5);line(-46,12,34,12,K,6);line(-46,12,34,12,'#ffcf5a',2.6);pop()
 push(-88,-60,-.25);box(-22,-24,44,40,'#8a5228',K,3,2);box(-15,-18,30,28,'#ffd77a',K,2.4);line(0,-18,0,10,K,2.4);line(-15,-4,15,-4,K,2.4);lite(0,-4,34,'#ffb347',.5);pop();snowcap(-116,-62,-82,9,4)
 // middle lump with the maw
 blob([-104,-128,-124,-184,-100,-240,-40,-264,30,-264,96,-238,120,-182,100,-128,0,-112],radial(0,-196,140,...S),K,5)
 const o2=12+36*mouth;blob([-104,-190,-62,-202,-6,-200,34,-186,14,-176+o2*.9,-34,-168+o2,-84,-176+o2*.8],'#1b0c26',K,4);blob([-84,-170+o2*.5,-40,-166+o2*.7,0,-172+o2*.55,-20,-164+o2,-66,-170+o2*.86],'#5a1a4a');lite(-40,-180+o2*.5,52,'#48d6ff',.55)
 for(let i=0;i<7;i++){const x=-98+i*19;push(x+8,-196+3*sin(i),PI+.08*sin(i));shard(0,0,18+8*rand(i),13,0);pop()}for(let i=0;i<6;i++)shard(-84+i*17,-170+o2*.95-3*sin(i*.6*PI/2),16+8*rand(i+4),12,.05)
 for(const [x,y] of [[70,-150],[76,-182],[70,-214]]){dot(x,y,10,'#2c2744',K,3);dot(x-3,y-3,3,'#6a6590')}
 poly([-86,-262,76,-262,88,-238,-92,-240],'#23704a',K,4);for(let i=0;i<8;i++)poly([-80+i*21,-262,-70+i*21,-262,-72+i*21,-239,-84+i*21,-240],'#e0503c');push(56,-240,.3+.1*sin(T*2.4));poly([-16,0,18,0,16,70,4,58,-10,74],'#23704a',K,3.6);box(-13,18,28,10,'#e0503c');box(-12,42,26,10,'#e0503c');pop()
 // head
 push(-14,-258+3*ph,.05*sin(T*1.7)-.05*up)
 blob([-66,0,-84,-44,-62,-92,-6,-108,54,-92,74,-44,56,0,0,12],radial(0,-50,92,...S),K,5)
 for(const [x,r] of [[-46,17],[8,20]]){dot(x,-54,r,'#17102e',K,4);dot(x-3,-53,r*.55,'#5fe8ff');dot(x-4,-55,r*.24,'#fff');lite(x-2,-54,r*3.2,'#46d2ff',.95)}
 poly([-78,-82,-30,-66,-34,-56,-74,-68],'#2c2744',K,2);poly([-8,-68,36,-88,34,-74,-2,-56],'#2c2744',K,2)
 poly([-20,-44,-106,-24,-26,-26],'#ff8420',K,4);for(let i=0;i<4;i++)line(-40-i*15,-40+i*4,-42-i*15,-31+i*2,'#a84a10',2.6);line(-24,-42,-84,-29,'#ffc07a',3)
 curve([-62,-10,-40,-16,-10,-12,20,-18,42,-10],K,5);for(let i=0;i<6;i++)shard(-54+i*17,-13,11,9,PI)
 hat(-2,-94,132,1,.5*sin(T*1.8)+.4*ph,1,.04);pop()
 treeArm(-74,-226+4*ph,.35-2.1*up+.09*sin(T*2+1),.5-1.1*up,0)
 if(m>0)for(let i=0;i<8;i++){const q=(T*.8+i/8)%1;dot(-120+i*34,-150+150*q*q,7*(1-q)+2,'#9fe0ff',K,1.6,10*(1-q)+2)}
 pop()
}
// 2 · HOLLOW STAG: leader of the ghost herd
function hollowStag(o={}){
 const g=o.dist??T*160,rear=o.rear??0
 push(3*(o.hit??0)*sin(T*70),0,.42*rear)
 for(let i=0;i<16;i++){const e=(T*.9+i/16)%1;push();alpha(.36*(1-e)*(o.fade??1));dot(90+150*e,-190+60*sin(i*4+T*3)-20*e,46-22*e,o.gold?'#ffd86a':'#4fc8ff',null,0,20-9*e);pop()}
 if(o.solid<1)alpha(.62+.38*(o.solid??1));stag(7,390,g*.45,{gold:o.gold,still:o.still})
 // crown of extra antlers with stolen baubles and chains
 push(-136,-322+3*sin(g*.05*2+1));for(const [d,s,x] of [[1,1.25,26],[-1,1.05,-10]]){antler(x,0,d,s,'#cfe9f5');for(const [a,b,k] of [[34,-56,0],[4,-60,1],[42,-36,2]]){const X=x+a*s*d,Y=b*s,w=.18*sin(T*3+k+d);push(X,Y,w);line(0,0,0,16,K,2);dot(0,24,9,radial(0,24,9,'#fff',['#ff5a4a','#ffd24a','#52e08a'][k],'#5a1a3a'),K,2.4);pop()}}pop()
 if(!o.gold)for(let i=0;i<7;i++){const a=PI*.18*i;ring(-86+40*cos(a),-236+30*sin(a)+8*sin(T*4+i),7,'#a9b6cc',4)}
 pop()
}
// 3 · GRAVE EXPRESS: skull engine and three coffin wagons. x=0 is the nose, body to the right.
function wheel(x,y,r,a){dot(x,y,r,'#3a3150',K,4);ring(x,y,r*.76,'#8d86a8',3);for(let i=0;i<6;i++){const q=a+i*PI/3;line(x,y,x+cos(q)*r*.74,y+sin(q)*r*.74,'#8d86a8',4)}dot(x,y,r*.22,'#d8b04a',K,2.4)}
function wagon(k,a){
 const x=0,b=1.8*sin(T*27+k*2);line(x-30,-34,x+20,-34,K,14);line(x-30,-34,x+20,-34,'#6a6288',7)
  poly([x,-40+b,x+18,-150+b,x+196,-150+b,x+214,-40+b],vert(-150,110,'#6b4358','#46293f','#2c1830'),K,5);for(let i=0;i<5;i++)line(x+30+i*38,-146+b,x+24+i*41,-44+b,'#22122a',4)
  box(x+4,-166+b,206,18,'#8a5a6e',K,4,5);snowcap(x+8,x+206,-164+b,12,k*7)
  if(k===0){box(x+40,-128+b,134,70,'#ffd98a',K,4,4);for(let i=0;i<3;i++)gift(x+64+i*42,-60+b,34,i+2);for(let i=0;i<7;i++)line(x+46+i*20,-128+b,x+46+i*20,-58+b,K,5);lite(x+106,-94,90,'#ffb347',.35)}
  else{poly([x+106,-134+b,x+128,-112+b,x+118,-62+b,x+94,-62+b,x+84,-112+b],'#93708a',K,4);line(x+106,-124+b,x+106,-74+b,K,5);line(x+92,-108+b,x+120,-108+b,K,5)}
  for(const w of [x+48,x+166])wheel(w,-26,25,a)
  push(x+70+k*20,-172+b);zed(k%3,k+9,96,0,{still:1});pop()
}
function express(o={}){
 const a=-(o.dist??T*400)/36,j=2.4*sin(T*31)*(o.shake??1),hit=o.hit??0
 push(4*hit*sin(T*70),0)
 const cars=o.cars??3
 for(let k=cars-1;k>=0;k--){push(360+k*250);wagon(k,a);pop()}
 // engine
 push(0,j*.6)
 box(78,-176,240,120,vert(-176,120,'#7d86aa','#4a4f78','#262848'),K,5,18);for(const x of [130,186,242])box(x,-178,13,124,'#c9a03e',K,3);line(92,-160,306,-160,'#c8d2ee88',5)
 box(236,-262,110,206,vert(-262,206,'#a02a3e','#6d1830','#3d0d22'),K,5,6);box(256,-236,64,56,'#ff9a3a',K,4,4);lite(288,-208,80,'#ff7a2a',.7);line(288,-236,288,-180,K,4);box(222,-280,140,22,'#3b2846',K,5,5);snowcap(226,358,-278,16,3)
 // chimney with its hat and green steam
 for(let i=0;i<7;i++){const e=(T*1.1+i/7)%1;puff(140+190*e,-270-90*e,34+90*e,i,.6*(1-e),1);push();alpha(.35*(1-e));dot(140+190*e,-268-90*e,20+30*e,'#54e0ff');pop()}
 poly([116,-176,108,-250,172,-250,164,-176],'#39345a',K,5);box(98,-262,84,20,'#c9a03e',K,4,4);hat(140,-262,92,1,.9+.1*sin(T*20),1,.06)
 dot(206,-184,17,'#c9a03e',K,4)
 // skull nose
 blob([-6,-130,14,-184,64,-204,112,-184,116,-96,84,-66,30,-72],radial(50,-140,80,'#ffffff','#dcecf4','#8fa9c4'),K,5)
 for(const [x,r] of [[22,17],[74,22]]){dot(x,-142,r,'#170b26',K,4);dot(x-3,-141,r*.5,'#ff5a2a');lite(x-3,-141,r*4,'#ff6a2a',1)}
 poly([42,-124,54,-104,34,-104],'#170b26',K,3);curve([86,-184,96,-166,88,-150],'#6d88a6',3.4)
 const mo=o.mouth??.4;poly([-2,-92,110,-92,118,-66,4,-66],'#170b26',K,4);for(let i=0;i<7;i++)poly([2+i*16,-93,16+i*16,-93,9+i*16,-74],'#f4fbff',K,2)
 push(4,-60+14*mo,.02);poly([-34,34-14*mo,-6,-4,118,-4,124,34-14*mo],'#8a92b8',K,5);for(let i=0;i<8;i++)poly([-4+i*15,-4,8+i*15,-4,2+i*15,-21],'#e6f2fa',K,2);for(let i=0;i<7;i++)line(2+i*17,2,-18+i*20,30-14*mo,K,5);pop()
 for(const w of [104,170,236,302])wheel(w,-30,29,a);const q=[104+18*cos(a),-30+18*sin(a)];box(q[0],q[1]-6,198,12,'#c9d2ea',K,3.4,5)
 lite(-30,-110,120,'#bff4ff',.35);poly([-10,-132,-420,-220,-420,-20,-10,-98],'#bff0ff14')
 pop();pop()
}
// 4 · FROST KING. o {arm: staff raise 0..1, hand: left hand reach 0..1, mouth, hit, crack 0..1, sil: silhouette colour, eyes 0..1}
function frostKing(o={}){
 const br=sin(T*1.5),up=o.arm??.15,re=o.hand??.2,mo=o.mouth??.25,hit=o.hit??0,cr=o.crack??0,ey=o.eyes??1
 push(5*hit*sin(T*70),0,.012*br)
 // cloak
 const cl=[-190,10,-232,-120,-206,-270,-150,-392,-40,-440,80,-440,190,-390,248,-264,276,-120,250,10,120,24,-60,24];for(let i=0;i<5;i++)0
 blob(cl,grad(-230,-440,480,460,'#2b3f86','#1b2560','#0f1238'),K,7)
 for(let i=0;i<8;i++)curve([-150+i*46,-360+26*abs(i-3.5),-176+i*52+6*sin(T*1.3+i),-190,-190+i*56+10*sin(T*1.3+i+1),2],'#0a0c2c99',7)
 for(let i=0;i<8;i++)curve([-140+i*46,-352+26*abs(i-3.5),-166+i*52+6*sin(T*1.3+i),-190,-180+i*56+10*sin(T*1.3+i+1),2],'#5f82d855',3)
 for(let i=0;i<15;i++){const x=-196+i*31;blob([x-22,14,x-14,-20-8*(i%2),x+10,-24-8*(i%3),x+22,10,x,26],vert(-30,56,'#ffffff','#cfe2f7','#8fb0da'),K,3)}
 // staff arm (behind)
 const bone=(x,y,a,l,w,C)=>{const u=x+cos(a)*l,v=y+sin(a)*l;for(const [q,z] of [[K,w+9],[C[1],w]])line(x,y,u,v,q,z);const nx=-sin(a)*w*.26,ny=cos(a)*w*.26;line(x-nx,y-ny,u-nx,v-ny,C[0],w*.24);return[u,v]}
 const AR=['#8ecbf0','#3e6cb8']
 // torso armour
 blob([-112,-70,-140,-200,-128,-318,-40,-356,60,-356,136,-316,144,-200,112,-70,0,-54],grad(-130,-350,260,300,'#7fb8ea','#3b62b4','#1b2c6e'),K,6)
 poly([-104,-300,-14,-250,-24,-170,-112,-196],'#a9defa',K,4);poly([112,-300,-14,-250,-24,-170,118,-196],'#5a94d8',K,4);poly([-112,-196,-24,-170,-30,-110,-100,-120],'#7fbcec',K,4);poly([118,-196,-24,-170,-30,-110,104,-118],'#3f70bc',K,4)
 line(-90,-286,-28,-250,'#ffffffaa',4);line(-100,-204,-40,-184,'#ffffff77',3)
 const heart=.6+.4*sin(T*3.4);dot(-22,-214,27,'#0c1440',K,5);poly([-22,-238,-4,-214,-22,-190,-40,-214],cr>.5?'#ffb24a':'#7ff4ff',K,3);lite(-22,-214,80,cr>.5?'#ff9a3a':'#52dcff',(.55+.3*heart)*ey)
 box(-108,-96,218,26,'#241d50',K,5,6);for(let i=0;i<6;i++){if(i===2)continue;push(-86+i*38,-70,.1*sin(T*2+i));line(0,0,0,12,K,3);dot(0,24,12,radial(0,24,12,'#d8f4ff',['#b8405a','#4a6fc0','#c08a3a'][i%3],'#1a1238'),K,3);pop()}
 blob([-34,-104,-10,-112,16,-104,20,-80,4,-60,-22,-60,-36,-80],'#dcecf4',K,4);dot(-18,-86,6,'#170b26');dot(4,-86,6,'#170b26')
 if(cr>0){push();alpha(min(1,cr*1.6));for(const p of [[-22,-214,-60,-260,-50,-300,-84,-330],[-22,-214,30,-240,44,-290,90,-300],[-22,-214,-50,-150,-90,-130],[-22,-214,24,-160,60,-120,66,-84]]){curve(p,'#ff8a2a',7);curve(p,'#fff0b0',3)}pop();lite(-22,-214,170,'#ffa03a',.55*cr)}
 // far shoulder and staff
 const sx=132,sy=-300,a1=PI*.28-1.55*up+.03*br,e1=bone(sx,sy,a1,92,46,AR),a2=-PI*.42-.35*up,h1=[e1[0]+cos(a2)*92,e1[1]+sin(a2)*92]
 push(h1[0],h1[1],.14-.5*up)
 for(const [q,z] of [[K,30],['#dff4ff',20]]){c.beginPath();c.moveTo(0,190);c.lineTo(0,-150);c.arc(-52,-150,52,0,-PI*1.06,true);paint(null,q,z)}
 c.save();c.setLineDash([22,24]);c.lineCap='butt';c.beginPath();c.moveTo(0,190);c.lineTo(0,-150);c.arc(-52,-150,52,0,-PI*1.06,true);paint(null,'#3f86d8',19);c.restore()
 for(const [x,y,a,l] of [[14,-60,.9,34],[-14,-20,-.9,30],[16,40,1.1,28],[8,-170,.6,46],[-52,-206,0,48],[-90,-186,-.6,38]])shard(x,y,l,20,a)
 lite(-52,-150,120,'#5fe4ff',.65*ey);dot(-52,-150,19,'#e8fdff',K,4);lite(-52,-150,52,'#ffffff',.6*ey);pop()
 bone(e1[0],e1[1],a2,86,40,AR);dot(e1[0],e1[1],28,'#7fc0ee',K,5);shard(e1[0]+8,e1[1]+6,44,24,1.9)
 for(let i=0;i<4;i++){push(h1[0],h1[1],-.5+i*.02);box(-24,-26+i*13,42,14,'#bfe6fb',K,3,6);pop()}
 for(const [x,l,a] of [[96,74,.1],[126,100,.42],[158,82,.78],[176,50,1.2]])shard(x,-318,l,36,a,1);blob([84,-344,130,-352,176,-318,178,-276,134,-262,92,-284],grad(90,-350,80,90,'#c6eeff','#5a9ade','#28489a'),K,5)
 // fur collar
 for(let i=0;i<9;i++){const x=-118+i*30,y=-338-26*sin(i/8*PI);blob([x-26,y+20,x-20,y-16,x+8,y-22,x+27,y+4,x+14,y+30],vert(y-24,56,'#ffffff','#dbe9fa','#97b6de'),K,3.4)}
 // head
 push(-26,-352+3*br,-.03+.04*sin(T*1.1)-.06*up)
 // beard of icicles
 for(let i=0;i<9;i++){const x=-66+i*17,l=58+52*sin((i+1)/10*PI)+10*mo,s=.05*sin(T*1.8+i*.7)+(i-4)*.045;push(x,-6+18*mo,PI-s);shard(0,0,l,25,0,i%2);pop()}
 blob([-76,-14,-90,-58,-74,-116,-20,-140,44,-132,72,-90,66,-34,30,-6,-30,2],grad(-80,-130,150,130,'#f4fdff','#a6dcf6','#4c86cc'),K,6)
 poly([-86,-60,-58,-52,-52,-26,-72,-16],'#7fb8e4');poly([8,-52,56,-60,58,-24,24,-12],'#5f9ad4')
 blob([-60,-24,-20,-34,24,-26,14,-6+30*mo,-22,2+34*mo,-52,-6+28*mo],'#10082a',K,4);for(let i=0;i<6;i++)poly([-52+i*12,-28,-41+i*12,-29,-46+i*12,-14],'#fff',K,1.8);for(let i=0;i<5;i++)poly([-44+i*12,-2+28*mo,-34+i*12,-2+28*mo,-39+i*12,-14+26*mo],'#e6f6ff',K,1.8);if(mo>.4)lite(-20,-6,60,'#5fe4ff',mo*.7)
 poly([-30,-68,-52,-36,-18,-34],'#d6f2ff',K,4)
 for(const [x,r] of [[-54,17],[12,21]]){poly([x-r,-76,x+r*.9,-80,x+r*1.05,-60,x,-52,x-r,-58],'#0c0628',K,4);if(ey>.02){dot(x-2,-67,r*.5,'#8ff6ff');dot(x-3,-68,r*.22,'#fff');lite(x-2,-67,r*4.2,cr>.5?'#ff7a3a':'#4fe0ff',ey)}}
 poly([-88,-96,-32,-76,-36,-62,-84,-78],'#e9faff',K,4);poly([-14,-76,58,-104,56,-84,-8,-60],'#e9faff',K,4)
 for(const [x,l,a] of [[-74,46,-.42],[-44,64,-.2],[-10,74,0],[26,64,.2],[58,46,.42]])shard(x,-116,l,30,a,1)
 hat(-6,-132,168,1,.5*sin(T*1.2)+.6*up,2,-.02);pop()
 // near arm, reaching claw
 const bx=-118,by=-292,b1=PI*.72+.42*re+.03*br,f1=bone(bx,by,b1,98,50,AR),b2=PI*.86+.55*re,k2=bone(f1[0],f1[1],b2,96,42,AR);dot(f1[0],f1[1],30,'#7fc0ee',K,5);shard(f1[0]+4,f1[1]+4,46,26,2.3)
 push(k2[0],k2[1],b2-PI);blob([20,-24,-14,-28,-34,-8,-30,18,6,28,24,14],'#8ecbf0',K,5);for(const [y,a,l] of [[-22,.34,60],[-6,.1,72],[12,-.14,66]]){push(-26,y,a+.1*sin(T*2+y));for(const [q,z] of [[K,22],['#6aa8e0',14]])line(0,0,-l*.45,0,q,z);shard(-l*.45,0,l*.62,19,-PI/2);pop()}push(4,24,-1.1);shard(0,0,44,18,PI);pop();pop()
 for(const [x,l,a] of [[-92,70,-.1],[-122,98,-.42],[-154,82,-.78],[-172,50,-1.2]])shard(x,-314,l,36,a,1);blob([-80,-342,-126,-352,-174,-316,-176,-272,-132,-258,-88,-280],grad(-170,-350,90,90,'#dcf6ff','#6fb0ea','#2f56a8'),K,5)
 pop()
}

// ===================== The Arctic night =====================
const W=1920,H=1080
let cam={x:0,y:-200,z:1},wind=.3,storm=0,gloom=0
const SKY={ // sky ramp, aurora colours, mountain tint
 clear:[['#070b2c','#10205a','#1f4a8a','#4d86bb'],['#3dffb0','#35c8ff','#b06bff'],['#5a80bd','#33548f','#1c3266']],
 green:[['#04122c','#0a2f56','#12617a','#5aa6a8'],['#5dffa0','#25f0d0','#3aa0ff'],['#5592ae','#2f6286','#183a5e']],
 violet:[['#0c0830','#27135e','#5a2f92','#b06cb0'],['#ff6bd6','#9a6bff','#40d0ff'],['#8573b8','#51458c','#2c2660']],
 storm:[['#0d1530','#1f3050','#3f5a7c','#8fa9c0'],['#5a8fa8','#5a8fa8','#5a8fa8'],['#6f88a4','#4a637f','#2d4058']],
 ember:[['#120a2c','#3a1748','#8a3a56','#e08a5e'],['#ff9a5a','#ff5a8a','#b06bff'],['#8a6a94','#573f70','#32244e']],
 dark:[['#03040f','#070b20','#0d1738','#1b2d5c'],['#2a4a8a','#2a4a8a','#2a4a8a'],['#24365e','#172546','#0c1530']],
 dawn:[['#1a2a78','#6a55b8','#f08aa0','#ffd9a0'],['#6bffc8','#ffd86b','#ff8ad0'],['#c89ac8','#8a6ab0','#544890']]
}
const LAYER={}
const layer=(k,w,h,fn,s=1)=>LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;return v})()
const {ceil}=Math
function pine(x,y,h,sd=0,lit=0,col=['#2c6a5a','#1a4350','#0f2a3e']){ // snow on every branch
 push(x,y,.012*sin(T*1.1+x)*(lit<0?0:1));box(-h*.035,-h*.14,h*.07,h*.15,'#4a2f28',K,max(1.4,h*.014));const n=5
 for(let i=0;i<n;i++){const q=i/n,b=-h*(.1+.72*q),w=h*(.3-.235*q),t=h*(.34-.11*q),p=[];const m=5;for(let j=0;j<=m;j++)p.push(mix(-w,w,j/m),b+(j%2?h*.018:h*.045)*(j===0||j===m?.2:1));p.push(w*.1,b-t,-w*.1,b-t)
  poly(p,hor(-w,2*w,...col),K,max(1.4,h*.013))
  const s=[];for(let j=0;j<=m;j++)s.push(mix(-w*.98,w*.52,j/m),b-(j%2?h*.03:h*.004)-h*.012);poly([...s,w*.12,b-t*.62,w*.09,b-t,-w*.1,b-t],vert(b-t,t,'#ffffff','#dcebfa'),null)}
 pop()
}
function skyLayer(pal){return layer('sky'+pal,480,270,()=>{const g=c.createLinearGradient(0,0,0,240);SKY[pal][0].forEach((q,i)=>g.addColorStop([0,.4,.75,1][i],q));box(0,0,480,270,g)})}
function starLayer(){return layer('stars',1920,700,()=>{for(let i=0;i<340;i++){const x=rand(i*3)*1920,y=rand(i*7)**1.4*690,r=.5+1.5*rand(i*11)**3;dot(x,y,r,i%9?'#ffffff':'#ffe6b0');if(r>1.5)glow(x,y,r*7,'#cfe6ff',.6)}})}
function range(pal,k){ // three mountain rows
 const col=SKY[pal][2][k],lt=['#e8f3ff','#cfe2f8','#a9c4e8'][k]
 return layer('mt'+pal+k,2600,520,()=>{
  const h=[330,230,150][k],n=[9,12,16][k]
  for(let i=-1;i<=n;i++){const x=(i+.5+.4*(rand(i*5+k)-.5))*2600/n,H2=h*(.6+.55*rand(i*9+k*7)),w=2600/n*(.95+.35*rand(i+k)),L=[x-w,520],R=[]
   const p=[x-w,520,x-w*.55,520-H2*.42,x-w*.36,520-H2*.52,x-w*.12,520-H2*.9,x,520-H2,x+w*.16,520-H2*.8,x+w*.3,520-H2*.62,x+w*.62,520-H2*.36,x+w,520]
   poly(p,vert(520-H2,H2,col,SKY[pal][2][min(2,k+1)]),null)
   poly([x,520-H2,x+w*.16,520-H2*.8,x+w*.3,520-H2*.62,x+w*.62,520-H2*.36,x+w,520,x+w*.2,520,x+w*.1,520-H2*.4,x+w*.02,520-H2*.62],'#0a103055')
   poly([x-w*.2,520-H2*.79,x-w*.12,520-H2*.9,x,520-H2,x+w*.16,520-H2*.8,x+w*.24,520-H2*.7,x+w*.13,520-H2*.73,x+w*.08,520-H2*.62,x+w*.01,520-H2*.75,x-w*.05,520-H2*.6,x-w*.1,520-H2*.72],lt)
   poly([x-w*.2,520-H2*.79,x-w*.12,520-H2*.9,x,520-H2,x-w*.03,520-H2*.76,x-w*.1,520-H2*.72],'#ffffffaa')}
  if(k===2)for(let i=0;i<70;i++){const x=i*38+20*rand(i),y=512;pine(x,y,60+46*rand(i*3),i,-1,[col,SKY[pal][2][2],'#0b1530'])}
 })}
function aurora(pal,a){
 if(a<=.02)return;const co=SKY[pal][1]
 adding(()=>{for(let k=0;k<3;k++){const t=layer('au'+co[k],32,256,()=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,co[k]+'00');g.addColorStop(.55,co[k]+'50');g.addColorStop(.86,co[k]+'c0');g.addColorStop(1,co[k]+'00');box(0,0,32,256,g);c.globalCompositeOperation='destination-in';box(0,0,32,256,stops(c.createLinearGradient(0,0,32,0),[0,'#0000'],[.5,'#000'],[1,'#0000']))})
  for(let i=0;i<70;i++){const u=i/70,x=u*2100-90,y=130+k*62+74*sin(u*5.2+T*.16+k*2)+34*sin(u*13-T*.27+k),h=230+90*sin(u*8+T*.35+k*3),b=.5+.5*sin(u*21+T*.8+k*1.7)
   c.globalAlpha=a*(.16+.34*b)*(k===0?1:.72);c.drawImage(t,x-26,y-h*.8,86,h)}}})
}
function sky(pal,o={}){
 const a=o.aurora??1,px=-cam.x*.05,dy=(cam.y+260)*-.06
 c.drawImage(skyLayer(pal),0,0,W,H);push(0,dy);alpha((o.stars??1)*(1-storm*.9));c.drawImage(starLayer(),0,0);pop()
 aurora(pal,a*(1-storm*.8))
 if(o.moon!==0){push(1500+px*2,190+dy,0);alpha(1-storm*.6);lite(0,0,330,'#bcd8ff',.5);dot(0,0,74,radial(0,0,76,'#ffffff','#eef4ff','#b9cdee'));for(const [x,y,r] of [[-22,-14,13],[18,20,17],[26,-24,8],[-28,24,8]])dot(x,y,r,'#a9bfe466');pop()}
 for(let k=0;k<3;k++){const f=[.1,.18,.3][k],s=.82+.18*cam.z*(1+k*.18),y=540+(-26-cam.y)*cam.z+24
  const m=range(pal,k),w=2600*s,x=960-w/2-cam.x*f*cam.z;c.drawImage(m,x,y-520*s,w,520*s)}
}
// Snow plain in world space; y=0 is where feet stand
function ground(pal,span=2600){
 const a=pal==='dark'?['#5b78ad','#33508a','#1a2c5a']:pal==='storm'?['#dfe9f2','#a9bfd6','#6f8bab']:pal==='ember'?['#ffe9e4','#d9b9d4','#8a78b4']:pal==='dawn'?['#fff3ea','#f3cfd8','#a99ad8']:pal==='violet'?['#f3ecff','#c3b4ea','#7a70b8']:['#f5fbff','#bcd6f3','#6f97cc']
 blob([-span,-26,-span*.6,-34,-900,-20,-300,-26,300,-18,900,-32,span*.6,-22,span,-30,span,900,-span,900],vert(-34,560,...a),null)
 for(let i=0;i<44;i++){const x=(rand(i*3+5)-.5)*span*2,y=14+rand(i*7)**1.5*330,w=70+150*rand(i+2);push();alpha(.5);dot(x,y,w,a[1],null,0,w*.085);dot(x-w*.12,y-w*.06,w*.82,'#ffffffb0',null,0,w*.05);pop()}
 for(let i=0;i<40;i++){const x=(rand(i*13)-.5)*span*1.5,y=6+rand(i*17)*260,q=sin(T*1.7+i*2.4);if(q>.4){push();alpha((q-.4)*1.5);line(x-5,y,x+5,y,'#fff',1.4);line(x,y-5,x,y+5,'#fff',1.4);pop()}}
}
function drift(x,y,w,h,sd=0){blob([x-w,y+8,x-w*.6,y-h*.55,x-w*.1,y-h,x+w*.45,y-h*.6,x+w,y+8,x,y+16],vert(y-h,h+18,'#ffffff','#dceafa','#a4c2e6'),K,2.6,.6)}
// Weather, in screen space
function snowfall(n=170,s=1){
 const v=wind*340+storm*900
 for(let i=0;i<n;i++){const z=.35+rand(i*3)**2*1.1,sp=70+110*z+storm*240,x0=rand(i*7)*2300,y=(rand(i*11)*1180+T*sp)%1180-50,x=((x0+T*v*z*(.7+.5*rand(i))+26*sin(T*(.7+rand(i))+i))%2300+2300)%2300-190,r=(1.1+2.5*z)*s
  if(storm>.35){const l=storm*30*z;line(x-l*(v>0?1:-1),y-l*.36,x,y,'#ffffffa8',r*1.1)}else{if(z>1.1)glow(x,y,r*2.6,'#ffffff',.5);dot(x,y,r,z>.9?'#ffffff':'#ffffffb8')}}
 if(storm>.05){const t=layer('gust',512,256,()=>{for(let i=0;i<30;i++)glow(140+232*rand(i*3),60+136*rand(i*5),70+66*rand(i),'#ffffff',.2,20+18*rand(i+4))});for(let i=0;i<9;i++){const x=((rand(i*5)*2900+T*(600+420*rand(i)))%2900)-700,y=90+940*rand(i*9);c.globalAlpha=.55*storm;c.drawImage(t,x,y-130,1000,280);c.globalAlpha=1}}
}

// ===================== The workshop that becomes a fortress =====================
// World units: ground y=0, up is negative, x=0 is the middle of the first cabin.
const COL={'-2':[-570,-360],'-1':[-360,-150],0:[-150,150],1:[150,360],2:[360,570]},RH=136
let L=1,power=()=>1,stage=()=>1 // power(x,y) 0..1; stage(id) 0..1 how far a new part is built
const BULB=['#ff4a4a','#ffd23a','#4affa0','#4ab8ff','#ff7ae0']
function lights(x0,y0,x1,y1,sag=16,n=0,sd=0){
 const l=hypot(x1-x0,y1-y0);n=n||max(3,round(l/19));wire(x0,y0,x1,y1,sag,'#12301f',2.4)
 for(let i=0;i<=n;i++){const u=i/n,x=mix(x0,x1,u),y=mix(y0,y1,u)+2*sag*u*(1-u)+4,k=(i+sd)%5,p=power(x,y),on=p>.04?p*(.62+.38*sin(T*3.1+k*1.3+(i%2)*PI)):0
  dot(x,y+1,3.7,on>.05?BULB[k]:'#3a4566',K,1.3,4.7);if(on>.05){dot(x-1,y-.4,1.3,'#ffffffcc');lite(x,y+1,16,BULB[k],.75*on)}}
}
function garland(x0,x1,y,sag=13){const n=max(6,round((x1-x0)/8));for(let i=0;i<=n;i++){const u=i/n,x=mix(x0,x1,u),v=y+4*sag*u*(1-u);dot(x,v,5.4,i%2?'#23764c':'#2f9460',K,1.3,4.4)}for(let i=1;i<n;i+=3){const u=i/n;dot(mix(x0,x1,u),y+4*sag*u*(1-u)+2,2.2,'#ff4a4a')}}
function planks(x,y,w,h,a='#9a6238',b='#6d3f24',s=17){box(x,y,w,h,vert(y,h,a,b));for(let i=y+s;i<y+h;i+=s)line(x,i,x+w,i,'#3a1e1455',1.6);for(let i=0;i<w*h/2600;i++){const u=x+rand(i*7+w)*w,v=y+4+floor(rand(i*11)*h/s)*s;line(u,v,u,v+s-5,'#3a1e1444',1.5)}}
function bricks(x,y,w,h,a='#b0443a',b='#7c2a30'){box(x,y,w,h,vert(y,h,a,b));for(let j=0,v=y;v<y+h;v+=11,j++){line(x,v,x+w,v,'#ffd8c033',1.4);for(let u=x+(j%2?9:20);u<x+w;u+=22)line(u,v,u,v+11,'#ffd8c02b',1.4)}for(let i=0;i<w*h/900;i++){const j=floor(rand(i*5+w)*h/11),u=x+floor(rand(i*3)*w/22)*22+(j%2?9:20)-22;if(u>x&&u+20<x+w)box(u+1,y+j*11+1,20,9,i%2?'#d3604a44':'#5a182444')}}
const doorway=(x,y,w=34,h=58)=>{box(x-w/2-4,y-h-4,w+8,h+4,'#5a3320',K,2.6,4);box(x-w/2,y-h,w,h,'#2a1626',K,2,3)}
function frame(x,y,w,h,fn){box(x-4,y-4,w+8,h+8,'#5a3320',K,2.4,3);clip(x,y,w,h);fn();pop();line(x+w/2,y,x+w/2,y+h,'#5a3320',4);line(x,y+h/2,x+w,y+h/2,'#5a3320',4);box(x,y,w,h,null,K,2);snowcap(x+2,x+w-2,y+h+3,6,x)}
const nightWin=(x,y,w,h)=>frame(x,y,w,h,()=>{box(x,y,w,h,vert(y,h,'#0e1a4a','#2a5a9a'));glow(x+w*.4,y+h*.2,w*.7,'#4dffb0',.6,h*.3);for(let i=0;i<5;i++)dot(x+rand(i+x)*w,y+rand(i*3+x)*h*.6,1,'#fff');poly([x,y+h,x+w*.3,y+h*.6,x+w*.55,y+h*.8,x+w*.8,y+h*.55,x+w,y+h],'#cfe2f8')})
function hangLamp(x,y,l=16){line(x,y,x,y+l,K,2.4);poly([x-13,y+l+9,x+13,y+l+9,x+6,y+l,x-6,y+l],'#2f8a55',K,2.2);dot(x,y+l+10,4.4,'#fff3c0',K,1.4)}
function barrel(x,y,s=1,co='#8a5228'){push(x,y,0,s);blob([-13,0,-16,-15,-13,-30,13,-30,16,-15,13,0],hor(-16,32,'#c98a4e',co,'#5a3018'),K,2.4,.4);line(-15,-9,15,-9,'#4a4358',3);line(-15,-22,15,-22,'#4a4358',3);pop()}
function teddy(x,y,s,co='#b5753c'){push(x,y,0,s/20);for(const d of [-1,1]){dot(d*6,-27,3.6,co,K,1.6);dot(d*8,-3,4.4,co,K,1.8);dot(d*9,-13,3.8,co,K,1.8)}dot(0,-9,8.6,co,K,2,9.4);dot(0,-8,5,'#e6bd86');dot(0,-22,7.8,co,K,2);dot(-2.6,-23,1.2,K);dot(2.6,-23,1.2,K);dot(0,-19.6,2.6,'#e6bd86');dot(0,-20.6,1.1,K);pop()}
function robot(x,y,s){push(x,y,0,s/22);box(-8,-14,16,12,'#8fb6d8',K,2,2);box(-6,-25,12,10,'#c9dcee',K,2,2);dot(-2.6,-20,1.6,'#e8323c');dot(2.6,-20,1.6,'#e8323c');line(0,-25,0,-30,K,2);dot(0,-31,2,'#ffd24a',K,1);for(const d of [-1,1]){line(d*9,-12,d*13,-5,K,3.4);box(d*5-2.4,-3,5,3,'#4a5a80',K,1.4)}pop()}
function toyTrain(x,y,s=1){push(x,y,0,s);for(const [u,co] of [[0,'#e8323c'],[-26,'#2fa866'],[-50,'#3c7ff0']]){box(u-11,-15,22,11,co,K,2,2);for(const w of [-6,6])dot(u+w,-3,3.6,'#ffd24a',K,1.6)}box(-10,-25,9,11,'#e8323c',K,2,1);box(4,-22,5,8,'#2c2744',K,1.6,1);pop()}
function gifts(x,y,n,s=24,sd=0,wd=0){ // a pile; higher rows sit on lower ones
 let k=0,row=0,per=max(1,ceil(sqrt(n*2.2)));if(wd)per=floor(wd/s);while(k<n&&per>0){for(let i=0;i<per&&k<n;i++,k++)gift(x+(i-(per-1)/2)*s*1.02+(rand(k+sd)-.5)*4,y-row*s*.86,s*(.86+.2*rand(k*3+sd)),k+sd,(rand(k+sd*2)-.5)*.1);row++;per--}
}
const FLOORCO=['#a9713f','#74461f']
function shell(w,co){ // room backdrop with floor and beam
 box(0,-RH,w,RH,vert(-RH,RH,...co));box(0,-26,w,26,'#00000022');for(let x=13;x<w;x+=26)line(x,-26,x,-6,'#00000022',2);line(0,-26,w,-26,'#ffffff1c',2.4)
 box(0,-7,w,7,vert(-7,7,...FLOORCO),K,1.6)
}
// Things that never move are painted once
const ROOM={
 workshop(w){planks(0,-RH,w,RH,'#a86c3f','#7a4828');nightWin(118,-112,62,44)
  box(14,-116,84,52,'#7d4a29',K,2.4,3);for(const [x,h,k] of [[24,30,0],[40,34,1],[58,28,2],[76,32,0]]){line(x,-108,x,-108+h,'#e0b070',4);line(x,-108,x,-108+h,K,1);if(k===0)box(x-8,-111,16,8,'#a9b6cc',K,1.8,1);else if(k===1){dot(x,-108,6,'#a9b6cc',K,1.8);dot(x,-111,2.4,K)}else poly([x-7,-112,x+7,-108,x+5,-98,x-5,-98],'#a9b6cc',K,1.8)}
  box(196,-112,92,7,'#8a5228',K,2);box(196,-82,92,7,'#8a5228',K,2);teddy(212,-112,18);robot(236,-112,20);teddy(262,-112,16,'#e8e2d8');gift(280,-112,15,1);toyTrain(256,-82,.62);teddy(278,-82,15,'#8a5228');gift(208,-82,16,4)
  box(24,-44,116,9,'#c98a4e',K,2.6,2);for(const x of [34,128])box(x-5,-35,10,29,'#8a5228',K,2.2);box(40,-26,82,16,'#7d4a29',K,2,1);dot(60,-18,2,gold);dot(100,-18,2,gold);toyTrain(108,-44,.9);box(38,-54,16,10,'#2fa866',K,1.6,1);garland(6,w-6,-RH+8,9)},
 hearth(w){bricks(0,-RH,w,RH,'#8a4a44','#5c2c34');box(52,-RH,104,RH-6,'#a65648',K,3);for(let v=-RH;v<-10;v+=12)line(52,v,156,v,'#ffd8c02f',1.4);box(44,-88,120,12,'#c98a4e',K,2.8,2);box(66,-66,76,60,'#1c0e1c',K,3,18)
  for(let i=0;i<5;i++){const x=56+i*24;poly([x-5,-77,x+5,-77,x+5,-64,x+12,-60,x+11,-54,x-4,-56],['#e8323c','#2fa866','#ffffff','#3c7ff0','#e8323c'][i],K,1.8);box(x-6.5,-79,13,5,'#fff',K,1.4,2)}candle(64,-88,14,0);candle(144,-88,14,0);star(104,-100,9,0,0)
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){const x=172+i*13+j*6.5,y=-13-j*11;dot(x,y,6.4,'#e0b070',K,2);dot(x,y,3,null,'#a0622e',1.4)}
  blob([10,-8,8,-40,14,-58,30,-58,34,-34,44,-28,44,-8],'#2f8a55',K,2.6,.4);box(10,-12,34,8,'#8a5228',K,1.8)},
 armory(w){planks(0,-RH,w,RH,'#6f86a8','#45567c');box(12,-112,80,62,'#33425f',K,2.4,2);for(let r=0;r<2;r++){box(12,-84+r*32,80,5,'#8a5228',K,1.6);for(let i=0;i<4;i++){const x=24+i*19;box(x-6,-98+r*32,12,14,'#e8263a',K,1.8,3);box(x-6,-94+r*32,12,4,'#fff')}}
  for(let r=0;r<4;r++)for(let i=0;i<5-r;i++)dot(24+i*17+r*8.5,-15-r*14,8.6,radial(24+i*17+r*8.5,-15-r*14,9,'#ffffff','#e3effb','#9dbbe0'),K,2)
  box(128,-70,64,64,'#5d6a86',K,3,5);box(136,-62,48,26,'#1a2740',K,2,3);dot(146,-22,7,'#e8323c',K,2);dot(172,-22,7,'#ffd24a',K,2);box(150,-RH,20,40,'#8b97b0',K,2.4)},
 generator(w){planks(0,-RH,w,RH,'#4d6a78','#2f4458');dot(74,-58,50,'#39344f',K,4);dot(74,-58,41,'#6a6288',K,2.4);box(30,-14,90,10,'#3a3550',K,2.4,2);box(136,-104,60,92,'#8a3a3a',K,3,5);for(let i=0;i<3;i++)dot(152+i*14,-90,5,'#f8f0d8',K,1.8);box(144,-76,44,20,'#1a2740',K,2,2);for(let i=0;i<4;i++)line(150+i*11,-46,150+i*11,-22,K,5);wire(110,-86,150,-104,-14,'#e8323c',4);wire(74,-108,20,-RH,6,'#ffd24a',4)},
 sort(w){planks(0,-RH,w,RH,'#8a6a9a','#5a4070');box(14,-RH,46,66,'#c9a03e',K,3);poly([14,-70,60,-70,52,-52,22,-52],'#a87f28',K,3);label('SANTA',37,-104,12,'#7a1326',null,0);label('MAIL',37,-90,14,'#7a1326',null,0);for(let j=0;j<3;j++)for(let i=0;i<4;i++)box(98+i*25,-118+j*22,22,18,'#4a3060',K,1.8);for(let i=0;i<9;i++)box(102+(i%4)*25,-108+floor(i/4)*22,13,8,'#fff8e8',K,1.1)},
 pack(w){planks(0,-RH,w,RH,'#7a9a8a','#486a68');nightWin(16,-116,50,38);nightWin(234,-116,50,38);garland(6,w-6,-RH+8,9)},
 load(w){planks(0,-RH,w,RH,'#a8785a','#744a40');box(120,-118,74,8,'#8a5228',K,2);gifts(157,-118,3,17,2);box(16,-116,64,38,'#fff8e8',K,2.4,2);label('GIFTS',48,-104,13,'#c9243c',null,0);garland(6,w-6,-RH+8,9)},
 garage(w){bricks(0,-RH,w,RH,'#77839c','#4a5570');box(14,-116,66,40,'#33425f',K,2.4,2);for(let i=0;i<4;i++){const x=24+i*15;line(x,-110,x,-86,'#cfd8ea',4);dot(x,-109,4,'#cfd8ea',K,1.4)}for(let i=0;i<3;i++){dot(186,-18-i*22,15,'#2c2744',K,3,10);dot(186,-18-i*22,6,'#8b97b0',K,1.6,4)}barrel(24,-7,1,'#8a2a34');stripes(90,-RH+6,104,10)},
 radio(w){planks(0,-RH,w,RH,'#5a6a9a','#354270');box(14,-122,128,72,'#123a5a',K,3,3);for(const p of [[24,-104,40,-112,58,-108,60,-92,46,-86,44,-72,34,-82],[70,-110,96,-116,124,-108,128,-94,108,-88,96,-94,84,-86,74,-96],[80,-82,94,-82,96,-68,86,-58,78,-70],[114,-72,130,-72,128,-62,114,-62]])blob(p,'#3f9a6a','#0d2438',1.4,.4);box(14,-40,122,8,'#c98a4e',K,2.2);for(const x of [24,124])box(x-4,-32,8,26,'#8a5228',K,2);box(36,-64,46,24,'#8a3a3a',K,2.4,3);dot(48,-52,7,'#f8f0d8',K,1.6);for(let i=0;i<3;i++)line(62,-58+i*5,76,-58+i*5,K,1.8)},
 bells(w){planks(0,-RH,w,RH,'#6a4a8a','#40285e');box(10,-RH+8,w-20,12,'#8a5228',K,3,2);for(let i=0;i<3;i++)star(40+i*110,-34,8,0,1);garland(6,w-6,-RH+24,8)},
 decor(w){planks(0,-RH,w,RH,'#a86a7a','#6f3f56');box(12,-112,86,6,'#8a5228',K,1.8);box(12,-80,86,6,'#8a5228',K,1.8);for(let j=0;j<2;j++)for(let i=0;i<5;i++)dot(22+i*17,-120+j*32,7,radial(22+i*17,-120+j*32,8,'#fff',BULB[(i+j*2)%5],'#3a1430'),K,1.8);box(114,-44,84,8,'#c98a4e',K,2.2);box(120,-36,8,30,'#8a5228',K,2);box(184,-36,8,30,'#8a5228',K,2);dot(140,-54,10,'#ffd24a',K,2.2);dot(140,-54,4,'#8a5228',K,1.4);dot(166,-54,10,'#e8323c',K,2.2);dot(166,-54,4,'#8a5228',K,1.4);for(let i=0;i<3;i++)box(16+i*28,-32,24,24,['#e8323c','#2fa866','#3c7ff0'][i],K,2,2)},
 infirmary(w){planks(0,-RH,w,RH,'#b9d6e0','#7fa3b8');for(const x of [18,112]){box(x,-28,80,10,'#fff',K,2.2,3);box(x,-36,22,12,'#e6f0fa',K,1.8,4);box(x+24,-34,56,13,x<50?'#e8323c':'#2fa866',K,2,4);for(const q of [x+4,x+74])line(q,-18,q,-7,K,4)}box(86,-120,38,38,'#fff',K,2.6,4);box(100,-114,10,26,'#e8323c');box(92,-106,26,10,'#e8323c');nightWin(152,-116,42,34)},
 kitchen(w){bricks(0,-RH,w,RH,'#c08a5a','#8a5a40');box(16,-78,72,71,'#8a2a34',K,3,6);box(26,-60,52,34,'#ff9a35',K,2.6,3);for(let i=0;i<4;i++)dot(28+i*16,-70,3.6,'#f8f0d8',K,1.3);box(44,-RH,18,58,'#5d6a86',K,2.4);box(110,-44,88,8,'#f2f6fc',K,2.2,2);box(114,-36,80,29,'#c98a4e',K,2.2);for(let i=0;i<4;i++)ginger(122+i*18,-44,17);box(112,-112,84,6,'#8a5228',K,1.8);for(let i=0;i<5;i++)box(116+i*16,-126,11,14,['#e8323c','#fff','#2fa866'][i%3],K,1.6,2)},
 vaultL(w){vaultArt(w);gifts(w/2-4,-7,17,30,3,176)},vaultR(w){vaultArt(w);gifts(w/2+4,-7,17,30,9,176)},vault(w){vaultArt(w);gifts(60,-7,6,27,5,84);gifts(240,-7,6,27,8,84);dot(150,-62,50,'#c9a03e',K,4);dot(150,-62,40,'#8a93b0',K,3);for(let i=0;i<8;i++){const a=i*PI/4;dot(150+45*cos(a),-62+45*sin(a),3,'#5a4010')}}
}
function vaultArt(w){box(0,-RH,w,RH,vert(-RH,RH,'#5a6890','#333d64'));for(let j=0,v=-RH;v<0;v+=24,j++)for(let u=(j%2)*-24;u<w;u+=48)box(u+1,v+1,46,22,j%2?'#5f6f98':'#54628a','#262d50',2,3);for(let i=0;i<10;i++)dot(rand(i*3+w)*w,-RH+rand(i*7)*40,3,'#cfe6ff88');box(0,-7,w,7,'#6a5a3a',K,1.6)}
function stripes(x,y,w,h){box(x,y,w,h,'#fff',K,2);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.7)poly([x+i,y+h,x+i+h*.85,y+h,x+i+h*1.7,y,x+i+h*.85,y],'#e8263a');pop()}
function fire(x,y,w,h,sd=0){ // living flames
 lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}
}
function belt(x,w,y,t,items=1,v=42){box(x,y,w,10,'#3a3550',K,2.4,5);for(let i=0;i<w/20;i++)dot(x+10+i*20,y+5,3.6,'#8b97b0',K,1.3);for(let i=0;i<w/12;i++){const u=(i*12+t*v)%w;line(x+u,y+.5,x+u+4,y+.5,'#8b97b0',2)}}
const ROOMLIVE={
 workshop(w){hangLamp(150,-RH,12);lite(150,-104,110,'#ffc46a',.5);const u=(T*.5)%1;if(L<6){push(66,-44);box(-7,-10*sat(u*2),14,10*sat(u*2),'#e8323c');pop()}},
 hearth(w){fire(104,-9,58,46);for(const x of [64,144])candle(x,-88,14)},
 armory(w){const q=(T*1.1)%1,p=q<.3?E(0,.3,q):1-E(.35,.8,q);box(153,-RH+34,14,16+20*p,'#c6d2e6',K,2);box(142,-RH+48+20*p,36,10,'#8b97b0',K,2.4,2);dot(160,-42,9,'#fff',K,2);if(q>.35){const e=(q-.35)/.65;dot(160-80*e,-20-26*sin(e*PI),8,'#fff',K,2)}},
 generator(w){const p=power(0,0),a=T*7*min(1,p*1.2+.02);for(let i=0;i<6;i++){const q=a+i*PI/3;line(74,-58,74+38*cos(q),-58+38*sin(q),K,8);line(74,-58,74+38*cos(q),-58+38*sin(q),'#c9a03e',4)}dot(74,-58,11,'#c9a03e',K,2.6);if(p>.3){lite(74,-58,60,'#ffd24a',.4*p);if(rand(floor(F/4))>.6)lightning(40,-90,108,-90,'#8ff0ff',.3,3,1)}const l=p*36;box(148,-72,l,12,p>.4?'#52e08a':'#ff5a4a');for(let i=0;i<3;i++){const g=-PI*.75+PI*.5*p+.1*sin(T*9+i);line(152+i*14,-90,152+i*14+4*cos(g),-90+4*sin(g),'#e8323c',1.8)}},
 sort(w){belt(10,w-10,-30,T);for(let i=0;i<3;i++){const u=((T*42+i*74)%222);if(u<196)gift(8+u,-30,22,i+floor((T*42+i*74)/222)*3)}const q=(T*1.4)%1;box(28,-54+16*q,16,10,'#fff8e8',K,1.4)},
 pack(w){belt(0,w,-30,T);for(let i=0;i<5;i++){const s=T*42+i*74,u=s%370-30;if(u>-20&&u<316)gift(u,-30,u<130?20:24,i+floor(s/370)*5)}const q=abs(sin(T*3));box(116,-104,70,40,'#c9243c',K,3,6);label('WRAP',151,-85,17,'#fff3d8',K,3);box(138,-64,26,8+8*q,'#ffd24a',K,2.2,2);for(const d of [0,1]){dot(128+d*46,-60,8,'#fff3e0',K,2.2);dot(128+d*46,-60,3,'#c9243c')}if(q>.95)sparkle(151,-48,.08,7)},
 load(w){belt(0,120,-30,T);for(let i=0;i<2;i++){const s=T*42+i*74,u=s%148;if(u<118)gift(u,-30,23,i+floor(s/148)*2);else{const e=(u-118)/30;gift(118+24*e,-30+16*e*e,23,i+floor(s/148)*2,e*.4)}}gifts(160,-7,3,22,4)},
 garage(w){hangLamp(105,-RH,10)},
 radio(w){for(let i=0;i<6;i++){const p=power(0,-200)>.3;dot([36,54,90,112,88,122][i],[-98,-94,-102,-98,-72,-67][i],2.6,p?(sin(T*4+i)>0?'#ffd24a':'#ff5a4a'):'#5a6a8a',K,1)}const b=sin(T*6)>0&&(o_alarm>0);dot(176,-112,9,b?'#ff3a3a':'#7a2a34',K,2.4);box(166,-106,20,6,'#5d6a86',K,1.8);if(b)lite(176,-112,70,'#ff3a3a',.8)},
 bells(w){for(let i=0;i<3;i++){const s=[34,46,34][i],a=.26*sin(T*3.2+i*1.1)*bellSwing;push(56+i*94,-RH+20,a);line(0,0,0,16,K,5);bell(0,16+s*.8,s*1.5);pop()}},
 decor(w){hangLamp(155,-RH,12);const a=T*3;for(let i=0;i<5;i++)dot(140+7*cos(a+i),-54+7*sin(a+i),1.4,BULB[i])},
 infirmary(w){},
 kitchen(w){lite(52,-44,46,'#ff9a35',.6);for(let i=0;i<4;i++){const e=(T*.7+i/4)%1;puff(150+6*sin(e*7+i),-50-46*e,10+18*e,i,.34*(1-e))}dot(156,-52,15,'#5d6a86',K,2.6,12);dot(156,-60,13,'#6a3a22',K,2,4)},
 vaultL(){},vaultR(){},vault(w){const a=vaultTurn;push(150,-62,a);for(let i=0;i<4;i++){c.rotate(PI/2);line(0,0,30,0,K,9);line(0,0,30,0,'#ffd24a',5);dot(30,0,6,'#ffd24a',K,2)}pop();dot(150,-62,9,'#c9a03e',K,2.4);lantern(26,-RH+34,1,1);lantern(274,-RH+34,1,1)}
}
let o_alarm=0,bellSwing=.4,vaultTurn=0
// room: column, floor, kind, level it arrives
const PLAN=[[0,0,'workshop',1],[-1,0,'hearth',2],[1,0,'armory',3],[-2,0,'generator',5],[-1,1,'sort',6],[0,1,'pack',6],[1,1,'load',6],[2,0,'garage',7],[-1,2,'radio',7],[0,2,'bells',8],[2,1,'infirmary',8],[1,2,'decor',9],[-2,1,'kitchen',9],[-1,-1,'vaultL',10],[0,-1,'vault',10],[1,-1,'vaultR',10]]
const roomPic=k=>{const w=k==='workshop'||k==='pack'||k==='bells'||k==='vault'?300:210;return layer('room_'+k,w,RH,()=>{c.translate(0,RH);shell(w,['#777','#555']);ROOM[k](w);box(0,-7,w,7,vert(-7,7,...FLOORCO),K,1.6);const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#1a0f3a66');g.addColorStop(.3,'#1a0f3a00');box(0,-RH,w,RH,g)},2.1)}
let burnt={} // room kind -> 0..1 scorched, iced -> frozen
let frozen={}
function room(col,f,k){
 const [x0,x1]=COL[col],w=x1-x0,y=-f*RH,p=power((x0+x1)/2,y-RH/2)
 push(x0,y);c.beginPath();c.rect(0,-RH,w,RH);c.clip()
 c.drawImage(roomPic(k),0,-RH,w,RH);ROOMLIVE[k](w)
 if(burnt[k]>0){box(0,-RH,w,RH,'#1a0a12');c.globalAlpha=1;push();alpha(1-.75*burnt[k]);c.drawImage(roomPic(k),0,-RH,w,RH);pop()}
 pop()
 return p
}
function roomDark(col,f){const [x0,x1]=COL[col],y=-f*RH,p=power((x0+x1)/2,y-RH/2);if(p<.98){push();alpha(.66*(1-p));box(x0,y-RH,x1-x0,RH,'#060a28');pop()}else lite((x0+x1)/2,y-RH*.6,(x1-x0)*.62,'#ffc06a',.2,RH*.8)
 const z=frozen[col+'_'+f]??0;if(z>0){push();alpha(z*.75);c.beginPath();c.rect(x0,y-RH,x1-x0,RH);c.clip();box(x0,y-RH,x1-x0,RH,'#9fdcff77');for(let i=0;i<9;i++)shard(x0+(x1-x0)*(i+.5)/9,y+4,30+44*rand(i+col*3+f),24,(rand(i)-.5)*.5,i%2);icicles(x0,x1,y-RH+6,46,col*3+f);pop()}}
// Structure around the rooms ------------------------------------------------
function posts(x,y0,y1){box(x-7,y0,14,y1-y0,L<6?hor(x-7,14,'#a86c3f','#6d3f24'):hor(x-7,14,'#d8dfee','#8b97b0'),K,2.6);for(let v=y0+16;v<y1-8;v+=34)if(L<6)line(x-4,v,x+4,v+6,'#3a1e1466',1.6);else dot(x,v,2.2,'#5d6a86')}
function slab(x0,x1,y){box(x0,y-5,x1-x0,11,L<6?vert(y-5,11,'#b87a48','#6d3f24'):vert(y-5,11,'#f2f6fc','#9aa9c4'),K,2.6,2);if(L>=6)clip(x0,y-2,x1-x0,5),poly([x0,y-2,x1,y-2,x1,y+3,x0,y+3],'#e8263a'),(()=>{for(let x=x0-6;x<x1;x+=18)poly([x,y+3,x+9,y+3,x+14,y-2,x+5,y-2],'#fff')})(),pop()}
function gable(x0,x1,y,h){ // pitched snow roof, attic window, chimney
 const m=(x0+x1)/2,w=x1-x0
 box(x1-78,y-h-16,34,h*.8,null);push();bricks(x1-80,y-h*.98,34,h*.8,'#b0443a','#7c2a30');box(x1-80,y-h*.98,34,h*.8,null,K,3);box(x1-86,y-h*1.02,46,12,'#8a3a3a',K,2.8,2);snowcap(x1-86,x1-40,y-h*1.02+1,11,3);pop()
 for(let i=0;i<6;i++){const e=(T*.34+i/6)%1;puff(x1-63+60*e*(.6+wind*2)+8*sin(e*7+i),y-h*1.05-120*e,18+50*e,i,.42*(1-e)*min(1,power(0,0)+.3))}
 poly([x0-8,y,m,y-h,x1+8,y],'#7a4828',K,4);for(let i=1;i<6;i++){const v=y-h*i/6,q=w/2*(1-i/6);line(m-q,v,m+q,v,'#3a1e1455',2)}
 dot(m,y-h*.42,21,'#5a3320',K,3);dot(m,y-h*.42,16,power(0,y)>.2?'#ffd77a':'#2a3558',K,2);line(m,y-h*.42-16,m,y-h*.42+16,'#5a3320',4);line(m-16,y-h*.42,m+16,y-h*.42,'#5a3320',4);if(power(0,y)>.2)lite(m,y-h*.42,60,'#ffb347',.6)
 const t=16;blob([x0-26,y+7,x0-22,y-9,m-w*.25,y-h*.56-t,m,y-h-t-4,m+w*.25,y-h*.56-t,x1+22,y-9,x1+26,y+7,x1+8,y+3,m+w*.24,y-h*.46,m,y-h+9,m-w*.24,y-h*.46,x0-8,y+3],vert(y-h-t,h+t,'#ffffff','#e8f2fd','#b4d0ee'),K,3,.45);icicles(x0-20,x0+8,y+6,15,1);icicles(x1-6,x1+22,y+6,15,4)
 lights(x0-20,y+2,m,y-h+6,8,0,1);lights(m,y-h+6,x1+20,y+2,8,0,3)
}
function flatRoof(x0,x1,y,sd=0){box(x0-8,y-11,x1-x0+16,13,L<6?'#7a4828':'#c4cfe2',K,2.8,2);for(let x=x0-4;x<x1-10;x+=32)box(x,y-26,19,17,L<6?'#a86c3f':'#e6ecf6',K,2.4,2);for(let x=x0-4,i=0;x<x1-10;x+=32,i++)snowcap(x,x+19,y-25,7,i+sd);lights(x0-6,y+4,x1+6,y+4,12,0,sd)}
function iceWall(x,h,d=1,o={}){ // o.crack 0..1, o.hole 0..1; walkway behind the crenels
 const w=o.w??116,B=[['#e9fbff','#9fdcf8','#4f9fdc'],['#d6f3ff','#8accf2','#3f8ccc']]
 push(x,0);if(o.fallen)c.translate(0,h*o.fallen)
 for(let r=0;r*30<h;r++)for(let i=-1;i<3;i++){const u=-w/2+i*w/2+(r%2?w/4:0)-w/4,a=max(-w/2,u),b=min(w/2,u+w/2);if(b-a<4)continue;const y=-r*30-30,C=B[(r+i+4)%2];if(o.hole&&hypot((a+b)/2,(y+15)+h*.42)<h*.48*o.hole)continue
  box(a,y,b-a,30,grad(a,y,b-a,30,...C),K,2.4,4);poly([a+5,y+5,b-8,y+5,a+9,y+18],'#ffffff77');line(a+6,y+24,b-6,y+24,'#2f78b055',2)}
 if(!o.hole)for(let i=0;i<3;i++){const u=-w/2+i*(w/3);box(u+3,-h-19,w/3-8,20,vert(-h-19,20,'#ffffff','#a9dcf6'),K,2.4,3);snowcap(u+3,u+w/3-5,-h-18,7,i)}
 if(o.crack>0){push();alpha(o.crack);for(const p of [[-10,-h*.5,-26,-h*.66,-22,-h*.8,-38,-h*.92],[-10,-h*.5,8,-h*.6,20,-h*.84],[-10,-h*.5,-24,-h*.3,-16,-h*.1],[-10,-h*.5,18,-h*.38,34,-h*.2]]){curve(p,'#1f4f8a',5);curve(p,'#f4feff',2)}pop()}
 for(let i=0;i<5;i++)shard(-w/2+w*(i+.5)/5+4*(rand(i)-.5),5,20+16*rand(i*3),14,(rand(i)-.5)*.7,i%2)
 pop();if(!o.nolight)lights(x-w/2,-h-6,x+w/2,-h-6,8,5,2)
}
function tower(x,h,d=1){ // round brick tower with a striped roof; gun platform at −h
 push(x,0);bricks(-54,-h,108,h,'#b84a40','#7a2832');box(-54,-h,108,h,null,K,4);box(-54,-h,30,h,'#ffffff1c');box(26,-h,28,h,'#1a0a2a44')
 for(let v=-h+58;v<-50;v+=92){box(-15,v,30,40,'#5a3320',K,2.6,15);box(-10,v+5,20,30,power(x,v)>.2?'#ffd77a':'#25305a',K,2,10);line(0,v+5,0,v+35,'#5a3320',3);line(-10,v+20,10,v+20,'#5a3320',3);if(power(x,v)>.2)lite(0,v+20,46,'#ffb347',.55);snowcap(-17,17,v+42,6,v)}
 poly([-54,-h+22,-72,-h,72,-h,54,-h+22],'#8a3a3a',K,3.4);box(-74,-h-10,148,12,'#e6ecf6',K,3,3);for(let u=-70;u<62;u+=29)box(u,-h-28,18,19,'#e6ecf6',K,2.6,2),snowcap(u,u+18,-h-27,7,u);pop()
 lights(x-72,-h+6,x+72,-h+6,10,0,d+2);candy(x-d*66,0,96,11,d)
}
function gate(x,h=150){for(const d of [-1,1]){box(x+d*62-13,-h,26,h,'#fff',K,3.4,4);clip(x+d*62-13,-h,26,h);for(let v=-h-20;v<0;v+=30)poly([x+d*62-13,v+18,x+d*62+13,v,x+d*62+13,v+15,x+d*62-13,v+33],'#e8263a');pop();box(x+d*62-13,-h,26,h,null,K,3.4,4);dot(x+d*62,-h-10,15,radial(x+d*62,-h-10,16,'#fff','#ffd24a','#b9720e'),K,3)}
 c.beginPath();c.arc(x,-h,62,PI,TAU);paint(null,K,20);c.beginPath();c.arc(x,-h,62,PI,TAU);paint(null,'#2f9460',13);for(let i=0;i<=8;i++){const a=PI+i*PI/8,p=power(x,-h);dot(x+62*cos(a),-h+62*sin(a),5,p>.1?BULB[i%5]:'#3a4566',K,1.4);if(p>.1)lite(x+62*cos(a),-h+62*sin(a),20,BULB[i%5],.7*p)}star(x,-h-66,17,0,power(x,-h))}
// The great tree. lit: 0..1 from the lowest branch up; dec: ornaments 0..1; star 0 none, 1 dark, 2 lit
function bigTree(x,y,h,o={}){
 const lit=o.lit??1,dec=o.dec??1,n=8,W=q=>h*(.36-.33*q)*(1+.0*q)
 push(x,y,(o.tilt??0)+.004*sin(T*.9))
 if(lit>.02)lite(0,-h*.42*lit,h*.62,'#ffd27a',.3*lit,h*.66*lit)
 const pic=layer('tree',800,1000,()=>{c.translate(400,985);const h=960,W=q=>h*(.36-.33*q);box(-34,-90,68,94,hor(-34,68,'#8a5228','#4a2818'),K,6);
  for(let i=0;i<n;i++){const q=i/n,b=-h*(.075+.85*q*(1-.1*q)),w=W(q),t=h*(.25-.09*q),p=[],m=9;for(let j=0;j<=m;j++)p.push(mix(-w,w,j/m),b+(j%2?-10:18)*(1-q*.5)-abs(j/m-.5)*-14);p.push(w*.16,b-t,-w*.16,b-t)
   poly(p,hor(-w,2*w,'#49a878','#23805a','#155044','#0f3340'),K,6);for(let j=0;j<16;j++){const u=(rand(j*7+i)-.5)*1.6*w*.8,v=b-14-rand(j*3+i)*t*.6*(1-abs(u)/w);curve([u-16,v,u,v+10,u+16,v],j%2?'#5fc28e88':'#0f403a88',4)}
   for(let j=0;j<m;j++)if(rand(i*13+j)>.25){const a=mix(-w,w,(j+.1)/m),e=mix(-w,w,(j+.9)/m);blob([a,b+2,a+6,b-12*(1-q*.4),e-6,b-14*(1-q*.4),e,b+2,(a+e)/2,b+5],vert(b-16,22,'#fff','#cfe2f7'),null)}}},1)
 c.drawImage(pic,-h*400/960,-h*985/960,h*800/960,h*1000/960)
 // ornaments and light strings
 for(let i=0;i<n;i++){const q=i/n,b=-h*(.075+.85*q*(1-.1*q)),w=W(q)*.9,on=lit>=q+.06?1:0,m=max(4,round(13*(1-q*.75)))
  if(dec>q){for(let j=0;j<=m;j++){const u=j/m,X=mix(-w,w,u),Yy=b-h*.034+h*.03*sin(u*PI)-h*.02,k=(j+i*2)%5,tw=.6+.4*sin(T*3+j*1.7+i);dot(X,Yy,h*.0085,on?BULB[k]:'#34506a',K,1.2,h*.011);if(on)lite(X,Yy,h*.042,BULB[k],.85*tw)}
   for(let j=0;j<max(2,5-floor(i/2));j++){const X=mix(-w*.76,w*.76,(j+.5)/max(2,5-floor(i/2)))+h*.012*(i%2?1:-1),Yy=b-h*.075,r=h*.0165,co=['#ff4a4a','#ffd23a','#5a8aff','#ff7ae0','#ffffff'][(j+i*3)%5];line(X,Yy-r*1.8,X,Yy-r,K,1.6);dot(X,Yy,r,radial(X,Yy,r*1.05,'#ffffff',on?co:'#4a5a86','#1f1040'),K,max(1.4,h*.004))}}}
 if(o.star)star(0,-h*1.0,h*(o.star>1?.062:.055),o.star>1?.06*sin(T*2):0,o.star>1?1:0)
 if(o.star>1){const s=o.beam??0;adding(()=>{for(let i=0;i<8;i++){push(0,-h,i*PI/4+T*.12);alpha(.2+.1*sin(T*2+i));poly([0,-4,h*.5,-14,h*.5,14,0,4],grad(0,0,h*.5,0,'#ffe9a0','#ffe9a000'));pop()}})}
 pop()
}
// Everything standing at level L. up(kind) gives the build-in state 0..1 of this level's new parts
let sideways={}
const slide=(r,s)=>s>=1||r[1]<0?[0,0]:sideways[r[2]]?[sideways[r[2]]*1100*(1-s)**2,-16*(1-s)]:[0,-900*(1-s)**2]
function structure(o={}){
 const have=PLAN.filter(r=>r[3]<L||r[3]===L&&stage(r[2])>0),top={}
 for(const r of have)top[r[0]]=max(top[r[0]]??-1,r[1])
 // basement rock
 if(have.some(r=>r[1]<0)){const q=max(...have.filter(r=>r[1]<0).map(r=>r[3]<L?1:stage(r[2])));blob([-392,2,-398,70,-384,RH*q+28,-200,RH*q+40,0,RH*q+34,200,RH*q+42,386,RH*q+28,398,70,392,2],vert(0,RH+40,'#8fb4dc','#5a7cb0','#32508a'),K,4,.4);for(let i=0;i<12;i++)poly([-380+i*66,RH*q+20,-364+i*66,RH*q+8,-350+i*66,RH*q+22],'#cfe6ff66')}
 const tf=L>=9?null:0,cy=-(max(top[0]??0,0)+1)*RH
 for(const r of have){const [x0,x1]=COL[r[0]],s=r[3]<L?1:stage(r[2]),y=-r[1]*RH;push(...slide(r,s));if(r[1]<0&&s<1){c.beginPath();c.rect(x0,y-RH,x1-x0,RH*s);c.clip()}room(r[0],r[1],r[2]);pop()}
}
function structureFront(o={}){ // beams, roofs and outside lights, in front of the rooms but behind the crew outside
 const have=PLAN.filter(r=>r[3]<L||r[3]===L&&stage(r[2])>0),top={}
 for(const r of have){const s=r[3]<L?1:stage(r[2]);if(s>=1)top[r[0]]=max(top[r[0]]??-1,r[1]);const [x0,x1]=COL[r[0]],y=-r[1]*RH,dy=0;push(...slide(r,s));if(!(r[1]<0&&s<1)){roomDark(r[0],r[1]);posts(x0,y-RH,y);posts(x1,y-RH,y);slab(x0-7,x1+7,y-RH);slab(x0-7,x1+7,y)}pop()}
 for(const k of [-2,-1,1,2])if(top[k]!==undefined&&top[k]>=0){const [x0,x1]=COL[k];flatRoof(x0+(k>0?6:-6),x1+(k>0?6:-6),-(top[k]+1)*RH-5,k+4)}
 const lift=o.lift??0,ry=-(max(0,top[0]??0)+1)*RH-5
 if(L<9||L===9&&stage('tree')<=0){push(0,-lift);gable(COL[0][0],COL[0][1],ry,112);pop()}else flatRoof(COL[0][0],COL[0][1],ry,9)
}
function ladder(x,y0,y1){for(const [q,z] of [[K,6],['#ffcf5a',3]]){line(x-9,y0,x-9,y1,q,z);line(x+9,y0,x+9,y1,q,z)}for(let v=min(y0,y1)+8;v<max(y0,y1);v+=13){line(x-9,v,x+9,v,K,5);line(x-9,v,x+9,v,'#c98a4e',2.6)}}
function ladders(){const f=PLAN.filter(r=>r[0]===0&&(r[3]<L||r[3]===L&&stage(r[2])>=1)).map(r=>r[1]);for(const q of f)if(f.includes(q+1))ladder(-126,-q*RH-6,-(q+1)*RH-12)}
// Rooms arrive hanging from three huge baubles
function balloons(x,y,k=1){for(const [u,v,co] of [[-62,-176,'#ff5a4a'],[0,-214,'#ffd23a'],[62,-176,'#4ab8ff']]){line(x,y,x+u*k,y+v*k+44,K,2.4);dot(x+u*k,y+v*k,44*k,radial(x+u*k,y+v*k,46*k,'#ffffff',co,'#4a1038'),K,3.4);box(x+u*k-8,y+v*k+40*k,16,10,'#ffcf5a',K,2.2,2)}}
function gateDoor(x,open,h=150){box(x-50,-h+4,100,h-4,'#0a0a24cc');c.save();c.beginPath();c.rect(x-50,-h-2,100,h+4);c.clip();push(0,-h*open);for(let r=0;r<5;r++)for(let i=0;i<2;i++)box(x-50+i*50,-h+r*31,50,31,grad(x-50+i*50,-h+r*31,50,31,'#e9fbff','#9fdcf8','#4f9fdc'),K,2.6,4);star(x,-h*.52,19,0,1);pop();c.restore();gate(x,h)}
const roofY=k=>{const t=PLAN.filter(r=>r[0]===k&&r[1]>=0&&(r[3]<L||r[3]===L&&stage(r[2])>=1)).map(r=>r[1]);return t.length?-(max(...t)+1)*RH-16:0}
// ===================== Vehicles =====================
function sleigh(x,y,o={}){ // red sleigh facing right
 push(x,y,o.tilt??0,(o.d??1)*(o.s??1),o.s??1);for(const [q,z] of [[K,8],['#ffcf5a',4]])curve([-78,-4,-40,-3,52,-3,84,-8,96,-28,84,-38],q,z);for(const u of [-44,30])for(const [q,z] of [[K,7],['#ffcf5a',3.4]])line(u,-4,u+4,-24,q,z)
 if(o.n!==0)gifts(-22,-40,o.n??9,24,o.sd??1)
 blob([-78,-24,-86,-66,-70,-74,-56,-52,20,-46,46,-58,66,-78,80,-64,66,-26,0,-20],grad(-80,-70,40,60,'#ff5a4a','#c9142c','#7a0f2c'),K,4,.45);curve([-74,-62,-60,-42,20,-36,54,-48,70,-66],'#ffd24a',4);star(-28,-32,0,0,0);for(let i=0;i<4;i++)dot(-46+i*26,-30,3.4,'#ffd24a',K,1.4);pop()}
function snowcat(x,y,o={}){ // the rescue car on tracks, facing right
 const a=(o.dist??0)/14,j=(o.run??0)*1.6*sin(T*34);push(x,y,o.tilt??0,(o.d??1)*(o.s??1),o.s??1);
 blob([-104,-20,-96,-42,-60,-46,64,-46,100,-40,108,-20,96,-3,0,-1,-92,-3],'#2c2744',K,4,.5);for(let i=0;i<22;i++){const u=((i*10+a*14)%220+220)%220-110;if(abs(u)<100)line(u,-2,u+3,-7,'#8b97b0',3.4),line(-u,-45,-u-3,-40,'#8b97b0',3)}for(const u of [-76,-38,0,38,76]){dot(u,-23,15,'#6a7596',K,3);for(let k=0;k<3;k++)line(u,-23,u+11*cos(a+k*2.1),-23+11*sin(a+k*2.1),'#2c2744',3);dot(u,-23,4,'#ffd24a',K,1.4)}
 push(0,j);blob([-104,-46,-104,-104,-84,-112,14,-112,34,-106,58,-76,100,-68,106,-46],grad(-100,-112,60,70,'#ff5a4a','#d01a30','#8a1030'),K,4,.3);box(-90,-104,60,34,'#ffe9b0',K,3,5);blob([-18,-104,10,-104,46,-72,-18,-72],'#a9e8ff',K,3,.2);poly([-12,-100,0,-100,14,-76,-12,-76],'#ffffff66');dot(-64,-58,0,K);box(-6,-66,26,10,'#fff');for(const [u,v,w,q] of [[-60,-68,7,22],[-68,-60,22,7]])0
 box(-66,-68,8,24,'#fff');box(-74,-60,24,8,'#fff');box(-60,-124,40,12,'#ffb52e',K,3,4);if(sin(T*12)>0){lite(-40,-120,70,'#ffb52e',.9)}dot(98,-60,8,'#fff6c4',K,3);lite(100,-60,46,'#ffe9a0',.8);if(o.beam!==0)adding(()=>{alpha(.22);poly([100,-64,430,-150,430,30,100,-54],grad(100,0,330,0,'#fff0b0','#fff0b000'))});snowcap(-100,20,-110,10,6)
 if(o.plow){poly([104,-66,142,-74,132,-34,146,0,108,-6],hor(100,46,'#ffcf5a','#c98a1e'),K,4);for(let i=0;i<3;i++)line(108,-54+i*17,136,-60+i*19,'#fff',3)}
 if(o.crew)o.crew.forEach((n,i)=>{c.save();if(i<2){box(0,0,0,0,'#000');ball(n,[8,-60,-36][i],[-78,-72,-72][i]+6,15,1,{mood:o.mood??2})}c.restore()})
 pop();pop()}
function biplane(x,y,o={}){push(x,y,(o.tilt??0)+.03*sin(T*3),(o.d??1)*(o.s??1),o.s??1);const p=T*40;curve([-40,34,-10,30,30,30,52,24],K,8);curve([-40,34,-10,30,30,30,52,24],'#ffcf5a',4);line(-14,8,-16,30,K,5);line(18,8,20,30,K,5)
 for(const u of [-26,30]){line(u,-46,u+4,2,K,5)}blob([-110,-16,-118,-44,-98,-46,-80,-20,40,-24,66,-14,68,8,40,18,-60,10],grad(-100,-30,40,60,'#ff5a4a','#d01a30','#8a1030'),K,4,.35);stripes(-74,-16,34,22);box(-50,-56,112,12,'#fff3e0',K,3.4,5);box(-46,-2,112,12,'#fff3e0',K,3.4,5);for(let i=0;i<5;i++)box(-44+i*22,-54,10,8,'#e8263a');if(o.n)ball(o.n,-6,-14,17,1,{mood:o.mood??2,run:.2});poly([4,-24,20,-24,12,-36],'#a9e8ff',K,2.4);dot(70,-4,10,'#ffd24a',K,3);push(74,-4);for(const s of [0,1]){c.save();c.scale(1,cos(p+s*1.6));poly([-3,0,-5,-46,5,-46,3,0,5,46,-5,46],'#8a5228',K,2.4);c.restore()}pop();pop()}
// ===================== Weapons. Origin: floor under the mount; returns the muzzle =====================
function gun(k,x,y,d,a,q,n,o={}){ // k kind, d side, a aim (up is negative), q seconds since the last shot
 const kick=q>=0&&q<.6?exp(-9*q):0,s=o.s??1;push(x,y,0,d*s,s);let mz=[60,-40]
 if(n&&k!=='star')ball(n,k==='lamp'?-34:-36-kick*3,0,20,1,{mood:o.mood??2,tilt:-.06*kick})
 const lx=4,ly=-34;for(const u of [-14,14])for(const [w,z] of [[K,9],['#8a5228',5]])line(lx,ly+4,lx+u,0,w,z);push(lx,ly,a);c.translate(-kick*(k==='candy'||k==='mortar'?13:5),0)
 if(k==='snow'){box(-22,-10,34,20,'#c9243c',K,3,5);for(let i=0;i<3;i++){const v=-7+7*i+(q<.3?2*sin(T*60+i*2):0);box(10,v-3,42,6,'#eef4fc',K,2,2);for(let j=0;j<3;j++)box(15+j*12,v-2,5,4,'#e8263a')}box(48,-11,7,22,'#ffcf5a',K,2.4,2);poly([-20,-10,6,-10,14,-34,-28,-34],'#a9b6cc',K,2.8);for(let i=0;i<4;i++)dot(-18+i*9,-35,6,'#fff',K,1.8);mz=[58,0]}
 else if(k==='candy'){blob([-34,-15,-40,0,-34,15,54,19,60,0,54,-19],hor(-40,100,'#fff','#fff'),K,3.4,.3);c.save();c.beginPath();c.rect(-34,-16,86,33);c.clip();for(let i=0;i<6;i++)poly([-38+i*19,18,-28+i*19,18,-18+i*19,-18,-28+i*19,-18],'#e8263a');c.restore();box(50,-22,13,44,'#ffcf5a',K,3,4);dot(-38,0,8,'#ffcf5a',K,2.6);mz=[66,0]}
 else if(k==='heat'){dot(-20,0,24,radial(-20,0,25,'#ffd8a0','#d2742c','#6a2a1a'),K,3.4);ring(-20,0,15,'#ffcf5a',3);box(2,-9,38,18,hor(2,38,'#d2742c','#8a3a1a'),K,3,3);poly([38,-10,60,-19,60,19,38,10],'#5d6a86',K,3);lite(56,0,34,'#ff7a1e',.8+.2*sin(T*20));for(let i=0;i<3;i++){const e=(T*1.3+i/3)%1;puff(-22-10*e,-26-40*e,8+18*e,i,.4*(1-e))}mz=[62,0]}
 else if(k==='lamp'){blob([-16,-22,-24,0,-16,22,20,28,20,-28],hor(-24,46,'#8a93b0','#39344f'),K,3.4,.35);dot(21,0,8,'#fffbe0',K,3,27);if(o.on!==0)lite(22,0,80,'#fff2b0',.9);mz=[24,0]}
 else if(k==='bell'){poly([-26,-8,10,-12,46,-32,46,32,10,12,-26,8],hor(-26,72,'#b9720e','#ffd24a','#fff0a8'),K,3.4);dot(46,0,9,'#7a4a0a',K,3,32);bell(-24,-18,20);mz=[54,0]}
 else if(k==='mortar'){box(-22,-19,64,38,hor(-22,64,'#3f8a62','#1f5a44'),K,3.4,7);box(36,-23,12,46,'#ffcf5a',K,3,4);for(let i=0;i<3;i++)dot(-10+i*17,0,6,BULB[i*2%5],K,2);mz=[50,0]}
 else if(k==='hose'){box(-36,-14,40,30,'#c9243c',K,3.2,5);dot(-26,18,8,'#5d6a86',K,2.6);dot(-6,18,8,'#5d6a86',K,2.6);box(-28,-24,20,12,'#ffcf5a',K,2.4,3);poly([4,-7,44,-5,44,5,4,7],'#d8a030',K,3);box(40,-9,14,18,'#ffcf5a',K,2.6,3);mz=[54,0]}
 else if(k==='rang'){box(-24,-5,62,10,'#8a5228',K,2.8,3);curve([28,-34,40,-16,40,16,28,34],K,8);curve([28,-34,40,-16,40,16,28,34],'#c9243c',4.4);line(28,-34,q<.2?22:-6,0,'#fff',2);line(28,34,q<.2?22:-6,0,'#fff',2);if(q>.3)candy(10,8,28,5,1,1.57);mz=[44,0]}
 pop();pop();const C=cos(a),S=sin(a);return[x+d*s*(lx+mz[0]*C-mz[1]*S),y+s*(ly+mz[0]*S+mz[1]*C)]
}

// ===================== The story =====================
const HOME={us:['workshop',52,'hammer','pack',250,'giftf'],vn:['workshop',96,'giftf','load',92,'gift'],ca:['hearth',152,'log','garage',120,'wrench'],se:['hearth',58,'log','workshop',150,'hammer'],jp:['armory',104,'crank','workshop',215,'wrench'],pl:['armory',30,'bucket','hearth',120,'log'],de:['hearth',40,'wrench','generator',60,'wrench'],gb:['workshop',250,'phone','radio',60,'phone'],tr:['generator',122,'crank','generator',26,'wrench'],it:['kitchen',130,'tray','infirmary',60,'tray'],kr:['pack',70,'wrench','load',30,'gift'],fr:['pack',214,'giftf','sort',150,'gift'],br:['garage',60,'wrench','load',70,'gift'],mx:['garage',150,'hammer','pack',30,'gift'],ph:['infirmary',160,'bell','bells',150,'bell'],au:['infirmary',30,'tray','garage',100,'wrench'],in:['decor',150,'star','bells',60,'hammer'],eg:['decor',50,'lantern','bells',240,'wrench'],th:['sort',96,'gift','vaultL',100,'gift'],ng:['vault',80,'gift','vaultL',60,'gift'],sa:['vault',226,'gift','vaultR',120,'gift'],za:['radio',120,'phone','radio',180,'lantern'],co:['kitchen',176,'tray','decor',110,'giftf'],ar:['garage',180,'wrench','radio',30,'phone'],id:['decor',96,'candle','sort',170,'gift']}
const LV=[],JOIN={us:1,vn:1,ca:2,se:2,jp:3,pl:3,de:4,gb:5,tr:5,it:6,kr:6,fr:6,br:7,mx:7,ph:8,au:8,in:9,eg:9,th:9,ng:10,sa:10,za:11,co:11,ar:12,id:12}
const pines=(xs,s=1)=>{for(const [i,x] of xs.entries())pine(x,-14+(i%3)*3,(250+90*rand(i*7+x))*s,i)}
const SIL=createCanvas(1920,1080)
function silhouette(col,fn,a=1){const o=c,m=c.getTransform(),x=SIL.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,1920,1080);c=x;init();const k=1920/o.canvas.width;x.setTransform(m.a*k,m.b*k,m.c*k,m.d*k,m.e*k,m.f*k);fn();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.globalAlpha=1;x.fillStyle=col;x.fillRect(0,0,1920,1080);c=o;c.save();c.setTransform(1/k,0,0,1/k,0,0);c.globalAlpha=a;c.drawImage(SIL,0,0);c.restore()}
const eyesIn=(x,y,s=1,col='#6ff0ff',seed=0)=>{if((T+seed)%3.1<.12)return;for(const d of [-1,1]){dot(x+d*7*s,y,3.4*s,col,null,0,4.4*s);lite(x+d*7*s,y,17*s,col,.8)}}
function lob(t0,d,x0,y0,x1,y1,r,H=160){ // the boss throws a snow boulder
 const q=(T-t0)/d;if(q<0)return;if(q<1){const x=mix(x0,x1,q),y=mix(y0,y1,q)-H*4*q*(1-q);for(let i=1;i<6;i++){const e=max(0,q-i*.04);puff(mix(x0,x1,e),mix(y0,y1,e)-H*4*e*(1-e),r*1.3,i,.4)}push(x,y,T*7);blob([-r,0,-r*.7,-r*.75,0,-r,r*.75,-r*.7,r,0,r*.7,r*.7,0,r,-r*.7,r*.75],radial(0,0,r*1.1,'#fff','#dcebfa','#86a8d4'),K,4);twig(r*.4,-r*.5,r*.8,-.7,1,4);pop()}
 else{const a=T-t0-d;if(a<1.5){for(let i=0;i<18;i++){const b=-PI*rand(i+t0),v=r*(5+7*rand(i*3)),e=(1-exp(-2*a))/2;dot(x1+cos(b)*v*e,y1+sin(b)*v*e+330*a*a,r*.24*(1-a/1.5)*(.6+rand(i)),'#fff','#9cc4e8',1.6)}for(let i=0;i<8;i++)puff(x1+(i-3.5)*r*.5*(1+a),y1-r*.4*a*(i%3),r*(1.2+1.6*a),i,.8*(1-a/1.4))}}
}
const spin=(a,b)=>(T-a)/(b-a)
const treeAt=()=>-3*RH-20
// Everything outside that belongs to the late fort
function outworks(o={}){ // walls, towers, gate
 const h=o.h??430
 if(o.tl!==0)tower(-634,h*(o.tl??1),-1);if(o.tr!==0)tower(634,h*(o.tr??1),1)
}
function wallsAt(x,h,o={}){if(o.l!==0)iceWall(-x,h,-1,o.lo);if(o.r!==0)iceWall(x,h,1,o.ro)}
// ---------- 0 · Opening: the last night, already in progress ----------
LV.push({num:'?',title:'',L:12,dur:9,pal:t=>t>5?'dark':'ember',nohud:1,nocard:1,wind:.5,storm:t=>.25+.3*E(3,5.6,t),away:[],
 cam:[[0,-120,-470,.7],[3.2,60,-500,.78],[4.6,120,-560,.86],[6.2,520,-560,1.02],[9,620,-600,1.16]],
 guns:[['snow','us','r-1',-1,-250],['candy','kr','r1',1,260],['heat','de','r2',1,470],['mortar','in','r-2',-1,-460],['bell','ph','r1',1,320]].map(q=>({k:q[0],n:q[1],y:q[2],d:q[3],x:q[4]})),
 horde:[{d:1,wall:880,from:-12,to:5,gap:.16,mix:[0,1,2,3,7,0,5,1],h:170,far:900,rate:[[0,3.4],[4,3.4],[5,0]]},{d:-1,wall:-880,from:-12,to:5,gap:.2,mix:[0,2,1,7,4,3,0],h:170,rate:[[0,3],[4.4,3],[5,0]]}],
 shake:[[3.9,22],[5,8]],lights:t=>1-E(3.9,5.3,t),power:(x,y)=>1-E(3.9,5.4,T-(y+1000)*-.0*T)*1*sat((T-3.9-(y+980)/980*1.25)*5),
 behind(t){const s=1.42,x=1020-150*E(0,4,t);if(t<5.2){silhouette('#140c34',()=>{push(x,40,0,s);frostKing({arm:E(2.6,3.6,t)-.9*E(3.75,3.95,t),hand:.5,mouth:.6});pop()},.93)}else{const g=E(5.2,6,t);lite(x+30,-620,1050,'#3f8fe8',.95*g);lite(x+30,-700,560,'#8fe6ff',.6*g);silhouette('#0a0f33',()=>{push(x,40,0,s);frostKing({arm:.2+.75*E(6.2,8,t),hand:.5+.4*E(5.6,8,t),mouth:.7});pop()},1)}const y0=40+(-419)*s;for(const [u,r] of [[-80,17],[-14,21]]){const X=x+u*s,Y=y0+3*s*sin(T*1.5);dot(X,Y,r*.62*s,'#8ff6ff');lite(X,Y,r*(4+2*E(5,7,t))*s,'#4fe0ff',.95)}if(t>3.7&&t<5.2){const q=t-3.85;if(q>0)shock(x+150,-60,q*.6,900,'#8ff0ff')}},
 back(t){bigTree(0,treeAt(),500,{lit:1-E(4,5.2,t),star:t<4?2:1})},
 mid(t){outworks()},walls(){wallsAt(810,170)},
 dark:t=>.52*E(4.6,5.6,t),lamps:t=>[[-460,-300,130,.5],[0,-60,150,.6],[860,-470,980*E(5,5.8,t)+1,1,'']],
 over(t){const a=E(.3,.7,t)*(1-E(3.3,3.7,t));if(a>0){push(960,130,0,1);alpha(a);label('THE NIGHT BEFORE CHRISTMAS',0,0,70,'#fff',K,16,'center',F1);pop()}const b=E(6,6.5,t);if(b>0){push(960,880,0,1+.03*t*.3);alpha(b);label('CAN 25 COUNTRIES',0,-46,86,'#fff',K,18,'center',F1);label('SAVE CHRISTMAS?',0,58,112,'#ffd24a',K,22,'center',F1);pop()}},
 sfx:[[3.75,'staff'],[4,'poweroff'],[5.6,'growl'],[6,'hit']]})
// ---------- 1 ----------
LV.push({num:'1',title:'TOY WORKSHOP',L:1,dur:38,pal:'clear',news:['us','vn'],
 cam:[[0,90,-190,1.55],[3,90,-190,1.55],[7,30,-140,2],[9.4,60,-150,1.9],[11,330,-150,1.55],[15,260,-160,1.5],[23,220,-170,1.45],[27,420,-170,1.35],[30.2,120,-190,1.5],[32,60,-420,1.15],[38,40,-420,1.05]],
 crew:{us:[[-3,'workshop',52,'hammer'],[12.6,192,0,'wave',1]],vn:[[-3,'workshop',112,'giftf'],[3.2,268,0,0,0,'gift'],[4.9,'workshop',112,'giftf'],[6.4,268,0,0,0,'gift'],[8.2,'workshop',150,'giftf'],[9.8,290,0,'wave',1,'gift'],[13,'workshop',170,0,1],[27,'workshop',214,'candle',1]]},
 guns:[{k:'rifle',n:'us',x:192,y:0,d:1,from:14.2,to:27.4},{k:'rifle',n:'us',x:118,y:-7,d:1,from:27.8}],
 horde:[{d:1,wall:425,from:9,to:22,gap:.85,mix:[0,1,5,2],hold:1,far:620,rate:[[14,1],[20,1.1],[26,.5]],kill:14.9,reach:500},{d:1,wall:226,from:17,to:37,gap:.7,mix:[0,1,2,4],hold:1,far:900,rate:[[18,.7],[26,.55],[38,.4]],spread:120},{d:-1,wall:-172,from:16,to:37,gap:.75,mix:[0,1,2,4],hold:1,far:800,spread:130}],
 warn:[[23.4,'THE SLEIGH IS GONE!'],[32.6,'S.O.S.!']],
 lines:[[4,'vn','Last box for tonight!'],[7.1,'us','Kids will love these.'],[10.2,'vn','Who is out there?',2.2],[13.2,'vn','MY PRESENTS!',1.8],[17,'us','Get off my lawn!'],[27.6,'us','There are too many!'],[30.2,'vn','Light the signal!',2]],
 shake:[[24,6],[28,5],[32.5,8]],
 back(t){pines([-820,-560,620,800,980,1120]);for(let i=0;i<7;i++){const a=E(8.6+i*.35,9.2+i*.35,t)*(1-E(15,18,t));if(a>0){push();alpha(a);eyesIn(560+i*78+20*rand(i),-70-46*rand(i*3),1.2,'#6ff0ff',i);pop()}}},
 mid(t){const u=E(23.5,30,t),x=330+980*u*u+3*sin(T*20)*(t>23.5&&t<30?1:0);if(x<1300){sleigh(x,2,{n:5+(t>4.6)+(t>7.8)+(t>11)-(t>19)*1,tilt:-.02*u});if(t>21)for(let i=0;i<3;i++){push(x-112-i*52,3,0,-1,1);zed([0,2,1][i],70+i,112,t*70,{lean:.16});pop()}}
  if(t>30.8){const q=(t-31)/1.35;if(q<1&&q>0){const y=mix(-250,-760,E(0,1,q));for(let i=1;i<14;i++)dot(86+5*sin(i*2),y+i*16,6-i*.36,i%2?'#ffd24a':'#ff7a3a');lite(86,y,60,'#ffd24a',1);push(86,y);box(-5,-16,10,30,'#e8263a',K,2.4,3);poly([-7,-16,7,-16,0,-30],'#ffd24a',K,2.4);pop()}
   if(t>32.4)for(const [k,dx,dy,co] of [[0,0,0,'#ffd24a'],[1.3,-240,60,'#4affa0'],[2.5,230,40,'#ff5a4a'],[3.8,0,-20,'#ffd24a']]){const e=t-32.4-k;if(e<0||e>2.4)continue;const f=1-e/2.4,r=190*(1-exp(-3*e));lite(86+dx,-760+dy,r*2,co,.7*f);for(let i=0;i<40;i++){const a=i*TAU/40,z=r*(k===0||k===3.8?(i%8<4?.62+.38*abs(cos(i*PI/8)):1):.6+.4*rand(i));dot(86+dx+cos(a)*z,-760+dy+sin(a)*z+50*e*e,5*f,i%2?co:'#fff')}}}},
 front(t){if(t>27.6)for(let i=0;i<3;i++){const s=(t*2.1+i*.33)%1;if(s<.2){sparkle(160,-60-20*i,s,5,'#e0b070')}}},
 lights:t=>1,sfx:[[8.8,'eerie'],[13,'gasp'],[23.6,'sleighoff'],[31,'rocket'],[32.4,'firework'],[33.7,'firework'],[34.9,'firework'],[36.2,'firework']]})
// ---------- 2 ----------
LV.push({num:'2',title:'FIRST FRIENDS',L:2,dur:34,pal:'clear',news:['ca','se'],wind:.4,join:{ca:6.4,se:6.7},
 cam:[[0,20,-200,1.4],[3.4,0,-150,1.75],[5.6,-60,-170,1.4],[7,-330,-170,1.3],[10.6,160,-170,1.3],[12.2,-190,-190,1.45],[16,-160,-140,1.8],[19.5,-100,-190,1.3],[24,-100,-210,1.3],[27,-100,-210,1.25],[34,-100,-230,1.15]],
 build:{hearth:12},power:()=>1,frozen:t=>({'0_0':.75*(1-E(13.6,17,t))}),
 look:(n,t)=>(n==='us'||n==='vn')&&t<16?{mood:4}:null,hide:(n,t)=>(n==='ca'&&t<11)||(n==='se'&&t<8.4),
 crew:{us:[[-3,'workshop',60,0,4],[15.4,'hearth',150,'cheer'],[18,'workshop',52,'hammer']],vn:[[-3,'workshop',100,0,4],[15.2,'hearth',100,'cheer'],[18.4,'workshop',110,'giftf'],[24.4,'workshop',200,'wave',3]],ca:[[11,420,0,'wave'],[12,175,0,'shovel'],[14,175,0,0]],se:[[8.4,-400,0,'log'],[9.4,-300,0,'hammer'],[12.6,'hearth',60,'log'],[20,'hearth',150,'giftf'],[23,'hearth',60,'log']]},
 guns:[{k:'rifle',n:'ca',x:176,y:0,d:1,from:15},{k:'rifle',n:'us',x:-250,y:'r-1',d:-1,from:20.4}],
 horde:[{d:-1,wall:-172,from:-9,to:4,gap:.55,mix:[0,1,2,4,7],hold:1,far:560,spread:170},{d:1,wall:176,from:-9,to:5,gap:.6,mix:[0,2,1,7],hold:1,far:560,spread:170},{d:-1,wall:-384,from:9.5,to:33,gap:.42,mix:[0,1,2,7,4],h:132,far:760,rate:[[20.8,1.2],[34,1.2]],kill:21},{d:1,wall:240,from:11.5,to:33,gap:.5,mix:[0,1,2,7],h:0,hold:1,far:800,rate:[[15.6,1.2],[34,1]],kill:15.8,spread:110}],
 sweeps:[[6.3,-1060,560,'sonic',330],[24.75,-560,-370,'sonic'],[24.75,150,330,'sonic']],
 show:[[12.7,'HEARTH ROOM','a real fire at last',[-360,-136,210,136]]],
 warn:[[2.9,'THE STOVE IS OUT'],[24.6,'SNOW SLIDE!',1],[29.6,'THEY CAN CLIMB IT!']],
 lines:[[3.4,'vn','I can’t feel my flag…'],[7.4,'ca','Sorry! Coming through!',2.2],[13.6,'se','I brought the firewood.'],[16.2,'us','Oh, that’s nice.',2],[20.6,'ca','Hey. Roof’s getting heavy.',2.6],[26.2,'vn','The roof helped us!',2.2],[31,'us','Then we need a wall.',2.4]],
 shake:[[24.6,14],[7.4,5]],
 spots:{ca:t=>t<11?[-1060+330*(clamp(t,6.3,10.9)-6.3)-10,0,130]:null},
 back(){pines([-900,-700,640,820,1000])},
 mid(t){},
 walls(t){const d=E(24.9,25.6,t);if(d>0){drift(-420,6,120,86*d,3);drift(208,6,95,70*d,5)}},
 front(t){
  const x=-1060+330*(clamp(t,4,10.2)-6.3)+(t>10.2?130*(1-exp(-2.6*(t-10.2))):0);if(t>4&&t<33){push(x,4);snowcat(0,0,{plow:1,dist:x,run:t<11?1:0,crew:t<11?(t<8.4?['ca','se']:['ca']):[],beam:t<12?1:0});if(t<11)for(let i=0;i<9;i++){const e=(t*2.4+i/9)%1;puff(150+80*e,-20-90*e*rand(i),26+50*e,i,.7*(1-e))}pop()}
  if(t>24.2&&t<26.4)for(let s=-1;s<2;s+=2)for(let i=0;i<34;i++){const q=(t-24.2-.5*rand(i))/1;if(q<0||q>1.5)continue;const x0=s<0?-370+120*rand(i*3):40+110*rand(i*3),X=x0+s*(170*q+60*rand(i)*q),y=min(-4,(s<0?-150:-190)-60*rand(i*5)+620*q*q-120*q);blob([X-22,y,X-12,y-19,X+12,y-17,X+22,y,X,y+12],'#fff','#9cc4e8',2.4)}},
 sfx:[[4.8,'engine'],[7.6,'plow'],[16,'fireup'],[24.4,'avalanche']]})
// ---------- 3 ----------
LV.push({num:'3',title:'ICE WALL',L:3,dur:36,pal:'violet',news:['jp','pl'],join:{jp:2.6,pl:2.8},
 cam:[[0,-60,-210,1.2],[3,-420,-160,1.35],[6.6,-560,-150,1.45],[9,330,-160,1.35],[13,320,-170,1.35],[16.4,-300,-170,1.3],[18,220,-190,1.4],[21.5,60,-210,1.12],[29,120,-220,1.1],[32,620,-280,1.05],[36,720,-330,1.1]],
 build:{armory:17.4},
 crew:{jp:[[1.6,-1000,0,'saw'],[2.2,-700,0,'saw'],[7.2,-700,0,0,0,'ice'],[8.6,420,0,'hammer']],pl:[[1.8,-1060,0,0],[2.4,-640,0,'ice'],[6,330,0,'hammer',0,'ice'],[11.4,-640,0,'ice'],[13,-400,0,'hammer',0,'ice'],[18,'armory',40,'bucket']],vn:[[-3,'workshop',110,'giftf'],[5,-600,0,'ice'],[7,340,0,'hammer',0,'ice'],[11,-600,0,'ice'],[13,-390,0,'hammer',0,'ice'],[17,'workshop',180,'giftf']],se:[[-3,'hearth',60,'log'],[9,-420,0,'shovel'],[18,'hearth',60,'log']]},
 guns:[{k:'rifle',n:'ca',x:-250,y:'r-1',d:-1},{k:'rifle',n:'us',x:170,y:0,d:1,to:18.6},{k:'hose',n:'jp',x:462,y:-138,d:1,from:12.6},{k:'snow',n:'us',x:262,y:'r1',d:1,from:19}],
 horde:[{d:1,wall:240,from:-9,to:3,gap:.6,mix:[0,1,2,7],hold:1,far:700,spread:80,rate:[[0,1.6],[9,2.2]],kill:.6,killTo:10},{d:1,wall:535,from:4,to:35,gap:.36,mix:[0,1,2,7,3,4],h:132,rate:[[13,1.2],[20,2.6],[31,2.2]],kill:13},{d:-1,wall:-535,from:9,to:35,gap:.4,mix:[0,1,2,7,4],h:132,far:1100,rate:[[17,1.9],[36,1.9]],kill:16}],
 sweeps:[[10.6,150,470,'ice']],
 show:[[9.4,'ICE WALL','cut from the lake',[412,-140,116,140]],[17.9,'ARMORY','snowballs, freshly pressed',[150,-136,210,136]]],
 warn:[[32.4,'WHAT IS THAT?']],
 lines:[[3.4,'jp','Good ice. Thick ice.'],[10.6,'pl','Stack it! Higher!',2.2],[13.6,'jp','Water. Cold. Wall.',2.2],[19.6,'us','NOW we’re talking!',2.2],[24.6,'pl','They just slide off.',2.4],[33,'ca','That tree is moving.',2.6]],
 shake:[[29.6,7],[31,10],[32.4,14],[33.8,16],[35.2,18]],
 behind(t){if(t>30.5){const x=1240-240*E(31,36,t);silhouette('#1a1448',()=>{push(x,10+60*(1-E(30.5,33,t)),0,1.5);snowmaul({walk:1,arm:.3});pop()});const p=[[-60,-54],[-6,-54]];for(const [u,v] of p){dot(x+u*1.5,-468-24+60*(1-E(30.5,33,t)),12,'#5fe8ff');lite(x+u*1.5,-492+60*(1-E(30.5,33,t)),74,'#46d2ff',.95)}}},
 back(t){pines([-980,640,780,900,1050,1180]);blob([-900,6,-880,-14,-700,-22,-560,-14,-530,8,-600,30,-760,34],vert(-20,50,'#5a7fd0','#23377e'),'#dcebff',5);line(-860,4,-640,10,'#ffffff66',3);if(t<13)for(let i=0;i<3;i++)box(-790+i*52,-26-(i%2)*4,42,30,grad(-790+i*52,-26,42,30,'#f2fdff','#9fdcf8','#4f9fdc'),K,3,4)},
 walls(t){const a=E(7,12,t),b=E(11.6,16,t);if(a>.02)iceWall(470,138*a,1,{nolight:a<1,crack:E(31,35,t)*.8});if(b>.02)iceWall(-470,138*b,-1,{nolight:b<1})},
 sfx:[[2.6,'saw'],[4,'saw'],[8,'ice'],[9.2,'ice'],[10.6,'ice'],[12.4,'ice'],[14,'ice'],[31,'stomp'],[32.4,'stomp'],[33.8,'stomp'],[35.2,'stomp']]})
// ---------- 4 ----------
const MAUL=t=>1080-330*E(2.6,7,t)+20*sin(t*.9)*(t<41?1:0),MAULS=t=>1+.3*E(9.5,17,t)
LV.push({num:'4',title:'SNOWMAUL',L:4,dur:46,pal:'violet',news:['de'],join:{de:18.4},wind:.35,
 cam:[[0,200,-240,1],[3,520,-280,1.02],[7.4,560,-260,1.05],[9.4,480,-230,1.15],[13,120,-260,1.1],[16.6,460,-270,.98],[18.4,250,-190,1.25],[22,380,-250,1.06],[24.6,520,-250,1.05],[29.6,460,-240,1.1],[31,380,-240,1.1],[35.4,390,-240,1.12],[37,560,-250,1.05],[42,640,-180,1.2],[46,300,-230,1]],
 crew:{de:[[17.6,-900,0,0],[18,120,0,'wrench']],vn:[[-3,'workshop',110,'giftf'],[30.6,'hearth',160,'log'],[31.6,350,0,'cheer',2,'log'],[33.4,'hearth',160,'log'],[34.6,340,0,0,2,'log'],[41.6,330,0,'cheer']],se:[[-3,'hearth',60,'log'],[30.4,310,0,0,2,'log'],[32.6,'hearth',150,'log'],[33.9,300,0,'cheer',2,'log']],pl:[[-3,'armory',60,'bucket'],[8.4,430,0,'hammer',2],[13.6,'armory',60,'bucket'],[31,360,0,0,2,'log'],[41.6,370,0,'cheer']],jp:[[-3,430,0,'hammer'],[8,'armory',110,0,1],[31.4,390,0,'bucket'],[41.8,400,0,'cheer']]},
 guns:[{k:'snow',n:'us',x:262,y:'r1',d:1},{k:'rifle',n:'ca',x:-250,y:'r-1',d:-1},{k:'heat',n:'de',x:420,y:0,d:1,from:19.4,s:1.25}],
 horde:[{d:-1,wall:-535,from:-8,to:44,gap:.6,mix:[0,1,2,7,4],h:138,rate:[[0,1.5],[46,1.5]],kill:.5},{d:1,wall:545,from:-6,to:40,gap:1.05,mix:[0,1,2,4],h:138,rate:[[20,.7],[46,.7]],kill:22}],
 sweeps:[[38.5,520,1600,'melt',500]],
 boss:{name:'SNOWMAUL',hp:[[3,1],[9.6,1],[17,1],[23.6,1],[29,.62],[36,.6],[41,0]]},
 aim:t=>[MAUL(t)-60,-230*MAULS(t)],bossShots:[[9.4,17.2,.42,['snow']],[23.6,29.4,.24,['heat']],[36,40.8,.12,['heat']]],
 show:[[19.6,'HEAT CANNON','runs on firewood',[370,-90,120,96]]],
 warn:[[3,'SNOWMAUL'],[15,'SNOW MAKES IT BIGGER!'],[30,'THE BOILER IS DYING!'],[41.4,'IT MELTED!',1]],
 lines:[[10.2,'us','Eat snow!',1.8],[16.9,'us','Oops.',1.6],[20.6,'de','Snow was a bad idea.',2.6],[30.6,'de','Wood! More wood!',2.2],[34.4,'vn','That was my chair!',2],[43.4,'jp','Free skating rink.',2.4]],
 shake:[[4,10],[5.4,10],[6.8,12],[8.3,20],[13.5,18],[27.4,10],[40.6,10]],
 back(t){pines([-980,-760,1010,1180])},
 mid(t){},walls(t){iceWall(-470,138,-1);iceWall(470,138,1,{hole:E(8.2,8.5,t),crack:1})},
 front(t){const s=MAULS(t),x=MAUL(t),m=.22*E(24,29.4,t)+.78*E(36.4,41,t),th=pulse(7.2,7.8,8.0,8.2)+pulse(12,12.6,12.8,13)+pulse(26,26.6,27.2,27.5);
  if(m<.995){push(x,14,0,s);snowmaul({walk:t<7?1:.25,arm:.1+.8*th,mouth:.35+.6*max(th,E(24,24.6,t)-E(40,41,t)),melt:m,hit:t>23.6&&t<29.4||t>36&&t<41?.5:0});pop()}
  if(t>40){const q=E(40,41.6,t);dot(700,14,260*q,'#a9e4ff',K,4,26*q);dot(660,10,130*q,'#ffffff88',null,0,9*q);hat(700+3*sin(t*2),2,120*s,1,.2*sin(t*2),1,.12);if(t>42.4){push();alpha(E(42.4,44,t));for(let i=0;i<7;i++)line(500+i*60,6+rand(i)*14,540+i*60,4+rand(i*3)*16,'#fff',2.6);pop()}}
  lob(7.95,.4,x-150,-330*s,470,-70,46,40);lob(12.75,.75,x-140,-360*s,20,-250,44,120)
  if(t>27.2&&t<29.6){const q=(t-27.2)/.8;lob(27.2,.6,x-150,-300*s,440,-20,40,60)}
  if(t>29&&t<36)for(let i=0;i<4;i++){const e=(t*1.4+i/4)%1;puff(392-20*e,-60-90*e,20+44*e,i,.6*(1-e),1)}
  if(t>23.4&&t<42)for(let i=0;i<8;i++){const e=(t*.9+i/8)%1;puff(x-120+i*34,-160-280*e,50+90*e,i,.5*(1-e)*(t>29.6&&t<36?.3:1))}},
 sfx:[[3,'roar'],[4,'stomp'],[5.4,'stomp'],[6.8,'stomp'],[8.3,'crash'],[13.5,'crash'],[15,'roar'],[24,'roar'],[27.8,'crash'],[30,'alarm'],[36.2,'fireup'],[39.6,'roar'],[41.3,'splash'],[41.6,'win']]})
// ---------- 5 ----------
LV.push({num:'5',title:'WHITEOUT',L:5,dur:38,pal:'storm',news:['gb','tr'],join:{gb:11.6,tr:11.8},wind:.9,storm:t=>.35+.6*E(1,3.4,t)-.55*E(33,37,t),flakes:210,
 cam:[[0,-40,-230,1.05],[3,-40,-210,1.15],[6.6,330,-140,1.5],[10,120,-80,1.7],[13.6,30,-90,2],[16,-460,-140,1.6],[19.4,-440,-160,1.4],[21,180,-200,1.2],[24.6,240,-230,1.02],[30,240,-230,1.02],[33,-300,-240,1],[38,-100,-240,1]],
 build:{generator:15.6},
 crew:{gb:[[11,-1000,0,'lantern'],[11.4,-420,0,'lantern'],[14,'workshop',250,'lantern'],[18.4,'armory',60,'wrench']],tr:[[11.2,-1060,0,'wrench'],[11.6,-520,0,'wrench'],[15,-470,0,'hammer'],[16.8,'generator',122,'crank',2]],us:[[-3,'workshop',60,'hammer'],[12.7,'workshop',120,'hammer',2],[17,'workshop',52,'hammer']],vn:[[-3,'workshop',150,'giftf'],[12.2,'workshop',220,'wave',1],[17,'workshop',180,'giftf']],de:[[-3,'hearth',60,'wrench'],[13,'workshop',60,'wrench',2],[17.4,'hearth',60,'log']]},
 guns:[{k:'snow',n:'ca',x:262,y:'r1',d:1},{k:'heat',n:'jp',x:-250,y:'r-1',d:-1},{k:'lamp',n:'gb',x:330,y:'r1',d:1,from:20.6,len:1200,sweep:t=>t<30?.08+.34*sin((t-20.6)*1.1):.1-.2*E(30,32,t)}],
 power:(x,y)=>.42*(1-E(3,6,T))+.05+.95*E(17,19.4,T),lights:t=>.4*(1-E(3,6,t))+E(17,19.4,t),alarm:t=>0,
 horde:[{d:1,wall:535,from:-6,to:36,gap:.3,mix:[0,1,2,3,7,0],h:138,rate:[[0,.5],[21.6,.5],[22.6,4],[30,4],[38,2]],kill:1},{d:-1,wall:-645,from:-6,to:36,gap:.42,mix:[0,1,2,7],h:138,rate:[[0,.6],[21,1],[23,2.6],[38,2.4]],kill:1}],
 show:[[16.4,'GENERATOR','coffee for the lights',[-570,-136,210,136]],[21,'LIGHTHOUSE LAMP','now we can see them',[290,-230,110,90]]],
 warn:[[2.9,'CAN’T SEE A THING'],[10.2,'THEY’RE UNDER US!'],[22.6,'THERE THEY ARE!']],
 lines:[[4.6,'ca','Is it snowing, or is it us?',2.4],[7.4,'jp','The snow is moving.',2.2],[12.4,'vn','NOT MY FLOOR!',2],[17.6,'tr','One coffee and it runs.',2.4],[21.4,'gb','Let there be tea. And light.',2.6],[33.4,'gb','Is that… a mail truck?',2.4]],
 shake:[[10.4,8],[12,10],[13,7]],
 back(t){pines([-1000,-820,700,880,1040])},walls(){iceWall(-600,138,-1);iceWall(470,138,1)},
 mid(t){ // diggers come up through the floor
  if(t>12&&t<17.6)for(let i=0;i<3;i++){const x=-60+i*62,q=E(12+i*.4,12.4+i*.4,t),out=E(14+i*.7,14.2+i*.7,t),a=t-14.1-i*.7;push(x,-7);if(a<1.4){if(a<0){c.save();c.beginPath();c.rect(-60,-140,120,140);c.clip();push(0,78*(1-q)+34);zed(9,60+i,92,0);pop();c.restore()}else fall('sonic',a,92,o=>zed(0,60+i,92,0,o),i)}for(let j=0;j<6;j++)poly([(j-2.5)*13-6,2,(j-2.5)*13+5,3,(j-2.5)*17,-12-9*rand(i+j)*q],'#c98a4e',K,2);pop()}
  if(t>17)for(let i=0;i<3;i++){box(-84+i*62,-13,48,8,'#c98a4e',K,2);line(-76+i*62,-9,-44+i*62,-9,'#6d3f24',1.6)}},
 front(t){ // moving mounds, then the mail truck
  for(let i=0;i<3;i++){const u=E(5+i*.6,12+i*.4,t),x=900-(900+60-i*62)*u;if(t>5&&u<.98&&x>390){drift(x,14+i*6,64,36+6*sin(t*9+i),i);for(let j=0;j<3;j++)puff(x+60+j*22,-6,20+j*6,j,.5)}}
  const q=E(31.6,35.6,t);if(t>31){const x=-1250+520*q;push(x,4);snowcat(0,0,{dist:x,run:q<1?1:0,s:1,crew:[]});pop();for(let i=0;i<26;i++){const e=t-34.4-.05*i;push(x-150+rand(i)*70+(e>0?e*160*rand(i*3):0),e>0?min(-4,-90-20*rand(i)-160*e+260*e*e):-40-rand(i*5)*70,rand(i)*3+(e>0&&e<.9?e*6:0));box(-13,-9,26,18,'#fff8e8',K,2,1);line(-13,-9,0,2,'#b0a080',1.6);line(13,-9,0,2,'#b0a080',1.6);dot(0,2,3,'#e8263a');pop()}}},
 dark:t=>.34*(1-E(18,21,t)),lamps:t=>[[-250,-60,190,.9],[0,-60,170,.7]],
 sfx:[[2,'wind'],[10.4,'dig'],[12,'crash'],[13.6,'bonk'],[14.3,'bonk'],[15,'bonk'],[17.4,'engine'],[21,'lampon'],[34.4,'paper']]})
// ---------- 6 ----------
const F1Y=-RH-7,F2Y=-2*RH-7
LV.push({num:'6',title:'GIFT FACTORY',L:6,dur:42,pal:'green',news:['it','kr','fr'],join:{it:2.4,kr:2.6,fr:2.8},
 cam:[[0,-120,-250,.98],[3,-160,-230,1.05],[4.6,0,-330,1.05],[10.6,0,-300,1.08],[13.6,210,-330,1.3],[16,120,-230,1.45],[19,-120,-230,1.7],[23.4,-20,-230,1.75],[26.8,-60,-230,1.6],[29.4,-420,-210,1.3],[33,-420,-230,1.15],[36,0,-270,1],[42,80,-300,.98]],
 build:{sort:6,pack:8,load:10},sideways:{pack:-1},lift:t=>t<8.9?(RH+70)*E(4,6.6,t):72*(1-E(9,10,t)),
 crew:{it:[[1.6,-1100,0,'tray'],[2.2,-440,0,'tray'],[10.6,'sort',40,'gift'],[21.8,'sort',170,'tray',2],[33,'pack',60,'tray']],kr:[[1.8,-1160,0,'wrench'],[2.4,-500,0,'wrench'],[9.6,'load',40,'wrench'],[13,300,'x',0],[13.1,'load',40,'wrench']].filter(q=>q[2]!=='x'),fr:[[2,-1220,0,'gift'],[2.6,-560,0,'gift'],[10.4,'pack',214,'giftf'],[21.6,'pack',262,'wave',1],[27,'pack',262,'crank',2],[31.4,'pack',214,'giftf']],vn:[[-3,'workshop',150,'giftf'],[10.8,'pack',60,'giftf'],[21.6,'load',30,'wave',1],[31,'pack',100,'giftf']],us:[[-3,'workshop',60,'hammer'],[20.4,'pack',36,'hammer',2],[31.6,'workshop',60,'hammer']],de:[[-3,'hearth',60,'log'],[21,'pack',90,'wrench',2],[31.4,'hearth',60,'log']]},
 guns:[{k:'snow',n:'ca',x:330,y:'r1',d:1},{k:'heat',n:'jp',x:-470,y:'r-2',d:-1},{k:'lamp',n:'gb',x:190,y:'r1',d:1,to:12.6},{k:'candy',n:'kr',x:230,y:'r1',d:1,from:13.4,s:1.1}],
 horde:[{d:1,wall:535,from:-7,to:41,gap:.34,mix:[0,1,2,3,7,5,0],h:138,rate:[[0,1.5],[13.6,1.5],[14.4,3],[42,3]],kill:.5},{d:-1,wall:-645,from:-7,to:41,gap:.38,mix:[0,2,1,7,5,4],h:138,rate:[[0,2.2],[42,2.4]],kill:.5}],
 sweeps:[[29.6,-720,-420,'sonic'],[30.6,-820,-420,'sonic']],
 show:[[8.9,'GIFT FACTORY','a million letters, one night',[-360,-272,720,136]],[13.9,'CANDY CANNON','peppermint, very fresh',[180,-350,110,86]]],
 warn:[[19.6,'WHO WRAPPED THAT?'],[22,'ZOMBIES INSIDE!'],[27.6,'RETURN TO SENDER!',1],[39,'S.O.S. IN THE FOREST']],
 lines:[[3,'fr','One million letters?!',2],[5,'it','Lift the roof, prego.',2.4],[11.4,'us','We build UP.',2],[17.4,'kr','This box has a pulse.',2.4],[23.6,'it','Get out of my factory!',2.4],[26,'fr','Reverse the belt!',2],[32,'vn','No refunds!',2],[37,'gb','A red light… out there.',2.4]],
 shake:[[8.9,8],[10.9,8],[21.6,10],[29.6,12]],look:(n,t)=>null,
 back(t){pines([-1100,-860,680,860,1040]);if(t>37.6){const q=t-37.6;const x=1080,y=-120-420*E(0,1.6,q);for(let i=0;i<9;i++)dot(x+3*sin(i),y+i*14,5-i*.45,'#ff7a5a');lite(x,y,130,'#ff3a3a',1);dot(x,y,7,'#fff')}},
 mid(t){
  if(t>3.4&&t<11.4)balloons(0,-(t<8.9?1:2)*RH-117-(t<8.9?(RH+70)*E(4,6.6,t):72*(1-E(9,10,t)))-(t>9.9?500*(t-9.9)**2:0),1.25)
  if(t>17.4&&t<34)for(let i=0;i<4;i++){ // presents that breathe
   const tb=21.4+i*.35,x0=-330+i*62+(t-17.4)*42,xb=-330+i*62+(tb-17.4)*42,y=F1Y-23
   if(t<tb)gift(x0,y+sin(t*30+i)*(t>tb-1.4?2.4:.6),46,i*2+1,.09*sin(t*21+i*2)*(t>tb-1.4?1:.4))
   else{const a=t-tb,rev=t>27.4?430*(t-27.4)**1.4*.55:0,x=xb+26*sin(a*1.7+i)-rev,k=[0,1,2,0][i];if(a<.6){for(let j=0;j<8;j++){const b=j*.8,e=1-exp(-6*a);push(xb+cos(b)*70*e,y-20+sin(b)*56*e+120*a*a,b+a*9);poly([-9,-6,9,-4,7,7,-8,5],PAPER[(i*2+1)%7][0],K,1.6);pop()}sparkle(xb,y-20,a,9)}
    if(x>-372){push(x,y+4,0,i%2?1:-1,1);zed(k,80+i,104,t*60,{lean:.05*sin(t*9+i)});pop()}
    else{const f=(t-27.4)-((xb+26*sin((27.4+1.2-tb)*1.7+i)+372)/ (430*.55))**(1/1.4),X=-380-190*max(0,f),Yy=min(0,y+620*max(0,f)**2);push(X,Yy,-3*max(0,f));if(f<2.4){alpha(1-E(1.4,2.2,f));zed(k,80+i,104,0,{still:1})}pop();if(Yy>=0&&f<1.4)puff(X,-10,50+50*f,i,.6*(1-f/1.4))}}}
  if(t>28.4&&t<32)for(let i=0;i<12;i++){const f=(t-28.4-i*.16);if(f<0||f>1.3)continue;gift(-372-(150+80*rand(i))*f,min(4,F1Y-20+540*f*f),26,i,f*5)}},
 walls(){iceWall(-600,138,-1);iceWall(470,138,1)},
 sfx:[[4,'crank'],[13.5,'gunplace'],[19.6,'eerie'],[21.4,'pop'],[21.8,'pop'],[22.1,'pop'],[22.4,'pop'],[27.4,'crank'],[29.6,'crash'],[37.6,'rocket']]})
// ---------- 7 ----------
const X7=t=>t<21?500*(t-10.5):t<23?5250+500*(t-21)-125*(t-21)**2:t<28.6?5750:t<29.6?5750+280*(t-28.6)**2:6030+560*(t-29.6)
const JMP=8620,Y7=t=>{const x=X7(t),q=(x-JMP)/420;return q>0&&q<1?-190*4*q*(1-q):0}
LV.push({num:'7',title:'RESCUE RUN',gusts:[10.5,38.5],L:7,dur:46,pal:t=>'clear',news:['br','mx'],join:{br:2.4,mx:2.6},
 cam:[[0,60,-260,1],[2.6,420,-190,1.25],[7.4,460,-190,1.25],[10.5,900,-230,1.05],[38.5,900,-230,1.05],[41.4,440,-240,1.1],[46,640,-290,1]],
 build:{garage:3,radio:4.8},storm:t=>t>10&&t<38.6?.18:0,wind:.4,away:['ph','au'],
 crew:{br:[[1.4,1300,0,0],[2,470,0,'wrench'],[6.6,470,0,0]],mx:[[1.6,1380,0,0],[2.2,530,0,'hammer'],[6.6,520,0,0]],ph:[[40.7,500,0,'cheer'],[43,'workshop',200,0]],au:[[40.7,560,0,'cheer'],[43.2,'hearth',120,0]]},
 hide:(n,t)=>['br','mx'].includes(n)&&t>7&&t<40.8,
 guns:[{k:'candy',n:'kr',x:230,y:'r1',d:1},{k:'snow',n:'ca',x:-250,y:'r-1',d:-1},{k:'snow',n:'us',x:330,y:'r1',d:1}],
 horde:[{d:1,wall:800,from:-6,to:45,gap:.45,mix:[0,1,2,7,3],hold:1,rate:[[0,2.2],[46,2.6]],kill:.5},{d:-1,wall:-645,from:-6,to:45,gap:.5,mix:[0,2,1,7],h:138,rate:[[0,1.9],[46,2]],kill:.5}],
 sweeps:[[8.7,640,1700,'sonic',620],[38.6,640,1500,'sonic']],
 show:[[3.9,'RESCUE GARAGE','one car, two drivers',[360,-136,210,136]]],
 warn:[[12.2,'GHOST REINDEER!'],[17.4,'NOTHING HITS THEM!'],[23.4,'HOLD ON!'],[31.2,'THE ICE IS BREAKING!'],[43.6,'THEY FOLLOWED US!']],
 lines:[[5.6,'br','Who needs roads?',2],[14,'mx','Special delivery!',2],[18.4,'mx','It went right THROUGH!',2.4],[23.8,'ph','OVER HERE!',2],[26.4,'au','G’day. Bit chilly.',2.2],[33.2,'br','Everybody hold a neighbour!',2.2],[40.9,'ph','They hate my bell…',2.4]],
 shake:[[15,8],[17,8],[19.6,8],[31.4,10],[35.4,14]],
 spots:{br:t=>t<10.5||t>38.5?null:[X7(t)+10,Y7(t)-80,20],mx:t=>t<10.5||t>38.5?null:[X7(t)-60,Y7(t)-80,20],ph:t=>t>38.5&&t<43?[500,0]:t>38.5?null:t<27.2?[6070,-20]:[X7(t)-90,Y7(t)-120],au:t=>t>38.5?null:t<27.8?[6130,-20]:[X7(t)-130,Y7(t)-110]},
 cuts(t){if(t<10.5||t>=38.5)return null;const X=X7(t),stop=E(21,23,t)-E(28.6,30,t);return{pal:'green',cam:{x:X+mix(120,170,stop),y:-215-40*E(33.4,34.4,t),z:mix(1.12,1.32,stop)},draw:t=>{
  ground('green',3400+X);for(let i=floor((X-1300)/210);i<(X+1400)/210;i++){const x=i*210+90*rand(i*3);if(x>5800&&x<6560||x>JMP-60&&x<JMP+440)continue;pine(x,-18-20*rand(i),270+150*rand(i*7),i)}
  // the lake, its cracks and the ravine
  blob([5880,4,5930,-14,6200,-22,6500,-14,6560,6,6460,60,6000,64],vert(-20,90,'#6a95dc','#22367c'),'#dcf0ff',6);for(let i=0;i<5;i++)line(5960+i*110,10+rand(i)*24,6010+i*110,6+rand(i+3)*26,'#ffffff77',3)
  if(t>30)for(let i=0;i<14;i++){const x=6100+i*170,a=sat((X-120-x)/80);if(a>0)pathL([x,2,x+30*a,14,x+16,30*a+4,x+60*a,54*a+6],'#17306e',7*a),pathL([x,2,x+30*a,14,x+16,30*a+4,x+60*a,54*a+6],'#8fd0ff',2.4)}
  poly([JMP+30,-8,JMP+70,70,JMP+40,190,JMP+90,900,JMP+350,900,JMP+390,190,JMP+350,70,JMP+392,-8],vert(-8,500,'#2a4a8e','#0a0f34'),K,5);for(const d of [0,1])for(let i=0;i<4;i++)shard(JMP+(d?360:62)+(d?-1:1)*i*7,60+i*90,70,30,PI+(d?.3:-.3),i%2)
  // AU and PH on their floe
  if(t<28.6){blob([5990,6,6010,-22,6100,-30,6190,-22,6212,6,6100,20],vert(-30,44,'#ffffff','#b9e2fb'),K,3.4);push(6170,-20,.5);sleigh(0,0,{s:.6,n:2});pop();line(6015,-24,6015,-110,K,5);push(6015,-110);poly([0,0,46+6*sin(t*6),8,0,24],'#e8263a',K,2.6);pop()}
  for(const [n,x,t1] of [['ph',6070,26.4],['au',6130,27]]){if(t<t1)drawBall(n,{x,y:-22,k:'act',act:n==='ph'?'bell':'wave',mood:1,d:-1});else{const q=sat((t-t1)/.8),bx=X-[92,128][n==='au'?1:0],p={x:mix(x,bx,q),y:mix(-22,Y7(t)-112,q),k:'act',act:q<1?0:n==='ph'?'bell':0,mood:q<1?1:2,d:1,air:90*sin(q*PI)};drawBall(n,p,{r:17})}}
  // zombies around the lake
  for(let i=0;i<9;i++){const x=i%2?6330+i*34-min(70,14*max(0,t-20)):5870-i*20+0*t,a=t-24.6-i*.22;if(t<20||a>1.5)continue;const y=10+i*4;push(x,y,0,i%2?1:-1,1);if(a<0)zed([0,7,1,2,7][i%5],i+5,112,t*40);else fall('sonic',a,112,o=>zed([0,7,1,2,7][i%5],i+5,112,0,o),i);pop()}
  // rope
  if(t>24.4&&t<27.9){const q=E(24.4,24.9,t);wire(X+60,Y7(t)-60,mix(X+60,6040,q),-30,-20*(1-q),K,6);wire(X+60,-60,mix(X+60,6040,q),-30,-20*(1-q),'#ffcf5a',3)}
  push(X,6+Y7(t),clamp((Y7(t+.05)-Y7(t))*.012,-.3,.3));snowcat(0,0,{dist:X,run:abs(X7(t+.05)-X)>2?1:.2,crew:['br','mx'],plow:0});if(X7(t+.05)-X>4&&Y7(t)===0)for(let i=0;i<8;i++){const e=(t*2.4+i/8)%1;puff(-110-90*e,-10-60*e*rand(i),20+46*e,i,.7*(1-e))}pop()
  // the herd
  for(let i=0;i<4;i++){const on=t>12+i*.5&&t<36.2,near=t<21?1:t<29?0:1,x=min(X-330-i*170+60*sin(t*1.3+i)-500*(1-E(12+i*.5,14+i*.5,t))-700*E(20.4,22,t)+700*E(28.8,30.6,t),t>34?JMP-20-i*120:1e9);if(!on)continue;push(x,-4-20*(i%2),0,-1,1);alpha(.72);stag(i,150+14*(i%2),t>34.6?0:x,{still:t>35});pop()}
  for(const [t0,k] of [[14.6,0],[16.6,1],[19.2,2]]){const x0=X7(t0)-60,q=(t-t0)/.7,x1=X7(t0+.7)-430-k*60;if(q>0&&q<1)gift(mix(x0,x1,q),mix(-110,-60,q)-150*4*q*(1-q),30,k,q*9);else if(q>=1)boom(x1,-50,t-t0-.7,84,k)}
 }}},
 mid(t){if(t>4.4&&t<11){const x=465+E(7.4,8,t)*0+560*max(0,t-7.8)**1.6;snowcat(x,-7*(x<560?1:0),{dist:x,run:t>7.6?1:0,s:.86,crew:t>7?['br','mx']:[]})}},
 walls(t){iceWall(-600,138,-1);gateDoor(740,E(7.6,8.2,t)-E(9.6,10.4,t)+E(38.4,38.5,t)-E(41.2,42,t))},
 back(t){pines([-1100,-860,1020,1200])},
 front(t){if(t>38.4){const x=mix(1500,500,E(38.4,40.6,t));if(t<46)snowcat(x,4,{d:-1,s:.92,dist:x,run:t<40.6?1:0,crew:t<40.8?['br','mx']:[],beam:1})}if(t>43)for(let i=0;i<4;i++){push(1340-i*110+20*i,-26-14*(i%2),0,1,1);alpha(.75*E(43,44+i*.2,t));stag(i,150,0,{still:1});pop()}},
 sfx:[[7.6,'engine'],[8.8,'plow'],[12.2,'neigh'],[24.4,'crank'],[28.6,'engine'],[31.2,'icecrack'],[34.2,'whoosh'],[35.4,'crash'],[40.6,'win'],[43.4,'neigh']]})
// ---------- 8 ----------
const HERD=[[8,0],[9.1,1],[10.2,0],[11.2,1],[12.6,0],[13.6,2],[15,1]],HX=(t,h)=>1300-640*(t-h[0])
const STAGX=t=>t<4?1700:mix(1700,900,E(4,8,t))-1900*E(18.6,21,t)*(t<21?1:0)+(t>21&&t<24?0:0)-60*E(34,36,t)
LV.push({num:'8',title:'THE HOLLOW STAG',L:8,dur:46,pal:'green',news:['ph','au'],join:{ph:.9,au:1.04},
 cam:[[0,60,-280,.98],[2.6,420,-250,1.15],[6.4,60,-330,1.1],[8.6,200,-220,1],[12.4,-20,-230,1.12],[15.6,-80,-240,1.1],[18.4,300,-250,.95],[21.4,0,-250,1],[23.2,0,-350,1.5],[26,0,-350,1.35],[27.8,560,-260,.98],[34,600,-250,1.02],[37,700,-220,1.15],[41,720,-200,1.25],[46,560,-240,1.05]],
 build:{infirmary:3,bells:5.6},bells:t=>t>23.6&&t<30?3.2*(1-E(27,30,t)):.25,
 crew:{ph:[[-3,'workshop',210,'bell'],[4.4,'infirmary',150,'bell'],[21.6,'bells',150,'bell',2],[40.6,'bells',150,'cheer']],au:[[-3,'hearth',120,0],[4.2,'infirmary',50,'tray']],tr:[[-3,'generator',122,'crank'],[22,'bells',60,'pull',2],[31,'bells',60,'cheer']],it:[[-3,'pack',60,'tray'],[22.2,'bells',240,'pull',2],[31,'bells',240,'cheer']],fr:[[-3,'pack',214,'giftf'],[22.4,'bells',206,'pull',2],[31,'load',60,'gift']],vn:[[-3,'pack',110,'giftf'],[22,'bells',100,'pull',2],[31.4,'pack',110,'giftf']]},
 guns:[{k:'candy',n:'kr',x:230,y:'r1',d:1},{k:'snow',n:'ca',x:-250,y:'r-1',d:-1},{k:'heat',n:'de',x:470,y:'r2',d:1},{k:'snow',n:'us',x:330,y:'r1',d:1},{k:'rang',n:'au',x:540,y:'r2',d:1,from:15.4}],
 horde:[{d:-1,wall:-645,from:-6,to:45,gap:.5,mix:[0,2,1,7,3],h:138,rate:[[0,1.9],[46,2]],kill:.5},{d:1,wall:800,from:-6,to:34,gap:.8,mix:[0,1,2,7],hold:1,rate:[[0,1.2],[46,1.8]],kill:.5}],
 frozen(t){const o={};for(const r of PLAN){if(r[1]<0||r[3]>8)continue;const xm=(COL[r[0]][0]+COL[r[0]][1])/2;let f=0;for(const h of HERD)if(h[1]===r[1])f=max(f,E(0,.5,t-(h[0]+(1300-xm)/640)));if(r[2]!=='bells')o[r[0]+'_'+r[1]]=.8*f*(1-E(25,29,t))}return o},
 look(n,t){const p=where(n),f=round(-(p.y+7)/RH);for(const h of HERD)if(h[1]===f&&t>h[0]+(1300-p.x)/640&&t<25.5&&t>8)return{mood:4};return t>39.4?{mood:3}:null},
 boss:{name:'THE HOLLOW STAG',hp:[[8,1],[26.6,1],[38.6,.06],[39.4,0]]},aim:t=>[STAGX(t)-90,-210],
 bossShots:[[13,18,.7,['snow','candy','rang']],[27,38.4,.3]],
 show:[[3.9,'INFIRMARY','warm beds, warmer cocoa',[360,-272,210,136]],[6.5,'BELL ROOM','it is LOUD',[-150,-408,300,136]],[15.6,'CANDY RANG','always comes back',[486,-368,110,90]]],
 warn:[[8.6,'THEY RUN THROUGH WALLS!'],[17,'SHOTS PASS THROUGH'],[24.2,'RING THE BELLS!',1],[27.2,'NOW THEY’RE SOLID!',1],[39.6,'THE CURSE IS BROKEN!',1]],
 lines:[[4.6,'au','Ta for the lift, mates.',2.2],[10.8,'vn','B-b-brrr!',1.8],[13.4,'us','I hit it! I DID!',2],[20.4,'ph','Bells! They hate BELLS!',2.4],[29.4,'au','Now THAT’S a boomerang.',2.4],[35.4,'de','He is only frightened.',2.4],[42.4,'ph','Good boy. Good boy!',2.6]],
 shake:[[24.6,9],[25.5,9],[26.4,9],[33,9],[38.8,14]],
 back(t){pines([-1100,-860,1080,1260])},
 mid(t){for(const [j,h] of HERD.entries()){const x=HX(t,h);if(t<h[0]||x<-1300)continue;push(x,-h[1]*RH-8+18*sin(t*7+j)*0,0,1,1);alpha(.66);stag(j,136,-x);pop();if(x>-620&&x<620)for(let i=0;i<5;i++)dot(x+90+i*26,-h[1]*RH-60+22*sin(i*2+t*8),7-i,'#dff8ff')}
  if(t>24.2&&t<30)for(let i=0;i<5;i++){const q=((t-24.2)*.9+i/5)%1;push(0,-RH*2.6);alpha((1-q)*.8*(1-E(28,30,t)));ring(0,0,60+900*q,'#ffe58a',9*(1-q)+2,(60+900*q)*.72);pop()}},
 walls(){iceWall(-600,138,-1);gateDoor(740,0)},
 front(t){const x=STAGX(t),gold=t>39.6,sol=t<18?.2:t<26?.2:1,run=t<8||t>18.6&&t<21;
  if(t>4&&!(t>21.2&&t<21.3)){const kn=E(38.4,39.2,t)-E(40.6,41.4,t),X=t>21&&t<26?mix(1700,900,E(21.4,24.4,t)):x;push(X,8+26*kn,0,1,1);hollowStag({dist:run||t>21.4&&t<24.4?-X:t*30,solid:sol,rear:pulse(26.6,27.1,27.6,28.2)+.8*pulse(33.4,33.9,34.4,35),hit:t>27&&t<38.4?.5:0,gold,still:t>38.4});pop()
   if(t>36&&t<39){const g=gunAt({x:540,y:'r2'});for(const [q,w] of [[K,7],['#ff5a6a',3.6]])wire(g[0]+40,g[1]-36,X-140,-330,20,q,w)}
   if(gold&&t<42.4){lite(X-20,-190,460*(1-E(39.6,42.4,t))+80,'#ffd86a',.9);for(let i=0;i<30;i++){const e=(t-39.6)*(.5+.6*rand(i));dot(X-40+cos(i*2.4)*200*e,-190+sin(i*2.4)*170*e-60*e,5*(1-e/2.6),i%2?'#ffd86a':'#fff')}for(let i=0;i<6;i++){const e=t-39.6;push(X-86+(i-3)*70*e,min(0,-236-120*e+400*e*e),e*7);ring(0,0,8,'#a9b6cc',5);pop()}}}},
 sfx:[[4.4,'neigh'],[8.4,'ghost'],[11.4,'ghost'],[14,'ghost'],[18.8,'ghost'],[24.2,'bigbell'],[25.1,'bigbell'],[26,'bigbell'],[26.9,'bigbell'],[27,'neigh'],[33.6,'neigh'],[38.6,'crash'],[39.7,'chime'],[40.4,'win']]})
// ---------- 9 ----------
const TT9=t=>t<9.6?0:t<12?0:-0,TILT9=t=>-1.38+.86*E(12,15,t)-.72*E(15.2,15.8,t)*(t<17?1:1)+1.24*E(17.6,21.6,t)
LV.push({num:'9',title:'RAISE THE TREE',L:9,dur:44,pal:'violet',news:['in','eg','th'],join:{in:3,eg:3.2,th:3.4},
 cam:[[0,-260,-330,.86],[3.4,-800,-260,.95],[7.4,-620,-270,.92],[10,-40,-430,.84],[14.6,60,-460,.9],[16.6,120,-450,1.02],[21.6,40,-480,.86],[24,0,-600,1.05],[29,0,-600,1.05],[31.4,0,-480,.76],[36,0,-470,.72],[44,160,-480,.72]],
 hide:(n,t)=>['in','eg','th'].includes(n)&&t<9.6,spots:{in:t=>t<9.6?[mix(-1750,-1000,E(3,8.6,t))+520,0]:[where('in').x,where('in').y],eg:t=>[where('eg').x,where('eg').y],th:t=>t<9.6?[mix(-1750,-1000,E(3,8.6,t))+650,0]:[where('th').x,where('th').y]},
 build:{decor:3,kitchen:4.2,tree:9.4},wind:.35,lights:t=>.35+.65*E(30.6,32,t),
 power:(x,y)=>y<-RH*3?0*T+E(30.4,30.8,T):1,
 crew:{in:[[2,-1900,0,0],[2.4,-1330,0,'pull'],[3,-560,0,'pull'],[10,220,-3*RH-22,'pull'],[22,130,-3*RH-22,'cheer']],eg:[[2,-1960,0,0],[2.4,-1390,0,'pull'],[3.05,-620,0,'pull'],[10,260,-3*RH-22,'pull'],[23.6,60,-3*RH-22,'star'],[25.4,34,-3*RH-240,'star'],[27,16,-3*RH-430,'star'],[28.6,60,-3*RH-22,'cheer']],th:[[2,-2020,0,0],[2.4,-1450,0,'pull'],[3.1,-680,0,'pull'],[10,300,-3*RH-22,'pull'],[22,-90,-3*RH-22,'gift'],[31,-90,-3*RH-22,'cheer']],vn:[[-3,'pack',110,'giftf'],[10,340,-3*RH-22,'pull'],[22,-130,-3*RH-22,'lantern'],[31,-130,-3*RH-22,'cheer']],it:[[-3,'pack',60,'tray'],[10,180,-3*RH-22,'pull'],[22,170,-3*RH-22,'gift'],[31,170,-3*RH-22,'cheer']],se:[[-3,'hearth',60,'log'],[17,180,-3*RH-22,'pull'],[22,200,-3*RH-22,'cheer']],pl:[[-3,'armory',60,'bucket'],[17,150,-3*RH-22,'pull'],[22,240,-3*RH-22,'cheer']],tr:[[-3,'generator',122,'crank'],[29.4,'generator',110,'crank',2]]},
 guns:[{k:'candy',n:'kr',x:400,y:'r2',d:1},{k:'snow',n:'ca',x:-310,y:'r-1',d:-1},{k:'heat',n:'de',x:480,y:'r2',d:1},{k:'snow',n:'us',x:-400,y:'r-2',d:-1},{k:'rang',n:'au',x:550,y:'r2',d:1},{k:'bell',n:'ph',x:-500,y:'r-2',d:-1},{k:'heat',n:'jp',x:-220,y:'r-1',d:-1}],
 horde:[{d:-1,wall:-790,from:8,to:43,gap:.26,mix:[0,2,1,7,3,5],h:150,far:1100,rate:[[8,2],[30,2.4],[44,1.4]],kill:10},{d:1,wall:800,from:-7,to:43,gap:.26,mix:[0,1,2,7,3,0],hold:1,far:1000,rate:[[0,2],[30,2.6],[44,1.4]],kill:.5}],
 sweeps:[[31.8,150,1700,'zap',760],[31.8,-150,-1700,'zap',760]],
 show:[[4,'KITCHEN + STUDIO','cookies in, decorations out',[-570,-272,210,136]],[22.4,'THE GREAT TREE','you can see it from space',[-190,-930,380,500]]],
 warn:[[15.2,'THE ROPE SNAPPED!'],[30.4,'SWITCH IT ON!',1],[39.4,'SOMETHING WOKE UP']],
 lines:[[4.6,'in','One tree. Extra large.',2.2],[8,'th','Push! It’s only a forest!',2.2],[12.8,'eg','We know how to lift things.',2.6],[16.4,'vn','Everybody on the rope!',2],[19.6,'ph','Good boy! PULL!',2],[27.2,'eg','Star… is… up!',2],[33.6,'us','Best. Tree. Ever.',2.4],[40.8,'de','Did the mountain blink?',2.4]],
 shake:[[15.3,14],[21.6,16],[31.8,12],[39.6,9],[41,9]],
 far(t){if(t>38.4){const a=E(38.6,39.6,t);push(1450,520);for(const d of [-1,1]){push(d*46,0,d*.18);alpha(a);const o=1-.9*((t%2.4)<.12);dot(0,0,24,'#8ff6ff',null,0,11*o);lite(0,0,150,'#4fe0ff',1);pop()}pop()}},
 behind(t){},
 back(t){pines([-1300,-1000,1040,1260]);
  if(t>9.4){const u=E(9.6,11.8,t),ty=mix(0,treeAt()+14,u),tx=mix(-600,0,u);if(t<12)balloons(tx-190,ty-60,1.3);bigTree(tx,ty,500,{tilt:TILT9(t)+.02*sin(t*9)*(t<21?1:0),dec:E(22,28,t),lit:E(30.4,32.2,t),star:t<27.4?0:t<31?1:2})}},
 mid(t){
  if(t>9.4&&t<12){const q=t-9.4;push(200*q,-3*RH-5-300*q*q,.1*q);gable(-150,150,0,112);pop();balloons(200*q,-3*RH-110-300*q*q,1)}
  if(t>3&&t<9.7){const x=mix(-1750,-1000,E(3,8.6,t));push(x,-96);bigTree(-60,0,500,{tilt:1.5,dec:0,lit:0,star:0});pop();for(const [i,n] of ['in','eg','th'].entries())drawBall(n,{x:x+520+i*64,y:0,k:t<8.8?'run':'act',act:'pull',d:1});for(const u of [60,300]){box(x+u-60,-22,150,12,'#8a5228',K,3,4);curve([x+u-80,-2,x+u+80,-2,x+u+100,-16],K,8);curve([x+u-80,-2,x+u+80,-2,x+u+100,-16],'#ffcf5a',4)}
   push(x+800,6,0,-1,1);stag(3,170,x,{gold:1});pop();wire(x+400,-60,x+760,-90,14,K,5);wire(x+400,-60,x+760,-90,14,'#e8c890',2.4)}
  if(t>10.4&&t<21.8){const a=TILT9(t)-PI/2,px=330*cos(a),py=treeAt()+14+330*sin(a),snap=t>15.2&&t<17;for(const x of snap?[]:[180,250,320])wire(px,py,x,-3*RH-44,t<17?10:4,K,5),wire(px,py,x,-3*RH-44,t<17?10:4,'#e8c890',2.4);if(snap)for(let i=0;i<3;i++)wire(200+i*50,-3*RH-40,120+i*30+40*sin(t*9+i),-3*RH-110-30*i,30,'#e8c890',3)
   if(t>17){push(460,-2*RH-20,0,-1,1);stag(3,150,0,{gold:1,lean:.12+.03*sin(t*9)});pop();wire(px,py,420,-2*RH-110,6,K,5);wire(px,py,420,-2*RH-110,6,'#e8c890',2.4)}}
  if(t>=21.8&&t<44){push(470,-2*RH-20,0,-1,1);stag(3,140,0,{gold:1,still:1});pop()}
  if(t>31.7&&t<34.4)for(let i=0;i<3;i++){const q=(t-31.8-i*.25)/1.9;if(q>0&&q<1){push(0,treeAt()-240);alpha(1-q);ring(0,0,1700*q,'#fff0b0',26*(1-q)+4,1300*q);pop();lite(0,-300,1500*q,'#ffd86a',.35*(1-q))}}},
 walls(){iceWall(-740,150,-1);gateDoor(740,0)},
 sfx:[[3.2,'neigh'],[9.6,'crank'],[13,'creak'],[15.2,'snap'],[15.8,'crash'],[18,'creak'],[21.6,'thud'],[22,'chime'],[30.4,'switch'],[31.8,'choir'],[39.4,'growl'],[41,'growl']]})
// ---------- 10 ----------
const FIRE=t=>({pack:E(4.6,8,t)*(1-E(26,29.4,t)),sort:E(8,11.4,t)*(1-E(26.6,30,t)),load:E(10,13.4,t)*(1-E(27,30.4,t))})
LV.push({num:'10',title:'FACTORY FIRE',L:10,dur:44,pal:'ember',news:['ng','sa'],join:{ng:5.4,sa:5.7},alarm:t=>t>4?1:0,
 cam:[[0,0,-420,.76],[3,0,-250,1.3],[5.4,0,-230,1.65],[8.6,-60,-230,1.4],[12.4,20,-80,1.25],[17,40,20,1.45],[20.6,20,-120,1.2],[24.4,0,-290,1.25],[27.4,0,-250,1.45],[31.4,0,-180,1.05],[37,0,-300,.86],[44,0,-420,.74]],
 build:{vaultL:12.6,vault:12.2,vaultR:13},vaultTurn:t=>4*E(13.6,16,t)-4*E(33.6,36,t),lights:t=>1-.7*E(3.6,4.2,t)+.7*E(32,34,t),
 power:(x,y)=>{const o=T>3.6&&T<32?.5+.3*(sin(T*27+x)>.2?1:0):1;return y<-RH*3?o*.6+.0:o},
 burnt:t=>{const f=E(6,12,t);return{pack:.9*f-.62*E(33,38,t),sort:.8*E(9,14,t)-.6*E(34,39,t),load:.8*E(11,15,t)-.6*E(34.6,39.6,t)}},
 crew:{ng:[[4.6,-1300,0,0],[5,-640,0,0],[8.4,'pack',110,0,2]],sa:[[4.8,-1360,0,0],[5.2,-700,0,'shovel'],[9.6,'workshop',90,'shovel'],[13.2,'vault',110,'crank',2],[17,'vault',226,'gift']],ca:[[-3,'hearth',60,'log'],[7,'hearth',150,'bucket',1],[9.4,'sort',150,'bucket',1],[12,'hearth',120,'bucket',1],[15,'sort',150,'bucket',1],[18,'hearth',120,'bucket',1],[21,'sort',150,'bucket',1],[30,'sort',120,'cheer']],se:[[-3,'hearth',100,'log'],[7,'workshop',60,'bucket',1],[9,'pack',50,'bucket',1],[12,'workshop',60,'bucket',1],[14.6,'pack',50,'bucket',1],[17.4,'workshop',60,'bucket',1],[20,'pack',50,'bucket',1],[30,'pack',50,'cheer']],pl:[[-3,'armory',60,'bucket'],[8,'load',30,'bucket',1],[11,'armory',60,'bucket',1],[14,'load',30,'bucket',1],[17,'armory',60,'bucket',1],[20,'load',30,'bucket',1],[30.4,'load',40,'cheer']],vn:[[-3,'pack',120,'giftf'],[5.4,'pack',230,'gift',1],[12.8,'pack',274,'gift',1],[30,'pack',240,'cheer'],[34,'vault',80,'cheer']],fr:[[-3,'pack',214,'giftf'],[5.2,'pack',262,'gift',1],[12.8,'load',20,'gift',1],[30,'load',100,'cheer'],[34,'vault',250,'cheer']],it:[[-3,'pack',60,'tray'],[5,'pack',30,'wave',1],[12.6,'pack',250,'gift',1],[30,'pack',150,'cheer']],th:[[-3,'sort',96,'gift'],[8.6,'bells',150,'wave',1],[22.4,'bells',150,'shovel',2],[30,'bells',150,'cheer']],in:[[-3,'decor',150,'star'],[8.8,'bells',90,'bell',1],[22.6,'bells',90,'shovel',2],[30,'bells',90,'cheer']],eg:[[-3,'decor',50,'lantern'],[9,'bells',220,'wave',1],[22.8,'bells',220,'shovel',2],[30,'bells',220,'cheer']]},
 guns:[{k:'candy',n:'kr',x:400,y:'r2',d:1},{k:'heat',n:'de',x:480,y:'r2',d:1},{k:'snow',n:'us',x:-400,y:'r-2',d:-1},{k:'rang',n:'au',x:550,y:'r2',d:1},{k:'bell',n:'ph',x:-500,y:'r-2',d:-1},{k:'heat',n:'jp',x:-220,y:'r-1',d:-1}],
 horde:[{d:-1,wall:-790,from:-8,to:43,gap:.26,mix:[0,2,1,7,3,5],h:150,rate:[[0,3],[8,2.2],[24,2.2],[32,3.6]],kill:.5},{d:1,wall:800,from:-8,to:43,gap:.27,mix:[0,1,2,7,3,0],hold:1,rate:[[0,3],[8,2.4],[32,3.6]],kill:.5}],
 show:[[13.2,'GIFT VAULT','fire can’t reach it here',[-360,0,720,136]]],
 warn:[[4.4,'TOO MANY LIGHTS!'],[8.2,'THE FACTORY IS BURNING!'],[24.4,'SNOW! DROP THE ROOF SNOW!',1],[30.4,'FIRE IS OUT!',1]],
 lines:[[3,'tr','That is a lot of plugs…',2],[6,'fr','SAVE THE PRESENTS!',2],[10.6,'ng','Hose! Move, move!',2],[14.2,'sa','Down here! It is safe!',2.4],[18.2,'vn','Slide! SLIDE!',1.8],[22.4,'th','There’s snow on the roof!',2.2],[31.4,'us','Is anything still smoking?',2.2],[35.2,'sa','Every gift is safe.',2.6],[39.8,'tr','I’ll use fewer plugs.',2.4]],
 shake:[[4.4,8],[8.2,8],[25.2,12]],
 back(t){pines([-1300,-1000,1040,1260]);bigTree(0,treeAt()+14,500,{lit:t>3.6&&t<32?(sin(t*23)>-.2?.8:.3):1,star:2})},
 mid(t){const f=FIRE(t);
  if(t>3.4&&t<6)for(let i=0;i<4;i++){const s=(t*2.2+i*.27)%1;sparkle(-110+i*74,-2*RH+16,s*.6,9,'#fff2a0',1.6);if(s<.2)lite(-110+i*74,-2*RH+16,60,'#fff2a0',.9)}
  for(const k in f){const r=PLAN.find(q=>q[2]===k),[x0,x1]=COL[r[0]],w=x1-x0,a=f[k];if(a<.02)continue;c.save();c.beginPath();c.rect(x0,-2*RH,w,RH);c.clip();const n=k==='pack'?6:4;for(let i=0;i<n;i++){const x=x0+w*(i+.5)/n,h=(56+52*rand(i+w))*a*(1+.12*sin(t*7+i));fire(x,F1Y+2,58*a+12,h,i*3+w)}for(let i=0;i<9;i++){const e=(t*.7+i/9)%1;puff(x0+w*rand(i*7),F1Y-50-70*e,40+50*e,i,.5*a*(1-e*.4),1)}c.restore();lite((x0+x1)/2,F1Y-50,w*.9,'#ff7a1e',.5*a)
   for(let i=0;i<5;i++){const e=(t*.35+i/5)%1;puff((k==='sort'?-370:k==='load'?370:-20)+(k==='sort'?-1:1)*50*e+20*sin(e*6+i),-2*RH-20-330*e*(k==='pack'?0:1),50+120*e,i,(k==='pack'?0:.5)*a*(1-e),1)}}
  if(t>8.8&&t<29.6){const tx=-30+40*sin(t*1.4)+(t>18?70:0);push(-150+110+24,F1Y-22);pop();const nx=COL[0][0]+110;stream(nx+26,F1Y-24,tx+130,F1Y-40,.1,'water');box(nx+10,F1Y-30,24,10,'#ffcf5a',K,2.4,2);curve([nx-6,F1Y-12,nx-60,F1Y-2,ladderX+4,F1Y-10,ladderX+4,-20,-180,-10,-300,-12],K,10);curve([nx-6,F1Y-12,nx-60,F1Y-2,ladderX+4,F1Y-10,ladderX+4,-20,-180,-10,-300,-12],'#e8263a',5.4)}
  // chute to the vault
  if(t>13.4&&t<30){const cx=112;for(const d of [-18,18]){line(cx+d,F1Y+4,cx+d,RH*.55,K,7);line(cx+d,F1Y+4,cx+d,RH*.55,'#ffcf5a',3.4)}for(let i=0;i<5;i++){const e=((t-13.4)*1.05+i/5)%1;gift(cx,mix(F1Y,RH-16,e*e),28,floor((t-13.4)*1.05+i/5)*3+i,e*5)}}
  // roof snow through the hatches
  if(t>24.8&&t<30.4)for(let i=0;i<70;i++){const q=(t-24.8-2.4*rand(i*3))/.55;if(q<0||q>2)continue;const x=-350+700*rand(i*7),y=min(F1Y+2,-2*RH+10+RH*q*q),r=15+13*rand(i);if(q<1.3)blob([x-r,y,x-r*.5,y-r,x+r*.6,y-r*.9,x+r,y,x,y+r*.5],'#fff','#9cc4e8',2.2);else puff(x,y-60*(q-1.3),46+60*(q-1.3),i,.7*(1-(q-1.3)/.7))}
  if(t>27)for(let i=0;i<3;i++){const [x0,x1]=COL[i-1];drift((x0+x1)/2,F1Y+5,(x1-x0)*.4,24*E(25.6,28,t)*(1-E(34,38,t)*.9),i)}
  if(t>28&&t<34)for(let i=0;i<10;i++){const e=(t*.5+i/10)%1;puff(-330+i*72,-1.3*RH-150*e,40+80*e,i,.5*(1-e)*(1-E(32,34,t)))}
  push(470,-2*RH-20,0,-1,1);stag(3,140,0,{gold:1,still:1});pop()},
 walls(){iceWall(-740,150,-1);gateDoor(740,0)},
 sfx:[[3.6,'zap'],[4.4,'poweroff'],[4.8,'fireup'],[8.2,'alarm'],[9.4,'water'],[13.4,'crank'],[16,'thud'],[24.9,'avalanche'],[27,'steam'],[30.4,'win'],[33.8,'switch']]})
// ---------- 11 ----------
const RIDE=t=>{ // the nose of the train: [x, y, angle]
 if(t<14.6)return[2700-760*(t-7),0,0]
 if(t<25)return[4000,0,0]
 if(t<28)return[1180+ (28-t)*760,0,0]
 const q=(t-28)/2.9;if(q<.24)return[mix(1180,800,q/.24),-150*(q/.24)**1.5,.42*sat(q/.12)] // up the ramp
 const u=(q-.24)/.76;if(u<1)return[mix(800,-1500,u),-150-760*4*u*(1-u)*1.02+150*u,mix(.42,-.72,E(0,1,u))]
 return[-1500-40*E(0,1.6,t-30.9),120*E(0,2.6,t-31.4)*3,-.72+.3*E(0,2,t-31)]}
const FORTGUNS=(x={})=>[{k:'candy',n:'kr',x:400,y:'r2',d:1},{k:'heat',n:'de',x:480,y:'r2',d:1},{k:'snow',n:'us',x:-400,y:'r-2',d:-1},{k:'rang',n:'au',x:550,y:'r2',d:1},{k:'bell',n:'ph',x:-500,y:'r-2',d:-1},{k:'snow',n:'jp',x:-220,y:'r-1',d:-1}].map(g=>({...g,...x}))
LV.push({num:'11',title:'THE GRAVE EXPRESS',L:11,dur:48,pal:'clear',news:['za','co'],join:{za:2.4,co:2.6},wind:.4,
 cam:[[0,60,-430,.72],[3,420,-330,.86],[7,900,-300,.82],[9.2,760,-300,.95],[11.6,240,-280,.85],[14.4,-200,-300,.8],[16.4,700,-190,1.25],[22.4,900,-200,1.15],[25.4,1050,-260,.9],[28,960,-330,.85],[29.4,200,-560,.66],[30.9,-1150,-330,.8],[34,-1300,-230,.95],[37,-1250,-230,.95],[40.4,240,-380,.8],[48,0,-440,.74]],
 crew:{za:[[1.8,1500,0,0],[2.2,700,0,'wrench'],[8.4,560,0,'wave',1],[15.6,1020,0,'hammer'],[23.4,1240,0,'pull',2],[29,1200,0,'cheer'],[39,700,0,'hammer']],co:[[2,1560,0,0],[2.4,760,0,'hammer'],[8.2,520,0,'wave',1],[15.8,1090,0,'hammer'],[23.6,1290,0,'pull',2],[29,1250,0,'cheer'],[39,760,0,'hammer']],mx:[[-3,'garage',150,'hammer'],[8.4,'garage',60,0,1],[16,950,0,'hammer'],[24,'garage',100,'hammer']],br:[[-3,'garage',60,'wrench'],[8.4,'garage',40,0,1],[16.4,1150,0,'hammer'],[24,'garage',60,'wrench'],[39,640,0,'wrench']]},
 guns:FORTGUNS(),
 horde:[{d:-1,wall:-790,from:-8,to:26,gap:.3,mix:[0,2,1,7,3,5],h:150,rate:[[0,3],[48,3.2]],kill:.5},{d:1,wall:800,from:-8,to:6.4,gap:.4,mix:[0,1,2,7],hold:1,rate:[[0,3],[48,3]],kill:.5},{d:1,wall:800,from:35,to:47,gap:.4,mix:[0,1,2,7],hold:1,rate:[[0,3],[48,3]],kill:36}],
 sweeps:[[8.4,1700,640,'sonic',760],[11.6,-640,-1900,'sonic',760],[30.95,-1150,-2200,'sonic',2500]],
 boss:{name:'THE GRAVE EXPRESS',hp:[[7.4,1],[28,1],[30.9,.5],[33.4,0]]},aim:t=>{const r=RIDE(t);return[r[0]+190,-140]},bossShots:[[8,10,.25]],
 show:[[3.8,'TWIN TOWERS','so we see them coming',[560,-470,150,470]],[21.6,'THE RAMP','trains hate this',[800,-160,400,170]]],
 warn:[[7.4,'A TRAIN?!'],[10.1,'WE LOST THE TOWER!'],[25,'IT’S COMING BACK!'],[33.6,'ALL ABOARD… THE LAKE!',1]],
 lines:[[5.4,'za','There are no rails here…',2.2],[8.9,'co','THEN WHAT IS THAT?!',2],[13,'us','It went through EVERYTHING.',2.4],[17,'za','It can’t steer.',2],[19.2,'co','So we steer it.',2.2],[26,'za','Wait for it… wait…',1.8],[27.9,'co','PULL!',1.4],[37.4,'mx','That was the 9:15.',2.4],[41.6,'br','New tower, same view.',2.4]],
 shake:[[9.4,22],[10,24],[10.7,18],[11.4,16],[12.4,14],[28.1,10],[31,26],[31.6,14]],
 back(t){pines([-1700,-1100,1300,1500,1750]);bigTree(0,treeAt()+14,500,{star:2,lit:t>9.5&&t<13?(sin(t*40)>0?1:.6):1})
  blob([-2000,8,-1960,-16,-1600,-24,-1180,-16,-1150,8,-1250,60,-1900,64],vert(-20,90,'#6a95dc','#22367c'),'#dcf0ff',6);if(t<31)for(let i=0;i<4;i++)line(-1880+i*150,4+rand(i)*20,-1800+i*150,2+rand(i+2)*22,'#ffffff77',3)
  for(let x=-1100;x<3000;x+=44)if(t>7){push();alpha(E(6.6,7.6,t));box(x,2,14,22,'#4a2f28',K,2);pop()}if(t>6.6){push();alpha(E(6.6,7.6,t));for(const y of [3,17]){line(-1120,y,3200,y,K,7);line(-1120,y,3200,y,'#8b97b0',3.4)}pop()}},
 mid(t){const u=E(2.8,4.6,t),fallr=E(10,11.4,t),re=E(38.6,40.8,t);
  tower(-634,430*u,-1);if(fallr<1){push(690,0,.9*fallr*fallr);c.translate(-690,0);if(u>.03)tower(634,430*u,1);pop()}else if(re>0)tower(634,430*re,1)
  if(t>10.2&&t<13)for(let i=0;i<16;i++){const q=(t-10.2-.05*i);if(q<0||q>1.8)continue;const a=-PI*rand(i),v=260+300*rand(i*3);push(660+cos(a)*v*q,min(0,-200+sin(a)*v*q+620*q*q),q*7);box(-16,-10,32,20,i%3?'#b84a40':'#e6ecf6',K,3,2);pop()}
  push(470,-2*RH-20,0,-1,1);stag(3,140,0,{gold:1,still:1});pop()
  if(t>11.4&&t<39)for(let i=0;i<9;i++){const x=600+i*22,k=i%3;push(x,-6-9*k,(rand(i)-.5));box(-16,-10,32,20,i%3?'#b84a40':'#e6ecf6',K,3,2);pop()}},
 walls(t){const ok=t<9.3||t>42;if(t<11.7||t>41.6)iceWall(-740,150,-1);else for(let i=0;i<7;i++)shard(-790+i*18,4,30+20*rand(i),20,(rand(i)-.5)*1.6,i%2);if(ok)gateDoor(740,0);else for(let i=0;i<7;i++)shard(690+i*18,4,30+20*rand(i),20,(rand(i)-.5)*1.6,i%2)
  // the ramp
  const r=E(17,22,t);if(r>.02&&t<41){push(800,8);const h=170*r;poly([0,0,0,-h,14,-h-6,400,-6,400,4],'#c98a4e',K,5);for(let i=1;i<6;i++)line(i*62,0,i*62,-h*(1-i*62/400),'#6d3f24',7);for(let i=1;i<5;i++)line(i*62,0,(i+1)*62,-h*(1-(i+1)*62/400),'#6d3f24',4);for(const [q,w] of [[K,13],['#e8263a',7]])curve([0,-h-4,130,-h*.62-4,270,-h*.24-4,400,-6],q,w);pop()}
  if(t>15.4){const a=t>27.9?.6:-.6;push(1330,0);line(0,0,46*sin(a),-70*cos(a),K,13);line(0,0,46*sin(a),-70*cos(a),'#8b97b0',7);dot(46*sin(a),-70*cos(a),11,'#e8263a',K,3);box(-20,-14,40,16,'#5d6a86',K,3,3);pop()}},
 front(t){const [x,y,a]=RIDE(t);if(t>7&&t<14.6||t>25&&t<35.4){const sink=t>31.2;c.save();if(sink){c.beginPath();c.rect(-2600,-1400,2400,1420);c.clip()}for(let k=t>25?1:2;k>=0;k--){const v=RIDE(max(t<20?0:25.01,t-(360+k*250)/760));let [wx,wy,wa]=v;if(t>30.9){const e=E(30.9,31.6,t);wx=mix(wx,x+(360+k*250)*cos(a),e);wy=mix(wy,y+(360+k*250)*sin(a),e);wa=mix(wa,a,e)}if(t<14.6){wx=x+360+k*250;wy=0}else if(t<28.2&&wx>1180){wx=x+360+k*250>wx?wx:wx}push(wx,14+wy,wa);wagon(k,sink?0:x/36);pop()}push(x,14+y,a);express({dist:sink?0:-x,cars:0,mouth:.3+.7*pulse(8.6,9,11,12)+.6*pulse(26.6,27.4,31,32),hit:t>8&&t<10.4?.4:0});pop();c.restore()
   if(t<14.6||t<28)for(let i=0;i<8;i++){const e=(t*2.2+i/8)%1;puff(x+40-60*e,10-60*e*rand(i),30+60*e,i,.7*(1-e))}}
  if(t>30.9){const q=t-31;for(let i=0;i<24;i++){const b=-PI*(.15+.7*rand(i)),v=380+380*rand(i*3),d=.05*(i%5);if(q>d&&q-d<1.9){const e=q-d;dot(-1500+90*(rand(i*7)-.5)*3+cos(b)*v*e,cos(0)*sin(b)*v*e+560*e*e,17*(1-e/2),'#bfeaff','#4a9fd0',2)}}
   if(q<6)for(let i=0;i<9;i++){const a2=i*TAU/9;push(-1500+min(q,1)*150*cos(a2)*1.5,8+min(q,1)*24*sin(a2),.14*sin(t*2+i));blob([-34,0,-14,-12,20,-11,38,2,10,12,-20,11],'#eafaff',K,3);pop()}
   if(q>3.2){const b=E(3.2,4,q);push(-1440,8+6*sin(t*2),.12*sin(t*1.6));hat(0,-4*b+30*(1-b),92,1,.2,1,.08);pop();for(let i=0;i<5;i++){const e=(t*.8+i/5)%1;ring(-1540+i*30,4-20*e,4+5*e,'#eafaff',2)}}}},
 sfx:[[6.4,'whistle'],[7.6,'train'],[9.4,'crash'],[10,'crash'],[11.6,'crash'],[17.2,'hammer'],[24.6,'whistle'],[25.2,'train'],[27.9,'switch'],[28.3,'whoosh'],[31,'mega'],[33.4,'splash'],[34,'win']]})
// ---------- 12 ----------
const X12=t=>620*(t-7.5),AR12=t=>[X12(t)+140+190*sin(t*.8),-470+60*sin(t*1.7)-190*E(24.4,25.4,t)*-1*(1-E(27,28.4,t))]
const BOMBS=[[11.4,-430],[13.4,-640],[15.6,-380],[18.2,-560],[20.4,-420]]
LV.push({num:'12',title:'THE LAST CONVOY',gusts:[7.5,29],L:12,dur:46,pal:'ember',news:['ar','id'],join:{ar:1,id:12},wind:.5,storm:t=>.18+.32*E(18,24,t)-.3*E(29,31,t),
 cam:[[0,-60,-440,.74],[2.6,-240,-560,.95],[5.4,300,-700,.8],[7.5,0,0,1],[29,900,-300,.8],[34,900,-260,.95],[36.4,860,-230,1.15],[40.6,860,-210,1.3],[43,200,-380,.8],[46,0,-460,.72]],
 away:['id'],crew:{vn:[[-3,'pack',110,'giftf'],[30,640,0,'wave',1],[37,1010,0,0,2],[38.1,1090,0,'gift'],[38.5,660,0,'gift',2,'gift'],[41.4,640,0,'cheer']],id:[[35.6,560,0,'cheer'],[42.4,480,0,'cheer']],br:[[-3,'garage',60,'wrench'],[29.6,690,0,'crank',2],[41,690,0,'cheer']],mx:[[-3,'garage',150,'hammer'],[29.6,600,0,'crank',2],[41,600,0,'cheer']],ca:[[-3,'hearth',150,'log'],[29,560,0,'wave',1],[41,560,0,'cheer']],eg:[[-3,'decor',50,'lantern'],[28,'decor',50,'lantern'],[41,'decor',120,'cheer']]},
 hide:(n,t)=>n==='ar'||n==='id'&&t<35.7,
 guns:FORTGUNS(),
 horde:[{d:-1,wall:-790,from:-8,to:45,gap:.3,mix:[0,2,1,7,3,5],h:150,rate:[[0,3],[42,3],[46,1]],kill:.5},{d:1,wall:800,from:-8,to:42,gap:.2,mix:[0,1,2,7,3,0,7],hold:1,spread:210,rate:[[0,2.6],[28,2],[46,3]],kill:.5}],
 sweeps:[[32.2,1900,820,'sonic',640],[42.6,150,1700,'zap',1200],[42.6,-150,-1700,'zap',1200]],
 show:[[30.2,'CANDY GATE','opens for ten seconds',[670,-230,140,232]]],
 warn:[[2.9,'ONE SLEIGH IS MISSING!'],[19.6,'AVALANCHE!'],[23,'THE ROPE IS BREAKING!'],[31,'OPEN THE GATE!',1],[36.4,'ONE GIFT LEFT BEHIND!'],[40.6,'GOT IT!',1]],
 lines:[[4,'ar','I’ll find it. Fuel is optional.',2.4],[9.4,'id','Anyone?! I have 9,000 gifts!',2.4],[12.2,'ar','Candy bombs away!',2],[16.4,'id','They have SLEDS now?!',2.2],[21,'id','Faster, faster, FASTER!',2.2],[25.6,'ar','I’ve got your rope!',2],[34.2,'br','Closing in five!',2],[37,'vn','Not leaving that one.',1.8],[43.6,'id','Why is it so quiet?',2.2]],
 spots:{ar:t=>t<7.5?[-240+230*max(0,t-4.6)**1.4,-620,60]:t<29?[AR12(t)[0],AR12(t)[1],60]:null,id:t=>t<7.5?null:t<29?[X12(t)-10,-92,20]:null},
 shake:[[19.6,8],[21,10],[22.4,12],[24,12],[26,12],[40.5,16]],
 cuts(t){if(t<7.5||t>=29)return null;const X=X12(t),av=E(19.4,23,t);return{pal:'storm',cam:{x:X-150*(1-E(26,29,t))-120*av,y:-255,z:.98-.06*av},draw:t=>{
  ground('storm',4200+X);for(let i=floor((X-1500)/240);i<(X+1500)/240;i++){const x=i*240+100*rand(i*3);pine(x,-18-20*rand(i),260+150*rand(i*7),i)}
  // avalanche behind them
  if(t>18.6){const ax=X-1500+640*av-420*E(26.4,29,t);for(let j=0;j<3;j++)for(let i=0;i<13;i++){const y=-20-i*46,r=120+60*rand(i*3+j)+18*sin(t*7+i+j);puff(ax-j*110+130*sin(i*1.7+t*2)-i*22,y+30*sin(t*5+i),r*1.5,i+j,.95)}for(let i=0;i<16;i++){const e=(t*1.7+i/16)%1,b=i*2.4;const x=ax+60+150*e,y=-60-260*rand(i)*(1-e)-40*sin(e*PI);blob([x-20,y,x-9,y-19,x+13,y-16,x+21,y+3,x,y+15],'#fff','#9cc4e8',3)}}
  // zombies on sledges
  for(let i=0;i<7;i++){const a=BOMBS.map(b=>t-b[0]-.62).find((q,j)=>q>0&&j%7===i%5&&q<9)??-1,w=X-330-i*118+44*sin(t*1.1+i)+260*(1-E(7.5,10+i*.7,t))*-1;if(a>1.4||t>24.6)continue;const y=-6+(i%3)*11;push(w,y,0,-1,1);if(a<0){box(-44,-12,88,9,'#8a5228',K,3,4);curve([-56,2,40,2,54,-10],K,7);curve([-56,2,40,2,54,-10],'#c9243c',3.4);push(0,-12);zed([0,7,1,2,5,1,7][i],i+3,104,0,{lean:-.1+.05*sin(t*8+i)});pop()}else fall('boom',a,104,o=>zed(i%3,i,104,0,o),i);pop();if(a<0)for(let k=0;k<3;k++){const e=(t*2.4+k/3)%1;puff(w-50-60*e,-6-20*e,16+34*e,k,.6*(1-e))}}
  // convoy: the golden stag, one big sleigh, two trailers
  const by=x=>-6*abs(sin((X+x)*.011));push(X+350,4,0,-1,1);stag(5,176,-X*1.2,{gold:1});pop();for(const [q,w] of [[K,6],['#ffcf5a',3]])wire(X+70,-46,X+290,-98,14,q,w)
  push(X,4+by(0));sleigh(0,0,{n:14,s:1.25});drawBall('id',{x:-2,y:-62,k:'act',act:0,mood:t>18?1:2,d:1},{r:24});pop()
  for(let k=0;k<2;k++){const br=k===1?E(23,24.2,t)*(1-E(26,28,t)):0,x=X-230-k*215-150*br,y=4+by(-230-k*215);push(x,y,.05*sin(t*7+k)*(1+3*br));sleigh(0,0,{n:12,sd:4+k*5,s:1.05});pop();const w=br>.05?3*sin(t*50):0;if(br<.6||t>25.6)for(const [q,z] of [[K,5],['#e8c890',2.4]])wire(x+88,y-40,X-98-k*215,y-34+w,8+16*br,q,z);else{wire(X-98-k*215,-34,X-150-k*215,-10+10*sin(t*20),10,'#e8c890',3)}}
  const [ax,ay]=AR12(t);if(t>25&&t<28.6)for(const [q,z] of [[K,5],['#ffcf5a',2.6]])wire(ax-20,ay+34,X-350-150*E(23,24.2,t)*(1-E(26,28,t)),-50,14,q,z)
  biplane(ax,ay,{n:'ar',tilt:.08*cos(t*1.7),s:1.15})
  for(const [t0,dx] of BOMBS){const q=(t-t0)/.62,p=AR12(t0),x1=X12(t0+.62)+dx;if(q>0&&q<1){push(mix(p[0],x1,q),mix(p[1]+30,-20,q*q),q*9);dot(0,0,17,'#fff',K,3);for(let i=0;i<4;i++){c.rotate(PI/2);blob([0,0,7,-6,13,-10,4,-16],'#e8263a')}pop()}else if(q>=1)boom(x1,-34,t-t0-.62,96,floor(t0))}
  for(let i=0;i<10;i++){const e=(t*2.6+i/10)%1;puff(X-60-i*50-60*e,-4-34*e*rand(i),18+40*e,i,.6*(1-e))}
 }}},
 back(t){pines([-1300,-1000,1300,1560]);bigTree(0,treeAt()+14,500,{star:2,lit:t>43.4?(sin(t*31)>-.3?1:.5):1})},
 mid(t){outworks();if(t<7.6){const x=-240+230*max(0,t-4.6)**1.4,y=-620-60*sin(t*1.4)-40*max(0,t-4.6);if(t>1.6)biplane(mix(-1500,x,E(1.6,3.4,t)),y,{n:'ar',tilt:-.1})}},
 walls(t){iceWall(-790,150,-1);iceWall(880,150,1,{hole:0});const o=E(30.6,31.4,t)-E(37.6,40.5,t);gateDoor(740,o)},
 front(t){if(t>29){const x=t<36?mix(2700,430,E(29.4,35.6,t)):430,go=t<35.6;push(0,0);const D=(dx,f)=>{const X=x+dx;c.save();if(X<900){c.globalAlpha=1}push(X,4);f();pop();c.restore()}
   for(let k=1;k>=0;k--)if(x+230+k*215<2600&&(go||1))D(230+k*215-(go?0:120),()=>sleigh(0,0,{d:-1,n:k===1&&t>35?9:12,sd:4+k*5,s:.95}));D(0,()=>{sleigh(0,0,{d:-1,n:14,s:1.12});if(t<35.8)drawBall('id',{x:0,y:-54,k:'act',act:0,mood:1,d:-1})});push(x-300,4);stag(5,160,go?x:0,{gold:1,still:!go});pop();wire(x-70,-40,x-240,-84,12,'#ffcf5a',4);pop()
   const [ax,ay]=[mix(2500,-300,E(30,35,t)),-560];if(t<35.4)biplane(ax,ay,{n:'ar',d:-1})}
  if(t>35&&t<38.15)gift(1120,2+(t<35.5?-60*(1-(t-35)*2)**2:0),40,1,.1)
  if(t>42.4&&t<44.4){const q=(t-42.6)/1.4;if(q>0&&q<1){push(0,treeAt()-240);alpha(1-q);ring(0,0,1700*q,'#fff0b0',22*(1-q)+4,1300*q);pop()}}},
 dark:t=>.3*E(44,46,t),lamps:()=>[[0,-300,900,1]],
 sfx:[[4.6,'plane'],[7.6,'bells'],[19.4,'avalanche'],[23.4,'snap'],[25.4,'crank'],[30.7,'crank'],[32.4,'plow'],[36.2,'gasp'],[38.1,'pop'],[40.5,'thud'],[41,'win'],[43.6,'wind']]})
// ---------- 13 ----------
const KS13=1.32,KX=t=>1900-760*E(2.8,8.4,t)
const rowOf=n=>n==='vn'?0:floor(((ALL.indexOf(n)*7+3)%25)/9),TIGHT=n=>{const i=(ALL.indexOf(n)*7+3)%25,r=rowOf(n),k=i%9;return['workshop',26+k*31+(r===1?15:r===2?16:0),r]}
const CABIN=(n,t)=>{const p=where(n);return p&&p.k==='act'&&abs(p.y+7)<3&&abs(p.x)<150?{r:14.5,dy:rowOf(n)*34}:{}}
const kingEyes=0
LV.push({num:'13',title:'BLACKOUT',L:13,dur:46,pal:t=>t>10.6?'dark':'storm',wind:.7,storm:t=>.3+.4*E(8,11,t),lights:t=>1-E(10,12.4,t),
 cam:[[0,60,-440,.72],[3,500,-500,.74],[8.4,620,-520,.78],[10.2,300,-520,.74],[13,0,-420,.8],[16,-420,-330,.95],[20,-120,-260,1.05],[25,60,-200,1.2],[29,420,-640,.82],[33.4,420,-660,.86],[36,0,-120,1.7],[40,0,-92,2.35],[46,0,-88,2.6]],
 power:(x,y)=>{const t0=10+(y+960)/960*2.1;return 1-sat((T-t0)*4)},gunsFrozen:t=>t>12.6,
 crew:Object.fromEntries(ALL.map((n,i)=>{const s=TIGHT(n),q=[s[0],s[1]],home=HOME[n];if(n==='vn')return[n,[[-3,'pack',110,'giftf'],[14,'pack',110,'lantern',1],[21,'workshop',150,'candle',1]]];if(n==='id')return[n,[[-3,480,0,'gift'],[12.4,'sort',150,'lantern',1],[20,...q,'lantern',1]]];const g={kr:[400,-2*RH-22],de:[480,-2*RH-22],us:[-400,-2*RH-22],au:[550,-2*RH-22],ph:[-500,-2*RH-22],jp:[-220,-3*RH-22]}[n];return[n,[g?[-3,g[0],g[1],0]:[-3,home[0],home[1],home[2]],[(g?13.6:14.4)+(i*.41)%5,...q,i%6===0?'lantern':0,i%2?1:4]]]})),
 guns:FORTGUNS({to:13.2}),
 horde:[{d:-1,wall:-790,from:-8,to:34,gap:.26,mix:[0,2,1,7,3],h:150,rate:[[0,3.4],[11,3.4],[13,0]],kill:.5},{d:1,wall:800,from:-8,to:34,gap:.26,mix:[0,1,2,7,3],hold:1,rate:[[0,3.4],[11,3.4],[13,0]],kill:.5}],
 frozen(t){const o={};for(const r of PLAN){if(r[0]===0&&r[1]===0)continue;const d=abs(r[0])*1.7+abs(r[1])*1.3+(r[0]===0?1.6:0),t0=26-d*2.2;o[r[0]+'_'+r[1]]=E(t0,t0+1.2,t)}return o},
 boss:{name:'THE FROST KING',hp:[[4,1],[45,1]]},aim:t=>[KX(t)-60,-330],bossShots:[[6,11.6,.3]],
 warn:[[4,'THE FROST KING'],[10.4,'LIGHTS OUT'],[16.8,'FALL BACK! FALL BACK!'],[31.4,'HE TOOK THE STAR']],
 lines:[[6.6,'us','That is not a mountain.',2.2],[12.6,'tr','The generator is frozen!',2.2],[14.2,'jp','Water cannot help. Water is HIM.',2.4],[19.2,'se','Not the hearth…',2],[23.6,'gb','Everyone to the old cabin!',2.4],[37.2,'id','Is this… all that’s left?',2.6],[41,'us','This is where we started.',2.6]],
 shake:[[4.4,12],[5.8,12],[7.2,14],[10,26],[16.4,20],[17.4,14],[30.6,14],[35.4,10]],
 back(t){pines([-1300,-1000]);bigTree(0,treeAt()+14,500,{star:t<10.4?2:t<31?1:0,lit:1-E(10.2,12,t)})},
 behind(t){const x=KX(t);push(x,30,0,KS13);frostKing({arm:.15+.85*E(8.6,9.6,t)-1.1*E(9.85,10.05,t)+.3*E(11,12,t),hand:.3+1.2*E(28,30.6,t)-.9*E(32,34,t),mouth:.25+.6*pulse(4,4.5,6,6.6)+.6*pulse(9.8,10,11.4,12)+.5*pulse(32,32.6,34,35)});pop()},
 mid(t){const f=E(16.2,17.6,t);push(-690,0,-.95*f*f);c.translate(690,0);if(f<1)tower(-634,430,-1);pop();tower(634,430,1)
  if(t>16.4&&t<18.6)for(let i=0;i<16;i++){const q=t-16.6-.04*i;if(q<0||q>1.8)continue;const a=-PI*rand(i),v=260+300*rand(i*3);push(-660+cos(a)*v*q,min(0,-200+sin(a)*v*q+620*q*q),q*7);box(-16,-10,32,20,i%3?'#b84a40':'#cfeeff',K,3,2);pop()}
  if(t>10&&t<13.4){const q=(t-10.05)/1.6;if(q>0&&q<1.4)for(let k=0;k<3;k++){push(KX(t)-250,-40);alpha((1-q/1.4)*.9);ring(0,0,1900*q*(1-k*.12),'#8ff0ff',30*(1-q/1.4)+4,900*q*(1-k*.12));pop()}for(let i=0;i<26;i++){const x=1100-i*88,a=E(10+i*.07,10.3+i*.07,t);if(a>0)shard(x,8,(70+60*rand(i))*a,34,(rand(i)-.5)*.5,i%2)}}
  if(t>=13.4)for(let i=0;i<26;i++)if(abs(1100-i*88)>620)shard(1100-i*88,8,70+60*rand(i),34,(rand(i)-.5)*.5,i%2)
  // zombies walking the dark floors
  if(t>18)for(let i=0;i<14;i++){const fl=i%3,s=i%2?1:-1,x=s*(620-62*max(0,t-18-i*.45)*1.1),lim=fl===0?176:20,a=max(lim,abs(x))*s;if(t<18+i*.45||abs(x)>640&&0)continue;push(a,-fl*RH-6,0,s,1);zed([0,2,1,7][i%4],i+90,104,abs(a)>lim+1?t*60:0,{lean:.04*sin(t*6+i)});pop()}},
 walls(t){iceWall(-790,150,-1,{crack:E(10,12,t),fallen:E(15,16.6,t)*1.1,nolight:t>14});iceWall(880,150,1,{crack:E(10,12,t),fallen:E(13.4,15,t)*1.1,nolight:t>13});gateDoor(740,0)},
 front(t){const x=KX(t);if(t>30&&t<37){const q=E(30.8,33.6,t),sx=mix(0,x-300*KS13,q),sy=mix(treeAt()-486,-560,q)-90*sin(q*PI);star(sx,sy,34,t*2*q,1-E(33,34.4,t));if(q<1)for(let i=0;i<7;i++)dot(sx-i*22*q,sy+8*sin(i+t*9),5-i*.6,'#ffe08a')}},
 dark:t=>.4*E(11,13,t)+.24*E(20,26,t),
 lamps(t){const o=[];for(const n of ALL){const p=S.tracks[n]&&where(n);if(p&&p.act==='lantern'||n==='vn'&&t>14)if(p)o.push([p.x+20,p.y-20,150,.95,abs(p.x)<150&&t>20?'':undefined])}if(t>21)o.push([20,-60,230,1]);if(t>29.8&&t<34.4){const q=E(30.8,33.6,t);o.push([mix(0,KX(t)-300*KS13,q),mix(treeAt()-486,-560,q)-90*sin(q*PI),330,1,'#ffd86a'])}o.push([KX(t)-60,-560,260,.75,'#4fe0ff'],[KX(t)-30,-290,190,.6,'#4fe0ff']);return o},
 rows:1,candleGlow:.5,look:(n,t)=>t>10.4?{mood:t>30?(ALL.indexOf(n)%2?4:1):1,...(t>18?CABIN(n,t):{})}:null,
 sfx:[[2.6,'growl'],[4,'kingroar'],[4.4,'stomp'],[5.8,'stomp'],[7.2,'stomp'],[10,'staff'],[10.3,'poweroff'],[16.4,'crash'],[17.4,'crash'],[31,'kingroar'],[33.6,'poweroff'],[36.4,'door'],[38,'heartbeat'],[40,'heartbeat'],[42,'heartbeat'],[44,'heartbeat']]})
// ---------- 14 ----------
const LITO=i=>6.2+.26*i
const RELIT={'-1_0':14.4,'-2_0':19.4,'1_0':20.6,'0_1':21.6,'-1_1':22.2,'1_1':22.8,'2_0':23.4,'0_-1':23.8,'-1_-1':24.2,'1_-1':24.6,'0_2':25,'-1_2':25.4,'-2_1':25.8,'2_1':26.2,'1_2':26.6}
const colAt=x=>x<-360?-2:x<-150?-1:x<150?0:x<360?1:2
LV.push({num:'14',title:'ONE SPARK',L:14,dur:44,pal:t=>'dark',wind:.2,storm:t=>.25*(1-E(30,38,t)),lights:t=>.6*E(19.4,27,t)+.4*E(37,39.4,t),
 cam:[[0,0,-88,2.5],[4,40,-86,2.7],[7,0,-88,2.4],[13,-60,-90,2],[15.6,-200,-90,1.7],[19,-330,-100,1.5],[21.4,-80,-180,1.15],[26.8,0,-260,.95],[28.6,0,-100,2.1],[31.8,0,-110,2],[34,-60,-300,1.2],[36.8,0,-760,1.05],[39.6,0,-560,.8],[44,100,-470,.72]],
 power:(x,y)=>{if(T>39.4)return 1;const c0=colAt(x),f=round((-y-RH/2)/RH);if(c0===0&&f===0)return .25+.75*E(6,14,T);const t0=RELIT[c0+'_'+f];return y<-3*RH?E(26.6,28,T)*.8:t0?E(t0,t0+.5,T):E(25,27,T)},gunsFrozen:t=>t<27.4,
 frozen(t){const o={};for(const k in RELIT)o[k]=1-E(RELIT[k],RELIT[k]+.9,t);return o},
 crew:Object.fromEntries(ALL.map((n,i)=>{const s=TIGHT(n),q=[s[0],s[1]],h=HOME[n],a=[[-3,...q,0,i%2?4:1],[LITO(i),...q,'candle',0]];if(n==='vn')return[n,[[-3,'workshop',150,'candle',1],[33,'workshop',150,'cheer']]];if(['de','se','ca'].includes(n))a.push([13.2+.3*i%1,'hearth',60+40*(i%3),'torch',2],[17,'hearth',60+40*(i%3),'log',2],[27.4,...q,'candle',3]);if(['tr','za','br'].includes(n))a.push([15+.2*(i%3),'generator',[122,40,170][i%3],'crank',2],[27.4,...q,'candle',3]);if(['us','kr','au','ph','jp'].includes(n))a.push([33+.2*(i%4),...({us:[-436,-2*RH-22],kr:[364,-2*RH-22],au:[514,-2*RH-22],ph:[-464,-2*RH-22],jp:[-184,-3*RH-22]}[n]),0,2]);if(n==='de')a.push([33.2,444,-2*RH-22,0,2]);if(n==='eg')a.push([32.4,-120,-3*RH-22,'star',2],[33.8,34,-3*RH-240,'star',2],[35.4,16,-3*RH-440,'star',2],[37.4,60,-3*RH-22,'cheer',3]);else if(i%3===0)a.push([34,(i-12)*9,-3*RH-22,'cheer',3]);return[n,a]})),
 guns:FORTGUNS({from:35.4}).map((g,i)=>({...g,from:36.6+i*.12})),
 horde:[{d:1,wall:800,from:-14,to:43,gap:.3,mix:[0,1,2,7,3],hold:1,spread:240,rate:[[37,3],[44,4]],kill:37.4},{d:-1,wall:-700,from:-14,to:43,gap:.3,mix:[0,2,1,7,3],hold:1,spread:240,rate:[[37,3],[44,4]],kill:37.4}],
 sweeps:[[38.8,150,1800,'zap',900],[38.8,-150,-1800,'zap',900]],
 show:[[28.9,'A NEW STAR','made of twenty-five candles',null]],
 warn:[[12.6,'25 CANDLES',1],[19.4,'POWER IS BACK!',1],[37,'LIGHT IT UP!',1]],
 lines:[[3.2,'vn','One candle. Still warm.',2.4],[6,'us','Then pass it on.',2],[9.4,'fr','From me to you.',2],[13.4,'se','Enough for a hearth!',2.2],[17.2,'tr','Turn. Turn. TURN!',2],[21.6,'it','Get out of my factory!',2],[26.4,'id','But he has our star…',2.2],[29,'jp','So we make a better one.',2.4],[34.6,'eg','I know the way up.',2.2]],
 shake:[[19.4,8],[22,6],[31,12],[37,14],[38.8,18]],
 rows:1,candleGlow:.16,look:(n,t)=>{const i=ALL.indexOf(n);return{...(t<LITO(i)?{mood:i%2?4:1}:t>30.8&&t<33?{mood:3}:{}),...CABIN(n,t)}},
 behind(t){const x=1140;push(x,30,0,KS13);frostKing({arm:.2+.5*E(38.6,39.4,t),hand:.3+.9*E(38.8,39.4,t),mouth:.2+.7*pulse(39,39.4,42,43),hit:t>38.9?.4*(1-E(41,43,t)):0});pop()},
 back(t){pines([-1300,-1000]);bigTree(0,treeAt()+14,500,{star:t<36.6?0:2,lit:E(37,39.2,t)})},
 mid(t){tower(634,430,1);const re=E(27,31,t);if(re>.02)tower(-634,430*re,-1)
  for(let i=0;i<14;i++){const fl=i%3,s=i%2?1:-1,x=s*(fl===0?176+i*30:40+i*34),t0=(RELIT[colAt(x)+'_'+fl]??24)+.25+.02*i,a=t-t0;if(a>1.4)continue;push(x,-fl*RH-6,0,s,1);if(a<0)zed([0,2,1,7][i%4],i+90,104,0,{lean:.04*sin(t*6+i)});else fall('zap',a,104,o=>zed([0,2,1,7][i%4],i+90,104,0,o),i);pop()}
  // sparks of all candles become one star
  if(t>29&&t<33){const X=0,Y=-104,q=E(29.2,31,t);for(const n of ALL){const p=where(n);for(let k=0;k<3;k++){const u=sat((t-29.1-.05*(ALL.indexOf(n)%8)-k*.12)/1.5);if(u>0&&u<1){const a=u*5+k,r=60*(1-u);dot(mix(p.x+22,X,u)+cos(a)*r*.4,mix(p.y-30,Y,u)+sin(a)*r*.4,4*(1-u*.4),'#ffe08a');lite(mix(p.x+22,X,u),mix(p.y-30,Y,u),20,'#ffc04a',.6)}}}star(X,Y,34*E(30.2,31.2,t)*(1+.12*sin(t*5)),.1*sin(t*3),1);if(t>31&&t<31.6)shock(X,Y,t-31,260,'#ffe08a')}},
 walls(t){for(const s of [-1,1]){const h=E(27.4,30.6,t);iceWall(s<0?-790:880,150*max(.12,h),s,{nolight:h<1})}gateDoor(740,0)},
 front(t){if(t>38.6&&t<41){for(let i=0;i<3;i++){const q=(t-38.8-i*.22)/1.7;if(q>0&&q<1){push(0,treeAt()-240);alpha(1-q);ring(0,0,1800*q,'#fff0b0',30*(1-q)+4,1350*q);pop();lite(0,-400,1600*q,'#ffd86a',.35*(1-q))}}}},
 dark:t=>.72*(1-E(18,27,t)*.55)*(1-E(37,39.4,t)),
 lamps(t){const o=[];for(const n of ALL){const p=where(n);if(p&&(p.act==='candle'||p.act==='torch'))o.push([p.x+20,p.y-26-rowOf(n)*34,95,.6,''])}o.push([20,-60,200+130*E(6,13,t),1,'#ffa94a']);if(t>14.4)o.push([-250,-60,260,1]);for(const k in RELIT)if(t>RELIT[k]){const [a,b]=k.split('_').map(Number);o.push([(COL[a][0]+COL[a][1])/2,-(b+.5)*RH,190,E(RELIT[k],RELIT[k]+.5,t)])}o.push([1080,-560,260,.75,'#4fe0ff']);if(t>31&&t<37){const p=where('eg');o.push([p.x,p.y-60,220,1])}if(t>36.6)o.push([0,treeAt()-486,500*E(36.6,38,t),1]);return o},
 sfx:[[1,'heartbeat'],[3,'heartbeat'],[5,'heartbeat'],[13,'chime'],[14.5,'fireup'],[17,'crank'],[19.4,'switch'],[21,'zapgold'],[23,'zapgold'],[25,'zapgold'],[30.8,'chime'],[36.7,'switch'],[38.8,'choir'],[39.2,'kingroar']]})
// ---------- 15 ----------
const K15=t=>1120-30*E(6,10,t)+160*E(48,50,t)*(1-E(50,52,t))
const TOPX=0,TOPY=()=>treeAt()+14-500
LV.push({num:'MAX',tag:'LEVEL',title:'THE FROST KING',L:15,dur:66,pal:t=>t>56.4?'dawn':t>32&&t<44?'storm':'ember',wind:.4,storm:t=>.2+.65*E(31,33.4,t)*(1-E(42,45,t))-.2*E(56,57,t),flakes:180,
 cam:[[0,200,-470,.72],[3,620,-430,.86],[8,520,-460,.78],[12.6,760,-300,.95],[16.4,240,-560,.8],[20.6,360,-520,.8],[25,700,-480,.86],[30,620,-430,.8],[33.4,140,-420,.82],[38,0,-400,.95],[42,0,-560,.9],[46,400,-560,.74],[52,520,-520,.76],[54.6,820,-460,.92],[57,860,-330,.95],[61,900,-200,1.4],[66,0,-440,.72]],
 lights:t=>1-.45*E(16,18,t)+.45*E(38,42,t),power:(x,y)=>T>32&&T<40?.55+.2*sin(T*9+x*.02):1,gunsFrozen:t=>t>33.4&&t<40.6,
 crew:Object.fromEntries(ALL.map((n,i)=>{const h=HOME[n],roof=[-120+((i*37)%240),-3*RH-22];const a=[[-3,h[0],h[1],h[2],2]];if(i%2===0)a.push([12+(i*.3)%3,...roof,'rifle',2],[37.6+(i*.13)%1.6,...roof,'candle',2],[56,...roof,'cheer',3]);else a.push([37.4+(i*.17)%1.8,-140+((i*53)%280),-3*RH-22,'candle',2],[56,-140+((i*53)%280),-3*RH-22,'cheer',3]);return[n,a]})),
 guns:[...FORTGUNS(),{k:'mortar',n:'in',x:-560,y:'r-2',d:-1},{k:'heat',n:'jp',x:290,y:'r1',d:1},{k:'mortar',n:'co',x:634,y:-440,d:1},{k:'snow',n:'ca',x:-634,y:-440,d:-1}].filter((g,i,a)=>a.findLastIndex(q=>q.n===g.n)===i),
 horde:[{d:1,wall:800,from:-9,to:52,gap:.18,mix:[0,1,2,7,3,5,8,0],hold:1,spread:120,rate:[[0,4.4],[33,4.4],[34,.2],[41,.2],[42,5]],kill:.4,killTo:54},{d:-1,wall:-790,from:-9,to:52,gap:.2,mix:[0,2,1,7,3,8,4],h:150,rate:[[0,4.2],[33,4.2],[34,.2],[41,.2],[42,5]],kill:.4,killTo:54},{d:1,wall:640,from:4,to:50,gap:1.1,mix:[6],hold:1,rate:[[5,1],[33,1],[34,0],[42,1.4]],kill:6,reach:900}],
 sweeps:[[54.4,2600,-2400,'zap',2600]],
 boss:{name:'THE FROST KING',hp:[[2.8,1],[4,1],[14,.86],[24,.7],[30,.5],[42,.5],[49,.28],[53,.05],[54.2,0]]},aim:t=>[K15(t)-60,-330],bossShots:[[3.4,15,.2],[20,31.6,.16],[41.4,44,.2]],
 warn:[[3,'LEVEL MAX'],[12.4,'ICE SPIKES!'],[16.6,'HE’S GOT THE TREE!'],[27.4,'HIS ARMOUR CRACKED!',1],[33.4,'EVERY GUN IS FROZEN!'],[42.4,'ALL 25. TOGETHER!',1],[50.4,'HOLD THE LIGHT!'],[56.8,'CHRISTMAS IS SAVED!',1]],
 lines:[[5.4,'us','That’s OUR star, buddy!',2.2],[9.4,'de','Aim for the chest!',2],[17.6,'ph','Go get him, boy!',2],[21.4,'ar','Merry Christmas, your highness!',2.4],[25.2,'jp','More heat. MORE.',2],[35.4,'kr','Cannon frozen!',1.8],[37.4,'vn','We still have candles.',2.4],[40,'fr','Then lend it yours.',2],[46.4,'tr','Give it EVERYTHING!',2],[51,'vn','Don’t let go!',1.8],[62.4,'vn','Oh. He was just cold.',2.8]],
 shake:[[3,12],[6,10],[12.6,22],[13,16],[16.4,14],[18,10],[19.4,10],[27.4,18],[32.4,14],[45,10],[47,10],[49,14],[51,16],[53,18],[54.2,26],[55,20]],
 back(t){pines([-1300,-1000]);const sh=pulse(16.4,17,19.6,20.4);bigTree(0,treeAt()+14,500,{star:2,lit:1,tilt:sh*(.13+.05*sin(t*11))})},
 behind(t){const x=K15(t),gone=t>54.4;if(gone)return;push(x,30,0,KS13);frostKing({arm:.2+.8*pulse(11.6,12.4,12.5,12.7)+.8*pulse(31,32,38,40)+.55*E(43.4,44.4,t),hand:.3+.7*pulse(16,16.6,19.6,20.4)+.3*sin(t*1.4)*.3,mouth:.3+.6*pulse(3,3.4,5,5.6)+.6*pulse(31.6,32.2,37,38)+.7*E(49,51,t),crack:E(27.2,28.6,t)*.35+.65*E(49.6,53.6,t),hit:t>20&&t<31?.35:t>49?.9:t>4&&t<15?.2:0});pop()},
 mid(t){outworks();if(t>32&&t<43)for(let i=0;i<8;i++)if(i%2)shard(-620+i*176,-2*RH-16,40+20*rand(i),26,(rand(i)-.5)*.5,1)},
 walls(t){iceWall(-790,150,-1);const br=E(12.6,13,t)-E(38,41,t);if(br<1)iceWall(880,150*(1-br)+4,1,{nolight:br>0});gateDoor(740,0)},
 front(t){const x=K15(t);
  // ice spikes run along the ground
  if(t>12.4&&t<21)for(let i=0;i<16;i++){const a=E(12.4+i*.05,12.6+i*.05,t)*(1-E(18,20,t));if(a>0)shard(1050-i*34,14,(110+90*rand(i))*a,46,-.35+.2*rand(i),i%2)}
  // his claw shakes the tree: baubles rain
  if(t>16.6&&t<22)for(let i=0;i<16;i++){const q=t-16.8-i*.17;if(q<0||q>1.6)continue;const X=-140+280*rand(i*3)+60*q,y=min(-3*RH-24,treeAt()-100-330*rand(i)+560*q*q);dot(X,y,11,radial(X,y,12,'#fff',BULB[i%5],'#3a1040'),K,2.4)}
  // the stag charges and the plane circles
  if(t>17.8&&t<22.6){const q=(t-17.8)/1.5,u=E(20.3,22.6,t),X=(q<1?mix(300,x-190,q):x-190)-2500*u*u;push(X,-60-150*sin(min(1,q)*PI)-1150*u,q<1?-.2:t>20.35?.24*sat((t-20.35)*3):0,t>20.35?1:-1,1);if(t>20.35)for(let i=0;i<26;i++){const e=(t*1.3+i/26)%1;dot(120+420*e,-170+34*sin(e*9+i)+60*e,8*(1-e),i%2?'#ffe08a':'#fff')}hollowStag({gold:1,dist:X,rear:pulse(19,19.3,19.6,20)});pop();if(t>19.2&&t<20.4)snowhit(x-190,-260,(t-19.2)*.4,5)}
  if(t>19.6&&t<31.6){const a=(t-19.6)*.95,X=x-60+640*cos(a+PI),Yy=-640+120*sin(a*1.7);biplane(X,Yy,{n:'ar',d:-sin(a+PI)>0?1:-1,tilt:.12*sin(a)});for(let i=0;i<5;i++){const t0=20.4+i*2.1,p=(t-t0)/.6;if(p>0&&p<1){const b=(t0-19.6)*.95;const sx=x-60+640*cos(b+PI),sy=-640+120*sin(b*1.7);push(mix(sx,x-40,p),mix(sy,-430,p),p*9);dot(0,0,16,'#fff',K,3);for(let k=0;k<4;k++){c.rotate(PI/2);blob([0,0,7,-6,12,-10,4,-15],'#e8263a')}pop()}else if(p>=1)boom(x-40+30*(i%3-1),-420,t-t0-.6,96,i)}}
  // blizzard breath
  if(t>32&&t<38.6){for(let i=0;i<34;i++){const e=(t*1.5+i/34)%1,a=.1+.3*(rand(i)-.5);const X=x-190-1500*e,Yy=-500+260*e+Math.tan(a)*900*e*(i%2?1:-1)*.6;puff(X,Yy,70+190*e,i,.6*(1-e)*(1-E(37.4,38.6,t)));if(i%3===0)shard(X,Yy,34,14,-1.7)}}
  // 25 candles feed the star
  if(t>41&&t<54.4){for(const n of ALL){const p=S.tracks[n]?where(n):S.spot(n);if(!p)continue;const i=ALL.indexOf(n);for(let k=0;k<2;k++){const u=((t*.9+i*.13+k*.5)%1);const X=mix(p.x,0,u*u),Yy=mix(p.y-40,TOPY(),u)+20*sin(u*9+i);dot(X,Yy,4.4,'#ffe08a');lite(X,Yy,22,'#ffb84a',.5)}}lite(0,TOPY(),300+60*sin(t*7),'#ffd86a',.9)}
  if(t>44&&t<54.3){const tx=x-22*KS13,ty=-214*KS13+30,sx=x+150,sy=-700,push2=clamp(.52+.16*sin((t-44)*1.5)*(1-E(49,50,t))-.32*E(47,48.6,t)*(1-E(50,52,t))+.48*E(50.4,53.4,t),0,1),mxx=mix(0,tx,push2),myy=mix(TOPY(),ty,push2);beam(0,TOPY(),mxx,myy,54+8*sin(t*31),'#ffd24a');if(push2<.99)beam(sx-90*KS13+40,-640,mxx,myy,44+6*sin(t*37),'#5fe0ff');lite(mxx,myy,300+40*sin(t*40),'#ffffff',.9);for(let i=0;i<14;i++){const b=rand(F+i)*TAU,l=60+130*rand(F*3+i);line(mxx,myy,mxx+cos(b)*l,myy+sin(b)*l,i%2?'#ffe9a0':'#bff4ff',3)}}
  // he breaks, and what is left is very small
  if(t>54.2){const q=t-54.2;if(q<3){for(let i=0;i<58;i++){const b=-PI*rand(i)-.0,v=300+620*rand(i*3),X=x-20+cos(b)*v*q+(rand(i*7)-.5)*240,Yy=-330+(rand(i*5)-.5)*560+sin(b)*v*.6*q+520*q*q;if(Yy>30)continue;push(X,Yy,q*(4+6*rand(i))*(i%2?1:-1));alpha(1-E(2,3,q));shard(0,20,40+60*rand(i*9),30,0,i%2);pop()}if(q<.6)shock(x-20,-330,q,1400,'#fff0c0');lite(x-20,-330,1700*E(0,.4,q),'#fff2c8',1-E(.3,1.8,q));for(let i=0;i<8;i++)puff(x-200+i*60,-60-90*q-40*rand(i),160+130*q,i,.8*(1-E(.6,2.8,q)))}
   const L2=E(55,59.4,t),sw=sin((t-55)*2.6)*(1-L2);if(t<59.4&&t>54.4)hat(x-10+130*sw,mix(-860,-66,L2),mix(210,60,L2),1,.4*sw,2,.3*sw);if(t>58){const a=E(58,59,t);push(x-10,6,0,.62*(a),.62*a);snowmanSmall(t);pop()}
   if(t>60){const X=mix(860,1010,E(60,61.6,t));drawBall('vn',{x:X,y:8,k:t<61.6?'run':'act',act:'gift',mood:3,d:1});if(t>62)drawBall('us',{x:X-64,y:8,k:'act',act:'wave',mood:3,d:1})}}
  if(t>54.2&&t<55.4){push();alpha(1-E(54.2,55.4,t));c.setTransform(1,0,0,1,0,0);box(0,0,c.canvas.width,c.canvas.height,'#fffaf0');pop()}},
 hide:(n,t)=>n==='ar'&&t>19&&t<32||(n==='vn'&&t>60)||(n==='us'&&t>62),
 spots:{ar:t=>t>19.6&&t<31.6?[K15(t)-60+640*cos((t-19.6)*.95+PI),-640+120*sin((t-19.6)*1.6),70]:null,vn:t=>t>60?[mix(860,1010,E(60,61.6,t)),8]:where('vn')&&[where('vn').x,where('vn').y]},
 sfx:[[3,'kingroar'],[12.4,'staff'],[13,'crash'],[16.4,'creak'],[18,'neigh'],[19.4,'crash'],[20,'plane'],[27.4,'icecrack'],[31.8,'kingroar'],[32.6,'wind'],[34,'poweroff'],[41,'chime'],[44,'choir'],[44.2,'beam'],[47,'beam'],[50.4,'beam'],[49.4,'kingroar'],[52,'icecrack'],[53,'icecrack'],[54.2,'mega'],[54.4,'choir'],[57,'win'],[59.4,'pop']]})
function snowmanSmall(t){ // the king was a lost little snowman
 const s=1+.03*sin(t*3);push(0,0,.05*sin(t*2),1,s);blob([-40,-2,-46,-30,-30,-58,0,-64,30,-58,46,-30,40,-2,0,5],radial(0,-30,54,'#fff','#e3effb','#9dbbe0'),K,5);blob([-27,-56,-34,-80,-22,-102,0,-108,22,-102,34,-80,27,-56,0,-50],radial(0,-80,38,'#fff','#eaf4fd','#a9c6e8'),K,5);dot(-12,-84,4.6,K);dot(9,-84,4.6,K);dot(-13.4,-86,1.6,'#fff');dot(7.6,-86,1.6,'#fff');poly([-3,-77,-30,-72,-3,-70],'#ff8a26',K,2.6);dot(-20,-72,5,'#ff9aa066');dot(17,-72,5,'#ff9aa066');c.beginPath();c.arc(-1,-68,8,.3,PI-.5);paint(null,K,3);dot(0,-30,4.4,'#3a3550');dot(0,-16,4.4,'#3a3550');twig(30,-44,30,-.5+.4*sin(t*7),2,5);twig(-30,-44,28,PI+.4,3,5);hat(0,-103,56,1,.4*sin(t*2),0,.05);pop()}
// ---------- Thank-you card: a parachuted present opens into the SUBSCRIBE button (last 12 s, no new sound) ----------
const CTA=8,CTA2=11.1,OPENS=13.5,THANKS=16;
function runs(parts,x,y,s,a,rise=0){ // one centred line in several colours; '@' is a small present
 if(a<=0)return;push(x,y+rise*(1-a));alpha(a);c.font=s+'px '+F1;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';
 const w=parts.map(([t])=>t==='@'?s*1.25:c.measureText(t).width);let k=-w.reduce((p,q)=>p+q,0)/2;
 for(const [i,[t,col]] of parts.entries()){if(t==='@')gift(k+s*.72,s*.36,s*.8,0,.07*sin(T*3),.8);else{c.font=s+'px '+F1;c.lineWidth=s*.2;c.strokeStyle='#0d1238';c.strokeText(t,k,3);c.fillStyle=col;c.fillText(t,k,0)}k+=w[i]}
 pop()}
function bow(x,y,s,rot=0){push(x,y,rot);for(const d of [-1,1]){poly([0,0,d*s*.62,s*.62,d*s*.3,s*.78],'#f2b52a',K,3);blob([0,0,d*s*.5,-s*.62,d*s*.95,-s*.3,d*s*.6,s*.16],vert(-s*.6,s*.8,'#fff0a8','#f7b92e'),K,3.4)}dot(0,-s*.04,s*.2,'#ffd94f',K,3.2);pop()}
function heart(x,y,s,rot,col){push(x,y,rot,s);c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-16,-3,-10,-14,0,-6);c.bezierCurveTo(10,-14,16,-3,0,9);paint(col,K,2);dot(-4.6,-5,1.9,'#ffffffaa');pop()}
function subscribeButton(x,y,k,t){
 push(x,y,0,k*(1+.018*sin(t*4)));const w=500,h=112;lite(0,0,360,'#ffb347',.4,150);box(-w/2,-h/2+9,w,h,'#5a0c26',K,6,h/2);box(-w/2,-h/2,w,h,vert(-h/2,h,'#ff4a55','#d5172c'),K,6,h/2);
 c.save();c.beginPath();c.roundRect(-w/2+4,-h/2+4,w-8,h-8,h/2-4);c.clip();box(-w/2+30,-h/2+11,w-60,15,'#ffffff40',null,0,8);for(const at of [14.9,17.6]){const q=(t-at)/.8;if(q>0&&q<1){const X=mix(-w/2-90,w/2+90,q);poly([X-10,-60,X+44,-60,X+6,60,X-48,60],'#ffffff4d')}}c.restore();
 c.font='68px '+F1;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#7a0f22';c.strokeText('SUBSCRIBE',0,5);c.fillStyle='#fff';c.fillText('SUBSCRIBE',0,2);bow(-w/2+30,-h/2+8,46,-.32+.04*sin(t*3));pop()}
function thankYou(t){
 if(t<CTA)return;const inA=E(CTA,CTA+.5,t),g=E(CTA2-.15,CTA2+.55,t),w=mix(1130,1400,g),y=mix(300,268,g),h=mix(282,508,g),x=960-w/2,slot=526;
 // the card: night glass, so the tree keeps glowing behind it
 push(960,y+h/2,0,.94+.06*inA);push(-960,-y-h/2);alpha(inA);box(x,y+7,w,h,'#0a061f66',null,0,30);box(x,y,w,h,vert(y,h,'#141d5ca3','#24134ac2'),K,6,30);box(x+9,y+9,w-18,h-18,null,'#ffd98a',2.6,23);
 for(let i=0,n=round(w/58);i<n;i++){const a=x+18+(w-36)*i/n;if(rand(i*7+3)>.2)snowcap(a,a+(w-36)/n*(.75+.4*rand(i)),y+2,12+6*rand(i+9),i)}
 for(let i=0,n=17;i<n;i++){const X=x+40+(w-80)*i/(n-1),on=.55+.45*sin(t*3+i*1.7);dot(X,y+h+1,7.5,BULB[i%5],K,2.6);lite(X,y+h+1,30,BULB[i%5],.55*on)}
 pop();pop();
 // first beat
 const b1=1-E(CTA2-.35,CTA2,t);runs([['If you enjoyed our','#fff']],960,392,94,E(CTA+.2,CTA+.6,t)*b1,22);runs([['Christmas adventure…','#ffe08a']],960,496,94,E(CTA+.55,CTA+.95,t)*b1,22);
 // second beat
 runs([['Would you give our small channel','#fff']],960,328,76,E(CTA2+.3,CTA2+.65,t),20);runs([['a little ','#fff'],['Christmas gift? ','#ffe08a'],['@','']],960,408,76,E(CTA2+.65,CTA2+1,t),20);
 runs([['Subscribe to ','#fff'],['Countries by Kai.','#ffe08a']],960,644,68,E(OPENS+.35,OPENS+.7,t),20);
 {const q=E(THANKS,THANKS+.35,t);runs([['It means the world to us!','#ffd3d8']],960,722,68,q,20)}
 // the present: dropped by the sleigh, waits beside the card, glides in under the words, shakes, opens
 const land=CTA2+.85,by=742;
 if(t>CTA-.6&&t<OPENS+.6){const f=sat((t-CTA+.6)/(CTA2-CTA+.6)),e=E(CTA2-.05,land,t),px=mix(mix(1716,1650,f)+22*sin(t*2.1),960,e),py=mix(mix(360,640,f),by,e)-46*sin(e*PI),sway=.13*sin(t*2.1)*(1-e),bump=t>land?.16*exp(-(t-land)*6)*cos((t-land)*20):0,sh=E(OPENS-.75,OPENS-.1,t)*(t<OPENS?1:0),o=sat((t-OPENS)/.5),s=mix(84,168,e),fade=1-.4*E(OPENS+.1,OPENS+.45,t);
  push(px,py,sway+.07*sh*sin(t*46),(1+bump+.05*sh)*fade,(1-bump-.05*sh)*fade);alpha(sat((t-CTA+.6)*4)*(1-E(OPENS+.15,OPENS+.5,t)));
  const ch=1-E(CTA2,CTA2+.3,t);if(ch>0){push(0,-s*.86);alpha(ch);const a=s*1.05;line(-a*.7,-a*.86,0,0,K,2.6);line(a*.7,-a*.86,0,0,K,2.6);blob([-a*.76,-a*.84,-a*.6,-a*1.45,0,-a*1.7,a*.6,-a*1.45,a*.76,-a*.84,0,-a*1.02],'#2fa866',K,4);blob([-a*.26,-a*.96,-a*.2,-a*1.5,0,-a*1.7,a*.2,-a*1.5,a*.26,-a*.96,0,-a*1.02],'#fff3d8',K,2.4);pop()}
  if(e>0)lite(0,-s*.5,s*(1.3+1.8*o),'#ffd76a',max(.28*e,.7*sh,o?1-o:0));
  box(-s/2,-s*.78,s,s*.78,vert(-s*.78,s*.78,'#ff4a55','#c9182c'),K,5.5,8);box(-s*.1,-s*.78+3,s*.2,s*.78-6,'#ffd24a');box(-s*.42,-s*.52,s*.08,s*.38,'#ffffff3d',null,0,4);
  push(330*o,-s*.78-170*o+260*o*o,1.7*o);box(-s*.57,-s*.2,s*1.14,s*.24,vert(-s*.2,s*.24,'#ff5a62','#d5202f'),K,5.5,7);box(-s*.1,-s*.2+3,s*.2,s*.24-6,'#ffd24a');bow(0,-s*.22,s*.42);pop();pop()}
 if(t>OPENS){const q=t-OPENS,a=1-sat(q/.9),k=sat((q-.08)/.5),z=k>=1?1:1+2.4*(k-1)**3+1.4*(k-1)**2,cy=mix(660,slot,1-(1-k)**3);if(a>0){lite(960,cy,560*(.4+q),'#ffe08a',.85*a);for(let i=0;i<30;i++){const u=i*TAU/30+rand(i),d=(170+360*rand(i+4))*(1-exp(-4.2*q));push(960+cos(u)*d*1.3,640+sin(u)*d*.4+110*q*q,q*6+i);alpha(a);if(i%3)poly([0,-10,3,-3,10,0,3,3,0,10,-3,3,-10,0,-3,-3],'#ffe58a');else box(-7,-4,14,8,BULB[i%5]);pop()}}
  if(k>0){push();alpha(sat(k*4));subscribeButton(960,cy,max(.05,z),t);pop()}}
 for(let i=0;i<10;i++){const q=(t-THANKS-.1-i*.26)/2.6;if(q>0&&q<1){const d=i%2?1:-1;heart(960+d*(590+44*rand(i)+16*sin(q*7+i)),742-400*q,1.5+.9*rand(i+5),.2*sin(q*8+i),['#ff5a68','#ffd24a','#ff8fa0'][i%3])}}
}
// ---------- The morning ----------
LV.push({num:'25',tag:'ALL',title:'CHRISTMAS MORNING',L:15,dur:20,pal:'dawn',nohud:1,nocard:1,wrap:0,wind:.12,flakes:120,
 zoom:1,cam:[[0,0,-470,.78],[5,0,-505,.7],[20,0,-506,.68]],guns:[],
 crew:Object.fromEntries(ALL.map((n,i)=>{const p=i<13?[-906+i*151,-4]:[-830+(i-13)*151,104];return[n,[[-3,p[0],p[1],'wave',3],[3+(i*.37)%2,p[0],p[1],'cheer',3]]]})),
 bells:()=>1.6,
 back(t){pines([-1400,-1100,1100,1400]);bigTree(0,treeAt()+14,500,{star:2})},
 mid(t){outworks();gateDoor(740,1)},walls(){},look:(n,t)=>({r:50,mood:3}),
 front(t){for(const [i,x] of [-1090,1180,1290].entries())gifts(x,20,6,40,i*3);push(1060,40,0,1.02);snowmanSmall(t);pop();
  {const X=mix(-1700,1900,sat((t-1.4)/8)),y=-640-120*sin(sat((t-1.4)/8)*PI);if(t>1.4&&t<9.6){push(X,y,-.12+.24*sat((t-1.4)/8));for(let i=0;i<30;i++){const e=(t*1.2+i/30)%1;dot(-130-620*e,30*sin(e*9+i)+40*e,6*(1-e),i%2?'#ffe08a':'#fff')}push(330,30,0,-1,1);stag(5,176,t*330,{gold:1});pop();for(const [q,w] of [[K,6],['#ffcf5a',3]])wire(80,-46,270,-70,14,q,w);sleigh(0,0,{n:13,s:1.3});pop();for(let i=0;i<9;i++){const q=t-2.3-i*.72;if(q<0||q>3.4)continue;const sx=mix(-1700,1900,(2.3+i*.72-1.4)/8),gy=-620+130*q+34*q*q;push(sx+30*sin(q*3),gy,.2*sin(q*4));blob([-34,-34,-26,-62,0,-72,26,-62,34,-34,0,-42],['#e8323c','#2fa866','#ffd23a'][i%3],K,3);line(-32,-36,-10,-10,K,2);line(32,-36,10,-10,K,2);gift(0,16,30,i);pop()}}}},
 over(t){const a=sat((t-.7)/.35),k=1+.9*(1-a)**2;if(t>.7){push(960,140,-.02+.012*sin(t*1.4),k);alpha(a);const s='MERRY CHRISTMAS!';c.font='150px '+F1;let w=c.measureText(s).width,x=-w/2;for(const [i,ch] of [...s].entries()){const cw=c.measureText(ch).width,y=9*sin(t*2.6+i*.6);c.textAlign='left';c.textBaseline='middle';c.lineWidth=34;c.strokeStyle='#5a0c26';c.strokeText(ch,x,y+7);c.lineWidth=20;c.strokeStyle='#fff';c.strokeText(ch,x,y);c.fillStyle=i%2?'#23a05c':'#e8263a';c.fillText(ch,x,y);x+=cw}pop()}
  const b=E(2.4,2.9,t)*(1-E(CTA-.5,CTA-.1,t));if(b>0){push(960,1036);alpha(b);label('25 COUNTRIES. ONE NIGHT. EVERY GIFT DELIVERED.',0,0,46,'#fff',K,11,'center',F1);pop()}
  for(let i=0;i<26;i++){const y=((t*120*(.6+.6*rand(i))+rand(i*3)*1100)%1150)-30;push(rand(i*7)*1920+30*sin(t+i),y,t*3+i);alpha(.9);box(-7,-4,14,8,BULB[i%5]);pop()}
  thankYou(t)},
 sfx:[[.7,'bigbell'],[2,'choir'],[3,'bells'],[6,'bells'],[9,'bells'],[16,'win']]})

// ===================== The player: turns the story into pictures =====================
let S=null,START=[0],DUR=0,KB=[],script=null,OUT=null
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
const roomPos=(k,x)=>{const r=PLAN.find(q=>q[2]===k);return[COL[r[0]][0]+x,-r[1]*RH-7]}
const hasRoom=(k,l)=>{const r=PLAN.find(q=>q[2]===k);return r&&r[3]<=l}
const BACKUP=[['workshop',52,'hammer'],['workshop',180,'gift'],['hearth',120,'log'],['workshop',250,'giftf'],['armory',80,'crank'],['hearth',50,'log'],['pack',60,'giftf'],['load',60,'gift']]
const ladderX=-126
function route(a,b){ // walking on floors, one ladder in the middle, hops for anything off the grid
 const seg=[],fl=y=>abs(y+7)<8||abs((y+7)/RH-round((y+7)/RH))<.04||y===0,V=230
 if(abs(a[1]-b[1])<9||!fl(a[1])||!fl(b[1])){const l=hypot(b[0]-a[0],b[1]-a[1]),h=abs(a[1]-b[1])>=9,g=y=>-(ceil((-y-24)/RH)-1)*RH-7;if(h&&fl(a[1])&&!fl(b[1])&&abs(b[0])<570&&g(b[1])!==a[1]&&(-b[1]-20)%RH<14){const m=[b[0],g(b[1])];return[...route(a,m),[m,b,.42,'hop']].filter(s=>s[2]>.01)}if(h&&fl(b[1])&&!fl(a[1])&&abs(a[0])<570&&g(a[1])!==b[1]&&(-a[1]-20)%RH<14){const m=[a[0],g(a[1])];return[[a,m,.42,'hop'],...route(m,b)].filter(s=>s[2]>.01)}seg.push([a,b,l/(h?360:V),h?'hop':'run'])}
 else{const p=[ladderX,a[1]],q=[ladderX,b[1]];seg.push([a,p,abs(a[0]-ladderX)/V,'run'],[p,q,abs(a[1]-b[1])/170,'climb'],[q,b,abs(b[0]-ladderX)/V,'run'])}
 return seg.filter(s=>s[2]>.01)
}
function track(n,lv){ // -> [[t0,t1,from,to,kind,act,mood]]
 const o=[],sc=lv.crew?.[n],sd=ALL.indexOf(n);let t=-3,pos
 const go=(to,act,mood)=>{for(const [a,b,d,k] of route(pos,to)){o.push([t,t+d,a,b,k,act,mood]);t+=d}pos=to}
 const at=q=>typeof q[1]==='string'?roomPos(q[1],q[2]):[q[1],q[2]]
 if(sc){pos=at(sc[0]);t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){if(q[0]>t){o.push([t,q[0],pos,pos,'act',sc[i-1][3],sc[i-1][4]]);t=q[0]}go(at(q),q[5]??(['gift','log','bucket','star','lantern','candle','tray','giftf'].includes(q[3])?q[3]:0),q[4])}}o.push([t,1e4,pos,pos,'act',sc.at(-1)[3],sc.at(-1)[4]]);return o}
 const h=HOME[n],l=lv.L;let A=[h[0],h[1],h[2]],B=[h[3],h[4],h[5]];if(!hasRoom(A[0],l)||PLAN.find(q=>q[2]===A[0])[3]===l){const b=BACKUP.filter(q=>hasRoom(q[0],l)&&PLAN.find(r=>r[2]===q[0])[3]<l||q[0]==='workshop');A=b[sd%b.length].slice();A[1]+=sd%3*13-13}if(!hasRoom(B[0],l)||PLAN.find(q=>q[2]===B[0])[3]===l)B=['workshop',40+sd*37%220,'gift']
 pos=roomPos(A[0],A[1]);for(let i=0;t<lv.dur+3;i++){const w=2.4+3*rand(sd*9+i*5+l);o.push([t,t+w,pos,pos,'act',i%2?B[2]:A[2],0]);t+=w;const to=i%2?A:B;go(roomPos(to[0],to[1]+10*(rand(i+sd)-.5)),['gift','log','bucket','tray','lantern'].includes(to[2])||i%2===0&&['gift','giftf','log'].includes(B[2])?(['gift','giftf'].includes(to[2])||i%2===0?'gift':to[2]):0,0)}
 return o
}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;let s=q[0];for(const r of q){if(r[0]>t)break;s=r}const u=sat((t-s[0])/max(.001,s[1]-s[0])),k=s[4],e=k==='act'?0:u;return{x:mix(s[2][0],s[3][0],e),y:mix(s[2][1],s[3][1],e),k,act:s[5],mood:s[6],d:s[3][0]<s[2][0]?-1:s[3][0]>s[2][0]?1:0,air:k==='hop'?sin(u*PI)*(60+hypot(s[3][0]-s[2][0],s[3][1]-s[2][1])*.16):0,t0:s[0]}}
const R0=21
function drawBall(n,p,o={}){
 const sd=ALL.indexOf(n),m=o.mood??p.mood??0,run=p.k==='run'?1:p.k==='climb'?.4:0,d=o.d??(p.d||(p.act==='hammer'||p.act==='crank'?-1:sd%2?1:-1)),r=o.r??R0
 let air=p.air||0;if(o.dy&&p.k==='act')p={...p,y:p.y-o.dy};const act=p.act;if(act==='cheer')air+=30*abs(sin(T*6+sd));if(act==='wave')air+=8*abs(sin(T*8+sd))
 ball(n,p.x,p.y,r,d,{run,mood:act==='cheer'?3:m,air,tilt:act==='pull'?-.32*d+.08*sin(T*9+sd):act==='push'?.3*d:act==='lie'?1.3:0})
 if(act&&!['cheer','wave','pull','push','lie'].includes(act)){const k=r/19;push(p.x,p.y-r-air-(run?abs(sin(T*15+sd*1.7))*7*k:0),0,k*d,k);tool(act,act==='rifle'?0:undefined,sd);pop()}
}
// ---------- The horde ----------
const WALK={0:70,1:78,2:66,3:44,4:58,5:84,6:150,7:62,8:210,9:74}
const STYLE={snow:'shot',rifle:'shot',candy:'boom',mortar:'boom',heat:'melt',bell:'sonic',rang:'shot',star:'zap',hose:'ice'},FLY={snow:.17,rifle:.13,candy:.42,mortar:1.05,heat:.2,bell:.3,rang:.45,star:.08,hose:.3}
const gunAt=(g,t=T)=>{const y=typeof g.y==='string'?roofY(+g.y.slice(1)):g.y;return[g.x,y]}
function simulate(lv){
 const Z=[],shots=[]
 ;(lv.horde||[]).forEach((h,hi)=>{
  const mine=[],d=h.d,R=h.wall;let i=0
  for(let t=h.from;t<h.to;t+=h.gap*(.35+1.3*rand(i*7+hi*31+lv.i*13)),i++){
   if(rand(i*3+hi+lv.i)<.3)t-=h.gap*.6
   const k=h.mix[floor(rand(i*11+lv.i*7+hi*3)*h.mix.length)],v=WALK[k]*(.85+.35*rand(i*5+lv.i))*(h.v??1),air=k===6
   mine.push({k,d,v,t0:t,x0:R+d*(h.far??900)+d*70*rand(i+5),R:R+d*(8+(h.spread??46)*rand(i*17+hi)),i:i*2+hi+lv.i*40,h:ZH[k]*(.93+.16*rand(i*13+hi)),lane:floor(rand(i*19+hi)*5),tk:1e9,how:'shot',top:h.h??0,air:air?170+170*rand(i*23):0,hold:h.hold})
  }
  const G=(lv.guns||[]).filter(g=>g.k!=='lamp'&&(g.d===d||g.both));let k=0
  if(G.length&&h.rate)for(let t=h.kill??3;t<(h.killTo??lv.dur-.6);k++){
   const rt=keyed(h.rate,t,1)*(lv.i>7?.72:1);if(rt<.02){t+=.25;continue}t+=(.55+.9*rand(k*23+lv.i*5+hi))/rt
   const g0=G.filter(g=>(g.from??-9)<t-.6&&(g.to??1e9)>t);if(!g0.length)continue
   const al=mine.filter(z=>z.tk>t&&z.t0<t-1).map(z=>[abs(hordeAt(z,t)[0]-R),z]).filter(q=>q[0]<(h.reach??430)).sort((a,b)=>a[0]-b[0]);if(!al.length)continue
   const z=al[rand(k*29+hi)<.6?0:floor(rand(k*31+hi)*min(9,al.length))][1],g=g0[k%g0.length];z.tk=t;z.how=STYLE[g.k];const a=hordeAt(z,t);shots.push({g,t,x:a[0],y:a[1]-z.h*.5,z:1})
   if(z.how==='boom')for(const [,q] of al.slice(0,9))if(q!==z&&abs(hordeAt(q,t)[0]-a[0])<92&&q.tk>t){q.tk=t+.03;q.how='boom'}
   if(z.how==='sonic')for(const [,q] of al.slice(0,7))if(q!==z&&q.tk>t){q.tk=t+.05*(1+rand(q.i));q.how='sonic'}
  }
  Z.push(...mine)
 })
 for(const [t,x0,x1,how,sp] of lv.sweeps||[])for(const z of Z){const q=hordeAt(z,t),dt=abs(q[0]-x0)/(sp||1e9);if(z.tk>t+dt&&z.t0<t&&q[0]>=min(x0,x1)&&q[0]<=max(x0,x1)){z.tk=t+dt;z.how=how}}
 for(const [a,b,ev,ks] of lv.bossShots||[]){const G=(lv.guns||[]).filter(g=>!ks||ks.includes(g.k));if(G.length)for(let t=a,j=0;t<b;t+=ev*(.7+.6*rand(j*3+lv.i)),j++){const g=G[j%G.length];if((g.from??-9)>t-.5||g.k==='lamp')continue;const p=lv.aim(t);shots.push({g,t,x:p[0]+90*(rand(j*7)-.5),y:p[1]+90*(rand(j*5)-.5),boss:1})}}
 for(const s of shots)s.t0=s.t-FLY[s.g.k]
 shots.sort((a,b)=>a.t-b.t);Z.sort((a,b)=>a.lane-b.lane)
 return{Z,shots,kills:Z.filter(z=>z.tk<lv.dur).map(z=>z.tk).sort((a,b)=>a-b)}
}
function hordeAt(z,t){
 const reach=abs(z.x0-z.R)/z.v,w=t-z.t0,x=z.x0-z.d*z.v*min(w,reach),g=z.lane*4+3
 if(z.air)return[w<reach?x:z.R+z.d*60*sin(w*1.7+z.i),-z.air+34*sin(w*2.3+z.i)-(w<reach?90*(1-w/reach):0),0,z.v*w]
 if(w<reach||!z.top||z.hold)return[x,g,w<reach?0:3,z.v*min(w,reach)]
 const c0=w-reach-.25-.5*rand(z.i),q=clamp(c0/2.8,0,1),pull=(min(5,floor(q*6))+(q>=1?1:E(0,.6,(q*6)%1)))/6
 return[z.R-z.d*14*q,g-(z.top*.96+(z.lane%3)*13)*pull,q>0?(q<1?1:2):0,z.v*reach+q*150+(q>=1?22*sin(t*6+z.i):0)]
}
function drawHorde(up){
 for(const z of S.Z){
  const a=T-z.tk;if(T<z.t0||a>1.5)continue
  const t=min(T,z.tk),[x,y,st,dist]=hordeAt(z,t);if((st===1||st===2)!==up)continue
  const sx=960+(x-cam.x)*cam.z;if(sx<-150||sx>2070)continue
  const o={still:0,lean:st===1?-.26:st===3?.07+.07*sin(T*8+z.i):st===2?.06*sin(T*6+z.i):0,shake:st===3?.7:0,still:0},D=e=>zed(z.k,z.i,z.h,dist,e)
  push(x,y,0,z.d,1)
  if(a<0){if(!z.air&&st!==1)dot(4,2,z.h*.33,'#0f0a2e48',null,0,z.h*.06);D(o)}
  else{if(z.how==='shot'&&(st===1||st===2)){const g0=z.lane*4+3,fy=-60*a+520*a*a,land=y+fy>=g0,yy=land?g0-y:fy;push(70*min(a,.6),yy,land?1.5:2.6*a);alpha(1-E(1,1.42,a));D({still:1});pop()}
   else fall(z.how,a,z.h,D,abs(z.i)%50)}
  pop()
  if(a>=0&&a<.7&&z.how==='shot'){for(let i=0;i<8;i++){const b=i*.8+z.i,q=1-exp(-6*a);dot(x+cos(b)*40*q,y-z.h*.55+sin(b)*34*q+80*a*a,4*(1-a/.7),'#ffffff')}}
 }
}
function stream(x,y,u,v,q,kind){ // heat or ice water from a nozzle
 const l=hypot(u-x,v-y),a=atan2(v-y,u-x),n=ceil(l/20)
 if(kind==='heat'){for(let i=0;i<n;i++){const k=((i/n+T*3.4)%1),r=8+30*k,X=x+cos(a)*l*k-sin(a)*7*sin(T*30+i*2)*k,Y=y+sin(a)*l*k+cos(a)*7*sin(T*30+i*2)*k-14*k*k;lite(X,Y,r*2.1,k<.45?'#ffb03a':'#ff6a1e',.55*(1-k*.6));dot(X,Y,r*.55,k<.3?'#fff0b8':k<.6?'#ffb43a':'#ff7a24')}}
 else for(let i=0;i<n*1.6;i++){const k=((i/(n*1.6)+T*2.6)%1),X=mix(x,u,k),Y=mix(y,v,k)-sin(k*PI)*l*.16;dot(X,Y,5+5*k,'#c9f2ff','#4a9fd0',1.4)}
}
function drawShots(){
 for(const s of S.shots){
  const q=T-s.t;if(q<-1.2||q>1.3)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||gunAt(s.g),u=1+q/f
  if(u>0&&u<1){
   if(k==='snow'||k==='rifle'){const n=k==='snow'?3:1;for(let i=0;i<n;i++){const e=u-i*.2;if(e<0)continue;const X=mix(mx,s.x,e),Y=mix(my,s.y,e);dot(X-(s.x-mx)*.05,Y-(s.y-my)*.05,4,'#ffffff77');dot(X,Y,6.4,'#fff','#7fb0dc',1.8)}}
   else if(k==='candy'||k==='mortar'){const H=k==='mortar'?380:46,X=mix(mx,s.x,u),Y=mix(my,s.y,u)-H*4*u*(1-u);for(let i=1;i<5;i++){const e=max(0,u-i*.05);puff(mix(mx,s.x,e),mix(my,s.y,e)-H*4*e*(1-e),10+i*4,i,.4)}if(k==='candy'){push(X,Y,T*22);dot(0,0,12,'#fff',K,2.4);for(let i=0;i<4;i++){c.rotate(PI/2);blob([0,0,5,-4,9,-7,3,-11],'#e8263a')}pop()}else{dot(X,Y,13,radial(X,Y,14,'#fff',BULB[floor(s.t*7)%5],'#3a1040'),K,2.6);box(X-4,Y-18,8,6,'#ffcf5a',K,1.6)}}
   else if(k==='rang'){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)-60*sin(u*PI);push(X,Y,T*26);candy(0,16,34,6);pop()}
   else if(k==='bell'){for(let i=0;i<4;i++){const e=u-i*.13;if(e<0)continue;const a=atan2(s.y-my,s.x-mx);push(mix(mx,s.x,e),mix(my,s.y,e),a);c.beginPath();c.arc(-20,0,20+34*e,-.9,.9);alpha(1-e*.6);paint(null,'#ffe58a',6);pop()}}
  }
  if((k==='heat'||k==='hose')&&q>-f&&q<.5)stream(mx,my,s.x,s.y,q,k)
  if(k==='star'&&q>-.1&&q<.35){push();alpha(1-sat(q/.35));beam(mx,my,s.x,s.y,20,'#ffd24a');pop()}
  if((k==='candy'||k==='mortar')&&q>=0)boom(s.x,s.y+14,q,s.boss?52:62,floor(s.t*13))
  else if(q>=0&&q<.5&&s.boss)snowhit(s.x,s.y,q,floor(s.t*9))
 }
}
function beam(x,y,u,v,w,col){const l=hypot(u-x,v-y);push(x,y,atan2(v-y,u-x));adding(()=>{c.drawImage(beamTex(col),0,-w*2.2,l,w*4.4);c.drawImage(beamTex(col),0,-w,l,w*2)});pop();lite(u,v,w*5,col,.9);lite(x,y,w*4,col,.8)}
function snowhit(x,y,q,sd){for(let i=0;i<9;i++){const a=i*.7+sd,e=1-exp(-6*q);dot(x+cos(a)*46*e,y+sin(a)*40*e+90*q*q,6*(1-q/.5),'#fff','#9cc4e8',1.2)}}
function boom(x,y,t,r,sd=0,sweet=1){ // flash, fire, then sweets and confetti
 if(t<0||t>1.6)return;const u=1-exp(-9*t),s=r*2.5
 if(t<.46){const k=(1-t/.46)**2;lite(x,y,r*4,'#ff9a3a',.6*k);lite(x,y,r*1.9,'#fff0c0',.9*k)}
 if(t>.05)for(let j=0;j<6;j++){const a=j*2.4+sd,d=r*(.12+.75*rand(sd+j))*(.35+.85*u+.35*t);puff(x+cos(a)*d,y+sin(a)*d*.75-r*(.45*t+.4*t*t),r*(.7+.7*rand(sd+j*3))*(.55+.75*u+.5*t),a+t*.6,.55*E(.04,.24,t)*(1-E(.35+.3*rand(j),1.5,t)))}
 spr('ex2',x,y-r*.3*t,s*(.45+.6*u),0,sd-t*.4,E(.07,.2,t)*(1-E(.3,.7,t)));spr('ex1',x,y,s*(.28+.78*u),0,sd+t*.9,1-E(.15,.36,t));if(t<.14)spr('ex0',x,y,s*(.75+2.2*t),0,sd,1-t/.14)
 if(t<.34)shock(x,y,t,r*2.2,'#ffe0a0')
 if(sweet&&t<1.3)for(let i=0;i<12;i++){const a=-PI*(.05+.9*rand(sd+i)),v=r*(4+5*rand(sd+i*3+1)),X=x+cos(a)*v*(1-exp(-2*t))/2,Yy=y+sin(a)*v*(1-exp(-2*t))/2+260*t*t;push(X,Yy,t*11*(i%2?1:-1)+i);alpha(1-E(.8,1.3,t));if(i%3)box(-4,-2.5,8,5,BULB[(i+sd)%5]);else dot(0,0,4.4,'#fff','#e8263a',2.6);pop()}
}
// ---------- Signs and lettering ----------
const F1='Lilita'
function plaque(x,y,w,h,col=['#d8283a','#94122c']){box(x,y+5,w,h,'#0a061f88',null,0,18);box(x,y,w,h,vert(y,h,...col),K,5,18);box(x+6,y+6,w-12,h-12,null,'#ffe3a0',2.4,13);const n=max(3,round(w/46));for(let i=0;i<n;i++){const a=x+8+(w-16)*i/n;if(rand(i*7+w)>.25)snowcap(a,a+(w-16)/n*(.7+.5*rand(i)),y+2,9+5*rand(i+w),i)}}
function hud(lv,o){
 if(o<=0)return;push(0,-140*(1-o));plaque(26,26,470,104);box(38,38,96,80,vert(38,80,'#fff6dc','#ffcf5a'),K,3.4,12);label(lv.tag||'LEVEL',86,55,19,'#7a1326',null,0,'center',F1);label(lv.num,86,88,lv.num.length>2?36:50,'#d8283a',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,150,63,lv.title.length>17?29:35,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',151,101,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-140*(1-o));plaque(1514,26,380,104,['#1f6a4a','#0f3f38']);label('ZOMBIES DOWN',1534,57,23,'#c9ffd8',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1874,57,31,'#fff',K,6,'right',F1)
 label('LIGHTS',1534,101,23,'#ffe08a',K,4,'left',F1);const p=lv.lights?lv.lights(T):1;for(let i=0;i<10;i++){const on=p*10>i+.4;dot(1640+i*24.6,101,8.6,on?BULB[i%5]:'#24405a',K,2.4,10.5);if(on)lite(1640+i*24.6,101,22,BULB[i%5],.45)}pop()
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#2a3f8a','#141c50']);label(b.name,1004,48,27,'#bff2ff',K,6,'center',F1);box(640,66,728,17,'#0a0c2a',K,3,8);if(h>.005)box(642,68,724*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function flake(x,y,r,a=.2,rot=0){push(x,y,rot);alpha(a);for(let i=0;i<6;i++){c.rotate(PI/3);line(0,0,0,-r,'#fff',r*.09);line(0,-r*.62,r*.24,-r*.86,'#fff',r*.08);line(0,-r*.62,-r*.24,-r*.86,'#fff',r*.08);line(0,-r*.32,r*.17,-r*.5,'#fff',r*.07);line(0,-r*.32,-r*.17,-r*.5,'#fff',r*.07)}pop()}
function paperDoors(k){ // the screen is a present: k=1 wrapped, 0 open
 if(k<=.001)return;for(const d of [-1,1]){push(960,540,0,d,1);const x=mix(1010,0,k);poly([x,-560,1000,-560,1000,560,x,560],grad(0,-540,900,1080,'#e8323c','#a5122e'),null);c.save();c.beginPath();c.rect(x,-560,1000,1120);c.clip();for(let i=0;i<5;i++)for(let j=0;j<6;j++)flake(x+90+i*200+(j%2)*100,-470+j*190,46,.2,i+j);c.restore();box(x-2,-560,44,1120,hor(x,44,'#ffe58a','#ffb52e'),K,4);box(x+600,-560,34,1120,'#ffd24a',K,3);pop()}
 if(k>.9){push(960,540,0,.6+.4*sat((k-.9)*10));for(const d of [-1,1])blob([0,0,d*90,-96,d*190,-70,d*170,40,d*70,46],grad(0,-90,0,140,'#ffe58a','#ffa51e'),K,6);for(const d of [-1,1])poly([d*10,10,d*70,150,d*28,140,d*4,170],'#ffb52e',K,5);dot(0,0,40,radial(0,0,42,'#fff6c4','#ffc83a','#d98a1a'),K,6);pop()}
}
function levelCard(lv){
 if(T<.55&&lv.i>0)paperDoors(1-E(.12,.55,T));if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#0b0a2ad0');stripes(0,352,1920,20);stripes(0,710,1920,20);pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label(lv.tag==='LEVEL'||!lv.tag?'LEVEL '+lv.num:lv.num,0,0,170,'#ffd24a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*210,790-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,186-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#1f6a4a','#0f3f38']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5122e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5);for(const e of [-1,1])for(const u of [-1,1]){pathL([e*p,u*(z-m),e*p,u*z,e*(p-m),u*z],K,15);pathL([e*p,u*(z-m),e*p,u*z,e*(p-m),u*z],'#fff',9);c.save();c.setLineDash([12,12]);c.lineCap='butt';pathL([e*p,u*(z-m),e*p,u*z,e*(p-m),u*z],'#e8263a',9);c.restore()}pop()}}
 }
 for(const [t0,text,good] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t);const under=(lv.show||[]).some(r=>r[0]<t0+1.9&&r[0]+2.6>t0);push(960,(under?320:250)+(lv.boss?18:0),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+120;poly([-w/2-34,-40,w/2+34,-46,w/2+14,42,-w/2-14,46],good?vert(-44,88,'#35a86a','#17603f'):vert(-44,88,'#ff4a50','#a5122e'),K,6);label(text,0,2,66,'#fff',K,12,'center',F1);pop()}
}
function talk(lv){
 for(const [t0,n,text,len] of lines(lv)){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??52)-(p.air||0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);c.font='37px '+F1;const w=c.measureText(text).width+52,bx=clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-68,w,66,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-34,37,'#2a1430',null,0,'center',F1);pop()}
}
const lines=lv=>lv.lines||[]
// ---------- One picture ----------
function setup(i){
 const lv=LV[i];S={i,lv,tracks:{},...simulate(lv)};L=lv.L
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n)),busy=(lv.guns||[]).filter(g=>!(g.from>0)&&g.to===undefined).map(g=>g.n)
 S.crew=crew.filter(n=>!busy.includes(n)&&!(lv.away||[]).includes(n));for(const n of S.crew)S.tracks[n]=track(n,lv);for(const n of lv.away||[])if(lv.crew?.[n]){S.tracks[n]=track(n,lv)}if(lv.rows)S.crew.sort((a,b)=>rowOf(b)-rowOf(a))
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);return p&&{x:p[0],y:p[1],top:p[2]}}const g=(lv.guns||[]).find(q=>q.n===n&&T>=(q.from??-9)&&T<=(q.to??1e9));if(g){const p=gunAt(g);return{x:p[0]-g.d*34,y:p[1]}}return S.tracks[n]?where(n):null}
}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const s of S.shots)if(s.t<=T&&T-s.t<.4&&(s.g.k==='candy'||s.g.k==='mortar'))a+=2.4*exp(-8*(T-s.t));return min(a,26)}
function drawGuns(lv){
 for(const g of lv.guns||[]){const a0=g.from??-9;if(T<a0-.01||T>(g.to??1e9))continue
  const [x,y]=gunAt(g);let nx=null,last=99;for(const s of S.shots){if(s.g!==g)continue;if(s.t0<=T)last=T-s.t0;else{nx=s;break}}
  const cur=nx&&nx.t0-T<1.1?nx:null;let a=-.12+.05*sin(T*1.1+x);if(cur){let q=atan2(cur.y-(y-34),abs(cur.x-x));if(g.k==='mortar')q=-1.02;a=mix(a,q,E(0,1,1-(cur.t0-T)/1.1))}else if(last<.7){const s=S.shots.filter(s=>s.g===g&&s.t0<=T).at(-1);let q=atan2(s.y-(y-34),abs(s.x-x));if(g.k==='mortar')q=-1.02;a=mix(q,a,E(.25,.7,last))}
  if(g.k==='rifle'){a=clamp(a,-1,.5);ball(g.n,x,y,R0,g.d,{mood:frozenGun(lv)?4:2,tilt:last<.15?-.08*g.d:0});push(x,y-R0,0,g.d*R0/19,R0/19);tool('rifle',a);pop();g.mz=[x+g.d*42*cos(a),y-R0+6+42*sin(a)];if(last<.09)lite(...g.mz,30,'#ffffff',.9);continue}
  const drop=T<a0+.5&&a0>0?-500*(1-sat((T-a0)/.5))**2:0
  if(g.k==='lamp'){a=g.sweep?g.sweep(T):-.05+.2*sin(T*.7);if(power(x,y)>.2){const len=g.len??900,A=g.d>0?a:PI-a;push(x+g.d*28,y-34);adding(()=>{alpha(.34);c.scale(g.d,1);c.rotate(a);alpha(1.3);poly([0,-12,len,-190,len,190,0,12],grad(0,0,len,0,'#fff3c0','#fff3c066','#fff3c000'))});pop()}}
  g.mz=gun(g.k,x,y+drop,g.d,clamp(a,-1.2,.62),last,g.n,{mood:frozenGun(lv)?4:2,s:g.s??1,on:power(x,y)>.2?1:0})
  if(frozenGun(lv))for(let i=0;i<4;i++)shard(x-30+i*20,y+3,30+12*rand(i),18,(rand(i)-.5)*.6,i%2)
 }
}
const frozenGun=lv=>lv.gunsFrozen?.(T)
function deliveries(lv){for(const k in lv.build||{}){const r=PLAN.find(q=>q[2]===k);if(!r||r[1]<0)continue;const t=T-lv.build[k];if(t<0||t>2.4)continue;const [x0,x1]=COL[r[0]],s=stage(k),o=slide(r,s),y=-(r[1]+1)*RH+o[1];if(t<.9)balloons((x0+x1)/2+o[0],y-2,1);else balloons((x0+x1)/2+30*(t-.9),y-2-520*(t-.9)**2,1)
  if(s>=1&&t<1.7){const q=t-.9;for(let i=0;i<14;i++){const u=(i%2?x1:x0)+(i%2?1:-1)*(10+90*rand(i)*(1-exp(-4*q)));puff(u,-r[1]*RH-10-24*rand(i+3)*q,34+60*q,i,.7*(1-q/.8))}sparkle((x0+x1)/2,-(r[1]+.5)*RH,q*.7,16,'#ffe08a',3)}}}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;L=lv.L;T=t;F=round(t*60);c=ctxMain
 wind=lv.wind??.25;storm=typeof lv.storm==='function'?lv.storm(t):lv.storm??0;o_alarm=lv.alarm?.(t)??0;bellSwing=lv.bells?.(t)??.35;vaultTurn=lv.vaultTurn?.(t)??0
 candleGlow=lv.candleGlow??1;power=lv.power||(()=>1);burnt=lv.burnt?.(t)||{};frozen=lv.frozen?.(t)||{}
 sideways=lv.sideways||{}
 stage=k=>{const b=lv.build?.[k];return b===undefined?1:E(b,b+.9,t)>=.999?1:sat((t-b)/.9)}
 let view=lv.cuts?.(t);cam={x:keyed(lv.cam,t,1),y:keyed(lv.cam,t,2),z:keyed(lv.cam,t,3)};if(view?.cam)cam=view.cam
 if(!view){cam.z*=lv.zoom??1.07;cam.y-=46/cam.z}cam.x+=5*sin(t*.5)/cam.z;cam.y+=4*sin(t*.63+1)/cam.z
 const q=shaking(lv),pal=view?.pal||(typeof lv.pal==='function'?lv.pal(t):lv.pal)
 sky(pal,lv.skyO?.(t)||{})
 lv.far?.(t)
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.0015*sin(t*.8),cam.z);c.translate(-cam.x,-cam.y)
 if(view){view.draw(t)}
 else{
  lv.behind?.(t);ground(pal);lv.back?.(t)
  structure();structureFront({lift:lv.lift?.(t)??0});ladders();deliveries(lv);lv.mid?.(t)
  drawGuns(lv)
  for(const n of S.crew){const p=where(n);if(lv.hide?.(n,t)||(lv.guns||[]).some(g=>g.n===n&&t>=(g.from??-9)&&t<=(g.to??1e9)))continue;drawBall(n,p,lv.look?.(n,t)||{})}
  lv.walls?.(t);drawHorde(false);drawHorde(true);drawShots();lv.front?.(t)
 }
 pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 for(const k of lv.gusts||[]){const q=1-abs(t-k)/.42;if(q>0){push();alpha(E(0,1,q));box(0,0,1920,1080,'#eef6ff');pop();for(let i=0;i<14;i++)puff(((i*331+(t-k)*2600)%2500+2500)%2500-300,90+i*73,420,i,q)}}
 snowfall(lv.flakes??150);lv.over?.(t);hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t)*(1-E(lv.dur-.3,lv.dur,t)*0));showNew(lv);talk(lv);levelCard(lv)
 if(lv.wrap!==0&&t>lv.dur-.34)paperDoors(E(lv.dur-.34,lv.dur-.02,t))
}
let DK=null
function darkness(d,L0){ // night falls on everything except around the flames
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(3,5,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
let ctxMain=null
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1)
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;L=lv.L;k+=lv.nohud?0:simulate(lv).kills.length})}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t){ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();paint1(i,t-START[i]);ctx.restore()},
 getScript:()=>({version:1,film:'christmas',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,s.g.k,s.x,s.boss?1:0]),kills:S.Z.filter(z=>z.tk<lv.dur).map(z=>[z.tk,z.how,z.x0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}

}
