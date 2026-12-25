// ===================== The hanging towers =====================
const BAND={A:['#ff8a3a','#d9322e'],B:['#5ac0d8','#2f7fb0'],C:['#b0dc68','#4f9a3c']}
// one storey of the living trunk: two giant canes behind the pod, a creeper round one of them
function trunkPic(t,odd){const W=TW[t].w/2,w=W*2+150;return layer('trunk'+t+odd,w,RH+60,()=>{c.translate(w/2,RH+30)
 for(const d of [-1,1]){cane(d*W*.8,16,d*W*.8,-RH-16,13,odd===(d>0?1:0)?JADE:BAM,{seg:46,ink:3.2});cane(d*W*.34,16,d*W*.34,-RH-16,10,BAM,{seg:40,ink:3})}
 const d=odd?1:-1;vine([d*(W*.8-16),10,d*(W*.8+17),-24,d*(W*.8-15),-58,d*(W*.8+17),-92,d*(W*.8-12),-RH-6],5,8,odd*9+W);spray(-d*(W*.8+8),-RH*.74,d>0?PI+.5:-.5,1.15,5,odd*3+2);spray(d*(W*.8+12),-RH*.3,d>0?-.35:PI+.35,.95,4,odd*5+1)},2)}
function deckPic(w,t,late){return layer('deck'+w+t+late,w+80,60,()=>{c.translate((w+80)/2,18);const X=w/2+16,co=BAND[t]||BAND.A
 for(let i=0;i<6;i++){const a=-X+16+i*(2*X-32)/6,b=a+(2*X-32)/6;wire(a,6,b,6,15,K,5);wire(a,6,b,6,15,'#e8cf8a',2.6)}
 cane(-X+8,9,X-8,9,4.4,JADE,{seg:44,ink:2});cane(-X,-1,X,-1,6.4,['#e0bc6a','#a87a34','#6a4820'],{seg:38});for(const d of [-1,1])tie(d*(X-26),0,7,late?co[1]:'#a8452a')
 for(const d of [-1,1]){dot(d*X,0,8.4,'#f6dc88',K,2.6);dot(d*X,0,3.4,'#8d6428');if(late){line(d*(X-8),6,d*(X-8),20,co[1],3);poly([d*(X-8)-6,18,d*(X-8)+6,18,d*(X-8)+4,38,d*(X-8)-4,38],co[0],K,2)}else leaf(d*(X-4),6,PI/2+d*.5,26,'#7fb84a')}},2)}
function deck(y,w,t,late){c.drawImage(deckPic(w,t,late),-(w+80)/2,y-18,w+80,60)}
function roomAt(r){ // drawn with x=0 at the middle of its tower
 const w=TW[r[0]].w,W=w/2,s=S1(r),y=-r[1]*RH,g=lost[r[0]+r[1]]??0;if(s<=0)return
 const [sx,sy,sr]=slide(r,s),low=r[1]===0&&g>0,B=r[0]==='B',tp=trunkPic(r[0],r[1]%2),tw=w+150;if(!g){push();alpha(min(1,s*3));c.beginPath();c.rect(-tw/2,y-RH*(r[1]===0?s:1)-34,tw,RH*(r[1]===0?s:1)+44);c.clip();c.drawImage(tp,-tw/2,y-RH-30,tw,RH+60);pop()}
 push(sx+(g&&!low?(B?-(320+20*r[1]):r[1]%2?90:-60)*g:0),sy+(g&&!low?(r[1]*RH+420)*g*g:low?-(twOf(r[0]).dy||0):0),sr+(g&&!low?(B?-1.1:.7*(r[1]%2?1:-1))*g:0));if(low)c.scale(1+.1*g,1-.97*g);if(g)alpha(1-E(.75,1,g))
 if(r[1]===0&&s<1){c.beginPath();c.rect(-w,y-RH*s,2*w,RH*s+12);c.clip()}
 if(g)c.drawImage(tp,-tw/2,y-RH-30,tw,RH+60)
 push(0,y);const pw=W*2.7,P=POD[r[2]],sway=s>=1&&!g?.006*sin(T*1.1+r[1]*1.9+(B?2:0)):0;c.translate(0,-RH);c.rotate(sway);c.translate(0,RH)
 c.drawImage(podPic(r),-pw/2,-RH-26,pw,RH+46)
 c.save();outline(P.sh,W,RIM+1);c.clip();P.live?.(W);const b=burnt[r[2]]??0;c.restore();if(b>0){outline(P.sh,W,0);paint(`rgba(20,8,14,${.75*b})`,null)}
 const p=power(TW[r[0]].x,y-RH/2);if(p<.98){push();alpha(.68*(1-p));outline(P.sh,W,0);paint('#070a24',null);pop()}else lite(0,-RH*.55,W*1.25,'#ffc06a',.2,RH*.8)
 pop();frameOf(r);pop()}
