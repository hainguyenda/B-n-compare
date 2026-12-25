// ===================== The player: turns the story into pictures =====================
let S=null,START=[0],DUR=0,KB=[],bare=0,clean=0 // clean: vertical Shorts crop the sides, so only the boss bar stays
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
// ---------- Where people walk ----------
const FY=[RH,0,-RH,-2*RH],lvl=y=>{let b=0;for(let i=1;i<4;i++)if(abs(FY[i]-7-y)<abs(FY[b]-7-y))b=i;return b}
const spotOf=q=>STN[q[1]]?stBall(q[1]):typeof q[1]==='string'?[RM(q[1])[1]+q[2],RM(q[1])[3]-7]:[q[1],q[2]-7]
const LADX=[-10,-46,-46] // between floors 0-1, 1-2, 2-3
const VR=235,VC=170
function route(a,b){const seg=[],add=(p,q,k)=>{const d=k==='climb'?abs(p[1]-q[1])/VC:k==='hop'?hypot(q[0]-p[0],q[1]-p[1])/360:abs(p[0]-q[0])/VR;if(d>.01)seg.push([p,q,d,k])}
 const fa=lvl(a[1]),fb=lvl(b[1]);if(abs(a[1]-FY[fa]+7)>9||abs(b[1]-FY[fb]+7)>9){add(a,b,'hop');return seg}
 let p=a,f=fa;while(f!==fb){const n=f+(fb>f?1:-1),x=LADX[min(f,n)],q=[x,FY[f]-7],r=[x,FY[n]-7];add(p,q,'run');add(q,r,'climb');p=r;f=n}add(p,b,'run');return seg}
const CARRY=['crate','plank','log','pot','star','tray','tube','bucket']
function track(n,lv){ // -> [[t0,t1,from,to,kind,act,mood,station,facing]]
 const o=[],sc=lv.crew?.[n],sd=ALL.indexOf(n);let t=-3,pos
 const go=(to,act,mood)=>{for(const [a,b,d,k] of route(pos,to)){o.push([t,t+d,a,b,k,act,mood]);t+=d}pos=to}
 const work=q=>STN[q[1]]?q[1]:0
 if(sc){pos=spotOf(sc[0]);t=sc[0][0];for(let i=0;i<sc.length;i++){const q=sc[i];if(i){const p=sc[i-1];if(q[0]>t){o.push([t,q[0],pos,pos,'act',p[3],p[4],work(p),p[7]]);t=q[0]}if(q[6]){pos=spotOf(q);o.push([t,t+.001,pos,pos,'act',0,0])}else go(spotOf(q),q[5]??(CARRY.includes(q[3])?q[3]:0),q[4])}}const l=sc.at(-1);o.push([t,1e4,pos,pos,'act',l[3],l[4],work(l),l[7]]);return o}
 // everyday work: two jobs near each other
 const ok=k=>alive0(STN[k]?STN[k][0]:k,lv),J=JOBS.filter(j=>ok(j[0])&&!(lv.busy||[]).includes(j[0])),own=(HOME[n]||[]).map(k=>J.find(j=>j[0]===k)).find(Boolean)
 let A=(own&&!TAKEN.has(own)&&own)||(()=>{const f=J.filter(j=>!TAKEN.has(j));return f[(sd*5+lv.L)%max(1,f.length)]})()||J[(sd*5+lv.L)%J.length]||['cab',60,0];TAKEN.add(A);const fa=j=>RM(STN[j[0]]?STN[j[0]][0]:j[0])[3],K2=J.filter(j=>j!==A&&!STN[j[0]]&&fa(j)===fa(A)),B=K2[(sd*3+lv.L*2)%max(1,K2.length)]||A;pos=spotOf([0,...A])
 const sh=j=>STN[j[0]]?j:[j[0],j[1]+(sd%3-1)*13,j[2]];A=sh(A);const Bq=sh(B);pos=spotOf([0,...A]);t=-3-2*rand(sd)
 for(let i=0;t<lv.dur+3;i++){const w=3.6+4*rand(sd*9+i*5+lv.L),j=i%2?Bq:A;o.push([t,t+w,pos,pos,'act',j[2],0,STN[j[0]]?j[0]:0]);t+=w;const to=i%2?A:Bq;go(spotOf([0,...to]),CARRY.includes(to[2])?to[2]:i%2?0:'crate',0)}
 return o}
