
// ===================== The player: turns the story into pictures =====================
let S=null,START=[0],DUR=0,KB=[],bare=0,clean=0 // clean: vertical Shorts crop the sides, so only the boss bar stays
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
// ---------- Where people walk ----------
const HY=99999,realY=y=>y===HY?hutY()-8:y
const roomPos=(k,x)=>{if(k==='hut')return[x,HY];const r=find(k),t=TW[r[0]];return[t.x-t.w/2+x,-r[1]*RH-7]}
const hasRoom=(k,l)=>k==='hut'||PLAN.some(r=>r[2]===k&&r[3]<=l&&l<=(r[4]??99))
const ldx=t=>TW[t].x+TW[t].ld
const towerAt=x=>{for(const t of ['A','B','C'])if(abs(x-TW[t].x)<=TW[t].w/2+70)return t;return x>260?'B':x<-260?'C':'A'}
const VR=235,VC=175
function route(a,b){ // legs of a walk: [from,to,seconds,kind]
 const seg=[],add=(p,q,k)=>{const d=k==='climb'?abs(realY(p[1])-realY(q[1]))/VC:k==='hop'?hypot(q[0]-p[0],realY(q[1])-realY(p[1]))/360:abs(p[0]-q[0])/VR;if(d>.01)seg.push([p,q,d,k])}
 const ya=realY(a[1]),yb=realY(b[1]),ta=towerAt(a[0]),tb=towerAt(b[0]),low=y=>y>-10
 if(abs(ya-yb)<10&&ta===tb||low(ya)&&low(yb)){add(a,[b[0],a[1]],'run');return seg}
 const G=y=>y===HY||abs((y+7)/RH-round((y+7)/RH))<.04||low(y);if(!G(a[1])||!G(b[1])){add(a,b,'hop');return seg}
 if(ta===tb){const l=ldx(ta);add(a,[l,a[1]],'run');add([l,a[1]],[l,b[1]],'climb');add([l,b[1]],b,'run');return seg}
 const up=t=>t==='A'?L>=3:t==='B'?L>=5:L>=7,y2=up(ta)&&up(tb)?-RH-7:-7,la=ldx(ta),lb=ldx(tb);add(a,[la,a[1]],'run');add([la,a[1]],[la,y2],'climb');add([la,y2],[lb,y2],'run');add([lb,y2],[lb,b[1]],'climb');add([lb,b[1]],b,'run');return seg
}
const CARRY=['crate','plank','log','barrel','pot','star','rope','tray']
function track(n,lv){ // -> [[t0,t1,from,to,kind,act,mood]]
 const o=[],sc=lv.crew?.[n],sd=ALL.indexOf(n);let t=-3,pos
 const go=(to,act,mood)=>{for(const [a,b,d,k] of route(pos,to)){o.push([t,t+d,a,b,k,act,mood]);t+=d}pos=to}
 const at=q=>typeof q[1]==='string'?roomPos(q[1],q[2]):[q[1],q[2]]
 if(sc){pos=at(sc[0]);t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){if(q[0]>t){o.push([t,q[0],pos,pos,'act',sc[i-1][3],sc[i-1][4]]);t=q[0]}if(q[6]){pos=at(q);o.push([t,t+.001,pos,pos,'act',0,0])}else go(at(q),q[5]??(CARRY.includes(q[3])?q[3]:0),q[4])}}o.push([t,1e4,pos,pos,'act',sc.at(-1)[3],sc.at(-1)[4]]);return o}
 // everyday work: two jobs in rooms of one and the same tower
 const l=lv.L,J=JOBS.filter(j=>hasRoom(j[0],l)&&PLAN.find(r=>r[2]===j[0]&&r[3]<=l&&l<=(r[4]??99))[3]<(lv.build?.[j[0]]!==undefined?l:l+1)&&(!lv.noTower||!lv.noTower.includes(find(j[0])[0]))),own=(HOME[n]||[]).map(k=>J.find(j=>j[0]===k)).find(Boolean)
 let A=own||J[(sd*5+l)%J.length]||['hut',40,'scope'];const tA=A[0]==='hut'?'A':find(A[0])[0],K2=J.filter(j=>j!==A&&(j[0]==='hut'?'A':find(j[0])[0])===tA);const Bq=K2[(sd*3+l*2)%max(1,K2.length)]||A;A=A.slice();A[1]+=(sd%3-1)*16
 pos=roomPos(A[0],A[1]);for(let i=0;t<lv.dur+3;i++){const w=2.8+3.4*rand(sd*9+i*5+l);o.push([t,t+w,pos,pos,'act',i%2?Bq[2]:A[2],0]);t+=w;const to=i%2?A:Bq;go(roomPos(to[0],to[1]+12*(rand(i+sd)-.5)),CARRY.includes(to[2])?to[2]:i%2?0:'crate',0)}
 return o
}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;let s=q[0];for(const r of q){if(r[0]>t)break;s=r}const u=sat((t-s[0])/max(.001,s[1]-s[0])),k=s[4],e=k==='act'?0:u;let x=mix(s[2][0],s[3][0],e),y=mix(realY(s[2][1]),realY(s[3][1]),e)
 if(0)for(const b of BR)if(L>=b.from&&L<=b.to&&x>min(b.x0,b.x1)&&x<max(b.x0,b.x1))y=bridgeY(b,x)
 const w=onTower(x,y);return{x:w[0],y:w[1],a:w[2],k,act:s[5],mood:s[6],d:s[3][0]<s[2][0]?-1:s[3][0]>s[2][0]?1:0,air:k==='hop'?sin(u*PI)*(60+hypot(s[3][0]-s[2][0],y)*.1):0,t0:s[0]}}