function frameOf(r){const t=r[0],w=TW[t].w,y=-r[1]*RH,late=L>=10||t==='C'||t==='B'&&L>=13?1:0;deck(y,w,t,late);deck(y-RH,w,t,late)
 for(const d of [-1,1]){const x=d*(w/2+4);curve([x,y-RH+6,d*w*.36,y-RH+20,d*w*.2,y-RH+30],K,6.4);curve([x,y-RH+6,d*w*.36,y-RH+20,d*w*.2,y-RH+30],'#e0b870',3.6);if(L>=4&&r[1]>0){dot(x,y,9,late?BAND[t][1]:'#c2843f',K,2.6);dot(x,y,3.6,late?BAND[t][0]:'#f0d08a')}}}
function stilts(h,w,o={}){ // a living grove holds the lookout up: canes of every width, bound with creepers
 for(const [u,v,r,cl] of [[-.62,-.3,8,JADE],[.66,.34,8,JADE],[-.16,-.22,9,BAM],[.2,.14,9,BAM]])cane(u*w,8,v*w,-h-2,r,cl,{seg:44})
 for(let i=0;i<4;i++){const y=-h*(.18+.22*i),q=w*.5;curve([-q,y,-q*.3,y-26,q*.35,y+8,q,y-30],K,8.5);curve([-q,y,-q*.3,y-26,q*.35,y+8,q,y-30],'#8d6428',5.4)}
 for(const d of [-1,1]){const x=d*w*.5;cane(x+d*10,10,x,-h-4,12.5,d<0?JADE:BAM,{seg:48,ink:3.2});for(const v of [h*.2,h*.62,h-16])tie(x+d*10*(1-v/h),-v,13)
  vine([x+d*18,6,x-d*8,-h*.2,x+d*20,-h*.42,x-d*7,-h*.66,x+d*13,-h*.9],5,9,d*3+5);spray(x+d*14,-h*.46,d>0?-.4:PI+.4,1.3,5,d+4,{sw:.05});spray(x+d*8,-h*.82,d>0?-.2:PI+.2,1.1,4,d+8,{sw:.05})
  for(let i=0;i<4;i++){const u=x+d*(i*13-8);curve([x+d*4,-8,mix(x,u,.6),-6,u,14],K,8);curve([x+d*4,-8,mix(x,u,.6),-6,u,14],'#a8662f',5)}}
}
// The first lookout: a round lantern nest under a roof of great leaves. It is carried to the very top each time the tower grows.
const HUTP=[[0,82],[-22,103],[-54,110],[-84,96],[-106,66]]
function hutPath(g=0){c.beginPath();const R=HUTP.map(([y,x])=>[x-g,y]);c.moveTo(-R[0][0],R[0][1]);c.lineTo(R[0][0],R[0][1]);const f=s=>{const n=R.length,Q=i=>{const q=R[clamp(i,0,n-1)];return[q[0]*s,q[1]]},h=.19;const seq=s>0?[...Array(n).keys()]:[...Array(n).keys()].reverse();for(let j=0;j<n-1;j++){const a=Q(seq[max(0,j-1)]),q=Q(seq[j]),r=Q(seq[j+1]),z=Q(seq[min(n-1,j+2)]);c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}};f(1);c.lineTo(-R.at(-1)[0],R.at(-1)[1]);f(-1);c.closePath()}
function hut(y,o={}){
 const D=o.deck??336;push(0,y)
 for(const d of [-1,1]){curve([d*D*.34,6,d*138,34,d*122,62],K,13);curve([d*D*.34,6,d*138,34,d*122,62],'#c89a44',8)}
 // two tall canes bend over the roof; chimes hang from the tips
 for(const d of [-1,1]){const P=[d*150,2,d*168,-80,d*154,-150,d*110,-196,d*50,-206],s=2.4*sin(T*1.1+d);P[8]+=s*2;P[6]+=s;curve(P,K,15);curve(P,d<0?'#7dab46':'#cf9f48',10);curve(P,'#ffffff44',2.4);for(const [u,v] of [[165,-54],[160,-114],[136,-170]])line(d*(u-6),v,d*(u+6),v,'#4a3414',2.6);spray(d*163,-106,d>0?-.5:PI+.5,1,4,d+3,{sw:.06});spray(d*126,-184,d>0?-.9:PI+.9,.95,4,d+6,{sw:.06})
  const X=d*46+s*2,q=.12*sin(T*1.6+d);push(X,-204,q);hang(0,0,10);for(let i=-1;i<2;i++){hang(i*8,10,16+3*abs(i));cane(i*8,16+3*abs(i),i*8,34+5*(1-abs(i)),3,i?JADE:BAM,{seg:12,ink:1.8})}box(-13,8,26,5,'#d9322e',K,1.8,2);pop()}
 // paper wall with a round window
 hutPath();c.save();paint('#e8b86a',K,5);c.clip();box(-130,-112,260,114,vert(-112,114,'#ffe9b0','#e0a050'));for(let i=-7;i<=7;i++)curve([i*8,-110,i*16,-56,i*12,2],'#8a5a2455',2.4);for(const v of [-28,-82])line(-120,v,120,v,'#8a5a2444',2.4)
 if(o.dark)box(-130,-112,260,114,'#120a2288');dot(4,-62,33,K);dot(4,-62,29,vert(-92,60,...SKY[pal].s.slice(1)));for(const a of [0,PI/3,2*PI/3])line(4-29*cos(a),-62-29*sin(a),4+29*cos(a),-62+29*sin(a),'#a8662f',2.6);dot(4,-62,31,null,'#d8a84c',4.6);c.restore()
 lantern(-66,-62,1.25,o.dark?0:1);basketB(76,-7,34,24,{n:8});coil(72,-35,9,3)
 deck(0,D-32,'A',L>=10?1:0);pop()}