const TAKEN=new Set()
const alive0=(k,lv)=>{const r=RM(k);return r&&r[4]<=lv.L&&lv.L<=r[5]&&lv.build?.[k]===undefined&&!(lv.gone||[]).includes(k)&&k!=='lock'}
function seg0(q,t){let i=0;while(i<q.length-1&&q[i+1][0]<=t)i++;return i}
function face(q,i,sd){const s=q[i];if(s[4]==='run'||s[4]==='hop')return s[3][0]<s[2][0]?-1:1;if(s[7])return STN[s[7]][3];if(s[8])return s[8];for(let j=i-1;j>=0;j--)if(q[j][4]==='run'&&abs(q[j][3][0]-q[j][2][0])>4)return q[j][3][0]<q[j][2][0]?-1:1;return sd%2?1:-1}
function where(n,t=T){const q=S.tracks[n];if(!q)return null;const sd=ALL.indexOf(n),i=seg0(q,t),s=q[i],u=sat((t-s[0])/max(.001,s[1]-s[0])),k=s[4],e=k==='act'?0:u,x=mix(s[2][0],s[3][0],e),y=mix(s[2][1],s[3][1],e)
 const m={x,y,k,act:s[5],mood:s[6],st:k==='act'?s[7]:0,d:face(q,i,sd),t0:s[0],air:k==='hop'?sin(u*PI)*(40+hypot(s[3][0]-s[2][0],s[3][1]-s[2][1])*.12):0};let v=m;for(let j=i-1;j>=0&&j>=i-7;j--){const p=q[j];v.prev={k:p[4],act:p[5],mood:p[6],st:p[4]==='act'?p[7]:0,d:face(q,j,sd),t0:p[0]};v=v.prev}return m}
// ---------- The horde ----------
// points on the outside of the hull: [x,y,angle towards the hull]
function surface(side,l,lv){const R=PL.filter(r=>l>=r[4]&&l<=r[5]&&!(lv.gone||[]).includes(r[0])&&(r[4]<l||lv.build?.[r[0]]===undefined||lv.build[r[0]]<0)),o=[],has=(x,f)=>R.some(r=>r[3]===f&&x>r[1]-14&&x<r[2]+14),e=30
 for(const r of R){const [k,x0,x1,f]=r;if(k==='dome'){if(side==='R')for(let i=0;i<7;i++){const a=-1.15+i*.36;o.push([204+118*cos(a),-62+86*sin(a),a+PI])}continue}
  if(side==='U')for(let x=x0+14;x<x1;x+=34)if(!has(x,f-RH))o.push([x,f-RH-e,PI/2]);if(side==='D')for(let x=x0+14;x<x1;x+=34)if(!has(x,f+RH))o.push([x,f+e,-PI/2])
  if(side==='L'&&!has(x0-30,f))for(const y of [-24,-66,-108])o.push([x0-e,f+y,0]);if(side==='R'&&!has(x1+30,f)&&!(l>=2&&f===0))for(const y of [-24,-66,-108])o.push([x1+e,f+y,PI])}
 return o.length?o:[[-140,-60,0]]}
