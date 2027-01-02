# Soundtrack of the M1 demo. Nothing new is recorded and nothing is taken from another channel:
# the marching score and every effect come from the sound banks this app already owns.
import sys,subprocess
sys.path.insert(0,'/home/claude/ship')
src=open('/home/claude/mine/sound.py').read().split("subprocess.run(['python3','build.py']")[0];exec(src)
from serve import server
S['servo']=[rs(one('n_crank'),1.5)];V['servo']=V['n_crank']*1.1;S['clank']=[_mix(one('n_hammer'),rs(one('n_bonk'),.6),.8)];V['clank']=V['n_hammer']*1.3
S['crunch']=[_mix(rs(one('n_crash'),.8),one('grind'),.7)];V['crunch']=V['n_crash']*1.1;S['crackle']=[rs(one('n_icecrack'),.7)];V['crackle']=V['n_icecrack']*1.1
S['splat']=[_mix(rs(one('splash'),.7),one('n_stomp'),.9)];V['splat']=V['splash']*1.2;S['tracks']=[_mix(one('n_plow'),rs(one('n_engine'),.8),.8)];V['tracks']=V['n_plow']
S['gulp']=[rs(one('n_pop'),.42)];V['gulp']=V['n_pop']*1.7
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server('/home/claude/tank')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    EV,DUR=pg.evaluate("async()=>{const M=await makeTankFilm({base:''});return [M.events(),M.dur]}");b.close()
MAP=dict(winch='n_crank',creak='n_creak',rip='n_paper',pop='n_pop',jump='n_whoosh',lampon='n_lampon',engine='n_engine',crash='n_crash',hit='n_hit',rumble='n_avalanche',roar='roar',roar2='n_kingroar',grind='grind',whoosh='n_whoosh',poof='n_snow',snap='n_snap',boing='boing',slap='n_bonk',thud='n_stomp',boom='boom',win='win')
ev=[]
def add(t,k,g=1,pan=0):
    k=MAP.get(k,k)
    if k not in S:print('NO SOUND',k);return
    q=k+f'@{g:.2f}'
    if q not in S:S[q]=S[k];V[q]=V[k]*g
    if 0<=t<DUR:ev.append((t,q,pan))
P=[]
for L in EV:
    a=L['start'];add(a+.12,'card')
    for t,k in L['sfx']:add(a+t,k)
    for t,why in L['falls']:add(a+t,'n_hit',.9);add(a+t+.9,'n_thump',.6)
    for t,good in L['warn']:add(a+t,'n_good' if good else 'alarm',.8)
    for t,s in L['shake']:
        if s>=13:add(a+t,'thud' if s<20 else 'boom',min(1.2,.4+s/30))
    if a:add(a-.18,'n_door',1)
s=[e['start'] for e in EV]
P+=[(s[0]+.1,s[0]+4.1,84,2,0,99),(s[0]+4.3,s[0]+7.8,138,8,1),(s[1]+.2,s[1]+1.8,72,2,0,99),(s[1]+1.9,s[1]+6.8,132,8,1),(s[1]+7,s[1]+8.7,96,3,0,1),(s[2]+.1,s[2]+4.2,150,9,1),(s[2]+4.3,s[2]+6.9,120,6,1),(s[2]+7,s[2]+8.2,112,5,0,1)]
ev.sort();last={};out=[]
for t,q,pan in ev:
    k=q.split('@')[0]
    if t-last.get(k,-9)<.06:continue
    last[k]=t;out.append((t,q,pan))
music_build([out],[(0,0,DUR)],'score.wav',P,[]);print('cues',len(out),'dur',DUR)
subprocess.run(['ffmpeg','-y','-v','error','-i','score.wav','-af','loudnorm=I=-15.5:TP=-3:LRA=11,lowpass=f=15000,aresample=192000,alimiter=limit=0.48:level=false:attack=3:release=80,aresample=48000','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','am-thanh.m4a'],check=True)
print(subprocess.run("ffprobe -v error -show_entries format=duration,size -of csv=p=0 am-thanh.m4a; ffmpeg -v info -i am-thanh.m4a -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2",shell=True,capture_output=True,text=True).stdout)
