# which countries are really drawn in every level, and does anybody stand on thin air
from serve import *
import json
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    r=pg.evaluate("""async()=>{const M=await makeVolcanoFilm({base:''});const v=document.createElement('canvas');v.width=480;v.height=270;const x=v.getContext('2d');
     M.draw(x,20);window.SEEN={};M.test(x,"{const o=ball;ball=function(n,...a){(window.SEEN[n]??=0);window.SEEN[n]++;return o(n,...a)}}");
     const out=[],air={};for(const [i,L] of M.levels.entries()){window.SEEN={};for(let t=.3;t<L.dur;t+=.6){M.draw(x,L.t+t);if(i&&i<16)for(const q of M.test(x,`(()=>{const lv=S.lv,o=[];for(const n of S.crew){if(lv.hide?.(n,T)||(lv.guns||[]).some(g=>g.n===n&&T>=(g.from??-9)&&T<=(g.to??1e9)))continue;const p=where(n);if(!p||p.k==='run'||p.k==='climb'||p.k==='hop')continue;const X=p.x,Y=p.y;let ok=0;if(Y>-14){ok=DECK>.9?(X>-590&&X<668)||(X<-1262&&IY>600):1}else{const f=Math.round((-7-Y)/RH);for(const t of 'ABC'){const w=TW[t].w/2+110;if(Math.abs(X-TW[t].x)<w&&f<=topOf(t))ok=1}if(Math.abs(X)<330&&f===1)ok=1}if(!ok)o.push(n+' '+Math.round(X)+','+Math.round(Y)+' '+(p.k||''))}return o})()`)){const k=L.num+' '+q.split(' ')[0];(air[k]??=[t.toFixed(1),q])}}out.push([L.num,Object.keys(window.SEEN).length])}return [out,air]}""")
    print(r[0]);print(json.dumps(r[1])[:3000]);b.close()
