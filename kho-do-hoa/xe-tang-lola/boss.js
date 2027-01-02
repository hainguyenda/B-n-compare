// ===================== Two of the four bosses =====================
// THE SINKER: the field itself. set 0..1 how far it has turned to stone: [hand, arm, head, belly]
const MUD=['#b08a5c','#7c5a3e','#4a3430'],STONE=['#e4e1d6','#aeaaa0','#716e6a']
function sinker(x,y,o={}){const S=o.set||[0,0,0,0],br=(1-S[2])*6*sin(T*2),M=i=>mix3(MUD,STONE,S[i]),J=o.jaw||0,rim=S[2]>.5?null:'#d8c07a'
 const drip=(u,v,w,l,i)=>{const M3=M(3)[2];nib([u-w*1.7,v-6,u-w*.5,v+9,u+w*.9,v+4,u+w*1.8,v-9],9,M3,.1);nib([u-w*.7,v+22,u+w*.3,v+30,u+w*1.2,v+22],6,M3,.1)}
 const h=o.near||[-560,-400],hand2=()=>{push(h[0],h[1],o.grip??0);const g=o.close??1
 cel([-30,-74,56,-70,84,0,58,80,-24,84,-50,10],M(0),{ink:7,sh:22,hi:10,r:30});for(let i=0;i<4;i++){const v=-62+i*42;cel([-10,v-20,-84*g-10,v-24,-120*g-4,v-4,-98*g,v+17,0,v+18],M(0),{ink:6,sh:9,hi:5,r:16})}cel([20,-70,-18,-112,-64,-116,-70,-92,-30,-74,0,-40],M(0),{ink:6,sh:9,hi:5,r:16});if(S[0]>.3)crk([30,-50,10,-10,36,30,14,70],9*S[0]);pop()}
 push(x,y,0,o.d||1,1);if(o.only==='hand'){hand2();pop();return}
 // far arm lies on the mud
 {const h=o.far||[330,-70],e=limb(210,-250,h[0],h[1],190,190,[.6,-1],[66,56,46],M(1),{ink:7});push(h[0],h[1],0);for(let i=-1;i<3;i++)cel([-30+i*30,-30,-4+i*30,-34,6+i*34,34,-18+i*32,40],M(0),{ink:5,sh:9,hi:5,r:12});cel([-60,-44,50,-46,62,0,-56,8],M(0),{ink:6,sh:14,hi:7,r:22});pop()}
 // belly
 cel([-330,80,-322,-120,-230,-290,-60,-360,130,-340,270,-240,340,-90,350,80],M(3),{ink:8,sh:46,hi:20,r:60,sm:.9,rim,over(){for(let i=0;i<9;i++)dot(-240+i*62,-90+50*rand(i)-60*(i%3),22+10*rand(i+3),M(3)[2]+'99',null,0,14);if(S[3]>.1)for(let i=0;i<5;i++)crk([-200+i*100,-250+20*i,-180+i*96,-180,-210+i*104,-110,-180+i*100,-40],9*S[3])}})
 for(let i=0;i<7;i++)drip(-250+i*84,-130-40*(i%2),20,46,i)
 // head
 push(-20,-400+br,(o.nod||0)+(1-S[2])*.03*sin(T*1.4))
 cel([-200,70,-226,-40,-170,-160,-40,-206,110,-190,206,-100,224,20,180,96,0,120],M(2),{ink:8,sh:40,hi:18,r:60,sm:.9,rim,over(){if(S[2]>.1)for(const P of [[-120,-180,-96,-120,-130,-70,-110,-20],[90,-186,76,-130,110,-90],[170,-60,140,-20,160,30]])crk(P,10*S[2])}})
 // reeds and one old helmet grow on it
 for(let i=0;i<9;i++){const u=-120+i*28,q=(1-S[2])*.1*sin(T*2+i);push(u,-184+abs(u)*.12,q+(i-4)*.07);curve([0,10,3,-50,-4,-100-30*rand(i)],K,9);curve([0,10,3,-50,-4,-100-30*rand(i)],mixc('#6f9a4a','#8c8b80',S[2]),5);if(i%3===1)box(-10,-128-30*rand(i),13,38,mixc('#7a4a2a','#8c8b80',S[2]),K,3,6);pop()}
 // brow, eyes
 const ld=S[2]>.5?.3:o.lid??.25;look2(-72,-52,38,44,{col:S[2]>.55?['#d8d6cc','#b4b1a6','#8a877e']:['#f8ffb0','#d6e03a','#7a8a1a'],look:o.look||[-.6,.1],lid:ld,tl:.3,skin:M(2)[1],pu:.32,glow:S[2]>.5?0:.5});look2(62,-50,46,50,{col:S[2]>.55?['#d8d6cc','#b4b1a6','#8a877e']:['#f8ffb0','#d6e03a','#7a8a1a'],look:o.look||[-.6,.1],lid:ld,tl:-.3,skin:M(2)[1],pu:.32,glow:S[2]>.5?0:.5})
 cel([-136,-106,-24,-78,-20,-54,-130,-76],M(2),{ink:5,sh:8,hi:5,r:14});cel([10,-80,130,-112,128,-78,14,-54],M(2),{ink:5,sh:8,hi:5,r:14})
 // the mouth: wide, with roots for teeth
 const m=20+96*J;cel([-150,24,0,2,160,22,148,40+m*.6,70,52+m,-60,54+m,-138,42+m*.6],['#5a2a2c','#331419','#1c0a12'],{ink:7,sh:0,hi:0,r:30});for(let i=0;i<6;i++){const u=-122+i*46;cel([u,16,u+30,14,u+17,44+10*rand(i)],mix3(SA,STONE,S[2]),{ink:4,sh:5,hi:3,r:4})}for(let i=0;i<5;i++){const u=-96+i*44;cel([u,48+m,u+30,48+m,u+13,16+m-10*rand(i+4)],mix3(SA,STONE,S[2]),{ink:4,sh:5,hi:3,r:4})}
 o.mouth?.();pop()
 // near arm, and the hand that holds on
 limb(-190,-240,h[0]+46,h[1]+30,300,250,[-.3,-1],[84,66,52],M(1),{ink:8});pop()}
