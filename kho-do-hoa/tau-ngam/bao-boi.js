// ===================== Treasures of the reef: eight different helpers on the back of the boat. Pure cartoon fantasy =====================
// which way the boat's skin is, seen from a helper
function rootDir(x,y){return x===262||x===350?PI/2:y===RH+36?PI:x===-540?-PI/2:0}
function foot(x,y,kind,R){push(x,y,R);if(kind==='kelp'){for(const s of [-1,1])blob([0,30,s*8,20,s*26,16,s*30,24,s*14,34],SEAG[1],K,3,.5);curve([4,36,-8,24,8,12,0,0],K,14);curve([4,36,-8,24,8,12,0,0],'#4fc08a',8.4)}
 else if(kind==='anem'){blob([-22,36,-17,14,-22,4,22,4,17,14,22,36],hor(-22,44,...CORAL),K,3.6,.5);for(let i=-2;i<3;i++)curve([i*9,6,i*11+2*sin(T*3+i),-4,i*13+3*sin(T*3+i),-10],K,8),curve([i*9,6,i*11+2*sin(T*3+i),-4,i*13+3*sin(T*3+i),-10],'#ffd0e0',4.4)}
 else if(kind==='rock'){blob([-30,36,-26,20,-10,10,12,8,28,20,32,36],vert(8,30,'#b8a8e8','#6a58a8','#3a2a6a'),K,3.6,.4);barna(-16,30,7);starfish(18,24,7,.3)}
 else if(kind==='star'){starfish(0,20,27,.2,['#fff0b0','#ffa84a','#c2502e'])}
 else if(kind==='roots'){for(const [u,s] of [[-26,-1],[26,1],[-9,-1],[10,1]]){curve([0,4,u*.5,16,u,36],K,13);curve([0,4,u*.5,16,u,36],'#c86af0',8)}}
 else{curve([0,36,0,8],K,17);curve([0,36,0,8],'#ff8a7a',11);for(const s of [-1,1]){curve([0,26,s*16,18,s*20,6],K,10);curve([0,26,s*16,18,s*20,6],'#ff8a7a',5.4)}}pop()}
// k: which helper, a: where it looks, q: seconds since it last did its trick
function turret(k,x,y,d,a,q,co){const D=d||1,f=k==='zap'?1:D*clamp((cos(a)*D+.35)*8,-1,1),fy=abs(f)<.15?.15*(f<0?-1:1):f,j=q<.5?exp(-7*q):0,S=k==='torp'?1.12:1.3,R=rootDir(x,y),v=k==='harp'?(co==='horse'?'horse':'angler'):k==='flak'?(co==='sponge'?'sponge':'jelly'):k==='torp'?(co==='nauti'?'nauti':'clam'):k==='bub'?'conch':'crystal'
 if(k==='torp'){const n=co==='nauti';x+=n?14:32;y+=n?26:18} // room for the eye of the boat above them
 foot(x,y,{angler:'kelp',horse:'coral',jelly:'anem',sponge:'rock',clam:'rock',nauti:'star',conch:'star',crystal:'roots'}[v],R);push(x,y,a,S,S*fy);c.translate(-9*j,0);HELP[v](j,q);pop()
 const m={angler:[60,-14],horse:[46,-22],jelly:[42,0],sponge:[50,0],clam:[40,0],nauti:[40,2],conch:[46,0],crystal:[66,0]}[v],u=m[0]*S,w=m[1]*S*fy;return[x+u*cos(a)-w*sin(a),y+u*sin(a)+w*cos(a)]}
