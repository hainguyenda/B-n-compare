# Ghép các file vẽ ở đây thành src/tank/film.js (makeTankFilm). Sửa ở đây, đừng sửa thẳng film.js.
import re,os
D=os.path.dirname(os.path.abspath(__file__))
M=open(os.path.join(D,'../tram-vu-tru/moonref.js')).read()
def fn(n):
    m=re.search(r'^function '+n+r'\(',M,re.M);assert m,n
    i=m.start();e=M.index('\n',i);l=M[i:e]
    if l.count('{')==l.count('}'):return l+'\n'
    j=M.index('\n}',i)+2;return M[i:j]+'\n'
def cs(p):
    i=M.index('\n'+p)+1;return M[i:M.index('\n',i)]+'\n'
take='init push pop alpha paint box dot poly pathL line wire grad clip label stops tex soft adding glow lite burst shock ring'.split()
i=M.index('const CLOUD=');cloud=M[i:M.index('\nfunction puff',i)]+'\n'
H="const createCanvas=O.createCanvas||((w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;return el});\n"
H+=''.join(cs(p) for p in ('const {cos,sin','const rand=','const sat=','const vert='))
H+="const K='#1c1115',gold='#ffbd27',white='#ffffff',teal='#6ff0ff',hot='#ff4038',I={},flags={};let c=null,T=0,F=0;const clamp=(a,l,h)=>min(h,max(l,a));\nconst SOFT={};const hex=col=>col.slice(0,7);\n"
H+=''.join(fn(n) for n in take)+cs('const halo=')+cloud
H=H.replace("font='Heavy'","font='Lilita'")
parts=('assets.js','cel.js','cast.js','world.js','zed.js','tank.js','boss.js','story.js','play.js')
s="window.makeTankFilm=async(O={})=>{\nconst BASE=O.base??'tank/';\n"+H+''.join(open(os.path.join(D,f)).read()+'\n' for f in parts)+"\n}\n"
out=os.path.join(D,'../../src/tank/film.js');open(out,'w').write(s);print(out,len(s))
