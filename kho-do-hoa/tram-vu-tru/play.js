// ===================== The player: turns the story into pictures =====================
let S=null,START=[0],DUR=0,KB=[],bare=0,clean=0 // clean: vertical Shorts crop the sides, so only the boss bar stays
const keyed=(k,t,j)=>{if(t<=k[0][0])return k[0][j];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][j],k[i][j],E(k[i-1][0],k[i][0],t));return k.at(-1)[j]}
// a camera key is [t,x,y,zoom] or [t,'pod',dx,dy,zoom]: it then stays with that pod while the wheel turns
const camKey=k=>typeof k[1]==='string'?(()=>{const p=pod(k[1]);return[p[0]+k[2],p[1]+k[3],k[4]]})():[k[1],k[2],k[3]]
const camAt=(ks,t)=>{let i=0;while(i<ks.length-1&&t>=ks[i+1][0])i++;const a=camKey(ks[i]);if(t<ks[0][0]||i===ks.length-1)return a;const b=camKey(ks[i+1]),u=E(ks[i][0],ks[i+1][0],t);return a.map((v,j)=>j===2?exp(mix(Math.log(v),Math.log(b[2]),u)):mix(v,b[j],u))}
// ---------- Subscribe card for people on a TV: a real QR code of https://www.youtube.com/@CountriesByKai (version 3, level M) ----------
// 29 modules + 4 blank modules on every side, plain black on white, whole pixels (m = pixels of one module), nothing drawn over it
const QR='11111110010111100111001111111|10000010111110011111101000001|10111010001100001001001011101|10111010000010101000001011101|10111010100100110111001011101|10000010001101010011101000001|11111110101010101010101111111|00000000011111100110000000000|10101010011011001000100010010|00010100001110011100101001001|01011010101010100010100000111|01100001010001100100100010010|10010010011100100001111001011|11101000000111001100011101001|10010011010000100110010101011|00000001110111011111101001010|01000111000000101100111101011|00011001110010001000101001101|10011011110111000100111100011|01100101011000010110000001010|10110010111010011100111110000|00000000110101001111100010111|11111110000010101001101011011|10000010001001100110100011001|10111010111100100100111110011|10111010001101101000000010111|10111010110100001101110111001|10000010010000011100100010010|11111110100111100101101111011'.split('|')
function qrCard(x,y,k,m=13,from=1){if(k<=0)return;const q=13,S=(QR.length+8)*q,W=S+26,H=S+215,cx=W/2,z=m/q;push(round(x+(1-k)*(from>0?1960-x:-x-W*z-40)),round(y),0,z)
 box(6,12,W,H,'#0006',null,0,14);plaque(0,0,W,H);label('Watching on TV?',cx,45,58,'#ffd24a',K,11,'center',F1);label('Scan to join our next survival!',cx,97,35.5,'#fff',K,8,'center',F1)
 box(8,125,S+10,S+10,K,null,0,8);c.fillStyle='#fff';c.fillRect(q,10*q,S,S);c.fillStyle='#000';c.beginPath();QR.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='1'){let n=1;while(r[i+n]==='1')n++;c.rect((5+i)*q,(14+j)*q,n*q,q);i+=n}});c.fill()
 label('Every subscriber helps',cx,640,30,'#fff',K,7,'center',F1);label('our little channel grow.',cx,671,30,'#fff',K,7,'center',F1);pop()}
const F1='Lilita'
function plaque(x,y,w,h,col=['#3f55c0','#1b2264']){ // enamelled board with a light edge
 box(x,y+6,w,h,'#0a061f88',null,0,20);box(x,y,w,h,vert(y,h,...col),K,5,20);c.save();c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,17);c.clip();box(x,y,w,h*.42,'#ffffff1c');c.restore();box(x+6,y+6,w-12,h-12,null,'#fff6eacc',2.4,15);for(const u of [x+15,x+w-15])dot(u,y+h/2,3.6,'#7af8ff',K,1.6)}
