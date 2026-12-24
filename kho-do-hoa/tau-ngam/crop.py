# crop.py out.jpg cols width L<i>:<t>:<x>:<y>:<w> ...   close-ups (w wide, 9:10 tall) at double resolution
import sys,subprocess,base64,cv2,numpy as np
from serve import *
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL)
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);u=server();R=[];F=open('film.js').read();import re
mk=re.search(r'window\.(make\w+Film)',F)[1]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async mk=>{window.M=await window[mk]({base:''});window.v=document.createElement('canvas');v.width=3840;v.height=2160;window.x=v.getContext('2d',{alpha:false})}",mk)
    for a in sys.argv[4:]:
        L,t,X,Y,W=a[1:].split(':');X,Y,W=float(X),float(Y),float(W);H=W*1.05
        d=pg.evaluate("""([L,t,X,Y,W,H])=>{M.draw(x,M.levels[L].t+t);const z=document.createElement('canvas');z.width=W*2;z.height=H*2;z.getContext('2d').drawImage(v,X*2,Y*2,W*2,H*2,0,0,W*2,H*2);return z.toDataURL('image/jpeg',.92)}""",[int(L),float(t),X,Y,W,H])
        im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1);im=cv2.resize(im,(w,int(w*1.05)),interpolation=cv2.INTER_AREA);cv2.putText(im,a,(6,16),0,.5,(0,255,255),1);R.append(im)
    b.close()
while len(R)%cols:R.append(np.zeros_like(R[0]))
cv2.imwrite(out,np.vstack([np.hstack(R[i:i+cols]) for i in range(0,len(R),cols)]),[1,90])