function angler(j){const w=sin(T*5),g=.8+.2*sin(T*4)+j // a round little fish under a very big lantern
 for(let i=0;i<7;i++){const a=2.2+i*.42;poly([-10+21*cos(a-.12),6+19*sin(a-.12),-10+32*cos(a),6+29*sin(a),-10+21*cos(a+.12),6+19*sin(a+.12)],'#ffd05a',K,2.2)}
 blob([-28,6,-42,-6+4*w,-40,8,-42,22+4*w],'#ffd05a',K,2.8,.5);dot(-10,6,24,radial(-10,6,25,'#ff9ad0','#d83a8a','#5a1468'),K,3.8,21);curve([-26,-4,-18,2,-24,12],'#ffffff66',3);for(const [u,v] of [[-22,-4],[-26,6],[-16,-10]])dot(u,v,2.4,'#ffe0f0')
 blob([-8,14,4,8,18,8,22,18+3*j,8,27,-6,24],'#ffb0a0',K,3,.5);for(let i=0;i<4;i++)poly([-2+i*5.4,11,3+i*5.4,10,.5+i*5.4,2],'#fff',K,1.5);dot(2,-4,8.4,'#fffbe0',K,2.8);dot(5,-3.4,4.2,K);dot(3.4,-5.4,1.6,'#fff');curve([-6,-13,3,-16,11,-10],K,3.4)
 curve([-14,-14,-16,-46,14,-58,38,-48,42,-36],K,8);curve([-14,-14,-16,-46,14,-58,38,-48,42,-36],'#ffd05a',4.2);for(const [u,v] of [[-15,-34],[2,-54],[26,-55]])dot(u,v,3.4,'#ff9ad0',K,1.6)
 lite(42,-13,95,'#ffe27a',g);box(32,-39,20,6,'#8a2f9a',K,2.6,2);dot(42,-14,23,radial(42,-14,24,'#fffff0','#ffd84a','#ff7a3a'),K,3.6,20);for(const u of [-13,0,13])curve([42+u*.4,-33,42+u*1.05,-14,42+u*.4,5],'#e0528aaa',2.4);curve([28,-22,30,-28,35,-31],'#ffffff',3.4);box(33,4,18,5,'#8a2f9a',K,2.4,2);for(const u of [36,42,48])curve([u,9,u+1.6*w,17,u-1.6*w,24],'#ff6aa8',2.8)}
function horse(j){const w=sin(T*4);for(let i=0;i<4;i++)poly([-19-i*1.5,-26+i*12,-33-i,-24+i*12+2*w,-20-i*1.5,-16+i*12],'#ffe27a',K,2.4)
 const p=[16,-20,-4,-30,-16,-12,-10,10,2,24,10,38,0,48,-10,42,-4,36];curve(p,K,31);curve(p.slice(6),K,22);curve(p,'#ff7ab0',24);curve(p.slice(6),'#ff7ab0',15);curve([4,-22,-4,-12,0,8,8,22],'#ffe0c0',10);for(let i=0;i<4;i++)line(-1,-12+i*9,11,-13+i*9,'#e0528a',2.2)
 blob([2,-42,14,-46,28,-34,48,-29,48,-20,28,-19,10,-14,-4,-22],vert(-46,32,'#ffb8d8','#ff6aa8','#c03a8a'),K,3.6,.5);dot(18,-32,7,'#fffbe0',K,2.6);dot(20,-31,3.4,K);poly([-2,-40,-6,-54,4,-48,10,-58,14,-46],'#ffe27a',K,2.8);push(-14,2,.35*w);blob([0,-8,-22,-12,-24,6,0,8],'#ffe27aee',K,2.8,.5);pop();dot(50+8*j,-24,5+3*j,'#fff6c0',K,2.2);lite(50,-24,46,'#ffe27a',.6+j)}
function jelly(j,q){const e=.5+.5*sin(T*3)-j;for(let i=0;i<5;i++){const y=-18+i*9,l=34+8*(i%2)+8*j;const p=[2,y,14,y+4*sin(T*4+i),26,y-4*sin(T*4+i),l,y+5*sin(T*4+i+1)];curve(p,K,6.4);curve(p,i%2?'#ffd0f4':'#b8a0ff',3.4)}
 lite(0,0,60,'#d88aff',.6);for(const [u,z] of [[24,18],[36,25]])dot(u+10*j,0,z*.34,null,'#fff0ff',3.4,z*(1+.1*sin(T*5+u)));c.beginPath();c.moveTo(4,-28-3*e);c.bezierCurveTo(-26,-34,-42+4*e,-18,-42+4*e,0);c.bezierCurveTo(-42+4*e,18,-26,34,4,28+3*e);for(let i=0;i<5;i++){const y=28-i*11.2-11.2;c.quadraticCurveTo(13,y+5.6,4,y)}c.closePath();paint(radial(-16,0,38,'#ffffff','#f08aff','#7a3ae0'),K,3.8);curve([-30,-8,-24,-20,-10,-25],'#ffffffcc',5);for(const [u,v] of [[-24,6],[-14,-6],[-10,12]])dot(u,v,4,'#ffe0ff');for(const s of [-1,1])dot(-3,s*8,3.6,K)}
