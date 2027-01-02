# the new film beside three older ones: LEVEL 1, the middle, LEVEL MAX. Frames come straight from the films.
import base64,cv2,numpy as np
from serve import *
from PIL import Image,ImageDraw,ImageFont
SETS=[('ZOMBIE TANK (M1)','lola','makeTankFilm',None),('TRAIN','train','makeTrainFilm',None),('WARSHIP','ship','makeShipFilm',None),('DEEP MINE','mine','makeMineFilm',None)]
u=server('/home/claude/wt/tank/src');OUT={};SHIPT=[25,400,725]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for name,d,fn,_ in SETS:
        pg=b.new_page();pg.set_default_timeout(0);pg.on('pageerror',lambda e:print('ERR',d,str(e)[:200]));pg.goto(u+d+'/fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+d+'/film.js')
        L=pg.evaluate("async a=>{window.M=await window[a[1]]({base:a[0]+'/'});window.v=document.createElement('canvas');v.width=1920;v.height=1080;window.x=v.getContext('2d',{alpha:false});return (M.levels||[]).map(l=>[l.num,l.title,l.t,l.dur])}",[d,fn]);print(name,[(q[0],round(q[2],1),round(q[3],1)) for q in L])
        g=lambda n:next(q for q in L if str(q[0])==n)
        T={'lola':[L[0][2]+4.95,L[1][2]+5.0,L[2][2]+1.5] if d=='lola' else 0}.get(d) or {'train':[38,386,657],'ship':None,'mine':None}[d]
        if d=='mine':T=[g('1')[2]+5.4,g('8')[2]+20,g('MAX')[2]+22]
        if d=='ship':T=SHIPT
        OUT[name]=[cv2.imdecode(np.frombuffer(base64.b64decode(pg.evaluate("t=>{if(M.cv){M.draw(t);return M.cv.toDataURL('image/jpeg',.92)}M.draw(x,t);return v.toDataURL('image/jpeg',.92)}",t).split(',')[1]),np.uint8),1) for t in T];pg.close()
    b.close()
W=900;H=506;G=14;HD=64;RW=62;B=Image.new('RGB',(RW+3*(W+G)+G,HD+4*(H+G)+G),'#171c14');D=ImageDraw.Draw(B)
import glob;ft=[f for f in glob.glob('/usr/share/fonts/**/*Bold*.ttf',recursive=True) if 'DejaVuSans-Bold.' in f or 'Liberation' in f][0];F=ImageFont.truetype(ft,34)
for i,t in enumerate(['LEVEL 1','GIỮA TẬP','LEVEL MAX']):D.text((RW+G+i*(W+G)+W/2,HD/2+4),t,font=F,fill='#ffd76a',anchor='mm')
for j,(n,im) in enumerate(OUT.items()):
    for i,m in enumerate(im):B.paste(Image.fromarray(cv2.cvtColor(cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB)),(RW+G+i*(W+G),HD+j*(H+G)))
    t=Image.new('RGB',(H,RW),'#c8442a' if j==0 else '#3e4a30');ImageDraw.Draw(t).text((H/2,RW/2),n,font=F,fill='#fff',anchor='mm');B.paste(t.rotate(90,expand=1),(4,HD+j*(H+G)))
B.save('/home/claude/tank/Tank-so-voi-3-tap-cu.jpg',quality=88);print(B.size)
