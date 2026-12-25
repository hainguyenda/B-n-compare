
// ===================== The watchtowers =====================
// World units: ground y=0, up is negative. Tower A stands left of the ravine, B on the far side, C to the west.
const RH=136,TW={A:{x:0,w:300,ld:-122},B:{x:960,w:240,ld:92},C:{x:-620,w:240,ld:92}}
let L=1,power=()=>1,stage=()=>1,twist={},lost={},burnt={} // twist: tower -> {rot,dx,dy}; lost: "B2" -> 0..1 fallen away
// room: tower, floor, kind, level it arrives, last level it stands
const PLAN=[['A',0,'gate',3],['A',1,'armory',3],['A',2,'shop',4],['A',3,'kitchen',6],['A',4,'radio',7],['A',5,'battery',11],
 ['B',0,'dock',5,9],['B',1,'bunk',5,9],['B',2,'cellar',6,9],['B',0,'pump',13],['B',1,'bunk2',13],['B',2,'tank',13],
 ['C',0,'garage',10],['C',1,'clinic',10],['C',2,'lift',10],['C',3,'green',13]]
const alive=r=>L>=r[3]&&L<=(r[4]??99),S1=r=>r[3]<L?1:stage(r[2])
const find=k=>PLAN.find(r=>r[2]===k&&alive(r))||PLAN.find(r=>r[2]===k)
const BR=[{id:'AB',a:'A',b:'B',f:2,x0:150,x1:840,from:5,to:8},{id:'AC',a:'A',b:'C',f:2,x0:-150,x1:-500,from:10,to:99},{id:'AB2',a:'A',b:'B',f:2,x0:150,x1:840,from:13,to:99}]
const sagAt=(b,u)=>4*(b.sag??(b.id==='AB'?34:b.id==='AC'?12:6))*u*(1-u)
function lights(){}
const lv0=()=>S?.lv||{}
// ---------- Materials ----------
function planks(x,y,w,h,a='#9a6238',b='#6d3f24',s=17){box(x,y,w,h,vert(y,h,a,b));for(let i=y+s;i<y+h;i+=s)line(x,i,x+w,i,'#2a141255',1.6);for(let i=0;i<w*h/2600;i++){const u=x+rand(i*7+w)*w,v=y+4+floor(rand(i*11)*h/s)*s;line(u,v,u,v+s-5,'#2a141244',1.5)}}
function log(x,y,w,r,col=['#c08a52','#8a5a34','#5a3622']){box(x,y-r,w,2*r,vert(y-r,2*r,...col),K,2.4,r*.6);for(let i=0;i<w/34;i++)line(x+10+i*34+8*rand(i),y-r*.3,x+26+i*34,y-r*.2,'#3a201688',1.5)}
function beam2(x,y,u,v,w,col='#a8703e'){line(x,y,u,v,K,w+4.4);line(x,y,u,v,col,w);line(x,y-w*.22,u,v-w*.22,'#ffffff26',w*.22)}
function lash(x,y,r=8){for(let i=-1;i<2;i++)line(x-r,y+i*4+2,x+r,y+i*4-2,'#e8d8a8',2.6);dot(x,y,r+1,null,'#3a201655',1.5)}
function stripes(x,y,w,h,a='#ffcf3a',b='#2a2436'){box(x,y,w,h,a,K,2);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.7)poly([x+i,y+h,x+i+h*.85,y+h,x+i+h*1.7,y,x+i+h*.85,y],b);pop()}
// a country's own flag, waving
function flagOf(n,x,y,w,o={}){const im=flags[n],m=7,h=w*.68;push(x,y);if(o.pole)line(0,4,0,-(o.pole),K,4.4),line(0,4,0,-o.pole,'#e0d0a8',2.2);const Y0=o.pole?-o.pole+1:0,d=o.d??1;c.scale(d,1)
 const P=i=>2.6*sin(T*5+(o.sd??0)-i*.8)*(i/m)*(w/34);c.beginPath();c.moveTo(0,Y0);for(let i=1;i<=m;i++)c.lineTo(i*w/m,Y0+P(i));for(let i=m;i>=0;i--)c.lineTo(i*w/m,Y0+h+P(i));c.closePath();paint('#fff',K,Math.max(1.8,w*.07));for(let i=0;i<m;i++){c.save();c.transform(1,(P(i+1)-P(i))/(w/m),0,1,0,0);const x0=i*w/m;c.drawImage(im,i*im.width/m,0,im.width/m,im.height,x0-.3,Y0+P(i)-x0*(P(i+1)-P(i))/(w/m),w/m+.6,h);c.restore()}pop()}