function spongeH(j){lite(20,0,60,'#ffc08a',.4);for(const [y,l,w,co,r] of [[-15,34,19,['#ffd0a0','#ff7a4a','#a82a5a'],-.18],[16,36,18,['#c8ffb0','#5ac86a','#1a6a6a'],.18],[0,48,25,['#fff0a8','#ff9ad0','#a03ac0'],0]]){push(-10,y,PI/2+r);tube(0,4,w,l*(1-.12*j),co);for(let i=0;i<4;i++)dot((i%2?1:-1)*w*.2,-8-i*l*.18,2.6,'#3a144088');pop()}for(let i=0;i<4;i++){const e=(T*.9+i/4)%1;dot(42+20*e,(i-1.5)*8+4*sin(T*3+i),(5-3*e)*(1+j),'#fff8ff',i%2?'#ff9ad0':'#8ae8ff',1.6)}}
function clam(j){const o=.74+.05*sin(T*2)+.35*j;fan(-24,2,52,PI/2+o,['#ffe0f0','#c88af0','#5a2a98'],7,.5);fan(-24,-2,52,PI/2-o,['#fff0f8','#d8a0ff','#6a3ab0'],7,.5);blob([-20,0,-4,-15-8*j,12,-10,26,-16-8*j,30,0,26,16+8*j,10,9,-4,15+8*j],radial(6,0,30,'#ffd0f0','#ff5aa8','#a01a78'),K,3,.6);pearl(12,0,13+2*j,.7+.5*j);dot(-22,0,8,'#8a5ad0',K,3);for(const [u,v] of [[-6,-27-10*j],[6,-33-12*j]]){dot(u,v,4.6,'#fff',K,2);dot(u+1.4,v,2,K)}}
function nautiH(j){const co=['#fff4e0','#ff9a6a','#b83a4a'];for(let i=0;i<5;i++){const y=-10+i*6,p=[6,y*.6+4,22,y+3*sin(T*4+i),36+5*(i%2)+6*j,y*1.3+5*sin(T*4+i+1)];curve(p,K,7);curve(p,i%2?'#ffd0b0':'#ff9ad0',3.8)}blob([4,-16,22,-12,24,6,8,16,-4,10],'#ffc0a0',K,3.2,.5);nauti(-12,-4,29,-.4-.3*j,co);dot(14,-3,7.4,'#fffbe0',K,2.6);dot(16,-3,3.4,K);lite(-12,-4,44,'#ffc08a',.35)}
function conchH(j){lite(34,0,60,'#a8f4ff',.4+j);conch(0,0,1.12,0,['#fff8e8','#ffb8a0','#c8507a'],{l:-6*j});for(const [r,e] of [[10,(T*.8)%1],[10,(T*.8+.5)%1]])dot(42+22*e,0,3+5*e,null,'#e0fbff'+(e<.7?'cc':'44'),3,r+10*e+8*j);}
function crystalH(j){push(0,0,PI/2);lite(0,-40,80,'#7af0ff',.7+j);branch(-14,8,34,['#ffd0ff','#f06ae0','#8a2aa8'],3,-.5,2);branch(14,8,34,['#ffd0ff','#f06ae0','#8a2aa8'],6,.5,2);crystals(0,8,70);for(let i=0;i<3;i++){const e=T*2+i*2.1;pearl(24*cos(e),-44+9*sin(e),3.6,.8)}if(rand(floor(F/4))<.3+j)lightning(-14,-34,13,-54,'#e8ffff',.5,floor(F/4),2);pop()}
function drawGuns(lv){HELP??={angler,horse,jelly,sponge:spongeH,clam,nauti:nautiH,conch:conchH,crystal:crystalH};for(const g of lv.guns||[]){if(T<(g.from??-9)||T>(g.to??1e9))continue;const [a,q]=gunNow(g),k=E(g.from??-9,(g.from??-9)+.4,T);push(g.x,g.y,0,k);c.translate(-g.x,-g.y);const m=turret(g.k,g.x,g.y,g.d,a,q,g.co);pop();g.mz=toW(...m)}}
// ---------- What flies through the water ----------
function wingPearl(x,y,s,a=0){push(x,y,a,s);const w=.25*sin(T*16);for(const d of [-1,1])fan(-2,d*10,30,d<0?-(.7+w):PI+.7+w,d>0?AQUA:CORAL,5,.6);poly([-14,-5,-34,-11,-28,0,-34,11,-14,5],'#ffb0d0',K,2.8);pearl(4,0,16,.9);curve([-6,6,4,11,14,5],'#ffffff66',2.4);pop()}
function torpedo(x,y,s=1,co,a=0){co==='nauti'?(lite(x,y,60*s,'#ffc08a',.6),nauti(x,y,24*s,T*14)):wingPearl(x,y,s*1.05,a)}
function lightFish(x,y,a,s=1){push(x,y,a,s);lite(0,0,60,'#ffe88a',.8);const w=6*sin(T*30);poly([-16,0,-34,-12+w,-29,0,-34,12+w],'#ff9a5a',K,2.8);blob([-20,0,-6,-12,14,-9,26,0,14,9,-6,12],vert(-12,24,'#fffbd0','#ffcf4a','#ff8a4a'),K,3,.5);dot(13,-2,3.4,'#fff',K,1.6);dot(14,-2,1.6,K);line(0,-6,0,6,'#ff8a4a',2.4);pop()}
function drawShots(){for(const s of S.shots){const q=T-s.t;if(q<-1||q>1.7)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||toW(s.g.x,s.g.y),u=1+q/f,an=atan2(s.y-my,s.x-mx),nx=-sin(an),ny=cos(an)
  if(u>0&&u<1){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)
   if(k==='harp'){for(let i=1;i<9;i++){const e=u*(1-i/9);dot(mix(mx,s.x,e)+nx*9*sin(e*14+i),mix(my,s.y,e)+ny*9*sin(e*14+i),5.4-i*.45,i%2?'#fff6c0':s.g.co==='horse'?'#ff9ad0':'#8af0e8',K+'aa',1.4)}lightFish(X,Y,an,1.05)}
   else if(k==='flak'){for(let i=0;i<3;i++){const e=u-i*.24;if(e>0){const x=mix(mx,s.x,e)+nx*(i-1)*7,y=mix(my,s.y,e)+ny*(i-1)*7;if(s.g.co==='sponge'){lite(x,y,34,'#ffc0e0',.6);dot(x,y,11,'#fff4ffcc','#ff8ac8',3);dot(x-3,y-4,3,'#fff')}else{lite(x,y,40,'#d88aff',.6);push(x,y,an);dot(0,0,6,null,'#fff0ff',6,17);dot(0,0,6,null,'#c86aff',2.6,17);pop()}}}}
   else if(k==='torp'){const e=u*u*(1.5-.5*u),x=mix(mx,s.x,e),y=mix(my,s.y,e);for(let i=0;i<9;i++){const b=max(0,e-i*.04);bub(mix(mx,s.x,b)-30*cos(an)+6*sin(i*3),mix(my,s.y,b)-8*i*.5,4+i,.9-i*.09)}torpedo(x,y,.95,s.g.co,an+.05*sin(u*20))}
   else if(k==='bub')for(let i=0;i<4;i++){const e=u-i*.12;if(e>0){push(mix(mx,s.x,e),mix(my,s.y,e),an);dot(0,0,9+15*e,'#c8f4ff22',['#e8fdff','#ffd0f0','#c8fff0','#e0d0ff'][i],5,18+31*e);dot(-3,-10-18*e,2.6,'#fff');pop()}}}
  if(q>-f&&q<-f+.3&&k!=='zap')splashBub(s.t0,mx,my,.35,6)
  if(k==='zap'&&q>-.05&&q<.28){for(let i=0;i<2;i++)lightning(mx,my,s.x,s.y,i?'#ffb0f4':'#7ff4ff',1.4,floor(s.t*9)+i,4);lite(s.x,s.y,90,'#a0f0ff',.8)}
  if(k==='torp'&&q>=0)uboom(s.x,s.y,q,s.boss?64:70,floor(s.t*13));else if(q>=0&&q<.4&&s.boss){sparkle(s.x,s.y,q,8,'#fff0c0',1.2);splashBub(s.t,s.x,s.y,.4,6)}}}
