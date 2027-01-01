import subprocess,json
from serve import *
subprocess.run(['python3','build.py'],check=True)
u=server('/home/claude/mine')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)[:300]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async()=>{const a=performance.now();window.M=await makeMineFilm({base:''});window.init=performance.now()-a;window.v=document.createElement('canvas');v.width=1920;v.height=1080;window.x=v.getContext('2d',{alpha:false})}")
    print('dur',pg.evaluate("M.dur"),'init ms',pg.evaluate("window.init"))
    D=pg.evaluate("M.dur");t=0;bad=[];T=[]
    while t<D:
        r=pg.evaluate("""t0=>{const o=[];for(let i=0;i<12;i++){const t=t0+i*.41;if(t>=M.dur)break;const a=performance.now();let e='';try{M.draw(x,t)}catch(q){e=String(q)+(q.stack||'').split('\\n')[1]}x.getImageData(0,0,1,1);const m=x.getTransform();o.push([t,performance.now()-a,e||(m.a!==1||x.globalAlpha!==1||x.globalCompositeOperation!=='source-over'?'state':'')])}return o}""",t)
        for q in r:
            T.append((q[1],q[0]))
            if q[2]:bad.append((round(q[0],2),q[2][:200]))
        t+=12*.41
    T.sort(reverse=True);print('frames',len(T),'bad',bad[:8],len(bad),'mean ms',sum(q[0] for q in T)/len(T),'worst',[(round(a),round(b,1)) for a,b in T[:12]],E[:3]);b.close()
