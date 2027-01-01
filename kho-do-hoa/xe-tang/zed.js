// ===================== Zombies: shoppers, store staff, couriers, tow-lot workers, junk pickers =====================
// A zombie walks along keys xs=[[t,x],..]. It falls only when fall={t,by,vx,vy} is reached, and "by" must name a thing
// that the film really draws touching it at that moment (checked by cause.js). After the fall it stays lying on the road.
const ZK={vest:['#d8342c','#8a1a1a'],shopper:['#7a4aa8','#4a2a6a'],courier:['#3a6ac8','#1f3a78'],tow:['#ff8a1e','#b0540a'],junk:['#6a5a44','#3e3428']}
function zombieBody(d,o){
 const ph=o.ph||0,[c1,c2]=ZK[o.kind||'vest'],sk=o.skin||['#a9d67a','#7fae52','#4f7a30'],arm=o.arms??1
 const s1=sin(ph),s2=sin(ph+PI),lift=a=>max(0,cos(a))*7
 // back arm and leg first, darker
 line(-2,-34,-2+11*s2,-lift(ph+PI),K,12);line(-2,-34,-2+11*s2,-lift(ph+PI),'#3a3a4e',7)
 line(4,-58,26+4*sin(ph*.5),-48-10*arm+3*s1,K,11);line(4,-58,26+4*sin(ph*.5),-48-10*arm+3*s1,sk[2],6)
 // front leg
 line(2,-34,2+11*s1,-lift(ph),K,12);line(2,-34,2+11*s1,-lift(ph),'#4a4a62',7);dot(2+11*s1+3,-lift(ph)-1,7,'#2a2230',K,2.6,4)
 // torso
 cel([-14,-66,12,-68,15,-32,-13,-30],[c1,c1,c2],{r:7,ink:3,sh:7,hi:0})
 if(o.kind==='vest'){box(-3,-60,10,8,'#fff',K,1.6,2);line(-1,-57,5,-57,'#d8342c',1.6)}
 if(o.kind==='tow'){box(-14,-50,29,5,'#e8f0f8',null,0,0);box(-14,-40,29,5,'#e8f0f8')}
 if(o.kind==='junk'){box(-8,-62,4,30,'#3e3428');box(6,-62,4,30,'#3e3428');dot(-2,-44,4,'#c89a5a',K,1.4)}
 // head
 push(5+(o.lean||0)*4,-80);cel([-15,-6,-12,-16,0,-19,13,-14,16,-2,12,12,-6,14,-15,6],sk,{sm:.9,ink:3,sh:6,hi:3})
 if(!INKP){dot(6,-4,5.4,'#fff',K,1.6);dot(-3,-3,4.2,'#fff',K,1.6);dot(7+sin(T*3+ph)*.8,-3.6,1.5,K);dot(-2,-2.8,1.3,K)
  poly([2,6,14,5,12,10,4,11],'#3a1a22',K,1.6);line(5,6,5,8,'#fff',1.6);line(9,5.6,9,7.6,'#fff',1.6)
  if(o.kind==='courier'){poly([-14,-10,14,-14,22,-9,-14,-4],c1,K,2.4)}
  if(o.kind==='shopper'){curve([-14,-6,-16,6,-10,14],c2,5)}}
 pop()
 // front arm reaching
 line(4,-57,30+3*sin(ph*.5+1),-52-12*arm-2*s1,K,12);line(4,-57,30+3*sin(ph*.5+1),-52-12*arm-2*s1,sk[1],7);dot(31+3*sin(ph*.5+1),-52-12*arm-2*s1,5,sk[1],K,2.4)
 if(o.kind==='shopper'){push(-12,-30+2*s1);poly([-9,-14,9,-14,8,8,-8,8],'#f2e8d0',K,2);wire(-6,-14,6,-14,-10,K,1.8);pop()}
}
// z: {kind,xs,d?,t0,fall:{t,by,vx,vy,spin}} ; returns nothing, draws at time t
function zState(z,t){
 if(t<(z.t0??-99))return null
 const f=z.fall;const R0=q=>z.rel?z.rel(q):0;if(!f||t<f.t){const x=lin(z.xs,t)+R0(t),x2=lin(z.xs,t+.05)+R0(t+.05),v=(x2-x)/.05-(z.rel?(R0(t+.05)-R0(t))/.05:0);const d=z.d??(abs(v)>1?Math.sign(v):-1);return{x,y:z.y??0,d,ph:(z.ph0||0)+(z.walk??1)*(abs(v)>3?x*.055*d:T*1.6),rot:z.lean?kv(z.lean,t):0,st:'walk'}}
 const x0=lin(z.xs,f.t)+R0(f.t),q=t-f.t,g=1500,vy=f.vy??-420,vx=f.vx??160,h0=-(z.y??0),tl=max(.05,(-vy+sqrt(vy*vy+2*g*h0))/g)
 if(q<tl){return{x:x0+vx*q,y:min(0,(z.y??0)+vy*q+g*q*q/2),d:z.d??-1,ph:0,rot:(f.spin??-7)*q,st:'fly'}}
 const s=q-tl,xs=x0+vx*tl+vx*.25*(1-exp(-s*5))/1.25;return{x:xs,y:0,d:z.d??-1,ph:0,rot:(Math.sign(f.spin??-1)<0?-1:1)*PI/2*.98,st:'lie',s}
}
function drawZombie(z,t){const s=zState(z,t);if(!s)return;const {x,y,d}=s
 if(s.st!=='fly')dot(x,y+2,26,'#0a061466',null,0,6)
 if(s.st==='lie'){push(x,y-14,0,d,1);push(0,0,-PI/2*.98*(s.rot<0?1:-1));push(36,0);figure(2,()=>zombieBody(1,{kind:z.kind,ph:0,arms:.2}));pop();pop();pop();return}
 push(x,y,s.rot||0,d,1);if(s.st==='fly'){push(0,-40);c.rotate(0);c.translate(0,40)}
 figure(2,()=>zombieBody(1,{kind:z.kind,ph:s.ph,arms:z.arms??1,lean:0}));if(s.st==='fly'){pop();const q=t-z.fall.t;if(q<.35)for(let i=0;i<3;i++)dot(-30-i*16,-40+rand(i+z.id)*30,3,'#fff',null,0)}pop()}
const zDown=(Z,t)=>Z.filter(z=>z.fall&&t>=z.fall.t).length
