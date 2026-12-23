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
def _roar(d,f0,f1,seed):
    t=T(d);n=len(t);f=f0+(f1-f0)*(t/d)+7*np.sin(pi2*5.5*t);ph=pi2*np.cumsum(f)/R;x=sum(np.sin(ph*k+k)*(.9**k)/k**.6 for k in range(1,14))
    g=np.random.default_rng(seed).normal(size=n);g=bp(g,120,1400)[:n]
    return np.tanh((x*(.6+.4*np.sin(pi2*23*t))+g*2.2)*1.1)*np.minimum(1,t*7)*np.minimum(1,(d-t)*1.6)
S['roar']=[_roar(1.9,92,52,1),_roar(2.1,78,44,2)]
S['sonic']=[tone((620,410,300),.45,7)*.7+noiseburst(.45,300,2500,9)*.5]
S['bolt']=[np.concatenate([metal[:int(.12*R)]*.4,noiseburst(.3,400,3000,12)])]
S['harp']=[noiseburst(.32,700,5000,11)]
_t=T(3.4);S['saw']=[np.tanh((sum(np.sin(pi2*k*(310+40*np.sin(pi2*1.3*_t))*_t)/k for k in(1,2,3,5,7))+bp(nz(3.4),2500,9000)[:len(_t)]*1.4)*.8)*np.minimum(1,_t*4)*np.minimum(1,(3.4-_t)*3)]
_t=T(6.4);S['charge']=[np.sin(pi2*np.cumsum(70+900*(_t/6.4)**2.4)/R)*(.2+.8*_t/6.4)*(.7+.3*np.sin(pi2*(4+14*_t/6.4)*_t))*np.minimum(1,(6.4-_t)*20)]
_t=T(3.2);S['beam']=[np.tanh((lp(nz(3.2),500)[:len(_t)]*5+np.sin(pi2*np.cumsum(120-26*_t)/R)*1.2+np.sin(pi2*np.cumsum(620-150*_t)/R)*.35)*1.3)*np.exp(-_t*1.1)]
V.update(roar=.5,sonic=.2,bolt=.2,harp=.13,saw=.2,charge=.26,beam=.8)
mt=lambda n:440*2**((n-69)/12)
V.update(uboom=.55,splash=.2,depth=.22,torp=.26,leak=.3,fire=.3)
def build(evs,segs,out,plan=None,rain=()):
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
        if not plan:g['music'](off,off+d,112+2*n,max(2,n),1 if n>7 else 0)
        off+=d
    for q in plan or ():g['music'](*q)
    sea=lp(nz(20),420)*(1+.5*np.sin(pi2*.21*T(20)))+bp(nz(20),500,2600)*.25*(1+np.sin(pi2*.33*T(20)+1));A=np.tile(sea,int(N/R/20)+2)[:N]*.045
    rn=bp(nz(20),1200,9000)
    for a,b in rain:
        i,j=int(a*R),int(b*R);e=np.minimum(1,np.minimum(np.arange(j-i),np.arange(j-i)[::-1])/R);A[i:j]+=np.tile(rn,(j-i)//len(rn)+1)[:j-i]*.03*e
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
