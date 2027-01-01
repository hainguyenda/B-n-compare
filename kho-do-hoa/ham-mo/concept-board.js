T=1.2;c.fillStyle='#2b3350';c.fillRect(0,0,1920,1080)
const Z=[['#39507a','#22304e',()=>nightShift(246,545,{s:.8}),'L4  THE NIGHT SHIFT'],['#4b5f5a','#2b3a3c',()=>knocks(722,545,{s:.79}),'L8  MISTER KNOCKS'],['#3a5a70','#22384c',()=>ladyFacets(1168,420,{s:.66}),'L12  LADY FACETS'],['#3a3560','#211d40',()=>bigBelow(1672,212,{s:.5,C:[[-250,900],[160,800],[470,640],[420,360],[230,160],[100,50]]}),'MAX  THE BIG BELOW']]
Z.forEach(([a,b,f,n],i)=>{const x=i*480;c.save();c.beginPath();c.rect(x,0,478,680);c.clip();c.fillStyle=vert(0,680,a,b);c.fillRect(x,0,480,680);c.fillStyle='#0006';c.beginPath();c.ellipse(x+240,548,210,18,0,0,TAU);if(i<3)c.fill();f();c.restore();label(n,x+240,632,34,'#ffe3a0',K,8,'center',F1)})
// silhouettes at the size of a thumbnail on a phone
const sil=(f,x,y,s)=>{const v=createCanvas(1920,1080),o=c;c=v.getContext('2d');DIM=1;c.translate(x,y);c.scale(s,s);f();DIM=0;c.globalCompositeOperation='source-in';c.setTransform(1,0,0,1,0,0);c.fillStyle='#0d0f1c';c.fillRect(0,0,1920,1080);c=o;c.drawImage(v,0,0)}
c.fillStyle='#e9e2d0';c.fillRect(0,690,1920,390)
const F=[()=>nightShift(0,0),()=>knocks(0,0),()=>ladyFacets(-60,-190),()=>bigBelow(50,-400,{s:.55,C:[[-250,900],[160,800],[470,640],[420,360],[230,160],[100,50]]})]
F.forEach((f,i)=>{c.save();c.beginPath();c.rect(i*480,690,480,390);c.clip();sil(f,i*480+190,1000,.5);sil(f,i*480+390,1000,.17);c.restore()})
