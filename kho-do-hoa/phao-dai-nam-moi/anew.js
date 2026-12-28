// ===================== 28/12: zombies with a purpose, Vietnam from level 2 =====================
// The levels above stay as they were written: the hook of 15.1 s plays from them (LV0). What the film itself shows is patched here.
const LV0=LV.map(l=>({...l}))
const lvl=(L,o)=>{const i=LV.findIndex((l,k)=>k&&l.L===L);LV[i]={...LV[i],...(typeof o==='function'?o(LV[i]):o)}}
const say=(ls,ch)=>{const o=ls.filter(l=>!ch.some(c=>c[0]===l[0]&&c[1]===0));for(const c of ch)if(c[1]!==0){const k=o.findIndex(l=>l[0]===c[0]);if(k>=0)o[k]=c;else o.push(c)}return o.sort((a,b)=>a[0]-b[0])}
// the lantern of the Vietnamese mid-autumn feast: a red star in a ring on a stick, with a yellow star in the middle
HOLD.starlamp=()=>[[25,-13],[-21,11]];const held0=held
held=function(a,sd){if(a!=='starlamp')return held0(a,sd);line(25,-8,25,-40,K,4.6);line(25,-8,25,-40,WDN,2.4);push(25,-54,.08*sin(T*3));lite(0,0,74,'#ff6a4a',.75);dot(0,0,17,null,K,5);dot(0,0,17,null,'#ffcf3a',2.6);const P=[],Q=[];for(let i=0;i<10;i++){const b=-PI/2+i*PI/5;P.push((i%2?7:17)*cos(b),(i%2?7:17)*sin(b));Q.push((i%2?3.2:8)*cos(b),(i%2?3.2:8)*sin(b))}poly(P,'#e8242c',K,2);poly(Q,'#ffe14a');for(const u of [-9,9])line(u*.5,15,u*.7,25,'#ffcf3a',2);pop()}
// ---------- 1 ----------
lvl(1,l=>({crew:{gb:[[-3,'key',0,0],[8.6,'key',0,1],[11,'key',0,0],[20.6,'key',0,1],[24.4,'key',0,1],[36.6,'key',0,1],[38,['works',178,172],'lookup',1,1]]},
 fight:[[18.9,'bop','street',-1,'gb',{x:-318,ram:16.7,close:1.6,far:1300,lead:2.9}],[22.6,'bop','street',1,'gb',{x:330,k:1,close:1.6,far:900}]],
 crowd:[{n:4,from:-9,x:[-1500,-1250],act:'prowl'}],
 raid:[{s:-1,n:8,from:11.2,gap:.62,x0:-900,stairs:1,W:()=>126,v:112,until:33.6,how:'fling',vx:-330,vy:-560,spr:.35,mix:[0,2,1,0,3,1,0,1],kinds:['charge','heave','stack','charge','heave'],noH:1},
  {s:1,n:8,from:16.2,gap:.5,x0:1500,W:()=>214,v:215,until:33.6,how:'fling',vx:330,vy:-560,spr:.35,mix:[1,0,2,0,1,3,0,1],kinds:['heave','charge','heave','charge','stack'],noH:1}]}))
// ---------- 2 : Vietnam comes with a lantern ----------
lvl(2,l=>({news:['in','us','vn'],join:{in:3.2,us:10.4,vn:21.4},
 crew:{...l.crew,in:[[-3,['works',-64],'wrench',0,1],[3.2,['works',-20],'wave',3,1],[6.4,['works',-64],'wrench',0,1],[28.2,['works',-10],0,1,1],[30,['works',0],'tug',2,1],[33.4,['works',-14],'cheer',3,1],[35.4,['works',-64],'hammer',0,1]],
  vn:[[-3,['street',-1900,0],'starlamp',3,1],[12.6,['street',-470,0],0,3,1,{v:255,carry:'starlamp'}],[18.9,['^works',-150],0,1,1,{cut:1}],[21.4,['^works',-150],'starlamp',3,-1],[28.8,['works',44],0,0,-1],[30.3,['works',50],'pull',2,-1],[33.4,['works',62],'cheer',3,-1],[35.6,['^works',-160],'starlamp',3,-1]]},
 fight:[[16.4,'horn','works',1,'us',{close:1.75}],[20.4,'horn','works',-1,'us',{k:1}],[23.6,'bonk','works',1,'gb',{k:0,close:1.65}],[26.6,'bonk','works',-1,'vn',{k:2,close:1.6}]],
 errand:[[18.9,'vn',-1,{first:1,stay:1,x0:-470,up:172,D:320,h:150,dur:2.4,help:['in'],car:'works',ey:-172,k:0}]],
 crowd:[],
 raid:[{s:1,n:8,from:4.6,gap:.3,x0:2050,v:275,until:37.75,how:'fling',vx:340,vy:-500,spr:.4,mix:[0,1,2,3,0,1,2,0]},{s:-1,n:7,from:9,gap:.45,far:1500,until:37.75,how:'fling',vx:-340,vy:-500,spr:.4,mix:[1,0,3,0,2,1,0]}],
 lines:say(l.lines,[[19.7,'vn','Is this the New Year party?',1.9],[22.4,'vn','I brought a light!',1.7],[26.9,'vn','And a fan.',1.4]]),
 warn:l.warn}))
