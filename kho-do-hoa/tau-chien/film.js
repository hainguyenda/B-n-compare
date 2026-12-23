window.makeShipFilm=async(O={})=>{const BASE=O.base??'',KS=O.scale??1;
const {sin,cos,PI,max,min,hypot,atan2,exp,floor,abs,sqrt,round}=Math,TAU=2*PI,WL=379,CX=672;
const rnd=n=>((sin(n*127.1+11.7)*43758.5453)%1+1)%1,cl=(v,a=0,b=1)=>min(b,max(a,v)),E=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u)},mix=(a,b,u)=>a+(b-a)*u;
const key=(t,k,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]};
const load=async s=>{const i=new Image();i.src=BASE+s;await i.decode();return i};
await Promise.all(['anton','antonx','barlow'].map(async f=>document.fonts.add(await new FontFace(f,`url(${BASE}${f}.woff2)`).load())));
const M=await(await fetch(BASE+'p/meta.json')).json(),I={},K={};
const SMALL=/^(sw|dv|cl|raft|rbase|sh|pe|jet|fat|sub|mine|tox|para|drone)/;
for(const n of Object.keys(M)){const i=await load('p/'+n+'.png'),k=SMALL.test(n)?1:1;I[n]=await createImageBitmap(i);K[n]=k}
const tint=(n,col,a)=>{const i=I[n],o=new OffscreenCanvas(i.width,i.height),x=o.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,o.width,o.height);return o};
for(const n of Object.keys(M).filter(n=>/^(sw|dv|cl|raft|sh|pe|jet|fat)/.test(n))){I['I'+n]=tint(n,'#8fe6ff',.62);I['B'+n]=tint(n,'#1a0d08',.8);K['I'+n]=K['B'+n]=K[n]}
I.foam=tint('sm0','#ffffff',.86);K.foam=1;I.sea=tint('sm0','#bff4ff',.8);K.sea=1;I.ice=tint('sm0','#b9f2ff',.75);K.ice=1;I.tox=I.tox;I.gas=tint('sm0','#79e02a',.7);K.gas=1;
const BG={};for(const n of['day','dusk','night','storm','red','fog'])BG[n]=await createImageBitmap(await load('p/bg_'+n+'.webp'));
for(let i=1;i<=4;i++)I['ship'+i]=await createImageBitmap(await load('p/ship'+i+'.webp'));
const CC='vn id it jp se de kr fr gb br tr us eg ca mx co pl ng au in za ar th ph sa'.split(' '),F={};
for(const k of CC){const i=await load('fl/'+k+'.svg'),o=new OffscreenCanvas(200,150);o.getContext('2d').drawImage(i,0,0,200,150);F[k]=o}
const NAME={vn:'VIETNAM',us:'USA',it:'ITALY',jp:'JAPAN',br:'BRAZIL',de:'GERMANY',kr:'SOUTH KOREA',fr:'FRANCE',id:'INDONESIA',gb:'UNITED KINGDOM',in:'INDIA',tr:'TURKEY',se:'SWEDEN',ca:'CANADA',mx:'MEXICO',co:'COLOMBIA',pl:'POLAND',eg:'EGYPT',ng:'NIGERIA',au:'AUSTRALIA',za:'SOUTH AFRICA',ar:'ARGENTINA',th:'THAILAND',ph:'PHILIPPINES',sa:'SAUDI ARABIA'};
const HI={vn:'XIN CHÀO!',us:'HOWDY!',it:'CIAO!',jp:'KONNICHIWA!',br:'OI!',de:'HALLO!',kr:'ANNYEONG!',fr:'SALUT!',id:'HALO!',gb:"HELLO!",in:'NAMASTE!',tr:'MERHABA!',se:'HEJ!',ca:'HEY THERE!',mx:'¡HOLA!',co:'¡QUIUBO!',pl:'WITAJ!',eg:'AHLAN!',ng:'HOW FAR!',au:"G'DAY!",za:'HOWZIT!',ar:'¡BUENAS!',th:'SAWASDEE!',ph:'KUMUSTA!',sa:'MARHABA!'};
const cv=document.createElement('canvas');cv.width=round(1920*KS);cv.height=round(1080*KS);const c=cv.getContext('2d',{alpha:false});c.imageSmoothingQuality='high';const ST=(a,b,d,e,f,g)=>c.setTransform(a*KS,b*KS,d*KS,e*KS,f*KS,g*KS);
const glow=(x,y,r,col,a=1)=>{if(a<=.01)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.save();c.globalAlpha*=min(1,a);c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
const spr=(n,x,y,s,a=1,rot=0,ax=.5,ay=.5,fx=1)=>{if(a<=.01)return;const i=I[n];s*=K[n]??1;c.save();c.globalAlpha*=min(1,a);c.translate(x,y);if(rot)c.rotate(rot);c.scale(s*fx,s);c.drawImage(i,-i.width*ax,-i.height*ay);c.restore()};
const stroke=(p,col,w,a=1)=>{c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.restore()};
const ball=(k,x,y,r,o={})=>{const a=o.look??0;c.save();c.translate(x,y);if(o.sq)c.scale(1+o.sq,1-o.sq);c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();c.rotate(o.rot??0);c.drawImage(F[k],-r*1.34,-r,r*2.68,r*2);c.rotate(-(o.rot??0));
 const g=c.createRadialGradient(-r*.4,-r*.5,r*.1,0,0,r*1.12);g.addColorStop(0,'#fff6d866');g.addColorStop(.45,'#00000000');g.addColorStop(1,'#140a08cc');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore();c.beginPath();c.arc(0,0,r,0,TAU);c.strokeStyle='#17100e';c.lineWidth=r*.1;c.stroke();
 for(const q of[-1,1]){c.save();c.translate(q*r*.36+a*r*.24,-r*.08);c.beginPath();c.ellipse(0,0,r*.27,r*.33*(o.blink?.15:1),0,0,TAU);c.fillStyle='#fffdf2';c.fill();c.lineWidth=r*.07;c.strokeStyle='#17100e';c.stroke();c.clip();if(o.mad!==0){c.beginPath();c.moveTo(-r*.5,-r*.5);c.lineTo(r*.5,-r*.5);c.lineTo(r*.5,q>0?-r*.26:-r*.02);c.lineTo(-r*.5,q>0?-r*.02:-r*.26);c.fillStyle='#17100e';c.fill()}c.beginPath();c.arc(a*r*.1,r*.06,r*.1,0,TAU);c.fillStyle='#17100e';c.fill();c.restore()}c.restore()};
const text=(s,x,y,size,col='#fff',o={})=>{c.save();c.font=`${size}px ${o.f??'anton,antonx'}`;c.textAlign=o.al??'center';c.textBaseline='alphabetic';if(o.ls)c.letterSpacing=o.ls+'px';if(o.max){const w=c.measureText(s).width;if(w>o.max)c.font=`${size*o.max/w}px ${o.f??'anton,antonx'}`}if(o.o!==0){c.lineJoin='round';c.strokeStyle=o.oc??'#120b09';c.lineWidth=o.o??size*.16;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y);c.restore()};
const plate=(x,y,w,h,o={})=>{c.save();c.beginPath();c.roundRect(x,y,w,h,o.r??8);const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,o.a??'#3a3632f2');g.addColorStop(1,o.b??'#1d1a18f2');c.fillStyle=g;c.fill();c.lineWidth=3;c.strokeStyle='#0e0a08';c.stroke();c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,(o.r??8)-2);c.strokeStyle=o.e??'#8d8274';c.lineWidth=1.5;c.stroke();if(o.bolt!==0)for(const[q,w2]of[[10,10],[w-10,10],[10,h-10],[w-10,h-10]]){c.beginPath();c.arc(x+q,y+w2,2.6,0,TAU);c.fillStyle='#b3a795';c.fill()}c.restore()};
const explode=(x,y,s,d,tox)=>{if(d<0||d>2.1)return;const u=1-exp(-d*9);glow(x,y,(tox?130:250)*s,tox?'#9dff3aff':'#ffb045ff',(tox?.6:1.1)*(1-cl(d/.5)));spr('ex3',x,y-36*d*s,s*(.8+.75*u+.3*d),.8*E(.35,.6,d)*(1-E(1.2,2.1,d)),d*.2);spr('ex2',x,y-16*d*s,s*(.5+.75*u+.15*d),E(.12,.28,d)*(1-E(.55,1.05,d)),-d*.3);spr('ex1',x,y,s*(.25+.95*u),1-E(.22,.45,d),d*.8);spr('ex0',x,y,s*(.7+2.4*d),1-E(.05,.17,d),.3);if(tox)for(let i=0;i<4;i++)spr('tox',x+(i-1.5)*40*u*s*2,y+6-22*d,s*(.6+.8*d),.75*(1-d/2.1),i)};
const bolt=(x,y,u,v,sd,w=1,col='#58c8ff')=>{const p=[x,y],n=7,l=hypot(u-x,v-y);for(let i=1;i<n;i++)p.push(mix(x,u,i/n)+(rnd(sd+i)-.5)*l*.16,mix(y,v,i/n)+(rnd(sd+i+30)-.5)*l*.16);p.push(u,v);stroke(p,col+'88',4.5*w);stroke(p,'#f4ffff',1.3*w)};
const prop=(k,x,y,u,i)=>{c.save();c.translate(x,y);c.scale(1.55,1.55);c.translate(-x,-y);c.lineWidth=1.4;c.strokeStyle='#17100e';
 if(k=='ammo'){c.fillStyle='#6f7a3c';c.fillRect(x-7,y-6,14,9);c.strokeRect(x-7,y-6,14,9);c.fillStyle='#e8c24a';c.fillRect(x-4,y-3,8,2)}
 else if(k=='food'){c.beginPath();c.arc(x,y-2,6,0,PI);c.fillStyle='#c98a4a';c.fill();c.stroke();for(let m=0;m<2;m++){const v=(u*1.5+m/2)%1;c.globalAlpha=.6*(1-v);c.fillStyle='#fff';c.fillRect(x-3+m*4,y-6-8*v,1.6,3)}}
 else if(k=='medic'){c.fillStyle='#f4f0e6';c.fillRect(x-7,y-7,14,10);c.strokeRect(x-7,y-7,14,10);c.fillStyle='#d9372b';c.fillRect(x-1.5,y-6,3,8);c.fillRect(x-5,y-3.5,10,3)}
 else if(k=='veg'){c.fillStyle='#8a5a2b';c.fillRect(x-7,y-4,14,7);c.strokeRect(x-7,y-4,14,7);for(const q of[-4,0,4]){c.beginPath();c.arc(x+q,y-5,2.6,0,TAU);c.fillStyle=q?'#6fbf3a':'#e0502b';c.fill()}}
 c.restore()};