// ---------- THE SCRAPPER: Yard 13 got up and walked ----------
const SR=['#eaa05e','#b0592f','#652c26'],SB=['#ffd76a','#e0922a','#8f4e1e']
// the grab: hangs from (0,0), open 0..1. It has a lamp of its own
function grab(x,y,o={}){const p=o.open??.6,s=o.s||1;push(x,y,o.a||0,s);if(o.lamp){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.34*o.lamp;const col=o.col||'#ffd24a';poly([-20,70,20,70,150,480,-150,480],vert(70,410,col,col+'00'));c.restore()}
 cel([-46,0,-58,42,-40,74,40,74,58,42,46,0],SB,{ink:6,sh:13,hi:7,r:8});hazard(-44,30,88,17,15);dot(0,12,13,'#2a1a1c',K,4);dot(0,12,8,o.col||'#ffd24a');lite(0,12,60,o.col||'#ffd24a',.7)
 for(const d of [-1,1]){push(d*36,66,-d*(.16+.95*p));push(0,0,0,d,1);cel([-14,-10,20,-12,66,40,76,104,44,168,20,176,40,104,26,54,-10,24],ST,{ink:6,sh:12,hi:7,r:9});cel([24,172,48,158,38,196],CO,{ink:4,sh:5,hi:3,r:3});dot(0,0,11,SD[1],K,4);pop();pop()}
 push(0,70,0,1,1);cel([-15,-8,15,-8,19,70*(1-.3*p),0,112*(1-.3*p),-19,70*(1-.3*p)],ST,{ink:6,sh:10,hi:6,r:8});pop();pop()}