function hud(lv,o){
 if(o<=0)return;if(!clean){push(0,-140*(1-o));plaque(26,26,470,104);box(38,38,96,80,vert(38,80,'#fff2c4','#ffc23a'),K,3.4,14);label(lv.tag||'LEVEL',86,55,19,'#7a2a12',null,0,'center',F1);label(lv.num,86,88,lv.num.length>2?36:50,'#e0402a',K,lv.num.length>2?4:7,'center',F1)
 label(lv.title,150,63,lv.title.length>17?29:35,'#fff',K,7,'left',F1);const n=S.count();label(n+' / 25 COUNTRIES',151,101,24,'#ffe08a',K,5,'left',F1);pop()
 push(0,-140*(1-o));plaque(1514,26,380,104,['#2f7f9e','#17305c']);label('ZOMBIES DOWN',1538,57,23,'#cfe6ff',K,4,'left',F1);let k=KB[lv.i];for(const q of S.kills){if(q>T)break;k++}label(String(k).replace(/\B(?=(\d{3})+$)/g,','),1870,57,31,'#fff',K,6,'right',F1)
 {const q=sat(lv.air?.(T)??.96),hot=q<.36;label('AIR',1538,101,25,hot&&sin(T*9)>0?'#ff8a7a':'#8fffe8',K,4,'left',F1);box(1588,91,200,20,'#0f1a30',K,2.6,9);if(q>.02)box(1590,93,196*q,16,hor(1590,196,hot?'#ff5a3a':'#4affc0',hot?'#ffb04a':'#4ab8ff'),null,0,7);label(round(q*100)+'%',1870,101,27,hot?'#ffb0a0':'#fff',K,5,'right',F1)}pop()}
 if(lv.boss){const b=lv.boss,h=keyed(b.hp,T,1),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]+1.2,b.hp.at(-1)[0]+1.6));if(a>0){push(0,-120*(1-a));plaque(616,26,776,70,['#8a2a4a','#3a1030']);label(b.name,1004,48,27,'#ffd9b0',K,6,'center',F1);box(644,66,720,17,'#0a0c2a',K,3,8);if(h>.005)box(646,68,716*h,13,vert(68,13,'#ffb0a0','#ff3a4a','#b0123a'),null,0,6);pop()}}
}
function shutters(k){ // the airlock iris closes over the picture between two levels: k=1 closed, 0 open
 if(k<=.001)return;const r=1180*(1-k)**.8,n=10,a0=k*1.5;c.save();c.beginPath();c.rect(-10,-10,1940,1100);if(r>2){for(let i=0;i<=n;i++){const a=a0-i*TAU/n;i?c.lineTo(960+r*cos(a),540+r*sin(a)):c.moveTo(960+r*cos(a),540+r*sin(a))}c.closePath()}const g=c.createRadialGradient(960,540,0,960,540,1150);g.addColorStop(0,'#fff6ea');g.addColorStop(.5,'#ff9a7a');g.addColorStop(1,'#8a3a62');c.fillStyle=g;c.fill('evenodd');c.clip('evenodd')
 for(let i=0;i<n;i++){const a=a0+i*TAU/n,x=960+r*cos(a),y=540+r*sin(a),b=a+PI/2+.42;line(x,y,x+1500*cos(b),y+1500*sin(b),K,15);line(x+5,y+5,x+1500*cos(b)+5,y+1500*sin(b)+5,'#ffffff55',5);const u=x+230*cos(b+.2)+0,v=y+230*sin(b+.2);dot(u,v,10,'#ffc93a',K,4)}c.restore()
 if(r>2){c.beginPath();for(let i=0;i<=n;i++){const a=a0+i*TAU/n;c.lineTo(960+r*cos(a),540+r*sin(a))}c.closePath();paint(null,K,16);paint(null,'#7af8ff',5)}}