const sparks=(x,y,u,sd,col='#ffd27a')=>{glow(x,y,16,'#ffb84aff',.5+.4*sin(u*40+sd));for(let m=0;m<6;m++){const v=(u*3+m/6)%1,a=-PI*.9+rnd(m+floor(u*3+m/6)*5+sd)*PI*.8;stroke([x+16*v*cos(a),y+16*v*sin(a)+10*v*v,x+12*v*cos(a),y+12*v*sin(a)+8*v*v],col,1.2,1-v)}};
const say=(x,y,txt,col,a)=>{if(a<=0||!txt)return;c.save();c.globalAlpha=a;c.font='15px anton,antonx';const w=c.measureText(txt).width+14;c.beginPath();c.roundRect(x-w/2,y-20,w,20,7);c.moveTo(x-4,y);c.lineTo(x,y+6);c.lineTo(x+4,y);c.fillStyle='#fffdf2';c.strokeStyle='#17100e';c.lineWidth=2.2;c.stroke();c.fill();c.fillStyle=col;c.textAlign='center';c.fillText(txt,x,y-4.5);c.restore()};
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
// ---------- The story ----------
const LV=[
 {t:'THE LAST FISHING BOAT',sky:'dusk',ship:1,sec:40,add:[['vn','OLD RIFLE']],warn:'THEY CAN SWIM',N:64,mix:'w'},
 {t:'ALL HANDS ON DECK',sky:'day',ship:1,sec:46,add:[['id','BOW GUN'],['it','WORKSHOP']],warn:"THEY'RE UNDER THE HULL",N:120,mix:'wwwwd'},
 {t:'STEEL PLATES',sky:'fog',ship:2,sec:50,add:[['jp','SONAR ROOM'],['se','DEPTH CHARGES']],warn:'FINS IN THE WATER',N:150,mix:'wwwddr'},
 {t:'POWER ON',sky:'storm',ship:2,sec:52,add:[['de','BIG DIESEL'],['kr','TESLA COIL']],warn:'LOOK UP!',N:190,mix:'wwwdsr'},
 {t:'LIGHTS IN THE DARK',sky:'night',ship:2,sec:62,add:[['fr','SEARCHLIGHT'],['gb','TWIN CANNON']],warn:'SOMETHING HUGE',N:220,mix:'wwwdsrp'},
 {t:'THE DESTROYER',sky:'day',ship:3,sec:52,add:[['br','STERN GUN'],['tr','FLAMETHROWER']],warn:'PARATROOPERS!',N:300,mix:'wwwddsrpj'},
 {t:'ROCKET SEASON',sky:'dusk',ship:3,sec:54,add:[['us','ROCKET PODS'],['eg','THE GALLEY']],warn:'MINES DEAD AHEAD',N:330,mix:'wwwddsrpujB'},
 {t:'COLD FRONT',sky:'storm',ship:3,sec:64,add:[['ca','FREEZE CANNON'],['mx','GREENHOUSE'],['co','SICK BAY']],warn:'THE DEEP IS MOVING',N:360,mix:'wwwddssrpujBm'},
 {t:'TORPEDO ALLEY',sky:'fog',ship:3,sec:54,add:[['pl','AMMO LIFT'],['ng','TORPEDO TUBES']],warn:'SKULL SUBS',N:390,mix:'wwwddsrpujBmUt'},
 {t:'THE BATTLESHIP',sky:'day',ship:4,sec:56,add:[['au','DRONE SWARM'],['in','MAP ROOM']],warn:'THE SKY IS FULL',N:470,mix:'wwwddsrppuujBmU'}];
const G3=(n)=>n;
// Every ship: picture scale, painted water line, and where people and guns stand (in picture pixels).
const SH=[0,
 {s:.30,wl:492,deck:[[100,372],[215,384],[470,414],[1010,414],[1070,372],[1230,338]],lad:714,fl:[612],hull:[[70,372],[92,470],[180,560],[250,650],[420,676],[1080,668],[1190,600],[1250,430],[1290,290]],
  rooms:{en:[300,520,0],ho:[565,845,0],ca:[890,1030,0]},R:{it:'ho'},slot:{vn:[388,196],id:[1120,372]},top:73,w:[58,1298]},
 {s:.36,wl:492,deck:[[100,372],[300,384],[640,430],[985,414],[1070,372],[1230,340]],lad:735,fl:[608],hull:[[70,372],[92,470],[180,560],[250,650],[420,676],[1080,668],[1190,600],[1250,430],[1290,290]],
  rooms:{en:[290,478,0],ws:[515,700,0],am:[735,905,0],ra:[930,1090,0]},R:{it:'ws',jp:'ra',de:'en'},slot:{vn:[600,228],id:[1165,352],se:[200,378],kr:[960,412],fr:[505,230],gb:[392,318]},top:51,w:[57,1297]},
 {s:.54,wl:492,deck:[[75,436],[355,444],[560,452],[700,446],[930,440],[1250,409]],lad:702,fl:[573],hull:[[55,440],[70,520],[130,555],[270,615],[700,620],[1200,614],[1240,560],[1290,405]],
  rooms:{en:[205,362,0],ws:[388,535,0],am:[560,690,0],ga:[712,845,0],si:[872,996,0],ma:[1020,1172,0]},R:{it:'ws',jp:'ma',de:'en',eg:'ga',co:'si',pl:'am',mx:'ga'},slot:{vn:[790,304],id:[1205,412],br:[112,436],se:[205,440],tr:[300,443],gb:[1040,430],kr:[960,436],us:[500,388],fr:[757,262],ca:[866,384],ng:[600,452]},top:92,w:[50,1293]},
 {s:.62,wl:503,deck:[[70,416],[390,428],[700,436],[1000,428],[1250,396]],lad:677,fl:[529,619],hull:[[52,412],[62,500],[130,560],[220,645],[700,660],[1200,648],[1270,610],[1255,500],[1292,390]],
  rooms:{ws:[200,370,0],am:[392,540,0],ga:[556,690,0],si:[712,850,0],ma:[866,1005,0],cr:[1022,1165,0],en:[245,410,1],bo:[430,588,1],sh:[604,762,1],pu:[775,950,1],ge:[972,1125,1]},R:{it:'ws',jp:'ma',de:'en',eg:'ga',co:'si',pl:'am',mx:'cr',in:'ma'},slot:{vn:[735,313],id:[1215,402],br:[105,417],se:[170,420],tr:[240,422],gb:[827,362],kr:[1090,418],us:[951,388],fr:[655,190],ca:[1150,410],ng:[560,434],au:[331,388]},top:61,w:[50,1293]}];
const LEN=S=>S.w[1]-S.w[0];
for(const S of SH.slice(1)){S.X=x=>CX+(x-CX)*S.s;S.Y=y=>WL+(y-S.wl)*S.s;S.pl=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<P[i][0])return mix(P[i-1][1],P[i][1],(x-P[i-1][0])/(P[i][0]-P[i-1][0]));return P.at(-1)[1]};S.dy=x=>S.pl(S.deck,x);
 // Hull sides at the water line, and its underside.
 const cross=(P,y)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])return mix(a[0],b[0],(y-a[1])/(b[1]-a[1]))}return P[0][0]};
 S.L=S.X(cross(S.hull,S.wl));S.RR=S.X(cross([...S.hull].reverse(),S.wl));S.LT=[S.X(S.hull[0][0]),S.Y(S.hull[0][1])];S.RT=[S.X(S.hull.at(-1)[0]),S.Y(S.hull.at(-1)[1])];S.bot=x=>S.Y(S.pl(S.hull.filter(p=>p[1]>S.wl),CX+(x-CX)/S.s))}
