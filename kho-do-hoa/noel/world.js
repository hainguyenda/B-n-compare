
// ===================== The Arctic night =====================
const W=1920,H=1080
let cam={x:0,y:-200,z:1},wind=.3,storm=0,gloom=0
const SKY={ // sky ramp, aurora colours, mountain tint
 clear:[['#070b2c','#10205a','#1f4a8a','#4d86bb'],['#3dffb0','#35c8ff','#b06bff'],['#5a80bd','#33548f','#1c3266']],
 green:[['#04122c','#0a2f56','#12617a','#5aa6a8'],['#5dffa0','#25f0d0','#3aa0ff'],['#5592ae','#2f6286','#183a5e']],
 violet:[['#0c0830','#27135e','#5a2f92','#b06cb0'],['#ff6bd6','#9a6bff','#40d0ff'],['#8573b8','#51458c','#2c2660']],
 storm:[['#0d1530','#1f3050','#3f5a7c','#8fa9c0'],['#5a8fa8','#5a8fa8','#5a8fa8'],['#6f88a4','#4a637f','#2d4058']],
 ember:[['#120a2c','#3a1748','#8a3a56','#e08a5e'],['#ff9a5a','#ff5a8a','#b06bff'],['#8a6a94','#573f70','#32244e']],
 dark:[['#03040f','#070b20','#0d1738','#1b2d5c'],['#2a4a8a','#2a4a8a','#2a4a8a'],['#24365e','#172546','#0c1530']],
 dawn:[['#1a2a78','#6a55b8','#f08aa0','#ffd9a0'],['#6bffc8','#ffd86b','#ff8ad0'],['#c89ac8','#8a6ab0','#544890']]
}
const LAYER={}
const layer=(k,w,h,fn,s=1)=>LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;return v})()
const {ceil}=Math
function pine(x,y,h,sd=0,lit=0,col=['#2c6a5a','#1a4350','#0f2a3e']){ // snow on every branch
 push(x,y,.012*sin(T*1.1+x)*(lit<0?0:1));box(-h*.035,-h*.14,h*.07,h*.15,'#4a2f28',K,max(1.4,h*.014));const n=5
 for(let i=0;i<n;i++){const q=i/n,b=-h*(.1+.72*q),w=h*(.3-.235*q),t=h*(.34-.11*q),p=[];const m=5;for(let j=0;j<=m;j++)p.push(mix(-w,w,j/m),b+(j%2?h*.018:h*.045)*(j===0||j===m?.2:1));p.push(w*.1,b-t,-w*.1,b-t)
  poly(p,hor(-w,2*w,...col),K,max(1.4,h*.013))
  const s=[];for(let j=0;j<=m;j++)s.push(mix(-w*.98,w*.52,j/m),b-(j%2?h*.03:h*.004)-h*.012);poly([...s,w*.12,b-t*.62,w*.09,b-t,-w*.1,b-t],vert(b-t,t,'#ffffff','#dcebfa'),null)}
 pop()
}
function skyLayer(pal){return layer('sky'+pal,480,270,()=>{const g=c.createLinearGradient(0,0,0,240);SKY[pal][0].forEach((q,i)=>g.addColorStop([0,.4,.75,1][i],q));box(0,0,480,270,g)})}
function starLayer(){return layer('stars',1920,700,()=>{for(let i=0;i<340;i++){const x=rand(i*3)*1920,y=rand(i*7)**1.4*690,r=.5+1.5*rand(i*11)**3;dot(x,y,r,i%9?'#ffffff':'#ffe6b0');if(r>1.5)glow(x,y,r*7,'#cfe6ff',.6)}})}
function range(pal,k){ // three mountain rows
 const col=SKY[pal][2][k],lt=['#e8f3ff','#cfe2f8','#a9c4e8'][k]
 return layer('mt'+pal+k,2600,520,()=>{
  const h=[330,230,150][k],n=[9,12,16][k]
  for(let i=-1;i<=n;i++){const x=(i+.5+.4*(rand(i*5+k)-.5))*2600/n,H2=h*(.6+.55*rand(i*9+k*7)),w=2600/n*(.95+.35*rand(i+k)),L=[x-w,520],R=[]
   const p=[x-w,520,x-w*.55,520-H2*.42,x-w*.36,520-H2*.52,x-w*.12,520-H2*.9,x,520-H2,x+w*.16,520-H2*.8,x+w*.3,520-H2*.62,x+w*.62,520-H2*.36,x+w,520]
   poly(p,vert(520-H2,H2,col,SKY[pal][2][min(2,k+1)]),null)
   poly([x,520-H2,x+w*.16,520-H2*.8,x+w*.3,520-H2*.62,x+w*.62,520-H2*.36,x+w,520,x+w*.2,520,x+w*.1,520-H2*.4,x+w*.02,520-H2*.62],'#0a103055')
   poly([x-w*.2,520-H2*.79,x-w*.12,520-H2*.9,x,520-H2,x+w*.16,520-H2*.8,x+w*.24,520-H2*.7,x+w*.13,520-H2*.73,x+w*.08,520-H2*.62,x+w*.01,520-H2*.75,x-w*.05,520-H2*.6,x-w*.1,520-H2*.72],lt)
   poly([x-w*.2,520-H2*.79,x-w*.12,520-H2*.9,x,520-H2,x-w*.03,520-H2*.76,x-w*.1,520-H2*.72],'#ffffffaa')}
  if(k===2)for(let i=0;i<70;i++){const x=i*38+20*rand(i),y=512;pine(x,y,60+46*rand(i*3),i,-1,[col,SKY[pal][2][2],'#0b1530'])}
 })}
