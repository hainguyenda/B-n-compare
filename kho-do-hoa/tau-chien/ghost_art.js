async()=>{const {sin,cos,PI,min,max,floor}=Math,TAU=2*PI,R=n=>((sin(n*127.1+11.7)*43758.5453)%1+1)%1,mix=(a,b,t)=>a+(b-a)*t;
const W=1560,H=1000,mk=(w=W,h=H)=>{const o=document.createElement('canvas');o.width=w;o.height=h;return[o,o.getContext('2d')]};const INK='#14100d';
const deck=x=>x<700?mix(585,650,sin((x-190)/510*PI/2)):mix(650,560,((x-700)/500)**2);// deck line
const [o,c]=mk();c.lineJoin=c.lineCap='round';
const hull=()=>{c.beginPath();c.moveTo(178,560);for(let x=190;x<=1200;x+=20)c.lineTo(x,deck(x));c.lineTo(1215,430);c.lineTo(1400,372);c.bezierCurveTo(1405,520,1385,690,1330,860);c.bezierCurveTo(1250,925,500,935,400,900);c.bezierCurveTo(300,850,205,720,178,560);c.closePath()};
const planks=(clip,x0,y0,x1,y1,h,bend,base)=>{c.save();clip();c.clip();c.fillStyle=base[0];c.fillRect(x0,y0,x1-x0,y1-y0);let k=0;for(let y=y0;y<y1;y+=h,k++){let x=x0-60*R(k);let m=0;while(x<x1){const w=110+150*R(k*13+m),q=R(k*31+m*7),yy=t=>y+bend(t);c.beginPath();for(let t=x;t<=x+w;t+=20)c.lineTo(t,yy(t));for(let t=x+w;t>=x;t-=20)c.lineTo(t,yy(t)+h+1);c.closePath();c.fillStyle=base[1+floor(q*(base.length-1))];c.fill();c.strokeStyle='#0d0b09b0';c.lineWidth=2.4;c.stroke();c.strokeStyle='#ffffff14';c.lineWidth=1.6;c.beginPath();for(let t=x+4;t<=x+w-4;t+=20)c.lineTo(t,yy(t)+4);c.stroke();c.strokeStyle='#00000038';c.lineWidth=1.3;for(let g=0;g<3;g++){const s=x+w*R(g+k+m),l=20+60*R(g+m);c.beginPath();for(let t=s;t<min(s+l,x+w);t+=10)c.lineTo(t,yy(t)+h*(.3+.2*g)+2*sin(t*.08+g));c.stroke()}c.fillStyle='#0b0907';for(const t of[x+7,x+w-7]){c.beginPath();c.arc(t,yy(t)+h*.5,2,0,TAU);c.fill()}
  if(q>.86){c.fillStyle='#07100c';c.beginPath();const a=x+w*.2;for(let n=0;n<10;n++)c.lineTo(a+n*w*.06,yy(a)+(n%2?3:h*.4)+0);for(let n=9;n>=0;n--)c.lineTo(a+n*w*.06,yy(a)+h-(n%2?2:h*.3));c.fill()}x+=w;m++}}c.restore()};
const WOOD=['#2b2a22','#3a3528','#453d2c','#332f26','#3f3a30','#2f3128','#4a3f2f'];
// ---- far side rail and stern castle
c.strokeStyle=INK;
planks(()=>{c.beginPath();c.moveTo(1140,590);c.lineTo(1165,400);c.lineTo(1190,300);c.lineTo(1425,250);c.lineTo(1400,480);c.lineTo(1300,600);c.closePath()},1130,240,1440,620,24,x=>-(x-1140)*.2,WOOD);
c.lineWidth=7;c.beginPath();c.moveTo(1140,590);c.lineTo(1165,400);c.lineTo(1190,300);c.lineTo(1425,250);c.lineTo(1400,480);c.stroke();
c.lineWidth=16;c.strokeStyle=INK;c.beginPath();c.moveTo(1178,304);c.lineTo(1436,247);c.moveTo(1158,418);c.lineTo(1412,362);c.stroke();c.lineWidth=9;c.strokeStyle='#6a5836';c.stroke();
// ghostly stern windows
for(let i=0;i<4;i++){const x=1205+i*48,y=338-i*10.5;for(const dy of[-2,48]){c.save();c.translate(x,y+dy);c.beginPath();c.moveTo(-15,22);c.lineTo(-15,-8);c.arc(0,-8,15,PI,0);c.lineTo(15,22);c.closePath();const g=c.createRadialGradient(0,5,2,0,5,24);g.addColorStop(0,'#eaffd8');g.addColorStop(.5,'#6df58d');g.addColorStop(1,'#0f6a4c');c.fillStyle=g;c.fill();c.strokeStyle=INK;c.lineWidth=5;c.stroke();c.lineWidth=2.6;c.beginPath();c.moveTo(0,-22);c.lineTo(0,22);c.moveTo(-15,4);c.lineTo(15,4);c.stroke();c.restore()}}
// ---- masts
const mast=(x,b,t,w)=>{c.strokeStyle=INK;c.lineWidth=w+7;c.beginPath();c.moveTo(x,b);c.lineTo(x-6,t);c.stroke();const g=c.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,'#2b241a');g.addColorStop(.4,'#77643f');g.addColorStop(1,'#2a2219');c.strokeStyle=g;c.lineWidth=w;c.stroke();c.strokeStyle='#1d1712';c.lineWidth=3;for(let y=t+60;y<b;y+=90){c.beginPath();c.moveTo(x-w*.6,y);c.lineTo(x+w*.6,y+5);c.stroke()}};
const yard=(x,y,l,a)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=INK;c.beginPath();c.roundRect(-l-4,-9,2*l+8,18,8);c.fill();c.fillStyle='#5d4c30';c.beginPath();c.roundRect(-l,-5.5,2*l,11,5);c.fill();c.restore()};
mast(430,700,120,20);mast(735,700,40,24);mast(1020,680,130,20);
yard(427,190,120,.05);yard(428,372,150,-.03);yard(730,120,135,-.04);yard(732,325,175,.03);yard(1016,205,105,.06);yard(1018,372,130,-.05);
// rigging
c.strokeStyle='#1b1713';c.lineWidth=3;for(const[a,b,d,e]of[[424,125,60,420],[424,125,250,600],[729,45,430,130],[729,45,560,640],[729,45,900,640],[1014,135,740,60],[1014,135,1170,300],[1014,135,900,630],[424,125,600,640]]){c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2,(b+e)/2+26,d,e);c.stroke()}
// crow's nest
c.fillStyle=INK;c.beginPath();c.moveTo(698,92);c.lineTo(762,92);c.lineTo(752,58);c.lineTo(708,58);c.fill();c.fillStyle='#54452c';c.fillRect(712,63,38,24);
// ---- bowsprit
c.strokeStyle=INK;c.lineWidth=25;c.beginPath();c.moveTo(250,575);c.lineTo(48,425);c.stroke();c.strokeStyle='#5d4c30';c.lineWidth=16;c.stroke();
// ---- hull
planks(hull,170,360,1420,940,27,x=>34*sin((x-170)/1230*PI)-20,WOOD);
c.save();hull();c.clip();let g=c.createLinearGradient(0,560,0,930);g.addColorStop(0,'#00000000');g.addColorStop(.55,'#04120f55');g.addColorStop(1,'#020a0ad0');c.fillStyle=g;c.fillRect(0,300,W,700);
// moss
for(let i=0;i<150;i++){const x=180+1220*R(i),y=700+230*R(i+400);c.fillStyle=['#3c5a2a','#54762f','#2b4a34'][i%3]+'a0';c.beginPath();for(let k=0;k<9;k++){const a=k/9*TAU,r=(7+20*R(i+90))*(.6+.6*R(i*9+k));c.lineTo(x+r*1.7*cos(a),y+r*.7*sin(a))}c.fill()}
for(let i=0;i<120;i++){const x=300+1050*R(i+700),y=800+110*R(i+900),r=3+5*R(i);c.fillStyle='#9a9a82';c.strokeStyle='#2a2a20';c.lineWidth=1.6;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.stroke();c.fillStyle='#22241a';c.beginPath();c.arc(x,y,r*.4,0,TAU);c.fill()}c.restore();
// great hole with whale ribs and green light
const hole=()=>{c.beginPath();const P=[[470,742],[500,712],[545,722],[585,700],[640,716],[700,704],[760,722],[820,706],[872,730],[900,768],[884,812],[900,850],[850,872],[800,862],[742,884],[690,868],[620,884],[560,866],[505,868],[488,824],[462,792]];P.forEach(p=>c.lineTo(...p));c.closePath()};
c.save();hole();c.clip();g=c.createRadialGradient(680,800,10,680,800,230);g.addColorStop(0,'#d8ffb0');g.addColorStop(.25,'#5dea7c');g.addColorStop(.7,'#0d5a45');g.addColorStop(1,'#041c1a');c.fillStyle=g;c.fillRect(440,680,480,220);
for(let i=0;i<8;i++){const x=492+i*54;c.strokeStyle=INK;c.lineWidth=22;c.beginPath();c.moveTo(x,690);c.quadraticCurveTo(x-34,790,x+14,900);c.stroke();c.strokeStyle='#d9d0b0';c.lineWidth=13;c.stroke();c.strokeStyle='#fff8dc';c.lineWidth=4;c.beginPath();c.moveTo(x-3,690);c.quadraticCurveTo(x-37,790,x+11,900);c.stroke()}c.restore();c.strokeStyle=INK;c.lineWidth=8;hole();c.stroke();c.strokeStyle='#7a6742';c.lineWidth=3;c.stroke();
c.strokeStyle=INK;c.lineWidth=8;hull();c.stroke();
// rails
for(const[dy,w,col]of[[0,18,'#6f5b38'],[50,12,'#57472e']]){c.beginPath();for(let x=184+dy*.3;x<=1205;x+=12)c.lineTo(x,deck(x)+dy);c.strokeStyle=INK;c.lineWidth=w+7;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke()}
c.fillStyle='#6f5b38';c.strokeStyle=INK;c.lineWidth=4;for(let x=215;x<1150;x+=44){if(R(x)<.25)continue;const y=deck(x)-34*(R(x+3)<.3?.5:1);c.beginPath();c.rect(x-5,y,10,deck(x)-y-6);c.fill();c.stroke()}
// gun ports
const PORT=[];for(let i=0;i<7;i++){const x=300+i*142,y=deck(x)+(i>5?120:88)-(i==0?8:0);if(x>1230)continue;PORT.push([x,y]);c.save();c.translate(x,y);c.fillStyle='#06110d';c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.rect(-26,-20,52,42);c.fill();c.stroke();c.strokeStyle='#7a6742';c.lineWidth=2.6;c.stroke();c.fillStyle='#5a4a2f';c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.moveTo(-28,-22);c.lineTo(28,-22);c.lineTo(22,-44);c.lineTo(-34,-40);c.closePath();c.fill();c.stroke();
 c.fillStyle='#2c3136';c.beginPath();c.roundRect(-52,-11,58,24,6);c.fill();c.stroke();c.fillStyle='#4e575e';c.fillRect(-46,-7,46,6);c.fillStyle='#2c3136';c.beginPath();c.roundRect(-58,-15,14,32,4);c.fill();c.stroke();c.restore()}
