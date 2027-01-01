# full.py [from to] : walks every level of the film at 60 fps: does anybody jump, appear or vanish in the picture, stand inside somebody else, speak from outside the picture
from serve import *
import sys,json,subprocess
subprocess.run(['python3','build.py'],check=True,stdout=subprocess.DEVNULL);u=server('/home/claude/mine')
JS=r"""
(()=>{const lv=S.lv,o={num:lv.num,z:S.Z.length,how:{},zjump:[],zpop:[],zgone:[],crew:[],same:[],say:[],max:0,avg:0};const T0=T;let fr=0,sum=0;const L={},Zl=new Map(),sm={};
for(const z of S.Z)if(z.tk<lv.dur)o.how[z.how]=(o.how[z.how]||0)+1;
for(let t=.05;t<lv.dur;t+=1/60){applyState(lv,t);const c0=camFor(lv,t),c=[...c0];if(!lv.nozk&&c[2]>1.1)c[2]*=1+.1*sat((c[2]-1.1)/.3);const sc=(x,y)=>[960+(x-c[0])*c[2],540+(y-c[1])*c[2]],vis=(x,y,m=0)=>{const [X,Y]=sc(x,y);return X>-m&&X<1920+m&&Y>-m&&Y<1080+m};
 const P=[];for(const n of S.crew){if(lv.hide?.(n,t)||inRide(lv,n,t)||buried?.(n,t)){L[n]=null;continue}const w=where(n);if(!w){L[n]=null;continue}const v=vis(w.x,w.y-27);const l=L[n];if(l&&v&&l[2]&&Math.hypot(w.x-l[0],w.y-l[1])>34)o.crew.push([n,+t.toFixed(2),Math.round(Math.hypot(w.x-l[0],w.y-l[1]))]);L[n]=[w.x,w.y,v];if(v)P.push([n,w.x,w.y,w.k])}
 if((fr%6)===0)for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(Math.hypot(P[i][1]-P[j][1],P[i][2]-P[j][2])<24){const k=P[j][0]+'+'+P[i][0];(sm[k]??=[+t.toFixed(1),0])[1]+=.1}
 let n=0;for(const z of S.Z){if(t<z.t0||z.t1&&t>z.t1){Zl.delete(z.id);continue}const p=zst(z,t),l=Zl.get(z.id);if(!p){Zl.delete(z.id);if(l&&l[2])o.zgone.push([z.id,+t.toFixed(2)]);continue}const v=vis(p.x,p.y-50)&&!(p.al<1);if(v)n++;
  if(l){const d=Math.hypot(p.x-l[0],p.y-l[1]);if(d>38&&v&&l[2])o.zjump.push([z.id,z.sq?.f||z.way,z.how,+t.toFixed(2),Math.round(d),p.pose])}else if(v&&t>.3)o.zpop.push([z.id,z.sq?.f||z.way,+t.toFixed(2),...sc(p.x,p.y).map(Math.round)]);Zl.set(z.id,[p.x,p.y,v])}
 sum+=n;fr++;o.max=Math.max(o.max,n)}
for(const [k,v] of Object.entries(sm))if(v[1]>.9)o.same.push([k,v[0],+v[1].toFixed(1)]);
const LN=lv.lines||[];for(const l of LN){if(l[2].length>44)o.say.push(['long',l[2]])}
o.avg=+(sum/fr).toFixed(1);const cut=a=>a.length>10?[...a.slice(0,10),'+'+(a.length-10)]:a;for(const k of ['zjump','zpop','zgone','crew','same','say'])o[k]=cut(o[k]);T=T0;return JSON.stringify(o)})()
"""
a=int(sys.argv[1]) if len(sys.argv)>1 else 1;e=int(sys.argv[2]) if len(sys.argv)>2 else 99
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    n=pg.evaluate("async()=>{window.M=await makeMineFilm({base:''});window.v=document.createElement('canvas');v.width=640;v.height=360;window.x=v.getContext('2d');return M.levels.length}")
    for i in range(a,min(n,e+1)):
        r=json.loads(pg.evaluate("([i,js])=>{M.draw(x,M.levels[i].t+1);return M.test(x,js)}",[i,JS]))
        print('L'+r['num'],'zombies',r['z'],'in picture avg',r['avg'],'max',r['max'],r['how']);[print('   ',k,r[k]) for k in ('zjump','zpop','zgone','crew','same','say') if r[k]]
    b.close()
