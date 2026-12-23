# film0.js (GPT's film) + real.js -> the app's moon/film.js
import re
s=open('film0.js').read();n=open('real.js').read()
def cut(name):
    global s
    m=re.search(r'^(?:const |function )'+re.escape(name)+r'\b',s,re.M);assert m,name
    i=m.start();j=s.index('{',i);k=j;d=0;q=None
    while 1:
        ch=s[k]
        if q:
            if ch=='\\':k+=1
            elif ch==q:q=None
        elif ch in '\'"`':q=ch
        elif ch=='/' and s[k+1]=='/':k=s.index('\n',k)
        elif ch=='{':d+=1
        elif ch=='}':
            d-=1
            if d==0:break
        k+=1
    out=s[i:k+1];s=s[:i]+s[k+1:].lstrip('\n');return out
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]);s=s.replace(a,b)
t=cut('turret')
clips=re.search(r'let clippts=\(\{(.*?)\}\)\[g\]',t,re.S).group(1)
for f in 'glow trail blast flash energy shock streaks fire pattern enemy zombie airBattle barrage fight groundWar jet'.split():cut(f)
n=n.replace("const STIFF=","const CLIPS={"+clips.strip()+"}\nconst STIFF=",1)
a="\nreturn {ready:module.exports.ready,paint(i,f,linesOn){";assert a in s
s=s.replace(a,n+a)
r('"sm1", "ex0"','"sm0", "sm1", "ex0"')
# aim of every gun
r("let [a,b]=turret(g,0,0,h,q);pop()","let [a,b]=turret(g,0,0,h,q,age<0?0:swing(aims[j],x+d*h*.2,v-h*.45,d,e=>e.b?target(e.end,e.id):[e.x+(follows(g)&&T<e.end?e.d*(e.end-max(T,e.a))*(e.air?222:164):0),e.y]));pop()")
r("  let q=10;for(let e of active)if(e.j===j&&T>=e.a)q=min(q,T-e.a)","  let q=10;for(let e of aims[j])if(T>=e.a)q=min(q,T-e.a)")
r("let gunSide=1,P,now","let aims=[],gunSide=1,P,now")
r("eventsList.push({a:total-5.75+.28*(i-roofs.length+1),dur:.78,end:total-4.97,j:i,i,g:roofs[i].g,d:1,b:true,id:54,w:50})","eventsList.push({a:total-5.75+.28*(i-roofs.length+1),dur:.78,end:total-4.97,j:i,i,g:roofs[i].g,d:1,b:true,id:54,w:50})\n aims=roofs.map((_,j)=>eventsList.filter(e=>e.j===j).sort((p,q)=>p.a-q.a))")
r("  let [u,v]=turret(g,0,0,h,age)","  let shots=B.aim[i]??=B.deck.filter(b=>b.ix===i).map(b=>({...b,a:b.t,end:b.t+b.dur})),[gx,gy]=project(x+d*h*.2,y-h*.45)\n  let [u,v]=turret(g,0,0,h,age,swing(shots,gx,gy,d,b=>[b.x+(follows(g)&&!b.whichBoss?d*max(0,b.hit-T)*238:0),b.y],pose.a))")
r("return {e,deaths,zombies,air:events(),deck:makeDeck()}","return {e,deaths,zombies,air:events(),deck:makeDeck(),aim:[]}")
# hills behind the ground, moving less than it
r("   box(-300,Y,2490,330,vert(Y,315,'#ded5e7','#b7b3cc','#9b99b8','#555c85'))","  },-300,590)\n  b.ground=cache(2490,591,()=>{\n   box(-300,Y,2490,330,vert(Y,315,'#ded5e7','#b7b3cc','#9b99b8','#555c85'))")
r("  b.ground=cache(2490,591,()=>{\n   for(let j=0;j<3;j++)for(let i=0;i<35;i++){","  b.hills=cache(2490,591,()=>{\n   for(let j=0;j<3;j++)for(let i=0;i<35;i++){")
r(" push(tracking,0);c.drawImage(bank[L].ground,-300,590)"," push(tracking,0);c.drawImage(bank[L].hills,-300+(cam.x-960)*.3+handX()*.6,590);c.drawImage(bank[L].ground,-300,590)")
r(" dot(pose.x-tracking,912,406*pose.s,'#16204563',null,0,49);pop()"," if(slot===0||slot>13)dot(pose.x-tracking,912,406*pose.s,'#16204563',null,0,49);else if(L===1)dot(pose.x,Y+8,breadth*1.2,'#1a1d4478',null,0,13);else dot(pose.x,1012,(330+min(4,L)*93)*.55,'#1a1d4478',null,0,19)\n pop()")
# shooting stars come and go
r("""  let u=(T*.28+rand(i+24))%1,x=rand(i+552)*2200+182-u*630,y=-64+u*722
  line(x,y,x+183,y-175,grad(x,y,183,-175,'#fff7dd','#fff0da00'),3.6);lampLED(x,y,gold,3)""","""  let u=((T*.34+rand(i+24)*3)%3)*1.35;if(u>1)continue
  let n=floor((T*.34+rand(i+24)*3)/3),x=rand(i+552+n*7)*2200+182-u*560,y=-64+rand(i+n*3)*260+u*430,k=sin(u*PI)
  tracer(x,y,190*k,9,2.37,'#ffd9a0',k*.8);glow(x,y,13,'#fff3d0',k)""")
