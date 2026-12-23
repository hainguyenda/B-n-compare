from sound import *
from serve import *
u=server();subprocess.run(['python3','build.py'],check=True)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    LV,DUR=pg.evaluate("async()=>{const M=await makeNoelFilm({base:''});return [M.events(),M.dur]}");b.close()
S=[q['start'] for q in LV];M=Score(DUR);F=Score(DUR)
def s(l,name,a,b,bpm,**k):song(M,name,S[l]+a,S[l]+b,bpm,**k)
def d(l,a,b,**k):drone(M,S[l]+a,S[l]+b,**k)
C='celesta';ST='strings';BR='brass'
s(0,'rest',0,3.75,168,lead=BR+'+strings',drums=3,heavy=2);d(0,3.9,9,lev=1.5,root=33)
s(1,'verse',.4,9,104,lead=C+'+pizz',lev=.95);d(1,9,15,lev=1.1);s(1,'bells',15,30.6,132,lead=C+'+pizz',drums=1,lev=.85);s(1,'silent',30.8,38,96,lead=ST,lev=.8,bellsy=0)
d(2,0,6.2,lev=1.2,root=36);s(2,'jingle',6.4,20.6,138,lead=BR+'+celesta',drums=2);s(2,'bells',20.6,34,146,lead=C+'+strings',drums=2)
s(3,'rest',.4,17.4,126,lead='pizz+celesta',drums=1);s(3,'rest',17.4,30.4,132,lead=BR+'+strings',drums=2,heavy=1);d(3,30.4,36,lev=1.6,root=33,beat=1.4)
s(4,'bells',2.6,17.4,156,lead=ST+'+celesta',drums=2,heavy=1.4);s(4,'rest',17.6,29.6,138,lead=BR,drums=2,heavy=1);d(4,29.6,36,lev=1.6,beat=.9);s(4,'bells',36,41,166,lead=BR+'+strings',drums=3,heavy=2);s(4,'jingle',41.6,46,132,lead=C+'+brass',drums=1)
d(5,0,12,lev=1.4,root=35);d(5,12,20.6,lev=1.5,root=36,beat=1);s(5,'bells',20.8,38,150,lead=ST+'+celesta',drums=2,heavy=1)
s(6,'deck',.6,19.2,138,lead='pizz+celesta',drums=2);d(6,19.2,21.4,lev=1.4);s(6,'bells',21.4,27.4,172,lead='pizz+strings',drums=2);s(6,'deck',27.4,37.4,156,lead=BR+'+celesta',drums=2,heavy=1);d(6,37.4,42,lev=1.1)
s(7,'verse',.6,10.4,144,lead='pizz+celesta',drums=2);s(7,'jingle',10.5,21.4,164,lead=BR+'+strings',drums=2);d(7,21.4,28.6,lev=1.5,beat=.8);s(7,'bells',28.6,38.4,176,lead=ST+'+celesta',drums=3,heavy=1.3);s(7,'verse',38.5,43.3,144,lead=C+'+pizz',drums=1);d(7,43.3,46,lev=1.5)
s(8,'rest',1,8,120,lead='pizz+celesta',drums=1);s(8,'rest',8,22,146,lead=BR+'+strings',drums=2,heavy=1.4);d(8,22,24.2,lev=1);s(8,'bells',26.4,38.6,162,lead=ST+'+brass',drums=3,heavy=1.6);s(8,'silent',39.8,46,92,lead=C+'+strings',chr_=.6,bellsy=.4)
s(9,'tree',.6,15.2,116,lead=BR+'+celesta',drums=1);d(9,15.2,17.6,lev=1.3);s(9,'tree',17.6,30.4,126,lead=BR+'+strings',drums=2,heavy=1);s(9,'joy',31.8,39.3,132,lead=BR+'+strings',drums=2,heavy=1.4,chr_=1);d(9,39.3,44,lev=1.6,root=33)
s(10,'deck',.6,4.4,132,lead=C+'+pizz',drums=1);s(10,'bells',4.6,30.4,170,lead=ST+'+celesta',drums=3,heavy=1);s(10,'deck',30.6,44,136,lead=BR+'+celesta',drums=2)
s(11,'rest',.6,6.4,128,lead='pizz+celesta',drums=1);d(11,6.4,7.6,lev=1.4);s(11,'rest',7.6,14.4,164,lead=BR+'+strings',drums=3,heavy=2);s(11,'rest',14.6,24.4,120,lead='pizz',drums=1,lev=.85);s(11,'bells',25,31,178,lead=BR+'+strings',drums=3,heavy=2);s(11,'jingle',34,48,142,lead=BR+'+celesta',drums=2)
s(12,'verse',.6,7.4,150,lead='pizz+brass',drums=2);s(12,'bells',7.5,19,166,lead=ST+'+celesta',drums=2,heavy=1);s(12,'bells',19,29,178,lead=BR+'+strings',drums=3,heavy=1.7);s(12,'rest',29,40.4,166,lead=BR+'+strings',drums=3,heavy=1.6);s(12,'joy',41,43.6,130,lead=BR+'+celesta',drums=1);d(12,43.7,46,lev=1.2,root=33)
d(13,0,3,lev=1.4,root=31);s(13,'bells',3,9.9,144,lead=BR+'+strings',drums=3,heavy=2,key=-2);d(13,10.6,34,lev=1.5,root=31,beat=2.2);s(13,'silent',35.4,46,66,lead=C,low=.35,bellsy=0,lev=1.1)
s(14,'silent',0,13,66,lead=C+'+strings',low=.6,bellsy=0,lev=1.1);s(14,'joy',13.2,28.6,104,lead='pizz+celesta',drums=1,lev=.95);s(14,'silent',28.8,36.6,84,lead=ST+'+celesta',chr_=.8,bellsy=.3);s(14,'joy',36.8,44,138,lead=BR+'+strings',drums=3,heavy=1.7,chr_=1)
s(15,'bells',2.6,16.4,166,lead=BR+'+strings',drums=3,heavy=2);s(15,'rest',16.4,31.4,168,lead=BR+'+strings',drums=3,heavy=2);d(15,31.4,41,lev=1.9,root=31,beat=1.2);s(15,'silent',37.4,43.8,90,lead='choir+celesta',bellsy=0);s(15,'joy',44,54.15,134,lead=BR+'+strings',drums=3,heavy=2,chr_=1.3);s(15,'silent',56.6,66,88,lead=C+'+strings',chr_=.5,bellsy=.4)
s(16,'wish',.7,18.4,176,lead=BR+'+celesta',drums=2,heavy=1,chr_=.6)
for i,n in enumerate((55,62,67,71,74,79)):M.put(brass(n,1.3) if n<72 else choir(n,1.2),S[16]+18.4,.2)
M.put(CYM,S[16]+18.4,.6);M.put(TIMP[3],S[16]+18.4,.9)
last={};cnt={}
def fx(k,at,x=0,g=1,gap=0):
    if at<0 or at>DUR-.05 or at-last.get(k,-9)<gap:return
    last[k]=at;v,a=B[k];cnt[k]=cnt.get(k,0)+1;F.put(v[cnt[k]%len(v)]*(.88+.24*((cnt[k]*37)%10)/10),at,a*g,max(-.6,min(.6,x/1200)))
