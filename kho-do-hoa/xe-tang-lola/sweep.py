# every frame of the film at 30 fps: errors, numbers that are not numbers, and "the same second gives the same picture whatever was drawn before"
import subprocess,sys
from serve import *
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server('/home/claude/tank')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);E=[];pg.on('pageerror',lambda e:E.append(str(e)[:300]))
    pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async()=>{const M=await makeTankFilm({base:''}),v=document.createElement('canvas');v.width=960;v.height=540;const x=v.getContext('2d',{alpha:false,willReadFrequently:true});
    const P=CanvasRenderingContext2D.prototype,bad=new Set();let now=0;for(const k of['moveTo','lineTo','arc','ellipse','bezierCurveTo','quadraticCurveTo','translate','scale','rotate','drawImage','fillText']){const f=P[k];P[k]=function(...a){if(a.some(q=>typeof q==='number'&&!isFinite(q)))bad.add(k+'@'+now.toFixed(2));return f.apply(this,a)}}
    const err=[],N=Math.round(M.dur*30),ms=[];for(let i=0;i<N;i++){now=i/30;const a=performance.now();try{M.draw(x,now)}catch(e){err.push(now.toFixed(2)+' '+e.message)}ms.push(performance.now()-a)}
    const hash=()=>{const d=x.getImageData(0,0,960,540).data;let h=0;for(let i=0;i<d.length;i+=4)h=(h*31+d[i]*3+d[i+1]*5+d[i+2])|0;return h};const T=[1.2,3.1,4.6,6.95,7.7,9,10.4,12.3,13.2,14.9,16,17.3,18.9,20.5,21.1,22,22.9,23.6,24.7],A=T.map(t=>(M.draw(x,t),hash())),B=T.map((_,i)=>T.length-1-i).map(i=>(M.draw(x,T[i]),hash())).reverse();
    ms.sort((a,b)=>a-b);return{frames:N,errors:err.slice(0,5),nan:[...bad].slice(0,8),seekSame:A.filter((h,i)=>h===B[i]).length+'/'+T.length,msMedian:ms[N>>1],ms95:ms[Math.floor(N*.95)],falls:M.events().map(e=>e.falls.map(f=>f[0].toFixed(2)+' '+f[1])),z:M.events().map(e=>e.zombies)}}"""));print('pageerror',E);b.close()
