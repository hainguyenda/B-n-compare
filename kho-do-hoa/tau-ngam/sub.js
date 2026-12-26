// ===================== The submarine =====================
// Units: the floor of the first cabin is y=0, up is negative. The boat always swims to the right; the sea moves.
const RH=136
let L=1,power=()=>1,stage=()=>1,lost={},flood={},doors={},rock={},SX=0,SY=0,PIT=0,UPS={}
// key, x0, x1, floor, from level, to level, where the module docks from
const PL=[['cab',-110,110,0,1,99,[0,1]],['dome',116,268,0,2,99,[1,0]],['lock',-184,-116,0,3,99,[-1,0]],['aft',-374,-190,0,3,9,[-1,0]],['eng',-566,-380,0,4,9,[-1,0]],
 ['gal',-120,120,-RH,5,99,[0,-1]],['tow',-58,58,-2*RH,5,99,[0,-1]],['torp',-28,234,RH,6,99,[0,1]],['dock',-264,-34,RH,7,99,[0,1]],
 ['med',-334,-126,-RH,10,99,[-1,-.4]],['gard',126,318,-RH,10,99,[1,-.4]],['coil',-262,-64,-2*RH,11,99,[-.3,-1]],['bay',-506,-270,RH,12,99,[-1,.3]],
 ['core',-548,-340,-RH,13,99,[-1,-.3]],['map',64,254,-2*RH,13,99,[.4,-1]]]
const RM=k=>PL.find(r=>r[0]===k),alive=r=>L>=r[4]&&L<=r[5]&&!(lost[r[0]]>=1),S1=r=>r[4]<L?1:stage(r[0])
const PX=-20,PY=-40 // the boat turns round this point
let SP=[0,0,0]
const toW=(x,y,P=[SX,SY,PIT])=>{const u=x-PX,v=y-PY,a=P[2];return[P[0]+PX+u*cos(a)-v*sin(a),P[1]+PY+u*sin(a)+v*cos(a)]}
const toS=(x,y,P=[SX,SY,PIT])=>{const u=x-P[0]-PX,v=y-P[1]-PY,a=-P[2];return[PX+u*cos(a)-v*sin(a),PY+u*sin(a)+v*cos(a)]}
const subPose=(lv,t)=>{const p=lv.sub?.(t)||[0,0,0],b=lv.calm??1;return[p[0]+7*b*sin(t*.6+lv.i),p[1]+10*b*sin(t*1.05+lv.i*2),(p[2]||0)+.013*b*sin(t*.8+lv.i)]}
const subPush=()=>{push(SX+PX,SY+PY,PIT);c.translate(-PX,-PY)}
const slideOf=r=>{const s=S1(r);if(s>=1)return[0,0];const e=(1-s)**2,d=r[6];return[d[0]*1150*e,d[1]*900*e]}
// ---------- Rooms ----------
const ROOM={}
let PULSE=0
const ROOMLIVE={}
let o_alarm=0
const roomPic=r=>{const w=r[2]-r[1];return layer('room_'+r[0],w+36,RH+26,()=>{c.translate(18,RH+16);c.save();cabPath(r);c.clip();ROOM[r[0]](w);box(-20,-7,w+40,12,vert(-7,10,...(SAND[r[0]]||SAND.def)));curve([-10,-6,w*.3,-8,w*.6,-6,w+10,-7],K,2);for(let i=0;i<w/14;i++)dot(8+i*14+6*rand(i),-3+2*rand(i*3),1.7,i%2?'#ffffffaa':'#8a5a7888');const g=c.createLinearGradient(0,-RH,0,0);g.addColorStop(0,'#14083c66');g.addColorStop(.4,'#14083c00');box(-20,-RH-20,w+40,RH+20,g);c.restore();cabPath(r);paint(null,K,10);cabPath(r);paint(null,RIMC[r[0]]||'#ffe0cc',5);cabPath(r);c.setLineDash([7,9]);paint(null,'#ffffff88',2);c.setLineDash([])},2.1)}
const SAND={def:['#ffe8c0','#c99a78'],lock:['#c8d4ff','#5a68b8'],core:['#8ab0ff','#2a3a98'],coil:['#c8b0ff','#4a2a98'],med:['#ffffff','#d8b8e0'],torp:['#ffc0e8','#8a3a88']},RIMC={cab:'#ffd9a8',lock:'#a8bcff',aft:'#ff9f9a',eng:'#ffc890',gal:'#ffb0a0',tow:'#e0c0ff',torp:'#ffa8e0',dock:'#a8f8ec',med:'#fff0fa',gard:'#c8ff9a',coil:'#9ae8ff',bay:'#ffc49a',core:'#8affec',map:'#ffc88a'}
// ---------- Stations: [room, x of the thing, kind, side the thing is on seen from the ball] ----------
const STN={helm:['cab',182,'wheel',1],lamp:['cab',84,'lever',-1],noseL:['dome',84,'lever',1],pump:['aft',60,'crank',-1],valve:['aft',150,'valve',1],throttle:['eng',170,'lever',1],stoke:['eng',150,'crank',-1],
 stove:['gal',92,'stove',-1],prep:['gal',150,'bench',1],peri:['tow',58,'peri',1],tubeA:['torp',222,'lever',1],rackT:['torp',30,'crank',-1],sonarD:['dock',84,'desk',-1],hatch:['dock',164,'valve',1],
 nurse:['med',104,'bench',1],garden:['gard',94,'plants',1],garden2:['gard',42,'plants',-1],coilL:['coil',70,'lever',-1],coilR:['coil',140,'crank',1],reel:['bay',112,'crank',-1],reel2:['bay',190,'lever',1],coreL:['core',30,'valve',-1],coreR:['core',178,'desk',1],sonar:['map',112,'desk',-1],chart:['map',122,'bench',1],lockV:['lock',52,'valve',1]}
