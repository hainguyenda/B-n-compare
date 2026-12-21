window.makeFilm=async(O={})=>{const BASE=O.base??'',KS=O.scale??1;
const {sin,cos,PI,max,min,hypot,atan2,exp,floor,abs,sqrt,round}=Math,TAU=2*PI,G=318;
const rnd=n=>((sin(n*127.1+11.7)*43758.5453)%1+1)%1,cl=(v,a=0,b=1)=>min(b,max(a,v)),E=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u)},mix=(a,b,u)=>a+(b-a)*u;
const key=(t,k,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]};
const load=async s=>{const i=new Image();i.src=s;await i.decode();return i};
await Promise.all(['anton','antonx','barlow'].map(async f=>document.fonts.add(await new FontFace(f,`url(${BASE}${f}.woff2)`).load())));
const M=await(await fetch(BASE+'p/meta.json')).json(),AX=M._ax;delete M._ax;
const I={},K={},half=n=>/^(z\d|dig|br\d|cr\d|ba\d|bat|rat|sbaby|drone)/.test(n);
await Promise.all(Object.keys(M).map(async n=>{const i=await load(BASE+'p/'+n+'.png'),k=half(n)?2:1;if(k>1){const o=new OffscreenCanvas(i.width/2,i.height/2),x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,o.width,o.height);I[n]=await createImageBitmap(o)}else I[n]=await createImageBitmap(i);K[n]=k}))
const tint=(n,col,a)=>{const i=I[n],o=new OffscreenCanvas(i.width,i.height),x=o.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,o.width,o.height);return o};
AX.sbaby=.5;const ZN=Object.keys(AX);for(const n of ZN){I['I'+n]=tint(n,'#8fe6ff',.62);I['B'+n]=tint(n,'#1a0d08',.8);K['I'+n]=K['B'+n]=K[n];AX['I'+n]=AX['B'+n]=AX[n]}
I.foam=tint('sm0','#ffffff',.82);K.foam=1;I.ice=tint('sm0','#b9f2ff',.75);K.ice=1;I.tox=tint('sm0','#79e02a',.7);K.tox=1;
const BG={};await Promise.all(['plate','day','night','storm','silo'].map(async n=>BG[n]=await createImageBitmap(await load(BASE+'p/bg_'+n+'.webp'))));
const CC='vn us it jp br de kr fr id gb in tr se ca mx co pl eg ng au za ar th ph sa'.split(' '),F={};
await Promise.all(CC.map(async k=>{const i=await load(BASE+'fl/'+k+'.svg'),o=new OffscreenCanvas(200,150);o.getContext('2d').drawImage(i,0,0,200,150);F[k]=o}))
const NAME={vn:'VIETNAM',us:'USA',it:'ITALY',jp:'JAPAN',br:'BRAZIL',de:'GERMANY',kr:'SOUTH KOREA',fr:'FRANCE',id:'INDONESIA',gb:'UNITED KINGDOM',in:'INDIA',tr:'TURKEY',se:'SWEDEN',ca:'CANADA',mx:'MEXICO',co:'COLOMBIA',pl:'POLAND',eg:'EGYPT',ng:'NIGERIA',au:'AUSTRALIA',za:'SOUTH AFRICA',ar:'ARGENTINA',th:'THAILAND',ph:'PHILIPPINES',sa:'SAUDI ARABIA'};
const HI={vn:'XIN CHÀO!',us:'HOWDY!',it:'CIAO!',jp:'KONNICHIWA!',br:'OI!',de:'HALLO!',kr:'ANNYEONG!',fr:'SALUT!',id:'HALO!',gb:"HELLO!",in:'NAMASTE!',tr:'MERHABA!',se:'HEJ!',ca:'HEY THERE!',mx:'¡HOLA!',co:'¡QUIUBO!',pl:'WITAJ!',eg:'AHLAN!',ng:'HOW FAR!',au:"G'DAY!",za:'HOWZIT!',ar:'¡BUENAS!',th:'SAWASDEE!',ph:'KUMUSTA!',sa:'MARHABA!'};
// ---------- The story ----------
const LV=[
 {t:'THE HOLE',sky:'day',sec:38,add:[['vn','OLD RIFLE',680,300]],warn:'TOO MANY FOR ONE RIFLE',N:46,left:.4,mix:'w'},
 {t:'THE FIRST ROOM',sky:'day',sec:44,add:[['us','MACHINE GUN',780,300],['it','WORKSHOP',742,375]],warn:'SOMETHING IS DIGGING',N:130,left:.16,mix:'wwwc'},
 {t:'EYES IN THE DIRT',sky:'day',sec:48,add:[['jp','GROUND RADAR',425,375],['br','WEST GUN',540,300]],warn:'THE GROUND IS SHAKING',N:200,left:.4,mix:'wwwcr'},
 {t:'POWER ON',sky:'storm',sec:60,add:[['de','GENERATOR',780,452],['kr','TESLA COIL',858,290]],boss:'wyrm',N:190,left:.42,mix:'wwcr'},
 {t:'LIGHTS OUT',sky:'night',sec:48,add:[['fr','WATCHTOWER',474,240],['id','ARMORY',425,452]],warn:'WINGS IN THE DARK',N:290,left:.45,mix:'wwwcrt'},
 {t:'THE BIG GUN',sky:'night',sec:50,add:[['gb','TWIN CANNON',655,240],['in','WAR ROOM',880,375]],warn:'HERE COME THE BIG ONES',N:340,left:.42,mix:'wwwrtB'},
 {t:'FIRE LINE',sky:'storm',sec:64,add:[['tr','FLAMETHROWER',930,295],['se','FORGE',565,530]],boss:'exc',N:330,left:.5,mix:'wwwcrB'},
 {t:'COLD STORAGE',sky:'day',sec:50,add:[['ca','FREEZE CANNON',398,295],['mx','GREENHOUSE',425,530],['co','MEDICAL BAY',1022,452]],warn:'TOXIC BARRELS',N:560,left:.5,mix:'wwwcbbB'},
 {t:'SUPPLY RUN',sky:'day',sec:50,add:[['pl','MINE RAILWAY',780,608],['eg','KITCHEN',880,530]],warn:'TUNNELS ON EVERY SIDE',N:470,left:.5,mix:'wwwrrbB'},
 {t:'DIGGING BACK',sky:'night',sec:64,add:[['ng','GIANT DRILL',1040,608],['au','DRONE SWARM',720,190]],boss:'spider',N:380,left:.5,mix:'wwctt'},
 {t:'MAKE SOME NOISE',sky:'storm',sec:52,add:[['za','SONIC CANNON',1000,295],['ar','GIANT BALLISTA',342,295]],warn:'THE KING IS COMING',N:620,left:.5,mix:'wwwcrtbB'},
 {t:'THE LAST LIGHT',sky:'day',sec:86,add:[['th','ROCKET SILO',254,470],['ph','ROCKET PODS',1062,290],['sa','ENERGY DOME',655,200]],boss:'king',N:880,left:.5,mix:'wwwcrtbB'}];
const BOSS={wyrm:['DRILL WYRM','#ff9a6a'],exc:['GRAVE EXCAVATOR','#ffc83d'],spider:['BROOD MATRIARCH','#9dff4a'],king:['THE BUNKER KING','#7dff3a']};
const BT={wyrm:[17,53.7],exc:[18,59],spider:[18,59],king:[19,71]};
LV.forEach((L,i)=>{L.n=i+1;L.b=3+2*L.add.length+.6;L.have=LV.slice(0,i+1).flatMap(q=>q.add.map(a=>a[0]));L.old=LV.slice(0,i).flatMap(q=>q.add.map(a=>a[0]));L.warnAt=L.sec-11;if(L.boss)[L.bi,L.bo]=BT[L.boss]});
const GUN={vn:{x:n=>n<2?704:650,y:n=>n<2?G-15:n<6?G-76:G-124,k:'rifle',cd:.62,d:1,r:290,s:0},us:{x:()=>780,k:'mg',cd:.11,d:.32,r:235,s:1},br:{x:()=>540,k:'mg',cd:.12,d:.32,r:235,s:-1},kr:{x:()=>858,k:'tesla',cd:1.15,d:1.1,r:185,s:1},fr:{x:()=>474,y:()=>G-112,k:'rifle',cd:.55,d:1.2,r:300,s:-1},gb:{x:()=>655,k:'cannon',cd:1.25,d:2.6,r:400,s:0,sp:52},tr:{x:()=>930,k:'flame',cd:.1,d:.13,r:140,s:1},ca:{x:()=>398,k:'freeze',cd:.12,d:.16,r:150,s:-1},au:{x:()=>700,k:'drone',cd:.13,d:.3,r:480,s:0},za:{x:()=>1000,k:'sonic',cd:1.9,d:1,r:200,s:1},ar:{x:()=>342,k:'bow',cd:1.5,d:2.3,r:260,s:-1},ph:{x:()=>1062,k:'quad',cd:2.3,d:2.2,r:400,s:0,sp:46}};
const HP={w:1.5,c:1,r:.5,t:.8,b:1.6,B:9},SP={w:[38,56],c:[28,38],r:[82,105],t:[52,70],b:[32,44],B:[24,32]};
// ---------- Bosses: where they can be hit ----------
const wy=(u,k=0)=>{const q=u-17.6-k*.135,P=5.2,e=1-.55*E(0,.1,0),a=-PI*.62-TAU*(q/P);return[1120+128*cos(a),338+4+196*sin(a),a,q]};
const STEP=[[19,0],[20.1,1],[21.2,0],[22.3,1]],SLAM=[26.5,31.5,44,49.5,61],GR=[[35,40],[53,58]],BIG=71;
const feetK=t=>{const f=[1465,1410],l=[0,0];for(const[a,k]of STEP){const u=cl((t-a)/.75);f[k]-=(k?112:118)*(u*u*(3-2*u));if(u>0&&u<1)l[k]=sin(u*PI)*20}return[f,l]};
const exX=u=>1480-355*E(18,24.5,u)+26*sin(u*.9)*E(25,27,u),EXHIT=[27.5,32.5,37.5,42.5,47.5,52.5];
const spX=u=>1520-385*E(18,25,u)+22*sin(u*.8)*E(25,27,u),SPHIT=[28,33.5,39,44.5,50,55];
const aimB=(b,u)=>b=='wyrm'?(()=>{let w=wy(u);return w[1]<G-25?w:wy(u,3)})():b=='exc'?[exX(u)+48,G-95]:b=='spider'?[spX(u)+120,G-135]:(()=>{const[f]=feetK(u);return[(f[0]+f[1])/2+26,172]})();
const hitOK=(b,u)=>{if(b=='wyrm')return aimB(b,u)[1]<G-30;return aimB(b,u)[0]<1330};
// ---------- The battle is simulated once, then every frame just reads it ----------
const DK={rifle:.1,mg:.09,tesla:.02,cannon:.2,flame:.28,freeze:.28,drone:.12,sonic:.22,bow:.3,quad:.85};
const TUN=[[985,1344,401,1,3,1005],[0,205,479,-1,5,178],[1120,1344,479,1,6,1143],[985,1344,555,1,7,1010],[0,205,555,-1,8,178],[1178,1344,630,1,9,1200]];
const sims=[];
const sim=L=>{if(sims[L.n])return sims[L.n];const n=L.n,r=q=>rnd(n*1000+q),hk=[.65,.8,1,1,1.15,1.3,1.3,1.4,1.5,1.5,1.7,1.7][n-1];
 const xs=L.have.filter(c=>GUN[c]).map(c=>GUN[c].x(n)),eR=n==12?1138:max(n<2?735:728,...xs)+52,eL=n==12?172:min(n<2?580:584,...xs)-50,sd=[450,470,540,640,690,700,710,710,710,710,710,710][n-1];
 const Z=[],S=[],P=[],st=L.b-(n<2?3:6.5),en=L.sec-1;
 for(let i=0;i<L.N;i++){const surge=!L.boss&&i>L.N*.62,q=r(i),born=surge?L.warnAt+(L.sec-4-L.warnAt)*q:st+((L.boss?L.bo-3:en-6)-st)*(L.boss?q:q**.82),side=r(i+400)<L.left?-1:1;let k=L.mix[floor(r(i+800)*L.mix.length)];if(n==2&&!surge&&k=='c')k='w';if(k=='B'&&r(i+60)<(surge?.1:.45))k='w';if(L.boss&&side>0&&born>L.bi-8&&born<L.bo&&r(i+70)<.5)k='w';
  const v=SP[k],tall=r(i+1200);Z.push({i,k,side,born,v:mix(v[0],v[1],r(i+1600)),x0:650+side*(sd+40*r(i+2000)),edge:side>0?eR+r(i+2400)*(n==12?150:40)*(k=='t'?0:1):eL-r(i+2400)*(n==12?130:40)*(k=='t'?0:1),dy:r(i+2800)*9-2,look:floor(r(i+3200)*3),ph:r(i+3600)*6,s:(k=='B'?.3:k=='r'||k=='t'?.17:.2)+.02*r(i+4000),hp:HP[k]*hk,die:1e9,alt:110+70*tall,sp:r(i+4400),push:0,pt:0})}
 if(L.boss=='spider')for(let i=0;i<46;i++){const h=SPHIT[i%6]+1.2+r(i+5000)*3;Z.push({i:500+i,k:'s',side:1,born:h,v:52+20*r(i+5100),x0:1130-40*r(i+5200),edge:eR-8+r(i+5300)*20,dy:r(i+5400)*9-2,ph:r(i+5500)*6,s:.16+.04*r(i+5600),hp:.6,die:1e9,sp:r(i+5700),push:0,alt:0})}
 Z.sort((a,b)=>a.born-b.born);
 const X=(z,t)=>{const a=z.x0-z.side*z.v*max(0,t-z.born)+(z.push?z.side*z.push*(1-exp(-(t-z.pt)*5)):0);return z.side>0?max(z.edge,a):min(z.edge,a)},Y=(z,t)=>z.k=='t'?G-mix(z.alt,46,cl((t-z.born)*z.v/520))+9*sin(t*4+z.ph):G-(z.k=='B'?38:z.k=='c'||z.k=='r'||z.k=='s'?9:24);
 const guns=L.have.filter(c=>GUN[c]).map((c,i)=>({c,...GUN[c],gx:GUN[c].x(n),next:L.b-1+i*.13,b:0}));let hp=100;const HPt=[];
 for(let t=0;t<L.sec+12;t+=1/15){const live=Z.filter(z=>z.born<t&&z.die>t);
  for(const g of guns){if(t<g.next||t>L.sec+6)continue;
   const boss=L.boss&&t>L.bi+3&&t<L.bo&&hitOK(L.boss,t),cand=live.filter(z=>(!g.s||z.side==g.s)&&abs(X(z,t)-g.gx)<g.r&&abs(X(z,t)-650)<sd-25&&z.hp>0&&!(z.k=='t'&&(g.k=='flame'||g.k=='cannon'))).sort((a,b)=>abs(X(a,t)-g.gx)-abs(X(b,t)-g.gx));
   const bp=boss&&aimB(L.boss,t+DK[g.k]),canB=boss&&abs(bp[0]-g.gx)<g.r+260&&g.s>=0&&(g.k=='cannon'||r(floor(t*9)+g.gx)<.55||!cand.length);
   if(!cand.length&&!canB){g.next=t+.1;continue}
   g.b++;g.next=t+g.cd*(.9+.2*r(g.b+g.gx))+(g.k=='mg'||g.k=='drone'?(g.b%7==0?.5:0):0);const h=t+DK[g.k],hit=(z,d,how)=>{z.hp-=d;if(z.hp<=0&&z.die>1e8){z.die=h;z.how=how;if(z.k=='b'){P.push({t:h,x:X(z,h),y:G-22,s:.34,tox:1});for(const o of live)if(o!=z&&o.die>1e8&&abs(X(o,h)-X(z,h))<48){o.hp-=2;if(o.hp<=0){o.die=h+.05;o.how='boom'}}}}};
   if(canB){S.push({t,h,c:g.c,k:g.k,x:bp[0]+(r(g.b)-.5)*50,y:bp[1]+(r(g.b+9)-.5)*50,boss:1});if(g.k=='cannon'||g.k=='quad')P.push({t:h,x:bp[0]+(r(g.b)-.5)*50,y:bp[1]+(r(g.b+9)-.5)*50,s:.27,bs:1});continue}
   const z=cand[g.k=='cannon'||g.k=='quad'?floor(r(g.b+3)*min(6,cand.length)):0],x=X(z,h),y=Y(z,h);
   if(g.k=='tesla'){const T=cand.slice(0,4);S.push({t,h,c:g.c,k:g.k,x,y,via:T.map(q=>[X(q,h),Y(q,h)])});T.forEach(q=>hit(q,g.d,'zap'))}
   else if(g.k=='quad'){for(let i=0;i<4;i++){const q=cand[floor(r(g.b*5+i)*min(10,cand.length))],x=X(q,h+i*.12),y=G-14;S.push({t:t+i*.12,h:h+i*.12,c:g.c,k:g.k,x,y,j:i});P.push({t:h+i*.12,x,y,s:.3});for(const o of live)if(abs(X(o,h)-x)<g.sp&&o.k!='t')hit(o,g.d,'boom')}}
   else{S.push({t,h,c:g.c,k:g.k,x,y});if(g.k=='cannon'){P.push({t:h,x,y:G-16,s:.42});for(const o of live)if(abs(X(o,h)-x)<g.sp&&o.k!='t')hit(o,g.d,'boom')}
    else if(g.k=='flame'||g.k=='freeze')cand.slice(0,5).forEach(o=>hit(o,g.d,g.k=='flame'?'burn':'ice'));
    else if(g.k=='bow')cand.slice(0,5).forEach(o=>hit(o,g.d,'boom'));
    else if(g.k=='sonic')cand.forEach(o=>{if(o.k!='B'&&!(o.push)){o.push=70;o.pt=h}hit(o,g.d*.6,'boom')});
    else hit(z,g.d,'shot')}}
  const bite=live.filter(z=>abs(X(z,t)-z.edge)<2).length;if(t>L.b&&t<L.sec)hp-=min(1.4,bite*.07)*[7,1,1.2,2,6,8,.13,40,5,.12,.75,.12][n-1]/3;HPt.push(hp)}
 if(L.boss)for(const z of Z)if(z.die>L.bo&&z.born<L.bo+.2){const w=L.bo+.25+abs(X(z,L.bo)-1150)/620;if(z.die>w){z.die=w;z.how='boom'}}
 if(L.boss)for(const z of Z)if(z.born>=L.bo+.2)z.born=1e9;
 // Below ground: diggers come in groups and run into buried charges.
 const U=[];for(const T of TUN)if(n>=T[4]){const first=n==T[4],d=T[1]-T[0];for(let a=first?L.b-1:L.b-2+3*r(T[2]+T[0]),g=0;a+11<(L.boss?L.bo+1:L.sec+2);a+=12.5+2*r(g+T[2]),g++)U.push({T,a,first:first&&!g,b:a+9.2+r(g+T[0])*1.4,m:4+floor(r(g+T[2]+7)*3),g})}
 for(const q of U){q.mode=q.g%2?'nade':'shot';q.die=[...Array(q.m)].map((_,i)=>q.mode=='nade'?q.b:q.b-1.9+i*.42);if(q.mode=='nade')P.push({t:q.b,x:q.T[5]+q.T[3]*(8+(q.m-1)*12.5),y:q.T[2]-18,s:.3,ug:1})}
 const D=[...Z.filter(z=>z.die<1e8).map(z=>z.die),...U.flatMap(q=>q.die)].sort((a,b)=>a-b);
 // Impacts that shake the picture.
 const Q=[[.32,9],...P.filter(p=>p.s>.35||p.ug||p.bs).map(p=>[p.t,p.ug?2.5:2])];
 if(L.boss=='wyrm')for(let i=0;i<8;i++){const a=17.6+5.2*(i+.62)-3.2;if(a>18&&a<L.bo){Q.push([a,8],[a+2.05,11]);}}
 if(L.boss=='exc')EXHIT.forEach(a=>Q.push([a,13]));if(L.boss=='spider')SPHIT.forEach(a=>Q.push([a,10]));
 if(L.boss=='king'){STEP.forEach(s=>Q.push([s[0]+.75,8]));SLAM.forEach(a=>Q.push([a,13]));Q.push([BIG,24],[BIG+1.5,13])}
 if(L.boss&&L.boss!='king')Q.push([L.bo,15],[L.bo+.5,9]);
 const dmg=Q.filter(q=>q[1]>=10&&q[0]>.5&&q[0]<(L.bo??1e9)-.1).map(q=>q[0]);
 return sims[n]={L,Z,S,P,U,X,Y,D,Q,HPt,eR,eL,sd,dmg,guns}};