LV.forEach((L,i)=>{L.n=i+1;L.S=SH[L.ship];L.b=3+2*L.add.length+.6;L.have=LV.slice(0,i+1).flatMap(q=>q.add.map(a=>a[0]));L.old=LV.slice(0,i).flatMap(q=>q.add.map(a=>a[0]));L.warnAt=L.sec-13;L.newShip=i&&LV[i-1].ship!=L.ship});
// Guns: reload, damage, reach, what they can hit.
const AIR='pu',SURF='wrjBxt',DEEP='dsmU';
const GUN={vn:{k:'rifle',cd:.6,d:1,r:330,on:SURF+AIR+'m'},id:{k:'mg',cd:.11,d:.34,r:330,on:SURF+AIR},br:{k:'mg',cd:.115,d:.34,r:330,on:SURF+AIR},se:{k:'depth',cd:1.5,d:3,r:420,on:DEEP,sp:62},kr:{k:'tesla',cd:1.05,d:1.3,r:300,on:SURF+AIR},gb:{k:'cannon',cd:1.25,d:3,r:560,on:SURF+'U',sp:52},tr:{k:'flame',cd:.1,d:.16,r:240,on:SURF},us:{k:'quad',cd:2.3,d:2.4,r:600,on:SURF+AIR,sp:46},ca:{k:'freeze',cd:.12,d:.2,r:260,on:SURF+AIR},ng:{k:'torp',cd:2.2,d:5,r:600,on:DEEP+'rBj',sp:56},au:{k:'drone',cd:.12,d:.34,r:620,on:SURF+AIR}};
const HP={w:1.6,d:1.8,s:3,r:2.4,B:11,j:2,p:.9,u:1,m:1.5,U:12,t:1},V={w:[34,48],d:[34,46],s:[88,115],r:[26,34],B:[20,26],j:[105,130],p:[70,95],u:[34,44],m:[17,22],U:[30,36],t:[18,26]};
// ---------- The battle is simulated once, then every frame just reads it ----------
const DK={rifle:.1,mg:.09,tesla:.02,cannon:.2,flame:.28,freeze:.28,drone:.12,quad:.85,torp:1,depth:1.2};
const sims=[];
const sim=L=>{if(sims[L.n])return sims[L.n];const n=L.n,S=L.S,r=q=>rnd(n*1000+q),hk=[.6,.75,.85,.95,1.05,1.15,1.2,1.3,1.35,1.4][n-1]??1.5;
 const sd=[0,300,350,520,600][L.ship]+60,Z=[],SS=[],P=[],HIT=[],st=L.b-(n<2?3.5:7),en=L.sec-1;
 const add=(i,k,born,side,q)=>{const v=mix(...V[k],r(i+1600)),sp=r(i+4400);let a,b,c,dk=0;
  if('wrjBxt'.includes(k)){const e=side>0?S.RR:S.L,pile=k=='B'||k=='r'?14+40*sp:k=='j'?4:2+62*sp*sp;a=[CX+side*(sd+50*r(i+2000)),WL+(r(i+2800)-.5)*9];b=[e+side*pile,a[1]];c=null}
  else if(k=='d'||k=='s'||k=='m'){const y0=WL+(k=='m'?50:46)+r(i+2400)*170,half=side>0?S.RR-CX:CX-S.L;a=[CX+side*(sd+50*r(i+2000)),y0];const u=k=='d'?r(i+2900):.62+.38*r(i+2900),tx=CX+side*half*(k=='d'?mix(.12,1.02,u):mix(.8,1.03,u));const by=S.bot(tx);const v0=r(i+3000);b=k=='d'?[tx,by+7+5*sp]:v0<.5?[(side>0?S.RR:S.L)+side*(24+46*sp),mix(WL+22,by+30,v0*2)]:[CX+side*half*mix(.25,.95,u),by+16+26*sp];c=[CX+side*(half+60),mix(b[1],y0,.6)+20]}
  else if(k=='U'){a=[CX+side*(sd+90),WL+70+70*r(i+2400)];b=[side>0?S.RR+115+50*sp:S.L-115-50*sp,a[1]-14];c=null}
  else if(k=='p'){a=[CX+side*(sd+40),70+120*r(i+2400)];const x=mix(S.L+20,S.RR-20,r(i+2900));b=[x,S.Y(S.dy(CX+(x-CX)/S.s))-26-26*sp];c=[CX+side*sd*.35,40+60*sp]}
  else{const x=mix(S.L+10,S.RR-10,r(i+2900));a=[x+60*(sp-.5),-40];b=[x,S.Y(S.dy(CX+(x-CX)/S.s))-20];c=null}
  let len=0,p=a;for(let j=1;j<=12;j++){const q2=bez(a,c,b,j/12);len+=hypot(q2[0]-p[0],q2[1]-p[1]);p=q2}
  Z.push({i,k,side,born,v,a,b,c,T:len/v,ph:r(i+3600)*6,s:({w:.122,d:.122,s:.225,r:.19,B:.185,j:.185,p:.165,u:.17,m:.13,U:.32,t:.15}[k])*(.92+.16*r(i+4000)),hp:HP[k]*hk,die:1e9,sp,climb:k=='w'&&sp<.62&&r(i+77)<.7})};
 for(let i=0;i<L.N;i++){const surge=i>L.N*.62,q=r(i),born=surge?L.warnAt-2.5+(L.sec-5-L.warnAt+2.5)*q:st+(en-9-st)*q**.85,side=r(i+400)<.47?-1:1;let k=L.mix[floor(r(i+800)*L.mix.length)];
  if(surge){const w=L.warn;if(/UNDER|DEEP/.test(w)&&r(i+51)<.55)k='d';if(/FINS/.test(w)&&r(i+51)<.5)k='s';if(/LOOK|SKY/.test(w)&&r(i+51)<.5)k='p';if(/PARA/.test(w)&&r(i+51)<.5)k='u';if(/MINES/.test(w)&&r(i+51)<.14)k='m';if(/SUBS/.test(w)&&r(i+51)<.05)k='U'}
  if('BU'.includes(k)&&r(i+60)<(k=='U'?.86:.62))k='w';if(k=='m'&&r(i+61)<.75)k='d';if(k=='j'&&r(i+62)<.55)k='w';add(i,k,born,side)}
 Z.sort((a,b)=>a.born-b.born);
 // Where an enemy is, and what it is doing there.
 const pos=(z,t)=>{const e=t-z.born,u=e/z.T;if(u<1){const p=bez(z.a,z.c,z.b,max(0,u));if(z.k=='d'||z.k=='s'||z.k=='m'||z.k=='U')p[1]+=4*sin(t*2+z.ph)*(1-u);if(z.k=='p')p[1]+=7*sin(t*2.4+z.ph)*(1-u);return[p[0],p[1],0,e]}
  const d=e-z.T;if(z.climb&&d>.6){const g=E(.6,3.1,d),T=z.side>0?S.RT:S.LT,top=[z.side>0?S.RT[0]-16*z.sp*S.s*4:S.LT[0]+16*z.sp*S.s*4,S.Y(S.dy(z.side>0?S.deck.at(-1)[0]-40*z.sp:S.deck[0][0]+40*z.sp))-8];return[mix(z.b[0],top[0],g**.7),mix(z.b[1],top[1],g),g<1?1:2,d]}
  return[z.b[0],z.b[1]+('ds'.includes(z.k)?2*sin(t*3+z.ph):z.k=='U'?4*sin(t+z.ph):z.k=='p'?4*sin(t*4+z.ph):0),2,d]};
 const guns=L.have.filter(c=>GUN[c]&&S.slot[c]).map((c,i)=>{const[x,y]=S.slot[c];return{c,...GUN[c],x:S.X(x),y:S.Y(y),next:(L.add.some(a=>a[0]==c)?3.9+2*L.add.findIndex(a=>a[0]==c):L.b-3)+i*.13,b:0}});
 let hp=100;const HPt=[];
 for(let t=0;t<L.sec+10;t+=1/15){const live=Z.filter(z=>z.born<t&&z.die>t),Q=new Map(live.map(z=>[z,pos(z,t)]));
  for(const z of live){const p=Q.get(z);if(p[2]!=2)continue;if(z.k=='j'||z.k=='m'||z.k=='t'){z.die=t;z.how='boom';P.push({t,x:p[0],y:p[1],s:z.k=='j'?.4:.5,w:z.k=='m'?1:0});HIT.push([t,z.side,p[0]])}if(z.k=='U'){const m=floor((t-z.born-z.T-.6)/3.4);if(m>=0&&m!=(z.fm??-1)){z.fm=m;const x=z.side>0?S.RR:S.L,h=t+abs(x-p[0]+z.side*34)/95;SS.push({t,h,k:'etorp',x,y:p[1]*.4+(WL+26)*.6,x0:p[0]-z.side*34,y0:p[1]});if(h<L.sec-1){P.push({t:h,x,y:WL+26,s:.5,w:1});HIT.push([h,z.side,x])}}}}
  for(const g of guns){if(t<g.next||t>L.sec+5)continue;const c2=[];for(const z of live){if(z.hp<=0||!g.on.includes(z.k)&&!(z.k=='d'&&0))continue;const p=Q.get(z);if(p[2]>0&&z.k=='w'&&g.k=='cannon')continue;const d=hypot(p[0]-g.x,p[1]-g.y);if(d<g.r&&p[0]>CX-sd-20&&p[0]<CX+sd+20&&p[1]>10)c2.push([d,z,p])}
   if(!c2.length){g.next=t+.1;continue}c2.sort((a,b)=>a[0]-b[0]);g.b++;g.next=t+g.cd*(.9+.2*r(g.b+g.x))+(g.k=='mg'||g.k=='drone'?(g.b%7==0?.45:0):0);
   const h0=t+DK[g.k],hit=(z,d,how,h)=>{z.hp-=d;if(z.hp<=0&&z.die>1e8){z.die=h;z.how=how;if('jmtU'.includes(z.k)){const q=pos(z,h);P.push({t:h,x:q[0],y:q[1],s:z.k=='U'?.75:.42,w:'mU'.includes(z.k)?1:0})}}};
   const z=c2[g.k=='cannon'||g.k=='quad'||g.k=='depth'?floor(r(g.b+3)*min(6,c2.length)):g.k=='drone'?floor(r(g.b+3)*min(4,c2.length)):0][1];
   const area=(x,y,h,how)=>{for(const o of live){const q=pos(o,h);if(hypot(q[0]-x,(q[1]-y)*1.2)<g.sp)hit(o,g.d,how,h)}};
   if(g.k=='depth'){const y=pos(z,t+1.4),fall=.75,h=t+fall+max(.25,(y[1]-WL)/95),q=pos(z,h);SS.push({t,h,c:g.c,k:g.k,x:q[0],y:q[1]+4,fall});P.push({t:h,x:q[0],y:q[1]+4,s:.6,w:1});area(q[0],q[1]+4,h,'boom')}
   else if(g.k=='torp'){const q0=pos(z,t+1.6),dir=q0[0]>CX?1:-1,x0=dir>0?S.RR-30:S.L+30,h=t+.35+abs(q0[0]-x0)/190,q=pos(z,h);SS.push({t,h,c:g.c,k:g.k,x:q[0],y:max(WL+10,q[1]),x0,y0:WL+34,dir});P.push({t:h,x:q[0],y:max(WL+10,q[1]),s:.62,w:1});area(q[0],q[1],h,'boom')}
   else if(g.k=='tesla'){const T=c2.slice(0,4).map(q=>q[1]);SS.push({t,h:h0,c:g.c,k:g.k,via:T.map(q=>pos(q,h0).slice(0,2)),x:0,y:0});SS.at(-1).x=SS.at(-1).via[0][0];SS.at(-1).y=SS.at(-1).via[0][1];T.forEach(q=>hit(q,g.d,'zap',h0))}
   else if(g.k=='quad'){for(let i=0;i<4;i++){const o=c2[floor(r(g.b*5+i)*min(10,c2.length))][1],h=h0+i*.12,q=pos(o,h);SS.push({t:t+i*.12,h,c:g.c,k:g.k,x:q[0],y:q[1],j:i});P.push({t:h,x:q[0],y:q[1],s:.34,sp:abs(q[1]-WL)<16});area(q[0],q[1],h,'boom')}}
   else{const q=pos(z,h0);SS.push({t,h:h0,c:g.c,k:g.k,x:q[0],y:q[1]});if(g.k=='cannon'){P.push({t:h0,x:q[0],y:q[1],s:.46,sp:1});area(q[0],q[1],h0,'boom')}else if(g.k=='flame'||g.k=='freeze')c2.slice(0,5).forEach(o=>hit(o[1],g.d,g.k=='flame'?'burn':'ice',h0));else hit(z,g.d,'shot',h0)}}
  const bite=live.filter(z=>Q.get(z)[2]==2).length;if(t>L.b&&t<L.sec)hp-=min(1.4,bite*.06)*.12;HPt.push(hp)}
 for(let i=0;i<HIT.length;i++)if(i&&HIT[i][0]-HIT[i-1][0]<.1)HIT[i][3]=1;HIT.sort((a,b)=>a[0]-b[0]);
 const D=Z.filter(z=>z.die<1e8).map(z=>z.die).sort((a,b)=>a-b);
 const Q=[[.32,8],...HIT.map(h=>[h[0],9]),...P.filter(p=>p.s>.45).map(p=>[p.t,2])];
 return sims[n]={L,Z,S:SS,P,pos,D,Q,HIT,HPt,sd,guns}};
