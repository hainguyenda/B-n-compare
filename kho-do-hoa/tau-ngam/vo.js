// ===================== The boat is a sea animal: glass head, violet back, cream belly, fins that beat, coral growing on it =====================
const topOf=(x,f)=>!hasAt(x,f-RH),lowY=()=>L>=6?RH:0
const eachR=(rs,fn)=>{for(const r of rs){if(r[0]==='dome')continue;const [dx,dy]=slideOf(r);push(r[1]+dx,r[3]+dy);fn(r,r[2]-r[1]);pop()}}
function hull(){
 const rs=PL.filter(r=>alive(r)&&S1(r)>0),tin=L===1||L===2&&S1(RM('dome'))<1,C=tin?HUL.tin:HUL.red,top=min(...rs.map(r=>r[3]))-RH-30,bot=lowY()+30
 const skin=f=>{const q=c.createLinearGradient(0,top-f,0,bot-f);q.addColorStop(0,C[0]);q.addColorStop(.5,C[1]);q.addColorStop(.8,C[2]);q.addColorStop(.86,C[3]);q.addColorStop(1,'#ffffff');return q}
 outsideBack(tin);c.lineJoin='round'
 const pass=(w,col)=>eachR(rs,(r,W)=>{const f=typeof col==='function'?col(r[3]):col;cabPath(r);paint(f,f,w);const l=hasAt(r[1]-14,r[3])?-5:9,q=hasAt(r[2]+14,r[3])?-5:9;box(l,-70,W-l-q,70+(hasAt(r[1]+W/2,r[3]+RH)?22:0),f);if(hasAt(r[1]+W/2,r[3]-RH))box(9,-RH+4,W-18,80,f)})
 pass(60,K);pass(52,tin?'#e8fff4':'#7af4ff');pass(46,skin)
 // light spots along the back, pleats under the belly
 const live=L>=8?.55+.45*sin(T*1.8):0
 eachR(rs,(r,W)=>{const f=r[3];if(topOf(r[1]+W/2,f)){for(let i=0,x=26;x<W-20;x+=22,i++){const y=topY(r,x)-12+3*(i%2);dot(x,y,i%3?3.4:5.4,tin?'#e8fff0':i%2?'#8affff':'#ffd0f8',K+'99',1.6);if(live>0&&i%2===0)lite(x,y,L>=14?38:20,L>=14&&i%4?'#ff9af0':'#7af8ff',.7*(.5+.5*sin(T*2.2-x*.03-r[1]*.01)))}}
  if(!hasAt(r[1]+W/2,f+RH)&&f===lowY())for(let i=0,x=16;x<W-8;x+=15,i++)curve([x,8,x-3,16,x-9,23],tin?'#2a607877':'#c9489a99',3)})
 if(tin){for(const [x,y,a] of [[-124,-40,.2],[60,17,0],[-40,-153,-.1]]){push(x,y,a);box(-15,-10,30,20,'#d8c08a',K,3,5);for(const u of [-1,1])for(const v of [-1,1])dot(u*10,v*5,1.8,K);pop()}barna(-90,-140,9);barna(-76,-146,6)}
 growth();for(const r of rs)roomAt(r);tunnels(rs)
}
// coral that the crew never planned: a little more on every level
const GROW=[[3,'lock',34,'barn',11],[3,'aft',44,'cush',17],[4,'eng',52,'fan',30],[4,'eng',150,'tube',30],[5,'gal',24,'weed',44],[5,'tow',20,'cush',14],[6,'gal',212,'fan',26],[7,'tow',100,'tube',24],[8,'gal',222,'branch',40],[10,'med',40,'fan',34],[10,'gard',150,'branch',52],[10,'med',166,'tube',30],[11,'coil',26,'cryst',44],[11,'coil',176,'cush',20],[12,'gard',54,'fan',30],[13,'core',150,'branch',56],[13,'core',70,'cush',24],[13,'map',150,'fan',36],[13,'map',36,'tube',30],[14,'map',118,'cryst',40],[14,'gard',100,'tube',34],[14,'core',180,'cryst',48],[15,'coil',120,'branch',50]]
// height of the roof of a cabin above x
const TOPY={},topY=(r,x)=>TOPY[r[0]+x]??=(()=>{const o=c;c=createCanvas(4,4).getContext('2d');cabPath(r);let y=-150;while(y<-20&&!c.isPointInPath(x,y))y++;c=o;return y})()
const growPic=(k,h,i)=>layer('grow'+k+h+i%4,h*2.6,h*1.7,()=>{c.translate(h*1.3,h*1.5);const co=[CORAL,AQUA,['#ffe6a0','#ffa84a','#c2502e'],['#ffc8f4','#f06ad0','#8a2a98']][i%4];if(k==='fan')fan(0,4,h*.9,.08,co,8,1);else if(k==='branch')branch(0,4,h,co,i,.05,3);else if(k==='tube')for(const [x,q,a] of [[-h*.35,.7,-.2],[h*.32,.62,.2],[0,1,0]])tube(x,4,h*.42,h*q,co,a);else if(k==='cush'){cushion(-h*.5,4,h*.62,co);cushion(h*.4,4,h*.8,co)}else if(k==='barn')for(const x of [-1,0,1])barna(x*h*.9,4,h*(x?.6:.9));else if(k==='cryst')crystals(0,4,h);else{}},1.6)
function crystals(x,y,h){for(const [u,l,q] of [[-.32,.62,-.42],[.32,.7,.4],[-.14,.86,-.14],[.12,1,.08]]){push(x+u*h*.7,y,q);const w=h*.17;poly([-w,0,-w*1.1,-h*l*.74,0,-h*l,w*1.1,-h*l*.74,w,0],hor(-w,2*w,'#f0ffff','#7ae8ff','#6a5af0'),K,max(2.4,h*.06));poly([-w*.6,-3,-w*.6,-h*l*.72,0,-h*l*.88,0,-3],'#ffffff88');pop()}}
function growth(){GROW.forEach(([l,k,x,kind,h],i)=>{const r=RM(k);if(L<l||!alive(r)||S1(r)<1||hasAt(r[1]+x,r[3]-RH))return;const X=r[1]+x,Y=r[3]+topY(r,x)-20;if(kind==='weed'){weed(X,Y+4,h,'#5ad08a',i);weed(X+12,Y+4,h*.7,'#3fa87a',i+2);return}const p=growPic(kind,h,i);c.drawImage(p,X-h*1.3,Y-h*1.5,p.width/1.6,p.height/1.6)})}
// round passages between cabins, drawn behind the crew
function tunnels(rs){const seen=rs.filter(r=>S1(r)>=1&&r[0]!=='dome');for(const r of seen){const n=PL.find(q=>q!==r&&alive(q)&&S1(q)>=1&&q[3]===r[3]&&abs(q[1]-r[2])<9);if(!n)continue;const x=(r[2]+n[1])/2,y=r[3],w=30;c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w,y-52);c.bezierCurveTo(x-w,y-96,x+w,y-96,x+w,y-52);c.lineTo(x+w,y);c.closePath();paint(vert(y-90,90,'#5a2a78','#a84a88','#ffb8a0'),K,4);box(x-w-4,y-7,2*w+8,9,'#ffe0c0',null)}
 const ok=k=>alive(RM(k))&&S1(RM(k))>=1,hole=(x,y)=>{dot(x,y,27,'#3a1a5a',K,4,34);dot(x,y,27,null,'#ffb8c8',2.4,34)};if(ok('gal'))hole(-46,-RH-2);if(ok('tow'))hole(-46,-2*RH-2);if(ok('dock')||ok('torp'))hole(-10,-2)}
