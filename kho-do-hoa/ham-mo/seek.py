import json
from serve import *
u=server('/home/claude/mine')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--enable-precise-memory-info']);g=b.new_page();g.set_default_timeout(0);g.goto(u+'fl/');g.set_content(f'<base href="{u}">');g.add_script_tag(url=u+'film.js')
    print(g.evaluate("""async()=>{const M=await makeMineFilm({base:''}),v=document.createElement('canvas');v.width=480;v.height=270;const x=v.getContext('2d',{willReadFrequently:true});
    const H=t=>{M.draw(x,t);const d=x.getImageData(0,0,480,270).data;return d.slice()};const T=[];for(let t=.5;t<M.dur;t+=.7)T.push(t);
    for(let t=0;t<M.dur;t+=1/10)M.draw(x,t);const A=T.map(H),B=[...T].reverse().map(H).reverse();let bad=[];A.forEach((a,i)=>{let s=0;for(let k=0;k<a.length;k++)s+=Math.abs(a[k]-B[i][k]);s/=a.length;if(s>.05)bad.push([T[i].toFixed(1),s.toFixed(2)])});
    const m0=performance.memory.usedJSHeapSize/1e6;for(let r=0;r<4;r++)for(let t=0;t<M.dur;t+=.1)M.draw(x,t);const m1=performance.memory.usedJSHeapSize/1e6;
    // nan guard and zombie falls
    return {seek_bad:bad,heapMB:[m0|0,m1|0]}}"""));b.close()
