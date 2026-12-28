// ===================== The party zombies: dressed up for a ball that ended long ago =====================
// kinds: 0 gentleman · 1 lady in sequins · 2 very tall waiter · 3 big crooner · 4 crawler with a paper blower · 5 floats under balloons
const ZSK=['#8fdcb4','#b7a4e0','#74c8c6','#c4dc8a'],ZH=[104,112,140,150,48,104],ZS=.8
const GOAL={0:[96,-74],1:[98,-76],2:[116,-104],3:[126,-108],4:[96,-60],5:[96,-74]} // feet below the edge while the hands hold it · middle of the head above the feet
function zdraw(k,v,ph,pose){ // (0,0) = its feet, facing right
 const co=ZSK[v&3],dk=lit(co,-.34),lt=lit(co,.3),a=ph*TAU,clb=pose==='climb',grab=pose==='grab',daze=pose==='daze',fall=pose==='fall',sit=pose==='sit',run=pose==='run',ears=pose==='ears',dance=pose==='dance',bang=pose==='bang',wave=pose==='wave',up=clb||grab||daze
 const suit=[['#2f3a78','#8a2f5a','#3a6a5a','#5a3a80'],['#d83a7a','#c89a2a','#3a7ad8','#8a3ad0'],['#22264a','#3a2246','#22264a','#3a2246'],['#f4f0ff','#ffe0b0','#d8f0ff','#ffd0e4'],['#7a4a8a','#3a6a8a','#8a5a3a','#3a6a5a'],['#3a6a5a','#5a3a80','#2f3a78','#8a2f5a']][k][v&3]
 const limbZ=(p,w,q)=>{curve(p,K,w+7,.6);curve(p,q,w,.6)}
 const shoe=(x,y,r=0)=>{push(x,y,r);blob([-9,-9,6,-10,22,-3,20,4,-10,4],k===1?PK:k===3?'#fff':'#1a1830',K,3.2,.6);if(k!==1)box(-4,-13,12,6,k===3?GD:'#fff',K,2);pop()}
 const mitt=(x,y,r)=>{push(x,y,r);dot(3,0,9.4,lt,K,3.2,8.4);for(const i of [-1,0,1]){line(8,i*5,17,i*7,K,7.6);line(8,i*5,16,i*7,lt,3.6)}pop()}
 const head=(x,y,r,tl)=>{push(x,y,tl,r/30) // a gumdrop: narrow on top, a big jaw below
  c.beginPath();c.moveTo(-14,-34);c.bezierCurveTo(8,-42,24,-30,25,-10);c.bezierCurveTo(26,4,36,8,33,22);c.bezierCurveTo(28,36,-18,38,-27,20);c.bezierCurveTo(-32,2,-28,-28,-14,-34);c.closePath();paint(radial(0,0,40,lt,co,dk),K,4.6)
  pathL([-20,-14,-11,-9],dk,3);pathL([-19,-7,-10,-14],dk,3);dot(-16,14,6,lit(co,-.2),null,0,4)
  if(daze||sit)for(const [u,w,rr] of [[4,-10,10.4],[21,-9,8.6]]){dot(u,w,rr,'#fff6d8',K,3.2);const P=[];for(let i=0;i<13;i++){const b=i*.95+a*(u<9?1:-1),q=.6+i*.5;P.push(u+q*cos(b),w+q*sin(b))}pathL(P,K,2.3)}
  else if(ears)for(const [u,w,e] of [[4,-10,1],[21,-9,-1]])pathL([u-7*e,w-6,u+5*e,w,u-7*e,w+6],K,4.2)
  else if(dance||wave){for(const u of [4,21]){c.beginPath();c.arc(u,-7,7,PI*1.08,PI*1.92);paint(null,K,4)}}
  else for(const [u,w,rr] of [[4,-10,10],[21,-9,8.4]]){dot(u,w,rr,'#ffffff',K,3.2);dot(u+3,w+(up?-3:1),3.1,'#7a1f4a');c.beginPath();c.arc(u,w,rr+.6,PI*(fall?1.25:1.02),PI*(fall?1.75:1.98));c.closePath();paint(dk,K,2.6)} // sleepy lids
  const m=fall?1.4:run?.55+.3*sin(a*2):dance||wave?.9:ears?.4:.8;if(dance||wave){c.beginPath();c.arc(12,11,14,.1,PI-.1);c.closePath();paint('#4a1530',K,3.2);poly([4,12,10,12,7,18],'#fff',K,1.5);poly([15,12,21,12,18,18],'#fff',K,1.5)}else{blob([-6,14,8,12,26,13,25,18+8*m,12,20+9*m,-4,18+7*m],'#4a1530',K,3.2,.6);for(const u of [0,19])poly([u,18+7*m,u+6,18+7*m,u+3,10+6*m],'#fffbe0',K,1.8)} // two teeth from below
  // what it wears on its head: everybody has a party hat
  if(k===2){box(-22,-40,48,8,'#22264a',K,3.4,3);poly([-15,-40,-18,-78,22,-78,19,-40],'#22264a',K,4);box(-16,-50,36,9,PK,K,2.4)}
  else if(k===3){blob([-26,-22,-30,-44,-8,-54,20,-52,40,-40,34,-28,12,-32,-8,-24],'#2a1f4a',K,4,.6);push(12,-10);for(const u of [-8,9])star(u,0,13,-.1,0);pop();poly([-24,-44,-8,-84,8,-50],GD,K,3.4);dot(-8,-86,6,'#fff',K,2.4)}
  else if(k===1){const h=['#ff9a4a','#5a2a7a','#ffe07a','#d83a5a'][v&3];blob([-26,-4,-36,4,-37,-22,-22,-42,4,-46,26,-36,33,-20,24,-24,2,-32,-16,-22],h,K,4,.6);curve([-32,-20,-6,-36,30,-24],K,9,.6);curve([-32,-20,-6,-36,30,-24],GD,5,.6);push(-22,-32,-.3);blob([0,4,-9,-18,-3,-46,9,-24],PK,K,3.2,.7);line(0,0,-1,-36,'#fff',2);pop()}
  else{const h=[PK,CY,GD,'#8affa0'][v&3];push(2,-36,k===4?.3:-.12);poly([-17,2,0,-44,17,2],h,K,4);pathL([-10,-14,9,-20],'#fff',4);pathL([-14,-4,13,-9],'#fff',4);dot(0,-46,7,'#fff',K,3);pop()}
  pop()}
 if(k===4){const f=sin(a);limbZ([-20,-12,-46,-9,-64,-4+3*f],12,'#2a2648');shoe(-68,-3,.4);blob([-30,-30,4,-36,18,-16,4,-2,-28,-3],suit,K,4.2,.5);poly([-8,-34,14,-34,18,-6,2,-10,-8,-4],'#fff',K,3);limbZ([6,-18,30,-27-6*f,46+9*f,-6],9,co);mitt(48+9*f,-5,.2);limbZ([-4,-12,14,-6,32-9*f,-3],9,co);mitt(36-9*f,-3,.2);head(20,-46+2*f,22,.02);line(38,-34,66+10*max(0,f),-38,K,9);line(38,-34,66+10*max(0,f),-38,PK,5);return}
 const s=k===3?1.28:k===2?1.1:1,bob=dance?-5*abs(sin(a)):run?-3*abs(sin(a)):sit?22:0,sway=dance?.13*sin(a):run?.1:sit?-.12:fall?-.1:clb?-.05:.02,hy=k===2?-104:k===3?-84:k===1?-76:-74
 push(0,bob,sway,s);const hip=k===2?-48:-34
 for(const d of [1,-1]){if(sit){limbZ([d*5,-32,18+d*5,-30-4*d,38+d*4,-24+2*d],9,'#2a2648');shoe(42+d*4,-22+2*d,-1.1);continue}const q=run?.62*sin(a+(d>0?0:PI)):clb?1.4*sin(a+(d>0?0:PI)):fall?1.1*d+.35*sin(a*2+d):up?.3*sin(a+d):dance?.55*d+.3*sin(a+d):.24*d,lf=run||dance?max(0,cos(a+(d>0?0:PI))):clb?.9*max(0,sin(a+(d>0?0:PI))):fall?.55:0,fx=26*q*(up?.5:1)-(up?6:0),fy=-4-13*lf+(up?8:0);limbZ([d*6,hip,d*6+fx*.5+6,(hip+fy)/2,fx,fy],k===3?12:9,k===3?lit(suit,d>0?-.14:0):k===1?lt:d>0?'#2a2648':'#3a3560');shoe(fx+3,fy,run?-.5*lf:0)}
 const U0=k===3?-116:k===2?-126:-128,rch=clb?[[22,U0+15+13*sin(a)],[37,U0+15-13*sin(a)]]:daze?[[25,U0+4],[-33,-44+7*sin(a)]]:grab?[[23,U0+2],[38,U0+10]]:fall?[[46,-100+13*sin(a*2)],[-40,-98-13*sin(a*2)]]:ears?[[36,hy-4],[-26,hy]]:sit?[[27,-22],[-28,-18]]:dance?[[34,hy-26+12*sin(a)],[-30,hy-22-12*sin(a)]]:wave?[[40+8*sin(a),hy-34],[-22,-44]]:bang?[[34+15*max(0,sin(a)),-84-8*max(0,-sin(a))],[34+15*max(0,-sin(a)),-62-8*max(0,sin(a))]]:[[46,-66+6*sin(a)],[36,-46-6*sin(a)]]
 const t=hy+30;limbZ([7,t+8,(7+rch[0][0])/2+4,(t+8+rch[0][1])/2+7,...rch[0]],9,lit(suit,-.3))
 if(k===1){blob([-17,t+2,15,t+2,18,-46,27,-18,12,-12,0,-16,-12,-11,-27,-18,-18,-46],suit,K,4.4,.4);for(let i=0;i<13;i++)dot(-14+rand(i)*28,t+10+rand(i+9)*(-24-t),2.4,'#ffffffaa');curve([-22,t+16,-12,t+2,4,t+8,20,t,26,t+22],K,16,.7);curve([-22,t+16,-12,t+2,4,t+8,20,t,26,t+22],'#fff0fa',10,.7)}
 else{const w=k===3?26:18;blob([-w,t+2,w-2,t+2,w+3,-38,w-1,-24,-w,-24,-w-4,-38],suit,K,4.4,.4);poly([-4,t+2,w-3,t+2,w-3,-36,6,-30],k===3?GD:'#ffffff',K,3);if(k===3){for(let i=0;i<4;i++)star(5,t+14+i*11,5,0,0);for(const u of [-w-2,w])for(let i=0;i<4;i++)line(u,t+12+i*8,u+(u<0?-8:8),t+17+i*8,GL,3)}else{poly([-w+1,-30,-w-8,-6,-6,-26],suit,K,3.6);push(6,t+8);poly([0,0,-10,-7,-10,7],PK,K,2.6);poly([0,0,10,-7,10,7],PK,K,2.6);dot(0,0,3.4,PK,K,2);pop();for(let i=0;i<2;i++)dot(8,t+22+i*11,2.2,K)}}
 head(5,hy,k===3?27:k===2?25:28,clb?-.2+.06*sin(a):daze?-.5+.12*sin(a):fall?-.42:sit?.12*sin(a):grab?-.22:dance?.1*sin(a+1):.05*sin(a))
 limbZ([-7,t+9,(rch[1][0]-7)/2,(t+9+rch[1][1])/2+9,...rch[1]],9,suit);mitt(...rch[0],up?-1.3:dance?-1:-.1);mitt(...rch[1],up?-1.4:dance?-2:.1)
 if(k===2&&(run||pose==='stand'||dance)){const [u,w]=rch[0];push(u+8,w-14,dance?.1*sin(a):0);dot(0,0,36,SV,K,3.6,6);for(let i=0;i<3;i++){poly([-20+i*16,-6,-24+i*16,-26,-8+i*16,-26,-12+i*16,-6],'#ffd0ec',K,2.4);dot(-16+i*16,-26,8,PK,K,2,3)}pop()}
 pop()}
const zPic=(k,v,f,pose)=>layer('z'+k+v+pose+f,240,250,()=>{push(120,220);zdraw(k,v,f/8,pose);pop()},1.12)
function zom(k,i,ph,pose,o={}){push(0,0,o.a??0,(o.d??1)*(o.s??1)*ZS,(o.s??1)*ZS);zdraw(k===5?0:k,i&3,ph,pose);pop() /* drawn anew in every picture: 60 different poses a second, no stop-motion */}
function balloons(x,y,n,s=1,sd=0){for(let i=0;i<n;i++){const u=(i-(n-1)/2)*25+5*sin(T*2+i+sd),v=-74-18*((i*7)%3)+4*sin(T*2.6+i*2);line(0+x,y,x+u*s,y+v*s+22*s,'#ffffffcc',2);push(x+u*s,y+v*s,.1*sin(T*2+i),s);dot(0,0,19,CC[(i+sd)%6]==='#ffffff'?'#ff8a4a':CC[(i+sd)%6],K,3.6,23);dot(-6,-8,5,'#ffffffaa',null,0,7);poly([-4,23,4,23,0,18],K);pop()}}
