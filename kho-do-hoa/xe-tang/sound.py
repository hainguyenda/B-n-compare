# Tiếng của bản thử Zombie Tank. Không soạn hay thu thêm gì: nhạc hành quân Rê thứ và hiệu ứng dùng đúng các hàm
# tạo tiếng của kho-do-hoa/audio.py (Hầm ngầm / Tàu chiến), chỉ xếp lại theo mốc của phim.
# Chạy: python3 sound.py  (cần node + /home/claude/tools/events.js), ra src/tank/am-thanh.m4a
import json,subprocess,os,re,numpy as np
from scipy.io import wavfile
D=os.path.dirname(os.path.abspath(__file__));SRC=open(os.path.join(D,'../audio.py')).read()
ns={};exec(SRC[SRC.index('import numpy'):SRC.index('with sync_playwright()')],ns)
i=SRC.index('# Music:');j=SRC.index('music(0,d[')
R,S,V,T_,tone,noiseburst,boom,roar,bp,lp,nz=[ns[k] for k in 'R S V T tone noiseburst boom roar bp lp nz'.split()]
d=json.loads(subprocess.run(['node','/home/claude/tools/events.js',os.path.join(D,'../../src/tank/film.js')],capture_output=True,text=True,check=True).stdout)
DUR=d['dur'];N=int(DUR*R)+R*4;ns['N']=N;M=np.zeros((N,2),np.float32)
t=T_(.18);S['coin']=[tone((1568,2093),.5,9)];V['coin']=.3
S['click']=[np.concatenate([noiseburst(.05,2000,9000,80),tone((880,),.25,20)])];V['click']=.45
S['hop']=[tone((392,587),.3,10)];V['hop']=.25;S['roll']=[bp(nz(1.2),80,900)*np.minimum(1,T_(1.2)*4)*np.exp(-T_(1.2)*1.2)];V['roll']=.35
S['blow']=[bp(nz(.5),300,3000)*np.minimum(1,T_(.5)*20)*np.exp(-T_(.5)*4)];V['blow']=.4
S['beep']=[np.concatenate([tone((988,),.18,6),tone((988,),.18,6)])];V['beep']=.25
S['swoosh']=[bp(nz(.4),400,4000)*np.sin(np.pi*T_(.4)/.4)];V['swoosh']=.4;S['clank']=S['hammer'];V['clank']=.3;V['card']=V['join']
S['screech']=[bp(nz(.9),2000,7000)*np.minimum(1,T_(.9)*10)*np.exp(-T_(.9)*2)];V['screech']=.18;S['snap']=[boom(.5,140)];V['snap']=.4
S['twang']=[tone((220,),.6,5,(1,.6,.4,.3,.2))];V['twang']=.35;S['rumble']=[S['thunder'][0]];V['rumble']=.35
S['roar']=S['roar_king'];V['roar']=V['roar_king'];S['stomp']=S['thud'];V['stomp']=V['thud'];S['crash']=[boom(1.2,70)];V['crash']=.6;S['lift']=S['engine'];V['lift']=.25
S['rattle']=[sum(np.roll(ns['metal'],int(k*R*.07)) for k in range(6))*.5];V['rattle']=.35;S['card']=S['join']
S['hit']=[boom(.35,160)];V['hit']=.3
ev=[]
for L in d['lv']:
    a=L['start']
    ev.append((a+.05,'card',0))
    for t0,k in L['sfx']:
        for q in range(4 if k in('engine','lift') else 1):ev.append((a+t0+q*.55,k,0))
    for t0,by in L['kills']:ev.append((a+t0,'hit',0))
    for t0,g in L['warn']:ev.append((a+t0,'win' if g else 'alarm',0))
for n,(a,k,pan) in enumerate(ev):
    x=(np.asarray(S[k][n%len(S[k])])*V[k]).astype(np.float32);j0=int(a*R);e=min(len(x),N-j0);M[j0:j0+e,0]+=x[:e];M[j0:j0+e,1]+=x[:e]
exec(SRC[i:j],ns);music=ns['music'];Mu=ns['Mu']
s0=d['lv'][0]['start'];music(0,d['lv'][1]['start']-.1,104,1,0,2.2)
music(d['lv'][1]['start'],d['lv'][2]['start']-.1,132,8,1)
music(d['lv'][2]['start'],d['lv'][2]['start']+6.0,132,9,1);music(d['lv'][2]['start']+6.3,DUR,96,3,0,0)
env=np.abs(M).max(1);n=R//50;e=env[:len(env)//n*n].reshape(-1,n).max(1);f=np.zeros_like(e);g=0
for k,x in enumerate(e):g=max(x,g*.9);f[k]=g
duck=1/(1+np.repeat(f,n)*.9);duck=np.pad(duck,(0,N-len(duck)),mode='edge')
for ch in (0,1):M[:,ch]+=Mu*duck*.95
M=np.tanh(M*1.25)*.92;E=int(DUR*R);M=M[:E];M[-R//2:]*=np.linspace(1,0,R//2)[:,None]
wavfile.write('/tmp/tank.wav',R,(M*32767).astype('<i2'))
out=os.path.join(D,'../../src/tank/am-thanh.m4a');subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/tank.wav','-c:a','aac','-b:a','160k',out],check=True);print(out,len(ev),E/R)
