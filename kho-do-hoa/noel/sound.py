# Music and sound for the Christmas film, all synthesised here.
# Tunes are old carols whose melodies are in the public domain; arrangements are our own.
import json,re,subprocess,sys,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
R=48000;rg=np.random.default_rng(25);P2=2*np.pi
T=lambda s:np.arange(int(s*R))/R
nz=lambda s:rg.normal(size=int(s*R))
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,b],'bandpass',fs=R,output='sos'),x)
def lp(x,f,o=2):return sosfilt(butter(o,f,fs=R,output='sos'),x)
def hp(x,f,o=2):return sosfilt(butter(o,f,'high',fs=R,output='sos'),x)
hz=lambda n:440*2**((n-69)/12)
def env(t,a,d,r=0):return np.minimum(1,t/a)*np.exp(-t*d)
def fade(x,a=.005,b=.05):
    n,m=int(a*R),int(b*R);x=x.copy();x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m);return x
# ---------- instruments ----------
CA={}
def memo(f):
    def g(n,s,*k):
        q=(f.__name__,n,round(s,2),k)
        if q not in CA:CA[q]=f(n,round(s,2),*k).astype(np.float32)
        return CA[q]
    return g
@memo
def celesta(n,s):
    t=T(max(1.6,s+1));f=hz(n);return (np.sin(P2*f*t)*np.exp(-t*2.6)+.5*np.sin(P2*2*f*t)*np.exp(-t*3.6)+.32*np.sin(P2*4.02*f*t)*np.exp(-t*6)+.14*np.sin(P2*9.1*f*t)*np.exp(-t*16))*np.minimum(1,t*600)*.5
@memo
def pizz(n,s):
    t=T(.7);f=hz(n);return sum(np.sin(P2*f*k*t)*np.exp(-t*(6+2.6*k))/k for k in range(1,8))*np.minimum(1,t*500)*.6
@memo
def strings(n,s):
    t=T(s+.25);f=hz(n);x=0
    for d in(-.006,.0,.0055):
        ph=P2*np.cumsum(f*(1+d+.0035*np.sin(P2*5.3*t+d*900)))/R;x=x+sum(np.sin(k*ph+k*d*70)/k**1.15 for k in range(1,min(14,int(9000/f)+1)))
    return lp(x,3400)*np.minimum(1,t/.07)*np.minimum(1,(s+.25-t)/.22)*.2
@memo
def brass(n,s):
    t=T(s+.12);f=hz(n);a=np.minimum(1,t/.045)*(.72+.28*np.exp(-t*5));ph=P2*np.cumsum(f*(1+.004*np.sin(P2*5*t)*np.minimum(1,t*2)))/R
    return sum(np.sin(k*ph)/k**(1.0+.5*(1-a)) for k in range(1,min(16,int(8000/f)+1)))*a*np.minimum(1,(s+.12-t)/.1)*.3
@memo
def choir(n,s):
    t=T(s+.4);f=hz(n);x=0
    for d in(-.008,.003,.009):
        ph=P2*np.cumsum(f*(1+d+.006*np.sin(P2*(4.8+d*30)*t+d*600)))/R
        for k in range(1,min(22,int(6000/f)+1)):
            q=k*f;g=np.exp(-((q-760)/230)**2)+.62*np.exp(-((q-1180)/260)**2)+.2*np.exp(-((q-2700)/500)**2)+.05;x=x+np.sin(k*ph+k*3.1*d*50)*g/k**.35
    return x*np.minimum(1,t/.18)*np.minimum(1,(s+.4-t)/.35)*.2
@memo
def bass(n,s):
    t=T(s+.06);f=hz(n);return np.tanh((np.sin(P2*f*t)+.5*np.sin(P2*2*f*t)+.2*np.sin(P2*3*f*t))*1.3)*np.minimum(1,t*90)*np.exp(-t*1.2)*np.minimum(1,(s+.06-t)/.05)*.6
def _sleigh():
    t=T(.16);return hp(sum(np.sin(P2*f*t+f) for f in(4180,5230,6120,7340,8260,9470))*.1+nz(.16)*.32,3600)*np.exp(-t*30)*np.minimum(1,t*700)
