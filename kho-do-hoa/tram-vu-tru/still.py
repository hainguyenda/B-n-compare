# still.py out.jpg cols width L:t L:t ...   pictures of moments
import sys,subprocess,base64,cv2,numpy as np
from serve import *
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL)
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);T=[a for a in sys.argv[4:]];u=server('/home/claude/station')
q=[]
for a in T:
    p=a.split(':')
    if len(p)==4:q+=[(int(p[0]),float(p[1])+i*float(p[2])) for i in range(int(p[3]))]
    else:q.append((int(p[0]),float(p[1])))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("async()=>{window.M=await makeStationFilm({base:''});window.v=document.createElement('canvas');v.width=1920;v.height=1080;window.x=v.getContext('2d',{alpha:false});return [M.dur,M.levels.length]}"))
    R=[];ms=[]
    for L,t in q:
        d=pg.evaluate("""([L,t])=>{const a=performance.now();M.draw(x,M.levels[L].t+t);x.getImageData(0,0,1,1);return [v.toDataURL('image/jpeg',.9),performance.now()-a]}""",[L,t]);ms.append(round(d[1]))
        im=cv2.imdecode(np.frombuffer(base64.b64decode(d[0].split(',')[1]),np.uint8),1);im=cv2.resize(im,(w,w*9//16),interpolation=cv2.INTER_AREA)
        if cols>1 or w<1600:cv2.putText(im,f'{L}:{t:.1f}',(6,w*9//16-8),0,.5,(0,255,255),1)
        R.append(im)
    b.close()
print('ms',ms)
while len(R)%cols:R.append(np.zeros_like(R[0]))
cv2.imwrite(out,np.vstack([np.hstack(R[i:i+cols]) for i in range(0,len(R),cols)]),[1,90])
