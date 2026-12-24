import sys;sys.path.insert(0,'/home/claude/dam')
from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    R=pg.evaluate("""async()=>{const M=await makeDamFilm({base:''});const x=document.createElement('canvas').getContext('2d');const o=[];for(let L=1;L<16;L++){M.draw(x,M.levels[L].t+1);o.push(...M.test(x,`(()=>{const lv=S.lv,o=[];for(const n in lv.crew){const q=lv.crew[n],tr=S.tracks[n];if(!tr)continue;for(let i=1;i<q.length;i++){if(q[i][6])continue;const P=spotOf(q[i]);const a=tr.find(s=>s[4]==='act'&&s[0]>=q[i][0]-.01&&Math.hypot(s[2][0]-P[0],s[2][1]-P[1])<2);const arr=a?a[0]:null;const nx=q[i+1]?q[i+1][0]:lv.dur;if(arr===null||arr-q[i][0]>3||arr>nx)o.push([lv.num,n,q[i].slice(0,4).join(' '),arr===null?'never':'+'+(arr-q[i][0]).toFixed(1),'next',nx])}}return o})()`))}return o}""")
    for r in R:print(*r)
    b.close()
