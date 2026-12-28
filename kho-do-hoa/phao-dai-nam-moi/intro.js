// ===================== Before the hook: a real comment, and the channel's thank-you =====================
// The words are the viewer's own, letter for letter, from the Zombie Watchtower episode. No like or reply numbers are shown.
// Behind it runs the picture that the hook starts with, 3.6 s earlier, so the last frame here flows into the hook's first frame.
const ASKED={who:'@陽光群島-j2w',say:'New year fortress please'}
const F2='Talk'
let IA=null,IB=null
function softBack(k){ // the scene out of focus
 if(k<=0)return;const m=ctxMain.canvas;IA??=createCanvas(480,270);IB??=createCanvas(120,68);const a=IA.getContext('2d'),b=IB.getContext('2d')
 a.imageSmoothingQuality=b.imageSmoothingQuality='high';a.globalCompositeOperation='copy';b.globalCompositeOperation='copy';a.drawImage(m,0,0,480,270);b.drawImage(IA,0,0,120,68);a.drawImage(IB,0,0,480,270)
 push();alpha(k);c.imageSmoothingQuality='high';c.drawImage(IA,0,0,1920,1080);c.imageSmoothingQuality='low';box(0,0,1920,1080,'rgba(16,10,58,.46)');pop()}
const HCOL=[['#ff5a78','#f0214a'],['#ff8fbc','#ff4f8f'],['#ff6f9a','#e8265c'],['#ffb6d3','#ff7fb2']]
function heart(x,y,r,rot=0,i=0,ink=1,sx=1){if(r<6)return;push(x,y,rot,sx,1);const p=(s)=>{c.beginPath();c.moveTo(0,r*.95*s);c.bezierCurveTo(-r*1.5*s,r*.05*s,-r*1.12*s,-r*1.02*s,-r*.46*s,-r*.88*s);c.bezierCurveTo(-r*.16*s,-r*.82*s,0,-r*.58*s,0,-r*.42*s);c.bezierCurveTo(0,-r*.58*s,r*.16*s,-r*.82*s,r*.46*s,-r*.88*s);c.bezierCurveTo(r*1.12*s,-r*1.02*s,r*1.5*s,r*.05*s,0,r*.95*s);c.closePath()}
 p(1);const g=HCOL[i&3];paint(vert(-r,2*r,...g),ink?K:null,max(2,r*.11));push(-r*.45,-r*.44,-.6);dot(0,0,r*.24,'#ffffffcc',null,0,r*.13);pop();pop()}
function smiley(x,y,r){dot(x,y,r,radial(x,y,r,'#ffe98a','#ffcf3a','#f5a81c'));for(const d of [-1,1]){dot(x+d*r*.56,y+r*.14,r*.2,'#ff7a6a88',null,0,r*.13);c.beginPath();c.arc(x+d*r*.36,y-r*.08,r*.17,PI*1.08,PI*1.92);c.lineCap='round';c.strokeStyle='#6a3a10';c.lineWidth=r*.1;c.stroke()}c.beginPath();c.arc(x,y+r*.04,r*.48,.16*PI,.84*PI);c.stroke()}
// the channel's own face: the little Earth with dark glasses, here with a party hat
const LAND=[[-15.5,-9,-10,-14,-3,-14.5,-1,-10,-5,-7,-4,-3,-8,-1,-9,3,-13,-1,-17,-3],[-8,4,-3,4,0,8,-3,13,-5,18,-8,13,-10,8],[5,-16,11,-15,17,-9,18,-3,13,-2,9,-5,5,-6,4,-11],[7,1,13,0,16,4,13,11,9,14,6,8,5,4]]
function kaiBall(x,y,r,o={}){const k=r/19,cy=y-r*(1-(o.sq||0));o.shade!==0&&dot(x,y+4,r*(1.02-.3*(o.up||0)),'#0f0a2e66',null,0,r*.17)
 const H=o.hands,A=H.map((h,i)=>arm('kai',i,x,cy,k,[x+h[0]*k,cy+h[1]*k],[.4*(i?-1:1),1]))
 lite(x,cy,r*2,'#ffd88a',.35);push(x,cy,o.tilt||0,k*(1+(o.sq||0)*.8),k*(1-(o.sq||0)));dot(0,0,18.6,radial(0,0,20,'#6fd0ff','#2a8fe8','#134f9e'),K,2.5)
 c.save();c.beginPath();c.arc(0,0,17.4,0,TAU);c.clip();for(const q of LAND)blob(q,'#58c84a','#1f7a34',1);c.beginPath();c.arc(-4,-5,24,0,TAU);c.rect(40,-30,-80,60);c.fillStyle='#0a1a5a3a';c.fill('evenodd');dot(-7,-12,6,'#ffffff44',null,0,3);c.restore()
 // glasses and a big smile
 c.beginPath();c.moveTo(-6.4,6.4);c.quadraticCurveTo(2.6,8.2,11.6,6);c.quadraticCurveTo(9.4,14.4,2.8,14.4);c.quadraticCurveTo(-4,14.4,-6.4,6.4);c.closePath();paint('#7a1430',K,1.8);c.save();c.clip();dot(3,14.6,5,'#ff7a8a',null,0,3.4);box(-6,5.4,18,3.1,'#fff');c.restore()
 line(-17.6,-4.4,-9,-3.6,K,3);for(const d of [0,1]){push(-3.6+d*12.6,-.6,d?.03:-.02);poly([-7,-4.6,5.8,-4.6,5,3.6,2.6,5,-3.8,5,-6.2,3.4],'#15151c',K,2);poly([-4.6,-3.2,-1.8,-3.2,-4,3,-5.4,2],'#ffffffaa');poly([-.6,-3.2,.8,-3.2,-1.6,3.8,-2.8,3.8],'#ffffff66');pop()}line(1.8,-3.6,4,-3.6,K,3)
 push(-2,-14,-.16);poly([-9.6,1.4,0,-23,9.6,1.4],PK,K,2.4);c.save();c.beginPath();c.moveTo(-9.6,1.4);c.lineTo(0,-23);c.lineTo(9.6,1.4);c.closePath();c.clip();for(let i=0;i<4;i++)poly([-14,-3-i*8,14,-9-i*8,14,-6-i*8,-14,0-i*8],GL);c.restore();dot(0,2,10.4,GD,K,2,3);dot(0,-23,4,'#fff',K,2);pop();pop()
 A.forEach(e=>hand(e[2],e[3],e.a,k))}
