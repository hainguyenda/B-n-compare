/* Original high-level defense scene, shared preview/export canvas. */
((g)=>{
'use strict';
const duration=28, strike=8.4, isolation=13.4, reverse=17.25, clear=23.7;
const waves=[17.65,19.12,20.88],landings=waves.map(x=>x+.48);
const marks=[[.3,'approach','Đàn áp đuôi'],[8.6,'impact','Va chạm'],[13.8,'isolate','Cô lập khoang'],[18.25,'counter','Phản đòn'],[25.5,'aftermath','Sau trận']];
const captions=[[0,'HOLD YOUR STATIONS'],[4.3,'THEY’RE COMING FROM THE REAR'],[8.75,'REAR BAY DOWN'],[13.65,'SEAL IT. REROUTE THE POWER.'],[17.65,'PULSE TO THE REAR!'],[24.3,'CREW SAFE. REAR BAY LOST.']];
const sat=x=>Math.max(0,Math.min(1,x)), sm=x=>{x=sat(x);return x*x*(3-2*x)}, mix=(a,b,k)=>a+(b-a)*k, rand=i=>{const x=Math.sin(i*91.73+7.1)*43758.54;return x-Math.floor(x)};
const palette={ink:'#121a22', trim:'#334955',edge:'#94b1a9',gold:'#f4bd76',sea:'#a9eadc',teal:'#66cdba',snow:'#cfdae2',damage:'#f37f65'};
const P=palette;
const oldArt=typeof location!=='undefined'&&new URLSearchParams(location.search).get('art')==='old';
const atlas=typeof Image==='function'&&!oldArt?new Image():null;
let artOk=false,artFailed=false;
const ready=atlas?new Promise(resolve=>{
 atlas.onload=()=>{artOk=true;resolve(true)};
 atlas.onerror=()=>{artFailed=true;resolve(false)};
 atlas.src='art/zombie-scout-atlas.webp?v=1';
}):Promise.resolve(true);
// Crops in half-resolution atlas plus chest pivots, measured independently for each pose.
// The transparent padding prevents WebP filter taps clipping fingers or the exhaust.
const poses=[
 {s:[31,73,210,327],pivot:[122,134],height:1},
 {s:[244,103,316,279],pivot:[126,99],height:.92},
 {s:[573,87,250,289],pivot:[92,115],height:.93}
];
function scoutPose(approach,fall,readyToLunge){
 return fall>.17?2:approach>.50&&readyToLunge?1:0;
}
function drawScout(c,pose,x,y,scale,tilt,fade=1){
 const p=poses[pose],h=103*scale*p.height,ratio=h/p.s[3];
 c.save();c.translate(x,y);c.rotate(tilt);c.globalAlpha=fade;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.drawImage(atlas,...p.s,-p.pivot[0]*ratio,-p.pivot[1]*ratio,p.s[2]*ratio,h);c.restore();
}

function state(raw){
 const t=Math.max(0,Math.min(duration,Number(raw)||0)),dt=t-strike,
  shock=dt>=0?Math.exp(-dt*3.5)*Math.sin(dt*23):0;
 return {t,dt,shock,damaged:dt>=0, panel:sm(dt/.45), seal:sm((t-isolation)/.48),
  jpmove:sm((t-9.25)/2.25), brmove:sm((t-10.75)/2.15), rotate:sm((t-15.05)/1.8),
  rearOn:t>=reverse, escaped:t>=clear, pulses:waves.filter(q=>q<=t), hits:landings.filter(q=>q<=t)};
}
function paint(c,seconds,showText=true){
 const S=state(seconds),t=S.t,F=1280,H=720;
 const seg=(a,b,d,e,col,w=2)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
 const poly=(points,q,edge=null,w=3)=>{c.beginPath();for(let j=0;j<points.length;j++)(j?c.lineTo:c.moveTo).call(c,...points[j]);if(q){c.closePath();c.fillStyle=q;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}};
 const rect=(x,y,w,h,q)=>{c.fillStyle=q;c.fillRect(x,y,w,h)};
 const box=(x,y,w,h,r,q,edge=P.ink,n=3)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=q;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=n;c.stroke()}};
 const oval=(x,y,rx,ry,q,edge=null,w=2)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=q;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}};
 const grad=(y,h,a,b,d)=>{const k=c.createLinearGradient(0,y,0,y+h);k.addColorStop(0,a);if(d)k.addColorStop(.48,b);k.addColorStop(1,d??b);return k};
 const led=(x,y,r,color)=>{oval(x,y,r*2.8,r*2.3,color+'25');oval(x,y,r*1.14,r,color);oval(x-.2,y-.4,r*.36,r*.33,'#f8f4e2')};
 const text=(s,x,y,n,q='#eaf2e9',align='center')=>{c.font='850 '+n+'px system-ui';c.textAlign=align;c.fillStyle=q;c.fillText(s,x,y)};
 const stroke=(points,q,w=2)=>poly(points,null,q,w);
 const mod=(x,n)=>((x%n)+n)%n;
 function star(x,y,r,q){poly(Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,v=r*(i%2?.43:1);return [x+Math.cos(a)*v,y+Math.sin(a)*v]}),q)}
 function ball(id,x,y,r,face,walk=0,alarm=false){
  const k={VN:['#bc3943','#f8d265'],JP:['#e7e9df','#d4484a'],BR:['#328967','#e4b94f'],US:['#b3464b','#536983'],CA:['#e7ece7','#b84244'],PH:['#3e5d8c','#b55553']}[id];
  c.save();c.translate(x,y+Math.sin(t*15+x*.02)*walk*2);c.scale(face,1);
  oval(0,r*.94,r*.8,r*.18,'#10182070');oval(0,0,r,r,k[0],P.ink,3.7);
  c.save();c.beginPath();c.arc(0,0,r-1.5,0,7);c.clip();
  if(id==='VN')star(-r*.18,-r*.14,r*.68,k[1]);
  if(id==='JP')oval(-r*.12,-r*.11,r*.45,r*.44,k[1]);
  if(id==='BR'){poly([[-r*.82,0],[0,-r*.64],[r*.87,0],[0,r*.64]],k[1]);oval(0,0,r*.36,r*.34,'#436786')}
  if(id==='US'){for(let j=-4;j<5;j++)rect(-r,r*j/4,r*2,r*.115,'#e9e7d3');rect(-r,-r,r*.87,r*.83,k[1]);for(let j=0;j<6;j++)oval(-r*(.78-j%3*.2),-r*(.64-Math.floor(j/3)*.24),1.4,1.2,'#d6dad9')}
  if(id==='CA'){rect(-r,-r,r*.40,r*2,k[1]);rect(r*.62,-r,r*.38,r*2,k[1]);star(-r*.07,-r*.12,r*.45,k[1])}
  if(id==='PH'){rect(-r,0,r*2,r,k[1]);poly([[-r,-r],[-r,r],[r*.32,0]],'#e8e4c9');star(-r*.48,0,r*.21,P.gold)}
  oval(0,0,r,r,grad(-r,r*2,'#f4f0d988','#f8f4e410','#12213181'));
  c.restore();
  for(const u of [.09,.51]){oval(u*r,-.12*r,r*.17,r*.24,'#f0f1db');oval((u+.06)*r,-.085*r,r*.073,r*.119,P.ink);}
  if(alarm)oval(r*.38,r*.38,r*.14,r*.14,P.ink);else seg(r*.24,r*.4,r*.56,r*.34,P.ink,2.5);
  c.restore();
 }
 function cloud(x,y,w,h,d){
  c.save();c.globalAlpha=d;
  const points=Array.from({length:9},(_,j)=>[x+j*(w/8),y-h*(.34+.41*rand(j*17+Math.floor(y)))]);
  c.beginPath();c.moveTo(x-35,y+h*.31);c.quadraticCurveTo(x-47,y-h*.34,points[0][0],points[0][1]);
  for(let i=1;i<points.length;i++){const [a,b]=points[i-1],[u,v]=points[i];c.bezierCurveTo(a+17,b-h*.29,u-24,v-h*.33,u,v)}
  c.quadraticCurveTo(x+w+40,y-h*.20,x+w+43,y+h*.22);
  c.quadraticCurveTo(x+w*.51,y+h*.65,x-35,y+h*.31);c.closePath();c.fillStyle=grad(y-h,h*1.55,'#8fa5b8','#5b7189','#374e63');c.fill();
  for(let i=1;i<points.length-1;i++){const [a,b]=points[i]; c.beginPath();c.ellipse(a+8,b+2,32+i%2*10,9+i%3*1.5,-.12,Math.PI*1.10,Math.PI*1.86);c.strokeStyle='#aabed04f';c.lineWidth=2;c.stroke()}
  c.restore();
 }
 c.setTransform(c.canvas.width/F,0,0,c.canvas.height/H,0,0);c.lineCap=c.lineJoin='round';
 rect(0,0,F,H,grad(0,H,'#0b1420','#21384b','#5b777e'));
 const lightning=[2.7,6.85,8.39,16.8,20.4].reduce((m,a)=>Math.max(m,(t>=a)?Math.exp(-(t-a)*11)*.36:0),0);
 if(lightning>.02)rect(0,0,F,H,'rgba(156,198,216,'+lightning*.55+')');
 for(let k=0;k<3;k++){
  const drift=t*(12+k*33);
  for(let j=0;j<5;j++){const x=mod(j*320-drift+77*k,1770)-160,y=124+39*k+35*rand(20+j*4+k);cloud(x,y,290+k*32,70+k*10,.73-k*.105)}
 }
 // City ridge: small windows and a road give the aircraft actual altitude.
 for(let k=0;k<3;k++){
  const pts=[[0,720]], yy=576+k*37;
  for(let j=0;j<27;j++)pts.push([j*54-10,yy-rand(j*7+k*113)*(77+k*9)]);
  pts.push([F,720]);poly(pts,['#344b59','#2b414c','#254149'][k]);
 }
 for(let i=0;i<23;i++){
  const x=mod(i*84-t*33,1590)-90,y=621+rand(i*7)*41,h=23+57*rand(i+47),w=24+rand(i*9)*41;
  box(x,y-h,w,h,2,'#243740','#324952',2);
  for(let z=0;z<4;z++)for(let k=0;k<3;k++)if(rand(z*4+i*21+k)>.42)rect(x+4+k*(w-8)/3,y-h+7+z*10,4,3,z%2?'#bea26f':'#85a199');
 }
 const rain=(n,depth)=>{for(let i=0;i<n;i++){const d=rand(i*17+29),x=mod(rand(i*29+18)*F-t*(153+82*d)*depth,F+76)-38,y=mod(rand(i*11+7)*H+t*(371+190*d)*depth,H+64)-32;seg(x,y,x-(7+d*28)*depth,y+(22+d*35)*depth,depth<1?'#94b9cc37':'#c4dbe27a',(.57+d*.55)*depth)}};
 rain(97,.64);
 if(lightning>.16&&t<17.05){const u=t>16?120:1090;stroke([[u,22],[u-22,70],[u-6,80],[u-37,123],[u-3,97]],'#b0d9ef72',5);stroke([[u,22],[u-22,70],[u-6,80],[u-37,123]],'#e2f6f4b0',2)}
 const X=669+Math.sin(t*1.18)*8-(S.escaped?sm((t-clear)/4)*34:0);
 const Y=353+Math.sin(t*2.1)*5+S.shock*17+S.panel*12-sm((t-22.4)/3.5)*17;
 const roll=Math.sin(t*1.53)*.013+S.shock*.073+S.panel*.035*(1-sm((t-18)/6));
 const WX=(x,y)=>[X+x*Math.cos(roll)-y*Math.sin(roll),Y+x*Math.sin(roll)+y*Math.cos(roll)];
 function spark(x,y,start,n=17,size=1,tone=P.gold){
  const d=t-start;if(d<0||d>1.2)return;
  c.save();c.globalAlpha=1-sm(d/1.2);
  for(let i=0;i<n;i++){const a=rand(i+213)*6.28,v=(45+160*rand(i+56))*size, dx=Math.cos(a)*v,dy=Math.sin(a)*v;const xx=x+dx*d,yy=y+dy*d+37*d*d;seg(xx,yy,xx-dx*.035,yy-dy*.035,i%4===0?'#faf8d9':tone,1.1+rand(i)*3)}
  c.restore();
 }
 function smoke(x,y,start,n,sc=1,fashion=0){
  for(let j=0;j<n;j++){const spawn=j*(fashion?.095:.19),d=t-start-spawn;if(d<0||d>2.3)continue;
   c.save();c.globalAlpha=(1-sm(d/2.3))*(fashion?.49:.59);
   oval(x-d*(fashion?85:65)*sc+rand(211+j)*15,y-d*22+rand(j+7)*13,(6+d*14)*sc,(5+d*10)*sc,j%3?'#20272d':'#706d62');c.restore();}
 }
 // The approaching pair use different vertical paths and silhouettes.
 function jet(x,y,scale,k,fall,phase){
  if(artOk){
   const chosen=scoutPose(phase,fall,k%4!==3);
   for(let j=0;j<8;j++){
    c.save();c.globalAlpha=(1-j/8)*.20*(1-fall*.50);
    const lift=chosen===1?26+j*2:44+j*2;
    oval(x-32*scale-j*9,y+lift*scale+rand(j*19+k)*11,3+j*1.5,4+j*.95,j%3?'#243644':'#889299');c.restore();
   }
   drawScout(c,chosen,x,y,scale,chosen===2?-.14-fall*.38:.05*Math.sin(t*4.1+k)-.12*phase,1);
   return;
  }

  c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(fall*(k%2?.72:-1.2)-.03);const shim=Math.sin(t*15+k)*4.5;
  for(let j=0;j<9;j++){c.save();c.globalAlpha=(1-j/9)*.30*(1-fall*.59);oval(-30-j*8,18+j*2+rand(j*19+k)*13,3+j*1.3,4+j*1.05,j%3?'#21323f':'#889299');c.restore()}
  const coat=k%3===0?'#756557':k%3===1?'#596776':'#5c625b';
  seg(-8,10,-10+shim,28,'#20272e',8);seg(7,10,13-shim,29,'#20272e',8);
  box(-24,-18,13,33,4,'#655e58',P.ink,3);for(const y of [-11,-4,4,11])seg(-22,y,-12,y,'#8c8170',1.6);
  if(fall<.69){const v=7+11*rand(Math.floor(t*39)+k*3);poly([[-25,14],[-9,13],[-15,20+v],[-32,21+v*.45]],P.gold);oval(-21,18,4,5,'#f9f3ca')}
  box(-14,-20,32,37,8,grad(-20,37,'#847f73',coat,'#353d43'),P.ink,3);
  for(const y of [-10,-2,6])seg(-10,y,13,y,'#a0a79d',1.2);
  seg(8,-7,27,-10,'#7a8676',7);seg(9,4,29,4,'#7a8676',6);oval(28,-9,4,4,'#89977e');oval(30,4,4,4,'#89977e');
  oval(-2,-27,16,18,'#7a8667',P.ink,3);poly([[-18,-29],[-14,-40],[-4,-44],[9,-42],[13,-32],[16,-27]],'#454e55',P.ink,2.4);seg(-11,-36,7,-37,'#899189',1.3);
  box(1,-31,13,7,2,fall>.4?'#978579':'#d5c28e',P.ink,1.8);
  if(fall>.3){star(15,-45,5,P.gold);seg(-10,11,11,12,'#cc985e',1)}
  c.restore();
 }
 function wing(x,y,k,impact){
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.14+.6*impact);const flap=Math.sin(t*7)*19;
  const wingShadow=grad(-105,154,'#738397','#384a5e','#233646');
  poly([[-17,0],[-50,-53-flap],[-128,-85-flap],[-163,-61-flap],[-131,-13],[-109,-23],[-113,13],[-82,3],[-64,30],[-42,18],[-20,34]],wingShadow,P.ink,5);
  poly([[13,0],[52,-54+flap],[114,-81+flap],[149,-77+flap],[147,-48+flap],[131,-23],[115,-28],[116,0],[91,-9],[77,21],[50,15],[26,31]],wingShadow,P.ink,5);
  stroke([[-23,1],[-64,-39-flap],[-133,-74-flap]],'#a4a6a8',4);
  stroke([[20,4],[70,-43+flap],[141,-68+flap]],'#a7a8a7',4);
  for(let j=0;j<4;j++){seg(-83-j*10,-19-j*6-flap,-68-j*12,-31-j*6-flap,'#27394c',2.5);oval(81+j*10,-22-j*5+flap,5+j%2,2.4,'#304256')}
  poly([[26,1],[60,31],[88,44],[69,44],[64,67],[36,48],[11,27]],'#435369',P.ink,4);
  box(-31,-20,74,54,15,'#657762',P.ink,5);for(let j=0;j<5;j++)seg(12+j*4,8,9+j*4,19,'#a9a99a',1.5);
  poly([[-22,0],[-78,2],[-67,12],[-22,19],[-6,11]],'#4d695d',P.ink,4);
  for(let j=0;j<7;j++)poly([[-66+j*7,9],[-62+j*7,16],[-61+j*7,10]],'#ecd7a6');
  oval(-20,-13,11,8,impact>.3?'#c69172':'#a6cf87',P.ink,2.5);oval(-20,-13,3,5,P.ink);
  c.restore();
 }
 for(let j=0;j<16;j++){
  const entry=1.05+j*.25, near=t<entry?0:sm((t-entry)/(4.6+(j%4)*.35));
  if(t<entry)continue;
  const baseX=X-460+rand(71+j*4)*165, surge=Math.sin(t*(1.9+rand(j+83))+.74*j)*19+15*Math.sin(t*4.37+j), xx=mix(-60-j*33,baseX,near)+surge;
  const yy=Y-190+rand(j*11+79)*340+Math.sin(t*(2.2+rand(2*j))+j)*22;
  let retreat=0;for(let k=0;k<landings.length;k++){const f=landings[k]+(j%4)*.069;if(t>=f&&j<6+6*k)retreat=Math.max(retreat,sm((t-f)/.82));}
  if(yy+retreat*254<H+54)jet(xx-retreat*(95+rand(j)*45),yy+retreat*248,.67+.22*rand(j+13),j,retreat,near);
 }
 if(t>5.25&&t<10.9){
  const k=sm((t-5.25)/(strike-5.25)), pos=WX(-300,64), f=Math.max(0,t-strike);
  wing(mix(-161,pos[0],k)-f*77,mix(114,pos[1],k)+f*f*55,.68+nearEdge(k)*.15,sm(f/.5));
 }
 function nearEdge(x){return Math.min(1,x*1.3)}
 // Main hull is drawn in a local moving frame so every ladder, bruise, cable and character travels together.
 c.save();c.translate(X,Y);c.rotate(roll);
 const frame=grad(-149,303,'#a7b1a2','#728b91','#3a4e5c');
 const plate=(x,y,w,h,q)=>{box(x,y,w,h,5,q,P.ink,2);seg(x+5,y+2,x+w-6,y+2,'#d3dcd570',1.8);for(const u of [x+4,x+w-4])for(const v of [y+5,y+h-5])oval(u,v,1.35,1.35,'#425561')};
 const grating=(x,y,w,h)=>{box(x,y,w,h,5,'#283c48',P.ink,3);for(let i=5;i<w-3;i+=7){seg(x+i,y+5,x+i,y+h-5,'#546d78',2);seg(x+i+1,y+6,x+i+1,y+h-6,'#9ba6a458',.8)}};
 const trunk=grad(-103,214,'#394d57','#263640','#152631');
 // Rear stabilizer and two slightly offset rotor disks, asymmetric by design.
 poly([[-416,-25],[-382,-75],[-318,-66],[-284,-33],[-314,25],[-409,24]],frame,P.ink,6);
 poly([[-386,-67],[-420,-114],[-461,-111],[-439,-54],[-410,-43]],grad(-115,75,'#839690','#4a6570'),P.ink,5);
 for(let j=0;j<5;j++)seg(-439+j*8,-105,-425+j*8,-58,'#32505eaa',1.7);
 for(let i=0;i<2;i++){const x=-110+i*153,y=-116-i*14;seg(x,y+29,x,y,P.ink,13);seg(x+2,y+23,x+2,y+5,'#9baba4',3);
  c.save();c.globalAlpha=.67;oval(x,y,209-i*47,13,'#829ca44a','#c2ddd069',1.4);c.restore();
  let cc=Math.cos(t*38+i*.91),ss=Math.sin(t*38+i*.91);
  poly([[x-188*cc,y+9*ss],[x-160*cc,y+4*ss],[x+190*cc,y-10*ss],[x+154*cc,y-5*ss]],'#b4c9c1aa');
  oval(x,y,16,7,'#778f92',P.ink,3);oval(x+4,y-2,6,3,'#bdcfbd');
 }
 poly([[-322,-55],[-277,-85],[-123,-87],[-94,-106],[143,-107],[195,-82],[290,-83],[362,-27],[370,38],[328,87],[198,99],[133,143],[-69,143],[-122,101],[-293,98],[-339,65]],frame,P.ink,7);
 poly([[-314,-39],[-275,-68],[-124,-71],[-92,-91],[140,-91],[190,-61],[287,-63],[339,-23],[348,35],[317,70],[-298,77],[-310,54]],trunk,P.ink,4);
 stroke([[-319,-40],[-278,-71],[-120,-73],[-89,-93],[142,-93],[193,-63],[286,-65],[347,-22]],'#d2ded0a3',2.3);
 poly([[-127,78],[153,77],[181,99],[129,141],[-59,141],[-90,122]],grad(75,68,'#526c77','#283e4a'),P.ink,4);
 // Lit inner compartments have specific workstations, not just a pattern of windows.
 const powered=!S.damaged;
 const floor=(x,y,w)=>{box(x,y,w,13,3,grad(y,13,'#85968f','#63737a','#425462'),P.ink,2);for(let p=x+11;p<x+w-4;p+=15)seg(p,y+8,p+6,y+5,'#c4d0a366',1.7)};
 floor(-310,25,640);floor(-298,76,610);floor(-81,129,219);
 const bay=(x,y,w,h,on)=>{
  box(x,y,w,h,3,grad(y,h,on?'#485f63':'#342f39',on?'#354d54':'#262e38',on?'#293d47':'#171c26'),P.ink,2.8);
  if(on){rect(x+4,y+3,w-8,3,'#dbdcc1');poly([[x+8,y+5],[x+w-8,y+5],[x+w-18,y+h-3],[x+17,y+h-3]],'#bedfb51b');}
  else {rect(x+4,y+3,w-8,2,'#593c44');if(Math.sin(t*12)>-.3)led(x+w-12,y+11,2.6,'#e88a6c')}
  for(let a=x+16;a<x+w-6;a+=18)for(let z=y+14;z<y+h-2;z+=12)seg(a,z,a+8,z,'#a9bbb31c',1);
 };
 bay(-319,-31,131,55,powered);
 bay(-182,-63,130,89,true);bay(-46,-64,183,91,true);bay(143,-51,111,77,true);bay(261,-37,74,62,true);
 bay(-315,42,123,32,powered);bay(-184,42,131,32,true);bay(-46,42,119,32,true);bay(79,42,137,32,true);bay(224,42,95,32,true);bay(-80,88,214,39,true);
 // Pipe runs and cable ties make each workstation readable at thumbnail scale.
 stroke([[-307,20],[-288,17],[-217,17],[-206,10],[-200,-9]],'#e0ac725e',2.2);
 stroke([[-174,-35],[-163,-29],[-152,-29],[-133,-15],[-83,-14],[-76,-19]],'#ccbe8673',2.4);
 stroke([[78,-53],[89,-58],[105,-58],[114,-48],[115,-31]],'#b3cba06f',2.3);
 stroke([[-298,64],[-286,69],[-216,69],[-212,60],[-199,58]],'#7a9c9e8c',2);
 for(let n=0;n<9;n++){const x=-116+n*22,y=n%2?-64:68;box(x,y,12,4,1,'#93a399',P.ink,1.2)}
 box(172,-66,88,16,3,'#344b57',P.ink,2);for(let k=0;k<6;k++)box(179+k*12,-62,6,5,1,k%2?'#e6ad65':'#7fb8ad',null);
 box(-37,-69,125,7,2,'#567384',P.ink,2);
 // Store racks (JP), transfer console, emergency generator (BR), a real cockpit (VN).
 for(let j=0;j<3;j++)for(let i=0;i<2;i++){const x=-310+j*23,y=-20+i*15;plate(x,y,19,12,powered?'#8c7860':'#554652');seg(x+4,y+5,x+14,y+5,'#dcc08988',1.5)}
 grating(-297,48,92,19);
 for(let k=0;k<5;k++){box(-169+k*20,-48,13,34,3,grad(-48,34,'#87998e','#3d565b'),P.ink,2);rect(-165+k*20,-45,3,16,'#b0c1a278');led(-162+k*20,-19,1.7,S.escaped?P.sea:P.gold);}
 for(let i=0;i<2;i++){
  box(-42+i*71,-18,65,27,5,'#445b61',P.ink,3);
  if(S.rearOn)for(let x=-35+i*71;x<-1+i*71;x+=9)led(x,-10,2.2,P.teal);
  else for(let x=-35+i*71;x<-1+i*71;x+=9)led(x,-10,2.1,i?P.gold:'#789a91');
  grating(-31+i*71,-3,48,7);
 }
 const wire=S.rearOn?P.sea:'#9e846e';
 stroke([[-89,41],[-77,47],[-21,47],[-9,42],[32,42],[43,50],[71,50]],wire,3);
 stroke([[210,-37],[225,-45],[260,-42],[295,-37]],'#7dada5',2.5);
 box(264,-29,59,40,6,'#385b68',P.ink,4);seg(273,-24,292,-24,P.sea,2);seg(274,-24,269,-12,'#8dd2c682',2);
 box(253,8,58,13,4,'#4b676e',P.ink,2.2);led(302,14,2.4,P.sea);
 box(119,-40,30,49,4,'#495f65',P.ink,3);grating(125,-33,19,27);
 for(let n=0;n<7;n++){const y=-43+n*17;seg(-197,y,-181,y,'#e0b07a',2.7);seg(123,y,138,y,'#e0b07a',2.7)}
 for(const x of [-198,-180,122,139])seg(x,-49,x,85,'#aa815e',2.4);
 for(let j=0;j<5;j++)plate(-66+j*28,98,24,12,j%2?'#516168':'#69716c');
 for(let j=0;j<7;j++)led(12+j*14,118,2.1,S.rearOn?P.sea:(j%3?P.gold:'#966d66'));
 plate(163,57,45,15,'#53757a');plate(235,53,64,17,'#597078');
 // Keep bodies from popping out at the shaft boundary; evacuation is continuous.
 const jpx=mix(-266,-146,S.jpmove),jpy=mix(47,5,S.jpmove);
 const brx=mix(-74,-179,S.brmove);
 ball('VN',291,-8,19,-1,0,S.damaged&&t<11);
 ball('JP',jpx,jpy,21,t<9.25?-1:1,S.jpmove>0&&S.jpmove<1,S.damaged&&t<11.8);
 ball('BR',brx,4,20,-1,S.brmove>0&&S.brmove<1,S.damaged&&t<13.6);
 ball('CA',12,-72,19,-1,0,S.damaged&&t<15);
 ball('US',195,5,18,t<10?1:-1);
 ball('PH',13,102,18,-1);
 if(S.seal){
  const len=66*S.seal;box(-187,-42,14,len,2,'#354b55',P.ink,2.3);
  for(let y=-38;y<-43+len;y+=10)seg(-186,y,-174,y,'#82978d',1.5);
  if(S.seal>.98)led(-180,-32,2.4,P.damage);
 }
 // Trusses and external plating remain after the bay is lost.
 for(let j=0;j<16;j++){const x=-280+j*36;plate(x,82,32,13,j%3===1?'#78978f':'#6f8b8b')}
 for(let j=0;j<18;j++){const x=-292+j*33;seg(x,-59,x+6,-60,'#d3dccc9c',1.3);}
 for(let x of [-258,184,267]){seg(x,99,x-14,128,P.ink,8);seg(x,99,x-14,128,'#687a81',3);oval(x-18,130,12,9,'#35434b',P.ink,3);oval(x-18,130,4,4,'#96aba7')}
 // Outer hatch swings, detaches, and stays absent. Reconstruction never hides the scar.
 if(S.panel<1){
  c.save();c.translate(-319,42);c.rotate(S.panel*1.5);
  box(-4,0,66,38,5,grad(0,38,'#979e91','#667f85','#4b636e'),P.ink,4);
  for(let j=0;j<6;j++)seg(3+j*9,8,3+j*9,30,'#53666c',2.2);
  seg(2,5,59,5,'#c4cab883',2);c.restore();
 }
 if(S.damaged){
  poly([[-320,52],[-308,47],[-304,55],[-286,51],[-291,69],[-272,65],[-276,77],[-298,82],[-320,72]],'#252831',P.ink,3);
  stroke([[-316,50],[-308,52],[-305,63],[-284,62],[-291,70],[-294,75]],'#d08365',2.5);
  led(-303,60,2.2,Math.sin(t*10)>.1?P.damage:'#81595a');
  stroke([[-301,51],[-305,69+Math.sin(t*12)*4],[-298,79+Math.sin(t*8)*6]],'#dabb7e',2.2);stroke([[-295,53],[-300,68],[-291,81+Math.sin(t*11)*7]],'#bd7060',1.8);
 }
 // Rear pulse head pivots visibly, while its source stays anchored to the upper work station.
 c.save();c.translate(34,-94);c.rotate(mix(.2,Math.PI-.07,S.rotate));
 box(-17,-12,59,25,8,grad(-12,25,'#8e9c91','#607584','#3a525a'),P.ink,4);
 box(39,-17,15,35,5,'#3b5a61',P.ink,2.8);for(let y=-9;y<13;y+=6)seg(40,y,48,y,S.rearOn?P.sea:'#7e9395',2);
 oval(0,0,8,8,'#536e71',P.ink,2);led(3,0,3.1,S.rearOn?P.sea:P.gold);c.restore();
 for(let j=0;j<4;j++){const xx=179+j*7;seg(xx,-82,xx,-111-j%2*7,'#93aaa9',2)}
 c.restore();
 const impact=WX(-314,55);
 if(S.damaged){
  spark(impact[0],impact[1],strike,38,1.22);
  if(S.dt<.22){oval(...impact,77*(1-S.dt*2),45*(1-S.dt*2),'#ffca7f83');oval(...impact,29,19,'#fff6cb');}
  smoke(impact[0],impact[1],strike,12,1.2);
  if(S.dt>.16&&S.dt<2.25){const d=S.dt-.16;c.save();c.translate(impact[0]-26-d*90,impact[1]+13+d*d*74);c.rotate(d*2.8);box(-23,-13,49,25,3,'#71848a',P.ink,3);for(let j=0;j<4;j++)seg(-19+j*11,-8,-19+j*11,8,'#43565d',2);c.restore()}
  for(let q=1;q<6;q++)if(t>strike+q*2.5)smoke(impact[0],impact[1],strike+q*2.5,10,.7,1);
 }
 for(let k=0;k<waves.length;k++){
  const d=t-waves[k];if(d<0||d>1.25)continue;
  const q=WX(-23,-91), x=q[0]-d*509,y=q[1]+d*166;
  c.save();c.globalAlpha=1-sm((d-.35)/.81);
  for(let j=0;j<3;j++){c.beginPath();c.ellipse(x+j*28,y-j*7,9+j*5,18+d*53+j*4,.32,0,7);c.strokeStyle=j?'#78cfc1':P.sea;c.lineWidth=j?2:4;c.stroke();}
  seg(q[0]-8,q[1],x+12,y,'#b1ede052',2);
  if(d<.14)oval(q[0]-4,q[1],28,19,'#a2f1d966');
  c.restore();
  if(d>.44&&d<.73){const size=15+(d-.44)*177;c.save();c.globalAlpha=1-sm((d-.44)/.29);oval(x+29,y,size,size*.6,'#c4eee54e');oval(x+29,y,size*.28,size*.25,'#edfbdbca');c.restore();}
  spark(q[0]-241,q[1]+83,waves[k]+.48,21,.8,P.sea);
 }
 rain(58,1.14);
 if(showText){
  box(30,24,219,39,7,'#172936ea',null);text('COUNTRY BY KAI',139,49,16,P.sea);
  box(1028,24,220,39,7,'#172936ea',null);text(S.escaped?'LEVEL MAX · HELD':'LEVEL MAX · STORM',1138,49,16,S.escaped?P.sea:'#f2ce97');
  const clue=captions.findLast(([at])=>at<=t)[1],ww=clue.length*13+64;
  box((F-ww)/2,653,ww,42,8,'#13212fe8',null);text(clue,F/2,681,24);
 }
}
function makeAudio(){
 const sampleRate=24000,N=duration*sampleRate,l=new Float32Array(N),r=new Float32Array(N);
 const ev=[[2.7,.16],[6.85,.15],[strike,.39],[isolation,.18],[reverse,.11],[17.65,.22],[19.12,.22],[20.88,.24],[23.7,.15]];
 for(let i=0;i<N;i++){
  const t=i/sampleRate,sw=sm(t/.07)*sm((duration-t)/.9),hz=[55,49,58.27,43.66][Math.floor(t/4)%4];
  let a=(rand(i*1.01)-.5)*.037+Math.sin(t*294)*Math.sin(t*24)*.028+Math.sin(t*2*Math.PI*hz)*.058+Math.sin(t*Math.PI*hz)*.022;
  for(const [e,v] of ev){const d=t-e;if(d<0||d>.87)continue;a+=v*Math.exp(-d*(e===strike?6:9))*(.58*Math.sin(2*Math.PI*(79*d+39*d*d))+.42*(rand(i*1.29)-.5));}
  l[i]=sw*a*.9;r[i]=sw*a;
 }
 return {length:N,sampleRate,getChannelData:i=>i?r:l};
}
const storm=Object.freeze({duration,marks,state,paint,makeAudio,ready,scoutPose,artMode:()=>oldArt?'old':artOk?'scout-atlas':artFailed?'missing':'loading'});
g.HeliDefense=storm;
if(typeof module==='object')module.exports=storm;
})(globalThis);