const bez=(a,c,b,u)=>c?[(1-u)*(1-u)*a[0]+2*u*(1-u)*c[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*c[1]+u*u*b[1]]:[mix(a[0],b[0],u),mix(a[1],b[1],u)];
let base=0;for(const L of LV){const s=sim(L);L.k0=base;base+=s.D.filter(d=>d<L.sec).length}const TOTAL=base;
// ---------- Water ----------
const TONE={day:['#0f7f94','#bff6ff'],dusk:['#0e4a5e','#ffd9b8'],night:['#0a2c4a','#a8d4ff'],storm:['#12403c','#cfe6dc'],red:['#22183e','#ffb3b0'],fog:['#3f7482','#ecf7f8']};
const wave=(x,u,sky)=>{const a=sky=='storm'?3.4:sky=='fog'?1:1.8;return WL+a*sin(x*.021+u*1.5)+a*.6*sin(x*.052-u*2.1)};
const back=(sky,u,cx,cy,z,SC)=>{const zb=1.06+(z-1)*.5,s=1920/1344*zb,wy=540+(WL-cy)*SC,ox=(cx-CX)*.35+16*sin(u*.035);const x0=960-(CX+ox)*s;c.setTransform(1,0,0,1,0,0);const b=BG[sky];let y=wy-WL*s;if(y>0)y=0;if(y+756*s<1080)y=1080-756*s;ST(1,0,0,1,0,0);c.drawImage(b,cl(x0,1920-1344*s,0),y,1344*s,756*s);return[s,x0,y]};
const bubbles=(x,y,u,n,sd,h=60,w=16,a=.8)=>{c.save();c.strokeStyle='#e6fbff';c.fillStyle='#ffffff30';for(let i=0;i<n;i++){const v=(u*(.5+.4*rnd(sd+i))+rnd(sd+i*3))%1,r=1+2.4*rnd(sd+i*7);const yy=y-h*v;if(yy<WL+2)continue;c.globalAlpha=a*(1-v);c.lineWidth=.8;c.beginPath();c.arc(x+(rnd(sd+i*5)-.5)*w+3*sin(u*4+i),yy,r,0,TAU);c.fill();c.stroke()}c.restore()};
const splash=(x,d,s,sd=0)=>{if(d<0||d>1.5)return;const g=1-exp(-d*7),f=1-E(.45,1.5,d);c.save();for(let i=0;i<9;i++){const q=(i-4)/4,h=(74-34*abs(q))*s*g*(1-.5*E(.5,1.5,d));for(let k=0;k<3;k++)spr('foam',x+q*(12+24*d)*s,WL-h*(k+.6)/3+30*d*d*s,(.045+.045*rnd(i+k+sd))*s*(1+.7*d),.8*f*(1-.2*k),i+k)}c.globalAlpha=f;c.fillStyle='#f2fdff';for(let i=0;i<16;i++){const a=-PI*(.18+.64*rnd(i+sd)),v=(90+90*rnd(i+3+sd))*s,X=x+v*cos(a)*d,Y=WL+v*sin(a)*d+150*d*d*s;if(Y<WL+2){c.beginPath();c.arc(X,Y,1.7*s+.5,0,TAU);c.fill()}}c.restore();c.save();c.globalAlpha=.7*f;c.strokeStyle='#f2fdff';c.lineWidth=1.6;c.beginPath();c.ellipse(x,WL+2,(18+70*d)*s,(3+6*d)*s,0,0,TAU);c.stroke();c.restore()};
const uboom=(x,y,s,d,sd=0)=>{if(d<0||d>1.9)return;const g=1-exp(-d*8);glow(x,y,150*s,'#d8fbffff',1*(1-cl(d/.35)));glow(x,y,70*s,'#ffd27aff',1.1*(1-cl(d/.18)));c.save();c.globalAlpha=.75*(1-cl(d/.6));c.strokeStyle='#eafdff';c.lineWidth=5*s*(1-cl(d/.6))+.6;c.beginPath();c.arc(x,y,115*s*g,0,TAU);c.stroke();c.restore();for(let i=0;i<14;i++){const a=rnd(i+sd)*TAU,v=(34+38*rnd(i+5))*s*g;spr('sea',x+v*cos(a),y+v*sin(a)*.8-34*d*s,(.07+.09*rnd(i+2))*s*(1+.5*d),.85*(1-E(.3,1.5,d)),i+d)}bubbles(x,y,sd+d*1.1,16,sd,90*s+30,70*s,1-d/1.9);if(y<WL+95)splash(x,d-.08,s*(1.25-(y-WL)/130),sd)};
// ---------- Camera ----------
const camOf=L=>L.cam??=(()=>{const k0=L.ship,zw=[0,1.72,1.6,1.24,1.1][k0],cyw=[0,352,346,338,334][k0],W=[CX,cyw,zw],S=L.S,k=[[0,CX,cyw,zw*1.08],[2.4,...W]],dr=(p,t)=>[p[0]+8*sin(t),p[1],p[2]*1.035];
 L.add.forEach((a,i)=>{const t=3+2*i,sl=S.slot[a[0]],rm=S.rooms[S.R[a[0]]],x=sl?S.X(sl[0]):S.X((rm[0]+rm[1])/2),y=sl?S.Y(sl[1])-14:S.Y(S.fl[rm[2]])-22;k.push([t,x,y,zw+.75],[t+1.4,x,y,zw+.82])});k.push([L.b+1,...W]);
 const Rr=[S.RR-40*S.s*2,WL-10,zw+.55],Lf=[S.L+40*S.s*2,WL-10,zw+.55],Un=[CX,WL+66,zw+.4],Rm=[S.X(700),S.Y(S.fl[0])-26,zw+.95],Up=[CX+30,WL-90,zw+.35];const shots=k0<2?[Rr,W,Rm,Lf,W]:[W,Rr,Rm,Un,W,Up,Lf,Rm];let t=L.b+1,i=0;
 while(t<L.warnAt-2){const q=shots[i++%shots.length];k.push([t+1.1,...q],[t+4.6,...dr(q,t)]);t+=5}
 k.push([L.warnAt+.7,...W],[L.warnAt+4.4,...dr(W,0)],[L.warnAt+5.6,...(/UNDER|DEEP|FINS|MINES/.test(L.warn)?Un:/LOOK|SKY|PARA/.test(L.warn)?Up:Rr)],[L.warnAt+9.5,...W],[L.sec,...dr(W,1)]);return k.sort((a,b)=>a[0]-b[0])})();
// ---------- The crew ----------
const JOB={it:['ammo','fix','fix'],jp:['work','visit'],de:['work','fix'],eg:['food'],co:['medic'],pl:['ammo','ammo'],mx:['veg','work'],in:['visit','work'],se:['ammo','fix']},ACT={it:'fix',jp:'radar',de:'pedal',eg:'cook',co:'heal',pl:'sort',mx:'water',in:'radar',se:'sort'};
const BRD=[0,9.5,10.5,11,11.5];
const route=(L,a,b)=>{const S=L.S,P=[],yy=(q)=>q.row<0?S.Y(S.dy(q.x)):S.Y(S.fl[q.row]),pt=(x,r)=>[S.X(x),yy({x,row:r})];const deckTo=(x0,x1)=>{const v=S.deck.map(p=>p[0]).filter(x=>x>min(x0,x1)&&x<max(x0,x1));if(x1<x0)v.reverse();return v.map(x=>pt(x,-1))};
 P.push(pt(a.x,a.row));if(a.row==b.row){if(a.row<0)P.push(...deckTo(a.x,b.x));P.push(pt(b.x,b.row));return P}const l=S.lad+(a.o??0);if(a.row<0)P.push(...deckTo(a.x,l));P.push(pt(l,a.row),pt(l,b.row));if(b.row<0)P.push(...deckTo(l,b.x));P.push(pt(b.x,b.row));return P};
const segV=(a,b)=>abs(a[0]-b[0])<1.5?62:92;
const pathLen=P=>{let t=0;for(let i=1;i<P.length;i++)t+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])/segV(P[i-1],P[i]);return t};
const pathPos=(P,d)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=hypot(b[0]-a[0],b[1]-a[1])/segV(a,b);if(d<=l){const k=l?d/l:1,v=abs(a[0]-b[0])<1.5&&a[1]!=b[1];return[mix(a[0],b[0],k),mix(a[1],b[1],k),v,v?0:b[0]>a[0]?1:-1]}d-=l}const e=P.at(-1);return[e[0],e[1],false,0]};
// Trouble on board: leaks where the hull is hit, fires on deck level, and one big emergency per level.
const evOf=L=>L.ev2??=(()=>{const s=sim(L),S=L.S,E0=[],R=Object.entries(S.rooms),low=S.fl.length-1;let last=-9;for(const h of s.HIT){if(h[0]-last<4.5||h[0]<L.b)continue;last=h[0];const c0=R.filter(q=>q[1][2]==low).sort((a,b)=>abs(S.X((a[1][0]+a[1][1])/2)-h[2])-abs(S.X((b[1][0]+b[1][1])/2)-h[2]))[0][1];E0.push({k:'leak',a:h[0]+.12,x:h[1]>0?c0[1]-16:c0[0]+16,wall:h[1],r:c0,dur:3})}
 if(L.n>1){const a=L.n>2?L.b+9.5+(L.n%3)*2:L.warnAt+2,q=R[floor(rnd(L.n*7+2)*R.length)][1],fire=L.n%2;E0.push({k:fire?'fire':'leak',big:1,a,x:(q[0]+q[1])/2,wall:rnd(L.n)>.5?1:-1,r:q,dur:3.4})}
 return E0.filter(e=>!E0.some(o=>o!=e&&o.big&&!e.big&&abs(o.a-e.a)<7)).sort((a,b)=>a.a-b.a)})();
