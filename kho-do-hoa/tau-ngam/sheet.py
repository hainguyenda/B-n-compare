# sheet.py out.jpg cols width t1 t2 ... | t0:step:n
import sys,subprocess,base64,cv2,numpy as np
from serve import *
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL)
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);T=[]
rel=lambda s:s
for a in sys.argv[4:]:
    if ':' in a and a[0]!='L':a0,s,n=a.split(':');T+=[float(a0)+float(s)*i for i in range(int(n))]
    elif a[0]=='L':
        q=a[1:].split(':');T.append(('L',int(q[0]),float(q[1])))
    else:T.append(float(a))
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("async()=>{window.M=await makeSubmarineFilm({base:''});window.v=document.createElement('canvas');v.width=1920;v.height=1080;window.x=v.getContext('2d',{alpha:false});return [M.dur,M.levels.map(l=>l.t)]}"))
    R=[]
    for t in T:
        d=pg.evaluate("""t=>{if(Array.isArray(t))t=M.levels[t[1]].t+t[2];const a=performance.now();M.draw(x,t);x.getImageData(0,0,1,1);return [v.toDataURL('image/jpeg',.9),t,performance.now()-a]}""",list(t) if isinstance(t,tuple) else t)
        im=cv2.imdecode(np.frombuffer(base64.b64decode(d[0].split(',')[1]),np.uint8),1);im=cv2.resize(im,(w,w*9//16),interpolation=cv2.INTER_AREA);cv2.putText(im,f'{t[1]}:{t[2]}' if isinstance(t,tuple) else f'{d[1]:.1f}',(6,w*9//16-8),0,.5,(0,255,255),1);R.append(im)
    b.close()
while len(R)%cols:R.append(np.zeros_like(R[0]))
cv2.imwrite(out,np.vstack([np.hstack(R[i:i+cols]) for i in range(0,len(R),cols)]),[1,90])