function leafRoof(){return layer('roof',420,220,()=>{c.translate(210,150)
 const B=(a,l,w,co,sd)=>{push(0,-104,a);const p=[0,0,w*.55,-l*.25,w,-l*.62,w*.5,-l*.9,0,-l*1.04,-w*.5,-l*.9,-w,-l*.62,-w*.55,-l*.25];blob(p,vert(-l,l,co[1],co[0]),K,3.4,.5);line(0,-6,0,-l*.98,K,4);line(0,-6,0,-l*.98,'#f0e0a0',2);for(let i=1;i<7;i++){const y=-l*(.12+.13*i);for(const d of [-1,1])line(0,y+8,d*w*(.4+.08*i>.8?.6:.4+.08*i),y-8,'#1a2a1055',2)}if(sd%3===0)poly([w*.6,-l*.82,w*.2,-l*.76,w*.72,-l*.7],'#1a2a1044');pop()}
 // back row, then the front row of overlapping blades
 for(let i=0;i<8;i++){const a=(i-3.5)*.44;B(PI+a*1.02,96+44*abs(a),21,['#5f8f3a','#3f6a30'],i)}
 for(let i=0;i<9;i++){const a=(i-4)*.36;B(PI+a*1.12,84+46*abs(a),19,i%2?['#a8cf5a','#6f9f3c']:['#d8d070','#8fae44'],i+1)}
 for(let i=0;i<5;i++){const a=(i-2)*.62;B(PI+a,56+16*abs(a),16,i%2?['#c4dc74','#7dab46']:['#f0dc88','#a8b84c'],i+4)}
 dot(0,-108,17,'#d9322e',K,3.4,12);dot(0,-119,11,'#ffcf4a',K,3,8);line(0,-124,0,-140,K,7);line(0,-124,0,-140,'#e8c068',3.6)},2)}
function hutFront(y,o={}){
 const w=196,D=o.deck??336;push(0,y)
 for(const d of [-1,1]){const P=[d*82,0,d*103,-22,d*110,-54,d*96,-84,d*66,-106];curve(P,K,13);curve(P,'#d8a84c',8);curve(P,'#ffffff44',2);for(const i of [1,2,3])tie(P[i*2],P[i*2+1],7)
  const Q=[d*54,0,d*68,-12,d*73,-26];curve(Q,K,7);curve(Q,'#cf9f48',4)}
 push(o.fly?.[0]??0,-104+(o.fly?.[1]??0),(o.roof??0)+(o.fly?.[2]??0));c.drawImage(leafRoof(),-210,-104,420,220);for(let i=0;i<7;i++){const u=-150+i*50,v=30*(abs(u)/150)**1.4-8;if(i===3)continue;leaf(u,v,PI/2+.1*sin(T*2+i),20,i%2?'#8cbc4a':'#d8d070',2)}pop()
 // rail: bent canes, not a fence
 for(const d of [-1,1]){const a=d*(w/2+14),b=d*(D/2-4);for(let i=0;i<3;i++){const u=mix(a,b,i/3),v=mix(a,b,(i+1)/3);curve([u,-4,mix(u,v,.5),-40,v,-4],K,8);curve([u,-4,mix(u,v,.5),-40,v,-4],i%2?'#7dab46':'#d8a84c',4.8)}line(a,-26,b,-26,K,7);line(a,-26,b,-26,'#e8c878',3.6)}
 if(o.flag!==0){if(o.fly)flagOf('vn',-w/2+2,-112,46,{pole:62});else flagOf('vn',0,-194,44,{pole:44})}
 pop()}