# rockets under the flying station
i=s.index("    let l=force*(150+66*rand(F+i*32))");j=s.index("    lampLED(0,32,teal,14)",i)
s=s[:i]+"    let l=force*(205+70*rand(F+i*32))\n    lite(0,l*.45,84,teal,.6*force,l*1.05);thruster(0,30,PI/2,l*1.28,92,min(1,force*1.6));for(let j=0;j<4;j++){const e=(T*2.4+j/4+i*.3)%1;puff(9*sin(j*5+T*3),40+l*(.7+.75*e),20+54*e,j,.24*(1-e)*force)}\n"+s[j:]
# the crew squashes when it lands
r(" push(x-kick*d,y-r-hop-breath*.6,run*.14*sin(step)+.032*breath-d*kick*.027,r/19)"," let sq=run*(.17*(1-abs(sin(step)))**3-.05*abs(sin(step)))+.018*breath\n push(x-kick*d,y-r*(1-sq)-hop-breath*.6,run*.14*sin(step)+.032*breath-d*kick*.027,r/19*(1+sq),r/19*(1-sq))")
# boss skins
r("poly(p,null);c.clip();c.drawImage(I.bosses,-x,-y,920,613)","",1) if 0 else None
i=s.index(" carve(3,0,0,306");j=s.index("\n}",i)
s=s[:i]+""" const im=new Image();im.src='moon/boss.webp?v=2';await im.decode()
 for(const [n,y,h] of [[3,0,632],[6,632,513],[9,1145,459],[12,1604,616]])monster[n]=tex(766,h,x=>x.drawImage(im,0,y,766,h,0,0,766,h))"""+s[j:]