function levelCard(lv){
 if(T<.55&&lv.i>0)shutters(1-E(.12,.55,T));if(T>2.7||lv.nocard)return
 const q=sat((T-.4)/.24),f=1-E(2.35,2.7,T);if(q<=0)return
 push();alpha(q*f);box(0,372,1920,338,'#0d0a2edc');for(const y of [366,708]){box(0,y,1920,8,'#fff6ea',K,3);box(0,y+2.4,1920,3.2,'#7af8ff')}pop()
 push(960,484,0,(1+1.1*(1-q)**2));alpha(q*f);label('LEVEL '+lv.num,0,0,170,'#ffc93a',K,26,'center',F1);pop()
 push(960,606,0,1);alpha(E(.7,.95,T)*f);label(lv.title,0,0,72,'#fff',K,15,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((T-.9-i*.14)/.22);if(s<=0)return;push(960+(i-(N.length-1)/2)*230,800-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,52,i%2?-1:1,{mood:3,ns:1,gear:HATS[n]||0});label(NAME[n],0,50,30,'#fff',K,8,'center',F1);pop()})
}
function showNew(lv){
 for(const [t0,name,sub,b] of lv.show||[]){const t=T-t0;if(t<0||t>2.6)continue;const q=sat(t/.18),f=1-E(2.35,2.6,t)
  c.font='52px '+F1;const w=max(480,c.measureText(name).width+190);push(960,(lv.boss?212:186)-50*(1-q));alpha(q*f);plaque(-w/2,-46,w,sub?98:84,['#1fa08a','#14526a']);box(-w/2+16,-30,92,sub?66:54,'#ffd24a',K,3.4,10);label('NEW',-w/2+62,sub?4:-2,32,'#a5321e',null,0,'center',F1);label(name,-w/2+126,sub?-8:-2,50,'#fff',K,9,'left',F1);if(sub)label(sub,-w/2+128,31,25,'#ffe08a',K,5,'left',F1);pop()
  if(b){const X=960+(b[0]+b[2]/2-cam.x)*cam.z,Y=540+(b[1]+b[3]/2-cam.y)*cam.z,g=sat((t-.25)/.15)*f,r=1+.5*(1-sat((t-.25)/.25))**2;if(g>0){push(X,Y,0,r);alpha(g*(.8+.2*sin(T*13)));const p=b[2]/2*cam.z+14,z=b[3]/2*cam.z+14,m=min(46,p*.5,z*.5);for(const e of [-1,1])for(const u of [-1,1]){const P=[e*p,u*(z-m),e*p,u*z,e*(p-m),u*z];pathL(P,K,15);pathL(P,'#7af8ff',9);pathL(P,'#fff6ea',3)}pop()}}
 }
 for(const [t0,text,good,wy] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.65,1.9,t);const under=(lv.show||[]).some(r=>r[0]<t0+1.9&&r[0]+2.6>t0);push(960,wy??(under?320:250)+(lv.boss?18:0),good?0:.012*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+120;poly([-w/2-34,-40,w/2+34,-46,w/2+14,42,-w/2-14,46],good?vert(-44,88,'#35a86a','#17603f'):vert(-44,88,'#ff5a40','#a5201e'),K,6);label(text,0,2,66,'#fff',K,12,'center',F1);pop()}
 if(lv.qr){const [t0,t1,sd]=lv.qr;if(T>t0&&T<t1){const k=E(t0,t0+.4,T)*(1-E(t1-.35,t1,T));sd<0?qrCard(26,150,k,13,-1):qrCard(1386,150,k)}}
 if(lv.cta){const [t0,a,b]=lv.cta,t=T-t0,D=lv.cta[3]??4.6;if(t>0&&t<D){const q=E(0,.35,t)*(1-E(D-.35,D,t));push(1894,1052+190*(1-q),-.012);const w=560;line(-w+60,-150,-w+60,40,K,20);line(-w+60,-150,-w+60,40,'#8b97b0',13);line(-70,-150,-70,40,K,20);line(-70,-150,-70,40,'#8b97b0',13);plaque(-w,-142,w,112);label(a,-w/2,-107,32,'#fff',K,7,'center',F1);label(b,-w/2,-64,40,'#ffd24a',K,8,'center',F1);push(-w+34,-146,.3*sin(T*9)*exp(-((t-.6)%1.6)*2));bell(0,14,34);pop();pop()}}
}
function talk(lv){
 for(const [t0,n,text,len] of lv.lines||[]){const t=T-t0,D=len??2.5;if(t<0||t>D)continue;const p=S.spot(n);if(!p)continue
  const X=960+(p.x-cam.x)*cam.z,Y=540+(p.y-(p.top??54)-(p.air||0)-cam.y)*cam.z-12,q=sat(t/.13),f=1-E(D-.2,D,t);c.font='37px '+F1;const w=c.measureText(text).width+52,bx=clean?clamp(X,w/2+232,1688-w/2):clamp(X,w/2+20,1900-w/2),by=clamp(Y-46,190,1020)
  push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-68,w,66,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-34,37,'#2a1430',null,0,'center',F1);pop()}
}
// ---------- One picture ----------
function applyState(lv,t){ // everything about the station at one moment, worked out from the level
 T=t;L=lv.L;ZERO=lv.zero?(typeof lv.zero==='function'?lv.zero(t):lv.zero):L<7?1:0;RING=lv.ring?lv.ring(t):L>=8?1:0;ROT=(lv.rot0||0)+(lv.turn?lv.turn(t):L>=8?t*.045:0);LX=lv.lx?lv.lx(t):L>=8?-566:-196
 PST={...lv.pst?.(t)};for(const k in lv.build||{}){const b=lv.build[k];PST[k]={...PST[k],k:sat((t-b)/.9)}}
 POW=lv.power?k=>lv.power(k,t):()=>1;AIRP=lv.airp?k=>lv.airp(k,t):()=>sat((lv.air?.(t)??.96)*1.05);LOCK=lv.lock?.(t)||{out:0,in:0};SHIELD=lv.shieldT?.(t)??0;FLOW=lv.flow?.(t)??1;EUP=lv.eup?.(t)??0;wind=lv.wind?.(t)??.3}
