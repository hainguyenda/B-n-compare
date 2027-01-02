# still.py out.jpg cols width L:t ...   (L = 0,1,2; or "all:a:b:step" in film seconds; c: in front = clean)
import sys,subprocess,base64,cv2,numpy as np
from serve import *
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server('/home/claude/tank')
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.on('pageerror',lambda e:print('ERR',str(e)[:900]));pg.on('console',lambda m:print('LOG',m.text[:400]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("async()=>{window.M=await makeTankFilm({base:''});window.v=document.createElement('canvas');v.width=1920;v.height=1080;window.x=v.getContext('2d',{alpha:false});return [M.dur,M.levels.map(l=>l.t)]}"))
    R=[];ms=[]
    for a in sys.argv[4:]:
        cl=a.startswith('c');q=a.lstrip('c').split(':')
        d=pg.evaluate("""([L,t,cl])=>{const a=performance.now();M.draw(x,M.levels[L].t+t,{clean:cl});x.getImageData(0,0,1,1);return [v.toDataURL('image/jpeg',.93),performance.now()-a]}""",[int(q[0]),float(q[1]),cl]);ms.append(round(d[1]))
        im=cv2.imdecode(np.frombuffer(base64.b64decode(d[0].split(',')[1]),np.uint8),1);im=cv2.resize(im,(w,w*9//16),interpolation=cv2.INTER_AREA)
        if cols>1:cv2.putText(im,a,(6,w*9//16-8),0,.6,(0,255,255),2)
        R.append(im)
    b.close()
print('ms',ms)
while len(R)%cols:R.append(np.zeros_like(R[0]))
cv2.imwrite(out,np.vstack([np.hstack(R[i:i+cols]) for i in range(0,len(R),cols)]),[1,90])