const FROM={R:[1500,0],L:[-1500,0],U:[260,-1000],D:[260,900]}
const STYLE={harp:'knock',flak:'shot',torp:'boom',bub:'bubble',zap:'zap'},FLY={harp:.22,flak:.13,torp:.55,bub:.4,zap:.06}
function simulate(lv){
 const Z=[],shots=[],pose=t=>subPose(lv,t)
 ;(lv.horde||[]).forEach((h,hi)=>{const mine=[],sf=h.at||surface(h.side,lv.L,h.no?{...lv,gone:h.no}:lv),F0=h.src||FROM[h.side]||FROM.R;let i=0
  for(let t=h.from;t<h.to;t+=h.gap*(.35+1.3*rand(i*7+hi*31+lv.i*13)),i++){if(rand(i*3+hi+lv.i)<.3)t-=h.gap*.6
   const k=h.mix[floor(rand(i*11+lv.i*7+hi*3)*h.mix.length)],p=sf[floor(rand(i*17+hi*5+lv.i)*sf.length)],sx=F0[0]+(rand(i*5+hi)-.5)*(h.side==='U'||h.side==='D'?1500:240),sy=F0[1]+(rand(i*9+hi)-.5)*(h.side==='U'||h.side==='D'?160:h.wide??1000),v=(h.v??250)*(.8+.45*rand(i*13+hi))*(k===6?1.5:k===3?.7:1),d=hypot(sx-p[0],sy-p[1])
   mine.push({skin:Array.isArray(h.skin)?h.skin[i%h.skin.length]:h.skin||'drown',k,t0:t,s:[sx,sy],p,end:h.pass?1e9:d/v,v,i:i*2+hi+lv.i*40,h:ZW[k]*(.93+.16*rand(i*13+hi)),lane:rand(i*19+hi),tk:1e9,how:'shot',pass:h.pass,hold:h.hold??1e9})}
  const G=(lv.guns||[]).filter(g=>(!h.by||h.by.includes(g.k))&&(!g.only||g.only===hi));let k=0
  if(G.length&&h.rate)for(let t=h.kill??3;t<(h.killTo??lv.dur-.6);k++){const rt=keyed(h.rate,t,1);if(rt<.02){t+=.25;continue}t+=(.55+.9*rand(k*23+lv.i*5+hi))/rt
   const g0=G.filter(g=>(g.from??-9)<t-.6&&(g.to??1e9)>t);if(!g0.length)continue;const P=pose(t),al=mine.filter(z=>z.tk>t&&z.t0<t-.8).map(z=>{const q=zpos(z,t,P);return[hypot(q[0]-P[0],q[1]-P[1]),z,q]}).filter(q=>q[0]<(h.reach??900)).sort((a,b)=>a[0]-b[0]);if(!al.length)continue
   const [,z,a]=al[rand(k*29+hi)<.4?0:floor(rand(k*31+hi)*min(9,al.length))],L0=toS(a[0],a[1],P),sc=g0.map((g,j)=>[abs(da(atan2(L0[1]-g.y,L0[0]-g.x),g.a??0))+.5*rand(k*7+j),g]).sort((x,y)=>x[0]-y[0]);if(sc[0][0]>1.9)continue;const g=sc[k%2&&sc[1]&&sc[1][0]<1.5?1:0][1]
   z.tk=t;z.how=STYLE[g.k];shots.push({g,t,x:a[0],y:a[1]})
   const near=(r,dt,m)=>{let q=0;for(const [,y,b] of al)if(y!==z&&y.tk>t&&hypot(b[0]-a[0],b[1]-a[1])<r&&q++<m){y.tk=t+dt*(1+rand(y.i));y.how=z.how}};if(z.how==='boom')near(150,.04,8);if(z.how==='bubble')near(120,.08,5);if(z.how==='zap')near(210,.06,5)}
  Z.push(...mine)})
 // events that clear many at once: [t, x, y, radius, how, speed]
 for(const [t,x,y,r,how,sp] of lv.sweeps||[]){const P=pose(t);for(const z of Z){if(z.t0>t)continue;const q=zpos(z,t,P),d=hypot(q[0]-x-P[0],q[1]-y-P[1]);if(d<r&&z.tk>t){z.tk=t+d/(sp||1e6);z.how=how}}}
 for(const [a,b,ev,ks] of lv.bossShots||[]){const G=(lv.guns||[]).filter(g=>!ks||ks.includes(g.k));if(G.length)for(let t=a,j=0;t<b;t+=ev*(.7+.6*rand(j*3+lv.i)),j++){const g=G[j%G.length];if((g.from??-9)>t-.5||(g.to??1e9)<t)continue;const p=lv.aim(t);shots.push({g,t,x:p[0]+(p[2]??90)*(rand(j*7)-.5),y:p[1]+(p[2]??90)*(rand(j*5)-.5),boss:1})}}
 for(const s of shots)s.t0=s.t-FLY[s.g.k];shots.sort((a,b)=>a.t-b.t);Z.sort((a,b)=>a.lane-b.lane)
 return{Z,shots,kills:Z.filter(z=>z.tk<lv.dur).map(z=>z.tk).sort((a,b)=>a-b)}}
