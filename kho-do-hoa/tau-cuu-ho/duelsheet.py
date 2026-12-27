# duelsheet.py out L [L ...]: every fight of these levels, five moments each: coming, winding up, contact, letting go, on the ground
import sys,base64,cv2,numpy as np
from serve import *
u=server('/home/claude/train');W,H=360,300
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async()=>{window.M=await makeTrainFilm({base:''});window.v=document.createElement('canvas');v.width=1920;v.height=1080;window.x=v.getContext('2d',{alpha:false})}")
    R=[]
    for L in map(int,sys.argv[2:]):
        ds=pg.evaluate("i=>{M.draw(x,M.levels[i].t+1);return JSON.parse(M.test(x,`JSON.stringify(S.duels.map(d=>[d.t,d.mv,d.car,d.zx,d.n,d.ey,d.hits[0],d.w]).sort((a,b)=>a[0]-b[0]))`))}",L)
        for t,mv,car,zx,n,ey,h0,w in ds:
            row=[]
            for q in (h0-1.25,h0-.22,t+.02,t+.45,t+.95):
                d=pg.evaluate("""([L,t,car,zx,ey])=>{M.draw(x,M.levels[L].t+t);const s=JSON.parse(M.test(x,`JSON.stringify((()=>{applyState(S.lv,${t});const p=at('${car}',${zx},${ey});return[960+(p[0]-cam.x)*cam.z,540+(p[1]-cam.y)*cam.z,cam.z]})())`));return[v.toDataURL('image/jpeg',.9).slice(23),s]}""",[L,q,car,zx,ey])
                im=cv2.imdecode(np.frombuffer(base64.b64decode(d[0]),np.uint8),1);X,Y,z=d[1];r=230*z;x0,x1,y0,y1=int(X-r),int(X+r),int(Y-r*.62),int(Y+r*1.05);im=cv2.copyMakeBorder(im,1200,1200,1200,1200,cv2.BORDER_CONSTANT);im=im[max(0,y0+1200):y1+1200,max(0,x0+1200):x1+1200];im=cv2.resize(im,(W,H)) if im.size else np.zeros((H,W,3),np.uint8);row.append(im)
            cv2.putText(row[0],f'{L}:{t:.1f} {mv} {n} {w}',(6,18),0,.55,(0,255,255),2);R.append(np.hstack(row))
    b.close()
h=-(-len(R)//2);R+=[np.zeros_like(R[0])]*(2*h-len(R));cv2.imwrite(sys.argv[1],np.vstack([np.hstack([R[i],R[i+h]]) for i in range(h)]),[1,86]);print(len(R))