// a lattice beam between two points
function beam(x,y,u,v,w,t=SB){const l=hypot(u-x,v-y),a=atan2(v-y,u-x);push(x,y,a);for(const s of [-1,1]){line(0,s*w/2,l,s*w*.36,K,17);}const n=max(3,round(l/70));for(let i=0;i<n;i++){const p=l*i/n,q=l*(i+1)/n;line(p,-w/2,q,w*.4,K,11);line(p,-w/2,q,w*.4,t[2],6);line(p,w/2,q,-w*.4,K,11);line(p,w/2,q,-w*.4,t[2],6)}for(const s of [-1,1]){line(0,s*w/2,l,s*w*.36,t[1],9);line(0,s*w/2-2,l,s*w*.36-2,t[0],3)}pop()}
const cable=(x,y,u,v,w=7)=>{line(x,y,u,v,K,w+6);line(x,y,u,v,'#5a606a',w);line(x-1,y,u-1,v,'#98a0aa',w*.3)}
const jointB=(x,y,r)=>{dot(x,y,r,SB[1],K,7);dot(x-r*.15,y-r*.2,r*.55,SB[0]);dot(x,y,r*.34,SD[1],K,4)}
// faces left. o: look, brow (-1 puzzled .. 1 angry), jaw 0..1 (crusher), claw [x,y,open] in the world, tagged 0..1, walk phase, head [dx,dy,a]
function scrapper(x,y,o={}){const wk=o.walk||0,lk=o.look||[-.5,.1],bw=o.brow??.8,J=o.jaw||0,hd=o.head||[0,0,0],q=o.sq||1;push(x,y,o.tilt||0,2-q>1?1+(1-q)*.25:1,q);const bob=6*abs(sin(wk))
 dot(0,8,620,'#0f0a2e77',null,0,28)
 // legs: hydraulic, each foot is an old hull
 const leg=(u,i,far)=>{const s=sin(wk+i*PI/2),f=[u+50*s,-34-60*max(0,cos(wk+i*PI/2))];limb(u*.72,-330-bob,f[0],f[1]-30,190,180,[u<0?-1:1,-.2],[60,46,36],far?SD:SR,{ink:7,leg:1});push(f[0],f[1]+34);cel([-112,0,-124,-36,-88,-74,70,-78,116,-44,108,0],far?SD:OD,{ink:7,sh:18,hi:8,r:12});for(let j=0;j<4;j++)dot(-76+j*50,-16,17,SD[1],K,4);pop()};leg(-250,2,1);leg(330,0,1)
 push(0,-bob)
 // the heap on its back
 wreck(0,150,-740,1.25,-1,1,-.5);wreck(3,330,-690,1.5,1,0,-.3);wreck(2,40,-760,1.2,1,2,.24);wreck(4,420,-640,1.4,1,1,.3);wreck(1,260,-850,1.2,-1,0,.7)
 // the far beam of the arm
 const sh=[170,-760],cl=o.claw||[-760,-900,.5],C=[cl[0]-x,cl[1]-y+bob],el=o.elbow||[-60,-1370],tp=o.tip||[C[0],min(-1180,C[1]-170)]
 beam(...sh,...el,86);jointB(...sh,54)
 // body: a press with an open mouth
 cel([-420,-250,-450,-420,-400,-690,-340,-730,400,-730,452,-650,470,-400,430,-250],SR,{ink:9,sh:50,hi:20,r:26,in(){poly([-440,-420,-250,-730,-90,-730,-290,-250,-420,-250],'#9a4a2a')},over(){for(const u of [-360,330,400])streak(u,-700,170,18);seam([-430,-470,-330,-462]);seam([330,-470,460,-462])}})
 rivets(rowR(-390,-706,380,-706,18),6);label('YARD 13',10,-684,46,'#ffe9b0','#652c26',9,'center',F1)
 // the press chamber with its two plates
 box(-300,-648,610,330,SD[1],K,9,14);c.save();c.beginPath();c.roundRect(-284,-632,578,298,8);c.clip();box(-284,-632,578,298,vert(-632,298,'#1a0f18','#4a1f22'));lite(5,-360,300,'#ff6a2a',.5);for(let i=0;i<9;i++)poly([-280+i*66,-334,-250+i*66,-372-20*rand(i),-214+i*66,-334],'#6d4a42',K,3);o.inside?.()
 for(const d of [-1,1]){push(5+d*mix(292,26,J),-483,0,d,1);box(0,-160,330,320,SB[1],K,7);hazard(0,-160,44,320,30);for(let i=0;i<5;i++)cel([2,-140+i*60,-40,-118+i*60,2,-96+i*60],CO,{ink:5,sh:6,hi:4,r:4});pop()}c.restore()
 for(const [u,v] of [[-340,-590],[-340,-400],[350,-590],[350,-400]]){dot(u,v,21,SB[1],K,6);line(u-10,v,u+10,v,K,5)}
 // the head: the operator's cabin of the old crane, with two lamps for eyes
 push(-260+hd[0],-770+hd[1],hd[2]);beam(30,60,10,-50,84);cel([-190,-20,-206,-150,-160,-232,120,-236,160,-170,150,-16],SB,{ink:9,sh:32,hi:14,r:24,over(){streak(-150,-200,70,12);streak(110,-200,80,13)}})
 const eye=(u,v,r)=>{dot(u,v,r+15,SD[1],K,7);look2(u,v,r,r,{col:o.dead?['#c8c4b8','#8a867e','#5a5854']:['#fff6c0','#ff9a2e','#c8321a'],look:lk,lid:o.lid??.1,skin:SD[1],pu:.3,glow:o.dead?0:.7});push(u,v-r*.95,(u<-60?1:-1)*.34*bw);box(-r-20,-15,2*r+40,26,SR[1],K,6,5);box(-r-20,-15,2*r+40,9,SR[0]);pop()};eye(-118,-112,44);eye(30,-116,54)
 cel([-176,-40,110,-44,124,-4,-160,0],SD,{ink:6,sh:9,hi:5,r:6});for(let i=0;i<8;i++)box(-150+i*33,-34,18,26,'#1c141a',K,3,2);box(-120,-262,26,32,RE[1],K,5,5);lite(-107,-250,110,'#ff5a3a',.5+.5*sin(T*9));for(const u of [70,110])line(u,-236,u+14,-310,K,9)
 if(o.tagged)tag(-44,-186,-.08,1.9*(1+.5*(1-sat(o.tagged))),{str:0});o.brow2?.();pop()
 // near legs, and the arm in front
 leg(-330,0);leg(250,2);beam(...el,...tp,64);jointB(...el,44);jointB(...tp,24);cable(tp[0],tp[1],C[0],C[1]);grab(C[0],C[1],{open:cl[2],s:cl[3]||1.5,a:cl[4]||0,lamp:o.lamp??.5,col:o.lampc})
 pop();pop()}
