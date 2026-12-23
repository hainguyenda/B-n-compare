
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
