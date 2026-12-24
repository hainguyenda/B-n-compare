(()=>{
'use strict';
const $=id=>document.getElementById(id),cv=$('snowFilm'),c=cv.getContext('2d',{alpha:false}),W=1280,H=720,D=36,P=Math.PI,TAU=P*2;
const ink='#192743',white='#f5fcff',ice='#a7ebfa',teal='#89ead6',amber='#ffd396',rose='#f9999e';
const {min,max,sin,cos,abs,floor,round}=Math,clamp=x=>max(0,min(1,x)),lerp=(a,b,u)=>a+(b-a)*u;
function ease(x){x=clamp(x);return x*x*(3-2*x)}
const ramp=(t,a,b)=>ease((t-a)/(b-a)),rng=i=>{const x=sin(i*73.17+1.9)*41775.51;return x-floor(x)};
function rect(x,y,w,h,f,r=0){c.fillStyle=f;c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);c.fill()}
function edge(x,y,w,h,f,r=7,n=4){rect(x,y,w,h,f,r);c.strokeStyle=ink;c.lineWidth=n;c.stroke()}
function poly(p,f,n=0){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(n){c.strokeStyle=ink;c.lineWidth=n;c.stroke()}}
function oval(x,y,r,v,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,v,0,0,TAU);c.fill()}
function dot(x,y,r,f){oval(x,y,r,r,f)}
function line(x,y,X,Y,n,f){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=n;c.lineCap='round';c.stroke()}
function pole(x,y,X,Y,n,f){line(x,y,X,Y,n+6,ink);line(x,y,X,Y,n,f)}
function label(s,x,y,z,f=white,a='left'){c.textAlign=a;c.fillStyle=f;c.font='850 '+z+'px system-ui,sans-serif';c.fillText(s,x,y)}
function tag(s,x,y,w,f=white){edge(x,y,w,27,'#263a58',6,2);label(s,x+w/2,y+19,min(15,w/(s.length*.59)),f,'center')}
function grad(y,h,a,b){const d=c.createLinearGradient(0,y,0,h);d.addColorStop(0,a);d.addColorStop(1,b);return d}
function glow(x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');dot(x,y,r,g)}
let time=0,playing=false,clockStart=0,frame=0,busy=false,cancel=false,audio,source,buffer;
const mountain=document.createElement('canvas');mountain.width=W;mountain.height=H;
(function makeSky(){
 const q=mountain.getContext('2d'),g=q.createLinearGradient(0,0,0,650);g.addColorStop(0,'#172e53');g.addColorStop(.57,'#5f809e');g.addColorStop(1,'#b8c7d4');q.fillStyle=g;q.fillRect(0,0,W,H);
 function p(points,f){q.fillStyle=f;q.beginPath();points.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();q.fill()}
 q.fillStyle='#d1edf4';q.beginPath();q.arc(1008,135,63,0,TAU);q.fill();
 for(let k=0;k<3;k++)for(let j=-1;j<8;j++){
  const x=j*233+(k%2)*61,h=90+rng(j+12+k*12)*155,y=396+k*54;
  p([[x-100,y],[x+56,y-h],[x+128,y-h*.56],[x+188,y-h*.35],[x+294,y+34]],['#617e9d','#526c89','#3f5e7d'][k]);
  p([[x+56,y-h],[x+133,y-h*.51],[x+91,y-h*.59],[x+72,y-h*.51],[x+58,y-h*.65],[x+28,y-h*.52],[x+11,y-h*.48]],['#a6bcc6','#bed6df','#c9e3ea'][k]);
 }
})();
function fir(x,y,s,t){
 c.save();c.translate(x,y);c.scale(s,s);polygonTree();
 function polygonTree(){
  pole(0,0,0,-118,8,'#668198');
  for(let i=0;i<4;i++){const h=26+i*24,w=43-i*7,lean=sin(t*1.8)*i*1.3;
   poly([[-w,-h+14],[lean,-h-37],[w,-h+14],[0,-h+9]],i%2?'#31596c':'#386b79',2);
   poly([[-w*.76,-h+10],[lean,-h-36],[w*.72,-h+8],[w*.2,-h+2],[0,-h-6],[-w*.26,-h+2]],'#d3e7ed');
  }
 }
 c.restore();
}
function ground(t){
 rect(0,482,W,238,grad(481,720,'#c5e1ef','#7d9bbb'));
 for(let i=0;i<32;i++){
  const x=rng(i+90)*W,y=489+rng(i+19)*206;oval(x,y,8+rng(i+17)*42,1+rng(i+5)*4,'#ecf9fd82');
 }
 for(let i=0;i<11;i++)fir(44+i*128-rng(i+88)*39,492+rng(i)*39,.59+rng(i+3)*.42,t);
}
function flurry(t,strength){
 for(let i=0;i<77;i++){const x=(rng(i+432)*1440+1450-(t*(31+68*strength+i%5*12))%1440)%1440-69,y=(rng(i+32)*H+t*(25+i%7*8))%H,k=1+i%11*.24;
  c.globalAlpha=(.25+rng(i+13)*.51)*strength;line(x,y,x+k*(2+strength*3),y-k*2,k,'#edfaff');
 }
 c.globalAlpha=1;
}
const members=[['VN','#e45268'],['JP','#faf0e8'],['CA','#f6e6da'],['NO','#dd526f'],['KR','#f2f2ea'],['DE','#ffcd75']];
function walker(i,x,y,s,t,motion){
 const [id,base]=members[i],b=motion?abs(sin(t*10+i))*7:sin(t*3+i)*1.8;
 oval(x,y+1,24*s,6*s,'#40557458');c.save();c.translate(x,y-b*s);c.scale(s,s);
 line(-13,-4,-5,-8,6,ink);line(15,-4,6,-8,6,ink);c.translate(0,-24);
 c.save();c.beginPath();c.arc(0,0,25,0,TAU);c.clip();rect(-25,-25,50,50,base);
 if(i===0)poly(Array.from({length:10},(_,j)=>[sin(j*P/5)*(j%2?6:16),-cos(j*P/5)*(j%2?6:16)]),'#ffe470');
 if(i===1)dot(0,0,13,'#da4e6d');
 if(i===2){rect(-26,-26,12,52,'#da5261');rect(15,-26,11,52,'#da5261');poly([[0,-17],[4,-5],[9,-8],[7,-2],[13,0],[5,7],[5,12],[-5,12],[-5,7],[-14,0],[-7,-2],[-9,-8],[-4,-5]],'#db5967')}
 if(i===3){rect(-26,-6,52,13,white);rect(-12,-26,12,52,white);rect(-26,-2,52,5,'#374f83');rect(-9,-26,6,52,'#374f83')}
 if(i===4){dot(0,0,13,'#3f72ab');c.fillStyle='#d0546a';c.beginPath();c.arc(0,0,13,P,TAU);c.fill()}
 if(i===5){rect(-26,-26,52,17,'#30304c');rect(-26,-9,52,17,'#e65364')}
 rect(-26,-26,52,52,grad(-21,26,'#ffffff41','#22344d5f'));c.restore();
 c.beginPath();c.arc(0,0,25,0,TAU);c.strokeStyle=ink;c.lineWidth=4;c.stroke();
 edge(-17,-32,35,14,i%2?'#455e84':'#63878c',6,3);dot(0,-32,6,i%2?amber:ice);
 for(const x of [-7,10]){oval(x,-1,6,7,white);c.strokeStyle=ink;c.lineWidth=2;c.stroke();dot(x+2,0,2.4,ink)}
 pole(-19,16,16,19,6,'#dcb69c');tag(id,-16,26,32);c.restore();
}
function story(t){
 t=max(0,min(D,Number(t)||0));const phase=t<11?0:t<25?1:2;
 return {t,phase,avalanche:ramp(t,3.4,8.8),lift:ramp(t,14.2,22.8),safe:[30,30.65,31.3,31.95,32.6,33.25].filter(x=>t>=x).length}
}
function pass(st){
 const {t,avalanche}=st;
 poly([[0,571],[377,501],[851,479],[1280,535],[1280,561],[857,507],[394,530],[0,623]],'#7898b1');
 for(let i=0;i<7;i++){const x=95+i*184;line(x,580-i*7,x+62,572-i*7,2,'#d9eff3')}
 for(let j=0;j<18;j++){
  const a=ramp(t,3.3+j*.065,8.6+j*.12);
  if(a<=0)continue;
  const x=lerp(1216+rng(j+2)*194,696+rng(j+9)*425,a),y=lerp(188+rng(j+88)*125,476+rng(j+626)*106,a);
  oval(x,y,37+a*61,18+a*28,j%3?'#e6f4fa':'#c4dde9');
  if(a<.98)glow(x,y,88,'#e3f7ff60');
 }
 const edge=lerp(390,671,ramp(t,1,5.1))-ramp(t,7.9,10.7)*291;
 for(let i=0;i<4;i++)walker(i,edge+i*54,565-i*8,.98,t,true);
 for(let i=4;i<6;i++)walker(i,906+(i-4)*53+33*avalanche,560+i*3,.84,t,t<4);
 tag('WARMING HUT →',1092,448,146,amber);
}
function lift(st){
 const {t,lift}=st;
 poly([[0,552],[450,510],[704,514],[820,575],[948,720],[0,720]],'#c4dce9',3);
 poly([[705,514],[771,562],[956,720],[1280,720],[1280,502],[989,505],[906,575],[817,668]],'#496686',3);
 for(let i=0;i<12;i++)line(746+i*25,566+i%2*9,799+i*22,701,3,'#cde6f05f');
 const anchor=548, cableX=lerp(940,603,lift),cableY=lerp(655,543,lift);
 pole(anchor,538,anchor,403,13,'#6e899f');pole(523,545,580,545,9,'#527089');
 edge(522,425,53,48,'#667f93',9);dot(548,449,16,'#26384f');
 for(let i=0;i<5;i++){const a=t*6+i*TAU/5;line(548,449,548+cos(a)*12,449+sin(a)*12,3,amber)}
 line(555,440,cableX,cableY-16,5,'#273d58');line(555,439,cableX,cableY-17,2,ice);
 edge(cableX-57,cableY-18,114,22,'#8d6d70',6);line(cableX-60,cableY+12,cableX+65,cableY+12,4,'#3a5b79');
 for(let i=4;i<6;i++)walker(i,cableX-24+(i-4)*53,cableY-12,.73,t,false);
 for(let i=0;i<4;i++)walker(i,343+i*56,554-i%2*17,.9,t,i===3);
 const q=lift>.99?teal:amber;edge(108,540,232,42,'#314866',8,3);label('HAULING STRETCHER '+floor(lift*100)+'%',123,557,14,q);rect(123,566,201*lift,6,q,3);
 if(t>14.5&&t<22.8)for(let i=0;i<7;i++){const u=(t*2+rng(i))%1;dot(559+19*cos(i)*u,447+sin(i)*18*u,2.3,amber)}
}
function cabin(st){
 const {t,safe}=st;
 fir(1192,555,1.33,t);fir(1110,523,1.03,t);
 edge(769,352,314,193,'#5d7389',6,6);
 for(let i=0;i<7;i++)line(778,373+i*25,1073,373+i*25,2,'#303f59');
 poly([[733,364],[914,240],[1120,362]],'#56738b',6);poly([[752,347],[914,241],[1096,346],[1071,348],[914,273],[781,353]],'#e8f6fb',3);
 edge(988,252,48,70,'#435b76',6);edge(980,247,64,14,'#e3f1f6',5);
 for(let i=0;i<7;i++){const u=(t*.7+i*.16)%1;oval(1011+u*63,235-u*64,6+u*17,4+u*10,'rgba(220,231,242,'+(.32*(1-u))+')')}
 for(const x of [795,966]){edge(x,390,88,72,'#d29883',5);line(x+44,393,x+44,455,3,ink);line(x+4,425,x+84,425,3,ink);glow(x+44,432,80,'#ffd39652')}
 edge(894,437,63,107,safe>0?'#f1bd83':'#394e6c',6);glow(923,479,97,'#ffbc8c55');
 tag('WARMING HUT',854,360,138,amber);
 for(let i=0;i<6;i++)if(i>=safe){
  const u=ramp(t,25.2+i*.23,30+i*.65),x=lerp(298+i*52,918,u),y=lerp(566+i%2*12,543,u);
  walker(i,x,y,.93,t,true);
 }
 for(let i=0;i<safe;i++)dot(898+i*14,413,4.1,teal);
 if(safe===6)for(let i=0;i<21;i++){const u=t-33.25;dot(924+(rng(i+2)-.5)*165*u,400+(48+rng(i+90)*95)*u,1.4,teal)}
}
function draw(t){
 const s=story(t);c.drawImage(mountain,0,0);ground(s.t);
 if(s.phase===0)pass(s);else if(s.phase===1)lift(s);else cabin(s);
 flurry(s.t,s.phase===0?.97:s.phase===1?.75:.38);
 for(const k of [11,25]){const a=1-ramp(abs(k-s.t),0,.22);if(a>0)rect(0,0,W,H,'rgba(26,44,72,'+a*.38+')')}
 const titles=['THE BURIED PASS','THE ROPE RESCUE','WARMING HUT'];
 const sub=['THE WAY BACK IS BLOCKED','HAUL THE STRETCHER UP THE SLOPE','GET ALL SIX TO SHELTER'];
 edge(24,21,502,76,'#1c3552',13,4);rect(26,29,6,60,s.phase===2?teal:ice,3);
 label(titles[s.phase],48,55,27);label(sub[s.phase],48,79,14,'#b7d7ef');
 edge(963,22,291,75,'#1c3552',13,4);label(s.phase===2?'SAFE '+s.safe+' / 6':s.phase===1?'STRETCHER '+floor(s.lift*100)+'%':'RESCUE CREW: 6',980,55,22,s.safe===6?teal:amber);
 label('THE ROAD TO SNOW HAVEN',980,78,13,'#bedbf2');
 const beats=[[0,3.5,'STAY TOGETHER ON THE RIDGE.'],[5.1,8.9,'AVALANCHE! TWO ARE TRAPPED.'],[11.6,15,'KEEP THE ROPE TIGHT. PULL!'],[22.75,24.85,'EVERYONE\'S HERE. ON TO THE HUT!'],[31,33.15,'THERE\'S STILL SOMEONE OUTSIDE.'],[33.25,36.2,'ALL SIX MADE IT TO SAFETY.']];
 const b=beats.find(x=>s.t>=x[0]&&s.t<x[1]);
 if(b){edge(309,640,662,57,'#203653',11,4);label(b[2],640,677,22,s.safe===6?teal:white,'center')}
 return s;
}
function soundtrack(){
 if(buffer)return buffer;
 const sr=48000;buffer=new AudioBuffer({length:D*sr,sampleRate:sr,numberOfChannels:2});
 const L=buffer.getChannelData(0),R=buffer.getChannelData(1);
 function tone(at,d,f,slide,gain,noise=.1,pan=0){
  const a=round(at*sr),b=min(L.length,a+round(d*sr));let seed=a+351,lo=0;
  for(let i=a;i<b;i++){
   const u=(i-a)/sr;seed=(Math.imul(seed,1664525)+1013904223)>>>0;lo+=.141*(seed/2147483648-1-lo);
   const sig=(sin(TAU*(f*u+slide*u*u/2))*(1-noise)+lo*noise)*gain*min(1,u*86)*Math.exp(-3.6*u/d);
   L[i]+=sig*(1-pan*.33);R[i]+=sig*(1+pan*.33);
  }
 }
 for(let i=0;i<D*2;i++){const at=i/2,f=[49,58.27,65.4,73.42][floor(i/7)%4];tone(at,.7,f,0,.081,.2);tone(at+.16,.22,f*4.13,12,.037,.12,i%2?.6:-.6)}
 for(let i=0;i<8;i++)tone(3.6+i*.54,1.4,66-i*.5,-11,.19,.8,(i-4)*.1);
 for(let i=0;i<16;i++)tone(14.3+i*.48,.267,187+i*10,-435,.085,.46,-.36);
 for(let i=0;i<6;i++)tone(30+i*.65,.48,329+i*42,45,.074,.09,.21);
 for(let i=0;i<4;i++)tone(33.3+i*.22,1.02,[230,293.7,349.2,466.1][i],0,.13,.08);
 return buffer;
}
function sync(){$('snowSeek').value=time;$('snowTime').value='0:'+String(floor(time)).padStart(2,'0')+' / 0:36'}
function silence(){if(source){try{source.stop()}catch{}source.disconnect();source=null}}
async function soundNow(){
 silence();if(!playing||!$('snowSound').checked)return;
 try{audio??=new AudioContext();await audio.resume();if(!playing||!$('snowSound').checked)return;silence();
 const buf=soundtrack();const g=audio.createGain();g.gain.value=.67;g.connect(audio.destination);source=audio.createBufferSource();source.buffer=buf;source.connect(g);source.onended=()=>g.disconnect();source.start(0,min(D-.002,max(0,(performance.now()-clockStart)/1000)))}catch{}
}
function pause(){playing=false;cancelAnimationFrame(frame);silence();$('snowPlay').textContent='▶ Phát'}
function play(){
 if(playing||busy)return;
 if(time>=D)time=0;playing=true;clockStart=performance.now()-time*1000;$('snowPlay').textContent='❚❚ Dừng';soundNow();
 function tick(now){if(!playing)return;time=min(D,max(0,(now-clockStart)/1000));draw(time);sync();if(time>=D)pause();else frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick);
}
function jump(t,withSound=true){time=max(0,min(D,Number(t)||0));if(playing){clockStart=performance.now()-time*1000;if(withSound)soundNow()}draw(time);sync()}
$('snowSeek').oninput=e=>jump(e.target.value,false);$('snowSeek').onchange=()=>{if(playing)soundNow()};
$('snowPlay').onclick=()=>playing?pause():play();
$('snowSound').onchange=soundNow;
document.querySelectorAll('[data-at]').forEach(n=>n.onclick=()=>{jump(n.dataset.at);play()});
$('snowCancel').onclick=()=>{cancel=true};
$('snowExport').onclick=async()=>{
 if(busy)return;pause();busy=true;cancel=false;
 const ui=[$('snowPlay'),$('snowSeek'),$('snowExport'),$('snowSound'),...document.querySelectorAll('[data-at]')],p=$('snowProgress'),note=$('snowNote');
 ui.forEach(n=>n.disabled=true);$('snowCancel').hidden=false;p.hidden=false;p.value=0;note.textContent='Đang chuẩn bị…';
 try{
  const {blob,warn}=await window.renderSurvival({cv,draw,FPS:60,N:D*60,track:$('snowSound').checked?soundtrack():null,vol:70,chk:()=>{if(cancel)throw Error('Đã hủy xuất.')},prog:(u,m)=>{p.value=u;note.textContent=m+' · '+round(u*100)+'%'}});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Country-Survival-The-Road-to-Snow-Haven.mp4';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  p.value=1;note.textContent='Đã tạo MP4 '+(blob.size/1048576).toFixed(1)+' MB'+warn;
 }catch(e){note.textContent=e?.message||'Không xuất được MP4.'}
 finally{busy=false;ui.forEach(n=>n.disabled=false);$('snowCancel').hidden=true;draw(time)}
};
draw(0);sync();
if(new URLSearchParams(location.search).get('stage')==='1')window.SurvivalStage=Object.freeze({canvas:cv,draw,audio:soundtrack});
})();
