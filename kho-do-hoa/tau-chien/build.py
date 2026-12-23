import re
f=open('/home/claude/film/film.js').read().split('\n')
def L(p):
    r=[x for x in f if x.startswith(p)];assert r,p;return r[0]
helpers=[L('const NAME'),L('const HI'),"const cv=document.createElement('canvas');cv.width=round(1920*KS);cv.height=round(1080*KS);const c=cv.getContext('2d',{alpha:false});c.imageSmoothingQuality='high';const ST=(a,b,d,e,f,g)=>c.setTransform(a*KS,b*KS,d*KS,e*KS,f*KS,g*KS);"]
i=next(k for k,x in enumerate(f) if x.startswith('const glow='));j=next(k for k,x in enumerate(f) if x.startswith('// ---------- The base grows'));helpers+=f[i:j]
helpers+=[L('const explode='),L('const bolt=')]
i=next(k for k,x in enumerate(f) if x.startswith('const prop='));j=next(k for k,x in enumerate(f) if x.startswith('const evOf='));helpers+=f[i:j]
i=next(k for k,x in enumerate(f) if x.startswith('const extinguisher='));j=next(k for k,x in enumerate(f) if x.startswith('const crew='));helpers+=f[i:j]
H='\n'.join(helpers);assert H.count('const ball=')==1;H=H.replace('const ball=','const ballPlain=');s=open('head.js').read()+H+'\n'+''.join(open(n).read() for n in('story.js','life.js','draw.js','boss.js','frame.js'))
open('film.js','w').write(s);print(len(s))