// ---------- 3 ----------
lvl(3,l=>({crew:{...l.crew,vn:[[-3,['^bell',206],'starlamp',0,1],[34.4,['bell',40],'clap',3,-1]]},
 fight:[[13.4,'shove','bell',1,'vn',{ram:11.1,k:0,close:1.6,lead:3,tail:.9}],[25.4,'bonk','bell',1,'us',{k:0}],[33.7,'shove','bell',1,['in','us'],{ram:31.5,k:1}],[35.4,'horn','bell',1,['in','us'],{}]],crowd:[],
 raid:[{s:1,n:7,from:-9,until:37.5,how:'ears',spr:.25,mix:[0,1,2,0,3,1,0]},{s:-1,n:8,from:-9,until:37.5,how:'ears',spr:.25,mix:[2,0,1,3,0,1,0,1],sd:2},{s:1,n:6,from:32,gap:.3,x0:1700,until:41.3,how:'ears',mix:[1,0,2,0,1,0],sd:3,W:t=>wide()+4+200*(1-E(37.6,38.6,t))}]}))
// ---------- 4 ----------
lvl(4,l=>({crew:{...l.crew,vn:[[-3,['^bell',-206],'starlamp',0,-1]]},
 fight:[[8.6,'bonk','bell',-1,0,{k:1}],[15.4,'shove','bell',-1,['vn','kr','jp'],{ram:13.1,k:0,close:1.35,lead:2.8,tail:.7}],[23.8,'horn','bell',-1,['kr','jp'],{}],[31.2,'shove','bell',-1,['vn','kr'],{ram:29,k:1}]],crowd:[],
 raid:[{s:-1,n:6,from:-9,until:16.7,how:'ears',mix:[0,1,2,0,3,1]},{s:1,n:8,from:1.5,gap:.2,x0:2900,v:330,W:t=>t<10.6?h4x(t)+330:keyed([[10.6,920],[13.4,256],[60,256]],t,1),until:31.6,how:'go',out:1,spr:.8,mix:[0,1,2,0,1,0,2,1],sd:1},{s:-1,n:6,from:18.5,gap:.35,until:33.2,how:'go',out:-1,sd:2},{s:1,n:4,from:-9,until:10.7,how:'fling',vx:360,vy:-520,sd:3}]}))
// ---------- 5 ----------
lvl(5,l=>({crew:{...l.crew,vn:[[-3,['^bell',-206],'starlamp',0,-1],[30.6,'cocoa',0,0]]},
 fight:[[12.2,'bonk','bell',1,['kr','jp','id'],{k:0}],[13.4,'shove','bell',-1,['vn','ph'],{ram:11.1,k:1,close:1.5,lead:2.7,tail:.4}],[18.4,'horn','bell',-1,0,{}],[42.4,'bonk','kit',1,0,{k:3,close:1.5}]],crowd:[],
 errand:[[34.9,'fr',1,{D:150,h:96,dur:1.9}]],
 raid:[{s:-1,n:7,from:-9,until:24,how:'slide',mix:[0,1,2,0,1,0,2]},{s:1,n:5,from:-9,until:z=>{const x=304+HANDX+z.j*GAPX;for(let t=31;t<39;t+=.02)if(g5x(t)-92<x)return t;return 38.5},how:'fling',vx:-60,vy:-860,spin:7,out:-1,mix:[1,0,2,0,1],sd:2},{s:1,n:9,from:28.2,gap:.22,x0:2900,v:300,W:t=>t<38.6?g5x(t)+182:mix(602,304,E(38.6,40.6,t)),mix:[0,2,1,1,0,1,2,0,3],sd:3},{s:-1,n:5,from:30,gap:.4,sd:4}],
 lines:say(l.lines,[[44,'fr','Soup for ten!',1.9]])}))
