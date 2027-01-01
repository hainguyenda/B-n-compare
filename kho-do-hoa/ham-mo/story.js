// ===================== The story: one bathtub on wheels, and everything it woke up =====================
let ctxMain=null,S=null
const LV=[],JOIN={};for(const n of ALL)JOIN[n]=0
const crewAt=(n,x,y,o={})=>crewBall(n,{x,y,k:o.k||'act',act:o.act||0,mood:o.m??0,d:o.d??1,hands:o.hands,ns:o.ns??1,air:o.air,tilt:o.tilt,t0:undefined},{r:o.r,gear:o.gear})
const dust=(t0,x,y,n,s=1,w=120)=>{const q=T-t0;if(q<0||q>1.5)return;for(let i=0;i<n;i++){const a=rand(i+t0*7),d=(a-.5)*2*w*(1-exp(-3*q));puff(x+d,y-20-70*q*rand(i+3)-10*i%30,(40+70*q)*s,i,.75*(1-q/1.5))}}
const rubble=(x,y,r,sd,k,a=0)=>{const [l,m,d]=ROCK[k];push(x,y,a);const P=[];for(let i=0;i<7;i++){const b=i*TAU/7+rand(sd+i)*.5,z=r*(.8+.35*rand(sd*3+i));P.push(z*cos(b),z*.86*sin(b))}poly(P,m,K,max(3,r*.1));poly([P[6],P[7],P[8],P[9],P[10],P[11],0,0],lit(l,.1));poly([P[0],P[1],P[2],P[3],P[12],P[13],0,0],d);pop()}
// a crack is a dark wedge in the rock: wide where it starts, thin at its end, with one light edge
const crackLine=(P,w,k=1)=>{const n=P.length/2,L=[],R=[];for(let i=0;i<n;i++){const a=Math.max(0,i-1)*2,b=Math.min(n-1,i+1)*2,dx=P[b]-P[a],dy=P[b+1]-P[a+1],h=hypot(dx,dy)||1,u=w*(1-i/(n-1))*k;L.push(P[i*2]-dy/h*u,P[i*2+1]+dx/h*u);R.unshift(P[i*2]+dy/h*u,P[i*2+1]-dx/h*u)}push(2.5,2.5);alpha(.35);poly([...L,...R],'#ffe3b0',null,0);pop();poly([...L,...R],'#2a150d',null,0)}
const wallCrack=(x,y,k,s=1,sd=1)=>{if(k<=0)return;for(let i=0;i<5;i++){const a=-2.2+i*1.1+rand(sd+i)*.5,P=[x,y];let u=x,v=y;const n=5;for(let j=1;j<=n;j++){const b=a+(rand(sd*7+i*5+j)-.5)*1.5,r=(13+12*rand(i+j+sd))*k;u+=s*r*cos(b);v+=s*s/s*r*sin(b);P.push(u,v)}crackLine(P,6.5,.4+.6*k)}}