function roomAt(r){const w=r[2]-r[1],[dx,dy]=slideOf(r);push(dx,dy)
 if(r[0]==='dome'){domeBack();pop();return}
 push(r[1],r[3]);const p=roomPic(r);c.drawImage(p,-18,-RH-16,w+36,RH+26);c.save();cabPath(r);c.clip();ROOMLIVE[r[0]]?.(w);c.restore();pop();pop()}
function shade2(){ // darkness of a cabin without power, alarm light, water
 for(const r of PL){if(!alive(r)||S1(r)<1||r[0]==='dome')continue;const p=power(r[0]),w=r[2]-r[1],al=o_alarm>0,f=flood[r[0]]??0,dk=p<.98;if(!dk)lite(r[1]+w/2,r[3]-RH*.62,w*.62,lampCol[r[0]]||'#ffc06a',.17,RH*.8);if(!dk&&!al&&f<=.005)continue
  push(r[1],r[3]);c.save();cabPath(r);c.clip()
  if(dk){push();alpha(p<=0?.95:.8*(1-p));box(-20,-RH-10,w+40,RH+20,'#070a2c');pop()}
  if(al){const q=.5+.5*sin(T*9);push();alpha(.3*o_alarm*q);box(-20,-RH-10,w+40,RH+20,'#ff2a4a');pop()}
  if(f>.005){const y=-RH*f,P=[-20,6];for(let i=0;i<=8;i++)P.push(w*i/8*1.1-w*.05,y+4*sin(T*5+i*1.3)*(f>.97?0:1));P.push(w+20,6);poly(P,'#2fa8dcaa');const Q=[];for(let i=0;i<=8;i++)Q.push(w*i/8*1.1-w*.05,y+4*sin(T*5+i*1.3));curve(Q,'#e8fbffcc',4);for(let i=0;i<5;i++)bub(w*rand(i*3),y*((T*.6+i/5)%1),4,.7)}
  c.restore();pop()}
 // glass shine over every cabin
 for(const r of PL){if(!alive(r)||S1(r)<1||r[0]==='dome')continue;const w=r[2]-r[1];push(r[1],r[3]);curve([14,-44,13,-84,34,-116],'#ffffff66',5);curve([42,-124,52,-127],'#ffffff66',5);curve([w-14,-40,w-11,-60],'#ffffff44',4);pop()}}
