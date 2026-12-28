# sheet.py out L cols n [t0 t1] : contact sheet of one level, plus misses of the fight plan
import sys,subprocess
from serve import *
out,L,cols,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);t0=float(sys.argv[5]) if len(sys.argv)>5 else 0;t1=float(sys.argv[6]) if len(sys.argv)>6 else None
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server()
import base64,cv2,numpy as np
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:600]));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async()=>{window.M=await makeNewYearFilm({base:''});window.v=document.createElement('canvas');v.width=1920;v.height=1080;window.x=v.getContext('2d',{alpha:false})}")
    D=pg.evaluate("L=>M.levels[L].dur",L);t1=t1 or D-.6
    print('miss',pg.evaluate("L=>{M.draw(x,M.levels[L].t+1);return M.test(x,'JSON.stringify([S.miss,S.duels.map(d=>[d.t,d.mv,d.car,d.s,d.n,+d.go.toFixed(1)])])')}",L))
    R=[];w=1920//cols if cols<4 else 640
    for i in range(n):
        t=t0+(t1-t0)*i/max(1,n-1);d=pg.evaluate("([L,t])=>{try{M.draw(x,M.levels[L].t+t)}catch(e){return 'ERR '+t+' '+e+(e.stack||'').split('\\n')[1]}return v.toDataURL('image/jpeg',.88)}",[L,t])
        if d.startswith('ERR'):print(d);continue
        im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1);im=cv2.resize(im,(w,w*9//16),interpolation=cv2.INTER_AREA);cv2.putText(im,f'{t:.1f}',(6,w*9//16-8),0,.6,(0,255,255),2);R.append(im)
    b.close()
while len(R)%cols:R.append(np.zeros_like(R[0]))
cv2.imwrite(out,np.vstack([np.hstack(R[i:i+cols]) for i in range(0,len(R),cols)]),[1,88])
