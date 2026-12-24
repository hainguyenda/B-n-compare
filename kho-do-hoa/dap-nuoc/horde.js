// ===================== The horde of the valley =====================
// they walk out of the old tunnel, swim across the lake, climb the walls, fly, or drop in by parachute
const WLT=[120,112,96,78,58,42,22,-10,-52,-96,-150,-205,-262,-112,-112,-112],WRT=[200,200,200,200,200,200,200,196,196,196,104,92,56,-110,-110,-110]
const WLat=(lv,t)=>lv.wl?.(t)??mix(WLT[lv.L-1],WLT[lv.L],sat(t/lv.dur)),WRat=(lv,t)=>lv.wr?.(t)??mix(WRT[lv.L-1],WRT[lv.L],sat(t/lv.dur)),INat=(lv,t)=>lv.inw?.(t)??(lv.L<10?999:lv.L===10?mix(150,122,sat(t/lv.dur)):lv.L===11?mix(122,84,sat(t/lv.dur)):lv.L===12?mix(84,44,sat(t/lv.dur)):WRat(lv,t))
const RX=l=>l<4?(l<3?146:138):l<7?344:496,LX=l=>l<2?-160:-292
function foes(side,l,lv){const o=[];if(side==='R'){const x=RX(l),b=l>=13?-120:120,top=l<3?-96:l<6?(l===3?-236:-104):l<7?-232:-160;if(l<13)for(let i=0;i<8;i++)o.push([x+16+i*28,1e4,4]);for(let y=min(b,l<4?-20:b)-30;y>top;y-=34)o.push([x,y,3])}
 else if(side==='L'){const x=LX(l),b=WLat(lv,0);if(l<2){for(let i=0;i<4;i++)o.push([-112+i*6,-10-i*26,3])}else for(let y=b-40;y>TOPW[l]-6;y-=26)o.push([x+(y<-0?8:0),y,3]);if(!o.length)o.push([x,b-30,3])}
 else for(const r of PL)if(l>=r[4]&&!(l>13&&LOW[r[0]])&&!PL.some(q=>q!==r&&l>=q[4]&&q[3]===r[3]-RH&&q[1]<=r[1]+20&&q[2]>=r[2]-20))for(let x=r[1]+24;x<r[2]-10;x+=52)o.push([x,r[3]-RH-(l<3?40:PIER[r[0]]?-10:34),side==='U'?5:6]);return o}
