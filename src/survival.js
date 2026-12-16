(()=>{
'use strict';
const $=id=>document.getElementById(id),film=$('film'),flags={};
function loadFlag(code) {
  if (!code || flags[code] || !/^[A-Z]{2}$/.test(code)) return;
  const lc = code.toLowerCase(), srcs = ["https://flagcdn.com/w320/" + lc + ".png", "https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/" + lc + ".svg"];
  const im = new Image(); im.crossOrigin = "anonymous"; flags[code] = { im, ok: false }; let k = 0;
  im.onload = () => { flags[code].ok = true; if(!playing&&!busy)refresh(); };
  im.onerror = () => { if (++k < srcs.length) im.src = srcs[k]; else flags[code].failed=true; };
  im.src = srcs[0];
}

function box(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function line(x,y,u,v,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
function poly(a,col){c.beginPath();for(let [x,y] of a)c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill()}
function text(s,x,y,z,col=white,w=1200){c.font='900 '+z+'px "DejaVu Sans",Arial';c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y,w)}
function grad(y,h,...a){let g=c.createLinearGradient(0,y,0,h);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
function ease(x){x=min(1,max(0,x));return x*x*(3-2*x)}
const c=film.getContext('2d'),PI=Math.PI,{sin,cos,min,max}=Math,ink='#092337',gold='#ffd65e',mint='#71ffe4',white='#fff9ed',red='#ff5e3e'
let t,M,hit,kills
const tau=6.283,abs=Math.abs,R=i=>.5+.5*sin(i*578.323+2),aqua='#45efef',hot='#ff5945',navy='#132039',steel='#446283',wood='#a95332'
function at(x,y,s=1,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)}
function end(){c.restore()}
function oval(x,y,w,h,q){c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=q;c.fill()}
function rim(q=ink,w=3){c.lineWidth=w;c.strokeStyle=q;c.stroke()}
function plate(x,y,w,h,q,r=5,b=3){box(x,y,w,h,q,r);rim(ink,b)}
function rod(x,y,X,Y,w,q){line(x,y,X,Y,w+5,ink);line(x,y,X,Y,w,q)}
function glow(x,y,r,q){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,q);g.addColorStop(1,q.slice(0,7)+'00');dot(x,y,r,g)}
function star(x,y,r,q,n=5){poly(Array.from({length:n*2},(_,i)=>[x+sin(i*PI/n)*r*(i%2?.44:1),y-cos(i*PI/n)*r*(i%2?.44:1)]),q)}
function txt(s,x,y,z,q=white){c.font='bold '+z+'px Arial, sans-serif';c.textAlign='center';c.fillStyle=q;c.fillText(s,x,y,max(40,z*s.length*.49))}
function sky(){
box(-100,-80,1500,650,M?grad(0,460,'#141843','#703884','#ff795b'):grad(0,430,'#2587bc','#ffd6a0','#ff9a59'))
let x=M?820:922;glow(x,215,230,'#ffcc7477');dot(x,215,81,M?'#ffa586':'#fff6c1')
for(let i=0;i<30;i++){let u=((i*373+1600-t*(3+i%4))%1600)-200,y=50+R(i)*235;at(u,y,.6+R(i+7));for(let k=0;k<5;k++)oval(k*32,-k%2*5,55,8+R(k+i)*18,M?'#452960':'#ffe4bf');end()}
for(let j=0;j<2;j++){let q=M?['#583565','#292955'][j]:['#c18270','#53647a'][j];for(let i=-3;i<30;i++){let h=25+R(i+j*24)*90,x=i*58,y=390-h+j*44;box(x,y,59,180,q);if(i%3==0)line(x+12,y,x+12,y-40,4,q);for(let k=0;k<6;k++)box(x+6+k%3*15,y+7+Math.floor(k/3)*19,7,9,R(i*k)>.65?'#ffbe77':'#20264a55')}}
for(let i=0;i<6;i++){let u=780+85*i-t*16,v=120+40*sin(i*7+t*.7);for(let a of [-1,1])line(u,v,u+a*10,v-6*sin(t*4+i),2,ink)}
box(-100,414,1500,380,grad(414,710,M?'#48719b':'#61c2bc','#104465','#081932'))
for(let i=0;i<180;i++)box((R(i)*1600+30*sin(t+i))-160,418+R(i+9)*290,5+R(i+5)*48,2,'#92faec55')
}
function deck(){
for(let i=-1;i<12;i++){let x=i*121;rod(x,470,x+110,592,13,'#554054');rod(x,470,x,600,24,'#754446');plate(x-18,508,36,14,steel)}
for(let i=-2;i<28;i++){let x=i*50;plate(x,456,50,32,i%2?'#8b4b39':'#ae6440',2);box(x+2,458,46,5,'#ffb764');dot(x+10,474,3,ink)}
for(let i=0;i<3;i++){let y=575+i*54;let p=[[-100,800]];for(let x=-100;x<1410;x+=10)p.push([x,y+7*sin(x/40+t*(2+i))+4*cos(x/12-t*2)]);p.push([1410,800]);poly(p,['#19889faa','#0a4566cc','#092844'][i]);rim('#66f5ef99',3)}
}
function room(x,y,w,h,i){
plate(x,y,w,h,steel,7,6);plate(x+9,y+9,w-18,h-19,grad(y,y+h,'#172541',i%2?'#137d92':'#a05541'))
for(let k=0;k<w-30;k+=34){line(x+16+k,y+12,x+16+k,y+h-15,2,'#08173977');dot(x+14+k,y+5,2,white)}
for(let k=0;k<3;k++){plate(x+18+k*18,y+29,16,h-49,navy);box(x+22+k*18,y+35,8,(h-65)*(.75+.22*sin(t*3+k)),i%2?aqua:gold,3)}
box(x+w/2-24,y+12,48,5,white);glow(x+w/2,y+22,64,'#ffde7277')
plate(x+w-47,y+h-46,32,32,navy);dot(x+w-31,y+h-30,12,steel);at(x+w-31,y+h-30,1,t*5);star(0,0,11,aqua,4);end()
if(i%3==1){plate(x+79,y+28,49,45,navy);for(let b=0;b<4;b++)line(x+84+10*b,y+58,x+94+10*b,y+48+sin(b+t*5)*10,3,aqua)}else {plate(x+77,y+36,51,37,wood);line(x+82,y+42,x+122,y+68,4,gold);line(x+122,y+42,x+82,y+68,4,gold)}
}
function tower(){
let y=L.rooms>6?132:255
for(let i=0;i<Math.min(6,L.rooms);i++) room(24+i%3*188,489+Math.floor(i/3)*101,186,101,6+i)
if(L.rooms>6) {
if(L.rooms>=9)room(26,230,165,114,2);room(26,345,165,111,3);if(L.rooms>=8)room(401,342,168,114,1)
for(let i=0;i<2;i++){let x=65+i*74;rod(x,225,x,146,6,steel);at(x,146,1,t*2+i);for(let j=0;j<3;j++){c.rotate(tau/3);poly([[-6,0],[-3,-49],[6,-28],[5,0]],white);rim(ink,2)}dot(0,0,8,gold);end()}
plate(219,175,160,143,steel);for(let k=0;k<3;k++){plate(235,195+k*38,128,26,navy);box(245,201+k*38,108,12,aqua,4)}
}
for(let a of [-1,1])rod(300+a*48,y,300+a*90,447,14,wood)
plate(198,315,201,140,wood,4,5)
for(let i=0;i<7;i++){plate(202,320+18*i,193,18,i%2?'#ac5731':'#c2703b',2,2);dot(213,329+i*18,2,ink)}
plate(223,357,59,96,navy);plate(229,363,47,89,'#754136');dot(266,409,4,gold)
plate(302,357,74,61,navy);box(309,364,60,47,grad(364,411,gold,'#ff8449'));line(339,362,339,416,5,ink);line(305,387,374,387,4,ink);glow(338,384,59,'#ff974655')
plate(186,301,226,20,steel);plate(245,y-30,110,74,navy)
for(let i=0;i<3;i++)plate(251+i*33,y-24,31,61,'#ffab3b')
poly([[226,y-30],[300,y-72],[374,y-30]],red);rim(ink,5);line(300,y-70,300,y-95,5,ink);dot(300,y-95,6,hot)
plate(229,y+39,142,12,steel);glow(300,y,100,'#ffdf70bb');dot(300,y,19,'#fffbd2')
let b=sin(t*1.6)*.16;at(300,y,1,b);poly([[0,-12],[1150,-135],[1150,135],[0,12]],'#fff99c39');end()

}
function zombie(x,y,s,i,B=false,fallen=false){
let p=t*(B?3:7)+i*9,f=fallen?.18:sin(p),skin=B?'#6bcab0':['#99d389','#5fc7ac','#b4a7dc'][i%3],coat=B?(L.boss==='reef'?'#ba4042':'#693957'):[steel,'#ac493b','#655184','#397975'][i%4],sm=B?sin(PI*ease((t-11.2)/1.6))+sin(PI*ease((t-16.2)/1.6)):0
at(x,y,s,B?.1*sm:.065*f)
for(let a of [-1,1]){let u=a*15*f,h=4+max(0,a*cos(p))*10;rod(a*6,-40,u,-22-h,11,navy);rod(u,-22-h,u*1.4,-h,10,steel);plate(u*1.4-13,-8-h,21,10,ink)}
c.translate(0,-abs(f)*4)
function arm(a){let j=-30+a*9-45*sm,v=-62+a*6+6*f-29*sm;rod(a*12,-61,j,-54+a*8,12,coat);rod(j,-54+a*8,j-19,v,10,skin);at(j-19,v,1,.2*f)
if(B){oval(-4,0,14,12,'#e95443');rim();for(let b of [-1,1]){poly([[-7,0],[-23,b*15],[-33,b*5],[-20,b*6]],'#ff8045');rim()}}
else for(let k=-1;k<=1;k++)rod(0,k*2,-9,k*5,3,skin)
end()}
if(B&&L.boss==='reef') for(let a of [-1,1]){rod(12,-98,44,-119+a*24,7,'#ff8350');dot(44,-119+a*24,6,gold)}
if(!B&&L.type==='wing'){for(let a of [-1,1]){at(8,-60,1,a*.63*sin(t*8));poly([[0,0],[60,-42],[47,-5],[65,5],[15,18]],'#a077ca');rim();end()}}
arm(-1)
plate(-21,-73,40,39,coat,9);for(let k=0;k<3;k++)line(-17,-60+k*9,14,-60+k*9,4,B?gold:'#f3c599')
if(B){for(let j=0;j<4;j++){poly([[12,-80+j*12],[38,-93+j*15],[22,-65+j*12]],'#e84d41');rim()}}
arm(1)
at(-9,-88,1,.12*f-.12)
plate(-26,-21,51,45,skin,14);dot(17,0,7,skin);rim();dot(16,0,3,'#357a73')
for(let j of [-18,1]){if(fallen){for(let k of [-1,1])line(j-5,-1-k*5,j+5,-1+k*5,3,ink);continue}dot(j,-1,9,navy);dot(j,-1,5,B?'#ff563a':'#e8ff62');dot(j-1,-2,2,white);line(j-8,-12-(j==-18?3:-3),-j*0+j+7,-12+(j==-18?3:-3),4,ink)}
plate(-22,10,28,9+3*f,ink,4,1);for(let j=0;j<3;j++)box(-19+j*8,10,5,4,white)
if(!B&&L.type==='armor'){plate(-28,-32,58,24,steel,9);plate(-31,-14,64,10,gold)}
else if(B||i%3==0){poly([[-26,-20],[-35,-37],[-9,-33],[4,-45],[30,-38],[21,-16]],B?navy:white);rim();plate(-33,-22,52,7,steel);star(-4,-31,8,gold)}
else if(i%3==1){plate(-24,-30,48,14,'#ff8342');plate(-29,-24,56,10,'#eb4939')}
else for(let j=0;j<4;j++)rod(8*j-14,-20,j*10-14,-27-R(j)*9,4,'#207066')
for(let j=0;j<3;j++){dot(16+j*4,-13+j*5,4,ink);dot(16+j*4,-13+j*5,2,white)}
if(B){for(let j=0;j<5;j++){let u=-21+j*10;rod(u,22,u+5*sin(t*4+j),33+8*R(j),5,'#21918e')}}
end();end()}
function burst(x,y,d,q,n=17,v=1){
if(d<0||d>.85)return;at(x,y,v);c.globalAlpha*=max(0,1-d/.85)
glow(0,0,100*(1-d),q+'b0');dot(0,0,5+d*77,'#ffffff05');rim(q,4)
for(let j=0;j<n;j++){let a=j*7.8,r=(70+R(j*3)*190)*d;at(cos(a)*r,sin(a)*r+150*d*d,1,a+3*d);box(-5,-3,14,6,j%2?q:white);end()}end()}
function bubble(x,y,s){let w=19+s.length*13;at(x,y);plate(-w/2,-35,w,40,white,12);poly([[-7,3],[2,16],[10,3]],white);txt(s,0,-6,25,ink);end()}
function tag(s,sub,d,q){
if(d<0||d>2.55)return;at(640,182-85*(1-ease(d*6)),.92+.08*ease(d*5),-.04);c.globalAlpha*=ease((2.55-d)*3)
let w=s.length*31+78;plate(-w/2,-58,w,85,navy,14,5);box(-w/2+4,-53,8,74,q,4);txt(s,0,7,62,q);plate(-133,20,266,41,q);txt(sub,0,50,27,ink);end()}
// A project contains just the editable inputs. Rebuild the derived timeline on import.
const countries='VN JP BR DE FR ID US IN PH KR CA MX IT TH MY SG TR AU ES GB PL SE ZA AR NL CL PT FI NZ NO'.split(' ')
const titles='First Light|Twin Beacons|Breakwater|Reef Patrol|High Tide|Fog Bank|Sky Watch|Red Current|The Lower Deck|Blackout|Storm Front|Deep Freeze|Night Shift|Last Stand|Tidal Citadel'.split('|')
const SAMPLE={version:1,levels:titles.map((name,i)=>({name,sec:40,add:countries.slice(i?2*i-1:0,i===14?30:i*2+1),rooms:min(9,Math.floor(i*.7)),count:9+i*3,type:['sailor','runner','wing','armor'][i%4],boss:[3,7,11,14].includes(i)?i===14||i===7?'captain':'reef':''}))}
let animation=0, speedFactor=1;
let project,stages,total,pos=0,current=-1,L,playing=false,busy=false,cancelled=false,origin=0
const key='kai.survival.v1', clock=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')
const error=e=>{$('notice').style.color='#ff9485';$('notice').textContent=e.message}
// Each occupied station has its own rotation. New arrivals take the first shift.
const jobs={gate:'Giữ cổng',roof:'Canh mái',repair:'Sửa cổng',power:'Năng lượng',medic:'Cứu thương',scout:'Trinh sát'}
const keys=Object.keys(jobs)
function positions(l,crew,level){
 const chosen=l.roles??{}
 if(typeof chosen!=='object'||Array.isArray(chosen)||Object.entries(chosen).some(([id,job])=>!crew.includes(id)||!keys.includes(job)))throw Error('Phân công không hợp lệ ở cấp '+(level+1))
 const groups=Object.fromEntries(keys.map(k=>[k,[]]))
 const defaults=['gate','repair','roof','power','scout','medic']
 crew.forEach((id,i)=>{
  let role=chosen[id]??(crew.length===2&&i===1?'roof':defaults[i%6])
  groups[role].unshift(i)
 })
 if(!groups.gate.length&&!groups.roof.length)throw Error('Cấp '+(level+1)+' cần ít nhất một nước giữ cổng hoặc canh mái.')
 return groups
}
function renderJobs(){
 $('crew').replaceChildren()
 for(const role of keys){
  const group=L.groups[role]
  if(!group.length)continue
  const row=document.createElement('label')
  row.textContent=jobs[role]
  const cells=document.createElement('div')
  group.forEach(i=>{
   const opt=document.createElement('select'),id=L.crew[i]
   opt.dataset.id=id;opt.title='Phân công '+id;opt.setAttribute('aria-label',opt.title)
   for(const k of keys)opt.add(new Option(id+' · '+jobs[k],k,false,k===role))
   opt.onchange=()=>{stop();$('roleMsg').textContent='Bấm Lưu phân công để áp dụng.'}
   cells.append(opt)
  })
  row.append(cells);$('crew').append(row)
 }
 $('roleMsg').textContent='Đội đông sẽ luân phiên tại từng vị trí.'
}
function assign(reset){
 try{
  const data=structuredClone(project),l=data.levels[current]
  if(reset)delete l.roles
  else l.roles=Object.fromEntries(Array.from($('crew').querySelectorAll('select'),el=>[el.dataset.id,el.value]))
  install(data,current)
  $('roleMsg').textContent=reset?'Đã phân công tự động.':'Đã lưu phân công cấp '+(current+1)+'.'
 }catch(e){$('roleMsg').textContent=e.message}
}
$('assign').onclick=()=>assign(false)
$('auto').onclick=()=>assign(true)
function shiftIndex(group){
 return group[Math.min(group.length-1,Math.floor(t/30*max(5,group.length))%group.length)]
}
function worker(job,x,y,r){
 const group=L.groups[job]
 if(!group.length)return
 ball(shiftIndex(group),x,y,r)
}
function support(gate,broken){
 const g=L.groups,late=L.rooms>6
 if(g.scout.length){
  const y=late?290:257
  if(!late){rod(74,450,74,298,9,wood);rod(167,450,167,298,9,wood);plate(44,291,145,14,steel)}
  worker('scout',108,y,30)
  at(132,y+4,1,-.15+.2*sin(t*2));plate(0,-8,41,16,steel);plate(32,-11,13,22,navy);dot(41,0,5,aqua);end()
 }
 if(g.power.length){
  worker('power',278,416,31)
  plate(302,412,31,37,navy);for(let i=0;i<4;i++)box(307,439-i*7,21,5,i<=t%4?mint:steel)
  if(t>21&&t<25)for(let i=0;i<6;i++){let k=(t*1.3+i/6)%1;dot(316-15*k+8*sin(k*18),407-(late?273:150)*k,4,aqua)}
 }
 if(g.medic.length){
  worker('medic',54,417,30);plate(67,423,38,28,white)
  box(81,426,9,22,hot);box(75,433,21,8,hot)
  if(t>broken&&t<broken+3)for(let i=0;i<4;i++){
   let k=(t-broken+i*.29)%1,x=gate-115+i*14,y=410-60*k
   box(x-8,y-3,16,6,mint);box(x-3,y-8,6,16,mint)
  }
 }
 if(g.repair.length){
  worker('repair',151,416,35)
  at(181,437,1,.28+.36*sin(t*6))
  rod(0,2,0,-32,7,'#ffad38');plate(-14,-41,32,14,steel);dot(0,0,9,white);rim();end()
  let travel=ease((t-broken)/1.3)-ease((t-26.8)/1.4)
  let x=155+(gate-155)*travel,y=317-163*sin(travel*PI)+4*sin(t*7)
  at(x,y)
  for(let a of [-1,1]){line(a*15,0,a*21,-12,4,ink);oval(a*21,-13,5+10*abs(sin(33*t)),3,navy)}
  plate(-22,-8,44,21,'#ffaf32',9);plate(-12,-5,24,13,navy);dot(5,1,4,mint)
  if(t>broken+1.3&&t<26.8){
   const Y=114-(t-broken-1.3)/(25.5-broken)*79
   line(0,12,0,Y,3,mint);star(0,Y,11+5*sin(t*47),gold,7)
   plate(-42,-42,84,14,navy);box(-38,-38,76*ease((t-broken-1.3)/(25.5-broken)),6,mint)
  }
  end()
 }
}
// Animated arcade props. Coordinates are in the 1280 x 720 scene.
function defender(job,x,y,q,events){
 if(!L.groups[job].length)return
 const next=events.find(e=>e.h>=t)||events.at(-1)
 const tilt=next?Math.atan2(next.Y-y-12,next.X-x-12):0
 const age=next?t-next.h+flight:2
 const kick=age>=0&&age<.19?Math.sin(PI*age/.19):0
 const bob=1.5*sin(t*5)
 worker(job,x-5*kick,y+bob,39)
 at(x+9-6*kick,y+13+bob,1,tilt-kick*.06)
 poly([[-25,-9],[-4,-6],[15,-11],[23,9],[-7,7],[-24,15]],'#925536');rim(ink,4)
 plate(11,3,14,23,navy,4)
 plate(28,3,17,19,steel,4)
 plate(42,-7,38,14,'#495671',3)
 plate(69,-10,15,20,navy,4);box(75,-8,5,16,q)
 plate(-1,-13,57,26,grad(-13,13,'#677e99','#243454'),6,4)
 box(4,-9,47,4,'#afcee0',2);box(8,-2,32,5,q,2)
 for(let i=0;i<3;i++)line(41+i*4,-3,41+i*4,6,2,ink)
 plate(7,-24,29,10,navy,4);dot(32,-19,4,q)
 for(let u of [8,46]){oval(u,12,11,9,white);rim(ink,3);line(u+2,10,u+4,15,2,'#92a5bc')}
 if(age>=0&&age<.12){glow(90,0,50,q+'a0');star(91,0,26-90*age,gold,8);star(91,0,14,white)}
 end()
 for(const e of events){
  let d=t-e.h+flight
  if(d<0||d>flight)continue
  const a=Math.atan2(e.Y-y-13,e.X-x-9),u=d/flight
  const dist=min(86,Math.hypot(e.X-x-9,e.Y-y-13)*.68)
  const sx=x+9+dist*cos(a),sy=y+13+dist*sin(a)
  at(sx+(e.X-sx)*u,sy+(e.Y-sy)*u,1,a)
  let length=min(66,Math.hypot(e.X-sx,e.Y-sy)*u)
  glow(0,0,27,q+'b0');line(-length,0,0,0,11,'#16233877');line(-length,0,0,0,7,q);line(-length*.6,0,0,0,3,white)
  oval(0,0,10,5,q);rim(ink,1.5);oval(2,-1,5,2,white);end()
 }
}
const flight=.44
function fall(x,y,s,i,d,boss=false){
 let duration=boss?1.92:1.32,ground=boss?455:453
 if(d>=duration)return
 const u=d/duration,k=ease((u-.06)/.5),bounce=sin(PI*min(1,max(0,(u-.56)/.18)))
 const xx=x+(boss?38:56)*ease(u*1.75),yy=y+(ground-y)*k-24*sin(k*PI)-bounce*7-17*s*k
 at(xx,yy,1,k*1.54-bounce*.11)
 c.globalAlpha*=1-ease((u-.73)/.27)
 zombie(0,0,s,i,boss,true)
 end()
 if(u>.53&&u<.92){
  at(xx,448);c.globalAlpha*=1-(u-.53)/.39
  for(let n=0;n<6;n++)oval((n-2)*s*19,5-(u-.53)*R(n)*59,12*s,6*s,'#ffe5aaaf')
  end()
 }
}
function impact(X,Y,d,q){
 if(d<0||d>.32)return
 at(X,Y);c.globalAlpha*=1-d/.32
 star(0,0,32+15*d,q,9);star(0,0,18,white,6)
 for(let n=0;n<8;n++){let a=n*PI/4,r=20+160*d;line(r*cos(a),r*sin(a),(r+11)*cos(a),(r+11)*sin(a),4,q)}
 end()
}

function install(data,which=0){
 if(data?.version!==1||!Array.isArray(data.levels)||data.levels.length<1||data.levels.length>50)throw Error('Cần JSON Survival version 1 với 1–50 cấp.')
 let start=0,crew=[],down=0
 const next=data.levels.map((l,i)=>{
  const valid=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b
  if(!l||typeof l.name!=='string'||!l.name.trim()||l.name.length>24||!valid(l.sec,4,90)||!valid(l.count,3,60)||!valid(l.rooms,0,9)||!['runner','sailor','wing','armor'].includes(l.type)||!['','reef','captain'].includes(l.boss))throw Error('Kiểm tra tên, thời lượng, phòng, zombie và boss ở cấp '+(i+1))
  if(!Array.isArray(l.add)||l.add.some(x=>typeof x!=='string'||!/^[A-Z]{2}$/.test(x)))throw Error('Mã nước ở cấp '+(i+1)+' phải có hai chữ in hoa.')
  crew=crew.concat(l.add)
  if(!crew.length||crew.length>50||new Set(crew).size!==crew.length)throw Error('Cần 1–50 nước, không trùng mã. Kiểm tra cấp '+(i+1))
  let row={...l,crew,i,start,down,groups:positions(l,crew,i)};start+=l.sec;down+=l.count+Number(!!l.boss);return row
 })
 if(start>900)throw Error('Tổng thời lượng vượt 15 phút.')
 stop();project=data;stages=next;total=start;current=-1;cache.clear()
 crew.forEach(loadFlag)
 $('levels').replaceChildren(...next.map(l=>{let b=document.createElement('button');b.textContent=l.i+1;b.className=l.boss?'boss':'';b.title=l.name+' • '+clock(l.start);b.onclick=()=>jump(l.start);return b}))
 $('seek').max=total;$('code').value=JSON.stringify(data,null,2)
 $('notice').style.color=mint;$('notice').textContent=next.length+' cấp • '+crew.length+' nước • '+clock(total)
 try{localStorage.setItem(key,$('code').value)}catch{$('notice').textContent+=' • Hãy tải JSON để lưu.'}
 jump(next[which].start)
}
function ball(i,x,y,r){
 if(i>=L.crew.length)return
 const id=L.crew[i],f=flags[id]
 CountryballEngine.drawCountryball(c,{x,groundY:y+r,radius:r,time:t,lookDir:1,flagImg:f?.ok?f.im:null,emotion:t>26?'happy':t>17?'shocked':'angry',fallbackColor:['#ef5036','#358fdc','#009668'][i%3]})
 if(r>=23||!f?.ok){plate(x-17,y-r-17,34,18,navy,6,1);txt(id,x,y-r-3,15)}
}
const timing=(l,j)=>3+21*j/max(1,l.count-1)
function draw(time){
 L=stages.find(l=>time<l.start+l.sec)||stages.at(-1)
 t=(time-L.start)*30/L.sec;M=L.rooms>6||L.i>=9;kills=L.down
 const gate=L.rooms>=8?647:543, boss=L.boss,shield=L.rooms>=6,breakAt=boss?17:20
 c.setTransform(film.width/1280,0,0,film.height/720,0,0)
 c.lineJoin=c.lineCap='round'
 let shake=0
 for(let h of [12,breakAt,25])if(t>h)shake+=11*Math.exp(-6*(t-h))
 at(0,0);c.translate(shake*sin(t*60),shake*cos(t*75))
 sky();deck();tower()
 if(M)for(let i=0;i<80;i++){let x=(i*337-260*t+10000)%1410,y=(i*173+640*t)%730;line(x,y,x-7,y+16,1,'#bedfff77')}
 if(t<breakAt||t>(L.groups.repair.length?26.8:27.8)){
  plate(gate-23,437,42,20,M?steel:wood)
  for(let k=0;k<2;k++)plate(gate-29,433+k*12,54,10,M?aqua:'#e19248')
  // Opening in the upper barricade keeps the shot visible.
  for(let k=0;k<2;k++)plate(gate-28,344+k*16,53,14,M?aqua:'#e19248')
  for(let a of [-1,1]){rod(gate+a*19,373,gate+a*19,429,4,steel);dot(gate+a*19,353,3,ink)}
  if(t>=12){line(gate-7,347,gate+1,360,4,ink);line(gate+1,360,gate-7,373,4,ink)}
  if(shield){oval(318,373,gate-280,300,'#4dfbff1c');rim(aqua,4)}
 }else for(let i=0;i<5;i++){let d=ease(t-breakAt);at(gate-74*d*R(i),357+i*19+(89-i*19)*d,1,d*(i+1));plate(-21,-6,42,12,wood);end()}
 const fighters=['roof','gate'].filter(k=>L.groups[k].length)
 const rounds={gate:[],roof:[]},impacts=[],bodies=[]
 function shot(X,Y,h,j,heavy=false){
  if(h-t>flight+1.6||t-h>.45)return
  const job=fighters.length===2&&X<gate+70?'roof':fighters[j%fighters.length],q=job==='roof'?gold:aqua
  rounds[job].push({X,Y,h})
  if(t>=h)impacts.push([X,Y,t-h,q])
 }
 const surge=Math.min(6,Math.floor(L.count/3))
 for(let j=L.count-1;j>=0;j--){
  const h=timing(L,j),d=t-h,s=.85+.27*R(j),speed=L.type==='runner'?201:108
  const path=u=>{
   const front=gate+61-min(57,max(0,u-breakAt)*18)
   const x=j>=L.count-surge?front+(j-L.count+surge)*58+max(0,breakAt-u)*speed:gate+72+R(j*5)*365+(h-u)*speed
   return [max(front,x),453-j%3*5-(L.type==='wing'?125+58*sin(u*2+j):0)]
  }
  if(d>=0)kills++
  if(d>1.35)continue
  const [x,y]=path(t),[X,Y]=path(h)
  if(d<0&&x<1390){
   oval(x,454,27*s,5,'#16263570')
   at(x,y,1,L.type==='runner'?-.19:0);zombie(0,0,s,j+L.i);end()
   if(L.groups.scout.length&&d>-.96){
    at(x,y-149*s);poly([[-9,0],[9,0],[0,10]],gold);rim(ink,2);end()
   }
  }
  if(d>=0)bodies.push([X,Y,s,j+L.i,d])
  shot(X-(L.type==='runner'?15:0),Y-71*s,h,j)
 }
 if(boss){
  const bossX=u=>1530-553*ease((u-4)/6)-81*ease((u-17)/5)
  const size=boss==='reef'?2.35:2.7
  let damage=0,last=10
  for(let j=0;j<13;j++){
   const h=(178+j*6)/10
   if(t>=h){damage++;last=t-h}
   shot(bossX(h)-12*size,455-size*(69+sin(j)*13),h,j+1,true)
  }
  if(t<25)zombie(bossX(t)+18*max(0,1-last*5),455,size,0,true)
  else{kills++;fall(896,455,size,0,t-25,true)}
  if(t>6&&t<25){plate(729,102,426,55,navy);txt(boss==='reef'?'CORAL TITAN':'DROWNED CAPTAIN',942,129,24);box(743,138,398*(1-damage/13),9,hot,4)}
 }
 for(const body of bodies)fall(...body)
 support(gate,breakAt)
 defender('roof',370,261,gold,rounds.roof.sort((a,b)=>a.h-b.h))
 defender('gate',gate-128,410,aqua,rounds.gate.sort((a,b)=>a.h-b.h))
 for(const event of impacts)impact(...event)
 for(let h of [12,breakAt])burst(gate,371,t-h,shield?aqua:gold,24,1.4)
 if(t>22&&t<25){glow(300,L.rooms>6?132:255,60+(t-22)*50,'#ffffbba9')}
 if(t>=25&&t<26)glow(300,L.rooms>6?132:255,170*(26-t),'#fffbaca0')
 if(L.groups.roof.length&&t>breakAt&&t<breakAt+1.8)bubble(376,154,'FALL BACK!')
 if(L.groups.roof.length&&t>8&&t<10)bubble(376,154,L.type==='wing'?'LOOK UP!':'HOLD!')
 end()
 plate(21,19,366,71,navy,13);plate(27,25,74,59,gold);txt('LV '+(L.i+1),64,63,26,ink)
 txt(L.name.toUpperCase(),243,51,min(27,475/L.name.length),white);txt(L.crew.length+' COUNTRIES',242,76,18,mint)
 plate(1025,19,230,65,navy,13);txt('ZOMBIES DOWN',1102,60,20);txt(String(kills),1203,62,31,gold)
 // The entire crew remains visible even when their stations are below deck.
 let cols=min(25,L.crew.length),w=min(30,590/cols)
 for(let i=0;i<L.crew.length;i++){
  let x=670+i%cols*w,y=689-30*Math.floor(i/cols),id=L.crew[i],f=flags[id]
  plate(x-2,y-1,w-1,24,navy,4,1)
  if(f?.ok)c.drawImage(f.im,x,y+2,w-5,17)
  else txt(id,x+w/2-2,y+15,13,white)
 }
 if(t<2.6)tag(L.add.length?L.add.slice(0,6).join(' + '):'NEXT WAVE','LEVEL '+(L.i+1),t,gold)
 if(t>=27)tag(L.i===stages.length-1?'HARBOR SAVED':'WAVE CLEAR',L.i===stages.length-1?'ALL CREWS SAFE':'REGROUP',t-27,mint)
 if(t>26)for(let j=0;j<58;j++){at(R(j)*1280,(t-26)*194-R(j+4)*510,1,t*5+j);box(0,0,8,14,[mint,gold,hot][j%3]);end()}
}
// The same per-level PCM buffers drive preview and offline MP4 encoding.
const cache=new Map(),rate=48000
let audio,source,gain,playingLevel=-1
function score(l){
 if(cache.has(l.i))return cache.get(l.i)
 let b=new AudioBuffer({length:rate*l.sec,sampleRate:rate,numberOfChannels:1}),a=b.getChannelData(0)
 function note(start,d,f,v,slide=0,noise=false){
  let k=Math.round(start*rate),len=min(a.length-k,Math.round(d*rate)),seed=k+1
  for(let j=0;j<len;j++){let u=j/rate;seed=seed*16807%2147483647
   a[k+j]+=v*min(1,u*140)*Math.exp(-5*u/d)*(noise?seed/1073741824-1:sin(tau*u*(f+slide*u*.5)))}
 }
 if($('music').checked)for(let j=0;j<4*l.sec;j++){
  let f=[73.42,58.27,65.41,55][(Math.floor(j/8)+l.i)%4],s=j*.25
  if(j%2===0){note(s,.5,f,.19);note(s,.25,143,.23,-484)}
  if(j%4===2)note(s,.17,0,.075,0,true)
  if(l.boss||j%2)note(s,.32,f*[2,3,4,6,4,3,2,4][j%8],.086)
 }
 if($('fx').checked){
  let scale=l.sec/30
  const ping=h=>{
   const fire=(h-flight)*scale
   note(fire,.105,0,.28,0,true);note(fire,.18,260,.23,-950)
   note(fire,.14,920,.08,-4100)
   note(h*scale,.22,178,.23,-660);note(h*scale,.16,0,.11,0,true)
   if(h<=24){note((h+.74)*scale,.24,100,.19,-320);note((h+.74)*scale,.15,0,.06,0,true)}
  }
  for(let i=0;i<l.count;i++)ping(timing(l,i))
  if(l.boss)for(let j=0;j<13;j++)ping(17.8+j*.6)
  for(let s of [12,l.boss?17:20,25]){note(s*scale,.8,96,.42,-89);note(s*scale,.58,0,.17,0,true)}
  for(let i=0;i<4;i++){note(.08*i,.52,330+i*110,.14);note(26*scale+.1*i,.8,[392,494,587,784][i],.19)}
 }
 if(cache.size>2)cache.delete(cache.keys().next().value)
 cache.set(l.i,b);return b
}
function silence(){if(source){source.stop();source.disconnect();source=null}playingLevel=-1}
function stop(){cancelAnimationFrame(animation);playing=false;silence();$('play').textContent='▶ Phát'}
function refresh(){
 draw(pos)
 if(current!==L.i){
  current=L.i
  for(let id of ['name','sec','rooms','count','type','boss','add'])$(id).value=id==='add'?L.add.join(' '):L[id]
  Array.from($('levels').children).forEach((b,i)=>b.classList.toggle('pick',i===current))
  $('idx').textContent=(current+1)+' / '+stages.length
  $('levelInfo').textContent=L.name+' • '+L.sec+'s'
  $('join').textContent=L.add.length?'Tham gia cấp này • '+L.add.join(', '):'Giữ đội hình'
  renderJobs()
 }
 const shift=keys.map(k=>L.groups[k].length?L.crew[shiftIndex(L.groups[k])]:null).filter(Boolean).join(' · ')
 if($('shift').textContent!==shift)$('shift').textContent=shift
 $('seek').value=pos;$('out').textContent=clock(pos)+' / '+clock(total)
 if(playing&&playingLevel!==current&&audio){silence();playingLevel=current;source=audio.createBufferSource();source.buffer=score(L);source.playbackRate.value=speedFactor;source.connect(gain);source.start(0,max(0,pos-L.start))}
}
function jump(v){stop();pos=v;refresh()}
function tick(now){
 if(!playing)return
 pos=min(total,max(0,(now-origin)*speedFactor/1000))
 if(pos>=total)stop()
 refresh();if(playing)animation=requestAnimationFrame(tick)
}
$('play').onclick=()=>{
 if(playing)return stop()
 if(pos>=total)pos=0
 if(!audio){audio=new AudioContext();gain=audio.createGain();gain.connect(audio.destination)}
 gain.gain.value=$('vol').value/100;audio.resume()
 playing=true;origin=performance.now()-pos*1000/speedFactor;$('play').textContent='Ⅱ Dừng';refresh();animation=requestAnimationFrame(tick)
}
$('slow').onclick=()=>{
 const start=L.start+L.sec*2.28/30
 jump(start);speedFactor=.5
 $('speed').value='0.5';$('play').click()
}
$('speed').onchange=()=>{
 const resume=playing;stop();speedFactor=Number($('speed').value);if(resume)$('play').click()
}
$('vol').oninput=()=>{if(gain)gain.gain.value=$('vol').value/100}
for(let id of ['fx','music'])$(id).onchange=()=>{cache.clear();silence();refresh()}
$('back').onclick=()=>jump(L.start)
$('climax').onclick=()=>jump(L.start+L.sec*.55)
$('seek').oninput=()=>jump(+$('seek').value)
$('full').onclick=()=>film.requestFullscreen()
$('apply').onclick=()=>{
 try{let data=structuredClone(project),l=data.levels[current]
 for(let id of ['sec','rooms','count'])l[id]=Number($(id).value)
 for(let id of ['name','type','boss'])l[id]=$(id).value.trim()
 l.add=$('add').value.toUpperCase().split(/[\s,]+/).filter(Boolean)
 for(const [idx,next] of data.levels.entries()){
  if(idx>=current&&next.roles){
   const active=new Set(data.levels.slice(0,idx+1).flatMap(v=>v.add))
   for(const code of Object.keys(next.roles))if(!active.has(code))delete next.roles[code]
  }
 }
 install(data,current)}catch(e){error(e)}
}
function download(blob,name){
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
$('save').onclick=()=>download(new Blob([JSON.stringify(project,null,2)],{type:'application/json'}),'Country-Survival.json')
$('run').onclick=()=>{try{install(JSON.parse($('code').value))}catch(e){error(e)}}
$('sample').onclick=()=>{if(confirm('Thay kịch bản hiện tại bằng bản mẫu?'))install(SAMPLE)}
$('open').onclick=()=>$('file').click()
$('file').onchange=async()=>{let f=$('file').files[0];if(!f)return;try{install(JSON.parse(await f.text()))}catch(e){error(e)}finally{$('file').value=''}}
$('cancel').onclick=()=>{cancelled=true}
window.addEventListener('beforeunload',e=>{if(busy){e.preventDefault();e.returnValue=''}})
$('export').onclick=async()=>{
 const msg=$('msg')
 if(!window.VideoEncoder||!window.AudioEncoder){msg.textContent='Cần Chrome hoặc Edge hỗ trợ WebCodecs.';return}
 stop();busy=true;cancelled=false
 const buttons=document.querySelectorAll('input,textarea,select,button:not(#cancel)')
 buttons.forEach(b=>b.disabled=true);$('cancel').hidden=$('progress').hidden=false;$('progress').value=0
 const all=$('scope').value==='all',first=all?0:L.start,duration=all?total:L.sec,FPS=+$('fps').value
 const chk=()=>{if(cancelled)throw Error('Đã hủy xuất video.')}
 try{
  msg.textContent='Chuẩn bị quốc kỳ…'
  const waitUntil=performance.now()+6000
  while(Object.values(flags).some(f=>!f.ok&&!f.failed)&&performance.now()<waitUntil){chk();await new Promise(r=>setTimeout(r,70))}
  const missing=(all?stages.at(-1):L).crew.filter(id=>!flags[id]?.ok)
  if(missing.length&&!confirm('Chưa tải được cờ '+missing.join(', ')+'. Xuất với mã nước thay thế?'))throw Error('Đã hủy xuất video.')
  msg.textContent='Chuẩn bị âm thanh…'
  let track=null
  if($('music').checked||$('fx').checked){
   // Supply channel views lazily, avoiding a full stereo PCM allocation for long films.
   const selected=all?stages:[L]
   const mono=new Float32Array(duration*rate)
   for(let l of selected){chk();mono.set(score(l).getChannelData(0),Math.round((l.start-first)*rate));await new Promise(r=>setTimeout(r,0))}
   track={length:mono.length,sampleRate:rate,getChannelData:()=>mono}
  }
  film.width=+$('size').value;film.height=film.width*9/16
  const result=await renderSurvival({cv:film,draw:s=>draw(first+s),track,FPS,N:duration*FPS,vol:+$('vol').value,chk,prog:(v,label)=>{$('progress').value=v;msg.textContent=label+' • '+Math.floor(v*100)+'%'}})
  download(result.blob,'Survival-'+(all?'Full':'LV'+(current+1))+'-'+FPS+'fps.mp4');msg.textContent='Đã xuất '+clock(duration)+' • '+FPS+' FPS'+result.warn
 }catch(e){msg.textContent=e.message}finally{
  film.width=1280;film.height=720;busy=false;buttons.forEach(b=>b.disabled=false);$('cancel').hidden=$('progress').hidden=true;refresh()
 }
}
try{install(JSON.parse(localStorage.getItem(key)||'null')||SAMPLE)}catch(e){install(SAMPLE);error(e)}

})();