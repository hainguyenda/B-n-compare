// ===================== Pictures =====================
const load=async s=>{const i=new Image();i.src=BASE+s;await i.decode();return i}
await Promise.all([['Lilita','f/lilita.woff2']].map(async([n,f])=>document.fonts.add(await new FontFace(n,`url(${BASE}${f})`).load())))
const NAME={us:'USA',vn:'VIETNAM',ca:'CANADA',se:'SWEDEN',jp:'JAPAN',pl:'POLAND',de:'GERMANY',gb:'UK',tr:'TÜRKIYE',it:'ITALY',kr:'KOREA',fr:'FRANCE',br:'BRAZIL',mx:'MEXICO',ph:'PHILIPPINES',au:'AUSTRALIA',in:'INDIA',eg:'EGYPT',th:'THAILAND',ng:'NIGERIA',sa:'SAUDI ARABIA',za:'SOUTH AFRICA',co:'COLOMBIA',ar:'ARGENTINA',id:'INDONESIA'}
const ALL=Object.keys(NAME)
await Promise.all(ALL.map(async n=>{const i=await load('fl/'+n+'.svg');flags[n]=tex(200,150,x=>x.drawImage(i,0,0,200,150))}))
const RAW='br0 br1 cr0 cr1 ba0 ba1 bat0 bat1 dig0 dig1 ex0 ex1 ex2 ex3'.split(' ');for(let a=0;a<3;a++)for(let b=0;b<6;b++)RAW.push('z'+a+b)
await Promise.all(RAW.map(async n=>{I[n]=await load('a/'+n+'.webp')}))
// Frozen zombies: cold tint, snow lying on every upper edge
for(const n of RAW)if(!n.startsWith('ex')){const im=I[n],w=im.width,h=im.height
 const rim=tex(w,h,x=>{x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#f4fbff';x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out';x.drawImage(im,0,5);x.drawImage(im,-1,6);x.drawImage(im,1,7)})
 I[n]=tex(w,h,x=>{x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=n.startsWith('bat')?'#4aa0ff42':'#3f9dff36';x.fillRect(0,0,w,h);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e8f8ff30');g.addColorStop(.5,'#7ac4ff00');g.addColorStop(1,'#0b205870');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalAlpha=.9;x.drawImage(rim,0,0)})
}
c=createCanvas(8,8).getContext('2d')
