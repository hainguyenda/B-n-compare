window.makeShipFilm=async(O={})=>{const BASE=O.base??'';let KS=O.scale??1;
const {sin,cos,PI,max,min,hypot,atan2,exp,floor,abs,sqrt,round}=Math,TAU=2*PI,WL=379,CX=672;
const rnd=n=>((sin(n*127.1+11.7)*43758.5453)%1+1)%1,cl=(v,a=0,b=1)=>min(b,max(a,v)),E=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u)},mix=(a,b,u)=>a+(b-a)*u;
const key=(t,k,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]};
const load=async s=>{const i=new Image();i.src=BASE+s;await i.decode();return i};
await Promise.all(['anton','antonx','barlow'].map(async f=>document.fonts.add(await new FontFace(f,`url(${BASE}${f}.woff2)`).load())));
const M=await(await fetch(BASE+'p/meta.json')).json(),I={},K={};
for(const n of['ghost','sail0','sail1','sail2','sail3','sail4','sail5','gz0','gz1','boss_shark']){M[n]=M[n]??1}
const GEM=await(await fetch(BASE+'p/gem.json')).json();await Promise.all(Object.keys(GEM).filter(n=>GEM[n].w).map(async n=>{I[n]=await createImageBitmap(await load('p/'+n+'.webp'));K[n]=1}));
const SMALL=/^(sw|dv|cl|raft|rbase|sh|pe|jet|fat|sub|mine|tox|para|drone)/;
for(const n of Object.keys(M)){const i=await load('p/'+n+'.png'),k=SMALL.test(n)?1:1;I[n]=await createImageBitmap(i);K[n]=k}
const tint=(n,col,a)=>{const i=I[n],o=new OffscreenCanvas(i.width,i.height),x=o.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,o.width,o.height);return o};
for(const n of Object.keys(M).filter(n=>/^(sw|dv|cl|raft|sh|pe|jet|fat)/.test(n))){I['I'+n]=tint(n,'#8fe6ff',.62);I['B'+n]=tint(n,'#1a0d08',.8);K['I'+n]=K['B'+n]=K[n]}
for(const n of Object.keys(M).filter(n=>/^(sw|dv|cl|raft|sh|pe|jet|fat|para|sub)/.test(n))){I['W'+n]=tint(n,'#fff4d8',.85);K['W'+n]=K[n]}
I.foam=tint('sm0','#ffffff',.86);K.foam=1;I.sea=tint('sm0','#bff4ff',.8);K.sea=1;I.ice=tint('sm0','#b9f2ff',.75);K.ice=1;I.tox=I.tox;I.gas=tint('sm0','#79e02a',.7);K.gas=1;
const BG={};for(const n of['day','dusk','night','storm','red','fog'])BG[n]=await createImageBitmap(await load('p/bg_'+n+'.webp'));
const BGT={};for(const n in BG){const b=BG[n],ov=480,P=b.width-ov,o=new OffscreenCanvas(P,b.height),x=o.getContext('2d');x.drawImage(b,0,0);const e=new OffscreenCanvas(ov,b.height),y=e.getContext('2d');y.drawImage(b,-P,0);y.globalCompositeOperation='destination-in';const g=y.createLinearGradient(0,0,ov,0);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');y.fillStyle=g;y.fillRect(0,0,ov,b.height);x.drawImage(e,0,0);BGT[n]=await createImageBitmap(o)}
for(let i=1;i<=6;i++)I['ship'+i]=await createImageBitmap(await load('p/ship'+i+'.webp'));
const CC='vn id it jp se de kr fr gb br tr us eg ca mx co pl ng au in za ar th ph sa'.split(' '),F={};
for(const k of CC){const i=await load('fl/'+k+'.svg'),o=new OffscreenCanvas(200,150);o.getContext('2d').drawImage(i,0,0,200,150);F[k]=o}
