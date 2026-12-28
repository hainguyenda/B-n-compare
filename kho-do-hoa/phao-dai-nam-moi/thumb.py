# thumb.py out.jpg text1 text2 : thumbnail drawn from the film's own pieces (no HUD, the last boss stays a shadow)
import subprocess,base64,cv2,numpy as np,sys
from serve import *
u=server()
JS=r"""async([a,b2])=>{const M=await makeNewYearFilm({base:''});const v=document.createElement('canvas');v.width=1920;v.height=1080;const x=v.getContext('2d',{alpha:false});
 M.draw(x,1,{clean:1});
 M.test(x,`{const lv=LV[15],bh=lv.behind,ft=lv.fit;lv.boss=null;lv.cam=[[0,-60,-900,1.2],[97,-60,-900,1.2]];lv.clkon=()=>1;lv.shake=[];lv.glow=()=>1;lv.stuck=()=>0;lv.spots={};
  lv.behind=t=>{const o=oldAt(t);lite(o.x+40,o.y+120,900,'#ff5a9a',.5);const k=c;k.filter='brightness(.2) saturate(1.5)';bh(t);k.filter='none';for(const d of[-1,1])hookEye(o.x+4+d*74,o.y-72,62,1,['#ffffff','#ffd24a','#ff7a1a'],.24*-d,[.3,.2])};
  lv.fit=t=>{ft(t)}}`);
 M.draw(x,M.levels[15].t+12.2,{clean:1});
 M.test(x,`{c.setTransform(1,0,0,1,0,0);T=12.2;L=15;
  const g=c.createLinearGradient(0,700,0,1080);g.addColorStop(0,'rgba(8,4,30,0)');g.addColorStop(1,'rgba(8,4,30,.85)');c.fillStyle=g;c.fillRect(0,600,1920,480);
  for(const [X,Y,s,d,k,i] of[[560,1230,3.6,1,1,0],[800,1260,3.7,1,2,1],[1270,1250,3.6,-1,5,2]]){push(X,Y);zom(k,i,.3+i*.2,'grab',{d,s});pop()}
  crewBall('us',{x:235,y:1085,d:1,k:'act',act:0,mood:1,t0:-9},{r:185,d:1});crewBall('gb',{x:1650,y:1085,d:-1,k:'act',act:0,mood:1,t0:-9},{r:200,d:-1});
  push(1490,170,-.05);label('"""+"'+a+'"+r"""',0,0,250,'#fff',K,46,'center',F1);label('"""+"'+b2+'"+r"""',0,200,170,'#ffd24a',K,40,'center',F1);pop()}`);
 return v.toDataURL('image/png')}"""
JS=JS.replace("'+a+'",sys.argv[2]).replace("'+b2+'",sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.on('pageerror',lambda e:print(e));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    d=pg.evaluate(JS,[0,0]);b.close()
im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1);cv2.imwrite(sys.argv[1],cv2.resize(im,(1280,720),interpolation=cv2.INTER_AREA),[1,93])