function aurora(pal,a){
 if(a<=.02)return;const co=SKY[pal][1]
 adding(()=>{for(let k=0;k<3;k++){const t=layer('au'+co[k],32,256,()=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,co[k]+'00');g.addColorStop(.55,co[k]+'50');g.addColorStop(.86,co[k]+'c0');g.addColorStop(1,co[k]+'00');box(0,0,32,256,g);c.globalCompositeOperation='destination-in';box(0,0,32,256,stops(c.createLinearGradient(0,0,32,0),[0,'#0000'],[.5,'#000'],[1,'#0000']))})
  for(let i=0;i<70;i++){const u=i/70,x=u*2100-90,y=130+k*62+74*sin(u*5.2+T*.16+k*2)+34*sin(u*13-T*.27+k),h=230+90*sin(u*8+T*.35+k*3),b=.5+.5*sin(u*21+T*.8+k*1.7)
   c.globalAlpha=a*(.16+.34*b)*(k===0?1:.72);c.drawImage(t,x-26,y-h*.8,86,h)}}})
}
function sky(pal,o={}){
 const a=o.aurora??1,px=-cam.x*.05,dy=(cam.y+260)*-.06
 c.drawImage(skyLayer(pal),0,0,W,H);push(0,dy);alpha((o.stars??1)*(1-storm*.9));c.drawImage(starLayer(),0,0);pop()
 aurora(pal,a*(1-storm*.8))
 if(o.moon!==0){push(1500+px*2,190+dy,0);alpha(1-storm*.6);lite(0,0,330,'#bcd8ff',.5);dot(0,0,74,radial(0,0,76,'#ffffff','#eef4ff','#b9cdee'));for(const [x,y,r] of [[-22,-14,13],[18,20,17],[26,-24,8],[-28,24,8]])dot(x,y,r,'#a9bfe466');pop()}
 for(let k=0;k<3;k++){const f=[.1,.18,.3][k],s=.82+.18*cam.z*(1+k*.18),y=540+(-26-cam.y)*cam.z+24
  const m=range(pal,k),w=2600*s,x=960-w/2-cam.x*f*cam.z;c.drawImage(m,x,y-520*s,w,520*s)}
}
// Snow plain in world space; y=0 is where feet stand
function ground(pal,span=2600){
 const a=pal==='dark'?['#5b78ad','#33508a','#1a2c5a']:pal==='storm'?['#dfe9f2','#a9bfd6','#6f8bab']:pal==='ember'?['#ffe9e4','#d9b9d4','#8a78b4']:pal==='dawn'?['#fff3ea','#f3cfd8','#a99ad8']:pal==='violet'?['#f3ecff','#c3b4ea','#7a70b8']:['#f5fbff','#bcd6f3','#6f97cc']
 blob([-span,-26,-span*.6,-34,-900,-20,-300,-26,300,-18,900,-32,span*.6,-22,span,-30,span,900,-span,900],vert(-34,560,...a),null)
 for(let i=0;i<44;i++){const x=(rand(i*3+5)-.5)*span*2,y=14+rand(i*7)**1.5*330,w=70+150*rand(i+2);push();alpha(.5);dot(x,y,w,a[1],null,0,w*.085);dot(x-w*.12,y-w*.06,w*.82,'#ffffffb0',null,0,w*.05);pop()}
 for(let i=0;i<40;i++){const x=(rand(i*13)-.5)*span*1.5,y=6+rand(i*17)*260,q=sin(T*1.7+i*2.4);if(q>.4){push();alpha((q-.4)*1.5);line(x-5,y,x+5,y,'#fff',1.4);line(x,y-5,x,y+5,'#fff',1.4);pop()}}
}
function drift(x,y,w,h,sd=0){blob([x-w,y+8,x-w*.6,y-h*.55,x-w*.1,y-h,x+w*.45,y-h*.6,x+w,y+8,x,y+16],vert(y-h,h+18,'#ffffff','#dceafa','#a4c2e6'),K,2.6,.6)}
// Weather, in screen space
function snowfall(n=170,s=1){
 const v=wind*340+storm*900
 for(let i=0;i<n;i++){const z=.35+rand(i*3)**2*1.1,sp=70+110*z+storm*240,x0=rand(i*7)*2300,y=(rand(i*11)*1180+T*sp)%1180-50,x=((x0+T*v*z*(.7+.5*rand(i))+26*sin(T*(.7+rand(i))+i))%2300+2300)%2300-190,r=(1.1+2.5*z)*s
  if(storm>.35){const l=storm*30*z;line(x-l*(v>0?1:-1),y-l*.36,x,y,'#ffffffa8',r*1.1)}else{if(z>1.1)glow(x,y,r*2.6,'#ffffff',.5);dot(x,y,r,z>.9?'#ffffff':'#ffffffb8')}}
 if(storm>.05){const t=layer('gust',512,256,()=>{for(let i=0;i<30;i++)glow(140+232*rand(i*3),60+136*rand(i*5),70+66*rand(i),'#ffffff',.2,20+18*rand(i+4))});for(let i=0;i<9;i++){const x=((rand(i*5)*2900+T*(600+420*rand(i)))%2900)-700,y=90+940*rand(i*9);c.globalAlpha=.55*storm;c.drawImage(t,x,y-130,1000,280);c.globalAlpha=1}}
}