const KX=1440,KY=945,KR=152
function introOver(t){
 const RING=2.46,out=1-E(2.62,2.92,t);softBack(1-E(2.76,3.3,t))
 const air=t<1.32?sat((t-.86)/.46):1,X=mix(1830,KX,air),lift=t<1.32?150*4*air*(1-air)+(1-air)*-420:t<2.5?26*abs(sin((t-1.32)*5.6))*sat((t-1.62)/.1):26*abs(sin((2.5-1.32)*5.6))*(1-sat((t-2.5)/.12)),Y=KY-lift
 const sq=t>1.32?.2*exp(-9*(t-1.32))*cos((t-1.32)*22):-.05*sin(air*PI),thr=sat((t-1.52)/.12),k=KR/19
 const HY=Y-KR-37*k // the big heart rides on his palms until he throws it
 const w=t-1.64,sway=sin((t-1.64)*9)
 const hold=[[12.5,-33],[-12.5,-33]],open=[[25+2*sway,-19-3*sway],[-25+2*sway,-19+3*sway]],hs=hold.map((p,i)=>[mix(p[0],open[i][0],E(1.6,1.8,t)),mix(p[1]-3*sin(thr*PI),open[i][1],E(1.6,1.8,t))])
 const from=[KX,KY-KR-37*k-40]
 // hearts: one burst from the big heart, then a stream out of both open hands. The golden ring of light turns each one into confetti
 const kids=(front,conf)=>{for(let i=0;i<190;i++){const st=i>=80,b=st?1.7+.8*(i-80)/110:1.77+.05*rand(i),fr=(i%5)===0;if(fr!==front)continue;const q=t-b;if(q<0)continue
   const a=st?-PI/2+(i%2?1:-1)*(.1+1.35*rand(i*3+1)):TAU*rand(i*7+2),v=(st?1150:1500)*(.35+1.35*rand(i*5+3)),wx=i%3?1:1.9,sx=cos(a)<0?wx:1,o=st?[KX+(i%2?25:-25)*k,KY-KR-19*k]:from,e=(1-exp(-1.9*q))/1.9
   const at=q=>{const e=(1-exp(-1.9*q))/1.9;return[o[0]+v*cos(a)*1.25*sx*e+16*sin(q*5+i),o[1]+v*sin(a)*.82*e-46*q]}
   const p0=at(max(0,RING-b)),tm=max(b,RING+hypot(p0[0]-KX,p0[1]-(KY-KR))/3100),r=(17+38*rand(i*11+5)**1.6)*(fr?1.25:1)
   if(t<tm){if(conf)continue;const p=at(q),z=sat(q/.13);heart(p[0],p[1],r*z*(1+.08*sin(t*11+i)),.32*sin(q*4+i),floor(rand(i*13+2)*4))}
   else{if(!conf)continue;const u=t-tm,p=at(tm-b),fade=1-E(3.2,3.56,t);if(fade<=0)continue;push();alpha(fade);if(u<.2)lite(p[0],p[1],r*3.2,'#ffe08a',(1-u/.2)*.4);for(let j=0;j<3;j++){const ang=TAU*rand(i*3+j*17),s=130+260*rand(i+j*31),x=p[0]+s*cos(ang)*(1-exp(-3*u))/3*1.6,y=p[1]+s*sin(ang)*(1-exp(-3*u))/3*1.6+240*u*u;if(j===2&&i%3===0)star(x,y,r*.42,u*4+i);else{push(x,y,u*7+i+j,1,cos(u*13+i*2+j));box(-r*.32,-r*.17,r*.64,r*.34,CC[(i+j)%6],K,2,2);pop()}}pop()}}}
 kids(false,0)
 // the channel says thank you
 if(t>.86&&out>0){push();alpha(out);kaiBall(X,Y,KR,{hands:hs,sq,tilt:t<1.32?-.25*(1-air):.05*sway*E(1.6,1.8,t),shade:t<1.2?0:1,up:sat(lift/200)})
  if(t<1.8){const g=t<1.64?1:0,fly=w>0?w*500:0;const pop=w>0?sat(w/.14):0;if(pop<1)heart(X,HY+10-3*k*sin(thr*PI)-fly,(92+24*sin(sat((t-1.32)/.2)*PI))*(1+.5*pop),.04*sin(t*20),0)}
  const n=sat((t-1.34)/.16);if(n>0){push(KX,1000,0,n);box(-222,-30,444,62,'#171c50ee',GL,4,31);label('COUNTRIES BY KAI',0,2,43,'#fff',K,8,'center',F1);pop()}pop()}
 kids(true,0)
 // the comment
 const cd=1+.035*exp(-7*t)*cos(t*24)-.0,cy=100-14*E(.9,1.2,t)
 if(out>0){push(960,cy+165,0,cd*(1+.12*(1-out)));alpha(out);const L=-700;box(L+8,-151,1400,330,'#05031a77',null,0,44);box(L,-165,1400,330,'#ffffff',K,8,44)
  dot(L+118,-70,62,vert(-132,124,'#9a6af0','#6a34c8'),null);label('陽',L+118,-68,70,'#fff',null,0,'center',F2)
  label(ASKED.who,L+206,-96,52,'#23262f',null,0,'left',F2);label('commented on Zombie Watchtower',L+206,-36,38,'#5d6472',null,0,'left',F2)
  const s=88;c.font=s+'px '+F2;const w0=c.measureText(ASKED.say).width,w1=c.measureText('New year fortress').width,x0=-(w0+126)/2,m=E(.22,.62,t);box(x0-10,52,(w1+20)*m,58,'#ffe27a',null,0,12);label(ASKED.say,x0,78,s,'#101218',null,0,'left',F2);smiley(x0+w0+78,78,46);pop()}
 if(t>1.72&&out>0){const q=t-1.72,g=sat(q/.15);push(620,700,-.05+.012*sin(q*7),(1+.55*(1-g)**2)*(1+.1*(1-out)));alpha(g*out);c.font='230px '+F1;const wd=c.measureText('For you!').width;label('For you!',-70+7,12,230,K,K,46,'center',F1);label('For you!',-70,0,230,'#fff','#e8265c',40,'center',F1);label('For you!',-70,0,230,'#fff',null,0,'center',F1);heart(-70+wd/2+112,2,74*(1+.1*sin(q*13)),.12,0);pop()}
 // the ring of light and the glow that becomes the city's own light
 const rq=t-RING;if(rq>0&&rq<.62){push();alpha(1-sat(rq/.62));dot(KX,KY-KR,3100*rq,null,'#ffe9a0',34*(1-rq));dot(KX,KY-KR,3100*rq,null,'#ffffff',12);pop()}
 const gl=E(2.5,2.82,t)*(1-E(2.82,3.3,t));if(gl>0){push();alpha(.3*gl);box(0,0,1920,1080,'#fff');adding(()=>{alpha(.62*gl);box(0,0,1920,1080,'#ffb84a');box(0,0,1920,1080,'#5a3a20')});pop()}
 if(t>=RING){kids(false,1);kids(true,1)}
}
