# Sounds and music for ship clips, all made with code. Input: list of [level,u0,seconds]; output wav.
import re,json,sys,numpy as np
src=open('/home/claude/film/audio.py').read();src=src[src.index('import numpy'):src.index('with sync_playwright')]
exec(src)
def bub(s,n,lo=300,hi=1400,seed=0):
    t=T(s);x=np.zeros(len(t));g=np.random.default_rng(seed)
    for _ in range(n):
        a=g.uniform(0,s*.8);f=g.uniform(lo,hi);d=g.uniform(.03,.09);i=int(a*R);q=T(d);w=np.sin(pi2*np.cumsum(f*(1+q*9))/R)*np.sin(np.pi*q/d)**2;x[i:i+len(w)]+=w[:len(x)-i]*g.uniform(.3,1)
    return x
S['uboom']=[np.tanh(lp(boom(1.5,55),420)*2.2)+bub(1.5,34,180,900,k)*.35*np.minimum(1,T(1.5)*3) for k in range(3)]
S['splash']=[noiseburst(.6,700,6500,7)*np.minimum(1,T(.6)*25)+bub(.6,8,500,1800,k)*.3 for k in range(4)]
S['depth']=[np.concatenate([metal[:int(.5*R)]*.6,np.zeros(int(.25*R)),noiseburst(.6,500,5000,8)])]
S['torp']=[noiseburst(1.1,120,1600,3)*.8+bub(1.1,24,250,900,9)*.4]
S['leak']=[bp(nz(2.6),900,7000)*np.minimum(1,T(2.6)*8)*np.minimum(1,(2.6-T(2.6))*1.5)*.6+tone((70,74),2.6,1.5)*.5]
S['fire']=[bp(nz(2.4),200,3000)*np.minimum(1,T(2.4)*5)*np.minimum(1,(2.4-T(2.4))*1.5)*(.6+.6*(rg.random(int(2.4*R))>.9995).cumsum()%2*.2)]
mt=lambda n:440*2**((n-69)/12)
V.update(uboom=.55,splash=.2,depth=.22,torp=.26,leak=.3,fire=.3)
def build(evs,segs,out):
    DURS=sum(s[2] for s in segs);N=int(DURS*R)+R*4;M=np.zeros((N,2),np.float32);off=0;g=globals()
    Mu=np.zeros(N,np.float32);g['Mu']=Mu;g['N']=N
    def put(x,a,k):
        j=int(a*R);e=min(len(x),N-j)
        if e>0:Mu[j:j+e]+=(x[:e]*k).astype(np.float32)
    g['put']=put
    ms=src2;exec(ms,g)
    last={}
    for E,(n,u0,d) in zip(evs,segs):
        for i,(a,k,pan) in enumerate(E):
            if a>d:continue
            a+=off
            if k in('flame','freeze') and a-last.get(k,-9)<.2 or k in('mg','drone','sboom','uboom','boom','splash') and a-last.get(k,-9)<.05:continue
            last[k]=a;q=(S[k][i%len(S[k])]*V[k]*(.85+.3*((i*37)%10)/10)).astype(np.float32);j=int(a*R);M[j:j+len(q),0]+=q*min(1,1-pan);M[j:j+len(q),1]+=q*min(1,1+pan)
        g['music'](off,off+d,112+2*n,max(2,n),1 if n>7 else 0);off+=d
    sea=lp(nz(20),420)*(1+.5*np.sin(pi2*.21*T(20)))+bp(nz(20),500,2600)*.25*(1+np.sin(pi2*.33*T(20)+1));A=np.tile(sea,int(N/R/20)+2)[:N]*.045
    env=np.abs(M).max(1);n=R//50;e=env[:len(env)//n*n].reshape(-1,n).max(1);f=np.zeros_like(e);k=0
    for i,x in enumerate(e):k=max(x,k*.9);f[i]=k
    duck=1/(1+np.repeat(f,n)*.9);duck=np.pad(duck,(0,N-len(duck)),mode='edge')
    for c in(0,1):
        x=M[:,c]+Mu*duck*.95+A.astype(np.float32)
        for dl,gg in((.083,.11),(.17,.06)):
            j=int(dl*R)+c*300;x[j:]+=M[:-j,c]*gg
        M[:,c]=x
    M=np.tanh(M*1.2)*.92;M=M[:int(DURS*R)];M[-R//2:]*=np.linspace(1,0,R//2)[:,None];M[:R//50]*=np.linspace(0,1,R//50)[:,None];wavfile.write(out,R,(M*32767).astype('<i2'));print('rms',np.sqrt((M**2).mean()))
full=open('/home/claude/film/audio.py').read();a=full.index('kick=np.sin');b=full.index("music(0,d['HT']");src2=re.sub(r"\ndef put.*?\n    j=.*?\n",'\n',full[a:b])
