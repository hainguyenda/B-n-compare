import subprocess
from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page()
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async()=>{window.M=await makeStationFilm({base:''});window.v=document.createElement('canvas');v.width=320;v.height=180;window.x=v.getContext('2d',{alpha:false,willReadFrequently:true});window.P=null}")
    D=pg.evaluate("M.dur");R=[];t=0
    while t<D:
        R+=pg.evaluate("""t0=>{const o=[];for(let i=0;i<60;i++){const t=t0+i/15;if(t>=M.dur)break;M.draw(x,t);const d=x.getImageData(0,0,320,180).data;let s=0;if(P)for(let k=0;k<d.length;k+=16)s+=Math.abs(d[k]-P[k]);window.P=d;o.push([t,s/14400])}return o}""",t);t+=4
    b.close()
import numpy as np
a=np.array(R);m=np.array([np.median(a[max(0,i-8):i+9,1]) for i in range(len(a))]);r=a[:,1]-m
i=np.argsort(-r)[:60];print(sorted((round(float(a[k,0]),2),round(float(a[k,1]),1)) for k in i))
q=[float(a[k,0]) for k in range(len(a)-15) if a[k:k+15,1].max()<.35];print('still stretches',q[:20],len(q))
