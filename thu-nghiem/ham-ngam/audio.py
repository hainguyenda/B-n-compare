from run import *
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
R=48000;rg=np.random.default_rng(7);pi2=2*np.pi
T=lambda s:np.arange(int(s*R))/R
nz=lambda s:rg.standard_normal(int(s*R))
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'bandpass',fs=R,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,fs=R,output='sos'),x)
def boom(s,f0):
    t=T(s);return np.tanh((np.sin(pi2*np.cumsum(f0*(.35+.65*np.exp(-t*9)))/R)*np.exp(-t*5/s)*1.2+bp(nz(s),40,900)*np.exp(-t*4.5/s)*2+bp(nz(s),900,7000)*np.exp(-t*28)*.8)*1.5)*np.minimum(1,(s-t)*20)
def gun(s,lo,hi,d,f):
    t=T(s);return np.tanh((bp(nz(s),lo,hi)*np.exp(-t*d)*2.4+np.sin(pi2*f*t)*np.exp(-t*34))*1.4)*np.minimum(1,(s-t)*60)
def zap(s):
    t=T(s);return (bp(nz(s),1500,9000)*(np.sin(pi2*57*t)>.1)*1.4+np.sign(np.sin(pi2*110*t))*.15)*np.exp(-t*5/s)
def roar(s,f,vib=3.1,grit=.8):
    t=T(s);p=np.cumsum(f*(1+.25*np.sin(pi2*vib*t)+.2*np.exp(-t*3)))/R;x=sum(np.sin(pi2*p*k+k)/k**.7 for k in range(1,14))*(1+.6*np.sin(pi2*31*t));return np.tanh(bp(x,70,1500)+bp(nz(s),200,1900)*grit)*np.minimum(1,t*9)*np.minimum(1,(s-t)*3)
def tone(fs,s,d=4,h=(1,.5,.25,.12)):
    t=T(s);return sum(sum(a*np.sin(pi2*f*(k+1)*t) for k,a in enumerate(h)) for f in fs)*np.exp(-t*d)*np.minimum(1,t*200)/len(fs)
def noiseburst(s,lo,hi,d):
    t=T(s);return bp(nz(s),lo,hi)*np.exp(-t*d)*np.minimum(1,t*120)
t=T(.6);metal=sum(np.sin(pi2*f*t)*np.exp(-t*d) for f,d in((523,14),(1240,20),(2210,28),(3380,36)))*.4+noiseburst(.6,1500,8000,60)*.8
t=T(.5);alarm=np.tanh(np.sin(pi2*np.cumsum(np.where(t<.25,620,470))/R)*2.2)*np.minimum(1,t*40)*np.minimum(1,(.5-t)*20)
win=np.zeros(int(2.4*R));
for i,(a,n) in enumerate(((0,(392,)),(.14,(523,)),(.28,(659,)),(.44,(784,523,330)))):
    x=tone(n,1.8,2.2);j=int(a*R);win[j:j+len(x)]+=x[:len(win)-j]
card=np.concatenate([boom(1.1,85)*.9]);card[:int(.9*R)]+=tone((98,147,196),.9,3.5)[:int(.9*R)]*.7
join=np.zeros(int(.8*R));
for a,f in((0,523),(.08,784)):
    x=tone((f,),.6,7);j=int(a*R);join[j:j+len(x)]+=x
t=T(.55);sweep=np.sin(pi2*np.cumsum(210+1100*np.exp(-t*9))/R)*np.exp(-t*6)+bp(nz(.55),200,1400)*np.exp(-t*8)*.5
S={'rifle':[gun(.3,350,6000,26,90) for _ in range(3)],'mg':[gun(.15,500,6500,60,95) for _ in range(5)],'drone':[gun(.1,900,7500,75,140) for _ in range(4)],'tesla':[zap(.35) for _ in range(3)],
'cannon':[boom(.8,125) for _ in range(3)],'flame':[noiseburst(.4,120,1500,7) for _ in range(5)],'freeze':[noiseburst(.4,2200,9000,8) for _ in range(5)],'bow':[gun(.25,200,1800,22,160)+0*1],'sonic':[sweep],'quad':[noiseburst(.75,300,4200,5) for _ in range(3)],
'boom':[boom(1.2,80) for _ in range(3)],'sboom':[boom(.8,105) for _ in range(3)],'ugboom':[lp(boom(1.1,62),700) for _ in range(3)],'thud':[boom(1.2,60)],'mega':[boom(3.2,44)],'zap':[zap(.8)],
'grind':[np.tanh(bp(np.sign(np.sin(pi2*np.cumsum(78+14*np.sin(pi2*6*T(.6)))/R))+nz(.6)*.7,120,3800))*np.minimum(1,T(.6)*12)*np.minimum(1,(.6-T(.6))*12)],
'rocket':[bp(nz(.7),60,2600)*np.minimum(1,T(.7)*6)*np.minimum(1,(.7-T(.7))*5)*1.2],'engine':[np.tanh(bp(np.sign(np.sin(pi2*47*T(.6)))+.4*nz(.6),40,500)*1.2)*np.minimum(1,T(.6)*12)*np.minimum(1,(.6-T(.6))*12)],
'thunder':[lp(nz(3.2),260)*np.exp(-T(3.2)*1.4)*3*(1+.6*np.sin(pi2*7*T(3.2)))*np.minimum(1,T(3.2)*25)],
'roar_wyrm':[roar(1.5,74,5)],'roar_exc':[roar(1.6,52,9,1.1)],'roar_spider':[bp(roar(1.3,210,17,1.4),500,6000)*1.5],'roar_king':[roar(1.9,46)],'card':[card],'join':[join],'hammer':[metal],'alarm':[alarm],'win':[win]}
V=dict(rifle=.3,mg=.13,drone=.07,tesla=.2,cannon=.42,flame=.12,freeze=.07,bow=.25,sonic=.3,quad=.18,boom=.42,sboom=.26,ugboom=.3,thud=.6,mega=.95,zap=.35,grind=.2,rocket=.4,engine=.16,thunder=.5,roar_wyrm=.45,roar_exc=.45,roar_spider=.4,roar_king=.55,card=.55,join=.24,hammer=.1,alarm=.2,win=.34)
with sync_playwright() as p:
    b,pg=page(p);d=pg.evaluate("()=>A.ev()");b.close()
