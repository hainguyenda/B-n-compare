# Soundtrack of the Station film. Nothing new is composed or recorded here:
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
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server('/home/claude/station')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    EV,DUR=pg.evaluate("async()=>{const M=await makeStationFilm({base:''});return [M.events(),M.dur]}");b.close()
# film cue -> (sound in the bank, gain)
MAP=dict(boom='boom',mega='mega',crash='n_crash',thud='n_stomp',card='card',roar='roar',roar2='roar_king',eerie='n_eerie',grind='grind',rocket='n_rocket',whoosh='n_whoosh',chop='hammer',chop2='n_snap',creak='n_creak',
 engine='n_engine',hammer2='n_hammer',splash='splash',bolt='bolt',zip='n_whoosh',fire='fire',bell='n_bigbell',drumfist='n_heartbeat',winch='n_crank',screech='roar_spider',pfft='n_sleighoff',zap='zap',horn='n_good',sonic='sonic',
 charge='charge',poweroff='n_poweroff',poweron='n_lampon',win='win',
 drip='n_pop',drum='n_thump',hammer='hammer',plane='n_plane',rain='thunder',steam='n_steam',thunder='thunder',whistle='n_whistle',wind='n_wind',
 alarmx='alarm',saw='grind',n_door='n_door',n_cough='n_pop',n_glass='n_icecrack',harp='bolt',n_snap='n_snap',n_heart='n_heartbeat',n_swarm='n_whoosh',n_switch='n_poweroff')
GUN=dict(tulip='bow' if 'bow' in S else 'bolt',harp='bolt',flak='mg',zap='zap',mort='n_rocket')
HIT=dict(orb='n_hit',fling='n_thump',bounce='n_thump',bubble='n_pop',boom='sboom',zap='zap',shot='n_hit',knock='n_thump',wash='splash')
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
    for t in L['build']:
        if on(t):add(A(t),'grind',0,1.1);add(A(t+.88),'n_door',0,1.2)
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
        t=L['start']
        for j,u0,d,quiet in L['hook']:
            if not quiet:level(EV[j],t,u0,u0+d,1)
            t+=d
        for q,k in L['sfx']:add(L['start']+q,MAP[k])
    else:level(L,L['start'])
at={L['num']:L['start'] for L in EV};end={L['num']:L['start']+L['dur'] for L in EV}
P=[(0,4.05,138,9,1),(4.15,10.3,120,5,1)] # action, then a tense march for the black shapes; LEVEL MAX gets only a heartbeat
def m(n,a,b,bpm,lv,boss=0,calm=0):P.append((at[n]+a,at[n]+b,bpm,lv,boss,calm))
m('1',.2,5.2,80,1,0,99);m('1',5.6,17.3,108,4);m('1',17.7,28,122,6);m('1',28.4,39.4,112,5)
m('2',.2,9.2,84,2,0,99);m('2',9.6,15,100,3);m('2',15.6,24,92,3,0,1);m('2',24.4,34.8,124,6);m('2',35.2,40.6,108,5,0,1);m('2',41,44.4,72,1,0,99)
m('3',.2,4.2,72,1,0,99);m('3',4.5,19,130,7);m('3',19.6,30.6,112,5,0,1);m('3',31,38,88,2,0,99);m('3',38.4,44.4,72,1,0,99)
m('4',.2,5,80,1,0,99);m('4',5.2,17.6,130,8,1);m('4',18,32.6,138,8,1);m('4',33,38,140,9,1);m('4',38.4,51.4,104,4,0,1)
m('5',.2,3,84,1,0,99);m('5',3.4,16.8,122,6);m('5',17.4,28.8,108,4,0,1);m('5',29.6,37.4,132,7,1);m('5',37.8,43.4,84,2,0,99)
m('6',.2,7,104,4);m('6',7.3,17.4,120,6);m('6',17.6,20.8,132,7);m('6',21.2,34.4,142,8);m('6',35,47.4,104,4,0,1)
m('7',.2,13.6,92,3);m('7',14,21.6,126,7);m('7',22,28,112,6);m('7',28.4,35.4,144,9);m('7',36,43,100,4,0,1);m('7',43.4,47.4,66,1,0,99)
m('8',.2,3.6,92,3);m('8',4,15.2,118,6,1);m('8',15.6,25.6,138,9,1);m('8',26,30,70,1,0,99);m('8',30.4,40,132,8,1);m('8',40.6,51.4,68,1,0,99)
m('9',.2,6,68,1,0,99);m('9',6.4,16,112,5);m('9',16.4,24,130,8);m('9',24.4,38,144,9);m('9',38.6,49.4,92,3,0,1)
m('10',.2,4.6,96,3);m('10',5,18.4,130,7);m('10',19,30,108,5,0,1);m('10',30.4,41,112,5);m('10',41.4,45.4,64,1,0,99)
m('11',.2,7,96,3);m('11',7.4,21.4,66,1,0,99);m('11',21.8,35.8,142,8,1);m('11',36,47.4,104,4,0,1)
m('12',.2,8.2,84,2,0,99);m('12',8.5,20,124,7,1);m('12',20.4,33,116,6,1);m('12',33.4,37.6,136,9,1);m('12',38,51.4,104,4,0,1)
m('13',.2,4.6,104,4,0,1);m('13',5,19,138,9);m('13',19.4,25,88,2,0,99);m('13',25.4,33.3,144,9,1);m('13',34,51.4,84,3,0,1)
m('14',.2,8,80,2,0,99);m('14',8.4,14,96,3,0,1);m('14',14.4,21,118,5);m('14',21.6,47.4,62,1,0,99)
m('MAX',.2,3.8,64,1,0,99);m('MAX',4.2,23.8,134,8,1);m('MAX',24.4,35.2,76,2,0,99);m('MAX',38.4,46.8,68,1,0,99);m('MAX',47.2,50.6,120,6,1);m('MAX',51,56,92,3,0,99);m('MAX',56.4,66.2,146,9,1);m('MAX',66.8,74,140,9,1);m('MAX',74.8,85.4,100,5,0,1)
m('25',.3,23,92,5,0,1)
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