SLEIGH=[_sleigh() for _ in range(4)]
t=T(.42);KICK=np.sin(P2*np.cumsum(46+120*np.exp(-t*32))/R)*np.exp(-t*8);t=T(1.1);TIMP=[(np.sin(P2*f*t)+.5*np.sin(P2*f*1.5*t)*np.exp(-t*3)+.3*np.sin(P2*f*1.99*t)*np.exp(-t*5))*np.exp(-t*3.2)*np.minimum(1,t*300)+lp(nz(1.1),500)*np.exp(-t*26)*1.4 for f in(65,73,82,98)]
SNARE=bp(nz(.22),900,8500)*np.exp(-T(.22)*17)*.6+np.sin(P2*190*T(.22))*np.exp(-T(.22)*24)*.6;HAT=hp(nz(.06),7500)*np.exp(-T(.06)*70)*.4
t=T(3);CYM=hp(nz(3),3500)*np.exp(-t*1.7)*.4;RISE=lambda s:bp(nz(s),500,7000)*(T(s)/s)**2.4*.5
# ---------- tunes: (note, beats); chords one per bar ----------
N_={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def nt(s):
    m=re.match(r'([A-G])([#b]?)(\d)$',s);return N_[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def tune(beats,chords,txt):
    o=[]
    for w in txt.split():
        a,b=w.split(':') if ':' in w else (w,'1');o.append((None if a=='r' else nt(a),float(b)))
    return dict(b=beats,ch=chords.split(),m=o,len=sum(q[1] for q in o))
TUNES=dict(
 jingle=tune(4,'G G G G C G A D G G G G C G D G','B4 B4 B4:2 B4 B4 B4:2 B4 D5 G4:1.5 A4:.5 B4:4 C5 C5 C5:1.5 C5:.5 C5 B4 B4 B4:.5 B4:.5 B4 A4 A4 B4 A4:2 D5:2 B4 B4 B4:2 B4 B4 B4:2 B4 D5 G4:1.5 A4:.5 B4:4 C5 C5 C5:1.5 C5:.5 C5 B4 B4 B4:.5 B4:.5 D5 D5 C5 A4 G4:4'),
 verse=tune(4,'G G G C C D D G G G G C C D D G','D4 B4 A4 G4 D4:3 D4:.5 D4:.5 D4 B4 A4 G4 E4:4 E4 C5 B4 A4 F#4:4 D5 D5 C5 A4 B4:4 D4 B4 A4 G4 D4:4 D4 B4 A4 G4 E4:3 E4 E4 C5 B4 A4 D5 D5 D5 D5 E5 D5 C5 A4 G4:2 D5:2'),
 deck=tune(4,'F F C F F F C F C F C C F F Bb F','C5:1.5 Bb4:.5 A4 G4 F4 G4 A4 F4 G4:.5 A4:.5 Bb4:.5 G4:.5 A4:1.5 G4:.5 F4 E4 F4:2 C5:1.5 Bb4:.5 A4 G4 F4 G4 A4 F4 G4:.5 A4:.5 Bb4:.5 G4:.5 A4:1.5 G4:.5 F4 E4 F4:2 G4:1.5 A4:.5 Bb4 G4 A4:1.5 Bb4:.5 C5 G4 A4:.5 B4:.5 C5 D5:.5 E5:.5 F5 E5 D5 C5:2 C5:1.5 Bb4:.5 A4 G4 F4 G4 A4 F4 D5:.5 D5:.5 D5:.5 D5:.5 C5:1.5 Bb4:.5 A4 G4 F4:2'),
 wish=tune(3,'G C A D B Em D G G C A D B Em D G','G4 G4:.5 A4:.5 G4:.5 F#4:.5 E4 E4 E4 A4 A4:.5 B4:.5 A4:.5 G4:.5 F#4 D4 D4 B4 B4:.5 C5:.5 B4:.5 A4:.5 G4 E4 D4:.5 D4:.5 E4 A4 F#4 G4:2 D4 G4 G4:.5 A4:.5 G4:.5 F#4:.5 E4 E4 E4 A4 A4:.5 B4:.5 A4:.5 G4:.5 F#4 D4 D4 B4 B4:.5 C5:.5 B4:.5 A4:.5 G4 E4 D4:.5 D4:.5 E4 A4 F#4 G4:3'),
 tree=tune(3,'F F C F F Bb C F F F C F','F4:.75 F4:.25 F4:1.5 G4:.5 A4:.75 A4:.25 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4 E4 G4 F4 r:.5 C5:.5 C5:.5 A4:.5 D5:1.5 C5:.5 C5:.5 Bb4:.5 Bb4:1.5 Bb4:.5 Bb4:.5 G4:.5 C5:1.5 Bb4:.5 Bb4:.5 A4:.5 A4 C4 F4:.75 F4:.25 F4:1.5 G4:.5 A4:.75 A4:.25 A4:1.5 A4:.5 G4:.5 A4:.5 Bb4 E4 G4 F4 C4'),
 silent=tune(3,'C C C C G G C C F F C C F F C C G G C C C G C C','G4:1.5 A4:.5 G4 E4:3 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 B4:3 C5:2 C5 G4:3 A4:2 A4 C5:1.5 B4:.5 A4 G4:1.5 A4:.5 G4 E4:3 A4:2 A4 C5:1.5 B4:.5 A4 G4:1.5 A4:.5 G4 E4:3 D5:2 D5 F5:1.5 D5:.5 B4 C5:3 E5:3 C5 G4 E4 G4:1.5 F4:.5 D4 C4:3 C4:3'),
 rest=tune(4,'Em Em C Bm Em Em C B Am G Em D G G C D G B Em','E4 B4 B4 A4 G4 F#4 E4 D4 E4 F#4 G4 A4 B4:3 E4 E4 B4 B4 A4 G4 F#4 E4 D4 E4 F#4 G4 A4 B4:3 B4 C5 A4 B4 C5 D5 E5 B4 A4 G4 E4 F#4 G4 A4:2 G4 A4 B4:2 C5 B4 B4 A4 G4 F#4 E4:2 G4:.5 F#4:.5 E4 A4:2 G4 A4 B4 C5 D5 E5 B4 A4 G4 F#4 E4:3 r'),
 joy=tune(4,'D A A D G A D D D D D D D A A D D A D','D5:2 C#5:1.5 B4:.5 A4:3 G4 F#4:2 E4:2 D4:3 A4 B4:3 B4 C#5:3 C#5 D5:3 D5 D5 C#5 B4 A4 A4:1.5 G4:.5 F#4 D5 D5 C#5 B4 A4 A4:1.5 G4:.5 F#4 F#4 F#4 F#4 F#4 F#4:.5 G4:.5 A4:3 G4:.5 F#4:.5 E4 E4 E4 E4:.5 F#4:.5 G4:3 F#4:.5 E4:.5 D4 D5:2 B4 A4:1.5 G4:.5 F#4 G4 F#4:2 E4:2 D4:4'),
 bells=tune(3,'Gm F Eb D Gm F Eb D Gm Gm Cm Cm Gm F Eb D',' '.join(['Bb4 A4:.5 Bb4:.5 G4']*16)))
CH={'':(0,4,7),'m':(0,3,7)}
def chord(s):
    m=re.match(r'([A-G][#b]?)(m?)$',s);r=nt(m[1]+'3');return [r+k for k in CH[m[2]]]
class Score:
    def __init__(s,sec):s.x=np.zeros((int(sec*R)+R*6,2),np.float32)
    def put(s,x,at,g=1,pan=0):
        i=int(at*R)
        if i<0:return
        n=min(len(x),len(s.x)-i);s.x[i:i+n,0]+=x[:n]*g*min(1,1-pan);s.x[i:i+n,1]+=x[:n]*g*min(1,1+pan)
def song(S,name,a,b,bpm,lead='celesta',lev=1,drums=0,heavy=0,low=1,key=0,chr_=0,bellsy=1,start=0):
    """Play a tune from a to b seconds. drums 0..3, heavy 0..2 (brass, low strings), chr_ choir."""
    q=TUNES[name];d=60/bpm;at=a;INS=dict(celesta=(celesta,.34,12),pizz=(pizz,.36,0),strings=(strings,.3,0),brass=(brass,.3,0),choir=(choir,.4,0))
    while at<b-.05:
        t=at
        for n,l in q['m']:
            if t>=b-.02:break
            if n is not None:
                L=min(l*d,b-t)
                for nm in lead.split('+'):f,g,o=INS[nm];S.put(f(n+key+o,L*.96),t,g*lev,(-.18 if nm=='celesta' else .1))
                if heavy>1:S.put(strings(n+key+12,L*.96),t,.14*lev,.25)
            t+=l*d
        for k,cs in enumerate(q['ch']):
            t=at+k*q['b']*d
            if t>=b-.05:break
            c=[n+key for n in chord(cs)];L=min(q['b']*d,b-t)
            for i,n in enumerate(c):S.put(strings(n+12*(n<52),L),t,.1*lev*low,(i-1)*.3)
            if chr_:
                for i,n in enumerate(c):S.put(choir(n+12,L),t,.17*lev*chr_,(i-1)*.35)
            if heavy:
                S.put(brass(c[0]-12,L*.9),t,.2*lev*heavy,0)
                if heavy>1:[S.put(brass(n,.18),t+j*d,.12*lev,.2) for n in c for j in range(q['b'])]
            for j in range(q['b']*(2 if drums>1 else 1)):
                u=t+j*d/(2 if drums>1 else 1)
                if u>=b-.03:break
                if drums or j%2==0 or low:S.put(bass(c[0 if j%(4 if drums>1 else 2)<2 or drums<2 else 2]-24+12*(c[0]<50),d*(.42 if drums>1 else .8)),u,.3*lev*(low if not drums else 1))
            for j in range(q['b']*2):
                u=t+j*d/2
                if u>=b-.03:break
                if bellsy:S.put(SLEIGH[j%4],u,(.34 if j%2==0 else .2)*lev*bellsy,.25)
                if drums and j%2==0:S.put(KICK if (j//2)%(2 if q['b']==4 else 3)==0 else SNARE,u,(.5 if (j//2)%(2 if q['b']==4 else 3)==0 else .3)*lev)
                if drums>1:S.put(HAT,u,.22*lev,-.3)
                if drums>2 and j%2:S.put(SNARE,u,.14*lev,.15)
            if heavy:S.put(TIMP[k%4],t,.42*lev*heavy**.5)
        at+=q['len']*d
def drone(S,a,b,lev=1,root=38,trem=8,beat=0):
    s=b-a;t=T(s);x=0
    for n in(root,root+7,root+12,root+13):x=x+lp(sum(np.sin(P2*hz(n)*k*(1+d)*t+k)/k for k in(1,2,3,4,5) for d in(-.003,.004)),1500)*(.5 if n==root+13 else 1)
    x=x*(.62+.38*np.sin(P2*trem*t))*np.minimum(1,t/1.2)*np.minimum(1,(s-t)/.5)*(.6+.4*t/s);S.put(x,a,.05*lev)
    if beat:
        u=a
        while u<b-.2:S.put(TIMP[0],u,.3*lev);S.put(TIMP[1],u+beat*.25,.16*lev);u+=beat
# ---------- effects ----------
def roar(d,f0,f1,sd):
    t=T(d);f=f0+(f1-f0)*(t/d)+7*np.sin(P2*5.5*t);ph=P2*np.cumsum(f)/R;g=np.random.default_rng(sd).normal(size=len(t));g=bp(g,120,1500)
    return np.tanh((sum(np.sin(ph*k+k)*(.9**k)/k**.6 for k in range(1,14))*(.6+.4*np.sin(P2*23*t))+g*2.4)*1.1)*np.minimum(1,t*7)*np.minimum(1,(d-t)*1.6)
def bang(s,f0,cut,d):t=T(s);return np.tanh((np.sin(P2*np.cumsum(f0*(1+2.2*np.exp(-t*22)))/R)*np.exp(-t*d*.7)*1.6+lp(nz(s),cut)*np.exp(-t*d)*3.2)*1.2)
def swell(s,lo,hi,a=.3):t=T(s);return bp(nz(s),lo,hi)*np.minimum(1,t/a)*np.minimum(1,(s-t)/(s*.6))
def glass(s,n,sd):
    g=np.random.default_rng(sd);x=np.zeros(int(s*R))
    for _ in range(n):
        i=int(g.uniform(0,s*.6)*R);f=g.uniform(1800,7600);q=T(.3);w=np.sin(P2*f*q)*np.exp(-q*g.uniform(14,34))*g.uniform(.2,1);x[i:i+len(w)]+=w[:len(x)-i]
    return x*.5
def church(n,s=3.4):t=T(s);f=hz(n);return sum(a*np.sin(P2*f*k*t)*np.exp(-t*d) for k,a,d in((.5,.6,.8),(1,1,1),(1.19,.55,1.3),(1.5,.35,1.7),(2,.75,1.9),(2.52,.3,3),(3.01,.26,3.8),(4.1,.16,6)))*np.minimum(1,t*800)*.4
def arp(ns,dt,f=celesta,s=1):
    x=np.zeros(int((dt*len(ns)+2.4)*R))
    for i,n in enumerate(ns):w=f(n,s);j=int(i*dt*R);m=min(len(w),len(x)-j);x[j:j+m]+=w[:m]
    return x
def seq(*q):
    n=max(int((a+len(x)/R)*R) for a,x,g in q)+1;o=np.zeros(n)
    for a,x,g in q:i=int(a*R);o[i:i+len(x)]+=x*g
    return o
def motor(s,f,am):t=T(s);return np.tanh(lp(sum(np.sign(np.sin(P2*f*k*t+k))/k for k in(1,2,3)),900)*(.7+.3*np.sin(P2*am*t)))*np.minimum(1,t*4)*np.minimum(1,(s-t)*1.6)
def neigh():t=T(1.5);f=900-380*(t/1.5)+90*np.sin(P2*13*t);return np.tanh(sum(np.sin(P2*np.cumsum(f)/R*k)/k for k in range(1,7))*.8+bp(nz(1.5),900,4200)*.5)*np.minimum(1,t*12)*np.minimum(1,(1.5-t)*2)
def whist(s,fs):t=T(s);return sum(np.sin(P2*f*(1-.02*np.exp(-t*6))*t) for f in fs)*np.minimum(1,t*9)*np.minimum(1,(s-t)*4)*.3+bp(nz(s),1500,5200)*.1*np.minimum(1,t*9)*np.minimum(1,(s-t)*4)
def train(s):
    x=np.zeros(int(s*R));u=0;k=0
    while u<s-.2:w=bp(nz(.17),180,2400)*np.exp(-T(.17)*20);j=int(u*R);x[j:j+len(w)]+=w*(1.5 if k%4==0 else .9);u+=.105;k+=1
    return (x+lp(nz(s),160)*2)*np.minimum(1,T(s)*2)*np.minimum(1,(s-T(s))*1.2)
def down(s,a,b):t=T(s);return np.tanh(np.sin(P2*np.cumsum(a*(b/a)**(t/s))/R)*1.4)*np.exp(-t*.9)*np.minimum(1,(s-t)*4)
B=dict(
 snow=([bp(nz(.13),260,1700)*np.exp(-T(.13)*32)*1.8+np.sin(P2*140*T(.13))*np.exp(-T(.13)*40)*.7 for _ in range(4)],.2),
 rifle=([bp(nz(.16),700,5200)*np.exp(-T(.16)*34)*1.5+np.sin(P2*170*T(.16))*np.exp(-T(.16)*30)*.8 for _ in range(4)],.2),
 candy=([bang(.6,86,900,9) for _ in range(3)],.3),mortar=([bang(.5,70,600,10)+np.pad(np.sin(P2*330*T(.1))*np.exp(-T(.1)*30),(0,int(.4*R))) for _ in range(2)],.3),
 heat=([swell(.62,180,2600,.08) for _ in range(3)],.17),hose=([swell(.5,900,7000,.06) for _ in range(3)],.1),bell=([church(76,1.3)*np.exp(-T(1.3)*1.4)],.2),rang=([bp(nz(.4),500,3200)*(.5+.5*np.sin(P2*17*T(.4)))*np.sin(np.pi*T(.4)/.4)],.24),
 hit=([bp(nz(.16),220,1500)*np.exp(-T(.16)*24)*1.5 for _ in range(5)],.1),burst=([bang(.8,58,1400,6.5) for _ in range(4)],.3),shat=([glass(.5,10,i) for i in range(4)],.16),gold=([arp((84,91,96),.03)[:int(.8*R)] for _ in range(1)],.07),
 card=([seq((0,bang(.9,62,1200,6),1),(.02,church(67,2.4),.5),(.02,church(74,2.4),.4),(.05,arp((79,83,86,91),.06),.7))],.42),paper=([swell(.45,1600,9000,.1)],.16),
 wrap=([swell(.36,900,7000,.05)+0],.2),build=([seq((0,swell(.8,250,1800,.5),.5),(.78,bang(.7,64,700,8),1),(.92,bp(nz(.06),1800,6000)*np.exp(-T(.06)*50),1),(1.06,bp(nz(.06),1800,6000)*np.exp(-T(.06)*50),1))],.36),new=([arp((72,76,79,84),.07)],.26),good=([arp((67,72,76,79,84),.07)],.28),bad=([seq((0,brass(50,.3),1),(0,brass(56,.3),.9),(.34,brass(50,.5),1),(.34,brass(56,.5),.9))],.22),
 thump=([bang(.8,44,300,7)],.42),
 staff=([seq((0,bang(1.8,38,700,3.2),1),(.02,glass(1.6,40,9),.8))],.7),poweroff=([down(1.7,420,38)],.34),growl=([roar(2.2,58,40,3)],.4),hit2=([bang(1.6,46,900,4)],.5),eerie=([sum(np.sin(P2*(f+4*np.sin(P2*.7*T(2.8)))*T(2.8)) for f in(311,329,466))*np.minimum(1,T(2.8))*np.minimum(1,2.8-T(2.8))*.4],.16),gasp=([swell(.3,900,4000,.2)],.16),
 sleighoff=([swell(2.6,250,2200,.5)],.2),rocket=([swell(1.3,700,6000,.2)+.25*np.sin(P2*np.cumsum(500+900*T(1.3))/R)*np.minimum(1,(1.3-T(1.3))*3)],.22),firework=([seq((0,bang(.9,72,1500,7),1),(.25,bp(nz(1.1),2500,9000)*(rg.random(int(1.1*R))>.985)*np.exp(-T(1.1)*2)*5,.6))],.42),
 engine=([motor(3.2,46,11)],.18),plane=([motor(3.4,84,21)],.15),plow=([seq((0,bang(.8,60,900,6),1),(0,swell(1.8,200,1900,.1),.9))],.36),fireup=([seq((0,swell(.8,150,2600,.08),1),(.2,bp(nz(1.8),900,6000)*(rg.random(int(1.8*R))>.996).astype(float)*6,.5))],.3),avalanche=([lp(nz(3.4),420)*np.minimum(1,T(3.4)*3)*np.minimum(1,(3.4-T(3.4))*.7)*3.4],.42),
 saw=([bp(nz(1.4),1100,6200)*(.5+.5*np.sign(np.sin(P2*4.2*T(1.4))))],.13),ice=([seq((0,glass(.5,12,3),1),(.02,bang(.4,96,900,13),.7))],.26),stomp=([bang(1.3,36,260,4.4)],.75),crash=([seq((0,bang(1.5,46,1500,4.4),1),(.05,glass(1.2,24,5),.5),(.1,bp(nz(1),300,3000)*np.exp(-T(1)*4),1.1))],.52),roar=([roar(2,92,52,1)],.4),splash=([swell(1.6,400,5200,.05)],.3),win=([seq(*[(i*.13,brass(n,.5 if i==4 else .14),1) for i,n in enumerate((67,67,67,72,76))],(.52,brass(72,.6),.8),(.52,CYM,.6))],.2),
 wind=([bp(nz(5),240,900)*(.6+.4*np.sin(P2*.4*T(5)))*np.minimum(1,T(5))*np.minimum(1,5-T(5))],.4),dig=([seq(*[(i*.2,bp(nz(.14),200,1200)*np.exp(-T(.14)*20),1) for i in range(7)])],.24),bonk=([seq((0,np.sin(P2*np.cumsum(420*np.exp(-T(.2)*7))/R)*np.exp(-T(.2)*12),1),(0,bp(nz(.1),900,3500)*np.exp(-T(.1)*40),.8))],.3),lampon=([seq((0,bp(nz(.08),900,4000)*np.exp(-T(.08)*40),1.4),(.06,np.sin(P2*118*T(1.6))*np.minimum(1,T(1.6)*2)*np.minimum(1,1.6-T(1.6)),.5))],.3),
 crank=([seq(*[(i*.13,bp(nz(.05),1400,5200)*np.exp(-T(.05)*60),1) for i in range(14)])],.24),gunplace=([bang(.6,70,900,9)],.3),pop=([seq((0,np.sin(P2*np.cumsum(260+900*T(.12)*6)/R)*np.exp(-T(.12)*20),1),(.02,swell(.3,1200,8000,.02),.7))],.3),neigh=([neigh()],.16),icecrack=([seq((0,bp(nz(.2),1500,7000)*np.exp(-T(.2)*22),1.6),(.16,glass(1,20,12),.8),(0,bang(1.1,48,500,6),.8))],.42),whoosh=([swell(1,300,2600,.4)],.3),ghost=([sum(np.sin(P2*np.cumsum(f*(1+.25*np.sin(P2*.8*T(1.8))))/R) for f in(420,560,633))*np.sin(np.pi*T(1.8)/1.8)*.3+swell(1.8,600,3200,.6)*.5],.2),
 bigbell=([church(60,4.6)+.4*church(72,4.6)],.5),chime=([arp((79,83,86,91,95,98),.09)],.3),creak=([np.tanh(np.sin(P2*np.cumsum(120+50*np.sin(P2*1.3*T(1.7))+30*rg.random(int(1.7*R)))/R)*3)*np.minimum(1,T(1.7)*3)*np.minimum(1,(1.7-T(1.7))*2)],.09),snap=([seq((0,bp(nz(.12),900,8000)*np.exp(-T(.12)*40),1.8),(.02,swell(.5,500,3500,.05),.7))],.4),thud=([bang(.9,48,420,6.5)],.5),switch=([seq((0,bp(nz(.06),900,6000)*np.exp(-T(.06)*50),1.8),(.05,down(.5,120,380),.5),(.1,arp((72,79,84),.05),.5))],.36),choir=([seq(*[(0,choir(n,4.4),1) for n in(62,69,74,78,81)],(0,CYM,.7),(0,TIMP[1],1.2))],.24),
 zap=([bp(nz(.5),1800,9000)*(rg.random(int(.5*R))>.6)*np.exp(-T(.5)*5)],.2),alarm=([seq(*[(i*.36,np.sin(P2*(880 if i%2 else 660)*T(.3))*np.minimum(1,(.3-T(.3))*20),1) for i in range(6)])],.1),water=([swell(5,700,6000,.4)],.1),steam=([swell(2.6,1800,9500,.1)],.26),
 whistle=([whist(1.7,(466,587,698,880))],.34),train=([train(7)],.32),hammer=([seq(*[(i*.31,bp(nz(.07),1200,5200)*np.exp(-T(.07)*46)*1.4,1) for i in range(12)])],.2),mega=([seq((0,bang(3,34,1500,2.2),1.1),(.04,glass(2.4,60,21),.6),(0,CYM,1))],.85),bells=([seq(*[(i*.25,SLEIGH[i%4],1) for i in range(16)])],.3),
 kingroar=([seq((0,roar(3,62,36,7),1),(0,bang(2.2,34,300,3),.8))],.62),door=([seq((0,bang(.6,70,600,10),1),(.5,bang(.6,64,600,10),1),(1.05,bang(.7,60,600,9),1))],.36),heartbeat=([seq((0,bang(.4,44,180,12),1),(.27,bang(.4,40,160,12),.75))],.5),zapgold=([seq((0,arp((76,83,88,95),.045),1),(0,bp(nz(.4),2000,9000)*np.exp(-T(.4)*9),.5))],.24),beam=([np.tanh((lp(nz(3),600)*4+np.sin(P2*np.cumsum(150-20*T(3))/R)*1.1+np.sin(P2*np.cumsum(610+60*np.sin(P2*6*T(3)))/R)*.4)*1.2)*np.minimum(1,T(3)*8)*np.minimum(1,(3-T(3)))],.36))
B['hit']=(B['hit'][0],.1)