// ---------- 6 ----------
lvl(6,l=>({fight:[[10.6,'toss','kit',1,['kr','ph'],{x:560,w:'donut',far:1700}],[11.4,'shove','kit',-1,['vn','mx','id','fr','jp'],{ram:9.1,k:0}],[13.4,'bonk','kit',-1,0,{k:1,close:1.55}],[16.6,'swat','kit',1,0,{fly:5.5,D:1000,up:500}],[24,'bonk','kit',1,0,{k:2}]],
 errand:[[28.9,'br',1,{wall:40,D:210,h:90,dur:1.9}]],crowd:[],
 raid:[{s:-1,n:5,from:-9,W:t=>-(t6x(min(t,25.4))-205),until:z=>20.1+.16*z.j,how:'fling',vx:-460,vy:-600,mix:[0,1,2,0,1],noH:1},{s:1,n:6,from:-9,W:t=>t6x(t)+205,until:z=>27.75+.12*z.j,how:'fling',vx:480,vy:-560,mix:[3,0,1,2,0,1],noH:1,sd:1},
  {s:-1,n:9,from:20.4,gap:.3,x0:-1700,until:36.95,how:'slide',spr:.35,mix:[0,1,2,0,3,1,0,2,0],sd:2},{s:1,n:9,from:20.4,gap:.3,x0:1950,v:310,until:36.95,how:'slide',spr:.35,mix:[1,0,3,2,0,1,2,0,1],sd:3},{s:-1,n:5,from:-9,until:27.5,how:'slide',sd:5}]}))
// ---------- 7 ----------
const conga7=i=>{const z=conga(i),f=z.at,sd=i*11;return{...z,at:t=>{const p=f(t),w0=9.6+.3*i;if(t>17.9||t<w0)return p;const q=(t*.42-i*.13)%1,k=E(.0,.16,q)*(1-E(.3,.75,q));if(i===3&&t>15.4&&t<17.8){const w=t-16.2,X=-660-62;if(w<-.28)return{...p,x:mix(p.x,X-40,E(15.4,15.88,t)),pose:'run',d:1,ph:t*2.4};if(w<1){return{...swipe(X-40,X,p.y,1,w,t)}}return{...p,x:mix(X,p.x,E(17.2,17.8,t)),pose:'run',d:-1,ph:t*2.4}}return{...p,x:p.x-16*k,pose:k>.12?'push':'look',d:-1,a:-.12*k+.05*sin(t*1.8+sd),ph:t*(k>.12?1.4:.6)+i*.2}}}}
lvl(7,l=>({fight:[[39.4,'bonk','conf',1,0,{k:2}],[40.4,'shove','conf',-1,0,{ram:38.1,k:0}],[41.9,'horn','conf',-1,0,{k:1}]],crowd:[],raid:[{s:1,n:7,from:-9},{s:-1,n:7,from:-9,sd:1}],zeds:()=>[0,1,2,3,4,5,6].map(conga7),knock:[[16.2,'co',1,{D:84,h:60,dur:1.8}]]}))
// ---------- 8 ----------
lvl(8,l=>({fight:[[12.6,'bonk','conf',1,0,{k:1}],[33.4,'swat','conf',1,0,{fly:6}],[37,'bonk','kit',1,0,{k:0,lead0:14}],[41.2,'shove','conf',1,0,{ram:38.9,k:0}]],
 crew:{...l.crew,de:[[-3,['x',-1500,-352],'hammer',0,-1],[6.6,['x',-1500,-352],0,1,-1],[8.4,['x',-1470,0],0,1,1,{dt:.7}],[9.1,['street',-200,0],0,1,1,{v:290}],[16.4,['conf',-200],0,1,-1],[20.8,['conf',-250],'point',0,-1],[27.4,['^works',-60],'push',2,1],[42.8,['^works',-60],'cheer',3,1]]},join:{de:16.8},
 errand:[[14,'de',-1,{first:1,D:230,h:110,dur:2.2,k:0,lead:12}],[27.1,'tr',-1,{first:1,D:120,h:84,dur:1.7,k:1,lead:6}]],crowd:[],
 raid:[{s:1,n:7,from:-9},{s:-1,n:7,from:2.4,gap:.2,x0:-3300,v:300,W:t=>-(T8.x(t)-235*(1-.8*T8.un(t))),until:42.2,how:'go',out:-1,spr:.7,noH:1,kinds:['charge','heave','charge'],sd:1},{s:-1,n:5,from:-9,until:14.4,how:'fling',vx:-300,vy:-480,sd:2,kinds:['heave','charge','leap']}]}))
