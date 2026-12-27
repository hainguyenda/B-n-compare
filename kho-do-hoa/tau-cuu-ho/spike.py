# spike.py from to : every 1/60 s, finds things that teleport: a part of the picture that changes far more in one frame than in the frames next to it
import sys;from serve import *
a,b0=map(float,sys.argv[1:3]);u=server('/home/claude/train')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    pg.evaluate("async()=>{window.M=await makeTrainFilm({base:''});window.v=document.createElement('canvas');v.width=320;v.height=180;window.x=v.getContext('2d',{alpha:false,willReadFrequently:true});window.P=null;window.D=[]}")
    t=a
    while t<b0:
        r=pg.evaluate("""([a,e])=>{const out=[];for(let f=Math.round(a*60);f<Math.round(e*60);f++){const t=f/60;M.draw(x,t);const d=x.getImageData(0,0,320,180).data,B=new Float32Array(64);
          if(P)for(let y=24;y<180;y+=1)for(let q=0;q<320;q++){const i=(y*320+q)*4;B[(((y-24)/20)|0)*8+((q/40)|0)]+=Math.abs(d[i]-P[i])+Math.abs(d[i+1]-P[i+1])+Math.abs(d[i+2]-P[i+2])}
          P=d;D.push([t,B]);if(D.length>5)D.shift();if(D.length==5){let n=0,w=0,big=0;for(let k=0;k<64;k++){const m=D[2][1][k]/2400,o=Math.max(D[0][1][k],D[1][1][k],D[3][1][k],D[4][1][k])/2400;if(m>9&&m>3*o+3){n++;if(m-o>w){w=m-o;big=k}}}if(n)out.push([+D[2][0].toFixed(3),n,Math.round(w),big%8,big>>3])}}return out}""",[t,min(b0,t+10)])
        LV=pg.evaluate("M.levels.map(l=>[l.num,l.t])")
        for q in r:
            l=[z for z in LV if z[1]<=q[0]][-1];print(f"{l[0]}:{q[0]-l[1]:.2f}",'cells',q[1],'size',q[2],'at',q[3],q[4],flush=True)
        t+=10
    b.close()