const FROM={R:CLIFF-30,L:-1500},STYLE={harp:'knock',flak:'shot',mort:'boom',zap:'zap'},FLY={harp:.2,flak:.12,mort:.95,zap:.06}
function simulate(lv){
 const Z=[],shots=[]
 ;(lv.horde||[]).forEach((h,hi)=>{const mine=[],sf=h.at||foes(h.side,lv.L,lv);let i=0
  for(let t=h.from;t<h.to;t+=1.2*h.gap*(.35+1.3*rand(i*7+hi*31+lv.i*13)),i++){if(rand(i*3+hi+lv.i)<.3)t-=h.gap*.6
   const k=h.mix[floor(rand(i*11+lv.i*7+hi*3)*h.mix.length)],p=sf[floor(rand(i*17+hi*5+lv.i)*sf.length)],v=(h.v??120)*(.82+.4*rand(i*13+hi))*(k===6?1.9:k===3?.72:k===11?1.5:1)
   mine.push({skin:Array.isArray(h.skin)?h.skin[i%h.skin.length]:h.skin,k,t0:t,side:h.side,p,v,sx:h.src??(h.side==='U'?(rand(i*5)<.5?-1200:1200):h.side==='P'?p[0]+260*(rand(i*5)-.5):FROM[h.side]),sy:h.sy??-900-200*rand(i*9),i:i*2+hi+lv.i*40,h:ZH[k]*(.92+.17*rand(i*13+hi)),lane:rand(i*19+hi),stay:h.stay,tk:1e9,how:'shot',pass:h.pass,free:h.free})}
  const G=(lv.guns||[]).filter(g=>(!h.by||h.by.includes(g.k))&&(!g.only||g.only===hi));let k=0
  if(G.length&&h.rate)for(let t=h.kill??3;t<(h.killTo??lv.dur-.6);k++){const rt=keyed(h.rate,t,1);if(rt<.02){t+=.25;continue}t+=(.55+.9*rand(k*23+lv.i*5+hi))/rt
   const g0=G.filter(g=>(g.from??-9)<t-1&&(g.to??1e9)>t);if(!g0.length)continue;const al=mine.filter(z=>z.tk>t&&z.t0<t-.9).map(z=>{const q=zpos(z,t,lv);return[hypot(q[0]-30,q[1]+60),z,[q[0],q[1]-z.h*(q[2]===1?.2:.55)]]}).filter(q=>q[0]<(h.reach??860)).sort((a,b)=>a[0]-b[0]);if(!al.length)continue
   const [,z,a]=al[rand(k*29+hi)<.4?0:floor(rand(k*31+hi)*min(9,al.length))],sc=g0.filter(g=>g.k!=='mort'||hypot(a[0]-g.x,a[1]-g.y)>260&&zpos(z,t,lv)[2]!==5).map((g,j)=>[abs(da(atan2(a[1]-g.y,a[0]-g.x),g.a??0))+.5*rand(k*7+j)+(g.k==='mort'?-.6*rand(k*3):0),g]).sort((x,y)=>x[0]-y[0]);if(!sc.length||sc[0][0]>2.1)continue;const g=sc[k%2&&sc[1]&&sc[1][0]<1.6?1:0][1]
   z.tk=t;z.how=STYLE[g.k];shots.push({g,t,x:a[0],y:a[1]})
   const near=(r,dt,m)=>{let q=0;for(const [,y,b] of al)if(y!==z&&y.tk>t&&hypot(b[0]-a[0],b[1]-a[1])<r&&q++<m){y.tk=t+dt*(1+rand(y.i));y.how=z.how}};if(z.how==='boom')near(150,.03,8);if(z.how==='zap')near(210,.06,5)}
  Z.push(...mine)})
 // events that clear many at once: [t, x, y, radius, how, speed]; 'wash' runs along the ground only
 for(const [t,x,y,r,how,sp] of lv.sweeps||[]){for(const z of Z){if(z.t0>t+r/(sp||1e6))continue;const d0=hypot(zpos(z,max(t,z.t0),lv)[0]-x,0),t1=how==='wash'?t+d0/((sp||430)+z.v):t,q=zpos(z,max(t1,z.t0),lv),d=how==='wash'?abs(q[0]-x):hypot(q[0]-x,q[1]-50-y);if(how==='wash'&&(q[1]<60||q[2]>4||q[0]<x-30))continue;if(d<r&&z.tk>t1&&z.t0<t1){z.tk=how==='wash'?t1:t+d/(sp||1e6);z.how=how}}}
 for(const [a,b,ev,ks] of lv.bossShots||[]){const G=(lv.guns||[]).filter(g=>!ks||ks.includes(g.k));if(G.length)for(let t=a,j=0;t<b;t+=ev*(.7+.6*rand(j*3+lv.i)),j++){const g=G[j%G.length];if((g.from??-9)>t-1||(g.to??1e9)<t)continue;const p=lv.aim(t);shots.push({g,t,x:p[0]+(p[2]??90)*(rand(j*7)-.5),y:p[1]+(p[2]??90)*(rand(j*5)-.5),boss:1})}}
 for(const s of shots)s.t0=s.t-FLY[s.g.k];shots.sort((a,b)=>a.t-b.t);Z.sort((a,b)=>a.lane-b.lane)
 return{Z,shots,kills:Z.filter(z=>z.tk<lv.dur).map(z=>z.tk).sort((a,b)=>a-b)}}
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
// -> x, y (feet), state 0 walking 1 swimming 2 climbing 3 holding on 4 hitting the wall 5 flying 6 parachute, distance walked, side it faces (1 left)
function zpos(z,t,lv=S.lv){const w=t-z.t0;if(z.pass)return z.pass(w,z,t)
 if(z.side==='U'){const d=hypot(z.sx-z.p[0],z.sy-z.p[1])/ (z.v*1.5),e=sat(w/d),u=e*e*(3-2*e),q=1-u,X=mix(z.sx,z.p[0],u)+90*sin(w*1.7+z.i)*(.35+q),Y=mix(z.sy,z.p[1]-60,u)+50*sin(w*2.3+z.i*2)*(.4+q);return[X,Y,5,w*90,z.sx>z.p[0]?1:-1]}
 if(z.side==='P'){const Y=min(z.p[1]+20,-900+150*w);return[z.p[0]+70*sin(w*.9+z.i)*(1-sat((Y+900)/1100)),Y,Y<z.p[1]+19?6:3,w*50,1]}
 const R=z.side==='R',s=R?-1:1,d=w*z.v,foot=z.p[0]+(z.p[2]===4?0:0),run=abs(z.sx-foot),x1=z.sx+s*min(d,run),x=z.stay&&t<z.stay[1]+1.3&&x1<z.stay[0]+90*z.lane?mix(z.stay[0]+90*z.lane,x1,E(z.stay[1],z.stay[1]+1.3,t)):x1,wr=R?WRat(lv,t):WLat(lv,t),g=groundAt(x)+4*z.lane,wet=wr<g-34,base=wet?wr+z.h*.42:g
 if(d<run||z.stay&&t<z.stay[1]+1.3)return[x,base,wet?1:0,d,R?1:-1]
 if(z.p[2]===4||z.p[1]>base)return[x,base,wet?1:4,run,R?1:-1]
 const c0=(d-run)*.56,y=max(z.p[1],base-c0);return[x,y,y>z.p[1]?2:3,run+c0,R?1:-1]}