// ---------- 9 : Vietnam is inside now and sees the lanterns first ----------
let Q9=null
lvl(9,l=>({news:['au','th'],join:{au:24.6,th:26.4},
 crew:{...l.crew,au:[[-3,['x',CX-250,CTOP-14],'lookup',0,-1],[9,['x',CX-184,CTOP-14],'push',2,1],[21,['x',CX-262,CTOP-14],0,3,-1],[22.3,t=>sl9(t,22.3),'cheer',3,-1,{dt:.05}],[24.6,['^conf',300],'cheer',3,1,{dt:.3}],[27,['^conf',150],'cheer',3,1],[33.6,['^conf',310],'lookup',0,1]],
  th:[[-3,['x',CX-140,CTOP-14],'hold',0,-1],[6.4,['x',CX-138,CTOP-14],'brace',2,1,{wpa:'lid'}],[23.4,['x',CX-262,CTOP-14],0,3,-1],[24.1,t=>sl9(t,24.1),'cheer',3,-1,{dt:.05}],[26.4,['^conf',300],'cheer',3,1,{dt:.3}],[28.2,['conf',160],'cheer',3,1]],
  vn:[[-3,'cocoa',0,0],[8.6,['^conf',150],'point',1,1],[16.6,['^conf',90],'starlamp',3,1],[29.4,['^works',-60],0,3,1],[31,['^works',-60],'star',3,1]]},
 zeds(){Q9=squad(LV[9],{s:1,W:t=>CX-138+44,kinds:['charge','heave','charge'],noH:1,sd:3});return l.zeds().map((z,i)=>{if(i>4)return z;const f=z.at,T1=23.7+.12*i,y0=CTOP-14,ta=6.8+i*.7,m={sq:Q9,j:i,lane:y0,k:z.k,sd:z.sd};return{...z,at:t=>{if(t>=T1+1.5)return f(t);const w0=working(m,ta);if(t<ta){const u=sat((t-4-i*.4)/(ta-4-i*.4));return{al:(t-4-i*.4)*2,x:mix(CX+236,w0.x,u),y:y0,pose:'run',a:0,d:-1,ph:t*2.4}}if(t<T1)return working(m,t);const a=working(m,T1),b=f(T1+1.5);return{x:mix(a.x,b.x,(t-T1)/1.5),y:mix(a.y,b.y,(t-T1)/1.5),pose:'run',a:0,d:b.x>a.x?1:-1,ph:t*2.2}},t0:4+i*.4}})},
 fight:[[7.4,'bonk','conf',-1,0,{k:2}],[13.6,'horn','conf',1,['mx','ar','br'],{}],[14.9,'shove','conf',-1,['co','kr','jp','id','fr'],{ram:12.6,k:0}],[42.2,'swat','kit',1,0,{fly:5}]],crowd:[],
 raid:[{s:-1,n:7,from:-9},{s:1,n:7,from:-9,sd:1}],
 lines:say(l.lines,[[5.4,'au','Will anybody see them?',1.8],[8,'th','Somebody did.',1.7],[10.4,'vn','Lanterns! On the cinema!',1.9]]),
 sfx:l.sfx.filter(q=>q[0]!==25.9)}))
