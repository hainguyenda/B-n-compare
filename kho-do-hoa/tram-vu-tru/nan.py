import sys
from serve import *
u=server('/home/claude/station')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async()=>{const M=await makeStationFilm({base:''});const v=document.createElement('canvas');v.width=192;v.height=108;const x=v.getContext('2d');const o={};for(const [i,L] of M.levels.entries())for(let t=0;t<L.dur;t+=.1){M.test(x,'rigLog=[]');M.draw(x,L.t+t);for(const r of M.test(x,'rigLog'))if(![...r.s,...r.h,...r.g].every(Number.isFinite)){const k=i+' '+r.n;(o[k]??=[]).push(+t.toFixed(1))}}return JSON.stringify(Object.entries(o).map(([k,v])=>[k,v[0],v.at(-1)]))}"""));b.close()
