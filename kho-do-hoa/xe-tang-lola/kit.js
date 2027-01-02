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
