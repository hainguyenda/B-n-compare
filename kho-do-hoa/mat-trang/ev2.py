# Everything that makes a noise in levels 1-13, read out of the film itself -> ev2.json
from mrun import *
import re
s=open('/home/claude/kho/src/moon/film.js').read()
s=re.sub(r"(function blast\(x,y,(\w+)[^)]*\)\{)",lambda m:m.group(1)+"if(window.BL&&%s>=0&&%s<.13)BL.push([T-%s,x,arguments[3]||60]);"%((m.group(2),)*3),s,count=1)
s=s.replace("return {ready:module.exports.ready,","return {X:l=>{setup(l);return{pre:PRE[l],total,boss:isBoss(),news:NEWS[l].map((n,k)=>[newAt(k),n[4]||0]),ev:eventsList.map(e=>[e.a,e.end,e.dur,e.g,e.plane?1:0,e.b?1:0,e.x]),kill:horde.filter(z=>z.tk<total).map(z=>[z.tk,z.who,hordeAt(z,z.tk)[0],z.how]),lines:lines[l].filter(q=>q[1]==='!'||q[1]==='+')}},ready:module.exports.ready,")
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'survival-worlds.html');pg.set_content(f'<base href="{u}"><canvas id=screen width=240 height=135></canvas>');pg.add_script_tag(content=s);pg.evaluate("MoonFortress.ready()")
    out=[]
    for l in range(1,14):
        d=pg.evaluate("l=>MoonFortress.X(l)",l)
        bl=pg.evaluate("""([l,n])=>{window.BL=[];for(let f=0;f<n;f+=6)MoonFortress.paint(l,f,false);const o=[],seen=new Set();for(const [t,x,r] of BL){const k=Math.round(t*8)+'_'+Math.round(x/60);if(!seen.has(k)){seen.add(k);o.push([+t.toFixed(3),x,r])}}return o}""",[l,round((TIMES[l+1]-TIMES[l])*60)])
        d['blast']=bl;out.append(d);print(l,round(d['pre'],2),d['total'],len(d['ev']),len(d['kill']),len(bl),d['lines'],flush=True)
    b.close()
json.dump(out,open('ev2.json','w'))
