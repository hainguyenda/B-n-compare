// ---------- The story ----------
const LV=[
 {t:'THE LAST FISHING BOAT',sky:'dusk',ship:1,sec:40,add:[['vn','OLD RIFLE']],warn:'THEY CAN SWIM',N:64,mix:'w'},
 {t:'ALL HANDS ON DECK',sky:'day',ship:1,sec:59,build:50,flock:{t0:30,tb:44.5},add:[['id','BOW GUN'],['it','WORKSHOP']],warn:'THE SKY IS TURNING BLACK',N:120,mix:'wwwwd'},
 {t:'STEEL PLATES',sky:'fog',ship:2,sec:33,flock:{re:1,t0:13},add:[['jp','SONAR ROOM'],['kr','TESLA COIL']],warn:'THE BIRDS ARE BACK',N:90,mix:'wwwddr'},
 {t:'POWER ON',sky:'storm',ship:2,sec:52,add:[['de','BIG DIESEL'],['se','DEPTH CHARGES']],warn:'LOOK UP!',N:190,mix:'wwwdsr'},
 {t:'LIGHTS IN THE DARK',sky:'night',ship:2,sec:70.5,build:61.5,boss:{k:'shark',end:1e3,t0:34,tb:54.7,name:'BONEJAW'},add:[['fr','SEARCHLIGHT'],['gb','TWIN CANNON']],warn:'SOMETHING HUGE BELOW',N:170,mix:'wwwdsrp'},
 {t:'THE DESTROYER',sky:'day',ship:3,sec:42.5,boss:{k:'shark',re:1,t0:12,end:24.6,name:'BONEJAW'},add:[['br','STERN GUN'],['tr','FLAMETHROWER']],warn:'BONEJAW IS BACK',N:120,mix:'wwwddsrpj'},
 {t:'ROCKET SEASON',sky:'dusk',ship:3,sec:54,add:[['us','ROCKET PODS'],['eg','THE GALLEY']],warn:'MINES DEAD AHEAD',N:330,mix:'wwwddsrpujB'},
 {t:'COLD FRONT',sky:'storm',ship:3,sec:64,add:[['ca','FREEZE CANNON'],['mx','GREENHOUSE'],['co','SICK BAY']],warn:'THE DEEP IS MOVING',N:360,mix:'wwwddssrpujBm'},
 {t:'TORPEDO ALLEY',sky:'fog',ship:3,sec:69,build:60,boss:{k:'ghost',t0:33,tb:54,end:1e3,name:'THE HOLLOW WIDOW'},add:[['pl','AMMO LIFT'],['ng','TORPEDO TUBES']],warn:'THE FOG IS HIDING SOMETHING',N:300,mix:'wwwddsrpujBmUt'},
 {t:'THE BATTLESHIP',sky:'day',ship:4,sec:39.5,boss:{k:'ghost',re:1,t0:12,end:19.2,name:'THE HOLLOW WIDOW'},add:[['au','DRONE SWARM'],['in','MAP ROOM']],warn:'BLACK SAILS ON THE HORIZON',N:190,mix:'wwwddsrppuujBmU'},
 {t:'THE LONG SHADOW',sky:'dusk',ship:4,sec:62,build:53,boss:{k:'snake',t0:26,tb:47.2,end:1e3,name:'COILGRAVE'},add:[['za','SONIC CANNON'],['ar','GIANT BALLISTA']],warn:'THE SEA IS TWISTING',N:290,mix:'wwwddssrpujBmU'},
 {t:'THE FLOATING FORTRESS',sky:'storm',ship:5,sec:41,boss:{k:'snake',re:1,t0:12,end:22,name:'COILGRAVE'},add:[['th','SAW BLADES'],['ph','HARPOON GUN']],warn:'COILGRAVE IS BACK',N:170,mix:'wwwddsrpujB'},
 {t:'THE KING RISES',sky:'red',ship:5,sec:62.5,build:53.5,boss:{k:'king',t0:24,tb:46,end:1e3,name:'KING OF THE DROWNED'},add:[['sa','ENERGY DOME']],warn:'THE WHOLE SEA IS RISING',N:300,mix:'wwwddssrppuujBmU'},
 {t:'25 COUNTRIES, ONE SHIP',sky:'red',ship:6,sec:42,boss:{k:'king',re:1,t0:8,end:24.2,name:'KING OF THE DROWNED'},add:[],warn:'THE KING WANTS MORE',N:170,mix:'wwwddsrppuujB'},
 {t:'',sky:'day',ship:6,sec:17,outro:1,add:[],warn:'',N:0,mix:'w'}];