function drawHorde(up){ // up: climbing, holding on or in the air (in front of the walls); else on the ground and in the water
 for(const z of S.Z){const a=T-z.tk;if(T<z.t0||a>3)continue;const t=min(T,z.tk),[x,y,st,dist,dir]=zpos(z,t),hi=st===2||st===3||st>4;if(hi!==up)continue
  const sx=960+(x-cam.x)*cam.z;if(sx<-260||sx>2180)continue
  const o={coat:z.skin,lean:st===4?.07+.07*sin(T*8+z.i):0,shake:st===4?.7:0,climb:st===2||st===3},fly=z.k===6||z.k===8,D=e=>zed(st===6?10:z.k,z.i,st===6?z.h*1.7:z.h,st===2||st===3?T*70+z.i*9:st===1?T*60+z.i*7:dist,{...o,...e}),inTun=z.side==='R'&&x>CLIFF-120&&!z.pass?E(0,.5,T-z.t0):1
  if(a<0){push(x,y,st===1?-.12*dir+.09*sin(T*3+z.i):0,dir,1);if(inTun<1)alpha(inTun);if(st===0||st===4)dot(4,3,z.h*.33,'#0f0a2e55',null,0,z.h*.06);if(st===1)c.translate(0,6*sin(T*2.6+z.i));D({});pop();if(st===1&&F%3===z.i%3)0;continue}
  const X0=x,wl=x<0?WL:WR,flr=x<LX(L)+20?WL:min(WR,groundAt(x))
  if(z.how==='wash'){if(a<2.4){const X=x+480*a*(1-.13*a),Y=ROADY-46-26*sin(a*7+z.i)-30*sin(min(1,a*2)*PI/2);push(X,Y,a*(z.i%2?4.4:-3.7));alpha((1-E(1.7,2.4,a))*(1-E(CLIFF-130,CLIFF-40,X)));c.translate(0,z.h*.45);D({still:1});pop()}continue}
  if(st===0||st===4||st===3&&z.side==='P'){push(x,y,0,dir,1);if(a<1.5)fall(z.how,a,z.h,e=>D(e),abs(z.i)%50);pop()}
  else if(st===1){const bm=z.how==='boom',X=x+(bm?(z.i%2?1:-1)*150*a:-dir*-30*a),Y=bm?y-300*a+470*a*a:y+20*a+130*a*a;if(a<1.5&&Y<wl+190){push(X,Y,bm?a*5:a*.9*(z.i%2?1:-1),dir,1);alpha(1-E(.9,1.4,a));D({still:1,coat:bm?'charred':z.skin,tint:z.how==='zap'&&a<.4&&F%6<3?['#e0fbff',.85]:undefined});pop()}splash(z.tk+.02,x,wl,.8);if(z.how==='zap'&&a<.5)lightning(x-40,y-70,x+40,y-10,'#c9a0ff',.8,z.i,2)}
  else{const out=z.how==='knock'?250:z.how==='boom'?190:80,vy=z.how==='boom'?-260:-110,X=x+dir*out*a*(1-.16*a),Yy=y+vy*a+560*a*a,land=Yy>=flr,tl=(-vy+sqrt(vy*vy+2240*max(0,flr-y)))/1120,q=a-tl,sea=wl<=flr+1
   if(!land||!sea&&q<.6){push(X,land?flr-12:Yy,land?1.5:min(a,tl)*(z.i%2?5.4:-4.6));alpha(land?1-E(.1,.55,q):1);c.translate(0,z.h*.4*(land?0:1));D({still:1,coat:z.how==='boom'?'charred':z.skin,tint:z.how==='zap'&&a<.4&&F%6<3?['#e0d0ff',.85]:undefined});pop()}
   if(land&&sea)splash(z.tk+tl,X,wl,.8);else if(land&&q<.7)for(let i=0;i<5;i++)puff(X+(i-2)*30*(1+q),flr-8-20*q,30+60*q,i,.5*(1-q/.7))}
  if(a<.35&&z.how==='shot')for(let i=0;i<6;i++){const b=i*1.05+z.i,q=1-exp(-8*a);dot(x+cos(b)*30*q,y-z.h*.55+sin(b)*26*q+80*a*a,3.4*(1-a/.35),i%2?'#8fd04a':'#5a8a2a')}}}