// a burst of light: petals of water, pearls and starfish, no fire
function uboom(x,y,t,r,sd=0){if(t<0||t>1.7)return;const u=1-exp(-8*t);if(t<.8){const k=(1-t/.8)**2,hx=v=>round(255*sat(v)).toString(16).padStart(2,'0');lite(x,y,r*4,'#ffe0a8',.85*k);for(let i=0;i<9;i++){push(x,y,i*TAU/9+sd);blob([r*.2*u,0,r*.7*u,-r*.24*(1-t),r*(1.5+.3*(i%2))*u,0,r*.7*u,r*.24*(1-t)],['#ff9ad8','#8af0ff','#ffe08a'][i%3]+hx(1.3*(1-t/.8)),null,0,.5);pop()}dot(x,y,r*(.4+.7*u),'#fffbe8'+hx(1.1*k),null)}
 if(t<.6)shock(x,y,t,r*2.6,'#e8fbff');for(let i=0;i<7;i++){const a=i*TAU/7+sd,d=r*(.6+1.3*rand(i+sd))*u;if(t<1.3){push();alpha(1-E(.8,1.3,t));i%2?pearl(x+cos(a)*d,y+sin(a)*d+70*t*t,r*.13,.4):starfish(x+cos(a)*d,y+sin(a)*d+70*t*t,r*.22,t*6+i,[CORAL,AQUA,VIO][i%3]);pop()}}
 for(let i=0;i<12;i++){const a=rand(i+sd)*TAU,d=r*(.3+1.2*rand(i*3+sd))*u,q=r*(.1+.2*rand(i*7+sd))*(1+.6*t);bub(x+cos(a)*d+8*sin(t*6+i),y+sin(a)*d*.8-150*t*t-60*t,q*(1-E(1,1.7,t)*.6),1-E(.9,1.7,t))}}
