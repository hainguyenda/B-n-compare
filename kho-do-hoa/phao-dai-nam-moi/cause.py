# nothing falls without a reason: every touch is real, nobody jumps, appears or vanishes in the picture
from serve import *
import sys,subprocess,json
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server()
JS=r"""
(()=>{const lv=S.lv,o={num:lv.num,z:S.Z.length,how:{},hit:[],jump:[],pop:[],miss:S.miss,late:[]};
for(const z of S.Z)if(z.tk<lv.dur)o.how[z.how]=(o.how[z.how]||0)+1;
for(const d of S.duels){applyState(lv,d.t);const w=where(d.n,d.t);if(!w||w.fight!==d||w.k!=='act'||w.t0>d.t-.35){o.late.push([d.t,d.n,w&&w.k]);continue}
 const cx=w.x,cy=w.y-27,p=zpos0(d.z,d.t-1e-4);let tip=null;if(d.mv==='toss')continue;
 if(d.mv==='horn'){const y=at(d.car,0,HOLEY)[1],x=d.s*(FW[d.car]-10+172);tip=[Math.min(Math.abs(x),Math.abs(p.x))*d.s,y]}
 else if(d.mv==='shove')tip=[cx+d.d*62,cy-10];
 else{const H=fhands(d,cx,cy).map(([u,v])=>{const l=Math.hypot(u,v)||1,m=39.5*27/19,n=21.5*27/19;return l>m?[u*m/l,v*m/l]:l<n?[u*n/l,v*n/l]:[u,v]})[0],f=fpose(d,d.t,cx,cy),L=WPN[d.w].L-15;tip=[cx+H[0]+d.d*L*Math.cos(f[2]),cy+H[1]+L*Math.sin(f[2])]}
 const h=[p.x,p.y-(d.mv==='shove'?40:d.mv==='horn'?62:74)],q=Math.hypot(tip[0]-h[0],tip[1]-h[1]);if(q>58)o.hit.push([d.t,d.mv,d.n,d.w,Math.round(q)])}
o.kn=(S.knocks||[]).length;o.gap=[];for(const k of S.knocks||[]){applyState(lv,k.t);let b=1e9;for(const z of S.Z){if(k.t<z.t0||k.t>z.tk)continue;const p=zst(z,k.t);if(p&&p.pose==='swing')b=Math.min(b,Math.abs(Math.abs(p.x-k.at[0])-62)+Math.abs(p.y-k.at[1])*.5)}if(b>24)o.gap.push([+k.t.toFixed(2),k.n,Math.round(b)]);if(k.help&&k.nohelp)o.gap.push([k.n,'no help'])}
for(const n of S.crew){let l=null;for(let t=.05;t<lv.dur;t+=1/60){applyState(lv,t);const w=where(n);if(l&&Math.hypot(w.x-l[0],w.y-l[1])>60&&!lv.hide?.(n,t)&&t<lv.dur)o.gap.push(['crewjump',n,+t.toFixed(2),Math.round(Math.hypot(w.x-l[0],w.y-l[1]))]);l=[w.x,w.y]}}
o.gap=o.gap.slice(0,12);const T0=T;for(const z of S.Z){let last=null;for(let t=Math.max(0,z.t0);t<Math.min(lv.dur,z.t1||1e9);t+=1/60){applyState(lv,t);const c=camFor(lv,t),p=zst(z,t);if(!p){last=null;continue}const X=960+(p.x-c[0])*c[2],Y=540+(p.y-60-c[1])*c[2],on=X>-60&&X<1980&&Y>-60&&Y<1140&&!(lv.hideZ&&lv.hideZ(z,t));if(last){const j=Math.hypot(p.x-last[0],p.y-last[1]);if(j>(z.how==='slide'?60:34)&&on&&last[2])o.jump.push([z.id,z.how,z.way,+t.toFixed(2),Math.round(j)])}else if(on&&t>z.t0-1e-6&&t>.4&&!(p.al<1))o.pop.push([z.id,z.way,+t.toFixed(2),Math.round(X),Math.round(Y)]);last=[p.x,p.y,on]}}
o.jump=o.jump.slice(0,8);T=T0;return JSON.stringify(o)})()
"""
bad=0;tot={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async()=>{window.M=await makeNewYearFilm({base:''});window.v=document.createElement('canvas');v.width=640;v.height=360;window.x=v.getContext('2d')}")
    n=pg.evaluate("M.levels.length")
    for i in range(1,n):
        r=json.loads(pg.evaluate("([i,js])=>{M.draw(x,M.levels[i].t+1);return M.test(x,js)}",[i,JS]))
        for k,v in r['how'].items():tot[k]=tot.get(k,0)+v
        k=len(r['hit'])+len(r['jump'])+len(r['pop'])+len(r['miss'])+len(r['late'])+len(r['gap']);bad+=k
        print('L'+r['num'],'z',r['z'],'knock',r['kn'],{a:r[a] for a in('gap','hit','jump','pop','miss','late') if r[a]})
    b.close()
print(tot,'BAD',bad)