const da=(a,b)=>{const d=(a-b+PI)%TAU;return(d<0?d+TAU:d)-PI}
// -> x, y (world), state 0 swimming 1 holding on, angle
function zpos(z,t,P){const w=t-z.t0;if(z.pass){const u=w*z.v/300,q=z.pass(u,z,t);return[q[0],q[1],0,q[2]??0]}
 const e=sat(w/z.end),g=toW(z.p[0],z.p[1],P);if(w>=z.end)return[g[0],g[1],1,z.p[2]+P[2]];const u=e*e*(1.6-.6*e),sw=46*sin(w*1.9+z.i)*(1-e),dx=g[0]-z.s[0],dy=g[1]-z.s[1],l=hypot(dx,dy)||1;return[mix(z.s[0],g[0],u)-dy/l*sw,mix(z.s[1],g[1],u)+dx/l*sw,0,atan2(dy,dx)]}
function drawHorde(on){ // on: those holding on to the hull (drawn over it), else the swimmers
 for(const z of S.Z){const a=T-z.tk;if(T<z.t0||a>3.2)continue;const t=min(T,z.tk),P=a>0?subPose(S.lv,t):SP,q=zpos(z,t,P),hold=q[2]===1;if(hold!==on)continue
  const sx=960+(q[0]-cam.x)*cam.z,sy=540+(q[1]-cam.y)*cam.z;if(sx<-260||sx>2180||sy<-300||sy>1400)continue
  const body=o=>{const L0=abs(da(q[3],PI))<PI/2;if(hold){push(0,0,da(q[3],PI));clinger(z.k,z.i,z.h,{coat:z.skin,...o});pop()}else{push(0,0,L0?da(q[3],PI)*.7:da(q[3],0)*.7,L0?1:-1,1);swimmer(z.k,z.i,z.h,{coat:z.skin,...o});pop()}}
  if(a<0){push(q[0],q[1]);body({});pop();if(!hold&&z.i%3===0)bubbles(q[0],q[1]-30,3,{h:90,w:16,r:5});continue}
  const out=atan2(q[1]-P[1],q[0]-P[0]),dr=-150*THR
  if(z.how==='bubble'){const k=E(0,.22,a),X=q[0]+cos(out)*(50+330*rand(z.i*3))*(1-exp(-2.4*a))+dr*.35*a+14*sin(a*4+z.i),Y=q[1]+sin(out)*(40+240*rand(z.i*7))*(1-exp(-2.4*a))-(30+70*rand(z.i))*a*a-24*a,r=z.h*(.5+.2*rand(z.i*5))*k*(1+.03*sin(a*13));if(a<2.7){push(X,Y,a*1.6*(z.i%2?1:-1),.86);alpha(1-E(2.5,2.7,a));body({});pop();dot(X,Y,r,'#bff4ff2e','#e8fdff',4.4,r*(1+.05*sin(a*9)));dot(X-r*.36,Y-r*.42,r*.2,'#ffffffcc',null,0,r*.12)}else splashBub(z.tk+2.7,X,Y,.6,8)}
  else if(z.how==='boom'){const X=q[0]+cos(out)*240*(1-exp(-2.4*a))+dr*a,Y=q[1]+sin(out)*200*(1-exp(-2.4*a))+60*a*a;push(X,Y,a*6*(z.i%2?1:-1));alpha(1-E(1,1.7,a));if(a<1.7)body({coat:'charred'});pop()}
  else if(z.how==='zap'){const X=q[0]+dr*.7*a*a,Y=q[1]+50*a*a;push(X+4*sin(a*90)*(1-sat(a*2)),Y,a*1.2);alpha(1-E(.9,1.6,a));if(a<1.6){body(a<.4&&F%6<3?{tint:['#e0fbff',.85],coat:0}:{});if(a<.5)lightning(-50,-30,50,34,'#8ff0ff',.8,z.i+floor(F/3),3)}pop()}
  else{const X=q[0]+cos(out)*190*(1-exp(-2.2*a))+dr*.8*a,Y=q[1]+sin(out)*150*(1-exp(-2.2*a))+70*a*a;push(X,Y,a*3.2*(z.i%2?1:-1));alpha(1-E(1.4,2.1,a));if(a<2.1)body({});pop();if(a<.5)splashBub(z.tk,q[0],q[1],.45,6);if(a<1)for(let i=0;i<3;i++)bub(X+20*sin(i*3),Y-20-40*a,4,1-a)}}}