// what is left of it: one neat cube
function cube(x,y,a=0,o={}){push(x,y,a);cel([-150,0,-156,-150,-140,-262,140,-266,154,-140,148,0],SR,{ink:8,sh:34,hi:14,r:16,in(){poly([-156,-150,-60,-266,20,-266,-50,0,-150,0],SB[1]);poly([60,-266,154,-250,154,-120,90,-80],OD[1]);poly([-20,0,40,-90,110,-60,120,0],SD[1])},over(){for(const P of [[-150,-90,-60,-110,20,-70,150,-100],[-60,-266,-40,-180,-80,-110],[60,-266,70,-170,40,-90,60,0]])seam(P,6);streak(-100,-230,70,12)}});for(const [u,v,r] of [[-62,-150,32],[40,-158,38]]){dot(u,v,r+10,SD[1],K,6);dot(u,v,r,'#ffe9a0',K,4);const P=[];for(let i=0;i<15;i++){const q=i*.95+T*4*(u<0?1:-1),z=i*r*.055;P.push(u+z*cos(q),v+z*sin(q))}pathL(P,K,4)}dot(-110,-46,26,'#2b2e36',K,5);dot(-110,-46,12,SD[1],K,3);hazard(-30,-60,90,24,16);tag(-10,-230,.06,1.1,{str:0});pop()}
