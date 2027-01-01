// ===================== The demo: Level 1, the Level 8 crisis, Level MAX =====================
// at(t) positions are plain functions of time, so any frame can be drawn on its own (seek, export, stills).
const hitT=(a,b,t0,t1)=>{for(let t=t0;t<t1;t+=1/240)if(a(t)>=b(t))return t;return null} // first moment front a reaches b
// ---------- LEVEL 1 · ONE FREE CART ----------
const A={jpX:t=>t<3.2?kv([[0,-760],[1.4,-176],[2.75,-176],[3.2,-44]],t):A.cart(t)+16,jpY:t=>t<2.75?0:t<3.2?-150*sin(PI*(t-2.75)/.45)-78*sat((t-2.75)/.45):-78,
 cart:t=>lin([[0,-60],[3.8,-60],[4.6,70],[5.4,330],[6.4,760],[7.4,1240],[8.2,1660]],t)}
A.front=t=>A.cart(t)+118
const AZ=[{id:1,kind:'vest',t0:2.5,xs:[[2.5,760],[9,110]]},{id:2,kind:'shopper',t0:3.1,xs:[[3.1,780],[9,170]]},{id:3,kind:'courier',t0:3.7,xs:[[3.7,790],[9,240]]},{id:4,kind:'vest',t0:5.2,xs:[[5.2,800],[9,420]]}]
AZ.forEach((z,i)=>{const tt=hitT(A.front,t=>lin(z.xs,t)-18,z.t0,8.2);if(tt)z.fall={t:tt,by:'cart',vx:360+40*i,vy:-560-60*(i%2),spin:7+i}})
// ---------- LEVEL 8 · HOOKJAW ----------
const B={tk:t=>180*t+30*E(3.9,4.3,t),hx:t=>kv([[0,-1750],[2.6,-560],[3.35,-405],[3.6,-362],[4.6,-330],[5.6,-430],[8.5,-960]],t)}
B.cvAtt=t=>B.tk(t)-526;B.cvHook=t=>B.hx(t)+482
B.cv=t=>t<3.9?B.cvAtt(t):mix(B.cvAtt(t),B.cvHook(t),E(3.9,4.25,t))
B.eye=t=>[B.cv(t)-110,-178]
B.tip=t=>{const hx=B.hx(t),rest=[hx+180,-600],wind=[hx+60,-660];if(t<2.9)return rest;if(t<3.1)return[mix(rest[0],wind[0],E(2.9,3.1,t)),mix(rest[1],wind[1],E(2.9,3.1,t))];if(t<3.35){const e=B.eye(t),u=sat((t-3.1)/.25)**2;return[mix(wind[0],e[0],u),mix(wind[1],e[1],u)]}return B.eye(t)}
const BZ=[{id:11,kind:'tow',t0:0,y:-150,rel:t=>B.tk(t),xs:[[0,292],[9,292]],walk:0},{id:12,kind:'courier',t0:0,y:-110,rel:t=>B.tk(t),xs:[[0,-180],[9,-180]],walk:0,d:1},
 {id:13,kind:'tow',t0:3.5,xs:[[3.5,1750],[10,1360]]},{id:14,kind:'vest',t0:4.2,xs:[[4.2,1950],[10,1590]]}]
BZ[0].fall={t:1.05,by:'blow',vx:520,vy:-420,spin:8};BZ[1].fall={t:1.7,by:'blow',vx:-200,vy:-520,spin:-7}
BZ.slice(2).forEach((z,i)=>{const tt=hitT(t=>B.tk(t)+298,t=>lin(z.xs,t)-16,z.t0,8.5);if(tt)z.fall={t:tt,by:'plough',vx:420,vy:-420,spin:7}})
// ---------- LEVEL MAX · THE CART COLOSSUS ----------
const C={cx:t=>kv([[0,1000],[2.0,1000],[2.5,860],[3.0,760]],t),rise:t=>kv([[0,0],[.2,0],[1.8,1]],t),lift:t=>kv([[4.0,0],[5.6,1]],t),ap:t=>sat((t-6.1)/1.9),
 swing:t=>[kv([[0,0],[3.0,0],[3.3,-.9],[3.55,.55],[4.2,.5],[5,0]],t),kv([[0,0],[2,.2],[3,-.2],[6,.1]],t)]}