function gunNow(g){let nx=null,last=99,lt=null;for(const s of S.shots){if(s.g!==g)continue;if(s.t0<=T){last=T-s.t0;lt=s}else{nx=s;break}}const cur=nx&&nx.t0-T<.9?nx:null,aim=s=>{const q=toS(s.x,s.y);return atan2(q[1]-g.y,q[0]-g.x)};let a=(g.a??0)+.08*sin(T*1.1+g.x);const lean=(p,q,u)=>p+da(q,p)*u;if(lt)a=lean(aim(lt),a,E(.5,1.2,last));if(cur)a=lean(a,aim(cur),E(0,1,1-(cur.t0-T)/.9));if(g.k==='torp')a=(g.a??0)+clamp(da(a,g.a??0),-.12,.12);return[a,last]}
function drawGuns(lv){for(const g of lv.guns||[]){if(T<(g.from??-9)||T>(g.to??1e9))continue;const [a,q]=gunNow(g),k=E(g.from??-9,(g.from??-9)+.4,T);push(g.x,g.y,0,k);c.translate(-g.x,-g.y);const m=turret(g.k,g.x,g.y,g.d,a,q,g.co);pop();g.mz=toW(...m)}}
function drawShots(){for(const s of S.shots){const q=T-s.t;if(q<-1||q>1.7)continue;const k=s.g.k,f=FLY[k],[mx,my]=s.g.mz||toW(s.g.x,s.g.y),u=1+q/f,an=atan2(s.y-my,s.x-mx)
  if(u>0&&u<1){const X=mix(mx,s.x,u),Y=mix(my,s.y,u)
   if(k==='harp'){line(mx,my,X,Y,K,4);line(mx,my,X,Y,'#e8d8a8',2);push(X,Y,an);c.drawImage(I.x_bolt,-84,-9,104,14);pop()}
   else if(k==='flak'){for(let i=0;i<3;i++){const e=u-i*.24;if(e>0){tracer(mix(mx,s.x,e),mix(my,s.y,e)+(i-1)*4,56,8,an,'#8ff0ff')}}}
   else if(k==='torp'){const e=u*u*(1.5-.5*u),x=mix(mx,s.x,e),y=mix(my,s.y,e);torpedo(x,y,.8,s.g.co||'#e8463a',an+.05*sin(u*20));for(let i=0;i<9;i++){const b=max(0,e-i*.04);bub(mix(mx,s.x,b)-30*cos(an)+6*sin(i*3),mix(my,s.y,b)-8*i*.5,4+i,.9-i*.09)}}
   else if(k==='bub')for(let i=0;i<4;i++){const e=u-i*.12;if(e>0){push(mix(mx,s.x,e),mix(my,s.y,e),an);dot(0,0,8+15*e,null,'#e8fdff',4.4,16+30*e);pop()}}}
  if(q>-f&&q<-f+.3&&k!=='zap')splashBub(s.t0,mx,my,.35,6)
  if(k==='zap'&&q>-.05&&q<.28){for(let i=0;i<2;i++)lightning(mx,my,s.x,s.y,'#7fe8ff',1.4,floor(s.t*9)+i,4);lite(s.x,s.y,90,'#6fe4ff',.8)}
  if(k==='torp'&&q>=0)uboom(s.x,s.y,q,s.boss?64:70,floor(s.t*13));else if(q>=0&&q<.4&&s.boss){sparkle(s.x,s.y,q,8,'#e8fbff',1.2);splashBub(s.t,s.x,s.y,.4,6)}}}
