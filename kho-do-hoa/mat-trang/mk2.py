# film1.js (Moon episode before the new fortress) + fort.js + flow.js -> src/moon/film.js
import re,sys
s=open('film1.js').read();add=open('fort.js').read()+open('flow.js').read()
def r(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:110]);s=s.replace(a,b)
def fn(name,new):
    global s
    m=re.search(r'^function '+re.escape(name)+r'\(',s,re.M);assert m,name
    i=m.start();j=s.index('\n}',i)+2;s=s[:i]+new+s[j:]
a="\nreturn {ready:module.exports.ready,paint(i,f,linesOn){";assert a in s;s=s.replace(a,add+a)
# --- set-up: guns stand on the fort and never leave
r(" centre=[0,909,910,806,910,893,779,902,913,766,876,879,763,940][L]\n"," centre=[0,900,960,640,960,960,640,960,960,640,930,930,640,960][L]\n")
i=s.index(" prev=mounts[L-1];roofs=mounts[L].map(");j=s.index(" vehicles=pilots[L];eventsList=[]")
s=s[:i]+""" prev=[];roofs=SLOTS.filter(q=>q[3]<=L).map(([slot,x,y,lv,g,id])=>({g,slot,lv,d:x<0?-1:1,x:centre+x*fortS(),y:Y-(slot==='A'?(L<5?112:216):slot==='E+'&&L>10?157:y)*fortS(),h:(slot==='A'?126:slot[0]==='E'?104:slot[0]==='B'?112:104)*(L<3?1.05:fortS()+.06),at:-10,idx:fleet.indexOf(id)}))
 breadth=fortLine()*fortS()
"""+s[j:]
r("buildtime=wake[L]","buildtime=-PRE[L]+2.9")
r("max(.04+j*.18,r.at+.14)","max(.04+j*.18,r.at+.14)")
r("x=clamp(x,51,1843)","x=clamp(x,-60,1985)")
r("let period=(plane?2.19:g===0?.58:1.45)+rand(j+9)*.42","let period=(plane?2.19:g===0?.62:1.5+.09*max(0,roofs.length-5))+rand(j+9)*.42")
r(" aims=roofs.map((_,j)=>eventsList.filter(e=>e.j===j).sort((p,q)=>p.a-q.a))"," aims=roofs.map((_,j)=>eventsList.filter(e=>e.j===j).sort((p,q)=>p.a-q.a));setupHorde()")
r("L===10&&!plane&&i===5&&a>8&&a<16","L===10&&!plane&&r.slot==='C+'&&a>8&&a<16")
r("const secs=[0,22,25,34,26,27,36,28,27,38,29,31,42,35]","const secs=[0,22,25,34,26,27,36,28,27,38,29,31,42,35]")
fn('foundation',"function foundation(){\n if(L>=7){push(centre,Y,0,(breadth+103)/658,(445+L*12)/552);const o=shield;shield*=L===7?1:1;dome();shield=o;pop()}\n return fortress()\n}")
# --- one level = card, building, fight
fn('sequence',"""function sequence(l,f){
 if(now!==l){now=l;setup(l);for(const k in bank)if(+k!==l&&+k<14&&abs(+k-l)>1)delete bank[k]}
 F=f;T=f/60-PRE[l];c=ctx
 count=old;if(L===1)count=1;else for(let k=0;k<NEWS[L].length;k++)if(T>newAt(k)+.6)count++
 active=eventsList.filter(e=>e.end>T-1.45&&e.end<T+6.3)
 charge=clamp(.97-.08*(.5+.5*sin(T*1.13))-.74*([1,2,4,7,10,11].includes(L)?move(total-6,total-3):0)-.85*(L===8?1-move(5,7):L===12?pulse(2,5,26,31):0),.04,1)
 const zz=FARZ();let foc=[3,6,9,12].includes(L)?0:pulse(2,6,8,12)*.5
 if(L===11)foc+=1.48*pulse(9,12,16,18)
 if(L===13)foc+=pulse(21,23,25,28)
 let z=zz+.17*foc+.02*sin(.43*T)+.03*move(total-5,total)
 cam={x:960+(isBoss()?0:(centre-960)*min(1,foc))+(L===11&&T>8?237*min(1,foc):0)+(L===1?-20:0),y:540+249*(z-1),z}
 // the camera leans in on every part as it lands
 for(const [k,n] of NEWS[L].entries()){const t0=newAt(k),w=E(t0,t0+.55)*(1-E(t0+1.95,t0+2.45)),b=n[3],s=fortS(),bx=centre+(b[0]+b[2]/2)*s,by=Y+(b[1]+b[3]/2)*s,zm=min(1.75,L<3?1.62:760/max(260,b[2]*s*1.6+140));if(w>0&&zm>z){const lo=n[4];cam.z=mix(cam.z,lo?2.05:zm,w*(lo?1:.8));cam.x=mix(cam.x,bx,w*(lo?.9:.72));cam.y=min(mix(cam.y,by-(lo?0:70/zm),w*(lo?.9:.72)),1168-540/cam.z)}}
 z=cam.z
 pose={x:centre,y:Y,s:breadth/370,a:0};jetForce=0;shield=L===7?charge*E(newAt(0)+1,newAt(1)+1.6)*(1-.0):charge*(L===12?move(27,32):.86)
 night=[0,.03,.08,.2,.09,.07,.24,.05,.5,.22,.12,.18,.13,.2][L]-(L===8?.3*move(6,8):0)+(L===12?.8*pulse(2.7,6,26,31):0)
 world()
 let qu=shake(total-4.93,14)+shake(total-3.2,7)+(L===13?sin(F)*5*move(13,23):0)+thud()
 for(let k=0;k<NEWS[L].length;k++)qu+=shake(newAt(k)+.72,L===13?3:9)
 push(960+sin(F*3.9)*qu+handX(),540+cos(F*4.7)*qu+handY(),handA(),z*1.008);c.translate(-cam.x,-cam.y)
 surface()
 if(isBoss())drawBoss()
 drawHorde(false)
 let sus=suspension();push(0,sus);let muzzles=foundation();pop();muzzles=muzzles.map(([x,y])=>[x,y+sus])
 mz=g=>muzzles[roofs.findIndex(r=>r.g===g)]||muzzles.at(-1)
 drawHorde(true);hordeShots()
 if(L===11)dockside()
 if(T>-PRE[l]+2)for(let i of vehicles)jet(i,...planeAt(i,T))
 fight(muzzles)
 const dig=()=>{push(centre,Y+sus,0,fortS());underground();pop()},late2=[5,6,7,9,10,11].includes(L)
 if(L>2&&!late2)dig()
 situation(muzzles)
 if(late2)dig()
 pop();frameHUD();newsBanner();levelCard(l,T+PRE[l],titles[L],NEWS[L].map(n=>n[0]))
 if(T>total-.3)wipe(move(total-.3,total-.02))
}
let mz=()=>[0,0]""")
i=s.index("function frameHUD(){");j=s.index(" if(isBoss()&&T>2&&T<=total-3.9){",i)
s=s[:i]+"function frameHUD(){\n if(T>-PRE[L]+2.5)scoreBoard(L,titles[L],count,killsNow(),charge)\n"+s[j:]
i=s.index(" if(L>1&&T>=buildtime-.5&&T<buildtime+2.65){");j=s.index("\n }\n",i)+3;s=s[:i]+s[j:]
# --- the story beats, moved to the new ground plan
r("pattern(16,m.at(-1)[0],Y,1442,Y,q/.6,1.17)","pattern(16,mz(16)[0]+40,Y,1500,Y,q/.6,1.17)")
r("pattern(15,...m[0],x,y,(T-9.64-j*.31)/.54,.77)","pattern(0,...mz(0),x,y,(T-9.64-j*.31)/.54,.77)")
r("magnet(a,[m[2]])","magnet(a,[mz(5)])");r("magnet(15.7,m);magnet(19.35,m);magnet(23.31,m)","magnet(15.7,[mz(5)]);magnet(19.35,[mz(5)]);magnet(23.31,[mz(5)])")
r("let x=1834-426*move(1.27,8)","let x=2050-440*move(1.27,8)")
r("blast(1304,744,T-8,128)","blast(centre+385*fortS(),716,T-8,128)");r("chunk(1338+sin(j*23)*55,","chunk(1478+sin(j*23)*48,");r("sparks(1299,823,T,18,.83,true)","sparks(centre+385*fortS(),823,T,18,.83,true)");r("pattern(5,...m.at(-1),1443,778,","pattern(5,...mz(5),1640,778,")
r("enemy(14,1720-414*move(32.5,34),812,237,-1);blast(1261,787,T-34,123);if(T>34)sparks(1250,819,T,22,1)","enemy(14,1720-470*move(32.5,34),812,237,-1);blast(1130,787,T-34,123);if(T>34)sparks(1120,819,T,22,1)")
r("x=centre+233*cos(4.8*j),y=Y+min(a,0)*369","x=centre+(j%2?1:-1)*(452+46*(j%3)),y=Y+min(a,0)*369")
r(" for(let d of [-1,1]){\n  let x=centre+d*574\n  truss(x,867,x,516,32)"," for(let d of [-1,1]){\n  let x=centre+d*640\n  truss(x,867,x,516,32)")
r("let w=centre+d*574-158*d-mix","let w=centre+d*640-158*d-mix")
r("x=centre+(j===0?-1:1)*427;push(x,814,","x=centre+(j===0?-1:1)*427*fortS();push(x,Y-96,")
r("  let x=centre+d*640\n  truss(x,867,x,516,32)","  const tk=T-newAt(d<0?0:1)-.1;if(tk<0)continue\n  push(0,-900*(1-sat(tk/.62))**1.6);let x=centre+d*640\n  truss(x,867,x,516,32)")
r("wire(x,480,x-d*161,506,6,K,3);lampLED(x,491,hot)\n","wire(x,480,x-d*161,506,6,K,3);lampLED(x,491,hot);pop();if(tk>.62&&tk<1.4)for(let i=0;i<10;i++){const e=1-exp(-4*(tk-.62));puff(x+(i%2?1:-1)*(20+90*rand(i))*e,870-20*rand(i+3)*e,30+60*e,i,.7*(1.4-tk)/.78)}\n")
r("  metal(x-34,507,68,39,tangerine);if(count>=24)","  metal(x-34,507,68,39,tangerine);")
r('push(centre-286,729,0,q||.001)','push(centre-470,520,0,.8*q||.001)')
# --- skies
r("grad(-30,-90,960,1307,...(l?['#0e113c','#402e88','#a94d9d','#ff9788','#ffe9b7']:['#292e8a','#8066d7','#e392bd','#ffbc9f','#fff7d9']))","grad(-30,-90,960,1307,...(l?['#0e113c','#402e88','#a94d9d','#ff9788','#ffe9b7']:L<14&&SKY[L]?SKY[L][0]:['#292e8a','#8066d7','#e392bd','#ffbc9f','#fff7d9']))")
r(":['#5e53a9','#947bee','#7170da','#9674f4','#57489d'])),'#ebcbff',3)",":L<14&&SKY[L]?SKY[L][1]:['#5e53a9','#947bee','#7170da','#9674f4','#57489d'])),'#ebcbff',3)")
r("   rings(true)\n","   const hoop=!(L<14&&SKY[L]&&!SKY[L][2]);if(hoop)rings(true)\n");r("   rings(false);pop()\n","   if(hoop)rings(false);pop()\n")
r("  },-1120,-615)\n","   if(L<14&&SKY[L]&&!SKY[L][2])for(let i=0;i<22;i++){const a=rand(i*5+L)*TAU,q=R*.86*sqrt(rand(i*9+L)),z=8+38*rand(i*3+L)**2,x=q*cos(a),y=q*sin(a);dot(x,y,z,'#1a103a2e',null,0,z*.86);dot(x+z*.12,y+z*.14,z*.8,'#ffffff24',null,0,z*.68)}\n  },-1120,-615)\n",1)
s=s.replace("  },-300,590)\n  b.ground=cache(","   if(L<14&&SKY[L]){c.globalCompositeOperation='source-atop';box(-300,590,2490,591,SKY[L][3])}\n  },-300,590)\n  b.ground=cache(",1)
i=s.index("  b.ground=cache(");j=s.index("  },-300,590)\n }\n",i);s=s[:j]+"   if(L<14&&SKY[L]){c.globalCompositeOperation='source-atop';box(-300,590,2490,591,SKY[L][3])}\n"+s[j:]
# --- the flying levels keep the same fort
fn('station','''function station(){
 push(pose.x,pose.y,pose.a,pose.s)
 dome()
 legs();flyHull();railRoad()
 plate(-660,-14,1320,23);stripe(-645,-10,1290,10)
 for(let x=-600;x<=600;x+=120)lampLED(x,5,jetForce>.5?teal:gold,4)
 let mast=-488-48*(move(.26,3.43))
 line(-3,-238,-3,mast,edge,7);line(-3,-238,-3,mast,ice,3);lampLED(-3,mast,hot,5.7)
 for(const d of [-1,1]){line(d*574,-130,d*574,-298,K,6);line(d*574,-130,d*574,-298,ice,2.2);lampLED(d*574,-299,hot,6)}
 fortSolid();spire();fortKeep();riders()
 if(!late()&&T<5||late()&&T<5.22)sparks(78,-183,T,15,.58,true)
 extraKit();pop();let points=batteries();push(pose.x,pose.y,pose.a,pose.s);wingCable();pop();return points
}''')
r("const hardpoints=[[-157,-230],[-302,-196],[-461,-165],[157,-230],[302,-196],[461,-165]]","const hardpoints=[[-262,-82],[-385,-174],[-575,-137],[262,-82],[385,-174],[575,-137]]")
r("  if(tall>23){","  if(false){")
r("  wall(-77,11,154,13);for(let a of [-67,67])lampLED(a,17,age<.22?gold:charge>.1?teal:hot,3.2)\n","  for(let a of [-60,60])lampLED(a,9,age<.22?gold:charge>.1?teal:hot,3.2)\n")
r("h=31*b+(i===0||abs(i)===1?111:0)","h=(i===0||abs(i)===1?31+200*(late()?1:move(1.2,5.4)):31*b)")
r("project(226*j,abs(j)===2?58:164)","project(226*j,abs(j)===2?58:258)")
r("truss(-266,-189,-266,by,31)","truss(-266,-70,-266,by,31)")
r(" for(let d of [-1]){\n  push(d*362,-103,0,d,1)"," for(let d of []){\n  push(d*362,-103,0,d,1)")
i=s.index("function l16")if "function l16" in s else 0
r("function service(t){return hitPlan[L].find(","function service(t){return(hitPlan[L]||[]).find(")
r(" pose.x=centre-81;pose.s=1\n push(pose.x,Y,0,1,.93);bayBack();pop()\n"," pose.x=centre;pose.s=fortS()\n")
r("u=centre+356,v=Y-81","u=centre+402,v=Y-81")
r("x=mix(x,centre+356,k)","x=mix(x,centre+402,k)")
r("else dot(pose.x,1012,(330+min(4,L)*93)*.55,'#1a1d4478',null,0,19)","")
r(" if(!hide)hud()"," if(!hide){hud();levelCard(l,T,l===14?'ECLIPSE REAPER':'MOON DEVOURER',[]);if(l===14&&T>79.7)wipe(move(79.7,79.98))}")
r(" for(let a of [2.03,4.2,6.22,8.21,10.55]){"," if(t>11.68)wipe(E(11.68,11.98,t))\n for(let a of [2.03,4.2,6.22,8.21,10.55]){")
i=s.index("  if(n===1){\n    push(960,800,0,1.37)");j=s.index("  }else{\n    pose={x:946",i)
s=s[:i]+'''  if(n===1){
    push(960,800,0,1.6);stamp('keepS',290,170,keep1Art(230));pole('us',-104,-112,80,50);turret(0,0,-112,132,t%.62,-.16+.12*sin(t*6));pop()
  }else if(n===9){
    push(960,800,0,.98);const l9=L;L=9;fortSolid(530,false);fortKeep();push(-66,-216);truss(0,0,0,-122,20);dish(0,-138,1);pop()
    for(const [q,x,y,,g] of SLOTS)if(q!=='E+'){push(x,-(q==='A'?216:y),0,x<0?-1:1,1);turret(g,0,0,q==='A'?126:104,9,.1*sin(t*2+x));pop()}
    line(0,-216,0,-400,K,6);for(const d of [-1,1]){line(d*600,0,d*600,-250,K,6);wire(0,-400,d*600,-250,26,K,3)}
    for(let i=-8;i<=8;i++){const u=abs(i/8.5);box(i*70-20,mix(-400,-250,u)+26*2*u*(1-u)+4,40,26,K)}
    L=l9;pop()
'''+s[j:]
s=re.sub(r"flash\(1023\+238\*cos\(a\),516\+238\*sin\(a\),a,2\.04\);trail\(1023\+\(247\+282\*p\)\*cos\(a\),516\+\(247\+282\*p\)\*sin\(a\),1023\+\(312\+282\*p\)\*cos\(a\),516\+\(312\+282\*p\)\*sin\(a\),6,gold\)","flash(905+165*cos(a),520+165*sin(a),a,1.6);trail(905+(190+282*p)*cos(a),520+(190+282*p)*sin(a),905+(255+282*p)*cos(a),520+(255+282*p)*sin(a),6,gold)",s)
import os,json
if os.path.exists('kb.json'):r("KILLBASE=[]","KILLBASE="+open('kb.json').read().strip())
open('/home/claude/kho/src/moon/film.js','w').write(s);print(len(s))
