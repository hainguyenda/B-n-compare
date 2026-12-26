# ba.py out.mp4 L:t0:t1:name ...   the same moments of the old and the new film, one after the other, 1080p60 with their own sound
import sys,subprocess,base64,os
from serve import *
OLD,NEW='/home/claude/train-aa0eee9-bak','/home/claude/train';out=sys.argv[1];W,H=1920,1080;au=[];f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','60','-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','/tmp/ba-v.mp4'],stdin=subprocess.PIPE)
LAB="""([s,col])=>{x.save();x.setTransform(1,0,0,1,0,0);x.font='bold 40px DejaVu Sans';const w=x.measureText(s).width+56;x.fillStyle=col;x.strokeStyle='#1c1115';x.lineWidth=6;x.beginPath();x.roundRect(960-w/2,990,w,70,16);x.fill();x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(s,960,1027);x.restore()}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');P={}
    for k,r in(('T',OLD),('S',NEW)):
        u=server(r);pg=b.new_page();pg.set_default_timeout(0);pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js');pg.evaluate("async()=>{window.M=await makeTrainFilm({base:''});window.v=document.createElement('canvas');v.width=1920;v.height=1080;window.x=v.getContext('2d',{alpha:false});window.lab="+LAB+"}");P[k]=(pg,r)
    for a in sys.argv[2:]:
        L,t0,t1,name=a.split(':');L=int(L);t0=float(t0);t1=float(t1);n=round((t1-t0)*60)
        for k,s,col in(('T','TRƯỚC · ','#a5201e'),('S','SAU · ','#17603f')):
            pg,r=P[k];st=pg.evaluate("L=>M.levels[L].t",L);au.append((r,st+t0,n/60))
            for i in range(0,n,30):
                for d in pg.evaluate("([L,t,k,s,c])=>{const o=[];for(let i=0;i<k;i++){M.draw(x,M.levels[L].t+t+i/60);lab([s,c]);o.push(v.toDataURL('image/jpeg',.92).slice(23))}return o}",[L,t0+i/60,min(30,n-i),s+name,col]):f.stdin.write(base64.b64decode(d))
            print(a,k,flush=True)
    b.close()
f.stdin.close();f.wait()
cmd=['ffmpeg','-y','-v','error','-i','/tmp/ba-v.mp4'];fl=''
for i,(r,s,d) in enumerate(au):cmd+=['-ss',f'{s:.3f}','-t',f'{d:.3f}','-i',r+'/am-thanh.m4a'];fl+=f'[{i+1}:a]aresample=48000,apad,atrim=0:{d:.4f},afade=t=in:d=0.03,afade=t=out:st={d-.05:.3f}:d=0.05[a{i}];'
fl+=''.join(f'[a{i}]' for i in range(len(au)))+f'concat=n={len(au)}:v=0:a=1[a]'
subprocess.run(cmd+['-filter_complex',fl,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out],check=True)