// ---------- Signs and lettering ----------
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
const F1='Lilita',BULB=['#ff4a4a','#ffd23a','#4affa0','#4ab8ff','#ff7ae0']
function plaque(x,y,w,h,col=['#2f7f9e','#17415c']){ // carved timber board with iron corners
 box(x,y+5,w,h,'#0a061f88',null,0,12);box(x,y,w,h,vert(y,h,...col),K,5,12);c.save();c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,9);c.clip();box(x,y,w,h*.4,'#ffffff14');for(let i=0;i<w/70;i++){const u=x+20+rand(i*7+w)*w,v=y+8+rand(i*3+h)*(h-16);line(u,v,u+34,v,'#ffffff1f',2)}c.restore();box(x+6,y+6,w-12,h-12,null,'#ffe3a077',2,8)
 for(const u of [x+13,x+w-13])for(const v of [y+13,y+h-13])dot(u,v,4.6,'#c6cede',K,1.8)}
const metres=()=>round(8+(hutH()-2)*13)
function hud(lv,o){
 if(o<=0)return;if(!clean){push(0,-140*(1-o));plaque(26,26,470,104);box(38,38,96,80,vert(38,80,'#fff2c4','#ffc23a'),K,3.4,10);label(lv.tag||'LEVEL',86,55,19,'#7a2a12',null,0,'center',F1);label(lv.num,86,88,lv.num.length>2?36:50,'#e0402a',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,150,63,lv.title.length>17?29:35,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',151,101,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-140*(1-o));plaque(1514,26,380,104,['#4a6a8a','#2a3f5e']);label('ZOMBIES DOWN',1534,57,23,'#cfe6ff',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1874,57,31,'#fff',K,6,'right',F1)
 {const m=round(DEEP),q=sat(DEEP/3000);label('DEPTH',1534,101,23,'#8fe8ff',K,4,'left',F1);box(1622,92,130,18,'#0f1a30',K,2.6,6);box(1624,94,126*q+4,14,hor(1624,126,'#7af0ff','#3a5aff'),null,0,5);label(String(m).replace(/\B(?=(\d{3})+$)/g,',')+' M',1874,101,27,'#fff',K,5,'right',F1)}pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#6a2430','#38101e']);label(b.name,1004,48,27,'#ffd9b0',K,6,'center',F1);box(640,66,728,17,'#0a0c2a',K,3,8);if(h>.005)box(642,68,724*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function shutters(k){ // steel hatches: k=1 closed, 0 open
 if(k<=.001)return;const pic=layer('shut',1920,560,()=>{box(0,0,1920,560,vert(0,560,'#3f8fae','#1f5472','#12304a'));for(let i=0;i<5;i++){box(i*384+12,14,360,470,vert(14,470,'#4a9cbc','#255f80'),K,5,26);for(let j=0;j<8;j++){dot(i*384+34+j*45,34,6,'#cfe8f4',K,2.4);dot(i*384+34+j*45,464,6,'#cfe8f4',K,2.4)}}for(const x of [576,1344]){dot(x,250,104,'#1a3f5a',K,8);dot(x,250,86,null,'#ffc93a',15);for(let i=0;i<3;i++){push(x,250,i*PI/3+.3);box(-90,-8,180,16,'#ffc93a',K,4,6);pop()}dot(x,250,24,'#e8463a',K,5)}},1)
 const y=mix(-575,-15,k);c.drawImage(pic,0,y);c.drawImage(pic,0,1080-560-y);if(k>.02){for(const v of [y+552,1080-560-y-12]){box(-10,v,1940,20,'#3d4660',K,4);stripes(-10,v+4,1940,12)}}
}
function levelCard(lv){
 if(T<.55&&lv.i>0)shutters(1-E(.12,.55,T));if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#140c22d8');stripes(-6,352,1932,20);stripes(-6,710,1932,20);pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label('LEVEL '+lv.num,0,0,170,'#ffc93a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*230,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3,gear:HATS[n]||0});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,(lv.boss?212:186)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#3f7a5a','#1f4a3a']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5321e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5,z*.5);for(const e of [-1,1])for(const u of [-1,1]){const P=[e*p,u*(z-m),e*p,u*z,e*(p-m),u*z];pathL(P,K,15);pathL(P,'#ffcf3a',9);c.save();c.setLineDash([12,12]);c.lineCap='butt';pathL(P,'#2a2436',9);c.restore()}pop()}}
 }
 for(const [t0,text,good,wy] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t);const under=(lv.show||[]).some(r=>r[0]<t0+1.9&&r[0]+2.6>t0);push(960,wy??(under?320:250)+(lv.boss?18:0),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+120;poly([-w/2-34,-40,w/2+34,-46,w/2+14,42,-w/2-14,46],good?vert(-44,88,'#35a86a','#17603f'):vert(-44,88,'#ff5a40','#a5201e'),K,6);label(text,0,2,66,'#fff',K,12,'center',F1);pop()}
 if(lv.qr){const [t0,t1]=lv.qr;if(T>t0&&T<t1){const k=E(t0,t0+.4,T)*(1-E(t1-.35,t1,T));qrCard(1386,150,k)}}
 if(lv.cta){const [t0,a,b]=lv.cta,t=T-t0,D=lv.cta[3]??4.6;if(t>0&&t<D){const q=E(0,.35,t)*(1-E(D-.35,D,t));push(1894,1052+190*(1-q),-.012);const w=560;line(-w+60,-150,-w+60,40,K,20);line(-w+60,-150,-w+60,40,'#8b97b0',13);line(-70,-150,-70,40,K,20);line(-70,-150,-70,40,'#8b97b0',13);plaque(-w,-142,w,112);label(a,-w/2,-107,32,'#fff',K,7,'center',F1);label(b,-w/2,-64,40,'#ffd24a',K,8,'center',F1);push(-w+34,-146,.3*sin(T*9)*exp(-((t-.6)%1.6)*2));bell(0,14,34);pop();pop()}}
}
function talk(lv){
 for(const [t0,n,text,len] of lv.lines||[]){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??54)-(p.air||0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);c.font='37px '+F1;const w=c.measureText(text).width+52,bx=clean?clamp(X,w/2+232,1688-w/2):clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-68,w,66,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-34,37,'#2a1430',null,0,'center',F1);pop()}
}
// ---------- One picture ----------
function setup(i){const lv=LV[i];L=lv.L;stage=()=>1;lost={};S={i,lv,tracks:{},...simulate(lv)}
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n));S.crew=crew.filter(n=>!(lv.away||[]).includes(n));TAKEN.clear();for(const n in lv.crew||{})for(const q of lv.crew[n]){const j=JOBS.find(j=>j[0]===q[1]&&STN[q[1]]);if(j)TAKEN.add(j)}for(const j of JOBS)if((HOME_ALL??=new Set(ALL.flatMap(n=>HOME[n]||[]))).has(j[0]))0;for(const n of crew)if(S.crew.includes(n)||lv.crew?.[n])S.tracks[n]=track(n,lv)
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const w=S.tracks[n]&&where(n);if(!w)return null;const r=PL.find(r=>w.x>=r[1]-4&&w.x<=r[2]+4&&abs(r[3]-7-w.y)<9&&L>=r[4]&&L<=r[5]),o=r&&S1(r)<1?slideOf(r):[0,0],q=toW(w.x+o[0],w.y+o[1]);return{x:q[0],y:q[1],air:w.air}}}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}for(const s of S.shots)if(s.t<=T&&T-s.t<.4&&s.g.k==='torp')a+=1.8*exp(-8*(T-s.t));return min(a,24)}
function boat(lv,t,sil){ // everything that belongs to the submarine, in its own frame
 subPush();if(!sil&&L>=7&&!lv.podAway?.(t)){clampArm()}else if(L>=7)clampArm()
 hull();ladders();if(!sil)for(const k in STN){const r=RM(STN[k][0]);if(!alive(r)||S1(r)<1)continue;const [x,y]=stAt(k);push(x,y,0,STN[k][3],1);THING[STN[k][2]]();pop()}
 if(!sil)for(const n of S.crew){if(lv.hide?.(n,t))continue;const w=where(n),r=PL.find(r=>w.x>=r[1]-4&&w.x<=r[2]+4&&abs(r[3]-7-w.y)<9&&L>=r[4]&&L<=r[5]),s=r?S1(r):1;if(s<=0)continue;const [dx,dy]=s<1?slideOf(r):[0,0];push(dx,dy);crewBall(n,w,{mood:o_alarm>.4&&!w.mood?1:undefined,...lv.look?.(n,t)});pop()}
 lv.inside?.(t);shade2();bulkheads();drawGuns(lv);if(!sil)headlight(lv.head?.(t)??(L>=2?.8:0),lv.headA?.(t)??.12);lv.fit?.(t);domeFront();pop()
 if(L>=7&&!lv.podAway?.(t)&&!(lv.noPod?.(t))){const p=toW(...POD);pod(p[0],p[1],PIT,{lamp:0,v:0,crew:[],grip:.2,reach:[[70,44],[62,52]]})}}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;L=lv.L;T=t;F=round(t*60);c=ctxMain
 o_alarm=lv.alarm?.(t)??0;power=lv.power?k=>lv.power(k,t):()=>1;flood=lv.flood?.(t)||{};doors=lv.doors?.(t)||{};rock=lv.rock?.(t)||{};lost=lv.lost?.(t)||{};PULSE=lv.pulse?.(t)??0;UPS=lv.ups?.(t)||{}
 stage=k=>{const b=lv.build?.[k];return b===undefined?1:E(b,b+1.3,t)*.02+.98*sat((t-b)/1.3)}
 THR=lv.thr?.(t)??1;SCR=(lv.i*3100)+(lv.scroll?.(t)??190*t);FLOOR=lv.floor?.(t)??FLO[L]??620;DEEP=lv.depth?.(t)??mix(DEP[L-1],DEP[L],sat(t/lv.dur))
 SP=subPose(lv,t);[SX,SY,PIT]=SP
 cam={x:keyed(lv.cam,t,1),y:keyed(lv.cam,t,2),z:keyed(lv.cam,t,3)};cam.x+=5*sin(t*.5)/cam.z;cam.y+=4*sin(t*.63+1)/cam.z
 if(HCAM)cam={x:HCAM[0],y:HCAM[1],z:HCAM[2]}
 const q=shaking(lv),p=typeof lv.pal==='function'?lv.pal(t):lv.pal;pal=p
 if(!SILO&&lv.inner?.(t)){lv.insideView(t);lv.over?.(t);if(!bare)finish(lv,t);return}
 water(p,lv.waterO?.(t)||{});push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.0015*sin(t*.8)+(lv.roll?.(t)??0),cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){seabed(p);silh(lv,t,p);pop();return}
 lv.far?.(t);seabed(p);lv.behind?.(t);drawHorde(false);lv.back?.(t);boat(lv,t);drawHorde(true);lv.mid?.(t);drawShots();lv.front?.(t);pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||subLamps())}
 weather(lv.air?.(t)||{});lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((q<.07||q>.13?1-q*2:.2)*.75);box(0,0,1920,1080,'#e8f4ff');pop()}})
 lv.over?.(t);if(bare)return;finish(lv,t)}
