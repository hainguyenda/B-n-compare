from run import *
import subprocess
# Level 9, wide on the bunker so every room shows, plus a short level 12 bit during the boss.
segs=[(9,14,8,[650,470,1.18]),(12,26,7,[640,470,1.1])]
with sync_playwright() as p:
    b,pg=page(p);ff=subprocess.Popen('ffmpeg -y -loglevel error -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p mau.mp4'.split(),stdin=subprocess.PIPE)
    for n,u0,d,cam in segs:
        for i in range(0,d*30,10):
            for x in pg.evaluate("([n,u0,i,cam])=>{const o=[];for(let k=i;k<i+10;k++){A.frame(A.LV[n-1],u0+k/30,{cam});o.push(A.cv.toDataURL('image/jpeg',.92).slice(23))}return o}",[n,u0,i,cam]):ff.stdin.write(base64.b64decode(x))
    ff.stdin.close();ff.wait();b.close()