function bulkheads(){ // the lip of the passage, and the shell door when it is shut
 for(const r of PL){if(!alive(r)||S1(r)<1)continue;const n=PL.find(q=>q!==r&&alive(q)&&S1(q)>=1&&q[3]===r[3]&&abs(q[1]-r[2])<9);if(!n)continue;const x=(r[2]+n[1])/2,y=r[3],k=doors[r[0]+n[0]]??0
  for(const [q,w] of [[K,13],['#ff9ab8',8],['#ffe0ec',2.6]]){c.beginPath();c.moveTo(x-20,y-62);c.bezierCurveTo(x-16,y-92,x+16,y-92,x+20,y-62);paint(null,q,w)}pearl(x,y-88,5.4,k>0?.8:.2)
  if(k>0){const h=78*k;push(x,y-84);clip(-20,0,40,86);blob([-15,-8,-18,h*.5,-9,h-6,0,h,9,h-6,18,h*.5,15,-8],hor(-18,36,'#ffd0dc','#f0608a','#8a2458'),K,3.4,.4);for(const u of [-8,0,8])curve([u*.8,-4,u*1.2,h*.5,u*.4,h-6],'#8a245899',2.4);if(k>.9)starfish(0,40,12,0,['#fff0b8','#ffb04a','#c2582e']);pop();pop()}}
 // sealed ends: the red wall where two cabins used to be
 if(L>=9&&(L>9||lost.aft>=1)){blob([-198,-RH-2,-190,-RH-12,-182,-RH,-180,-70,-182,2,-190,8,-199,0,-202,-66],hor(-202,22,'#ff9a7a','#e02a3a','#7a1028'),K,3.6,.4);for(let i=0;i<4;i++)starfish(-191,-116+i*33,7,i,['#fff','#ffb0a0','#d83a4a'])}}
function ladders(){ // a net of kelp with shell steps
 const l=(x,a,b)=>{for(const s of [-1,1]){const p=[];for(let v=a;v<=b;v+=22)p.push(x+s*(10+1.6*sin(v*.09+T)),v);p.push(x+s*10,b);curve(p,K,6.4);curve(p,'#5ad08a',3.4)}for(let v=a+10,i=0;v<b-2;v+=15,i++){curve([x-11,v,x,v+3,x+11,v],K,6.6);curve([x-11,v,x,v+3,x+11,v],i%2?'#ffd0b0':'#ffb0c8',3.6)}};const ok=k=>alive(RM(k))&&S1(RM(k))>=1
 if(ok('gal'))l(-46,-RH-44,-7);if(ok('tow'))l(-46,-2*RH-44,-RH-7);if(ok('dock')||ok('torp'))l(-10,-44,RH-7)}
