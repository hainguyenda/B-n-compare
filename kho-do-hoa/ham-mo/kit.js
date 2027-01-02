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
