# a few frames of each vertical Short, through the page's own preview
from serve import *
import base64
u=server('/home/claude/kho/src')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1440,'height':1250});pg.goto(u+'survival-volcano.html');pg.wait_for_selector('#play:not([disabled])',timeout=60000)
    r=pg.evaluate("""async()=>{await document.fonts.ready;const F=await makeVolcanoFilm({base:'volcano/'});const L=n=>F.levels.find(l=>l.num===n).t;const out=document.createElement('canvas');out.width=6*360;out.height=2*257;const o=out.getContext('2d');const v=document.createElement('canvas');v.width=1280;v.height=720;const x=v.getContext('2d',{alpha:false});
     [[L('9'),[12.9,15.4,19,25,32,35]],[L('MAX'),[28.6,31.4,40,45,53.8,63.4]]].forEach(([a,T],j)=>T.forEach((t,i)=>{F.draw(x,a+t,{clean:1});o.drawImage(v,136,0,1008,720,i*360,j*257,360,257)}));return out.toDataURL('image/jpeg',.9)}""")
    open('/tmp/sh.jpg','wb').write(base64.b64decode(r.split(',')[1]));b.close()
