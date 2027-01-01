// ===================== The night shift that never went home: zombies of this mine =====================
// kinds: 0 digger with a lamp hat and a pick · 1 bearded one under a bucket, with a shovel · 2 long thin foreman with a lantern
//        3 rock zombie, a heap of stones · 4 crystal zombie, gems grow out of its back
const ZSK=['#9dbb9a','#c0a88a','#8fb0c0','#c6bf7c'],ZH=[98,96,140,146,104],ZS=.8
const GOAL={0:[94,-70],1:[94,-70],2:[116,-104],3:[126,-108],4:[96,-74]}
const ZCLOTH=[['#c8553a','#3f7a86','#b8862e','#6a5a9a'],['#8a5a34','#4f6e4a','#7a3f4a','#46617e'],['#2f4a5c','#5a3a4c','#2f4a5c','#5a3a4c'],['#8d8577','#7f8a92','#a08a6c','#8d8577'],['#7a4ab8','#2f9a98','#c04a9a','#7a4ab8']]
function zdraw(k,v,ph,pose){ // (0,0) = its feet, facing right
 const co=k===3?['#b3a58c','#9aa7b0','#c9ab7c','#b3a58c'][v&3]:k===4?['#b48ae0','#7ad8d0','#ec94d4','#b48ae0'][v&3]:ZSK[v&3],dk=lit(co,-.36),lt=lit(co,.3),a=ph*TAU,cloth=ZCLOTH[k][v&3],cd=lit(cloth,-.32)
 const is=p=>pose===p,up=is('climb')||is('grab')||is('daze'),run=is('run')||is('march'),shv=is('push'),swg=is('swing'),lgh=is('laugh')||is('cheer2'),sit=is('sit'),rst=is('rest'),rdy=is('ready'),hrt=is('hurt'),fall=is('fall'),hpp=is('hop'),ears=is('ears'),clb=is('climb'),hack=is('hack')
 const S3=k===3?1.34:k===2?1.1:1.02,hy=k===2?-106:k===3?-78:-72,hip=k===2?-50:-32
 const limbZ=(p,w,q)=>{curve(p,K,w+7,.6);curve(p,q,w,.6)}
 const stone=(x,y,r,sd,f=co)=>{const P=[];for(let i=0;i<7;i++){const b=i*TAU/7+rand(sd+i)*.4,z=r*(.86+.26*rand(sd*5+i));P.push(x+z*cos(b),y+z*.9*sin(b))}poly(P,f,K,4);poly([P[8],P[9],P[10],P[11],P[12],P[13],x,y],lit(f,.28));poly([P[0],P[1],P[2],P[3],P[4],P[5],x,y],lit(f,-.24))}
 const boot=(x,y,r=0)=>{push(x,y,r);if(k===3)stone(3,-5,13,v+3,dk);else if(k===4)poly([-11,4,-9,-12,4,-16,20,-4,18,4],dk,K,3.6);else{blob([-10,-16,6,-16,9,-9,21,-6,20,5,-11,5],'#4a3426',K,3.4,.4);line(-10,3,20,3,'#8a6a4a',3)}pop()}
 const paw=(x,y,r)=>{push(x,y,r);if(k===3)stone(4,0,13,v+9,lt);else if(k===4)for(const q of [-.5,0,.5])poly([0,-5,20*cos(q),20*sin(q),0,5],lt,K,3);else{dot(4,0,10.5,lt,K,3.4,9);for(const i of [-1,0,1]){line(9,i*5.4,18,i*7.4,K,8);line(9,i*5.4,17,i*7.4,lt,4)}}pop()}
 const tool=(x,y,r)=>{if(k===3||k===4)return;push(x,y,r);if(k===0){line(-16,0,42,0,K,11);line(-16,0,42,0,WL,5.6);curve([30,-36,46,-14,48,2,44,18,28,36],K,16,.6);curve([30,-36,46,-14,48,2,44,18,28,36],SV,8.6,.6)}else if(k===1){line(-18,0,36,0,K,11);line(-18,0,36,0,WL,5.6);blob([34,-13,52,-15,68,0,52,15,34,13],SK,K,3.8,.4)}else{line(0,0,0,22,K,4);poly([-11,22,11,22,9,48,-9,48],'#ffdf8a',K,3.6);box(-13,17,26,7,SK,K,3,2);box(-12,46,24,6,SK,K,3,2)}pop();if(k===2)lite(x+30*sin(-r),y+36,70,'#ffc85a',.5)}
 const head=(x,y,r,tl)=>{push(x,y,tl,r/30)
  if(k===4){gems(-16,8,58,4,[co,lt,dk],-2.5,1.5,v+2,3.6)}
  if(k===3){poly([-30,-20,-14,-38,16,-36,33,-18,36,12,22,32,-16,34,-34,12],co,K,4.8);poly([-30,-20,-14,-38,16,-36,2,-14],lit(co,.3));poly([36,12,22,32,-16,34,4,16],lit(co,-.24));pathL([-22,0,-12,8,-16,20],dk,3.6);blob([-34,-20,-22,-40,2,-44,20,-38,8,-32,-14,-28],'#7ab05a',K,3.4,.5)}
  else if(k===4){poly([-26,-24,-4,-40,24,-30,35,-4,28,24,4,36,-22,26,-34,0],co,K,4.8);poly([-26,-24,-4,-40,0,-10,-34,0],lit(co,.42));poly([35,-4,28,24,4,36,8,4],lit(co,-.26))}
  else blob([-24,-30,4,-36,28,-24,31,-4,40,12,30,30,2,35,-26,26,-34,2],radial(0,0,42,lt,co,dk),K,4.8,.55) // a bean with a big lower jaw
  if(k<3){dot(-20,10,8,'#4a4038aa',null,0,5);dot(12,-24,7,'#4a403899',null,0,4);pathL([-26,-6,-18,-2],dk,3)}
  // one big eye, one small
  const E2=[[6,-9,12],[25,-9,7.6]],ey=k===3?'#ffb03a':k===4?'#fffbe0':'#fff7d8'
  if(is('daze')||sit||hrt)for(const [u,w,rr] of E2){dot(u,w,rr,'#fff6d8',K,3.2);const P=[];for(let i=0;i<13;i++){const b=i*.95+a*(u<9?1:-1),q=.6+i*rr*.055;P.push(u+q*cos(b),w+q*sin(b))}pathL(P,K,2.4)}
  else if(ears)for(const [u,w,e] of [[6,-9,1],[25,-9,-1]])pathL([u-8*e,w-7,u+6*e,w,u-8*e,w+7],K,4.4)
  else if(lgh){for(const [u,w,rr] of E2){c.beginPath();c.arc(u,w+3,rr*.8,PI*1.06,PI*1.94);paint(null,K,4)}}
  else{for(const [u,w,rr] of E2){dot(u,w,rr,ey,K,3.4);if(k>2)lite(u,w,26,ey,.5);dot(u+3.4,w+(up?-3:1),rr*.3,'#3a1420')}line(-6,-22,16,-19,K,6);line(20,-19,34,-20,K,5)}
  const m=fall||hrt||hpp?1.5:swg||lgh?1.4:hack?.7+.5*sat(sin(a)):run?.6+.3*sin(a*2):.85
  blob([-8,13,10,11,33,13,32,18+9*m,14,21+11*m,-6,18+8*m],'#3a1018',K,3.4,.55);const tc=k===4?'#e8fbff':k===3?'#e8dcc0':'#fff3c0'
  for(const u of [0,13])poly([u,11,u+11,12,u+6,20],tc,K,1.8);poly([22,19+8*m,31,17+8*m,27,7+6*m],tc,K,1.8);poly([2,20+8*m,12,21+9*m,7,10+7*m],tc,K,1.8)
  // what it wears
  if(k===0){c.beginPath();c.moveTo(-30,-16);c.bezierCurveTo(-32,-50,26,-56,32,-22);c.closePath();paint(['#f2b33a','#e86a4a','#5ab0a8','#e8dcc0'][v&3],K,4.4);poly([-36,-14,42,-26,44,-18,-34,-6],lit(['#f2b33a','#e86a4a','#5ab0a8','#e8dcc0'][v&3],-.2),K,3.8);dot(18,-38,10,SK,K,3.6);dot(19,-38,6.4,'#fff6c0');lite(20,-38,54,'#fff0a0',.55);pathL([-12,-44,-4,-34,-10,-28],K,3)}
  else if(k===1){poly([-27,-14,-21,-56,20,-58,32,-20],hor(-27,60,SV,SK,'#56636f'),K,4.4);line(-25,-26,29,-32,K,3);curve([-27,-14,-44,-40,-10,-74,20,-58],K,4);blob([-10,20,8,15,34,18,30,42,20,56,8,44,-4,58,-14,40],['#8a5a34','#c8c0b0','#5a4034','#b8753a'][v&3],K,4,.4);blob([6,20,24,20,16,28],'#3a1018')}
  else if(k===2){poly([-26,-26,26,-34,30,-26,-24,-16],'#3a3440',K,4);poly([-18,-28,-20,-58,18,-62,20,-32],'#3a3440',K,4);line(-19,-36,20,-41,'#e8a83a',6);curve([2,14,16,10,32,16,40,10],K,7);curve([2,14,16,10,32,16,40,10],'#5a4438',3.4)}
  pop()}
 const bob=run||is('march')?-4*abs(sin(a)):sit||rst?22:rdy?8:0,sw=run?.12:shv?.04:hack?mix(-.2,.26,E(.1,.5,ph))*(ph>.5?1-E(.5,.95,ph):1):sit?-.12:fall?-.1:clb?-.05:.02
 push(0,bob,sw,S3)
 for(const d of [1,-1]){if(sit||rst){limbZ([d*6,-30,18+d*5,-28-4*d,38+d*4,-22+2*d],11,d>0?cd:cloth);boot(40+d*4,-20+2*d,-1.1);continue}const q=run?.66*sin(a+(d>0?0:PI)):shv?.5*sin(a+(d>0?0:PI))-.35:swg||hack?.62*d:rdy?.75*d:hpp?.8*d:clb?1.4*sin(a+(d>0?0:PI)):fall?1.1*d+.35*sin(a*2+d):up?.3*sin(a+d):.26*d,lf=run?max(0,cos(a+(d>0?0:PI))):clb?.9*max(0,sin(a+(d>0?0:PI))):shv?.5*max(0,cos(a+(d>0?0:PI))):hpp?.7:fall?.55:0,fx=26*q*(up?.5:1)-(up?6:0),fy=-4-14*lf+(up?8:0);if(k===4){const f=d>0?dk:co;poly([d*7-7,hip,d*7+8,hip,fx+8,fy-4,fx-6,fy-4],f,K,4)}else limbZ([d*7,hip,d*7+fx*.5+6,(hip+fy)/2,fx,fy],k===3?14:11,k===3?(d>0?dk:co):d>0?cd:cloth);boot(fx+3,fy,run?-.5*lf:0)}
 const U0=k===3?-118:k===2?-126:-118,A=(u,l,r)=>[u+l*cos(r),-58+l*sin(r)]
 const hk=hack?mix(-2.25,-.05,E(.14,.5,ph))+(ph>.5?-2.2*E(.55,1,ph):0):0
 const rch=hack?[A(8,40,hk),A(4,27,hk+.25)]:shv?[[46,-74+2*sin(a)],[42,-54-2*sin(a)]]:swg?(()=>{const u=ph<.5?E(.12,.5,ph):1,w=ph>.5?E(.5,.95,ph):0;return[[mix(mix(-40,50,u),18,w),mix(-92,-58,u)+14*w-46*sin(u*PI)],[mix(34,-20,u),mix(-58,-44,u)]]})():lgh?[[19,-40+3*sin(a*2)],[2,-36-3*sin(a*2)]]:rst?[[30,-34],[24,-26]]:rdy?[[24,-34],[-26,-40]]:hrt?[[34,-96+8*sin(a*3)],[-34,-90-8*sin(a*3)]]:hpp?[[36,-98],[-32,-96]]:clb?[[22,U0+15+13*sin(a)],[37,U0+15-13*sin(a)]]:is('daze')?[[25,U0+4],[-33,-44+7*sin(a)]]:up?[[23,U0+2],[38,U0+10]]:fall?[[46,-100+13*sin(a*2)],[-40,-98-13*sin(a*2)]]:ears?[[36,hy-4],[-26,hy]]:sit?[[27,-22],[-28,-18]]:[[44,-60+6*sin(a)],[34,-42-6*sin(a)]]
 const t=hy+28,arm=(p,z,f,w)=>{if(k===4){const d=atan2(p[1]-z[1],p[0]-z[0]),n=[-sin(d)*6.5,cos(d)*6.5];poly([z[0]+n[0],z[1]+n[1],p[0]+n[0]*.7,p[1]+n[1]*.7,p[0]-n[0]*.7,p[1]-n[1]*.7,z[0]-n[0],z[1]-n[1]],f,K,4)}else limbZ([...z,(z[0]+p[0])/2+4,(z[1]+p[1])/2+8,...p],w,f)}
 arm(rch[0],[8,t+8],k>2?dk:cd,k===3?13:10)
 if(k===3){stone(-2,-48,31,v+1);stone(12,-36,18,v+5,lit(co,-.1));blob([-26,-66,-10,-80,12,-76,2,-66],'#7ab05a',K,3.4,.5)}
 else if(k===4){gems(-14,-46,62,5,[co,lt,dk],-2.55,1.7,v+1,4);poly([-18,t+4,14,t+2,22,-44,12,-26,-14,-26,-24,-46],co,K,4.6);poly([-18,t+4,14,t+2,-4,-44,-24,-46],lit(co,.36))}
 else{blob([-20,t+2,16,t+2,26,-46,20,-25,-20,-25,-27,-46],k===2?cloth:lt,K,4.6,.4);if(k!==2){blob([-25,-54,24,-54,22,-25,-21,-25],cloth,K,4,.3);for(const u of [-13,11]){line(u,t+6,u+2,-50,K,9);line(u,t+6,u+2,-50,cloth,4.6);dot(u+2,-49,3.4,GD,K,2)}box(-4,-46,13,11,cd,K,2.4,2)}else{for(let i=0;i<3;i++)dot(9,t+14+i*13,3.2,GD,K,2);poly([-20,t+4,-4,t+2,4,t+20],lt,K,3)}}
 head(6,hy,k===3?29:k===2?25:30,clb?-.2+.06*sin(a):is('daze')?-.5+.12*sin(a):fall?-.42:sit?.12*sin(a):up?-.22:shv?.1+.05*sin(a):lgh?-.24+.08*sin(a*2):hrt?-.3:swg?.1:hack?-.12+.3*E(.2,.5,ph)*(1-E(.55,.95,ph)):.05*sin(a))
 const th=hack?hk+.1:run?-.95+.1*sin(a):shv||swg?-1.2:-1.1;if(k<3&&!sit&&!fall&&!ears&&!up&&!hrt&&!hpp&&!rst&&!lgh)tool(rch[0][0],rch[0][1],k===2?.14*sin(a):th)
 arm(rch[1],[-9,t+9],k>2?co:lt,k===3?14:11);paw(...rch[0],up?-1.3:hack?hk:-.1);paw(...rch[1],up?-1.4:hack?hk:.1)
 pop()}
function zom(k,i,ph,pose,o={}){push(0,0,o.a??0,(o.d??1)*(o.s??1)*ZS,(o.s??1)*ZS);zdraw(k,i&3,((ph%1)+1)%1,pose);pop()}
const stepDust=(x,y,d,t,s=1)=>{for(let i=0;i<2;i++){const q=(t*2.3+i*.5)%1;puff(x-d*(16+34*q),y-6-12*q,(16+20*q)*s,i,.34*(1-q))}}