const plan=(L,have)=>{const S=L.S,home=have.filter(q=>S.R[q]&&S.rooms[S.R[q]]).map((q,i)=>{const r=S.rooms[S.R[q]],same=have.filter(o=>S.R[o]==S.R[q]);return{q,x:mix(r[0],r[1],(same.indexOf(q)+1)/(same.length+1)),row:r[2],o:(CC.indexOf(q)%2?10:-10)}});for(const q of['se','kr','id','br','tr'])if(have.includes(q)&&S.slot[q])home.push({q,x:S.slot[q][0],row:-1,o:0,gun:1});return home};
const crew=(L,u,s,have,away)=>{const n=L.n,S=L.S,BR=BRD[L.ship],home=plan(L,have),guns=s.guns.filter(g=>have.includes(g.c)&&!['fr','au'].includes(g.c)),EV=evOf(L),RESP=new Map(),busy=new Set();
 const hits=s.HIT.map(h=>h[0]),panic=hits.some(a=>u>a&&u<a+1.1);
 // Gunners run down too when it gets really bad.
 for(const e of EV){if(u<e.a-.01||u>e.a+14)continue;const need=e.big?min(5,max(2,floor((e.r[1]-e.r[0])*S.s/(BR*2.15)))):1,row=e.r[2],picks=[];for(let m=0;m<need;m++){const tx=e.big?mix(e.r[0]+20,e.r[1]-20,need<3?[.2,.8][m]:need<4?[.5,0,1][m]:need<5?[.33,.67,0,1][m]:[.5,0,1,.25,.75][m]):e.x-e.wall*26;let best=null;for(const h of home){if(busy.has(h.q))continue;const P=route(L,h,{x:tx,row}),T=pathLen(P);if(T>6)continue;if(!best||T<best.T)best={h,P,T,tx}}if(!best)break;busy.add(best.h.q);picks.push(best)}
  if(!picks.length)continue;picks.forEach((p,m)=>{p.T0=p.T;p.T+=m*.22});const T1=max(...picks.map(p=>p.T));e.arr=e.a+min(...picks.map(p=>p.T));e.done=e.a+T1+e.dur+(e.big?.8:0);picks.forEach((p,m)=>{RESP.set(p.h.q,{e,P:p.P,T:p.T0,end:e.done,m,tx:p.tx});if(p.h.gun&&u>e.a+m*.22&&u<e.done+p.T0)away.add(p.h.q)})}
 // Water and fire in the rooms, behind the crew.
 for(const e of EV){if(u<e.a||u>(e.done??e.a+9)+2.5)continue;const arr=e.arr??e.a+8,done=e.done??e.a+9,x0=S.X(e.r[0]-8),x1=S.X(e.r[1]+8),fy=S.Y(S.fl[e.r[2]]),H=(L.ship==4?88:L.ship==3?104:150)*S.s,f=u<arr?cl((u-e.a)/(e.big?2.2:1.2)):1-cl((u-arr)/(done-arr));c.save();c.beginPath();c.rect(x0,fy-H,x1-x0,H+3);c.clip();
  if(e.k=='leak'){const hx=S.X(e.big?(e.wall>0?e.r[1]+2:e.r[0]-2):e.x+e.wall*8),hy=fy-H*.55,lv=(e.big?.5:.2)*H*min(1,f*1.3+(u>arr?.12*(1-cl((u-done)/2)):0)*(u>arr?1:0));if(f>0){const D=-e.wall*(e.big?64:34);for(let k=0;k<3;k++){c.beginPath();c.moveTo(hx,hy+k*2-2);c.quadraticCurveTo(hx+D*(.5+.1*k)*f,hy-2,hx+D*(1+.12*k)*f,fy-lv);c.strokeStyle=['#dffaff','#8fdcf0','#ffffff'][k];c.globalAlpha=.85;c.lineWidth=(e.big?6:3.4)*(1-.25*k)*(.6+.4*f);c.stroke()}c.globalAlpha=1;for(let i=0;i<8;i++){const v=(u*2.3+i/8)%1;spr('foam',hx+D*f+(rnd(i)-.5)*26*v,fy-lv-10*v,.02+.03*v,.8*(1-v),i)}}
   if(lv>.6){const g=c.createLinearGradient(0,fy-lv,0,fy);g.addColorStop(0,'#7fe4f5cc');g.addColorStop(1,'#1d7f9ad0');c.fillStyle=g;c.beginPath();c.moveTo(x0,fy+3);for(let x=x0;x<=x1+4;x+=4)c.lineTo(x,fy-lv+1.3*sin(x*.3+u*7));c.lineTo(x1+4,fy+3);c.fill();e.lv=lv}else e.lv=0}
  else if(f>0){const w=x1-x0,cx=(x0+x1)/2;c.fillStyle=`rgba(40,14,6,${.45*f})`;c.fillRect(x0,fy-H,w,H);glow(cx,fy-14,w*.7*f,'#ff6a20ff',.7*f);for(let m=0;m<11;m++){const v=(u*2.2+m/11+rnd(m)*.3)%1;spr('ex1',cx+(m/10-.5)*w*.86,fy-4-20*v*f,(.075+.06*(1-v))*f*(1+.3*sin(u*9+m)),(1-v)*.95,u*2+m)}for(let m=0;m<6;m++){const v=(u*.6+m/6)%1;spr('sm1',cx+(m-2.5)*w*.15,fy-H+12-8*v,.07+.08*v,.7*f,m)}}
  else for(let m=0;m<5;m++){const v=cl(u-done);spr('sm0',(x0+x1)/2+(m-2)*(x1-x0)*.18,fy-16-20*v,.06+.05*v,.6*(1-v),m)}
  c.restore()}
 const out=[];
 home.forEach((h,i)=>{const q=h.q;if(h.gun&&!away.has(q))return;const ci=CC.indexOf(q),bi=L.add.findIndex(a=>a[0]==q),jn=bi>=0?cl((u-3-bi*2)/.35):1;if(jn<=0)return;const fy=h.row<0?S.Y(S.dy(h.x)):S.Y(S.fl[h.row]);let x=S.X(h.x),y=fy,dir=cos(u*.9+i)>0?1:-1,vert=0,mode='idle',carry=null;
  const start=(bi>=0?3+bi*2+1:0)+rnd(ci*3+n)*2,jobs=JOB[q]??['visit'];let t0=start,job='work',P=null,T=0,work=0,load=null,t=0;
  for(let k=0;k<80&&t0<=u;k++){const R=sd=>rnd(ci*31+k*17+n*5+sd);job=jobs[k%jobs.length];let D=null;load=null;work=1;
   if(job=='ammo'&&guns.length){const g=guns[floor(R(1)*guns.length)],sx=S.slot[g.c][0];D={x:cl(sx+(R(2)>.5?34:-34)/S.s*.5,S.deck[0][0]+10,S.deck.at(-1)[0]-10),row:-1};load='ammo'}
   else if(job=='fix'){const deckFix=R(3)>.45,o=home.filter(a=>a.q!=q&&!a.gun);if(deckFix)D={x:mix(S.deck[0][0]+40,S.deck.at(-1)[0]-60,R(4)),row:-1};else if(o.length){const a=o[floor(R(4)*o.length)];D={x:a.x+(R(5)-.5)*60,row:a.row}}work=2.2}
   else if(job!='work'){const o=home.filter(a=>a.q!=q&&!a.gun);if(R(8)>.5&&guns.length&&job!='visit'){const g=guns[floor(R(6)*guns.length)];D={x:cl(S.slot[g.c][0]-26,S.deck[0][0]+10,1200),row:-1}}else if(o.length){const a=o[floor(R(6)*o.length)];D={x:a.x+(R(7)>.5?26:-26),row:a.row}}load=job=='visit'?null:job;work=.9}
   P=D?route(L,h,D):null;T=P?pathLen(P):0;const dur=P?2*T+work+.4+R(8):1.8+2*R(9);if(u<t0+dur){t=u-t0;break}t0+=dur;P=null}
  if(P){if(t<T){const p=pathPos(P,t);[x,y,vert]=p;dir=p[3]||dir;mode='go';carry=load}else if(t<T+work){[x,y]=P.at(-1);mode='job'}else if(t<2*T+work){const p=pathPos([...P].reverse(),t-T-work);[x,y,vert]=p;dir=p[3]||dir;mode='go'}}
  const rs=RESP.get(q);if(rs){const tt=u-rs.e.a-rs.m*.22;if(tt<0);else if(tt<rs.T){const p=pathPos(rs.P,tt);[x,y,vert]=p;dir=p[3]||dir;mode='go';carry=null}else if(u<rs.end){[x,y]=rs.P.at(-1);vert=0;mode='resp';dir=rs.e.k=='fire'?(S.X((rs.e.r[0]+rs.e.r[1])/2)>x+1?1:-1):rs.e.wall}else if(u<rs.end+rs.T){const p=pathPos([...rs.P].reverse(),u-rs.end);[x,y,vert]=p;dir=p[3]||dir;mode='go';carry=null}}
  if(mode=='idle')x+=ACT[q]=='pedal'?0:9*sin(u*.8+i*2);
  if(panic&&mode=='idle')x+=3*sin(u*38+i);
  const run=mode=='go'&&!vert,bob=run?abs(sin(u*15+i))*3.2:vert?0:abs(sin(u*3+i))*1,r=BR*(jn<1?.4+.6*jn+.25*sin(jn*PI):1),by=y-BR-bob,fl=mode=='resp'&&rs.e.lv?min(rs.e.lv*.55,7):0;
  if(vert){c.save();c.strokeStyle='#17100e';c.lineWidth=.8;c.restore()}
  ball(q,x,by-fl*.4,r,{look:vert?0:dir,rot:run?dir*.12:vert?.08*sin(u*12+i):0,sq:run?.05*sin(u*28+i):0});
  if(rs&&rs.e.k=='fire'&&mode!='idle'&&mode!='job'){c.save();c.translate(x,by);c.scale(BR/14,BR/14);c.translate(-x,-by);extinguisher(x,by,dir,u,i,mode=='resp',x+dir*46);c.restore()}
  else if(mode=='resp'){const sw=sin(u*11+i),hx=x+dir*(BR+3);if(rs.m%2==0||!rs.e.big){stroke([x+dir*5,by-3,x+dir*(9+5*sw),by-10+9*max(0,sw)],'#cfc6b8',2);if(sw>.8)sparks(hx+dir*4,by+1,u,ci,'#ffd27a')}else{prop('ammo',hx,by+2,u,i);for(let m=0;m<4;m++){const v=(u*1.7+m/4)%1;c.fillStyle='#bff2ff';c.globalAlpha=1-v;c.beginPath();c.arc(hx+dir*26*v,by-6-26*v+44*v*v,1.8,0,TAU);c.fill();c.globalAlpha=1}}}
  if(carry)prop(carry,x,by-r-3,u,i);
  if(mode=='job'&&job=='fix')sparks(x+dir*BR,by+3,u,ci);
  if(mode=='idle'){const a=ACT[q],ex=x+dir*BR;if(a=='pedal')glow(x,by,22,'#ffe06aff',.2+.2*abs(sin(u*16)));else if(a=='radar'&&sin(u*1.6+i)>.3){c.save();c.strokeStyle='#7dffb0';c.globalAlpha=.7;c.lineWidth=1.1;c.beginPath();c.arc(ex+3,by-7,3+6*((u*2)%1),0,TAU);c.stroke();c.restore()}else if(a=='cook')for(let m=0;m<3;m++){const v=(u*1.2+m/3)%1;spr('sm0',ex+3*sin(u+m),by-6-16*v,.02+.025*v,.5*(1-v),m)}else if(a=='fix'&&sin(u*1.3+i)>.2)sparks(ex,by+3,u,ci)}
  const top=by-r-5,sz=L.ship<3?.72:.95;const sy=(txt,col,a,dy=0)=>{c.save();c.translate(x,top-dy);c.scale(sz,sz);say(0,0,txt,col,a);c.restore()};
  if(rs){const d=u-rs.e.a-rs.m*.22;if(d>0&&d<1.9)out.push(()=>sy(rs.e.big?(rs.e.k=='fire'?['BIG FIRE!','HELP!','COMING!','WATER!','HURRY!']:['WE ARE LEAKING!','PUMPS!','COMING!','PATCH IT!','HURRY!'])[rs.m]:rs.e.k=='fire'?'FIRE!':'LEAK!',rs.e.k=='fire'?'#d9372b':'#0b6f8f',1-E(1.5,1.9,d),rs.m%2*23))}
  else if(mode=='go'&&carry&&t<.9)out.push(()=>sy({ammo:'AMMO!',food:'FOOD!',medic:'MEDIC!',veg:'CHILI!'}[carry],'#3a5a1a',1-E(.7,.9,t),12));
  else if(mode=='job'&&job=='fix'&&t<T+.8)out.push(()=>sy('FIX IT!','#1a4a7a',1))});
 return out};
// ---------- Enemies ----------
const DUR1=1.7;
const foe=(z,s,u,S)=>{if(u<z.born)return;const d=u-z.die;if(d>DUR1)return;const td=min(u,z.die),p=s.pos(z,td);let[x,y,st]=p,rot=0,a=1,f=z.side,P='',nm,sc=z.s*({1:.92,2:.96}[S==SH[1]?1:S==SH[2]?2:0]??1.12);const wk=u*(z.v/14)+z.ph;
 const tan=()=>{const q=s.pos(z,td+.05);return[(q[0]-x),(q[1]-y)]};
 if(z.k=='w')nm=st&&z.climb&&p[3]>.6?'cl'+(floor(u*4+z.ph)%2):'sw'+(floor(wk*1.3)%4);else if(z.k=='d')nm='dv'+(floor(wk*1.5)%4);else if(z.k=='s')nm='sh'+(floor(u*5+z.ph)%2);else if(z.k=='p')nm='pe'+(floor(u*5+z.ph)%2);else nm={r:'raft',j:'jet',B:'fat',u:'para',m:'mine',U:'sub',t:'tox'}[z.k];
 if(!st&&(z.k=='d'||z.k=='s')){const[q,w]=tan();rot=f*-atan2(w,abs(q)+.01)*-1*(1);rot=atan2(w,abs(q)+.001)*(q<0?-1:1);f=q<0?1:-1}
 if(st&&z.k=='d'){rot=(f>0?.9:-.9)+.12*sin(u*9+z.ph)}if(st&&z.k=='s')x-=z.side*7*max(0,sin(u*7+z.ph));if(st==2&&z.k=='p')rot=.2*sin(u*8+z.ph);
 if(z.k=='w'&&nm[0]=='s'&&!st)y+=1.5*sin(u*3+z.ph);if('rBjt'.includes(z.k)){y+=1.6*sin(u*2.4+z.ph);rot=.05*sin(u*2+z.ph)}if(z.k=='m')rot=.1*sin(u+z.ph);if(z.k=='u')rot=.12*sin(u*1.7+z.ph);
 if(d>0){const h=z.how,W=y>WL+14,b=h=='boom'?1.6:1;if('jmU'.includes(z.k)&&z.k!='U')return;if(h=='burn'||h=='zap')P='B';if(h=='ice')P=d<.5?'I':'';if(h=='ice'&&d>.5){const e=d-.5;if(e>.4)return;c.save();c.fillStyle='#d6f8ff';c.globalAlpha=1-e/.4;for(let i=0;i<8;i++){const q=rnd(z.i+i)*TAU;c.fillRect(x+60*e*cos(q),y-6+60*e*sin(q)+80*e*e,3.4,2.6)}c.restore();return}
  if(h!='ice'){if(W){y+=26*d+(h=='boom'?0:0);x+=z.side*(h=='boom'?46*(1-exp(-d*3)):8*d);rot+=(rnd(z.i)-.5)*(h=='boom'?9:3)*(1-exp(-d*2));a=1-E(.8,DUR1,d)}
   else{const up=(st||z.k=='p'||z.k=='u'?40:88)*(.5+z.sp)*b,vx=z.side*(40+60*z.sp)*b,Y=y-up*d+190*d*d;x+=vx*min(d,.9);if(Y<WL+6){y=Y;rot+=z.side*d*(4+4*z.sp)}else{const tw=(up+sqrt(up*up+760*(WL+6-y)))/380,e=d-tw;y=WL+6+22*max(0,e);rot+=z.side*tw*(4+4*z.sp)+e*.6;a=1-E(.35,1,e);if(e<.7&&e>0){c.save();c.globalAlpha=.8*(1-e/.7);for(let i=0;i<4;i++)spr('foam',x+(i-1.5)*9*(1+e),WL-10*sin(e/.7*PI),.03+.03*e,1,i);c.restore()}}}}}
 if(a<=0)return;const i=I[P+nm]??I[nm];
 const ay=z.k=='u'?.5:nm.startsWith('cl')?.55:z.k=='r'?.9:z.k=='B'?1:z.k=='j'?.72:z.k=='t'?.6:.5;
 if(z.k=='B'){if(d<0)spr('rbase',x,y+1,.24,a,rot,.5,.55,f);spr((P||'')+'fat',x,y-7,sc*1.12,a,rot,.5,1,f);return}
 spr(I[P+nm]?P+nm:nm,x,y,z.k=='s'?sc*1.05:sc,a,rot,.5,ay,f);
 if(z.k=='d'&&d<0&&floor(z.ph*9)%3==0)bubbles(x-f*8,y-8,u,4,z.i,34,7,.7);if(z.k=='U'&&d<0){glow(x-z.side*28,y-2,16,'#8dff5aff',.35+.2*sin(u*5));bubbles(x+z.side*42,y,u,7,z.i,20,10,.7)}
 if(z.k=='j'&&d<0){for(let k=0;k<6;k++){const v=(u*3+k/6)%1;spr('foam',x+z.side*(20+34*v),y+2-9*sin(v*PI),.03+.045*v,.8*(1-v),k)}}
 if(d>0&&d<.13&&z.how=='shot')spr('ex0',x,y,.1,1-d/.13)};