const G3=(n)=>n;
// Every ship: picture scale, painted water line, and where people and guns stand (in picture pixels).
const SH=[0,
 {s:.30,wl:492,deck:[[100,372],[215,384],[470,414],[1010,414],[1070,372],[1230,338]],lad:714,fl:[612],hull:[[70,372],[92,470],[180,560],[250,650],[420,676],[1080,668],[1190,600],[1250,430],[1290,290]],
  rooms:{en:[300,520,0],ho:[565,845,0],ca:[890,1030,0]},R:{it:'ho'},slot:{vn:[388,196],id:[1120,372]},top:73,w:[58,1298]},
 {s:.36,wl:492,deck:[[100,372],[300,384],[640,430],[1018,414],[1070,372],[1230,340]],lad:735,fl:[608],hull:[[70,372],[92,470],[180,560],[250,650],[420,676],[1080,668],[1190,600],[1250,430],[1290,290]],
  rooms:{en:[290,478,0],ws:[515,700,0],am:[735,905,0],ra:[930,1090,0]},R:{it:'ws',jp:'ra',de:'en'},slot:{vn:[600,228],id:[1165,352],se:[200,378],kr:[960,412],fr:[505,230],gb:[392,318]},top:51,w:[57,1297]},
 {s:.54,wl:492,deck:[[75,436],[355,444],[560,452],[700,446],[930,440],[1250,409]],lad:702,fl:[573],hull:[[55,440],[70,520],[130,555],[270,615],[700,620],[1200,614],[1240,560],[1290,405]],
  rooms:{en:[205,362,0],ws:[388,535,0],am:[560,690,0],ga:[712,845,0],si:[872,996,0],ma:[1020,1172,0]},R:{it:'ws',jp:'ma',de:'en',eg:'ga',co:'si',pl:'am',mx:'ga'},slot:{vn:[790,304],id:[1205,412],br:[112,436],se:[205,440],tr:[300,443],gb:[1040,430],kr:[960,436],us:[500,388],fr:[757,262],ca:[866,384],ng:[600,452]},top:92,w:[50,1293]},
 {s:.62,wl:503,deck:[[70,416],[390,428],[700,436],[1000,428],[1250,396]],lad:677,fl:[529,619],hull:[[52,412],[62,500],[130,560],[220,645],[700,660],[1200,648],[1270,610],[1255,500],[1292,390]],
  rooms:{ws:[200,370,0],am:[392,540,0],ga:[556,690,0],si:[712,850,0],ma:[866,1005,0],cr:[1022,1165,0],en:[245,410,1],bo:[430,588,1],sh:[604,762,1],pu:[775,950,1],ge:[972,1125,1]},R:{it:'ws',jp:'ma',de:'en',eg:'ga',co:'si',pl:'am',mx:'cr',in:'ma'},slot:{vn:[735,313],id:[1215,402],br:[105,417],se:[170,420],tr:[240,422],gb:[827,362],kr:[1090,418],us:[951,388],fr:[655,190],ca:[1150,410],ng:[560,434],au:[331,388],za:[425,430],ar:[1018,428]},top:61,w:[50,1293]}];
{const five={s:.68,wl:506,deck:[[66,414],[390,426],[700,430],[1000,422],[1250,395]],lad:690,fl:[519,607],hull:[[52,420],[58,490],[95,535],[190,585],[250,628],[420,634],[950,634],[1205,632],[1296,588],[1236,500],[1292,390]],
  rooms:{ws:[200,370,0],am:[384,540,0],ga:[554,684,0],si:[698,778,0],ma:[790,908,0],cr:[922,1003,0],cp:[1016,1158,0],en:[262,370,1],bo:[384,540,1],sh:[554,684,1],pu:[712,850,1],ge:[862,1003,1],mp:[1018,1160,1]},R:{it:'ws',jp:'ma',de:'en',eg:'ga',co:'si',pl:'am',mx:'cr',in:'cp',th:'pu',sa:'ge'},top:92,w:[48,1298]};
 SH.push({...five,slot:{br:[92,417],se:[180,421],tr:[268,424],au:[336,428],us:[412,381],ng:[492,430],za:[572,431],ph:[655,432],vn:[782,296],fr:[713,163],gb:[863,379],ca:[963,413],kr:[1050,420],ar:[1135,413],id:[1222,399]}},
  {...five,slot:{br:[88,417],se:[160,420],tr:[236,423],au:[290,426],us:[330,428],gb:[412,381],ca:[492,430],za:[566,431],ph:[640,432],ng:[714,432],kr:[786,431],vn:[782,296],fr:[713,163],ar:[863,379],id:[1232,398]}})}
const LEN=S=>S.w[1]-S.w[0];
for(const S of SH.slice(1)){S.X=x=>CX+(x-CX)*S.s;S.Y=y=>WL+(y-S.wl)*S.s;S.pl=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<P[i][0])return mix(P[i-1][1],P[i][1],(x-P[i-1][0])/(P[i][0]-P[i-1][0]));return P.at(-1)[1]};S.dy=x=>S.pl(S.deck,x);
 // Hull sides at the water line, and its underside.
 const cross=(P,y)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])return mix(a[0],b[0],(y-a[1])/(b[1]-a[1]))}return P[0][0]};
 S.L=S.X(cross(S.hull,S.wl));S.RR=S.X(cross([...S.hull].reverse(),S.wl));S.LT=[S.X(S.hull[0][0]),S.Y(S.hull[0][1])];S.RT=[S.X(S.hull.at(-1)[0]),S.Y(S.hull.at(-1)[1])];S.bot=x=>S.Y(S.pl(S.hull.filter(p=>p[1]>S.wl),CX+(x-CX)/S.s))}