function domeBack(){domePath(9);paint(K);domePath(5);paint('#7af4ff');domePath(2);paint(L===2&&S1(RM('dome'))<1?HUL.tin[1]:HUL.red[1]);c.save();domePath(-3);c.clip();const S=SEA[pal];box(100,-160,230,190,vert(-150,180,lit(S.s[1],.25),S.s[1],S.s[2]));for(let i=0;i<5;i++)bub(150+i*30+10*sin(T+i),-20-110*((T*.12+i*.23)%1),3+i%3,.6);box(100,-160,230,190,'#ffe8fb24');lite(180,-90,140,'#ffd0f0',.35)
 blob([90,0,150,-9,230,-7,300,-1,300,40,90,40],vert(-9,30,'#ffe8c0','#e89a88'),K,3,.4);branch(286,-4,28,CORAL,7,.2,2);weed(272,-5,44,'#5ad08a',2);barna(128,-6,7);starfish(246,-2,7,.4,VIO);c.restore()}
function domeFront(o={}){if(!alive(RM('dome'))||S1(RM('dome'))<=0)return;const [dx,dy]=slideOf(RM('dome'));push(dx,dy);c.save();domePath(-3);c.clip()
 for(const [u,b] of [[.2,.06],[.56,.3],[.9,.5]]){const x=112+190*u;for(const [q,w] of [[K,9],['#ff9ab8',5],['#ffe0ec',1.8]])curve([x-30,-164,x+20*b+10,-66,x-34,34],q,w)}poly([136,-150,172,-150,146,8,116,8],'#ffffff2c');poly([196,-150,208,-150,184,8,172,8],'#ffffff26');for(const [x,y,s,k,sd] of rock.cracks||[])crackArt(x,y,s,k,sd);if(L>=9)crackArt(262,-104,.24,1,5);c.restore()
 domePath(-1);paint(null,K,10);domePath(-1);paint(null,'#ff8ab0',5.6);domePath(-1);paint(null,'#ffe6f0',1.8);curve([150,-138,196,-134,240,-112],'#ffffffcc',6);dot(264,-92,5,'#ffffffcc')
 // brow: two feelers and a coral comb where glass meets skin
 for(let i=0;i<4;i++)pearl(118+i*1.5,-RH-4+i*36+(i===3?-8:0),5,.1);for(const s of [0,1])curve([150+s*46,-146+s*10,196+s*44,-190+s*16,246+s*36+6*sin(T*1.6+s),-190+s*20+7*sin(T*1.3+s)],K,8),curve([150+s*46,-146+s*10,196+s*44,-190+s*16,246+s*36+6*sin(T*1.6+s),-190+s*20+7*sin(T*1.3+s)],'#ff8ab0',4.4),pearl(246+s*36+6*sin(T*1.6+s),-190+s*20+7*sin(T*1.3+s),6.4,.7);pop()}
// ---------- What sits outside ----------
// a flower of shell petals that turns; ring: a coral wreath around it
function propeller(x,y,r,a,o={}){const P=o.co||['#fff0d8','#ffa88a','#c2608a'];push(x,y);if(o.ring){dot(0,0,18,'#ff9ab8',K,4,r+12);for(let i=-3;i<4;i++)dot(4,i*(r+8)*.3,4.4,'#fff0d8',K,1.6)}
 for(let i=0;i<5;i++){const q=a*.5+i*TAU/5,h=r*sin(q),z=cos(q);blob([0,0,-9-4*z,h*.55,-5,h,7,h*.96,9+3*z,h*.45],z>0?vert(min(0,h),abs(h)+1,P[0],P[1]):P[2],K,3,.45)}pearl(0,0,8,.2);pop()
 const v=o.v??1;if(v>.05)for(let i=0;i<10*v;i++){const e=(T*2.2+i/10)%1;bub(x-20-190*v*e,y+(rand(i)-.5)*r*1.5+8*sin(T*9+i),(3+6*rand(i*3))*(.5+e),(1-e)*.9)}}
