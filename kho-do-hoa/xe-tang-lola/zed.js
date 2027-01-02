// ===================== The garrison that nobody sent home: zombies in army surplus =====================
// kinds: 0 private with a net helmet · 1 cook with a ladle and a pot hat · 2 signaller with a radio on the back · 3 tyre man, wide and heavy · 4 parade drummer
const ZS2=[['#b9cfa0','#86a47c','#4f6a58'],['#d6c79a','#ab9a70','#6a5f4c'],['#a9c6d0','#7795a6','#465c70'],['#c6b6d0','#937fa4','#574a6c']]
const ZC2=[['#9aa468','#65713f','#39442b'],['#c8ab78','#94794f','#574531'],['#8c98a6','#5b6878','#343f4c'],['#b08a68','#7c5a42','#48332a']]
// pose: walk, run, push (hands stay on q.at), hang (hands hold q.at, feet dangle), fly, wade (in mud to the belt), look (up), sit
// o.at = the point both hands hold, in the zombie's own units
function zed(k,v,ph,pose,o={}){const sk=ZS2[(v+k)&3],cl=k===1?['#f4efe2','#cfc8b8','#8f897e']:k===4?['#e07a5a','#b0443a','#6a2630']:ZC2[v&3],a=ph*TAU,is=p=>pose===p,big=k===3
 const walk=is('walk')||is('wade'),run=is('run'),psh=is('push'),hg=is('hang'),fl=is('fly'),sit=is('sit'),look=is('look')
 const bob=walk?-3*abs(sin(a)):run?-7*abs(sin(a)):0,lean=run?.2:psh?.3:walk?.07+.03*sin(a):fl?-.2:hg?.05*sin(a):.02,hipY=-40,wd=big?1.3:1
 push(0,bob,0,big?1.16:1);const hx=0,hy=hipY+(sit?20:0)
 // legs: feet stay flat on the ground while they carry
 const foot=i=>{const q=a+(i?PI:0);if(fl)return[18*cos(a*2+i*2)+(i?14:-10),hipY+34+10*sin(a*2+i)];if(hg)return[(i?10:-6)+7*sin(a+i*2),hipY+40];if(sit)return[40+6*i,-4];if(psh)return[-18+26*sin(q),min(0,-13*cos(q))];if(run)return[34*sin(q),min(0,-24*cos(q))];if(walk)return[20*sin(q),min(0,-11*cos(q))];return[i?13:-11,0]}
 const leg=i=>{const [u,w]=foot(i),q=limb(hx+(i?8:-7)*wd,hy,u,w-9,20,20,[1,.1],[10*wd,8,7],i?cl:mix3(cl,['#22262c','#22262c','#22262c'],.3),{leg:1,ink:3.4,crease:0});push(q[2],q[3]+9,fl||hg?.5:max(-.5,min(0,w*.03)));blob([-10,-13,5,-14,9,-8,21,-5,20,2,-11,2],'#4a3a30',K,3.2,.4);line(-9,1,19,1,'#8a7260',2.4);pop()}
 if(!is('wade')){leg(0);leg(1)}
 push(hx,hy,lean)
 const sh=[2,-40],at=o.at?(()=>{const bs=big?1.16:1,X=o.at[0]/bs-hx,Y=(o.at[1]-bob)/bs-hy,C=cos(-lean),Z=sin(-lean);return[X*C-Y*Z,X*Z+Y*C]})():null
 const hnd=i=>at&&(psh||hg)?[at[0]+(hg?(i?7:-7):0),at[1]+(i?-8:10)]:fl?[(i?34:-34)+5*sin(a*3),-66-8*cos(a*3+i)]:run?[36+6*sin(a+i*PI),-34-9*cos(a+i*PI)]:is('wade')?[40+5*sin(a+i*PI),-40+5*cos(a+i*PI)]:look?[20,-20+i*6]:sit?[26,-12]:[28+12*sin(a+i*PI),-22-5*cos(a+i*PI)]
 const armZ=(i,ink=3.4)=>{const [u,w]=hnd(i),e=limb(sh[0]+(i?6:-4)*wd,sh[1]+6,u,w,21,20,i?[.1,1]:[-.1,1],[8.4*wd,7,6],i?cl:mix3(cl,['#22262c','#22262c','#22262c'],.3),{ink,crease:0});push(e[2],e[3],hg?-PI/2:e.a);dot(4,0,8.6,sk[1],K,3,7.6);for(const q of [-1,0,1])line(8,q*4.4,psh||hg?12:15,q*5.6,K,6.6),line(8,q*4.4,psh||hg?11:14,q*5.6,sk[0],3.4);pop();return e}
 if(k===2){box(-38,-52,24,42,'#56624a',K,3.6,3);box(-34,-46,16,10,'#1d2a24',K,2,1);dot(-26,-26,4,'#ff6a4a',K,2);line(-32,-52,-40+3*sin(a),-104,K,3.4);dot(-40+3*sin(a),-104,3.4,'#ff6a4a',K,1.8)}
 if(k===4){push(-6,-16);pop()}
 const e0=armZ(0)
 // coat
 cel([-17*wd,-46,15*wd,-48,21*wd,-18,17*wd,7,-16*wd,7,-22*wd,-16],cl,{sh:9,hi:4,ink:3.8,sm:.5});line(-19*wd,-5,19*wd,-5,K,8);line(-19*wd,-5,19*wd,-5,'#4a3426',4.4);box(1,-9,8,8,GD,K,1.8,1);if(k!==1)box(-15*wd,-30,12,11,cl[2],K,2,2);else{poly([-10,-34,12,-34,16,6,-12,6],'#fff',K,2.6);dot(6,-14,5,'#a8503a')}
 if(big){dot(0,-34,31,null,K,21,15);dot(0,-34,31,null,'#3b3f48',14,15);dot(0,-37,31,null,'#6d7480',3,13)}
 // head: a long loose jaw under a small skull, one bulging eye
 const tl=look?-.5:fl?-.35+.2*sin(a):psh?-.06+.05*sin(a*2):hg?-.3:.06*sin(a);push(8,-52,tl-lean*.5)
 blob([-20,-8,-19,-31,0,-42,20,-34,24,-17,33,-4,27,12,6,15,-12,8],radial(0,-12,40,...sk),K,4,.52);blob([2,1,14,-2,29,-1,29,6,15,11+2*sin(a),4,8],'#41151e',K,2.6,.5);for(const u of [6,15])poly([u,-1,u+7,-1,u+3.6,6],'#fff3c0',K,1.5);poly([20,9,26,8,23,1],'#fff3c0',K,1.5)
 dot(7,-18,9.6,'#fff8dc',K,3);dot(22,-17,6,'#fff8dc',K,2.8);const gz=look?[1,-4]:[3,1];dot(7+gz[0],-18+gz[1],3.1,'#3a1420');dot(22+gz[0]*.6,-17+gz[1]*.7,2.2,'#3a1420');if(!fl){line(-3,-29,14,-25,K,4);line(18,-25,28,-28,K,3.6)}pathL([-13,-4,-8,2,-12,7],sk[2],2.6)
 // on the head
 if(k===0||k===2){c.beginPath();c.moveTo(-24,-20);c.bezierCurveTo(-26,-58,26,-60,29,-27);c.quadraticCurveTo(4,-34,-24,-20);c.closePath();paint(vert(-56,36,...OL),K,3.8);c.save();c.clip();for(let i=-3;i<5;i++){line(-24+i*11,-16,-8+i*11,-58,'#242c1d55',1.8);line(-8+i*11,-16,-24+i*11,-58,'#242c1d55',1.8)}c.restore();curve([-28,-18,3,-31,34,-25],K,7);curve([-28,-18,3,-31,34,-25],OL[2],3.6);if(v&1){push(-4,-50,-.3);blob([0,5,-6,-5,0,-17,6,-5],'#86b04e',K,2,.7);pop()}if(k===2){curve([-20,-12,-25,-36,2,-52],K,5);dot(-20,-10,7,'#2c343e',K,2.6)}}
 else if(k===1){poly([-22,-22,-18,-50,22,-52,27,-27],hor(-22,50,SV,SK,'#56636f'),K,3.8);curve([-22,-24,2,-31,28,-28],K,3);curve([-20,-46,0,-64,24,-48],K,3.4)}
 else if(k===3){poly([-22,-22,-20,-34,24,-38,27,-26,2,-30],'#b5392f',K,3.2);poly([-20,-26,-34,-30,-32,-18],'#b5392f',K,2.6)}
 else{poly([-15,-26,-18,-66,20,-70,24,-32],vert(-68,42,'#e07a5a','#b0443a','#6a2630'),K,3.8);poly([8,-29,36,-28,34,-22,8,-24],'#22232c',K,2.6);line(-17,-44,22,-49,GD,5);blob([0,-68,-7,-84,2,-94,9,-82,5,-68],'#fff',K,2.6,.6)}
 pop()
 if(k===4){dot(16,-4,20,'#e8dcc0',K,3.6,9);poly([-4,-4,36,-4,33,20,-1,20],'#b0443a',K,3.6);pathL([-2,-2,6,18,14,-2,22,18,32,-2],GL,2.4)}
 const e1=armZ(1);if(k===1&&!psh&&!hg&&!fl){push(e1[2],e1[3],-.9);line(-4,0,34,0,K,7);line(-4,0,34,0,SV,3.4);dot(40,0,9,SV,K,3,7);pop()}
 pop();pop()}
