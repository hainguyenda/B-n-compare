# art.py out.png w h 'js' [t] : draw something from the film's own code
import sys,subprocess
from serve import *
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL)
out,w,h,js=sys.argv[1:5];js=open(js).read() if js.endswith(".js") else js;t=float(sys.argv[5]) if len(sys.argv)>5 else 1.3
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:600]));pg.on('console',lambda m:print('LOG',m.text[:400]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    d=pg.evaluate("""async([w,h,js,t])=>{const M=await makeNoelFilm({base:''});const v=document.createElement('canvas');v.width=w;v.height=h;M.setT(t);const x=v.getContext('2d');x.fillStyle='#4a6fae';x.fillRect(0,0,w,h);M.test(x,js);return v.toDataURL('image/png')}""",[int(w),int(h),js,t])
    open(out,'wb').write(base64.b64decode(d.split(',')[1]));b.close()