// a grumpy giant urchin on a kelp string
function mine(x,y,s=1,ch=300){const w=sin(T*1.2+x);push(x,y+6*w,.08*sin(T+x),s);const p=[0,26];for(let v=26+60;v<=ch;v+=60)p.push(9*sin(v*.03+T*1.4+x),v);if(p.length>2){curve(p,K,12);curve(p,'#4fa870',7);for(let i=1;i<p.length/2-1;i++){const d=i%2?1:-1;blob([p[i*2],p[i*2+1],p[i*2]+d*20,p[i*2+1]-10,p[i*2]+d*34,p[i*2+1]-2,p[i*2]+d*18,p[i*2+1]+5],'#6ac88a',K,2.6,.4)}}
 urchin(0,0,33,.1*w,['#ffb0e8','#c03ac0','#4a1070'],18);const on=sin(T*6+x)>0;if(on)lite(0,0,70,'#ff6ad0',.7);for(const d of [-1,1]){dot(d*11,-3,8.6,'#fffbe0',K,2.6);dot(d*11-1,-1,3.8,on?'#e0206a':K);line(d*19,-15,d*4,-9,K,4)}curve([-9,14,0,10,9,14],K,3.6);pop()}
// ---------- Things in the hands, all made of sea ----------
function tool(a,q,sd=0){
 if(a==='hammer'){const s=abs(sin(T*7+sd));push(16,2,-1.1+1.35*s);curve([0,4,-1,-10,0,-20],K,7);curve([0,4,-1,-10,0,-20],'#ff9a8a',3.8);push(1,-23,0,.3,.3);conch(0,0,1,0,SHELL);pop();pop();if(s>.93)sparkle(31,13,.05+.2*rand(F+sd),5,'#c8f8ff')}
 else if(a==='wrench'){push(15,2,.5*sin(T*5+sd)-.4);curve([0,4,1,-10,0,-18],K,7.6);curve([0,4,1,-10,0,-18],'#ff7a6a',4.4);for(const s of [-1,1])blob([0,-15,s*9,-20,s*8,-31,s*2,-26],CORAL[1],K,2,.5);pop()}
 else if(a==='crate'){const y=-22+2*sin(T*9+sd);blob([-15,y+2,-17,y-10,17,y-10,15,y+2],vert(y-10,14,...CORAL),K,2.4,.3);fan(0,y-6,17,0,SHELL,5,1.3);pearl(0,y-6,4,0)}
 else if(a==='plank'){push(4,-24,.06*sin(T*8+sd));branch(-30,4,0.01,CORAL,1,0,0);blob([-36,-3,-10,-7,20,-4,36,-7,34,4,8,4,-34,5],vert(-7,12,'#e8d0ff','#9a7ae0','#5a3aa0'),K,2.2,.4);for(let i=0;i<4;i++)dot(-24+i*15,-1,1.8,'#fff');pop()}
 else if(a==='pot'){push(20,6);blob([-13,-10,-10,6,0,10,10,6,13,-10],vert(-10,20,'#ffe0f0','#e87aa8','#8a2f78'),K,2.2,.4);dot(0,-10,12,'#8affb0',K,1.8,3.4);pop();puff(24,-14-6*sin(T*3),16,1,.4)}
 else if(a==='scope'){push(9,-2,-.08+.1*sin(T*.9+sd));for(const [x,w,h,co] of [[0,13,7,'#c8507a'],[11,12,10,'#ff9a8a'],[21,11,13,'#ffd0b0']])box(x,-h/2,w,h,co,K,1.9,3);dot(32,0,2.6,'#c8f8ff',K,1.6,7);pop()}
 else if(a==='drum'){push(20,8);fan(0,9,17,0,SHELL,6,1.1);const q=abs(sin(T*9+sd));line(-4,-14-9*q,12,-26-6*q,K,4);line(-4,-14-9*q,12,-26-6*q,'#ffd0b0',2);pop()}
 else if(a==='tea'){push(17,8);fan(0,4,12,0,PEARL,5,1.1);dot(0,-6,7,'#a9e46a',K,1.5,2.2);pop();puff(19,-8-5*sin(T*2),11,2,.35)}
 else if(a==='log'){push(0,-24,.1*sin(T*7));tube(-20,0,12,38,VIO,PI/2);pop()}
 else if(a==='bucket'){push(20,6,.15*sin(T*6));fan(0,10,17,0,AQUA,5,.8);dot(0,-7,11,'#7fe4ff',K,1.8,3);curve([-10,-8,0,-19,10,-8],K,4);curve([-10,-8,0,-19,10,-8],'#5ad08a',2);pop()}
 else if(a==='lantern'){push(21,2,.08*sin(T*2));line(0,-18,0,-12,K,2.4);lite(0,-2,46,'#8affe0',.8);c.beginPath();c.ellipse(0,-3,9,9,0,PI,TAU);c.closePath();paint(vert(-12,10,'#e8fff8','#5ae8c8'),K,2);for(let i=-1;i<2;i++)curve([i*5,-3,i*5+2*sin(T*4+i),4,i*4,10],'#8affe0',2.4);pop()}
 else if(a==='shovel'){push(17,4,.5+.5*sin(T*5+sd));curve([0,8,1,-8,0,-22],K,6.4);curve([0,8,1,-8,0,-22],'#5ad08a',3.4);fan(0,6,16,PI,SHELL,5,.7);pop()}
 else if(a==='saw'){push(20,4,.12*sin(T*12));blob([-4,-18,8,-14,14,20,6,26,0,8],'#8ae0ff',K,2,.4);for(let i=0;i<4;i++)poly([9+i*1.4,-8+i*8,16+i*1.2,-5+i*8,10+i*1.4,-2+i*8],'#fff',K,1.4);pop()}
 else if(a==='phone'){push(15,-1,-1.1,.36);conch(0,0,1,0,['#fff8e8','#ff9ad0','#a83a98']);pop()}
 else if(a==='star')starfish(0,-34,20,.1*sin(T*4),['#fff6c4','#ffd23a','#ff9d1c'])
 else if(a==='tray'){fan(19,6,19,0,PEARL,6,1.3);for(let i=0;i<3;i++)dot(10+i*9,-7,4.4,['#ff9a5a','#8affb0','#ff8ab8'][i],K,1.5,3.4)}
}
// hats: a limpet for hard work, the rest as before
function gear(k,d,a=0){push(0,0,a-d*.04,d,1)
 if(k==='cone'){poly([-23,-9,0,-29,23,-9],grad(-20,-28,40,20,'#fff0c0','#e8c274','#b98a44'),K,2);dot(0,-9.4,23,'#e8c274',K,1.8,4.6);for(let i=-2;i<3;i++)line(i*8,-9.5,0,-28,'#8a5f2c88',1.1);curve([-13,-7,-14,6,-8,14],'#e8323c',1.6)}
 else if(k==='hard'){c.beginPath();c.moveTo(-18,-10);c.bezierCurveTo(-16,-22,-8,-28,1,-29);c.bezierCurveTo(10,-28,17,-22,19,-10);for(let i=0;i<5;i++)c.quadraticCurveTo(19-i*7.4-3.7,-6.6,19-(i+1)*7.4,-10);c.closePath();paint(vert(-29,22,'#fff0dc','#ff9a8a','#d0487a'),K,2.1);for(const u of [-11,-4,4,12])line(1+(u-1)*.2,-27,u,-11,'#b02a6088',1.6)}
 else if(k==='chef'){blob([-13,-14,-17,-26,-8,-33,1,-36,10,-33,17,-25,13,-14],vert(-36,24,'#ffffff','#d9dfee'),K,2.1);box(-13,-17,26,7,'#ffffff',K,2,2)}
 else if(k==='medic'){box(-13,-21,26,11,'#ffffff',K,2,3);box(-2,-20,4,9,'#e8323c');box(-5,-17.4,10,4,'#e8323c')}
 else if(k==='band'){box(-19,-13,38,6,'#e8323c',K,1.8,2);poly([-18,-12,-30,-16,-28,-7],'#e8323c',K,1.8)}
 pop()}
