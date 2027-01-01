# every frame of the four boss scenes: are the hands on their targets, are the bones a sane length, does an elbow jump
from serve import *
u=server('/home/claude/mine')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page();g.set_default_timeout(0);g.goto(u+'fl/');g.set_content(f'<base href="{u}">');g.add_script_tag(url=u+'film.js')
    r=g.evaluate("""async()=>{const M=await makeMineFilm({base:''}),v=document.createElement('canvas');v.width=320;v.height=180;const x=v.getContext('2d');const R=[];
    for(const L of [4,8,12,15]){const lv=M.levels[L],o={level:lv.num,frames:0,miss:0,worstMiss:0,long:0,worstLong:0,jump:[],nan:0};let prev=null;
     for(let t=0;t<lv.dur-.02;t+=1/60){M.draw(x,lv.t+t);
      // draw only the boss again with the log on
      M.test(x,`rigLog=[];const k0=crewBall;S.lv.mid&&(0);`);
      M.test(x,`{const lv=S.lv;applyState(lv,${t});rigLog=[];c.save();const has=String(lv.mid||'');for(const k of ['behind','back','mid','front'])lv[k]?.(T);c.restore();globalThis.__r=rigLog.filter(q=>q.l>190);rigLog=null}`);
      const q=window.__r||[];o.frames++;o.limbs=Math.max(o.limbs||0,q.length);
      q.forEach((z,i)=>{const d=Math.hypot(z.h[0]-z.g[0],z.h[1]-z.g[1]);if(d>6){o.miss++;o.worstMiss=Math.max(o.worstMiss,Math.round(d))}if(z.k>1.3){o.long++;if(z.k>o.worstLong){o.worstLong=+z.k.toFixed(2);o.longAt=+t.toFixed(2);o.li=i}}if([...z.h,...z.e].some(Number.isNaN))o.nan++;
       if(prev&&prev.length===q.length){const e=Math.hypot(z.e[0]-z.s[0]-prev[i].e[0]+prev[i].s[0],z.e[1]-z.s[1]-prev[i].e[1]+prev[i].s[1]),h=Math.hypot(z.h[0]-prev[i].h[0],z.h[1]-prev[i].h[1]);if(e>45&&e>h*1.3)o.jump.push([+t.toFixed(2),i%8,Math.round(e),Math.round(h)])}});prev=q}
     R.push(o)}return R}""")
    for o in r:print(o)
    b.close()
