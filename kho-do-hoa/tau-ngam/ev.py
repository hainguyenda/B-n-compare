import sys,subprocess,json
from serve import *
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:600]));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(json.dumps(pg.evaluate("async([L,t,q])=>{window.M=await makeSubmarineFilm({base:''});const v=document.createElement('canvas');v.width=1920;v.height=1080;const x=v.getContext('2d');M.draw(x,M.levels[L].t+t);return M.test(x,q)}",[int(sys.argv[1]),float(sys.argv[2]),sys.argv[3]]))[:4000]);b.close()
