# the hook after the intro must be the hook of commit 9ac95d2, picture by picture; and so must samples of every level
from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">')
    pg.add_script_tag(url=u+'film_9ac.js');pg.evaluate("()=>{window.old=window.makeNewYearFilm;return 1}");pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async()=>{const A=await old({base:''}),B=await makeNewYearFilm({base:''}),mk=()=>{const v=document.createElement('canvas');v.width=1280;v.height=720;return v.getContext('2d',{alpha:false,willReadFrequently:true})},a=mk(),b=mk(),g=x=>x.getImageData(0,0,1280,720).data,D=B.dur-A.dur,bad=[];let n=0,mx=0;
     const T=[];for(let f=0;f<690;f+=1)T.push(f/60);for(const l of A.levels.slice(1))for(const k of [.07,.31,.52,.77,.97])T.push(l.t+l.dur*k);
     for(const t of T){A.draw(a,t);B.draw(b,(Math.round(t*60)===t*60||t<11.5?(Math.round(t*60)+216)/60:t+D));const p=g(a),q=g(b);let c=0,m=0;for(let i=0;i<p.length;i++){const e=Math.abs(p[i]-q[i]);if(e>m)m=e;if(e>6)c++}n++;mx=Math.max(mx,m);if(c>60)bad.push([t.toFixed(2),c,m])}return {shift:D,tested:n,hookFrames:690,different:bad,levels:B.levels.length}}"""))
    b.close()
