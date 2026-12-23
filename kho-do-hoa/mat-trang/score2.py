# Soundtrack of the new cut: levels 1-13 are made from the film's own events (ev2.json), the opening, 14, 15 and the ending keep the first score.
import json,subprocess,numpy as np
import maudio as A
from scipy.io import wavfile
from mrun import TIMES as TT
R=48000;S,V=A.S,A.V
for k,g in (('rifle',.34),('mg',.55),('sonic',.6),('tesla',.5),('rocket',.45),('cannon',.5),('bow',.55),('bolt',.6),('freeze',.8),('quad',.5),('zap',.35),('sboom',.62)):S['q_'+k]=S[k];V['q_'+k]=V[k]*g
GUN={0:'mg',1:'sonic',2:'zap',3:'bow',4:'rocket',5:'cannon',6:'cannon',7:'flame',8:'quad',9:'tesla',10:'harp',11:'freeze',12:'bow',13:'tesla',14:'zap',15:'quad',16:'thud',17:'beam'}
D=json.load(open('ev2.json'));evs=[];segs=[];M=[]
pan=lambda x:max(-.6,min(.6,((1400 if x is None else x)-960)/1300))
for l,d in enumerate(D,1):
    p,tot=d['pre'],d['total'];L=TT[l+1]-TT[l];E=[];at=TT[l]-12;add=lambda t,k,x=0:0<=t+p<L-.05 and E.append([round(t+p,3),k,x])
    add(.32-p,'card');add(-p+L-.24-0,'thud');[add(-p+.82+.13*k,'hammer',.1*k) for k in range(len(d['news']))]
    for t,low in d['news']:
        if low:[add(t+q,'hammer',.2-.1*i) for i,q in enumerate((.25,.42,.6,.78))];add(t+.95,'join')
        else:add(t+.08,'engine');add(t+.7,'boom');add(t+.74,'thud');[add(t+q,'hammer',.1) for q in (.98,1.16,1.34)];add(t+1.45,'join')
    for a,e,dur,g,plane,b,x in d['ev']:
        k=GUN.get(g,'q_mg' if g not in(18,20,24) else 'q_rocket');z=pan(x)*.6
        if plane:k='q_'+k if 'q_'+k in S else k if k=='flame' else 'q_mg'
        if k in('mg','q_mg'):
            q=0
            while q<max(.18,min(dur,.7)):add(a+q,k,z);q+=.085
        else:
            if k=='beam':k='q_zap'
            add(a,k,z)
        if b and not plane:add(e,'q_sboom',z)
    for t,who,x,how in d['kill']:
        if how=='boom':continue
        if who and who[0]=='n':[add(t-.34+.085*i,'q_mg',pan(x)) for i in range(5)]
        elif who!='A':add(t-.08,'q_rifle',pan(x))
    for t,x,r in d['blast']:add(t,'boom' if r>=90 else 'q_sboom' if r<55 else 'sboom',pan(x))
    warn=None
    for t,s,txt in d['lines']:
        if s=='!' and d['boss'] and t<4:warn=t;add(t-.1,'roar',.3);add(t+.05,'thud');add(8+t,'roar',.3);add(tot*.62,'roar',.2)
        elif s=='!':add(t,'alarm');add(t+.55,'alarm')
        elif 'DOWN' in txt or 'DESTROYED' in txt:add(t-.1,'mega',.2);add(t+1,'win')
        elif 'HIVE OPEN' in txt:add(t,'boom',.3);add(t+.2,'join')
        else:add(t,'join')
    if l==10:add(8,'mega',.2);add(8.3,'grind',.3)
    if l==13:[add(t,'ugboom') for t in (12.3,14,16.2)];[add(t,'thud') for t in (10,14,17,21.38,24.13)];add(27.1,'engine');add(27.3,'win')
    if l==8:add(6.3,'charge');
    if l==12:add(27,'charge')
    E.sort();evs.append(E);segs.append((l,0,L))
    a,e=at+.2,at+L-.2
    if d['boss']:
        end=[t for t,s,x in d['lines'] if 'DOWN' in x or 'DESTROYED' in x][0]
        M+=[(a,at+p+warn-.2,104+l,l,0,l%4),(at+p+warn,at+p+end,136,9,1),(at+p+end+1.4,e,100,4,0,1)]
    else:M+=[(a,at+p+tot*.45,106+l,max(2,l),0,l%4),(at+p+tot*.45,e,124 if l<8 else 130,max(5,min(9,l)),1 if l>4 else 0)]
print([len(e) for e in evs])
A.build(evs,segs,'mid.wav',M)
raw=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar','48000','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
old=raw('score.m4a');mid=raw('mid.wav')
rms=lambda x:float(np.sqrt((x**2).mean()))
def gated(x):b=x[:len(x)//R*R].reshape(-1,R,2);r=np.sqrt((b**2).mean((1,2)));return float(np.median(r[r>r.max()*.1]))
g=gated(old[492*R:627*R])/gated(mid);print('old',gated(old[492*R:627*R]),'mid',gated(mid),'gain',g)
mid=np.tanh(mid*g*1.0) if g>1 else mid*g
lv=[gated(mid[int((TT[l]-12)*R):int((TT[l+1]-12)*R)]) for l in range(1,14)];top=np.median(lv);gl=[min(1.75,max(1,.9*top/v)) for v in lv];print('level gain',np.round(gl,2))
xs=[];ys=[]
for l,q in enumerate(gl,1):xs+=[TT[l]-12+.1,TT[l+1]-12-.1];ys+=[q,q]
mid=mid*np.interp(np.arange(len(mid))/R,xs,ys).astype(np.float32)[:,None]
N=int(round(TT[-1]*R));out=np.zeros((N,2),np.float32)
def lay(x,at,fi,fo):
    x=x.copy();a,b=int(fi*R),int(fo*R);x[:a]*=np.linspace(0,1,a)[:,None];x[-b:]*=np.linspace(1,0,b)[:,None];i=int(round(at*R));n=min(len(x),N-i);out[i:i+n]+=x[:n]
lay(old[:12*R],0,.002,.25);lay(mid,12,.02,.3);lay(old[412*R:],TT[14],.15,.01)
card=(S['card'][0]*V['card']*g).astype(np.float32);th=(S['thud'][0]*V['thud']*g*.8).astype(np.float32)
for t,x in ((11.75,th),(TT[14]+.32,card),(TT[15]-.24,th),(TT[15]+.32,card)):
    i=int(t*R);out[i:i+len(x)]+=x[:,None]
print('peak',np.abs(out).max());out=np.clip(out,-1,1)
wavfile.write('full2.wav',R,(out*32767).astype('<i2'));print(len(out)/R)
