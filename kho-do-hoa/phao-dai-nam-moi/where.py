from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async s=>{const M=await makeNewYearFilm({base:''}),v=document.createElement('canvas');v.width=96;v.height=54;const x=v.getContext('2d'),o=[];let n=0;for(let f=0;f<M.dur*60;f+=1){n++;try{M.draw(x,f/60)}catch(e){o.push([+(f/60).toFixed(3),String(e).slice(0,60)])}}
     for(let k=0;k<4000;k++){const t=(k*7919.37)%M.dur;try{M.draw(x,t)}catch(e){o.push(['seek',+t.toFixed(3),String(e).slice(0,60)])}}
     return [n,o.length,o.slice(0,20),M.levels.map(l=>+l.t.toFixed(2))]}"""));b.close()