// one zombie that lives in the world. s: {k,v,d,x(t),y(t),pose(t) -> [name,phase,at], out:{t,vx,vy,spin}}
const ZV=72 // one full step is this many units, so feet do not slide
function zput(z,t){const S=z.s||1;if(z.in!==undefined&&t<z.in)return;if(z.out&&t>=z.out.t){const q=t-z.out.t,x=z.x(z.out.t)+z.out.vx*q,y0=z.y?z.y(z.out.t):0,y=y0-z.out.vy*q+900*q*q;if(y>260||q>2.4)return;const land=(z.out.fl??1e9);if(y>land&&q>.2){push(x,land,1.45*z.d);c.scale(z.d*S,S);zed(z.k,z.v,.2,'sit');pop();return}push(x,y-46*S,z.out.spin*q);push(0,46*S,0,z.d*S,S);zed(z.k,z.v,t*1.6,'fly');pop();pop();return}
 const [p,ph,at]=z.pose(t),x=z.x(t),y=z.y?z.y(t):0;if(abs(x-cam.x)>1150/cam.z+120)return;if(p!=='hang'&&p!=='wade'&&!z.ns)dot(x,y+2,30*S,'#0f0a2e55',null,0,6*S);push(x,y,z.a?z.a(t):0,z.d*S,S);zed(z.k,z.v,ph,p,{at:at&&[(at[0]-x)/S*z.d,(at[1]-y)/S]});pop()}