i=s.index("function carve(");j=s.index("const oldReady",i);s=s[:i]+s[j:]
r("else{spr('sm1',u,v-6*sin(T),60);sparks(u,v,T,6,.23)}","else{for(let i=0;i<5;i++){const e=(T*.9+i/5)%1;puff(u+6*sin(i+e*4),v-52*e,12+30*e,i,.62*(1-e),1)}sparks(u,v,T,6,.23);if(rand(floor(F/6)+d)>.45)lightning(u-14,v,u+18*d,v+22,d>0?teal:'#ff5a9a',.35,d+3,1)}")
r("push(d*77,43,.19*d);let s=1-.95*pulse(16,17,34,35);metal(-25,-26,52,53*s,'#653692');stripe(-23,-32+53*s,48,8);pop()","hatch(...at(d<0?-59:89,d<0?41:49),d<0?31:29,1-.97*pulse(16,17,34,35),d<0?.02:.12)") if 0 else None
r(" c.drawImage(m,-m.width/2,-m.height/2)\n if(L===3){\n  push(87,-36,T*2)"," bossSkin(m,bossHurt());const at=(x,y)=>{const [p,q]=bossWave(x,y,m.width,m.height);return [x+p,y+q]}\n if(L===3){\n  push(...at(87,-36),T*2)")
i=s.index("  push(...at(87,-36),T*2)");j=s.index(" if(L===6)for(let d of",i)
s=s[:i]+"""  const [mx,my]=at(84,-34);lite(mx,my,58,'#ff4a1c',.5+.3*sin(T*7));lite(mx,my,24,'#ffd08a',.4+.3*sin(T*7+1))
  for(let j=0;j<9;j++){const e=(T*.9+j/9)%1,b=j*2.1+T*3,z=66*(1-e);chunk(mx+cos(b)*z,my+sin(b)*z*.92,5*(1-e)+1,j,T*9)}
  glow(0,34,50,'#ff7418',.3+.2*sin(T*6))
 }
"""+s[j:]
r("if(L===6)for(let d of [-1,1]){let u=123*d,v=38+d*26;","if(L===6)for(let d of [-1,1]){let [u,v]=at(123*d,38+d*26);")
r("if(L===9)for(let d of [-1,1]){push(d*77,43,.19*d);let s=1-.95*pulse(16,17,34,35);metal(-25,-26,52,53*s,'#653692');stripe(-23,-32+53*s,48,8);pop()}","if(L===9)for(let d of [-1,1])hatch(...at(d<0?-59:89,d<0?41:49),d<0?31:29,1-.97*pulse(16,17,34,35),d<0?.02:.12)")
r("  push(d*(87+j*22),j*34-47,T*1.33);dot(0,0,14,'#ffd3ab',white,2);pathL([-22,-23,-2,8,29,22],white,3);pop()","  burnt(...at(d*(87+j*22),j*34-47),11+3*rand(j+d+5),j+d*3+7)")
# station on its suspension, camera in a hand
r(" let muzzles=foundation()"," let sus=suspension();push(0,sus);let muzzles=foundation();pop();muzzles=muzzles.map(([x,y])=>[x,y+sus])")
r(" let qu=shake(total-4.93,14)+shake(total-3.2,7)+(L===13?sin(F)*5*move(13,23):0)\n push(960+sin(F*3.9)*qu,540+cos(F*4.7)*qu,0,z)"," let qu=shake(total-4.93,14)+shake(total-3.2,7)+(L===13?sin(F)*5*move(13,23):0)+thud()\n push(960+sin(F*3.9)*qu+handX(),540+cos(F*4.7)*qu+handY(),handA(),z*1.008)")
r(" push(960+sin(F*3.9)*a,540+cos(F*4.7)*a,0,cam.z)"," push(960+sin(F*3.9)*a+handX(),540+cos(F*4.7)*a+handY(),handA(),cam.z*1.008)")
# walkers outside the main fights
i=s.index("    let a=T-11-j*.23;if(a<0)continue");j=s.index("   if(T>14)for(let j=0;j<5;j++)blast(",i)
s=s[:i]+"""    // each at its own pace; at the wall they haul themselves up pull by pull, over one another
    const v=118+52*rand(j*7+3),a=T-11-j*.23-.3*rand(j+5);if(a<0)continue
    const t0=626/v,cl=sat((a-t0+.25)/2.15),pull=(min(4,floor(cl*5))+(cl>=1?1:E(0,.6,(cl*5)%1)))/5,h=98+17*rand(j*3+2)
    const u=centre+786-min(a*v,626)+29*cos(j*38)-144*E(.72,1,cl),up=147*pull+(j%3)*E(.62,1,cl)*44
    push(u,Y-up+(up?0:(j%3)*4-2),-.34*sin(PI*cl)+(cl>0&&cl<1?.09*sin(T*8+j*2):cl>=1?.06*sin(T*5+j):0))
    if(!cl)dot(6,2,34,'#241d4640',null,0,7)
    walker(j,h,min(a*v,626)+cl*170+(cl>=1?26*sin(T*6+j):0),{lean:cl>=1?.06*sin(T*7+j*2):0,shake:cl>0&&cl<1?1:0});pop()
   }
"""+s[j:]
r("push(x,807,0,d,1);spr('z'+(i%3)+floor((T*10+i)%6),0,-101,172,218);dot(-13,-167,53,'#9dd7ff2a',white,3);pop()","push(x,809,0,d,1);dot(6,3,74,'#241d4650',null,0,14);walker(i,212,71*age);pop()")
r("if(a<0||a>3.6)continue\n let u=mix(1722","if(a<0||a>4.25)continue\n let u=mix(1722")
r("if(u<0||u>4.85)continue","if(u<0||u>5.7)continue")
# the opening: silhouettes keep real fire under them
r(" jetForce=big?1:0;shield=0;charge=1\n world()"," jetForce=big?1:0;shield=0;charge=1;B=movie[14]||=courses()\n world()")
r("pose={x:946,y:h-106*shift,a:.41*shift-.036,s:1.03-.11*shift}\n    station()","pose={x:946,y:h-106*shift,a:.41*shift-.036,s:1.03-.11*shift};jetForce=0\n    station();jetForce=1")
r("push(x,y,pose.a);glow(0,75,71,teal,.95,154);poly([-26,0,26,0,0,160+rand(j+F)*70],vert(0,200,white,cyan,'#168aff00'));pop()","push(x,y,pose.a);lite(0,20,84,teal,.7,170);thruster(0,-104,PI/2,350+rand(j+F)*70,104);pop()")
# LEVEL 1 is a dark shape from its first frame; only the muzzle fire stays lit
r("let mask=n!==1?1:pulse(5.1,5.44,6.24,6.35)","let mask=1")
r("    if(F%5<3)flash(174,0,0,1.49)\n","")
r("  if(t<5.2){let a=-.16+.12*sin(t*6),p=(t*6)%1;","  {let a=-.16+.12*sin(t*6),p=(t*6)%1;if(F%5<3)flash(1023+238*cos(a),516+238*sin(a),a,2.04);")
r("let s='LEVEL '+n+(n===1?'':' ?')","let s='LEVEL '+n+' ?'")
open('/home/claude/kho/src/moon/film.js','w').write(s);print(len(s))
