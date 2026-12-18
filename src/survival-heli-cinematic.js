/* Layered scene: artwork, hostile poses, the fallen hatch, weather and effects have independent clocks. */
((g)=>{
'use strict';
const base=g.HeliDefense; const W=1280,H=720,INK='#121921',TEAL='#abf4e2';
const files=['art/storm-sky.webp?v=1','art/fortress-storm.webp?v=1','art/zombie-scout-atlas.webp?v=1','art/fortress-storm-empty.webp?v=1'];
let assets,mode='loading';const ready=Promise.all(files.map(src=>new Promise(resolve=>{
 const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src=src;
}))).then(ims=>{if(ims.every(Boolean)){assets=ims;mode='layered';return true;}mode='missing';return false});
const sc=(v)=>Math.max(0,Math.min(1,v)),sm=v=>{v=sc(v);return v*v*(3-2*v)},lerp=(a,b,p)=>a+(b-a)*p;
const rnd=i=>{const a=Math.sin(i*91.73+7.1)*43758.54;return a-Math.floor(a)},mod=(a,b)=>((a%b)+b)%b;
const marks=[[0,'approach','Đàn áp đuôi'],[8.52,'impact','Tấm chắn rơi'],[11.65,'crew','Đội đổi trạm'],[13.85,'isolate','Cô lập khoang'],[18.24,'counter','Xung đánh bật đàn'],[25.45,'aftermath','Khoang hỏng vẫn tối']];
const cues=[[0,'HOLD YOUR STATIONS'],[4.2,'THEY’RE AT THE TAIL'],[8.75,'REAR PANEL LOST'],[13.65,'SEAL THE REAR BAY'],[17.65,'PULSE TO THE REAR!'],[24.2,'CREW SAFE. THE BAY STAYS DARK.']];
const pulses=[17.65,19.12,20.88];
const source=[
 [31,73,210,327,122,134,1],
 [244,103,316,279,126,99,.92],
 [573,87,250,289,92,115,.93]
];
function paint(c,secs,caption=true){
 if(!assets){base.paint(c,secs,caption);return}
 const S=base.state(secs),t=S.t,[sky,ship,atlas,emptyShip]=assets;
 c.setTransform(c.canvas.width/W,0,0,c.canvas.height/H,0,0);c.lineJoin=c.lineCap='round';c.imageSmoothingQuality='high';
 const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const ellipse=(x,y,rx,ry,f)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=f;c.fill()};
 const box=(x,y,w,h,r,fill,outline)=>{
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
  if(outline){c.strokeStyle=outline;c.lineWidth=2.4;c.stroke()}
 };
 const line=(x,y,X,Y,col,th)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=th;c.stroke()};
 const text=(val,x,y,px,col)=>{c.textAlign='center';c.fillStyle=col;c.font='850 '+px+'px system-ui';c.fillText(val,x,y)};
 const hue=(x,y,r,col)=>{const f=c.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col);f.addColorStop(1,col.slice(0,7)+'00');return f};
 // Camera follows the fortress; clouds and the ground drift at different speeds.
 const sw=sky.naturalWidth,sh=sky.naturalHeight;
 const skyX=sw*(.048+.033*Math.sin(t*.24)),groundX=sw*(.049+.045*Math.sin(t*.31));
 c.drawImage(sky,skyX,0,sw*.90,sh,0,0,W,H);
 // Interleave only in open cloud space; tree silhouettes are never doubled.
 c.save();
 for(let j=0;j<8;j++){
  const y=Math.floor(530+j*5),hh=5;
  c.globalAlpha=(j+1)/8;
  c.drawImage(sky,groundX,sh*y/H,sw*.90,sh*hh/H,0,y,W,hh);
 }
 c.globalAlpha=1;
 c.drawImage(sky,groundX,sh*570/H,sw*.90,sh*(H-570)/H,0,570,W,H-570);
 c.restore();
 function rain(n,depth){
  for(let i=0;i<n;i++){
   const q=rnd(i+77),x=mod(rnd(i*23+3)*W-t*(132+q*166)*depth,W+45)-26,
    y=mod(rnd(i*13+18)*H+t*(303+193*q)*depth,H+59)-31;
   line(x,y,x-(4+q*23)*depth,y+(23+q*32)*depth,depth<1?'#cbdce335':'#dce8f188',(.52+q*.72)*depth);
  }
 }
 const flashes=[2.64,6.93,8.40,16.74,21.14];
 let lighting=0;
 for(const e of flashes)if(t>=e)lighting=Math.max(lighting,Math.exp(-(t-e)*10)*.21);
 if(lighting>.01)rect(0,0,W,H,'rgba(187,215,231,'+lighting+')');
 rain(104,.65);
 const follow=sm((t-7.4)/.85)*(1-sm((t-15.2)/1.65));
 const dcx=707+Math.sin(t*.88)*14-sm((t-23.7)/3.9)*32+follow*58,
  dcy=354+Math.sin(t*1.36)*8+S.shock*20+S.panel*10-sm((t-22.5)/4)*20,
  ang= Math.sin(t*1.31)*.017 + S.shock*.073 + S.panel*.025*(1-sm((t-18)/6));
 const dw=935+follow*102,dh=dw*ship.naturalHeight/ship.naturalWidth,ox=-dw*.5,oy=-dh*.495;
 const pt=(u,v)=>{const x=ox+u*dw,y=oy+v*dh;return [dcx+x*Math.cos(ang)-y*Math.sin(ang),dcy+x*Math.sin(ang)+y*Math.cos(ang)]};
 const [breakX,breakY]=pt(.135,.535);
 function pSmoke(x,y,start,seed,scale=1,count=12){
  for(let i=0;i<count;i++){
   const a=t-start-i*.12;if(a<0||a>2.25)continue;
   const r=(5+a*14)*scale,X=x-a*(61+rnd(i+seed)*34)-i*1.7,Y=y-a*(11+rnd(i+99)*19)+rnd(i*7+seed)*7;
   c.save();c.globalAlpha=(1-sm(a/2.25))*.49;ellipse(X,Y,r,r*.75,hue(X,Y,r,i%3?'#59606bbd':'#c3bdacb8'));c.restore();
  }
 }
 function spark(x,y,st,n,color,seed,scale=1){
  const a=t-st;if(a<0||a>.88)return;
  c.save();c.globalAlpha=1-sm(a/.88);
  for(let i=0;i<n;i++){const q=rnd(i*9+seed),d=rnd(i+seed)*Math.PI*2,v=scale*(55+q*123),vx=Math.cos(d)*v,vy=Math.sin(d)*v;
   const X=x+a*vx,Y=y+a*vy+31*a*a;line(X,Y,X-vx*.05,Y-vy*.06,i%4?color:'#fff5ca',1.4+q*2.3); }
  c.restore();
 }
 function scout(j,x,y,force,approach){
  const pose=force>.10?2:(approach>.5&&j%4!==2?1:0),[sx,sy,sw,sh,px,py,k]=source[pose];
  const hh=(61+26*rnd(29+j))*k, rr=hh/sh;
  c.save();c.translate(x,y);c.rotate(force?-.21-force*.53:Math.sin(t*7+j)*.09-approach*.10);
  if(force<.8)for(let a=0;a<7;a++){
   const width=2.3+a*1.2;ellipse(-25-a*12,17+a*2+rnd(a+j*11)*9,width,width*.7,'rgba(124,174,181,'+(.29-a*.036)*(1-force*.7)+')');
  }
  c.drawImage(atlas,sx,sy,sw,sh,-px*rr,-py*rr,sw*rr,hh);c.restore();
 }
 for(let j=0;j<17;j++){
  const enter=.46+j*.28,u=sm((t-enter)/(4.3+(j%5)*.46));
  if(t<enter)continue;
  const yr=151+rnd(j*13+8)*391, threatening=sm((t-4.2)/2.65),curve=Math.sin(t*(2.3+rnd(j*4+15))+j)*18;
  let x=lerp(-80-j*23,267+j%3*18-rnd(j)*55,u)+curve, y=lerp(yr,breakY+27+j%5*14,threatening*.53)+18*Math.sin(t*1.9+j);
  if(j===1){const m=sm((t-5.45)/(8.4-5.45));x=lerp(x,breakX,m);y=lerp(y,breakY,m);}
  let force=j===1?sm((t-8.4)/.43):0;
  for(let k=0;k<pulses.length;k++)if(j<6+5*k)force=Math.max(force,sm((t-pulses[k]-.50-j%4*.06)/.76));
  if(t>23.7)force=Math.max(force,sm((t-23.7)/1.6));
  scout(j,x-force*(90+76*rnd(j+11)),y+force*(220+53*rnd(j+91)),force,u);
 }
 // The ship now uses artwork with no people baked in; the crew is drawn separately.
 c.save();c.translate(dcx,dcy);c.rotate(ang);c.drawImage(emptyShip,ox,oy,dw,dh);
 g.FortressCrew.paint(c,ship,t,dw,ox,oy);
 const hx=ox+.095*dw,hy=oy+.492*dh,ww=.079*dw,hh=.108*dh;
 if(S.panel<1){
  c.save();c.translate(hx,hy);c.rotate(S.panel*1.7);
  const f=c.createLinearGradient(0,0,ww,hh);f.addColorStop(0,'#8a9697');f.addColorStop(.31,'#52616a');f.addColorStop(1,'#27313e');
  box(0,0,ww,hh,7,f,INK);box(7,6,ww-14,hh-12,5,'#657177','#a0a7a296');
  for(let j=0;j<5;j++)line(11+j*10,11,11+j*10,hh-10,'#29394188',2);
  for(const u of [4,ww-4])for(const v of [5,hh-5])ellipse(u,v,1.4,1.4,'#d3d2b6');
  c.restore();
 }
 if(S.seal>0){
  const dx=ox+.181*dw,dy=oy+.462*dh,w=.036*dw,h=.124*dh*S.seal;
  c.save();c.shadowColor='#11161d';c.shadowBlur=7;
  box(dx,dy,w,h,3,'#38464d','#797c74');c.restore();
  for(let q=dy+6;q<dy+h-2;q+=9)line(dx+2,q,dx+w-2,q,'#a18965',1.4);
  ellipse(dx+w*.69,dy+8,2.5,2.5,'#e58c62');
 }
 if(S.rearOn){
  const plugX=ox+.57*dw,plugY=oy+.48*dh;
  ellipse(plugX,plugY,50,38,hue(plugX,plugY,50,'#89e5e055'));
  for(let k=0;k<9;k++)ellipse(plugX-29+k*7,plugY+5,1.5,1.5,k%2?TEAL:'#e1bf7b');
 }
 c.restore();
 if(S.damaged){
  if(S.dt<.24){ellipse(breakX,breakY,94,57,hue(breakX,breakY,94,'#ffb369cb'));ellipse(breakX-3,breakY,21,14,'#fff3c3');}
  spark(breakX,breakY,8.40,33,'#ffbe7b',42,1.24);
  for(let j=0;j<6;j++)pSmoke(breakX,breakY,8.4+j*2.35,19+j,1.35,14);
  const f=S.dt-.13;
  if(f>0&&f<2.2){c.save();c.translate(breakX-19-65*f,breakY+10+f*f*82);c.rotate(f*2.28);
   box(-26,-10,53,21,4,'#586470',INK);
   for(let k=0;k<5;k++)line(-18+k*9,-8,-18+k*9,8,'#adb6b4a9',1.6);
   c.restore();
  }
 }
 for(const h of pulses){const d=t-h;if(d<0||d>1.3)continue;
  const [sx,sy]=pt(.61,.33),x=sx-d*530,y=sy+86*d;
  c.save();c.globalAlpha=1-sm((d-.29)/.99);
  for(let i=0;i<3;i++){c.beginPath();c.ellipse(x+i*25,y-i*6,8+i*5,17+d*64+i*6,.32,0,7);c.lineWidth=i?2:4;c.strokeStyle=i?'#72bfb6':TEAL;c.stroke()}
  if(d<.23)ellipse(sx,sy,35,35,hue(sx,sy,35,'#93f5e194'));c.restore();
  spark(sx-.49*530,sy+52,h+.49,18,TEAL,71);
 }
 rain(69,1.12);
 if(caption){
  const s=cues.findLast(([at])=>at<=t)[1],ww=Math.max(290,s.length*14+42);
  box(30,22,204,34,6,'#182735d8');text('COUNTRY BY KAI',132,45,16,TEAL);
  box((W-ww)/2,646,ww,42,7,'#131e2adf');text(s,W/2,674,23,'#e9f4ed');
 }
}
g.HeliDefense=Object.freeze({duration:28,marks,paint,ready,makeAudio:base.makeAudio,state:base.state,artMode:()=>mode});
})(globalThis);