// Tower B wears a great flat straw hat with ribbons
function pointRoof(w,y,co,h=92){const W=w/2+58;push(0,y+6,.012*sin(T*1.2))
 for(const d of [-1,1])for(let i=0;i<3;i++){const x=d*(w*.36+i*13);curve([x,-8,x+5*sin(T*2+i),16,x+9*sin(T*2+i+1),46-6*i],co[i===1?2:1],6);dot(x+9*sin(T*2+i+1),48-6*i,4.4,'#ffd24a',K,1.8)}
 blob([-W,0,-W*.55,-28,-w*.2,-h*.72,0,-h*.86,w*.2,-h*.72,W*.55,-28,W,0,W*.5,11,0,15,-W*.5,11],vert(-h*.86,h,'#fff0b8','#e8bf68','#a87a34'),K,4.6,.6);for(let i=-6;i<=6;i++)curve([i*3,-h*.8,i*W/13,-30,i*W/6.6,3-abs(i)*.6],'#8a5a2455',2.4);for(const k of [.3,.6,.86])curve([-W*k,-h*.86*(1-k)*.95-2,0,-h*.86*(1-k)*.95+11*k,W*k,-h*.86*(1-k)*.95-2],'#8a5a2466',2.4)
 for(const [x,q] of [[-W*.52,.9],[0,1.2],[W*.52,.9]]){for(let i=0;i<5;i++){const a=i*TAU/5;dot(x+9*q*cos(a),-20+(x?0:-6)+7*q*sin(a),5.4*q,co[0],K,1.7)}dot(x,-20+(x?0:-6),4*q,'#ffd24a',K,1.4)}
 dot(0,-h*.88,9,co[1],K,3);pop()}
function rail2(x0,x1,y,co='#8fc46a'){const n=max(3,round((x1-x0)/46));for(let i=0;i<n;i++){const u=mix(x0,x1,i/n),v=mix(x0,x1,(i+1)/n);curve([u,y-2,(u+v)/2,y-42,v,y-2],K,8);curve([u,y-2,(u+v)/2,y-42,v,y-2],i%2?co:'#d8a84c',4.8)}line(x0,y-24,x1,y-24,K,7);line(x0,y-24,x1,y-24,'#e8c878',3.6)}
function ruin(o){ // what is left of tower B: split canes and one torn floor
 const w=240;for(const d of [-1,1]){const h=RH*(d<0?1.9:1.15);cane(d*w*.4,10,d*w*.4+d*14,-h,13,d<0?JADE:BAM,{seg:46,ink:3.2});poly([d*w*.4+d*14-13,-h+6,d*w*.4+d*14-7,-h-30,d*w*.4+d*14-1,-h+2,d*w*.4+d*14+6,-h-22,d*w*.4+d*14+13,-h+6],'#f0d08a',K,3);vine([d*w*.4-14,4,d*w*.4+18,-h*.3,d*w*.4-8,-h*.55],5,5,d+3)}
 cane(-w*.42,-20,w*.4,-RH+10,8,BAM);push(-w/2,-RH,.13);cane(0,0,150,0,7.4,BAM);pop();for(let i=0;i<11;i++){push(-104+i*21,-6-(i%3)*8,(rand(i)-.5)*1.8);i%3===1?box(-20,-9,40,18,'#b87a3c',K,2.4,3):cane(-24,0,24,0,5,i%2?BAM:JADE,{ink:2.2});pop()}basketB(30,2,54,30,{co:DARKW})}
