import re
f=open('/home/claude/film/film.js').read().split('\n')
def L(p):
    r=[x for x in f if x.startswith(p)];assert r,p;return r[0]
helpers=[L('const NAME'),L('const HI'),"const cv=document.createElement('canvas');cv.width=round(1920*KS);cv.height=round(1080*KS);let c=cv.getContext('2d',{alpha:false});c.imageSmoothingQuality='high';const ST=(a,b,d,e,f,g)=>c.setTransform(a*KS,b*KS,d*KS,e*KS,f*KS,g*KS);"]
i=next(k for k,x in enumerate(f) if x.startswith('const glow='));j=next(k for k,x in enumerate(f) if x.startswith('// ---------- The base grows'));helpers+=f[i:j]
helpers+=[L('const explode='),L('const bolt=')]
i=next(k for k,x in enumerate(f) if x.startswith('const prop='));j=next(k for k,x in enumerate(f) if x.startswith('const evOf='));helpers+=f[i:j]
i=next(k for k,x in enumerate(f) if x.startswith('const extinguisher='));j=next(k for k,x in enumerate(f) if x.startswith('const crew='));helpers+=f[i:j]
H='\n'.join(helpers);assert H.count('const ball=')==1;H=H.replace('const ball=','const ballPlain=');
g=L('const glow=');assert H.count(g)==1
# A glow is one soft picture per colour, not a new gradient every time
H=H.replace(g,"const GLOW=new Map(),glow=(x,y,r,col,a=1)=>{if(a<=.01||r<=0)return;let o=GLOW.get(col);if(!o){o=new OffscreenCanvas(128,128);const q=o.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');q.fillStyle=g;q.fillRect(0,0,128,128);GLOW.set(col,o)}const m=c.globalAlpha,k=c.globalCompositeOperation;c.globalAlpha=m*min(1,a);c.globalCompositeOperation='lighter';c.drawImage(o,x-r,y-r,2*r,2*r);c.globalAlpha=m;c.globalCompositeOperation=k};")
s=open('head.js').read()+H+'\n'+''.join(open(n).read() for n in('story.js','life.js','draw.js','boss.js','frame.js'))
open('film.js','w').write(s);print(len(s))
