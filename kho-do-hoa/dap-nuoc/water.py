import sys;sys.path.insert(0,'/home/claude/dam')
from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    for r in pg.evaluate("""async()=>{const M=await makeDamFilm({base:''});const x=document.createElement('canvas').getContext('2d');const o=[];for(let L=1;L<=16;L++){const l=M.levels[L];const q=t=>{M.draw(x,l.t+t);return M.test(x,'[WL,WR,INW].map(v=>Math.round(v)).concat([S.count(),ROAD.toFixed(2),LAMPS.join("")])')};let mx=0,p=null;for(let t=0;t<l.dur;t+=.1){M.test(x,'0');const w=M.test(x,`(()=>{L=${L==16?15:'LV['+L+'].L'};return [WLat(LV[${L}],${t}),WRat(LV[${L}],${t})]})()`);if(p)mx=Math.max(mx,Math.abs(w[0]-p[0]),Math.abs(w[1]-p[1]));p=w}o.push([l.num,'start',q(.05).join(' '),'end',q(l.dur-.05).join(' '),'fastest px/0.1s',mx.toFixed(1)].join(' | '))}return o}"""):print(r)
    b.close()
