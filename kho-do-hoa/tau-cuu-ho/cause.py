# cause.py: proof for every zombie of the film. 1) each blow: the ball is there, its prop touches the zombie  2) nobody lets go without a cause
# 3) no zombie teleports or vanishes inside the picture (60 pictures a second)
import json,collections
from serve import *
u=server('/home/claude/train')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.on('pageerror',lambda e:print('ERR',str(e)[:500]));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async()=>{window.M=await makeTrainFilm({base:''});window.v=document.createElement('canvas');v.width=192;v.height=108;window.x=v.getContext('2d')}")
    tot=collections.Counter();bad=0
    for L in range(1,17):
        pg.evaluate("L=>M.draw(x,M.levels[L].t+1)",L)
        r=json.loads(pg.evaluate("""()=>M.test(x,`(()=>{const lv=S.lv,out={hit:[],why:[],how:{},jump:[],n:S.duels.length};
          for(const d of S.duels){applyState(lv,d.t);const w=where(d.n,d.t);if(!w||w.fight!==d||w.k!=='act'){out.hit.push([+d.t.toFixed(2),d.n,d.mv,'NOT THERE']);continue}
            const cx=w.x,cy=w.y-27,H=handsAt(w,27/19,27,3,cx,cy);let g=0;
            if(!d.z)g=0;else if(d.mv==='toss')g=0;else{const z=zpos0(d.z,d.t);if(d.mv==='shove')g=Math.abs((z.x-(cx+H[0][0]))*d.d-40);else{const [px,py,a]=fpose(d,d.t,cx,cy),L0=WPN[d.w].L-15;const tx=cx+H[0][0]+d.d*L0*cos(a),ty=cy+H[0][1]+L0*sin(a),hh=d.z.h*.74;g=d.mv==='swat'?hypot(tx-z.x,ty-(z.y-24)):hypot(tx-z.x,ty-(z.y-hh))}}
            if(g>46)out.hit.push([+d.t.toFixed(2),d.n,d.mv,d.w,'gap',Math.round(g)])}
          for(const z of S.Z){out.how[z.how]=(out.how[z.how]||0)+1;
            if(z.how==='lag'&&z.tk>z.ta-.29)out.why.push([+z.tk.toFixed(1),'lag after holding on']);
            if((z.how==='duel'||z.how==='toss')&&!z.d?.n)out.why.push([+z.tk.toFixed(1),z.how,'no fighter']);
            if(z.how==='splat'&&!S.shots.some(s=>s.z===z))out.why.push([+z.tk.toFixed(1),'no pancake']);
            if(!['lag','duel','toss','splat','blast','slip','red','bump','gone'].includes(z.how))out.why.push([+z.tk.toFixed(1),z.how])}
          const P=new Map();for(let f=0;f<lv.dur*60;f++){const t=f/60;applyState(lv,t);const cm=camFor(lv,t);
            for(const z of S.Z){if(t<z.t0||t-z.tk>90||z.how==='slip'&&t-z.tk>7){const o=P.get(z);if(o&&o.on&&t-1/60>=z.t0){out.jump.push([+t.toFixed(2),z.id,z.how,'VANISH']);}P.delete(z);continue}
              const p=t<=z.tk?zpos0(z,t):after(z,t);if(!p){const o=P.get(z);if(o&&o.on)out.jump.push([+t.toFixed(2),z.id,z.how,'NULL']);P.delete(z);continue}
              const X=960+(p.x-cm[0])*cm[2],Y=540+(p.y-cm[1])*cm[2],on=X>0&&X<1920&&Y>0&&Y<1080,o=P.get(z);
              if(o){const m=hypot(p.x-o.x,p.y-o.y);if((on||o.on)&&m>46)out.jump.push([+t.toFixed(2),z.id,z.how,z.way,Math.round(m),o.pose+'>'+p.pose])}else if(on&&t>.1&&t>z.t0)out.jump.push([+t.toFixed(2),z.id,z.how,z.way,'APPEARS']);
              P.set(z,{x:p.x,y:p.y,on,pose:p.pose})}}
          return JSON.stringify(out)})()`)"""))
        for k,v in r['how'].items():tot[k]+=v
        bad+=len(r['hit'])+len(r['why'])+len(r['jump']);print(f"L{L} fights {r['n']} hit {r['hit']} why {r['why']} jump {len(r['jump'])} {r['jump'][:9]}",flush=True)
    print(dict(tot),'BAD',bad);b.close()