LV.forEach((L,i)=>{L.n=i+1;if(L.outro)L.warn=' ';L.S=SH[L.ship];L.b=3+2*L.add.length+.6;L.have=LV.slice(0,i+1).flatMap(q=>q.add.map(a=>a[0]));L.old=LV.slice(0,i).flatMap(q=>q.add.map(a=>a[0]));L.warnAt=(L.boss??L.flock)?.t0??L.sec-13;L.wreck=L.boss?.tb??L.flock?.tb;L.big=L.boss??L.flock;L.newShip=i&&LV[i-1].ship!=L.ship});
// Guns: reload, damage, reach, what they can hit.
const AIR='pu',SURF='wrjBxt',DEEP='dsmU';
const GUN={vn:{k:'rifle',cd:.6,d:1,r:330,on:SURF+AIR+'m'},id:{k:'mg',cd:.11,d:.34,r:330,on:SURF+AIR},br:{k:'mg',cd:.115,d:.34,r:330,on:SURF+AIR},se:{k:'depth',cd:1.5,d:3,r:420,on:DEEP,sp:62},kr:{k:'tesla',cd:1.05,d:1.3,r:300,on:SURF+AIR},gb:{k:'cannon',cd:1.25,d:3,r:560,on:SURF+'U',sp:52},tr:{k:'flame',cd:.1,d:.16,r:240,on:SURF},us:{k:'quad',cd:2.3,d:2.4,r:600,on:SURF+AIR,sp:46},ca:{k:'freeze',cd:.12,d:.2,r:260,on:SURF+AIR},ng:{k:'torp',cd:2.2,d:5,r:600,on:DEEP+'rBj',sp:56},za:{k:'sonic',cd:1.7,d:1.8,r:420,on:SURF+AIR},ar:{k:'bolt',cd:1.6,d:4,r:620,on:SURF+AIR},ph:{k:'harp',cd:1.25,d:3,r:460,on:SURF+DEEP},au:{k:'drone',cd:.12,d:.34,r:620,on:SURF+AIR}};
const HP={w:1.6,d:1.8,s:3,r:2.4,B:11,j:2,p:.9,u:1,m:1.5,U:12,t:1},V={w:[34,48],d:[34,46],s:[88,115],r:[26,34],B:[20,26],j:[105,130],p:[70,95],u:[34,44],m:[17,22],U:[30,36],t:[18,26]};
// Alone on the boat: he leaps off the wheelhouse and runs from bow to stern and back.
const SOLO=[[0,'A'],[9.6,'C'],[16.4,'D'],[23.2,'A'],[29.4,'C'],[34.6,'D']],SOLOSAY=[[6.4,'NOT ON MY BOAT!'],[11.9,'GET BACK!'],[18.9,'BEHIND ME TOO?!'],[25.2,'SO MANY...'],[31.6,'STOP CLIMBING!'],[37,'I NEED HELP!']];
const solo=L=>{const S=L.S,W={A:[388,196],J:[530],C:[1112],D:[160]},pt=k=>W[k].length>1?[S.X(W[k][0]),S.Y(W[k][1])]:[S.X(W[k][0]),S.Y(S.dy(W[k][0]))],VX=128,deck=(a,b)=>{const v=S.deck.map(p=>p[0]).filter(x=>x>min(a,b)&&x<max(a,b));if(b<a)v.reverse();return v.map(x=>[S.X(x),S.Y(S.dy(x))])};
 const legs=SOLO.map(([t,k],i)=>{if(!i)return{t,k,P:[],T:0};const f=SOLO[i-1][1],P=[];let T=0;const leap=(a,b)=>{P.push({t0:T,t1:T+.62,a,b,air:1});T+=.62},run=p=>{for(let m=1;m<p.length;m++){const d=hypot(p[m][0]-p[m-1][0],p[m][1]-p[m-1][1])/VX;P.push({t0:T,t1:T+d,a:p[m-1],b:p[m],air:0});T+=d}};
  if(f=='A'){leap(pt('A'),pt('J'));run([pt('J'),...deck(W.J[0],W[k][0]),pt(k)])}else if(k=='A'){run([pt(f),...deck(W[f][0],W.J[0]),pt('J')]);leap(pt('J'),pt('A'))}else run([pt(f),...deck(W[f][0],W[k][0]),pt(k)]);return{t,k,P,T}});
 return t=>{let l=legs[0];for(const q of legs)if(t>=q.t)l=q;const d=t-l.t;for(const s of l.P)if(d>=s.t0&&d<s.t1){const v=(d-s.t0)/(s.t1-s.t0),dir=s.b[0]>s.a[0]?1:-1;return[mix(s.a[0],s.b[0],v),mix(s.a[1],s.b[1],v)-(s.air?(s.b[1]<s.a[1]?26:34)*4*v*(1-v):0),s.air?2:1,dir,v]}const e=pt(l.k);return[e[0],e[1],0,0,0]}};
// ---------- The giant shark: where it is, how it is turned and how wide its mouth is ----------
const SHK=[[0,1330,650],[1.6,740,625],[3.2,60,610],[4,-160,520],[4.9,-60,470],[5.7,120,455],[6.5,292,436],[7.5,284,440],[8.4,240,560],[9.3,480,680],[10.4,900,680],[11.2,1180,600],[11.8,1190,500],[12.35,1030,390],[12.8,870,215],[13.35,680,140],[13.9,480,205],[14.4,320,385],[14.9,180,540],[15.8,-120,680],[17,-260,760]];
const sharkAt=T=>{const s=.4;if(T<0)return null;if(T<17){let i=0;while(i<SHK.length-2&&T>=SHK[i+1][0])i++;const at=t=>{let j=0;while(j<SHK.length-2&&t>=SHK[j+1][0])j++;const a=SHK[max(0,j-1)],b=SHK[j],d=SHK[j+1],e=SHK[min(SHK.length-1,j+2)],v=cl((t-b[0])/(d[0]-b[0])),h=d[0]-b[0],m=k=>[(d[k]-a[k])/(d[0]-a[0]||1)*h,(e[k]-b[k])/(e[0]-b[0]||1)*h],q=k=>{const[p,r]=m(k),v2=v*v,v3=v2*v;return(2*v3-3*v2+1)*b[k]+(v3-2*v2+v)*p+(3*v2-2*v3)*d[k]+(v3-v2)*r};return[q(1),q(2)]};
  const p=at(T),o=at(T+.06),dx=o[0]-p[0],dy=o[1]-p[1],hold=T>6.4&&T<7.7;let f=dx<0?1:-1,r=atan2(dy,abs(dx)+.4)*(dx<0?-1:1);if(T>3.4&&T<8.2)f=-1;if(T>8.2&&T<11.5)f=-1;if(T>=11.5)f=1;if(hold)r=.1*sin(T*24);if(T>7.7&&T<8.7)r=.5*sin((T-7.7)*PI);
  const jaw=T>5.4&&T<6.45?-.5*E(5.4,6.1,T):hold?.12*abs(sin(T*12)):T>12&&T<13.6?-.45:-.08+.06*sin(T*3);return{x:p[0]+(hold?5*sin(T*24):0),y:p[1],r,f,s,jaw,dark:T<3.6?1:0,amp:hold?26:15}}
 if(T<19.5)return null;
 if(T<23.2){const y=T<20.7?mix(1050,470,((T-19.5)/1.2)**1.3):T<21.4?mix(470,300,1-(1-(T-20.7)/.7)**2):mix(300,700,((T-21.4)/1.8)**2),r=T<21.3?PI/2:mix(PI/2,-.5,E(21.3,23,T));return{x:CX+(T>21.3?90*(T-21.3):0),y,r,f:1,s,jaw:T<20.62?-.62:T<20.8?.16:.05,amp:12}}
 if(T<27.4){const v=(T-23.2)/4.2;return{x:mix(1000,-220,v),y:655+20*sin(v*5),r:.05*sin(T*2),f:1,s,jaw:-.2,amp:15,dark:1}}return null;
 if(T<28.2){const v=T<27.2?1-(1-(T-24.4)/2.8)**1.7:1;return{x:mix(1420,1018,v)+(T>27.3?4*sin(T*50)*(T-27.3):0),y:WL+12+5*sin(T*3),r:T>27.3?.05*sin(T*31):.05*sin(T*4),f:1,s:s*(T>27.35?1+.16*E(27.35,28.2,T)+.02*sin(T*45):1),jaw:T<27.15?-.55*E(24.8,26,T):T<27.3?.14:.08,amp:T>27.3?4:15,glow:E(27.4,28.2,T)}}
 const d=T-28.2;if(d>5.4)return null;return{x:1018+22*d,y:WL+16+10*d+26*d*d,r:PI*E(0,1.1,d)+.2*d,f:1,s,jaw:-.4,amp:3,burnt:1,a:1-E(3.6,5.4,d)}};