function setup(i){const lv=LV[i],q=T;S={i,lv,tracks:{},Z:[],shots:[],tl:[],hits:[],kills:[]};Object.assign(S,simulate(lv));applyState(lv,0)
 const crew=ALL.filter(n=>JOIN[n]<lv.i||(lv.news||[]).includes(n));S.crew=crew.filter(n=>!(lv.missing||[]).includes(n));for(const n of S.crew)S.tracks[n]=track(n,lv)
 S.count=()=>ALL.filter(n=>JOIN[n]<lv.i).length+(lv.news||[]).filter((n,k)=>T>(lv.join?.[n]??(.9+k*.14))).length
 S.spot=n=>{if(lv.spots?.[n]){const p=lv.spots[n](T);if(p)return{x:p[0],y:p[1],top:p[2]}}const w=S.tracks[n]&&where(n);return w?{x:w.x,y:w.y,air:0}:null};T=q}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}return min(a,24)}
const podList=()=>['lock',...PN,'core'].filter(k=>has(k))
function boat(lv,t,sil){ // the whole station with everybody in it
 sunWings(lv.wingK?lv.wingK(t):L>4?1:0,lv.wingTilt?.(t)??0);wheel();spokes();if(!PST.lock?.gone)neck();const pods=podList();for(const k of pods)podBack(k)
 if(!sil){for(const k in STN){const p=STN[k][0];if(!has(p)||(PST[p]?.k??1)<1||L<(STN[k][4]||0)||PST[p]?.bare)continue;const [x,y]=stAt(k);push(x,y,0,STN[k][3],1);THING[STN[k][2]]();pop()}}
 lv.under?.(t);const out=[];if(!sil)for(const n of S.crew){if(lv.hide?.(n,t))continue;const w=where(n);if(w.suit){out.push([n,w]);continue}const sad=!w.mood&&(AIRP(podOf(S.tracks[n][segI(S.tracks[n],t)].a)||'core')<.3||(lv.alarm?.(t)??0)>.4);crewBall(n,w,{mood:sad?1:undefined,...lv.look?.(n,t)})}
 lv.inside?.(t);for(const k of pods)podFront(k);if(has('lock'))lockDoors();if(!sil)bunting();lv.fit?.(t);if(!sil)drawTulips();for(const [n,w] of out)crewBall(n,w,lv.look?.(n,t))}
function paint1(i,t){
 if(!S||S.i!==i)setup(i);const lv=S.lv;c=ctxMain;applyState(lv,t);HITS=S.hits;F=round(t*60);S0T=START[i]
 const cm=HCAM||camAt(lv.cam,t);cam={x:cm[0],y:cm[1],z:cm[2]};if(!HCAM&&!lv.boss&&lv.L>=9&&RING>=1)cam.z*=1+.12*E(.78,.84,cm[2])*(1-E(.96,1.3,cm[2]));if(!HCAM){cam.x+=6*sin(t*.5)/cam.z;cam.y+=5*sin(t*.63+1)/cam.z;const p=lv.punch?.(t)||0;cam.z*=1+p}
 const q=shaking(lv),p=typeof lv.pal==='function'?lv.pal(t):lv.pal
 sky(p,lv.skyO?.(t)||{});driftBack();push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,.004*sin(t*.4)+(lv.roll?.(t)??0),cam.z);c.translate(-cam.x,-cam.y)
 if(SILO){silh(lv,t,p);pop();air2({dust:.6});return}
 lv.far?.(t);drawHorde(false);lv.back?.(t);boat(lv,t);drawHorde(true);lv.mid?.(t);drawShots();shield(SHIELD);lv.front?.(t);pop()
 if(lv.dark){const d=lv.dark(t);if(d>0)darkness(d,lv.lamps?.(t)||[])}
 air2(lv.dustO?.(t)||{});lv.flashes?.forEach(k=>{const q=t-k;if(q>=0&&q<.5){push();alpha((q<.07||q>.13?1-q*2:.2)*.75);box(0,0,1920,1080,'#e8f4ff');pop()}})
 lv.over?.(t);if(bare)return;finish(lv,t)}