function fin(p,co){const [a,b,u,v,q,w]=p;blob([a,b,(a+u)/2-4,(b+v)/2-8,u,v,(u+q)/2+10,(v+w)/2,q,w,(a+q)/2,(b+w)/2],grad(min(a,u,q),min(b,v,w),abs(a-u)+20,abs(v-w)+20,...(co?[lit(co,.3),co,lit(co,-.4)]:['#ffb8c8','#ff7aa8','#8a2f9a'])),K,4.6,.35);for(const k of [.3,.6])line(a,b,mix(u,q,k),mix(v,w,k),'#ffffff66',2.6)}
// a big tail: two soft lobes with rays that beat with the engine
function tail(x,y,s,o={}){const b=.13*sin(T*3.4*(.4+.6*min(1,THR)));for(const d of [-1,1]){push(x,y,d*(.1+b*d),s,s*d);blob([14,-6,-16,-22,-46,-66,-92,-98,-86,-52,-62,-12,-20,8],grad(-92,-98,110,110,...(o.co||['#8affff','#8a6cf4','#e0529a'])),K,4.6/s,.45);for(const [u,v] of [[-78,-84],[-76,-60],[-62,-26]])curve([2,-6,u*.5,v*.42,u,v],'#ffffff77',2.8/s);if(L>=8)lite(-60,-60,34,'#7af8ff',.5+.3*sin(T*2+d));pop()}blob([x+34*s,y-20*s,x+6*s,y-24*s,x-16*s,y-10*s,x-16*s,y+10*s,x+6*s,y+24*s,x+34*s,y+20*s],vert(y-24*s,48*s,'#7f6cf0','#c9489a'),K,4.4,.4)}
let THR=1 // thrust 0..1.6
function outsideBack(tin){
 const ok=k=>alive(RM(k))&&S1(RM(k))>=1,v=THR
 if(L<=2||L===3&&!ok('aft')){tail(-138,-62,.74,{co:tin?['#fff0c0','#e8a86a','#8a5a4a']:undefined});propeller(-190,-62,30,T*22,{v:.6*v});if(tin){blob([-50,-150,-66,-186,-10,-196,40,-176,56,-150],vert(-196,46,'#fff0c0','#e8a86a','#8a5a4a'),K,4.6,.5);for(let i=0;i<4;i++)line(-34+i*22,-150,-46+i*22,-182+4*i,'#8a5a4a88',3);for(let i=0;i<3;i++)curve([-60+i*60,24,-66+i*60,38,-54+i*60,44],K,9),curve([-60+i*60,24,-66+i*60,38,-54+i*60,44],'#e8a86a',4.6)}
  if(!ok('dome')){const b=2*sin(T*2);blob([90,-124,142,-104,170,-66,150,-22,90,-8],hor(90,84,'#58a8a8','#8ad0c0','#c8f0dc'),K,5,.5);blob([152,-52,184,-60+b,188,-46,158,-38],'#ffb09a',K,4,.5);blob([150,-38,178,-38-b,176,-26,150,-26],'#ff9a90',K,4,.5);dot(138,-84,17,'#fffbe8',K,4);dot(143,-82,8,K);dot(140,-86,3,'#fff');curve([120,-106,138,-110,154,-98],K,6)}}
 else if(ok('aft')){const e=ok('eng'),x=e?-592:-400;tail(x-10,-64,e?1.3:1);propeller(x-46-(e?26:16),-64,e?56:40,T*24,{ring:e,v:(e?1.3:.8)*v})}
 if(L>=9&&(L>9||UPS.tail>0)&&L<13){const k=L>9?1:E(0,1,UPS.tail);[[-196,-60],[ok('bay')?-520:-284,RH-50]].forEach(([x,y],i)=>{push(x-300*(1-k),y,.03*sin(T*31));alpha(k);curve([0,2,-50,26,-100,34],K,15);curve([0,2,-50,26,-100,34],'#ffd0a8',9);for(let j=1;j<5;j++)dot(-20*j,2+j*7,3,'#c2587a');nauti(-12,-10,27,-T*3,i?VIO:CORAL);pearl(-12,-10,6,.4);curve([6,-30,18,-46,30,-42+3*sin(T*20)],K,8);curve([6,-30,18,-46,30,-42+3*sin(T*20)],'#ffb0c8',4.4);pop();if(k>.98)propeller(x-100,y+34,30,T*30,{v:.9*v})})}
 if(L>=13){for(const [k,x,y] of [['core',-572,-RH-68],['bay',-530,RH-68]])if(ok(k)){tail(x-2,y,1.24);propeller(x-62,y,52,T*24,{ring:1,v:1.2*v})}}
 // the comb of the head: a crest, and the eye on its stalk
 const top=ok('tow')?-3*RH:ok('gal')?-2*RH:-RH;if(ok('tow')){const s=4*sin(T*1.1);blob([-52,top-14,-62,top-54,-34,top-86,-2,top-74,34,top-60,50,top-14],vert(top-86,76,'#8affff','#8a6cf4','#e0529a'),K,4.6,.5);for(const u of [-36,-12,14])line(u,top-20,u-6,top-62,'#ffffff66',3);curve([2,top-20,6,top-64,8+s,top-96],K,17);curve([2,top-20,6,top-64,8+s,top-96],'#ff9ab8',10);lite(12+s,top-108,46,'#c8f4ff',.6);dot(12+s,top-108,19,'#fffbf0',K,4.4);dot(19+s+2*sin(T*.7),top-108,9,'#2f8ac0',K,2.4);dot(21+s+2*sin(T*.7),top-109,4,K);dot(8+s,top-114,3.6,'#fff');curve([-6+s,top-118,10+s,top-129,28+s,top-119],'#e0528a',7)}
 // the flipper
 if(!tin){const y=lowY()+20,x=L>=6?170:10,b=.16*sin(T*1.7);push(x,y,b);blob([20,-10,-20,-12,-64,18,-104,56,-60,52,-10,30,24,14],grad(-104,-12,130,70,'#8a6cf4','#e0529a','#ffd9c0'),K,4.6,.5);curve([4,4,-34,18,-74,44],'#ffffff77',3);pop()}
 if(L>=5&&ok('tow')&&!rock.noflags){const N=crewFlags(),q=ceil(N.length/2);flagLine(-26,top-60,L>=13?-560:L>=10?-330:ok('eng')?-560:-180,L>=10?-2*RH-34:-RH-32,26,N.slice(0,q).reverse(),27);flagLine(34,top-60,L>=10?322:300,L>=13?-3*RH-28:L>=10?-2*RH-30:-RH-22,18,N.slice(q),27)}
 flagOf('au',top<-RH*2?-40:-70,top-24,40,{pole:52,d:-1})
}
// the front lamp is the eye of the animal
function headlight(on=1,a=.1,len=900){if(L<2||S1(RM('dome'))<1)return;const x=262,y=8;blob([x-54,y-12,x-20,y-30,x+22,y-26,x+34,y,x+14,y+26,x-30,y+22],vert(y-30,56,'#c9489a','#ff9ab0','#ffd9c0'),K,4.4,.5);if(on>.02){lite(x+10,y,58,'#fff2b0',.8*on);push(x+12,y,a);adding(()=>{alpha(.5*on);poly([0,-13,len,-len*.24,len,len*.24,0,13],grad(0,0,len,0,'#fff6cc','#ffeeb077','#ffeeb000'))});pop()}
 dot(x+4,y,20,on>.05?'#fffce0':'#6a6a98',K,4);dot(x+8,y+a*20,11,on>.05?radial(x+8,y,12,'#ffffff','#ffd84a','#ff8a3a'):'#3a3a6a',K,2.6);dot(x+10,y+a*22,4.4,on>.05?'#fff':K);curve([x-18,y-14,x+2,y-25,x+24,y-13],'#8a2f9a',7)}