const R0=21,HARD=['hammer','saw','wrench','crank','plank']
function drawBall(n,p,o={}){
 const sd=ALL.indexOf(n),m=o.mood??p.mood??0,run=p.k==='run'?1:p.k==='climb'?.4:0,act=p.act,d=o.d??(p.d||(HARD.includes(act)?-1:sd%2?1:-1)),r=o.r??R0
 let air=p.air||0;if(act==='cheer')air+=30*abs(sin(T*6+sd));if(act==='wave')air+=8*abs(sin(T*8+sd))
 const g=o.gear??(HARD.includes(act)?'hard':act==='pot'||act==='tray'?'chef':n==='vn'?'cone':0)
 ball(n,p.x,p.y,r,d,{run,gear:g,mood:act==='cheer'?3:m,air,tilt:(p.a||0)+(act==='pull'?-.36*d+.1*sin(T*7+sd):act==='push'?.3*d:act==='lie'?1.3:0)})
 if(act&&!['cheer','wave','pull','push','lie'].includes(act)){const k=r/19;push(p.x,p.y-r-air-(run?abs(sin(T*15+sd*1.7))*7*k:0),p.a||0,k*d,k);tool(act,act==='rifle'?0:undefined,sd);pop()}
}
// ---------- The horde ----------
const WALK={0:72,1:80,2:68,3:46,4:60,5:70,6:220,7:52,8:190,9:74,10:62,11:120}
const STYLE={rifle:'shot',mg:'shot',gb:'boom',us:'boom',tr:'burn',za:'sonic',ar:'knock',ph:'knock',ca:'stone',rang:'shot',fw:'boom',tesla:'zap',drone:'shot'},FLY={rifle:.12,mg:.1,gb:.16,us:.5,tr:.25,za:.3,ar:.22,ph:.2,ca:.3,rang:.45,fw:.6,tesla:.06,drone:.1}
const gunAt=(g,t=T)=>{const p=typeof g.y==='string'?[g.x,realY(HY)+(+g.y||0)]:[g.x,g.y];return onTower(p[0],p[1])}
const mkPath=h=>{if(h.path)return h.path;const d=h.d,R=h.wall,P=[];if(h.cliff!==undefined)P.push([h.cliff,BED-10],[h.cliff,0]);else P.push([R+d*(h.far??900),0]);P.push([R,0]);if(h.top)P.push([R,-h.top]);return P}
function simulate(lv){
 const Z=[],shots=[]
 ;(lv.horde||[]).forEach((h,hi)=>{
  const mine=[],P=mkPath(h),d=h.d;let i=0
  for(let t=h.from;t<h.to;t+=h.gap*(.35+1.3*rand(i*7+hi*31+lv.i*13)),i++){
   if(rand(i*3+hi+lv.i)<.3)t-=h.gap*.6
   const k=h.mix[floor(rand(i*11+lv.i*7+hi*3)*h.mix.length)],v=WALK[k]*(.85+.35*rand(i*5+lv.i))*(h.v??1),vc=(h.vc??1)*(64+34*rand(i*9+hi)),j=d*(4+(h.spread??20)*rand(i*17+hi)),seg=[];let s=0
   for(let q=1;q<P.length;q++){const a=P[q-1],b=P[q],dx=b[0]-a[0],dy=b[1]-a[1],m=b[2]||(abs(dx)>=abs(dy)?'w':'c'),l=hypot(dx,dy),dt=l/(m==='w'?v:m==='f'?v:m==='h'?vc*.8:vc);seg.push([s,s+dt,a,b,m]);s+=dt+(m==='w'&&q<P.length-1?.2*rand(i):0)}
   mine.push({skin:Array.isArray(h.skin)?h.skin[i%h.skin.length]:h.skin,k,d,v,vc,t0:t,seg,end:s,j,far:q=>q,i:i*2+hi+lv.i*40,h:ZH[k]*(.93+.16*rand(i*13+hi)),lane:floor(rand(i*19+hi)*5),tk:1e9,how:'shot',hold:h.hold,dir:h.dir,f0:t-h.gap*4})
  }
  const G=(lv.guns||[]).filter(g=>g.k!=='idle'&&(g.d===d||g.both||h.any)&&(!g.only||g.only===hi)&&(!h.by||h.by.includes(g.k)));let k=0
  if(G.length&&h.rate)for(let t=h.kill??3;t<(h.killTo??lv.dur-.6);k++){
   const rt=keyed(h.rate,t,1);if(rt<.02){t+=.25;continue}t+=(.55+.9*rand(k*23+lv.i*5+hi))/rt
   const g0=G.filter(g=>(g.from??-9)<t-.6&&(g.to??1e9)>t);if(!g0.length)continue
   const lim=h.reach??620,al=mine.filter(z=>z.tk>t&&z.t0<t-.8).map(z=>[z.end-(t-z.t0),z]).filter(q=>q[0]*70<lim).sort((a,b)=>a[0]-b[0]);if(!al.length)continue
   const z=al[rand(k*29+hi)<.5?0:floor(rand(k*31+hi)*min(9,al.length))][1],a=posOn(z,t);let g=g0[k%g0.length];if(g0.length>1){const q=g0.map((g,j)=>[abs((typeof g.y==='string'?-lv.L*110:g.y)-a[1])+90*rand(k*7+j),g]).sort((a,b)=>a[0]-b[0]);g=q[k%min(2,q.length)][1]}
   z.tk=t;z.how=STYLE[g.k];shots.push({g,t,x:a[0],y:a[1]-z.h*.5,z:1})
   if(z.how==='boom')for(const [,q] of al.slice(0,10))if(q!==z&&hypot(posOn(q,t)[0]-a[0],posOn(q,t)[1]-a[1])<96&&q.tk>t){q.tk=t+.03;q.how='boom'}
   if(z.how==='stone')for(const [,q] of al.slice(0,5))if(q!==z&&hypot(posOn(q,t)[0]-a[0],posOn(q,t)[1]-a[1])<120&&q.tk>t){q.tk=t+.08+.1*rand(q.i);q.how='stone'}
   if(z.how==='sonic')for(const [,q] of al.slice(0,7))if(q!==z&&q.tk>t){q.tk=t+.05*(1+rand(q.i));q.how='sonic'}
   if(z.how==='zap')for(const [,q] of al.slice(0,5))if(q!==z&&hypot(posOn(q,t)[0]-a[0],posOn(q,t)[1]-a[1])<170&&q.tk>t){q.tk=t+.06;q.how='zap'}
  }
  Z.push(...mine)
 })
 const hit=(z,t,how)=>{if(z.tk>t){z.tk=t;z.how=how}}
 for(const [t,x0,x1,how,sp,y0,y1] of lv.sweeps||[])for(const z of Z){const q=posOn(z,t),dt=abs(q[0]-x0)/(sp||1e9);if(z.t0<t&&q[0]>=min(x0,x1)&&q[0]<=max(x0,x1)&&q[1]>=(y0??-9e3)&&q[1]<=(y1??9e3))hit(z,t+dt,how)}
 for(const [t,dur,x,y] of lv.pours||[])for(const z of Z)for(let u=t;u<t+dur;u+=.12){const q=posOn(z,u);if(z.t0<u&&abs(q[0]-x)<64&&q[1]>y+20){hit(z,u+(q[1]-y)/900,'soup');break}}
 for(const [t,x,y,g] of lv.drops||[])for(const z of Z)for(let u=0;u<1.6;u+=.05){const Y=y+560*u*u,q=posOn(z,t+u);if(Y>(g??groundAt(x))+30)break;if(z.t0<t+u&&abs(q[0]-x)<58&&abs(q[1]-z.h*.5-Y)<70){hit(z,t+u,'knock');break}}
 for(const [a,b,ev,ks] of lv.bossShots||[]){const G=(lv.guns||[]).filter(g=>g.k!=='idle'&&(!ks||ks.includes(g.k)));if(G.length)for(let t=a,j=0;t<b;t+=ev*(.7+.6*rand(j*3+lv.i)),j++){const g=G[j%G.length];if((g.from??-9)>t-.5||(g.to??1e9)<t)continue;const p=lv.aim(t);shots.push({g,t,x:p[0]+(p[2]??90)*(rand(j*7)-.5),y:p[1]+(p[2]??90)*(rand(j*5)-.5),boss:1})}}
 for(const s of shots)s.t0=s.t-FLY[s.g.k]
 shots.sort((a,b)=>a.t-b.t);Z.sort((a,b)=>a.lane-b.lane)
 return{Z,shots,kills:Z.filter(z=>z.tk<lv.dur).map(z=>z.tk).sort((a,b)=>a-b)}
}
// -> x, y, state (0 walk, 1 climb, 2 at the end, 3 pushing, 4 hanging, 5 flying), distance, facing
function posOn(z,t){
 const w=t-z.t0,g=z.lane*4+3;let s=z.seg.at(-1),i=z.seg.length-1;for(let q=0;q<z.seg.length;q++)if(w<z.seg[q][1]){s=z.seg[q];i=q;break}
 const u0=sat((w-s[0])/(s[1]-s[0])),m=s[4],a=s[2],b=s[3],last=i===z.seg.length-1&&u0>=1,dist=z.v*min(w,z.end)+(last?0:0);let u=u0
 if(m==='c'){const l=abs(b[1]-a[1]),n=max(1,l/26),k=u0*n,f=floor(k);u=min(1,(f+E(0,.62,k-f))/n)}
 let x=mix(a[0],b[0],u),y=mix(a[1],b[1],u);const dir=z.dir??(b[0]!==a[0]?(b[0]<a[0]?1:-1):z.d)
 if(m==='w'){y+=g*(a[1]>=-1?1:0);x+=(last||i<z.seg.length-1?z.j*(i===z.seg.length-1||1?1:0)*E(.6,1,u0):0)+(u0<.6?0:0)}
 else if(m==='h')y=bridgeY(BR[0],x)+12+z.h*.9+3*sin(w*5+z.i)
 else if(m==='c')x+=z.j*.5+z.d*6
 else if(m==='f'){x+=30*sin(w*1.9+z.i);y+=26*sin(w*2.3+z.i)}
 return[x,y,last?(m==='w'?3:m==='f'?5:2):m==='c'?1:m==='h'?4:m==='f'?5:0,m==='c'?y*1.0:dist,dir]
}
function drawHorde(up){
 for(const z of S.Z){
  const a=T-z.tk;if(T<z.t0||a>2.1)continue
  const t=min(T,z.tk),[x,y,st,dist,dir]=posOn(z,t),hi=st===1||st===2||st===4||st===5;if(hi!==up)continue
  const sx=960+(x-cam.x)*cam.z;if(sx<-170||sx>2090)continue
  const fresh=E(0,.5,T-z.t0),climb=st===1||st===2&&y<-4||st===4
  const o={coat:z.skin,lean:st===3?.07+.07*sin(T*8+z.i):0,shake:st===3?.7:0,climb,hang:st===4},D=e=>zed(z.k,z.i,z.h,climb&&!e.still?T*70+z.i*9:dist,{...e,climb:e.climb??climb})
  if(a<0){if(z.skin==='lava')lite(x,y-z.h*.5,z.h*.8,'#ff7a1e',.4);else if(z.skin==='ash'&&z.i%3===0)puff(x+dir*26,y-z.h*.5-10*sin(T*2+z.i),44,z.i,.35);push(x,y,0,dir,1);if(!hi){dot(4,2,z.h*.33,'#0f0a2e55',null,0,z.h*.06);D(o)}else{if(st===4){const q=T*3.4+z.i,b=bridgeY(BR[0],x)+8-y;for(const d of [-1,1]){const u=d*7+13*sin(q+d*1.57),v=b-5*max(0,cos(q+d*1.57));line(d*7,-z.h*.66,u,v,K,12);line(d*7,-z.h*.66,u,v,'#7f9a58',7);dot(u,v,6,'#8aa862',K,2.4)}}D({...o,lean:0})}pop();continue}
  if(!hi){push(x,y,0,dir,1);if(a<1.5)fall(z.how,a,z.h,e=>zed(z.k,z.i,z.h,dist,{coat:z.skin,...e}),abs(z.i)%50);pop()}
  else{ // knocked off the wall: a long way down
   const out=z.how==='knock'||z.how==='sonic'?230:z.how==='boom'?170:70,vy=z.how==='boom'?-240:-90,X=x+dir*out*a*(1-.2*a),g0=groundAt(X)+z.lane*4,Yy=y+vy*a+560*a*a,land=Yy>=g0,tl=(-vy+sqrt(vy*vy+2240*max(0,g0-y)))/1120,q=a-tl
   push(X,land?g0-12:Yy,land?1.5:min(a,tl)*(z.i%2?5.4:-4.6));alpha(land?1-E(.1,.5,q):1);c.translate(0,z.h*.4*(land?0:1));D({still:1,climb,coat:z.how==='stone'?'stone':z.skin,tint:z.how==='burn'?['#2a1010',.6]:z.how==='soup'?['#ff8a3a',.55]:undefined});pop()
   if(z.how==='burn'&&!land)for(let i=0;i<3;i++)lite(X,Yy-i*22,34-8*i,'#ff8a2a',.7);if(z.how==='zap'&&a<.4)lightning(X-30,Yy-60,X+30,Yy+30,'#8fe4ff',.7,z.i,2)
   if(z.how==='soup'&&a<1)for(let i=0;i<3;i++)puff(X+8*i,Yy-30-20*i,24+20*a,i,.3*(1-a))
   if(land&&q<1&&g0>60)lavaSplash(z.tk+tl,X,.42,LAV);else if(land&&q<.7)for(let i=0;i<5;i++)puff(X+(i-2)*30*(1+q),g0-8-20*q,30+60*q,i,.5*(1-q/.7))}
  if(a>=0&&a<.35&&z.how==='shot')for(let i=0;i<6;i++){const b=i*1.05+z.i,q=1-exp(-8*a);dot(x+cos(b)*30*q,y-z.h*.55+sin(b)*26*q+80*a*a,3.4*(1-a/.35),i%2?'#8fd04a':'#5a8a2a')}
 }
}
function stream(x,y,u,v,kind){
 const l=hypot(u-x,v-y),a=atan2(v-y,u-x),n=ceil(l/20)
 if(kind==='tr'){for(let i=0;i<n;i++){const k=((i/n+T*3.4)%1),r=8+34*k,X=x+cos(a)*l*k-sin(a)*7*sin(T*30+i*2)*k,Y=y+sin(a)*l*k+cos(a)*7*sin(T*30+i*2)*k-14*k*k;lite(X,Y,r*2.1,k<.45?'#ffb03a':'#ff6a1e',.55*(1-k*.6));dot(X,Y,r*.55,k<.3?'#fff0b8':k<.6?'#ffb43a':'#ff7a24')}}
 else for(let i=0;i<n*1.6;i++){const k=((i/(n*1.6)+T*2.6)%1),X=mix(x,u,k),Y=mix(y,v,k)-sin(k*PI)*l*.1;dot(X,Y,5+6*k,'#bff0ff','#4a9fd0',1.4)}
}
function drawShots(){
 for(const s of S.shots){
  const q=T-s.t;if(q<-1.2||q>1.3)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||gunAt(s.g),u=1+q/f,an=atan2(s.y-my,s.x-mx)
  if(u>0&&u<1){
   if(k==='rifle'||k==='mg'||k==='gb'||k==='drone'){const n=k==='mg'?3:k==='gb'?2:1;for(let i=0;i<n;i++){const e=u-i*.24;if(e<0)continue;tracer(mix(mx,s.x,e),mix(my,s.y,e)+(i-1)*3*(k==='gb'?1:0),k==='gb'?80:56,k==='gb'?11:7,an,k==='gb'?'#ff7a1e':'#ffb030')}}
   else if(k==='us'||k==='fw'){const Hh=k==='fw'?260:90,P=e=>[mix(mx,s.x,e),mix(my,s.y,e)-Hh*4*e*(1-e)],[X,Y]=P(u),[X2,Y2]=P(min(1,u+.03));for(let i=1;i<9;i++){const e=max(0,u-i*.035),[a,b]=P(e);puff(a,b,8+i*3.4,i,.5)}push(X,Y,atan2(Y2-Y,X2-X));flash(-16,0,PI,.6);box(-14,-5,24,10,k==='fw'?BULB[floor(s.t*7)%5]:'#c9242c',K,2.2,2);poly([10,-5,20,0,10,5],'#fff',K,1.8);pop()}
   else if(k==='ar'||k==='ph'){push(mix(mx,s.x,u),mix(my,s.y,u),an);const im=I.x_bolt;c.drawImage(im,-84,-9,104,14);pop()}
   else if(k==='rang'){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)-60*sin(u*PI);push(X,Y,T*26);for(const [a,b] of [[K,13],['#e8a23a',8]])curve([-18,10,0,-10,18,10],a,b,.9);pop()}
   else if(k==='za'){for(let i=0;i<4;i++){const e=u-i*.13;if(e<0)continue;push(mix(mx,s.x,e),mix(my,s.y,e),an);c.beginPath();c.arc(-20,0,20+38*e,-.9,.9);alpha(1-e*.6);paint(null,'#8fe8ff',7);pop()}}
  }
  if((k==='tr'||k==='ca')&&q>-f&&q<.5)stream(mx,my,s.x,s.y,k)
  if(k==='tesla'&&q>-.05&&q<.28){for(let i=0;i<2;i++)lightning(mx,my,s.x,s.y,'#7fdcff',1.4,floor(s.t*9)+i,4);lite(s.x,s.y,90,'#6fd4ff',.8)}
  if((k==='rifle'||k==='mg'||k==='gb'||k==='drone')&&u>-.2&&u<.5)flash(mx,my,an,k==='gb'?1.1:.7)
  if((k==='gb'||k==='us'||k==='fw')&&q>=0){boom(s.x,s.y+10,q,s.boss?50:k==='gb'?46:62,floor(s.t*13));if(k==='fw'&&q<1)for(let i=0;i<18;i++){const a=i*TAU/18,z=130*(1-exp(-4*q));lite(s.x+cos(a)*z,s.y+sin(a)*z+60*q*q,14,BULB[(i+floor(s.t*7))%5],1-q)}}
  else if(q>=0&&q<.4&&s.boss){sparkle(s.x,s.y,q,8,'#ffe0a0',1.2);puff(s.x,s.y,30+60*q,1,.5*(1-q/.4))}
 }
 for(const [t,dur,x,y] of S.lv.pours||[]){const q=T-t;if(q<0||q>dur+.9)continue;const g=groundAt(x);for(let i=0;i<46;i++){const e=((i/46)+T*1.7)%1,Y=y+(g-y)*e*e,born=t+ (dur)*0,h=(T-t)-e*.75;if(h<0||h>dur)continue;const X=x+7*sin(i*3+T*6)*(1+2*e);dot(X,Y,9+5*sin(i),i%3?'#ff8a2e':'#ffb45a','#b8421a',1.6);if(i%5===0)puff(X+14,Y-10,26+30*e,i,.35)}}
 for(const [t,x,y,g] of S.lv.drops||[]){const q=T-t,g0=g??groundAt(x);if(q<0||q>2.3)continue;const Y=y+560*q*q,tl=sqrt(max(0,g0-18-y)/560);if(q<tl){push(x+3*sin(q*30),Y,q*9);barrel(0,16,1.15);pop()}else{const a=q-tl;if(a<.9)for(let i=0;i<12;i++){const b=-PI*(.08+.84*rand(i+t)),v=170+240*rand(i*3);push(x+cos(b)*v*a,g0-14+sin(b)*v*a+430*a*a,a*12+i);alpha(1-E(.5,.9,a));box(-14,-4,28,7,i%2?'#a8672f':'#d99a55',K,1.8);pop()}}}
}
function beam(x,y,u,v,w,col){const l=hypot(u-x,v-y);push(x,y,atan2(v-y,u-x));adding(()=>{c.drawImage(beamTex(col),0,-w*2.2,l,w*4.4);c.drawImage(beamTex(col),0,-w,l,w*2)});pop();lite(u,v,w*5,col,.9);lite(x,y,w*4,col,.8)}
function boom(x,y,t,r,sd=0,sweet=1){ // flash, fire, then sweets and confetti
 if(t<0||t>1.6)return;const u=1-exp(-9*t),s=r*2.5
 if(t<.46){const k=(1-t/.46)**2;lite(x,y,r*4,'#ff9a3a',.6*k);lite(x,y,r*1.9,'#fff0c0',.9*k)}
 if(t>.05)for(let j=0;j<6;j++){const a=j*2.4+sd,d=r*(.12+.75*rand(sd+j))*(.35+.85*u+.35*t);puff(x+cos(a)*d,y+sin(a)*d*.75-r*(.45*t+.4*t*t),r*(.7+.7*rand(sd+j*3))*(.55+.75*u+.5*t),a+t*.6,.55*E(.04,.24,t)*(1-E(.35+.3*rand(j),1.5,t)))}
 spr('ex2',x,y-r*.3*t,s*(.45+.6*u),0,sd-t*.4,E(.07,.2,t)*(1-E(.3,.7,t)));spr('ex1',x,y,s*(.28+.78*u),0,sd+t*.9,1-E(.15,.36,t));if(t<.14)spr('ex0',x,y,s*(.75+2.2*t),0,sd,1-t/.14)
 if(t<.34)shock(x,y,t,r*2.2,'#ffe0a0')
 if(t<1.2)for(let i=0;i<9;i++){const a=-PI*(.05+.9*rand(sd+i)),v=r*(4+5*rand(sd+i*3+1)),X=x+cos(a)*v*(1-exp(-2*t))/2,Yy=y+sin(a)*v*(1-exp(-2*t))/2+300*t*t;push(X,Yy,t*11*(i%2?1:-1)+i);alpha(1-E(.8,1.2,t));box(-5,-2.5,10,5,i%2?'#6a4028':'#3a2a30');pop()}
}
// ---------- Signs and lettering ----------
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
const F1='Lilita',BULB=['#ff4a4a','#ffd23a','#4affa0','#4ab8ff','#ff7ae0']
function plaque(x,y,w,h,col=['#b8763c','#7a4726']){ // carved timber board with iron corners
 box(x,y+5,w,h,'#0a061f88',null,0,12);box(x,y,w,h,vert(y,h,...col),K,5,12);c.save();c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,9);c.clip();for(let v=y+h/3;v<y+h-4;v+=h/3)line(x,v,x+w,v,'#2a141244',2.4);for(let i=0;i<w/70;i++){const u=x+20+rand(i*7+w)*w,v=y+8+rand(i*3+h)*(h-16);line(u,v,u+34,v,'#ffffff1f',2)}c.restore();box(x+6,y+6,w-12,h-12,null,'#ffe3a077',2,8)
 for(const u of [x+13,x+w-13])for(const v of [y+13,y+h-13])dot(u,v,4.6,'#c6cede',K,1.8)}
