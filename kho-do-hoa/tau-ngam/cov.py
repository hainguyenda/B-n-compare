import sys;sys.path.insert(0,'.')
from serve import *
import base64,cv2,numpy as np
u=server('.')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    d=pg.evaluate("async()=>{const M=await makeSubmarineFilm({base:''});const v=document.createElement('canvas');v.width=1920;v.height=1080;const x=v.getContext('2d',{alpha:false});M.draw(x,M.levels[10].t+24.6,{clean:true});return v.toDataURL('image/png')}");b.close()
im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1);im=cv2.resize(im,(1280,720),interpolation=cv2.INTER_AREA);cv2.imwrite('cover.webp',im,[cv2.IMWRITE_WEBP_QUALITY,88]);cv2.imwrite('/tmp/cov.jpg',im)