const sharkHP=T=>key(T,[[4.8,100],[8.5,88],[11.8,88],[14.6,70]],1);
// Round two: the same tricks, but against steel, a stern gun, a flamethrower and depth charges.
const SHK2=[[0,1500,650],[1.6,860,640],[3,160,630],[3.8,-120,560],[4.6,0,480],[5.6,190,430],[8.2,186,436],[9,120,580],[10,480,720],[11.2,1000,700],[12,1330,600],[12.6,1300,480],[13.1,1130,300],[13.9,700,75],[14.7,310,260],[15.2,170,420],[16,0,620],[17,-250,760]],SV={};
const sharkAt2=T=>{const s=.4;if(T<0)return null;if(T<17){const K=SHK2,at=t=>{let j=0;while(j<K.length-2&&t>=K[j+1][0])j++;const a=K[max(0,j-1)],b=K[j],d=K[j+1],e=K[min(K.length-1,j+2)],h=d[0]-b[0],v=cl((t-b[0])/h),q=k=>{const p=(d[k]-a[k])/((d[0]-a[0])||1)*h,r=(e[k]-b[k])/((e[0]-b[0])||1)*h,v2=v*v,v3=v2*v;return(2*v3-3*v2+1)*b[k]+(v3-2*v2+v)*p+(3*v2-2*v3)*d[k]+(v3-v2)*r};return[q(1),q(2)]},p=at(T),o=at(T+.06),dx=o[0]-p[0],dy=o[1]-p[1],hold=T>5.5&&T<8.1;let f=dx<0?1:-1,r=atan2(dy,abs(dx)+.4)*(dx<0?-1:1);if(T>3.2&&T<12)f=-1;if(T>=12)f=1;if(hold)r=.09*sin(T*22);if(T>=8.1&&T<9.2)r=.6*sin((T-8.1)/1.1*PI);
  return{x:p[0]+(hold?4*sin(T*24):0),y:p[1],r,f,s,jaw:T>4.8&&T<5.6?-.5:hold?-.16+.16*abs(sin(T*11)):T>12.6&&T<14.4?-.45:-.1,dark:T<3.3?1:0,amp:hold?26:15}}
 if(T<18)return null;
 if(T<21.6){const y=T<20?mix(1000,610,E(18,20,T)):mix(610,840,((T-20)/1.6)**1.6),x=CX+(T>20?150*(T-20):0);return{x,y,r:T<19.6?PI/2:mix(PI/2,-.3,E(19.6,21.2,T)),f:1,s,jaw:T<19.4?-.62:-.2,amp:12}}
 if(T<22)return null;
 if(T<24.6){const v=1-(1-(T-22)/2.6)**1.5;return{x:mix(1640,1172,v),y:WL+10+5*sin(T*3),r:.05*sin(T*5),f:1,s,jaw:-.55,amp:16,glow:T>24.2?E(24.2,24.6,T)*.7:0}}
 const d=T-24.6;return d>5.2?null:{x:1172+30*(1-exp(-d*3))+10*d,y:WL+12+8*d+24*d*d,r:PI*E(0,1.2,d)+.2*d,f:1,s,jaw:-.4,amp:3,burnt:1,a:1-E(3.6,5.2,d)}};