// ---------- 10 ----------
lvl(10,l=>({fight:[...l.fight,[33.7,'shove','pend',1,0,{ram:31.4,k:0}]],crowd:[...l.crowd.slice(0,2).map(g=>({...g,act:'look'}))],raid:[{s:-1,n:7,from:-9},{s:1,n:7,from:-9,sd:1}]}))
// ---------- 11 ----------
const panic11=x=>{for(let u=5.6;u<16;u+=1/30)if(B11(u)-170<x+250)return u;return 99},flee11=x=>{const ts=panic11(x);for(let t=5.6;t<16;t+=1/60)if(B11(t)-170<x-55*max(0,t-ts))return t;return 1e4}
lvl(11,l=>({fight:[[26.6,'shove','pend',-1,0,{ram:24.3,k:0}],...l.fight],crowd:[{...l.crowd[0],n:10,act:'run11',hit:x=>flee11(x)}],raid:[{s:-1,n:8,from:-9},{s:1,n:8,from:19.4,gap:.35,x0:2300,sd:1}]}))
ACTS.run11=(z,t)=>{const ts=z.ts??=panic11(z.x1);if(t>ts)return{x:z.x1-55*(t-ts),y:z.lane-10*abs(sin(t*13+z.sd)),pose:t-ts<.3?'hurt':'run',a:.1*sin(t*9),d:-1,ph:t*3};return ACTS.disco({...z,g:{...z.g,amp:26*(1-E(ts-.6,ts,t))}},t)}
// ---------- 12 ----------
lvl(12,l=>({fight:[[9.6,'bonk','pend',-1,['au','vn','th'],{k:1}],[49,'shove','pend',-1,['vn','id','jp','ph','ca'],{ram:46.8,k:0}],[30.6,'horn','pend',-1,0,{}]],
 errand:[[31.2,'it',1,{first:1,wall:150,D:240,h:100,dur:2.1,k:0,lead:6}]],crowd:[],
 raid:[{s:1,n:9,from:1.4,gap:.16,x0:3300,v:320,W:t=>K12(t)+262,noH:1,kinds:['heave','charge','heave'],next:[[24.2,'munch',i=>1560+i*62,{mid:1040}]]},{s:-1,n:8,from:-9,sd:1}]}))
// ---------- 13 ----------
lvl(13,l=>({crowd:[{...l.crowd[0],act:'prowl',mid:C13,amp:80,n:9},{...l.crowd[1],act:'disco',n:8},{...l.crowd[2],act:'disco',n:7}],
 errand:[[29.9,'tr',-1,{first:1,D:180,h:96,dur:1.9,k:0,lead:8}]],
 raid:[{s:-1,n:11,from:32,gap:.24,x0:-2300,v:280,W:t=>max(wide()+4,(wide()+234)*DOMEK),kinds:['charge','heave','charge'],noH:1}]}))
// ---------- 14 ----------
lvl(14,l=>({crowd:l.crowd.slice(0,2).map(g=>({...g,act:'disco',amp:30})),raid:[{s:1,n:9,from:18.4,gap:.35},{s:-1,n:9,from:18.4,gap:.35,sd:1}]}))
// ---------- MAX ----------
const wMR=t=>t<17.4?wide()+4:t<33?(t<20.2?mix(wide()+4,1062,E(17.4,20.2,t)):t<22.4?mix(1062,pullX(9,22.4)+34,E(20.2,22.4,t)):t<32.5?pullX(9,t)+34:mix(pullX(9,32.5)+34,1330,E(32.5,33,t))):1330
lvl(15,l=>({fight:[[16,'shove','kit',1,['kr','ph','th','jp','id'],{ram:13.7,k:0}],[21.8,'shove','kit',-1,['ph','th','jp','kr','id'],{ram:19.5,k:1}],...l.fight],crowd:[],
 errand:[[28,'de',1,{D:46,h:170,dur:1.6}]],
 raid:[{s:-1,n:10,from:-9,next:[[33.8,'rest',i=>-(370+i*74),{spr:1.2}],[57.6,'march',0,{mid:-1090,amp:120,jump:78,spr:.01}]]},{s:1,n:11,from:-9,W:wMR,sd:1,next:[[34.4,'rest',i=>1260+i*70,{spr:1.2}],[57.8,'march',0,{mid:1090,amp:110,jump:78,spr:.01}]]}]}))
