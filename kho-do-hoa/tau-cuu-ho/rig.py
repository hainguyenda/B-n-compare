# rig.py [L<i> ...]   watches every limb of every boss, 30 pictures a second, and lists joints that look wrong
#   SNAP   the script moves a hand over 42% of the reach in one picture: give it time, or carry it with swing()
#   HELD    hand more than 12% of the reach away from its target   FOLD  inner elbow angle under 55 degrees
#   STRETCH bones over 1.35x             JUMP  elbow moves far faster than its shoulder and hand
import sys,subprocess,re
from serve import *
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL)
mk=re.search(r'window\.(make\w+Film)',open('film.js').read())[1];u=server();only=[int(a[1:]) for a in sys.argv[1:]]
JS="""([L,a,b])=>{const o=[];for(let f=a;f<b;f++){const t=f/30;M.test(x,'rigLog=[]');M.draw(x,M.levels[L].t+t);o.push([t,JSON.parse(M.test(x,'JSON.stringify(rigLog)'))])}M.test(x,'rigLog=null');return o}"""
from math import hypot,acos,degrees
tot=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    N=pg.evaluate("async mk=>{window.M=await window[mk]({base:''});window.v=document.createElement('canvas');v.width=192;v.height=108;window.x=v.getContext('2d',{alpha:false});return M.levels.map(l=>[l.num,l.dur,l.title])}",mk)
    for L,(num,dur,title) in enumerate(N):
        if L==0 or only and L not in only:continue
        prev=None;bad={};n=0;K=[9,0];A=180
        for a in range(0,int(dur*30),60):
            for t,R in pg.evaluate(JS,[L,a,min(a+60,int(dur*30))]):
                cur={}
                for i,q in enumerate(R):
                    i=q.get('n') or i;cur[i]=q
                    n+=1;s,e,h,l=q['s'],q['e'],q['h'],q['l'];k=q['k'];K=[min(K[0],k),max(K[1],k)]
                    v1=(s[0]-e[0],s[1]-e[1]);v2=(h[0]-e[0],h[1]-e[1]);d=hypot(*v1)*hypot(*v2) or 1;g=degrees(acos(max(-1,min(1,(v1[0]*v2[0]+v1[1]*v2[1])/d))));A=min(A,g)
                    def hit(w,x):bad.setdefault((w,i),[]).append((round(t,2),round(x,2)))
                    if g<55:hit('FOLD',g)
                    if k>1.35:hit('STRETCH',k)
                    o=hypot(h[0]-q['g'][0],h[1]-q['g'][1])/l
                    if o>.12:hit('HELD',o)
                    if prev and i in prev and (isinstance(i,str) or len(prev)==len(cur)):
                        z=prev[i];sn=max(hypot(q['g'][0]-z['g'][0],q['g'][1]-z['g'][1])-hypot(q['s'][0]-z['s'][0],q['s'][1]-z['s'][1]),0)/l
                        if sn>.42:hit('SNAP',sn)
                        mv=lambda c:hypot(q[c][0]-z[c][0],q[c][1]-z[c][1]);m=max(mv('e'),mv('h'))/l;o=(mv('s')+mv('g'))/l
                        if m>.1 and m>2.2*o+.05:hit('JUMP',m)
                prev=cur
        if n:
            print(f'L{L} [{num}] {title}: {n} limbs, bones {K[0]:.2f}-{K[1]:.2f}, tightest elbow {A:.0f}',flush=True)
            for (w,i),v in bad.items():tot+=1;print(f'   {w} {i}: {len(v)}x, first {v[0]}, last {v[-1]}, worst {(min if w=="FOLD" else max)(v,key=lambda z:z[1])}')
    b.close()
print('PROBLEMS',tot)
