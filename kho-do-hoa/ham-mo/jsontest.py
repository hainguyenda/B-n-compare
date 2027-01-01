# loading the film's own JSON back must not change one picture
import sys
from serve import *
root,mk,base=sys.argv[1:4];u=server(root)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.set_default_timeout(0);g.goto(u);g.set_content(f'<base href="{u}">');g.add_script_tag(url=u+base+'film.js')
    print(mk,g.evaluate("""async([mk,base])=>{const M=await window[mk]({base}),v=document.createElement('canvas');v.width=480;v.height=270;const x=v.getContext('2d',{willReadFrequently:true}),D=M.dur,st=D>60?4.1:.37,H=t=>{M.draw(x,t);return x.getImageData(0,0,480,270).data.slice()};
    const T=[];for(let t=.3;t<D;t+=st)T.push(t);const A=T.map(H);M.setScript(JSON.parse(JSON.stringify(M.getScript())));const B=T.map(H);const bad=[];A.forEach((a,i)=>{let s=0;for(let k=0;k<a.length;k++)s+=Math.abs(a[k]-B[i][k]);s/=a.length;if(s>.05)bad.push(+T[i].toFixed(1))});return {checked:T.length,changed:bad.length,at:bad.slice(0,12)}}""",[mk,base]));b.close()