function flagLine(x0,y0,x1,y1,sag,list,w=26){wire(x0,y0,x1,y1,sag*2,K,2.6);const n=list.length;list.forEach((k,i)=>{const u=(i+.5)/n,x=mix(x0,x1,u),y=mix(y0,y1,u)+4*sag*u*(1-u);push(x,y,.08*sin(T*3+i));box(-w/2-1.4,-1,w+2.8,w*.68+2.8,K);c.drawImage(flags[k],-w/2,.4,w,w*.68);pop()})}
// ---------- Rooms ----------
const FLOORCO=['#b87c46','#74461f']
const shelf=(x,y,w,co='#8a5228')=>box(x,y,w,7,co,K,2)
function flame(x,y,w,h,sd=0){lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}}
let liftA=0,o_alarm=0
// new rooms are hoisted in from above on a rope; the ground floors rise out of the scaffold
function slide(r,s){if(s>=1)return[0,0,0];const e=1-s;return r[2]==='gate'||r[1]===0?[0,RH*e*.0,0]:[0,-560*e*e,.05*sin(e*9)*e]}
const twOf=t=>twist[t]||{}
function pushTower(t){const q=twOf(t),X=TW[t].x;push(X+(q.dx??0)+(q.px??0),(q.dy??0));c.rotate(q.rot??0);c.translate(-(q.px??0),0)}
// The same lean for a person standing on that tower
function onTower(x,y){for(const t of ['A','B','C']){const q=twist[t];if(!q||abs(x-TW[t].x)>TW[t].w/2+90||y>-6)continue;const p=q.px??0,u=x-TW[t].x-p,a=q.rot??0;return[TW[t].x+(q.dx??0)+p+u*cos(a)-y*sin(a),(q.dy??0)+u*sin(a)+y*cos(a),a]}return[x,y,0]}
const TINTS={A:['#c98a4e','#8a5530','#d9422e'],B:['#8fa6c4','#566a8e','#3c7fd0'],C:['#9ab87a','#5d7a4e','#2f9a5a']}
function ladder(x,y0,y1,o={}){const w=o.w??11;for(const [q,z] of [[K,6.4],['#d9a55a',3.4]]){line(x-w,y0,x-w,y1,q,z);line(x+w,y0,x+w,y1,q,z)}for(let v=min(y0,y1)+8;v<max(y0,y1);v+=14){line(x-w,v,x+w,v,K,5);line(x-w,v,x+w,v,'#e8c278',2.6)}}
// The first bamboo hut. It is carried up to the very top each time the tower grows.
const topOf=t=>{let m=0;for(const r of PLAN)if(r[0]===t&&alive(r)&&!(lost[t+r[1]]>0)){const s=S1(r);if(s>0)m=max(m,r[1]+(r[1]===0?s:E(0,1,s)))}return m}
const hutH=()=>max(2,topOf('A')) // in floors
const hutY=()=>-hutH()*RH-(L<3?0:2)
const crewFlags=()=>S?ALL.filter(n=>JOIN[n]<S.i||(S.lv.news||[]).includes(n)&&T>(S.lv.join?.[n]??1.2)):[]
const tw_o={} // per level switches for the outside parts
function structure(o={}){
 for(const t of ['C','B','A']){
  const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>0),w=TW[t].w;if(t==='A'||R.length||t==='B'&&L>=9&&L<13){pushTower(t)
   if(t==='A'&&L<4){const h=2*RH;push();if(R.length){c.beginPath();c.rect(-400,-900,800,900-RH*(R.find(r=>r[1]===0)?S1(R.find(r=>r[1]===0)):0)-RH*(R.find(r=>r[1]===1)&&S1(R.find(r=>r[1]===1))>=1?1:0));c.clip()}stilts(h,w*.86);if((lv0().lad?.(T)??0)<h-30)ladder(0,-2-(lv0().lad?.(T)??0),-h);pop()}
   if(t==='B'&&L>=9&&L<13){push(0,-(twOf('B').dy||0));ruin(o);pop()}
   for(const r of R.sort((a,b)=>a[1]-b[1]))roomAt(r)
   if(t==='A')hut(hutY(),{dark:power(0,hutY())<.2,...(o.hut||{})})
   pop()}}
}
function structureFront(o={}){
 for(const t of ['C','B']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)),w=TW[t].w;if(!R.length)continue;pushTower(t)
  const f=topOf(t),y=-f*RH-4,all=PLAN.filter(r=>r[0]===t&&alive(r)).every(r=>S1(r)>=1);if(t==='B'){if(all||L<9||L>=13){if(!lv0().noroof?.(T))for(const x of [-w/2,w/2]){pole(x,y-74,y,7,['#c4d0e4','#7d8fb0','#3f4c70'],0)}rail2(-w/2-4,w/2+4,y,'#8fa6c4');if(!lv0().noroof?.(T))pointRoof(w,y-70,L>=13?['#6fd0b0','#2f8a78','#ffcf3a']:['#6f8fd0','#3a5296','#c9d6ee']);if(!lv0().noroof?.(T))flagOf(L>=13?'pl':'br',0,y-158,40,{pole:46,sd:2})}}
  else{rail2(-w/2-4,w/2+4,y,'#7dbf6a');box(-w/2-14,y-6,w+28,12,vert(y-6,12,'#f2f6fc','#9ab87a','#5d7a4e'),K,2.8,2);flagOf('ca',-w/2+8,y-20,40,{pole:64,sd:4})}pop()}
 pushTower('A');if(L>=4||L===3&&S1(find('armory'))>=1)aLadders();hutFront(hutY(),o.hut||{});pop()
}
function aLadders(){}
function innerLadders(){for(const t of ['A','B','C']){const R=PLAN.filter(r=>r[0]===t&&alive(r)&&S1(r)>=1&&!(lost[t+r[1]]>0)).map(r=>r[1]);if(!R.length)continue;pushTower(t);for(const f of R)ladder(TW[t].ld,-f*RH-6,-(f+1)*RH-10,{w:10});pop()}}
// A ledge for a gun on the outside wall
// Hanging bridge. br: 0 whole … 1 broken; sway in px
const bridgeY=(b,x)=>{const u=sat((x-b.x0)/(b.x1-b.x0));return -b.f*RH-7+sagAt(b,u)}
// Hoisting rope and hook for the rooms that arrive
function deliveries(lv){for(const k in lv.build||{}){const r=find(k);if(!r)continue;const t=T-lv.build[k];if(t<0||t>1.9)continue;const s=S1(r),w=TW[r[0]].w,X=TW[r[0]].x,y=-(r[1]+1)*RH;if(r[1]>0&&s<1){const o=slide(r,s);for(const d of [-1,1])line(X+d*w*.45,y+o[1],X,y+o[1]-120,K,5),line(X+d*w*.45,y+o[1],X,y+o[1]-120,'#d9b06a',2.6);line(X,y+o[1]-120,X,y-2200,K,6);line(X,y+o[1]-120,X,y-2200,'#d9b06a',3);dot(X,y+o[1]-120,9,gold,K,3)}
  if(r[1]===0&&s<1)for(let i=0;i<8;i++)puff(X+(rand(i*3+floor(t*9))-.5)*w*1.1,-RH*s-10,40,i,.6);if(s>=1&&t<1.7){const q=t-.9;for(let i=0;i<14;i++){const u=X+(i%2?1:-1)*(w/2+90*rand(i)*(1-exp(-4*q)));puff(u,-r[1]*RH-10-24*rand(i+3)*q,34+60*q,i,.7*(1-q/.8))}sparkle(X,-(r[1]+.5)*RH,q*.7,16,'#ffe08a',3)}}}