json.dump(d,open('ev.json','w'));N=int(d['DUR']*R)+R*4;M=np.zeros((N,2),np.float32);last={}
for i,(a,k,pan) in enumerate(d['ev']):
    if k in('flame','freeze') and a-last.get(k,-9)<.2 or k in('mg','drone','sboom','ugboom','boom') and a-last.get(k,-9)<.035:continue
    last[k]=a;x=(S[k][i%len(S[k])]*V[k]*(.85+.3*((i*37)%10)/10)).astype(np.float32);j=int(a*R);M[j:j+len(x),0]+=x*min(1,1-pan);M[j:j+len(x),1]+=x*min(1,1+pan)
# Music: a marching low ostinato in D minor that grows with the level and hurries for bosses.
Mu=np.zeros(N,np.float32);mt=lambda n:440*2**((n-69)/12)
def put(x,a,g):
    j=int(a*R);e=min(len(x),N-j);Mu[j:j+e]+=(x[:e]*g).astype(np.float32)
kick=np.sin(pi2*np.cumsum(44+90*np.exp(-T(.35)*28))/R)*np.exp(-T(.35)*9);sn=noiseburst(.22,300,5000,20);tk=noiseburst(.06,5000,12000,70)
bass={n:np.tanh(sum(np.sin(pi2*mt(n)*k*T(.3))/k for k in(1,2,3,4))*1.1)*np.exp(-T(.3)*7)*np.minimum(1,T(.3)*300) for n in range(24,60)}
def pad(ch,s):
    t=T(s);x=sum(sum(np.sin(pi2*mt(n)*k*(1+.0018*c)*t+c*k)/k**1.5 for k in range(1,6)) for n in ch for c in(-1,1));return lp(x,900)*np.minimum(1,t*1.2)*np.minimum(1,(s-t)*1.6)/len(ch)/2
PR=[(38,(50,57,62,65)),(34,(50,53,58,65)),(36,(48,55,60,64)),(33,(49,52,57,64))];PB={(r,round(s,3)):None for r in range(4) for s in(0,)}
def music(a,b,bpm,lv,boss=0,calm=0):
    q=60/bpm;bar=0;t0=a
    while t0<b-.05:
        r,ch=PR[(bar//2)%4];L=min(4*q,b-t0)
        if L>.6:
            key=((bar//2)%4,round(L,3))
            if key not in PB:PB[key]=pad(ch,L+.2)
            put(PB[key],t0,.1+.05*boss)
        for s in range(8):
            u=t0+s*q/2
            if u>b-.1:break
            m=u-a<calm
            n=r+(0,0,12,0,0,7,12,10)[s] if not boss else r+(0,12,0,12,3,12,1,12)[s]
            if n in bass:put(bass[n],u,.13 if not m else .08)
            if s%4==0 and not m:put(kick,u,.42)
            if boss and s in(3,6):put(kick,u,.25)
            if s%8==4 and lv>1 and not m:put(sn,u,.13)
            if lv>4 and not m:put(tk,u,.06)
            if lv>7 and s%2 and not m:put(tk,u+q/4,.04)
        t0+=4*q;bar+=1
music(0,d['HT'],132,9,1)
for L in d['lv']:
    e=L['at']+L['sec']
    if L['boss']:
        i,o=L['boss'];music(L['at'],L['at']+i-2.2,104,L['n'],0,L['b']);music(L['at']+i-.4,L['at']+o,132,9,1);music(L['at']+o+1.4,e,96,1,0,99)
    else:
        music(L['at'],L['at']+L['warn'],104+L['n'],L['n'],0,L['b']);music(L['at']+L['warn'],e-.2,124,9,1)
music(d['OUT'],d['DUR']-1.5,92,5,0,1)
amb=lp(nz(20),320);rain=bp(nz(20),1200,9000)
A=np.tile(amb,int(N/R/20)+2)[:N]*.05
for L in d['lv']:
    if L['sky']=='storm':
        i,j=int(L['at']*R),int((L['at']+L['sec'])*R);e=np.minimum(1,np.minimum(np.arange(j-i),np.arange(j-i)[::-1])/R/1.0);A[i:j]+=np.tile(rain,5)[:j-i]*.035*e
env=np.abs(M).max(1);n=R//50;e=env[:len(env)//n*n].reshape(-1,n).max(1);f=np.zeros_like(e);g=0
for i,x in enumerate(e):g=max(x,g*.9);f[i]=g
duck=1/(1+np.repeat(f,n)*.9);duck=np.pad(duck,(0,N-len(duck)),mode='edge')
for c in(0,1):
    x=M[:,c]+Mu*duck*.95+A.astype(np.float32)
    for dl,gg in((.083,.13),(.17,.08)):
        k=int(dl*R)+c*300;x[k:]+=M[:-k,c]*gg
    M[:,c]=x
M=np.tanh(M*1.25)*.92;E=int(d['DUR']*R);M=M[:E];M[-R:]*=np.linspace(1,0,R)[:,None];wavfile.write('a.wav',R,(M*32767).astype('<i2'));print(len(d['ev']),E/R,np.sqrt((M**2).mean()))