let base=0;for(const L of LV){const s=sim(L);L.k0=base;base+=s.D.filter(d=>d<L.sec).length}const TOTAL=base;
// ---------- Canvas helpers ----------
const cv=document.createElement('canvas');cv.width=round(1920*KS);cv.height=round(1080*KS);const c=cv.getContext('2d',{alpha:false});const ST=(a,b,d,e,f,g)=>c.setTransform(a*KS,b*KS,d*KS,e*KS,f*KS,g*KS);c.imageSmoothingQuality='high';
const glow=(x,y,r,col,a=1)=>{if(a<=.01)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.save();c.globalAlpha*=min(1,a);c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
const spr=(n,x,y,s,a=1,rot=0,ax=.5,ay=.5,fx=1)=>{if(a<=.01)return;const i=I[n];s*=K[n]??1;c.save();c.globalAlpha*=min(1,a);c.translate(x,y);if(rot)c.rotate(rot);c.scale(s*fx,s);c.drawImage(i,-i.width*ax,-i.height*ay);c.restore()};
const stroke=(p,col,w,a=1)=>{c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.restore()};
const ball=(k,x,y,r,o={})=>{if(art&&r<28)return art.unit(k,x,y,r,o);const a=o.look??0;c.save();c.translate(x,y);if(o.sq)c.scale(1+o.sq,1-o.sq);c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();c.rotate(o.rot??0);c.drawImage(F[k],-r*1.34,-r,r*2.68,r*2);c.rotate(-(o.rot??0));
 const g=c.createRadialGradient(-r*.4,-r*.5,r*.1,0,0,r*1.12);g.addColorStop(0,'#fff6d866');g.addColorStop(.45,'#00000000');g.addColorStop(1,'#140a08cc');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore();c.beginPath();c.arc(0,0,r,0,TAU);c.strokeStyle='#17100e';c.lineWidth=r*.1;c.stroke();
 for(const q of[-1,1]){c.save();c.translate(q*r*.36+a*r*.24,-r*.08);c.beginPath();c.ellipse(0,0,r*.27,r*.33*(o.blink?.15:1),0,0,TAU);c.fillStyle='#fffdf2';c.fill();c.lineWidth=r*.07;c.strokeStyle='#17100e';c.stroke();c.clip();if(o.mad!==0){c.beginPath();c.moveTo(-r*.5,-r*.5);c.lineTo(r*.5,-r*.5);c.lineTo(r*.5,q>0?-r*.26:-r*.02);c.lineTo(-r*.5,q>0?-r*.02:-r*.26);c.fillStyle='#17100e';c.fill()}c.beginPath();c.arc(a*r*.1,r*.06,r*.1,0,TAU);c.fillStyle='#17100e';c.fill();c.restore()}c.restore()};
const text=(s,x,y,size,col='#fff',o={})=>{c.save();c.font=`${size}px ${o.f??'anton,antonx'}`;c.textAlign=o.al??'center';c.textBaseline='alphabetic';if(o.ls)c.letterSpacing=o.ls+'px';if(o.max){const w=c.measureText(s).width;if(w>o.max)c.font=`${size*o.max/w}px ${o.f??'anton,antonx'}`}if(o.o!==0){c.lineJoin='round';c.strokeStyle=o.oc??'#120b09';c.lineWidth=o.o??size*.16;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y);c.restore()};
const plate=(x,y,w,h,o={})=>{c.save();c.beginPath();c.roundRect(x,y,w,h,o.r??8);const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.a??'#3a3632f2');g.addColorStop(1,o.b??'#1d1a18f2');c.fillStyle=g;c.fill();c.lineWidth=3;c.strokeStyle='#0e0a08';c.stroke();c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,(o.r??8)-2);c.strokeStyle=o.e??'#8d8274';c.lineWidth=1.5;c.stroke();if(o.bolt!==0)for(const[q,w2]of[[10,10],[w-10,10],[10,h-10],[w-10,h-10]]){c.beginPath();c.arc(x+q,y+w2,2.6,0,TAU);c.fillStyle='#b3a795';c.fill()}c.restore()};
// ---------- The base grows ----------
const RG={C:[676,332,816,414],D:[808,332,958,414],A:[350,332,500,414],B:[492,332,634,414],G:[676,408,958,496],H:[948,408,1098,498],E:[350,408,500,496],F:[492,408,634,496],gh:[350,488,500,574],fo:[492,488,634,574],am:[676,488,816,574],ki:[808,488,958,574],mc:[676,564,958,652],dr:[948,562,1166,656],ba:[350,564,500,652],bo:[492,564,634,652]};
const OPEN=[[],['C'],['A','B'],['G'],['E','F'],['D'],['fo','am'],['gh','H'],['mc','ki'],['dr'],['ba','bo'],['silo']],SH=[0,414,414,496,496,496,574,574,652,652,652,652];
const kit=O.studio?window.bunkerWorkshop({cv,ctx:c,scale:KS,meta:{...M,_ax:AX},I,flags:F}):null;
const enhanced=kit?window.bunkerDirection({kit,ctx:c,scale:KS,RG,OPEN,SH,TUN,LV,CC,NAME,I,sim}):null;
let art=enhanced;
const world=n=>{const o=new OffscreenCanvas(2688,1512),x=o.getContext('2d');return[o,x]};
const piece=(x,r,e=1)=>{const[a,b,d,f]=r,m=x.canvas.width==2688?2:1;x.drawImage(BG.plate,a*2,b*2,(d-a)*2,(f-b)*2,a*m,b*m,(d-a)*m,(f-b)*m)};
const soft=(x,r,pad)=>{const[a,b,d,f]=r,o=new OffscreenCanvas((d-a)*2,(f-b)*2),q=o.getContext('2d');q.drawImage(BG.plate,a*2,b*2,(d-a)*2,(f-b)*2,0,0,o.width,o.height);q.globalCompositeOperation='destination-in';q.filter=`blur(${pad}px)`;q.fillRect(pad*1.6,pad*1.6,o.width-pad*3.2+(d>1340?99:0),o.height-pad*3.2);x.drawImage(o,a*2,b*2)};
const cache=new Map(),LRU=(k,f)=>{if(cache.has(k)){const v=cache.get(k);cache.delete(k);cache.set(k,v);return v}const v=f();cache.set(k,v);if(cache.size>7)cache.delete(cache.keys().next().value);return v};
const baseOf=(n,sky,dig=0)=>LRU((art?'v':'b')+n+sky+dig,()=>{const[o,x]=world();if(art){art.terrain(x,n,sky,dig);return o}x.drawImage(BG.day,0,0);x.drawImage(BG[sky],0,0,2688,652,0,0,2688,652);
 for(const T of TUN)if(n+dig>T[4])soft(x,[T[0]+(T[3]>0?6:0),T[2]-(T[2]==555?42:66),T[1],T[2]+12],7);
 if(n>=12){const r=[195,322,350,652],q=new OffscreenCanvas(310,660),y=q.getContext('2d');y.drawImage(BG.silo,10,64,310,660,0,0,310,660);y.globalCompositeOperation='destination-in';y.filter='blur(5px)';y.fillRect(8,0,294,652);x.drawImage(q,390,644)}
 for(let i=1;i<n;i++)for(const k of OPEN[i])if(RG[k])piece(x,RG[k]);
 const b=SH[n-1];if(b){piece(x,[626,320,684,b]);x.drawImage(BG.plate,1252,1280,116,24,1252,b*2-24,116,24)}
 return o});