const sharkHP2=T=>key(T,[[4.8,100],[8.4,68],[12.4,68],[15,42],[18.4,42],[20.2,18],[23.8,18],[24.6,0]],1);
const sharkPos=(L,T)=>L.boss.re?sharkAt2(T):sharkAt(T);
// ---------- The ghost galleon: 520 wide, its guns, and every ball it fires ----------
const GP=[[300,687],[442,718],[584,734],[726,738],[868,728],[1010,703],[1152,696]],GK=.42;
const ghostAt2=T=>T<.6||T>26?null:{x:key(T,[[.6,2050],[5.4,1500],[13.6,1480],[15.4,1500],[18.4,1300],[19.2,1262],[26,1300]],1),y:0,r:(T>14&&T<19?.03*sin(T*9):0)+.014*sin(T*1.1)};
const ghostPos=(L,T)=>L.boss.re?ghostAt2(T):ghostAt(T);
const ghostAt=T=>T<2.6||T>27?null:{x:key(T,[[2.6,1385],[6.5,1370],[14.6,1370],[15.9,1392],[16.7,1272],[17.4,1290],[20,1286],[23.4,1300],[27,2000]],1),y:key(T,[[2.6,470],[4,330],[6.4,-14],[7.2,4],[8,0]],1),r:(T>16.6&&T<17.6?-.05*sin((T-16.6)*PI):0)+(T<6.5?.1*(1-E(3,6.4,T)):0)+(T>21.6&&T<26.6?.035*sin(T*7):.014*sin(T*1.1))};
const ghostShots=L=>L.gsh??=(()=>{const B=L.boss,S=L.S,o=[];for(const[v,n]of B.re?[[5.8,7],[8.2,7],[11,7]]:[[7.4,6],[9.7,6],[12,6],[20.1,14]])for(let i=0;i<n;i++){const t=v+i*(n>9?.035:.1),p=GP[i%7],g=ghostPos(L,t),q=rnd(i*3+v*7),x=n>9?mix(S.RR-25,S.L+30,i/13):mix(S.RR-20,S.L+60,q),y=S.Y(S.dy(CX+(x-CX)/S.s))+(rnd(i+v)<.5?-8:26);o.push({t:B.t0+t,h:B.t0+t+(n>9?.72:.85),x0:g.x+(p[0]-780)*GK-24,y0:WL+(p[1]-800)*GK+g.y,x,y})}return o})();
const KX=L=>L.boss.re?1240:940;
const bossAim=(L,h,a,b,dp)=>{const T=h-L.boss.t0,re=L.boss.re;if(L.boss.k=='snake'){if(T<4||T>(re?21.4:20.4)||T>11.4&&T<13.2)return null;if(dp)return T<11?[L.S.RR+140+90*a,WL+70+50*b]:null;return T<11.4?[L.S.RR+90+90*(a-.5),130+230*b]:[mix(L.S.L+60,L.S.RR-60,a),WL-110-60*b]}if(L.boss.k=='king'){if(T<4.4||T>(re?23.4:21)||dp)return null;return[KX(L)+(a-.5)*330,WL-70-250*b]}
 if(L.boss.k=='shark'){if(T<4.6)return null;const w=sharkPos(L,T);return w&&w.x>-20&&w.x<1330&&(dp?w.y>WL+90:w.y<WL+110)?[w.x+(a-.5)*200,w.y+(b-.5)*50]:null}if(L.boss.re?T<4||T>18.9:T<6||T>20.6)return null;const g=ghostPos(L,T);return[g.x+(a-.7)*360,dp?WL+16:WL-20-130*b*b]};
const bossHP=(L,T)=>L.boss.k=='snake'?key(T,L.boss.re?[[4,100],[11,68],[17.6,60],[18.6,22],[21.9,14],[22,0]]:[[4,100],[11,86],[21,72]],1):L.boss.k=='king'?key(T,L.boss.re?[[4,100],[12,72],[16.5,48],[23.4,40],[24.3,0]]:[[4,100],[21,84]],1):L.boss.re?(L.boss.k=='shark'?sharkHP2(T):key(T,[[5,100],[12,62],[18.4,30],[19.1,30],[19.25,0]],1)):L.boss.k=='shark'?sharkHP(T):key(T,[[6.4,100],[14,88],[20.6,76]],1);
// ---------- The flock that buries the fishing boat ----------
const flockOf=L=>L.birds??=(()=>{const S=L.S,F=L.flock,B=[],cols=17,cnt=Array(cols).fill(0);for(let i=0;i<235;i++){const r=k=>rnd(i*7+k+900),q=i/235,ta=F.t0+(F.re?2.6+9.4*q:2.2+(F.tb-F.t0-2.6)*q**.75);let col=0,best=1e9;for(let m=0;m<4;m++){const k=floor(r(m+20)*cols),w=cnt[k]/(1.15-abs(k/(cols-1)-.48)*1.1);if(w<best){best=w;col=k}}const side=r(1)<.5?-1:1;B.push({i,ta,col,row:cnt[col]++,side,ph:r(2)*6,a:[CX+side*(330+160*r(3)),40+190*r(4)-60],c:[CX+side*120*r(5),30+60*r(6)],s:.15*(.9+.25*r(7)),off:(r(8)-.5)*12,die:1e9})}
 for(const b of B){const px=mix(110,1240,b.col/(cols-1)),top=L.ship==1?(px>295&&px<485?196:S.dy(px)):(px>440&&px<650?232:S.dy(px));b.b=[S.X(px)+b.off,S.Y(top)-7-9.5*b.row];if(F.re){let z=F.t0+5.4;while(z<b.ta-.9+1.5*rnd(b.i+3)&&z<F.t0+15)z+=1.35;b.die=min(z,F.t0+14.85);b.zap=1}}return B})();
