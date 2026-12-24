window.MoonFortress=(()=>{
'use strict'
const module={exports:{}}
const createCanvas=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;return el}
let showLines=true,slot=-1

const {cos,sin,PI,sqrt,hypot,atan2,abs,min,max,floor,round,exp,pow}=Math,TAU=PI*2
const rand=i=>{let x=Math.imul((i*12371)|0,1597334677);x=Math.imul(x^(x>>>16),2246822519);return ((x^(x>>>13))>>>0)/4294967296}
const sat=x=>max(0,min(x,1)),ramp=(x,a,b)=>sat((x-a)/(b-a)),smooth=x=>x*x*(3-2*x),E=(a,b,t=T)=>smooth(ramp(t,a,b)),mix=(a,b,f)=>a+(b-a)*f
const K='#141425',steel='#707786',light='#e9e9e0',gold='#ffbd27',cyan='#68fcff',navy='#202c46',rust='#9d471e',G=405
const cv=document.getElementById('screen'),ctx=cv.getContext('2d'),I={},flags={}
let c=ctx,T=0,F=0
function init(){c.lineCap='round';c.lineJoin='round';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low'}
function cache(w,h,fn,dx=0,dy=0,s=1){let prev=c,v=createCanvas(Math.ceil(w*s),Math.ceil(h*s));c=v.getContext('2d');init();c.scale(s,s);c.translate(-dx,-dy);fn();c=prev;return v}
// One full-size sheet, wiped and drawn again: a new 1920x1080 canvas on every frame fills the memory of the graphics card.
let page=null
function sheet(fn){let prev=c;page||=createCanvas(1920,1080);c=page.getContext('2d');if(c.reset)c.reset();else page.width=1920;init();fn();c=prev;return page}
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
const vert=(y,h,...co)=>grad(0,y,0,h,...co),hor=(x,w,...co)=>grad(x,0,w,0,...co)
function clip(x,y,w,h){c.save();c.beginPath();c.rect(x,y,w,h);c.clip()}
function label(t,x,y,s,f='#fff',b=K,w=3,align='center',font='Heavy'){c.font=s+'px '+font;c.textAlign=align;c.textBaseline='middle';if(b&&w){c.strokeStyle=b;c.lineWidth=w;c.strokeText(t,x,y)}c.fillStyle=f;c.fillText(t,x,y)}
function spr(n,x,y,w,h=0,rot=0,a=1,ax=.5,ay=.5){if(a<=0)return;let v=I[n];push(x,y,rot);alpha(a);h=h||w/v.width*v.height;c.drawImage(v,-ax*w,-ay*h,w,h);pop()}
function bolt(x,y,r=2.4){dot(x,y,r,'#414047',K,.9);dot(x-.6,y-.8,r*.58,'#cbd2d7')}
function metal(x,y,w,h,co=steel,hi='#d5deea',lo='#333748',sw=2,rd=2){box(x,y,w,h,co,K,sw,rd);box(x+1,y+1,w-2,min(3,h*.24),hi);box(x+1,y+h-min(4,h*.25)-1,w-2,min(4,h*.25),lo)}
function stripe(x,y,w,h){box(x,y,w,h,'#25212c',K,1.8);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.46)poly([x+i,y+h,x+i+h*.7,y,x+i+h*1.4,y,x+i+h*.7,y+h],gold);pop()}
function flagsign(n,x,y,w=29,h=18){box(x-1,y-1,w+2,h+2,K);c.drawImage(flags[n],x,y,w,h)}
function pole(n,x,y,h=67,w=36){line(x,y,x,y-h,K,5);line(x-1,y,x-1,y-h,'#c9d5da',2);dot(x,y-h,3,gold,K,1);let yy=y-h+4,q=T*5-x*.05,im=flags[n];push(x,yy);for(let j=0;j<10;j++){let dy=sin(q-j*.48)*j*.27;c.drawImage(im,j*im.width/10,0,im.width/10,im.height,j*w/10,dy,w/10+.6,w*.61)}pop()}
function ladder(x,y,h){box(x-18,y,36,h,'#181b29',K,2);for(let j=6;j<h;j+=13)metal(x-14,y+j,28,5,steel,light,K,1);for(let s of [-1,1]){let i=x+14*s-3;box(i,y,6,h,'#b8ae90',K,1.5);line(i+1,y,i+1,y+h,light,1)}}
function pipe(x,y,w,h=9){box(x,y,w,h,vert(y,h,'#323542','#cfdae1','#6d7284','#303543'),K,1.4);for(let i=x+7;i<x+w-5;i+=60)metal(i,y-2,5,h+4,steel,light,'#45485b',1)}
function fan(x,y,r,speed=5){push(x,y,T*speed);dot(0,0,r,'#30333c',K,2);dot(0,0,r-4,'#181921','#adadad',1);for(let i=0;i<6;i++){c.rotate(PI/3);poly([1,1,r*.67,-r*.32,r*.8,0,r*.65,r*.23,r*.3,r*.22],'#757784',K,1)}dot(0,0,r*.2,steel,K,1.8);pop()}
function lamp(x,y,w=55){wire(x-w*.6,y-7,x+w*.6,y-7,8);metal(x-w/2,y,w,7);box(x-w*.44,y+6,w*.88,4,'#fffaab','#483635',1,2);glow(x,y+9,w*.72,'#ffcf64',.58,19);glow(x,y+38,w*1.76,'#ffdba0',.18,90)}
const names='vn jp us de gb fr kr it br ca in tr mx au id pl se eg ng za sa co ar th ph'.split(' ')
function body(n,x,y,r,d=1,hat=0,run=0,kick=0,air=0){
 
 let step=T*17+x*.011,hop=abs(sin(step))*6*run+air,breath=sin(T*4.5+names.indexOf(n)*2)
 dot(x,y+1,r*1.04,'#110e1f78',null,0,r*.19)
 let sq=run*(.17*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.018*breath
 push(x-kick*d,y-r*(1-sq)-hop-breath*.6,run*.14*sin(step)+.032*breath-d*kick*.027,r/19*(1+sq),r/19*(1-sq))
 c.save();dot(0,0,19,'#eee');c.clip()
 c.drawImage(flags[n],-24,-19.5,48,39)
 if(n==='vn'){box(-20,-20,40,40,'#db101c');let p=[];for(let i=0;i<10;i++){let a=-PI/2+i*PI/5,r=i%2?3.8:9;p.push(-8*d+r*cos(a),3+r*sin(a))}poly(p,'#ffe331')}
 dot(0,0,19,vert(-18,37,'#ffffff42','#ffffff03','#140a2440'))
 c.beginPath();c.arc(0,0,19,-.16,PI*.86);c.quadraticCurveTo(6,15,19,-3);paint('#140e325c')
 dot(-7,-12,6,'#ffffff64',null,0,2.7);pop()
 dot(0,0,19,null,K,2.2)
 c.scale(d,1);let blink=(T+names.indexOf(n)*.91)%3.17<.092
 if(blink){line(0,-1,7,0,K,2);line(11,0,17,-1,K,2)}
 else{for(let j=0;j<2;j++){push(3+j*11,-1,j?-.22:.22);dot(0,0,j?4.1:5,'#fff',K,1.8,6.4);pop()}}
 if(hat===1||hat===2){
 let co=hat===1?'#ffae14':'#526645',hi=hat===1?'#ffe588':'#9ead73'
 c.beginPath();c.arc(-1,-9,18.2,PI,TAU);paint(co,K,2);box(-21,-12,44,5,co,K,1.7,2);line(-14,-17,-9,-22,hi,3)
 if(hat===1){box(-4,-28,7,16,gold,K,1.4,2);box(10,-18,9,7,'#fffbdd',K,1.6,2)}
 else{line(-18,-13,15,-13,'#262a25',2);box(-14,-19,6,5,'#909967')}
 }
 pop()
}
function speak(){}
function sparks(x,y,t,n=14,r=1,blue=false,side=0){
 push(x,y,0,r)
 for(let i=0;i<n;i++){let k=i*8.1+floor(t*4+rand(i+56))*57,q=(t*4+rand(i+56))%1,a=rand(k+5)*PI,v=10+rand(k+11)*85,dx=(cos(a)+side)*v,dy=-sin(a)*v,u=q*dx,j=q*dy+56*q*q
 line(u,j,u+dx*.088,j+(dy+112*q)*.088,blue?(i%2?'#fff':'#34ffff'):(i%2?'#fff5ac':'#ffa023'),2.5*(1-q)+.5)}
 glow(0,0,49+14*sin(t*84),blue?'#30deff':'#ffb12d',.84);dot(0,0,6,'#fff');pop()
}
function truss(x,y,u,v,h=23,col=gold){let len=hypot(u-x,v-y);push(x,y,atan2(v-y,u-x));box(0,-h/2,len,h,'#18203738',K,2)
 for(let i=0;i<len-h*.8;i+=h){let p=i/h%2?1:-1;line(i,p*h/2,i+h,-p*h/2,K,6);line(i,p*h/2,i+h,-p*h/2,col,3)}
 for(let i of [-h/2,h/2]){line(0,i,len,i,K,7);line(0,i-1,len,i-1,col,3)}
 pop()}
function rail(x,y,a=0,d=0){
 push(x,y,a);push(-d,0)
 for(let j of [-1,1]){
 let t=j*12
 metal(12,t-6,139,12,'#576274','#eef3ef','#262636',2.4)
 box(65,t-2,76,4,liveGun()?'#63fcff':'#211e2c')
 for(let i=0;i<4;i++)metal(63+11*i,t-8,5,16,'#d2802b','#ffdb8b','#683027',1.2)
 }
 poly([-54,11,-55,-13,-41,-26,36,-26,63,-15,58,20,-39,21],vert(-24,42,'#dddeda','#767f8c','#393747'),K,3)
 metal(-63,-13,22,31,'#cc8435','#ffcf53','#803528')
 for(let i=0;i<4;i++)line(-38+i*8,-11,-33+i*8,2,K,4)
 metal(7,-20,45,30,'#eda325','#ffe986','#8c4f19')
 stripe(12,-11,37,10);metal(142,-22,21,44,'#51566a','#b4c2d2','#303142',2.6)
 box(152,-19,5,38,liveGun()?cyan:gold);for(let i of [-44,49])for(let j of [-18,13])bolt(i,j)
 pop();dot(0,1,18,steel,K,2);dot(0,1,12,'#26303e',K,2);dot(0,1,8,liveGun()?cyan:gold,K,1.8);pop()
}







function lunarPilot(id,x,y,d,r=27,hat=0){
 push(x,y,0,r/27)
 metal(-d*26-9,-45,18,35,'#b1bfd3','#efffff','#505675',2,5)
 dot(0,-29,34,'#162337','#14192b',4);dot(0,-29,31,'#21304a','#eafaff',4)
 body(id,0,-3,26,d,hat)
 dot(0,-29,33,'#6ecfff18','#6ea6c9',2);dot(-12,-48,10,'#ffffff8a',null,0,3)
 metal(-d*32-6,-40,12,20,gold,light,K,2,4);pop()
}
function solar(x,y,dir){
 push(x,y,0,dir,1);metal(-11,-92,22,114);push(0,-85,-.34)
 metal(-89,-36,178,72,'#90abc2')
 for(let i=0;i<8;i++)for(let j=0;j<3;j++)box(-83+i*21,-30+j*21,20,19,vert(-30,60,'#4731b0','#1b4eae','#0a1c49'),K,.9)
 line(-78,-25,72,-25,'#87caff',2);pop();pop()
}

const ice='#d7eaff', hot='#ff344c', teal='#2aecff', tangerine='#ff9127'
const move=(a,b)=>E(a,b,T),pulse=(a,b,c,d)=>move(a,b)-move(c,d)
const clamp=(a,l,h)=>min(h,max(l,a))
function lampLED(x,y,col=cyan,r=4,v=1){glow(x,y,r*6,col,.53*v);dot(x,y,r,col);dot(x-r*.16,y-r*.2,r*.43,light)}
const state=(a,b)=>clamp((T-a)/(b-a),0,1)
function shake(t,sz=1){let age=T-t;return age<0?0:sz*Math.exp(-9*age)}
function wall(x,y,w,h){
 metal(x,y,w,h,'#818ea7','#f7fbff','#3f4e66',3,4)
 for(let z=x+7;z<=x+w-4;z+=32)bolt(z,y+h*.5)
}
// Two worlds in the same orbit. Depth layers are cached at native resolution.
const W=1920,H=1080,Y=877,pink='#ff3378',sun='#ffce45',snow='#f2f7ff',indigo='#18213c',edge='#13142b'
let L=14,bank={},pose,night,cam,white='#ffffff',contact=20.55
const late=()=>L===15
function lit(x,y,r,col,v=.7,h=r){glow(x,y,r,col,v,h)}
function ring(x,y,r,col,w=2,h=r){dot(x,y,r,null,col,w,h)}
function glitter(x,y,r){push(x,y,0,r/12);poly([0,-15,1.3,-3,9,0,1.3,2,0,14,-1.5,2,-10,0,-1.5,-3],'#fff9da');pop()}
function world(){
 let b=bank[L]||={},l=late()
 if(!b.far){
  b.far=cache(2440,1480,()=>{
   box(-260,-230,2440,1480,grad(-30,-90,960,1307,...(l?['#0e113c','#402e88','#a94d9d','#ff9788','#ffe9b7']:L<14&&SKY[L]?SKY[L][0]:['#292e8a','#8066d7','#e392bd','#ffbc9f','#fff7d9'])))
   for(let i=0;i<95;i++)lit(rand(i)*2246-152,rand(117+i)*961,100+rand(i+3)*370,i%2?'#ff8995':'#7165ff',.076)
   for(let i=0;i<1300;i++){
    let x=rand(157+i)*2359-195,y=rand(90+i)*1121-135,r=.38+rand(i+25)**6*2.1
    dot(x,y,r,'#fffaffc9');if(r>2.33){lit(x,y,19,ice,.65);glitter(x,y,r*3.6)}
   }
   for(let [x,y,r] of [[1737,237,68],[1465,128,22],[1163,358,43],[74,668,20]]){
    lit(x,y,r*1.76,'#ffd4bd',.55)
    dot(x,y,r,grad(x-r*.5,y-.9*r,r*1.28,r*1.7,'#fffada','#faa18c','#944988','#4e3375'),'#ffc6c4',1.7)
    for(let i=0;i<7;i++)dot(x+cos(i)*.66*r,y+sin(i*5)*r*.37,r*rand(6+i)*.135,'#7d38703a')
   }
  },-260,-230)
  b.orb=cache(2240,1230,()=>{
   let R=l?362:423
   push(0,0,l?-.26:.216)
   function rings(first){
    for(let i=0;i<152;i++){
     let r=R*1.22+i*2.45
     if(i>64&&i<69||i>127&&i<130)continue
     c.beginPath();c.ellipse(0,0,r,r*.234,0,first?PI:0,first?TAU:PI)
     paint(null,i%9===0?'#fff4c4c4':i<12?'#fff7d43a':i<55?'#ffbdb59b':i<82?'#ffdfba96':i<122?'#fff3cbcb':'#ffbda77a',2.4)
    }
   }
   const hoop=!(L<14&&SKY[L]&&!SKY[L][2]);if(hoop)rings(true)
   lit(2,0,R*1.38,'#f4b9fb',.72)
   dot(0,0,R,vert(-R,2*R,...(l?['#a3dfff','#6483ec','#5141bf','#8b60c3','#ed8dd7']:L<14&&SKY[L]?SKY[L][1]:['#5e53a9','#947bee','#7170da','#9674f4','#57489d'])),'#ebcbff',3);c.save();c.clip()
   for(let j=0;j<92;j++){
    let y=j*R/43-R-33,h=rand(605+j)**1.6*29+2
    let p=[];for(let x=-R;x<=R+10;x+=11)p.push(x,y+cos(x*.005)*55+sin(.017*x+y*.05)*9+5*sin(x*.032+j*.3))
    for(let i=p.length-2;i>=0;i-=2)p.push(p[i],p[i+1]+h*(1+sin(.009*p[i]-j*.6)*.81))
    poly(p,['#1d216830','#5546945d','#f5cbff40','#e2fbff48','#51368344'][j%5])
   }
   let g=c.createRadialGradient(-.38*R,-.46*R,15,-.18*R,-.25*R,1.33*R)
   for(let [n,col] of [[0,'#fff8ffa5'],[.45,'#ffd7ef18'],[.8,'#1e145f5a'],[.92,'#39226c75'],[1,'#ffc4f0ab']])g.addColorStop(n,col)
   box(-R,-R,2*R,2*R,g);pop()
   c.beginPath();c.arc(0,0,R-3,PI*.8,PI*1.89);paint(null,'#fff0ff82',6)
   if(hoop)rings(false);pop()
   if(L<14&&SKY[L]&&!SKY[L][2])for(let i=0;i<22;i++){const a=rand(i*5+L)*TAU,q=R*.86*sqrt(rand(i*9+L)),z=8+38*rand(i*3+L)**2,x=q*cos(a),y=q*sin(a);dot(x,y,z,'#1a103a2e',null,0,z*.86);dot(x+z*.12,y+z*.14,z*.8,'#ffffff24',null,0,z*.68)}
  },-1120,-615)
  b.hills=cache(2490,591,()=>{
   for(let j=0;j<3;j++)for(let i=0;i<35;i++){
    let x=i*84-341,w=87+rand(i+7*j)*205,h=(.55+rand(i+7*j))*(135-j*37),y=Y-h
    let a=['#98739f','#8b759e','#706691'][j]
    poly([x-w,Y+3,x-.37*w,y+.39*h,x-.31*w,y+.43*h,x-.12*w,y+.06*h,x,y,x+.13*w,y+.17*h,x+.27*w,y+.33*h,x+.4*w,y+.59*h,x+.51*w,y+.57*h,x+w,Y+3],a)
    poly([x-w,Y,x-.37*w,y+.39*h,x-.31*w,y+.43*h,x-.12*w,y+.06*h,x,y,x-.15*w,y+.4*h,x+.02*w,y+.36*h,x-.48*w,Y],['#ffd2ce','#c7b2d2','#a19ec5'][j])
    poly([x,y,x+.13*w,y+.17*h,x+.27*w,y+.33*h,x+.4*w,y+.59*h,x+.51*w,y+.57*h,x+w,Y,x+.48*w,Y,x+.34*w,y+.76*h,x+.16*w,y+.59*h,x+.18*w,y+.74*h],'#362b6159')
   }
   if(L<14&&SKY[L]){c.globalCompositeOperation='source-atop';box(-300,590,2490,591,SKY[L][3])}
  },-300,590)
  b.ground=cache(2490,591,()=>{
   box(-300,Y,2490,330,vert(Y,315,'#ded5e7','#b7b3cc','#9b99b8','#555c85'))
   line(-300,Y,2160,Y,'#fff4d3',6)
   for(let i=0;i<123;i++){
    let x=rand(i+143)*2413-271,y=Y+10+rand(i+189)*286,r=(y-Y)*(.04+rand(i+25)*.41)
    dot(x,y,r,'#f2dfea9f',null,0,r*.183);dot(x,y-3,r*.94,'#6f719a',null,0,r*.158);dot(x-4,y-4,r*.79,'#aaa8c8',null,0,r*.112)
   }
   for(let i=0;i<1175;i++){let x=rand(i+128)*2411-240,y=Y+rand(i+22)*292,s=.8+rand(i+920)**5*(y-Y+55)*.074
    dot(x+s,y+1,2*s,'#5046785f',null,0,.28*s);poly([x-s,y,x-.64*s,y-s*.67,x+.3*s,y-s,x+s,y,x+s*.3,y+.27*s],'#616487');line(x-s,y,x-.42*s,y-.71*s,'#f1dae6',s*.21)
   }
   for(let i=0;i<4;i++){let d=i%2?1:-1,x=[37,1794,186,1965][i];push(x,Y,-.07*d)
    poly([-74,0,-59,-72,28,-107,83,0],'#b1b6d1','#404161',3);poly([28,-106,83,0,8,0],'#596080');stripe(-44,-42,40,13);line(-34,-82,-34,-132,K,4);lampLED(-34,-132,hot);pop()}
   if(L<14&&SKY[L]){c.globalCompositeOperation='source-atop';box(-300,590,2490,591,SKY[L][3])}
  },-300,590)
 }
 c.drawImage(b.far,-260,-230)
 if(slot===0||slot===14||slot===15){ let p=late()?426:382; c.drawImage(b.orb,p-1120-2.2*T+(960-cam.x)*.09,316-615-1*T+(540-cam.y)*.1)}else{ let p=225+178*sin(L*.77)+((L===4||L===8||L===11)?1050:0)
 push(p-2.2*T,268+L*7-T,.25*sin(L),.66+.31*(L%4)/3);c.drawImage(b.orb,-1120,-615);pop()}
 for(let j=0;j<62;j++){let x=rand(j+934)*1920,y=rand(j+11)*830,r=max(0,sin(T*1.65+j*37));if(r>.3){glitter(x,y,r*r*11);lit(x,y,r*28,'#fffbfd',.33)}}
 let sx=1320+sin(T*.26)*26,sy=190,ss=late()?83:56
 lit(sx,sy,360,'#ffd577',.79);lit(sx,sy,198,'#fff4cf',.8);dot(sx,sy,ss,'#fffadc')
 if(false){let p=move(25.63,30);dot(sx+221*(1-p)+58,sy-93*(1-p)-21,54,vert(sy-90,160,'#4d377a','#241646'),'#ffbc7a',1.8)}
 if(l){
   let ecl=.93-.87*move(126,132)
   dot(sx+89*(1-ecl),sy-28*(1-ecl),82,vert(sy-100,205,'#3c2b74','#271948','#5d3462'),'#ffb07b',2.3)
   ring(sx,sy,85,'#ffe1af',2.5)
 }
 for(let i=0;i<7;i++){
  let u=((T*.34+rand(i+24)*3)%3)*1.35;if(u>1)continue
  let n=floor((T*.34+rand(i+24)*3)/3),x=rand(i+552+n*7)*2200+182-u*560,y=-64+rand(i+n*3)*260+u*430,k=sin(u*PI)
  tracer(x,y,190*k,9,2.37,'#ffd9a0',k*.8);glow(x,y,13,'#fff3d0',k)
 }
}
function surface(){
 let tracking=0
 push(tracking,0);c.drawImage(bank[L].hills,-300+(cam.x-960)*.3+handX()*.6,590);c.drawImage(bank[L].ground,-300,590)
 for(let d of (slot===0||slot===14||slot===15?[-1,1]:[])){let x=927+d*317;metal(x-53,870,106,49,'#64728e');stripe(x-43,879,86,16);pipe(x-77,909,153)}
 if(slot===0||slot>13)dot(pose.x-tracking,912,406*pose.s,'#16204563',null,0,49);else if(L===1)dot(pose.x,Y+8,breadth*1.2,'#1a1d4478',null,0,13);
 pop()
 if(night>0){push();alpha(night*.79);box(-400,-820,2890,2380,vert(late()?-448*move(.2,10.4):0,1008,'#060927ee','#0c115eaa','#10103b99'));pop()}
}
const roster='ca ar co mx it gb br in ph fr jp us vn kr de au id se tr pl ng za th eg sa'.split(' ')
const colors=['#21dfef','#fca624','#84ea7c','#ff5945','#4facfb','#bc78ff']
let B,jetForce,shield,charge,levelLines,units,shots,blasts,live,kills,arm,damaged
const liveGun=()=>charge>.03
function project(x,y,t=T){
 let p=poseAt(t);return [p.x+p.s*(x*cos(p.a)-y*sin(p.a)),p.y+p.s*(x*sin(p.a)+y*cos(p.a))]
}
function plate(x,y,w,h,col='#e9f1ff',lineC=K){
 box(x,y,w,h,vert(y,h,white,col,'#a5bacf'),lineC,3,6)
 line(x+5,y+h-6,x+w-5,y+h-6,'#72859e',2)
 for(let i of [x+6,x+w-6])for(let j of [y+6,y+h-6])bolt(i,j,2.4)
}
function glass(x,y,w,h,bright=teal){
 box(x,y,w,h,vert(y,h,'#06182c','#073654','#236687'),K,3,6)
 clip(x,y,w,h)
 for(let i=x+5;i<x+w+30;i+=31)poly([i,y,i+10,y,i-15,y+h,i-25,y+h],'#b8edff44')
 for(let i=x+10;i<x+w-7;i+=16)line(i,y+h-6,i+7,y+h-6,bright,3)
 pop()
}
function powerbar(x,y,w,h,n,color){
 box(x,y,w,h,'#102043',K,2,4)
 for(let i=0;i<n;i++){let a=(w-8)/n;box(x+5+i*a,y+5,a-3,h-10,vert(y,h,white,color,'#146673'),null,0,1)}
}
function wingCable(){
 // Two flexible halyards. Keep the national colours facing the camera.
 let top=-488-48*(move(.26,3.43))
 let cord=(v)=>[v*574,mix(top,-294,abs(v))+5*sin(abs(v)*PI)+sin(8*v-3*T)*4]
 let flat=[]
 for(let j=-36;j<=36;j++)flat.push(...cord(j/36))
 pathL(flat,'#0b1938',5);pathL(flat,'#fcefd4',1.9)
 for(let i=0;i<25;i++){
  let [x,y]=cord((i-12)/12),n=roster[i],u=T*5+i*.49
  let s=i===12?1.21:1
  push(x,y,0,s);line(-12,0,-12,10,navy,2.7);line(12,0,12,10,navy,2.7)
  let w=40,h=26
  push(0,20,.042*sin(u)+.028*jetForce)
  box(-w/2-2,-h/2-2,w+4,h+4,'#172039','#0c1733',1.6,2)
  let f=flags[n]
  for(let k=0;k<4;k++){let a=k/4;c.drawImage(f,a*f.width,Math.ceil(.03*f.height),f.width/4,f.height*.94,-20+10*k,-13+sin(4*a+u)*1.3,10.45,26)}
  box(-19,-12,38,5,'#ffffff27')
  line(-18,14,18,14,'#ffefca',1.1);pop();pop()
 }
}
function railRoad(){
 let on=charge>.12,co=on?teal:hot
 box(-370,-13,740,156,'#25304a',edge,6,46)
 box(-358,-3,716,135,'#7b8fab',K,4,42)
 box(-348,2,696,120,'#0b192f',K,4,40)
 for(let j=-5;j<=5;j++){
  let x=j*60;metal(x-29,3,58,109,'#384961','#60789d','#151a32',1)
  for(let h of [35,42,49])box(x-21,h,42,3,'#1f2b40')
  if(j%2===0){box(x-20,14,40,5,co);glow(x,30,57,co,.27)}
 }
 pipe(-311,58,624,6)
 for(let j of [-1,1]){fan(j*307,76,29,on?4.9:.59);ladder(j*251,1,98)}
 for(let i=-16;i<=16;i++)box(i*20-6,111,12,7,steel)
 line(-317,106,317,106,ice,4)
 let pos=late()?move(87.2,93.6):(.5+.43*sin(T*1.2-.63))*(1-move(29,32))+move(35,40)
 let xx=-165+pos*390
 ensign('pl',-297,31,36);ensign('ng',294,31,36);body('pl',-281+22*cos(T*3.03),102,22,1,1,.52)
 body('ng',277+17*sin(T*2.63),102,22,-1,1,.42)
 push(xx,85+.9*sin(32*T))
 for(let x of [-114,-36,3,41]){
  push(x,8,xx*.091);dot(0,0,13,navy,K,3);dot(0,0,7,'#9eacc9');line(-6,0,6,0,light,2);pop()
 }
 metal(-134,-7,191,14,'#f0bb53');stripe(-129,-4,177,8)
 let lift=late()?move(85,87):1
 push(-80,-32-24*(1-lift))
 metal(-46,-24,92,50,steel,ice,K,3,8)
 powerbar(-41,-19,82,39,6,late()?'#3dfff2':'#ffae32')
 poly([-2,-17,-15,2,-3,2,-5,17,12,-5,2,-5,7,-17],gold,K,2)
 glow(0,0,60,late()?teal:gold,.37);pop()
 if(late()&&T<87)for(let x of [-114,-45])line(x,-75,x,-50-24*(1-lift),ice,4)
 body('br',19,-4,23,1,1);ensign('br',-20,-12,31);metal(30,-25,25,21,gold);lampLED(55,-14,white,4)
 pop()
 if(late()&&T>93.6){
  for(let j=0;j<13;j++){let p=move(93.6+.087*j,93.76+.087*j);if(p>0)lampLED(149-max(0,j-3)*16,52-min(j,3)*14,teal,4*p)}
 }
}
function legs(){
 let b=late()?1:move(.17,6.32)
 for(let i of [-2,-1,0,1,2]){
  let x=i*226,h=(i===0||abs(i)===1?31+200*(late()?1:move(1.2,5.4)):31*b)
  let q=T*25+i*8,force=jetForce*(1-(late()?pulse(79,81,94,96):pulse(29.2,29.8,40.4,41.2))*(i===2?1:.18))*(1-.084*sin(q))
  metal(x-51,-17,102,h+16,'#7f8da3','#bcdcee','#38364f',3,9)
  push(x,h-4)
  poly([-33,-11,33,-11,43,25,-43,25],hor(-43,86,'#303553','#8493a8','#243456','#9daebe','#1b2b4e'),K,4)
  for(let j=-3;j<=3;j++)line(j*9,-6,j*11,21,ice,2)
  metal(-46,16,92,13,steel);box(-35,28,70,7,force>.1?teal:'#24273a',K,2)
  if(force>.001){
    let l=force*(205+70*rand(F+i*32))
    lite(0,l*.45,84,teal,.6*force,l*1.05);thruster(0,30,PI/2,l*1.28,92,min(1,force*1.6));for(let j=0;j<4;j++){const e=(T*2.4+j/4+i*.3)%1;puff(9*sin(j*5+T*3),40+l*(.7+.75*e),20+54*e,j,.24*(1-e)*force)}
    lampLED(0,32,teal,14)
  }
  pop()
 }
}
function spire(){
 let rise=move(.26,3.43),a=-256-rise*82
 for(let d of [-1,1]){
  let x=56*d
  truss(x,-16,d*42,a,21,ice);line(x,-37,d*50,a,navy,10);line(x,-37,d*50,a,ice,5)
  metal(d*63-19,-109,38,108,'#62a2bc');stripe(d*63-17,-56,34,14)
 }
 poly([-51,-11,-33,a,33,a,51,-11],hor(-50,100,'#606a8c','#dfecff','#fffef1','#afc6e1','#4d608c'),K,4)
 for(let j=0;j<9;j++){
  let y=-34-j*30*rise-j*4
  box(-27,y,54,12,'#1b2752',K,2,3)
  let ok=charge>.1&&(j<floor(charge*9.4)||!late())
  box(-22,y+3,44,6,ok?cyan:'#f87a37');if(ok)glow(0,y+5,43,teal,.47,14)
 }
 if(!late()&&T<4.37||late()&&T<3.49)for(let d of [-1,1])sparks(d*37,a+23,T,14,.79,d===1)
 plate(-97,a+13,194,67);glass(-85,a+23,170,46,charge>.05?teal:hot)
 body('co',27,a+67,23,1,2)
 ensign('co',-41,a+46,47);globe(0,-166,26)
 wall(-108,a+4,216,14);stripe(-75,a+7,150,8)
 metal(-36,a-15,72,23,'#80b4db')
 let target=bossPoint(T)
 let pp=project(0,a-24)
 let ang=late()?clamp(atan2(target[1]-pp[1],target[0]-pp[0])-pose.a,-.7,.62):-.26-1.3*move(53,59)+.31*move(71,76)
 if(late()&&T>=51){
  let f=move(54,60),g=move(59.6,65.4),rr=move(65.8,67),fold=move(67,70)
  let X=-237*(1-f)+7*sin(4*T)*(1-f),h=-566+g*(a+542)
  let by=-672+343*fold,bx=X-261*fold
  push();alpha(move(51,52));truss(-266,-70,-266,by,31);truss(-366,by,70-288*fold,by,27)
  metal(-367,by-12,69,63,gold);stripe(-363,by+27,61,11)
  plate(-304,by-19,75,66,gold);glass(-300,by-14,67,52)
  body('jp',-266,by+36,21,1,1);ensign('jp',-328,by+24,44)
  let hook=h-63-147*rr+279*fold
  for(let z of [-1,1]){
   line(bx+z*9,by,bx+z*9,hook,K,4)
   if(rr<1)line(bx+z*8,hook,bx+z*(8+39*(1-rr)),hook+42*(1-rr),ice,3.3)
  }
  metal(bx-22,by-11,44,24,gold);metal(bx-16,hook-5,32,12,gold)
  pop()
  let kick=0;for(let s of salvos)kick+=26*pulse(s,s+.063,s+.09,s+.35)
  push(X,h,ang*move(65.5,68),1.22);alpha(move(51,52))
  rail(0,0,0,kick);ensign('vn',14-kick,-1,37)
  if(T>=64.6){push();alpha(move(64.6,65.4));metal(-46,-38,47,27,navy);operator('vn',-26,-47,21,1,T-(salvos.filter(a=>a<T).at(-1)??-9));metal(-55,-33,58,10,'#748cb4');pop()}
  for(let j=0;j<5;j++){let u=48+j*22-kick;ring(u,0,10,edge,8,35);ring(u,0,10,charge>.03?cyan:hot,4,35);if(charge>.5)lampLED(u,31,teal,4)}
  for(let d of [-1,1]){metal(56-kick,22*d-3,78,7,'#63c1f1');box(70-kick,22*d-2,62,3,charge>.12?cyan:hot)}
  pop()
  if(T>65.15&&T<67.08)sparks(0,h+15,T,28,1.36,true)
  if(T>93.6&&T<95.2)for(let j=0;j<20;j++){
    let t=move(93.6+.044*j,93.8+.044*j)
    if(t>.01)lampLED(5,-17*j-11,teal,t*8)
  }
 }else{
  push(0,a-23,ang)
  for(let j of [-1,1]){
    let x=18+j*.4
    poly([-16,j*3,51,j*5,145,j*20,124,j*31,29,j*24,-22,j*18],vert(-25,50,ice,'#4b78a5',white),K,3)
    line(24,14*j,123,24*j,cyan,4)
    metal(44,j*14-8,36,16,gold);stripe(48,j*14-5,28,10)
  }
  dot(0,0,27,'#627696',K,4);dot(0,0,18,'#0a2541',K,2);ensign(late()?'vn':'ph',3,0,39)
  let pow=late()?0:move(53,58)*(1-move(69,70))
  if(pow>0){
   glow(138,0,160,teal,pow*.77)
   dot(132,0,15*pow,white)
   for(let d of [-1,1]){ring(145,0,(43+d*9)*pow,d>0?white:cyan,3,(67+8*d)*pow)}
   if(T>60.1)poly([103,0,158,-29,154+153*move(60,65),0,158,29],hor(130,178,'#ffffffca','#4ef7ffba','#ffffff'),cyan,3)
  }
  pop()
  push(-47,a-42)
  metal(-28,2,55,31,navy,ice,K,3,6)
  operator(late()?'vn':'ph',0,-11,23,1)
  metal(-33,6,56,12,'#70829a')
  stripe(-29,8,49,6)
  pop()
 }
}

function dish(x,y,d){
 push(x,y,.46*d+.13*sin(T*2))
 metal(-4,-4,8,47)
 c.beginPath();c.arc(0,-29,39,.05,PI-.05);paint('#e9f5ff',K,3)
 line(0,7,0,-42,K,4);lampLED(0,-43,pink,4)
 pop()
}
function block(x,y,w,h,type){
 plate(x,y,w,h)
 metal(x-7,y-9,w+14,13,'#55709b');stripe(x-3,y-7,w+6,8)
 glass(x+7,y+10,w-14,22)
 for(let u of [x+3,x+w-15]){metal(u,y+37,11,h-43,'#8696af')}
 if(type===0){
  glass(x+18,y+40,w-36,h-42)
  for(let j=0;j<3;j++){let u=x+30+j*32;metal(u,y+49,22,h-60,'#d67634');stripe(u,y+58,22,10)}
 }else if(type===1){
  for(let j=0;j<3;j++){let z=y+41+j*18;box(x+22,z,w-44,13,navy);box(x+27,z+2,w-57,9,'#fb6759');box(x+34,z+2,11,8,snow)}
 }else{fan(x+w*.5,y+h*.66,min(27,w*.32),T<11?6:3)}
}
function outpost(d){
 push(0,0,0,d,1)
 for(let i=0;i<3;i++){let X=133+116*i;truss(X,-5,X,-160,21,'#cadff0');plate(X-23,-31,46,26)}
 pipe(87,-54,423);wire(121,-158,358,-147,90,K,4);wire(141,-155,434,-101,63,K,3)
 block(90,-110,136,102,d<0?0:1);block(307,-96,100,88,2)
 glass(232,-111,58,85);line(258,-100,258,-31,white,3)
 let lift=(sin(T*1.73+3*d)+1)*.5
 body(d===1?'tr':'it',258,-31-72*lift,18,1,1)
 metal(230,-30-72*lift,57,10,gold);ensign(d===1?'tr':'it',258,-23-72*lift,26,d,true)
 metal(72,-177,365,18,'#b1c5e1');stripe(80,-173,348,9)

 for(let i=0;i<6;i++)lampLED(89+i*61,-152,charge<.13?hot:teal,3.5)
 if(d===1)bayBack()
 else {
   plate(401,-130,148,119);glass(411,-119,128,100)
   fan(508,-72,32);ensign('eg',510,-113,36,-1);body('eg',449+sin(T*3)*12,-19,24,-1,1,.41)
   ensign(late()?'us':'de',171,-104,34,-1);body(late()?'us':'de',158+38*sin(2.2*T),-9,19,1,1,.59)
 }
 let evt=gunInfo(d)
 wall(562,-43,103,24)
 push(592,-65,evt.a,.76)
 metal(-29,-26,72,49,'#7f90ba');dot(1,0,19,navy,K,2);bolt(1,0,9)
 for(let i=-1;i<=1;i++)metal(24,11*i-4,80,9,'#cedcec')
 stripe(59,-18,20,36)
 if(T-evt.t<.06)flash(105,0,0,1)
 pop()
 // Pylons at the ends of the flag ropes
 let x=574
 poly([x-33,0,x-16,-123,x+16,-123,x+33,0],hor(x-27,55,'#7c8aa9','#ffffff','#d7e9ee','#7081a4'),K,3)
 box(x-30,-29,60,18,navy);stripe(x-26,-24,52,9)
 dot(x,-69,13,'#324165',K,3);lampLED(x,-69,cyan,7)
 plate(x-31,-131,62,16,gold);line(x,-135,x,-298,K,6);line(x,-135,x,-298,ice,2.2);lampLED(x,-299,hot,6)
 lampLED(x,-132,shield>.2?cyan:gold,7)
 let flank=d===1?'se':'za'
 operator(flank,606,-100,22,d,T-evt.t)
 ensign(flank,603,-65,38,d)
 
 pop()
}
function dome(){
 if(shield<.004)return
 let b=bank[L]
 if(!b.grid)b.grid=cache(1350,584,()=>{
  c.save();c.beginPath();c.ellipse(0,0,658,552,0,PI,TAU);c.closePath();paint(vert(-536,545,'#e6ffff65','#63e7ff19','#a6fbff11'));c.clip()
  for(let j=0;j<=14;j++)for(let i=-18;i<=18;i++){
   let p=[],x=i*43.3+(j%2)*21.65,y=-j*37.5
   if(y> -347&&abs(x)<445)continue
   for(let a=0;a<=6;a++)p.push(x+25*sin(a*PI/3),y+25*cos(a*PI/3))
   pathL(p,'#e9ffff48',1.25)
  }
  pop()
  for(let [r,co,w] of [[663,'#66f6ff52',12],[658,'#fffafa',4],[651,'#a8edff',2]]){
   c.beginPath();c.ellipse(0,0,r,r*.84,0,PI,TAU);paint(null,co,w)
  }
 },-675,-574)
 push();alpha(.87*shield);c.drawImage(b.grid,-675,-574);pop()
 for(let i=0;i<8;i++){let a=PI+((T*.116+.125*i)%1)*PI;lampLED(658*cos(a),553*sin(a),white,4)}
}
function station(){
 push(pose.x,pose.y,pose.a,pose.s)
 dome()
 legs();flyHull();railRoad()
 plate(-660,-14,1320,23);stripe(-645,-10,1290,10)
 for(let x=-600;x<=600;x+=120)lampLED(x,5,jetForce>.5?teal:gold,4)
 let mast=-488-48*(move(.26,3.43))
 line(-3,-238,-3,mast,edge,7);line(-3,-238,-3,mast,ice,3);lampLED(-3,mast,hot,5.7)
 for(const d of [-1,1]){line(d*574,-130,d*574,-298,K,6);line(d*574,-130,d*574,-298,ice,2.2);lampLED(d*574,-299,hot,6)}
 fortSolid();spire();fortKeep();riders()
 if(!late()&&T<5||late()&&T<5.22)sparks(78,-183,T,15,.58,true)
 extraKit();pop();let points=batteries();push(pose.x,pose.y,pose.a,pose.s);wingCable();pop();return points
}



const salvos=[71.2,75.3,116.4,119.8,124.25], reds=[18.2,24.3,29.2,34.5,41.9,47.2,54.16,61.3,65.5],vio='#c434ff'
const fleet='us vn id jp kr de gb br mx fr it ca au in eg tr ph ar co se pl ng za th sa'.split(' ')
async function load(){
 const png=["rubble", "claw", "drill", "head", "torso", "jaw", "rocket", "sm0", "sm1", "ex0", "ex1", "ex2", "ex3", "z00", "z01", "z02", "z03", "z04", "z05", "z10", "z11", "z12", "z13", "z14", "z15", "z20", "z21", "z22", "z23", "z24", "z25"], images=[["ag0",0,22362],["ag1",22362,28544],["ag10",50906,26650],["ag11",77556,25942],["ag12",103498,23826],["ag13",127324,27056],["ag14",154380,32596],["ag15",186976,23834],["ag16",210810,34184],["ag17",244994,38704],["ag2",283698,23580],["ag3",307278,25066],["ag4",332344,27834],["ag5",360178,26182],["ag6",386360,22720],["ag7",409080,28180],["ag8",437260,28746],["ag9",466006,32922],["as0",498928,46390],["as1",545318,40816],["as10",586134,47168],["as11",633302,48686],["as12",681988,41234],["as13",723222,50708],["as14",773930,37006],["as15",810936,47932],["as16",858868,53548],["as17",912416,54610],["as18",967026,35196],["as19",1002222,44092],["as2",1046314,39250],["as20",1085564,43700],["as21",1129264,47202],["as22",1176466,42648],["as23",1219114,43510],["as24",1262624,47012],["as3",1309636,39074],["as4",1348710,50694],["as5",1399404,44444],["as6",1443848,58270],["as7",1502118,53960],["as8",1556078,46506],["as9",1602584,35932],["az0",1638516,22870],["az1",1661386,19134],["az10",1680520,32186],["az11",1712706,26388],["az12",1739094,25000],["az13",1764094,29526],["az14",1793620,37602],["az15",1831222,24770],["az2",1855992,19442],["az3",1875434,25156],["az4",1900590,31040],["az5",1931630,31584],["az6",1963214,24632],["az7",1987846,34134],["az8",2021980,26658],["az9",2048638,26816],["bosses",2075454,798002]]
 async function decode(id,src,dst,flag=false){
  const pic=new Image();pic.src=src;await pic.decode()
  if(flag){let surface=createCanvas(240,180);surface.getContext('2d').drawImage(pic,0,0,240,180);dst[id]=surface}
  else dst[id]=pic
 }
 const art=fetch('moon/sprites.bin').then(async r=>{
  if(!r.ok)throw Error('Không tải được đồ họa Mặt Trăng')
  let raw=await r.blob()
  await Promise.all(images.map(async ([key,offset,n])=>{
   const url=URL.createObjectURL(raw.slice(offset,offset+n,'image/webp'))
   try{await decode(key,url,I)}finally{URL.revokeObjectURL(url)}
  }))
 })
 await Promise.all([art,document.fonts.load('32px Heavy'),...png.map(k=>decode(k,'bunker/p/'+k+'.png',I)),...names.map(n=>decode(n,'bunker/fl/'+n+'.svg',flags,true))])
 init()
}
function poseAt(t){
 let p=(a,b)=>E(a,b,t),w=(a,b,c,d)=>p(a,b)-p(c,d)
 if(!late()){
  let fly=p(8.8,13),bank=w(57,64,69.2,73.7),drag=w(26,32,42,52)
  return {x:925-293*fly+78*drag-125*w(55,62,64,68.92)+363*w(65.2,69,69.16,74.5),y:875-209*fly+fly*21*sin(t*1.6)+drag*137-87*bank,a:fly*.043*sin(t*1.38)+.151*drag+.886*bank-.12*w(54,57,57.3,60),s:1-.181*fly-.069*bank}
 }
 let pull=w(25,34,34.8,40),fall=w(78.96,86,94,101),end=p(126,133)
 return {x:632-72*p(0,9)+167*pull-45*fall+240*end,y:661+143*end+23*sin(t*1.29)+pull*23+fall*139+41*w(50,54,68,72),a:-.076+.034*sin(t*1.61)+.18*fall+pull*.166,s:.819-.093*p(0,11)+.06*end}
}
function bossPose(t){
 if(late())return {x:1624-145*E(3,15,t)-52*(E(25,33,t)-E(35,40,t))+115*(E(35,40,t)-E(47,53,t))+63*sin(.47*t),y:1190-679*E(0,12,t)+472*(1-E(0,4.1,t))+44*sin(t*.85),a:.071*sin(.49*t),s:.77+.255*E(2,15,t)+.094*sin(.32*t)}
 let hit=E(69,71.4,t),k=E(66,69,t),[x,y]=project(0,-668,69)
 return {x:mix(2300-845*E(11,18,t)-156*(E(21,27,t)-E(48,56,t))+64*cos(t*1.38),x+39,k)+177*hit,y:mix(347+62*sin(t*1.53)+101*(E(21,32,t)-E(45,58,t)),y+28,k)+270*hit,a:.102*sin(t*1.64)+1.09*hit,s:1.34+.093*cos(t*1.32)}
}
function bossPoint(t,x=0,y=0){let b=bossPose(t);return [b.x+b.s*(x*cos(b.a)-y*sin(b.a)),b.y+b.s*(x*sin(b.a)+y*cos(b.a))]}
let cuts=[44.2,48.3,52.48],grabs=[22,25,29]
function tether(i,j,t){
 let [x,y]=bossPoint(t,146,95),[u,v]=project([592,278,453][i],[15,-180,38][i],t)
 let a=E(grabs[i]-1.42,grabs[i],t),q=j/23
 let X=mix(x,u,a*q),Y=mix(y,v,a*q)+sin(q*PI)*((i===1?-85:112)+36*sin(t*4+q*6+i*2.1))
 if(t>cuts[i]){let k=E(cuts[i],cuts[i]+1.21,t);if(j<=13){X+=k*(x-X);Y+=k*(y-Y)}else{Y+=k*511;X-=110*k}}
 return [X,Y]
}
function cables(){
 for(let i=0;i<3;i++){
  if(T<grabs[i]-1.42||T>cuts[i]+1.31)continue
  let last=tether(i,0,T)
  for(let j=1;j<=23;j++){
    let v=tether(i,j,T)
    if(j!==14||T<cuts[i]){
     line(...last,...v,K,25);line(...last,...v,'#887395',17);dot(...v,10,'#493551',K,2);dot(...v,5,j%3===0?pink:gold)
    }
    last=v
  }
  spr('claw',...last,86,83,.5+sin(T)*.22)
  blast(...tether(i,23,grabs[i]),T-grabs[i],98)
  let mid=tether(i,13,T)
  if(T>40&&T<cuts[i]){ring(...mid,31+5*cos(T*10),gold,4);lampLED(...mid,hot,9)}
  if(T>cuts[i]-.59&&T<cuts[i]+.04)energy(...flight([3,2,1][i],T),...mid,T-cuts[i]+.59,.64,[pink,cyan,gold][i],.87)
  let spot=tether(i,13,cuts[i]);blast(...spot,T-cuts[i],112);streaks(...spot,T-cuts[i],1.3,gold)
 }
}
function villain(){
 let b=bossPose(T)
 if(late()){moon(b);return}
 if(T<10||T>74)return
 push(b.x,b.y,b.a,b.s);alpha(1-move(70.3,73))
 reaper();pop()
 if(T>=69){
  let [x,y]=project(0,-668,69);shock(x,y,T-69,570,teal)
  for(let j=0;j<28;j++){
   let t=69+.117*j,p=bossPoint(t,rand(j)*254-63,rand(j+81)*281-146),q=T-t
   if(q<0||q>1.86)continue
   blast(...p,q,76+rand(j*7)*125);if(j%3===0)streaks(...p,q,1.4,gold)
   spr(j%2?'rubble':'claw',p[0]-q*354*rand(j),p[1]-217*q+381*q*q,72,0,q*6)
  }
 }
}
function reaper(){
 let reach=0
 for(let a of reds)reach+=pulse(a-.82,a+.04,a+.28,a+.88)
 for(let i=0;i<7;i++){
  let d=i%2?1:-1,s=97+i*10,rot=i/7*PI
  let last=[186,17]
  for(let j=1;j<=11;j++){
   let f=j/11
   let ex=182+f*(174*cos(rot)+74*sin(5*f+T*3+i*3))-reach*f*f*(i===6?355:138)
   let ey=17+f*(196+i*18+35*sin(3*T+i)-106*reach*(i===6))+sin(f*PI*2+i+T)*41*f
   let w=31-16*f
   line(...last,ex,ey,K,w+6);line(...last,ex,ey,'#625375',w)
   dot(ex,ey,w*.54,'#2d2a4d',K,2.3);dot(ex,ey,w*.27,j%3===0?pink:'#bdc4dd')
   last=[ex,ey]
  }
  spr(i%2?'drill':'claw',last[0]-12,last[1]+18,75,77,.2+.52*sin(T*3+i)+reach)
 }
 for(let d of [-1,1]){
  push(187,-20,d*(.18+.21*sin(3*T)),1,d)
  poly([0,34,132,63,364,180,282,82,375,93,303,32,190,-5,16,-9],vert(20,140,'#17172f','#524278','#8f3b7f','#f36fb4'),K,6)
  poly([119,22,253,83,313,135,262,80,293,73,248,51],'#321947',K,4)
  line(154,29,260,62,pink,6);pop()
 }
 spr('torso',168,0,319,309,-.18)
 let q=.18*sin(5*T)+.23*reach
 spr('jaw',25,90,192,151,-.35-q)
 spr('head',34,-70,268,296,.04)
 for(let i=0;i<2;i++){let x=-34+67*i;lampLED(x,-4-7*i,'#ff0268',19);ring(x,-4-7*i,25,'#ff318e',3)}
 push(46,-51);glow(0,0,77,pink,.56);poly([-9,1,1,-19,13,0,0,19],pink,'#ffcaca',2);pop()
}

const waves=[13.5,19.7,24.36,30.1,36.3,45.9,53.8,58.1,63.96,69.25,78.94,83.6,89.1,97.5,100.4,105,108.7,111.9,114.6,118.1,121.1]
const rocks=['#48406d','#685988','#847ca0','#a492bc','#c7b4d3','#d5cde5']
function chunk(x,y,r,seed,rot=0){
 push(x,y,rot,r/60)
 let a=[]
 for(let i=0;i<8;i++){let b=i*PI/4+seed*2.3,k=40+rand(i+seed*3)*25;a.push(k*cos(b),k*sin(b))}
 poly(a,rocks[2],edge,4)
 for(let i=0;i<8;i++){let j=(i+1)%8;poly([4,-6,a[i*2],a[i*2+1],a[j*2],a[j*2+1]],rocks[clamp(floor(2-a[i*2+1]/28+rand(seed+i)*1.34),0,5)])}
 pathL(a.slice(0,6),'#26203e',3)
 for(let i=0;i<4;i++){let u=rand(i+seed*51)*40-20,v=rand(i*8+seed)*39-25;dot(u,v,6,'#2f244183','#dcc9ed99',1.3,4)}
 pop()
}
function jawLayer(d){
 let art=cache(1010,650,()=>{
   let rim=[]
   for(let j=0;j<=30;j++){
    let a=PI+PI*j/30,r=415+rand(j+d*84)*29;rim.push(cos(a)*r,sin(a)*r)
   }
   let lip=[]
   for(let j=0;j<=20;j++){
    let x=414-j*41.4,y=-114+126*(x/418)**2+35*rand(j+d*134)
    lip.push(x,y,x-19,y+23+rand(j+64)*33)
   }
   let shell=[...rim,...lip]
   poly(shell,vert(-430,452,'#fff9ed','#aba3bd','#55486d','#271d45'),edge,10)
   c.save();c.clip()
   for(let i=0;i<178;i++){
    let x=rand(i+114+d)*884-442,y=rand(i+365+d)*-452
    let a=rand(i+819)*34,r=a+4
    dot(x,y+4,r,'#fff9ff73',null,0,r*.64)
    dot(x,y,r,'#30244e62',null,0,r*.69)
    dot(x+r*.13,y+3,r*.78,'#b9aec336',null,0,r*.48)
   }
   for(let i=0;i<11;i++){
    let x=-390+i*77,y=23
    let path=[x,y]
    for(let j=0;j<7;j++){
     x+=53*(rand(139*i+j+66*d)-.5)+x*.049;y-=76;path.push(x,y,x+rand(129*i+j)*58-30,y-21)
    }
    pathL(path,'#241c38',12);pathL(path,i%3?'#483961':'#ec81ff',4)
   }
   pop()
   for(let j=0;j<13;j++){
    let x=-375+j*62,r=rand(j+177*d),y=-104+116*(x/411)**2
    push(x,y,-.43*x/355)
    let tip=43+57*r
    poly([-41,-31,-11,-55,37,-41,27,22,4,tip,-28,17],vert(-48,tip+63,'#817393','#d7cddd','#fff7ff'),edge,5)
    poly([-39,-28,-19,-17,3,tip-8,-25,14],'#483154')
    poly([-14,-47,34,-39,18,-14,4,tip-11,-23,-14],'#9685a9')
    pathL([-18,-35,8,-46,32,-38],'#f5dcff',3);pop()
   }
   pathL(rim,'#ddd1f6',4)
 },-505,-504)
 return art
}
function moon(b){
 if(T>130)return
 let r=bank[15];if(!r.mouth)r.mouth=[jawLayer(1),jawLayer(-1)]
 let death=move(125.1,129.1),open=.3*move(4,13)+.31*pulse(23,29,47,53)+.72*move(112,122)+.071*sin(2.5*T)
 push(b.x,b.y,b.a,b.s);alpha(1-death)
 glow(0,0,621,vio,.82);dot(0,0,398,'#180c2b',edge,9)
 for(let i=0;i<20;i++){
  push(0,0,i*PI/10+.09*T)
  poly([103,-3,348,-88,420,-56,369,-42,426,0,118,26],hor(99,328,'#390f69','#502375','#190b36'),edge,3)
  pop()
 }
 let core=66+13*sin(T*4)+34*move(114,123)
 glow(0,0,core*2.85,'#ec16ff',.94);lampLED(0,0,'#f950ff',core*.88)
 for(let i=0;i<4;i++){
   push(0,0,T*(i%2?1:-1)*1.15+i*2.5)
   ring(0,0,core+21+i*13,i%2?'#ffacfe':'#dc3efa',4,core*.49)
   dot(core+22+i*13,0,7,white);pop()
 }
 for(let d of [-1,1]){
  let y=(21+149*open+171*death)*d
  push(0,y,.053*d*sin(T)+d*.5*death,1,-d)
  c.drawImage(r.mouth[d===1?1:0],-505,-504)
  if(d===-1)for(let v of [-1,1]){
   push(165*v,-197,-v*.36,v,1)
   let s=1-.84*pulse(71.29,71.46,71.51,72.02)
   dot(0,0,102,'#241630',edge,6,67*s);glow(0,0,144,vio,.86,105*s)
   dot(0,0,73,'#a021f2','#ff95ff',4,43*s);dot(0,0,42,'#ff73fb',null,0,36*s)
   dot(-11,0,17,white,null,0,32*s);dot(22,-17,10,white)
   poly([-102,-75,-17,-87,93,-102,117,-69,22,-52,-101,-17],vert(-88,72,'#c5bfd2','#5a496c'),edge,7)
   pop()
  }
  pop()
 }
 for(let d of [-1,1]){
  let a=d===-1?116.47:119.87,q=T-a,k=E(0,1.38,q)
  push(-120*k,d*(6+424*k),d*.97*k);alpha((1-k)*move(14,19))
  push(0,0,0,1,d)
  let pts=[-349,0,-294,116,-157,150,-47,136,59,169,226,104,292,3,163,26,81,1,-23,20,-107,2,-196,23,-273,0]
  poly(pts,vert(0,163,'#45205d','#8f6ba1','#d4cae1','#535074'),edge,7)
  pathL(pts.slice(12),'#fb7dfb',6)
  for(let j=0;j<6;j++){
   let x=-293+93*j
   poly([x,30,x+42,81,x+16,117,x-23,87],vert(32,81,'#c4b3ce','#594772','#382356'),edge,4)
   line(x,35,x+33,80,'#bcbcd7',4)
  }
  lampLED(-262,79,vio,15)
  pop();pop()
  if(q>=0&&q<1.16){streaks(-262,d*89,q,1.42,pink,32);blast(-262,d*89,q,154)}
 }
 pop()
 // Fragments follow spirals into the open mouth, reverse on destruction
 if(T>7&&T<126){
  for(let i=0;i<32;i++){
    let f=(T*(.11+.13*rand(i))+rand(i+82))%1,ang=3.14+sin(i*71)*1.61+2*f*f,R=(1-f)*(660+267*rand(72+i))
    let x=b.x+cos(ang)*R,y=b.y+sin(ang)*R
    if(y>1137||x>2010||y< -62)continue
    let sz=(.91+1.21*pulse(25,31,48,56))*(11+rand(i+132)*23)*(1-f**4)
    push();alpha(min(1,f*6)*move(7,10)*(1-move(124,126)))
    line(x,y,x+cos(ang)*sz*2.3,y+sin(ang)*sz*2.3,'#fabaee8c',3)
    chunk(x,y,sz,i,T*1.7+i);pop()
  }
 }
}
function floor15(){
 let z=move(.2,10.4)
 push(0,z*448)
 surface()
 if(T<11){
 for(let i=0;i<14;i++){
  let x=1181,y=929
  for(let j=0;j<9;j++){
   let u=x+(rand(j+i*50)*96+23)*(i%2?-1:1),v=y+rand(i*60+j)*60-12
   line(x,y,u,v,edge,16);line(x,y,u,v,vio,6);x=u;y=v
  }
 }
 glow(1203,933,431,vio,1,167)}
 pop()
 if(T>8){
 push();alpha(.31*move(8,15)+.32*pulse(77,81,93,97));box(-510,-300,3100,1800,'#0d053c');pop()
 }
 if(T>124){
  let b=bossPose(124.4)
  for(let i=0;i<51;i++){
   let q=T-124.41-i*.077
   if(q<=0)continue
   let a=i*2.4,v=78+rand(i)*297,x=b.x+cos(a)*(137+q*v),y=b.y+sin(a)*(146+q*v)+q*q*26
   if(i<35&&x> -95&&y<1184)chunk(x,y,(1.1+rand(i))*34,i,q*3.1)
   if(q<1.35)blast(x,y,q,66+95*rand(i+23))
  }
 }
}



let movie={},controls={},showHook=false
const air=[1,3,2,4,6,7,8,11,12,13,15,17,19,20,23,24,16,18,0,5,9,10,14,21,22]
function which(t){return air.slice(0,late()?(t<99?13:min(25,13+floor((t-99)*1.5))):t<17?9:13)}
function route(i,t){
 let n=air.indexOf(i),r=floor(n/5),col=n%5
 let x=168+col*292+67*r+47*sin(t*.99+n*.64),y=174+r*118+22*sin(t*1.6+n*.65)
 let e=(a,b)=>E(a,b,t),p=(a,b,c,d)=>e(a,b)-e(c,d)
 if(!late()){
   let m=e(10,16),k=t*.65+n*TAU/13,u=p(16,22,34,39)+p(53,59,71,76)
   x=mix(x,117+col*217+56*sin(t+n*.8)+62*r,m);y-=m*r*18
   x=mix(x,578+493*cos(k),u);y=mix(y,332+197*sin(k),u)
   if(n>=9)x-=1250*(1-e(17,20+(n-9)*.4))
   if(i===1||i===2||i===3){
    let z=[3,2,1].indexOf(i),a=cuts[z],d=p(a-2.2,a-1,a+.09,a+1.43)
    x=mix(x,986+sin(t*3)*66,d);y=mix(y,397+z*16+sin(t+1)*39,d)
   }
   let part=p(63,66,70,74);x-=352*part;y-=68*part
 }else{
   let v=p(23,37,46,57)
   x=x*.74+87*v+13*r;y+=v*74
   
   let a=e(98,106),b=p(110,116,125,129)
   // Fleet fans into two attack runs, above and below the dome.
   let f=n%13,newWing=n>=13,floorRow=f%2
   let tx=108+f*84+24*sin(t*.9+i),ty=(newWing?911:154)+floorRow*78+23*cos(t*1.7+i)
   let wait=99+(n-12)/1.5
   if(newWing){
    let join=e(wait,wait+1.94)
    x=mix(-110,tx,join);y=ty-73*sin(join*PI)
   }else{
    x=mix(x,tx,a);y=mix(y,ty,a)
   }
   x+=b*(f*7+14*cos(t*1.9+i))
   y+=b*(newWing?-43:18)*cos(f*.35)
   if(t>=126){
    let h=e(126+col*.26,133.2)
    let endX=r<3?138+col*252:1502+273*(r-3)
    let endY=r<3?154+82*r:184+136*col
    x=mix(x,endX+cos(t*.8+n)*21,h);y=mix(y,endY+11*sin(t*1.4+n),h)
   }
 }
 return [x,y]
}
function squad(front){
 for(let i of which(T)){
  if(front!==(hitPlan[L].some(m=>m.id===i||m.tug===i)||(!late()?[1,2,3].includes(i):[1,2,6,13].includes(i)||T>=98)))continue
  let [x,y]=flight(i,T),[u,v]=flight(i,T-.08)
  let w=late()&&T>=99?110+37*move(129,133):137
  if(!late()&&[3,2,1].includes(i)){let a=cuts[[3,2,1].indexOf(i)];w+=74*pulse(a-2.2,a-1,a+.09,a+1.43)}
  if(specialPlane(i,x,y))continue
  if(x>-100)jet(i,x,y,w,clamp((y-v)*.018,-.43,.43)+.055*sin(T*3+i))
 }
}
function extraKit(){
 // segmented side battery and retractable charge coils
 for(let d of []){
  push(d*362,-103,0,d,1)
  if(d<0){
    for(let j=0;j<5;j++)metal(-20+j*10,-39-7*sin(T*4+j),7,39,'#3f7cde')
    ring(0,-18,29,edge,6);ring(0,-18,25,gold,4)
    for(let j=0;j<8;j++){let a=j*PI/4+T;dot(16*cos(a),-18+16*sin(a),4,gold,K,1)}
  }else{
    metal(-21,-50,42,52,'#486580');for(let j=0;j<5;j++)metal(-29,-51+j*10,58,6,'#ce870e')
    lampLED(0,-53,charge>.1?teal:hot,9)
  }
  pop()
 }
 if(!late()&&T<8){
   for(let d of [-1,1]){
    let h=move(.3,5.6),x=d*(348+104*h),y=119-88*h
    push(x,y);metal(-42,-26,84,23,gold);stripe(-39,-21,78,12);if(h<1)sparks(d*24,-22,T,22,.94,true);pop()
    line(376*d,-6,x,y-14,navy,10);line(376*d,-6,x,y-14,gold,5)
   }
 }
 if(!late()&&T>=29.2&&T<41.4||late()&&T>79&&T<94){
  sparks(445,21,T,14,.81);spr('sm1',443,-5,90,0,T,.65)
 }
}
function gunInfo(d){
 let t=floor(T*6)*.16666667
 return {a:late()?-.32:.19+sin(T*3)*.11,t:!late()&&T<14?t:-5}
}
function courses(){
 let l=late(),e=[],deaths=[],zombies=[]
 function shot(t,dt,x,y,X,Y,kind,power=1){e.push({t,dt,x,y,X,Y,kind,power})}
 if(!l)for(let i=-12;i<91;i++){
  let stop=.154*i,d=i%2?-1:1,x=925+d*(648+rand(78+i)*268),y=834-rand(i)*36
  zombies.push({stop,d,x,i});deaths.push(stop)
  for(let k=0;k<3;k++){
   let t=stop-.18-.061*k,[a,b]=project(668*d,-59,t)
   shot(t,.18,a,b,x+d*k*9,y,d===1?'mg':'blue',k===0?1:.12)
  }
 }
 return {e,deaths,zombies,air:events(),deck:makeDeck(),aim:[]}
}
function ballistics(layer){
 for(let e of B.e){
  let {x,y,X,Y,t,dt,kind,power,d,i}=e,q=T-t
  if(q< -3||q>dt+1.16)continue
  if(kind==='drone'){
   if(layer||q>.02)continue
   let X=x-d*327*q,Y=y+103*sin(q*2.71)
   push(X,Y,.2*sin(q*4),-d,1)
   for(let j of [-1,1]){
    push(-7,0,j*.36*sin(T*14+i),1,j)
    poly([0,2,-37,5,-77,51,-28,31,6,11],vert(0,55,'#6d347e','#d44d83',gold),K,3);pop()
   }
   dot(0,0,24,'#502057',K,4);lampLED(9,0,pink,12);pop();continue
  }
  if(!layer||q<0)continue
  let s=sat(q/dt),a=q-dt
  if(s<1){
   let arc=kind==='rocket'?-202:0,pt=k=>[mix(x,X,k),mix(y,Y,k)+arc*4*k*(1-k)]
   if(q<.067)glow(x,y,49,sun,.88)
   if(kind==='rocket'){
    for(let j=1;j<=9;j++)if(s>j*.018)spr('sm1',...pt(s-j*.018),6+j*2.5,0,j,.58-j*.061)
    push(...pt(s),atan2(Y-y+arc*4*(1-2*s),X-x))
    flash(-18,0,PI,.59);spr('rocket',0,0,16,53,PI/2);pop()
   }else if(kind==='shock'){
    let [u,v]=pt(s);push(u,v,atan2(Y-y,X-x));ring(0,0,8,gold,4,11+19*s);glow(0,0,36,gold,.52);pop()
   }else trail(...pt(max(0,s-.146)),...pt(s),5,kind==='blue'?teal:gold)
  }
  if(a>=0&&a<.104)sparks(X,Y,a,7,.71,kind==='blue')
  if(power>=.8)blast(X,Y,a,62*power)
 }
}



let script14=[
[0,'de','Two engines left!'],[2.6,'jp','Hold it steady!'],[5.8,'br','All five online!'],[8.6,'vn','LIFT OFF!'],[11.5,'gb','Look below us!'],[14.2,'fr','That’s no asteroid.'],[16.2,'us','Watch that eye!'],[18.4,'ca','I lost my engine!'],[20.14,'gb','I’ve got you!'],[22.87,'kr','New engine going in!'],[25.81,'ca','Back in the air!'],[27.48,'it','The cables!'],[29.5,'de','We lost an engine!'],[32.3,'br','I need a battery!'],[35.1,'ca','Take mine!'],[37.7,'br','Clear the track!'],[40.7,'in','Power’s back!'],[42.3,'jp','I’ll cut the first one!'],[45.5,'id','Second one’s mine!'],[49.6,'vn','Stay clear!'],[52.85,'jp','We’re free!'],[55.4,'us','Its armor’s too thick!'],[58.1,'vn','Then use the whole base.'],[61.2,'de','You mean… ram it?'],[64,'vn','Full thrust!'],[66.7,'fr','BRACE!'],[70.5,'gb','Did we just do that?'],[73.1,'br','I want a window seat!'],[76.2,'kr','The ground’s moving.']
]
let warn14=[[7.35,'ENGINES READY',1],[27.86,'WE’RE CAUGHT!'],[30.5,'ENGINE FAILURE'],[52.55,'CABLES CUT',1],[77.8,'MOONQUAKE!']]
function badge(txt,k){
 push(960,late()&&T>133?935:176,-.032);c.font='47px Heavy';let w=c.measureText(txt).width+105
 box(-w/2,-42,w,84,k?'#02868e':'#cc1f3b',K,6,15);box(7-w/2,-35,w-14,70,null,ice,2,10);label(txt,0,0,47,white,edge,6);pop()
}
function hud(){
 let l=late(),k=B.deaths.filter(a=>a>0&&a<T).length,rows=l?script15:script14
 push(25,20)
 box(0,0,482,88,vert(0,88,'#29345b','#101633'),ice,3,14)
 box(0,0,94,88,vert(0,88,'#ffe976','#ffad17'),K,3,14)
 label('LEVEL',47,19,19,K,null);label(String(L),47,56,46,white,K,6)
 label(l?'MOON DEVOURER':'ECLIPSE REAPER',115,28,30,white,K,3,'left')
 label('25 / 25 COUNTRIES',116,63,22,cyan,null,0,'left');flagsign('vn',384,48,38,26);flagsign('us',429,48,38,26)
 pop()
 push(1606,21);box(0,0,291,88,'#0d1739ee',ice,3,14)
 label('FLEET',19,23,22,teal,null,0,'left');label(combatCount(T)+' / 25',270,23,25,white,K,3,'right')
 label('POWER',19,64,21,gold,null,0,'left')
 for(let i=0;i<10;i++)box(120+i*15,52,12,24,i<round(charge*10)?(charge<.32?hot:teal):'#434a6b',null,0,2)
 pop()
 if(T>(l?8:14)&&T<(l?129:72)){
  let hp=l?1-.14*move(11,27)-.12*move(52,72)-.17*move(100,116)-.16*move(116,121)-.41*move(124.32,126.3):1-.16*move(15,25)-.1*cuts.reduce((s,a)=>s+move(a,a+.28),0)-.11*move(54,67)-.43*move(69,69.5)
  box(691,28,538,47,'#121730e9',ice,2,12);label('BOSS',740,51,20,white,null)
  for(let i=0;i<35;i++)box(793+12*i,40,10,23,i<round(hp*35)?pink:'#352743')
 }
 for(let [a,t,v] of l?warn15:warn14)if(T>=a&&T<a+1.55){push();alpha(move(a,a+.066)*(1-move(a+1.34,a+1.55)));badge(t,v);pop()}
 if(showLines)for(let j=0;j<rows.length;j++){
  let [a,id,t]=rows[j],end=min(a+2.23,(rows[j+1]?.[0]||200)-.08)
  if(T<a||T>end)continue
  let low=['ca','br','in'].includes(id)
  let [x,y]=project(low?0:({us:400,fr:-395,gb:-240,kr:249,jp:50,de:-183}[id]||36),low?-68:-283)
  let u=960+(x-cam.x)*cam.z,v=540+(y-cam.y)*cam.z
  let r=hitPlan[L].find(m=>T>=m.hit-.16&&T<m.home)
  if(r){u=400;v=915}
  else if(!l&&T<8){u=T<2.55?405:1445;v=924}
  else if(!l&&T<31){u=492;v=958}
  else if(!l&&T>=42&&T<74.5){u=536;v=949}
  else if(l&&T>=67.4&&T<79){u=513;v=930}
  else if(l&&T>13&&T<26){u=505;v=938}
  else if(l&&T>50.6&&T<67.4){u=471;v=900}
  else if(l&&T>98&&T<124.1){u=585;v=726}
  c.font='34px Heavy';let w=c.measureText(t).width+94
  push(clamp(u,34+w*.5,1886-w*.5),clamp(v,287,980));alpha(move(a,a+.072)*(1-move(end-.067,end)))
  poly([-17,16,-4,48,18,16],'#ffdf83',K,4)
  box(-w/2,-32,w,64,vert(-30,65,white,'#fff9cb','#ffdd81'),K,4,19)
  body(id,37-w/2,22,22);label(t,72-w/2,0,34,edge,null,0,'left');pop()
 }
}
function act14(){
 for(let a of reds){
  let q=T-a;if(q<-.84||q>1.2)continue
  let [x,y]=bossPoint(T,-28,-7),p=a===18.2?flight(11,T):a===29.2?project(451,24):project(560,-163)
  let e=E(-.84,0,q)*(1-E(.07,.4,q))
  glow(x,y,168*e,pink,.91);dot(x,y,e*23,white)
  if(q>=0&&q<.43)energy(x,y,...p,q,.43,pink,1.1)
  if(q>.07){blast(...p,q-.07,93);streaks(...p,q-.07,1.21,gold)}
 }
 cables()
 let h=pulse(54,58,69,70.3)
 if(h>0){push(pose.x,pose.y,pose.a,pose.s);for(let j=0;j<2;j++){
   let r=h*(147+j*27);ring(0,-568,r,j?cyan:white,6,r*.39)
   for(let i=0;i<9;i++){let a=i*TAU/9+T*4;lampLED(r*cos(a),-568+r*.39*sin(a),white,5)}
 }pop()}
 if(T>74){
  let k=move(74,79)
  for(let j=0;j<8;j++){
   let x=1370,y=883
   for(let i=0;i<11;i++){let X=x+(rand(i*8+j)*83+23)*(j%2?1:-1)*k,Y=y+(rand(j*219+i)*67-12)*k;line(x,y,X,Y,edge,13*k);line(x,y,X,Y,vio,6*k);x=X;y=Y}
  }
  glow(1349,918,343*k,vio,.83,119*k)
 }
}
function camera(l){
 let target=(x,y,z)=>{cam={x,y,z}}
 target(960,540,1)
 if(l){cam15(target);return}
 let f=pulse(.1,2,5.3,7.7)
 if(f)target(960+f*(-160+380*move(1,5)),540+212*f,1+.51*f)
 if(T>8&&T<13.6){let g=pulse(8,10.1,11.2,13.6);target(960-150*g,540-30*g,1+.22*g)}
 if(T>13.7&&T<17.4){let k=pulse(13.7,15.8,16.7,17.4);target(960+415*k,540-146*k,1+.36*k)}
 if(T>22&&T<30){let k=pulse(22,23.4,28.3,30);target(960+158*k,540+86*k,1+.42*k)}
 if(T>31&&T<42){let k=pulse(31,33.2,40.6,42);target(960+(-356+154*move(35,40))*k,540+209*k,1+1.04*k)}
 if(T>43&&T<53){let k=pulse(43,44,51.4,53);target(960+151*k,540-39*k,1+.27*k)}
 if(T>74.6){let k=move(74.6,80);target(960+234*k,540+256*k,1+.98*k)}
}
function draw(l,f,hide=false){
 L=l;F=f;T=f/60;c=ctx
 B=movie[l]||=courses()
 pose=poseAt(T)
 night=.27*move(11,19)+.36*move(74,80)
 jetForce=.94*move(6.1,10.42)+.16*pulse(63,68,69,70)
 shield=1-pulse(18.3,22,53,58)
 charge=.72+.28*move(0,6)-.93*move(29.1,31)+.93*move(40,42)
 let imp=[8.74,...reds,...grabs,...cuts,69,69.4,70.3,71.1,77.6,79.2]
 if(late())imp=settings15()
 camera(late());trackingShot()
 world()
 let a=imp.reduce((s,t)=>s+shake(t,[69,124.35].includes(t)?23:8),0)
 push(960+sin(F*3.9)*a+handX(),540+cos(F*4.7)*a+handY(),handA(),cam.z*1.008)
 c.translate(-cam.x,-cam.y)
 if(!late())surface();else floor15()
 ballistics(false);groundWar();villain()
 squad(false);let mounts=station();ballistics(true);airBattle();barrage(mounts)
 squad(true);workshop();assistShot()
 if(!late())act14();else act15()
 pop()
 if(!hide){hud();levelCard(l,T,l===14?'ECLIPSE REAPER':'MOON DEVOURER',[]);if(l===14&&T>79.7)wipe(move(79.7,79.98))}
}
module.exports={cv,ready:load,high:f=>draw(14,f),finale:f=>draw(15,f),hook:f=>intro(f),movie}


const script15=[
[.1,'br','Another quake?'],[3.13,'kr','Look under us!'],[6.64,'gb','Are those… teeth?'],[10.2,'us','The moon is alive!'],[13.8,'fr','Shields up!'],[16.4,'de','Hit the shell!'],[20.2,'jp','Nothing gets through.'],[23.3,'ca','Why are we drifting?'],[26.9,'vn','Reverse thrust!'],[30.74,'id','I’m losing control!'],[32.11,'gb','Hang on, Indonesia!'],[34.72,'kr','Bring it in!'],[36.47,'vn','My wing’s hit!'],[38.7,'in','I’ve got you!'],[40.49,'id','I’ll cover the bay!'],[42.41,'kr','Welding the wing!'],[45.19,'kr','You’re clear!'],[46.9,'vn','Thanks, India!'],[49.05,'us','Aim for the teeth!'],[53.2,'de','Bring up the cannon.'],[56,'jp','That thing weighs a ton!'],[59.6,'de','A little to the right.'],[62.63,'jp','Easy…'],[65.78,'de','Bolted down!'],[68.21,'vn','Test shot. Stand back!'],[72.1,'us','It bounced off!'],[74.5,'vn','Try again!'],[77.2,'kr','It’s sending it back!'],[80.04,'ca','Main power’s gone!'],[83,'br','I saved one battery.'],[86.1,'ca','Drop it!'],[88.55,'br','Out of the way!'],[91.5,'in','Straight ahead!'],[94.36,'br','Plugged in!'],[96.81,'vn','Launch every ship.'],[100.15,'ph','Right behind you!'],[103.3,'se','Cover the small ones!'],[107.7,'sa','I see a gap!'],[110.59,'jp','Strike from both sides!'],[113.1,'de','Break those teeth!'],[116.86,'us','Top side clear!'],[120.28,'kr','The core’s exposed!'],[122.46,'vn','EVERYONE, FIRE!'],[127.93,'br','Is everybody here?'],[131.08,'vn','All 25 of us.']
]
let warn15=[[8.31,'MOON DEVOURER'],[25.7,'GRAVITY PULL!'],[48.64,'BOTH BACK IN ACTION',1],[65.31,'ECLIPSE CANNON',1],[79.41,'POWER LOST!'],[95.1,'POWER RESTORED',1],[108.4,'25 SHIPS READY',1],[128.11,'CORE DESTROYED',1],[133.28,'25 / 25  SAVED!',1]]
function settings15(){
 jetForce=.93;shield=.95-pulse(24,26,50,55)*.94-.95*pulse(77,79,94,98)-.52*move(112,119)
 night=.52
 charge=.96-.37*move(25,43)+.4*move(50,67)-.15*move(71,72)-.22*move(75,76)-.61*move(79,80)+.99*move(93.5,96)-.18*move(116,117)-.18*move(119,120)-.56*move(124.3,125.87)+.72*move(128,134)
 return [2,4,7,10,31.3,34,42,50,65.4,93.6,124.35,124.77,125.13,125.6,126.4,...salvos,...waves]
}
function cam15(target){
 let k=(a,b,c,d,x,y,z)=>{let f=pulse(a,b,c,d);if(f)target(960+(x-960)*f,540+(y-540)*f,1+(z-1)*f)}
 k(-2,0,.5,5.7,1194,797,1.98)
 k(8,10.8,12,13.5,1369,526,1.44)
 k(13.65,16.7,19.7,23.6,690,507,1.29)
 k(26,29,31,33,937,431,1.31)
 k(33,36,44,50,1010,461,1.63)
 k(51,54,64,68.7,556,439,1.56)
 k(70,72.5,74.7,76.9,1326,519,1.47)
 k(79,82,84,86,598,786,1.57)
 k(85,87,93.9,96.15,459+207*move(87,93.6),810,2.16)
 k(98,101,103,106,739,546,1.07)
 k(117,119,120,122,1263,505,1.31)
}
function act15(){
 for(let a of waves){
  let q=T-a;if(q< -1.28||q>1.1)continue
  let p=project(a===78.94?449:548,a===78.94?13:-171)
  if(a===30.1)p=flight(2,T)
  if(a===36.3)p=flight(1,T)
  let [x,y]=bossPoint(T,-143,-251)
  let k=E(-1.25,0,q)*(1-E(.12,.47,q));glow(x,y,k*193,vio,.89);dot(x,y,24*k,white)
  if(q>=0&&q<.51)energy(x,y,...p,q,.51,vio,a>77&&a<80?2.08:1.04)
  if(q>.07){blast(...p,q-.07,86);streaks(...p,q-.07,1.08,pink);shock(...p,q-.07,119,gold)}
 }
 for(let a of salvos){
  let q=T-a,fin=a>121,d=fin?2.04:.51
  if(q< -(fin?2.63:1.11)||q>d+1.24)continue
  let [x,y]=project(0,-362),[u,v]=bossPoint(T),r=atan2(v-y,u-x),mx=x+cos(r)*144,my=y+sin(r)*144
  let k=E(fin?-2.63:-1.11,0,q)*(1-E(.12,d,q))
  glow(mx,my,(fin?224:107)*k,teal,.83);dot(mx,my,25*k,white)
  if(q>=0&&q<d){
   let p=fin?[u,v]:bossPoint(T,-286,a===116.4?-147:a===119.8?143:0)
   energy(mx,my,...p,q,d,teal,fin?2.81:1.14)
   if(!fin)for(let j of [-1,1])energy(...p,p[0]-206,p[1]+j*461,q-.065,d,gold,.38)
  }
  if(q>.064){let pp=fin?[u,v]:bossPoint(T,-286,a===116.4?-147:a===119.8?143:0);blast(...pp,q-.064,fin?191:95);shock(...pp,q-.064,fin?548:147,white)}
 }
 if(T>24&&T<51){
  let k=pulse(24,28,47,51),[x,y]=bossPoint(T)
  push();alpha(k*.57)
  for(let i=0;i<41;i++){
   let u=(T*.59+rand(i))%1,h=rand(i+11)*1163-86
   let p=a=>[mix(-250,x,a),mix(h,y,a*a)]
   line(...p(u),...p(u+.069),'#ffa4fcad',2.7)
  }pop()
 }
 if(T>96&&T<105){
  let h=pulse(96,98,103,105)
  for(let d of [-1,1]){
   let [x,y]=project(d*529,-74),[X,Y]=project(d*236,-79)
   energy(x,y,X,Y,(T-96)%1,1,teal,.52*h)
  }
 }
 if(T>121&&T<126.1){
  let [u,v]=bossPoint(T)
  for(let j=0;j<25;j++){
   let t=123+j*.049,p=flight(air[j],T)
   if(T>t&&T<t+1.7){
    let q=T-t
    if(j%4===0||j%4===1)pattern(pilotGun(air[j]),p[0]+41,p[1],u,v,q/1.7,.73)
    else if(q<1.3){let a=(q*.83)%1;trail(mix(p[0],u,a*.84),mix(p[1],v,a*.84),mix(p[0],u,a),mix(p[1],v,a),5,j%2?gold:teal)}
   }
  }
  if(T>124.36){let q=T-124.36;streaks(u,v,q,3.56,teal,65);shock(u,v,q,806,white)}
 }
 if(T>124.25&&T<130){
  let [x,y]=bossPoint(125)
  for(let j=0;j<22;j++){
    let q=T-124.4-j*.144
    if(q<0||q>1.3)continue
    let X=x+cos(2.4*j)*(61+rand(j)*244),Y=y+sin(2.4*j)*(89+rand(j)*251)
    blast(X,Y,q,110+rand(j+29)*151);streaks(X,Y,q,1.55,teal)
  }
  let h=pulse(125.46,125.97,126.05,126.8)
  glow(x,y,1054*h,white,.93);push();alpha(h*.48);box(-100,-100,2280,1400,white);pop()
 }
 if(T>127)for(let j=0;j<11;j++){let q=T-127.7-j*.534;if(q>0&&q<1){let x=195+rand(j+34)*1468,y=152+rand(j+6)*440;streaks(x,y,q,.69,[gold,pink,cyan][j%3],36);glow(x,y,91,sun,1-q)}}
}



function prologue(t,n){
 let age=t-(n===1?4.2:n===9?6.22:8.21)
 let big=n===14
 L=14;T=t;F=round(60*t);cam={x:960,y:540,z:1}
 night=n===1?.06:n===9?.24:.34
 pose={x:960,y:814,a:0,s:1}
 jetForce=big?1:0;shield=0;charge=1;B=movie[14]||=courses()
 world();push(0,-63);surface();pop()
 let shift=big?move(8.21,10.55):0
 let h=big?749-36*shift:805
 let v=sheet(()=>{
  if(n===1){
    push(960,800,0,1.6);stamp('keepS',290,170,keep1Art(230));pole('us',-104,-112,80,50);turret(0,0,-112,132,t%.62,-.16+.12*sin(t*6));pop()
  }else if(n===9){
    push(960,800,0,.98);const l9=L;L=9;fortSolid(530,false);fortKeep();push(-66,-216);truss(0,0,0,-122,20);dish(0,-138,1);pop()
    for(const [q,x,y,,g] of SLOTS)if(q!=='E+'){push(x,-(q==='A'?216:y),0,x<0?-1:1,1);turret(g,0,0,q==='A'?126:104,9,.1*sin(t*2+x));pop()}
    line(0,-216,0,-400,K,6);for(const d of [-1,1]){line(d*600,0,d*600,-250,K,6);wire(0,-400,d*600,-250,26,K,3)}
    for(let i=-8;i<=8;i++){const u=abs(i/8.5);box(i*70-20,mix(-400,-250,u)+26*2*u*(1-u)+4,40,26,K)}
    L=l9;pop()
  }else{
    pose={x:946,y:h-106*shift,a:.41*shift-.036,s:1.03-.11*shift};jetForce=0
    station();jetForce=1
  }
 })
 let mask=1
 if(mask>.001){
  let z=v.getContext('2d')
  z.globalCompositeOperation='source-atop';z.globalAlpha=mask;z.fillStyle='#030719';z.fillRect(0,0,W,H)
 }
 c.save();c.shadowColor=n===1?'#ffdb7a':n===9?'#39faff':'#ff982f';c.shadowBlur=22;c.drawImage(v,0,0);pop()
 if(n===1){
  for(let d of [-1,1])for(let i=0;i<8;i++){
   let x=960+d*(401+i*99-71*age)
   push(x,809,0,d,1);dot(6,3,74,'#241d4650',null,0,14);walker(i,212,71*age);pop()
  }
  {let a=-.16+.12*sin(t*6),p=(t*6)%1;if(F%5<3)flash(905+165*cos(a),520+165*sin(a),a,1.6);trail(905+(190+282*p)*cos(a),520+(190+282*p)*sin(a),905+(255+282*p)*cos(a),520+(255+282*p)*sin(a),6,gold)}
 }else if(n===9){
   for(let j=0;j<5;j++)jet([0,1,3,4,7][j],119+j*384+48*age,218+sin(j+t*2)*40,184,-.12)
 }else{
   for(let j of [-2,-1,0,1,2]){
    let [x,y]=project(226*j,abs(j)===2?58:258)
    push(x,y,pose.a);lite(0,20,84,teal,.7,170);thruster(0,-104,PI/2,350+rand(j+F)*70,104);pop()
   }
 }
 if(mask>.1){push();alpha(mask);label('?',951,n===1?633:601-35*shift,154,n===9?teal:gold,edge,13);pop()}
 let s='LEVEL '+n+' ?'
 label(s,967,117,95,'#100e2c',K,20);label(s,960,109,95,'#ffda44',edge,13)
}
function intro(f){
 let t=f/60
 if(t<2.03){draw(14,round(60*(41.65+t)),true);if(t>.25)badge('CUT THE CABLES!',0)}
 else if(t<4.2){draw(14,round(60*(66.62+(t-2.03)*1.115)),true);if(t<3.78)badge('BRACE!',0)}
 else if(t<10.55)prologue(t,t<6.22?1:t<8.21?9:14)
 else {
  draw(15,round(60*(8.7+(t-10.55)*2)),true)
  push();alpha(.92);box(0,0,1920,1080,'#080422');pop()
  let k=E(10.55,11.7,t)
  for(let d of [-1,1]){
   push(960+347*d,490,-.37*d,1,.12+k*.88)
   glow(0,0,375,vio,.94,198);dot(0,0,183,'#ac31ff','#fbb2ff',8,87);dot(0,0,42,white,null,0,89)
   poly([-211,-108,208,-108,201,-49,-210,-71],'#090420');pop()
  }
  label('LEVEL MAX ?',960,845,118,gold,edge,14)
 }
 if(t>11.68)wipe(E(11.68,11.98,t))
 for(let a of [2.03,4.2,6.22,8.21,10.55]){
  let q=t-a
  if(q>=0&&q<.143){push();alpha((1-q/.143)*.48);box(0,0,W,H,white);pop()}
 }
}

module.exports.cues={script14,script15,warn14,warn15,cuts,grabs,salvos,reds,waves}


const hues=['#ffa41c','#ffcd23','#21faff','#ff4fe6','#fe642b','#ff9416','#ffce46','#9ffc38','#ffe35b','#7ee9ff','#ffb738','#99feff','#ffb527','#ff35d5','#ffc62e','#ff512b','#ff9823','#26f9fa','#64ffb1','#37d4ff','#ff6081','#ff6743','#ffea87','#eb3448','#1bf69d']
const gnames='VULCAN,DONG SON,KRIS,SHURIKEN,TURTLE,PANZER,MORTAR,JUNGLE,CACTUS,TESLA,BALLISTA,CRYO,BOOMERANG,CHAKRA,PYRAMID,FLAK,SEISMIC,ECLIPSE'.split(',')
function impact(g){return [2,9,11,13].includes(g)?.12:[14,17].includes(g)?.35:g===12?.5:1}
function airgun(i){return i<15?i:[15,20,17,18,19,22,21,23,16,24][i-15]}
function pilotGun(i){return i===15?25:i===16?26:i===17?27:i===23?28:airgun(i)}
const bandits=[8,9,15,8,11,9,8,15,9,2,8,9]
function events(){
 let l=late(),attacks=[]
 let end=l?123.8:68.26,rosterCount=Array(25).fill(0)
 for(let j=0;j<1100;j++){
  let t=j*.134+rand(j+673)*.07
  if(t>end)break
  let calm=l?(t<6||t>28&&t<45||t>78&&t<96):t>30&&t<41||t>63
  if(calm&&j%4)continue
  let ids=which(t).filter(i=>!outOfService(i,t)&&flight(i,t)[0]>0)
  if(!ids.length)continue
  let i=ids.sort((a,b)=>rosterCount[a]-rosterCount[b]||rand(a+13*j)-rand(b+13*j))[0]
  rosterCount[i]++
  let [x,y]=flight(i,t),g=pilotGun(i),dur=.47+.2*rand(j+118),hit=t+dur*impact(g)
  let boss=(j%4===0||t>end-7&&j%2===0)&&t>(l?12:17)&&!calm
  let X=max(x+244,(l?949:1095)+rand(j+9)*(l?380:598)),Y=129+rand(j+14)*636
  if(boss)[X,Y]=bossPoint(hit,l?-215:64,(rand(j+49)-.5)*(l?399:226))
  else if(j%3===0)Y=170+rand(j+78)*227
  if(Y>615&&l&&!boss)Y-=151
  if(!boss&&hitPlan[L].some(m=>t>m.hit-1&&t<m.home))Y=153+rand(j+9)*138
  let kind=bandits[j%bandits.length],w=kind===15?103:75+rand(j+88)*34
  attacks.push({i,g,t,dur,hit,x,y,X,Y,boss,kind,w,j})
 }
 return attacks
}
// Mounts use local hull coordinates. Project the muzzle every frame so that
// lasers and bursts stay attached throughout lift-off and the banking turn.
const racks={14:[6,3,0,4,1,15],15:[12,8,11,9,13,2]}
const hardpoints=[[-262,-82],[-385,-174],[-575,-137],[262,-82],[385,-174],[575,-137]]
const hitPlan={
 14:[{id:11,tug:6,hit:18.2,hook:19.92,land:22.55,go:25.91,home:29.1}],
 15:[{id:2,tug:6,hit:30.1,hook:32.16,land:35.02,go:38.05,home:41.13},
     {id:1,tug:13,hit:36.3,hook:38.63,land:41.91,go:45.75,home:49.53}]
}
function outOfService(i,t){
 return hitPlan[L].some(m=>i===m.id&&t>=m.hit-.85&&t<m.go+1.45||i===m.tug&&t>m.hit-.3&&t<m.land+1.4)
}
function combatCount(t){return which(t).length-hitPlan[L].filter(m=>t>=m.hit&&t<m.go+.45).length}
function makeDeck(){
 let out=[]
 for(let [ix,g] of racks[L].entries()){
  let d=ix<3?-1:1
  for(let j=0,t=[.81,.34,.03,.07,1.07,.48][ix];t<(late()?123.4:65.5);j++,t+=(ix<3?2.14:1.64)+.56*rand(j+ix*192)){
   if(!late()&&(t>29&&t<41&&j%3!==0||t>60&&d<0)||late()&&(t>78.55&&t<94.22||t<4.45||t>52&&t<66&&ix===1)) continue
   let dur=[.67,.8,.46,.76,.88,.66,.84,.66,.65,.41,.53,.75,1.08,.51,.67,.61][g]
   let hit=t+impact(g)*dur
   let z=ix*345+j+11,x,y,whichBoss=d>0&&t>(late()?11:16)&&(j%3===0||t>(late()?105:54))
   if(whichBoss)[x,y]=bossPoint(hit,late()?-201:13,(rand(z)-.49)*(late()?392:166))
   else if(d<0){
    let [hx,hy]=project(-575,-132,hit)
    x=clamp(hx-86-rand(z)*236,46,696)
    y=ix===2&&t<9&&!late()?792:clamp(hy-rand(z+87)*318-(ix===0?128:0),154,719)
    if(hx<190)x=32+rand(z)*89
   }else{
    x=1180+rand(z)*506
    y=178+rand(z+1)*339
    if(!late()&&t<11)y+=217
   }
   out.push({ix,d,g,t,dur,x,y,hit,whichBoss,n:bandits[(ix+j*7)%12]})
  }
 }
 return out
}
function batteries(){
 let muzzle=[]
 push(pose.x,pose.y,pose.a,pose.s)
 for(let [i,[x,y]] of hardpoints.entries()){
  let g=racks[L][i],d=i<3?-1:1,h=min(117,147*I['ag'+g].height/I['ag'+g].width)
  let e=B.deck.find(b=>b.ix===i&&b.t+b.dur>T)
  let age=e&&T>=e.t?T-e.t:9
  push(x,y,0,d,1)
  let tall=-147-y
  if(false){
   truss(-46,7,-46,tall,22,'#a4bed4');truss(46,7,46,tall,22,'#a4bed4')
   glass(-33,7,66,tall-6)
   if(tall>52){for(let z=-2;z<=2;z++)box(z*10-3,37,6,22+10*sin(T*4+z),age<.4?gold:teal,K,1)}
  }
  let shots=B.aim[i]??=B.deck.filter(b=>b.ix===i).map(b=>({...b,a:b.t,end:b.t+b.dur})),[gx,gy]=project(x+d*h*.2,y-h*.45)
  let [u,v]=turret(g,0,0,h,age,swing(shots,gx,gy,d,b=>[b.x+(follows(g)&&!b.whichBoss?d*max(0,b.hit-T)*238:0),b.y],pose.a))
  for(let a of [-60,60])lampLED(a,9,age<.22?gold:charge>.1?teal:hot,3.2)
  muzzle.push(project(x+d*(u-7*exp(-age*11)),y+v))
  pop()
 }
 pop()
 return muzzle
}
function service(t){return(hitPlan[L]||[]).find(m=>t>=m.hook-.6&&t<m.go+1.46)}
function padHeight(t){
 let m=service(t)
 return m?E(m.land-.55,m.land+.18,t)-E(m.go-.5,m.go+.03,t):0
}
const deckX=437
function bayBack(){
 let m=service(T),lift=padHeight(T)
 let status=m?T<m.land?hot:T<m.go-.4?gold:'#40ffae':cyan
 push(deckX,0)
 plate(-145,-157,280,148,'#bbcee0')
 box(-131,-144,253,127,vert(-144,127,'#111835','#273551','#68889b'),K,4,7)
 for(let i=-3;i<=3;i++){
  metal(i*33-10,-132,19,114,'#34456a');box(i*33-6,-127,11,84,'#142943')
  box(i*33-3,-119,6,42,status)
 }
 lamp(0,-140,129)
 let deploy=m?pulse(m.hook-.39,m.hook+.64,m.go+.95,m.go+1.43):0
 if(deploy>.001){
   let n=126+deploy*175
   metal(114,-53,n-103,13,'#b6d5e3')
   stripe(117,-50,n-111,8)
   lampLED(n,-53,gold,5)
   line(118,-16,n,-40,edge,9);line(118,-16,n,-40,steel,5)
 }
 for(let d of [-1,1]){
  metal(d*127-8,-142,16,129,'#839fbe')
  lampLED(d*126,-133,status,6)
  metal(d*75-12,-59+27*lift,24,46,'#718198')
 }
 wall(-100,-53+25*lift,200,22);stripe(-93,-49+25*lift,186,12)
 box(-72,-149,144,27,'#102643',K,3,4)
 label('REPAIR',0,-135,21,white,K,2);ensign('kr',-95,-135,35)
 for(let d of [-1,1]){box(54*d-10,-139,20,7,status);box(54*d-3,-146,7,21,status)}
 pop()
}


function flight(i,t){
 let p=route(i,t)
 for(let m of hitPlan[L]){
  let {id,tug,hit,hook,land,go,home}=m
  if((i!==id&&i!==tug)||t<hit-2.5||t>=home)continue
  let h=E(hit-2.5,hit-.15,t),f=E(hook+.06,land,t),a=E(go,go+1.58,t)
  let approach=E(hook+.11,land-.91,t),slide=E(land-1.14,land,t)
  let rollout=E(go,go+.94,t),climb=E(go+.71,go+1.74,t)
  let outside=late()?502:434
  let xx=deckX+outside-(outside-280)*approach-280*slide+rollout*280+climb*103
  let yy=-94+25*padHeight(t)+(-(m.id===1?304:243)+E(hit,hook,t)*113)*(1-approach)-331*climb
  xx+=18*sin(3*t)*(1-approach);yy+=11*sin(4*t)*(1-approach)
  if(i===id&&id===2&&late())xx+=369*(E(go+.48,go+1.19,t)-E(go+1.58,home,t))
  let z=i===id?h-E(go+1.21,home,t):E(hit-.21,hook-.14,t)-E(land-1.22,land+1.43,t)
  if(i===tug){xx-=197-137*approach;yy-=100+129*f}
  let [u,v]=project(xx,yy,t)
  if(late()&&i===13){let bend=E(42.28,43.49,t);p[1]-=89*bend;p[0]-=91*bend}
  return [mix(p[0],u,z),mix(p[1],v,z)]
 }
 let rescue=hitPlan[L].find(m=>t>=m.hit-2.5&&t<=m.home+1.2)
 if(rescue){
   let cover=E(rescue.hit-2.5,rescue.hit,t)-E(rescue.home,rescue.home+1.2,t)
   p[1]=mix(p[1],min(p[1],157+36*(i%4)+22*sin(t*2+i)),cover)
 }
 if(late()&&i===13){let bend=E(43.24,43.62,t)-E(44.46,45.53,t);p[1]-=89*bend;p[0]-=91*bend}
 return p
}
function specialPlane(i,x,y){
 for(let m of hitPlan[L]){
  let {id,tug,hit,hook,land,go,home}=m
  if(i===tug&&T>=hit&&T<land+1.43){
   let k=pulse(hit,hit+.49,land+.15,land+.97)
   let [X,Y]=flight(id,T)
   let stretch=E(hook-.34,hook,T)-E(land-1.31,land-1.03,T)
   if(stretch>0){
    let h=x+47,v=y+6,b=mix(h,X-32,stretch),w=mix(v,Y,stretch)
    wire(h,v,b,w,27,K,9);wire(h,v,b,w,27,gold,4)
    lampLED(b,w,gold,7)
   }
   push(x,y,0,(1-k*2)||.001,1)
   jet(i,0,0,137,.1*sin(4*T));pop()
   return true
  }
  if(i!==id||T<hit||T>=home)continue
  let [u,v]=flight(id,T-.055),done=move(go-.72,go-.34)
  let k=pulse(land-1.6,land-.06,go+.69,home-.58)
  let tilt=.24*(1-move(hook,land))+.08*sin(6*T)*(1-move(hook,land))-.49*pulse(go+.65,go+.96,go+1.38,home)
  let ang=mix(tilt,pose.a,k)+clamp((y-v)*.006,-.33,.33)*(1-k)
  let w=mix(137,159*pose.s,k)
  if(T>go){jet(id,x,y,w,ang);if(T<go+.76)glow(x-w*.46,y,62,teal,.86);return true}
  push(x,y,ang,w/157)
  spr('as'+id,0,0,157);tailMark(id,157)
  if(done<1){
   push();alpha(1-done)
   poly([-65,-16,-22,-7,-32,3,-21,18,-46,10,-65,14],'#271f31',K,2)
   pathL([-56,-11,-41,2,-34,-3,-29,12],hot,4)
   for(let j=0;j<10;j++){
    let a=(j/10+T*1.55)%1,b=1-k*.76
    spr('sm1',-45+a*81*b,-a*76*b,24+a*57*b,0,a*6,(1-a)*b)
   }
   if(T<land){flash(-38,-5,-1.23,.49);sparks(-42,2,T,9,.62)}
   pop()
  }
  pop();return true
 }
 return false
}
function workshop(){
 let m=service(T)
 push(pose.x,pose.y,pose.a,pose.s);c.translate(deckX,0)
 let f=m?pulse(m.land-.03,m.land+.37,m.go-.45,m.go-.07):0
 let progress=m?move(m.land+.28,m.go-.46):0
 for(let d of [-1,1]){
  let x=d*108,y=-119,h=d*(108-22*f),b=-105+30*f
  let tip=d*(93-f*(52+16*sin(T*8+d))),z=-113+(49+6*cos(10*T))*f
  for(let s of [[x,y,h,b],[h,b,tip,z]]){
   line(...s,edge,16);line(...s,gold,10);line(...s,'#ffe9a3',3)
  }
  for(let [i,j] of [[x,y],[h,b],[tip,z]]){
   dot(i,j,9,'#596580',edge,2);bolt(i,j,5)
  }
  if(f>.95){
   sparks(tip,z,T+d,13,.67,true);glow(tip,z,39,cyan,.95)
   dot(tip,z,4+rand(F+d)*4,white)
  }
 }
 if(m&&T>m.land-.25&&T<m.go+.38){
  box(-78,-21,156,19,K,ice,1.6,4)
  for(let i=0;i<12;i++)box(-73+12.35*i,-17,10,11,progress*12>i?progress===1?'#55ff8c':gold:'#344254')
 }
 let w=m?pulse(m.land-1,m.land+.14,m.go-.51,m.go+.62):0
 body('kr',-146+46*w,-12,20,1,1,abs(sin(w*PI)))
 if(w>.04){
  metal(-139+46*w,-41,28,24,'#f29e25');stripe(-137+46*w,-33,24,8)
 }
 pop()
}
function assistShot(){
 for(let m of hitPlan[L]){
  let a=T-m.go-(m.id===2?1.69:1.23)
  if(a<0||a>1.48)continue
  let [x,y]=flight(m.id,T),[u,v]=bossPoint(T,late()?-189:26,late()?48:-15)
  if(a<.71){pattern(pilotGun(m.id),x+52,y,u,v,a/.71,1.12);if(a<.13)flash(x+52,y,atan2(v-y,u-x),.97)}
  let b=a-.71*impact(pilotGun(m.id))
  if(b>=0){blast(u,v,b,94);streaks(u,v,b,1.27,teal)}
 }
}


function trackingShot(){
 let r=hitPlan[L]
 let a=r[0].hit,b=r[r.length-1].home
 let k=pulse(a-3,a-.1,b-.32,b+1)
 if(!k)return
 let x=1090,y=450,z=1.32
 for(let m of r){
  let f=pulse(m.hook-.34,m.land+.02,m.go-.33,m.go+1.54)
  let [u,v]=project(deckX,-84)
  x=mix(x,u-77,f);y=mix(y,v-90,f);z=mix(z,late()?1.74:1.85,f)
 }
 let s=late()?pulse(34.69,35.86,37.37,38.97):0
 if(s){x=mix(x,1015,s);y=mix(y,480,s);z=mix(z,1.48,s)}
 cam={x:mix(cam.x,x,k),y:mix(cam.y,y,k),z:mix(cam.z,z,k)}
}



// Normalized seat and armour centres, measured in each turret's own sprite.
const seats={
 0:['us',.333,.192,.293,.49],
 1:['vn',.311,.232,.284,.555],
 2:['id',.245,.238,.288,.770],
 3:['jp',.359,.229,.285,.516],
 4:['kr',.269,.294,.267,.581],
 6:['gb',.335,.326,.363,.604],
 8:['mx',.344,.294,.34,.613],
 9:['de',.331,.449,.305,.749],
 11:['ca',.54,.425,.536,.685],
 12:['au',.286,.258,.292,.565],
 13:['in',.242,.344,.234,.594],
 15:['fr',.309,.204,.38,.535]
}
const accent={
 vn:'#ec3641',us:'#357df7',gb:'#e03554',kr:'#4186ff',id:'#ff3939',jp:'#f93a57',ca:'#fa3831',
 au:'#477af1',mx:'#16bf82',de:gold,in:'#ff952e',fr:'#4993ff',br:'#58de67',se:gold,za:'#25db89'
}
// Invert the reflection on the left gun deck, never the flag itself.
function ensign(n,x,y,w,d=1,subtle=false) {
 let h=w*.613,p=subtle?1.3:2.6
 push(x,y,0,d,1)
 box(-w/2-p,-h/2-p,w+p*2,h+p*2,subtle?'#d4e7ed':'#fbecc7','#09122a',subtle?1.6:2.8,p)
 c.drawImage(flags[n],-w/2,-h/2,w,h)
 box(-w/2,-h/2,w,h*.27,'#ffffff24')
 if(!subtle)for(let k of [-1,1]){metal(k*(w/2+4)-2,-h*.31,4,h*.62,'#849cb4','#f9fcff','#344560',1)}
 pop()
}
function operator(n,x,y,r,d=1,age=9,cap=0){
 let thump=age<.34?sin(PI*age/.34)*exp(-5*age):0
 let co=accent[n]||cyan
 push(x-2*thump,y+thump*5+1.06*sin(T*3.4+names.indexOf(n)),.035*sin(T*2.71+x)-thump*.115,r/25)
 dot(0,0,28,'#1b2340',K,2)
 dot(0,0,26,'#86dcff')
 // Always show the actual flag, including asymmetric stars and cantons.
 push(0,0,0,d,1)
 c.save();dot(0,0,24.4);c.clip()
 c.drawImage(flags[n],-26.5,-24.5,53,49)
 if(n==='vn'){
  box(-26,-26,52,52,'#e11226')
  let p=[]
  for(let j=0;j<10;j++){let a=j*PI/5-PI/2,R=j%2?5.7:14.2;p.push(-9*d+R*cos(a),1+R*sin(a))}
  poly(p,'#ffec18')
 }
 if(n==='jp'){box(-26,-26,52,52,white);dot(-7*d,1,12.3,'#ce1338')}
 if(n==='in'){box(-26,-26,52,18,'#ff932f');box(-26,-8,52,16,white);box(-26,8,52,18,'#15953d');dot(-8*d,0,7,'#18358b');ring(-8*d,0,4,white,1)}
 dot(0,0,24.5,vert(-24,48,'#ffffff42','#ffffff00','#040e3974'))
 dot(-10*d,-16,8,'#ffffff66',null,0,2.2);pop();pop()
 let blink=(T+names.indexOf(n)*.479)%4.81<.083
 for(let j=0;j<2;j++){
  push(5+13*j,1,j?-.26:.29)
  if(blink)line(-4,1,5,1,K,3.5)
  else{
   dot(0,0,j?5.2:6.4,white,'#0e1328',2.35,j?7.4:8.3)
   line(-6,-7,5,-4,K,2.3)
  }
  pop()
 }
 // Comms helmet, ear cup and boom microphone.
 c.beginPath();c.arc(-1,0,26.6,PI*1.02,PI*1.9);paint(null,'#091329',4.7)
 c.beginPath();c.arc(-1,0,26.6,PI*1.02,PI*1.9);paint(null,'#d2edff',2)
 metal(-30,-7,10,19,'#263953',ice,K,2,4)
 box(-29,-3,6,10,co,K,1,2);wire(-25,8,-1,15,12,K,3.2)
 box(-5,12,11,6,'#414e68',K,1.5,3)
 if(cap===1){
   push(-2,-19,-.085);poly([-33,6,-10,-12,0,-15,11,-11,33,6],vert(-16,23,'#fffa9c','#dea343'),K,2.6)
   for(let i=-2;i<=2;i++)line(i*3,-10,i*12,4,'#b37c37',1)
   dot(0,5,34,'#ffeea1',K,2,2.8);pop()
 }
 if(cap===2){
   push(-2,-20,.07);dot(-4,-1,26,'#677743',K,2.6,8);metal(-14,2,36,5,navy);dot(12,-3,4,gold,K,1.4);pop()
 }
 if(cap===3){
   push(-1,-20,.083);box(-26,-3,51,9,white,K,1.6,3);dot(3,1,4,'#c9102c')
   poly([-23,2,-39,-7,-35,1,-44,6,-29,9],white,K,1.7);pop()
 }
 if(cap===4){
   push(-2,-20,-.16);dot(0,-4,14,gold,K,2,10);dot(0,1,34,'#ffb534',K,2,5);line(-19,2,23,1,'#e6351e',3);pop()
 }
 pop()
}
function manned(g,w,h,age){
 let [n,u,v,a,b]=seats[g]
 let d=L>=14?(racks[L].indexOf(g)<3?-1:1):gunSide
 let x=(u-.5)*w,y=-(1-v)*h
 let r=min(29,max(24,h*.235))
 // Entire mount recoils with the gun. Driver moves independently above the glacis.
 operator(n,x,y-6,r,d,age,({1:1,6:2,3:3,8:4})[g]||0)
 let z=(a-.5)*w,k=-(1-b)*h
 k=max(k,y-6+r+13)
 k=min(-23,k)
 let col=accent[n]||teal
 poly([z-32,k-12,z-24,k-19,z+20,k-19,z+32,k-10,z+28,k+15,z-25,k+15],vert(k-19,34,ice,'#586780',navy),K,2)
 ensign(n,z,k-1,40,d)
 for(let s of [-1,1]){
  box(z+29*s-2,k-6,4,12,col,K,1.3,1)
  line(s*53,-3,s*33,-3,col,4)
 }
}
function globe(x,y,r){
 push(x,y,0,r/30)
 for(let d of [-1,1]){
  push(0,0,0,d,1)
  for(let j=0;j<3;j++){
   let a=-21+13*j
   poly([17,a,80-j*13,a-8,69-j*13,a+4,17,a+14],vert(a-6,19,'#fff994','#ffad16','#b87111'),K,2.6)
  }
  pop()
 }
 dot(0,0,35,'#25335a',K,3);dot(0,0,30,'#0d316c',gold,4)
 dot(0,0,23,'#1288ba',white,2);dot(0,0,12,null,ice,2,23)
 for(let j=-1;j<=1;j++)line(-19,j*11,19,j*11,ice,2)
 poly([-21,-7,-12,-16,-5,-14,-5,-8,-9,-3,-2,0,-4,7,-12,15,-14,5,-18,1],'#8bea90',navy,1)
 poly([1,-13,12,-17,20,-8,13,-4,8,5,3,-1,-1,-3],'#8bea90',navy,1)
 dot(-8,-13,9,'#ffffff55',null,0,4)
 pop()
}
function tailMark(i,w){
 let x=[-.18,-.125,-.13,.015,-.12,-.18,-.18,.09,-.1,-.14,-.06,-.126,-.17,-.09,-.08,-.085,-.09,-.18,-.09,-.135,-.085,-.12,-.118,-.10,-.11][i]
 let y=[.073,.051,.09,.06,.06,.063,.039,.054,.044,.079,.07,.07,.072,.05,.062,.041,.078,.09,.083,.056,.046,.104,.06,.077,.081][i]
 ensign(fleet[i],x*w,y*w,w*.149,1,true)
}


let aims=[],gunSide=1,P,now,count,old,centre,breadth,prime,fx,specials,buildtime,early,roofs,vehicles,total,eventsList,prev,active
Object.assign(seats,{5:['de',.313,.217,.28,.55],7:['br',.32,.3,.37,.59],10:['it',.233,.34,.215,.63],14:['eg',.194,.5,.214,.707],16:['jp',.20,.36,.193,.64],17:['br',.176,.25,.17,.526]})
const secs=[0,22,25,34,26,27,36,28,27,38,29,31,42,35], strength=[0,1,3,5,7,8,11,13,14,17,18,19,22,25],wake=[0,0,1,8,1,1,8,1,1,9,1,1,9,1]
const titles=['','LAST OUTPOST','ROOF RESCUE','CRATER MAW','BROKEN LIFT','SKY PATROL','MAGNET RAY','METEOR STORM','BLACKOUT','BROOD CARRIER','THE BREACH','BLOCKADE','SUN EATER','FAULT LINE']
const mounts=[[],[0],[2,0,1],[2,0,1,16],[6,2,4,5],[6,4,5,7],[8,6,1,10,9],[12,6,9,11,15],[12,6,2,13,15],[3,8,1,14,13,15],[3,6,4,14,13,5],[12,6,4,1,13,15],[12,6,3,1,13,14],[6,3,0,4,1,15]]
const pilots=[[],[],[1,2],[1,2,4],[4,1,3],[7,1,4,3],[4,7,1,8,9],[11,12,7,10],[7,1,11,13],[1,4,16,15,11,8],[17,1,11,7,16],[18,1,7,12,13,17],[19,16,13,1,21,20,3],[1,3,2,4,6,7,8,11,12]]
const bosses=[3,6,9,12],isBoss=()=>bosses.includes(L),top=Y-136
function setup(l){
 L=l;total=secs[L];prime=strength[L];old=strength[L-1]||1;buildtime=-PRE[L]+2.9;early=L<4
 centre=[0,900,960,640,960,960,640,960,960,640,930,930,640,960][L]
 prev=[];roofs=SLOTS.filter(q=>q[3]<=L).map(([slot,x,y,lv,g,id])=>({g,slot,lv,d:x<0?-1:1,x:centre+x*fortS(),y:Y-(slot==='A'?(L<5?112:216):slot==='E+'&&L>10?157:y)*fortS(),h:(slot==='A'?126:slot[0]==='E'?104:slot[0]==='B'?112:104)*(L<3?1.05:fortS()+.06),at:-10,idx:fleet.indexOf(id)}))
 breadth=fortLine()*fortS()
 vehicles=pilots[L];eventsList=[]
 for(let j=0;j<roofs.length+vehicles.length;j++){
  let plane=j>=roofs.length,i=plane?vehicles[j-roofs.length]:j,r=roofs[i],g=plane?pilotGun(i):r.g,d=plane?1:r.d
  let period=(plane?2.19:g===0?.62:1.5+.09*max(0,roofs.length-5))+rand(j+9)*.42
  let a=plane?(i<old?.33:buildtime+1.24)+(j-roofs.length)*.32:max(.04+j*.18,r.at+.14)
  for(let k=0;a<total-.6;k++,a+=period*(.69+rand(k*73+j*9)*.55)){
   let id=j*1101+k*65+L*93
   if(L===1&&a>15.55||L===2&&a>21.4||L===4&&a>22||L===7&&a>24||L===8&&!plane&&a<6.6||L===9&&a>34||L===10&&!plane&&r.slot==='C+'&&a>8&&a<16||L===11&&plane&&i===7&&a>7&&a<19||L===12&&a>36.7||L===13&&a>31)continue
   if(isBoss()&&a>=total-5.85)continue
   let b=isBoss()&&d>0&&a>3.6&&(rand(id+73)<.49||a>total-9||g===16),air=plane||g===15||(L>1&&g!==16&&rand(id+9)<(L===5||L===11?.76:.36))
   let w=air?74+rand(id+8)*41:81+rand(id+4)*30
   let x=centre+d*(breadth+54+rand(id+25)*(early?258:235))
   x=clamp(x,-60,1985)
   if(air)x=plane?1450+rand(id+5)*382:mix(x,centre+d*(breadth+40),.4)
   let y=air?182+rand(id+33)*371:Y-w*.45
   if(L===1)y=Y-w*.46
   let dur=[2,9,13,15].includes(g)?.48:g===12?1.13:.57+rand(id+1)*.34
   let end=a+dur*impact(g)
   eventsList.push({a,dur,end,j,i,g,x,y,d,plane,b,w,id,air,m:air?[8,9,15,2,9,8][floor(rand(id+85)*6)]:[0,1,3,6,7,10,12,13][floor(rand(id+83)*(L<=2?2:8))]})
  }
 }
 if(isBoss())for(let i of [roofs.length-2,roofs.length-1])eventsList.push({a:total-5.75+.28*(i-roofs.length+1),dur:.78,end:total-4.97,j:i,i,g:roofs[i].g,d:1,b:true,id:54,w:50})
 aims=roofs.map((_,j)=>eventsList.filter(e=>e.j===j).sort((p,q)=>p.a-q.a));setupHorde()
}
function room(x,y,w,h,i){
 let id=fleet[i%count],col=charge<.15?hot:teal
 plate(x,y,w,h);box(x+7,y+5,w-14,h-11,vert(y,h,'#0a1c36','#435c81','#1e2a47'),edge,3,5)
 for(let j=0;j<4;j++)line(x+11,y+22+j*24,x+w-10,y+22+j*24,'#6686a8',1.4)
 for(let a of [x+3,x+w-15])metal(a,y+6,12,h-10,'#7990a9')
 if(i%4===0){
   glass(x+21,y+34,w-42,h-54,col)
   for(let j=0;j<3;j++)metal(x+w*.5-35+j*27,y+48,20,h-73,j===1?hot:gold)
 }else if(i%4===1){
   for(let j=-1;j<2;j++){let v=y+44+j*18;metal(x+23,v,w-46,15,'#39425f');box(x+29,v+4,w-58,7,'#fc563c');box(x+39,v+4,13,7,white)}
 }else if(i%4===2){
   fan(x+w*.5,y+h*.55,35,charge*6);lampLED(x+24,y+h*.75,col)
 }else{ladder(x+w*.5,y+4,h-11);let v=y+42+29*sin(T*2);metal(x+23,v,w-46,12);stripe(x+28,v+1,w-56,8)}
 ensign(id,x+34,y+20,32);lampLED(x+w-29,y+16,col,4)
}
function tug(x,y,a,d,n){
 if(a< -2.2||a>1.65)return
 let u=x+105*d*(1-E(-2,-.3,a))+d*380*E(.28,1.65,a),v=y-221-360*(1-E(-2,0,a))-478*E(.21,1.65,a)
 if(a<.32)for(let s of [-1,1])line(u+s*39,v+21,x+s*51,y-63,K,3)
 push(u,v);metal(-69,-9,138,26,'#dd7f24');stripe(-48,3,96,10)
 for(let s of [-1,1]){metal(s*64-13,-17,26,41);flash(s*64,23,1.57,.47+rand(F)*.29)}
 operator(n,0,-17,25,d,7,1);ensign(n,0,9,34);pop()
}
function belly(){
 let w=330+min(4,L)*93,x=centre
 push(x,882,0,w/740,.91)
 box(-370,-8,740,150,'#26304c',K,6,34);box(-357,3,714,124,'#738ba7',K,4,28)
 box(-341,10,682,106,vert(10,106,'#101933','#394f71','#15213d'),K,4,18)
 for(let j=-4;j<=4;j++){metal(j*68-4,12,9,98,'#364969');if(j%2)lampLED(j*68-28,22,charge<.14?hot:teal)}
 for(let j of [-1,1]){ladder(j*295,10,100);fan(j*226,68,33,charge*7)}
 let u=188*sin(T*1.32)*(L===4?move(4,8):1)
 for(let j=0;j<3;j++)line(-310,98+5*j,317,98+5*j,steel,3)
 push(u,91)
 for(let j of [-1,1]){dot(j*51,0,10,navy,K,2);bolt(j*51,0,5)}
 metal(-71,-27,142,23,gold);stripe(-61,-24,118,11)
 for(let k=0;k<3;k++){metal(-58+k*40,-63,35,35,'#d17728');box(-54+k*40,-57,27,22,charge<.12?hot:cyan)}
 pop()
 for(let j of [-1,1])body(fleet[(j<0?1:count-1)%count],-j*143+42*sin(T*2+j),106,26,j,1,1)
 pop()
}
function foundation(){
 if(L>=7){push(centre,Y,0,(breadth+103)/658,(445+L*12)/552);const o=shield;shield*=L===7?1:1;dome();shield=o;pop()}
 return fortress()
}


function planeAt(i,t){
 let j=vehicles.indexOf(i)
 let z=(t*.81+j*2.27),w=early?171:vehicles.length<5?154:134
 let x=254+(j%3)*377+120*sin(z)+32*sin(z*1.72),y=(early?333:185)+((j*71)%143)+floor(j/3)*101+44*cos(z*1.34)+15*sin(t*1.07+j)
 if(i>=old){x=mix(-209,x,E(buildtime-.75,buildtime+1.64,t));y-=126*(1-E(buildtime-.4,buildtime+1.27,t))}
 let a=-.19*sin(z*1.34),bad=false
 if(L===11&&i===7){let k=E(7,12,t)-E(16.7,19,t);x=mix(x,centre+402,k);y=mix(y,818,k);a+=.41*(E(6.88,7.35,t)-E(10,11.94,t));bad=t>=7&&t<14.5}
 return [x,y,w,a,bad]
}
function frameHUD(){
 if(T>-PRE[L]+2.5)scoreBoard(L,titles[L],count,killsNow(),charge)
 if(isBoss()&&T>2&&T<=total-3.9){
  let hp=.94-.13*move(3,7)-.33*move(12,total-11)-.28*move(total-10,total-6)-.2*move(total-5.1,total-4.66)
  box(691,28,538,47,'#121730e9',ice,2,12);label('BOSS',740,51,20,white,null)
  for(let i=0;i<35;i++)box(793+12*i,40,10,23,i<round(hp*35)?pink:'#352743')
 }
 for(let [a,id,t] of lines[L]){
   let q=T-a;if(q<0||q>2.44)continue
   push();alpha(E(0,.11,q)*(1-E(2.24,2.44,q)))
   if(id==='!'||id==='+'){badge(t,id==='+');pop();continue}
   if(!showLines)continue;c.font='33px Heavy';let w=c.measureText(t).width+92
   push(90+w*.5,983);poly([-17,-20,-2,-51,26,-20],'#fff6bc',K,4)
   box(-w/2,-32,w,64,vert(-30,65,white,'#fff9cb','#ffdd81'),K,4,19)
   body(id,37-w/2,22,22);label(t,72-w/2,0,33,edge,null,0,'left');pop();pop()
 }

}
function sequence(l,f){
 if(now!==l){now=l;setup(l);for(const k in bank)if(+k!==l&&+k<14&&abs(+k-l)>1)delete bank[k]}
 F=f;T=f/60-PRE[l];c=ctx
 count=old;if(L===1)count=1;else for(let k=0;k<NEWS[L].length;k++)if(T>newAt(k)+.6)count++
 active=eventsList.filter(e=>e.end>T-1.45&&e.end<T+6.3)
 charge=clamp(.97-.08*(.5+.5*sin(T*1.13))-.74*([1,2,4,7,10,11].includes(L)?move(total-6,total-3):0)-.85*(L===8?1-move(5,7):L===12?pulse(2,5,26,31):0),.04,1)
 const zz=FARZ();let foc=[3,6,9,12].includes(L)?0:pulse(2,6,8,12)*.5
 if(L===11)foc+=1.48*pulse(9,12,16,18)
 if(L===13)foc+=pulse(21,23,25,28)
 let z=zz+.17*foc+.02*sin(.43*T)+.03*move(total-5,total)
 cam={x:960+(isBoss()?0:(centre-960)*min(1,foc))+(L===11&&T>8?237*min(1,foc):0)+(L===1?-20:0),y:540+249*(z-1),z}
 // the camera leans in on every part as it lands
 for(const [k,n] of NEWS[L].entries()){const t0=newAt(k),w=E(t0,t0+.55)*(1-E(t0+1.95,t0+2.45)),b=n[3],s=fortS(),bx=centre+(b[0]+b[2]/2)*s,by=Y+(b[1]+b[3]/2)*s,zm=min(1.75,L<3?1.62:760/max(260,b[2]*s*1.6+140));if(w>0&&zm>z){const lo=n[4];cam.z=mix(cam.z,lo?2.05:zm,w*(lo?1:.8));cam.x=mix(cam.x,bx,w*(lo?.9:.72));cam.y=min(mix(cam.y,by-(lo?0:70/zm),w*(lo?.9:.72)),1168-540/cam.z)}}
 z=cam.z
 pose={x:centre,y:Y,s:breadth/370,a:0};jetForce=0;shield=L===7?charge*E(newAt(0)+1,newAt(1)+1.6)*(1-.0):charge*(L===12?move(27,32):.86)
 night=[0,.03,.08,.2,.09,.07,.24,.05,.5,.22,.12,.18,.13,.2][L]-(L===8?.3*move(6,8):0)+(L===12?.8*pulse(2.7,6,26,31):0)
 world()
 let qu=shake(total-4.93,14)+shake(total-3.2,7)+(L===13?sin(F)*5*move(13,23):0)+thud()
 for(let k=0;k<NEWS[L].length;k++)qu+=shake(newAt(k)+.72,L===13?3:9)
 push(960+sin(F*3.9)*qu+handX(),540+cos(F*4.7)*qu+handY(),handA(),z*1.008);c.translate(-cam.x,-cam.y)
 surface()
 if(isBoss())drawBoss()
 drawHorde(false)
 let sus=suspension();push(0,sus);let muzzles=foundation();pop();muzzles=muzzles.map(([x,y])=>[x,y+sus])
 mz=g=>muzzles[roofs.findIndex(r=>r.g===g)]||muzzles.at(-1)
 drawHorde(true);hordeShots()
 if(L===11)dockside()
 if(T>-PRE[l]+2)for(let i of vehicles)jet(i,...planeAt(i,T))
 fight(muzzles)
 const dig=()=>{push(centre,Y+sus,0,fortS());underground();pop()},late2=[5,6,7,9,10,11].includes(L)
 if(L>2&&!late2)dig()
 situation(muzzles)
 if(late2)dig()
 pop();frameHUD();newsBanner();levelCard(l,T+PRE[l],titles[L],NEWS[L].map(n=>n[0]))
 if(T>total-.3)wipe(move(total-.3,total-.02))
}
let mz=()=>[0,0]
for(let i=1;i<=13;i++)module.exports['l'+i]=f=>sequence(i,f)
module.exports.secs=secs

const lines=[[],
[[.3,'us','One gun. One way in.'],[4,'us','Keep them in line!'],[9,'us','Wait. Look up!'],[12,'us','I can’t aim that high!'],[15.8,'!','THE ROOF IS LOST'],[16.1,'us','They’re behind me!'],[19.1,'us','Vietnam! Indonesia! Help!']],
[[.1,'vn','Duck! I’ve got the roof!'],[3,'id','Locking the new deck.'],[6,'+','ROOF SECURED'],[7,'vn','Try the drum!'],[11,'us','Cover both sides!'],[15,'id','Something just dropped!'],[17,'!','BOARDING PODS'],[18.2,'vn','Brace for impact!'],[21.3,'!','FLOOR BREACHED'],[22,'us','They’re digging under us!']],
]
function breach(q){
 for(let j=0;j<15;j++){
 let t=q-j*.29;if(t<0||t>16)continue
 let x=centre+516-442*E(0,3.91,t)+75*sin(j*22)-max(0,t-7)*12,y=517+99*sin(j*7.2)+E(2.19,4,t)*103
 if(L===2){x=centre+97*sin(j*19)+446*E(0,1.6,T);y=632+sin(j)*71}
 let d=L===2?T-(1.07+j*.114):-1
 if(d<.56){enemy(j%2?8:9,x,y,85,d,1);if(d>0)blast(x,y,d,43)}
 }
}
function situation(m){
 if(L===1){
   breach(T-8.6)
   for(let j=0;j<19;j++){
    // each at its own pace; at the wall they haul themselves up pull by pull, over one another
    const v=118+52*rand(j*7+3),a=T-11-j*.23-.3*rand(j+5);if(a<0)continue
    const t0=626/v,cl=sat((a-t0+.25)/2.15),pull=(min(4,floor(cl*5))+(cl>=1?1:E(0,.6,(cl*5)%1)))/5,h=98+17*rand(j*3+2)
    const u=centre+786-min(a*v,626)+29*cos(j*38)-144*E(.72,1,cl),up=147*pull+(j%3)*E(.62,1,cl)*44
    push(u,Y-up+(up?0:(j%3)*4-2),-.34*sin(PI*cl)+(cl>0&&cl<1?.09*sin(T*8+j*2):cl>=1?.06*sin(T*5+j):0))
    if(!cl)dot(6,2,34,'#241d4640',null,0,7)
    walker(j,h,min(a*v,626)+cl*170+(cl>=1?26*sin(T*6+j):0),{lean:cl>=1?.06*sin(T*7+j*2):0,shake:cl>0&&cl<1?1:0});pop()
   }
   if(T>14)for(let j=0;j<5;j++)blast(centre+73*cos(j*4),680,T-14.2-j*1.46,72)
 }else if(L===2){
   if(T<3.6){breach(T+5.8);let [x,y]=planeAt(1,T);pattern(1,x+73,y,centre+278,632,(T-.51)/1.5,1.12)}
   for(let j=0;j<5;j++){
    let a=T-18.28-j*.57,x=centre+(j%2?1:-1)*(452+46*(j%3)),y=Y+min(a,0)*369
    if(y< -120)continue
    push(x,y);if(a<0)flash(0,-127,-1.57,1.6)
    poly([-64,0,-52,-78,-28,-123,32,-123,52,-78,64,0],vert(-124,120,'#e7eeff','#8d84ae','#302b5a'),K,5);stripe(-43,-76,86,19);lampLED(0,-94,hot,11)
    spr('az4',0,-32,151);pop()
    blast(x,Y-125,a+.32,92);streaks(x,Y-110,a+.32,1.2)
    if(a>0)for(let d of [-1,1])enemy(5,x+d*min(a,2.15)*73,Y-31+sin(a*8)*5,106,-1,0,d)
   }
 }else further(m)
}


let monster={}
const oldReady=module.exports.ready
module.exports.ready=async()=>{
 await oldReady()
 const im=new Image();im.src='moon/boss.webp?v=2';await im.decode()
 for(const [n,y,h] of [[3,0,632],[6,632,513],[9,1145,459],[12,1604,616]])monster[n]=tex(766,h,x=>x.drawImage(im,0,y,766,h,0,0,766,h))
}
function monsterPose(t){
 let dive=sin(t*1.31),fall=E(total-5,total-3.2,t),intro=1-E(.34,3.6,t)
 if(L===3)return [1512+58*dive,595+369*intro+193*(1-E(11,13,t))+.5*abs(dive)*87+fall*324,2.45,-.1*dive]
 if(L===12)return [1420+sin(t*.61)*100+776*intro+73*fall,318+58*dive+fall*843,2.19+.11*cos(t*5),.06*dive+fall]
 return [1516+136*sin(.82*t)+765*intro,337+86*dive+fall*660,2.15+.13*sin(t*1.19),.11*cos(t*1.31)-.67*fall]
}
function target(t,id){
 let [x,y,k,a]=monsterPose(t)
 if(L===3)return [x+(t<12?-79:13),y+17+cos(id)*47]
 let u=id%2?-1:1
 if(L===6&&t<total-10)return [x+u*238,y+u*53]
 if(L===9)return [x+u*177,y+77]
 if(L===12&&t<29)return [x+u*221,y+sin(id)*118]
 return [x+26,y+57]
}
function drawBoss(){
 let [x,y,k,a]=monsterPose(T),f=total-4.97
 if(L===3){clip(-220,-220,2490,1095);if(T>9)for(let j=0;j<10;j++){let q=(j*.63+T*1.41)%1;chunk(1450+350*sin(j*7)*q,872-q*(1-q)*511,27*(1-q),j,T*3)}}
 push(x,y,a,L===3?-k:k,k)
 let m=monster[L]
 alpha(1-E(f+.5,f+1.58))
 if(L===12){glow(4,4,246,'#ff8e13',.9);dot(0,0,104,'#ffda77')}
 bossSkin(m,bossHurt());const at=(x,y)=>{const [p,q]=bossWave(x,y,m.width,m.height);return [x+p,y+q]}
 if(L===3){
  const [mx,my]=at(84,-34);lite(mx,my,58,'#ff4a1c',.5+.3*sin(T*7));lite(mx,my,24,'#ffd08a',.4+.3*sin(T*7+1))
  for(let j=0;j<9;j++){const e=(T*.9+j/9)%1,b=j*2.1+T*3,z=66*(1-e);chunk(mx+cos(b)*z,my+sin(b)*z*.92,5*(1-e)+1,j,T*9)}
  glow(0,34,50,'#ff7418',.3+.2*sin(T*6))
 }
 if(L===6)for(let d of [-1,1]){let [u,v]=at(123*d,38+d*26);if(T<18+4*d){lampLED(u,v,d>0?teal:pink,11);ring(u,v,22+9*sin(9*T),d>0?teal:pink,2)}else{for(let i=0;i<5;i++){const e=(T*.9+i/5)%1;puff(u+6*sin(i+e*4),v-52*e,12+30*e,i,.62*(1-e),1)}sparks(u,v,T,6,.23);if(rand(floor(F/6)+d)>.45)lightning(u-14,v,u+18*d,v+22,d>0?teal:'#ff5a9a',.35,d+3,1)}}
 if(L===9)for(let d of [-1,1])hatch(...at(d<0?-59:89,d<0?41:49),d<0?31:29,1-.97*pulse(16,17,34,35),d<0?.02:.12)
 if(L===12)for(let d of [-1,1])for(let j=0;j<3;j++){
  if(T<18+j*2+3*d)continue
  burnt(...at(d*(87+j*22),j*34-47),11+3*rand(j+d+5),j+d*3+7)
 }
 pop()
 if(L===3)pop()
 if(T>4&&T<f-.15){
   let step=L===3?3.72:2.74
   for(let j=0;j<13;j++){
    let t=4.25+j*step,q=(T-t)/1.55
    if(q<0||q>2.1||t>f-1.6)continue
    let [u,v]=monsterPose(t),X=centre+cos(j*7)*breadth*.88,V=top-(j%2)*75
    if(L===3){u-=190;v-=92}
    if(q<1){
     let p=mix(u,X,q),r=mix(v,V,q)-sin(PI*q)*119
     if(L===3)chunk(p,r,47,j,T*4)
     if(L===6){for(let d of [-1,1]){let xx=p+d*151*sin(PI*q);push(xx,r,T*7);metal(-29,-8,58,16,d>0?pink:teal);pop()}}
     if(L===9)for(let d of [-1,0,1])enemy(15,p+d*74,r+52*sin(7*q+d),81,-1)
     if(L===12){glow(p,r,85,'#ff8100');dot(p,r,26,white,sun,7);ring(p,r,32+q*21,gold,4)}
    }
    blast(X,V,T-t-1.55,76);streaks(X,V,T-t-1.55,.97)
   }
 }
 if(T>=f-.2&&T<f+3){for(let i=0;i<12;i++){let q=T-(f-.12+i*.102);blast(x+sin(i*77)*196,y+103*cos(5*i),q,110);streaks(x,y,q,1.65)}shock(x,y,T-f,478,gold)}
}


lines.push(
[[0,'us','The ground is moving!'],[2.5,'!','CRATER MAW'],[3,'vn','We can’t reach its belly!'],[5.55,'id','Japan! Bring the hammer!'],[8.6,'jp','One big hit. Stand back!'],[11.6,'kr','Now! It’s coming up!'],[14.4,'us','Aim for the orange plates!'],[18,'jp','Hold it there!'],[21.4,'kr','Rockets away!'],[25,'vn','One more hit!'],[29.1,'+','CRATER MAW DOWN'],[29.2,'id','The lift is jammed!'],[31.68,'us','Send engineers. We’re stuck!']],
[[0,'de','Hold the doors!'],[3,'gb','Pass me the cable.'],[6.2,'de','Lift moving!'],[9,'us','Ammo on the way.'],[12.5,'gb','I’ll cover the left.'],[16.4,'jp','What’s that shadow?'],[19,'!','AIR DEFENSE LOST'],[19,'us','The roof guns are down!'],[22.4,'gb','Brazil, draw them away!']],
[[.2,'br','Follow me, you little pests!'],[4,'vn','Pull them past the tower.'],[7.5,'de','Wait for it...'],[10,'+','CROSSFIRE'],[10,'br','Now!'],[14,'us','Airspace clear.'],[17.5,'de','Who shot at us?'],[21,'gb','That’s our own shell!'],[24,'br','Something’s pulling it back.']],
[[.2,'vn','Watch those fins!'],[2.6,'!','MAGNET RAY'],[2.8,'gb','It’s bending the shells!'],[5.4,'de','Send energy weapons!'],[8.1,'mx','We brought the parts.'],[11,'de','Tesla online!'],[14.3,'it','One magnet down!'],[17.6,'fr','Hit the blue fin!'],[21,'de','Full charge. Fire!'],[24.4,'br','Both fins are gone!'],[27.6,'id','Straight through the core!'],[31,'+','MAGNET RAY DOWN'],[31.1,'us','The debris!'],[33.58,'fr','Canada! Australia! Shield us!']],
[[.1,'ca','I’ll break up the big ones.'],[3,'au','Get under the shield!'],[6.4,'+','SHIELD ONLINE'],[7,'ca','Clear on my side!'],[10,'au','More rocks on the right!'],[13.5,'br','The panels are exposed!'],[17,'ca','One got through!'],[19.6,'!','SOLAR ARRAY HIT'],[20,'br','We’re losing power!'],[23,'au','The whole grid is down.'],[25.5,'br','India, bring a spare cell!']]
)
function rain(start,end,rate,n){
 for(let j=0;j<n;j++){let t=start+j*rate,a=T-t
 if(t>end||a<0||a>3.7)continue
 let x=centre+(rand(j+16)-.5)*1001,y=top-rand(j)*132
 if(a<2.15){let p=x+(2.15-a)*243,q=y-(2.15-a)*439;flash(p+28,q-45,-1.02,2);chunk(p,q,22+25*rand(j*7),j,a*4)}
 blast(x,y,a-2.15,69);streaks(x,y,a-2.15,.73)
 }
}
function repel(t,n=8){
 for(let j=0;j<n;j++){
 let a=T-t-j*.22;if(a<0||a>4.25)continue
 let u=mix(1722,centre+312*cos(j*7),sat(a/2.84)),v=mix(139+j%3*61,630+58*sin(j),sat(a/2.84))
 enemy([8,9,15,9][j%4],u,v,105,a-2.84);blast(u,v,a-2.84,73)
 }
}
function magnet(t,m){
 let q=(T-t)/2.51
 if(q<0||q>1.61)return
 let [x,y]=m.at(-1)
 if(q<1){
 let pts=[]
 for(let j=0;j<19;j++){
   let u=max(0,q-j*.012)
   pts.push(x+516*sin(PI*u)-124*u,y-388*sin(PI*u)+u*43)
 }
 pathL(pts,gold,7);pathL(pts,white,2);push(pts[0],pts[1],-1.1+q*PI);metal(-32,-10,64,20);dot(31,0,10,hot);pop()
 }
 blast(x-124,y+43,T-t-2.51,87)
}
function further(m){
 if(L===3){
  if(T>10.8&&T<14.5)for(let i=0;i<4;i++){let q=T-11.23-i*.64;if(q>=0&&q<.6)pattern(16,mz(16)[0]+40,Y,1500,Y,q/.6,1.17)}
  if(T>29) {blast(centre,951,T-29.1,92);sparks(centre,972,T,22,.83)}
 }else if(L===4){
   let v=E(3,7);push(centre,962,-.25*(1-v));metal(-118,-18,236,35);stripe(-110,-6,220,15);pop()
   if(T<7){body(fleet[T<1?'0':6],centre-87+126*v,980,30,1,1,1);sparks(centre-71+134*v,959,T,17,.78,true)}
   repel(14.8,28)
 }else if(L===5){
   if(T<15)for(let j=0;j<10;j++){
    let [x,y]=planeAt(7,T);x-=153+66*j;y+=86*sin(T*2+j)
    enemy([9,8,15][j%3],x,y,77,T-10-j*.31,15,-1)
    blast(x,y,T-10-j*.31,56)
    if(T-10-j*.31>-.36&&T-10-j*.31<.18)pattern(0,...mz(0),x,y,(T-9.64-j*.31)/.54,.77)
   }
   magnet(15.7,[mz(5)]);magnet(19.35,[mz(5)]);magnet(23.31,[mz(5)])
 }else if(L===6){
   for(let a of [1.87,4.67,7.66,13.7])magnet(a,[mz(5)])
   rain(29.1,34.4,.52,12)
 }else if(L===7){
   rain(-1.1,23,.53,49)
   push(centre+291,792,.92*move(18,19.1));solar(0,0,1);pop()
   blast(centre+290,719,T-18,92);if(T>18)sparks(centre+314,732,T,18,.76)
 }else moreAction(m)
}


lines.push(
[[0,'br','I can get a cell across.'],[2.8,'in','I’ll connect the last cable!'],[5.44,'br','Catch!'],[7.3,'+','POWER RESTORED'],[8.2,'in','Split the beam!'],[11,'ca','I’ll freeze the front row.'],[15,'au','The radar is back.'],[18.3,'us','How many dots is that?'],[21,'!','SWARM DETECTED'],[21,'in','It’s one moving nest!'],[24,'br','Here they come!']],
[[.1,'vn','Stay out of the swarm!'],[2.25,'!','BROOD CARRIER'],[2.85,'us','We’re hitting armor.'],[5.6,'ca','We need more interceptors!'],[9.18,'ph','I’ll pull them left!'],[11.9,'tr','I’m on your wing.'],[14.9,'eg','Watch the doors!'],[17.72,'+','HIVE OPEN'],[18,'vn','Hit the empty bays!'],[21,'ph','They’re chasing me!'],[24,'eg','Focus the light.'],[27,'vn','Left side ready!'],[30,'tr','Crossfire!'],[33.1,'+','NEST DESTROYED'],[33.1,'us','They took our east wall!'],[35.59,'br','Argentina, bring a lift!']],
[[.17,'ar','Get the new gun on the lift!'],[3.1,'de','Hold it steady.'],[5.7,'us','Look out below!'],[8.13,'!','EAST TOWER DOWN'],[8.51,'ar','The wreck is blocking us!'],[11.4,'de','Can you raise the gun?'],[14.32,'ar','Going up!'],[16.96,'de','Right above the armor!'],[20,'+','LANE CLEAR'],[20,'vn','Now the sky is full!'],[23,'!','AIRSPACE LOST'],[23.1,'ar','We’re cut off!'],[26,'kr','Colombia, break through!']],
[[.1,'co','I see a way through.'],[2.8,'kr','Opening the repair bay.'],[5.45,'br','They’re on my tail!'],[7.15,'!','ENGINE HIT'],[8,'br','I can’t turn!'],[10.52,'kr','I’ve got your cable!'],[13,'kr','Welding the intake.'],[16,'+','ENGINE READY'],[16,'br','Back in the fight!'],[19,'co','Follow me through the gap!'],[22.7,'au','They’re falling back!'],[25.4,'+','BLOCKADE BROKEN'],[27.4,'vn','Where did the sun go?']],
[[.2,'eg','Look at the sun!'],[2.6,'!','SUN EATER'],[3,'vn','The shield is gone!'],[5.8,'eg','We need help above the wings!'],[9.1,'se','We’ll open a path.'],[12.1,'ng','Battery on reserve.'],[15,'pl','Aim for the thin spots!'],[18.1,'se','I can see light!'],[21,'ph','Now the other wing!'],[24,'pl','Both sides are torn!'],[27.2,'eg','Point the mirrors up!'],[30,'+','SHIELD RECHARGED'],[30.1,'vn','Send it all to the guns!'],[33,'se','Burn through the center!'],[37.1,'+','SUN EATER DOWN'],[37,'us','The ground is splitting!'],[39.55,'ng','Call the last three crews!']],
[[.1,'za','We brought five engines.'],[3,'th','Get the hooks in place!'],[6,'sa','Take the weight.'],[9,'us','Lock the first pair!'],[12,'th','Something’s under us!'],[14,'!','FOUNDATION CRACKED'],[15,'vn','Keep building!'],[18.5,'za','Steady on the cables.'],[21.7,'ng','Center engine in place!'],[24.4,'sa','Both side units connected!'],[27.35,'+','25 COUNTRIES UNITED'],[27.35,'vn','All flags up!'],[30,'us','Three engines online!'],[32.5,'gb','Start the other two!']]
)
hitPlan[11]=[{id:7,tug:13,hit:7,hook:8.4,land:12,go:16.72,home:19}]
function dockside(){
 pose.x=centre;pose.s=fortS()
 if(T>=7.6&&T<12.25){
   let [x,y]=planeAt(7,T),u=centre+402,v=Y-81,q=move(7.6,8.48)
   let px=mix(u,x+32,q),py=mix(v,y+21,q)
   wire(u,v,px,py,28,K,8);wire(u,v,px,py,28,gold,3)
   ring(px,py,10,K,8);ring(px,py,10,gold,4)
 }
}
function moreAction(m){
 if(L===8){
  if(T<8.15){
   let v=move(.44,5.87),x=centre-251+448*v
   metal(centre+152,917,123,80,'#192b65');powerbar(centre+162,924,103,56,7,charge<.5?hot:cyan)
   push(x,954);metal(-44,-26,88,56);powerbar(-36,-21,74,41,5,cyan);lampLED(0,-27,gold,6);pop()
   body('br',x-72,984,29,1,1,1)
   if(T>1.06)body('in',centre+274,985,28,-1,1)
   if(T>5.71)sparks(centre+226,926,T,18,1,true)
   shock(centre+190,935,T-6.32,410)
  }
  if(T>13){
   let q=move(13,15);push(centre-470,520,0,.8*q||.001)
   dot(0,0,82,'#04272d',ice,5)
   for(let j=1;j<4;j++)ring(0,0,25*j,'#307962',1)
   for(let j=0;j<min(44,(T-14)*5);j++)dot(61*rand(j*3)*cos(7*j),67*rand(j+99)*sin(7*j),3.6,hot)
   line(0,0,80*cos(T*3),80*sin(T*3),teal,5);pop()
  }
  repel(20.8,33)
 }else if(L===9){
  if(T>3&&T<32)for(let j=0;j<50;j++){
    let u=T-3.4-j*.52;if(u<0||u>5.7)continue
    let [x,y]=monsterPose(T-u),q=min(1,u/4.31)
    x=mix(x+170*(j%2?1:-1),centre+288*cos(j*23),q);y=mix(y+79,557+91*sin(j),q)+74*sin(u*4)
    enemy(15,x,y,84,u-4.31);blast(x,y,u-4.31,45)
  }
  if(T>=17&&T<32.6)for(let i of [1,16]){
   let q=((T-17)%2.5)/.77
   if(q<1){let [x,y]=planeAt(i,T),[u,v]=target(T,i);pattern(pilotGun(i),x+55,y,u,v,q,.86)}
  }
  if(T>32.5){enemy(14,1720-470*move(32.5,34),812,237,-1);blast(1130,787,T-34,123);if(T>34)sparks(1120,819,T,22,1)}
 }else if(L===10){
  let x=2050-440*move(1.27,8)
  if(T<21){
   push(x,866,.67*move(17,19));alpha(1-move(18.4,20.22));spr('az14',0,-87,302)
   for(let j=0;j<5;j++){push(-73+j*37,-17,-T*4);dot(0,0,16,steel,K,2);line(-10,0,10,0,K,4);pop()}pop()
   blast(centre+385*fortS(),716,T-8,128)
   if(T>8&&T<17.6)for(let j=0;j<8;j++)chunk(1478+sin(j*23)*48,845-j*13,37,j,.2*j)
   if(T>13.5&&T<16.2)sparks(centre+385*fortS(),823,T,18,.83,true)
   if(T>16.47&&T<17.3)pattern(5,...mz(5),1640,778,(T-16.47)/.83,1.36)
   for(let j=0;j<4;j++)blast(x-92+j*42,785,T-17.27-.21*j,96)
  }
  repel(19,46)
 }else if(L===11){
  repel(-2,36)
  if(T>5.6&&T<8.5){
   let [x,y]=planeAt(7,7),q=state(5.6,7)
   if(T<7){let u=mix(1850,x,q),v=mix(260,y,q);trail(u,v,u+61,v+2,10,hot);lampLED(u,v,hot,9)}
   blast(x,y,T-7,89);streaks(x,y,T-7)
  }
  workshop();repel(18,18)
 }else if(L===12){
  if(T>9&&T<33)for(let j=0;j<2;j++){
   let x=centre+(j===0?-1:1)*427*fortS();push(x,Y-96,.32*(1-move(23,28)));solar(0,0,j===0?-1:1);pop()
   if(T>=23){let q=move(23,29);push();alpha(q*(1-move(30,33)));line(x,731,1320,162,'#ffe6856c',37);line(x,731,1320,162,'#fff5bd',6);glow(x,731,95,gold);pop()}
  }
  if(T>36)fissure(36.8)
 }else if(L===13)assemble()
}
function fissure(start){
 for(let d of [-1,1]){
 let x=centre+d*648
 for(let i=0;i<12;i++){
   let q=move(start+i*.17,start+2+i*.23)
   if(q<=0)break
   let u=x+88*(rand(i*23)-.43),v=873+i*19
   line(x,v,u,v+19,K,27*q);line(x,v,u,v+19,tangerine,7*q);x=u
   if(i%3===0)sparks(u,v,T+i,7,.59)
 }
 }
}
function assemble(){
 if(T>12)fissure(12.23)
 for(let d of [-1,1]){
  const tk=T-newAt(d<0?0:1)-.1;if(tk<0)continue
  push(0,-900*(1-sat(tk/.62))**1.6);let x=centre+d*640
  truss(x,867,x,516,32);truss(x+d*26,515,x-d*185,515,24)
  metal(x-34,507,68,39,tangerine);ensign(d===1?'th':'za',x,526,40)
  wire(x,480,x-d*161,506,6,K,3);lampLED(x,491,hot);pop();if(tk>.62&&tk<1.4)for(let i=0;i<10;i++){const e=1-exp(-4*(tk-.62));puff(x+(i%2?1:-1)*(20+90*rand(i))*e,870-20*rand(i+3)*e,30+60*e,i,.7*(1.4-tk)/.78)}
 }
 for(let j=0;j<5;j++){
  let t=[10,14,21.38,17,24.13][j],q=E(t-4,t),d=j>=2?1:-1,x=centre+219*(j-2)
  if(T<t-4)continue
  push(mix(centre+610*d,x,q),mix(542,953,q))
  if(T<t+.55){
   let w=centre+d*640-158*d-mix(centre+610*d,x,q)
   for(let k of [-1,1])line(w,520-mix(542,953,q),k*39,-41,K,3)
  }
  metal(-56,-58,112,65,'#7786a4');stripe(-49,-48,98,11)
  poly([-32,-6,33,-6,53,47,-53,47],hor(-53,106,K,ice,navy,steel,K),K,4)
  for(let k=-3;k<=3;k++)line(k*8,1,k*12,41,ice,2)
  metal(-56,39,112,17);lampLED(0,-19,q>=1?cyan:gold,8)
  ensign(fleet[20+j],-30,-15,29)
  if(T>t&&T<t+1.16)sparks(-44,-22,T,18,.77,true)
  if(T>=27){let on=j>0&&j<4;lampLED(0,-19,on?cyan:gold,8);if(on){glow(0,53,77,teal,.99,21);flash(0,55,PI*.5,.55+rand(F+j)*.4)}else{stripe(-38,42,76,10);lampLED(0,49,gold,4+2*sin(T*9))}}
  pop()
 }
}


const fullNames=['United States','Vietnam','Indonesia','Japan','South Korea','Germany','United Kingdom','Brazil','Mexico','France','Italy','Canada','Australia','India','Egypt','Türkiye','Philippines','Argentina','Colombia','Sweden','Poland','Nigeria','South Africa','Thailand','Saudi Arabia']
secs[16]=15
module.exports.l16=f=>{
 T=f/60;F=f;L=15;c=ctx;cam={x:960,y:540,z:1}
 world();box(0,0,1920,1080,vert(0,1080,'#0c0d35c9','#1d164a8c','#091530f7'))
 let q=move(.12,.68)
 push(960,82,0,.91+.09*q)
 label('25 COUNTRIES',-85,0,71,gold,K,9,'right')
 label('ONE FORTRESS',85,0,71,white,K,9,'left');globe(0,0,21);pop()
 for(let i=0;i<25;i++){
  let b=i%5,j=floor(i/5),age=T-.19-j*1.09-.12*b
  if(age<0)continue
  let p=E(0,.73,age),x=238+b*361,y=224+j*143
  push(x,y);alpha(E(.12,.63,age))
  box(-169,-63,338,126,vert(-63,126,'#273864fa','#0e193cf5'),age<1.45?gold:'#779ada',age<1.45?4:2,15)
  box(-151,4,302,2,'#374975')
  ensign(fleet[i],-117,-29,63)
  label(fullNames[i],0,31,32,white,K,3)
  pop()
  jet(i,mix(-132,x+33,p),y-29+3*sin(T*4+i)+30*(1-p),125,.035*sin(T*3+i))
 }
 push(960,934);alpha(move(.5,1.1));label('Which fighter would you fly?',0,0,50,white,K,6);pop()
 push(960,1016);alpha(move(5.8,6.24));box(-532,-36,1064,72,'#ffd448',K,4,21);label('Subscribe for the next build on Countries by Kai',0,0,38,edge,null);pop()
 push();alpha(move(14.33,15));box(0,0,W,H,'#070b24');pop()
}

// ===================== Light, fire, smoke and living bodies =====================
// Every shot, hit and death below keeps the original timing, so the soundtrack stays in step.
const SOFT={},STREAK={},BEAM={},FLAME={},TINT={}
function tex(w,h,fn){const v=createCanvas(w,h);fn(v.getContext('2d'));return v}
const hex=col=>col.slice(0,7)
function stops(g,...a){for(const [k,col] of a)g.addColorStop(k,col);return g}
function soft(col){return SOFT[col]??=tex(128,128,x=>{x.fillStyle=stops(x.createRadialGradient(64,64,0,64,64,64),[0,col],[.36,hex(col)+'7d'],[1,hex(col)+'00']);x.fillRect(0,0,128,128)})}
const halo=tex(256,256,x=>{x.fillStyle=stops(x.createRadialGradient(128,128,0,128,128,128),[0,'#ffffff00'],[.66,'#ffffff00'],[.86,'#ffffff9a'],[.93,'#ffffff'],[1,'#ffffff00']);x.fillRect(0,0,256,256)})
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
function trail(x,y,u,v,w,co){tracer(u,v,hypot(u-x,v-y)*1.15,w*3.4,atan2(v-y,u-x),co);lite(u,v,w*3.2,co,.55)}
function ray(x,y,u,v,w,col,a=1){
 const l=hypot(u-x,v-y);if(l<2||a<=0)return
 push(x,y,atan2(v-y,u-x));alpha(a);const t=beamTex(col),n=max(6,min(26,round(l/38)))
 for(let p=0;p<2;p++){
  if(p){c.globalCompositeOperation='lighter';c.globalAlpha*=.62}
  for(let i=0;i<n;i++){const h=w*(p?6.4:4.8)*(1+.13*sin(i*.9-T*52)+.09*sin(i*1.7+T*83));c.drawImage(t,0,0,4,64,l*i/n-.6,-h/2,l/n+1.2,h)}
 }
 for(let i=0;i<4;i++){const k=(T*3.1+i/4)%1;glow(l*k,0,w*2.6,'#ffffff',.5*sin(k*PI))}
 pop()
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
// ---------- Fire and smoke ----------
function flash(x,y,rot=0,s=1){
 push(x,y,rot,s);const k=.82+.36*rand(F*7+round(x)),t=flameTex('fire')
 lite(8,0,58,'#ff9a2e',.62);c.drawImage(t,-11,-20*k,86*k,40*k);adding(()=>{alpha(.75);c.drawImage(t,-9,-13*k,60*k,26*k)});pop()
}
function thruster(x,y,rot,l,w,a=1){
 push(x,y,rot);alpha(a);const t=flameTex('blue'),k=.86+.28*rand(F*5+round(l))
 lite(0,0,w*1.7,teal,.55);c.drawImage(t,-l*.07,-w/2,l*k,w);adding(()=>{alpha(.8);c.drawImage(t,-l*.05,-w*.31,l*.7*k,w*.62)})
 for(let i=0;i<3;i++)glow(l*(.16+.15*i)*k,0,w*.17,'#ffffff',.75-.2*i,w*.12);pop()
}
function burst(x,y,q,dir,col='#ffae3a',n=9,v=320,sd=0,spread=1.9){
 if(q<0||q>.52)return
 const A=[],B=[],at=(i,t)=>{const a=dir+(rand(sd+i*3)-.5)*spread,s=v*(.3+rand(sd+i*7+1))*(1-exp(-5*t))/5;return[x+cos(a)*s,y+sin(a)*s+150*t*t]}
 for(let i=0;i<n;i++){if(q>.2+.32*rand(sd+i))continue;(i%2?A:B).push([...at(i,max(0,q-.035)),...at(i,q)])}
 const w=3.4*(1-q/.55)
 for(const [S,cw,cc] of [[A,w*1.5,col],[B,w*1.5,col],[A,w*.6,'#fffbe6'],[B,w*.6,'#fffbe6']]){if(!S.length)continue;c.beginPath();for(const [a,b,d,e] of S){c.moveTo(a,b);c.lineTo(d,e)}paint(null,cc,cw)}
 if(q<.12)lite(x,y,34,col,1-q/.12)
}
function goo(x,y,q,dir,sd=0,n=9){
 if(q<0||q>.95)return
 push();alpha(1-E(.55,.95,q))
 for(let i=0;i<n;i++){
  const a=dir+(rand(sd+i*5)-.5)*2.1-.35,v=70+230*rand(sd+i*3+2),d=v*(1-exp(-2.6*q))/2.6,X=x+cos(a)*d,fall=y+sin(a)*d+230*q*q,floorY=Y+3+34*rand(sd+i*9),r=1.4+3.4*rand(sd+i)**1.6
  if(fall>=floorY&&y>Y-190){dot(X,floorY,r*2+1.2,'#35581a',null,0,r*.62+.8);dot(X,floorY,r*1.8,'#7fc52e',null,0,r*.46);continue}
  const b=atan2(sin(a)*v*exp(-2.6*q)+460*q,cos(a)*v*exp(-2.6*q));push(X,fall,b);dot(0,0,r*1.6+1.1,'#2c4a14',null,0,r+1.1);dot(0,0,r*1.6,'#86cf32',null,0,r);dot(r*.3,-r*.3,r*.5,'#e6ffb0',null,0,r*.26);pop()
 }
 pop()
}
// Smoke is built from soft blobs lit from the upper left, four different clouds of each kind.
const CLOUD=[0,1].map(dark=>[0,1,2,3].map(n=>tex(160,160,x=>{
 for(let i=0;i<34;i++){const a=rand(i*3+n*91+dark*7)*TAU,d=54*rand(i*5+n*37)**.62,r=13+24*rand(i*7+n*53)*(1-d/90),px=80+cos(a)*d,py=80+sin(a)*d*.86,l=sat(.5-(cos(a)*.35+sin(a)*.6)*d/54+(rand(i+n*11)-.5)*.35),v=dark?[mix(24,104,l),mix(22,94,l),mix(30,104,l)]:[mix(176,255,l),mix(168,250,l),mix(190,255,l)],col='rgba('+v.map(round).join()+','
  x.fillStyle=stops(x.createRadialGradient(px,py,0,px,py,r),[0,col+'.34)'],[.55,col+'.2)'],[1,col+'0)']);x.fillRect(px-r,py-r,2*r,2*r)}
})))
function puff(x,y,w,rot,a,dark=0){
 if(a<=.01||w<1)return
 const g=c.globalAlpha;c.save();c.translate(x,y);c.rotate(rot*1.7+w*.004);c.globalAlpha=g*sat(a*1.45);c.drawImage(CLOUD[dark?1:0][abs(floor(rot*3))&3],-w*.72,-w*.72,w*1.44,w*1.44);c.restore()
}
function shock(x,y,q,size,col=teal){
 if(q<0||q>.62)return
 const R=8+size*(1-exp(-5*q)),k=(1-q/.62)**1.6
 adding(()=>{push(x,y);alpha(.36*k);c.drawImage(halo,-R,-R,2*R,2*R);pop()});lite(x,y,R*.9,col,.34*k)
}
function streaks(x,y,age,s=1,col=sun,n=20){
 if(age<0||age>1)return
 const at=(j,t)=>{const a=j*2.398,v=(150+rand(j+19)*470)*s,d=v*(1-exp(-2.7*t))/2.7;return[x+cos(a)*d,y+sin(a)*d-50*s*t+165*t*t]}
 push();alpha(1-E(.35,1,age));const g=[[],[]]
 for(let j=0;j<n;j++){if(age>.35+.65*rand(j+7))continue;g[j%2].push([...at(j,max(0,age-.032)),...at(j,age)])}
 for(const [S,cw,cc] of [[g[0],3.6,col],[g[1],3.6,'#ffb13b'],[g[0],1.4,'#fffdf2'],[g[1],1.4,'#fffdf2']]){if(!S.length)continue;c.beginPath();for(const [a,b,d,e] of S){c.moveTo(a,b);c.lineTo(d,e)}paint(null,cc,cw*(1-.5*age)*min(1.2,.6+.4*s))}
 pop()
}
// Flash, fireball, rolling smoke, burning scraps: the light reaches whatever stands near it.
function blast(x,y,t,r){
 if(t<0||t>1.7)return
 const sd=floor(abs((T-t)*37))%97,u=1-exp(-9*t),S=r*2.5
 if(t<.46){const k=(1-t/.46)**2;lite(x,y,r*4.4,'#ff8a2e',.62*k);lite(x,y,r*1.9,'#ffe9b0',.9*k)}
 if(t>.05){for(let j=0;j<8;j++){const a=j*2.4+sd,d=r*(.12+.75*rand(sd+j))*(.35+.85*u+.35*t),z=r*(.75+.75*rand(sd+j*3))*(.55+.75*u+.5*t);puff(x+cos(a)*d+9*t,y+sin(a)*d*.75-r*(.45*t+.4*t*t)*(.6+.8*rand(j+sd)),z,a+t*.6,.62*E(.04,.24,t)*(1-E(.35+.3*rand(j),1.6,t)),1)}
 spr('ex3',x,y-r*.6*t,S*(.7+.5*u+.3*t),0,sd+t*.3,.55*E(.25,.5,t)*(1-E(.8,1.6,t)))}
 spr('ex2',x,y-r*.3*t,S*(.45+.6*u),0,sd-t*.4,E(.07,.2,t)*(1-E(.36,.8,t)))
 spr('ex1',x,y,S*(.28+.78*u),0,sd+t*.9,1-E(.15,.36,t))
 if(t<.14)spr('ex0',x,y,S*(.75+2.2*t),0,sd,1-t/.14)
 if(t<.34)shock(x,y,t,r*2.2,'#ffd9a0')
 if(r>38&&t<1.25)for(let i=0;i<6;i++){
  const a=-PI*(.05+.9*rand(sd+i)),v=r*(3.4+4.4*rand(sd+i*3+1)),at=q=>[x+cos(a)*v*(1-exp(-1.9*q))/1.9,y+sin(a)*v*(1-exp(-1.9*q))/1.9+185*q*q],[X,Yy]=at(t),f=1-E(.85,1.25,t)
  if(i%2===0)for(let m=1;m<4;m++){const p=at(max(0,t-m*.045));puff(p[0],p[1],9+5*m,i+m,.36*f*(1-m*.24),1)}
  push(X,Yy,t*(9+8*rand(i+sd))*(i%2?1:-1));alpha(f);const w=2.5+r*.055*rand(i+sd+4);poly([-w,-w*.5,w*.3,-w*.8,w,0,w*.4,w*.7,-w*.8,w*.5],i%3?'#4b4f63':'#7a4326',K,1.2);pop();if(t<.5)lite(X,Yy,9,'#ff9a3a',(1-t*2)*.8)
 }
}
function energy(x,y,u,v,q,d,col,thickness=1){
 const s=E(0,.06,q),a=mix(x,u,s),b=mix(y,v,s),k=(1-E(d*.6,d,q))*(.86+.14*rand(F));if(k<=0)return
 ray(x,y,a,b,19*thickness,col,k);push();alpha(k*.8);lightning(x,y,a,b,col,1.05*thickness,7,2);pop()
 lite(x,y,72*thickness,col,k);if(s>=1){lite(u,v,118*thickness,col,k);lite(u,v,46*thickness,'#ffffff',k);burst(u,v,(q*3.1)%.5,atan2(y-v,x-u),col,12,440*thickness,floor(q*6.2)*11,2.6)}
}
// ---------- What each weapon does to a body ----------
const FATE='shot sonic burn shot boom boom boom melt shot zap shot ice shot burn burn shot boom burn shot shot shot burn shot burn shot boom boom burn shot'.split(' ')
const fate=g=>FATE[g]||'shot'
// Beams and bursts of bullets follow a moving target, shells and missiles fly to where it will be.
const follows=g=>[0,2,8,9,11,13,14,15,17].includes(g)
function hitFx(g,x,y,a,dir,o={}){
 if(a<0||a>1.7)return
 const s=fate(g),sd=o.sd??0,big=o.big??44
 if(s==='boom'){blast(x,y,a,big);streaks(x,y,a,.62,hues[g]||gold,12)}
 else if(s==='shot'){burst(x,y,a,dir+PI,'#ffb02e',o.boss?13:8,o.boss?430:300,sd);if(o.boss){puff(x,y-26*a,24+50*a,sd,.5*(1-E(.1,.6,a)),1);if(a<.09)spr('ex0',x,y,62,0,sd,1-a/.09)}else goo(x,y,a,dir,sd)}
 else if(s==='sonic'){shock(x,y,a,o.boss?150:105,'#ffdf8a');if(!o.boss)goo(x,y,a,dir,sd,6);else burst(x,y,a,dir+PI,gold,10,380,sd)}
 else if(s==='burn'){const col=hues[g]||pink;lite(x,y,70,col,1-E(0,.4,a));burst(x,y,a,dir+PI,col,12,360,sd,2.6);for(let i=0;i<5;i++)puff(x+18*sin(i*3+sd),y-(30+34*i)*a,16+34*a,i,.42*E(.05,.2,a)*(1-E(.3,.95,a)),1)}
 else if(s==='zap'){if(a<.34)for(let i=0;i<3;i++){const b=i*2.1+floor(F/3);lightning(x,y,x+cos(b)*(38+26*rand(F+i)),y+sin(b)*(34+20*rand(F+i+9)),'#4fb8ff',.55,i*31+sd,1)}burst(x,y,a,dir+PI,'#7fdcff',10,340,sd,6)}
 else if(s==='ice'){for(let i=0;i<6;i++){const b=i*1.05+sd;glow(x+cos(b)*(18+60*(1-exp(-4*a))),y+sin(b)*(14+44*(1-exp(-4*a))),24+30*a,'#e9fbff',.7*(1-E(.15,.8,a)))}burst(x,y,a,dir+PI,'#bff4ff',9,240,sd,6)}
 else {goo(x,y,a,dir,sd,14);lite(x,y,52,'#8cff3a',.6*(1-E(0,.4,a)))}
}
// ---------- Walking and dying on the ground ----------
// A picture standing on (0,0), bent sideways strip by strip: fx(v), v = 0 at the feet, 1 at the head.
function bend(img,w,h,fx,n=9){
 const H=img.height/n,d=h/n
 for(let j=0;j<n;j++){const e=j<n-1?1:0,y=-h+j*d,b=fx(1-j/n),k=(fx(1-(j+1)/n)-b)/d;c.save();c.transform(1,0,k,1,b-y*k,0);c.drawImage(img,0,j*H,img.width,H+e,-w/2,y,w,d+e*.9);c.restore()}
}
// The same for something lying along x: fy(u), u = 0 at the left edge, 1 at the right.
function sway(img,w,h,fy,n=10){
 const W=img.width/n,d=w/n
 for(let j=0;j<n;j++){const e=j<n-1?1:0,x=-w/2+j*d,b=fy(j/n),k=(fy((j+1)/n)-b)/d;c.save();c.transform(1,k,0,1,0,b-x*k);c.drawImage(img,j*W,0,W+e,img.height,x,-h/2,d+e*.9,h);c.restore()}
}
// The step follows the ground covered, so the feet never slide.
function walker(i,h,dist,o={}){
 const ph=((dist/(h*.86)+rand(abs(i)*3+1))%1+1)%1,key='z'+(abs(i)%3)+floor(ph*6)%6,img=o.tint?tinted(key,...o.tint):I[key],s=sin(ph*TAU),lean=o.lean??0
 const fx=v=>h*(.034*s*v-.05*v*v+lean*v*v)+(o.shake??0)*sin(T*83+v*4),lift=o.still?0:-abs(s)*h*.045
 push(0,lift);bend(img,h*img.width/img.height,h,fx)
 if(!o.bare){push(fx(.79)-h*.045,-h*.79,s*.04);dot(0,0,.215*h,'#8fc4ff26',ice,2);dot(-h*.07,-h*.09,h*.055,'#ffffff66',null,0,h*.028);pop()}
 pop()
}
function brute(m,i,w,dist,o={}){
 const key='az'+m,img=o.tint?tinted(key,...o.tint):I[key],W=w*1.11,h=W*img.height/img.width,ph=dist/(w*.7)+rand(abs(i)),s=sin(ph*TAU)*(o.still?0:1)
 push(0,m===14?-abs(s)*1.5:-abs(s)*h*.05,m===14?.006*s:.045*s);bend(img,W,h,v=>h*(.05*s*v+(o.lean??0)*v*v)+(o.shake??0)*sin(T*83+v*4),7);pop()
}
function band(h,v0,v1,fn,w=400){c.save();c.beginPath();c.rect(-w/2,-h*v1,w,h*(v1-v0));c.clip();fn();c.restore()}
function ragdoll(q,h,draw,sd,air){
 const cut=[[.63,1.25,-150,-330],[.33,.63,60,-250],[-.1,.33,150,-170]]
 cut.forEach(([a,b,vx,vy],j)=>{
  const X=(vx+70*(rand(sd+j)-.5))*(1-exp(-1.4*q))/1.4,y0=vy*(.8+.4*rand(sd+j+5))*q+265*q*q,mid=-h*(a+b)/2,Yy=air?y0:min(y0,-mid*.8),rest=!air&&y0>=-mid*.8
  push(X,Yy+mid,rest?1.4*(j-1):q*(6+4*rand(sd+j+2))*(j%2?-1:1));c.translate(0,-mid);band(h,a,b,draw);pop()
  if(q<.7)for(let m=0;m<3;m++)dot(X-vx*.03*m,Yy+mid-vy*.03*m,4-m,'#86cf32')
 })
}
function perish(style,q,h,draw,sd){
 const out=1-E(1.02,1.45,q)
 if(style==='shot'||style==='sonic'){
  const blown=style==='sonic',land=blown?.92:.44,f=min(1,q/land),X=(blown?235:58)*(1-exp(-(blown?2:4.5)*q)),up=q<land?(blown?250:96)*q*(1-q/land):0,a=blown?1.45*f+TAU*f*(sd%2?1:0):1.47*f**1.8-(q>land?.13*abs(sin((q-land)*15))*exp(-8*(q-land)):0)
  if(q>land)for(let i=0;i<4;i++){const k=q-land;puff(X+h*.5+(i-1.5)*34*(1+k),-6-18*k,24+58*k,i,.42*(1-E(.1,.7,k)))}
  push(X,-up-(q>land*.7?h*.11*E(land*.7,land,q):0),a);alpha(out);draw({lean:.2*sin(q*10)*exp(-3.4*q)-.03,still:1,bare:q>.05});if(q<.06)adding(()=>{alpha(.4);draw({tint:['#ffffff',1],still:1,bare:1})});pop()
  if(q>.04&&q<.5)for(let i=0;i<7;i++){const b=i*.9+sd,d=150*q;dot(cos(b)*d+20*q,-h*.8+sin(b)*d*.7+190*q*q,2.2,'#e8fbff')}
 }else if(style==='boom'){push();alpha(out);ragdoll(q,h,()=>draw({tint:['#1a0d08',.45],still:1,bare:1}),sd);pop()}
 else if(style==='burn'){
  const k=E(.28,.95,q),v=1-k;push(3*sin(T*60)*(1-E(.1,.3,q)),0);alpha(out)
  band(h,-.1,1.2*v+.02,()=>{draw({still:1,bare:1});push();alpha(E(0,.15,q));draw({tint:['#1b0c08',.93],still:1,bare:1});pop()})
  if(k>0&&k<1){lite(0,-h*v*1.12,h*.34,'#ff7a1c',.9,h*.09);for(let i=0;i<9;i++){const e=(T*1.7+i/9)%1;dot((rand(i+sd)-.5)*h*.5+14*sin(e*7+i),-h*v-e*h*.8,2.6*(1-e),i%2?'#ffb84a':'#ff6a1c')}}
  for(let i=0;i<4;i++)puff((i-1.5)*h*.13,-h*(.3+.5*rand(i))-90*q,18+44*q,i,.42*E(.2,.4,q)*(1-E(.7,1.3,q)),1);pop()
 }else if(style==='zap'){
  if(q<.42){push(3.4*sin(T*97),0);draw({tint:floor(T*26)%2?['#eafcff',.96]:['#0a1236',.95],still:1,bare:1,shake:2.4});pop();for(let i=0;i<2;i++)lightning((rand(F+i)-.5)*h*.4,-h*.95,(rand(F+i+5)-.5)*h*.5,-h*.05,'#4fb8ff',.42,i*19+sd,1)}
  else{const k=q-.42;push(38*(1-exp(-4*k)),k>.3?-h*.1*E(.3,.42,k):0,1.47*min(1,k/.42)**1.8);alpha(out);draw({tint:['#141226',.72],still:1,bare:1});pop();for(let i=0;i<3;i++)puff((i-1)*22,-h*.4-70*k,18+40*k,i,.4*(1-E(.3,.9,k)),1)}
 }else if(style==='ice'){
  if(q<.36){draw({tint:['#a8ecff',.74],still:1});push();alpha(.55+.35*sin(T*30));line(-h*.12,-h*.72,h*.06,-h*.9,white,3);line(-h*.02,-h*.34,h*.12,-h*.52,white,2.4);pop()}
  else{const k=q-.36;push();alpha(1-E(.5,1.05,k));ragdoll(k,h,()=>draw({tint:['#a8ecff',.8],still:1,bare:1}),sd);for(let i=0;i<11;i++){const a=-PI*rand(sd+i),v=120+260*rand(sd+i+3);push(cos(a)*v*k,-h*.5+sin(a)*v*k+240*k*k,k*9*(i%2?1:-1));poly([-5,3,0,-9,6,2],i%2?'#d9f7ff':'#8fdcff','#4aa8d8',1);pop()}pop()}
 }else{ // acid
  const k=E(.05,.95,q);push(0,0,0,1+.55*k,1-.88*k);alpha(out);draw({tint:['#7ed52c',.25+.5*E(0,.3,q)],still:1,bare:1});pop();push();alpha(out);dot(0,0,h*.42*k,'#5fae22a8',null,0,h*.06*k);for(let i=0;i<5;i++){const e=(T*1.9+i/5)%1;ring((i-2)*h*.11,-h*.12*e-4,3+5*e,'#c9ff7a',1.6)}pop()
 }
}
function zombie(i,m,x,y,w,t,d,g,air,v=164){
 if(t>1.45)return
 if(air){enemy(m,x,y,w,t,g,d);return}
 const q=max(t,0),dist=max(-t,0)*v,small=m<2,style=m===14&&fate(g)==='shot'?'boom':fate(g),h=small?w:w*.66
 const draw=o=>small?walker(i,w,dist,o):brute(m,i,w,dist,o)
 push(x,Y-2,0,d,1)
 if(q<1.2){push();alpha(1-E(.7,1.2,q));dot(8+(style==='shot'?50*E(0,.44,q):0),3,h*(small?.33:.62),'#241d4659',null,0,h*.065);pop()}
 if(q<=0){const under=style==='shot'&&t>-.34;draw({lean:under?.05+.03*sin(T*61):0,shake:under?1.3:0});if(under&&F%6<1)adding(()=>{alpha(.3);draw({tint:['#ffffff',1],lean:.05,bare:1})})}
 else perish(style,q,h,draw,abs(i)%50)
 pop()
}
// ---------- Flying enemies: limbs trail behind, wings beat, the dead lose control and fall ----------
function floater(n,sd,o={}){
 const key='az'+n,img=o.tint?tinted(key,...o.tint):I[key],W=100,H=W*img.height/img.width,k=o.limp??1
 if(n===9){
  const f=sin(T*12+sd)*k;push(0,3.5*f)
  sway(img,W,H,u=>{const a=max(0,abs(u*2-1)-.16)/.84;return -21*f*a**1.25},10)
  pop();return
 }
 push(0,H/2,.07*sin(T*2.1+sd)*k);bend(img,W,H,v=>k*(4.6*sin(T*4.2+sd-v*2.2)*(1-v)**1.15+1.3*sin(T*2.7+sd)*v),6);pop()
}
function enemy(n,x,y,w,t=0,g=0,side=1){
 if(t>1.4)return
 const q=max(0,t),z=w/100,sd=floor(w*13.7)%61,style=fate(g),alive=t<=0
 if(alive){
  push(x,y+4*sin(T*3.1+sd),0,side*z,z)
  if(n===8||n===2){for(let j=0;j<4;j++){const e=(T*2.2+j/4)%1;puff(32+44*e,34+34*e,9+17*e,j,.34*(1-e))}flash(n===8?30:20,n===8?22:33,n===8?.82:1.35,.44)}
  const under=style==='shot'&&t>-.3;if(under)c.translate(1.6*sin(T*71),1.2*sin(T*87))
  floater(n,sd);if(under&&F%6<1)adding(()=>{alpha(.3);floater(n,sd,{tint:['#ffffff',1]})});pop();return
 }
 const boom=style==='boom',lateK=style==='ice'||style==='zap'?.22:0,p=max(0,q-lateK),at=e=>[x+side*(style==='sonic'?210:70)*(1-exp(-1.7*e))/1.0,y-46*e+(boom?210:345)*e*e]
 const [X,Yy]=at(p),A=1-E(1,1.4,q)
 if(!boom&&style!=='ice')for(let j=9;j>0;j--){const e=p-j*.05;if(e<=0)continue;const [a,b]=at(e);puff(a+3*sin(j*2+sd),b-j*1.4,w*(.27+.05*j),j+sd,.5*A*(1-j/10),1)}
 push(X,Yy,0,side*z,z);alpha(A)
 const col=style==='burn'?['#1b0c08',.85]:style==='ice'?['#a8ecff',.78]:style==='melt'?['#7ed52c',.42]:style==='zap'?(q<.3&&floor(T*26)%2?['#eafcff',.95]:['#141226',.75]):boom?['#1a0d08',.5]:q<.05?['#ffffff',.5]:null,o={limp:.35,...(col?{tint:col}:{})}
 if(boom||style==='ice'&&p>.12){const e=boom?q:p-.12;for(let j=0;j<4;j++){const lx=j%2?25:-25,ly=j>1?13:-13,vx=lx*(3.2+rand(sd+j)*2),vy=ly*4-38;push(lx+vx*(1-exp(-1.8*e)),ly+vy*e+80*e*e,e*(5+4*rand(sd+j+3))*(j%2?1:-1));c.beginPath();c.rect(-26,-14,52,28);c.clip();c.translate(-lx,-ly);floater(n,sd,o);pop()}}
 else{push(0,0,p*(.9+3.1*p)*(sd%2?1:-1)+.05);floater(n,sd,o);pop();if(style==='shot'||style==='burn'){flash(18,12,-1.2+.5*sin(T*9),.34*(1-E(.5,1.2,q)))}if(style==='zap'&&q<.5)lightning(-30,-12,34,16,'#4fb8ff',.4,sd,1)}
 pop()
}
function groundWar(){
 for(const {stop,d,x,i} of B.zombies){
  const t=T-stop,X=x+d*max(0,-t)*151
  if(t<-5||t>1.45||X<-100||X>2020)continue
  const big=i%6===0,h=big?130:93+21*rand(i);zombie(i,big?14:0,X,Y-h*.5,h,t,d,0,false,151)
 }
}
// ---------- The guns ----------
function tumble(x,y,rot,fn){push(x,y,rot);fn();pop()}
function missile(pt,s,z,sz=1){
 for(let k=14;k>0;k--){const u=s-.017*k;if(u<=0)continue;const [a,b]=pt(u);puff(a,b-k*1,(11+k*2.7)*sz,k+z,.52*(1-k/15))}
 const [a,b]=pt(s),[e,f]=pt(max(0,s-.012));push(a,b,atan2(b-f,a-e||1));flash(-20*sz,0,PI,.46*sz);spr('rocket',0,0,15*sz,52*sz,PI/2);pop()
}
function fire(g,x,y,X,Y,s,sz=1){
 if(s<0||s>1.35)return
 const len=hypot(X-x,Y-y)/sz,co=hues[g],a=atan2(Y-y,X-x),r=min(1,s),q=len*r,arc=min(165,len*.37),lp=sin(r*PI),sd=floor(abs(x*3+g*11))%53
 push(x,y,a,sz)
 const smoke=(k,w=1)=>{const e=s-k;if(e>0&&e<.6)for(let j=0;j<3;j++)puff((16+18*j+70*e)*w,(j-1)*7*w-40*e*e,(16+80*e)*w,j+k*9,.36*(1-e/.6))}
 const stream=(n,fl,spread,l,w,col,m=.55)=>{
  for(let i=0;i<n;i++){const k=i*(1-fl)/max(1,n-1),u=(s-k)/fl,j=(rand(i*7+sd)-.5)*spread;if(u>=0&&u<=1)tracer(len*u,j*u,min(l,len*u*.9),w,j/max(60,len),col);const e=s-k;if(e>=0&&e<.05)flash(0,0,(rand(i+sd)-.5)*.35,m*(.8+.5*rand(i*3+sd)));const h=e-fl;if(h>=0&&h<.13&&i<n-1){lite(len,j,15,col,1-h/.13);const b=PI+(rand(i+sd*2)-.5)*2;line(len+cos(b)*70*h,j+sin(b)*70*h,len+cos(b)*170*h,j+sin(b)*170*h,'#ffe9b0',2)}}
  if(s<.9)lite(0,0,62,col,.28+.2*rand(F))}
 if(s<1.001)switch(g){
 case 0:stream(11,.17,26,96,15,'#ff8e14');break
 case 1:
  for(let j=0;j<5;j++){const k=r-j*.1;if(k<=0)continue;const h=20+92*k,f=(1-.55*k)*(1-j*.14)
   push(k*len,0);alpha(f);c.beginPath();c.ellipse(-h*.3,0,h*.42,h,0,-1.12,1.12);paint(null,'#ffffff3d',17);c.beginPath();c.ellipse(-h*.3,0,h*.42,h,0,-1.05,1.05);paint(null,'#ffd76ab0',5);c.beginPath();c.ellipse(-h*.3,0,h*.42,h,0,-.9,.9);paint(null,'#fffbe8',1.8);pop()}
  if(s<.3)lite(0,0,80*(1-s/.3),gold,.8);break
 case 2:{const k=E(0,.03,s)*(1-E(.48,.66,s));if(k>0){ray(0,0,len,0,6.5,cyan,k);lite(0,0,46,cyan,k);lite(len,0,58,cyan,k);burst(len,0,(s*4.3)%.5,PI,'#9ff6ff',8,300,floor(s*8.6)*7,2.4)}break}
 case 3:for(let z=0;z<2;z++){
   const w=r-z*.13;if(w<=0)continue;const pt=u=>[u*len,(z?46:-58)*sin(PI*u)]
   for(let j=7;j>0;j--){const u=w-j*.013;if(u>0)glow(...pt(u),13-j,'#ff7ea8',.34*(1-j/8))}
   push(...pt(w),T*31+z);dot(0,0,25,'#dfe9f42e');for(let j=0;j<4;j++){c.rotate(PI/2);poly([0,-6,27,-11,10,7,0,7],j%2?'#f4f8ff':'#aab8cc',K,1.8)}dot(0,0,6,'#4a536b',K,1.5);dot(0,0,2.4,'#101522');pop()}
  break
 case 4:smoke(0,1.2);for(const j of [-1,0,1]){const h=j*min(103,len*.34)-33,w=min(1,max(0,s*1.08-.04*(j+1)));if(w>0)missile(u=>[u*len,h*sin(PI*u)],w,j*5)}break
 case 5:{const h=min(54,len*.09),pt=u=>[u*len,-4*h*u*(1-u)];smoke(0,1.9);if(s<.12)flash(0,0,0,1.7*(1-s*3));for(let k=1;k<9;k++){const u=r-k*.03;if(u>0)puff(...pt(u),8+k*3.2,k,.3*(1-k/9))}
  const [u,v]=pt(r),[e,f]=pt(r-.01);push(u,v,atan2(v-f,u-e));tracer(0,0,min(150,q*.8),30,0,'#ff9a2a',.9);poly([-24,-9,8,-9,27,0,8,9,-24,9],hor(-24,50,'#3a4054','#8d97ad','#e8c56a'),K,2.4);pop();break}
 case 6:{const pt=u=>[len*u,-4*arc*u*(1-u)];smoke(0,1.4);for(let k=22;k>0;k--){const u=r-k*.013;if(u>0)puff(...pt(u),9+k*1.8,k,.42*(1-k/23))}
  const [u,v]=pt(r),[e,f]=pt(max(0,r-.01));push(u,v,atan2(v-f,u-e||1));metal(-20,-10,38,20,'#4c566e');dot(16,0,10,'#c9842a',K,2.6);poly([-20,-10,-32,-15,-27,0,-32,15,-20,10],'#2b3142',K,2);pop();lite(u,v,17,'#ff9a3a',.5);break}
 case 7:for(const j of [-1,0,1]){const k=min(1,max(0,s*1.12-.1*abs(j)));if(k<=0||k>=1)continue;const pt=u=>[len*u,49*j*sin(u*PI)-30*sin(u*PI)]
   for(let f=6;f>0;f--){const u=k-f*.024;if(u>0){const [a,b]=pt(u);dot(a,b+f*1.6,6.4-f*.8,'#6cb528')}}
   const [u,v]=pt(k),wob=1+.16*sin(T*31+j*2);glow(u,v,26,'#9dff4a',.42);dot(u,v,14*wob,'#4f9a1c','#234d0c',2.4,11/wob);dot(u-1,v-1,9*wob,'#9ee83c',null,0,7/wob);dot(u-4,v-5,3.2,'#f2ffd0')}break
 case 8:for(let j=-5;j<=5;j++){const k=min(1,s*1.25-.022*abs(j)-.05);if(k>0&&k<1)tracer(len*k,j*17*k,44,8,j*.06,j%2?'#e9d24a':'#a9d84a')}if(s<.1)flash(0,0,0,.6);break
 case 9:{const k=.75+.25*rand(F);push();alpha(k);lightning(0,0,len,0,'#4fb8ff',1.05,sd,4);if(rand(floor(F/4))>.35)lightning(0,0,len*.86,len*.1*(rand(floor(F/5))-.5),'#4fb8ff',.5,sd+40,1);pop();lite(len,0,92,'#4fb8ff',.55*k);break}
 case 10:{const h=min(40,len*.07),pt=u=>[len*u,-4*h*u*(1-u)],[u,v]=pt(r),[e,f]=pt(max(0,r-.01));push(u,v,atan2(v-f,u-e||1));tracer(-30,0,min(170,q*.8),16,0,'#ffe2a0',.6);metal(-104,-4,112,8,'#a9763a','#e2b06a','#5a3a1c');poly([-17,-15,33,0,-17,15,-7,0],hor(-17,50,'#7d8aa0','#f4f8ff'),K,2.4);for(const z of [-1,1])poly([-104,3*z,-90,13*z,-74,3*z],'#d9463a',K,1.4);pop();break}
 case 11:{const n=30;for(let i=0;i<n;i++){const k=(rand(i+sd)+T*1.9)%1;if(k>r*1.05)continue;const w=(rand(i*7+sd)-.5)*132*k;glow(len*k,w,13+44*k,i%3?'#d9f6ff':'#8fdcff',.42*sin(PI*min(1,k*1.05)))}for(let i=0;i<26;i++){const k=(rand(i*3+sd)+T*2.6)%1;if(k<r)dot(len*k,(rand(i*11+sd)-.5)*118*k,1.3+rand(i)*2.7,white)}lite(0,0,34,cyan,.6);break}
 case 12:{const h=len*sin(s*PI*.5),v=lp*118;for(let j=4;j>=0;j--){push(h-j*7,v*(1-j*.05),15*T-j*.55);alpha(j?.2-.035*j:1);pathL([-27,10,0,-10,27,10],K,14);pathL([-27,10,0,-10,27,10],'#e0a63c',9);pathL([-22,7,0,-9,22,7],'#ffe9a8',2.6);pop()}break}
 case 13:{const k=E(0,.05,s)*(1-E(.8,1,s));for(let j=-2;j<=2;j++){const w=j*47*(.41+.59*sin(PI*r));ray(0,0,len,w,2.6,'#ff46d0',k)}lite(0,0,58,pink,k);lite(len,0,80,'#ff6ade',k*.8);break}
 case 14:if(r<.32){const k=r/.32;lite(0,0,24+52*k,gold,k);for(let i=0;i<9;i++){const e=(k*2+i/9)%1,b=i*.7;line(cos(b)*70*(1-e),sin(b)*70*(1-e),cos(b)*52*(1-e),sin(b)*52*(1-e),'#ffe9a0',2.4)}}else{const k=E(.32,.36,r)*(1-E(.88,1,s));ray(0,0,len,0,10,'#ffb42e',k);lite(0,0,60,gold,k);lite(len,0,120,'#ffb42e',k);burst(len,0,(s*3.7)%.5,PI,gold,12,420,floor(s*7.4)*5,3)}break
 case 15:stream(7,.2,40,78,14,'#ff6a1e',.7);for(let j=0;j<5;j++){const e=(s-.24-j*.15)*1.0;if(e>0&&e<.42){const px=len*(.8+.2*rand(j+sd)),py=(rand(j*5+sd)-.5)*88;if(e<.07)spr('ex0',px,py,64,0,j,1-e/.07);puff(px,py-20*e,20+66*e,j,.62*(1-e/.42),1)}}break
 case 16:for(let i=0;i<15;i++){const k=i/15,e=(s-k*.86)*1.5;if(e<=0)continue;const u=len*(k+.5/15),up=(30+44*rand(i*5+sd))*min(1,e*7)*(1-E(.55,1.1,e)),w=len/15*.62;if(e<.5)lite(u,0,34,'#ff7a1c',.55*(1-e*2),20)
   if(up>1)poly([u-w,5,u-w*.5,-up*.62,u-w*.05,-up,u+w*.42,-up*.7,u+w,5],vert(-up,up+5,'#d9cfe6','#8d82ab','#4a3f6a'),K,2.4);puff(u,-14-46*e,18+62*e,i,.5*(1-E(.15,.75,e)))}break
 case 17:if(s<.29){const k=s/.29;lite(0,0,30+80*k,cyan,k);for(let i=0;i<4;i++)shock(0,0,((s*3+i*.16)%.6),70,cyan)}else{const k=1-E(.85,1,s);ray(0,0,len,0,19,cyan,k);push();alpha(k);lightning(0,0,len,0,'#7fe9ff',.8,sd,3);pop();lite(len,0,150,cyan,k)}break
 case 18:for(let j=0;j<4;j++){const u=q-j*50;if(u>0&&u<len)tracer(u,17*sin(u*.03),46,11,.45*cos(u*.03),j%2?'#ffd23a':'#36c8ff')}break
 case 19:for(let i=0;i<3;i++){const h=(i-1)*52*lp;lite(q,h,34,teal,.7);push(q,h,T*19);dot(0,0,18,'#22314f','#9befff',2.6);for(let j=0;j<6;j++){c.rotate(PI/3);poly([13,-3,25,1,13,6],'#d9f6ff',K,1)}dot(0,0,6,cyan);pop();tracer(q-16,h,min(70,q*.6),16,0,'#2fd6ff',.6)}break
 case 20:for(const d of [-1,1]){const h=d*100*lp,b=atan2(d*312*cos(r*PI),len);tracer(q,h,min(120,q*.8),17,b,'#ff5a48');push(q,h,b);poly([-6,-9,30,0,-6,9,2,0],hor(-6,36,'#aeb9cc',white),K,2);pop()}break
 case 21:for(let i=0;i<6;i++){const u=min(1,s*1.2-i*.04);if(u<=0||u>=1)continue;const px=u*len,py=-86*sin(u*PI)+sin(i*3)*22;for(let k=1;k<5;k++)glow(px-k*13,py+k*3,13-k*2,'#ff7a1c',.5-.1*k);lite(px,py,26,'#ff7a1c',.7);chunk(px,py,10,i,T*9+i);dot(px,py,3.4,'#ffd77a')}break
 case 22:{push(q,0);alpha(1-E(.85,1,r));adding(()=>{c.drawImage(flameTex('fire'),30,-46,-170,92)});poly([-50,-5,0,-25,44,0,0,25,-50,5],hor(-50,95,'#ffd65000','#ffe9a0',white),null);lite(18,0,54,gold,.9);pop();break}
 case 23:for(let j=11;j>=0;j--){const u=q-j*17;if(u>0)spr('ex1',u,sin(u*.032-6*T)*31,(66-j*3.6),0,T*6+j,.92-.06*j)}lite(q,sin(q*.032-6*T)*31,74,'#ff7a1c',.8);break
 case 24:for(const j of [-1,1])for(let i=0;i<4;i++){const k=max(0,r-i*.054);if(k>0&&k<1)tracer(k*len,j*67*sin(PI*k),50,11,atan2(j*209*cos(k*PI),len),i%2?'#ffc93a':'#3ee06a')}break
 }
 pop()
}
function pattern(i,x,y,X,Y,s,z){
 if(i<25)return fire(i,x,y,X,Y,s,z)
 if(s<0||s>=1)return
 const k=hypot(X-x,Y-y)/z;push(x,y,atan2(Y-y,X-x),z)
 if(i===25){const pt=u=>[k*u,-40*sin(PI*u)];for(let j=8;j>0;j--){const u=s-j*.02;if(u>0)glow(...pt(u),22-j*2,'#ff5a6a',.34*(1-j/9))}push(...pt(s),s*9);dot(0,0,24,vert(-24,48,'#ff7a84','#c8102e'),K,2.6);dot(-7,-2,16,'#fff6f2',null);dot(-2,-2,14,'#d92140',null);poly([9,-7,12,-1,18,-1,13,3,15,9,9,5,3,9,5,3,0,-1,7,-1],white);pop()}
 if(i===26)for(let j=0;j<5;j++){const u=min(1,s*1.25-j*.06);if(u<=0||u>=1)continue;const h=(j-2)*32*sin(u*PI);tracer(k*u-6,h,46,12,0,[cyan,hot,gold][j%3],.7);push(k*u,h,9*u+j);metal(-10,-10,20,20,['#4fa8c8','#d9465a','#e0a63c'][j%3]);pop()}
 if(i===27){const r=17+13*sin(s*PI);for(let j=6;j>0;j--)glow(k*max(0,s-j*.022),0,r*1.5-j*2,'#ff9a1f',.3);lite(k*s,0,r*3.6,'#ffb42e',.8);dot(k*s,0,r,stops(c.createRadialGradient(k*s,0,1,k*s,0,r),[0,'#ffffff'],[.45,'#fff0a0'],[1,'#ffae1c']));push(k*s,0,3*T);for(let j=0;j<12;j++){c.rotate(PI/6);poly([r*1.05,-3.4,r*(1.4+.25*sin(T*21+j)),0,r*1.05,3.4],'#ffd24a')}pop()}
 if(i===28)for(let j=-1;j<=1;j++){const u=max(0,s-.085*abs(j));if(!u)continue;const h=j*61*sin(u*PI);tracer(k*u,h,110,20,atan2(j*190*cos(u*PI),k),gold);push(k*u,h,atan2(j*190*cos(u*PI),k));poly([-26,-6,-12,-13,34,0,-12,13,-26,6,-16,0],hor(-26,60,'#b87a1c',gold,'#fff3b8'),K,2);pop()}
 pop()
}
// The gun turns to its target on the pedestal, kicks back, smokes and throws out its cases.
const CLIPS={1:[[.09,0],[.83,0],[.86,.37],[.94,.44],[.967,.584],[.946,.7],[.864,.83],[.56,.825],[.7,1],[.08,1],[.16,.835],[.08,.78],[0,.4]],
 12:[[.01,.0],[1,.0],[1,.69],[.55,.77],[.735,1],[0,1],[.255,.798],[0,.74]],
 9:[[0,0],[.936,0],[.936,.196],[.827,.272],[.82,.8],[.953,1],[0,1]],
 6:[[0,0],[.59,0],[.595,.245],[.78,.383],[.65,.59],[.57,.79],[.91,1],[0,1],[.15,.82],[.26,.778],[.14,.66],[0,.62]],
 4:[[0,0],[.86,0],[.81,.355],[.945,.507],[1,.719],[.8,.822],[.65,.822],[.76,1],[0,1]],
 0:[[0,0],[.75,0],[.8,.263],[1,.243],[1,.645],[.59,.708],[.727,1],[0,1]],
 15:[[0,0],[.75,0],[.75,.111],[.851,.222],[.71,.418],[1,.267],[1,.393],[.65,.70],[1,1],[0,1]],
 2:[[0,0],[.924,0],[.924,.586],[.574,.718],[.461,.698],[.622,1],[0,1]]}
const STIFF=[4,7,8,9,14,16]
function swing(list,mx,my,d,at,tilt=0){
 let prev=null,next=null
 for(const e of list){if(e.a<=T)prev=e;else{next=e;break}}
 const ang=e=>{if(!e)return 0;const [u,v]=at(e),b=atan2(v-my,u-mx)-tilt;return clamp(atan2(sin(b),d*cos(b)),-.62,.42)}
 if(!prev)return ang(next)*(next?E(next.a-.7,next.a-.06):0)
 if(!next||T<prev.end)return ang(prev)
 return mix(ang(prev),ang(next),E(min(prev.end,next.a-.12),next.a-.04))
}
function turret(g,x,y,h,q,aim=0){
 const f=I['ag'+g],w=f.width*h/f.height,burstGun=g===0||g===15,on=q>=0&&q<(burstGun?.62:9)
 const kick=q<0?0:burstGun?(q<.62?h*(.022+.02*abs(sin(T*61))):0):h*(.13*exp(-9*q)-.045*exp(-4*q)*sin(13*q)),rot=clamp(aim*(STIFF.includes(g)?.22:.62),-.34,.26)-(burstGun?0:.07*exp(-7*max(0,q)))*(q>=0?1:0),py=-h*.27
 push(x,y)
 const cl=CLIPS[g]
 const pic=()=>{push();if(cl){poly(cl.flatMap(([p,v])=>[w*(p-.5),h*(v-1)]),null);c.clip()}c.drawImage(f,-w/2,-h,w,h);pop()}
 push();c.beginPath();c.rect(-w/2-2,py-1,w+4,-py+3);c.clip();pic();pop()
 push(-kick,py,rot);c.translate(0,-py)
 push();c.beginPath();c.rect(-w*.9,-h*1.3,w*2.2,h*1.3+py+h*.035);c.clip();pic();pop()
 if(g===1||g===3||g===13){
  push(w*(g===3?.184:.23),-h*(g===3?.5:.55),T*(g===3?(on&&q<1?26:9):4));for(let i=0;i<8;i++){c.rotate(PI/4);dot(h*.14,0,h*.014,g===13?pink:gold,K,1)}pop()
 }
 if(g===1){
  const k=q>=0&&q<.5?1+.12*exp(-9*q)*sin(q*70):1;push(.332*w,-.402*h,0,k)
  dot(0,0,w*.118,'#502917',K,2.7,h*.224);for(const a of [1,.85,.66,.38])ring(0,0,w*.13*a,gold,1.7,h*.224*a)
  for(let i=0;i<12;i++){const a=T*3+i*PI/6;line(0,0,w*.087*cos(a),h*.15*sin(a),gold,1.3)}dot(0,0,w*.035,'#ffedac',gold,2,h*.066);pop()
 }
 manned(g,w,h,q)
 if(g===9){lite(.19*w,-.785*h,26+12*sin(T*13),'#4fb8ff',.8);if(rand(floor(F/5))>.45)lightning(.19*w,-.785*h,.19*w+30*(rand(F)-.5),-.4*h,'#4fb8ff',.3,g,1)}
 if((g===5||g===15||g===0||g===6)&&q>.1&&q<1.3)for(let i=0;i<3;i++){const e=(q*1.1+i/3)%1;puff(w*.44+8*e,-h*.52-46*e,9+22*e,i,.34*(1-e)*(1-E(.6,1.3,q)))}
 pop()
 if(burstGun&&q<.8)for(let i=0;i<7;i++){const e=q-i*.085;if(e<0||e>.7)continue;const v=60+50*rand(i+g);push(-w*.05-v*e,-h*.5-v*1.7*e+330*e*e,e*19+i);box(-5,-2.2,10,4.4,'#f0c04a','#5a3a10',1.2);pop()}
 pop()
 metal(x-w*.52,y-6,w*1.04,20,'#909eb7');stripe(x-w*.46,y-1,w*.92,11)
 const mx=w*[.444,.47,.465,.38,.235,.46,.168,.399,.43,.26,.46,.45,.46,.41,.39,.46,.25,.45][g]-kick,my=-h*[.50,.50,.53,.48,.79,.47,.709,.58,.41,.84,.56,.37,.71,.53,.65,.73,.085,.53][g]
 return [x+mx*cos(rot)-(my-py)*sin(rot),y+py+mx*sin(rot)+(my-py)*cos(rot)]
}
// Wings, sails and tails give a little; the engine burns.
function jet(i,x,y,w,angle=0,smoke=false){
 if(typeof smoke!=='boolean')smoke=!!smoke
 const f=I['as'+i],h=w*f.height/f.width,sd=i*1.7,m=7,amp=w*.02
 push(x,y+3.2*sin(T*2.6+sd),angle+.022*sin(T*3.3+sd))
 thruster(-.38*w,.008*w,PI,w*(.5+.16*rand(F+i)),w*.17)
 for(let j=0;j<3;j++){const e=(T*1.9+j/3)%1;puff(-w*(.62+.7*e),4*e,8+19*e,j,.2*(1-e))}
 sway(f,w,h,u=>amp*sin(T*7.5+sd+u*4.4)*(1-u)**1.1,m)
 tailMark(i,w)
 if(smoke){for(let j=0;j<9;j++){const k=(j/9+T*1.5)%1;puff(-w*(.28+.79*k),-k*60,23+k*57,k*3,1-k,1)}sparks(-w*.29,0,T,8,.61)}
 pop()
}
// ---------- Fights in the air and from the decks ----------
function airBattle(){
 for(const e of B.air){
  const {t,dur,hit,i,g,x,y,X,Y:yy,boss,kind,w,j}=e,q=T-t,a=T-hit
  if(q<-3.5||a>1.5)continue
  const u=max(-3.1,min(0,a)),b=X-270*u,h=yy+sin(u*3.33+j)*min(1,-u*2)*77
  if(!boss&&b<2040&&a<1.4){
   push();alpha(E(-3.1,-2.38,a));enemy(kind,b,h,w,a,g)
   if(j%3===0&&a<-.18&&a>-1.08){const k=(a+1.08)/.9,dx=mix(X+287,x,k),dy=mix(yy+51,y+65,k);trail(dx+36,dy-2,dx,dy,5,pink)}
   pop()
  }
  const [px,py]=flight(i,T),d=late()&&t>99?49:61
  if(q>=0&&q<=dur){const tx=!boss&&follows(g)?b:X,ty=!boss&&follows(g)?h:yy,ang=atan2(ty-py,tx-px),mx=px+d*cos(ang),my=py+d*sin(ang);if(q<.1)flash(mx,my,ang,.7);pattern(g,mx,my,tx,ty,q/dur,.72)}
  if(a>=0)hitFx(g,X,yy,a,atan2(yy-y,X-x),{boss,big:boss?46:42,sd:j%50})
 }
}
function barrage(points){
 for(const e of B.deck){
  let {ix,d,g,t,dur,x,y,hit,whichBoss,n}=e,a=T-hit,q=T-t
  if(q<-2.3||a>1.45)continue
  const [u,v]=points[ix];let X=x,yy=y
  if(whichBoss){const [p,r]=bossPoint(T),[h,k]=bossPoint(hit);x+=p-h;y+=r-k;X=x;yy=y}
  else if(a<1.4){
   X=x+d*max(0,-a)*238;yy=y+min(1,max(0,-a)*2)*38*sin(T*4+ix)
   push();alpha(E(-2.26,-1.76,a));enemy(n,X,yy,102,a,g,d);if(g===9||g===13||g===15)for(const j of [-1,1])enemy(15,X-33,yy+j*54,59,a,g,d)
   if(a>-1.24&&a<-.54&&ix%2===1){const s=(a+1.24)/.7;trail(mix(X,u,s),mix(yy,v,s),mix(X,u,s+.071),mix(yy,v,s+.071),5,pink)}
   if(a>-.54&&a<-.3&&ix%2===1)burst(u,v,a+.54,atan2(yy-v,X-u),pink,8,240,ix);pop()
  }
  if(q>=0&&q<dur){const f=follows(g)&&!whichBoss,tx=f?X:x,ty=f?yy:y;if(q<.09)flash(u,v,atan2(ty-v,tx-u),.8);if(g===6&&x<u){push(u,v,0,-1,1);fire(g,0,0,u-x,y-v,q/dur,.87);pop()}else fire(g,u,v,tx,ty,q/dur,.81)}
  if(a>=0)hitFx(g,x,y,a,atan2(y-v,x-u),{boss:whichBoss,big:whichBoss?66:54,sd:ix*7+n})
 }
}
function fight(muz){
 for(const e of active){
  let {a,dur,end,j,i,g,x,y,d,plane,b,w,id,air,m}=e,age=T-end,p=(T-a)/dur
  if(b)[x,y]=target(end,id)
  const v=max(-age,0),X=b?x:x+d*v*(air?222:164),yy=b?y:y+(air?min(1,v)*55*sin(v*3.1+id):0)
  if(!b&&X>-105&&X<2028)zombie(id,m,X,yy,w,age,d,g,air)
  let [u,vv,wid,rot]=plane?planeAt(i,T):muz[j]
  if(plane){u+=.43*wid*cos(rot);vv+=.43*wid*sin(rot)}
  if(g===16&&!plane){vv=Y-7;if(b){y=vv;x=1490}}
  const tx=follows(g)?X:x,ty=follows(g)?yy:y
  if(p>=0&&p<1)pattern(g,u,vv,tx,ty,p,plane?.65:early?1:.83)
  if(age>=0)hitFx(g,x,y,age,atan2(y-vv,x-u),{boss:b,big:b?54:g===6?64:42,sd:id%50})
 }
}
// ---------- Bosses that breathe: the picture is bent, not slid ----------
const BOSSBEND={3:0,6:19,9:7,12:25}
function bossWave(x,y,w,h){
 if(L===3){const v=sat(.5-y/h);return [15*sin(T*2.2-v*2.8)*v**1.2,5*sin(T*1.6+v*2)*v]}
 const u=abs(x)/(w/2),f=sin(T*(L===12?5.2:L===9?8.5:3.1)-u*1.35);return [0,-BOSSBEND[L]*u**1.6*f+2.5*sin(T*2.3)]
}
function bossSkin(m,hurt=0){
 const w=306,h=m.height*306/m.width
 const pass=()=>{
  if(L===3){push(0,h/2);bend(m,w,h,v=>bossWave(0,h/2-v*h,w,h)[0],16);pop()}
  else sway(m,w,h,u=>bossWave((u-.5)*w,0,w,h)[1],24)
 }
 pass();if(hurt>.03)adding(()=>{alpha(min(.6,hurt));pass()})
}
// Two armoured shutters over a hatch of the Brood Carrier
function hatch(x,y,r,shut,rot){
 push(x,y,rot);const hexa=[];for(let i=0;i<8;i++){const a=PI/8+i*PI/4;hexa.push(cos(a)*r,sin(a)*r*1.02)}
 poly(hexa,null);c.clip()
 for(const d of [-1,1]){push(0,d*r*1.04*(1-shut));c.beginPath();c.rect(-r-2,d<0?-r-3:0,2*r+4,r+3);c.clip()
  poly(hexa,vert(-r,2*r,'#8a63c9','#54338c','#2c1a52'));for(let i=-3;i<4;i++){line(i*r*.29,-r,i*r*.29,r,'#1d1038',2);line(i*r*.29+1.6,-r,i*r*.29+1.6,r,'#a98be0',.7)}
  poly(hexa,null,'#1b0f33',5);for(let i=-3;i<=3;i++)poly([i*r*.3-r*.12,-r*.1,i*r*.3+r*.03,-r*.1,i*r*.3+r*.12,r*.1,i*r*.3-r*.03,r*.1],'#ffc233');line(-r,0,r,0,K,2);pop()}
 pop()
}
// A hole burnt through a wing
function burnt(x,y,r,sd){
 push(x,y,sd);const p=k=>{const a=[];for(let i=0;i<11;i++){const b=i*TAU/11,v=r*k*(.78+.4*rand(sd*9+i));a.push(cos(b)*v,sin(b)*v)}return a}
 poly(p(1.35),'#2a120aa8');poly(p(1.02),'#8c4a24','#ff8a24',2.2);poly(p(.86),'#b07a5e');pop();lite(x,y,r*1.5,'#ff6a1c',.35+.2*sin(T*9+sd))
 for(let i=0;i<4;i++){const e=(T*.8+i/4+sd)%1;puff(x+7*sin(e*5+i),y-r*.4-46*e,8+22*e,i+sd,.5*(1-e),1)}
}
const bossHurt=()=>{let k=0;for(const e of active)if(e.b&&T>=e.end)k+=.42*exp(-(T-e.end)*15);return k}
// ---------- Station and camera ----------
function suspension(){let y=1.5*sin(T*1.7)*(L>1?1:.4);for(const e of active){const q=T-e.a;if(e.plane||q<0||q>.8)continue;y+=([5,6,17,4].includes(e.g)?5.5:e.g===0||e.g===15?.6:2)*exp(-7*q)*sin(24*q)}return y}
const handX=()=>4.2*sin(T*.83)+2.1*sin(T*2.07+1),handY=()=>3*sin(T*.67+2)+1.6*sin(T*1.87),handA=()=>.0016*sin(T*.59)+.0007*sin(T*1.73+1)
const thud=()=>{let k=0;for(const e of active)if(T>=e.end&&fate(e.g)==='boom')k+=3.4*exp(-8.5*(T-e.end));return min(8,k)}

// ===================== The fortress =====================
// One fort that grows from a single bunker to 25 crews. Every structure stays once it is built.
// Local units: ground line y=0, up is negative, x=0 is the keep.
const FORTFLOORS=[0,112,104], fortS=()=>L===1?1:L===2?1.02:[3,6,9,12].includes(L)?.84:.92
const inkGrad=(y0,h,a=['#ffffff','#dfe7f2','#aebcd2','#7d8cab'])=>vert(y0,h,...a)
function rivets(x0,x1,y,step=17){for(let x=x0;x<=x1;x+=step)bolt(x,y,1.9)}
function grime(x,y,w,h,sd,n=9){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();for(let i=0;i<n;i++){const u=x+rand(sd+i*3)*w,v=y+rand(sd+i*7)*h*.6,l=10+rand(sd+i)*h*.5;box(u,v,1.4+rand(sd+i*5)*3,l,'#3b456322')}for(let i=0;i<n/2;i++){const u=x+rand(sd+i*13)*w,v=y+rand(sd+i*17)*h;pathL([u,v,u+5,v+4,u+3,v+10,u+9,v+14],'#3b456355',1.2)}c.restore()}
function sandbags(x,y,n,sd=0){for(let r=0;r<2;r++)for(let i=0;i<n-r;i++){const u=x+(i-(n-r-1)/2)*21+(rand(sd+i+r*9)-.5)*4,v=y-7-r*11;box(u-11,v-7,22,13,vert(v-7,13,'#d8c08c','#9a7c4c'),K,2,6);line(u-6,v-2,u+5,v-3,'#7d6238',1.2)}}
function slit(x,y,w,h=13){box(x-w/2-4,y-4,w+8,h+8,'#6c7994',K,2.4,3);box(x-w/2,y,w,h,'#140f1c',K,2,2);box(x-w/2+3,y+h-5,w-6,3,'#ff9a35');glow(x,y+h/2,w*.62,'#ffa13a',.4,15)}
function litWin(x,y,w,h,col='#ffd77a'){box(x-3,y-3,w+6,h+6,'#5d6a86',K,2,3);box(x,y,w,h,vert(y,h,'#fff2c4',col,'#d98a34'),K,1.6,2);line(x+w/2,y,x+w/2,y+h,K,2);poly([x+2,y+2,x+w*.4,y+2,x+w*.16,y+h-2,x+2,y+h-2],'#ffffff55')}
function roundel(x,y,r=13){dot(x,y,r,'#46536f',K,2.6);dot(x,y,r*.68,'#0d2036',K,1.8);dot(x,y,r*.4,teal);line(x-r*.6,y,x+r*.6,y,K,1.6);line(x,y-r*.6,x,y+r*.6,K,1.6)}
function parapet(x0,x1,y,step=26){box(x0,y,x1-x0,9,vert(y,9,'#f4f7fd','#8796b3'),K,2.6);for(let x=x0;x<x1-6;x+=step)box(x,y-13,Math.min(step*.6,x1-x),15,vert(y-13,15,'#ffffff','#9fb0cb'),K,2.4,2)}
// ---------- Painted once, then stamped ----------
const FORTART={}
function art(key,w,h,fn){let a=FORTART[key];if(!a){a=FORTART[key]=cache(w,h,fn,-w/2,-h+30,1.5);a.w=w;a.h=h}return a}
function stamp(key,w,h,fn,x=0,flip=1){const a=art(key,w,h,fn);if(flip<0){push(x,0,0,-1,1);c.drawImage(a,-w/2,-h+30,w,h);pop()}else c.drawImage(a,x-w/2,-h+30,w,h)}
function pillboxArt(){
 const w=150,h=84
 poly([-w/2-16,0,-w/2-2,-h+16,w/2+2,-h+16,w/2+16,0],inkGrad(-h,h),K,4)
 poly([-w/2-16,0,-w/2-10,-22,w/2+10,-22,w/2+16,0],'#566480',K,2.6);rivets(-w/2-2,w/2,-11)
 line(-w/2+2,-46,w/2-2,-46,'#7f8eab',2);for(const x of [-34,34])line(x,-46,x,-22,'#7f8eab',2)
 grime(-w/2,-h+16,w,h-20,3)
 slit(0,-60,w-64);box(-15,-44,30,44,vert(-44,44,'#7a879f','#3f4b66'),K,3,3);box(-10,-39,20,12,'#1a2740',K,1.6,2);dot(9,-18,2.4,gold,K,1)
 for(const d of [-1,1]){box(d*54-11,-40,22,14,'#2a3550',K,2,2);for(let i=0;i<3;i++)line(d*54-8,-36+i*4,d*54+8,-36+i*4,'#8b9ab8',1.4)}
 box(-w/2-14,-h,w+28,18,inkGrad(-h,18),K,3.6,4);stripe(-w/2-7,-h+7,w+14,8)
 sandbags(-w/2-10,2,3,1);sandbags(w/2+12,2,3,5)
}
function towerArt(){
 const h=176
 poly([-52,0,-38,-h+18,38,-h+18,52,0],hor(-52,104,'#7c8aa8','#eef3fb','#ffffff','#c2cfe2','#7383a2'),K,4)
 for(let i=1;i<4;i++){const y=-i*40;line(-51+i*3.5,y,51-i*3.5,y,'#7f8eab',2.4);rivets(-40+i*3,40-i*3,y+7,19)}
 grime(-44,-h+20,88,h-20,31,12)
 poly([-52,0,-49,-26,49,-26,52,0],'#4d5a77',K,2.6)
 roundel(0,-136,14);litWin(-23,-104,18,20);litWin(6,-104,18,20);litWin(-9,-68,18,16,'#8cf2ff')
 box(-14,-44,28,44,vert(-44,44,'#7a879f','#3f4b66'),K,3,3);stripe(-11,-40,22,7)
 for(const s of [-1,1])poly([s*36,-h+34,s*62,-h+14,s*36,-h+14],'#6d7b98',K,2.6)
 box(-66,-h,132,17,inkGrad(-h,17),K,3.6,4);stripe(-60,-h+7,120,8)
 box(56,-h+18,14,h-18,null,K,2.4);for(let y=-h+26;y<-4;y+=12)line(57,y,69,y,'#cdd8ea',3)
}
function bastionArt(){
 const h=140
 poly([-64,0,-48,-h+20,48,-h+20,64,0],hor(-64,128,'#6d7b99','#e6edf7','#ffffff','#b8c6dc','#66759a'),K,4.4)
 poly([-64,0,-60,-34,60,-34,64,0],'#46536f',K,3);rivets(-48,48,-17,16)
 for(const y of [-70,-104])line(-58-y*.1-10,y,58+y*.1+10,y,'#7f8eab',2.4)
 grime(-54,-h+20,108,h-20,77,12)
 slit(0,-94,46,12);roundel(0,-58,12)
 for(const s of [-1,1]){poly([s*30,-34,s*44,-34,s*50,0,s*34,0],'#94a4c1',K,2.4)}
 for(const s of [-1,1])poly([s*46,-h+38,s*72,-h+18,s*46,-h+18],'#5f6d8b',K,2.6)
 box(-76,-h+10,152,13,inkGrad(-h+10,13),K,3.4,3);stripe(-70,-h+13,140,7);parapet(-76,76,-h+2,27)
}
function wallArt(){ // between two towers, 150 wide
 box(-78,-62,156,62,inkGrad(-62,62),K,3.6)
 for(let x=-52;x<=52;x+=52){line(x,-62,x,0,'#7f8eab',2.4);rivets(x-18,x+20,-54,19)}
 box(-78,-18,156,18,'#4d5a77',K,2.6);grime(-76,-60,152,44,19,14)
 box(-34,-46,68,20,'#24304c',K,2.4,3);stripe(-30,-42,60,12)
 pipe(-78,-24,156,8);parapet(-78,78,-70,26)
 for(const s of [-1,1])lampLED(s*64,-38,'#ffb347',3)
}
function keep1Art(w){return()=>{
 const h=112
 poly([-w/2-14,0,-w/2,-h+18,w/2,-h+18,w/2+14,0],inkGrad(-h,h,['#ffffff','#e6ecf6','#b6c4d9','#8494b3']),K,4.4)
 poly([-w/2-14,0,-w/2-9,-26,w/2+9,-26,w/2+14,0],'#4d5a77',K,3);rivets(-w/2+4,w/2-4,-13,18)
 line(-w/2,-62,w/2,-62,'#7f8eab',2.4);grime(-w/2,-h+18,w,h-20,53,20)
 // blast door
 box(-44,-76,88,76,'#36425e',K,4,4);for(const s of [-1,1]){box(s*20-19,-71,38,69,vert(-71,69,'#c9d5e8','#7e8dab'),K,2.8,2);stripe(s*20-15,-18,30,9);box(s*20-9,-60,18,10,'#122338',K,1.6,2);dot(s*5,-34,3,gold,K,1)}
 stripe(-46,-84,92,9)
 for(let x=66;x<w/2-22;x+=52)for(const s of [-1,1]){litWin(s*x+(s<0?-30:0),-54,30,21);box(s*x+(s<0?-30:0),-92,30,12,'#2a3550',K,2,2);for(let i=0;i<3;i++)line(s*x+(s<0?-27:3),-89+i*3,s*x+(s<0?-3:27),-89+i*3,'#8b9ab8',1.2)}
 box(-w/2-14,-h,w+28,19,inkGrad(-h,19),K,3.8,4);stripe(-w/2-7,-h+8,w+14,8)
}}
function keep2Art(){
 const h=104
 poly([-84,0,-76,-h+16,76,-h+16,84,0],hor(-84,168,'#8494b3','#f3f7fd','#ffffff','#c8d4e6','#7a8aaa'),K,4)
 box(-66,-76,132,34,'#0c2138',K,3.4,4);clip(-66,-76,132,34);for(let x=-66;x<80;x+=33){poly([x,-76,x+12,-76,x-10,-42,x-22,-42],'#9fe8ff33')}pop();box(-60,-49,120,4,teal)
 line(-82,-34,82,-34,'#7f8eab',2.4);rivets(-68,68,-26,17);grime(-76,-40,152,38,91,8);slit(-40,-22,40,9);slit(40,-22,40,9)
 for(const s of [-1,1])poly([s*74,-h+32,s*92,-h+14,s*74,-h+14],'#6d7b98',K,2.6)
 box(-94,-h,188,17,inkGrad(-h,17),K,3.6,4);stripe(-88,-h+7,176,8)
}
function crateStack(x,sd=0){for(const [u,v] of [[-15,0],[15,0],[0,-24]]){box(x+u-14,v-25,28,24,vert(v-25,24,'#8aa05e','#53663a'),K,2.4,2);line(x+u-14,v-25,x+u+14,v-1,'#3c4a2a',2);line(x+u+14,v-25,x+u-14,v-1,'#3c4a2a',2)}}
// ---------- Rooms under the ground ----------
const ROOMW=122,ROOMH=88
// col, row, level, crew, what it is
const ROOMS=[[-1,0,1,'us','COMMAND'],[0,0,1,'us','AMMO'],[-2,0,2,'id','SUPPLIES'],[1,0,2,'vn','DRUM SHOP'],[2,0,3,'jp','ARMORY'],[-3,0,3,'kr','BARRACKS'],[0,1,4,'de','LIFT'],[-1,1,4,'gb','WORKSHOP'],[1,1,5,'br','GARDEN'],[-2,1,6,'mx','KITCHEN'],[2,1,7,'ca','SHIELD'],[-3,1,8,'in','REACTOR']]
// Rooms change hands when a later crew needs the space.
const TAKEOVER=[[-2,0,6,'fr','CLINIC'],[1,0,9,'tr','RADAR'],[-3,0,9,'ph','HOSPITAL'],[2,0,10,'ar','FORGE'],[1,1,11,'co','GARDEN'],[0,0,12,'pl','AMMO'],[2,1,12,'ng','BATTERIES'],[-2,0,13,'sa','FUEL']]
function roomAt(q){let r=q;for(const t of TAKEOVER)if(t[0]===q[0]&&t[1]===q[1]&&t[2]<=L)r=[q[0],q[1],q[2],t[3],t[4],t[2]];return r}
function roomInside(kind,id,n){
 const dark=charge<.12,co=dark?hot:teal,u=T+n*1.7,W2=ROOMW/2-9
 const crew=(x,y,d,run=0,hat=1)=>body(id,x,y,14.5,d,hat,run)
 const table=(x,w)=>{box(x-w/2,-24,w,6,'#8a98b4',K,2);line(x-w/2+5,-18,x-w/2+5,-4,K,3);line(x+w/2-5,-18,x+w/2-5,-4,K,3)}
 if(kind==='COMMAND'){box(-W2,-66,60,30,'#0a2138',K,2.4,3);for(let i=0;i<9;i++)line(-W2+4+i*6,-41,-W2+4+i*6,-44-14*abs(sin(u*2+i)),co,3);table(-22,58);box(-34,-34,20,10,'#24304c',K,1.6,2);crew(12+4*sin(u),-4,-1);dot(38,-48,13,'#0a2a3a',K,2);line(38,-48,38+11*cos(u*2),-48+11*sin(u*2),co,2)}
 else if(kind==='AMMO'){for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=-44+i*13,y=-10-r*26;poly([x-4,y,x-4,y-15,x,y-22,x+4,y-15,x+4,y],'#e0a63c',K,1.6)}for(let r=0;r<2;r++)box(-52,-8-r*26,68,4,'#6c7994',K,1.4);const q=(u*.32)%1,x=-4+44*abs(q*2-1);crew(x,-4,q<.5?1:-1,1);box(x-9,-46,18,10,'#53663a',K,1.8,2)}
 else if(kind==='SUPPLIES'){crateStack(-30);crateStack(22);crew(46-6*abs(sin(u*2)),-4,-1,.5)}
 else if(kind==='DRUM SHOP'){for(const x of [-34,-4]){dot(x,-26,19,'#b8862c',K,2.6);for(const r of [13,8,3])ring(x,-26,r,'#ffe08a',1.4)}crew(32,-4,-1);line(22,-22,8-7*abs(sin(u*7)),-28,'#7a4a24',4)}
 else if(kind==='ARMORY'){for(let i=0;i<6;i++){const x=-46+i*12;line(x,-14,x+6,-52,'#2b3044',5);line(x,-14,x+6,-52,'#8fa0be',2)}box(-54,-12,76,6,'#6c7994',K,1.6);crew(38,-4,-1,.4)}
 else if(kind==='BARRACKS'){for(let r=0;r<2;r++){box(-54,-22-r*28,64,8,'#8a98b4',K,2);box(-52,-28-r*28,58,7,r?'#c94b5b':'#4f7fd0',K,1.6,3);box(-52,-33-r*28,14,8,'#fff',K,1.4,3)}push(-20,-28);body(id,0,0,11,1,0);pop();const z=(u*.6)%1;push();alpha(1-z);label('Z',-2+9*z,-52-16*z,12,white,K,2);pop();crew(36,-4,-1)}
 else if(kind==='WORKSHOP'){table(-20,66);for(let i=0;i<4;i++){line(-46+i*13,-66,-46+i*13,-54,'#ffb347',3)}crew(28,-4,-1);if(sin(u*3)>-.2)sparks(-2,-28,T+n,6,.32);push(-22,-32,u*2);for(let i=0;i<6;i++){c.rotate(PI/3);box(-3,-13,6,7,'#8fa0be',K,1)}dot(0,0,9,'#8fa0be',K,1.8);pop()}
 else if(kind==='GARDEN'){for(let i=0;i<6;i++){const x=-46+i*17,s=2*sin(u*1.6+i);line(x,-14,x+s,-34-6*(i%2),'#3f9a3a',4);dot(x+s-4,-34-6*(i%2),6,'#58c24a',K,1.4,4);dot(x+s+4,-38-6*(i%2),6,'#7bdc5a',K,1.4,4);if(i%2)dot(x+s,-30,3.4,'#ff5945',K,1)}box(-54,-15,104,11,'#7a4f2c',K,2,2);glow(0,-60,60,'#ff8af0',.35,16);box(-46,-68,92,4,'#ff8af0');crew(52-6,-4,-1)}
 else if(kind==='KITCHEN'){box(-54,-30,66,26,'#a9b6cc',K,2.4,2);box(-50,-24,16,14,'#ff8a2a',K,1.6,2);dot(-14,-34,13,'#3a4358',K,2.4,9);for(let i=0;i<3;i++){const e=(u*.8+i/3)%1;puff(-14+5*sin(e*6+i),-42-20*e,8+12*e,i,.5*(1-e))}crew(34,-4,-1);poly([24,-32,26,-44,42,-44,44,-32],white,K,2);line(24,-20,-4+5*sin(u*6),-36,'#8a98b4',3)}
 else if(kind==='CLINIC'||kind==='HOSPITAL'){box(-52,-20,60,9,'#e8eef8',K,2,3);box(-52,-27,16,9,white,K,1.4,3);push(-30,-20);body('gb',0,0,12,1,0);pop();box(-48,-64,26,26,white,K,2.2,3);box(-38,-60,6,18,hot);box(-44,-54,18,6,hot);line(20,-60,20,-22,'#8a98b4',3);box(15,-64,10,14,'#9be8ff',K,1.4,3);crew(38,-4,-1)}
 else if(kind==='LIFT'){for(const s of [-1,1]){box(s*24-3,-ROOMH+12,6,ROOMH-14,'#6c7994',K,1.6)}const v=-26-22*sin(u*1.4);line(0,-ROOMH+10,0,v-22,K,3);box(-26,v,52,7,gold,K,2);for(let i=0;i<3;i++)box(-21+i*15,v-15,13,15,'#d2622a',K,1.6,2);crew(42,-4,-1);crew(-42,-4,1,.6)}
 else if(kind==='SHIELD'){dot(-14,-34,23,'#0d2c44',K,3);for(let i=0;i<3;i++)ring(-14,-34,7+i*6+2*sin(u*4+i),dark?hot:'#7ff4ff',2);lite(-14,-34,34,co,.7);crew(34,-4,-1)}
 else if(kind==='REACTOR'){box(-46,-62,56,58,'#24304c',K,3,6);const g=.6+.4*sin(u*5);box(-36,-54,36,42,vert(-54,42,dark?'#6a1020':'#d8ffe0',dark?hot:'#46ff8a',dark?'#3a0810':'#0f7a48'),K,2,4);if(!dark)lite(-18,-33,40,'#46ff8a',.7*g);for(let i=0;i<3;i++)line(-28+i*10,-52,-28+i*10,-14,'#0b3a2a',2.4);crew(34,-4,-1)}
 else if(kind==='RADAR'){dot(-14,-36,25,'#04272d',ice,3);for(let j=1;j<3;j++)ring(-14,-36,8*j,'#307962',1);line(-14,-36,-14+23*cos(u*2.4),-36+23*sin(u*2.4),teal,3);dot(-14+12*cos(u),-36+9*sin(u*1.7),2.6,hot);crew(34,-4,-1)}
 else if(kind==='FORGE'){box(-52,-44,40,40,'#4a3a44',K,3,4);box(-44,-28,24,18,'#ff7a1c',K,2,3);lite(-32,-20,40,'#ff7a1c',.9);box(0,-20,24,8,'#3a4358',K,2);box(8,-12,8,10,'#3a4358',K,1.6);const hit=abs(sin(u*5));crew(40,-4,-1);line(32,-20,16,-24-16*hit,'#8fa0be',5);if(hit<.25)sparks(12,-22,T+n,7,.34)}
 else if(kind==='FUEL'){for(let i=0;i<3;i++){const x=-42+i*22,l=.35+.6*abs(sin(u*.7+i));box(x-9,-62,18,58,'#dfe7f2',K,2.4,8);box(x-4,-54,8,42,'#1b2640',K,1.4,3);box(x-3,-13-40*l,6,40*l,'#ff9a35');poly([x-8,-60,x,-70,x+8,-60],hot,K,1.8)}pipe(-52,-8,74);crew(38,-4,-1)}
 else if(kind==='BATTERIES'){for(let i=0;i<4;i++){const x=-44+i*20;box(x-8,-46,16,42,'#24304c',K,2.2,3);box(x-3,-50,6,5,'#8fa0be',K,1.4);for(let j=0;j<5;j++)box(x-5,-12-j*7,10,5,j<round(charge*5)?(dark?hot:'#46ff8a'):'#3a4358')}crew(40,-4,-1)}
}
function rockCut(x0,x1,bot){
 const p=[x0-34,2];for(let i=0;i<5;i++)p.push(x0-40+22*rand(i+3)-6*(i%2),20+i*(bot-10)/4)
 for(let i=0;i<=16;i++)p.push(mix(x0-26,x1+26,i/16),bot+20+20*rand(i*7+2))
 for(let i=4;i>=0;i--)p.push(x1+22+22*rand(i+31),20+i*(bot-10)/4)
 p.push(x1+34,2);poly(p,vert(0,bot+30,'#5b4f7c','#3a3159','#2a2244'),'#1d1636',5)
 for(let i=0;i<26;i++){const e=i%3,u=e?(e===1?x0-22+9*rand(i):x1+10+9*rand(i)):mix(x0,x1,rand(i*3)),v=e?16+rand(i*5)*bot:bot+16+9*rand(i);dot(u,v,3+4*rand(i*9),'#7a6c9e','#241b3e',1.6)}
}
function emptyCell(x,y,n){
 box(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,ROOMH-10,vert(y-ROOMH,ROOMH,'#2c2547','#453a66'),K,3.4,5)
 for(let i=0;i<7;i++)dot(x-46+92*rand(n*7+i),y-68+62*rand(n*11+i),5+7*rand(n+i),'#5b4f7c','#241b3e',1.6)
 for(const d of [-1,1]){line(x-d*50,y-6,x+d*50,y-ROOMH+14,K,9);line(x-d*50,y-6,x+d*50,y-ROOMH+14,'#c98f3a',5)}
}
function basement(){
 const list=ROOMS.filter(q=>q[2]<=L),cols=list.map(q=>q[0]),lo=min(...cols),hi=max(...cols),rows=list.some(q=>q[1]&&buildOf(q[2],q[3])>.02)?2:1
 const grow=E(-pre()+2,-pre()+3.2),was=ROOMS.filter(q=>q[2]<L).map(q=>q[0]),lo0=was.length?min(...was):0,hi0=was.length?max(...was):-1
 const x0=mix(L>1?lo0:lo,lo,grow)*ROOMW-14,x1=(mix(L>1?hi0:hi,hi,grow)+1)*ROOMW+14,dy=6
 const bot=dy+ROOMH*(rows>1?mix(L===4?1:2,2,grow):1)+22
 if(L<14)rockCut(x0-8,x1+8,bot)
 box(x0-8,dy-6,x1-x0+16,bot+6,'#1b2340',K,6,20);box(x0,dy,x1-x0,bot-6,vert(dy,bot,'#93a3c0','#5d6b88','#3f4b68'),K,3.4,14)
 rivets(x0+16,x1-14,bot-1,30)
 for(let j=0;j<rows;j++)for(const i of new Set(cols))if(!ROOMS.some(q=>q[0]===i&&q[1]===j&&(q[2]<L||q[2]===L&&buildOf(q[2],q[3])>.01)))emptyCell((i+.5)*ROOMW,dy+8+(j+1)*ROOMH-4,i*3+j)
 for(const q0 of list){
  const q=roomAt(q0),b=buildOf(q[5]??q[2],q[3]),x=(q[0]+.5)*ROOMW,y=dy+8+(q[1]+1)*ROOMH-4,n=q[0]*3+q[1]*7+9
  if((q[5]??q[2])===L&&q[5]===undefined&&b<.01)continue
  c.save();c.beginPath();c.roundRect(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,(ROOMH-10)*(q[5]===undefined?b:1),5);c.clip()
  box(x-ROOMW/2,y-ROOMH,ROOMW,ROOMH+8,vert(y-ROOMH,ROOMH,'#22324f','#3d5478','#26395a'))
  for(let i=0;i<4;i++)line(x-ROOMW/2,y-ROOMH+26+i*18,x+ROOMW/2,y-ROOMH+26+i*18,'#ffffff12',1.4)
  if(charge>.12)glow(x,y-ROOMH+10,66,'#ffe3a0',.5,58);else glow(x,y-ROOMH+16,54,hot,.35+.25*sin(T*8),40)
  box(x-ROOMW/2,y-5,ROOMW,14,'#566480',K,2)
  push(x,y);roomInside(q[4],q[3],n);pop()
  c.restore()
  c.beginPath();c.roundRect(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,(ROOMH-10)*(q[5]===undefined?b:1),5);paint(null,K,3.4)
  box(x-17,y-ROOMH+9,34,5,charge>.12?'#fff6cf':'#6a2030',K,1.2,2)
  if((q[5]??q[2])===L&&b<1)for(const s of [-1,1])sparks(x+s*30,y-ROOMH+8+(ROOMH-10)*b,T+n+s,10,.55)
 }
}
// ---------- What each crew brings ----------
const pre=()=>PRE[L],PRE=[0]
const NEWS={
 1:[['us','COMMAND BUNKER','the last wall between them and Earth',[-140,-250,280,256]]],
 2:[['vn','EAST BUNKER','bronze drum cannon',[176,-196,172,204]],['id','WEST BUNKER','wavy blade laser',[-348,-196,172,204]]],
 3:[['jp','OUTER WALL','and the ground hammer',[330,-150,290,158]],['kr','ROCKET TOWER','turtle shell launcher',[-460,-300,150,308]]],
 4:[['de','AMMO LIFT','plus a tank gun on the east tower',[310,-300,150,308]],['gb','CORNER FORT','heavy mortar',[-612,-262,164,270]]],
 5:[['br','UPPER DECK','jungle cannon and a garden',[-220,-246,440,140]]],
 6:[['mx','KITCHEN','nobody fights hungry',[-244,96,122,92],1],['fr','CLINIC','patch them up, send them back',[-244,8,122,92],1],['it','GIANT CROSSBOW','one bolt, one hole',[70,-246,136,140]]],
 7:[['ca','SHIELD GENERATOR','an energy dome',[-600,-420,600,430]],['au','SHIELD GENERATOR','the other half of the dome',[0,-420,600,430]]],
 8:[['in','REACTOR','and a ring of beams',[-530,-170,150,178]]],
 9:[['eg','SUN PRISM','burns whatever it looks at',[452,-262,164,270]],['tr','RADAR MAST','no more surprises',[-116,-430,100,200]],['ph','HOSPITAL','ten new beds',[-366,8,122,92],1]],
 10:[['ar','STEEL PLATING','double thick walls',[-600,-150,1200,158]]],
 11:[['co','REPAIR BAY','fix planes under fire',[270,-176,300,184]]],
 12:[['se','SOLAR MIRRORS','light is a weapon',[-560,-240,1120,170]],['pl','SHELL FACTORY','ammo that never ends',[0,8,122,92],1],['ng','BATTERY HALL','power for one last hit',[244,96,122,92],1]],
 13:[['za','WEST CRANE','time to lift this whole thing',[-775,-440,250,450]],['th','EAST CRANE','five engines to hang',[525,-440,250,450]],['sa','ROCKET FUEL','next stop: the sky',[-244,8,122,92],1]]
}
for(let l=1;l<=13;l++)PRE[l]=2.5+2.3*NEWS[l].length+.3
const newAt=k=>-PRE[L]+2.5+2.3*k
// 0 = not there, 1 = standing. Older structures are always 1.
function buildOf(lv,id){if(lv<L)return 1;if(lv>L)return 0;const k=NEWS[L].findIndex(n=>n[0]===id);return E(newAt(max(0,k))+.15,newAt(max(0,k))+1)}
// A structure arrives by cargo rocket: it falls, brakes, lands hard and throws dust.
function deliver(lv,id,x,w,fn){
 if(lv<L){push(x,0);fn(1);pop();return}
 if(lv>L)return
 const k=max(0,NEWS[L].findIndex(n=>n[0]===id)),t=T-newAt(k)-.1,fall=.62
 if(t<0)return
 const q=sat(t/fall),y=-900*(1-q)**1.6,land=t-fall,sq=land>0?.085*exp(-9*land)*cos(land*30):0
 push(x,y,0,1+sq*.7,1-sq)
 if(land<0)for(const s of [-1,1])flash(s*w*.32,4,PI/2,1.2+rand(F+s)*.6)
 fn(land>0?1:.99);pop()
 if(land>0&&land<1.1){for(let i=0;i<14;i++){const s=i%2?1:-1,e=1-exp(-4*land);puff(x+s*(w*.3+(40+90*rand(i))*e),-6-26*rand(i+3)*e,34+70*e,i,.75*(1-land/1.1))}if(land<.5)for(const s of [-1,1])sparks(x+s*w*.34,-8,T+s,12,.8)}
}
// ---------- Slots for the big guns ----------
// name: x, roof height, level, gun, crew
const LATE={'E+':[458,157]}
const SLOTS=[['D-',-530,138,4,6,'gb'],['E-',-458,70,8,13,'in'],['C-',-385,176,3,4,'kr'],['B-',-262,84,2,2,'id'],['U-',-134,112,5,7,'br'],['A',0,112,1,0,'us'],['U+',134,112,6,10,'it'],['B+',262,84,2,1,'vn'],['C+',385,176,4,5,'de'],['E+',458,0,3,16,'jp'],['D+',530,138,9,14,'eg']]
const keepTop=()=>L<5?112:L>5?216:mix(112,216,E(newAt(0)+.5,newAt(0)+1.2))
const towerDrop=()=>L===10?107*(move(8,8.71)-move(13.2,16)):0
function fortLine(){return L===1?150:L===2?350:612}
function flagPole(n,x,y,h,d){pole(n,x,y,h,44)}
function gunner(n,x,y,d,k){ // rifle crew on the wall: ducks, aims, fires
 const list=shooters[k]||[];let hit=null;for(const z of list)if(z.tk>T-.12){hit=z;break}
 const soon=hit&&hit.tk-T<.5,[tx,ty]=hit?hordeAt(hit,min(T,hit.tk)):[x+d*400,Y-40],p=fortXY(x,y-16),a=clamp(atan2(ty-p[1],(tx-p[0])*d)||0,-.5,.7),kick=hit&&T>hit.tk-.16?rand(F)*3:0,hop=soon?0:abs(sin(T*3+x*.7))*5
 body(n,x-kick*d,y-hop,17,d,2);push(x+d*7-kick*d,y-17-hop,0,d,1);c.rotate(a);box(-10,-4,16,7,'#6b4a2c',K,1.8,2);box(4,-3,26,5,'#46506a',K,1.8,1);line(28,-1,37,-1,K,4);if(hit&&T>hit.tk-.16&&T<hit.tk&&F%4<2)flash(38,-1,0,.42);pop()
}
function nest(x,y,d,k,id){ // twin machine gun behind a shield
 const list=shooters[k]||[];let hit=null;for(const z of list)if(z.tk>T-.1){hit=z;break}
 const fireOn=hit&&hit.tk-T<.42&&T>-.4,[tx,ty]=hit?hordeAt(hit,min(T,hit.tk)):[x+d*500,Y],p=fortXY(x+d*14,y-22),a=clamp(atan2(ty-p[1],(tx-p[0])*d)||0,-.35,.8)
 body(id,x-d*14,y+2,17,d,2);push(x+d*14,y-22,0,d,1);poly([-9,22,0,0,9,22],'#4d5a77',K,2.4);c.rotate(a);const kick=fireOn?3*rand(F):0;box(-18-kick,-8,26,16,'#5d6a86',K,2.4,3);for(const s of [-1,1]){box(6-kick,s*4-2.5,38,5,'#c6d2e6',K,1.8,1)}poly([0,-18,9,-20,11,18,1,16],vert(-20,38,'#dfe7f2','#7d8cab'),K,2.6);if(fireOn&&F%4<2)for(const s of [-1,1])flash(45,s*4,0,.5);pop()
}
const fortXY=(x,y)=>[centre+x*fortS(),Y+y*fortS()]
// ---------- The whole fort ----------
function underground(){basement();const edgeX=fortLine();box(-edgeX,-3,edgeX*2,12,vert(-3,12,'#e9eff8','#7b8aa8'),K,3.4,3);stripe(-edgeX+6,1,edgeX*2-12,6)}
function fortress(){
 const muz=[],s=fortS(),mast=keepTop()
 push(centre,Y,0,s)
 if(L<3)underground()
 const edgeX=fortLine()
 // outer wall and corner forts
 for(const d of [-1,1]){
  deliver(3,'jp',d*458,156,()=>{stamp('wall',170,130,wallArt)});deliver(3,'jp',d*324,130,()=>{c.save();c.beginPath();c.rect(-46,-120,92,130);c.clip();stamp('wall',170,130,wallArt);c.restore()})
 }
 // walls thicken when Argentina brings steel
 if(L>=10)for(const d of [-1,1])deliver(10,'ar',d*458,156,()=>{for(let i=-1;i<2;i++){box(i*50-23,-50,46,48,vert(-50,48,'#c08a4a','#7a4d28'),K,3,3);line(i*50-19,-46,i*50+19,-6,'#5a361c',2.4);rivets(i*50-16,i*50+18,-44,16);rivets(i*50-16,i*50+18,-9,16)}})
 for(const d of [-1,1]){
  if(d<0)deliver(3,'kr',-385,132,()=>stamp('tower',170,240,towerArt))
  else if(L===10){const v=towerDrop();push(385,0);c.save();c.beginPath();c.rect(-120,-400,240,400);c.clip();push(v>2&&v<100?3*sin(F*2):0,v,v>2?.05*sin(v*.05):0);stamp('tower',170,240,towerArt);pop();c.restore();if(v>4){for(let i=0;i<9;i++)chunk(-60+i*15,-6-12*rand(i),12+9*rand(i+4),i,i);if(T<10)for(let i=0;i<8;i++)puff(-70+i*20,-20-60*((T-8)*.5),60+60*(T-8),i,.7*(1-sat((T-8)/2)),1)}pop()}
  else deliver(4,'de',385,132,()=>stamp('tower',170,240,towerArt))
  deliver(3,'jp',d*530,160,()=>stamp('bastion',190,200,bastionArt,0,d));if(L>=11&&d>0)c.globalAlpha=1
  deliver(2,d<0?'id':'vn',d*262,170,()=>stamp('pillbox',230,140,pillboxArt))
 }
 if(L>=11)deliver(11,'co',0,300,()=>{push(deckX,0);c.translate(-deckX,0);bayBack();pop()})
 // keep
 if(L===1)deliver(1,'us',0,260,()=>stamp('keepS',290,170,keep1Art(230)));else stamp(L<5?'keepS':'keepL',L<5?290:440,170,keep1Art(L<5?230:380))
 if(L===5){}
 deliver(5,'br',0,190,()=>{push(0,-112);stamp('keep2',210,150,keep2Art);pop()})
 // galleries that tie keep and towers together
 if(L>=5){const g=buildOf(5,'br');for(const d of [-1,1]){push();alpha(g);truss(d*318,-150,d*196,-118,17,'#cfdcf0');pop()}}
 // radar mast
 deliver(9,'tr',-66,60,()=>{push(0,-216);truss(0,0,0,-122,20,'#cfdcf0');dish(0,-138,sin(T*1.3)>0?1:-1);lampLED(0,-184,hot,4+2*sin(T*6));pop()})
 // shield pylons
 for(const d of [-1,1])deliver(7,d<0?'ca':'au',d*324,60,()=>{poly([-20,-62,-9,-118,9,-118,20,-62],vert(-118,56,'#e6fbff','#5d8fb0'),K,3);const g=charge>.12?teal:hot;dot(0,-132,15,'#0d2c44',K,3);dot(0,-132,9+1.5*sin(T*7),g);lite(0,-132,46,g,.8);ring(0,-132,21+3*sin(T*4),g,2)})
 // crews on the wall
 const guests=wallCrew();guests.forEach((n,i)=>{const d=i%2?1:-1,q=floor(i/2),x=d*(q<2?436+q*42:q<4?300+(q-2)*34:q===4?-170*d:0);if(L>=3&&q<4&&buildOf(3,'jp')>.9){const g=L>=11&&d>0&&q<2;gunner(n,g?486+q*46:x,g?-2:-70,d,'w'+(d<0?'L':'R')+q)}})
 if(L>=3&&buildOf(3,'jp')>.9)for(const d of [-1,1])if(!(d<0&&L>=4)&&!(d>0&&L>=9))nest(d*530,-138,d,d<0?'nL':'nR',d<0?'kr':'jp');else nest(d*588,-20,d,d<0?'nL':'nR',d<0?'gb':'eg')
 if(L===2)for(const d of [-1,1])if(buildOf(2,d<0?'id':'vn')>.9)gunner(d<0?'id':'vn',d*326,0,d,'w'+(d<0?'L':'R')+'0')
 // flags
 if(L===1){if(buildOf(1,'us')>.9)pole('us',-104,-112,92,56)}
 else{const top=mast+170,ends=L===2?[326,150]:[596,250];const n=strength[L]
  if(L>2||buildOf(2,'vn')>.9){for(const d of [-1,1]){line(d*ends[0],-20,d*ends[0],-ends[1],K,6);line(d*ends[0]-1,-20,d*ends[0]-1,-ends[1],ice,2.4);lampLED(d*ends[0],-ends[1],sun);wire(0,-top,d*ends[0],-ends[1],26,K,2.6)}
  line(-24,-mast-20,-24,-top,K,6);line(-25,-mast-20,-25,-top,ice,2.4)
  for(let j=0;j<n;j++){const a=n===1?0:j*2/(n-1)-1,k=NEWS[L].findIndex(q=>q[0]===fleet[j]);if(k>=0&&T<newAt(k)+.8)continue;const x=a*ends[0]*.97,t=abs(a),yy=mix(-top,-ends[1],t)+26*2*t*(1-t)+4,w=min(44,1.6*ends[0]/n);push(x,yy+w*.36,.05*sin(T*4.4+j));ensign(fleet[j],0,0,w,1,true);pop()}}}
 pop()
 // big guns
 for(const [j,r] of roofs.entries()){
  let {x,y,g,h,d,lv,idx}=r,k=lv<L?-1:NEWS[L].findIndex(n=>n[0]===fleet[idx])
  if(r.slot==='A')y=Y-keepTop()*s
  if(r.slot==='E+'&&L===11&&T<newAt(0)+.75)y=Y
  if(r.slot==='C+')y+=towerDrop()*s
  const at=k<0?-99:newAt(k)+.75,age=T-at
  if(age<-.45){muz.push([x,y]);continue}
  const v=y-420*(1-sat((age+.45)/.45))**1.7
  let q=10;for(const e of aims[j])if(T>=e.a)q=min(q,T-e.a)
  gunSide=d;push(x,v,0,d,1);const [a,b]=turret(g,0,0,h,q,age<0?0:swing(aims[j],x+d*h*.2,v-h*.45,d,e=>e.b?target(e.end,e.id):[e.x+(follows(g)&&T<e.end?e.d*(e.end-max(T,e.a))*(e.air?222:164):0),e.y]));pop()
  if(age>0&&age<.6)for(const z of [-1,1])sparks(x+z*40,y,T+z,12,.7)
  muz.push([x+d*a,v+b])
 }
 return muz
}
const WALLMEN=['mx','fr','it','ca','au','in','tr','ph','ar','co','se','pl','ng','za','th','sa']
function wallCrew(){const o=[];if(L<3)return o;o.push('vn','id');for(const n of WALLMEN)if(fleet.indexOf(n)<count)o.push(n);return o.slice(-8)}

PRE[14]=PRE[15]=PRE[16]=1000
// The same fort seen from the flying levels and the opening: everything is standing.
function fortSolid(bx=575,hangar=true){
 for(const d of [-1,1]){
  push(d*468,0,0,1.12,1);stamp('wall',170,130,wallArt);pop();push(d*324,0);c.save();c.beginPath();c.rect(-46,-120,92,130);c.clip();stamp('wall',170,130,wallArt);c.restore();pop()
  push(d*385,0);stamp('tower',170,240,towerArt);pop();push(d*bx,0);stamp('bastion',190,200,bastionArt,0,d);pop();push(d*262,0);stamp('pillbox',230,140,pillboxArt);pop()
 }
 if(hangar)bayBack()
 for(const d of [-1,1])truss(d*318,-150,d*196,-118,17,'#cfdcf0')
}
function fortKeep(){
 stamp('keepL',440,170,keep1Art(380));push(0,-112);stamp('keep2',210,150,keep2Art);pop()
 for(const d of [-1,1]){push(d*324,0);poly([-20,-62,-9,-118,9,-118,20,-62],vert(-118,56,'#e6fbff','#5d8fb0'),K,3);const g=charge>.12?teal:hot;dot(0,-132,15,'#0d2c44',K,3);dot(0,-132,9+1.5*sin(T*7),g);lite(0,-132,46,g,.8);ring(0,-132,21+3*sin(T*4),g,2);pop()}
}
function flyHull(){ // the buried hull comes along: rail tunnel on top, living rooms below
 const dy=150
 box(-392,-8,784,dy+ROOMH+24,'#1b2340',K,6,20);box(-384,-2,768,dy+ROOMH+12,vert(0,dy+ROOMH,'#93a3c0','#5d6b88','#3f4b68'),K,3.4,14);rivets(-368,370,dy+ROOMH+3,30)
 const l0=L;L=13
 for(const q0 of ROOMS)if(q0[1]===1){const q=roomAt(q0),x=(q[0]+.5)*ROOMW,y=dy+ROOMH-6,n=q[0]*3+16
  c.save();c.beginPath();c.roundRect(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,ROOMH-10,5);c.clip();box(x-ROOMW/2,y-ROOMH,ROOMW,ROOMH+8,vert(y-ROOMH,ROOMH,'#22324f','#3d5478','#26395a'))
  if(charge>.12)glow(x,y-ROOMH+10,66,'#ffe3a0',.5,58);else glow(x,y-ROOMH+16,54,hot,.35+.25*sin(T*8),40)
  box(x-ROOMW/2,y-5,ROOMW,14,'#566480',K,2);push(x,y);roomInside(q[4],q[3],n);pop();c.restore()
  c.beginPath();c.roundRect(x-ROOMW/2+5,y-ROOMH+8,ROOMW-10,ROOMH-10,5);paint(null,K,3.4);box(x-17,y-ROOMH+9,34,5,charge>.12?'#fff6cf':'#6a2030',K,1.2,2)}
 L=l0
}
const RIDERS=[['br',-470,-1],['de',-430,-1],['it',-324,-1],['tr',-182,-1],['eg',182,1],['mx',324,1],['ar',-505,-1],['sa',505,1]]
function riders(){shooters={};for(const [i,[n,x,d]] of RIDERS.entries())if(!(x>340&&x<540))gunner(n,x,abs(x)<200?-112:abs(x)<400?-62:-70,d,'z'+i);for(const d of [-1,1])nest(d*640,-20,d,'z',d<0?'za':'se')}

// ===================== The horde =====================
let horde=[],shooters={},killTimes=[]
const HGAP=[0,.62,.62,.5,.5,.46,.44,.42,.4,.4,.36,.36,.36,.34],KILLBASE=[0, 0, 33, 193, 399, 656, 957, 1254, 1571, 1871, 2221, 2628, 3056, 3470]
const FARZ=()=>L===1?1.34:L===2?1.22:[3,6,9,12].includes(L)?.9:.95
function wallAt(d){return centre+d*((L===1?122:L===2?346:606)*fortS()+16)}
function setupHorde(){
 horde=[];shooters={};killTimes=[]
 for(const d of L===1?[1]:[-1,1]){
  const boss=isBoss()&&d>0,gap=HGAP[L]*(boss?2.1:1),R=wallAt(d),far=d>0?max(1990,R+520):min(-70,R-520),mine=[]
  let i=0
  for(let t=L===1?-2.5:-pre()+1.6;t<total-1;t+=gap*(.35+1.3*rand(i*7+L*31+d)),i++){
   if(rand(i*3+L+d*5)<.3)t-=gap*.6
   const big=L>3&&rand(i*11+L*7+d)<.09,v=(big?50:66)+34*rand(i*5+L*3+d*9)
   mine.push({t0:t,d,v,x0:far+d*70*rand(i+5),i:i*2+(d>0?1:0)+L*40,h:big?128:92+22*rand(i*13+d),m:big?[14,12,13][i%3]:i%3,tk:1e9,how:'shot',R:R+d*(6+44*rand(i*17+d)),lane:floor(rand(i*19+d)*5)})
  }
  // Every kill belongs to one shooter; the nearest are shot first most of the time.
  const men=L===1?['A']:d<0?(L<3?['wL0']:['nL','wL0','wL1','nL','wL2']):(L<3?['wR0']:['nR','wR0','wR1','nR','wR2'])
  const lull=t=>L===1?(t>9.5?9:1):t<2.5?.8:t>total-5&&!isBoss()?1.7:1
  let k=0
  for(let t=L===1?.6:-.2;t<total+.5;t+=gap*lull(t)*(.55+.9*rand(k*23+L*5+d)),k++){
   const alive=mine.filter(z=>z.tk>t&&z.t0<t-1).map(z=>[abs(hordeAt(z,t)[0]-z.R),z]).filter(q=>q[0]<620).sort((a,b)=>a[0]-b[0]);if(!alive.length)continue
   const z=alive[rand(k*29+d)<.6?0:floor(rand(k*31+d)*min(9,alive.length))][1];z.tk=t;z.who=men[k%men.length];(shooters[z.who]??=[]).push(z)
  }
  // Shells and blasts of the big guns take everyone standing close.
  for(const e of eventsList)if(!e.b&&!e.air&&fate(e.g)==='boom'&&e.d===d){let n=0;for(const z of mine)if(z.tk>e.end&&z.t0<e.end&&n<5){const x=hordeAt(z,e.end)[0];if(abs(x-e.x)<95){z.tk=e.end+.02;z.how='boom';z.who=null;n++}}}
  horde.push(...mine)
 }
 for(const k in shooters)shooters[k]=shooters[k].filter(z=>z.who===k).sort((a,b)=>a.tk-b.tk)
 horde.sort((a,b)=>a.lane-b.lane)
 for(const z of horde)if(z.tk<total)killTimes.push(z.tk)
 for(const e of eventsList)if(!e.b&&e.end<total)killTimes.push(e.end)
 killTimes.sort((a,b)=>a-b)
}
// Feet of a walker at time t: the walk, then the climb hand over hand, then the parapet.
function hordeAt(z,t){
 const reach=abs(z.x0-z.R)/z.v,w=(t-z.t0),x=z.x0-z.d*z.v*min(w,reach)
 if(w<reach)return[x,Y+z.lane*2.4-4,0,z.v*w]
 const c0=w-reach-.25-.5*rand(z.i),top=(L===1?112:L===2?84:140)*fortS(),q=clamp(c0/2.6,0,1),pull=(min(5,floor(q*6))+(q>=1?1:E(0,.6,(q*6)%1)))/6
 return[z.R-z.d*(z.R-wallAt(z.d))*z.d*.75*q-z.d*26*E(.8,1,q),Y+z.lane*2.4-4-(top+(z.lane%3)*15)*pull,q>0?(q<1?1:2):0,z.v*reach+q*150+(q>=1?22*sin(t*6+z.i):0)]
}
function drawHorde(front){
 for(const z of horde){
  const a=T-z.tk;if(T<z.t0||a>1.45)continue
  const t=min(T,z.tk),[x,y,st,dist]=hordeAt(z,t);if((st>0)!==front||x<-160||x>2090)continue
  const dir=z.d,big=z.m>2,w=big?z.h:0,draw=o=>big?brute(z.m,z.i,z.h,dist,o):walker(z.i,z.h,dist,o),h=big?z.h*.66:z.h
  const lean=st===1?-.28:st===2?.07*sin(T*6+z.i):0
  push(x,y,0,dir,1)
  if(a<0){
   if(!st)dot(6,3,h*.34,'#241d4648',null,0,h*.065)
   push(0,0,lean);const u=a>-.16&&z.how==='shot';draw({lean:st===2?.05*sin(T*7+z.i):0,shake:u?1.4:st===1?.8:0});if(u&&F%6<1)adding(()=>{alpha(.3);draw({tint:['#ffffff',1],bare:1})});pop()
  }else if(st>0&&z.how==='shot'){ // shot off the wall: tumbles down and lies there
   const g0=Y+z.lane*2.4-4,fy=-60*a+520*a*a,land=y+fy>=g0,yy=land?g0-y:fy;push(70*min(a,.6),yy,land?1.5:2.6*a);alpha(1-E(1,1.42,a));draw({still:1,bare:1});pop();if(a<.6)goo(0,-h*.5,a,PI*.1,z.i%50,7)
  }else{if(a<1.2&&!st){push();alpha(1-E(.7,1.2,a));dot(8,3,h*.34,'#241d4659',null,0,h*.065);pop()}perish(z.how,a,h,draw,abs(z.i)%50)}
  pop()
  if(a>=0&&a<.95&&z.how==='shot'){burst(x,y-h*.55,a,dir>0?0:PI,'#ffb02e',6,240,z.i);if(!st)goo(x+dir*8,y-h*.55,a,dir>0?0:PI,z.i%50,7)}
 }
}
// Rounds on their way from the walls.
function hordeShots(){
 for(const k in shooters){
  if(k==='A')continue
  const d=k[1]==='L'?-1:1,mg=k[0]==='n',p=mg?(L>=4&&d<0||L>=9&&d>0?fortXY(d*634,-42):fortXY(d*584,-162)):L===2?fortXY(d*360,-20):L>=11&&d>0&&+k[2]<2?fortXY(524+46*(+k[2]),-20):fortXY(d*((+k[2]<2?436+42*(+k[2]):300+34*(k[2]-2))+38),-90)
  for(const z of shooters[k]){const q=T-z.tk;if(q<-.5||q>.1)continue
   for(let i=0;i<(mg?5:2);i++){const t1=z.tk-(mg?.085:.17)*i,b=(T-t1+.085)/.085;if(b<0||b>1)continue;const [x,y]=hordeAt(z,t1),mx=x+(i?(rand(z.i+i)-.5)*46:0),my=y-z.h*.55+(i?(rand(z.i+i*3)-.5)*40:0),a=atan2(my-p[1],mx-p[0]),l=hypot(mx-p[0],my-p[1])*b;tracer(p[0]+cos(a)*l,p[1]+sin(a)*l,min(74,l),mg?9:7,a,'#ffa72e')}}
 }
}
// ===================== Level cards, build banners, score =====================
const headFont="'Heavy'"
function wipe(k){ // 0 open, 1 closed: two slanted steel doors
 if(k<=0)return
 const x=mix(-420,1180,k);push();poly([-420,-20,x,-20,x-240,1100,-420,1100],hor(-420,x+420,'#0b1230','#1a2654'),null);poly([x,-20,x+26,-20,x-214,1100,x-240,1100],gold)
 const u=1920-x+20;poly([2340,-20,u+220,-20,u-20,1100,2340,1100],hor(u,2340-u,'#1a2654','#0b1230'),null);poly([u+220,-20,u+194,-20,u-46,1100,u-20,1100],gold)
 c.globalAlpha*=.08;for(let i=-8;i<40;i++)if(i*70<x-160||i*70>u+160)line(i*70,-20,i*70-240,1100,white,16);pop()
}
function levelCard(l,t,name,ids){ // t = seconds since the level began
 if(t<.62)wipe(1-E(.3,.62,t))
 if(t>2.75)return
 const q=sat((t-.34)/.22),f=1-E(2.4,2.75,t);if(q<=0)return
 push();alpha(q*f);box(0,370,1920,330,'#0a1030cc');box(0,370,1920,6,gold);box(0,694,1920,6,gold)
 push(960,ids.length?486:512,0,1+1.2*(1-q)**2);label('LEVEL '+l,0,0,158,gold,K,22);pop()
 const r=E(.62,.86,t);alpha(r);label(name,960,ids.length?600:628,64,white,K,12)
 pop()
 if(ids.length&&t>.7){push();alpha(f);const w=ids.length*132;ids.forEach((n,i)=>{const s=sat((t-.8-i*.13)/.2);if(s<=0)return;push(960-w/2+66+i*132,712,0,s*(1+.35*sin(s*PI)));dot(0,0,52,'#0a1030',gold,5);body(n,0,40,40,1,1);pop()});pop()}
}
function newsBanner(){
 if(L>13)return
 for(const [k,n] of NEWS[L].entries()){
  const t=T-newAt(k);if(t<.22||t>2.3)continue
  const [id,name,sub,b,low]=n,q=sat((t-.22)/.18),f=1-E(2.08,2.3,t),y=132
  push(960,y+(1-q)*-60);alpha(q*f);c.font='54px Heavy';let w=c.measureText(name).width;c.font='27px Heavy';w=max(560,w+250,sub?c.measureText(sub).width+230:0)
  box(-w/2,-58,w,116,vert(-58,116,'#2a3870','#121a40'),K,5,16);box(-w/2+6,-52,w-12,104,null,gold,3,12)
  body(id,-w/2+74,40,44,1,1);label(name,-w/2+140,sub?-15:2,54,white,K,8,'left');if(sub)label(sub,-w/2+142,30,27,'#9fdcff',K,4,'left');pop()
  // corner marks around the new part
  const s=fortS()*cam.z*1.008,sx=960+(centre-cam.x)*s/fortS()+handX(),sy=540+(Y-cam.y)*cam.z*1.008+handY(),B=[sx+b[0]*s,sy+b[1]*s,b[2]*s,b[3]*s],r=1+.6*(1-sat((t-.62)/.22))**2,g=sat((t-.62)/.15)*f
  if(g>0){push(B[0]+B[2]/2,B[1]+B[3]/2,0,r);alpha(g*(.75+.25*sin(T*14)));const X=B[2]/2,Z=B[3]/2,m=min(44,X*.5);for(const e of [-1,1])for(const u of [-1,1]){pathL([e*X,u*(Z-m),e*X,u*Z,e*(X-m),u*Z],K,14);pathL([e*X,u*(Z-m),e*X,u*Z,e*(X-m),u*Z],gold,7)}pop()}
 }
}
function killsNow(){let n=KILLBASE[L]||0;for(const t of killTimes){if(t>T)break;n++}return n}
const commas=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')
function scoreBoard(l,name,n,kills,pw){
 push(25,20);box(0,0,500,96,vert(0,96,'#29345b','#101633'),ice,3,14);box(0,0,104,96,vert(0,96,'#ffe976','#ffad17'),K,3,14)
 label('LEVEL',52,20,20,K,null);label(String(l),52,61,50,white,K,7);label(name,122,30,31,white,K,3,'left');label(n+' / 25 COUNTRIES',123,67,24,cyan,null,0,'left');pop()
 push(1590,20);box(0,0,305,96,'#0d1739ee',ice,3,14);label('ZOMBIES DOWN',18,26,20,'#9dff8a',null,0,'left');label(commas(kills),288,28,32,'#b8ff9c',K,5,'right');label('POWER',18,70,20,gold,null,0,'left')
 for(let i=0;i<11;i++)box(118+i*15.4,57,12,26,i<round(pw*11)?(pw<.32?hot:teal):'#434a6b',null,0,2);pop()
}
// Skies: every level is another evening on the Moon.
const SKY=[0,
 [['#1c2a86','#6f5fd4','#c98be0','#ffb9c8','#fff0d4'],['#5e53a9','#947bee','#7170da','#9674f4','#57489d'],1,'#0000'],
 [['#12306e','#3f7fcb','#8fb9ee','#ffd0b8','#fff3d6'],['#b0654a','#e8a071','#c97a55','#f0b98a','#8a4a3a'],0,'#5f8fd433'],
 [['#3a0f2e','#8f2f55','#de6a5a','#ffab6e','#ffe6b0'],['#7a2a3a','#c84f4a','#a83c48','#e87a5a','#5c2038'],0,'#d8483a2e'],
 [['#08233f','#155b7f','#2fa7a7','#9fe3c0','#f3ffe0'],['#1d6f7f','#5fd0c4','#2f96a0','#8ff0d8','#1a4f6a'],1,'#2fb8a82e'],
 [['#2a1a6e','#7a4fd0','#e07ad8','#ff9fb0','#ffe0c0'],['#d9553a','#ff9a5a','#e86a44','#ffb97a','#a8382e'],0,'#ff7ab02a'],
 [['#0a1238','#2a2f7a','#6a4fb8','#c86fc0','#ffb6a0'],['#3a4fb0','#7f9cf4','#5a74d8','#a9c0ff','#2c3a88'],1,'#4048c038'],
 [['#1f3f9a','#4f8ff0','#a6ccff','#ffe0ea','#fff8ec'],['#8fb8d8','#e6f6ff','#b4d6ee','#f6fdff','#6f98bc'],0,'#9fd0ff30'],
 [['#050a24','#101c52','#2b2f86','#5a4fae','#a88ad0'],['#4a4478','#8a80c0','#6a60a0','#a79ce0','#383260'],1,'#0a103a66'],
 [['#2c0a3c','#6a1f7a','#b845a0','#f07a90','#ffc89a'],['#8a3aa8','#d880f0','#b058d0','#f0a8ff','#64287c'],0,'#b040c030'],
 [['#3c1a10','#8f4a22','#d8893a','#ffc56a','#fff0b8'],['#b07a30','#f0c468','#d09a44','#ffe09a','#7c5220'],1,'#d8902a2e'],
 [['#0c2c30','#1f6a62','#4fae88','#b4dc9a','#fbffd8'],['#3f8a5a','#8fdc90','#5fb070','#b8f4a8','#2a6040'],0,'#3fb07a2c'],
 [['#170a24','#4a1c4a','#a03c40','#f08034','#ffd070'],['#5a4a9a','#947bee','#6a5fd0','#a884f4','#40327a'],1,'#a0402a30'],
 [['#240a4a','#5a2ab0','#a04ae0','#ff70c0','#ffc0a0'],['#3a2a90','#7a68e8','#5a48c8','#a08cff','#2a1c6c'],1,'#8040e030']]

return {ready:module.exports.ready,paint(i,f,linesOn){
 showLines=linesOn
 if(slot!==i){for(const b of Object.values(bank))for(const v of Object.values(b||{}))if(v instanceof HTMLCanvasElement)v.width=v.height=0;slot=i;bank={};now=null}
 const fn=i===0?'hook':i===14?'high':i===15?'finale':'l'+i
 module.exports[fn](f)
}}
})()