function finish(lv,t){hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv);if(lv.wrap!==0&&t>lv.dur-.34)shutters(E(lv.dur-.34,lv.dur-.02,t))}
// lit rooms, headlight and little boat, for dark water
function subLamps(a=1){const o=[];for(const r of PL)if(alive(r)&&S1(r)>=1){const p=power(r[0]);if(p>.1){const q=toW((r[1]+r[2])/2,r[3]-RH/2);o.push([q[0],q[1],(r[2]-r[1])*.95+60,.96*p*a,lampCol[r[0]]])}}if(L>=2&&(S.lv.head?.(T)??.8)>.05)for(let i=1;i<7;i++){const q=toW(274+i*130,32+i*130*(S.lv.headA?.(T)??.12));o.push([q[0],q[1],60+34*i,.9,''])}return o}
const FLO={1:330,2:350,3:9999,4:300,5:430,6:420,7:560,8:9999,9:9999,10:430,11:9999,12:470,13:560,14:620,15:9999},DEP=[0,18,40,90,160,240,380,620,900,1050,1100,1300,1600,1900,2600,3000]
let ctxMain=null,HOME_ALL=null
let DK=null
function darkness(d,L0){
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(4,6,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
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
 getScript:()=>({version:1,film:'submarine',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,s.g.k,s.g.x,s.boss?1:0]),kills:S.Z.filter(z=>z.tk<lv.dur).map(z=>[z.tk,z.how,z.x0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}