const GSC=[0,.15,.155,.2,.2];
// ---------- Weapons on deck ----------
const ball0=ball;
const WS=[0,.60,.66,.80,.92];
const mount=(g,u,s,L)=>{const S=L.S,k=WS[L.ship];return[g.x,g.y,k]};
const arms=(L,u,s,have,away)=>{const ball=(q,...a)=>{if(!away.has(q))ball0(q,...a)};const S=L.S,k=WS[L.ship],BR=BRD[L.ship],last={},mz={};for(const q of s.S){if(q.t>u)break;if(q.c)last[q.c]=q}
 for(const g of s.guns.concat(['fr'].filter(q=>S.slot[q]).map(q=>({c:q,x:S.X(S.slot[q][0]),y:S.Y(S.slot[q][1])})))){const q=g.c;if(!have.includes(q))continue;const bi=L.add.findIndex(a=>a[0]==q),jd=(u-3-bi*2)/.5,r=bi<0?1:jd<=0?0:1+.18*sin(cl(jd)*PI)*(1-cl(jd))-(1-cl(jd))**2;if(r<=0)continue;
  const l=last[q],d=l?u-l.t:9,X=g.x,Y=g.y+1,def=q=='br'||q=='se'||q=='tr'?-1:1,dir=l&&d<2?(l.x<X?-1:1):def,i=CC.indexOf(q),bob=sin(u*5+i)*.8,kick=d<.3?exp(-d*14):0,br=BR*r;
  if(q=='vn'){const an=l&&d<1.6?atan2(l.y-(Y-BR),abs(l.x-X)):.02;ball(q,X-dir*3,Y-BR+bob,br,{look:dir});c.save();c.translate(X+dir*BR*.6,Y-BR*.6);c.scale(dir,1);c.rotate(cl(an,-1.2,1));c.scale(.125*BR/10.5,.125*BR/10.5);c.drawImage(I.rifle,-70-kick*40,-40);c.restore();mz.vn=[X+dir*BR*2.9,Y-BR*.5+BR*2.3*sin(cl(an,-1.2,1))]}
  else if(q=='id'||q=='br'){ball(q,X-dir*21*k,Y-BR*1.7+bob,br,{look:dir});spr('nest1',X-dir*kick*2,Y+2,.25*k*r,1,0,.5,.955,dir);mz[q]=[X+dir*40*k,Y-30*k]}
  else if(q=='kr'){ball(q,X-26*k,Y-BR+bob,br,{look:1});spr('tesla',X,Y,.36*k*r,1,0,.5,1);mz.kr=[X,Y-78*k];glow(X,Y-76*k,30*k,'#7fd8ffff',.4+.5*kick+.2*sin(u*23));if(sin(u*9)>.4)bolt(X,Y-78*k,X+30*k*sin(u*31),Y-42*k,floor(u*20),.45)}
  else if(q=='gb'){const P=[X+21*k*dir,Y-47*k],a2=cl(l&&d<4?atan2(l.y-P[1],abs(l.x-P[0])):-.12,-.7,.3);c.save();c.translate(X,Y);c.scale(dir*r,r);c.save();c.translate(21*k,-47*k);c.rotate(a2);c.drawImage(I.barrel,(-18-13*kick)*k,-23*k,132*k,46*k);c.restore();spr('dome',-4*k,2,.37*k,1,0,.52,.955);c.restore();mz.gb=[P[0]+dir*114*k*cos(a2),P[1]+114*k*sin(a2)];ball(q,X-dir*4*k,Y-72*k+bob,br,{look:dir})}
  else if(q=='tr'||q=='ca'){ball(q,X-dir*37*k,Y-BR+bob,br,{look:dir});spr(q=='tr'?'flame':'freeze',X-dir*kick*1.5,Y+1,.27*k*r,1,0,.5,1,dir);mz[q]=[X+dir*38*k,Y-35*k]}
  else if(q=='us'){ball(q,X-dir*37*k,Y-BR+bob,br,{look:dir});spr('quad',X-dir*kick*3,Y+1,.27*k*r,1,0,.5,1,dir);mz.us=[X+dir*22*k,Y-50*k]}
  else if(q=='se'){ball(q,X+24*k,Y-BR+bob,br,{look:dir});
   // A tilted steel rack with drums that roll off the edge.
   c.save();c.translate(X,Y);c.scale(k*r*-1,k*r);c.lineWidth=1.8;c.strokeStyle='#17100e';c.fillStyle='#4d5358';c.beginPath();c.moveTo(-26,-30);c.lineTo(26,-16);c.lineTo(26,-11);c.lineTo(-26,-25);c.closePath();c.fill();c.stroke();for(const[a,b]of[[-20,-25],[4,-18],[20,-13]]){c.fillStyle='#3c4146';c.fillRect(a-2,b,4,-b);c.strokeRect(a-2,b,4,-b)}const sh=d<1.1?14*(1-E(.15,1.1,d)):0;for(let m=0;m<4;m++){const xx=-19+m*13-sh,yy=-37.5+(xx+26)*.27;if(m==3&&d<.16)continue;const gr=c.createRadialGradient(xx-2,yy-2,1,xx,yy,7);gr.addColorStop(0,'#8a9a6a');gr.addColorStop(1,'#38402a');c.beginPath();c.arc(xx,yy,6.4,0,TAU);c.fillStyle=gr;c.fill();c.stroke();c.beginPath();c.arc(xx,yy,3.4,0,TAU);c.lineWidth=1;c.stroke();c.lineWidth=1.8}c.restore();mz.se=[X-26*k,Y-24*k]}
  else if(q=='ng'){ball(q,X-26*k,Y-BR+bob,br,{look:dir});c.save();c.translate(X,Y);c.scale(dir*k*r,k*r);for(const m of[0,1]){spr('torp',4-kick*6,-10-m*13,.17,1,0,.5,.5,-1)}c.fillStyle='#4a4f55';c.strokeStyle='#17100e';c.lineWidth=1.8;for(const a of[-14,16]){c.fillRect(a,-28,6,28);c.strokeRect(a,-28,6,28)}c.restore();mz.ng=[X+dir*28*k,Y-18*k]}
  else if(q=='fr'){const a=(sin(u*.55)>0?0:PI)+.25*sin(u*.9);ball(q,X-14*k,Y-BR+bob,br,{look:cos(a)});const nt=L.sky=='night'||L.sky=='storm'||L.sky=='fog';spr('light',X+6*k,Y+1,.2*k*r,1,0,.5,1,cos(a)>0?1:-1);mz.fr=[X+6*k,Y-30*k,a,nt?(L.sky=='fog'?.3:.55):.07]}
  else if(q=='au'){ball(q,X,Y-BR+bob,br,{look:dir});mz.auB=1}}
 return mz};
const beam=(m,u)=>{const[x,y,a,A]=m;c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,4,x,y,420);g.addColorStop(0,`rgba(255,244,200,${A})`);g.addColorStop(1,'rgba(255,244,200,0)');c.fillStyle=g;c.beginPath();c.moveTo(x,y);c.arc(x,y,420,a-.13,a+.13);c.fill();c.restore();glow(x,y,26,'#fff4c8ff',.9)};
const shots=(L,u,s,mz,under)=>{for(const q of s.S){if(q.t>u)break;const d=u-q.t,T=q.h-q.t;if(d>max(1.4,T+.3))continue;const uw='torp etorp depth'.includes(q.k);if(uw!=under)continue;
  if(q.k=='etorp'||q.k=='torp'){const e=q.k=='torp'?d-.35:d,Te=q.k=='torp'?T-.35:T;if(q.k=='torp'&&e<0){const m=mz.ng;if(m){const v=d/.35;spr('torp',mix(m[0],q.x0,v),mix(m[1],q.y0,v)-14*sin(v*PI),.13,1,q.dir*.5*v,.5,.5,-q.dir)}continue}const v=e/Te;if(v<1){const x=mix(q.x0,q.x,v),y=mix(q.y0,q.y,v),dir=q.x>q.x0?1:-1;bubbles(x-dir*30,y+2,u*2,9,q.t*9,16,26,.9);for(let i=0;i<5;i++)spr('sea',x-dir*(22+i*11),y+(rnd(i+floor(u*20))-.5)*5,.03+.008*i,.5-.09*i,i);spr('torp',x,y,.135,1,atan2(q.y-q.y0,abs(q.x-q.x0))*dir,.5,.5,-dir);if(q.k=='etorp')glow(x+dir*18,y,14,'#ff4a2aff',.5+.4*sin(u*20))}continue}
  if(q.k=='depth'){const m=mz.se;if(!m)continue;const v=d/q.fall;let x,y;if(v<1){x=mix(m[0],q.x,v);y=mix(m[1],WL,v)-70*sin(v*PI)*(1-.4*v)}else{const w=(d-q.fall)/(T-q.fall);if(w>=1)continue;x=q.x;y=mix(WL,q.y,w);bubbles(x,y,u,6,q.t*7,30,8,.9)}c.save();c.translate(x,y);c.rotate(d*7);c.fillStyle='#17100e';c.fillRect(-5.4,-6.8,10.8,13.6);c.fillStyle='#6f7f4c';c.fillRect(-4.2,-5.6,8.4,11.2);c.fillStyle='#c94a2c';c.fillRect(-4.2,-1.5,8.4,3);c.restore();if(v>=1&&d-q.fall<.6)splash(q.x,d-q.fall,.42,q.t);continue}
  const m=mz[q.c];if(!m)continue;
  if(q.k=='rifle'||q.k=='mg'||q.k=='drone'){if(d<.07){spr('ex0',...m,q.k=='rifle'?.12:.095,1,d*40+q.t*9);glow(...m,38,'#ffb84aff',.7)}const v=d/T;if(v<1.25){const a=cl(v-.3),b=cl(v);stroke([mix(m[0],q.x,a),mix(m[1],q.y,a),mix(m[0],q.x,b),mix(m[1],q.y,b)],'#ff8a2a66',3.6);stroke([mix(m[0],q.x,a),mix(m[1],q.y,a),mix(m[0],q.x,b),mix(m[1],q.y,b)],'#fff0bd',1.3)}const e=d-T;if(e>0&&e<.35&&abs(q.y-WL)<16){c.save();c.globalAlpha=1-e/.35;spr('foam',q.x,WL-10*e*3,.035+.06*e,1,q.t);c.restore()}}
  else if(q.k=='tesla'){if(d<.26){let p=m;for(const w of q.via){bolt(...p,...w,floor(u*30)*7+w[0],1.2*(1-d*2));glow(...w,30,'#8fe4ffff',1-d*3);p=w}}}
  else if(q.k=='cannon'){const v=d/T;if(d<.13){spr('ex0',...m,.3,1-d/.13,d*9);glow(...m,130,'#ffbb55ff',1-d/.13)}if(d<1)spr('sm0',m[0],m[1]-22*d,.09+.18*d,.6*(1-d),d);if(v<1){const a=max(0,v-.3);stroke([mix(m[0],q.x,a),mix(m[1],q.y,a),mix(m[0],q.x,v),mix(m[1],q.y,v)],'#ff9a3a77',7);stroke([mix(m[0],q.x,a),mix(m[1],q.y,a),mix(m[0],q.x,v),mix(m[1],q.y,v)],'#fff6d8',2.6)}}
  else if(q.k=='flame'||q.k=='freeze'){const v=d/.55;if(v<1){const l=hypot(q.x-m[0],q.y-m[1])+1,R=min(190,l+20),w=1-(1-v)**1.6,x=m[0]+(q.x-m[0])/l*R*w,y=m[1]+(q.y-m[1])/l*R*w-12*v*v+8*(rnd(q.t*31)-.5)*v;if(q.k=='flame'){spr(v<.6?'ex1':'ex2',x,y,.035+.15*v,1-v**3,q.t*5+d*5);if(v<.6)glow(x,y,36,'#ff8a2aff',.22)}else{spr('ice',x,y,.045+.17*v,.8*(1-v**2),q.t*5);if(v<.4)glow(x,y,28,'#9fe8ffff',.25)}}}
  else if(q.k=='quad'){const v=d/T;if(v<1){const P=w=>[mix(m[0],q.x,w),mix(m[1],q.y,w)-170*4*w*(1-w)*.6],p=P(v),o=P(v-.03);for(let i=1;i<8;i++){const w=v-i*.045;if(w>0)spr('sm0',...P(w),.03+.013*i,.6-.07*i,i)}c.save();c.translate(...p);c.rotate(atan2(p[1]-o[1],p[0]-o[0]));c.fillStyle='#17100e';c.fillRect(-9,-3.2,19,6.4);c.fillStyle='#6f8a3c';c.fillRect(-8,-2.2,13,4.4);c.fillStyle='#d0472f';c.fillRect(5,-2.2,4,4.4);c.restore();glow(...o,20,'#ffb04aff',.9)}}}};