function finish(lv,t){hud(lv,(lv.nohud?0:1)*E(2.2,2.6,t));showNew(lv);talk(lv);levelCard(lv);if(lv.wrap!==0&&t>lv.dur-.34)shutters(E(lv.dur-.34,lv.dur-.02,t))}
let ctxMain=null
let DK=null
function darkness(d,L0){
 DK??=createCanvas(480,270);const x=DK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,480,270);x.fillStyle=`rgba(4,6,24,${d})`;x.fillRect(0,0,480,270);x.globalCompositeOperation='destination-out'
 for(const [wx,wy,r,a] of L0){const X=(960+(wx-cam.x)*cam.z)/4,Y=(540+(wy-cam.y)*cam.z)/4,R=r*cam.z/4*(1+.03*sin(T*11+wx));const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a??1})`);g.addColorStop(.45,`rgba(0,0,0,${(a??1)*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 c.imageSmoothingQuality='high';c.drawImage(DK,0,0,1920,1080);c.imageSmoothingQuality='low'
 for(const [wx,wy,r,a,col] of L0)if(col!=='')lite(960+(wx-cam.x)*cam.z,540+(wy-cam.y)*cam.z,r*cam.z*.8,col||'#ff9a3a',.3*(a??1))
}
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1);for(const n in JOIN){const i=LV.findIndex(l=>(l.news||[]).includes(n));JOIN[n]=i<0?LV.length-2:i}
{let r=0;for(const lv of LV){lv.rot0=r=lv.rotFix??r;if(!lv.hook)r+=lv.turn?lv.turn(lv.dur):lv.L>=8?lv.dur*.045:0}}
{let k=0;LV.forEach((lv,i)=>{KB[i]=k;S={lv};k+=lv.nohud||lv.hook?0:simulate(lv).kills.length});S=null}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
const clipAt=(lv,t)=>{let a=0;for(const h of lv.hook){if(t<a+h[2])return[h[0],h[1]+t-a,a,h];a+=h[2]}const h=lv.hook.at(-1);return[h[0],h[1]+h[2],a-h[2],h]}
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){tidy();clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();const q=t-START[i];if(LV[i].hook){const [j,u,a0,h]=clipAt(LV[i],q),o=h[3]||{};bare=1;SILO=o.sil??null;SILOZ=o.horde??0;HCAM=o.cam?.(q-a0)??null;try{paint1(j,u)}finally{bare=0;SILO=null;HCAM=null}ctx.restore();ctx.save();T=q;F=Math.round(q*60);c=ctx;hookOver(LV[i],q)}else paint1(i,q);ctx.restore()},
 getScript:()=>({version:1,film:'station',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`);j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`);for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}if(q.title!==undefined){if(typeof q.title!=='string'||q.title.length>26)throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)}for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}});j.levels.forEach((q,i)=>{const lv=LV[i];if(!lv)return;if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])});S=null},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;if(LV[i].lines)LV[i].lines=b.lines.map(q=>q.slice());if(LV[i].warn)LV[i].warn=b.warn.map(q=>q.slice())});S=null},
 events(){return LV.map((lv,i)=>{if(lv.hook)return{start:START[i],dur:lv.dur,num:lv.num,hook:lv.hook.map(h=>[h[0],h[1],h[2],h[3]?.title?1:0]),shots:[],kills:[],build:[],show:[],warn:[],shake:[],sfx:lv.sfx||[],news:0};setup(i);return{start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,shots:S.shots.map(s=>[s.t0,s.t,'tulip',s.x||0,0]),kills:S.Z.filter(z=>z.tk>0&&z.tk<lv.dur).map(z=>[z.tk,z.how,0]),build:Object.values(lv.build||{}),show:(lv.show||[]).map(q=>q[0]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],sfx:lv.sfx||[],news:(lv.news||[]).length}})},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}