function gunNow(g){let nx=null,last=99,lt=null;for(const s of S.shots){if(s.g!==g)continue;if(s.t0<=T){last=T-s.t0;lt=s}else{nx=s;break}}const cur=nx&&nx.t0-T<.9?nx:null,aim=s=>g.k==='mort'?atan2(-760+(s.y-g.y)*.5,s.x-g.x):atan2(s.y-g.y,s.x-g.x);let a=(g.a??0)+.08*sin(T*1.1+g.x);const lean=(p,q,u)=>p+da(q,p)*u;if(lt)a=lean(aim(lt),a,E(.5,1.2,last));if(cur)a=lean(a,aim(cur),E(0,1,1-(cur.t0-T)/.9));return[a,last]}
function drawGuns(lv){for(const g of lv.guns||[]){if(T<(g.from??-9)||T>(g.to??1e9))continue;const [a,q]=gunNow(g),k=E(g.from??-9,(g.from??-9)+.4,T);push(g.x,g.y,0,k);c.translate(-g.x,-g.y);const m=turret(g.k,g.x,g.y,g.d,a,q,g.co);pop();g.mz=m}}
function drawShots(){for(const s of S.shots){const q=T-s.t;if(q<-1.1||q>1.7)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||[s.g.x,s.g.y],u=1+q/f,an=atan2(s.y-my,s.x-mx)
  if(u>0&&u<1){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)
   if(k==='harp'){line(mix(mx,s.x,max(0,u-.4)),mix(my,s.y,max(0,u-.4)),X,Y,'#ffffff88',5);push(X,Y,an);c.drawImage(I.x_bolt,-84,-9,104,16);pop()}
   else if(k==='flak'){for(let i=0;i<3;i++){const e=u-i*.24;if(e>0)tracer(mix(mx,s.x,e),mix(my,s.y,e)+(i-1)*4,56,8,an,'#ffb84a')}}
   else if(k==='mort'){const hh=260+.32*abs(s.x-mx),P=e=>[mix(mx,s.x,e),mix(my,s.y,e)-hh*4*e*(1-e)];for(let i=6;i>0;i--){const e=u-i*.035;if(e>0){const [a,b]=P(e);puff(a,b,16+3*i,i,.3)}}const [a,b]=P(u);push(a,b,u*13);c.translate(0,17);barrel(0,0,1.15,s.boss?'#4a90b8':'#c9582e');pop()}}
  if(q>-f&&q<-f+.16&&k!=='zap')flash(mx,my,k==='mort'?-PI/2:an,k==='harp'?.3:.55)
  if(k==='zap'&&q>-.05&&q<.28){for(let i=0;i<2;i++)lightning(mx,my,s.x,s.y,'#c99aff',1.4,floor(s.t*9)+i,4);lite(s.x,s.y,90,'#b88aff',.8)}
  if(k==='mort'&&q>=0)blast(s.x,s.y,q,s.boss?64:74,floor(s.t*13));else if(q>=0&&q<.4&&s.boss)sparkle(s.x,s.y,q,8,'#fff2c0',1.2)}}
