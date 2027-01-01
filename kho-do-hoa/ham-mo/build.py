import re,os
M=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'moonref.js') if os.path.exists('moonref.js') else os.path.join(os.path.dirname(os.path.abspath(__file__)),'../tram-vu-tru/moonref.js')).read()
def fn(n):
    m=re.search(r'^function '+n+r'\(',M,re.M);assert m,n
    i=m.start();e=M.index('\n',i);l=M[i:e]
    if l.count('{')==l.count('}'):return l+'\n'
    j=M.index('\n}',i)+2;return M[i:j]+'\n'
def cs(p):
    i=M.index('\n'+p)+1;return M[i:M.index('\n',i)]+'\n'
take='init push pop alpha paint box dot poly pathL line wire grad clip label stops tex soft streakTex flameTex adding glow lite lightning flash burst shock bend ring'.split()
take=[n for n in take if re.search(r'^function '+n+r'\(',M,re.M)]
i=M.index('const CLOUD=');cloud=M[i:M.index('\nfunction puff',i)]+'\n'
H=''.join(cs(p) for p in ('const createCanvas=','const {cos,sin','const rand=','const sat=','const vert='))
H+="const K='#1c1115',gold='#ffbd27',white='#ffffff',teal='#6ff0ff',hot='#ff4038',ice='#d7eeff',I={},flags={};let c=null,T=0,F=0,SILO=null,SILOZ=0,DIM=0;const clamp=(a,l,h)=>min(h,max(l,a)),move=(a,b)=>E(a,b,T),pulse=(a,b,x,d)=>move(a,b)-move(x,d);\nconst SOFT={},STREAK={},BEAM={},FLAME={};const hex=col=>col.slice(0,7);\n"
H+=''.join(fn(n) for n in take)+cs('const halo=')+cloud
H=H.replace("font='Heavy'","font='Lilita'")
parts=('assets.js','cast.js','rig.js','world.js','hands.js','gate.js','zed.js','raid.js','crew.js','fight.js','horde.js','cel.js','boss.js','story.js','kit.js','story2.js','story3.js','story4.js','story5.js','story6.js','ending.js','hook.js','play.js')
s="window.makeMineFilm=async(O={})=>{\nconst BASE=O.base??'mine/',KS=O.scale??1;\n"+H+''.join(open(f).read() for f in parts if os.path.exists(f))+"\n}\n"
s=s.replace('function adding(fn){','function adding(fn){if(DIM)return;').replace("a=1,h=r){if(a<=.004","a=1,h=r){if(DIM||a<=.004").replace('dark=0){if(a<=.01','dark=0){if(DIM||a<=.01')
s=s.replace("el.width=w;el.height=h;return el}","el.width=w;el.height=h;if(O.cpu){const g=el.getContext.bind(el);el.getContext=(k,o)=>g(k,{...o,willReadFrequently:true})}return el}",1)
open('film.js','w').write(s);print(len(s))
