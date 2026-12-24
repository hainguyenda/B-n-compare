import json,sys,math;from run import *
with sync_playwright() as p:
    b,pg=page(p,.25);bad=0
    for n in(13,14):
        R=pg.evaluate("""n=>{const L=A.LV[n-1],o=[];for(let T=1.4;T<(n==14?31:27);T+=1/30){globalThis.KINGLOG=[];A.frame(L,L.boss.t0+T,{hud:0});for(const r of KINGLOG)o.push(r)}globalThis.KINGLOG=null;return o}""",n)
        for q in(0,1):
            r=[x for x in R if x[0]==q];pr=None;ev={}
            def add(k,T,v):ev.setdefault(k,[]).append((round(T,2),round(v,2)))
            for x in r:
                _,T,ax,ay,ex,ey,wx,wy,tx,ty,f,s=x;A=math.hypot(ex-ax,ey-ay);F=math.hypot(wx-ex,wy-ey);in_=math.degrees(abs(math.atan2(math.sin(math.atan2(ay-ey,ax-ex)-math.atan2(wy-ey,wx-ex)),math.cos(math.atan2(ay-ey,ax-ex)-math.atan2(wy-ey,wx-ex)))))
                if abs(A-179.5)>1 or abs(F-196.8)>1:add('BONE',T,A)
                if in_<62:add('FOLD',T,in_)
                m=math.hypot(wx-tx,wy-ty)
                if m>12:add('MISS',T,m)
                if m>0 and T>0:ev.setdefault('_r',[]).append((round(T,2),round(math.hypot(tx-ax,ty-ay)/376.3,2)))
                if pr:
                    de=math.hypot(ex-pr[4],ey-pr[5]);dw=math.hypot(wx-pr[6],wy-pr[7])
                    if de>70:add('ELBOWSPEED',T,de)
                    if dw>110:add('WRISTSPEED',T,dw)
                    if abs(de-pr[-1])>55:add('JERK',T,de-pr[-1]) if abs(T-13.5)>.06 else 0
                    x=x+[de]
                else:x=x+[0]
                pr=x
            R_=ev.pop('_r',[]);print('   reach',R_[::12],'shoulder',[round(r[0][2]),round(r[200][2]),round(r[200][3])]);print(n,'RL'[q] if 0 else ('left','right')[q],len(r),{k:(len(v),v[:3],v[-1]) for k,v in ev.items()});bad+=sum(map(len,ev.values()))
    print('PROBLEMS',bad);b.close()
