# Soundtrack of the Watchtower film. Nothing new is composed or recorded here:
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
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    EV,DUR=pg.evaluate("async()=>{const M=await makeTowerFilm({base:''});return [M.events(),M.dur]}");b.close()
# film cue -> (sound in the bank, gain)
MAP=dict(boom='boom',mega='mega',crash='n_crash',thud='n_stomp',card='card',roar='roar',roar2='roar_king',eerie='n_eerie',grind='grind',rocket='n_rocket',whoosh='n_whoosh',chop='hammer',chop2='n_snap',creak='n_creak',
 engine='n_engine',hammer2='n_hammer',splash='splash',bolt='bolt',zip='n_whoosh',fire='fire',bell='n_bigbell',drumfist='n_heartbeat',winch='n_crank',screech='roar_spider',pfft='n_sleighoff',zap='zap',horn='n_good',sonic='sonic',
 charge='charge',poweroff='n_poweroff',poweron='n_lampon',win='win')
GUN=dict(rifle='rifle',mg='mg',gb='cannon',us='quad',tr='flame',za='sonic',ar='bow',ph='bow',ca='n_hose',rang='n_rang',fw='n_firework',tesla='tesla',drone='drone')
HIT=dict(boom='sboom',zap='zap',burn=None,shot='n_hit',knock='n_thump',soup='n_heat',flat='n_thump',sonic='n_hit')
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
        if bs and on(t) and n%2:add(A(t),'sboom' if k in('gb','us') else 'n_hit',.1,.8)
    last=-9
    for t,how,_ in L['kills']:
        if on(t) and t-last>.12:last=t;add(A(t),HIT.get(how),0,.8)
    for t in L['build']:
        if on(t):add(A(t),'grind',0,1.1);add(A(t+.88),'n_door',0,1.2)
    for t in L['show']:
        if on(t):add(A(t),'n_new',0,.9)
    for t,good in L['warn']:
        if on(t) and not hook:add(A(t),'n_good' if good else 'alarm',0,.9)
    for t,s in L['shake']:
        if on(t) and s>=10:add(A(t),'thud' if s<20 else 'boom',0,min(1.2,.35+s/30))
    for t,d,*_ in L['pours']:
        for q in np.arange(t,t+d,.4):
            if on(q):add(A(q),'n_heat',0,1)
    for q in L['drops']:
        if on(q[0]):add(A(q[0]+.7),'n_thump',0,.8)
    if not hook:
        if L['num'] not in('?','25'):add(a+.45,'card')
        for i in range(L['news']):add(a+.95+.14*i,'join',0,.9)
    for t,k in L['sfx']:
        if on(t):add(A(t),MAP[k])
for i,L in enumerate(EV):
    if L.get('hook'):
        t=L['start']
        for j,u0,d,quiet in L['hook']:
            if not quiet:level(EV[j],t,u0,u0+d,1)
            t+=d
        for q,k in L['sfx']:add(L['start']+q,MAP[k])
    else:level(L,L['start'])
at={L['num']:L['start'] for L in EV};end={L['num']:L['start']+L['dur'] for L in EV}
P=[(0,3.95,132,9,1),(4.05,10.2,120,5,1)] # action, then a tense march for the black shapes; LEVEL MAX gets only a heartbeat
def m(n,a,b,bpm,lv,boss=0,calm=0):P.append((at[n]+a,at[n]+b,bpm,lv,boss,calm))
m('1',.2,5.2,84,1,0,99);m('1',5.2,23.6,104,1);m('1',23.6,32,124,6,1);m('1',32.2,36.6,84,1,0,99)
m('2',.2,5.9,116,4);m('2',6.4,28.2,108,3);m('2',28.4,35.7,126,7,1)
m('3',.2,4.6,120,5,1);m('3',5.4,29,110,4);m('3',29.2,36.6,92,2,0,99)
m('4',.2,3,96,2,0,99);m('4',3.2,34.4,130,8,1);m('4',36.6,44.6,100,4)
m('5',.2,14,114,5);m('5',14.2,37,112,6);m('5',37.2,42.6,128,8,1)
m('6',.2,11.4,124,8,1);m('6',11.6,30.8,114,6);m('6',31,38.6,84,1,0,99)
m('7',.2,5,80,1,0,99);m('7',5.2,12.8,124,8,1);m('7',13,18.2,96,3);m('7',18.6,29,118,8);m('7',29.4,38.6,76,1,0,99)
m('8',.2,8,118,7);m('8',9.3,33.4,134,9,1);m('8',35.4,46.6,84,2,0,99)
m('9',.2,9.6,122,8,1);m('9',9.8,19.6,112,6);m('9',19.8,37.4,136,9,1);m('9',39.8,44.6,88,2,0,99)
m('10',.2,28,106,5);m('10',28.2,33.6,128,8,1);m('10',34.4,40.6,106,6)
m('11',.2,4,88,1,0,99);m('11',4.2,12.4,126,8,1);m('11',12.6,27.4,122,8);m('11',28.9,40.6,110,6)
m('12',.2,4,84,2,0,99);m('12',4.2,35.2,130,9,1);m('12',37.6,46.4,96,3,0,99)
m('13',.2,26,126,8,1);m('13',26.2,44.6,114,7)
m('14',.2,13,72,1,0,99);m('14',13.2,23.6,116,6,1);m('14',23.8,36,108,7);m('14',36.6,43.6,124,9)
m('MAX',.2,28.7,134,9,1);m('MAX',29.6,35,66,1,0,99);m('MAX',37,41,110,6);m('MAX',41,57.4,140,9,1);m('MAX',59.6,66.6,92,4,0,1)
m('25',.3,23,92,5,0,1)
E.sort()
rain=[(at[n],end[n]) for n in('8','9')]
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
subprocess.run(['ffmpeg','-y','-v','error','-i','score.wav','-af','loudnorm=I=-15.5:TP=-3:LRA=11,lowpass=f=15000,alimiter=limit=0.7:level=false:attack=2:release=80','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','am-thanh.m4a'],check=True)
print(subprocess.run("ffprobe -v error -show_entries format=duration,size -of csv=p=0 am-thanh.m4a; ffmpeg -v info -i am-thanh.m4a -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:|LRA:' | tail -3; ffmpeg -v info -i /home/claude/noel/am-thanh.m4a -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2",shell=True,capture_output=True,text=True).stdout)
