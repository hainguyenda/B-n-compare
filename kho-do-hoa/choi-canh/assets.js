// ===================== Pictures =====================
const load=async s=>{const i=new Image();i.src=BASE+s;await i.decode();return i}
await Promise.all([['Lilita','f/lilita.woff2']].map(async([n,f])=>document.fonts.add(await new FontFace(n,`url(${BASE}${f})`).load())))
const NAME={us:'USA',vn:'VIETNAM',ca:'CANADA',se:'SWEDEN',jp:'JAPAN',pl:'POLAND',de:'GERMANY',gb:'UK',tr:'TÜRKIYE',it:'ITALY',kr:'KOREA',fr:'FRANCE',br:'BRAZIL',mx:'MEXICO',ph:'PHILIPPINES',au:'AUSTRALIA',in:'INDIA',eg:'EGYPT',th:'THAILAND',ng:'NIGERIA',sa:'SAUDI ARABIA',za:'SOUTH AFRICA',co:'COLOMBIA',ar:'ARGENTINA',id:'INDONESIA'}
const ALL=Object.keys(NAME)
await Promise.all(ALL.map(async n=>{const i=await load('fl/'+n+'.svg');flags[n]=tex(200,150,x=>x.drawImage(i,0,0,200,150))}))
const RAW='cl0 cl1 fat pe0 pe1 para tox ba0 ba1 bat0 bat1 br0 br1 cr0 cr1 dig0 dig1 rat rubble esaw segg'.split(' ');for(let a=0;a<3;a++)for(let b=0;b<6;b++)RAW.push('z'+a+b)
await Promise.all(RAW.map(async n=>{I[n]=await load('a/'+n+'.webp')}))
// Where each painted gun turns and where its shots leave (pixels of the picture)
c=createCanvas(8,8).getContext('2d')
