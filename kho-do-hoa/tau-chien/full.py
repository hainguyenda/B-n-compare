# The whole soundtrack: opening, 14 levels and the ending -> full.wav
import json
from run import *
import audio
with sync_playwright() as p:
    b,pg=page(p,.1)
    d=pg.evaluate("()=>({HT:A.HT,DUR:A.DUR,HOOK:A.HOOK,LV:A.LV.map(L=>({n:L.n,at:L.at,sec:L.sec,b:L.b,sky:L.sky,warn:L.warnAt,wreck:L.wreck??null,build:L.build??null,out:!!L.outro,re:!!(L.boss?.re||L.flock?.re),t0:L.boss?.t0??L.flock?.t0??null,end:L.boss?.re?L.boss.t0+L.boss.end:L.flock?.re?L.flock.t0+15:null}))})")
    segs=[tuple(h) for h in d['HOOK']]+[(L['n'],0,L['sec']) for L in d['LV']];evs=[pg.evaluate("([n,a,d])=>A.ev(n,a,a+d)",list(s)) for s in segs];b.close()
M=[(0,d['HT'],132,9,1)];h=len(d['HOOK'])
for k,L in enumerate(d['LV']):
    a,e,n=L['at'],L['at']+L['sec'],L['n'];E=evs[h+k]
    if L['out']:M.append((a+.3,e-1,92,5,0,1));E.append([.4,'win',0]);continue
    w=a+L['warn'];M.append((a,w-.2,104+n,n,0,L['b']))
    if L['build']:M+=[(w,a+L['wreck'],132 if n>2 else 124,9,1),(a+L['wreck']+1.4,a+L['build']-.2,84,1,0,99),(a+L['build'],e-.2,116,6,0,0)]
    elif L['re']:M+=[(w,a+L['end'],136,9,1),(a+L['end']+1.6,e-.2,100,4,0,1)];E.append([L['end']+1.1,'win',0])
    else:M.append((w,e-.2,124,9,1))
# The opening's own hits: one on every cut, a second when a ship turns into a shadow, the king's roar and two strokes of lightning at the end
for k,X in enumerate([[[.02,'boom',.2]],[[0,'boom',0],[.05,'roar',.2]],[[0,'card',0],[1.15,'card',0],[1.2,'thud',0]],[[0,'card',0],[.3,'thud',0]],[[0,'card',0],[.3,'thud',0],[2.05,'boom',.3]],[[0,'thud',0],[.18,'roar',0],[.64,'boom',-.4],[1.3,'boom',.4]]]):evs[k]=[e for e in evs[k] if k<5 and not(k>2 and e[1] in('join','hammer','alarm'))]+X
for E in evs:E.sort(key=lambda x:x[0])
rain=[(L['at'],L['at']+L['sec']) for L in d['LV'] if L['sky']=='storm']
audio.build(evs,segs,'full.wav',M,rain);print(d['DUR'],d['HT'],sum(map(len,evs)))