function ledge(x,y,d){curve([x-d*46,y+42,x-d*8,y+34,x+d*22,y+6],K,12);curve([x-d*46,y+42,x-d*8,y+34,x+d*22,y+6],'#8d6428',7.4);cane(x-46,y+4,x+46,y+4,6,BAM,{seg:30});for(const u of [-26,26])tie(x+u,y+4,7);wire(x-40,y+8,x+40,y+8,14,K,4.4);wire(x-40,y+8,x+40,y+8,14,'#e8cf8a',2.2)}
function bridge(b,o={}){
 const {x0,x1}=b,y=-b.f*RH-2,n=26,sw=(o.sway??3)*sin(T*1.7),firm=b.id!=='AB',P=u=>[mix(x0,x1,u),y+sagAt(b,u)*(1+.12*sin(T*1.1))+sw*sin(u*PI)*sin(u*9+T*2)*.5+(o.dip?o.dip[1]*exp(-(((u-o.dip[0])*7)**2)):0)]
 const ex=o.extend??1;if(ex<=0)return;const m=floor(n*ex),path=(dy,co,w)=>{c.beginPath();for(let i=0;i<=m;i++){const [x,v]=P(i/n);i?c.lineTo(x,v+dy):c.moveTo(x,v+dy)}paint(null,co,w)}
 // a rope arch under the floor, leaves on the hand rope
 path(-44,K,8);path(-44,firm?'#c8302a':'#7dab46',4.6);if(firm)path(15,K,12),path(15,'#e0a43a',7.6)
 for(let i=0;i<=m;i++){const [x,v]=P(i/n);if(i<m){const [u,q]=P((i+1)/n),A=[x,v-2,(x+u)/2,(v+q)/2-44-(i%2?0:3),u,q-2];if(i%2===0){curve([x,v-2,x+(u-x)*.5,v-42,u+(u-x)*.5,v-44],K,4.4);curve([x,v-2,x+(u-x)*.5,v-42,u+(u-x)*.5,v-44],'#e8cf8a',2)}else{curve([u,q-2,x+(u-x)*.5,v-42,x-(u-x)*.5,v-44],K,4.4);curve([u,q-2,x+(u-x)*.5,v-42,x-(u-x)*.5,v-44],'#e8cf8a',2)}}}
 for(let i=0;i<m;i++){const [x,v]=P(i/n),[u,q]=P((i+1)/n),w=abs(u-x),a=atan2(q-v,u-x);push(x,v,b.x1<b.x0?a+PI:a);const X=b.x1<b.x0?-w:0;if(firm){box(X,-3,w+1,12,vert(-3,12,'#ffdf90','#c2843f','#7c4a22'),K,2.4,3);dot(X+w/2,3,3.2,'#d9322e',K,1.4)}else{box(X+1,-4,w-3,9,hor(X,w,...(i%3?BAM:JADE)),K,2.2,4);line(X+w*.5,-4,X+w*.5,5,'#5a3a1488',1.6)}pop()}
 for(let i=2;i<m;i+=4){const [x,v]=P(i/n);firm?lampB(x,v+44,.6,1,i%8===2?SILK:['#ffd24a','#e8902a','#8a4a14']):spray(x,v-44,PI/2,.6,3,i,{sw:.12,ink:1.3})}
}
// ---------- Parts that hang on the outside ----------
function swingLog(x,y,l,a,o={}){push(x,y,a);for(const d of [-1,1]){line(d*10,0,d*62,l-10,K,7);line(d*10,0,d*62,l-10,'#d9b06a',3.6)}push(0,l);for(const v of [-15,15,0])cane(-132,v,132,v,v?13:16,v?JADE:BAM,{seg:44,ink:3});for(const u of [-92,0,92]){box(u-9,-31,18,62,'#d9322e',K,3,5);for(const v of [-20,0,20])line(u-7,v,u+7,v-4,'#ffd97a',2.4)}for(const d of [-1,1]){poly([d*132,-29,d*160,-16,d*170,0,d*160,16,d*132,29],'#e8c068',K,3.4);dot(d*150,0,7,'#8d6428',K,2.4)}pop();pop()}
function crane(x,y,d,o={}){const l=o.l??190,tip=[x+d*l,y-90];cane(x,y,x,y-104,8,JADE,{seg:34});const P=[x-d*58,y-46,x,y-98,x+d*l*.55,y-120,tip[0],tip[1]];curve(P,K,17);curve(P,'#d8a84c',11);curve(P,'#ffffff44',2.6);for(let i=1;i<6;i++){const u=i/6;line(mix(x,tip[0],u)-1,-6+mix(y-99,y-92,u)-22*sin(u*PI)*.8,mix(x,tip[0],u)+1,8+mix(y-99,y-92,u)-22*sin(u*PI)*.8,'#5a3a14',2.8)}basketB(x-d*58,y-22,34,28,{n:8,co:DARKW});dot(x,y-98,9,'#d9322e',K,3);dot(tip[0],tip[1]+4,9,'#c2843f',K,3);if(o.rope){line(tip[0],y-76,tip[0],y-76+o.rope,K,5);line(tip[0],y-76,tip[0],y-76+o.rope,'#e8d8a8',2.6)}}
function basket(x,y,crew=[],o={}){push(x,y,o.a??.05*sin(T*2+x*.01),1);c.translate(0,-98);c.scale(1.25,1.25);c.translate(0,98);for(const d of [-1,1]){curve([d*48,-28,d*44,-70,0,-96],K,7);curve([d*48,-28,d*44,-70,0,-96],'#cf9f48',4)}dot(0,-98,9,'#d9322e',K,2.6);crew.forEach((n,i)=>ball(n,(i-(crew.length-1)/2)*(crew.length>3?24:33),-17-3*abs(sin(T*7+i*2)),20,i%2?-1:1,{mood:o.mood??1}));c.beginPath();c.moveTo(-54,-30);c.quadraticCurveTo(-48,6,-26,8);c.lineTo(26,8);c.quadraticCurveTo(48,6,54,-30);c.closePath();c.save();c.clip();weave(-60,-32,120,42,WICK,12,8);c.restore();paint(null,K,3.6);line(-56,-30,56,-30,K,10);line(-56,-30,56,-30,'#f0d08a',5.6);for(const u of [-34,0,34])poly([u-7,-27,u+7,-27,u,-13],'#d9322e',K,1.6);pop()}
function gallery(f,o={}){const w=TW.A.w,D=o.D??470,y=-f*RH,k=o.k??1;if(k<=0)return;const q=mix(w,D,E(0,1,k))/2;for(const d of [-1,1]){curve([d*w*.42,y+72,d*(w*.5+14),y+58,d*(q-10),y+10],K,14);curve([d*w*.42,y+72,d*(w*.5+14),y+58,d*(q-10),y+10],d>0?'#7dab46':'#cf9f48',9);cane(d*w*.46,y,d*q,y,7,BAM,{seg:26});wire(d*w*.5,y+8,d*q,y+8,16,K,4.6);wire(d*w*.5,y+8,d*q,y+8,16,'#e8cf8a',2.4);const a=d*(w*.5+6),b=d*(q-3);for(let i=0;i<2;i++){const u=mix(a,b,i/2),v=mix(a,b,(i+1)/2);curve([u,y-6,(u+v)/2,y-46,v,y-6],K,8);curve([u,y-6,(u+v)/2,y-46,v,y-6],i?'#7dab46':'#d8a84c',4.8)}}}
// pinwheels turn on the mast; a great straw hat listens
function antenna(x,y,h,on=1){cane(x,y,x,y-h,5,JADE,{seg:24});for(const [i,v] of [.42,.72,1].entries()){const r=17-i*2,X=x+(i===2?0:i?15:-15),Y=y-h*v;if(i<2){line(x,Y+8,X,Y,K,5);line(x,Y+8,X,Y,'#cf9f48',2.8)}push(X,Y,(on?1:.1)*T*(2.4+i)*(i%2?-1:1)*(1+wind));for(let j=0;j<4;j++){push(0,0,j*PI/2);poly([0,0,r,0,r*.62,-r*.62],['#ff6a4a','#ffd24a','#5ac0d8'][(i+j)%3],K,2);pop()}dot(0,0,3.4,'#fff6e0',K,1.5);pop()}}
function dish(x,y,s,a){push(x,y,a,s);cane(0,34,0,2,6,JADE,{seg:16});push(0,-8,-.7);dot(0,0,40,radial(0,0,41,'#fff0b8','#e8bf68','#a87a34'),K,3.6,17);for(let i=0;i<9;i++){const u=i*TAU/9;line(0,0,38*cos(u),16*sin(u),'#8a5a2466',2)}dot(0,0,24,null,'#8a5a2477',2.2,10);dot(0,0,6,'#d9322e',K,2.2);pop();pop()}
function chimney(x,y,h){cane(x-10,y,x-10,y-h,10,BAM,{seg:26,ink:3});cane(x+9,y,x+9,y-h*.74,8,JADE,{seg:24,ink:3});dot(x-10,y-h,10,'#3a2414',K,2.4,4);dot(x+9,y-h*.74,8,'#3a2414',K,2.2,3.4);for(let i=0;i<6;i++){const e=(T*.4+i/6)%1;puff(x-8+60*e*wind*2+8*sin(e*7+i),y-h-12-110*e,18+46*e,i,.42*(1-e))}}
function liftShaft(h,q,crew){const x=-TW.A.w/2-40;for(const d of [-26,26])cane(x+d,2,x+d,-h-6,6.4,d<0?JADE:BAM,{seg:44,ink:2.8});for(let v=-h+20;v<-10;v+=RH/2){curve([x-22,v,x,v+16,x+22,v],K,6);curve([x-22,v,x,v+16,x+22,v],'#e8cf8a',3)}const y=mix(0,-h+RH*.6,q);line(x,y-72,x,-h-20,K,5);line(x,y-72,x,-h-20,'#e8d8a8',2.8)
 for(const d of [-1,1]){curve([x+d*28,y-24,x+d*30,y-56,x,y-78],K,7);curve([x+d*28,y-24,x+d*30,y-56,x,y-78],'#d8a84c',4)}if(crew)crew.forEach((n,i)=>typeof n==='string'?ball(n,x+(i-.5)*18*(crew.length>1?1:0),y-8,16,1,{}):0);c.beginPath();c.moveTo(x-31,y-24);c.quadraticCurveTo(x-28,y+4,x-14,y+5);c.lineTo(x+14,y+5);c.quadraticCurveTo(x+28,y+4,x+31,y-24);c.closePath();c.save();c.clip();weave(x-34,y-26,68,34,WICK,10,7);c.restore();paint(null,K,3);line(x-32,y-24,x+32,y-24,K,8);line(x-32,y-24,x+32,y-24,'#f0d08a',4.4)
 push(x,-h-22,liftA*.03);dot(0,0,14,'#c2843f',K,3);for(let i=0;i<3;i++)line(-11*cos(i*PI/3),-11*sin(i*PI/3),11*cos(i*PI/3),11*sin(i*PI/3),'#5a3018',2.6);dot(0,0,4,'#d9322e',K,1.8);pop()}
