# dem.py film.js : zombies of every level: how many, how many in the picture, and how long they stand and wave at nothing
from serve import *
import sys,json
u=server();f=sys.argv[1] if len(sys.argv)>1 else 'film.js'
JS=r"""(()=>{const lv=S.lv,o={num:lv.num,z:S.Z.length,on:0,max:0,idle:0,n:0,worst:[],duels:S.duels.length,touch:(S.touch||[]).length,rams:S.duels.filter(d=>d.ram).length};const run={};const T0=T;
 for(let t=.6;t<lv.dur-.4;t+=.1){applyState(lv,t);const c=camFor(lv,t);let k=0;for(const z of S.Z){if(t<z.t0||z.t1&&t>z.t1)continue;const p=zst(z,t);if(!p)continue;const X=960+(p.x-c[0])*c[2],Y=540+(p.y-50-c[1])*c[2];const vis=X>0&&X<1920&&Y>0&&Y<1080;if(vis)k++;
   const q=zst(z,Math.max(z.t0,t-.1)),mv=Math.hypot(p.x-q.x,p.y-q.y);const idle=vis&&['stand','bang','dance','wave'].includes(p.pose)&&mv<2.2;if(idle){o.idle+=.1;run[z.id]=(run[z.id]||0)+.1;if(run[z.id]>4&&!o.worst.includes(z.id))o.worst.push(z.id)}else run[z.id]=0}
  o.on+=k;o.n++;o.max=Math.max(o.max,k)}
 T=T0;o.on=+(o.on/o.n).toFixed(1);o.idle=+o.idle.toFixed(0);o.worst=o.worst.length;return JSON.stringify(o)})()"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+f)
    n=pg.evaluate("async()=>{window.M=await makeNewYearFilm({base:''});window.v=document.createElement('canvas');v.width=320;v.height=180;window.x=v.getContext('2d');return M.levels.length}")
    R=[json.loads(pg.evaluate("([i,js])=>{M.draw(x,M.levels[i].t+1);return M.test(x,js)}",[i,JS])) for i in range(1,n)];b.close()
print('level  tong  trungbinh  nhieunhat  giay_dung_quo  dau  ram cham')
for r in R:print(f"{r['num']:>4} {r['z']:>5} {r['on']:>9} {r['max']:>9} {r['idle']:>12} {r['duels']:>6} {r['rams']:>4} {r['touch']}")
print('tong',sum(r['z'] for r in R),'idle',sum(r['idle'] for r in R));json.dump(R,open('dem_'+f.replace('.js','')+'.json','w'))