const stAt=k=>{const s=STN[k],r=RM(s[0]);return[r[1]+s[1],r[3]-7]},stBall=k=>{const [x,y]=stAt(k);return[x-31*STN[k][3],y]}
const THING={}
// ---------- Hull ----------
const HUL={tin:['#b8e8dc','#58a8a8','#2a6078','#e8e0c0'],red:['#7f6cf0','#5a3fc8','#c9489a','#ffd9c0'],trim:'#ffe9d8'} // red: the grown animal, violet back, coral side, cream belly
const hasAt=(x,f)=>PL.some(r=>alive(r)&&S1(r)>=1&&r[3]===f&&x>=r[1]-9&&x<=r[2]+9)
function radii(r,R){const a=hasAt(r[1]-14,r[3]),b=hasAt(r[2]+14,r[3]),up=x=>hasAt(x,r[3]-RH),dn=x=>hasAt(x,r[3]+RH);return[a||up(r[1]+4)?6:R,b||up(r[2]-4)?6:R,b||dn(r[2]-4)?6:R,a||dn(r[1]+4)?6:R]}
const domePath=(e=0)=>{c.beginPath();c.moveTo(110,-RH-10-e);c.bezierCurveTo(222,-RH-18-e,306+e,-122-e*.4,306+e,-62);c.bezierCurveTo(306+e,-8+e*.4,240,18+e,110,18+e);c.closePath()}
function shells(rs,e,f,R,rim){for(const r of rs){if(r[0]==='dome')continue;const [dx,dy]=slideOf(r);push(dx,dy);c.beginPath();c.roundRect(r[1]-e,r[3]-RH-e,r[2]-r[1]+2*e,RH+2*e,radii(r,R));paint(f);pop()}}
const lampCol={med:'#e8fff8',gard:'#7affc0',coil:'#c98aff',core:'#7affe0',map:'#7affc0',dock:'#8ae8ff'}
// ---------- What sits outside ----------
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
// weapons on the hull. a = aim, q = seconds since the last shot
// ---------- The little boat ----------
const POD=[-149,RH+92]
function podBall(n,x,y,r,i,m){ball(n,x,y,r,1,{mood:m??3})}