// The owl lamp: a woven owl, its eyes throw the light
function searchlight(x,y,a,on=1,len=1500,s=1,n){const d=a>PI/2||a<-PI/2?-1:1;push(x,y);
 push(0,0,0,s);cane(-16,0,-5,-34,4.6,BAM,{seg:18});cane(16,0,5,-34,4.6,BAM,{seg:18});push(0,-62,.06*sin(T*1.3)+.1*clamp(sin(a),-1,1)*d,d,1)
 blob([-32,-20,-36,14,-20,38,20,38,36,14,32,-20,30,-46,14,-34,-14,-34,-30,-46],vert(-46,84,'#e8b060','#a8662f'),K,4,.4);for(let j=0;j<4;j++)for(let i=0;i<5;i++){const u=-20+i*10+(j%2?5:0);if(abs(u)<24)curve([u-5,8+j*8,u,14+j*8,u+5,8+j*8],'#5a301888',2.2)}for(const e of [-1,1])poly([e*30,-48,e*34,-20,e*18,-32],'#c2843f',K,2.6);for(const e of [-1,1])blob([e*30,-10,e*44,10,e*30,30,e*26,10],'#8a5228',K,3,.4)
 for(const u of [-13,15]){dot(u,-12,14,'#fbeccb',K,3);dot(u,-12,10,on>.02?radial(u,-12,11,'#ffffff','#fff2b0','#ffc23a'):'#5a4a5a',K,2.2);dot(u+2,-12,3.4,K)}poly([-3,0,7,0,2,11],'#ff8a3a',K,2);pop();pop()
 if(on>.02){push(0,-74*s,a);adding(()=>{alpha(.42*on);poly([10,-20*s,len,-len*.2,len,len*.2,10,20*s],grad(10,0,len,0,'#fff6cc','#ffeeb088','#ffeeb000'))});lite(16,0,70*s,'#fff6cc',on);pop()}pop()}
