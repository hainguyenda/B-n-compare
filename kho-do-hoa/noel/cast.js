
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