WHERE={}
for q in LV:
    o=q['start'];ev=[]
    for t0,t1,k,x,bs in q['shots']:
        ev.append((o+t0,k,x,.8,{'heat':.3,'hose':.25,'bell':.35,'snow':.07}.get(k,.05)))
        ev.append((o+t1,'burst' if k in('candy','mortar') else 'hit',x,.75 if not bs else .6,.06))
    for t,how,x in q['kills']:
        if how in('ice','zap','sonic'):ev.append((o+t,{'ice':'shat','zap':'gold','sonic':'hit'}[how],x,.8,.09))
    for t in q['build']:ev.append((o+t,'build',0,1,.2))
    for t in q['show']:ev.append((o+t,'new',0,1,.2))
    for t,g in q['warn']:ev.append((o+t,'good' if g else 'bad',0,.9,.2))
    for t,a in q['shake']:
        if not any(abs(z[0]-t)<.3 for z in q['sfx']):ev.append((o+t,'thump',0,min(1.2,a/14),.3))
    for t,k in q['sfx']:ev.append((o+t,'hit2' if k=='hit' else k,0,1,0))
    if q['num'] not in('?','25'):ev+=[(o+.4,'card',0,1,0)]+[(o+.95+i*.14,'pop',0,.6,0) for i in range(q['news'])]
    if o>0:ev+=[(o-.33,'wrap',0,1,0),(o+.14,'wrap',0,1,0)]
    for e in sorted(ev):fx(e[1],e[0],e[2],e[3],e[4])
n=int(DUR*R);m=M.x[:n];f=F.x[:n]
# a small hall for the music
ir=np.random.default_rng(3).normal(size=(int(1.5*R),2))*np.exp(-np.arange(int(1.5*R))/R*4.6)[:,None];ir=np.stack([lp(ir[:,0],4200),lp(ir[:,1],4200)],1);ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([fftconvolve(m[:,c],ir[:,c])[:n] for c in(0,1)],1);m=m+wet*.32
e=np.abs(f).max(1);k=R//50;e=e[:len(e)//k*k].reshape(-1,k).max(1);g=np.zeros_like(e);v=0
for i,x in enumerate(e):v=max(x,v*.9);g[i]=v
duck=np.interp(np.arange(n),np.arange(len(g))*k,1/(1+g*.75))
wind=lp(nz(20),420)*.9;w=np.tile(np.concatenate([wind]),int(n/len(wind))+1)[:n]*.018
x=m*duck[:,None]*1.0+f+w[:,None];pk=np.abs(x).max();r=np.sqrt((x**2).mean());print('raw peak',pk,'rms',r)
x=np.tanh(x*.17/r*1.0)*.95;x[-int(.6*R):]*=np.linspace(1,0,int(.6*R))[:,None]
wavfile.write('score.wav',R,(x*32767).astype('<i2'));print('sec',n/R,cnt)
for k,q in TUNES.items():print(k,'bars',q['len']/q['b'],len(q['ch']))
rr=lambda y:20*np.log10(np.sqrt((y**2).mean())+1e-9)
for q in LV:
    a,b=int(q['start']*R),int((q['start']+q['dur'])*R);print(q['num'],'music %.1f fx %.1f mix %.1f'%(rr(m[a:b]*duck[a:b,None]),rr(f[a:b]),rr(x[a:b])))