// ---------- Parts that hang on the outside ----------
function collar(y,w,k=1){for(const d of [-1,1])for(let i=0;i<5;i++){push(d*(w/2),y+i*9-18,0,d,1);const l=(46+8*(i%2))*k;poly([0,-6,l,6+i*3,0,6],grad(0,0,l,0,'#c9a85a','#f4e0a0'),K,2.2);pop()}box(-w/2-10,y-22,w+20,13,'#b98f4c',K,2.6,3);for(let i=0;i<w/30;i++)lash(-w/2+8+i*30,y-15,5)}
function canopy(x,y,co=['#ff8a3a','#ffffff'],s=1){push(x,y,.08*sin(T*2.4+x*.01),s);for(const u of [-58,-22,22,58])line(u,-128,0,-30,K,2.6);c.beginPath();c.moveTo(-72,-126);c.bezierCurveTo(-64,-206,64,-206,72,-126);c.quadraticCurveTo(54,-138,36,-126);c.quadraticCurveTo(18,-138,0,-126);c.quadraticCurveTo(-18,-138,-36,-126);c.quadraticCurveTo(-54,-138,-72,-126);c.closePath();paint(co[0],K,3.6);c.save();c.clip();poly([-36,-120,-26,-190,0,-196,0,-120],co[1]);poly([36,-120,44,-190,80,-150,72,-120],co[1]);lite(-30,-176,50,'#ffffff',.4);c.restore();pop()}
// ===================== Weapons. Origin: floor under the mount; returns the muzzle =====================