// seaweed
for(let i=0;i<34;i++){const x=210+1150*R(i+50),y=x<1200?deck(x)+6:470+60*R(i),l=30+75*R(i+60);c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+10,y+l*.3,x-12,y+l*.6,x+5,y+l);c.stroke();c.strokeStyle=['#5f7d35','#456a35','#7c9444'][i%3];c.lineWidth=5;c.stroke()}
// lantern at the stern, anchor chain
c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.moveTo(1425,250);c.lineTo(1450,205);c.stroke();c.fillStyle='#9dffa0';c.beginPath();c.ellipse(1450,188,15,20,0,0,TAU);c.fill();c.stroke();
for(let i=0;i<11;i++){c.beginPath();c.ellipse(262+i*3,640+i*15,5,9,i%2?.3:-.3,0,TAU);c.lineWidth=7;c.strokeStyle=INK;c.stroke();c.lineWidth=3;c.strokeStyle='#7c858a';c.stroke()}
// ---- horned skull at the bow, sharpened up from the library picture
const im=new Image();im.src='p/_eb.png';await im.decode();const[s,x]=mk(700,1000);x.imageSmoothingQuality='high';x.beginPath();for(const p of[[0,0],[166,0],[163,60],[150,92],[136,118],[134,165],[112,240],[0,240]])x.lineTo(p[0]*1.75+20,p[1]*1.75+20);x.clip();x.drawImage(im,20,20,313*1.75,240*1.75);x.globalCompositeOperation='source-atop';x.fillStyle='#2f4a3a80';x.fillRect(0,0,700,900);
c.save();c.translate(20,440);c.rotate(-.06);c.drawImage(s,0,0);const eye=[[91,232],[178,214]];c.globalCompositeOperation='source-over';for(const[a,b]of eye){const q=c.createRadialGradient(a+4,b+14,1,a+4,b+14,22);q.addColorStop(0,'#f4ffe0');q.addColorStop(.35,'#7dff8a');q.addColorStop(1,'#1f8a5000');c.fillStyle=q;c.beginPath();c.arc(a+4,b+14,22,0,TAU);c.fill()}c.restore();
// ---- one sail
const sail=(w,h,sd)=>{const[q,d]=mk(w+60,h+90);d.translate(30,10);d.lineJoin='round';const n=13;d.beginPath();d.moveTo(0,0);d.lineTo(w,4);d.quadraticCurveTo(w+22,h*.5,w+4,h*(.9+.15*R(sd)));for(let i=n;i>=0;i--)d.lineTo(w*i/n+4*R(i),h*(i%2?.72+.12*R(sd+i):.94+.2*R(sd+i*3)));d.quadraticCurveTo(-24,h*.5,0,0);d.closePath();const g=d.createLinearGradient(0,0,w*.9,h);g.addColorStop(0,'#cfd8b8');g.addColorStop(.45,'#93b59a');g.addColorStop(1,'#3c6e63');d.fillStyle=g;d.fill();d.save();d.clip();d.strokeStyle='#25453c66';d.lineWidth=3;for(let i=1;i<6;i++){d.beginPath();d.moveTo(w*i/6,0);d.quadraticCurveTo(w*i/6-20,h*.5,w*i/6+4,h*1.2);d.stroke()}for(let i=0;i<26;i++){d.fillStyle=i%2?'#1d3a3040':'#f2ffd818';d.beginPath();d.ellipse(w*R(i+sd),h*1.1*R(i+sd+40),14+30*R(i),6+12*R(i+3),R(i)*3,0,TAU);d.fill()}d.globalCompositeOperation='destination-out';d.fillStyle='#000';for(let i=0;i<4;i++){const a=w*(.15+.7*R(sd+i*5)),b=h*(.2+.5*R(sd+i*9)),r=12+20*R(sd+i);d.beginPath();for(let k=0;k<11;k++){const t=k/11*TAU,z=r*(.55+.6*R(sd+i*11+k));d.lineTo(a+z*.7*cos(t),b+z*1.3*sin(t))}d.fill()}d.restore();
 // ink line around whatever is left
 const[e,f]=mk(q.width,q.height);for(let k=0;k<16;k++)f.drawImage(q,4*cos(k/16*TAU),4*sin(k/16*TAU));f.globalCompositeOperation='source-in';f.fillStyle=INK;f.fillRect(0,0,e.width,e.height);f.globalCompositeOperation='source-over';f.drawImage(q,0,0);return e};
const SA=[[300,190,1],[240,165,2],[350,190,3],[270,185,4],[260,165,5],[210,150,6]].map(a=>sail(...a).toDataURL());
return{hull:o.toDataURL(),sails:SA,PORT}}