const pit=(()=>{const o=new OffscreenCanvas(300,150),x=o.getContext('2d');x.drawImage(BG.plate,2180,674,300,150,0,0,300,150);x.globalCompositeOperation='destination-in';x.filter='blur(6px)';x.fillRect(14,10,272,128);return o})();
const clouds=s=>LRU('c'+s,()=>{const o=new OffscreenCanvas(1344,170),x=o.getContext('2d');x.drawImage(BG[s],0,0,2688,340,0,0,1344,170);x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,90,0,166);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,1344,170);return o});
const D={x:655,y:G,rx:478,ry:236},domeY=x=>G-D.ry*sqrt(max(0,1-((x-D.x)/D.rx)**2));
const hex=new OffscreenCanvas(1344,400);{const h=hex.getContext('2d');h.beginPath();h.ellipse(D.x,D.y,D.rx,D.ry,0,PI,TAU);h.clip();h.strokeStyle='#bff4ff';h.lineWidth=1;for(let r=0;r<26;r++)for(let k=0;k<62;k++){const x=170+k*17+(r%2)*8.5,y=74+r*10;h.beginPath();for(let i=0;i<7;i++){const q=i*PI/3+PI/6;h[i?'lineTo':'moveTo'](x+9*cos(q),y+7.2*sin(q))}h.stroke()}}
const ROOM={it:[742,404],jp:[425,404],de:[735,482],id:[420,482],in:[880,404],se:[590,557],mx:[440,557],co:[1003,482],pl:[712,634],eg:[850,557],ng:[925,634],th:[326,404],sa:[545,404]};
const LAMPS=[['A',422,368,58,'#8dffb0'],['B',566,352,50],['C',745,350,60],['D',880,352,50],['E',425,430,52],['F',560,432,52,'#8fd4ff'],['G',772,458,60],['H',1020,424,60,'#a8fff0'],['gh',400,520,50,'#9dffa0'],['gh',460,520,50,'#e08aff'],['fo',540,530,60,'#ff9a4a'],['am',745,512,50],['ki',850,518,56],['mc',714,590,46],['mc',850,588,46],['ba',428,582,46],['bo',590,600,46,'#8fd4ff'],['silo',254,612,40]];
const SEQ=[0,1,2,3,4,3,2,1],king=makeBoss(I,M);
const explode=(x,y,s,d,tox)=>{if(d<0||d>2.1)return;const u=1-exp(-d*9);glow(x,y,(tox?130:250)*s,tox?'#9dff3aff':'#ffb045ff',(tox?.6:1.1)*(1-cl(d/.5)));spr('ex3',x,y-36*d*s,s*(.8+.75*u+.3*d),.8*E(.35,.6,d)*(1-E(1.2,2.1,d)),d*.2);spr('ex2',x,y-16*d*s,s*(.5+.75*u+.15*d),E(.12,.28,d)*(1-E(.55,1.05,d)),-d*.3);spr('ex1',x,y,s*(.25+.95*u),1-E(.22,.45,d),d*.8);spr('ex0',x,y,s*(.7+2.4*d),1-E(.05,.17,d),.3);if(tox)for(let i=0;i<4;i++)spr('tox',x+(i-1.5)*40*u*s*2,y+6-22*d,s*(.6+.8*d),.75*(1-d/2.1),i)};
const bolt=(x,y,u,v,sd,w=1,col='#58c8ff')=>{const p=[x,y],n=7,l=hypot(u-x,v-y);for(let i=1;i<n;i++)p.push(mix(x,u,i/n)+(rnd(sd+i)-.5)*l*.16,mix(y,v,i/n)+(rnd(sd+i+30)-.5)*l*.16);p.push(u,v);stroke(p,col+'88',4.5*w);stroke(p,'#f4ffff',1.3*w)};
const limb=(n,A,B,P,Q,fl=1)=>{const m=M[n],ax=A[0]-m[0],ay=A[1]-m[1],bx=B[0]-m[0],by=B[1]-m[1];const dx=(bx-ax)*fl,dy=by-ay,L=hypot(dx,dy),s=hypot(Q[0]-P[0],Q[1]-P[1])/L,r=atan2(Q[1]-P[1],Q[0]-P[0])-atan2(dy,dx);c.save();c.translate(...P);c.rotate(r);c.scale(s*fl,s);c.drawImage(I[n],-ax,-ay);c.restore()};
// ---------- Boss drawing ----------
const wyrm=(u,L)=>{if(u<17.2)return;const dead=u-L.bo,N=9;const seg=k=>{const w=wy(dead>0?L.bo:u,k);return w};
 if(dead<0){const p=[];for(let k=0;k<26;k++){const w=seg(k);if(w[3]>-.6&&w[1]>G+4)p.push(w)}c.save();c.lineCap=c.lineJoin='round';c.globalAlpha=.75;for(let i=0;i<p.length;i++){c.beginPath();c.arc(p[i][0],p[i][1],34-i*.6,0,TAU);c.fillStyle='#1a0f0b';c.fill()}c.restore()}
 for(const x of[992,1248]){const q=E(17.2,18.2,u)*(x>1100?1:E(19.5,20.3,u));if(q>0)spr('mound',x,G+20,.36*q,1,0,.5,1)}
 for(let k=N;k>=0;k--){let[x,y,a,q]=seg(k*1.05);if(q<-.8&&dead<0)continue;let rot=atan2(-196*cos(a),128*sin(a))-PI;if(dead>0){const v=dead*(1+.2*k);x+=(rnd(k)-.5)*260*dead;y=min(G-14,y-120*dead*rnd(k+3)+330*dead*dead);rot+=dead*(rnd(k+5)-.5)*(y>G-16?1.5:5);if(dead>3.2)continue}
  // Tangent of the loop, art faces left.
  const t=rot;const s=(k==0?.46:k==N?.36:.43-.015*k);c.save();c.globalAlpha=dead>2.4?1-(dead-2.4)/.8:1;c.translate(x,y);c.rotate(t+(k?.0:.05*sin(u*9)));
  if(k==0){const j=.16+.2*max(0,sin(u*5));c.save();c.translate(34,20);c.rotate(-j);c.scale(s*.8,s*.8);c.drawImage(I.wjaw,-232,-40);c.restore();c.save();c.scale(s,s);c.drawImage(I.whead,-200,-105);c.restore();glow(-.5,-.5,26,'#7dff3aff',.5)}
  else{const n=k==N?'wtail':k%2?'wseg':'wseg2',i=I[n];c.save();if(k==N){c.scale(-s,s);c.drawImage(i,-190,-92)}else{c.scale(s,s);c.drawImage(i,-i.width/2,-i.height/2)}c.restore()}c.restore()}
 if(dead<0)for(const[x,o]of[[1248,0],[992,2.05]])for(let i=0;i<9;i++){const a=17.6+5.2*(i+.62)-3.2+o,d=u-a;if(d>0&&d<1.1&&a>17.5){spr('dirt',x,G+14,.34+.4*d,1-d/1.1,0,.5,1);for(const q of[-1,1])spr('sm0',x+q*(20+90*d),G-8-22*d,.16+.35*d,.5*(1-d/1.1),d*q)}}};
const exca=(u,L)=>{if(u<18||u>L.bo+3.6)return;const dead=u-L.bo,x=exX(min(u,L.bo)),s=.72,mv=u<24.5?1:0,j=(1+2*mv)*.5*sin(u*47);const h=EXHIT.map(a=>{const d=u-a;return d<-1.3?0:d<-.2?E(-1.3,-.35,d):d<0?1-(1+d/.2)**2*2:d<.45?-1:-1+E(.45,1.3,d)}).find(v=>v)||0;
 c.save();c.globalAlpha=dead>2.6?1-(dead-2.6):1;const tilt=dead>0?-.1*E(0,.8,dead):-.04*max(0,h)+.03*min(0,h);c.translate(x,G+6+(dead>0?8*E(0,.8,dead):0));c.rotate(tilt);
 c.save();c.globalAlpha*=.4;c.beginPath();c.ellipse(0,2,125,7,0,0,TAU);c.fillStyle='#0b0706';c.fill();c.restore();
 for(let i=0;i<7;i++){const q=(u*.6+i/7)%1;spr('sm1',66+40*q,-168-80*q,.1+.3*q,.6*(1-q),i+q)}
 c.save();c.scale(s,s);c.drawImage(I.etrack,-165,-110);c.restore();
 // Body rides on the tracks.
 c.save();c.translate(0,j*.6);c.scale(s*.92,s*.92);c.drawImage(I.ebody,-200,-318);c.restore();
 glow(-70+0,-120+j*.6,22,'#ff2a1aff',.8+.2*sin(u*13));glow(-98,-121,20,'#ff2a1aff',.8);
 const P=[-8,-128+j*.6],a1=-2.35+.35*max(0,h)*1.1-.55*max(0,-h)+.05*sin(u*2)+(dead>0?-.5*E(0,.7,dead):0),L1=118,Q=[P[0]+L1*cos(a1),P[1]+L1*sin(a1)],a2=a1-1.25+.75*max(0,h)-.1*max(0,-h)+(dead>0?.2*E(0,.7,dead):0),L2=96,R=[Q[0]+L2*cos(a2),Q[1]+L2*sin(a2)];
 limb('estick',[1092,215],[1310,212],Q,R,-1);limb('eboom',[735,211],[958,205],P,Q,-1);
 c.save();c.translate(...R);c.rotate(a2+PI/2-.5+.6*max(0,h));c.scale(.46,.46);c.drawImage(I.ebucket,-205,-40);c.restore();
 c.save();c.translate(-112,-34);c.rotate(-u*16);c.scale(.27,.27);c.drawImage(I.esaw,-145,-145);c.restore();
 c.restore();
 if(dead<0&&u>25)for(let i=0;i<16;i++){const q=(u*2.4+i/16)%1,a=-PI*.95+rnd(i+floor(u*2.4+i/16)*3)*1.1,v=70+70*rnd(i);const X=x-140+v*q*cos(a),Y=G-30+v*q*sin(a)+80*q*q;stroke([X,Y,X-6*cos(a),Y-6*sin(a)],q<.5?'#fff3c0':'#ff9a3a',1.5,1-q)}
 EXHIT.forEach(a=>{const d=u-a;if(d>0&&d<1.1){spr('dirt',x-196,G+10,.32+.35*d,1-d/1.1,0,.5,1);for(const q of[-1,1])spr('sm0',x-196+q*(20+90*d),G-8-20*d,.16+.35*d,.5*(1-d/1.1),d*q)}})};
const spider=(u,L)=>{if(u<18||u>L.bo+3.8)return;const dead=u-L.bo,uu=min(u,L.bo),x=spX(uu),s=.5,h=SPHIT.map(a=>{const d=u-a;return d<-1.2?0:d<-.18?E(-1.2,-.3,d):d<0?1-(1+d/.18)**2*1.7:d<.3?-.7:-.7+.7*E(.3,1,d)}).find(v=>v)||0,fall=dead>0?E(0,.7,dead):0;
 const by=G-118+5*sin(uu*3)-26*max(0,h)+16*max(0,-h)+66*fall,tilt=-.02+.2*max(0,h)-.12*max(0,-h)-.1*fall;c.save();c.globalAlpha=dead>2.8?1-(dead-2.8):1;
 const C=Math.cos(tilt),SN=Math.sin(tilt),pt=(q,w)=>[x+q*C-w*SN,by+q*SN+w*C];
 const leg=(i,far)=>{const hip=pt([-14,16,42][i]+(far?10:0),(far?14:26)),home=x+[-150,60,185][i]*(far?.82:1)+(far?14:0),ph=((uu*.95+i*.33+(far?.5:0))%1+1)%1,w=u<25?1:.35,st=ph<.35?sin(ph/.35*PI):0,sw=(ph<.35?mix(1,-1,ph/.35):mix(-1,1,(ph-.35)/.65))*26*w*-1;let f=[home-sw,G+3-st*30*w];
  if(i==0&&!far&&h){f=[home-30*max(0,h)-46*max(0,-h),G+3-150*max(0,h)]}if(fall){f=[f[0]+[-30,0,30][i]*fall,G+3]}
  const dir=i==0?-1:1,A=165,Bq=200,dx=f[0]-hip[0],dy=f[1]-hip[1],d=min(hypot(dx,dy),A+Bq-2),b=atan2(dy,dx),k=Math.acos(cl((A*A+d*d-Bq*Bq)/(2*A*d),-1,1)),a=b+(dir<0?k:-k),Kn=[hip[0]+A*cos(a),hip[1]+A*sin(a)],d2=far?'D':'';
  limb('slow'+d2,[505,445],[958,568],Kn,f,dir);limb('sup'+d2,[65,520],[390,465],hip,Kn,dir)};
 M.supD??=M.sup;for(const i of[2,1,0])leg(i,1);
 c.save();c.translate(...pt(62,-6));c.rotate(tilt-.12+.05*sin(uu*2.2)+(.25*max(0,-h)));const pu=1+.02*sin(uu*5);c.scale(s*pu,s*pu);c.drawImage(I.sabd,-30,-235);c.restore();glow(...pt(140,-50),80,'#7dff3a88',.5+.3*sin(uu*4));
 for(const i of[2,1])leg(i,0);
 c.save();c.translate(x,by);c.rotate(tilt);c.scale(s,s);c.drawImage(I.sbody,-260,-190);c.restore();glow(...pt(-76,-18),40,'#7dff3aff',.45+.25*max(0,h));leg(0,0);c.restore();
 SPHIT.forEach((a,q)=>{const d=u-a;if(d>0&&d<1){spr('dirt',x-196,G+10,.25+.3*d,1-d,0,.5,1)}for(let i=0;i<3;i++){const e=d-.15-i*.12,X0=x+110-30*i,X1=1120-i*38;if(e>0&&e<2.1&&dead<0){const t=cl(e/.75),X=mix(X0,X1,t),Y=mix(G-150,G+6,t)-70*sin(t*PI);if(e<1.6)spr('segg',X,Y,.15*(1+.12*sin(e*20)*(t>=1?1:0)),1,(1-t)*-5,.5,1);else spr('tox',X,Y-14,.15+.4*(e-1.6),1-(e-1.6)/.5)}}})};