// ---------- The ship with everything on it ----------
const hullPose=(L,u,s)=>{const a=L.sky=='storm'?1.9:1,j=s.Q.reduce((m,[h,p])=>{const d=u-h;return p>8&&d>0&&d<1.2?m+4.5*exp(-d*3.5)*sin(d*13):m},0);return[2.6*a*sin(u*1.15)+j*.6,(.0085*a*sin(u*.82+1)+j*.0012)]};
const shipAll=(L,u,s,have)=>{const S=L.S,[dy,ro]=hullPose(L,u,s),i=I['ship'+L.ship];c.save();c.translate(CX,WL+dy);c.rotate(ro);c.translate(-CX,-WL);
 c.drawImage(i,S.X(0),S.Y(0),1344*S.s,756*S.s);
 for(const[k,r]of Object.entries(S.rooms)){const x=S.X((r[0]+r[1])/2),y=S.Y(S.fl[r[2]]-(L.ship==4?70:L.ship==3?84:128)),hit=s.HIT.some(h=>u>h[0]&&u<h[0]+.6);glow(x,y,(r[1]-r[0])*.55*S.s,'#ffd28a66',(.5+.12*sin(u*3+x)+.08*sin(u*17+x*3))*(hit&&sin(u*60+x)>0?.1:1))}
 // Hatch ladder used by the crew.
 {const x=S.X(S.lad),y0=S.Y(S.dy(S.lad)),y1=S.Y(S.fl.at(-1));c.save();c.lineCap='round';for(const[w,col]of[[3.2,'#17100e'],[1.7,'#9a7b4a']]){c.strokeStyle=col;c.lineWidth=w*(S.s/.54+.6)/1.6;c.beginPath();for(const q of[-1,1]){c.moveTo(x+q*6,y0-2);c.lineTo(x+q*6,y1)}for(let y=y0+4;y<y1-2;y+=6.4){c.moveTo(x-6,y);c.lineTo(x+6,y)}c.stroke()}c.restore()}
 // Funnel smoke.
 const F0=[0,[[318,150]],[[420,205]],[[475,312],[618,300]],[[505,255]]][L.ship];for(const[a,b]of F0)for(let m=0;m<7;m++){const v=(u*.34+m/7)%1;spr(L.ship>2?'sm1':'sm0',S.X(a)-90*v*v-26*v,S.Y(b)-64*v,(.03+.17*v)*(S.s/.54+.3),.5*(1-v)*E(0,.12,v),m+v)}
 const away=new Set(),say2=crew(L,u,s,have,away),mz=arms(L,u,s,have,away);say2.forEach(f=>f());c.restore();const R=(x,y)=>[CX+(x-CX)*cos(ro)-(y-WL)*sin(ro),WL+dy+(x-CX)*sin(ro)+(y-WL)*cos(ro)];for(const k in mz)if(Array.isArray(mz[k])){const p=R(mz[k][0],mz[k][1]);mz[k][0]=p[0];mz[k][1]=p[1]}return mz};
const seaFront=(L,u,s,cx,vw,bot)=>{const S=L.S,[col,li]=TONE[L.sky],x0=cx-vw/2-10,x1=cx+vw/2+10,sky=L.sky;
 c.save();c.beginPath();c.moveTo(x0,bot+20);for(let x=x0;x<=x1;x+=6)c.lineTo(x,wave(x,u,sky));c.lineTo(x1,bot+20);c.closePath();const g=c.createLinearGradient(0,WL,0,WL+230);g.addColorStop(0,li+'3a');g.addColorStop(.08,col+'38');g.addColorStop(1,col+'4a');c.fillStyle=g;c.fill();c.restore();
 // Wake, bow wave and the foam line.
 c.save();c.lineCap='round';for(const[w,a,o]of[[5,.28,2],[2,.95,0]]){c.beginPath();for(let x=x0;x<=x1;x+=5)c.lineTo(x,wave(x,u,sky)+o);c.strokeStyle=li;c.globalAlpha=a;c.lineWidth=w;c.stroke()}c.restore();
 for(let i=0;i<16;i++){const v=(u*.9+i/16)%1,x=S.RR+10-52*v;spr('foam',x+4*sin(i*3),wave(x,u,sky)-2-13*sin(v*PI)*(.6+.4*rnd(i)),(.036+.045*v)*(S.s*1.1+.35),.85*(1-v*.8),i+v)}
 for(let i=0;i<24;i++){const v=(u*.33+i/24)%1,x=S.L+8-230*v;spr('foam',x,wave(x,u,sky)-1+3*sin(i*5),(.05+.05*rnd(i))*(1+.7*v)*(S.s+.4),.75*(1-v),i+v)}
 for(let i=0;i<46;i++){const v=(u*.3+i/46+rnd(i)*.4)%1,x=mix(S.RR,S.L,v),r=.6+rnd(i+4);c.save();c.globalAlpha=.75*sin(v*PI);c.fillStyle='#f2fcff';c.beginPath();c.ellipse(x,wave(x,u,sky)+.6,3.4*r+2,1.1*r+.5,0,0,TAU);c.fill();c.restore()}
 // Propeller wash.
 bubbles(S.X([0,205,205,160,160][L.ship]),S.Y([0,610,610,595,612][L.ship]),u*1.4,14,3,26,30*S.s+14,.6)};
