# which countries are really drawn in every level, and does anybody stand on thin air
from serve import *
import json
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    r=pg.evaluate("""async()=>{const M=await makeSubmarineFilm({base:''});const v=document.createElement('canvas');v.width=480;v.height=270;const x=v.getContext('2d');
     M.draw(x,20);window.SEEN={};M.test(x,"{const o=ball;ball=function(n,...a){(window.SEEN[n]??=0);window.SEEN[n]++;return o(n,...a)}}");
     const out=[],air={};for(const [i,L] of M.levels.entries()){window.SEEN={};for(let t=.3;t<L.dur;t+=.6){M.draw(x,L.t+t);if(i&&i<16)for(const q of M.test(x,`(()=>{const lv=S.lv,o=[];for(const n of S.crew){if(lv.hide?.(n,T))continue;const p=where(n);if(!p||p.k==='run'||p.k==='climb'||p.k==='hop')continue;const X=p.x,Y=p.y;const r=PL.find(r=>X>=r[1]-6&&X<=r[2]+6&&Math.abs(r[3]-7-Y)<9&&L>=r[4]&&L<=r[5]&&!(lost[r[0]]>=1)),ok=r?1:0;if(!ok)o.push(n+' '+Math.round(X)+','+Math.round(Y)+' '+(p.k||''))}return o})()`)){const k=L.num+' '+q.split(' ')[0];(air[k]??=[t.toFixed(1),q])}}out.push([L.num,Object.keys(window.SEEN).length])}return [out,air]}""")
    print(r[0]);print(json.dumps(r[1])[:3000]);b.close()
