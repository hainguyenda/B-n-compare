# plan.py: every fight of the film, level by level, plus how the zombies leave
import sys;from serve import *
u=server('/home/claude/train');only=sys.argv[1:]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:900]));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    try:print(pg.evaluate("async()=>{const a=performance.now();window.M=await makeTrainFilm({base:''});window.v=document.createElement('canvas');v.width=192;v.height=108;window.x=v.getContext('2d');return Math.round(performance.now()-a)+' ms load'}"))
    except Exception as e:print(str(e)[:1500]);sys.exit()
    tot={}
    for i in range(1,17):
        if only and str(i) not in only:continue
        r=pg.evaluate("""i=>{M.draw(x,M.levels[i].t+1);return JSON.parse(M.test(x,`JSON.stringify({d:S.duels.map(d=>[d.t,d.mv,d.car,d.zx,d.d,d.n,d.w,d.k,d.go,d.hero||0]).sort((a,b)=>a[0]-b[0]),h:S.Z.reduce((a,z)=>(a[z.how]=(a[z.how]||0)+1,a),{}),miss:S.lv.miss||[],n:S.kills.length})`))}""",i)
        print(f"L{i} n={r['n']} {r['h']} miss {r['miss']}")
        for d in r['d']:tot[d[5]]=tot.get(d[5],0)+1;print('   ',f"{d[0]:.2f} {d[1]} {d[2]} zx{d[3]} d{d[4]} {d[5]} {d[6]} k{d[7]} go {d[8]:.2f}",'HERO' if d[9] else '')
    print(sorted(tot.items(),key=lambda q:-q[1]),len(tot))
