import sys,json,subprocess
from run import *
import audio
segs=json.loads(sys.argv[1]);out=sys.argv[2];FPS=30
with sync_playwright() as p:
    b,pg=page(p,1);evs=[pg.evaluate("([n,a,d])=>A.ev(n,a,a+d)",s) for s in segs]
    audio.build(evs,segs,'/tmp/s.wav')
    f=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -framerate {FPS} -c:v mjpeg -i - -i /tmp/s.wav -c:v libx264 -preset medium -crf 22 -maxrate 14M -bufsize 20M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart {out}'.split(),stdin=subprocess.PIPE)
    for n,a,d in segs:
        for i in range(round(d*FPS)):
            x=pg.evaluate("([n,u])=>{A.frame(A.LV[n-1],u);return A.cv.toDataURL('image/jpeg',.93)}",[n,a+i/FPS]);f.stdin.write(base64.b64decode(x.split(',')[1]))
    f.stdin.close();f.wait();b.close()
