# mean and worst drawing time against the approved Christmas film, same machine, same method
from serve import *
R={}
for name,root,fn in(('noel','/home/claude/noel','makeNoelFilm'),('tower','/home/claude/submarine','makeSubmarineFilm')):
    u=server(root)
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
        r=pg.evaluate("""async fn=>{window.M=await window[fn]({base:''});const v=document.createElement('canvas');v.width=1920;v.height=1080;const x=v.getContext('2d',{alpha:false});const o=M.levels.map(l=>({n:l.num,a:[]}));for(let pass=0;pass<2;pass++)M.levels.forEach((l,i)=>{for(let k=0;k<14;k++){const t=l.t+3+(l.dur-4)*k/14;const s=performance.now();M.draw(x,t);x.getImageData(0,0,1,1);if(pass)o[i].a.push(performance.now()-s)}});return o.map(q=>[q.n,Math.round(q.a.reduce((a,b)=>a+b)/q.a.length),Math.round(Math.max(...q.a))])}""",fn)
        b.close()
    print(name,'mean',round(sum(q[1] for q in r)/len(r),1),r)