const theKing=(t,L)=>{if(t<18.6)return;const[f,l]=feetK(t),bx=(f[0]+f[1])/2+10,s=.345,land=STEP.reduce((m,[a])=>{const d=t-a-.75;return d>0&&d<.5?m+exp(-d*8)*26:m},0);
 const slam=a=>{const d=t-a;return d<-1?0:d<-.22?E(-1,-.28,d):d<0?1-(1+d/.22)**2*2:d<.35?-1:-1+E(.35,.95,d)},sl=SLAM.map(slam).find(v=>v)||0,gr=GR.reduce((m,[a,b])=>max(m,E(a-.5,a,t)*(1-E(b,b+.4,t))),0),ko=E(BIG,BIG+.22,t),dn=.35*E(60,66,t);
 const hurt=sims[12].P.reduce((m,p)=>{const d=t-p.t;return d>0&&d<.5&&p.y<220?max(m,.06*exp(-d*7)):m},0);
 const roar=max(E(23.4,23.8,t)*(1-E(25,25.4,t)),SLAM.reduce((m,a)=>max(m,E(a+.1,a+.25,t)*(1-E(a+.7,a+1,t))),0),.12+.1*sin(t*5),E(67.5,68,t)),jit=gr*sin(t*95)*3;
 if(t<BIG+.9){c.save();c.globalAlpha=.4;c.beginPath();c.ellipse(bx,G+7,96,7,0,0,TAU);c.fillStyle='#0b0706';c.fill();c.restore();
  for(let i=0;i<6;i++){const u=(t*.5+i/6)%1;spr('sm1',bx+62+30*u,78-95*u,.12+.3*u,.5*(1-u),i+u)}
  king(c,{x:bx+gr*-14+jit*.5,y:G+6,s,hip:448-land-30*max(0,-sl)-20*gr-60*dn+3*sin(t*2.4),lean:-.06+.14*max(0,sl)-.2*max(0,-sl)-.12*gr+hurt+.34*ko-.1*dn+.015*sin(t*2.4),head:.02-.22*max(0,sl)+.12*max(0,-sl)+hurt*.8+.5*ko+.35*E(67.2,67.8,t)*(1-ko)+.03*sin(t*2.1),jaw:.62*roar,armN:.1+.12*sin(t*2.4)+.3*gr-.3*ko+.1*(l[0]-l[1])*.06,elN:.1+.28*gr+jit*.01-.2*ko,armF:.5+1.5*max(0,sl)+.35*max(0,-sl)+.7*ko+.06*sin(t*2.4+1),elF:.45+.35*max(0,sl)+.1*max(0,-sl)+.5*ko,feet:[[(f[0]-bx)/s,l[0]/s],[(f[1]-bx)/s,l[1]/s]]});
  glow(bx-58,72,40,'#7dff3a77',.3+.35*roar)}
 else{const d=t-BIG-.9+.5;[['torso',-10,150,.2],['head',-70,250,-1.2],['claw',-150,170,2.2],['drill',70,120,-1.6],['thigh',20,60,1.1],['leg',-40,50,-.7],['jaw',-110,260,2.8],['arm',60,200,1.9]].forEach(([n,vx,vy,w],i)=>{const flo=G+6-(n=='torso'?38:n=='head'?34:18),y=150+i*12-vy*d+300*d*d,q=y>flo,tq=q?(vy+sqrt(vy*vy+1200*(flo-150-i*12)))/600:d;const X=bx-20+vx*min(d,tq)*.8,R=w*min(d,tq);spr(n,X,q?flo:y,s,1,R)})}
 STEP.forEach(([a,k],i)=>{const d=t-a-.75;if(d>0&&d<.9){const x=(k?[1298,1186]:[1347,1229])[i>1?1:0]-14;spr('dirt',x,G+14,.26+.3*d,1-d/.9,0,.5,1);for(const q of[-1,1])spr('sm0',x+q*(20+110*d),G-4-16*d,.12+.3*d,.45*(1-d/.9),d*q)}})};
// ---------- Camera ----------
const camOf=L=>L.cam??=(()=>{const n=L.n,zw=[1.62,1.55,1.4,1.2,1.12,1.1,1.06,1.06,1.04,1.04,1.03,1.02][n-1],W=[650,[262,272,300,322,330,332,345,345,352,352,355,358][n-1],zw],s=sim(L),k=[[0,...W],[2.2,...W]];
 const Rr=[min(1000,(s.eR+650)/2+70),262,min(1.62,zw+.42)],Lf=[max(340,(s.eL+650)/2-70),262,min(1.62,zw+.42)],zo=n<3?1.62:1.5;
 L.add.forEach((a,i)=>{const t=3+2*i;k.push([t,a[2],a[3],zo],[t+1.35,a[2],a[3],zo+.05])});k.push([L.b+1,...W]);
 const tR=[1090,452,1.5],tL=[262,470,1.5],dr=(p,t)=>[p[0]+10*sin(t),p[1],p[2]*1.03];
 let shots=n<3?[Rr,W]:n<5?[W,Rr,tR,Lf]:[W,Rr,n>5?tR:tL,Lf,[655,230,1.5],n>7?tL:W];
 if(L.boss){const B=n==12?[[930,215,1.34],W,[1010,212,1.36],[900,230,1.32],W]:[[980,250,1.42],W,[1040,262,1.5],[900,250,1.28]];let t=L.b+1,i=0;while(t<L.bi-2){const q=shots[i++%shots.length];k.push([t+1.1,...q],[t+4.6,...dr(q,t)]);t+=5}t=max(t,L.bi-.6);i=0;while(t<(n==12?64:L.bo-4)){const q=B[i++%B.length];k.push([t+1.1,...q],[t+5.6,...dr(q,t)]);t+=6.1}
  if(n==12)k.push([65,420,400,1.3],[67,330,380,1.35],[68.6,470,260,1.12],[69.7,900,240,1.2],[71.2,940,230,1.25],[74,900,250,1.2],[77.5,...W],[90,...W]);else k.push([L.bo-2.6,1000,250,1.45],[L.bo+1.4,1010,250,1.5],[L.bo+3.4,...W])}
 else{let t=L.b+1,i=0;while(t<L.warnAt-2){const q=shots[i++%shots.length];k.push([t+1.1,...q],[t+5,...dr(q,t)]);t+=5.4}k.push([L.warnAt+.6,...W],[L.warnAt+4,...dr(W,0)],[L.warnAt+5.4,...Rr],[L.sec,Rr[0]-40,Rr[1],Rr[2]*1.05])}
 return k.sort((a,b)=>a[0]-b[0])})();
// ---------- The crew: every country has a job and keeps moving ----------
const BR=14,FL=[404,482,557,634],ROWOF=y=>y<440?0:y<520?1:y<600?2:3,DEEP=[414,496,574,652];
const JOB={it:['ammo','fix'],id:['ammo','ammo','fix'],pl:['ammo','fix'],eg:['food'],co:['medic'],se:['work','ammo'],de:['work','fix'],jp:['work','visit'],in:['work','visit'],mx:['work','veg'],ng:['work','fix'],th:['work','ammo'],sa:['work','visit']};
const ACT={se:'hammer',de:'pedal',jp:'radar',in:'radar',mx:'water',ng:'drill',th:'fix',sa:'radar',it:'fix',id:'sort',pl:'sort',eg:'cook',co:'heal'};
const pathPos=(P,d)=>{for(let i=1;i<P.length;i++){const[a,b]=[P[i-1],P[i]],v=a[0]==b[0]?78:110,l=hypot(b[0]-a[0],b[1]-a[1])/v;if(d<=l){const k=l?d/l:1;return[mix(a[0],b[0],k),mix(a[1],b[1],k),a[0]==b[0]&&a[1]!=b[1],b[0]>a[0]?1:b[0]<a[0]?-1:0]}d-=l}const e=P.at(-1);return[e[0],e[1],0,0]};
const pathLen=P=>{let t=0;for(let i=1;i<P.length;i++){const[a,b]=[P[i-1],P[i]];t+=hypot(b[0]-a[0],b[1]-a[1])/(a[0]==b[0]?78:110)}return t};
const prop=(k,x,y,u,i)=>{c.save();c.translate(x,y);c.scale(1.55,1.55);c.translate(-x,-y);c.lineWidth=1.4;c.strokeStyle='#17100e';
 if(k=='ammo'){c.fillStyle='#6f7a3c';c.fillRect(x-7,y-6,14,9);c.strokeRect(x-7,y-6,14,9);c.fillStyle='#e8c24a';c.fillRect(x-4,y-3,8,2)}
 else if(k=='food'){c.beginPath();c.arc(x,y-2,6,0,PI);c.fillStyle='#c98a4a';c.fill();c.stroke();for(let m=0;m<2;m++){const v=(u*1.5+m/2)%1;c.globalAlpha=.6*(1-v);c.fillStyle='#fff';c.fillRect(x-3+m*4,y-6-8*v,1.6,3)}}
 else if(k=='medic'){c.fillStyle='#f4f0e6';c.fillRect(x-7,y-7,14,10);c.strokeRect(x-7,y-7,14,10);c.fillStyle='#d9372b';c.fillRect(x-1.5,y-6,3,8);c.fillRect(x-5,y-3.5,10,3)}
 else if(k=='veg'){c.fillStyle='#8a5a2b';c.fillRect(x-7,y-4,14,7);c.strokeRect(x-7,y-4,14,7);for(const q of[-4,0,4]){c.beginPath();c.arc(x+q,y-5,2.6,0,TAU);c.fillStyle=q?'#6fbf3a':'#e0502b';c.fill()}}
 c.restore()};
const sparks=(x,y,u,sd,col='#ffd27a')=>{glow(x,y,16,'#ffb84aff',.5+.4*sin(u*40+sd));for(let m=0;m<6;m++){const v=(u*3+m/6)%1,a=-PI*.9+rnd(m+floor(u*3+m/6)*5+sd)*PI*.8;stroke([x+16*v*cos(a),y+16*v*sin(a)+10*v*v,x+12*v*cos(a),y+12*v*sin(a)+8*v*v],col,1.2,1-v)}};
const say=(x,y,txt,col,a)=>{if((kit&&!kit.settings.speech)||a<=0||!txt)return;c.save();c.globalAlpha=a;c.font='15px anton,antonx';const w=c.measureText(txt).width+14;c.beginPath();c.roundRect(x-w/2,y-20,w,20,7);c.moveTo(x-4,y);c.lineTo(x,y+6);c.lineTo(x+4,y);c.fillStyle='#fffdf2';c.strokeStyle='#17100e';c.lineWidth=2.2;c.stroke();c.fill();c.fillStyle=col;c.textAlign='center';c.fillText(txt,x,y-4.5);c.restore()};
const evOf=(L,s)=>L.ev2??=(()=>{const n=L.n,E=[];
 s.Q.filter(q=>q[1]>=10&&q[0]>L.b).forEach(([a])=>{const open=OPEN.slice(0,n).flat().filter(k=>RG[k]&&!['dr','mc'].includes(k));if(!open.length)return;for(let m=0;m<(n>=7?2:1);m++){const k=open[floor(rnd(a*7+m+n)*open.length)],R=RG[k];E.push({k:'fire',a:a+.15,x:(R[0]+R[2])/2+(rnd(a+m)-.5)*50,row:ROWOF(R[1]+60),dur:3.2})}});
 {const open=OPEN.slice(0,n).flat().filter(k=>RG[k]&&!['dr','mc','H'].includes(k)),hv=s.Q.filter(q=>q[1]>=10&&q[0]>L.b+4).map(q=>q[0]),at=n>=3&&open.length>2?(hv.length?hv[0]+.1:L.warnAt+1.5):null;if(at!=null){const k=open[floor(rnd(n*13)*open.length)],R=RG[k];E.push({k:'fire',big:1,a:at,x:(R[0]+R[2])/2,w:R[2]-R[0],y0:R[1],y1:R[3],row:ROWOF(R[1]+60),dur:3})}if(n==12){const R=RG.F;E.push({k:'fire',big:1,a:SLAM[2]+.1,x:(R[0]+R[2])/2,w:R[2]-R[0],y0:R[1],y1:R[3],row:ROWOF(R[1]+60),dur:3})}}
 s.U.forEach(q=>E.push({k:'tunnel',q,a:q.b-4.6,b:q.b,row:ROWOF(q.T[2]),side:q.T[3]}));
 return E.sort((p,q)=>p.a-q.a)})();
const extinguisher=(x,y,dir,u,i,spray,fx)=>{c.save();c.translate(x+dir*12,y+2);c.scale(dir,1);c.rotate(-.12);
 // Tank, gauge, handle and hose.
 c.lineWidth=1.6;c.strokeStyle='#17100e';const g=c.createLinearGradient(-5,0,5,0);g.addColorStop(0,'#7a1410');g.addColorStop(.35,'#ff5a46');g.addColorStop(1,'#a3221a');c.fillStyle=g;c.beginPath();c.roundRect(-5,-8,10,20,4);c.fill();c.stroke();
 c.fillStyle='#e8e2d4';c.fillRect(-4,-1,8,5);c.strokeRect(-4,-1,8,5);c.fillStyle='#2a2a2a';c.fillRect(-2,-13,4,5);c.beginPath();c.arc(3.5,-10,2.2,0,TAU);c.fillStyle='#f4f0e6';c.fill();c.stroke();
 c.beginPath();c.moveTo(-2,-12);c.lineTo(-8,-15);c.lineTo(4,-15);c.lineWidth=2.2;c.stroke();
 c.beginPath();c.moveTo(2,-12);c.quadraticCurveTo(14,-14,16,-4);c.strokeStyle='#1a1a1a';c.lineWidth=2.4;c.stroke();c.fillStyle='#1a1a1a';c.fillRect(14,-6,6,4);c.restore();
 if(!spray)return;const nx=x+dir*32,ny=y-2,L=max(30,abs(fx-nx)+10);
 // Foam jet: a widening cone of white puffs that piles up on the fire.
 c.save();c.globalAlpha=.55;const cg=c.createLinearGradient(nx,0,nx+dir*L,0);cg.addColorStop(0,'#ffffffee');cg.addColorStop(1,'#ffffff00');c.fillStyle=cg;c.beginPath();c.moveTo(nx,ny-2);c.lineTo(nx+dir*L,ny-14);c.lineTo(nx+dir*L,ny+12);c.lineTo(nx,ny+2);c.fill();c.restore();
 for(let m=0;m<12;m++){const v=(u*2.6+m/12+rnd(m+i)*.2)%1;spr('foam',nx+dir*L*v,ny+(rnd(m*3+i)-.5)*26*v-4*sin(v*PI),.025+.08*v,.95*(1-v*.6),m+u)}
 for(let m=0;m<5;m++){const v=(u*1.2+m/5)%1;spr('foam',nx+dir*(L+6*(rnd(m)-.5)),ny-6-26*v,.06+.09*v,.6*(1-v),m)}};
