import sys,base64
from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async()=>{window.M=await makeSubmarineFilm({base:''});window.v=document.createElement('canvas');v.width=1920;v.height=1080;window.x=v.getContext('2d',{alpha:false})}")
    for a in sys.argv[1:]:
        f,l,t=a.split(':');d=pg.evaluate("([l,t])=>{const q=l<0?t:M.levels[l].t+t;M.draw(x,q-1/60);M.draw(x,q);return v.toDataURL('image/jpeg',.93)}",[int(l),float(t)]);open(f,'wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
