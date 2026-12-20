from run import *
import subprocess
a,b,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
with sync_playwright() as p:
    br,pg=page(p);ff=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -preset faster -crf 20 -maxrate 4400k -bufsize 8800k -g 60 -threads 1 -pix_fmt yuv420p {out}'.split(),stdin=subprocess.PIPE);t0=time.time()
    for i in range(a,b,10):
        for x in pg.evaluate("([i,e])=>{const o=[];for(let k=i;k<e;k++){A.draw(k/30);o.push(A.cv.toDataURL('image/jpeg',.93).slice(23))}return o}",[i,min(b,i+10)]):ff.stdin.write(base64.b64decode(x))
        if (i-a)%300==0:print(i-a,b-a,round(time.time()-t0),flush=True)
    ff.stdin.close();ff.wait();print('DONE',flush=True);br.close()
