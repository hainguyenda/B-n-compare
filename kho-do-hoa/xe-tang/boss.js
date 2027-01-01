// ===================== Bosses (cel painted: heavy ink, three flat tones, one sun top-left) =====================
// L8 HOOKJAW: a zombie tow truck. Its face is the cab, the grille is its jaw and the tow boom arches over its head like
// a scorpion tail. It never hits people: it steals things (the caravan).
const MUST=['#ffd66a','#f0aa2a','#9a5a14'],RUST=['#c8703a','#9a4a22','#5a2a12']
function ik(bx,by,tx,ty,L1,L2,up=-1){const dx=tx-bx,dy=ty-by,d=clamp(hypot(dx,dy),abs(L1-L2)+1,L1+L2-1),a=atan2(dy,dx),b=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));const a1=a+up*b;const jx=bx+L1*cos(a1),jy=by+L1*sin(a1);return[jx,jy,bx+(jx-bx)+L2*cos(atan2(ty-jy,tx-jx)),jy+L2*sin(atan2(ty-jy,tx-jx))]}
// o: {tip:[x,y] world target for the hook, jaw 0..1, roll, lid, hit 0..1, chain:[x,y] (towing), brake}
function hookjaw(x,y,o={}){
 const bob=3*sin(T*13)*(o.still?0:1),r=o.roll??0
 push(x,y)
 for(const wx of [-170,150])tyre(wx,-52,54,r/54)
 if(o.brake)for(let i=0;i<4;i++)puff(-170-30-i*30,-20,40+i*16,T+i,.5*o.brake,1)
 push(0,bob)
 const tip=o.tip?[o.tip[0]-x,o.tip[1]-y-bob]:[120,-520],[jx,jy,hx,hy]=ik(-210,-170,tip[0],tip[1],290,330,-1)
 figure(5,()=>{
  // boom (behind the cab)
  bone(-210,-170,jx,jy,[[0,22,22],[.5,18,18],[1,16,16]],RUST,{r:6,ink:5,sh:8,hi:4})
  bone(jx,jy,hx,hy,[[0,16,16],[.6,12,12],[1,10,10]],RUST,{r:6,ink:5,sh:7,hi:3})
  // bed and cab
  cel([-290,-96,-290,-170,-60,-176,-50,-96],MUST,{r:10,ink:5,sh:14,hi:6})
  cel([-64,-96,-64,-270,-20,-300,130,-300,200,-200,262,-180,262,-96],MUST,{r:22,ink:5,sh:18,hi:7,over:()=>{if(!INKP){box(-290,-130,560,10,'#00000033');for(const [a,b,w] of [[-250,-150,40],[10,-250,30],[180,-130,26]])dot(a,b,w,RUST[1]+'aa',null,0,w*.6)}}})
  // grille jaw: upper teeth fixed, the bumper is the lower jaw
  const jw=o.jaw??0;push(240,-140);cel([-12,-44,34,-40,40,6,-12,6],CHROME,{r:6,ink:4,sh:8,hi:4});if(!INKP)for(let i=0;i<4;i++)poly([-6+i*11,6,4+i*11,6,-1+i*11,20],'#fff8e0',K,2);pop()
  push(236,-96,jw*.45);cel([-20,-6,48,-6,52,22,-20,26],CHROME,{r:8,ink:4,sh:8,hi:4});if(!INKP)for(let i=0;i<4;i++)poly([-8+i*12,-6,2+i*12,-6,-3+i*12,-20],'#fff8e0',K,2);pop()
 })
 // hook and its cable
 line(hx,hy,hx,hy+40,K,6);push(hx,hy+40);c.beginPath();c.arc(0,22,20,-PI/2,PI*.9);paint(null,K,13);c.beginPath();c.arc(0,22,20,-PI/2,PI*.9);paint(null,'#b8c0cc',6);pop()
 // the face: windshield with two headlamp eyes
 push(50,-232);cel([-96,-52,80,-52,110,30,-96,30],['#8ad0ff','#4a98d8','#1a5a98'],{r:14,ink:4,sh:10,hi:6})
 const lid=o.lid??.3;look2(-40,-6,26,22,{col:['#fff6c0','#ffd23a','#e08a10'],lid:lid+.1,tl:.35,skin:MUST[1],glow:.5,look:[.6,.2]});look2(44,-6,26,22,{col:['#fff6c0','#ffd23a','#e08a10'],lid:lid,tl:-.35,skin:MUST[1],glow:.5,look:[.6,.2]});pop()
 // beacon
 const on=(T*3%1)<.5;push(40,-304);box(-26,-18,52,20,on?'#ffb02a':'#a0601a',K,4,8);pop();if(on)lite(40,-316,160,'#ffa02a',.6)
 if(o.hit)lite(60,-200,260,'#ffffff',.5*o.hit)
 pop();pop()
 return[x+hx,y+hy+62+bob]}
