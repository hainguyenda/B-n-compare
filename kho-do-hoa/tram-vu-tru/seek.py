import sys;sys.path.insert(0,'/home/claude/station')
from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async()=>{const M=await makeStationFilm({base:''});const v=document.createElement('canvas');v.width=640;v.height=360;const x=v.getContext('2d',{alpha:false,willReadFrequently:true});const T=[];for(let i=0;i<60;i++)T.push((i*137.31+3.7)%M.dur);const g=()=>x.getImageData(0,0,640,360).data;
     const A={};for(const t of [...T].sort((a,b)=>a-b)){M.draw(x,Math.max(0,t-1/60));M.draw(x,t);A[t]=g()}let bad=[];for(const t of T){M.draw(x,t);const d=g(),a=A[t];let m=0;for(let i=0;i<d.length;i++)m=Math.max(m,Math.abs(d[i]-a[i]));if(m>2)bad.push([t.toFixed(2),m])}return {tested:T.length,different:bad}}"""));b.close()