const metres=()=>round(8+(hutH()-2)*13)
function hud(lv,o){
 if(o<=0)return;if(!clean){push(0,-140*(1-o));plaque(26,26,470,104);box(38,38,96,80,vert(38,80,'#fff2c4','#ffc23a'),K,3.4,10);label(lv.tag||'LEVEL',86,55,19,'#7a2a12',null,0,'center',F1);label(lv.num,86,88,lv.num.length>2?36:50,'#e0402a',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,150,63,lv.title.length>17?29:35,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',151,101,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-140*(1-o));plaque(1514,26,380,104,['#4a6a8a','#2a3f5e']);label('ZOMBIES DOWN',1534,57,23,'#cfe6ff',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1874,57,31,'#fff',K,6,'right',F1)
 {const m=max(0,round(LAV/10)),q=sat(LAV/340),hot=m<14&&cool<.5&&sin(T*8)>0;label('LAVA BELOW',1534,101,23,hot?'#ff6a4a':'#ffb46a',K,4,'left',F1);box(1690,92,92,18,'#0f1a30',K,2.6,6);box(1692,94,88*(1-q)+4,14,hor(1692,88,'#ffcf3a','#ff3a1a'),null,0,5);label(m+' M',1874,101,27,hot?'#ff8a6a':'#fff',K,5,'right',F1)}pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#6a2430','#38101e']);label(b.name,1004,48,27,'#ffd9b0',K,6,'center',F1);box(640,66,728,17,'#0a0c2a',K,3,8);if(h>.005)box(642,68,724*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function shutters(k){ // log gates: k=1 closed, 0 open
 if(k<=.001)return;const pic=layer('shut',1920,560,()=>{for(let i=0;i<11;i++){const y=i*51;box(-10,y,1940,51,vert(y,51,'#c08a4e','#93602f','#5a3820'),K,5);for(let j=0;j<16;j++)line(j*128+60*rand(i*7+j),y+12+26*rand(j+i*5),j*128+70+60*rand(i+j),y+13+26*rand(j+i*5),'#3a201655',3)}for(const x of [330,960,1590]){box(x-34,-6,68,580,hor(x-34,68,'#8b97b0','#5d6a86','#3d4660'),K,5);for(let i=0;i<11;i++){dot(x-18,26+i*51,6,'#d9e2f0',K,2.4);dot(x+18,26+i*51,6,'#d9e2f0',K,2.4)}}},1)
 const y=mix(-575,-15,k);c.drawImage(pic,0,y);c.drawImage(pic,0,1080-560-y);if(k>.02){for(const v of [y+552,1080-560-y-12]){box(-10,v,1940,20,'#3d4660',K,4);stripes(-10,v+4,1940,12)}}
}
function levelCard(lv){
 if(T<.55&&lv.i>0)shutters(1-E(.12,.55,T));if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#140c22d8');stripes(-6,352,1932,20);stripes(-6,710,1932,20);pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label('LEVEL '+lv.num,0,0,170,'#ffc93a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*230,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3,gear:n==='vn'?'cone':0});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,(lv.boss?212:186)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#3f7a5a','#1f4a3a']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5321e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5,z*.5);for(const e of [-1,1])for(const u of [-1,1]){const P=[e*p,u*(z-m),e*p,u*z,e*(p-m),u*z];pathL(P,K,15);pathL(P,'#ffcf3a',9);c.save();c.setLineDash([12,12]);c.lineCap='butt';pathL(P,'#2a2436',9);c.restore()}pop()}}
 }
 for(const [t0,text,good,wy] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t);const under=(lv.show||[]).some(r=>r[0]<t0+1.9&&r[0]+2.6>t0);push(960,wy??(under?320:250)+(lv.boss?18:0),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+120;poly([-w/2-34,-40,w/2+34,-46,w/2+14,42,-w/2-14,46],good?vert(-44,88,'#35a86a','#17603f'):vert(-44,88,'#ff5a40','#a5201e'),K,6);label(text,0,2,66,'#fff',K,12,'center',F1);pop()}
 if(lv.qr){const [t0,t1]=lv.qr;if(T>t0&&T<t1){const k=E(t0,t0+.4,T)*(1-E(t1-.35,t1,T));qrCard(26,150,k,13,-1)}}
 if(lv.cta){const [t0,a,b]=lv.cta,t=T-t0,D=lv.cta[3]??4.6;if(t>0&&t<D){const q=E(0,.35,t)*(1-E(D-.35,D,t));push(1894,1052+190*(1-q),-.012);const w=560;line(-w+60,-150,-w+60,40,K,20);line(-w+60,-150,-w+60,40,'#8a5530',13);line(-70,-150,-70,40,K,20);line(-70,-150,-70,40,'#8a5530',13);plaque(-w,-142,w,112);label(a,-w/2,-107,32,'#fff',K,7,'center',F1);label(b,-w/2,-64,40,'#ffd24a',K,8,'center',F1);push(-w+34,-146,.3*sin(T*9)*exp(-((t-.6)%1.6)*2));bell(0,14,34);pop();pop()}}
}
function talk(lv){
 for(const [t0,n,text,len] of lv.lines||[]){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??54)-(p.air||0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);c.font='37px '+F1;const w=c.measureText(text).width+52,bx=clean?clamp(X,w/2+232,1688-w/2):clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-68,w,66,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-34,37,'#2a1430',null,0,'center',F1);pop()}
}
// ---------- One picture ----------
function setup(i){
 const lv=LV[i];L=lv.L;stage=()=>1;lost={};twist={};S={i,lv,tracks:{},...simulate(lv)}
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n)),busy=(lv.guns||[]).filter(g=>!(g.from>0)&&g.to===undefined).map(g=>g.n)
 S.crew=crew.filter(n=>!busy.includes(n)&&!(lv.away||[]).includes(n));for(const n of S.crew)S.tracks[n]=track(n,lv);for(const n of lv.away||[])if(lv.crew?.[n])S.tracks[n]=track(n,lv)
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const g=(lv.guns||[]).find(q=>q.n===n&&T>=(q.from??-9)&&T<=(q.to??1e9));if(g){const p=gunAt(g);return{x:p[0]-g.d*46,y:p[1]}}return S.tracks[n]?where(n):null}
}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const s of S.shots)if(s.t<=T&&T-s.t<.4&&(s.g.k==='gb'||s.g.k==='us'||s.g.k==='fw'))a+=1.8*exp(-8*(T-s.t));return min(a,24)}
function drawGuns(lv){
 for(const g of lv.guns||[]){const a0=g.from??-9;if(T<a0-.01||T>(g.to??1e9))continue
  const [x,y,rot]=gunAt(g);let nx=null,last=99,lt=null;for(const s of S.shots){if(s.g!==g)continue;if(s.t0<=T){last=T-s.t0;lt=s}else{nx=s;break}}
  const cur=nx&&nx.t0-T<.9?nx:null,aim=s=>g.k==='fw'?-1:atan2(s.y-(y-44),abs(s.x-x));let a=-.12+.06*sin(T*1.1+x);if(lt)a=mix(aim(lt),a,E(.5,1.2,last));if(cur)a=mix(a,aim(cur),E(0,1,1-(cur.t0-T)/.9))
  const mood=lv.mood?.(g.n,T)??2,ge=g.n==='vn'?'cone':g.gear??0;push(x,y,rot);c.translate(-x,-y)
  if(g.ledge)ledge(x,y,g.d)
  if(g.k==='rifle'){a=clamp(a,-1.1,1.15);ball(g.n,x,y,R0,g.d,{mood,gear:ge,tilt:last<.15?-.08*g.d:0});push(x,y-R0,0,g.d*R0/19,R0/19);tool('rifle',a);pop();g.mz=[x+g.d*44*cos(a),y-R0+6+44*sin(a)]}
  else if(g.k==='rang'){ball(g.n,x,y,R0,g.d,{mood,tilt:last<.25?.3*g.d:-.1*g.d});g.mz=[x+g.d*24,y-40]}
  else if(g.k==='tesla'){tesla(x,y,g.s??1,power(x,y)>.2?1:0);g.mz=[x,y-135*(g.s??1)];if(g.n)ball(g.n,x-g.d*52,y,20,g.d,{mood})}
  else if(g.k==='drone'){const u=T*.7+(g.sd??0),X=x+(g.rx??260)*cos(u),Y=y+(g.ry??60)*sin(u*1.7);const im=I.drone;push(X,Y,.1*cos(u));c.drawImage(im,-46,-22,92,44);pop();g.mz=[X,Y+16]}
  else if(g.k==='fw'){ball(g.n,x-g.d*44,y,20,g.d,{mood});for(let i=0;i<3;i++){push(x+g.d*(-14+i*16),y,g.d*(.24+.12*i));box(-8,-52,16,52,BULB[i*2%5],K,3,2);box(-10,-54,20,8,'#cfd8ea',K,2.4,2);pop()}g.mz=[x+g.d*14,y-56]}
  else g.mz=gun(g.k,x,y,g.d,clamp(a,-1.2,.95),last,g.n,{mood,s:g.s??1,gear:ge})
  pop()
 }
}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;L=lv.L;T=t;F=round(t*60);c=ctxMain
 wind=lv.wind??.25;storm=typeof lv.storm==='function'?lv.storm(t):lv.storm??0;o_alarm=lv.alarm?.(t)??0;liftA=lv.lift?.(t)??0
 power=lv.power||(()=>1);burnt=lv.burnt?.(t)||{};lost=lv.lost?.(t)||{};beacons=lv.beacons||(()=>1)
 stage=k=>{const b=lv.build?.[k];return b===undefined?1:E(b,b+.9,t)>=.999?1:sat((t-b)/.9)}
 twist=lv.twist?.(t)||{}
 cam={x:keyed(lv.cam,t,1),y:keyed(lv.cam,t,2),z:keyed(lv.cam,t,3)}
 cam.x+=5*sin(t*.5)/cam.z;cam.y+=4*sin(t*.63+1)/cam.z
 if(HCAM)cam={x:HCAM[0],y:HCAM[1],z:HCAM[2]}
 const q=shaking(lv),p=typeof lv.pal==='function'?lv.pal(t):lv.pal
 LAV=lv.lava?.(t)??LAVT[L]??220;IY=lv.iy?.(t)??(L>=8?700:0);BRK=lv.brk?.(t)??(L>=9?1:0);DECK=lv.deck?.(t)??(L>=8?1:0);cool=lv.cool?.(t)??0;erupt=lv.erupt?.(t)??.35;UP=lv.up?.(t)??0;LAV+=5*sin(t*.7)+UP;cam.y+=UP*.8
 sky(p,lv.skyO?.(t)||{});if(!SILO)lv.far?.(t)
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.0015*sin(t*.8)+(lv.roll?.(t)??0),cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){ground(p);silh(lv,t,p);lavaFront();pop();return}
 lv.behind?.(t);ground(p);lv.back?.(t);drawBridges(lv,t,0)
 parasolNow(lv,t);structure({hut:lv.hut?.(t)});structureFront({hut:lv.hut?.(t)});innerLadders();outside(lv,t);deliveries(lv);lv.mid?.(t)
 drawGuns(lv)
 for(const n of S.crew){const p=where(n);if(lv.hide?.(n,t)||(lv.guns||[]).some(g=>g.n===n&&t>=(g.from??-9)&&t<=(g.to??1e9)))continue;drawBall(n,p,lv.look?.(n,t)||{})}
 lv.walls?.(t);drawHorde(false);drawHorde(true);drawShots();lv.under?.(t);lavaFront();lv.front?.(t)
 pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 weather(lv.air?.(t)||{});lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((q<.07||q>.13?1-q*2:.2)*.75);box(0,0,1920,1080,'#e8f4ff');pop()}})
 lv.over?.(t);if(bare)return
 hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv)
 if(lv.wrap!==0&&t>lv.dur-.34)shutters(E(lv.dur-.34,lv.dur-.02,t))
}
function drawBridges(lv,t){for(const b of BR)if(L>=b.from&&L<=b.to){const o=lv.bridge?.(b.id,t)??{};if(o===0||o.gone)continue;bridge(b,o)}}
function outside(lv,t){ // fittings that stay once they are built
 const has=(l,k)=>L>l||L===l&&(lv.parts?.[k]===undefined||t>=lv.parts[k]),grow=(l,k)=>L>l?1:L===l&&lv.parts?.[k]!==undefined?E(lv.parts[k],lv.parts[k]+.8,t):L===l?1:0
 if(L>=3&&(L>3||S1(find('forge'))>=1)){pushTower('A');chimney(168,-RH-4,110);pop()}
 if(L>=6)for(const [x,l,k,y,d] of [[-430,6,'fanW',L>=9?-3*RH:L>=7?-2*RH:-RH,-1],[504,6,'fanE',-4,1]]){const g=grow(l,k);if(g>0)bigFan(d<0?x-60:x+120,y,g,lv.fan?.(t)??.5,d)}
 const nf=typeof lv.noflags==='function'?lv.noflags(t):lv.noflags
 if(L>=5&&!nf&&topOf('B')>0){const F0=crewFlags(),tb=topOf('B');flagLine(10,hutY()-112,TW.B.x-104,-tb*RH-88,44,L>=9?F0.slice(0,13):F0,28)}
 if(L>=9&&!nf){const F0=crewFlags(),tc=topOf('C');if(tc>0)flagLine(TW.C.x-96,-tc*RH-88,-10,hutY()-112,44,F0.slice(13),28)}
}
function bigFan(x,y,g,sp,d){push(x,y,0,g);line(0,0,0,-92,K,18);line(0,0,0,-92,'#8b97b0',11);poly([-30,4,30,4,12,-20,-12,-20],'#5d6a86',K,3.4);push(0,-100);dot(0,0,58,null,K,12);dot(0,0,58,null,'#e8842a',7);push(0,0,T*(2+16*sp));for(let i=0;i<5;i++){push(0,0,i*TAU/5);poly([4,-7,44,-20,53,3,8,9],grad(0,-20,52,28,'#ffffff','#a9bcd4'),K,2.6);pop()}pop();dot(0,0,12,'#e8842a',K,3);for(let i=0;i<4;i++)line(0,0,56*cos(i*PI/2+.8),56*sin(i*PI/2+.8),'#5d6a8688',3);pop();pop();if(sp>.6)for(let i=0;i<6;i++){const e=(T*1.6+i/6)%1;curve([x+d*(50+300*e),y-100+(i-3)*22,x+d*(110+300*e),y-108+(i-3)*24,x+d*(170+320*e),y-100+(i-3)*26],'#ffffff',3.4*(1-e))}}
let DK=null
function darkness(d,L0){
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(4,6,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
const LAVT={1:330,2:316,3:300,4:284,5:246,6:204,7:160,8:226,9:214,10:204,11:192,12:176,13:150,14:160,15:170}
let ctxMain=null
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1)
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;L=lv.L;k+=lv.nohud||lv.hook?0:simulate(lv).kills.length})}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
// A dying zombie changes its tint on every frame, so each frame made a new picture and all of them were kept: thousands in one film.
// Now only the 40 last used stay; the others are given back at once.
const TINTED=new Map()
function tinted(n,col,a){const k=n+col+a;let v=TINTED.get(k);if(v)TINTED.delete(k);else v=tex(I[n].width,I[n].height,x=>{x.drawImage(I[n],0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,I[n].width,I[n].height)});TINTED.set(k,v);return v}
const tidyTints=()=>{for(const [k,v] of TINTED){if(TINTED.size<=40)break;v.width=v.height=0;TINTED.delete(k)}}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();tidyTints();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i];if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'volcano',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,s.g.k,s.x,s.boss?1:0]),kills:S.Z.filter(z=>z.tk<lv.dur).map(z=>[z.tk,z.how,z.x0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],pours:lv.pours||[],drops:lv.drops||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}
