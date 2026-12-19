import sys,subprocess;sys.path.insert(0,'.')
from run import *
import numpy as np
from scipy.signal import butter,sosfilt
R=48000;N=R*12;rg=np.random.default_rng(3)
def nz(s):return rg.standard_normal(int(s*R))
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'bandpass',fs=R,output='sos'),x)
def T(s):return np.arange(int(s*R))/R
def boom(s,f0,g=1):
    t=T(s);b=np.sin(2*np.pi*np.cumsum(f0*(.35+.65*np.exp(-t*9)))/R)*np.exp(-t*3.2/s*1.6);n=bp(nz(s),40,900)*np.exp(-t*4.5/s)*2.2;cr=bp(nz(s),900,7000)*np.exp(-t*28)*.9
    return np.tanh((b*1.2+n+cr)*1.5)*g
def shot(g=1):
    t=T(.16);return np.tanh((bp(nz(.16),500,6500)*np.exp(-t*60)*2.4+np.sin(2*np.pi*95*t)*np.exp(-t*36))*1.4)*g
def zap(s):
    t=T(s);return bp(nz(s),1500,9000)*(np.sin(2*np.pi*57*t)>.1)*np.exp(-t*4/s)*1.6+np.sign(np.sin(2*np.pi*110*t))*.12*np.exp(-t*6)
def roar(s,f=58):
    t=T(s);p=np.cumsum(f*(1+.25*np.sin(2*np.pi*3.1*t)+.18*np.exp(-t*3)))/R;x=sum(np.sin(2*np.pi*p*k+k)/k**.7 for k in range(1,14))*(1+.6*np.sin(2*np.pi*31*t));x=bp(x,70,1500)+bp(nz(s),200,1800)*.8
    return np.tanh(x*1.1)*np.minimum(1,t*9)*np.minimum(1,(s-t)*3.5)
with sync_playwright() as p:
    b,pg=page(p);ev=pg.evaluate("async()=>{window.A=await makeScene();return A.ev}")
    M=np.zeros((N+R*4,2))
    def put(x,at,pan=0,g=1):
        i=int(at*R);M[i:i+len(x),0]+=x*g*min(1,1-pan);M[i:i+len(x),1]+=x*g*min(1,1+pan)
    for a in ev['STEP']:put(boom(1.0,62),a,.45,.75)
    for a in ev['SALVO'][:-1]:put(boom(.6,120),a,0,.55)
    for a in ev['boom'][:-1]:put(boom(1.1,80),a,.4,.5)
    for a in ev['SL']:put(boom(1.5,70),a,.3,.9);put(zap(.8),a,.2,.45)
    put(boom(.9,90),ev['BIG']-.16,0,.8);put(boom(2.6,46),ev['BIG'],.2,1.15);put(boom(1.4,50),ev['BIG']+.75,.4,.8)
    put(roar(1.0),3.6,.35,.5);put(roar(.8,66),5.15,.35,.4);put(roar(1.5,50),10.15,.3,.55)
    t=T(1.65);d=bp(np.sign(np.sin(2*np.pi*np.cumsum(78+14*np.sin(2*np.pi*6*t))/R))+nz(1.65)*.7,120,3800)*np.minimum(1,t*8)*np.minimum(1,(1.65-t)*8);put(d,7.7,.3,.3);put(zap(1.6),7.75,.25,.3)
    rng=np.random.default_rng(5);a=.2
    while a<11.6:
        for k in range(rng.integers(3,7)):put(shot(),a,rng.uniform(-.5,.5),.2);a+=.085
        a+=rng.uniform(.03,.22)
    for q in ev['die']:put(shot(),q,0,.12)
    w=bp(nz(16),50,420)[:len(M)]*.16;M+=w[:,None];t=np.arange(len(M))/R;M+=(np.sin(2*np.pi*41*t)*.05*(1+np.sin(2*np.pi*.5*t)))[:,None]
    e=np.zeros_like(M)
    for dl,g in((.09,.22),(.17,.16),(.31,.1)):k=int(dl*R);e[k:]+=M[:-k]*g
    M=np.tanh((M+e)*.95)[:N];M*=.89/abs(M).max();M[-R//3:]*=np.linspace(1,0,R//3)[:,None];(M*32767).astype('<i2').tofile('a.pcm')
    ff=subprocess.Popen('ffmpeg -y -loglevel error -f image2pipe -c:v mjpeg -framerate 30 -i - -f s16le -ar 48000 -ac 2 -i a.pcm -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest ham-ngam-thu.mp4'.split(),stdin=subprocess.PIPE)
    for i in range(0,360,12):
        for x in pg.evaluate("i=>{const o=[];for(let k=i;k<i+12;k++){A.draw(k/30);o.push(A.cv.toDataURL('image/jpeg',.94).slice(23))}return o}",i):ff.stdin.write(base64.b64decode(x))
    ff.stdin.close();ff.wait();b.close()