// The chime tree: crystal bells on a bent cane; it hums and throws threads of light
function tesla(x,y,s=1,on=1){push(x,y,0,s);cane(-22,0,-4,-60,6,JADE,{seg:26});cane(22,0,4,-60,6,BAM,{seg:26});const P=[0,-48,-6,-96,14,-136,2,-152];curve(P,K,15);curve(P,'#7dab46',10);for(const [i,[u,v,l]] of [[-46,-116,24],[-25,-132,34],[27,-132,34],[48,-112,22],[0,-150,18]].entries()){const q=.16*sin(T*2.2+i*1.7);if(i<4){curve([0,-140,u*.6,-150,u,v],K,7);curve([0,-140,u*.6,-150,u,v],'#cf9f48',4)}push(u,v,q);hang(0,0,l*.5);const co=['#8ff0e0','#ffd97a','#ff9ad0','#9ad0ff','#c8ff9a'][i];if(on>0)lite(0,l*.5+14,26,co,.6);blob([-8,l*.5+4,-11,l*.5+18,0,l*.5+32,11,l*.5+18,8,l*.5+4],radial(0,l*.5+16,18,'#ffffff',co,'#3f8a9a'),K,2.6,.4);dot(0,l*.5+36,3.4,'#ffd24a',K,1.6);pop()}for(const d of [-1,1])spray(d*8,-70,d>0?-.3:PI+.3,.8,4,d+2,{sw:.05});pop()
 if(on>0){lite(x,y-135*s,64*s,'#8ff0d0',.4+.3*sin(T*7))}}
