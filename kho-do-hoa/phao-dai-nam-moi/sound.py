# Soundtrack of the New Year Fortress film. Nothing new is composed or recorded here:
# the music is the marching D-minor score of the Bunker / Warship films and every effect
# comes from the sound banks the app already uses (Bunker, Warship, Christmas).
import sys,json,subprocess
sys.path.insert(0,'/home/claude/ship')
from serve import *
import numpy as np
SH={'__name__':'ship'};exec(open('/home/claude/ship/audio.py').read(),SH)
S,V,R,music_build=SH['S'],SH['V'],SH['R'],SH['build']
src=open('/home/claude/noel/sound.py').read();i=src.index("B['hit']=(B['hit']");NS={};exec(src[:src.index('\n',i)],NS)
for k,(L,g) in NS['B'].items():S['n_'+k]=[np.asarray(x,np.float32) for x in L];V['n_'+k]=g
# sounds of this film made out of the ones above: turned round, or played faster and slower
def rs(x,k):
    n=int(len(x)/k);return np.interp(np.arange(n)*k,np.arange(len(x)),x).astype(np.float32)
one=lambda k:np.asarray(S[k][0],np.float32)
S['tick']=[rs(one('n_bonk'),1.9)];V['tick']=V['n_bonk']*.9;S['tock']=[rs(one('n_bonk'),1.35)];V['tock']=V['n_bonk']*.95
r=one('n_chime')[::-1].copy();S['rewind']=[r[len(r)//4:]];V['rewind']=V['n_chime']*1.1;S['beat']=[rs(one('n_thump'),1.15)];V['beat']=V['n_thump']*.9
S['shaker']=[rs(one('n_snow'),1.0)];V['shaker']=V['n_snow']*1.1;S['magic']=[rs(one('n_chime'),1.12)];V['magic']=V['n_chime'];S['roll']=[one('n_plow')];V['roll']=V['n_plow']*.9
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server('/home/claude/ny')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    EV,DUR=pg.evaluate("async()=>{const M=await makeNewYearFilm({base:''});return [M.events(),M.dur]}");b.close()
# film cue -> (sound in the bank, gain)
MAP=dict(tick='tick',tock='tock',rewind='rewind',beat='beat',shaker='shaker',magic='magic',roll='roll',munch='n_candy',fw='n_firework',n_page='n_paper',n_pop2='n_pop',boom='boom',mega='mega',crash='n_crash',thud='n_stomp',card='card',roar='roar',roar2='n_kingroar',eerie='n_eerie',grind='grind',rocket='n_rocket',whoosh='n_whoosh',chop='hammer',chop2='n_snap',creak='n_creak',
 engine='n_engine',hammer2='n_hammer',splash='splash',bolt='bolt',zip='n_whoosh',fire='fire',bell='n_bigbell',drumfist='n_heartbeat',winch='n_crank',screech='roar_spider',pfft='n_sleighoff',zap='zap',horn='n_chime',sonic='sonic',
 charge='charge',poweroff='n_poweroff',poweron='n_lampon',win='win',
 drip='n_pop',drum='n_thump',hammer='hammer',plane='n_plane',rain='thunder',steam='n_steam',thunder='thunder',whistle='n_whistle',wind='n_wind',
 alarmx='alarm',saw='grind',n_door='n_door',n_cough='n_pop',n_glass='n_icecrack',harp='bolt',n_snap='n_snap',n_heart='n_heartbeat',n_swarm='n_whoosh',n_switch='n_poweroff')
GUN=dict(flip='n_whoosh',harp='bolt',flak='mg',zap='zap',mort='n_rocket')
HIT=dict(slide='n_thump',fling='n_hit',ears='n_thump',go=None,dance=None,splat='n_hit',slip='n_thump',bump='n_hit',gone=None,duel=None,toss=None,lag=None,red='n_thump',blast='n_thump',bounce='n_thump',bubble='n_pop',boom='sboom',zap='zap',shot='n_hit',knock='n_thump',wash='splash')
E=[]
def add(t,k,pan=0,g=1):
    if k and 0<=t<DUR:E.append((t,k,pan,g))
def level(L,a,lo=-9,hi=1e9,hook=0):
    def on(t):return lo<=t<hi
    A=lambda t:a+t-(lo if lo>-9 else 0)
    n=0
    for t0,t,k,x,bs in L['shots']:
        n+=1
        if on(t0):add(A(t0),GUN[k],max(-.4,min(.4,x/1800)),.9 if not hook else 1.1)
        if bs and on(t) and n%2:add(A(t),'sboom' if k=='mort' else 'n_hit',.1,.8)
    last=-9
    for t,how,_ in L['kills']:
        if on(t) and t-last>.12:last=t;add(A(t),HIT.get(how),0,.8)
    # a fight is heard the way it is seen: the swing, the blow in the material of the prop, the body on the ground
    for t,mv,s,first,hero in L.get('duels',[]):
        if not on(t):continue
        g=1.35 if hero else .85
        for h in ([first] if first else [])+[t]:
            q=1 if h==t else .75
            add(A(h-(.5 if mv=='toss' else .16)),'n_whoosh',0,.9*g*q)
            for k,v in dict(pan=[('n_hammer',1.15),('n_bonk',.8)],bonk=[('n_bonk',1.25),('n_hit2',.6)],broom=[('n_hit2',1.1),('n_snap',.5)],soft=[('n_snow',1.2),('n_hit2',.6)],lid=[('n_thud',1.1),('n_hammer',.7)],toss=[('n_bonk',1.1)],horn=[('n_good',.45),('n_bonk',1)],pop=[('n_pop',1.5),('n_hit2',.7)])[s]:add(A(h),k,.05,v*g*q)
        if mv=='shove':add(A(t-.62),'n_thump',0,.8*g)
        add(A(t+(1.2 if mv!='toss' else .75)),'n_stomp',-.1,.55*g)
    for t,wall,bounce,back in L.get('knocks',[]): # a zombie slaps a ball: the blow, the bounces, the way back
        if on(t):
            add(A(t),'n_bonk',0,1.35);add(A(t),'n_hit2',0,.9);add(A(t+.03),'n_whoosh',0,.9);add(A(bounce),'n_thump',0,.95);add(A(t+.7),'n_thump',0,.6);add(A(back),'n_whoosh',0,.55)
            if wall:add(A(wall),'n_thud',0,1)
    lt=-9
    for t,x,j in L.get('touch',[]): # a squad runs into the wall
        if on(t) and j==0 and t-lt>.9:lt=t;add(A(t),'n_stomp',max(-.4,min(.4,x/1500)),.42)
    for t in L['build']:
        if on(t):add(A(t),'grind',0,1.1);add(A(t+.88),'n_door',0,1.2)
    for t in L.get('rings',[]):
        if on(t):add(A(t),'n_bigbell',0,1.5)
    for t in L['show']:
        if on(t):add(A(t),'n_new',0,.9)
    for t,good in L['warn']:
        if on(t) and not hook:add(A(t),'n_good' if good else 'alarm',0,.9)
    for t,s in L['shake']:
        if on(t) and s>=10:add(A(t),'thud' if s<20 else 'boom',0,min(1.2,.35+s/30))
    if not hook:
        if L['num'] not in('?','25'):add(a+.45,'card')
        for i in range(L['news']):add(a+.95+.14*i,'join',0,.9)
    for t,k in L['sfx']:
        if on(t):add(A(t),MAP.get(k) or (k if k in S else print('NO SOUND',k)))
for i,L in enumerate(EV):
    if L.get('hook'):
        t0=t=L['start']+L['intro']
        for q,k in L['intro_sfx']:add(L['start']+q,MAP.get(k,k))
        for (j,u0,d,quiet),HE in zip(L['hook'],L['hookev']):
            if not quiet:level(HE,t,u0,u0+d,1)
            t+=d
        for q,k in L['sfx']:add(t0+q,MAP.get(k,k))
    else:level(L,L['start'])
at={L['num']:L['start'] for L in EV};end={L['num']:L['start']+L['dur'] for L in EV}
IN=EV[0]['intro'];P=[(0,IN-.15,104,4,0,1),(IN,IN+4.05,150,9,1),(IN+4.15,IN+10.05,120,5,1)] # the runaway ball and the lift, then a tense march for the black shapes; LEVEL MAX gets only a heartbeat
def m(n,a,b,bpm,lv,boss=0,calm=0):b=min(b,end[n]-at[n]-.5);P.append((at[n]+a,at[n]+b,bpm,lv,boss,calm))
m('1',.2,6.4,104,4,0,1);m('1',7,14.6,66,1,0,99);m('1',15,24,116,5);m('1',24.4,33.2,132,7);m('1',36.8,41.4,96,4,0,1)
m('2',.2,6.6,104,4,0,1);m('2',7,15.4,138,7);m('2',15.8,27.4,124,6);m('2',28.2,34.4,76,2,0,99);m('2',35,42.4,112,5,0,1)
m('3',.2,8.4,80,2,0,99);m('3',8.8,17.2,118,5);m('3',17.8,29.4,136,7);m('3',30,37.1,96,3,0,1);m('3',39,45.4,116,5,0,1)
m('4',.2,2.8,80,2,0,99);m('4',3,16.4,132,8,1);m('4',17.2,24.8,104,4,0,1);m('4',25,31.2,142,9,1);m('4',31.6,39.6,156,9);m('4',41,49.4,104,4,0,1)
m('5',.2,8.4,84,2,0,99);m('5',8.8,14.6,112,4);m('5',15.6,22,140,8,1);m('5',22.4,29.4,124,6,0,1);m('5',30,38.8,148,8);m('5',39.4,46.4,108,4,0,1)
m('6',.2,8,108,4);m('6',8.4,19.4,120,5);m('6',19.8,26.8,144,8);m('6',27.4,35.8,112,5);m('6',37,45.4,120,6,0,1)
m('7',.2,2.4,84,3);m('7',3.4,16.8,70,1,0,99);m('7',17.2,28.4,128,6,0,1);m('7',29,36.6,72,1,0,99);m('7',37.4,46.4,116,5,0,1)
m('8',.2,3,84,2,0,99);m('8',3.4,16.8,134,8,1);m('8',17.6,27.6,72,2,1,99);m('8',28.4,42,148,9,1);m('8',42.8,52.4,104,4,0,1)
m('9',.2,9.4,88,3,0,1);m('9',9.8,17.4,112,5);m('9',18.2,29.8,132,7,0,1);m('9',31,34.6,84,2,0,99);m('9',35,46.4,120,6,0,1)
m('10',.2,3.6,92,3);m('10',4,9,124,6);m('10',9.4,12,76,2,0,99);m('10',13,20,64,1,0,99);m('10',20.4,29.4,104,5);m('10',30,46.4,132,7,0,1)
m('11',.2,5.4,96,3,0,1);m('11',5.6,14.8,156,9);m('11',15.4,22.4,100,4,0,1);m('11',23,40.4,134,8);m('11',42.4,48.4,108,5,0,1)
m('12',.2,2.8,84,2,0,99);m('12',3.2,18,130,8,1);m('12',18.6,24.4,96,3,0,1);m('12',24.8,40.4,146,8,0,1);m('12',42.4,53.4,104,4,0,1)
m('13',.2,8.4,76,2,0,99);m('13',8.8,14.6,120,6);m('13',15,27.4,124,6,0,1);m('13',28,34.4,146,8);m('13',36,48.4,116,6,0,1)
m('14',.2,7.2,112,5,0,1);m('14',9.8,31,138,7,1);m('14',31.6,37,72,1,0,99);m('14',37.4,42.2,140,8);m('14',43,47.6,58,1,0,99)
m('MAX',.2,3,60,1,0,99);m('MAX',3.4,20,122,7,1);m('MAX',21,32.4,146,9,1);m('MAX',35.4,47,76,2,0,99);m('MAX',48,56,60,1,0,99);m('MAX',56.8,66,92,3,0,1);m('MAX',66.6,74,76,2,0,1);m('MAX',74.6,78,132,7);m('MAX',78,87.9,120,5,1);m('MAX',89,100.8,128,7,0,1)
m('25',.1,9.6,112,5,0,1);m('25',10.2,32,88,3,0,1)
E.sort()
rain=[]
# the ship film's own mixer, fed with this film's times
K={};ev=[]
for t,k,pan,g in E:
    q=k+f'@{g:.2f}'
    if q not in S:S[q]=S[k];V[q]=V[k]*g
    ev.append((t,q,pan))
last={};out=[]
for t,q,pan in ev:
    k=q.split('@')[0];gap={'mg':.07,'drone':.09,'rifle':.06,'sboom':.09,'boom':.12,'thud':.12,'cannon':.08,'quad':.12,'tesla':.12,'flame':.28,'n_hit':.09,'n_thump':.1,'n_heat':.3,'bow':.1,'zap':.2,'n_hose':.3}.get(k,.05)
    if t-last.get(k,-9)<gap:continue
    last[k]=t;out.append((t,q,pan))
music_build([out],[(0,0,DUR)],'score.wav',P,rain);print('cues',len(out),'of',len(E),'dur',DUR)
subprocess.run(['ffmpeg','-y','-v','error','-i','score.wav','-af','loudnorm=I=-15.5:TP=-3:LRA=11,lowpass=f=15000,alimiter=limit=0.6:level=false:attack=2:release=80','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','am-thanh.m4a'],check=True)
print(subprocess.run("ffprobe -v error -show_entries format=duration,size -of csv=p=0 am-thanh.m4a; ffmpeg -v info -i am-thanh.m4a -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:|LRA:' | tail -3; ffmpeg -v info -i /home/claude/noel/am-thanh.m4a -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2",shell=True,capture_output=True,text=True).stdout)
