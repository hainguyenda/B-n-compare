# probe.py out.jpg w 'js drawing code run inside the film'   free-hand pictures of parts
import sys,subprocess
from serve import *
import cv2,numpy as np
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.on('pageerror',lambda e:print('ERR',str(e)[:700]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    d=pg.evaluate("""async code=>{window.M=await makeMineFilm({base:''});const v=document.createElement('canvas');v.width=1920;v.height=1080;const x=v.getContext('2d',{alpha:false});x.fillStyle='#8a94a8';x.fillRect(0,0,1920,1080);M.test(x,code);return v.toDataURL('image/jpeg',.9)}""",open(sys.argv[3]).read())
    b.close()
im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1);w=int(sys.argv[2]);cv2.imwrite(sys.argv[1],cv2.resize(im,(w,w*9//16),interpolation=cv2.INTER_AREA))
