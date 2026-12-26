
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