// ---------- THE CART COLOSSUS: a giant made of chained shopping trolleys ----------
// Its carts have a dark backing so the giant reads as one heavy body; the original trolley of Level 1 never has one.
const CARTTEX={};function cartTex(tint){return CARTTEX[tint]??=tex(220,180,x=>{const o=c;c=x;init();c.translate(112,166);poly([-72,-116,74,-108,54,-52,-58,-52],'#1c0f1ce6');trolley(0,0,1,{spin:0,ghost:1,plain:1});box(-100,-142,24,14,tint,K,2.6,5);c=o})}
// body layout: [group, x along/at, y, rot, scale, tint]
const CC_UNITS=(()=>{const U=[],t=['#2a78d8','#2ab87a','#8a4ad8','#2a78d8'];let k=0
 for(let r=0;r<4;r++)for(let q=0;q<3;q++)U.push(['torso',-150+q*150+(r%2)*14,-520-r*100,(rand(k)-.5)*.22,1.35,t[k++%4]])
 for(const s of [-1,1])for(let r=0;r<3;r++)U.push([s<0?'legL':'legR',s*110,-60-r*150,PI/2+(rand(k)-.5)*.25,1.1,t[k++%4]])
 for(const s of [-1,1])for(let r=0;r<4;r++)U.push([s<0?'armL':'armR',70+r*120,0,(rand(k)-.5)*.4,1.05,t[k++%4]])
 return U})()
// o: {rise 0..1, swing [l,r] (radians, + = down toward the front), apart 0..1 (the lock opened), lid, look}
function colossus(x,y,o={}){
 const rise=o.rise??1,ap=o.apart??0,sw=o.swing||[0,0],bob=8*sin(T*2.2)*(1-ap),sink=(1-rise)*700,S=.85
 const sh=g=>g==='armL'?[-250,-840]:[250,-840],ang=g=>g==='armL'?PI-1.15+sw[0]:1.15-sw[1]
 const pose=(g,px,py)=>{if(g==='armL'||g==='armR'){const [sx,sy]=sh(g),a=ang(g);return[sx+cos(a)*px,sy+sink+bob+sin(a)*px,a]}return[px,py+sink+bob,0]}
 push(x,y,0,S)
 c.save();c.beginPath();c.rect(-4000,-4000,8000,4000+4);c.clip()
 CC_UNITS.forEach((u,i)=>{const [g,px,py,rt,s,tint]=u;let [X,Y,a]=pose(g,px,py),R=rt+(a?a-(g==='armL'?PI:0):0)
  if(ap>0){const q=sat(ap*1.35-rand(i)*.35),gx=-1150+i*64,hgt=-260-300*rand(i+5);X=mix(X,gx,q);Y=mix(Y,0,q)+hgt*4*q*(1-q);R=mix(R,0,q)+(1-q)*q*10*(rand(i)-.5)}
  push(X,Y,R,s*(g==='armL'?-1:1),s);c.drawImage(cartTex(tint),-112,-166,220,180);pop()})
 if(ap<.08){push();alpha(1-ap/.08);for(let i=0;i<CC_UNITS.length-1;i++){const p=CC_UNITS[i],q=CC_UNITS[i+1];if(p[0]!==q[0])continue;const [x1,y1]=pose(p[0],p[1],p[2]),[x2,y2]=pose(q[0],q[1],q[2]);for(let k=0;k<7;k++){const u=k/6;ring(mix(x1,x2,u),mix(y1,y2,u)-50,7,K,6);ring(mix(x1,x2,u),mix(y1,y2,u)-50,7,'#b8c0cc',3)}}pop()}
 let lock=null
 if(ap<.35){push();alpha(1-ap/.35);const hy=-1020+sink+bob;push(0,hy,.05*sin(T*1.3));c.drawImage(cartTex('#d8342c'),-210,-320,420,344);look2(-62,-120,32,24,{col:['#ffd0c0','#ff3a2a','#8a0a10'],lid:o.lid??.25,tl:.4,skin:'#3a2030',glow:.7,slit:1,look:o.look||[0,.3]});look2(62,-120,32,24,{col:['#ffd0c0','#ff3a2a','#8a0a10'],lid:o.lid??.25,tl:-.4,skin:'#3a2030',glow:.7,slit:1,look:o.look||[0,.3]});pop()
  push(0,-700+sink+bob);figure(6,()=>{cel([-90,-76,90,-76,90,76,-90,76],['#ffd45a','#f2b21e','#b0720e'],{r:14,ink:6,sh:16,hi:7});cel([-90,-104,90,-104,90,-70,-90,-70],['#ff6a5a','#d8342c','#8a1a1a'],{r:10,ink:6,sh:6,hi:3})});box(-34,-24,68,14,K,null,0,5);lite(0,-17,80,'#fff2a0',.35+.3*sin(T*5));dot(0,34,16,null,'#8a5a14',5);box(-5,34,10,24,'#8a5a14');pop();pop()}
 c.restore();pop()
 return{lock:[x,y+(-700-17+sink+bob)*S]}}