// ---------- Signs, cards and the shell that closes between two levels ----------
function plaque(x,y,w,h,col=['#2f8fae','#1a3f78']){box(x,y+6,w,h,'#0a061f88',null,0,24);box(x,y,w,h,vert(y,h,...col),K,5.4,24);box(x+5,y+5,w-10,h-10,null,'#ffb0c8',3.4,19);box(x+16,y+9,w-32,max(6,h*.13),'#ffffff22',null,0,6);for(const u of [x+7,x+w-7]){pearl(u,y+h/2,8,0)}}
function stripes(x,y,w,h){box(x,y,w,h,'#ff8ab0',K,2.4);clip(x,y,w,h);const n=ceil(w/(h*1.3)),z=w/n;for(let i=0;i<n;i++)dot(x+(i+.5)*z,y+h,z*.52,i%2?'#ffe6d0':'#8af0e8',K,1.6,h*.82);pop()}
function shutters(k){ // two halves of a giant clam
 if(k<=.001)return;const pic=layer('shut',1920,640,()=>{const n=8,z=1920/n;c.beginPath();c.moveTo(-10,-10);c.lineTo(-10,560);for(let i=0;i<n;i++)c.quadraticCurveTo(i*z+z/2,650,(i+1)*z,560);c.lineTo(1930,-10);c.closePath();paint(vert(0,640,'#3a1c7a','#8a4ae0','#e86ac0','#ffd0c0'),K,9);
   for(let i=0;i<=n;i++){curve([960+(i*z-960)*.5,-20,960+(i*z-960)*.86,260,i*z,560],K+'66',13);curve([960+((i+.5)*z-960)*.5,-20,960+((i+.5)*z-960)*.88,280,(i+.5)*z,596],'#ffffff30',26)}for(const [y,a] of [[130,'44'],[270,'55'],[400,'66'],[500,'88']]){const p=[];for(let i=0;i<=n*2;i++)p.push(i*z/2,y+(i%2?34:0));curve(p,'#ffe0f4'+a,7)}for(let i=0;i<n;i++)dot((i+.5)*z,566,13,'#fff',K,4)},1)
 const y=mix(-650,-15,k);c.drawImage(pic,0,y);push(0,1080-y,0,1,-1);c.drawImage(pic,0,0);pop();if(k>.6){push();alpha(E(.6,1,k));pearl(960,540,74,.8);pop()}}
// the two cabins that are let go
function wreck(x,y,a,s=1){const rs=[RM('aft'),RM('eng')];push(x,y,a,s);c.translate(378,68);tail(-602,-64,1.3,{co:['#9ab0c8','#5a5a90','#4a2a5a']});propeller(-664,-64,56,.6,{ring:1,v:0});for(const [w,co] of [[60,K],[46,'#6a5a98']])for(const r of rs){push(r[1],r[3]);cabPath(r);paint(co,co,w);box(9,-RH+4,r[2]-r[1]-18,RH-4,co);pop()}for(const r of rs){push(r[1],r[3]);const p=roomPic(r);c.drawImage(p,-18,-RH-16,r[2]-r[1]+36,RH+26);c.save();cabPath(r);c.clip();box(-20,-RH-20,300,RH+30,'#081a3aa8');c.restore();pop()}crackArt(-262,-84,.7,1,3);crackArt(-450,-60,.5,1,5);pop()}