// a searching light: a shell that opens over a pearl
function lampUp(x,y,a,on=1,len=1000,wd=.17){push(x,y,a);if(on>.02){lite(10,0,90,'#d8f8ff',on);adding(()=>{alpha(.5*on);poly([12,-12,len,-len*wd,len,len*wd,12,12],grad(0,0,len,0,'#e0fbff','#bff0ff66','#bff0ff00'))})}for(const d of [-1,1])fan(-15,0,33,PI/2+d*.62,d>0?AQUA:SEAG,5,.52);pearl(8,0,11,on>.05?.9:0);pop()}
// ---------- The little boat: a sea turtle with a glass shell ----------
function pod(x,y,a=0,o={}){push(x,y,a,(o.d??1)*(o.s??1),o.s??1);const w=sin(T*6*(o.v??.7)+x*.004)
 push(-40,20,.5+.35*w);blob([10,-8,-10,-12,-52,2,-66,22,-30,20,6,10],vert(-12,34,...SEAG),K,3.8,.5);pop()
 if(o.claw!==0){const C=['#ffd0b0','#ff7a6a','#a02a50'],f=o.out??1,h=(o.reach||[[104,34],[96,50]]).map((q,i)=>go([[70,44],[62,52]][i],q,f));h.forEach((q,i)=>{rigKey='pod'+i;const e=limb(44-i*14,24,q[0],q[1],44,44,[.2,1],[8,7,6],C,{ink:4});rigKey=null;push(e[2],e[3],e.a);const g=o.grip??.4;for(const s of [-1,1])blob([-4,s*2,4,s*(9+9*g),18,s*(11+11*g),31,s*(3+8*g),18,s*(3+4*g),6,s*1],vert(-20,40,...C),K,3.2,.4);dot(0,0,7,C[1],K,2.6);pop()})}
 poly([-60,2,-92,-8+6*w,-84,12],SEAG[1],K,3.6);if((o.v??.7)>.05)for(let i=0;i<6*(o.v??.7);i++){const e=(T*2+i/6)%1;bub(-84-90*e,2+12*sin(i*3),(3+4*rand(i))*(.6+e),1-e)}
 // shell, belly, head
 blob([-66,14,-40,36,30,38,70,18,30,24,-30,24],vert(14,26,'#fff0c8','#e8b88a'),K,4,.5);c.beginPath();c.moveTo(-70,16);c.bezierCurveTo(-72,-34,-34,-54,6,-54);c.bezierCurveTo(46,-54,70,-24,70,16);c.closePath();paint(grad(-70,-54,140,70,'#ffcf8a','#f07a5a','#8a2f6a'),K,5);for(const [u,v] of [[-50,-6],[-34,-32],[-22,-2]]){const p=[];for(let k=0;k<6;k++)p.push(u+12*cos(k*PI/3),v+11*sin(k*PI/3));poly(p,'#ffdcae88','#8a2f6a',2.6)}
 c.save();c.beginPath();c.arc(20,-14,35,0,TAU);c.clip();box(-20,-50,90,90,'#1f6a90');lite(20,-20,50,'#ffd27a',.5);const N=o.crew||[];N.forEach((n,i)=>podBall(n,N.length>1?4+i*(40/(N.length-1))-4*(i%2):18,10-(i%2)*13,N.length>2?11.5:14,i,o.mood));c.restore();dot(20,-14,35,null,K,8.4);dot(20,-14,35,null,'#8affe0',4);curve([4,-38,-4,-26,-6,-14],'#ffffffaa',5)
 push(66,6,.1*w);blob([-10,-14,14,-22,38,-14,42,2,22,14,-8,14],vert(-22,36,...SEAG),K,4,.55);dot(24,-7,6.4,'#fff',K,2);dot(26,-6,3,K);curve([18,7,30,8,40,2],K,2.6);pop()
 push(16,24,.4-.4*w);blob([16,-4,-8,-8,-40,22,-34,40,-8,28,16,12],vert(-8,48,...SEAG),K,4,.5);dot(-14,18,4,'#fff6c0aa');pop()
 if(o.lamp!==0){lite(96,2,56,'#fff2b0',.9);curve([92,-14,104,-26,112,-14],K,6);curve([92,-14,104,-26,112,-14],'#ffb0c8',3);pearl(112,-10,7,.8);push(112,-8,o.la??0);adding(()=>{alpha(.42);poly([0,-6,420,-84,420,84,0,6],grad(0,0,420,0,'#fff6cc','#ffeeb055','#ffeeb000'))});pop()}pop()}
function clampArm(){ // two coral arms hold the turtle
 for(const d of [-1,1]){const p=[POD[0]+d*50,RH+16,POD[0]+d*84,RH+34,POD[0]+d*70,RH+66];curve(p,K,15);curve(p,'#ff9ab8',9);pearl(p[4],p[5],7,.3)}}
let HELP=null
