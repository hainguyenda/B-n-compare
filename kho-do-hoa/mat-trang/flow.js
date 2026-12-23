
// ===================== The horde =====================
let horde=[],shooters={},killTimes=[]
const HGAP=[0,.62,.62,.5,.5,.46,.44,.42,.4,.4,.36,.36,.36,.34],KILLBASE=[]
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
