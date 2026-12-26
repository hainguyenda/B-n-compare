import sys,base64
from serve import *
u=server('/home/claude/train')
JS=r"""async(o)=>{const M=await makeTrainFilm({base:''});const v=document.createElement('canvas');v.width=2200;v.height=1500;const x=v.getContext('2d',{alpha:false});M.draw(document.createElement('canvas').getContext('2d'),M.levels[2].t+3);M.setT(3.3);
return M.test(x,`(()=>{T=3.35;pal='dusk';HILLK=0;box(0,0,2200,1500,vert(0,1500,'#c88a9a','#ffd8a0'));stumpkin(330,640,{jaw:.7});burrow(900,640,{jaw:.6});dustwing(1650,360,{f:.2});midnight(1750,1400,{jaw:.6,n:3});return 1})()`),v.toDataURL('image/jpeg',.93)}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js');d=pg.evaluate(JS);open(sys.argv[1],'wb').write(base64.b64decode(d.split(',')[1]));b.close()
