# compare the committed film with the new one before the ending; check motion inside the ending
import subprocess,shutil
from serve import *
shutil.copy('film.js','film_new.js')
open('film_old.js','wb').write(subprocess.check_output(['git','-C','/home/claude/kho','show','origin/noel-preview:src/noel/film.js']))
u=server()
H="""async(ts)=>{const M=await makeNoelFilm({base:''}),v=document.createElement('canvas');v.width=960;v.height=540;const x=v.getContext('2d',{willReadFrequently:true});const o=[];for(const t of ts){M.draw(x,t);const d=x.getImageData(0,0,960,540).data;let h=0;for(let i=0;i<d.length;i+=4)h=(h*31+d[i]*65536+d[i+1]*256+d[i+2])>>>0;o.push(h)}return [M.dur,o,JSON.stringify(M.getScript()),JSON.stringify(M.events())]}"""
ts=[round(.4+i*2.37,2) for i in range(285) if .4+i*2.37<672.9]
with sync_playwright() as p:
    b=p.chromium.launch();R=[]
    for f in('film_old.js','film_new.js'):
        pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+f);R.append(pg.evaluate(H,ts))
        if f=='film_new.js':
            print('motion',pg.evaluate("""async()=>{const M=await makeNoelFilm({base:''}),v=document.createElement('canvas');v.width=480;v.height=270;const x=v.getContext('2d',{willReadFrequently:true});let p,mx=[],still=0;for(let t=673.1;t<692.98;t+=1/30){M.draw(x,t);const d=x.getImageData(0,0,480,270).data;if(p){let s=0;for(let i=0;i<d.length;i+=16)s+=Math.abs(d[i]-p[i]);s/=d.length/16;mx.push([+(t-673).toFixed(2),+s.toFixed(1)]);if(s<.15)still++}p=d}mx.sort((a,b)=>b[1]-a[1]);return JSON.stringify([mx.slice(0,6),'still',still])}"""))
        pg.close()
    b.close()
o,n=R;print('dur',o[0],n[0],'| frames before ending',len(ts),'different',[t for t,a,c in zip(ts,o[1],n[1]) if a!=c],'| script same',o[2]==n[2],'| sound events same',o[3]==n[3])