function truck(x,y,o={}){ // the woven cart that runs on its own, facing right
 push(x,y+abs(sin((o.dist??0)*.05))*-2,o.tilt??0,(o.d??1)*(o.s??1),o.s??1);const a=(o.dist??0)/18;c.beginPath();c.moveTo(24,-24);c.lineTo(22,-88);c.quadraticCurveTo(60,-104,92,-78);c.quadraticCurveTo(122,-60,122,-24);c.closePath();c.save();c.clip();weave(18,-106,110,86,[o.c0??'#5aa0f0','#c2843f',o.c1??'#2a5cc0'],15,11);c.restore();paint(null,K,4.4);blob([40,-60,42,-84,66,-90,86,-76,92,-58],'#c9f0ff',K,3,.3);cane(-108,-31,30,-31,7,BAM,{seg:30});if(o.load)o.load();for(const u of [-70,-24,84]){dot(u,-18,18,null,K,12);dot(u,-18,18,null,'#d8a84c',7);for(let i=0;i<3;i++){const b=a+i*PI/3;line(u-15*cos(b),-18-15*sin(b),u+15*cos(b),-18+15*sin(b),'#8d6428',3.4)}dot(u,-18,5,o.c0??'#5aa0f0',K,2.2)}for(let i=0;i<5;i++)leaf(20+i*18,-98+abs(i-2)*3,-.2+(i-2)*.12,34,['#8cbc4a','#b0dc68'][i%2],2);lampB(124,-46,.7);if(o.n)ball(o.n,60,-54,14,1,{mood:o.mood??2});pop()}
// a round fruit of silk instead of a striped balloon
function balloon(x,y,s,col,o={}){push(x,y+6*sin(T*1.3+x*.01),.03*sin(T),s);for(const d of [-1,1])line(d*34,-26,d*62,-178,K,4),line(d*34,-26,d*62,-178,'#e8d8a8',2);for(let i=-2;i<=2;i++){push(0,-166,i*.36);blob([-34,0,-58,-120,0,-236+abs(i)*16,58,-120,34,0],vert(-236,236,col[i%2?1:0],col[i%2?0:1]),K,4.4,.5);line(0,-8,0,-210,'#1a0a1e33',3);pop()}lite(-40,-320,90,'#ffffff',.35);box(-38,-172,76,13,col[2]??gold,K,3,5);flame(0,-128,22,34);if(o.crew)o.crew.forEach((n,i)=>ball(n,(i-(o.crew.length-1)/2)*32,-10,16,i%2?-1:1,{mood:3}));basketB(0,8,92,42);pop()}
function lantern(x,y,s=1,on=1){lampB(x,y-6*s,s*.78,on)}
function barrel(x,y,s=1,co='#a8672f'){push(x,y,0,s);blob([-13,0,-17,-15,-13,-30,13,-30,17,-15,13,0],hor(-17,34,...BAM),K,2.4,.4);for(const u of [-8,-2,4,10])line(u-1,-28,(u-1)*1.16,-2,'#5a3a1477',1.6);for(const v of [-7,-23])box(-16.5,v-2.4,33,5,'#d9322e',K,1.6,2);pop()}
function crate(x,y,s,co){basketB(x,y,s*.94,s*.86,{n:max(5,s*.24),ink:max(1.6,s*.07),lid:s>26?1:0})}
function pole(x,y0,y1,r,col=BAM){cane(x,y1,x,y0,r,col.length===3?col:BAM,{seg:34})}