const CZ=[{id:21,kind:'junk',t0:0,xs:[[0,520],[3,470]]},{id:22,kind:'junk',t0:0,xs:[[0,640],[3,600]]}]
CZ[0].fall={t:.7,by:'blow',vx:240,vy:-520,spin:7};CZ[1].fall={t:1.25,by:'blow',vx:260,vy:-480,spin:6}
const DEMOFLAGS=ALL.slice()
const LV=[
 {num:'1',title:'ONE FREE CART',dur:8.2,pal:'dusk',ground:'lot',news:['jp'],Z:AZ,
  cam:t=>{const z=t<1.5?kv([[0,1.5],[1.5,1.9]],t):t<3?kv([[1.5,1.9],[1.9,3.4],[2.6,3.4],[3.0,1.7]],t):1.7,x=t<1.5?kv([[0,-520],[1.5,-200]],t):t<3?kv([[1.5,-200],[1.9,-150],[2.6,-150],[3.0,-20]],t):mix(-20,A.cart(t)+260,E(3.0,4.4,t)),y=t<3&&t>1.5?kv([[1.5,-260/1.9],[1.9,-122],[2.6,-122],[3,-270/1.7]],t):-270/z;return[x,y,z]},
  back:t=>{lamppost(-600,1);martFront(360,820,E(2.3,2.8,t));lamppost(1400,F%90<80?1:.2);rack(-90,4)},
  main:t=>{ROLL=A.cart(t);const lk=1-E(2.55,2.85,t);const x=A.jpX(t),y=A.jpY(t),jp=()=>crew('jp',x,y,1,null,{run:t<1.4?1:0,mood:t>5.3&&t<6.4?3:0});if(t>=3.1)jp();trolley(A.cart(t),0,1,{locked:lk>0?lk:0,coin:t<1.9?0:t<2.55?(t-1.9)/.65:1,box:E(3.3,3.7,t),spin:A.cart(t)})
   if(t<3.1)jp();if(t>1.75&&t<2.6){push(x+18,y-44);dot(0,0,6,'#ffd84a',K,1.8);pop()}},
  spots:{jp:t=>[A.jpX(t),A.jpY(t)-44]},
  lines:[[1.2,'jp','Who leaves a coin in a cart?',1.9],[3.25,'jp','Mine now.',1.3],[6.9,'jp','Coin stays. Cart goes.',1.5]],
  warn:[[3.75,'ZOMBIE SHOPPERS!',0],[6.15,'STRIKE!',1]],
  sfx:[[1.95,'coin'],[2.6,'click'],[2.9,'hop'],[3.35,'card'],[3.8,'roll']]},
 {num:'8',title:'HOOKJAW',dur:8.5,pal:'grey',ground:'gravel',news:['mx','ph'],Z:BZ,boss:{name:'HOOKJAW',hp:[[2.2,1],[8.5,1]]},
  cam:t=>{const a=B.hx(t)-330,b=B.tk(t)+330,s=b-a,z0=clamp(1700/s,.52,.95),x0=(a+b)/2,x1=(B.cv(t)+B.tk(t)-250)/2,k=E(4.0,4.6,t)*(1-E(6.8,7.6,t)),z=mix(z0,.8,k),x=mix(x0,x1,k);return[x,-300-(1-z)*330,z]},
  back:t=>{for(let i=-6;i<8;i++){const wx=floor(B.tk(t)/700)*700+i*700,cols=[['#a8b8c8','#6a7a8a','#3a4656'],['#e8a07a','#b8604a','#6a2a22'],['#d8d0a0','#a89a6a','#5a5232']];for(let h=0;h<2+((i+9)%2);h++)wreck(wx+200*rand(i+40)+30*rand(i*3+h),-h*104,230,104,cols[((i+h)%3+3)%3],(rand(i*7+h)-.5)*.08,i)}fence(B.tk(t)-2400,B.tk(t)+2400)},
  main:t=>{ROLL=B.tk(t);const cv=B.cv(t),tilt=-.02*sin(PI*sat((t-3.9)/.4));
   caravan(cv,0,{who:['kr','br','fr','it'],mood:t>3.4?1:0,bar:t<3.9?1:0});if(t>=3.9){const q=E(3.9,4.2,t);line(cv+150,-52,cv+226-60*q,-52+30*q,K,8);line(cv+150,-52,cv+226-60*q,-52+30*q,'#5a5a66',4)}
   // the roof rail of the caravan, where the hook bites
   box(cv-150,-184,120,10,'#8a929a',K,3,4)
   hookjaw(B.hx(t),0,{tip:(p=>[p[0],p[1]-62])(B.tip(t)),jaw:t>2.2&&t<2.9?.6+.3*sin(T*20):.15,roll:B.hx(t),lid:t>3.3?.15:.35,brake:t>3.6&&t<4.8?1:0})
   tankMid(B.tk(t),0,{tilt,blow:max(pulse(.6,.75,1.0,1.1),pulse(1.2,1.35,1.6,1.7))})
   // Vietnam's tape across the gap
   if(t>4.2&&t<5.45){const tx=B.tk(t)-236,ty=-108;crew('vn',tx+10,-98,-1,null,{r:17,mood:2});line(tx,ty,cv+150,-100,K,14*(1-.5*E(4.2,5.4,t)));line(tx,ty,cv+150,-100,'#c8ccd4',9*(1-.5*E(4.2,5.4,t)))}
   if(t>=5.45&&t<6.2){const q=t-5.45;crew('vn',B.tk(t)-226,-98,-1,null,{r:17,mood:1});curve([B.tk(t)-236,-108,B.tk(t)-300-80*q,-90+60*q,B.tk(t)-340-100*q,-60+200*q*q],'#b8bcc4',5);curve([cv+150,-100,cv+200+60*q,-80+80*q,cv+230+60*q,-40+200*q*q],'#b8bcc4',5)}
   // the leaf blower puffs: rings that fly to the zombie they hit
   for(const [t0,z] of [[.75,BZ[0]],[1.35,BZ[1]]]){const q=(t-t0)/.3;if(q<0||q>1.25)continue;const n0=[B.tk(t)+208,-324],s=zState(z,t0+.3)||{x:0,y:0};const zx=lin(z.xs,t0+.3)+z.rel(t0+.3),zy=z.y-60;for(let k=0;k<3;k++){const u=sat(q-k*.12);if(u<=0||u>=1)continue;const X=mix(n0[0],zx,u),Y=mix(n0[1],zy,u);ring(X,Y,10+26*u,'#e8f8ff',5*(1-u)+1,8+20*u)}}},
  spots:{kr:t=>[B.cv(t)-90,-170],vn:t=>[B.tk(t)-226,-140],br:t=>[B.cv(t)-28,-170],us:t=>[B.tk(t)+110,-150],mx:t=>[B.tk(t),-250]},
  lines:[[2.45,'kr','Is that a tow truck?',1.5],[3.95,'kr','Uh... guys?',1.3],[4.55,'vn','Tape! More tape!',1.3],[6.5,'br','We\u2019ll wait here!',1.3],[7.3,'us','We\u2019re coming back!',1.2]],
  warn:[[5.6,'THEY TOOK THE CARAVAN!',0]],show:[],
  sfx:[[0,'engine'],[1.0,'blow'],[1.6,'blow'],[2.2,'beep'],[3.1,'swoosh'],[3.35,'clank'],[3.65,'screech'],[3.9,'snap'],[5.45,'twang'],[5.6,'alarm']]},
 {num:'MAX',title:'THE CART COLOSSUS',dur:9.5,pal:'junk',ground:'mud',news:[],Z:CZ,boss:{name:'THE CART COLOSSUS',hp:[[1.9,1],[6.05,1],[6.7,0],[9.5,0]]},
  cam:t=>kv([[0,[380,-520,.6]],[3.6,[330,-520,.6]],[4.4,[380,-560,.72]],[5.5,[560,-690,1.15]],[6.2,[560,-690,1.15]],[7.2,[300,-500,.6]],[9.5,[250,-480,.6]]],t),
  back:t=>{for(let i=0;i<6;i++)junkHill(-900+i*560,700,260+160*rand(i+3),i,PAL.junk);if(F%200<4)lite(1300,-900,600,'#c8b0ff',.4)},
  main:t=>{ROLL=t*30;const cx=C.cx(t),ap=C.ap(t);const lk=colossus(cx,0,{rise:C.rise(t),apart:ap,swing:C.swing(t),lid:kv([[0,1],[1.2,1],[1.6,.2]],t)})
   if(C.rise(t)<1){push(cx,0);junkHill(0,760,300,11,PAL.junk);pop()}
   tankMax(0,0,{lift:C.lift(t),crushed:t>3.55,flags:DEMOFLAGS,coin:t<5.6?1:t<6?(t-5.6)/.4:1,jpm:t>6.2?3:0})
   if(t>5.6&&t<6.05){const q=(t-5.6)/.45,fy=-230-C.lift(t)*470,a=[416,fy-126],b=lk.lock;push(mix(a[0],b[0],q),mix(a[1],b[1],q)-140*sin(PI*q),q*12);dot(0,0,9,'#ffd84a',K,2.4,9*abs(cos(q*12)));pop();lite(mix(a[0],b[0],q),mix(a[1],b[1],q)-140*sin(PI*q),50,'#fff2a0',.6)}
   if(t>6.0&&t<6.6){shock(lk.lock[0],lk.lock[1],t-6.0,520,'#fff2a0');burst(lk.lock[0],lk.lock[1],t-6.0,-PI/2,'#ffd84a',14,520,3,6)}
   if(t>3.5&&t<3.9)burst(560,-260,t-3.52,-PI/2,'#ffe08a',12,420,5,3)
   for(const [t0,z] of [[.4,CZ[0]],[.95,CZ[1]]]){const q=(t-t0)/.3;if(q<0||q>1.25)continue;const n0=[60+40+170,-420-28],zx=lin(z.xs,t0+.3),zy=-60;for(let k=0;k<3;k++){const u=sat(q-k*.12);if(u<=0||u>=1)continue;ring(mix(n0[0],zx,u),mix(n0[1],zy,u),10+26*u,'#e8f8ff',5*(1-u)+1,8+20*u)}}},
  spots:{jp:t=>[478,-230-C.lift(t)*470-64],gb:t=>[40,-470]},
  lines:[[4.0,'jp','Coin\u2019s still here.',1.6],[8.2,'gb','Thank you for shopping.',1.3]],
  warn:[[1.95,'IT\u2019S MADE OF CARTS!',0],[6.15,'CLICK!',1],[7.45,'FREE CARTS!',1]],shake:[[2.45,6],[2.95,8],[3.55,16],[6.0,10]],flashes:[6.0],
  sfx:[[0.4,'blow'],[.95,'blow'],[1.0,'rumble'],[1.6,'roar'],[2.45,'stomp'],[2.95,'stomp'],[3.55,'crash'],[4.0,'lift'],[5.65,'coin'],[6.0,'click'],[6.2,'rattle'],[7.45,'win']]}
]
