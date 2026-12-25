# film2mp4.py out.mp4 width fps  L:t0:t1 L:t0:t1 ...    pieces of the film, picture only
import sys,subprocess,base64
from serve import *
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL)
out,w,fps=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);u=server('/home/claude/station')
f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(fps),'-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.on('pageerror',lambda e:print('ERR',str(e)[:400]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async w=>{window.M=await makeStationFilm({base:''});window.v=document.createElement('canvas');v.width=w;v.height=w*9/16;window.x=v.getContext('2d',{alpha:false})}",w)
    for a in sys.argv[4:]:
        L,t0,t1=map(float,a.split(':'));n=round((t1-t0)*fps)
        for i in range(0,n,30):
            for d in pg.evaluate("([L,t,k,fps])=>{const o=[];for(let i=0;i<k;i++){M.draw(x,M.levels[L].t+t+i/fps);o.push(v.toDataURL('image/jpeg',.92).slice(23))}return o}",[int(L),t0+i/fps,min(30,n-i),fps]):f.stdin.write(base64.b64decode(d))
    b.close()
f.stdin.close();f.wait()