const crew=(L,u,s,have,rooms,done)=>{const n=L.n,lv=done?n:n-1,deep=DEEP.filter(d=>d<=(SH[lv-1]||0)).length;
 const ext=[0,1,2,3].map(rw=>{let a=1e9,b=-1e9;for(const k of rooms){if(art&&['ba','bo'].includes(k)&&(n===12||n===11&&u>=31))continue;const R=RG[k];if(!R||ROWOF(R[1]+60)!=rw)continue;a=min(a,R[0]+16);b=max(b,R[2]-16)}if(rw==0&&rooms.includes('silo'))a=min(a,312);return a<b?[a,b]:null});
 const hits=s.Q.filter(q=>q[1]>=10).map(q=>q[0]),panic=hits.some(a=>u>a&&u<a+1.5),guns=have.filter(q=>GUN[q]&&!['vn','fr','au'].includes(q)).map(q=>GUN[q].x(n));
 const homes=have.filter(q=>ROOM[q]).map(q=>[q,ROOM[q][0],ROWOF(ROOM[q][1])]),ok=rw=>rw<deep&&ext[rw];
 const EV=evOf(L,s).map(e=>({...e})),RESP=new Map(),busy=new Set();
 for(const e of EV){if(u<e.a-.01||u>e.a+16)continue;const ty=FL[e.row]-BR;if(!ok(e.row))continue;const need=e.big?5:1,picks=[];
  for(let m=0;m<need;m++){const sp=[-1,1,-.5,.5,0][m],tx=e.k=='fire'?(e.big?e.x+sp*e.w*.36+(m%2?22:-22):e.x):(e.side>0?ext[e.row][1]-6:ext[e.row][0]+6),fx=e.big?e.x+sp*e.w*.3:e.x;
   let best=null;for(const[q,hx,hr]of homes){if(busy.has(q)||!ok(hr))continue;const hy=FL[hr]-BR,ln=655+(CC.indexOf(q)%2?8:-8),off=e.k=='fire'&&!e.big?(tx>(hy==ty?hx:655)?-26:26):0,P=hy==ty?[[hx,hy],[tx+off,ty]]:[[hx,hy],[ln,hy],[ln,ty],[tx+off,ty]],T=pathLen(P);if(e.k=='tunnel'&&T>2.5)continue;if(e.big&&T>5.5)continue;if(!best||T<best.T)best={q,P,T,fx}}
   if(!best)break;busy.add(best.q);picks.push(best)}
  if(!picks.length)continue;const last=Math.max(...picks.map(p=>p.T));e.arr=e.a+Math.min(...picks.map(p=>p.T));const end=e.k=='fire'?e.a+last+e.dur+(e.big?1:0):e.b+.3;e.done=e.k=='fire'?end:e.b;
  picks.forEach((p,m)=>RESP.set(p.q,{e,P:p.P,T:p.T,end,fx:p.fx,m}))}
 for(const e of EV){if(!e.big||u<e.a||!ok(e.row))continue;const end=e.done??e.a+8,arr=e.arr??e.a+8,f=u<arr?min(1,(u-e.a)/.6):1-cl((u-arr)/(end-arr)),y=FL[e.row]-4;if(u>end+1.5)continue;
  if(f>0){c.save();c.beginPath();c.rect(e.x-e.w/2,e.y0,e.w,e.y1-e.y0);c.clip();c.fillStyle=`rgba(40,14,6,${.45*f})`;c.fillRect(e.x-e.w/2,e.y0,e.w,e.y1-e.y0);glow(e.x,y-18,e.w*.7*f,'#ff6a20ff',.7*f);
   for(let m=0;m<11;m++){const v=(u*2.2+m/11+rnd(m)*.3)%1,xx=e.x+(m/10-.5)*e.w*.86;spr('ex1',xx,y-6-22*v*f,(.09+.07*(1-v))*f*(1+.3*sin(u*9+m)),(1-v)*.95,u*2+m)}
   for(let m=0;m<6;m++){const v=(u*.6+m/6)%1;spr('sm1',e.x+(m-2.5)*e.w*.15,e.y0+18-10*v,.08+.1*v,.75*f,m)}c.restore()}
  else{c.save();c.beginPath();c.rect(e.x-e.w/2,e.y0,e.w,e.y1-e.y0);c.clip();for(let m=0;m<5;m++){const v=cl(u-end);spr('sm0',e.x+(m-2)*e.w*.18,y-20-24*v,.08+.06*v,.7*(1-v),m)}c.restore()}}
 for(const e of EV){if(e.big||e.k!='fire'||u<e.a||!ok(e.row))continue;const end=e.done??e.a+5,arr=e.arr??e.a+5,f=u<arr?1:1-cl((u-arr)/(end-arr)),y=FL[e.row]-4;if(u>end+1)continue;
  if(f>0){glow(e.x,y-14,70*f,'#ff6a20ff',.55*f);for(let m=0;m<5;m++){const v=(u*2.4+m/5)%1;spr('ex1',e.x+(m-2)*9*f,y-6-16*v*f,(.07+.05*(1-v))*f,(1-v)*.95,u*2+m)}for(let m=0;m<4;m++){const v=(u*.8+m/4)%1;spr('sm1',e.x+(m-1.5)*8,y-22-40*v,.05+.08*v,.6*(1-v)*f,m)}}
  else{for(let m=0;m<3;m++){const v=cl(u-end);spr('sm0',e.x+(m-1)*12,y-18-20*v,.06+.05*v,.6*(1-v),m)}}}
 homes.forEach(([q,hx,hr],i)=>{const hy=FL[hr]-BR,ci=CC.indexOf(q),bi=L.add.findIndex(a=>a[0]==q),jn=bi>=0?cl((u-3-bi*2)/.35):1;if(jn<=0||art&&!done&&bi>=0&&u<4.78+2*bi)return;
  let x=hx,y=hy,dir=cos(u*.9+i)>0?1:-1,mode='idle',carry=null,vert=0;
  const start=(bi>=0?3+bi*2+1:L.b-1)+rnd(ci*3+n)*2.5,jobs=JOB[q]??['visit'];let t0=start,job='work',P=null,D=null,T=0,work=0,load=null,t=0;
  if(ok(hr))for(let k=0;k<80&&t0<=u;k++){const R=sd=>rnd(ci*31+k*17+n*5+sd);job=jobs[k%jobs.length];D=null;load=null;work=1;
   if(job=='ammo'&&guns.length){D=[guns[floor(R(1)*guns.length)]-(R(2)>.5?14:-14),G-BR,1];load='ammo'}
   else if(job=='fix'){const rc=hits.some(a=>a<t0&&a>t0-8);if(rc&&n>=2){D=[R(3)>.5?600:712,G-BR,1]}else{const o=homes.filter(h=>h[0]!=q&&ok(h[2]));const h=o[floor(R(4)*o.length)];if(h)D=[h[1]+(R(5)-.5)*40,FL[h[2]]-BR,0]}work=2.4}
   else if(job!='work'){const o=homes.filter(h=>h[0]!=q&&ok(h[2]));const h=o[floor(R(6)*o.length)];if(h){D=[h[1]+(R(7)>.5?16:-16),FL[h[2]]-BR,0];load=job=='visit'?null:job;work=job=='visit'?1.4:.9}}
   if(D&&D[2]&&n<2)D=null;
   const ln=655+(ci%2?8:-8);P=D?(D[1]==hy?[[hx,hy],[D[0],hy]]:[[hx,hy],[ln,hy],[ln,D[1]],[D[0],D[1]]]):null;T=P?pathLen(P):0;
   const dur=P?2*T+work+.6+1.4*R(8):2.2+2.4*R(9);if(u<t0+dur){t=u-t0;break}t0+=dur;P=null}
  if(P){if(t<T){const p=pathPos(P,t);[x,y,vert]=p;dir=p[3]||dir;mode='go';carry=load}else if(t<T+work){[x,y]=[D[0],D[1]];mode='job';if(job=='ammo'&&D[2])dir=1;if(job=='fix')carry='spark'}else if(t<2*T+work){const p=pathPos([...P].reverse(),t-T-work);[x,y,vert]=p;dir=p[3]||dir;mode='go'}}
  const rs=RESP.get(q);if(rs){const{e,P:RP,T:RT,end}=rs,tt=u-e.a;if(tt>=0&&tt<RT){const p=pathPos(RP,tt);[x,y,vert]=p;dir=p[3]||dir;mode='go';carry=null}else if(u<end){x=RP.at(-1)[0];y=RP.at(-1)[1];vert=0;mode='resp';dir=e.k=='fire'?(e.x>x?1:-1):e.side}else if(u<end+RT){const p=pathPos([...RP].reverse(),u-end);[x,y,vert]=p;dir=p[3]||dir;mode='go';carry=null}}
  if(mode=='idle'){const a=ACT[q];x=hx+(a=='pedal'||a=='radar'?0:16*sin(u*.8+i*2));if(a=='hammer'&&sin(u*3+i)>.4)mode='hammer'}
  if(mode=='resp'&&rs.e.big){dir=rs.fx>x?1:-1}
  else if(mode=='resp'){const e=rs.e;if(e.k=='fire'){}
   else{const Q=e.q,alive=Q.die.some(d=>d>u),thr=Q.mode=='nade'&&u>e.b-1.05;if(thr){const v=cl((u-(e.b-1.05))/.9),tx=Q.T[5]+Q.T[3]*(8+(Q.m-1)*12.5),gx=mix(x+dir*10,tx,v),gy=mix(y-8,Q.T[2]-12,v)-60*sin(v*PI);if(v<1){c.beginPath();c.arc(gx,gy,4,0,TAU);c.fillStyle='#3f4a2a';c.fill();c.strokeStyle='#17100e';c.lineWidth=1.3;c.stroke();glow(gx,gy-4,8,'#ffd27aff',.9*(sin(u*40)>0?1:.4))}}
   if(!thr&&alive){const fire=sin(u*22+i)>.2;stroke([x+dir*6,y,x+dir*20,y-1],'#3a3632',3.2);if(fire){spr('ex0',x+dir*24,y-1,.09,1,u*30);glow(x+dir*24,y-1,24,'#ffb84aff',.7);const v=(u*9)%1;stroke([x+dir*(26+60*v),y-1,x+dir*(40+60*v),y-1],'#fff0bd',1.4)}}}}
  if(panic&&mode!='go'&&mode!='resp'){x+=4*sin(u*38+i);dir=sin(u*7+i)>0?1:-1}
  const run=mode=='go'&&!vert,bob=run?abs(sin(u*14+i))*3.5:vert?0:mode=='idle'&&ACT[q]=='pedal'?abs(sin(u*16))*2:abs(sin(u*3+i))*1.1,j=s.Q.reduce((m,[a,p])=>{const d=u-a;return d>0&&d<.4&&p>8?max(m,9*sin(d/.4*PI)):m},0);
  const bx=x+(vert?2.5*sin(u*12+i):0),by=y-bob-j*rnd(ci+2),r=BR*(jn<1?.4+.6*jn+.25*sin(jn*PI):1);
  ball(q,bx,by,r,{look:vert?0:dir,rot:run?dir*.12:vert?.08*sin(u*12+i):0,sq:run?.05*sin(u*28+i):0});
  if(rs&&rs.e.k=='fire'&&(mode=='resp'||mode=='go'))extinguisher(bx,by,dir,u,i,mode=='resp',rs.e.big?rs.fx:rs.e.x);
  if(carry&&carry!='spark')prop(carry,bx,by-r-4,u,i);
  if(carry=='spark')sparks(bx+dir*13,by+2,u,ci);
  if(mode=='job'&&job=='ammo'&&t>0){prop('ammo',bx+dir*14,G-4,u,i)}
  if(mode=='idle'||mode=='hammer'){const a=ACT[q],ex=bx+dir*14;
   if(a=='hammer'){const sw=sin(u*9+i);stroke([bx+dir*6,by-4,bx+dir*(10+6*sw),by-12+10*max(0,sw)],'#cfc6b8',2.2);if(sw>.85)sparks(ex,by+6,u,ci,'#ff9a3a')}
   else if(a=='pedal')glow(bx,by,26,'#ffe06aff',.25+.25*abs(sin(u*16)));
   else if(a=='radar'){if(sin(u*1.6+i)>.6){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#7dffb0';c.globalAlpha=.7;c.lineWidth=1.2;c.beginPath();c.arc(ex+4,by-8,4+6*((u*2)%1),0,TAU);c.stroke();c.restore()}}
   else if(a=='water'){for(let m=0;m<4;m++){const v=(u*2+m/4)%1;c.fillStyle='#8fd4ff';c.globalAlpha=1-v;c.fillRect(ex+m*2-3,by-2+14*v,1.6,3);c.globalAlpha=1}}
   else if(a=='drill'&&sin(u*2+i)>0)sparks(ex,by+4,u,ci,'#ffcf7a');
   else if(a=='fix'&&sin(u*1.3+i)>.3)sparks(ex,by+3,u,ci);
   else if(a=='cook'){for(let m=0;m<3;m++){const v=(u*1.2+m/3)%1;spr('sm0',ex+3*sin(u+m),by-6-18*v,.02+.03*v,.5*(1-v),m)}}
   else if(a=='heal'&&sin(u*2+i)>.5){c.fillStyle='#ff5a4a';c.globalAlpha=.8;c.font='bold 12px sans-serif';c.fillText('+',ex,by-12-6*((u*2)%1));c.globalAlpha=1}}
  if(rs&&rs.e.k=='tunnel'&&rs.e.q.mode=='nade'&&u>rs.e.b-1.3&&u<rs.e.b-.3)say(bx,by-r-6,'GRENADE!','#3f5a1a',1);
  else if(rs){const d=u-rs.e.a;if(d>0&&d<1.8)say(bx,by-r-6,rs.e.big?(rs.m==0?'BIG FIRE!':['HELP!','COMING!','WATER!','HURRY!'][rs.m-1]):rs.e.k=='fire'?'FIRE!':'TUNNEL!',rs.e.k=='fire'?'#d9372b':'#b05a10',1-E(1.3,1.6,d))}
  else if(mode=='go'&&carry&&t<.9){say(bx,by-r-22,{ammo:'AMMO!',food:'FOOD!',medic:'MEDIC!',veg:'VEGGIES!'}[carry],carry=='ammo'?'#3a5a1a':'#7a3a1a',1-E(.7,.9,t))}
  else if(mode=='job'&&job=='fix'&&t<T+.8)say(bx,by-r-6,'FIX IT!','#1a4a7a',1);
  if(panic&&mode!='go'&&mode!='resp'&&sin(u*6+i)>0)text('!',bx+6,by-r-4,16,'#ff5040',{o:3})});
 // The country at the gate hands out ammo crates as they arrive.
};
// ---------- One frame of one level ----------
const frame=(L,u,o={})=>{const n=L.n,s=sim(L),day=L.sky=='day',nt=L.sky=='night';
 if(art){
  art.begin(u);
  if(art.stage(L,u,o.hud===0))return;
  if(!o.cam)o.cam=art.camera(L,u);
 }
 const k=camOf(L);let cx=o.cam?o.cam[0]:key(u,k,1),cy=o.cam?o.cam[1]:key(u,k,2),z=o.cam?o.cam[2]:key(u,k,3),sx=0,sy=0;for(const[a,p]of s.Q){const d=u-a;if(d>=0&&d<.9){const q=p*exp(-d*6.5);sx+=q*sin(d*71+a)*.55;sy+=q*cos(d*83+a)}}z*=1.012;
 if(!o.cam)for(const e of evOf(L,s))if(e.big&&u>e.a-.5&&u<e.a+9.5){const g=E(e.a+.2,e.a+1.1,u)*(1-E(e.a+7.6,e.a+8.6,u));cx=mix(cx,e.x,g);cy=mix(cy,(e.y0+e.y1)/2-6,g);z=mix(z,2.05,g)}
 const vw=1344/z,vh=756/z;cx=cl(cx+sx*.6,vw/2,1344-vw/2);cy=cl(cy+sy*.6,vh/2,756-vh/2);const SC=1920/1344*z,x0=cx-vw/2,y0=cy-vh/2;
 ST(SC,0,0,SC,960-cx*SC,540-cy*SC);const done=u>=L.b-.4,bg=baseOf(done?n:n-1||0,L.sky);
 c.drawImage(bg,x0*2,y0*2,vw*2,vh*2,x0,y0,vw,vh);
 if(!nt&&!art)for(const p of[0,.5]){const q=(u/26+p)%1;c.globalAlpha=sin(q*PI)**2*.9;c.drawImage(clouds(L.sky),0,0,1344,170,(q-.5)*46-16,0,1376,172)}c.globalAlpha=1;
 if(nt)for(let i=0;i<26;i++){const a=.5+.5*sin(u*2+i*3);c.fillStyle='rgba(255,255,255,'+a*.7+')';c.fillRect(rnd(i+3)*1344,rnd(i+80)*130,1.3,1.3)}
 const st=L.sky=='storm',fl=st?[5.5,14.2,23.1,31,40.4,48,57.3].reduce((m,a)=>{const d=u-a;return d>0&&d<.5?max(m,(d<.08||d>.14)?1-d*2:.2):m},0):0;
 if(fl){glow(300+rnd(floor(u))*700,70,520,'#cfeeffff',fl*.5);if(fl>.4)bolt(260+rnd(floor(u)+5)*760,0,230+rnd(floor(u)+5)*800,232,floor(u*12),1.3,'#b8d8ff')}
 for(const[x,q]of[[130,0],[345,3],[1015,6],[1262,9]])for(let i=0;i<6;i++){const v=(u*.075+i/6+rnd(q))%1;spr(i%2?'ex3':'sm1',x+70*v*v+8*sin(i+u*.5),268-170*v,.16+.42*v,(nt?.3:.5)*(1-v)*E(0,.12,v),i+v)}
 for(const[x,y]of[[130,276],[1015,274]])glow(x,y,46,'#ff7a20aa',.6+.2*sin(u*11+x));
 // New rooms are dug out and bolted in during the first seconds.
 const bt=i=>2.5+i*2;
 if(!done)OPEN[n-1].forEach((q,i)=>{const r=RG[q]??[195,322,350,652],g=E(bt(OPEN[n-1].length>1&&(art||L.add.length<3)?i:0)+.1,bt(i)+1.7,u);if(g<=0)return;const to=r[0]<640?r[2]-(r[2]-r[0])*g:r[0],w=(r[2]-r[0])*g;c.save();c.beginPath();c.rect(to,r[1],w,r[3]-r[1]);c.clip();c.drawImage(baseOf(n,L.sky),r[0]*2,r[1]*2,(r[2]-r[0])*2,(r[3]-r[1])*2,r[0],r[1],r[2]-r[0],r[3]-r[1]);c.restore();const e=r[0]<640?to:to+w;if(g<1){for(let m=0;m<6;m++){const v=(u*2.2+m/6)%1;spr('sm0',e+(rnd(m)-.5)*16,r[1]+rnd(m+4)*(r[3]-r[1])-20*v,.08+.2*v,.8*(1-v),m+v)}glow(e,(r[1]+r[3])/2,60,'#ffd27aff',.6+.4*sin(u*60));for(let m=0;m<10;m++){const v=(u*3+m/10)%1,a=rnd(m+floor(u*3+m/10)*7)*TAU;stroke([e+60*v*cos(a),(r[1]+r[3])/2+60*v*sin(a)+40*v*v,e+50*v*cos(a),(r[1]+r[3])/2+50*v*sin(a)+36*v*v],'#ffd27a',1.4,1-v)}}});
 if(!done&&SH[n-1]>(SH[n-2]??0)){const a=SH[n-2]||320,b=SH[n-1],g=E(2.3,3.9,u);if(g>0){c.drawImage(baseOf(n,L.sky),1252,a*2-26,116,(b-a)*2*g+26,626,a-13,58,(b-a)*g+13)}}
 if(n==1){const g=E(1.9,3,u);if(g>0){c.save();c.beginPath();c.rect(560,320,200,76*g);c.clip();c.drawImage(pit,575,322,150,75);c.restore();glow(648,350,40,'#ffd28a66',.5*g)}}
 // Tunnels open as the first diggers arrive.
 for(const q of s.U)if(q.first&&u>q.a){const T=q.T,g=E(q.a,q.a+6.5,u),w=(T[1]-T[0])*g,xx=T[3]>0?T[1]-w:T[0];c.save();c.beginPath();c.rect(xx,T[2]-70,w,90);c.clip();c.drawImage(baseOf(n,L.sky,1),T[0]*2,(T[2]-70)*2,(T[1]-T[0])*2,180,T[0],T[2]-70,T[1]-T[0],90);c.restore()}
 const have=L.old.concat(L.add.filter((a,i)=>u>3+i*2).map(a=>a[0])),H=k=>have.includes(k),rooms=OPEN.slice(0,done?n:n-1).flat();
 const black=n==5?E(.4,.5,u)*(1-E(7.2,7.6,u))+(u>7.2&&u<8.4&&sin(u*40)>0?.5:0):0;
 for(const[q,x,y,r,col]of LAMPS)if(rooms.includes(q)){const hit=s.Q.some(([a,p])=>p>9&&u>a&&u<a+.5);glow(x,y,r,(col??'#ffd28a')+'66',(.35+.1*sin(u*3+x)+.08*sin(u*17+x*3))*(hit&&sin(u*60+x)>0?.1:1)*(1-black))}
 if(black>0){c.fillStyle=`rgba(4,5,14,${.72*min(1,black)})`;c.fillRect(0,322,1344,434)}
 for(const q of s.U){const T=q.T,d=u-Math.max(...q.die);if(u<q.a||d>1.1)continue;c.save();c.beginPath();c.rect(T[0],T[2]-64,T[1]-T[0],76);c.clip();for(let i=0;i<q.m;i++){const di=q.die[i],dd=u-di,goal=T[5]+T[3]*(8+i*25),from=T[3]>0?1362+i*24:-18-i*24,v=34+3*rnd(i+q.g);let x=T[3]>0?max(goal,from-v*(u-q.a)):min(goal,from+v*(u-q.a)),y=T[2]+1,a=1,rot=0;const still=abs(x-goal)<1,rat=i==q.m-1&&q.g%2;if(dd>1.1)continue;if(dd>0){const k=q.mode=='nade'?1:.45;x=(T[3]>0?max(goal,from-v*(di-q.a)):min(goal,from+v*(di-q.a)))+T[3]*(40+60*rnd(i))*dd*k;y-=(90*rnd(i+4)*k+20)*dd-160*dd*dd;y=min(y,T[2]+1);rot=T[3]*min(dd,.45)*(q.mode=='nade'?13:3.5);a=1-E(.7,1.1,dd);if(q.mode=='shot'&&dd<.12){spr('ex0',x,T[2]-16,.09,1-dd/.12,dd*30);glow(x,T[2]-16,22,'#ffb84aff',.8)}}const nm=rat?'rat':i%3<2?'dig'+(still?(sin(u*8+i*2)>0?0:1):0):'z0'+SEQ[floor(u*8+i)%8];spr(dd>0&&q.mode=='nade'?'B'+nm:nm,x,y+(still?0:abs(sin(u*8+i))*-1.5),rat?.15:.185,a,rot,AX[nm],1,T[3])}c.restore()}
 if(H('ng')&&n>=10){const j=sin(u*40)*.8;glow(1128,608,50,'#ffb84aff',.25+.2*sin(u*31));for(let i=0;i<7;i++){const v=(u*1.8+i/7)%1;spr('dirt',1158+12*v,628,.05+.09*v,(1-v)*.8,PI/2*.6,.5,1)}}
 if(art){art.action(L,u,s,have,rooms);art.build(L,u)}
 crew(L,u,s,have,rooms,done);
 // Surface structures.
 const put=(q,a=1,dy=0)=>{const m=M[q];c.save();c.globalAlpha=a;c.drawImage(I[q],m[0],m[1]+dy);c.restore()},rise=(i)=>{const g=cl((u-3-i*2)/.5);return g<=0?0:1+.18*sin(g*PI)*(1-g)-(1-g)**2};
 if(art&&n===6&&u<=3)art.twin(u,null);if(n>=3)put('fence');if(n>=2)put('fence2');
 if(n==1){const g=rise(0);if(g>0)spr('hut',650,G+10,.42*g,1,0,.5,1)}
 if(n>=2&&(n>2||u>2.3))put('gate',1,n==2?60*(1-E(2.3,3,u)):0);
 if(H('fr')){const i=L.add.findIndex(a=>a[0]=='fr'),g=i<0?1:rise(i);c.save();c.translate(465,G);c.scale(1,g);c.translate(-465,-G);put('tower');c.restore();ball('fr',474,G-113,10,{look:-1});const a=PI+.02+.2*sin(u*.6),X=434,Y=188;c.save();c.globalCompositeOperation='lighter';const gr=c.createRadialGradient(X,Y,4,X,Y,330);gr.addColorStop(0,'#fff4c8'+(nt?'88':'44'));gr.addColorStop(1,'#fff4c800');c.fillStyle=gr;c.beginPath();c.moveTo(X,Y);c.arc(X,Y,330,a-.42,a-.2);c.fill();c.restore();glow(X,Y,34,'#fff4c8ff',.8)}
 if(n>=12&&u>2.4){const op=E(65.2,66.2,u)*(1-E(74,75,u));c.save();const m=M.hatch;c.drawImage(I.hatch,0,0,61,40,m[0]-38*op,m[1],61,40);c.drawImage(I.hatch,61,0,61,40,m[0]+61+38*op,m[1],61,40);c.restore();if(u<66.5&&done){const m=M.rocket;put('rocket')}}
 // Zombies behind, boss, zombies in front.
 const zom=z=>{if(u<z.born)return;const d=u-z.die;if(d>1.1)return;let x=s.X(z,min(u,z.die)),y=G+3+z.dy,a=1,rot=0;const still=abs(x-z.edge)<1&&d<0,wk=u*(still?5:z.v/5.2)+z.ph;let nm,ay=1,s0=z.s;
   if(z.k=='w')nm='z'+z.look+SEQ[floor(wk)%8];else if(z.k=='B')nm='br'+(floor(wk*.8)%2);else if(z.k=='c')nm='cr'+(floor(wk*.6)%2);else if(z.k=='b')nm='ba'+(floor(wk*.6)%2);else if(z.k=='t')nm='bat'+(floor(u*9+z.ph)%2);else if(z.k=='r')nm='rat';else nm='sbaby';
   if(z.k=='t'){y=s.Y(z,min(u,z.die));ay=.5}if(z.k=='r'||z.k=='s')y-=abs(sin(wk*1.4))*4;if(z.k=='B'||z.k=='c'||z.k=='b')y-=abs(sin(wk*1.3))*1.4;
   let P='';if(d>0){const h=z.how;if(h=='ice'&&d<.55)P='I';else{const e=h=='ice'?d-.55:d;if(h=='ice'){if(e>.35)return;for(let i=0;i<7;i++){const q=rnd(z.i+i)*TAU;c.fillStyle='#c9f6ff';c.globalAlpha=1-e/.35;c.fillRect(x+70*e*cos(q),y-22+70*e*sin(q)+90*e*e,4,3)}c.globalAlpha=1;return}
     if(h=='burn'||h=='zap')P='B';const b=h=='boom'?1.7:1;if(h=='burn'){rot=z.side*E(.2,.8,e)*1.4;a=1-E(.8,1.1,e);spr('ex1',x,y-20,.1+.04*sin(u*30),.9*(1-e),u*3)}else{x+=z.side*(60+90*z.sp)*e*b;y-=130*e*(.5+z.sp)*b-230*e*e;rot=z.side*e*(4+5*z.sp);a=1-E(.6,.95,e);ay=.5;if(z.k!='t')y-=22}}if(a<=0)return}
   else if(still&&z.k!='t'){x-=z.side*2*max(0,sin(u*9+z.ph));}
   spr(P+nm,x,y,s0,a,rot,AX[nm]??.5,ay,z.side);if(d>0&&d<.14&&z.how=='shot')spr('ex0',x,y-(ay==1?22:0),.11,1-d/.14)};
 c.save();const vis=s.Z.filter(z=>u>=z.born&&u<z.die+1.1&&abs(s.X(z,min(u,z.die))-cx)<vw/2+70);for(const z of vis)if(z.dy<2)zom(z);
 if(L.boss=='wyrm')wyrm(u,L);if(L.boss=='exc')exca(u,L);if(L.boss=='spider')spider(u,L);if(L.boss=='king')theKing(u,L);
 for(const z of vis)if(z.dy>=2)zom(z);c.restore();
 // Guns.
 const last={};for(const q of s.S){if(q.t>u)break;last[q.c]=q}
 const mz={};
 for(const q of have){if(!GUN[q])continue;const g=GUN[q],X=g.x(n),bi=L.add.findIndex(a=>a[0]==q),r=bi<0?1:rise(bi);if(r<=0)continue;const l=last[q],d=l?u-l.t:9,dir=g.s||(l&&l.x<X&&d<2?-1:1),i=CC.indexOf(q),bob=sin(u*5+i)*1.1,kick=d<.3?exp(-d*14):0;const gy=G+5;
  if(q=='vn'){const y=(art&&n===6?mix(G-76,G-124,E(.68,3.1,u)):g.y(n))+bob;const an=l&&d<1.6?atan2(l.y-y,abs(l.x-X)):.02;ball('vn',X-dir*5+(n>=6?-13:0),y,n<2?13:11.5,{look:dir});c.save();c.translate(X+(n>=6?-13:0)+dir*8,y+4);c.scale(dir,1);c.rotate(an);c.scale(.17,.17);c.drawImage(I.rifle,-70-kick*40,-40);c.restore();mz.vn=[X+(n>=6?-13:0)+dir*44,y+2+40*sin(an)];if(n==1&&r<1)0}
  else if(q=='fr'){mz.fr=[440,G-118]}
  else if(q=='us'||q=='br'){ball(q,X-dir*21,G-22+bob,11*r,{look:dir});spr('nest1',X-dir*kick*2,gy,.25*r,1,0,.5,.955,dir);mz[q]=[X+dir*40,G-30]}
  else if(q=='kr'){ball(q,X-26,G-9+bob,10.5*r,{look:1});spr('tesla',X,gy,.36*r,1,0,.5,1);mz.kr=[X,G-76];glow(X,G-74,30,'#7fd8ffff',.4+.5*kick+.2*sin(u*23));if(sin(u*9)>.4)bolt(X,G-76,X+30*sin(u*31),G-40,floor(u*20),.5)}
  else if(q=='gb'&&art){mz.gb=art.twin(n===6?u:u+6,l?{...l,t:l.t+(n===6?0:6)}:null);ball('gb',673+155*(1-E(2.87,5.4,n===6?u:u+6)),202+bob-89*sin(PI*E(2.87,5.4,n===6?u:u+6)),12*r,{look:l&&l.x<655?-1:1})}
  else if(q=='gb'){const P=[676,236],an0=l?atan2(l.y-P[1],l.x-P[0]):-.15,prev=l&&d<.5?an0:an0;const left=l&&l.x<655;c.save();c.translate(655,G);c.scale((left?-1:1)*r,r);c.translate(-655,-G);const lx=left?1310-(l?.x??900):l?.x??900,a2=cl(atan2((l?.y??200)-P[1],lx-P[0]),-.7,.32);c.save();c.translate(...P);c.rotate(a2);c.drawImage(I.barrel,-18-13*kick,-23,132,46);c.restore();spr('dome',651,266,.37,1,0,.52,.955);c.restore();mz.gb=[655+(left?-1:1)*(21+116*cos(a2)),P[1]+116*sin(a2)];ball('gb',664,196+bob,11.5*r,{look:left?-1:1})}
  else if(q=='tr'||q=='ca'){const N=q=='tr'?'flame':'freeze';ball(q,X-dir*36,G-9+bob,10.5*r,{look:dir});spr(N,X-dir*kick*1.5,gy,.27*r,1,0,.5,1,dir);mz[q]=[X+dir*38,G-34]}
  else if(q=='za'){ball(q,X-38,G-9+bob,10.5*r,{look:1});spr('sonic',X-kick*4,gy,.27*r,1,0,.5,1);mz.za=[X+24,G-38]}
  else if(q=='ar'){ball(q,X+36,G-9+bob,10.5*r,{look:-1});spr('bow',X+kick*4,gy,.27*r,1,0,.5,1,-1);mz.ar=[X-34,G-38]}
  else if(q=='ph'){ball(q,X-36,G-9+bob,10.5*r,{look:1});const lf=l&&l.x<X&&d<2;spr('quad',X-kick*3,gy,.27*r,1,0,.5,1,lf?-1:1);mz.ph=[X+(lf?-1:1)*22,G-50]}
  else if(q=='au'){for(let i=0;i<4;i++){const a=u*.5+i*PI/2,x=655+[-250,250,-110,130][i]+60*sin(a),y=150+26*sin(a*1.7+i)+(1-cl(r))*100;spr('drone',x,y,.17*min(1,r),1,.12*cos(a),.5,.5,x>655?1:-1);glow(x,y+8,9,'#ff4a3aff',sin(u*8+i)>0?.9:.2);if(!mz.au||(l&&abs(x-l.x)<abs(mz.au[0]-l.x)))mz.au=[x,y+12]}if(have.includes('au')&&0)0}}
 if(H('au'))0;
 // Everything in flight.
 for(const q of s.S){if(q.t>u)break;if(u-q.t>1.4)continue;const d=u-q.t,m=mz[q.c];if(!m)continue;const T=q.h-q.t;if(art)art.shotFX(q,m,u);
  if(q.k=='rifle'||q.k=='mg'||q.k=='drone'){if(d<.07){spr('ex0',...m,q.k=='rifle'?.13:.1,1,d*40+q.t*9);glow(...m,42,'#ffb84aff',.7)}const v=d/T;if(v<1.25){const a=cl(v-.3),b=cl(v);stroke([mix(m[0],q.x,a),mix(m[1],q.y,a),mix(m[0],q.x,b),mix(m[1],q.y,b)],'#ff8a2a66',4);stroke([mix(m[0],q.x,a),mix(m[1],q.y,a),mix(m[0],q.x,b),mix(m[1],q.y,b)],'#fff0bd',1.4)}if(q.boss&&d>T&&d<T+.1)spr('ex0',q.x,q.y,.1,1-(d-T)*10,q.t*7)}
  else if(q.k=='tesla'){if(d<.26){let p=m;for(const w of q.via??[[q.x,q.y]]){bolt(...p,...w,floor(u*30)*7+w[0],1.2*(1-d*2));glow(...w,30,'#8fe4ffff',1-d*3);p=w}}}
  else if(q.k=='cannon'){const v=d/T;if(d<.13){spr('ex0',...m,.32,1-d/.13,d*9);glow(...m,140,'#ffbb55ff',1-d/.13)}if(d<1)spr('sm0',m[0],m[1]-26*d,.1+.2*d,.6*(1-d),d);if(v<1){const a=max(0,v-.3);stroke([mix(m[0],q.x,a),mix(m[1],q.y,a),mix(m[0],q.x,v),mix(m[1],q.y,v)],'#ff9a3a77',8);stroke([mix(m[0],q.x,a),mix(m[1],q.y,a),mix(m[0],q.x,v),mix(m[1],q.y,v)],'#fff6d8',3)}}
  else if(q.k=='flame'||q.k=='freeze'){const v=d/.55;if(v<1){const ds=q.x>m[0]?1:-1,R=min(150,abs(q.x-m[0])+26),x=m[0]+ds*R*(1-(1-v)**1.6),y=m[1]+12*v*(1+rnd(q.t*9))-14*v*v+8*(rnd(q.t*31)-.5)*v;if(q.k=='flame'){spr(v<.6?'ex1':'ex2',x,y,.04+.17*v,1-v**3,q.t*5+d*5);if(v<.6)glow(x,y,40,'#ff8a2aff',.22)}else{spr('ice',x,y,.05+.2*v,.8*(1-v**2),q.t*5);if(v<.4)glow(x,y,30,'#9fe8ffff',.25)}}}
  else if(q.k=='bow'){const v=d/T;if(v<1.15){const x=mix(m[0],q.x-60,v),y=mix(m[1],q.y,v);c.save();c.translate(x,y);c.rotate(atan2(q.y-m[1],q.x-60-m[0]));c.fillStyle='#17100e';c.fillRect(-34,-2.4,60,4.8);c.fillStyle='#a8723c';c.fillRect(-33,-1.2,56,2.4);c.beginPath();c.moveTo(20,-5);c.lineTo(36,0);c.lineTo(20,5);c.fillStyle='#d5dbe0';c.fill();c.strokeStyle='#17100e';c.lineWidth=1.4;c.stroke();c.restore();stroke([x+34,y,x+90,y-2],'#fff4d066',3)}}
  else if(q.k=='sonic'){for(let i=0;i<4;i++){const v=d*2.1-i*.13;if(v>0&&v<1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.8*(1-v);c.strokeStyle=i%2?'#e0c8ff':'#8fe6ff';c.lineWidth=5*(1-v)+1.5;c.beginPath();c.arc(m[0]-20,m[1],30+230*v,-.5,.42);c.stroke();c.restore()}}}
  else if(q.k=='quad'){const v=d/T;if(v<1){const P=w=>[mix(m[0],q.x,w),mix(m[1],q.y,w)-190*4*w*(1-w)*.62],p=P(v),o=P(v-.03);for(let i=1;i<7;i++){const w=v-i*.045;if(w>0)spr('sm0',...P(w),.03+.014*i,.55-.07*i,i)}c.save();c.translate(...p);c.rotate(atan2(p[1]-o[1],p[0]-o[0]));c.fillStyle='#17100e';c.fillRect(-9,-3.2,19,6.4);c.fillStyle='#6f8a3c';c.fillRect(-8,-2.2,13,4.4);c.fillStyle='#d0472f';c.fillRect(5,-2.2,4,4.4);c.restore();glow(...o,22,'#ffb04aff',.9)}}}
 for(const p of s.P){const d=u-p.t;if(d>=0&&d<2.1&&(p.ug||abs(p.x-cx)<vw/2+120)){if(p.ug){c.save();c.beginPath();c.rect(0,p.y-50,1344,80);c.clip();explode(p.x,p.y,p.s,d);c.restore()}else explode(p.x,p.y,p.s,d,p.tox)}}
 // Boss death.
 if(L.boss&&n<12){const d=u-L.bo;if(d>-.1&&d<5){const[bx,by]=L.boss=='wyrm'?wy(L.bo,3):aimB(L.boss,L.bo);for(let i=0;i<9;i++)explode(bx+(rnd(i+n)-.5)*210,by+(rnd(i+n+20)-.5)*130,i?.45+.3*rnd(i):1.15,d-i*.19)}}
 // The dome.
 if(n==12&&H('sa')){const gone=E(BIG+6,BIG+7,u)*0,on=E(7,8.4,u)*(1-gone),hit=SLAM.map(a=>u-a).filter(d=>d>=0&&d<1.4).at(-1),flash=hit==null?0:exp(-hit*4),g=GR.reduce((m,[a,b])=>max(m,E(a-.5,a,u)*(1-E(b,b+.4,u))),0);
  if(on>0){c.save();if(on<1){c.beginPath();c.rect(0,G-250*on,1344,260);c.clip()}c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.1+.03*sin(u*2)+.4*flash+.1*g*(.5+.5*sin(u*50))+.5*(1-on);c.drawImage(hex,0,0);c.restore();c.save();c.beginPath();c.ellipse(D.x,D.y,D.rx,D.ry,0,PI,TAU);c.globalCompositeOperation='lighter';for(const[w,col]of[[13,'#39b8ff22'],[5,'#7fe0ff66'],[1.8,'#e8fdff']]){c.strokeStyle=col;c.lineWidth=w*(1+flash);c.stroke()}c.restore();c.restore();
   const IP=[1082,domeY(1082)],arc=(N,len,a,sd)=>{for(let i=0;i<N;i++){const q=PI*.35+rnd(i+sd)*PI*1.1;c.globalAlpha=a;bolt(...IP,IP[0]+len*cos(q),IP[1]+len*sin(q),sd+i*9,.8);c.globalAlpha=1}};
   if(hit!=null){const d=hit;c.save();c.beginPath();c.ellipse(D.x,D.y,D.rx,D.ry,0,PI,TAU);c.clip();c.globalCompositeOperation='lighter';for(const q of[0,.1,.2]){const w=d-q;if(w>0){c.beginPath();c.arc(...IP,520*w,0,TAU);c.strokeStyle='#a8f0ff';c.globalAlpha=.5*exp(-w*3.4);c.lineWidth=10;c.stroke()}}c.restore();glow(...IP,210,'#9fe8ffff',.8*exp(-d*6));if(d<.5)arc(7,130,1-d/.5,floor(u*24)*13);spr('ex0',...IP,.7+d,1-cl(d/.16),d*5)}
   if(g>.5){glow(...IP,80,'#ffd27aff',.5+.3*sin(u*80));arc(4,90,.9,floor(u*24)*7);for(let i=0;i<26;i++){const w=(u*2.2+i/26)%1,q=-PI*.95+rnd(i+floor(u*2.2+i/26)*7)*PI*.9,v=150+150*rnd(i),X=IP[0]+v*w*cos(q),Y=IP[1]+v*w*sin(q)+190*w*w;stroke([X,Y,X-v*.06*cos(q),Y-(v*sin(q)+380*w)*.06],w<.5?'#fff3c0':'#ff9a3a',1.7,1-w)}}}
  // The rocket.
  const r=u-66.5;if(u>65.6&&u<69.5){glow(254,600,90,'#ffb04aff',.9*E(65.6,66.5,u)*(1-E(68,69.3,u)));for(let i=0;i<14;i++){const v=((u*1.3+i/14)%1);if(u>66)spr('sm0',254+(rnd(i)-.5)*(50+190*v),G-6-60*v*rnd(i+3),.12+.4*v,.75*(1-v)*(1-E(68.6,69.5,u)),i+v)}}
  if(r>0&&r<2.6){const y=480-40*r-150*r*r;c.save();c.translate(254,y);c.drawImage(I.rocket,-39,-120);c.restore();for(let i=0;i<5;i++)spr('ex1',254+(rnd(i+floor(u*30))-.5)*10,y+118+i*15,.2-.028*i,.95,u*9+i);glow(254,y+130,90,'#ffb04aff',1);for(let i=0;i<12;i++){const e=r-i*.07;if(e>0){const Y=480-40*e-150*e*e;spr('sm0',254+8*sin(i),Y+170,.1+.03*i,.6-.045*i,i)}}}
  const f=u-69.75,g2=f/(BIG-69.75);if(g2>0&&g2<1){const X=mix(820,1195,g2),Y=mix(-160,130,g2);c.save();c.translate(X,Y);c.rotate(atan2(290,375)+PI/2);c.drawImage(I.rocket,-39,-120);c.restore();for(let i=0;i<6;i++){const w=.13+i*.06;spr('ex1',X-375*w,Y-290*w,.2-.02*i,.9,u*9+i)}for(let i=0;i<10;i++){const w=.4+i*.09;spr('sm0',X-375*w,Y-290*w,.14+.03*i,.6-.05*i,i)}}
  const kd=u-BIG;if(kd>0&&kd<5){explode(1195,140,1.7,kd*.75);for(let i=0;i<8;i++)explode(1195+(rnd(i)-.5)*260,150+(rnd(i+9)-.5)*200,.6,kd-.15-i*.16);for(const q of[-1.6,-.8,.6,1.4])spr('sm0',1190+q*(60+90*kd),G-10-24*kd,.3+.35*kd,.7*(1-kd/5),q*kd)}}
 if(st){c.save();c.strokeStyle='#cfe4d866';c.lineWidth=.8;c.beginPath();for(let i=0;i<190;i++){const v=(u*1.9+rnd(i))%1,x=rnd(i+200)*1500-40-70*v,y=v*330;if(y<G){c.moveTo(x,y);c.lineTo(x-4,y+17)}}c.stroke();c.restore()}
 for(let i=0;i<5;i++)spr('ex3',((i*300+u*16)%1600)-130,G+2+6*sin(i),.95,.05,i);
 if(!st)for(let i=0;i<26;i++){const v=(u*.12*(1+rnd(i))+rnd(i+50))%1;c.globalCompositeOperation='lighter';c.globalAlpha=.8*sin(v*PI);c.fillStyle='#ffa040';c.fillRect(rnd(i+9)*1344+30*sin(u+i),G-260*v,1.6,1.6)}c.globalAlpha=1;c.globalCompositeOperation='source-over';
 ST(1,0,0,1,0,0);
 const bf=n==12?u-BIG:L.boss?u-L.bo:9;if(bf>0&&bf<.16){c.fillStyle=`rgba(255,240,205,${.75*(1-bf/.16)})`;c.fillRect(0,0,1920,1080)}
 const v=LRU('vig',()=>{const o=new OffscreenCanvas(480,270),x=o.getContext('2d'),g=x.createRadialGradient(240,130,130,240,135,295);g.addColorStop(0,'#0000');g.addColorStop(1,'#0a050470');x.fillStyle=g;x.fillRect(0,0,480,270);return o});c.drawImage(v,0,0,1920,1080);
 if(o.hud!==0&&(!kit||kit.settings.hud)){if(art)art.head(L,u,have);else hud(L,u,s,have)}};
// ---------- What is written on screen ----------
const hud=(L,u,s,have)=>{const n=L.n,a=E(2.4,2.8,u);const kills=L.k0+(()=>{let k=0;for(const d of s.D){if(d>min(u,L.sec))break;k++}return k})();
 c.save();c.globalAlpha=a;c.translate(0,-30*(1-a));plate(34,30,430,104);text('LEVEL '+n,60,82,44,'#ffd24a',{al:'left',o:6});c.save();c.font='44px anton,antonx';const w=c.measureText('LEVEL '+n).width;c.restore();text('/ '+12,60+w+10,82,26,'#b9ad9b',{al:'left',o:4});text(L.t,60,118,27,'#f6ecdb',{al:'left',o:4,f:'barlow',max:385});
 plate(34,142,430,104);c.save();c.translate(-1422,112);text('ZOMBIES DOWN',1482,66,25,'#d8ccba',{al:'left',o:4,f:'barlow'});text(kills.toLocaleString('en-US'),1862,78,46,'#9dff5a',{al:'right',o:6});
 let hp=100+0;{const i=cl(floor(u*15),0,s.HPt.length-1);hp=s.HPt[i]-s.dmg.filter(d=>d<u).length*(n==12?7:8)}hp=max(14,hp);const hc=hp>55?'#7fe04a':hp>30?'#ffc83d':'#ff5040';text('BASE',1482,118,22,'#d8ccba',{al:'left',o:4,f:'barlow'});c.fillStyle='#0e0a08';c.fillRect(1534,100,328,20);c.fillStyle=hc;c.fillRect(1537,103,322*hp/100,14);c.fillStyle='#ffffff44';c.fillRect(1537,103,322*hp/100,5);
 c.restore();text(have.length+' / 25 COUNTRIES',478,62,28,'#f6ecdb',{al:'left',o:5,f:'barlow'});
 c.restore();
 // Level card.
 if(u<2.75){const q=cl(u/.22),z=1+1.2*(1-q)**2,f=1-E(2.4,2.75,u);c.save();c.globalAlpha=f*q;c.fillStyle='#0a0605aa';c.fillRect(0,392,1920,296);c.fillStyle='#ffd24a';c.fillRect(0,392,1920,5);c.fillRect(0,683,1920,5);c.translate(960,520);c.scale(z,z);text('LEVEL '+n,0,16,132,'#ffd24a',{o:18});c.restore();const r=E(.3,.55,u);c.save();c.globalAlpha=f*r;text(L.t,960,650+20*(1-r),76,'#fff',{o:11,max:1500});c.restore()}
 // Who joins.
 L.add.forEach((q,i)=>{const t0=3+i*2,d=u-t0;if(d<0||d>1.95)return;const g=cl(d/.22),f=1-E(1.75,1.95,d),x=mix(-760,70,1-(1-g)**3);c.save();c.globalAlpha=f;plate(x+90,862,640,140,{r:12,e:'#ffd24a'});ball(q[0],x+96,932,88,{look:1,mad:0,sq:.08*sin(d*18)*exp(-d*5)});text(NAME[q[0]],x+206,928,58,'#fff',{al:'left',o:8,max:500});text(q[1],x+206,980,38,'#ffd24a',{al:'left',o:6,f:'barlow',max:500});
  const b=cl((d-.3)/.18);if(b>0){c.save();c.translate(x+190,812);c.scale(b,b);c.font='40px anton,antonx';const w=c.measureText(HI[q[0]]).width+46;c.beginPath();c.roundRect(-20,-48,w,66,18);c.moveTo(0,16);c.lineTo(-30,44);c.lineTo(30,17);c.fillStyle='#fffdf2';c.strokeStyle='#17100e';c.lineWidth=7;c.lineJoin='round';c.stroke();c.fill();text(HI[q[0]],3,0,40,'#17100e',{al:'left',o:0});c.restore()}c.restore()});
 // Warnings and bosses.
 const wa=L.boss?L.bi-2.2:L.warnAt,d=u-wa;if(d>0&&d<3){const g=E(0,.25,d)*(1-E(2.6,3,d)),tx=L.boss?BOSS[L.boss][0]:L.warn,y=250;c.save();c.globalAlpha=g;c.fillStyle='#2a0705f2';c.fillRect(0,y-100,1920,170);c.save();c.beginPath();c.rect(0,y-114,1920,16);c.rect(0,y+68,1920,16);c.clip();for(let i=-2;i<64;i++){c.beginPath();const X=i*34+(u*60)%68;c.moveTo(X,y+90);c.lineTo(X+17,y+90);c.lineTo(X+60,y-120);c.lineTo(X+43,y-120);c.fillStyle=i%2?'#ffc83d':'#17100e';c.fill()}c.restore();text((L.boss?'BOSS: ':'')+tx,960,y+26,104,sin(u*16)>-.3?'#ff5040':'#ffe0a0',{o:14,max:1640});c.restore()}
 if(L.boss&&u>L.bi+.9&&u<L.bo+1){const f=E(L.bi+.9,L.bi+1.4,u)*(1-E(L.bo+.5,L.bo+1,u)),q=n==12?cl(1-.82*((u-L.bi)/(L.bo-L.bi))**1.15)*(u<BIG?1:0):cl(1-((u-L.bi-3)/(L.bo-L.bi-3)));c.save();c.globalAlpha=f;text(BOSS[L.boss][0],960,84,38,BOSS[L.boss][1],{o:7});plate(620,96,680,34,{bolt:0,r:6});c.fillStyle='#5a1410';c.fillRect(628,104,664,18);c.fillStyle='#ff4a36';c.fillRect(628,104,664*q,18);c.fillStyle='#ffffff33';c.fillRect(628,104,664*q,7);c.restore()}
 const won=L.boss?u-L.bo-(n==12?3.2:1.2):-1;if(won>0&&won<2.8){const g=cl(won/.2);c.save();c.globalAlpha=1-E(2.4,2.8,won);c.translate(960,n==12?420:390);c.scale(1+.8*(1-g)**2,1+.8*(1-g)**2);text(n==12?'THE KING IS DOWN!':BOSS[L.boss][0]+' DESTROYED!',0,0,108,'#ffd24a',{o:16,max:1700});c.restore()}
 const fade=max(1-E(0,.25,u),E(L.sec-.3,L.sec,u)*(n<12?1:0));if(fade>0){c.fillStyle=`rgba(6,3,2,${fade})`;c.fillRect(0,0,1920,1080)}};
// ---------- The whole film ----------
const HOOK=[[12,24.2,3.3],[7,26.2,2.4],[10,32.3,2.4],[12,69.1,3.1]],HT=HOOK.reduce((a,h)=>a+h[2],0),OUT=30;
let at=HT;for(const L of LV){L.at=at;at+=L.sec}const DUR=at+OUT;
const opening=[[9,15.1,3.3],[7,26.2,2.4],[11,24.8,2.4],[12,69.1,3.1]];
const draw=t=>{if(t<HT){let a=0;for(const[n,u0,d]of (art?opening:HOOK)){if(t<a+d){const L=LV[n-1];frame(L,u0+t-a,{hud:0});break}a+=d}
  if(kit&&!kit.settings.hud)return;
  const A=art?[['IT CAME FROM BELOW',.1,3.3],['25 COUNTRIES. ONE BUNKER.',3.4,5.6],['GET THEM OUT!',5.8,8],['CAN THEY HOLD THE LINE?',8.2,HT-.1]]:[['25 COUNTRIES. ONE BUNKER.',.25,5.6],['12 LEVELS DOWN.',5.8,8],['CAN THEY HOLD THE LINE?',8.2,HT-.1]];for(const[s,a,b]of A){const g=cl((t-a)/.18);if(t>a&&t<b){c.save();c.globalAlpha=g*(1-E(b-.2,b,t));c.translate(960,965);c.scale(1+.5*(1-g)**2,1+.5*(1-g)**2);text(s,0,0,104,'#ffd24a',{o:17,max:1700});c.restore()}}
  let q=0;for(const h of HOOK){if(q&&t-q>=0&&t-q<.1){c.fillStyle=`rgba(255,244,214,${.7*(1-(t-q)/.1)})`;c.fillRect(0,0,1920,1080)}q+=h[2]}return}
 for(const L of LV)if(t<L.at+L.sec){frame(L,t-L.at);return}
 const L=LV[11],d=t-at+0;frame(L,L.sec+d,{hud:0});
 if(art){if(d>2.1)art.final(L,d-2.1,TOTAL);return}
 const g=E(0,1,d);c.fillStyle=`rgba(10,6,4,${.5*g})`;c.fillRect(0,0,1920,1080);
 c.save();c.globalAlpha=g;text('THE BUNKER HELD',960,150,112,'#ffd24a',{o:16});text(TOTAL.toLocaleString('en-US')+' ZOMBIES DOWN  ·  12 LEVELS  ·  25 COUNTRIES',960,212,40,'#fff',{o:7,f:'barlow'});c.restore();
 CC.forEach((k,i)=>{const p=cl((d-.8-i*.13)/.3);if(p<=0)return;const x=204+(i%9)*189+(i>17?94:0)*1,y=330+floor(i/9)*178-abs(sin(d*4+i*.7))*14;ball(k,x,y,46*(.3+.7*p+.3*sin(p*PI)),{look:sin(d+i)>0?1:-1,mad:0,blink:sin(d*1.3+i*2)>.985});c.save();c.globalAlpha=p;text(NAME[k],x,330+floor(i/9)*178+78,24,'#fff',{o:5,f:'barlow',max:176});c.restore()});
 const e=E(6,6.6,d);c.save();c.globalAlpha=e;text('WHO WAS YOUR FAVORITE? TELL US BELOW',960,905,56,'#ffd24a',{o:9});text('SHARE IT WITH A FRIEND FROM ANOTHER COUNTRY',960,970,38,'#fff',{o:6,f:'barlow'});c.restore();
 const f=E(OUT-1.2,OUT,d);if(f>0){c.fillStyle=`rgba(6,3,2,${f})`;c.fillRect(0,0,1920,1080)}};
const ev=()=>{const o=[];const push=(L,off,u0,u1,hook)=>{const s=sim(L),T=u=>off+u,ok=u=>u>=u0&&u<u1,pan=x=>cl((x-650)/700,-.7,.7);
  for(const q of s.U)if(q.mode=='shot')q.die.forEach(d=>ok(d-.06)&&o.push([T(d-.06),'rifle',q.T[3]*.5]));
  for(const q of s.S)if(ok(q.t))o.push([T(q.t),q.k,pan(GUN[q.c].x(L.n))]);for(const p of s.P)if(ok(p.t))o.push([T(p.t),p.ug?'ugboom':p.s>.35||p.bs?'boom':'sboom',pan(p.x)]);
  for(const[a,p]of s.Q)if(p>=8&&ok(a)&&a>.5)o.push([T(a),p>20?'mega':'thud',.3]);
  if(L.n==12){SLAM.forEach(a=>ok(a)&&o.push([T(a),'zap',.3]));GR.forEach(([a,b])=>{for(let x=a;x<b;x+=.5)if(ok(x))o.push([T(x),'grind',.3])});for(let x=65.8;x<69.4;x+=.4)if(ok(x))o.push([T(x),'rocket',-.3])}
  if(L.n==7)for(let x=19;x<58;x+=.5)if(ok(x))o.push([T(x),'engine',.4]);
  if(L.sky=='storm')[5.5,14.2,23.1,31,40.4,48,57.3].forEach(a=>ok(a+.4)&&o.push([T(a+.4),'thunder',0]));
  if(L.boss){[L.bi,L.bi+7,L.bi+19,L.bi+31,L.bo-.2].forEach(a=>ok(a)&&o.push([T(a),'roar_'+L.boss,.35]));if(ok(L.bo))o.push([T(L.bo),'mega',.3])}
  if(!hook){o.push([T(.05),'card',0]);L.add.forEach((q,i)=>{o.push([T(3+i*2),'join',0]);for(let m=0;m<5;m++)o.push([T(3.1+i*2+m*.19),'hammer',(m%2-.5)*.5])});const w=L.boss?L.bi-2.2:L.warnAt;for(let m=0;m<3;m++)o.push([T(w+m*.8),'alarm',0]);if(L.boss)o.push([T(L.bo+(L.n==12?3.2:1.2)),'win',0])}};
 let a=0;for(const[n,u0,d]of HOOK){push(LV[n-1],a-u0,u0,u0+d,1);a+=d}for(const L of LV)push(L,L.at,0,L.sec);o.push([at+.2,'win',0]);return{DUR,HT,OUT:at,ev:o.sort((x,y)=>x[0]-y[0]),lv:LV.map(L=>({n:L.n,t:L.t,at:L.at,sec:L.sec,b:L.b,boss:L.boss&&[L.bi,L.bo],warn:L.warnAt,sky:L.sky}))}};
const render=(time,mode='story',options={})=>{
 if(!kit)return draw(time);
 Object.assign(kit.settings,{hud:true,speech:true},options);
 if(mode==='pilot'){c.save();try{return kit.pilot(time)}finally{c.restore()}}
 art=mode==='classic'?null:enhanced;
 c.save();try{draw(cl(time,0,DUR-1/60))}finally{c.restore()}
};
return{cv,draw,frame,render,DUR,LV,TOTAL,ev,kit,enhanced,HT,ending:at,opening,stat:LV.map(L=>{const s=sim(L);return[L.n,s.D.filter(d=>d<L.sec).length,s.Z.length,Math.round(s.HPt[floor(L.warnAt*15)]),Math.round(s.HPt[floor(L.sec*15)-1])]})}};
