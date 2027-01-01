// ===================== Pictures: only fonts and flags, everything else is drawn by code =====================
const load=O.loadImage?(s=>O.loadImage(BASE+s)):(async s=>{const i=new Image();i.src=BASE+s;await i.decode();return i})
if(!O.noFonts)await Promise.all([['Lilita','f/lilita.woff2']].map(async([n,f])=>document.fonts.add(await new FontFace(n,`url(${BASE}${f})`).load())))
const NAME={us:'USA',vn:'VIETNAM',ca:'CANADA',se:'SWEDEN',jp:'JAPAN',pl:'POLAND',de:'GERMANY',gb:'UK',tr:'TÜRKIYE',it:'ITALY',kr:'KOREA',fr:'FRANCE',br:'BRAZIL',mx:'MEXICO',ph:'PHILIPPINES',au:'AUSTRALIA',in:'INDIA',eg:'EGYPT',th:'THAILAND',ng:'NIGERIA',sa:'SAUDI ARABIA',za:'SOUTH AFRICA',co:'COLOMBIA',ar:'ARGENTINA',id:'INDONESIA'}
const ALL=Object.keys(NAME)
await Promise.all(ALL.map(async n=>{const i=await load('fl/'+n+'.svg');flags[n]=tex(200,150,x=>x.drawImage(i,0,0,200,150))}))
c=createCanvas(8,8).getContext('2d')
const F1='Lilita'
// keyed values: [[t,v],...] eased between keys
const kv=(K0,t=T)=>{if(t<=K0[0][0])return K0[0][1];for(let i=1;i<K0.length;i++)if(t<K0[i][0]){const a=K0[i-1],b=K0[i],u=smooth((t-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,j)=>mix(v,b[1][j],u)):mix(a[1],b[1],u)}return K0.at(-1)[1]}
// the same but straight (no easing): for things that roll at a steady speed
const lin=(K0,t=T)=>{if(t<=K0[0][0])return K0[0][1];for(let i=1;i<K0.length;i++)if(t<K0[i][0]){const a=K0[i-1],b=K0[i];return mix(a[1],b[1],(t-a[0])/(b[0]-a[0]))}return K0.at(-1)[1]}
const pulse=(a,b,x,d,t=T)=>E(a,b,t)-E(x,d,t)
