(()=>{
'use strict';
const $=id=>document.getElementById(id),cv=$('desertFilm'),c=cv.getContext('2d',{alpha:false});
const W=1280,H=720,D=34,TAU=Math.PI*2;
const ink='#2e212b',gold='#ffd288',aqua='#8ff4d5',paper='#fff3e0';
const {sin,cos,abs,min,max,floor,round}=Math;
const clamp=x=>min(1,max(0,x)),lerp=(a,b,t)=>a+(b-a)*t;
function ease(x){x=clamp(x);return x*x*(3-2*x)}
const ramp=(t,a,b)=>ease((t-a)/(b-a));
const rng=i=>{let n=sin(i*69.171+2.6)*54131.9;return n-floor(n)};
function rect(x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);c.fill()}
function edge(x,y,w,h,color,r=5,n=4){rect(x,y,w,h,color,r);c.strokeStyle=ink;c.lineWidth=n;c.stroke()}
function poly(points,color,n=0){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill();if(n){c.lineWidth=n;c.strokeStyle=ink;c.stroke()}}
function dot(x,y,r,color){oval(x,y,r,r,color)}
function oval(x,y,r,v,color){c.beginPath();c.ellipse(x,y,r,v,0,0,TAU);c.fillStyle=color;c.fill()}
function line(x,y,X,Y,w,color){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke()}
function rod(x,y,X,Y,w,color){line(x,y,X,Y,w+5,ink);line(x,y,X,Y,w,color)}
function label(s,x,y,z,color=paper,a='left'){c.textAlign=a;c.font='850 '+z+'px system-ui,sans-serif';c.fillStyle=color;c.fillText(s,x,y)}
function grad(y,h,a,b){const g=c.createLinearGradient(0,y,0,h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function star(x,y,r,color){poly(Array.from({length:10},(_,i)=>{const a=i*Math.PI/5,k=i%2?r*.42:r;return [x+sin(a)*k,y-cos(a)*k]}),color)}
function tag(s,x,y,w,color=paper){edge(x,y,w,27,'#292637',6,2);label(s,x+w/2,y+19,min(14,w/(s.length*.60)),color,'center')}
function pale(x,y,X,Y,w){line(x,y,X,Y,w,'#ffedd075')}
let time=0,playing=false,clockStart=0,frame=0,busy=false,cancel=false,audio,source,buffer;
function status(t){
 t=max(0,min(D,Number(t)||0));
 const phase=t<10?0:t<23?1:2;
 return {t,phase,delivery:[29.5,30.4,31.3].filter(at=>t>=at).length,storm:(ramp(t,2.4,7.2)-ramp(t,8.75,10.2)),span:ramp(t,13.1,17.6),cross:ramp(t,17.85,22.7)};
}
function dunes(t,phase){
 rect(0,0,W,H,grad(0,510,phase===2?'#304d64':'#68475d',phase===2?'#ffc796':'#fac187'));
 dot(1028,158,99,'#ffb98f49');dot(1028,158,79,'#ffe0a6');
 for(let j=0;j<3;j++){
  const o=1+j,pts=[[-120,600],[-120,338+j*67]];
  for(let n=0;n<=23;n++){
   const x=n*68-125,y=323+j*63+rng(n+o*53)*(67-j*14)-31*sin(n*.76+j)-21*cos(n*.35);
   pts.push([x-(t*(j+1)*.9),y])
  }
  pts.push([1390,700]);poly(pts,['#c57665','#ad615c','#884b59'][j]);
 }
 rect(0,482,W,238,grad(481,720,phase===2?'#bf8665':'#cf9265','#764f56'));
 for(let j=0;j<56;j++){
  const x=(rng(j+44)*1410-3*t+1410)%1410-55,y=497+rng(j+590)*213;
  oval(x,y,3+rng(j+332)*16,1+rng(j+12)*3,'#f8bb8782');
 }
}
function rock(x,y,s){
 c.save();c.translate(x,y);c.scale(s,s);
 poly([[-42,0],[-31,-26],[-13,-39],[23,-34],[40,-16],[49,3]],'#995963',3);
 poly([[-40,-2],[-27,-23],[-12,-36],[4,-17],[-7,4]],'#ba786f');poly([[4,-17],[22,-32],[38,-16],[46,1],[9,2]],'#744458');c.restore();
}
function cactus(x,y,s){
 c.save();c.translate(x,y);c.scale(s,s);oval(0,4,20,5,'#45334055');
 rod(0,0,0,-70,13,'#66836d');rod(0,-21,-17,-38,7,'#66836d');rod(-17,-38,-17,-51,6,'#66836d');
 rod(0,-35,19,-54,7,'#66836d');rod(19,-54,19,-68,6,'#66836d');
 line(-2,-64,-2,-7,1.6,'#a7ad78');dot(0,-72,5,'#e88c83');c.restore();
}
function palm(x,y,s,t){
 c.save();c.translate(x,y);c.scale(s,s);oval(0,0,36,8,'#26475466');
 poly([[-7,0],[-9,-43],[3,-130],[16,-138],[9,-61],[11,0]],'#927359',4);
 for(let i=0;i<6;i++)line(-5+i*1.5,-i*20,9,-8-i*20,2,'#563a3d');
 c.translate(12,-133);
 for(let i=0;i<6;i++){
  c.save();c.rotate(i*.91+sin(t*2+i)*.075-.7);
  poly([[0,0],[29,-18],[54,-19],[77,-8],[62,-6],[71,3],[52,-1],[52,12],[39,7],[26,17]],i%2?'#4c9577':'#7ab07e',2);
  line(0,0,66,-9,2,'#bdd293');
  c.restore();
 }
 dot(7,5,7,'#be8b61');c.restore();
}
function wheel(x,y,t){
 dot(x,y,26,ink);dot(x,y,20,'#445368');dot(x,y,11,'#8ca2a1');
 for(let j=0;j<5;j++){const a=t*6+j*TAU/5;line(x+6*cos(a),y+6*sin(a),x+14*cos(a),y+14*sin(a),3,'#c0b6a6')}
 dot(x,y,5,ink);
}
function tank(x,y,s,t){
 c.save();c.translate(x,y);c.scale(s,s);
 edge(-22,-31,44,62,'#3b706d',6,3);edge(-18,-29,36,53,grad(-30,26,'#aedccb','#3c777b'),5,2);
 edge(-9,-37,18,9,'#b5d4cb',2,2);line(-17,-16,16,-16,3,'#59867c');line(-17,16,16,16,3,'#59867c');
 poly([[0,-9],[7,2],[5,9],[0,11],[-6,8],[-8,1]],aqua,1);
 c.restore();
}
function crew(i,x,y,s,t,travel=false,d=1){
 const flags=['VN','JP','BR','AU'],base=['#d34d55','#f8e8de','#43976b','#36548a'],r=27;
 const b=travel?abs(sin(t*10+i))*8:sin(t*4+i)*2;
 oval(x,y+2,25*s,5*s,'#2c203755');
 c.save();c.translate(x,y-b*s);c.scale(s,s);line(-13,-2,-6,-7,5,ink);line(13,-2,6,-7,5,ink);
 c.translate(0,-r);c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();rect(-r,-r,2*r,2*r,base[i]);
 if(i===0)star(0,0,15,'#ffe371');
 if(i===1)dot(0,0,13,'#dc586a');
 if(i===2){poly([[-23,0],[0,-20],[23,0],[0,20]],'#ffdf7d');dot(0,0,10,'#37599a');line(-7,-2,7,2,2,paper)}
 if(i===3){rect(-r,-r,28,22,'#dee8ed');line(-22,-15,-2,-15,4,'#cf5d80');line(-13,-25,-13,-4,4,'#cf5d80');star(12,10,6,paper);star(19,-6,4,paper)}
 rect(-r,-r,2*r,2*r,grad(-26,27,'#ffffff32','#2220396d'));c.restore();
 c.beginPath();c.arc(0,0,r,0,TAU);c.lineWidth=4;c.strokeStyle=ink;c.stroke();
 for(const a of [-1,1]){const X=a*9+d*3;oval(X,-2,6,7,paper);c.lineWidth=2;c.strokeStyle=ink;c.stroke();dot(X+d*2,-1,2.6,ink)}
 if(travel){rod(d*24,9,d*(29+3*sin(t*12)),4,5,paper)}
 tag(flags[i],-16,26,32);c.restore();
}
function rover(x,y,t,load=3,wind=0){
 c.save();c.translate(x,y+wind*3*sin(t*18));oval(126,23,163,13,'#3625367b');
 edge(-20,-30,303,49,'#5a4b52',9,5);
 poly([[159,-31],[174,-104],[243,-104],[272,-76],[285,-33],[285,1],[155,1]],'#619289',4);
 poly([[179,-55],[188,-92],[230,-92],[249,-58]],'#28495d',3);
 poly([[192,-59],[211,-88],[223,-88],[204,-59]],'#98d7ca55');
 if(load>0)for(let j=0;j<load;j++)tank(29+j*47,-67,1,t);
 edge(-26,-38,185,19,'#667370',5,4);for(let j=0;j<6;j++)line(-14+j*27,-29,1+j*27,-29,2,'#b5c0a2');
 edge(275,-39,22,16,gold,3,3);edge(-26,-19,16,12,'#de6e70',2,2);
 tag('OASIS',174,-37,81,aqua);
 for(const k of [18,122,235])wheel(k,5,abs(t));
 c.restore();
}
function tracks(t,y=607){
 poly([[-60,563],[1330,563],[1330,660],[-60,660]],'#815860');
 for(let i=-2;i<13;i++){
  const x=i*124-((t*90)%124);
  pale(x,y,x+57,y,2);line(x,y+15,x+57,y+15,2,'#bf8e7955');
 }
}
function wind(st){
 const {t,storm}=st;
 if(storm<=.015)return;
 c.save();c.globalAlpha=storm*.37;rect(0,0,W,H,grad(0,H,'#a95d66','#ffc884'));c.restore();
 for(let i=0;i<84;i++){
  const x=(rng(i+5)*1580+1700+(t*(i%5*31+420))%1580)%1580-115,y=65+rng(i+641)*621+sin(t*2+i)*6;
  c.save();c.globalAlpha=storm*(.13+rng(i+16)*.41);line(x,y,x+51+i%6*15,y-11-i%6,1.3+i%3*.52,'#ffe6ab');c.restore();
 }
}
function ravine(st){
 const {t,span,cross}=st;
 tracks(t);poly([[524,533],[732,533],[741,562],[778,720],[472,720],[502,588]],'#442d47',4);
 poly([[524,533],[542,557],[530,625],[495,710],[472,720],[495,580]],'#a97067',3);
 poly([[732,533],[736,562],[778,720],[753,708],[718,604],[718,553]],'#a37369',3);
 for(let i=0;i<13;i++){
  const y=592+i*9,x=525+rng(i+3)*202;
  line(x,y,x+16+rng(i+91)*37,y-1,2,i%2?'#6f4b55':'#937168');
 }
 for(let i=0;i<8;i++){
  const u=ramp(t,13.1+i*.43,14.3+i*.45),x=504+i*31,y=553;
  if(u<=0)continue;
  c.save();c.translate(x+80*(1-u),y-67*sin(u*Math.PI/2)*(1-u));c.rotate((1-u)*.71);
  edge(-7,-8,40,27,i%2?'#a77d63':'#c58d65',3,3);line(-2,13,24,13,2,'#7f5a56');dot(23,-1,2,paper);
  c.restore();
 }
 if(span>.75){for(const x of [519,737])rod(x,544,x,569,7,span>.99?aqua:'#a69487')}
 tag(span>=.99?'BRIDGE READY':'BRIDGE OUT',581,611,130,span>=.99?aqua:gold);
 const vx=lerp(91,155,ramp(t,10,12.3))+cross*720;
 rover(vx,540,t*(cross>.002?1:.25));
 const worker=ramp(t,12,13.5),wexit=ramp(t,18.4,22.5);
 for(let i=0;i<4;i++){
  const x=lerp(vx+37+i*63,471+i*17,worker*(1-wexit));
  crew(i,x,566+i%2*12,.86,t,t<13.5||wexit>0,1);
 }
}
function oasis(st){
 const {t,delivery}=st;
 poly([[822,568],[928,510],[1278,513],[1280,720],[724,689]],'#406567',3);
 oval(1047,628,275,76,'#497c7b');oval(1047,631,257,63,'#66a09b');oval(998,634,178,40,'#4a8786');
 for(let i=0;i<10;i++)pale(850+i*33,619+sin(t*1.3+i)*16,891+i*33,619+sin(t*1.3+i)*16,2);
 for(const [x,y,s] of [[776,574,.88],[875,531,.97],[1129,547,1.13],[1240,573,.96]])palm(x,y,s,t);
 edge(869,400,204,158,'#ba8b74',6,5);poly([[846,410],[871,384],[1066,384],[1094,408]],'#a46a69',4);
 edge(922,448,50,108,'#35596a',4,4);tag('OASIS STATION',897,413,145,aqua);
 const q=ramp(t,23,27.8);rover(-155+q*555,555,t/(q>.99?4:1),3-delivery);
 for(let j=0;j<3;j++)if(j<delivery)tank(785+j*49,562,1,t);
 for(let i=0;i<4;i++){
  const u=ramp(t,26.9+i*.27,30+i*.27);
  crew(i,lerp(443+i*54,722+i*80,u),590+i%2*13,.88,t,u<.999);
 }
 if(delivery===3){
  for(let i=0;i<28;i++){const u=(t-31.3),x=866+(rng(i+30)-.5)*270*u,y=552-(89+rng(i+31)*109)*u+59*u*u;dot(x,y,2.5,i%2?aqua:gold)}
 }
}
function hud(st){
 const {t,phase,delivery,span}=st;
 const titles=['THE SAND SEA','THE BROKEN BRIDGE','OASIS STATION'];
 const goals=['SANDSTORM · ROAD LOST','REBUILD THE BRIDGE · KEEP ALL 3 TANKS','DELIVER THE WATER'];
 edge(25,21,474,76,'#382637',13,4);rect(27,28,6,62,phase===2?aqua:gold,3);
 label(titles[phase],49,54,27);label(goals[phase],49,78,15,'#ebc5b4');
 edge(956,21,298,76,'#382637',13,4);label(phase===2?'DELIVERED '+delivery+' / 3':'CARGO: 3 / 3 TANKS',976,55,23,delivery===3?aqua:gold);
 label(phase===1?'BRIDGE '+floor(span*100)+'%':'THE LAST WATER RUN',976,78,14,'#ebc5b4');
 const beats=[[0,3,'ENOUGH WATER FOR ONE LAST RUN.'],[4,8.2,'SANDSTORM! GET OFF THE MAIN ROAD!'],[11,14.25,'THE BRIDGE IS OUT. GET THE SPARE PLANKS!'],[17.4,20.4,'BRIDGE READY. TAKE IT SLOW.'],[29,31.25,'WE MADE IT! UNLOAD THE TANKS.'],[31.3,35,'ALL 3 TANKS DELIVERED. OASIS IS SAFE.']];
 const caption=beats.find(e=>t>=e[0]&&t<e[1]);
 if(caption){
  c.save();c.globalAlpha=min(t<.03?1:ramp(t,caption[0],caption[0]+.17),1-ramp(t,caption[1]-.24,caption[1]));
  edge(327,640,626,56,'#35293a',11,4);label(caption[2],640,676,22,delivery===3?aqua:paper,'center');c.restore();
 }
}
function draw(t){
 const st=status(t),x=st.t,phase=st.phase;
 dunes(x,phase);rock(108,467,1.17);rock(337,497,.84);rock(1164,490,1.24);cactus(1159,573,1.12);cactus(200,562,.8);
 if(phase===0){
  tracks(x);
  const q=lerp(91,823,ramp(x,0,9.95));rover(q,557,x,3,st.storm);
  for(let i=0;i<4;i++)crew(i,q-72+i*88,613+i%2*18,.86,x,true);
  tag('OASIS →',992,478,143,aqua);wind(st);
 }else if(phase===1)ravine(st);else oasis(st);
 for(const v of [10,23]){const a=1-ramp(abs(x-v),0,.19);if(a>0)rect(0,0,W,H,'rgba(27,16,34,'+a*.44+')')}
 hud(st);return st;
}
function soundtrack(){
 if(buffer)return buffer;
 const sr=48000;buffer=new AudioBuffer({length:D*sr,sampleRate:sr,numberOfChannels:2});
 const L=buffer.getChannelData(0),R=buffer.getChannelData(1);
 function cue(t,d,f,slide,v,noise=.09,p=0){
  const a=round(t*sr),b=min(L.length,round((t+d)*sr));let seed=7819+a,lo=0;
  for(let i=a;i<b;i++){
   const u=(i-a)/sr;seed=(Math.imul(seed,1664525)+1013904223)>>>0;lo+=.19*(seed/2147483648-1-lo);
   const s=(sin(TAU*(f*u+slide*u*u*.5))*(1-noise)+lo*noise)*v*min(1,u*73)*Math.exp(-4.1*u/d);
   L[i]+=s*(1-p*.31);R[i]+=s*(1+p*.31);
  }
 }
 const notes=[55,65.41,73.42,82.41];
 for(let k=0;k<D*2;k++){
  const at=k/2,f=notes[floor(k/8)%4];cue(at,.65,f,0,.093,.1);
  cue(at+.22,.16,f*3,-21,.048,.23,k%2?.7:-.7);
  if(k%4===0)cue(at,.23,88,-131,.11,.55);
 }
 for(let i=0;i<10;i++)cue(2.5+i*.63,1.22,67+i,13,.14,.78,.45); // gust
 for(let i=0;i<8;i++)cue(13.48+i*.44,.27,310+i*8,-707,.13,.43,-.35); // planks
 for(let i=0;i<3;i++)cue(29.5+.9*i,.78,330+i*66,46,.13,.05,.28);
 for(let i=0;i<4;i++)cue(31.3+.23*i,1.04,[261.63,329.63,392,523.25][i],0,.127,.03);
 return buffer;
}
function sync(){$('desertSeek').value=time;$('desertTime').value='0:'+String(floor(time)).padStart(2,'0')+' / 0:34'}
function silence(){if(source){try{source.stop()}catch{}source.disconnect();source=null}}
async function soundNow(){
 silence();if(!playing||!$('desertSound').checked)return;
 try{audio??=new AudioContext();await audio.resume();if(!playing||!$('desertSound').checked)return;silence();
 const buf=soundtrack();const g=audio.createGain();g.gain.value=.67;g.connect(audio.destination);source=audio.createBufferSource();source.buffer=buf;source.connect(g);source.onended=()=>g.disconnect();source.start(0,min(D-.002,max(0,(performance.now()-clockStart)/1000)))}catch{}
}
function pause(){playing=false;cancelAnimationFrame(frame);silence();$('desertPlay').textContent='▶ Phát'}
function play(){
 if(playing||busy)return;
 if(time>=D)time=0;playing=true;clockStart=performance.now()-time*1000;$('desertPlay').textContent='❚❚ Dừng';soundNow();
 function tick(now){if(!playing)return;time=min(D,max(0,(now-clockStart)/1000));draw(time);sync();if(time>=D)pause();else frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick);
}
function jump(t,withSound=true){time=max(0,min(D,Number(t)||0));if(playing){clockStart=performance.now()-time*1000;if(withSound)soundNow()}draw(time);sync()}
$('desertSeek').oninput=e=>jump(e.target.value,false);$('desertSeek').onchange=()=>{if(playing)soundNow()};
$('desertPlay').onclick=()=>playing?pause():play();
$('desertSound').onchange=soundNow;
document.querySelectorAll('[data-at]').forEach(n=>n.onclick=()=>{jump(n.dataset.at);play()});
$('desertCancel').onclick=()=>{cancel=true};
$('desertExport').onclick=async()=>{
 if(busy)return;pause();busy=true;cancel=false;
 const ui=[$('desertPlay'),$('desertSeek'),$('desertExport'),$('desertSound'),...document.querySelectorAll('[data-at]')],p=$('desertProgress'),note=$('desertNote');
 ui.forEach(n=>n.disabled=true);$('desertCancel').hidden=false;p.hidden=false;p.value=0;note.textContent='Đang chuẩn bị…';
 try{
  const {blob,warn}=await window.renderSurvival({cv,draw,FPS:60,N:D*60,track:$('desertSound').checked?soundtrack():null,vol:70,chk:()=>{if(cancel)throw Error('Đã hủy xuất.')},prog:(u,m)=>{p.value=u;note.textContent=m+' · '+round(u*100)+'%'}});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Country-Survival-The-Last-Water-Run.mp4';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  p.value=1;note.textContent='Đã tạo MP4 '+(blob.size/1048576).toFixed(1)+' MB'+warn;
 }catch(e){note.textContent=e?.message||'Không xuất được MP4.'}
 finally{busy=false;ui.forEach(n=>n.disabled=false);$('desertCancel').hidden=true;draw(time)}
};
draw(0);sync();
if(new URLSearchParams(location.search).get('stage')==='1')window.SurvivalStage=Object.freeze({canvas:cv,draw,audio:soundtrack});
})();