const drift=(sky,u,cx,cy,vw,vh)=>{c.save();c.fillStyle=TONE[sky][1];for(let i=0;i<70;i++){const p=.4+rnd(i+9),x=cx-vw/2+(((rnd(i)*vw*1.2-u*34*p)%(vw*1.2))+vw*1.2)%(vw*1.2)-vw*.1,y=WL+12+rnd(i+40)*300+5*sin(u*.8+i);if(y>cy+vh/2)continue;c.globalAlpha=.1+.2*rnd(i+3);const r=.4+.7*p;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}c.restore()};
// ---------- One frame of one level ----------
const frame=(L,u,o={})=>{const n=L.n,s=sim(L),S=L.S,k=camOf(L);let cx=o.cam?o.cam[0]:key(u,k,1),cy=o.cam?o.cam[1]:key(u,k,2),z=o.cam?o.cam[2]:key(u,k,3),sx=0,sy=0;
 if(!o.cam)for(const e of evOf(L))if(e.big&&u>e.a-.5&&u<e.a+10){const en=(e.done??e.a+7)+.7,g=E(e.a+.2,e.a+1.1,u)*(1-E(en,en+1,u));cx=mix(cx,S.X((e.r[0]+e.r[1])/2),g);cy=mix(cy,S.Y(S.fl[e.r[2]])-24,g);z=mix(z,[0,2.7,2.5,2.35,2.25][L.ship],g)}
 for(const[a,p]of s.Q){const d=u-a;if(d>=0&&d<.9){const q=p*exp(-d*6.5);sx+=q*sin(d*71+a)*.5;sy+=q*cos(d*83+a)}}
 const vw=1344/z,vh=756/z,SC=1920/1344*z;cx+=sx*.6;cy=max(cy+sy*.6,vh/2-20);const T=()=>ST(SC,0,0,SC,960-cx*SC,540-cy*SC);
 back(L.sky,u,cx,cy,z,SC);
 const st=L.sky=='storm',fl=st?[5.5,14.2,23.1,31,40.4,48,57.3].reduce((m,a)=>{const d=u-a;return d>0&&d<.5?max(m,(d<.08||d>.14)?1-d*2:.2):m},0):0;
 T();if(fl){glow(300+rnd(floor(u))*700,110,560,'#cfeeffff',fl*.5);if(fl>.4)bolt(260+rnd(floor(u)+5)*760,-40,230+rnd(floor(u)+5)*800,340,floor(u*12),1.3,'#b8d8ff')}
 // Light rays drifting under water.
 if(!st)for(let i=0;i<5;i++){const x=cx-vw/2+((i*260+u*9)%(vw+300))-100;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.07+.04*sin(u*.7+i*2);const g=c.createLinearGradient(0,WL,0,WL+260);g.addColorStop(0,TONE[L.sky][1]);g.addColorStop(1,TONE[L.sky][1]+'00');c.fillStyle=g;c.beginPath();c.moveTo(x,WL+4);c.lineTo(x+46,WL+4);c.lineTo(x-20,WL+260);c.lineTo(x-110,WL+260);c.fill();c.restore()}
 const have=L.old.concat(L.add.filter((a,i)=>u>3+i*2).map(a=>a[0])),vis=s.Z.filter(q=>u>=q.born&&u<q.die+DUR1),order={U:0,m:1,s:2,d:3,p:4,u:5};
 const fell=q=>'pu'.includes(q.k)&&u>q.die+.25&&abs(q.b[0]-CX)<S.RR-CX+30;for(const q of vis)if('Umsdp'.includes(q.k)&&(q.sp>.35||'Um'.includes(q.k))||fell(q))foe(q,s,u,S);
 let mz;const pv=L.newShip&&u<3?LV[n-2]:null;
 if(pv){const g=E(2.05,2.95,u),ps=sim(pv),xx=mix(S.X(0),S.X(1344),g);if(g<1){c.save();c.beginPath();c.rect(xx,-400,3000,2000);c.clip();shipAll(pv,pv.sec+u,ps,pv.have);c.restore()}if(g>0){c.save();c.beginPath();c.rect(-1500,-400,xx+1500,2000);c.clip();mz=shipAll(L,u,s,have);c.restore()}mz??={};if(g>0&&g<1){for(let m=0;m<16;m++){const v=(u*3+m/16)%1,yy=WL-150*S.s/.54+220*S.s/.54*rnd(m+3);glow(xx,yy,50,'#ffd27aff',.35);spr('sm0',xx+(rnd(m)-.5)*30,yy-26*v,.07+.13*v,.7*(1-v),m);const a=rnd(m+floor(u*3+m/16)*7)*TAU;stroke([xx+60*v*cos(a),yy+60*v*sin(a)+40*v*v,xx+50*v*cos(a),yy+50*v*sin(a)+36*v*v],'#ffe6a0',1.5,1-v)}}}
 else mz=shipAll(L,u,s,have);
 if(have.includes('au')&&S.slot.au){let l=null;for(const q of s.S){if(q.t>u)break;if(q.c=='au')l=q}for(let i=0;i<4;i++){const a=u*.5+i*PI/2,x=CX+[-250,250,-110,130][i]+60*sin(a),y=150+26*sin(a*1.7+i);spr('drone',x,y,.15,1,.12*cos(a),.5,.5,x>CX?1:-1);glow(x,y+8,9,'#ff4a3aff',sin(u*8+i)>0?.9:.2);if(!mz.au||(l&&abs(x-l.x)<abs(mz.au[0]-l.x)))mz.au=[x,y+11]}}
 shots(L,u,s,mz,true);
 for(const q of vis)if('sd'.includes(q.k)&&q.sp<=.35)foe(q,s,u,S);
 for(const q of vis)if('rBjt'.includes(q.k)||q.k=='w')foe(q,s,u,S);
 seaFront(L,u,s,cx,vw,cy+vh/2);
 for(const q of vis)if('pu'.includes(q.k)&&(q.k=='u'||q.sp<=.35)&&!fell(q))foe(q,s,u,S);
 if(mz.fr)beam(mz.fr,u);
 shots(L,u,s,mz,false);
 for(const p of s.P){const d=u-p.t;if(d<0||d>2.1||abs(p.x-cx)>vw/2+120)continue;if(p.w)uboom(p.x,p.y,p.s,d,floor(p.t*31));else{if(p.sp)splash(p.x,d,p.s*1.7,floor(p.t*17));explode(p.x,p.y,p.s*(p.s>.38?.8:1),d)}}
 if(st||L.sky=='red'&&0){c.save();c.strokeStyle='#dff0ea77';c.lineWidth=.8;c.beginPath();for(let i=0;i<210;i++){const v=(u*2+rnd(i))%1,x=cx-vw/2+rnd(i+200)*(vw+160)-60*v,y=cy-vh/2+v*(WL-cy+vh/2);c.moveTo(x,y);c.lineTo(x-5,y+18)}c.stroke();c.restore();for(let i=0;i<40;i++){const v=(u*3+rnd(i))%1,x=cx-vw/2+rnd(i+floor(u*3+rnd(i))*7)*vw;c.save();c.globalAlpha=.6*(1-v);c.strokeStyle='#e8fbff';c.lineWidth=.8;c.beginPath();c.ellipse(x,wave(x,u,L.sky)-1,5*v,1.6*v,0,0,TAU);c.stroke();c.restore()}}
 if(L.sky=='fog'){const g=c.createLinearGradient(0,WL-210,0,WL+20);g.addColorStop(0,'#e9f1f300');g.addColorStop(.7,'#e9f1f34a');g.addColorStop(1,'#e9f1f300');c.fillStyle=g;c.fillRect(cx-vw/2-10,WL-210,vw+20,230);for(let i=0;i<5;i++)glow(cx-vw/2+((i*330+u*13)%(vw+500))-220,WL-50+12*sin(i*2+u*.3),190,'#eef5f7ff',.13)}
 drift(L.sky,u,cx,cy,vw,vh);
 ST(1,0,0,1,0,0);const v=LRU('vig',()=>{const o=new OffscreenCanvas(480,270),x=o.getContext('2d'),g=x.createRadialGradient(240,130,140,240,135,300);g.addColorStop(0,'#0000');g.addColorStop(1,'#02080e66');x.fillStyle=g;x.fillRect(0,0,480,270);return o});c.drawImage(v,0,0,1920,1080);
 if(o.hud!==0)hud(L,u,s,have)};
const cache=new Map(),LRU=(k,f)=>{if(cache.has(k))return cache.get(k);const v=f();cache.set(k,v);return v};
// ---------- What is written on screen ----------
const hud=(L,u,s,have)=>{const n=L.n,a=E(2.4,2.8,u),NL=LV.length;let kills=L.k0;for(const d of s.D){if(d>min(u,L.sec))break;kills++}
 c.save();c.globalAlpha=a;c.translate(0,-30*(1-a));plate(34,30,430,104);text('LEVEL '+n,60,82,44,'#ffd24a',{al:'left',o:6});c.save();c.font='44px anton,antonx';const w=c.measureText('LEVEL '+n).width;c.restore();text('/ '+(O.levels??14),60+w+10,82,26,'#b9ad9b',{al:'left',o:4});text(L.t,60,118,27,'#f6ecdb',{al:'left',o:4,f:'barlow',max:385});
 plate(34,142,430,104);text('ZOMBIES DOWN',60,178,25,'#d8ccba',{al:'left',o:4,f:'barlow'});text(kills.toLocaleString('en-US'),440,190,46,'#9dff5a',{al:'right',o:6});
 let hp=s.HPt[cl(floor(u*15),0,s.HPt.length-1)]-s.HIT.filter(h=>h[0]<u&&!h[3]).length*4;hp=max(12,hp);const hc=hp>55?'#7fe04a':hp>30?'#ffc83d':'#ff5040';text('HULL',60,230,22,'#d8ccba',{al:'left',o:4,f:'barlow'});c.fillStyle='#0e0a08';c.fillRect(112,212,328,20);c.fillStyle=hc;c.fillRect(115,215,322*hp/100,14);c.fillStyle='#ffffff44';c.fillRect(115,215,322*hp/100,5);
 text(have.length+' / 25 COUNTRIES',478,62,28,'#f6ecdb',{al:'left',o:5,f:'barlow'});c.restore();
 if(u<2.75){const q=cl(u/.22),z=1+1.2*(1-q)**2,f=1-E(2.4,2.75,u);c.save();c.globalAlpha=f*q;c.fillStyle='#04121caa';c.fillRect(0,392,1920,296);c.fillStyle='#ffd24a';c.fillRect(0,392,1920,5);c.fillRect(0,683,1920,5);c.translate(960,520);c.scale(z,z);text('LEVEL '+n,0,16,132,'#ffd24a',{o:18});c.restore();const r=E(.3,.55,u);c.save();c.globalAlpha=f*r;text(L.t,960,650+20*(1-r),76,'#fff',{o:11,max:1500});c.restore()}
 L.add.forEach((q,i)=>{const d=u-3-i*2;if(d<0||d>1.95)return;const f=1-E(1.75,1.95,d),x=mix(-760,70,1-(1-cl(d/.22))**3);c.save();c.globalAlpha=f;plate(x+90,862,640,140,{r:12,e:'#ffd24a'});ball(q[0],x+96,932,88,{look:1,mad:0,sq:.08*sin(d*18)*exp(-d*5)});text(NAME[q[0]],x+206,928,58,'#fff',{al:'left',o:8,max:500});text(q[1],x+206,980,38,'#ffd24a',{al:'left',o:6,f:'barlow',max:500});
  const b=cl((d-.3)/.18);if(b>0){c.save();c.translate(x+190,812);c.scale(b,b);c.font='40px anton,antonx';const w=c.measureText(HI[q[0]]).width+46;c.beginPath();c.roundRect(-20,-48,w,66,18);c.moveTo(0,16);c.lineTo(-30,44);c.lineTo(30,17);c.fillStyle='#fffdf2';c.strokeStyle='#17100e';c.lineWidth=7;c.lineJoin='round';c.stroke();c.fill();text(HI[q[0]],3,0,40,'#17100e',{al:'left',o:0});c.restore()}c.restore()});
 const d=u-L.warnAt;if(d>0&&d<3){const g=E(0,.25,d)*(1-E(2.6,3,d)),y=250;c.save();c.globalAlpha=g;c.fillStyle='#2a0705f2';c.fillRect(0,y-100,1920,170);c.save();c.beginPath();c.rect(0,y-114,1920,16);c.rect(0,y+68,1920,16);c.clip();for(let i=-2;i<64;i++){c.beginPath();const X=i*34+(u*60)%68;c.moveTo(X,y+90);c.lineTo(X+17,y+90);c.lineTo(X+60,y-120);c.lineTo(X+43,y-120);c.fillStyle=i%2?'#ffc83d':'#17100e';c.fill()}c.restore();text(L.warn,960,y+26,104,sin(u*16)>-.3?'#ff5040':'#ffe0a0',{o:14,max:1640});c.restore()}
 const fade=max(1-E(0,.25,u),E(L.sec-.3,L.sec,u));if(fade>0){c.fillStyle=`rgba(3,8,14,${fade})`;c.fillRect(0,0,1920,1080)}};
let at=0;for(const L of LV){L.at=at;at+=L.sec}const DUR=at;
const draw=t=>{for(const L of LV)if(t<L.at+L.sec){frame(L,t-L.at);return}};
const ev=(n,u0,u1)=>{const L=LV[n-1],s=sim(L),o=[],pan=x=>cl((x-CX)/620,-.7,.7),ok=t=>t>=u0&&t<u1,T=t=>t-u0;for(const q of s.S)if(ok(q.t))o.push([T(q.t),q.k=='etorp'?'torp':q.k,pan(q.x)]);for(const p of s.P)if(ok(p.t))o.push([T(p.t),p.w?'uboom':p.s>.35?'boom':'sboom',pan(p.x)]);for(const h of s.HIT)if(ok(h[0])&&!h[3])o.push([T(h[0]),'thud',pan(h[2])]);for(const z of s.Z)if(z.how=='shot'&&ok(z.die+.5)&&'wpu'.includes(z.k)&&z.i%3==0)o.push([T(z.die+.5),'splash',pan(z.b[0])]);
 frame(L,L.b+30,{hud:0});for(const e of evOf(L))if(ok(e.a))o.push([T(e.a),e.k=='fire'?'fire':'leak',0]);for(let m=0;m<3;m++)if(ok(L.warnAt+m*.8))o.push([T(L.warnAt+m*.8),'alarm',0]);if(ok(.05))o.push([T(.05),'card',0]);L.add.forEach((q,i)=>{if(ok(3+i*2)){o.push([T(3+i*2),'join',0]);for(let m=0;m<5;m++)o.push([T(3.1+i*2+m*.19),'hammer',0])}});return o.sort((a,b)=>a[0]-b[0])};
return{cv,draw,frame,DUR,LV,TOTAL,ev,sim,evOf,stat:LV.map(L=>{const s=sim(L);return[L.n,s.D.filter(d=>d<L.sec).length,s.Z.length,s.HIT.filter(h=>!h[3]).length]})}};
