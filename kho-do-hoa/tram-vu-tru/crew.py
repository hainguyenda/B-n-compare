from serve import *
u=server('/home/claude/station')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async()=>{const M=await makeStationFilm({base:''});const v=document.createElement('canvas');v.width=192;v.height=108;const x=v.getContext('2d');const out=[],talk={};window.SEEN={};window.ACTS={};
     M.draw(x,20);M.test(x,"{const o=crewBall;crewBall=function(n,p,q){const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-cam.y)*cam.z;if(X>0&&X<1920&&Y>0&&Y<1080||S.i===16){window.SEEN[n]=(window.SEEN[n]||0)+1;(window.ACTS[n]??=new Set()).add(p.st||(typeof p.act==='string'?p.act:p.k))}return o(n,p,q)}}");
     for(const [i,L] of M.levels.entries()){if(!i)continue;window.SEEN={};for(let t=.3;t<L.dur;t+=.5)M.draw(x,L.t+t);const want=M.test(x,'S.crew.concat(LV[S.i].news||[])');out.push(L.num+': '+Object.keys(window.SEEN).length+'/'+new Set(want).size+(new Set(want).size>Object.keys(window.SEEN).length?' missing '+[...new Set(want)].filter(n=>!window.SEEN[n]):''))}
     const sc=M.getScript();for(const l of sc.levels)for(const q of l.lines)talk[q.who]=(talk[q.who]||0)+1;
     return JSON.stringify({out,acts:Object.fromEntries(Object.entries(window.ACTS).map(([k,v])=>[k,v.size])),talk,quiet:M.test(x,'ALL').filter(n=>!talk[n])})}"""));b.close()
