import sys,random;sys.path.insert(0,'/home/claude/mine')
from serve import *
u=server('/home/claude/mine')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async TT=>{const M=await makeMineFilm({base:''});const v=document.createElement('canvas');v.width=640;v.height=360;const x=v.getContext('2d',{alpha:false,willReadFrequently:true});const T=[];for(const t of TT)T.push(t*M.dur);const g=()=>x.getImageData(0,0,640,360).data;
     const A={};for(const t of [...T].sort((a,b)=>a-b)){M.draw(x,Math.max(0,t-1/60));M.draw(x,t);A[t]=g()}let bad=[];for(const t of T){M.draw(x,t);const d=g(),a=A[t];let m=0,n=0;for(let i=0;i<d.length;i++){const e=Math.abs(d[i]-a[i]);m=Math.max(m,e);if(e>2)n++}if(m>2)bad.push([t.toFixed(2),'max '+m,'values '+n+' of '+d.length])}return {tested:T.length,different:bad}}""",[random.random() for _ in range(60)]));b.close()