const birdAt=(b,t)=>{const v=cl((t-b.ta+2.1)/2.1);return[...bez(b.a,b.c,b.b,v),v]};
// ---------- The battle is simulated once, then every frame just reads it ----------
const DK={rifle:.1,mg:.09,tesla:.02,cannon:.2,flame:.28,freeze:.28,drone:.12,sonic:.4,bolt:.32,harp:.34,quad:.85,torp:1,depth:1.2};
const sims=[];
const sim=L=>{if(sims[L.n])return sims[L.n];const n=L.n,S=L.S,r=q=>rnd(n*1000+q),hk=[.6,.75,.85,.95,1.05,1.15,1.2,1.3,1.35,1.4][n-1]??1.5;
 const sd=[0,300,350,520,600,640,640][L.ship]+60,Z=[],SS=[],P=[],HIT=[],st=L.b-(n<2?3.5:7),en=L.sec-1;
 const add=(i,k,born,side,q)=>{const v=mix(...V[k],r(i+1600)),sp=r(i+4400);let a,b,c,dk=0;
  if('wrjBxt'.includes(k)){const e=side>0?S.RR:S.L,pile=k=='B'||k=='r'?14+40*sp:k=='j'?4:2+62*sp*sp;a=[CX+side*(sd+50*r(i+2000)),WL+(r(i+2800)-.5)*9];b=[e+side*pile,a[1]];c=null}
  else if(k=='d'||k=='s'||k=='m'){const y0=WL+(k=='m'?50:46)+r(i+2400)*170,half=side>0?S.RR-CX:CX-S.L;a=[CX+side*(sd+50*r(i+2000)),y0];const u=k=='d'?r(i+2900):.62+.38*r(i+2900),tx=CX+side*half*(k=='d'?mix(.12,1.02,u):mix(.8,1.03,u));const by=S.bot(tx);const v0=r(i+3000);b=k=='d'?[tx,by+7+5*sp]:v0<.5?[(side>0?S.RR:S.L)+side*(24+46*sp),mix(WL+22,by+30,v0*2)]:[CX+side*half*mix(.25,.95,u),by+16+26*sp];c=[CX+side*(half+60),mix(b[1],y0,.6)+20]}
  else if(k=='U'){a=[CX+side*(sd+90),WL+70+70*r(i+2400)];b=[side>0?S.RR+115+50*sp:S.L-115-50*sp,a[1]-14];c=null}
  else if(k=='p'){a=[CX+side*(sd+40),70+120*r(i+2400)];const x=mix(S.L+20,S.RR-20,r(i+2900));b=[x,S.Y(S.dy(CX+(x-CX)/S.s))-26-26*sp];c=[CX+side*sd*.35,40+60*sp]}
  else{const x=mix(S.L+10,S.RR-10,r(i+2900));a=[x+60*(sp-.5),-40];b=[x,S.Y(S.dy(CX+(x-CX)/S.s))-20];c=null}
  let len=0,p=a;for(let j=1;j<=12;j++){const q2=bez(a,c,b,j/12);len+=hypot(q2[0]-p[0],q2[1]-p[1]);p=q2}
  Z.push({i,k,side,born,v,a,b,c,T:len/v,ph:r(i+3600)*6,s:({w:.122,d:.122,s:.225,r:.19,B:.185,j:.185,p:.165,u:.17,m:.13,U:.32,t:.15}[k])*(.92+.16*r(i+4000)),hp:HP[k]*hk,die:1e9,sp,climb:k=='w'&&sp<.62&&r(i+77)<.7})};
 for(let i=0;i<L.N;i++){const surge=!L.big&&i>L.N*.62,q=r(i),born=surge?L.warnAt-2.5+(L.sec-5-L.warnAt+2.5)*q:st+((L.big?L.warnAt+(L.boss?.re?3:L.flock?4:-3):en-9)-st)*q**.85,side=r(i+400)<.47?-1:1;let k=L.mix[floor(r(i+800)*L.mix.length)];
  if(surge){const w=L.warn;if(/UNDER|DEEP/.test(w)&&r(i+51)<.55)k='d';if(/FINS/.test(w)&&r(i+51)<.5)k='s';if(/LOOK|SKY/.test(w)&&r(i+51)<.5)k='p';if(/PARA/.test(w)&&r(i+51)<.5)k='u';if(/MINES/.test(w)&&r(i+51)<.14)k='m';if(/SUBS/.test(w)&&r(i+51)<.05)k='U'}
  if('BU'.includes(k)&&r(i+60)<(k=='U'?.86:.62))k='w';if(k=='m'&&r(i+61)<.75)k='d';if(k=='j'&&r(i+62)<.55)k='w';add(i,k,born,side)}
 Z.sort((a,b)=>a.born-b.born);
 // Where an enemy is, and what it is doing there.
 const pos=(z,t)=>{const e=t-z.born,u=e/z.T;if(u<1){const p=bez(z.a,z.c,z.b,max(0,u));if(z.k=='d'||z.k=='s'||z.k=='m'||z.k=='U')p[1]+=4*sin(t*2+z.ph)*(1-u);if(z.k=='p')p[1]+=7*sin(t*2.4+z.ph)*(1-u);return[p[0],p[1],0,e]}
  const d=e-z.T;if(z.climb&&d>.6){const g=E(.6,3.1,d),T=z.side>0?S.RT:S.LT,top=[z.side>0?S.RT[0]-16*z.sp*S.s*4:S.LT[0]+16*z.sp*S.s*4,S.Y(S.dy(z.side>0?S.deck.at(-1)[0]-40*z.sp:S.deck[0][0]+40*z.sp))-8];return[mix(z.b[0],top[0],g**.7),mix(z.b[1],top[1],g),g<1?1:2,d]}
  return[z.b[0],z.b[1]+('ds'.includes(z.k)?2*sin(t*3+z.ph):z.k=='U'?4*sin(t+z.ph):z.k=='p'?4*sin(t*4+z.ph):0),2,d]};
 const guns=L.have.filter(c=>GUN[c]&&S.slot[c]).map((c,i)=>{const[x,y]=S.slot[c];return{c,...GUN[c],at:c=='vn'&&n==1?solo(L):null,x:S.X(x),y:S.Y(y),next:(L.add.some(a=>a[0]==c)?3.9+2*L.add.findIndex(a=>a[0]==c):L.b-3)+i*.13,b:0}});
 let hp=100;const HPt=[],BX=L.boss,FK=L.flock&&flockOf(L);if(BX){const z0=BX.t0,boom=(t,x,y,sz,w,sp)=>P.push({t,x,y,s:sz,w,sp});
  if(BX.k=='shark'&&!BX.re){HIT.push([z0+6.5,-1,S.L],[z0+13.4,1,CX],[BX.tb,1,CX]);boom(z0+12.35,1030,WL+20,.95,1);boom(z0+14.4,320,WL+20,.95,1)}
  else if(BX.k=='shark'){HIT.push([z0+5.6,-1,S.L]);boom(z0+12.9,1230,WL+20,1,1);boom(z0+15.1,190,WL+20,1,1);for(let m=0;m<9;m++)boom(z0+18.9+m*.16,CX+(r(m)-.5)*230,WL+130+60*r(m+9),.75,1);boom(z0+13.8,740,90,.6,0);boom(z0+14.05,690,100,.6,0);for(let m=0;m<9;m++)boom(z0+24.6+m*.13,1172+(m?(r(m)-.5)*260:-40),WL-10+(r(m+9)-.5)*60,m?.45+.3*r(m+4):1.15,m%4==3?1:0,1)}
  else if(BX.k=='snake'){const re=BX.re;HIT.push([z0+7.5,1,S.RR]);if(!re)HIT.push([z0+9.9,1,S.RR],[z0+17,1,CX],[z0+18.4,-1,CX],[z0+19.8,1,CX],[BX.tb,1,CX]);boom(z0+3.6,S.RR+150,WL+20,1.1,1);boom(z0+12,S.RR+110,WL+20,1,1);if(re){for(let m=0;m<8;m++)boom(z0+18+m*.09,mix(S.L+60,S.RR-60,m/7),WL-70+40*r(m),.42,0);for(let m=0;m<7;m++)boom(z0+22+m*.14,S.L+20+(r(m)-.5)*150,150+(r(m+9)-.5)*120,m?.45:1,0)}}
  else if(BX.k=='king'){const re=BX.re,K=KX(L);for(const m of[-1,0,1])boom(z0+3.4+.2*m,K+m*170,WL+20,1.25,1);if(!re)HIT.push([z0+12.4,1,CX],[z0+13.5,1,CX],[BX.tb,1,CX]);else for(let m=0;m<22;m++)boom(z0+24.2+m*.12,K+(m?(r(m)-.5)*330:0),WL-150+(r(m+30)-.5)*260,m?.45+.45*r(m+4):1.5,0);if(!re)for(let m=0;m<12;m++)boom(BX.tb+m*.05,CX+(m-5.5)*62,WL-20+40*(r(m)-.5),.6,0,1)}
  else for(const q of ghostShots(L)){boom(q.h,q.x,q.y,BX.re?.16:q.h>BX.tb-.3?.62:.4,0);if(!BX.re)HIT.push([q.h,1,q.x])}
  if(BX.k=='ghost'&&!BX.re)HIT.push([z0+16.7,1,S.RR],[BX.tb,1,CX]);
  if(BX.k=='ghost'&&BX.re)for(let m=0;m<18;m++)boom(z0+19.2+m*.13,1262+(m?r(m+3)*330-170:-20),WL-20-(m>5?170*r(m+21):20),m?.4+.4*r(m+4):1.2,0,m<4?1:0)}
 for(let t=0;t<L.sec+10;t+=1/15){const live=Z.filter(z=>z.born<t&&z.die>t),Q=new Map(live.map(z=>[z,pos(z,t)]));
  for(const z of live){const p=Q.get(z);if(p[2]!=2)continue;if(z.k=='j'||z.k=='m'||z.k=='t'){z.die=t;z.how='boom';P.push({t,x:p[0],y:p[1],s:z.k=='j'?.4:.5,w:z.k=='m'?1:0});HIT.push([t,z.side,p[0]])}if(z.k=='U'){const m=floor((t-z.born-z.T-.6)/3.4);if(m>=0&&m!=(z.fm??-1)){z.fm=m;const x=z.side>0?S.RR:S.L,h=t+abs(x-p[0]+z.side*34)/95;SS.push({t,h,k:'etorp',x,y:p[1]*.4+(WL+26)*.6,x0:p[0]-z.side*34,y0:p[1]});if(h<L.sec-1){P.push({t:h,x,y:WL+26,s:.5,w:1});HIT.push([h,z.side,x])}}}}
  for(const g of guns){if(g.at){const p=g.at(t);g.x=p[0];g.y=p[1];if(p[2]==2)continue}if(t<g.next||t>L.sec+5||t>(L.wreck??1e9)-.3)continue;const c2=[];for(const z of live){if(z.hp<=0||!g.on.includes(z.k)&&!(z.k=='d'&&0))continue;const p=Q.get(z);if(p[2]>0&&z.k=='w'&&g.k=='cannon')continue;const d=hypot(p[0]-g.x,p[1]-g.y);if(d<g.r&&p[0]>CX-sd-20&&p[0]<CX+sd+20&&p[1]>10)c2.push([d,z,p])}
   if(BX&&t>BX.t0+4.6&&(BX.k=='ghost'||g.k!='depth'||c2.length==0)&&!(BX.k=='ghost'&&'flame freeze'.includes(g.k)&&g.x<800)){const tp=g.k=='torp',h=tp?t+.35+((BX.k=='ghost'||BX.re?1230:1100)-S.RR)/190:t+DK[g.k]*(g.k=='depth'?1.1:1),w=bossAim(L,h,r(g.b*3+g.x),r(g.b*5+g.y),tp||g.k=='depth');if(w){const[x,y]=w;g.b++;g.next=t+g.cd*(.9+.2*r(g.b+g.x));const Q={t,h,c:g.c,k:g.k,x,y,fall:.75};if(g.k=='tesla')Q.via=[[x,y]];if(tp){Q.x0=S.RR-30;Q.y0=WL+34;Q.dir=1}SS.push(Q);if('cannon depth quad torp'.includes(g.k))P.push({t:h,x,y,s:.44,w:y>WL+12?1:0});continue}}
   if(FK&&t>L.warnAt+.8&&(g.k=='rifle'||g.k=='mg')){const A=FK.filter(b=>b.die>t&&b.ta-1.5<t),b=A.length&&A[floor(r(g.b*7+g.x)*A.length)];if(b){g.b++;g.next=t+g.cd*(.9+.2*r(g.b+g.x));const p=birdAt(b,t+.1);SS.push({t,h:t+.1,c:g.c,k:g.k,x:p[0],y:p[1]});b.hp=(b.hp??2)-(g.k=='mg'?.5:2);if(b.hp<=0)b.die=t+.1;continue}}
   if(!c2.length){g.next=t+.1;continue}c2.sort((a,b)=>a[0]-b[0]);g.b++;g.next=t+g.cd*(.9+.2*r(g.b+g.x))+(g.k=='mg'||g.k=='drone'?(g.b%7==0?.45:0):0);
   const h0=t+DK[g.k],hit=(z,d,how,h)=>{z.hp-=d;if(how=='burn'||how=='ice')(z.st??=[]).push([h,how]);else (z.h??=[]).push(h);if(z.hp<=0&&z.die>1e8){z.die=h;z.how=how;if('jmtU'.includes(z.k)){const q=pos(z,h);P.push({t:h,x:q[0],y:q[1],s:z.k=='U'?.75:.42,w:'mU'.includes(z.k)?1:0})}}};
   const z=c2[g.k=='cannon'||g.k=='quad'||g.k=='depth'?floor(r(g.b+3)*min(6,c2.length)):g.k=='drone'?floor(r(g.b+3)*min(4,c2.length)):0][1];
   const area=(x,y,h,how)=>{for(const o of live){const q=pos(o,h);if(hypot(q[0]-x,(q[1]-y)*1.2)<g.sp)hit(o,g.d,how,h)}};
   if(g.k=='depth'){const y=pos(z,t+1.4),fall=.75,h=t+fall+max(.25,(y[1]-WL)/95),q=pos(z,h);SS.push({t,h,c:g.c,k:g.k,x:q[0],y:q[1]+4,fall});P.push({t:h,x:q[0],y:q[1]+4,s:.6,w:1});area(q[0],q[1]+4,h,'boom')}
   else if(g.k=='torp'){const q0=pos(z,t+1.6),dir=q0[0]>CX?1:-1,x0=dir>0?S.RR-30:S.L+30,h=t+.35+abs(q0[0]-x0)/190,q=pos(z,h);SS.push({t,h,c:g.c,k:g.k,x:q[0],y:max(WL+10,q[1]),x0,y0:WL+34,dir});P.push({t:h,x:q[0],y:max(WL+10,q[1]),s:.62,w:1});area(q[0],q[1],h,'boom')}
   else if(g.k=='tesla'){const T=c2.slice(0,4).map(q=>q[1]);SS.push({t,h:h0,c:g.c,k:g.k,via:T.map(q=>pos(q,h0).slice(0,2)),x:0,y:0});SS.at(-1).x=SS.at(-1).via[0][0];SS.at(-1).y=SS.at(-1).via[0][1];T.forEach(q=>hit(q,g.d,'zap',h0))}
   else if(g.k=='quad'){for(let i=0;i<4;i++){const o=c2[floor(r(g.b*5+i)*min(10,c2.length))][1],h=h0+i*.12,q=pos(o,h);SS.push({t:t+i*.12,h,c:g.c,k:g.k,x:q[0],y:q[1],j:i});P.push({t:h,x:q[0],y:q[1],s:.34,sp:abs(q[1]-WL)<16});area(q[0],q[1],h,'boom')}}
   else{const q=pos(z,h0);SS.push({t,h:h0,c:g.c,k:g.k,x:q[0],y:q[1]});if(g.k=='cannon'){P.push({t:h0,x:q[0],y:q[1],s:.46,sp:1});area(q[0],q[1],h0,'boom')}else if(g.k=='sonic')c2.slice(0,9).forEach(o=>hit(o[1],g.d,'boom',h0));else if(g.k=='flame'||g.k=='freeze')c2.slice(0,5).forEach(o=>hit(o[1],g.d,g.k=='flame'?'burn':'ice',h0));else hit(z,g.d,'shot',h0)}}
  const bite=live.filter(z=>Q.get(z)[2]==2).length;if(t>L.b&&t<L.sec)hp-=min(1.4,bite*.06)*.12;HPt.push(hp)}
 if(BX&&!BX.re)for(const z of Z)if(z.die>BX.t0+6.5){z.die=BX.t0+4+3*r(z.i+70);z.how='boom'}HIT.sort((a,b)=>a[0]-b[0]);
 for(let i=0;i<HIT.length;i++)if(i&&HIT[i][0]-HIT[i-1][0]<.1)HIT[i][3]=1;HIT.sort((a,b)=>a[0]-b[0]);
 if(BX?.re)for(const z of Z)if(z.die>1e8&&z.born<BX.t0+5)z.die=BX.t0+9+9*r(z.i+70),z.how='shot';
 const D=Z.concat(FK??[]).filter(z=>z.die<1e8).map(z=>z.die).sort((a,b)=>a-b);
 const Q=[[.32,8],...(BX?.k=='king'?(BX.re?[6.6,8.8,23.4]:[8.5,10.6]).map(t=>[BX.t0+t,7]):BX?.k=='snake'?[7.5,9.9].map(t=>[BX.t0+t,6]):[]),...HIT.map(h=>[h[0],9]),...P.filter(p=>p.s>.45).map(p=>[p.t,2])];
 const by={};for(const q of SS)if(q.c)(by[q.c]??=[]).push(q);for(const k in by)by[k].sort((a,b)=>a.t-b.t);for(const z of Z)z.h?.sort((a,b)=>a-b);
 Q.sort((a,b)=>a[0]-b[0]);let big=-9,small=-9;for(const q of Q){if(q[1]>=6){q[2]=q[1]*(q[0]-big<1.6?.22:q[0]-big<3?.5:.8);big=q[0]}else{q[2]=q[0]-small<.7?.3:.9;small=q[0]}}
 return sims[n]={L,Z,by,S:SS,P,pos,D,Q,HIT,HPt,sd,guns}};
const bez=(a,c,b,u)=>c?[(1-u)*(1-u)*a[0]+2*u*(1-u)*c[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*c[1]+u*u*b[1]]:[mix(a[0],b[0],u),mix(a[1],b[1],u)];
let base=0;for(const L of LV){const s=sim(L);L.k0=base;base+=s.D.filter(d=>d<L.sec).length}const TOTAL=base;
