(()=>{
'use strict';
const offThread=typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope
if(offThread)importScripts('survival-motion.js?v=4.6')
const motion=globalThis.SurvivalMotion
const settings={}
const $=id=>offThread?settings[id]:document.getElementById(id)
const makeCanvas=()=>offThread?new OffscreenCanvas(1,1):document.createElement("canvas")
const film=offThread?makeCanvas():$('film'),flags={};
function loadFlag(code) {
  if (offThread || !code || flags[code] || !/^[A-Z]{2}$/.test(code)) return;
  const lc = code.toLowerCase(), srcs = ["https://flagcdn.com/w320/" + lc + ".png", "https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/" + lc + ".svg"];
  const im = new Image(); im.crossOrigin = "anonymous"; flags[code] = { im, ok: false }; let k = 0;
  im.onload = () => { flags[code].ok = true; inspect30(); if(!playing&&!busy)refresh(); };
  im.onerror = () => { if (++k < srcs.length) im.src = srcs[k]; else {flags[code].failed=true;inspect30();} };
  im.src = srcs[0];
}

function box(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);c.fill()}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function line(x,y,u,v,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
function poly(a,col){c.beginPath();for(let [x,y] of a)c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill()}
function text(s,x,y,z,col=white,w=1200){c.font='900 '+z+'px "DejaVu Sans",Arial';c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y,w)}
function grad(y,h,...a){let g=c.createLinearGradient(0,y,0,h);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
function ease(x){x=min(1,max(0,x));return x*x*(3-2*x)}
let c=film.getContext('2d',{alpha:false});const PI=Math.PI,{sin,cos,min,max}=Math,ink='#092337',gold='#ffd65e',mint='#71ffe4',white='#fff9ed',red='#ff5e3e'
let t,M,hit,kills
const tau=6.283,abs=Math.abs,R=i=>.5+.5*sin(i*578.323+2),aqua='#45efef',hot='#ff5945',navy='#132039',steel='#446283',wood='#a95332'
function at(x,y,s=1,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s)}
function end(){c.restore()}
function oval(x,y,w,h,q){c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=q;c.fill()}
function rim(q=ink,w=3){c.lineWidth=w;c.strokeStyle=q;c.stroke()}
function plate(x,y,w,h,q,r=5,b=3){box(x,y,w,h,q,r);rim(ink,b)}
function rod(x,y,X,Y,w,q){line(x,y,X,Y,w+5,ink);line(x,y,X,Y,w,q)}
const glows=new Map()
function glow(x,y,r,q){
 if(r<=0)return
 if(r<=128){
  let img=glows.get(q)
  if(!img){
   img=makeCanvas();img.width=img.height=128
   const ctx=img.getContext('2d'),fill=ctx.createRadialGradient(64,64,0,64,64,64)
   fill.addColorStop(0,q);fill.addColorStop(1,q.slice(0,7)+'00')
   ctx.fillStyle=fill;ctx.fillRect(0,0,128,128)
   if(glows.size>96)glows.clear()
   glows.set(q,img)
  }
  c.drawImage(img,x-r,y-r,r*2,r*2);return
 }
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,q);g.addColorStop(1,q.slice(0,7)+'00');dot(x,y,r,g)}
function star(x,y,r,q,n=5){poly(Array.from({length:n*2},(_,i)=>[x+sin(i*PI/n)*r*(i%2?.44:1),y-cos(i*PI/n)*r*(i%2?.44:1)]),q)}
function txt(s,x,y,z,q=white){c.font='bold '+z+'px Arial, sans-serif';c.textAlign='center';c.fillStyle=q;c.fillText(s,x,y,max(40,z*s.length*.49))}
if(!offThread){
const cinema=document.createElement('div')
cinema.className='flex'
cinema.style.margin='10px 0'
cinema.innerHTML='<label><input type="checkbox" id="tracking" checked> Camera điện ảnh</label><label><input type="checkbox" id="directedCamera" checked> Góc máy V4.7</label><label><input type="checkbox" id="livingBase" checked> Nội thất V4.8</label><label><input type="checkbox" id="actorReaction" checked> Phản ứng V4.9</label><label><input type="checkbox" id="combatFx" checked> Hiệu ứng V5.0</label><label><input type="checkbox" id="atmosphere" checked> Ánh sáng và thời tiết</label><small>Áp dụng cả khi xuất MP4</small>'
$('play').parentElement.after(cinema)
cinema.onchange=e=>{if(e.target.id==="combatFx"){cache.clear();silence();playingLevel=-1}if(!playing&&!busy)refresh()}
}
let env
function atmosphere(time){
 const phase=time/Math.max(1,total)
 const night=ease((phase-.38)/.27)*(1-ease((phase-.86)/.14))
 const dawn=ease((phase-.86)/.14)
 const storm=ease((phase-.24)/.09)*(1-ease((phase-.5)/.08))
 const snow=ease((phase-.54)/.06)*(1-ease((phase-.68)/.06))
 const fog=ease((phase-.66)/.08)*(1-ease((phase-.82)/.05))
 const rain=storm+ease((phase-.75)/.07)*(1-ease((phase-.87)/.08))
 return {time,night,dawn,rain,snow,fog,phase}
}
function mixSky(a,b,f){
 const x=parseInt(a,16),y=parseInt(b,16)
 return 'rgb('+[16,8,0].map(k=>Math.round(((x>>k)&255)*(1-f)+((y>>k)&255)*f)).join(',')+')'
}
let cityRows
function cityGeometry(){
 return cityRows??=[0,1].map(j=>{
  const body=new Path2D(),lights=[]
  for(let i=-2;i<26;i++){
   const x=i*57,y=359-95*R(i+j*17)+j*53
   body.rect(x,y,58,190)
   if(i%3===0)body.rect(x+11,y-37,4,37)
   for(let k=0;k<9;k++)lights.push({seed:R(i*11+k),x:x+6+k%3*16,y:y+9+Math.floor(k/3)*18})
  }
  return {j,body,lights}
 })
}
function panorama(){
 const {time,night,dawn,rain,snow,phase}=env
 const dusk=sin(phase*PI)
 const top=mixSky('3099c6','111339',min(1,night+.55*rain+.36*dusk))
 const middle=mixSky('ffdb9d','414988',min(1,night+.53*rain))
 const low=mixSky('ff995c','df79af',night)
 box(-100,-80,1500,620,grad(0,455,top,middle,low))
 at(0,0);c.globalAlpha=night
 for(let j=0;j<105;j++)dot(R(j*9)*1280,R(j+12)*268,.5+R(j)*1.2,white)
 glow(326,152,125,'#bedfff85');dot(326,152,45,'#fffce5')
 end()
 at(0,0);c.globalAlpha=(1-night)*(1-rain*.7)
 const sx=950-350*phase+350*dawn,sy=155+257*ease(phase/.62)-218*dawn
 glow(sx,sy,234,'#ffcc74a0');dot(sx,sy,67,'#fff6c1')
 end()
 const cloud=mixSky('fff1d7','353464',min(1,.9*night+.58*rain))
 for(let j=0;j<18;j++){
  const x=((j*389-time*(3+j%5))%1720+1720)%1720-220
  at(x,52+R(j*3)*197,.53+R(j+7));c.globalAlpha=.64
  for(let k=0;k<5;k++)oval(k*31,4*sin(k+j),48,10+R(j+k)*18,cloud)
  end()
 }
 for(const row of cityGeometry()){
  c.fillStyle=mixSky(row.j?'465c72':'b57a76',row.j?'19264b':'41365e',min(1,night+.35*rain))
  c.fill(row.body)
  const threshold=.78-night*.35
  if(row.threshold!==threshold){
   row.threshold=threshold
   row.lit=new Path2D();row.dark=new Path2D()
   for(const light of row.lights)(light.seed>threshold?row.lit:row.dark).rect(light.x,light.y,7,8)
  }
  const {lit,dark}=row
  c.fillStyle='#10182755';c.fill(dark);c.fillStyle='#ffcd7c';c.fill(lit)
 }
 if(night<.97){
  at(0,0);c.globalAlpha=(1-night)*(1-rain)
  for(let j=0;j<5;j++){
   const x=1450-((time*19+60*j)%1610),y=135+18*sin(j+time*.74)
   for(const d of [-1,1])line(x,y,x+9*d,y-6*sin(time*5+j),2,ink)
  }
  end()
 }
 box(-100,401,1500,400,'#153852')
 if(rain>.05&&crisis?.kind!=='storm'){
  at(0,0);c.globalAlpha=rain
  for(let j=0;j<135;j++){
   const x=((j*327-time*225)%1350+1350)%1350,y=(j*147+time*670)%405
   line(x,y,x-6,y+16,1.5,'#defaff91')
  }
  end()
 }
}
function finishLight(){
 const {time,night,snow,fog,rain,dawn}=env
 at(0,0);c.globalAlpha=snow
 if(snow>0)for(let j=0;j<103;j++){
  const x=(j*137+time*28+17*sin(time+j))%1300
  dot(x,(j*239+time*(46+j%23))%405,1+R(j)*2.4,white)
 }
 end()
 if(fog>0)for(let j=0;j<6;j++){
  at((time*32+j*319)%1760-220,262+R(j)*122);c.scale(1,.24);c.globalAlpha=fog*.43
  glow(0,0,315,'#d3f8ffba');end()
 }
 at(0,0);c.globalAlpha=.16+.32*night
 for(let i=0;i<5;i++){
  const x=146+i*295+34*sin(time*.47+i)
  poly([[x,426],[x+30,426],[x-25,700],[x-174,700]],'#67e4fc32')
 }
 end()
 if(night>.01){
  at(0,0);c.globalAlpha=night*.7
  for(const d of [-1,1])glow(640+d*L.layout.half,398,96,'#ffc35877')
  end()
 }
 if(dawn>0){at(0,0);c.globalAlpha=dawn;glow(955,194,357,'#ffce7945');end()}
}
// Camera poses depend only on script time: seeking, preview, and export agree.
function directedShot(){
 if(ruin||L.linked&&t<L.arc.finish)return null
 const hold=(a,b,c,d)=>ease((t-a)/(b-a))*ease((d-t)/(d-c))
 if(L.rally&&t>=rallyStart&&t<26.7){
  const w=hold(rallyStart,rallyStart+.78,24.05,26.7)
  return {w,z:.145*w,x:Math.min(1080,kingX(t)),y:355}
 }
 if(L.arc?.k===8&&L.episode){
  const {start,units}=L.episode
  const side=units[0]?.side??L.arc.side
  const w=hold(start-1.25,start+.35,start+1.8,Math.min(25.5,start+4.0))
  if(w>0)return {w,z:.24*w,x:640+side*Math.min(320,L.layout.half+80),y:385}
 }
 return null
}
function frameScene(shake){
 if(!$('tracking').checked)return
 let zoom=0,dx=0,dy=0
 function shot(age,len,x,y,power,ramp=.95){
  const a=power*ease(age/ramp)*ease((len-age)/ramp)
  zoom+=a;dx+=x*a;dy+=y*a
 }
 if(L.arc){
  const a=L.arc
  shot(t-2.35,a.finish-1.7,a.side*320,a.lane==='sea'?240:a.lane==='air'?-315:0,L.layout.deep?.085:.205)
 }
 if(L.flow){
  const s=L.sim
  if(s.k!==14)shot(t-s.split+1.27,4.27,s.side*L.layout.half,s.lane==='sea'?163:s.lane==='air'?-117:0,L.layout.deep?.14:.31)
  if(L.i<2)shot(t-2,23,0,4,.165,2.3)
 }
 if(L.sim?.failed)shot(t-L.sim.split+1.2,2.8,0,-20,.135)
 if(attempt&&!ruin){
  if(L.boss)shot(t-attempt.begin,Math.min(3.4,attempt.stop-attempt.begin),L.boss==='reef'?-490:490,-65,.15)
  const m=attempt.moves.find(m=>m.until-m.start>.82)
  if(m&&!L.boss&&(!attempt.boost||m.start>attempt.begin+1)){
   const start=Math.max(attempt.begin,m.start-.46)
   shot(t-start,Math.min(attempt.stop,m.until+.56)-start,m.side*362,[-10,-150,160][m.row],L.layout.deep?.11:.17,.72)
  }
 }
 if(L.flow&&L.arc?.k===14&&t>13){zoom=dx=dy=0}
 if(L.i===stages.length-1&&!L.rally)shot(t-25,5,0,22,.077,1.8)
 // Keep both ends of the tower visible and leave room for the score.
 if(L.layout.deep){
  const fit=Math.min(1,.102/Math.max(.001,zoom))
  zoom*=fit;dx*=fit;dy*=fit
  dy=Math.max(zoom*304-51,Math.min(zoom*180,dy))
  if(zoom<.02)dy*=ease(zoom/.02)
 }
 if(L.layout.air&&L.i>=2){dx*=.38;dy*=.34;zoom*=.32}
 const directed=$('directedCamera')?.checked&&directedShot()
 if(directed?.w>0){
  zoom=zoom*(1-directed.w)+directed.z
  dx=dx*(1-directed.w)+directed.z*(directed.x-640)
  dy=dy*(1-directed.w)+directed.z*(directed.y-360)
  shake*=1-.73*directed.w
 }
 const z=1+zoom
 c.translate(640+shake*sin(t*60),360+shake*cos(t*75))
 c.scale(z,z);c.translate(-640-dx/z,-360-dy/z)
}

function sky(){
 if(env)return panorama()
box(-100,-80,1500,650,M?grad(0,460,'#141843','#703884','#ff795b'):grad(0,430,'#2587bc','#ffd6a0','#ff9a59'))
let x=M?820:922;glow(x,215,230,'#ffcc7477');dot(x,215,81,M?'#ffa586':'#fff6c1')
for(let i=0;i<30;i++){let u=((i*373+1600-t*(3+i%4))%1600)-200,y=50+R(i)*235;at(u,y,.6+R(i+7));for(let k=0;k<5;k++)oval(k*32,-k%2*5,55,8+R(k+i)*18,M?'#452960':'#ffe4bf');end()}
for(let j=0;j<2;j++){let q=M?['#583565','#292955'][j]:['#c18270','#53647a'][j];for(let i=-3;i<30;i++){let h=25+R(i+j*24)*90,x=i*58,y=390-h+j*44;box(x,y,59,180,q);if(i%3==0)line(x+12,y,x+12,y-40,4,q);for(let k=0;k<6;k++)box(x+6+k%3*15,y+7+Math.floor(k/3)*19,7,9,R(i*k)>.65?'#ffbe77':'#20264a55')}}
for(let i=0;i<6;i++){let u=780+85*i-t*16,v=120+40*sin(i*7+t*.7);for(let a of [-1,1])line(u,v,u+a*10,v-6*sin(t*4+i),2,ink)}
box(-100,414,1500,380,grad(414,710,M?'#48719b':'#61c2bc','#104465','#081932'))
for(let i=0;i<180;i++)box((R(i)*1600+30*sin(t+i))-160,418+R(i+9)*290,5+R(i+5)*48,2,'#92faec55')
}
// Every crew member owns one seat for the entire level. Overflow uses
// another deck instead of taking an existing country's place.
const terrain={land:['land'],air:['air'],sea:['sea'],mixed:['land','air','sea']}
function lanes(l){
 if(l.chapter===3&&(!l.front||l.front==='auto'))return ['land','air']
 return terrain[l.front] || (l.i===0?['land']:l.i===1?['land','air']:terrain.mixed)
}
// Incidents are deterministic so seeking, slow motion and export agree.
const incidents={
 breach:['Vỡ cầu','BRIDGE BREAK','BRIDGE FIXED','repair','scout'],
 flood:['Ngập khoang','HULL LEAK','HULL SEALED','sea','repair'],
 storm:['Mất điện','BLACKOUT','POWER ONLINE','power','roof']
}
function story(l){
 const routes=lanes(l)
 const auto=l.i===14&&routes.length===3?'chain':routes.length===1?({land:'breach',sea:'flood',air:'storm'})[routes[0]]:l.i===1?'storm':['flood','breach','storm'][(l.i+1)%3]
 const mode=!l.incident||l.incident==='auto'?auto:l.incident
 if(!['off','chain',...Object.keys(incidents)].includes(mode))throw Error('Sự cố không hợp lệ ở cấp '+(l.i+1))
 const sequence=mode==='off'?[]:mode==='chain'?['breach','flood','storm']:[mode]
 return sequence.map((kind,n)=>{
  const [,alert,done,job,fallback]=incidents[kind]
  const ids=l.groups[job].length?l.groups[job]:l.groups[fallback]
  const id=ids.length?ids[l.i%ids.length]:null
  const side=(l.i+n)%2?1:-1
  const start=l.chapter&&mode!=="chain"?14.5+(l.i%4):mode==='chain'?(l.chapter?10+n*5.4:5.8+n*7):10.5+(l.i*3)%7
  const duration=mode==='chain'?(l.groups[job].length?3.55:4.05):6.1+(id===null?1:0)+(l.groups[job].length?0:.55)
  return {kind,alert,done,side,start,finish:start+duration,id}
 })
}
function incidentState(l,time){
 const e=l.story.find(e=>time>=e.start-2.4&&time<e.finish+(l.story.length>1?.54:1.35))
 if(!e)return null
 const age=time-e.start,remain=e.finish-time
 const progress=ease((age-.7)/(e.finish-e.start-.7))
 return {...e,age,remain,progress,damage:ease(age*4)*(1-ease(1-remain*1.6))}
}
let crisis
function weather(){
 if(!crisis||crisis.kind!=='storm')return
 const {damage,age,remain}=crisis
 at(0,0);c.globalAlpha=ease((age+2.4)*.8)*ease(remain+1)
 box(0,0,1280,407,'#0e144799')
 for(let j=0;j<110;j++){
  let x=(j*327-t*220+12000)%1350,y=(j*147+t*640)%422
  line(x,y,x-7,y+17,1.6,'#defaff91')
 }
 if(age>-.17&&age<.26){
  box(0,0,1280,430,'#c4edff99')
  let y=L.layout.air||L.layout.rows[4].length?122:218
  const pts=[[711,-7],[666,y*.43],[691,y*.41],[640,y]]
  for(let k=1;k<4;k++){line(...pts[k-1],...pts[k],14,'#6effff88');line(...pts[k-1],...pts[k],5,white)}
 }
 end()
}
function damageScene(){
 if(!crisis)return
 const {side,kind,age,damage,remain,progress}=crisis
 const half=L.layout.half,edge=640+side*(half+12)
 const top=L.layout.air||L.layout.rows[4].length?210:306
 if(kind==='storm'){
  box(0,0,1280,720,'rgba(5,10,39,'+damage*.58+')')
  for(let d of [-1,1]){
   let x=640+d*half
   glow(x,300,110,'#ff563377')
   dot(x,304,6,sin(15*t)>0?hot:gold)
  }
 }else if(kind==='flood'){
  const bottom=L.layout.deep?649:549
  const height=(bottom-466)*ease(age/2.6)*(1-ease((progress-.38)/.62))
  if(height>1){
   let y=bottom-height
   const path=[[640-half+8,bottom]]
   for(let i=0;i<=60;i++)path.push([640-half+8+i*(2*half-16)/60,y+3*sin(i*.7+t*6)])
   path.push([640+half-8,bottom]);poly(path,'#26c9ebb0');rim(mint,2)
   for(let j=0;j<33;j++)dot(640+(.5-R(j))*1.85*half,bottom-(t*37+j*23)%height,2+j%3,'#e1ffff99')
  }
  if(damage>0){
   at(edge,487);c.scale(side,1);c.globalAlpha=damage
   for(let i=0;i<8;i++){
    const k=(t*2+i/8)%1
    line(-11,0,-13-k*86,k*k*44-15*k,2,aqua)
    dot(-13-k*86,k*k*44-15*k,3,white)
   }
   end()
  }
 }else if(damage>0){
  at(edge,402);c.scale(side,1)
  box(0,-2,99,27,'#114363')
  for(let j=0;j<3;j++){
   at(4+j*32,damage*(j===1?31:14),1,damage*(j===1?-.59:.38))
   plate(0,0,33,19,wood,2);box(1,1,30,4,gold);end()
  }
  for(let i=0;i<13;i++){
   let v=(t*1.3+i*.37)%1
   dot(35+22*sin(i*14)+v*18,-v*62,damage*(1-v)*7,i%2?hot:gold)
  }
  end()
 }
 if(kind!=='storm'&&age<.86){
  // An incoming coral pod strikes the outer hull before the repair sequence.
  const u=ease((age+2.4)/2.4),x=edge+side*(1-u)*550,y=(kind==='flood'?487:395)+(kind==='flood'?85:-130)*sin(PI*u)
  if(age<0){
   at(x,y,1,t*4);star(0,0,38,'#db523d',9);rim();dot(0,0,22,navy);dot(0,0,13,hot);dot(-3,-2,6,gold);end()
  }
 }
 const X=kind==='storm'?640:edge,Y=kind==='storm'?top-54:kind==='flood'?487:399
 burst(X,Y,age,kind==='flood'?aqua:gold,24,.85)
 if(age>.13&&remain>0){
  const deploy=ease((age-.13)/1.1)
  const dx=X+side*(kind==='storm'?113:80),dy=Y-(kind==='storm'?5:48)+sin(t*7)*4
  at(dx,dy,deploy)
  plate(-19,-10,38,21,gold,8);dot(0,0,7,navy);dot(0,0,3,mint)
  for(let k of [-1,1])oval(15*k,-12,10+6*abs(sin(t*55)),3,ink)
  if(deploy>=1){
   line(0,8,X-dx,Y-dy,3,mint);star(X-dx,Y-dy,9+6*sin(53*t),gold)
  }
  end()
 }
}
function readout(){
 if(!crisis)return
 const {kind,alert,done,age,progress,remain,id,side}=crisis
 const name=id===null?'AUTO':L.crew[id]
 const msg=age<0?(kind==='storm'?'STORM INCOMING':side===1?'DANGER RIGHT':'DANGER LEFT'):remain<=0?done:alert
 const color=age<0?gold:remain<=0?mint:'#ff9279'
 at(640,687)
 plate(-202,-27,404,54,navy,11,3)
 txt(msg,-102,0,21,color)
 txt(name+'  '+(remain<=0?'OK':age<0?'READY':'REPAIR '+Math.floor(100*progress)+'%'),91,0,19,white)
 box(-182,9,364,6,steel,3);box(-182,9,364*(age<0?1+age/2.4:progress),6,age<0?gold:mint,3)
 end()
}

function plan(l){
 const rows=[[],[],[],[],[]],preferred={gate:0,roof:1,sea:2,repair:0,medic:4,power:3,scout:1}
 for(const job of ['gate','roof','sea','repair','medic','power','scout']){
  l.groups[job].forEach((i,k)=>{
   let row=preferred[job]
   if(rows[row].length===10)row=[0,1,2,3,4].find(r=>rows[r].length<10)
   rows[row].push({job,i,row})
  })
 }
 // Reserve the first two posts for active defenders. Keep the rest
 // in recruitment order so new arrivals never swap settled positions.
 if(l.chapter)for(const group of rows)group.splice(2,group.length,...group.slice(2).sort((a,b)=>a.i-b.i))
 const water=l.story.some(e=>e.kind==='flood')||lanes(l).includes('sea')||rows[2].length||rows[3].length||l.rooms
 const wide=max(...rows.map(a=>a.length))
 const half=max(134+min(9,l.rooms)*18,wide*27+15,min(255,95+l.crew.length*8))
 const stations=rows.flatMap((group,row)=>group.map((p,j)=>{
  const r=min(33,Math.floor((half-9)/group.length)-4)
  let side=j%2?1:-1
  const x=640+side*(half-r-10-Math.floor(j/2)*((half-r-10)*2/max(1,group.length-1)))
  return {...p,inner:j>1,r,x,y:[399,209,548,648,303][row]-r,side}
 }))
 return {rows,stations,half,water,deep:rows[3].length||l.rooms>3,air:rows[1].length||lanes(l).includes('air')}
}
// Treat two adjacent chapters as a single continuous attack.
// A chapter owns its incoming problem. Both sides of a cut use the
// same local clock, including when seeking or rendering offline.
const consequences=[
 null,['GATE LOST','GATE LOCKED'],['ROOF SMASHED','ROOF SECURE'],['PIER CRACKED','HULL SEALED'],
 ['PLATES JAMMED','ARMOR BROKEN'],['LIGHTS OUT','POWER RESTORED'],
 ['FALSE SIGNALS','TARGET FOUND'],['LAB FLOODED','LAB DRAINED'],
 ['WALL BYPASSED','DECK SECURE'],['ROTOR ICED','ROTOR ONLINE'],
 ['TOXIC AIR','AIR CLEAR'],['SONAR BLIND','VISION RESTORED'],
 ['GRID OVERLOAD','GRID STABLE'],['BOTH GATES LOST','SHIELDS LINKED'],
 ['SHIELDS DOWN','CORE SYNCHRONIZED']
]
function handoff(){
 const lead=t>=26,next=lead?stages[L.i+1]:L
 if(!next?.linked)return null
 const {k,finish,side,lane}=next.arc
 const age=lead?t-30:t
 if(age>finish+2.2)return null
 const hit=k===1?-.92:k===2?-1.85:k===3?-1.55:-1.65+(k%4)*.22
 const damage=ease((age-hit)/.55)
 const restore=ease((age-finish+.45)/1.05)
 return {k,age,hit,side,lane,finish,damage,restore,loss:damage*(1-restore)}
}
function consequence(h){
 // The paired shields built in Twin Siege remain until the next attack.
 if((L.arc?.k===13&&t>L.arc.finish)||(L.arc?.k===14&&L.linked)){
  const power=L.arc.k===13?ease((t-L.arc.finish)*2):1
  const intact=power*(h?.k===14?1-h.damage:L.arc.k===14?0:1)
  if(intact>0)for(const d of [-1,1]){
   at(640+d*(L.layout.half+50),395)
   c.globalAlpha=intact
   for(let j=0;j<9;j++){
    box(-5,-j*22-19,10,19,mint,3)
    glow(0,-j*22-10,19,'#51faff77')
   }
   end()
  }
 }
 if(!h||h.k<4||!h.damage)return
 const {k,side,age,loss,restore,finish,lane,hit}=h
 const w=L.layout.half,x=640+side*w,y=lane==='sea'?516:lane==='air'?217:368
 const target=lane==='sea'?580:lane==='air'?266:326
 const u=age-hit
 burst(x,y,u,hot,11,.75)
 if(restore>0){
  const b=640+side*(w+30)
  for(let d of (k>=13?[-1,1]:[side])){
   line(b,target,640+d*w,y,5,mint)
   burst(640+d*w,y,age-finish,mint,13,.75)
  }
 }
 if(loss<.001)return
 at(0,0);c.globalAlpha=loss
 function split(X,Y,d){
  for(let i=0;i<4;i++){
   const a=Y+i*16
   line(X,a,X-d*14,a+8,6,ink);line(X-d*14,a+8,X,a+16,4,hot)
  }
 }
 function shield(d){
  const X=640+d*(w+50)
  for(let j=0;j<9;j++){
   const v=209+j*22
   const drift=k===14?loss*(18+10*sin(j*3)):0
   at(X+d*drift,v+drift*2,1,loss*(j%2?.5:-.5))
   plate(-5,-10,10,19,k===14?hot:aqua,3,2);end()
  }
 }
 switch(k){
  case 4:
   split(x,328,side)
   for(let j=0;j<3;j++){
    at(x+side*(13+j*11),383-j*20,1,side*(.36+j*.15))
    plate(-15,-13,30,26,'#922f39');line(-9,0,9,0,5,gold);end()
   }
   break
  case 5:
   box(640-w,209,2*w,195,'#081124aa')
   box(640-w,452,2*w,104,'#041024bb')
   for(let i=0;i<5;i++){
    const f=(age*.85+i/5+3)%1
    dot(x+side*f*97,510+f*48+sin(f*12)*12,6,aqua)
   }
   plate(614,249,52,25,navy);box(620,255,6,13,hot)
   break
  case 6:
   for(let i=0;i<5;i++){
    const X=x+side*(112+i*52),Y=201+41*sin(age*1.5+i*1.7)
    if(age>finish&&i!==2)continue
    oval(X,Y,30,41,'#e863940d');rim(i===2&&age>finish-.35?mint:hot,3)
    txt('?',X,Y-48,24,gold)
   }
   break
  case 7:{
   const level=554-88*loss
   box(648-w,level,2*w-16,555-level,'#00c3ff84')
   for(let i=0;i<2*w-22;i+=6)line(648-w+i,level+3*sin(age*6+i*.08),654-w+i,level+3*sin(age*6+(i+6)*.08),3,mint)
   split(x,466,side)
   break
  }
  case 8:{
   const f=(u*.54)%1
   const X=x+side*(80-147*f),Y=375-116*sin(PI*f)
   for(let i=0;i<14;i++)dot(x+side*(80-147*i/13),375-116*sin(PI*i/13),3,gold)
   star(X,Y,11,hot)
   split(x-side*55,330,side);break
  }
  case 9:
   at(x,228)
   for(let j=0;j<7;j++){
    c.rotate(tau/7);poly([[-13,0],[0,-55-R(j)*14],[13,0]],'#a1eaffc9');rim(white,2)
   }
   dot(0,0,12,aqua);end();break
  case 10:case 11:
   for(let j=0;j<38;j++){
    const f=(R(j*7)+u*.17)%1
    const X=x-side*f*(2*w-14),Y=(k===10?355:504)+sin(j*8+age*2)*23
    dot(X,Y,14+R(j)*16,k===10?'#b7ea4277':'#07172dd9')
   }
   break
  case 12:
   for(let i=0;i<4;i++){
    let X=x-side*i*39,Y=212
    for(let j=1;j<8;j++){
     let nx=X+sin(j*9+i+Math.floor(age*14))*21,ny=212+j*20
     line(X,Y,nx,ny,6,'#9466ff');line(X,Y,nx,ny,2,white);X=nx;Y=ny
    }
   }
   break
  case 13:
   for(const d of [-1,1]){
    split(640+d*w,320,d)
    at(640+d*(w+22),396,1,d*loss*1.22);plate(-9,-84,18,84,steel);end()
   }
   break
  case 14:
   for(const d of [-1,1])shield(d)
   for(let i=0;i<3;i++){
    const r=20+(u*93+i*42)%126
    oval(x,555,r,r*.52,'#4bd8ff16');rim(hot,3)
   }
   break
 }
 end()
}

function expansion(){
 const a=L.arc, next=stages[L.i+1]
 if(!a)return null
 const before=t>=26&&next?.extension
 const kind=before||L.extension
 if(!kind||(!before&&t>=a.finish))return null
 const time=before?t-30:t
 const build=before?0:ease((t-3.1)/(a.finish-4.25))
 const air=kind==='air'
 return {air,time,build,impact:air?[-1.85,-.68,.62]:[-1.55,-.37,.85]}
}
function scars(){
 const e=expansion()
 if(!e||e.build===1)return
 const {time,impact,air,build}=e
 for(const [i,hit] of impact.entries()){
  const age=time-hit
  if(age<0)continue
  const x=640+(air?1:-1)*(L.layout.half-21-i*20),y=air?306:420
  burst(x,y,age,gold,17,.81)
  at(x,y,1-build)
  poly([[-15,-7],[-4,-3],[4,-9],[16,-4],[6,9],[-13,8]],ink)
  for(const d of [-1,1]){
   line(0,0,d*7,11,4,ink);line(d*7,11,d*3,16,4,ink);line(d*3,16,d*11,25,3,ink)
  }
  for(let j=0;j<7;j++){
   const u=(age*.9+j/7)%1
   c.globalAlpha=(1-u)*.65
   dot(12*sin(i+j+time*3),-u*53,3+u*11,air?'#483640':'#92f9ff')
  }
  end()
 }
}
// Small native-resolution tiles, one per slot. Never retain old levels or
// resize tiles during construction. Moving parts always use the current t.
function still(slot,key,x,y,w,h,paint){
 if(inHook||L.linked&&t<L.arc.finish)return paint()
 const scale=film.width/1280
 let tile=surfaces.get(slot)
 if(!tile||tile.key!==key||tile.scale!==scale){
  const canvas=makeCanvas()
  canvas.width=Math.ceil(w*scale);canvas.height=Math.ceil(h*scale)
  const parent=c
  try{
   c=canvas.getContext('2d')
   c.scale(scale,scale);c.translate(-x,-y)
   c.lineJoin=c.lineCap='round'
   paint()
  }finally{c=parent}
  tile={canvas,key,scale}
  surfaces.set(slot,tile)
 }
 c.drawImage(tile.canvas,x,y,tile.canvas.width/scale,tile.canvas.height/scale)
}
const livingBaseOn=()=>$('livingBase')?.checked
function workshopCrew(x,y,r,code,d=1){
 const img=flags[code]
 CountryballEngine.drawCountryball(c,{x,groundY:y+r,radius:r,time:t,lookDir:d,
  flagImg:img?.ok?img.im:null,emotion:'happy',fallbackColor:'#5a93ad'})
 at(x,y-r*.66)
 poly([[-r*.52,0],[-r*.35,-r*.42],[r*.35,-r*.42],[r*.52,0]],gold);rim(ink,1)
 line(-r*.64,0,r*.64,0,1.6,ink);end()
}
function repairCycle(){
 if(crisis&&crisis.age>.4&&crisis.remain>-.5)return ease((crisis.age-.4)/1.5)
 if(L.flow&&!L.sim.intercept&&[5,11].includes(L.sim.k)&&t>=L.sim.split+.3&&t<L.sim.split+3.15)
  return ease((t-L.sim.split-.3)/2.2)
 return null
}
function harbor(layer="full"){
 const {half,water,deep,air,rows}=L.layout,w=half*2,x=640-half
 if(layer!=="structure"){
 box(0,424,1280,300,grad(424,718,'#147da1','#095175','#062641','#051a2f'))
 for(let i=0;i<12;i++){
  let v=i*126+18*sin(t*.55+i)
  poly([[v,424],[v+48,424],[v-42,709],[v-175,709]],'#68f6ff0b')
 }
 for(let i=0;i<70;i++){
  const u=R(i*4)*1280,y=694-(i*63+t*(18+R(i)*14))%259
  dot(u+sin(i+t)*9,y,1+R(i)*3,'#83ebfa32');rim('#a6fbff5c',1)
 }
 for(let i=0;i<38;i++){
  const u=i*35
  for(let k=-1;k<=1;k++)line(u,713,u+k*10+4*sin(t+i),701-24*R(i+k),5,'#11616b')
  oval(u,716,24,7+R(i)*12,'#0a3545')
 }
 still('pier',0,-12,390,1340,115,()=>{
 for(let i=0;i<11;i++){
  const u=i*130
  rod(u,412,u,489,13,'#11394f');rod(u,413,u+36,451,7,'#144054')
 }
 for(let i=0;i<26;i++){plate(i*50,401,50,23,i%2?'#915039':'#ab623e',2);box(i*50+2,402,46,4,'#f5ba70');dot(i*50+9,415,2,ink)}
 })
 for(let i=0;i<37;i++)line(i*36,431+3*sin(i+t*3),i*36+36,431+3*sin(i+1+t*3),3,'#92f6ff')
 }
 if(L.flow&&layer!=="structure")currents()
 if(layer==="water")return
 function hall(y,h,sub,n){
  const grade=baseGrade()
  still('room'+y,[grade,w,M,L.flow].join('/'),x-20,y-6,w+40,h+12,()=>{
  const shell=sub?'#427495':M?'#41536d':'#ab633b'
  plate(x,y,w,h,shell,12,5)
  plate(x+8,y+7,w-16,h-14,grad(y,y+h,navy,sub?'#056582':'#894440'),8)
  roomWall(x,y,w,h,sub)
  const trim=grade<4?'#df8749':grade<9?'#86aac6':'#b7d2e8'
  for(const a of [x,x+w-11]){
   plate(a,y+3,11,h-6,trim,3,2)
   for(let j=10;j<h;j+=26)dot(a+5,y+j,2,ink)
  }
  for(let i=0;i<w-16;i+=26)box(x+10+i,y+h-7,12,4,grade<4?gold:sub?mint:'#ecaf45')
  if(L.flow)shipyard(x,y,w,h,sub)
  })
  if(L.flow&&grade>=3)for(const side of [-1,1]){
   const led=640+side*(w/2-5)
   box(led-3,y+28+Math.floor(t*3)%3*16,6,9,white)
  }
  interior(x,y,w,h,sub)
  if(grade<4){
   for(let j=0;j<7;j++)line(626,y+12+j*13,654,y+12+j*13,4,'#dbad76')
   for(const d of [-1,1])line(640+d*13,y+8,640+d*13,y+h-8,4,ink)
  }
 }
 const ext=expansion()
 const seaLift=ext&&!ext.air?ext.build:1
 if(water&&seaLift>0){
  c.save();c.translate(0,424);c.scale(1,seaLift);c.translate(0,-424)
  // Sealed observation ports and animated ballast tanks.
  for(let side of [-1,1]){
   const u=640+side*(half-24)
   rod(u,424,u,459,15,'#286183')
   for(let j=0;j<3;j++)box(u-7,432+7*j,14,3,mint)
  }
  plate(609,420,62,70,steel);for(let i=0;i<3;i++)box(626,431+12*i,28,6,mint)
  hall(452,104,true,Math.ceil(L.rooms/2))
  if(deep){
   const depth=L.linked&&!stages[L.i-1].layout.deep?ease((t-3.1)/(L.arc.finish-3.1)):1
   if(depth>0){
    c.save();c.translate(0,555);c.scale(1,depth);c.translate(0,-555)
    hall(555,102,true,Math.ceil(L.rooms/2));c.restore()
   }
  }
  for(const d of [-1,1]){
   const a=640+d*half
   plate(a-9,466,18,78,steel,7);dot(a,478,4,mint)
   glow(a,478,23,'#7fffff77')
  }
  c.restore()
  if(seaLift<1)line(x,424+132*seaLift,x+w,424+132*seaLift,5,mint)
 }
 hall(303,102,false,3)
 const lift=ext?.air?ext.build:1
 const top=air||rows[4].length?306-96*lift:306
 if((rows[4].length||air)&&lift>0){
  c.save();c.beginPath();c.rect(x-6,top-2,w+12,310-top);c.clip()
  hall(208,100,false,3)
  if(lift<1){
   for(let u=x;u<x+w;u+=58){
    line(u,305,min(x+w,u+58),top,5,steel)
    line(u,top,min(x+w,u+58),305,4,gold)
   }
   line(x,top+10,x+w,top+10,4,mint)
  }
  c.restore()
 }
 if(baseGrade()>=4){
  const bottom=deep?545+103*(L.linked&&!stages[L.i-1].layout.deep?ease((t-3.1)/(L.arc.finish-3.1)):1):water?545:395
  const live=livingBaseOn(), ride=(t*.14)%1
  const trip=ride<.12?0:ride<.48?ease((ride-.12)/.36):ride<.60?1:1-ease((ride-.60)/.4)
  const z=top+34+(bottom-top-60)*(live?trip:.5-.5*cos(t*1.15))
  plate(621,top,38,bottom-top,navy,3,2)
  for(let a of [625,655])line(a,top,a,bottom,3,steel)
  for(let v=top+15;v<bottom;v+=16)box(638,v,4,8,'#497694')
  plate(620,z-22,40,44,'#ba763c')
  plate(624,z-17,32,29,'#1b586a')
  box(628,z-13,24,4,mint)
  if(live){
   for(let j=0;j<3;j++)dot(628+j*12,z-17,1.5,j===Math.floor(ride*3)?gold:mint)
   workshopCrew(640,z+3,9,L.ally)
   line(624,z+13,656,z+13,2,'#7babc1')
  }else line(640,z-9,640,z+12,3,ink)
 }
 skyline(top,w)
 plate(x-8,top,w+16,12,steel)
 plate(606,top-60,68,60,navy)
 for(let j=0;j<3;j++)box(611+20*j,top-54,17,48,'#ffa740',3)
 poly([[594,top-60],[640,top-88],[686,top-60]],hot);rim()
 glow(640,top-30,56,'#ffcc6699');dot(640,top-30,13,white)
 if(L.flow)still('rigging',baseGrade()+'/'+w+'/'+top,x-32,top-91,w+64,110,()=>rigging(top,w))
 let u=cos(t*1.6)*530*(crisis?.kind==="storm"?1-crisis.damage:1)
 poly([[640,top-33],[640+u,top-72],[640+u,top+15],[640,top-27]],'#fff8a731')
 for(const side of [-1,1]){
  const a=640+side*(half+12)
  const damage=crisis&&(crisis.side===side||crisis.kind==='storm')?crisis.damage:0
  plate(a-12,387+damage*8,24,17,steel);dot(a,395,4,damage>.5?hot:mint)
  if(L.rooms>=6&&damage<.6){
   line(a,234,a,380,4,'#7dffff8f');for(let k=0;k<4;k++)dot(a,240+(k*40+t*52)%142,3,mint)
  }
 }
}
function helper(p){
 const {x,y,job,r,side}=p
 ball(p.i,x,y,r,side)
 at(x+side*r*.62,y+r*.56,r/34);c.scale(side,1)
 if(['gate','roof','sea'].includes(job)){
  // The interior crew operate the station console; keep their faces clear.
  at(-.62*34,0)
  plate(-22,-6,44,18,navy,4,2)
  for(let k=0;k<5;k++)box(-17+k*7,3,5,-3-5*abs(sin(t*5+k)),job==='roof'?gold:mint)
  end();end();return
 }
 if(job==='repair'){
  at(0,0,1,.35+.4*sin(6*t));rod(0,2,0,-22,6,gold);plate(-11,-28,24,11,steel);end()
 }else if(job==='medic'){
  plate(-10,-13,29,23,white);box(1,-11,7,19,hot);box(-5,-5,19,7,hot)
 }else if(job==='power'){
  plate(-6,-22,23,28,navy);for(let i=0;i<4;i++)box(-2,-2-5*i,15,3,i<t%4?mint:steel)
 }else{
  at(0,-4,1,-.4+.3*sin(t*2));plate(-5,-8,30,12,steel);dot(23,-2,6,aqua);rim();end()
 }
 dot(-5,1,7,white);rim();end()
}
function eel(x,y,s,i,dead=false){
 at(x,y,s,dead?PI:sin(t*3+i)*.13)
 for(let k=4;k>=1;k--){
  const v=k*15,h=sin(t*7+k+i)*k*2.4
  if(k===4){poly([[v-8,h],[v+24,h-20],[v+18,h],[v+24,h+19]],'#ed6c63');rim()}
  oval(v,h,18,20-k*2,'#228589');rim()
  line(v,h-8,v+4,h+7,3,mint)
 }
 poly([[-14,-12],[5,-43],[18,-14]],'#ec684e');rim()
 oval(-5,0,33,28,'#4ab89e');rim(ink,4)
 dot(-18,-6,11,navy);dot(-18,-6,6,dead?white:gold);dot(-19,-6,3,ink)
 line(-30,-20,-10,-14,5,ink)
 plate(-38,6,45,10+4*sin(t*9),navy)
 for(let j=0;j<4;j++)poly([[-35+j*10,7],[-28+j*10,7],[-32+j*10,15]],white)
 for(let k=0;k<4;k++)dot(75+k*12,-(t*50+14*k)%52,2+k,'#83ffff95')
 end()
}
function abyss(x,y,s,i,dead=false){
 if(L.i<3||(i+L.i)%3===0)return eel(x,y,s,i,dead)
 at(x,y,s,dead?PI:.15*cos(t*4+i))
 const phase=i+t*5, coral=(i+L.i)%3===1
 glow(0,0,64,coral?'#ff8f694f':'#a181ff80')
 if(coral){
  for(const d of [-1,1]){
   for(let k=0;k<3;k++){
    const u=k*15-15,h=29+6*sin(phase+k)
    rod(u,10*d,u+13,d*h,6,'#ed554c');rod(u+13,d*h,u+7,d*(h+8),4,'#faa061')
   }
   at(-22,14*d,1,d*(.4+.3*sin(phase)))
   oval(-15,0,15,10,'#e35842');rim()
   for(const b of [-1,1]){poly([[-17,b*10],[-40,b*7],[-26,0],[-17,0]],'#ff9d63');rim()}
   end()
  }
  plate(-25,-20,55,42,'#db5154',17,4)
  for(let k=0;k<3;k++)dot(4+10*k,-7+4*sin(k+phase),3,gold)
 }else{
  for(let k=-2;k<=2;k++){
   let a=8,b=k*8
   for(let j=1;j<=6;j++){
    const u=9+j*11,v=k*(8+j)+sin(phase-j*.9+k)*j*2
    rod(a,b,u,v,8-j,j%2?'#7568d4':'#ce90ff');a=u;b=v
   }
   dot(a,b,4,mint)
  }
  oval(-7,0,33,32,grad(-29,30,'#c8adff','#6952ba','#42378d'));rim(ink,4)
  for(let k=-1;k<=1;k++)dot(8+sin(phase+k)*5,k*17,4,mint)
 }
 for(const d of [-1,1]){
  dot(-19,d*9,9,ink);dot(-20,d*9,5,dead?white:gold)
  dot(-22,d*9,2,ink)
 }
 end()
}

// Sample the same path for actors, hit reactions and guest effects.
function reachWall(unit,u){
 const times=unit?.strikes
 if(!times)return 0
 const reach=ease((u-times[0]+.64)/.55)
 let swing=0
 for(const hit of times)swing=max(swing,1-ease((abs(u-hit)-.055)/.23))
 return reach*(.76+.24*swing)
}
function routeAt(u,j,lane,unit){
 const y=routeFree(u,j,lane,unit)
 const target=lane==='air'?(L.layout.air?256:333):lane==='sea'?513:399
 return y+(target-y)*min(1,reachWall(unit,u)*1.4)
}
function routeFree(u,j,lane,unit){
 if(unit?.pattern>=0){
  const p=eventAge(unit,u),v=ease(p*1.5)
  switch(unit.pattern){
   case 0:case 10:return 399+100*(1-v)
   case 2:return 145+150*v+52*sin(p*6+j)
   case 3:return 646-112*v+22*sin(p*7)
   case 7:return 492+118*sin(PI*min(1,max(0,p)))+14*sin(p*13)
   case 8:return 399-164*Math.pow(sin(PI*min(1,max(0,p))),2)
   case 9:return 164+126*ease((p-.44)*2.4)
   case 12:return 199+49*sin(p*9+j)
  }
 }
 const f=u*(2.7+.22*(j%4))+j*3.7
 const contact=unit?ease((u-unit.at+.78)/.78):0
 if(lane==='sea')return 548+48*sin(f*.73)+17*sin(f*1.6)+contact*17
 if(lane==='air')return 216+28*sin(f*.8)+91*max(0,sin(f))**3+contact*18
 if(L.arc?.k===8)return 399-87*max(0,sin(f*1.16))**2*(1-contact)
 if(L.type==='runner')return 399-10*abs(sin(12*u+j*9))*(1-contact)
 return 399
}
function advance(u,unit,front){
 const x=freeAdvance(u,unit,front),reach=reachWall(unit,u)
 if(!reach)return x
 const wall=front-50-28*(unit.i%4)
 if(unit.breach&&u>=unit.at){
  const age=u-unit.at
  return wall+21-52*ease(age/1.3)+21*ease((age-1.62)*3)
 }
 return x+(wall+(unit.lane==='sea'?27:unit.pattern===4?12:23)-x)*reach
}
function freeAdvance(u,unit,front){
 const z=min(1,max(0,(u-unit.spawn)/(unit.at-unit.spawn)))
 const p=eventAge(unit,u),k=unit.pattern
 const exit=front+62-28*(unit.i%4)
 if([0,2,3,4,10].includes(k))return exit+(k===2||k===3?46*(unit.i%5):0)*(1-ease(p))+24*sin(PI*z)
 if(k===5)return front+(1355-front)*(1-z)+102*sin(PI*z)*sin(z*7)
 if(k===7)return exit+(1-z)*157+65*sin(p*7)
 if(k===9)return front+(1355-front)*(1-ease((z-.33)*1.5))
 if(k===13)return exit+(1355-exit)*(1-ease(p*2))
 const motion=unit.lane==='sea'?.72:unit.lane==='air'?.56:L.type==='runner'?.84:.36
 const cycles=2+unit.i%3
 const step=z-motion*(.67+.33*R(unit.i))*sin(z*2*PI*cycles)/(2*PI*cycles)
 const press=u>=unit.at?19*(1-cos((u-unit.at)*tau/.84)):0
 return front+(1355-front)*(1-step)+press
}
// Plan from the actual scheduled enemies. Pure sampling keeps scrubbing and export identical.
function reliefPlan(units,begin,stop){
 const moves=[]
 for(const [row,lane] of ['land','air','sea'].entries()){
  const group=units.filter(u=>u.lane===lane&&u.spawn<stop)
  let open=null
  for(let a=begin;a<stop;a+=.1){
   const visible=group.filter(u=>u.spawn<=a+.28&&u.h>a)
   const balance=visible.reduce((v,u)=>v+u.side,0)
   const side=Math.sign(balance)
   if(open&&open.side!==side&&a>open.until+.18)open=null
   if(Math.abs(balance)<2||open&&open.side!==side)continue
   if(!open||a>open.until+.52){
    open={row,side,start:Math.max(begin,a-.24),until:a}
    moves.push(open)
   }
   open.until=Math.min(stop,a+.3)
   if(visible.some(u=>u.side!==side))open.reserve=true
  }
 }
 return moves
}
function deployCrew(home){
 if(!attempt?.moves?.length)return home
 const stations=home.map(p=>({...p}))
 for(let row=0;row<3;row++){
  const move=attempt.moves.findLast(m=>m.row===row&&t>=m.start&&t<m.until+.52)
  if(!move||row===1&&L.layout.air)continue
  const {side,start,until}=move
  const f=ease((t-start)/.56)*(1-ease((t-until)/.52))
  const group=stations.filter(p=>p.row===row&&onSite(p.i)).sort((a,b)=>side*(b.x-a.x))
  if(move.reserve&&group.length>1)group.pop()
  const edge=640+side*(L.layout.half-(group[0]?.r||0)-10)
  group.forEach((p,i)=>{
   const target=edge-side*i*(2*p.r+5)
   const dx=(target-p.x)*f
   motion.travel(p,target-p.x,f,t*13+p.i)
   p.turn=1-ease(abs(f-.32)/.21)
   if(f>.32){
    p.side=side
    p.job=['gate','roof','sea'][row]
    p.inner=i>1
    p.cover=i===1||!i&&Math.abs(dx)>30
    p.call=i===0&&group.length>1&&t-start<.69
    p.reply=i===1&&t-start>.69&&t-start<1.68
   }
  })
 }
 return stations
}
// The same local time is used on either side of the edit.
const rushFalls=[-1.58,1.06]
function gateWave(l){
 return l?.linked&&l.arc?.k===1&&l.crew.length>l.add.length
}
function rushX(age,j,w){
 const wall=640+w
 if(j<0){
  const dt=age-rushFalls[-1-j]
  return wall+143+max(0,-dt)*186
 }
 return wall+102+j*53+465*(1-ease((age+4-j*.055)/3.06))
  -ease((age+.86)/1.8)*(49+j*4)+5*sin(age*6+j)
}
function faceRush(stations){
 const h=handoff()
 if(h?.k!==1||ruin)return null
 const p=stations.find(p=>p.i===0&&p.row===0&&onSite(p.i))||stations.find(p=>p.row===0&&onSite(p.i))
 if(!p)return null
 const u=h.age,run=ease((u+3.84)/1.57),back=ease((u-h.finish+.68)/1.48)
 const w=L.layout.half
 const edge=640+w-p.r-13-47*ease((u+.72)/1.7)
 motion.travel(p,edge-p.x,run*(1-back),u*13)
 p.turn=max(1-ease(abs(u+3.86)/.2),1-ease(abs(back-.75)/.25))
 if(u>=-3.86&&back<.75)p.side=1
 p.job='gate';p.inner=false
 return {id:p.i,age:u,finish:h.finish,w}
}
function gateShots(finish){
 const a=[-2.56,-2.05,-1.58,-1.14,-.71,-.23,.21,.65,1.06]
 for(let i=0;i<14;i++)a.push(1.56+i*.38)
 return a.filter(v=>v<finish-.65)
}
function holdGate(p,guns){
 if(!p)return
 const gun=guns.find(g=>g.i===p.id)
 if(!gun)return
 for(const v of gateShots(p.finish)){
  const dt=p.age-v
  if(dt< -flight-.13||dt>.31)continue
  const j=v<=rushFalls[0]?-1:v>=.21&&v<=rushFalls[1]?-2:0
  const X=rushX(v,j,p.w),Y=333
  gun.events.push({h:t-dt,X,Y,k:0})
  if(dt>=0)burst(X,Y,dt,gold,5,.33)
 }
}
function gateExtras(age){
 for(let j=0;j<2;j++){
  const d=age-rushFalls[j]
  const x=rushX(min(age,rushFalls[j]),-1-j,L.layout.half)
  if(x>1380||d>1.31)continue
  if(d<0)zombie(x,397,1,9+j)
  else fall(x,397,1,9+j,d)
 }
}
function joinedFlags(){
 const ids=new Set(L.crew.slice(0,numbers(L)))
 for(let i=0;i<=L.i;i++){
  const s=stages[i].sim
  if(s?.guest&&(i<L.i||t>=s.split+(s.flow?(s.intercept?-.7:1.55):1.1)))ids.add(s.guest)
 }
 return [...ids]
}
function colorsAtPier(ids){
 const n=Math.ceil(ids.length/2)
 const gap=min(42,387/n)
 const height=min(24,gap*.68)
 for(let i=0;i<ids.length;i++){
  const d=i%2?1:-1,j=i>>1
  const x=d<0?17+j*gap:1263-(j+1)*gap
  const y=697+1.7*sin(t*2+i*.54)
  const flag=flags[ids[i]]
  plate(x,y-height,gap-2,height+3,navy,2,1.5)
  if(flag?.ok)c.drawImage(flag.im,x+1,y-height+1,gap-4,height)
  else text(ids[i],x+gap/2,y-1,min(12,gap*.56),gold,gap-2)
 }
}

const reactionsOn=()=>$('actorReaction')?.checked
const zone={land:0,air:1,sea:2},zoneY=[352,217,510]
function contactState(run){
 // Read the existing event queue; never add a hit or change its time.
 const zones=[null,null,null,null,null,null]
 if(!run||ruin)return zones
 for(const hit of run.hits){
  const age=t-hit.at
  if(age<-.22||age>.66)continue
  const u=run.units[hit.i]
  if(!u)continue
  const n=zone[u.lane]*2+Number(u.side>0)
  if(!zones[n]||Math.abs(age-.125)<Math.abs(zones[n].age-.125))
   zones[n]={age,side:u.side,row:zone[u.lane],seed:u.i}
 }
 return zones
}
function contactFX(e,half){
 if(!e||e.age<0||e.age>=.5)return
 const {age,side,row,seed}=e, x=640+side*half,
       y=row===1?(L.layout.air?zoneY[1]:307):zoneY[row], f=age/.5
 at(x,y);c.scale(side,1);c.globalAlpha=(1-f)*.9
 if(row===2){
  for(let j=0;j<3;j++){oval(3+f*24,-17-f*(16+j*8),9+f*(20+j*6),8+f*18,'#5feeff19');rim(aqua,2)}
 }else{
  star(2,0,24*(1-ease(f)),gold,7)
  for(let j=0;j<8;j++){
   const ang=(j-3.5)*.42,dist=12+f*(35+R(seed+j)*39)
   const u=dist*cos(ang),v=dist*sin(ang)+40*f*f
   if(row===1)line(u,v,u+10*cos(ang),v+10*sin(ang),2,j%2?gold:white)
   else box(u,v,4+4*R(j+seed),4,j%2?steel:gold)
  }
 }
 end()
}
function battle(){
 // Carry the same actors through the collapse. The ally wave drives them out before reset.
 const sample=ruin?L.sim.split:t
 const sweep=ruin?ease((t-L.sim.split-1.42)/(L.sim.restart-L.sim.split-1.56)):0
 const shove=sweep*750
 const {half}=L.layout,stations=deployCrew(L.layout.stations).map(p=>({...p})),fronts=lanes(L),effects=[]
 if(L.flow&&L.arc?.k===0&&stations.length===1&&attempt){
  const p={...stations[0]},sign=attempt.units.find(u=>u.pack===1)?.side||1
  const z=ease((t-7.73)/1.07)*(1-ease((t-11.14)/1.17))
  const x=640+sign*(half-p.r-10)
  p.x=640-half+p.r+10
  motion.travel(p,x-p.x,z,t*14)
  p.turn=1-ease(abs(z-.48)/.24)
  p.side=z>.48?sign:-1
  stations[0]=p
 }
 if(L.flow&&!L.sim.intercept){
  const {age,side,lane}=wound()
  const step=ease((age+.17)/1.16)*(1-ease((age-2)/.91))
  const row=lane==='land'?0:lane==='air'?1:2
  if(step>0)for(let p of stations.filter(p=>p.row===row&&p.side===side)){
   const retreat=min(82,max(0,L.layout.half-6-p.r*2))
   p.x-=side*retreat*step*(.5+.5*abs(p.x-640)/L.layout.half)
   p.y-=12*sin(PI*step)
   p.duck=sin(PI*step)
  }
 }
 for(const p of stations)if(p.row===1&&!p.inner&&p.job==='scout'&&baseGrade()>=7)p.job='roof'
 for(const p of stations)if(p.row===0&&p.job==='repair'&&!p.inner&&baseGrade()>=2)p.job='gate'
 const reactive=reactionsOn()
 const contacts=reactive?contactState(attempt):null
 if(contacts){
  for(const p of stations){
   if(p.row>2)continue
   const e=contacts[p.row*2+Number(p.side>0)]
   if(!e||!onSite(p.i))continue
   const a=e.age-(p.inner?.06:0)
   // Anticipation is a body pose only. The gate moves after actual contact.
   const brace=.36*ease((a+.22)/.22)*(1-ease(a/.13))
   const recoil=motion.impulse(a,.42)
   p.brace=brace+recoil*.86
   p.roll=(p.roll||0)-p.side*(.14*brace+.18*recoil)
  }
 }
 const defense=faceRush(stations)
 const guns=stations.filter(p=>onSite(p.i)&&!p.inner&&['gate','roof','sea'].includes(p.job)).map(p=>({...p,events:[]}))
 holdGate(defense,guns)
 const base=half+640
 const building=expansion()
 for(const lane of fronts)for(const side of [-1,1]){
  if(building&&building.time>=0&&lane===L.extension)continue
  const job={land:'gate',air:'roof',sea:'sea'}[lane]
  if(!guns.some(g=>g.side===side&&g.job===job)){
   guns.push({auto:true,job,side,x:640+side*half,y:lane==='sea'?516:lane==='air'?214:374,events:[]})
  }
 }
 const pods=[]
 if(L.i>=5&&baseGrade()>=6){
  for(const d of [-1,1]){
   const x=640+d*(half+31)
   plate(x-26,274,52,20,steel,4)
   for(let j=-1;j<=1;j++)box(x+12*j-4,279,8,6,gold)
   rod(x,277,x-d*34,301,6,steel)
   pods.push({auto:true,job:'pod',side:d,x,y:257,events:[]})
  }
 }
 const squads=new Map()
 function fire(side,lane,X,Y,h,j,minor=false){
  if(t<h-flight-1.3||t>h+.45)return
  const job={land:'gate',air:'roof',sea:'sea'}[lane]
  const key=job+side
  let team=squads.get(key)
  if(!team){team=guns.filter(g=>g.side===side&&g.job===job);squads.set(key,team)}
  let gun=team[(j+Math.floor(h*9))%team.length]
  if(!gun&&lane!=='sea')gun=guns.find(g=>g.side===side&&g.job==='gate')
  if(!gun){
   gun=guns.find(g=>g.auto&&g.side===side&&g.job===job)
   if(!gun){
    gun={auto:true,job,side,x:640+side*half,y:lane==='sea'?516:lane==='air'?214:374,events:[]}
    guns.push(gun)
   }
  }
  const model=kit(L,lane,j,side)
  if(model===5)gun=pods.find(p=>p.side===side)||gun
  gun.events.push({X,Y,h,k:model})
  if(minor&&t>=h&&t-h<.075){
   const cx=640+side*(X-640)
   star(cx,Y,10+sin(j+t*18)*4,gold,6);dot(cx,Y,4,white)
  }
  if(!minor&&t>=h){
   const k=kit(L,lane,j,side)
   effects.push([side,X,Y,t-h,kitColors[k],k])
   if(k===5||k===2)burst(640+side*(X-640),Y,t-h,k===5?hot:gold,12,.7)
  }
 }
 for(let j=L.count-1;j>=0;j--){
  const unit=attempt?.units[j]
  if(unit&&sample<unit.spawn)continue
  const h=unit?unit.h:timing(L,j),d=t-h,side=unit?.side??(j%2?1:-1)
  const lane=unit?.lane??fronts[(Math.floor(j/2)+j%2)%fronts.length]
  const fly=lane==='air',sea=lane==='sea',s=(unit?.pattern===4?.63:1)*(.78+.19*R(j)),speed=L.type==='runner'?171:118
  if(d>=0&&!ruin)kills++
  if(d>1.32)continue
  const front=base+50+28*(j%4)
  const approach=u=>advance(u,unit,front)
  const X=unit?approach(Number.isFinite(h)?h:t):base+max(93,(1280-base)*(.24+.41*R(j+3)))
  const run=L.type==='runner'
  const k=L.arc?.k
  const height=u=>routeAt(u,j,lane,unit)
  const last=unit?.shots?.findLast(a=>a<=t)
  const lag=t-(last??-10)
  const flinch=motion.impulse(lag,.20)*(1-reachWall(unit,t))
  const x=(unit?approach(sample)+shove:X+max(0,-d)*speed)+flinch*(L.type==='armor'?4:10)
  const y=height(sample),Y=height(Number.isFinite(h)?h:t)
  const lean=unit?.strikes?reachWall(unit,sample):unit&&t>=unit.at?cos((t-unit.at)*tau/.84):0
  if(x<1410){
   at(640,0);c.scale(side,1);c.translate(-640,0)
   if(d<0){
    if(sea||fly){
     for(let m=1;m<=4;m++){
      const v=sample-.042*m
      const a=unit?advance(v,unit,front)+shove:x+m*10
      if(sea){dot(a+55+m*5,height(v)-m*4,3+m,'#85faff42');rim('#99faff99',1)}
      else line(a+42,height(v)-55+m*5,a+65,height(v)-55+m*5,2,'#fff1cd91')
     }
    }else if(run||L.type==='armor'){
     for(let m=0;m<4;m++){
      const u=(t*3+j+m*.25)%1
      oval(x+12+u*47,396-u*13,3+u*7,3+u*3,'#ebd9b656')
     }
    }
    const mutation=unit?.pattern,life=mutation>=0?eventAge(unit,t):0
    if(mutation===13&&life<.5){oval(1280-x,328,27,53,'#8bffff50');rim(mint,3)}
    if(mutation===6&&life>.47){oval(x,y-55,42,60,'#62ffcc27');rim(mint,3)}
    if(mutation===9&&life<.51){poly([[x-49,y-47],[x,y-128],[x+44,y-57],[x,y+9]],'#9efaff90');rim(aqua,3)}
    if(mutation===12)line(x,y-65,x,157,3,'#eabaff')
    const contactAge=reactive&&unit?.strikes?.length
     ?t-(unit.strikes.findLast(a=>a<=t+.26)??-99):99
    const coil=contactAge<0?ease((contactAge+.26)/.21):0
    const bounce=motion.impulse(contactAge,.43)
    const dodge=reactive?flinch*(L.type==='armor'?.18:fly?.29:.36):0
    at(x+bounce*(sea?9:16),y-bounce*(fly?12:6),1,flinch*.135-lean*.14+coil*.18-bounce*.36+dodge)
    if(reactive&&bounce>0)c.scale(1+.17*bounce,1-.14*bounce)
    c.translate(-x,-y)
    if(mutation===0||mutation===10){c.beginPath();c.rect(-500,0,2600,399);c.clip()}
    if(mutation===11)c.globalAlpha*=.22+.78*ease(life*1.9)
    if(mutation===13)c.globalAlpha*=ease((life-.32)*5)
    if(sea){
     if(k===11)for(let n=0;n<4;n++)dot(x+30*n,y+sin(n+t)*19,35,'#1e125caa')
     abyss(x,y,s,j)
    }
    else{
     if(!fly)oval(x,399,24,5,'#1a223866')
     if(k===10)for(let n=0;n<7;n++)dot(x+20+6*n,y-30+sin(n+t*3)*16,9,'#a8db4d6a')
     if(k===6&&fly&&!(mutation===6&&life>.47)){at(x+41,y+10);c.globalAlpha=.34;zombie(0,0,s,L.i+j,false,false,true);end()}
     if(k===9&&fly)glow(x,y-57,68,'#5deaffb8')
     zombie(x,y,s,L.i+j,false,false,fly);if(!fly)carapace(x,y,s,unit)
    }
    end()
    if(flinch>.1){
     const mid=y-(sea?0:s*66)
     glow(x,mid,26,'#ffcd5677')
     for(let n=0;n<3;n++)line(x+n*3,mid-7,x+10+flinch*14,mid-17+13*n,2,gold)
    }
    if(L.groups.scout.length&&d>-.95)star(x,y-(sea?51:135*s),8,gold)
   }else if(sea){
    at(X+52*ease(d*1.6),Y+105*ease(d*.83)-17*sin(d*PI),1,-PI*(1-ease(d*1.9)))
    c.globalAlpha=1-ease((d-.52)/.77);abyss(0,0,s,j,true);end()
    for(let m=0;m<7;m++)dot(X+55*R(m+j),Y-d*(41+m*9),max(0,(1.32-d)*(2+m%3)),'#acffff70')
   }else fall(X,Y,s,j+L.i,d,false,fly)
   end()
  }
  if(ruin)continue
  if(unit?.shots){
   const shots=unit.shots
   for(const at of shots){
    if(at<t-.45||at>t+flight+.2)continue
    const aim=height(at)
    fire(side,lane,approach(at),sea?aim:aim-70*s,at,j,at!==h)
   }
   if(d<0&&shots.length&&x<1290&&(!L.flow||unit.strikes)){
    let done=0;while(done<shots.length&&shots[done]<=t)done++
    const hp=1-done/(shots.length+Number(!Number.isFinite(h)))
    const cx=640+side*(x-640),cy=y-(sea?48:112*s)
    box(cx-21,cy,42,7,ink,3);box(cx-19,cy+2,38*hp,3,hp>.4?mint:hot,2)
   }
  }else if(Number.isFinite(h))fire(side,lane,X,sea?Y:Y-70*s,h,j)
 }
 if(contacts)for(const e of contacts)contactFX(e,half)
 if(L.flow&&L.arc?.k===14&&L.boss)leviathan(fire)
 else if(L.boss){
  const side=L.boss==='reef'?-1:1,size=L.boss==='reef'?1.92:2.07
  const bossStart=attempt?.begin??(L.arc?9:3)
  const span=(attempt?.stop??25)-bossStart
  const bossX=u=>1450-(1450-base-214)*ease((u-bossStart)/(span*.29))-12*ease((u-bossStart-span*.46)/(span*.42))-(attempt?.lost!=null?91*ease((u-attempt.stop+1.05)/.8):0)
  let damage=0
  for(let j=0;j<13;j++){
   const h=attempt?bossStart+span*(.44+.56*j/12):(178+j*6)/10
   if(attempt?.lost!=null&&j>=8)continue
   if(t>=h)damage++
   if(!ruin)fire(side,'land',bossX(h)-16,399-size*(70+12*sin(j)),h,j)
  }
  at(640,0);c.scale(side,1);c.translate(-640,0)
  if(t<25){
   const age=t-(bossStart+span*(.44+.56*(damage-1)/12))
   const recoil=damage&&age<.21?sin(PI*age/.21):0
   const phase=L.episode?.k===14&&attempt?.boost?t-L.episode.start:-10
   const collapse=ease((phase+.6)*2)*(1-ease((phase-.12)*3))
   at(bossX(sample)+shove+recoil*11,399,1+ease((phase-.12)*3)*.17,recoil*.08-collapse*.91)
   if(phase>.12){
    for(let n=0;n<7;n++){const a=-.55+n*.25;rod(10,-127,90*cos(a),-157+95*sin(a),7,n%2?gold:hot)}
    glow(0,-130,125,'#ff753699')
   }
   zombie(0,0,size,0,true)
   if(damage>=6)for(let j=0;j<4;j++)line(12+j*6,-120+j*12,18+j*6,-108+j*12,5,hot)
   end()
  }
  else{kills++;fall(bossX(25),399,size,0,t-25,true)}
  end()
  if(!ruin&&!inHook&&t>bossStart+.4&&t<25){plate(702,18,304,59,navy,13);txt(L.boss==='reef'?'CORAL TITAN':'DROWNED CAPTAIN',860,49,21);box(720,58,280*(1-damage/13),8,hot,4)}
 }
 if(ruin){
  if(sweep>0&&sweep<1)for(const side of [-1,1]){
   const x=640+side*(half+shove)
   glow(x,373,118,'#57ffe4b0')
   line(x,135,x,605,10,'#3affde77');line(x,152,x,590,4,white)
   for(let j=0;j<6;j++)poly([[x-side*24,197+j*66],[x,214+j*66],[x-side*24,231+j*66]],mint)
  }
  return
 }
 for(const p of stations)if(onSite(p.i)&&(p.inner||!['gate','roof','sea'].includes(p.job)))helper(p)
 for(const p of [...guns,...pods])defender(p,p.job==='sea'?mint:p.job==='roof'?gold:aqua,p.events.sort((a,b)=>a.h-b.h))
 for(const p of stations){
  if(onSite(p.i)&&!(p.row===3&&!p.inner)){
   const id=L.crew[p.i],im=flags[id]
   const width=min(p.r*1.33,35),height=width*.61
   const x=p.x-width*.5,y=p.y+p.r-height*.29
   plate(x-2,y-2,width+4,height+4,ink,3,1)
   if(im?.ok)c.drawImage(im.im,x,y,width,height)
   else text(id,p.x,y+height*.83,min(height,12),white,width)
  }
  if(p.cover){
   at(p.x,p.y+p.r+1);box(-17,-4,34,4,mint,2)
   for(const a of [-1,1])line(a*14,-4,a*22,-11,3,mint)
   end()
  }
  if(!inHook&&(!L.flow||p.y>210&&abs(t-L.sim.split)>1.55)&&(p.call||p.reply)){
   const label=p.call?'HELP!':'ON IT!'
   const y=p.y-p.r-42
   plate(p.x-36,y-13,72,25,p.call?gold:mint,8,2)
   txt(label,p.x,y+5,16,ink)
  }
 }
 for(const [side,x,y,d,q,k] of effects){
  const px=640+side*(x-640)
  impact(px,y,d,q)
  if(combatOn())combatImpact(k,px,y,d,side)
 }
}

function zombie(x,y,s,i,B=false,fallen=false,fly=false){
let p=t*(B?3:fly?9:L.type==="runner"?12:L.type==="armor"?5:7)*(B?1:.82+.36*R(i+41))+i*9,f=fallen?.18:sin(p),skin=B?'#6bcab0':['#99d389','#5fc7ac','#b4a7dc'][i%3],coat=B?(L.boss==='reef'?'#ba4042':'#693957'):[steel,'#ac493b','#655184','#397975'][i%4],sm=B?sin(PI*ease((t-11.2)/1.6))+sin(PI*ease((t-16.2)/1.6)):0
const react=!B&&!fallen&&reactionsOn()
const rhythm=react&&!fly?(L.type==='runner'?1.26:L.type==='armor'?.77:.91+.17*R(i+9)):1
if(react&&!fly){
 p=p*rhythm+i*.35
 f=sin(p)
}
at(x,y,s,B?.1*sm:fallen?0:fly?.19*f:L.type==="runner"?-.23+.1*f:.065*f)
for(const a of [-1,1]){
 const sprint=L.type==='runner'&&!B, stride=fly?7:sprint?26:L.type==='armor'?13:19
 const swing=fallen?0:max(0,a*cos(p))
 const foot=fly?13+a*5*f:a*stride*f
 const lift=fly?9+4*a*f:2+swing*(sprint?22:13)
 const knee=foot*.5-9-swing*(sprint?16:8)
 rod(a*6,-40,knee,-21-lift*.7,11,navy)
 rod(knee,-21-lift*.7,foot,-lift-4,10,steel)
 at(foot,-lift,1,fly?-.7:-swing*.53);plate(-15,-7,22,9,ink);end()
}
c.translate(0,fallen?0:-f*f*(3+4*R(i)))
function arm(a){let j=-30+a*9-22*sm+(B?0:a*12*f),v=-62+a*6+6*f-29*sm+(B?0:11*a*cos(p));rod(a*12,-61,j,-54+a*8,12,coat);rod(j,-54+a*8,j-19,v,10,skin);at(j-19,v,1,.2*f)
if(B){oval(-4,0,14,12,'#e95443');rim();for(let b of [-1,1]){poly([[-7,0],[-23,b*15],[-33,b*5],[-20,b*6]],'#ff8045');rim()}}
else for(let k=-1;k<=1;k++)rod(0,k*2,-9,k*5,3,skin)
end()}
if(B&&L.boss==='reef') for(let a of [-1,1]){rod(12,-98,44,-119+a*24,7,'#ff8350');dot(44,-119+a*24,6,gold)}
if(!B&&fly){for(let a of [-1,1]){at(8,-60,1,a*.37+(fallen?.8:.68*sin(p+a*.55)))
 poly([[0,0],[31,-32],[73,-38],[54,-13],[59,1],[23,-4],[16,12]],a>0?'#af7cde':'#7454b1');rim()
 line(0,0,31,-30,3,ink);line(31,-30,54,-13,2,ink);line(31,-30,23,-4,2,ink);end()}}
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
// One recruit, one visible failure and one permanent workshop upgrade per chapter.
// Labels in Vietnamese are for the editor. In-film copy stays in English.
const chapters=[
 ['First Watch','WALKERS','BEACON','land','gate','VN dựng đèn hiệu giữa bến. Hạ được từng zombie, nhưng cả đàn tràn qua cổng.'],
 ['Stampede','GATE OVERRUN','PULSE CANNON','land','repair','Đàn chạy nhanh phá cổng. JP ghép pháo xung, đẩy cả hàng lùi xuống cầu.'],
 ['Above the Roof','DIVE ATTACK','SKY NET','air','roof','Zombie bay đánh vỡ mái ở cuối màn trước. BR dựng tầng hai rồi kích hoạt lưới điện.'],
 ['Salt Below','HULL BITES','SONAR ARRAY','sea','sea','Lươn cắn đáy bến trong bóng tối. DE lắp sonar phát hiện chúng.'],
 ['Shell Break','ARMORED PACK','IMPACT PRESS','land','gate','Giáp san hô bật ngược đạn. FR vận hành máy ép phá lớp vỏ.'],
 ['Black Current','POWER DRAIN','FLYWHEEL','sea','power','Sứa hút điện làm tắt đèn. ID quay bánh đà cấp điện trở lại.'],
 ['False Dawn','PHANTOM FLOCK','SCAN DISH','air','scout','Bầy bóng giả bao vây. US xoay chảo quét tìm con thật.'],
 ['Undertow','RISING TIDE','DRAIN PUMP','sea','sea','Cua khổng lồ kéo nước vào khoang. IN chạy bơm xả nước.'],
 ['The Long Jump','JUMPERS','BOUNCE DECK','land','repair','Zombie nhảy qua rào. PH thay sàn bật để hất chúng trở lại.'],
 ['Cold Front','FROZEN ROTORS','HEAT CORE','air','power','Băng khóa cánh quạt. KR khởi động lõi nhiệt làm tan băng.'],
 ['Red Mist','SPORE CLOUD','AIR FILTER','land','medic','Bào tử che khuất hành lang. CA mở hệ lọc cứu đội trực.'],
 ['Abyss Bloom','INK VEIL','FLOODLIGHT','sea','sea','Mực đen che kín cửa kính. MX thắp đèn dò tìm xúc tu.'],
 ['Thunder Nest','STORM WINGS','ARC TOWER','air','roof','Đàn cánh sét bao vây tháp. IT gom điện vào các vòng sáng.'],
 ['Twin Siege','TWO BREACHES','TWIN SHIELD','land','gate','Hai khổng lồ ép từ hai phía. TH đồng bộ hai lá chắn.'],
 ['Last Sunrise','THE DEEP KING','TIDAL ENGINE','sea','power','Vua biển trồi lên cùng đội hộ tống. MY nối các tầng máy thành một lõi triều.']
]
// Each row controls the wave split, timing, route, and the scene that resolves it.
const twists=[
 ['THE CRATE MOVED','Thùng hàng sát cầu rung lên rồi bật nắp. Zombie cuối chui ra ngay gần cổng.',44,.20,.46,5.8,'LLL'],
 ['WRONG SIDE!','Đàn chạy nhanh kéo cả đội sang phải rồi một tốp bất ngờ lao vào từ trái.',49,.39,.66,8.9,'LLL'],
 ['EGGS IN THE SKY','Kén treo trên cao nứt vỡ, thả đàn cánh tím bổ xuống hai bên mái.',53,.16,.49,6.7,'ALA'],
 ['HATCHING BELOW','Trứng dưới chân cầu phát sáng và nở thành bầy quái biển ngay sát khoang.',57,.27,.58,8.2,'LAS'],
 ['THE SHELL SPLITS','Giáp san hô vỡ tung. Đám quái nhỏ bên trong tỏa ra hai phía.',67,.18,.43,6.9,'SLL'],
 ['REVERSE CURRENT','Dòng nước đổi chiều, cuốn bầy quái lùi ra trước khi chúng lao ngược vào.',61,.33,.68,8.4,'ASS'],
 ['FIND THE REAL ONE','Bầy quái bay phân bóng. Sóng quét đánh dấu con thật và xóa các bản sao.',64,.14,.54,7.4,'SLA'],
 ['THE WHIRLPOOL','Xoáy nước kéo bầy quái xuống sâu rồi đẩy chúng trồi lên quanh khoang.',72,.24,.46,6.4,'ALS'],
 ['SPRING TRAP','Bàn bật trên cầu hất cả tốp vượt lên trên đầu đồng đội.',58,.35,.75,9.4,'SLL'],
 ['ICE FALL','Đàn bay phá băng rồi sà xuống.',68,.21,.57,7.8,'LSA'],
 ['RED TUNNEL','Bào tử mọc thành đường hầm. Quái đội đất trồi lên cạnh hai cổng.',73,.28,.52,6.9,'ASL'],
 ['THE BLIND SPOT','Mực đen che bầy quái biển. Đèn quét bật lên, bầy quái dần lộ diện.',79,.15,.41,6.3,'LAS'],
 ['LIGHTNING RELAY','Sét truyền giữa các quái bay. Tháp hút dòng điện khỏi đàn.',75,.24,.48,6.7,'SAA'],
 ['SWITCHING SIDES','Hai cổng dịch chuyển bật sáng. Quái biến mất bên này rồi hiện lại bên kia.',82,.33,.49,7.1,'ALL'],
 ['A SECOND HEART','Boss giả gục rồi mọc thêm gai sáng. Ba mặt trận đồng loạt bị vây.',90,.16,.39,6.1,'ASL']
]
const turnOf=l=>l.arc&&l.rush?twists[l.arc.k]:null
function turnPack(k){return [2,2,1,2,1,1,2,1,2,0,1,2,1,1,2][k]}
function episode(l){
 const run=l.sim?.tries.at(-1)
 const row=turnOf(l)
 if(!row||!run||!l.sim.failed&&!l.flow)return null
 const units=run.units.filter(u=>u.pack===turnPack(l.arc.k))
 if(!units.length)return null
 const start=l.flow&&l.arc.k===14?l.sim.split+.2:Math.min(...units.map(u=>u.spawn))
 return {row,start,units,k:l.arc.k,run}
}
function eventAge(u,v){return (v-u.spawn)/max(.01,min(u.at,u.h)-u.spawn)}
function twistStage(e){
 if(!e||(!L.flow&&!attempt?.boost)||ruin||inHook)return
 const {start,k,units}=e,d=t-start
 if(d<-.65||t>25.5)return
 const w=L.layout.half,f=ease((d+.65)*3)*ease((25.5-t)*2)
 at(0,0);c.globalAlpha=f
 for(const side of [-1,1]){
  const edge=640+side*w
  const x=edge+side*112
  const local=units.filter(u=>u.side===side)
  if(!local.length&&k!==14)continue
  const u=local.find(u=>u.spawn>t-.3)||local.at(-1)
  const v=u?t-u.spawn:d
  {
   switch(k){
    case 0:
     plate(x-36,346,72,53,wood);line(x-30,352,x+30,392,6,gold);line(x+30,352,x-30,392,6,gold)
     at(x-37+sin(t*49)*2,346,1,-1.65*ease((v+.12)*5));plate(0,-10,77,12,wood);end();break
    case 1:
     for(let j=0;j<5;j++){const a=x+side*j*75;at(a,271,1,0);c.scale(side,1);poly([[17,-14],[-12,0],[17,14],[5,0]],j===Math.floor(t*9)%5?white:hot);end()}break
    case 2:case 3:
     for(const p of local.slice(0,6)){
      const a=t-p.spawn
      if(a< -1.4||a>.75)continue
      const X=640+side*(w+92+46*(p.i%5)),Y=k===2?136:648
      at(X,Y,1+sin(t*16)*.07);c.globalAlpha=f*(1-ease(a*2))
      if(k===2)line(0,-145,0,-25,3,white)
      oval(0,0,21,30,k===2?'#ab77f5':'#53e7c4');rim()
      line(-9,-19,4,0,4,ink);line(4,0,-6,18,4,ink)
      burst(0,0,a,mint,9,.6);end()
     }break
    case 4:
     burst(x,338,d,gold,24,1.3)
     for(let j=0;j<6;j++){at(x+side*(j*16-30),383-123*sin(PI*ease(d))*R(j),1,d*4+j);plate(-8,-14,16,28,'#ea6858');end()}break
    case 5:
     for(let j=0;j<24;j++){
      const a=side*(115+j*14+62*sin(d*5+j*.05))
      line(640+a,480+j%7*27,640+a+side*63*cos(d*5),480+j%7*27,4,'#73fcff9f')
     }break
    case 6:
     at(edge,210,1,.8*sin(d*3));c.scale(side,1)
     poly([[0,0],[500,-80],[500,80]],'#5affbf45');line(0,0,500,0,3,mint);end();break
    case 7:
     for(let j=0;j<9;j++){at(x+side*59,468+j*20,1,.09*sin(t*6+j));oval(0,0,142-j*13,18,'#28dce823');rim('#69f8ffb0',3);dot((136-j*13)*cos(t*7+j),16*sin(t*7+j),5,white);end()}break
    case 8:
     for(let j=0;j<4;j++)line(x-30,398-j*7,x+30,390-j*7,4,steel)
     plate(x-45,362-6*sin(t*18),90,10,gold);break
    case 9:
     for(let j=0;j<7;j++){const a=x+side*38*j
      poly([[a,100],[a+20,100],[a+8,132+22*sin(j+t)]],'#caffff');rim(aqua,2)}break
    case 10:
     oval(x,395,64,12,navy);rim(hot,4)
     for(let j=0;j<10;j++)dot(x+49*sin(j*5+t),393-(t*82+j*19)%83,7,'#ee786b99');break
    case 11:
     for(let j=0;j<10;j++)dot(x+side*19*j,530+53*sin(j+t),68,'#080d29ba')
     poly([[edge,511],[edge+side*520,490+100*sin(d*3)],[edge+side*520,591+100*sin(d*3)]],'#f6ffa856');break
    case 12:
     for(let j=0;j<10;j++){const a=x+side*30*j,b=149+38*sin(j*9+Math.floor(t*15))
      line(a,b,a+side*30,149+38*sin((j+1)*9+Math.floor(t*15)),4,'#df99ff')}
     line(x,149,edge,207,4,aqua);break
    case 13:
     for(let j=0;j<4;j++){oval(x,325,24+j*4,65+sin(t*8+j)*7,'#10233b50');rim(side>0?gold:mint,3)}
     break
    case 14:
     for(let j=0;j<4;j++){const a=(d*1.6+j*.25+4)%1;oval(edge,397,18+125*a,8+42*a,'#fa313111');rim('#ff836855',3)}break
   }
  }
 }
 end()
}
function turnCard(){
 if(L.flow&&L.arc?.k===14&&t>L.sim.split-.78&&t<L.sim.split+.25)return
 const e=L.episode
 if(!e||(!L.flow&&!attempt?.boost)||ruin)return
 const age=t-e.start
 if(age<-.45||age>1.55)return
 at(640,L.flow?96:105);c.globalAlpha=ease((age+.45)*5)*ease((1.55-age)*4)
 plate(-170,-23,340,46,navy,10);box(-165,-17,5,34,hot)
 text(e.row[0],0,8,25,gold,310);end()
}

const campaign={version:1,levels:chapters.map(([name],i)=>({
 name,sec:twists[i][2],add:[countries[i]],chapter:i+1,rooms:i<3?0:Math.min(9,i-2),
 count:i>=10?52+4*(i-10):7+3*i,type:['sailor','runner','wing','sailor','armor','runner','wing','armor','runner','wing','sailor','armor','wing','armor','runner'][i],
 front:i<2?'land':'auto',boss:({4:'reef',7:'captain',11:'reef',14:'captain'})[i]||'',
 incident:['off','off','off','flood','breach','storm','off','flood','breach','storm','off','off','storm','breach','chain'][i]
}))}
const specialCounts=[0,6,4,3,2,3,5,2,4,3,4,2,5,2,3]
function chapterPlan(l){
 if(!l.chapter)return null
 const k=l.chapter-1,desc=chapters[k],side=[-1,1,1,-1,1,1,-1,1,-1,1,-1,-1,1,-1,1][k]
 const finish=k?7.9+(k%4)*.52:2.25
 return {k,desc,side,finish,id:l.crew.length-1,lane:desc[3],color:[gold,'#ffa443','#71f5ea','#52cbff','#ffe07c','#88ffbe','#f7abff'][k%7]}
}
function gear(x,y,r,q,angle){
 at(x,y,r/18,angle)
 for(let j=0;j<8;j++){c.rotate(PI/4);box(-3,-19,6,8,q,1)}
 dot(0,0,15,q);dot(0,0,10,navy)
 for(let k=0;k<4;k++){c.rotate(PI/2);box(-2,0,4,12,q)}
 dot(0,0,4,white);end()
}
function device(k,x,y,size,phase=1){
 const q=[gold,'#ff9347',mint,'#59d4ff','#ffc066'][k%5]
 at(x,y,size)
 plate(-31,-22,62,48,'#15233c',7,2)
 line(-25,20,25,20,4,steel)
 if(phase>.13){
  if(k===0||k===9||k===14){
   for(let j=0;j<3;j++){let a=j*15-15;plate(a-6,-15,13,31,steel,4,2);box(a-3,10,6,-(13+9*sin(t*5+j)),q,2)}
   if(phase>.85)glow(0,0,37,q+'60')
  }else if([1,4,8].includes(k)){
   gear(-11,1,16,'#faac52',t*3);gear(13,7,11,'#91d9ee',-t*4)
   plate(3,-16,22,6+6*(1+sin(t*5)),steel,2,1)
  }else if([3,6,11].includes(k)){
   for(let r of [8,16]){dot(0,0,r,'#155168');rim(q,1)}
   line(0,0,16*cos(t*3),16*sin(t*3),2,mint);dot(-6,-8,2,white)
   for(const d of [-1,1])box(22*d,-12,3,25,q)
  }else if([2,5,7,10].includes(k)){
   at(0,0,1,t*3);for(let i=0;i<5;i++){c.rotate(tau/5);poly([[0,0],[4,-17],[12,-11],[6,0]],i%2?q:white)}end()
   dot(0,0,5,ink)
  }else{
   for(let j=0;j<4;j++){let v=-15+j*10;line(v,-10,v,10,4,steel);dot(v,0,5,j===Math.floor(t*6)%4?white:q)}
   line(-19,-12,19,-12,3,q)
  }
 }
 for(const u of [-26,26])for(const v of [-16,16])dot(u,v,1.7,white)
 if(phase<1){box(-30,-21,60,44*(1-phase),'#11172acd');line(-30,23-44*phase,30,23-44*phase,2,mint)}
 end()
}
function baseGrade(){return L.arc?L.arc.k+Number(t>=L.arc.finish):L.i+1}
function roomWall(x,y,w,h,sub){
 const floor=y===303?0:y===208?1:y===452?2:3,n=baseGrade()
 const bg=['#82422e','#1f584f','#144f73','#463673'][floor]
 box(x+9,y+9,w-18,h-18,grad(y,y+h,'#101829',n<4&&!sub?'#9a5035':bg,'#172138'),6)
 for(let j=12;j<w-12;j+=17)line(x+j,y+11,x+j,y+h-11,2,'#080f203d')
}
function interior(x,y,w,h,sub){
 const floor=y===303?0:y===208?1:y===452?2:3
 const n=baseGrade(),q=[gold,'#73ffbc',aqua,'#e09fff'][floor]
 const wear=attempt&&!ruin?1-(attempt.hits.findLast(e=>e.at<=t)?.health??attempt.capacity)/attempt.capacity:0
 const dark=L.flow?!L.sim.intercept&&t>L.sim.split&&t<L.sim.split+2.62&&(L.sim.k===5||L.sim.k===11||floor===({sea:2,air:1,land:0})[L.sim.lane]):wear>.27+floor*.14
 const tone=dark?hot:q
 const clock=dark?0:t
 const span=w/2-34, bays=max(1,Math.floor(span/62))
 for(let d of [-1,1]){
  const left=d<0?x+12:662
  rod(left,y+21,left+span,y+21,4,n<4?'#cc7342':'#758ca5')
  for(let j=0;j<bays;j++){
   const space=span/bays,u=left+(j+.5)*space
   const k=j+(d>0?bays:0)
   at(u,y+61,min(1,space/70))
   plate(-31,21,62,7,steel,2,2)
   if(livingBaseOn()&&n>=4&&floor===0&&k===0){
    // Power module: twin pistons slow down during a real outage.
    plate(-33,-27,66,47,'#263949',5,2)
    const f=dark?0:4*sin(t*10),repair=repairCycle()
    for(let a of [-17,8]){
     plate(a,-15,12,29,steel,3,2)
     box(a+3,-21+f*(a<0?1:-1),6,23,tone,1)
    }
    box(-29,12,57,5,ink);box(-28,13,dark?10:53,3,tone,1)
    if(repair!==null&&d<0){
     workshopCrew(22,7,10,L.crew[L.groups.repair[0]??0],-1)
     for(let i=0;i<4;i++){
      const u=(t*3+i*.24)%1
      line(11-13*u,-5-13*u,10-20*u,-6-19*u,1.5,i%2?gold:white)
     }
     box(-29,-23,57,5,ink);box(-28,-22,55*repair,3,mint,1)
    }else txt(dark?'OFFLINE':'POWER',0,-18,8,tone)
   }else if(livingBaseOn()&&n>=4&&floor===0&&k===bays*2-1){
    // Logistics prop follows the current wave without changing ammo or damage.
    plate(-32,-27,64,47,'#342d31',5,2)
    line(-30,11,29,11,3,steel)
    const u=dark?0:(clock*.83)%1
    for(let j=0;j<3;j++){
     const q=(u+j/3)%1,px=-27+54*q
     plate(px-6,-7,12,14,'#b97c45',2,1)
     line(px-4,-5,px+4,4,1.2,gold)
    }
    txt('SUPPLY',0,-15,9,tone)
   }else if(livingBaseOn()&&n>=6&&floor===1&&k===bays){
    plate(-32,-28,64,48,'#102a3a',5,2)
    box(-27,-24,54,30,'#0b3544',3)
    for(let j=0;j<5;j++)line(-24,-20+j*5,24,-20+j*5,1,'#44868658')
    for(let i=1;i<15;i++){
     const px=i*3.1-24,v=-10+(sin(clock*5+i*.68)+.5*sin(i*1.4))*5
     line(px,v,px+2,v,1.5,tone)
    }
    for(let j=0;j<4;j++)dot(-20+j*13,13,2,dark?hot:j===Math.floor(t*3)%4?white:mint)
   }else if(n>=8&&k===bays&&floor===1){
    plate(-30,-24,60,46,navy);for(let i=0;i<4;i++){box(-24,-18+i*10,47,6,steel,2);dot(17,-15+i*10,2,(Math.floor(t*6)+i)%3?mint:gold)}
   }else if(n>=8&&k===bays-1&&floor===2){
    dot(0,-1,23,'#32a6c9');rim(ink,4);oval(sin(t*2)*7,0,11,5,gold);poly([[-10,0],[-17,-6],[-17,6]],gold);dot(7,-12,3,white)
   }else if(floor===0&&n<3){
    if(d<0){plate(-27,-11,54,31,wood);line(-23,-8,22,17,3,gold);line(-23,17,22,-8,3,gold)}
    else{plate(-28,7,56,12,wood);box(-26,-4,52,11,'#fee2ad',3);box(4,-9,22,16,'#ec7042',3);box(-24,-9,17,8,white,3)}
   }else if(floor===1&&k%3===0){
    plate(-29,-23,58,44,'#eee7c9');box(-6,-18,12,32,red);box(-17,-8,34,12,red)
   }else if(floor===1&&k%3===1){
    for(let z=-1;z<=1;z++){
     const a=z*18
     line(a,14,a,-7,3,mint)
     for(let side of [-1,1]){at(a+side*5,-5+z*4,1,side*.66);oval(0,0,5,11,side>0?'#4fe589':'#9de558');end()}
    }
    plate(-29,9,58,12,'#a5653f')
   }else if(floor===2&&k%2===0){
    plate(-29,-25,58,47,navy)
    dot(0,-2,20,'#114651');rim(aqua,2)
    dot(0,-2,11,'#134861');rim('#339ea2',1)
    line(0,-2,19*cos(clock*3),-2+19*sin(clock*3),3,mint)
    dot(-9,-7,3,gold)
   }else if(floor>=2&&k%2){
    for(let a of [-18,0,18]){
     plate(a-8,-24,16,46,'#142539',6,2)
     box(a-5,17,10,-26-9*sin(clock*3+a),q,4)
     dot(a,12-(clock*22+a+40)%25,2,white)
    }
   }else if(floor===3){
    at(0,-1,1,clock*1.7);for(let i=0;i<6;i++){c.rotate(PI/3);plate(-6,-24,12,17,'#9165ea',3,2)}end()
    glow(0,0,36,'#ba74ffba');dot(0,0,12,q);rim(white,3)
   }else if(k%2===0){
    gear(-10,2,19,gold,clock*3);gear(15,-9,12,'#b3c8d6',-clock*4)
   }else{
    plate(-30,-23,60,42,navy)
    for(let i=0;i<8;i++)box(-24+6*i,12,4,-14-11*sin(clock*4+i*2),q)
   }
   end()
   box(u-19,y+11,38,5,tone,2);glow(u,y+18,30,tone+'55')
  }
  if(dark){
   box(left,y+23,span,h-34,'#070d21a1')
   const a=640+d*(w/2-20)
   for(let j=0;j<5;j++)line(a-d*(j%2)*16,y+16+j*13,a-d*((j+1)%2)*16,y+29+j*13,5,ink)
   glow(a,y+28,27,'#ff592ca0')
   for(let j=0;j<6;j++)dot(a+sin(j*9+t)*13,y+20-(t*42+j*9)%48,5+j,'#342d3e75')
  }
 }
}
function skyline(top,w){
 const n=baseGrade()
 if(n<5)return
 for(let d of [-1,1]){
  const u=640+d*(w*.25)
  at(u,top)
  plate(-23,-9,46,11,steel)
  rod(0,-10,0,-38,6,steel)
  if(d<0){
   at(0,-42,1,-.5+.35*sin(t*2))
   poly([[-26,-10],[26,-10],[15,3],[0,9],[-15,3]],'#bedbee');rim()
   rod(0,0,0,-25,3,navy);dot(0,-25,5,hot)
   if(livingBaseOn()&&(!crisis||crisis.damage<.8)){
    for(let j=0;j<3;j++){
     const v=(t*1.45+j/3)%1,r=13+39*v
     c.strokeStyle='rgba(113,255,228,'+(.53*(1-v)).toFixed(2)+')'
     c.lineWidth=2;c.beginPath();c.arc(0,-25,r,-2.45,-.69);c.stroke()
    }
   }
   end()
  }else{
   at(0,-39,1,t*2)
   for(let i=0;i<3;i++){c.rotate(tau/3);poly([[0,-2],[-5,-17],[0,-34],[5,-9]],white);rim(ink,2)}
   dot(0,0,6,gold);end()
  }
  end()
  if(n>=10){
   const a=640+d*(w/2+4)
   plate(a-10,top-66,20,74,steel,4)
   for(let i=0;i<5;i++)box(a-6,top-57+11*i,12,6,i===Math.floor(t*6)%5?white:aqua)
   glow(a,top-65,26,'#66eeffa0');dot(a,top-65,5,mint)
  }
 }
}
function pulseTower(x,y,side,power,age){
 if(power<=.01)return
 at(x,y,power);c.scale(side,1)
 const flash=age>=0&&age<.4?sin(PI*age/.4):0
 plate(-29,-17,54,36,steel,6);plate(-24,12,55,8,navy)
 at(-8*flash,0,1,-.06*flash)
 plate(3,-17,51,32,'#e57034',7);plate(38,-21,22,40,'#ffac3b',6)
 for(let j=0;j<3;j++)box(9+j*9,-9,5,16,navy,2)
 plate(53,-13,9,25,mint,3);end()
 gear(-8,0,16,gold,t*2)
 if(flash>0){glow(67,1,54,'#ffda4fa8');star(67,1,16+flash*18,white,8)}
 end()
}
// Each external bay keeps the most recent completed module for its deck.
function installed(){
 if(!L.arc)return
 const bays=new Map()
 for(let i=0;i<L.i;i++){
  const a=stages[i].arc
  if(a)bays.set(a.lane+a.side,a)
 }
 for(const a of bays.values()){
  if(a.lane===L.arc.lane&&a.side===L.arc.side&&t>2.1)continue
  const x=640+a.side*(L.layout.half+30)
  const y=a.lane==='sea'?580:a.lane==='air'?266:326
  if(a.k===1)pulseTower(x,y,a.side,.72,-1)
  else device(a.k,x,y,.8)
 }
}
function numbers(l){
 return l.crew.length>1&&l.arc&&t<2.1&&l.arc.k&&l.add.length?l.crew.length-1:l.crew.length
}

function newBuild(){
 const a=L.arc;if(!a)return
 const {side,finish,k,id,color,lane}=a
 const edge=640+side*(L.layout.half+30)
 const y=lane==='sea'?580:lane==='air'?266:326
 const start=k?2.1:0,progress=ease((t-start-1)/(finish-start-1))
 const p=L.layout.stations.find(p=>p.i===id)
 const ext=expansion()
 if(ext&&t>3.1&&ext.build<1){
  const u=ext.build,sy=ext.air?306-u*96:424+132*u
  const sx=640+side*L.layout.half*(1-2*u)
  line(edge,y,sx,sy,3,mint);star(sx,sy,14+4*sin(t*32),gold,7)
  glow(sx,sy,43,'#7fffff88')
 }
 if(t<finish+.9){
  const approach=ease((t-start)/1.2),back=ease((t-finish)/.9)
  const from=side>0?1210:70
  const atX=from+(edge+side*65-from)*approach
  // Transfer between the lift and the assigned berth without flying through the crew.
  const transfer=L.linked&&back>0
  const x=transfer?(back<.5?atX:p.x):atX+(p.x-atX)*back
  const by=y-62
  const yy=transfer?(back<.5?by:p.y):140+(by-140)*approach+(p.y-by)*back-37*sin(PI*approach)-28*sin(PI*back)+sin(t*5)*2
  if(approach>0&&(!ext||ext.build>.85)){
   at(edge,y);plate(-37,-29,74,62,steel);device(k,0,0,1,progress)
   if(progress>0&&progress<1){star(0,23-44*progress,14+4*sin(t*31),gold,7);glow(0,0,47,'#ffdb6088')}
   end()
  }
  if(t>=start||!L.add.length||L.crew.length===1){
   if(transfer){
    const gap=abs(back*2-1)
    glow(x,yy,70*(1-gap),mint+'a0')
    at(x,yy,max(.03,gap));c.translate(-x,-yy)
   }
   at(x,yy);plate(-41,27,82,11,steel)
   for(const d of [-1,1]){box(d*31-4,38,9,6,aqua);poly([[d*31-5,44],[d*31,55+sin(t*39)*5],[d*31+5,44]],mint)}
   end();ball(id,x,yy,28,-side)
   at(x,yy);plate(-31,-31,62,9,gold,4);box(-22,-42,44,14,gold,6)
   plate(-19,-64,38,20,navy,6,1);txt(L.crew[id],0,-49,16,white);at(-side*25,17,1,-side*(1.25+sin(t*13)*.6));rod(0,0,0,-28,6,'#fda33b');plate(-13,-37,26,13,steel);dot(0,0,7,white);rim();end();end()
   if(transfer)end()
  }
 }else if(k!==1){
  device(k,edge,y,.87)
 }

 if(k===1)pulseTower(edge,y,side,.93*ease((t-finish+.8)/.8),t-finish)
 if(abs(t-finish)<.8)burst(edge,y,t-finish,mint,14,.8)
}
function onSite(i){
 return !L.arc||i!==L.arc.id||t>=L.arc.finish+.9
}
// The same encounter crosses the cut between chapters. The old defense fails
// first; the new device breaks the attack in the following chapter.
function encounter(){
 if(!L.arc)return
 const preview=t>=26&&stages[L.i+1]?.arc
 const a=preview||L.arc
 const {k,lane,side,finish,id,desc,color}=a
 const time=preview?t-30:t
 if(!k||time>finish+2.6)return
 const raid=expansion()
 const sea=lane==='sea',air=lane==='air'
 const y=sea?580:air?211:362
 const launch=time-finish,travel=ease((time+4)/3.5)
 const link=handoff()
 const siege=k===1&&gateWave(preview?stages[L.i+1]:L)
 if(siege)gateExtras(time)
 const n=specialCounts[k]
 const edge=640+side*(L.layout.half+30)
 const srcY=sea?580:air?266:326
 for(let j=n-1;j>=0;j--){
  const d=k===13&&j===1?-side:side
  const delay=(k===1||k===8?j*.15:j*.08)
  const age=launch-delay
  let x=640+d*(L.layout.half+(k===13?152:113)+j*(k===13?0:52)+(1-travel)*440+sin(3*time+j)*5)
  if(siege)x=rushX(time,j,L.layout.half)
  let v=y+(j%2)*13,scale=1
  if(sea)v+=32*sin(time*2+j*3)
  if(air)v+=41*sin(time*(k===2?3:1.5)+j*1.7)
  if(raid&&j<3){
   const dt=time-raid.impact[j]
   const dive=ease((dt+1.28)/1.28)*(1-ease(dt/1.08))
   x+=(640+d*(L.layout.half-21-j*20)-x)*dive
   v+=((air?278:435)-v)*dive
  }
  if(k===8)v-=108*max(0,sin(time*4+j))
  if(link&&k>3&&(j===0||k===13)&&k!==6){
   const dt=time-link.hit, f=ease((dt+1.5)/1.5)*(1-ease(dt/1.1))
   x+=(640+d*(L.layout.half+(k===8?-52:k===14?65:31))-x)*f
   v+=((sea?520:air?228:360)-v)*f
  }
  if(k===14&&j===0)scale=2
  if(k===13||k===4||k===7)scale=1.37
  if(k===6&&j!==2&&age>.12)continue
  if(age<1.45){
   at(x,v)
   if(k===6&&j!==2)c.globalAlpha=.44
   if(age>.31){
    const u=ease((age-.31)/1.08)
    c.translate(d*u*(k===1?360:157),sea?u*110:air?u*155:-sin(PI*u)*(k===8?175:46))
    c.rotate(d*u*2);c.globalAlpha*=1-ease((u-.55)/.45)
   }
   c.scale(d*scale,scale)
   if(sea){
    if(k===3)eel(0,0,1,j)
    else{
     if(k===14){for(let i=0;i<3;i++){rod(i*12-14,-13,i*16-18,-39,4,gold);dot(i*16-18,-39,4,hot)}}
     abyss(0,0,1.1,k===7?(4-L.i%3)%3:k===5||k===11?(5-L.i%3)%3:j+1)
    }
   }else{
    zombie(0,35,1,j+3,k===13,age>.36,air)
    if(k===4&&age<.34){plate(-57,-52,24,80,steel);line(-45,-43,-45,16,4,gold)}
    if(k===9&&age<.39){poly([[-42,20],[-51,-57],[-12,-101],[37,-61],[26,25]],'#82eaff88');rim(mint)}
    if(k===10)for(let b=0;b<12;b++)dot(39*sin(b*9+t),-18+b*4,9,'#cbff5588')
    if(k===12)star(0,-88,19+5*sin(24*t),gold,7)
   }
   end()
  }
  if(!siege&&j===0&&time>-2.3&&time<1.8){
   const f=((time+3.0)*2)%1
   if(f>=0){pulseMiss(640+d*L.layout.half,365,x,v,f)}
  }
  if(age>=0&&age<.95){
   const u=ease(age/.34)
   if(k===1||k===4||k===8){
    let bx=edge+(x-edge)*u,by=srcY+(v-srcY)*u-48*sin(PI*u)
    dot(bx,by,13,navy);rim(gold);dot(bx-3,by-4,5,white)
   }else if(k===2||k===13){
    for(let b=-2;b<=2;b++)line(x-27*u,v+12*b,x+27*u,v-12*b,3,aqua)
    oval(x,v,44*u,51*u,'#64ecff33');rim(mint,3)
   }else if(k===3||k===7||k===14){
    for(let b=0;b<3;b++){let r=(age*270+b*33)%113;dot(x,v,r,'#00eeff0a');rim(mint,3)}
   }else{
    const mx=(x+edge)/2,my=(v+srcY)/2+15*sin(age*50)
    line(edge,srcY,mx,my,7,color);line(mx,my,x,v,5,white);glow(x,v,57,color+'aa')
   }
   burst(x,v,age-.31,color,13,1.1)
  }
 }
 if(time>-.75&&launch<.32){
  const x=640+side*(L.layout.half+10)
  if(k===5||k===12)for(let j=0;j<4;j++)line(x,y-24+j*11,x+side*74,y+sin(t*24+j)*15,3,'#cc94ff')
  if(k===10||k===11)for(let j=0;j<14;j++)dot(x+side*(57+sin(j*12+t)*45),y+cos(j+t)*37,25,k===10?'#b6e75850':'#0d0a31aa')
  if(k===7)for(let j=0;j<7;j++)line(x,y,x-side*42,y+23*sin(t*8+j),4,aqua)
  if(k===13){
   for(let j=0;j<4;j++){
    at(x+side*(j*11-6),393-abs(sin(6*t+j))*12,1,side*(.3+j*.23));plate(-6,-22,12,30,wood);end()
   }
  }
  glow(x,y,56+12*sin(t*13),'#ff493687')
 }
}
function pulseMiss(x,y,X,Y,u){
 const a=min(1,u*1.5),v=max(0,u-.66)
 dot(x+(X-x)*a-v*120*Math.sign(X-x),y+(Y-y)*a-145*v,6,gold)
 if(v>0)star(X,Y,10,white)
}
function gateStory(){
 if(!L.arc)return
 const edge=640+L.layout.half+62
 if(L.arc.k===0||L.arc.k===1){
  let age=L.arc.k===0?t-29.08:t+.92
  let drop=ease(age*2.4)
  if(L.arc.k===1)drop*=1-ease((t-L.arc.finish-.65)/1.15)
  for(let j=0;j<3;j++){
   at(edge+drop*(j*13-15),399-drop*8,1,(j-1)*.05+drop*(j%2?1.39:-1.38))
   plate(-9+j*6,-74+4*j,16,74-4*j,L.arc.k===1&&drop<.3?steel:wood)
   dot(j*6,-63,2,white);end()
  }
  if(drop<.1)plate(edge-11,350,35,9,steel)
  burst(edge,360,age,gold,20,.85)
  if(age>0&&drop>.55){
   plate(edge-50,290,102,28,navy,6);txt('GATE LOST',edge,310,18,hot)
  }
 }
}
function chapterHUD(){
 const teaser=t>=26&&stages[L.i+1]?.arc
 const a=teaser||L.arc
 if(!a)return
 const {k,finish,desc,color}=a
 if(!teaser&&t>finish+2.2)return
 const who=(teaser?stages[L.i+1]:L).crew[a.id]
 const build=!teaser&&t>=(k?2.1:0)
 const ext=expansion()
 const link=handoff()
 const resolved=link&&link.age>=finish+.6
 const title=resolved?consequences[k][1]:link&&!build&&link.damage>0&&k<=3?consequences[k][0]:ext&&ext.time>=ext.impact[0]&&(!build||ext.build<1)?
  (build?who+(ext.air?'  /  BUILD FLOOR 2':'  /  SEA LAB'):(ext.air?'ROOF SMASHED':'PIER CRACKED')):build?who+'  /  '+desc[2]:desc[1]
 const pct=build?ease((t-(k?3.1:1))/(finish-(k?3.1:1))):1
 const status=resolved?'CLEAR':build?(t>=finish?'ONLINE':Math.floor(pct*100)+'%'):(teaser?'SOS':'BREACH')
 const q=build?(t>=finish?mint:color):hot
 at(640,685)
 plate(-229,-27,458,55,navy,12)
 txt(title,-49,4,min(22,545/title.length),white);txt(status,164,4,20,q)
 box(-207,13,414,5,steel);box(-207,13,414*pct,5,q)
 end()
}

let animation=0, speedFactor=1.5;
let project,stages,total,pos=0,current=-1,L,playing=false,busy=false,cancelled=false,origin=0
const opening71=typeof location!=='undefined'&&new URLSearchParams(location.search).get('episode')==='71'
const key=opening71?'kai.survival.heart.v4':'kai.survival.v1', clock=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')
const error=e=>{$('notice').style.color='#ff9485';$('notice').textContent=e.message}
// Role groups are allocated once when loading the timeline.
const jobs={gate:'Giữ cổng',roof:'Canh mái',repair:'Sửa cổng',power:'Năng lượng',medic:'Cứu thương',scout:'Trinh sát',sea:'Phòng thủ biển'}
const keys=Object.keys(jobs)
function positions(l,crew,level){
 const chosen=l.roles??{}
 if(typeof chosen!=='object'||Array.isArray(chosen)||Object.entries(chosen).some(([id,job])=>!crew.includes(id)||!keys.includes(job)))throw Error('Phân công không hợp lệ ở cấp '+(level+1))
 const groups=Object.fromEntries(keys.map(k=>[k,[]]))
 const defaults=['gate','repair','roof','sea','scout','medic','gate','sea','roof','power']
 crew.forEach((id,i)=>{
  let role=chosen[id]??(l.chapter&&i<15?chapters[i][4]:crew.length===2&&i===1?'roof':defaults[i%defaults.length])
  groups[role].push(i)
 })
 if(!groups.gate.length&&!groups.roof.length&&!groups.sea.length)throw Error('Cấp '+(level+1)+' cần ít nhất một nước giữ cổng, canh mái hoặc phòng thủ biển.')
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
 $('roleMsg').textContent='Mỗi nước có vị trí riêng suốt cấp.'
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
if(!offThread){
$('assign').onclick=()=>assign(false)
$('auto').onclick=()=>assign(true)
}
const trails=new Map()
function tracer(q,length){
 const key=q+Math.round(length/4)
 let sprite=trails.get(key)
 if(!sprite){
  sprite=makeCanvas()
  sprite.width=200;sprite.height=112
  const old=c;c=sprite.getContext('2d')
  c.scale(2,2);c.translate(72,28);c.lineCap='round'
  const n=Math.round(length/4)*4
  glow(0,0,27,q+'b0');line(-n,0,0,0,11,'#16233877');line(-n,0,0,0,7,q);line(-n*.6,0,0,0,3,white)
  oval(0,0,10,5,q);rim(ink,1.5);oval(2,-1,5,2,white)
  c=old;trails.set(key,sprite)
 }
 c.drawImage(sprite,-72,-28,100,56)
}
// Saltlight: equipment and VFX share the same event track during scrub and export.
const combatOn=()=>$('combatFx')?.checked
const kitColors=['#ffcf4e','#60eaff','#ffa248','#ce87ff','#66ffc9','#ff627c','#86ccff']

function kit(l,lane,j,side){
 if(lane==='sea')return l.i>=7&&side<0?3:4
 if(lane==='air')return l.i>=6&&side<0?3:6
 if(l.i<1)return 0
 if(l.type==='armor'&&j%3!==2)return 2
 if(l.i>4&&(l.type==='armor'||side>0&&j%3===2))return 5
 return l.i>1&&side<0?1:0
}
function pennant(id,x,y,d,size=1){
 const im=flags[id]
 if(!im?.ok)return
 at(x,y,size)
 rod(0,1,0,-44,3,'#97bcd1')
 dot(0,-46,4,gold);rim(ink,1.4)
 for(let i=0;i<10;i++){
  const k=d===1?i:9-i,a=d===1?i*4:-40+i*4
  const b=-42+(3.6*sin(5*t-.6*k+x)+1.1*sin(9*t-.83*k))*k/10
  box(a,b-1,4.5,27,ink)
  c.drawImage(im.im,i*im.im.width/10,0,im.im.width/10,im.im.height,a,b,4.32,24)
  box(a,b,4,24,'rgba(0,18,53,'+(.12+.11*cos(t*5+.6*k+x))+')')
 }
 end()
}
function battery(){
 if(!L.layout.air||baseGrade()<3)return
 const w=L.layout.half
 const power=ease((t-(L.arc?.finish||1))/.65)
 const raised=L.arc?.k===2?power:1
 if(!raised)return
 for(const d of [-1,1]){
  if(d>0&&baseGrade()<7)continue
  const X=640+d*(w-38),Y=208
  at(X,Y);c.scale(1,raised)
  for(let j of [-1,1]){
   rod(j*43,-2,j*43,-93,6,steel)
   line(j*44,-84,j*44,-11,2,'#aecadb')
   for(let k=0;k<4;k++)rod(j*42,-k*23,j*52,-12-k*23,3,steel)
  }
  poly([[-61,-86],[-37,-105],[35,-105],[61,-86]],grad(-105,-86,'#96dde4','#306285'));rim()
  plate(-58,-89,116,9,navy,2,2)
  for(let j=-3;j<=3;j++)box(j*14-4,-87,8,4,j===Math.floor(t*7)%7-3?white:aqua)
  plate(-55,-7,110,22,steel,5)
  box(-48,-4,96,7,ink)
  for(let j=-4;j<=4;j++)line(j*10-3,1,j*10,-3,3,gold)
  for(let j of [-1,1])dot(j*49,-2,4,mint)
  at(-d*24,-106,1)
  rod(0,0,0,-11,3,steel);oval(0,-12,13,4,ink)
  oval(0,-14,3+12*abs(cos(3*t)),4,aqua);end()
  end()
  const p=L.layout.stations.find(p=>p.row===1&&p.side===d&&!p.inner)
  if(p&&onSite(p.i))pennant(L.crew[p.i],X+d*46,140,d,1)
 }
}
function shieldSky(){
 if(baseGrade()<6)return
 const s=L.sim,w=L.layout.half+76
 const active=s?.flow&&t>=s.split&&t<s.restart
 const f=L.chapter===6?ease((t-L.arc.finish)/1.15):1
 if(f<=0)return
 at(640,392);c.scale(f,f)
 c.beginPath();c.ellipse(0,0,w,302,0,PI,tau);c.closePath()
 c.fillStyle=grad(-302,0,'#42f9ff29','#4ee8ff07','#1afaff17');c.fill()
 rim(active?'#ffad58ad':'#abffffac',3)
 c.clip()
 for(let i=-8;i<=8;i++){
  const x=i*w/8,z=-302*Math.sqrt(1-(i/8)**2)
  line(x,z,x*.84,0,1.5,'#b8ffff32')
  dot(x,z,4,white)
 }
 if(active){
  const a=t-s.split
  const px=s.side*w*.87
  for(let j=0;j<6;j++){
   const v=(a*1.5+j/6)%1
   oval(px,-146,60*v,130*v,'#ffba4011');rim('rgba(255,210,100,'+(.8*(1-v))+')',3)
  }
 }
 for(let j=0;j<23;j++){
  const a=PI+j*PI/22
  const b=a+PI/44
  line(w*cos(a),302*sin(a),w*cos(b),302*sin(b),3,'#96fffacd')
  if(j%2===0)glow(w*cos(a),302*sin(a),26,'#4fffffc4')
 }
 const pulse=(t*.42)%1
 line(-w,-302*pulse,w,-302*pulse,2,'#c2ffff4d')
 end()
}
function machineBanks(){
 const w=L.layout.half
 for(const d of [-1,1]){
  const x=640+d*(w+18)
  const p=L.layout.stations.find(p=>p.side===d&&p.row===0&&!p.inner)
  if(p&&onSite(p.i))pennant(L.crew[p.i],x+d*9,L.i>=5?229:304,d,.86)
  if(baseGrade()<4||!L.layout.water)continue
  at(x,443)
  plate(-26,-19,52,27,navy)
  for(let i=0;i<5;i++)box(-20+9*i,-14,6,16,i<(sin(5*t)*2+3)?mint:steel,2)
  end()
  if(!L.layout.deep)continue
  const xx=640+d*(w+33)
  at(xx,608)
  plate(-34,-44,68,89,grad(-44,44,'#578599',navy,'#37688a'),10)
  for(let j of [-1,1]){
   plate(-35,j*35-5,70,10,steel)
   for(let k=-2;k<=2;k++)dot(k*12,j*35,2.3,gold)
  }
  dot(0,0,27,ink);rim('#91bcde',3)
  at(0,0,1,t*3*d)
  for(let j=0;j<6;j++){c.rotate(PI/3);poly([[0,0],[2,-23],[15,-17],[8,-7]],j%2?aqua:'#54889c');rim(ink,1.5)}
  dot(0,0,8,gold);rim();end()
  end()
  const diver=L.layout.stations.find(p=>p.side===d&&p.row===2)
  if(diver&&onSite(diver.i))pennant(L.crew[diver.i],xx,571,d,.81)
 }
}
function carapace(x,y,s,unit){
 if(!unit||!unit.shots||L.type!=='armor'||unit.lane!=='land'||unit.i%3===2)return
 const age=t-(unit.shots?.at(-2)??unit.h-.27)
 if(age>.46)return
 at(x-34*s,y-46*s,s,.08*sin(t*7+unit.i))
 for(let d of [-1,1]){
  const v=ease(age/.46)
  at(-v*34,d*v*53+v*v*36,1,d*v*2)
  c.globalAlpha*=1-v
  poly([[-21,0],[-19,-27*d],[3,-41*d],[19,-28*d],[21,0]],'#445371');rim()
  poly([[-13,0],[-12,-21*d],[2,-30*d],[11,-23*d],[12,0]],age>-.36?hot:'#84caff');rim()
  if(age>-.52)line(-14,0,3,d*20,3,white)
  end()
 }
 if(age>=0)burst(0,0,age,gold,9,.38)
 end()
}
// Pure render accents: driven by the same event age when playing, scrubbing and exporting.
function combatImpact(k,x,y,d,side){
 const endAt=[.19,.24,.55,.32,.59,.63,.33][k]
 if(d<0||d>=endAt)return
 const u=d/endAt,q=kitColors[k]
 at(x,y);c.globalAlpha*=1-u
 if(k===4){
  oval(0,0,9+u*31,6+u*23,'#52ffe01b');rim(q,2)
  for(let j=0;j<7;j++){const a=j*2.399;oval(cos(a)*(11+u*35),sin(a)*13-u*(13+j*9),3+j%3,4+j%3,'#b6ffee2d');rim(q,1.5)}
 }else if(k===3){
  for(let j=0;j<5;j++){const a=j*tau/5+.24;const X=cos(a),Y=sin(a)
   line(X*6,Y*6,X*19-Y*7,Y*19+X*7,3,q);line(X*19-Y*7,Y*19+X*7,X*(26+u*30),Y*(26+u*30),2,white)
  }
 }else if(k===2||k===5){
  oval(0,1,8+u*(k===5?83:52),7+u*35,'#ffc06c13');rim(q,3*(1-u)+1)
  for(let j=0;j<7;j++){const a=j*2.399;oval(cos(a)*(11+u*39),sin(a)*(8+u*21)-u*14,6+u*7,4+u*4,'#6b415359')}
  if(u<.43)star(0,0,(1-u)*(k===5?34:23),white,7)
 }else{
  for(let j=0;j<(k===0?3:6);j++){const a=j*2.399;const X=cos(a),Y=sin(a)
   line(X*8,Y*8,X*(16+u*25)+side*u*8,Y*(16+u*25),k===6?3:2,q)}
 }
 end()
}
function combatMuzzle(k,x,age,pistol=false){
 const span=[pistol?.11:.15,.16,.29,.19,.35,.29,.17][k]
 if(age<0||age>=span)return
 const u=age/span,q=kitColors[k]
 at(x,0);c.globalAlpha*=1-u
 if(k===4){
  for(let j=0;j<5;j++){const a=(j-2)*.49;oval(6+u*(15+j*8),sin(a)*(4+u*18),3+j%2,3+j%3,'#66ffc92b');rim(q,1.5)}
 }else if(k===3){
  for(let d of [-1,1]){line(-18,12*d,1,5*d,3,q);line(1,5*d,19+u*19,10*d,2,white)}
  dot(0,0,5+u*5,white)
 }else if(k===2||k===5){
  oval(0,0,6+25*u,5+16*u,'#9d636a55');rim(q,3)
  if(u<.42){star(4,0,(k===5?37:24)*(1-u),q,7);star(5,0,14*(1-u),white,5)}
  for(let j=0;j<3;j++)oval(-8-u*18-j*8,(j-1)*(5+12*u),5+u*6,4+u*5,'#e2b5aa54')
 }else{
  for(const d of (k===6?[-1,1]:[0])){
   const y=11*d
   poly([[0,y-5],[17+u*15,y],[0,y+5],[-7,y]],q)
   star(1,y,(pistol?11:17)*(1-u),white,5)
  }
  if(!pistol)for(let j=0;j<3;j++)line(-22-u*20-j*7,-6-u*j*28,-17-u*20-j*7,-9-u*j*26,2,gold)
 }
 end()
}
function rig(k,kick){
 const q=kitColors[k]
 if(k===1){
  plate(-17,-9,72,19,steel);rod(46,0,116,0,6,ink)
  plate(101,-6,20,12,steel);plate(9,-22,40,11,navy);dot(44,-16,6,aqua)
  box(0,-6,46,4,q)
 }else if(k===2){
  plate(-21,-16,94,32,'#567960',8)
  for(let x of [-17,0,47,66])plate(x,-18,9,36,steel,3,2)
  poly([[74,-11],[89,-11],[107,0],[89,11],[74,11]],hot);rim()
  star(26,0,12,gold)
 }else if(k===3){
  plate(-8,-12,58,24,'#644b8a')
  for(let j=0;j<4;j++)plate(17+j*9,-17,6,34,q,3,2)
  for(let d of [-1,1])rod(45,0,77,14*d,7,steel)
  glow(77,0,32,'#d780ffac');dot(77,0,9,white)
 }else if(k===4){
  plate(-11,-16,73,32,steel,14);plate(8,-10,36,20,ink)
  for(let j=0;j<4;j++)box(12+j*8,-6,5,12,q,2)
  dot(62,0,16,navy);rim();dot(65,0,10,q);rim(white,2)
 }else if(k===5){
  plate(-8,-19,73,38,steel,12)
  plate(44,-24,26,48,navy);box(53,-20,8,40,q)
  dot(7,0,21,navy);rim();star(7,0,14,q,6)
 }else{
  for(let d of [-1,1]){
   rod(20,0,48,d*12,8,steel);plate(45,d*12-6,47,12,navy);box(64,d*12-3,24,6,q)
  }
  plate(-7,-14,45,28,steel);dot(14,0,10,ink);dot(14,0,6,q)
 }
}
function spell(k,x,y,X,Y,u){
 const q=kitColors[k],arc=k===5?min(132,abs(X-x)*.44):0
 const a=x+(X-x)*u,b=y+(Y-y)*u-4*arc*u*(1-u)
 if(k===3){
  if(u<.58)return
  let lx=x,ly=y
  for(let j=1;j<=9;j++){
   let v=j/9,px=x+(X-x)*v,py=y+(Y-y)*v+(j===9?0:sin(j*19+t*61)*12)
   line(lx,ly,px,py,6,'#a243ffc9');line(lx,ly,px,py,2,white)
   lx=px;ly=py
  }
  return
 }
 at(a,b,1,Math.atan2(Y-y-4*arc*(1-2*u),X-x))
 if(k===1){
  if(combatOn()){line(-70,0,2,0,10,'#60eaff55');line(-59,0,-13,0,5,q);line(-41,0,1,0,2,white);dot(0,0,3,white)}
  else{line(-49,0,0,0,5,q);line(-44,0,1,0,2,white)}
 }else if(k===2){
  for(let j=1;j<=4;j++)dot(-10-8*j,3*sin(j+8*t),3+j,'#e6e7cf77')
  poly([[-12,-4],[-33,0],[-12,5]],gold);plate(-13,-6,21,12,white,3,2)
  poly([[5,-7],[19,0],[5,7]],hot);rim(ink,2)
 }else if(k===5){
  dot(0,0,12,navy);rim(q,3);star(0,0,7,gold)
  for(let i=1;i<=4;i++)dot(-8*i,0,4-i*.7,q)
 }else if(k===4){
  oval(0,0,14,7,q);rim(ink,2);dot(5,-1,4,white)
  for(let j=1;j<4;j++){dot(-11*j,5*sin(j+t*16),3,'#afffff6b');rim(white,1)}
 }else{
  for(let d of [-1,1])line(-17,5*d,3,d*3,4,q)
 }
 end()
}

function defender(p,q,events){
 const {side,y}=p,x=640+side*(p.x-640)
 const scale=p.auto?.58:p.r/39
 const rank=L.rush?L.rank+Number(!!attempt?.boost):1
 const style=tier(rank),pistol=style===0
 if(L.rush)q=[gold,'#ffb53d',mint,'#fb8cff','#4ee5ff','#ffe363'][style]
 const next=events.findLast(e=>e.h<=t+flight)||events[0]
 const k=p.job==='pod'?5:next?.k??kit(L,p.job==='sea'?'sea':p.job==='roof'?'air':'land',0,side)
 if(k)q=kitColors[k]
 const tilt=k===5?-.68:next?Math.atan2(next.Y-y-13*scale,next.X-x-9*scale):0
 const age=next?t-next.h+flight:2
 const heavy=k===2||k===5
 const rest=!p.auto&&!k&&age>.24&&age<.77&&!events.some(e=>e.h>next.h&&e.h<next.h+flight+.81)
 const {recoil:kick,bob,lean,reload}=motion.pose(t,p.i??0,age,rest,heavy)
 const turn=p.turn||0,duck=p.duck||0
 const brace=p.brace||0
 const drop=(duck*13+brace*26)*scale
 if(!p.auto){
  at(p.x-side*((heavy?6:3)*kick+19*brace)*scale,y+bob+drop,1,(p.roll||0)+side*lean)
  const squash=(p.squash||0)+.16*duck+.18*brace
  c.scale(1+squash*.45-.1*turn,1-squash)
  ball(p.i,0,0,p.r,side,side*(1-turn))
  end()
 }
 else{plate(p.x-16,y-12,32,30,steel);dot(p.x,y,10,navy);dot(p.x,y,6,q)}
 at(640,0);c.scale(side,1);c.translate(-640,0)
 at(x+(9-6*kick-19*brace)*scale,y+13*scale+bob+drop,scale,tilt-kick*.06-.39*reload-.19*brace)
 if(turn)c.scale(1-.88*turn,1)
 if(k){
  rig(k,kick)
  if(!p.auto)for(let xx of [6,42]){oval(xx,15,10,8,white);rim(ink,2)}
 }else if(pistol){
  plate(6,0,15,24,'#884634',4)
  plate(1,-10,42,17,navy,4);box(5,-8,34,6,steel,2);box(32,-8,7,12,gold)
  if(!p.auto){oval(10,13,12,9,white);rim(ink,3)}
 }else{
 poly([[-25,-9],[-4,-6],[15,-11],[23,9],[-7,7],[-24,15]],'#925536');rim(ink,4)
 plate(11,3,14,23,navy,4)
 plate(28,3,17,19,steel,4)
 plate(42,-7,38,14,'#495671',3)
 plate(69,-10,15,20,navy,4);box(75,-8,5,16,q)
 plate(-1,-13,57,26,grad(-13,13,'#677e99','#243454'),6,4)
 box(4,-9,47,4,'#afcee0',2);box(8,-2,32,5,q,2)
 for(let i=0;i<3;i++)line(41+i*4,-3,41+i*4,6,2,ink)
 plate(7,-24,29,10,navy,4);dot(32,-19,4,q)
 if(reload){
  const lift=sin(PI*ease((age-.29)/.39))
  plate(29,9+lift*19,15,22,navy,2,2);box(32,11+lift*19,9,4,gold)
 }
 if(!p.auto)for(let u of [8,46]){at(u===46?-10*reload:0,u===46?17*reload:0);oval(u,12,11,9,white);rim(ink,3);line(u+2,10,u+4,15,2,'#92a5bc');end()}
 if(style>=2){
  for(let j=0;j<style;j++)box(6+j*10,-10,6,7,q,2)
  if(style>=3){plate(49,-17,33,9,navy);box(53,-15,27,4,q)}
  if(style>=4){glow(33,-1,29,q+'88');star(33,-1,10,white,5)}
 }
 }
 if(combatOn())combatMuzzle(k,[pistol?42:84,118,107,77,76,72,91][k],age,pistol)
 else if(age>=0&&age<(pistol?.12:.076)){if(k)c.translate([0,30,9,-13,-14,-19,1][k],0);else if(pistol)c.translate(-45,0);glow(90,0,50,q+'a0');star(91,0,26-90*age,gold,8);star(91,0,14,white)}
 end()
 for(const e of events){
  let d=t-e.h+flight
  if(d<0||d>flight)continue
  const a=e.k===5?-.68:Math.atan2(e.Y-y-13*scale,e.X-x-9*scale),u=d/flight
  const dist=min((e.k?[0,119,100,76,76,70,91][e.k]:pistol?42:86)*scale,Math.hypot(e.X-x-9*scale,e.Y-y-13*scale)*.82)
  const sx=x+9*scale+dist*cos(a),sy=y+13*scale+dist*sin(a)
  if(e.k){spell(e.k,sx,sy,e.X,e.Y,u);continue}
  at(sx+(e.X-sx)*u,sy+(e.Y-sy)*u,1,a)
  let length=min(L.rush?34:66,Math.hypot(e.X-sx,e.Y-sy)*u)
  if(L.flow){c.scale(.76,.66);c.globalAlpha*=.91}
  tracer(q,length);end()
 }
 end()
}
const flight=.44
const tiers=['PISTOL','MACHINE GUN','TWIN BURST','NEON STORM','PLASMA RAIN','NOVA RUSH']
function tier(rank){return min(5,rank===0?0:1+Math.floor((rank-1)/3))}
function upgrade(rank){return tiers[tier(rank)]+'  +'+rank}
function flashCard(){
 if(L.flow)return
 if(!L.rush)return
 const s=L.sim,dt=t-s.split-1.05
 const retry=dt>=0
 const age=retry?dt:t-(L.arc?.k?2.1:0)
 if(age<0||age>2.15)return
 const who=retry?s.guest:L.add.join(' + ')||'TEAM'
 const rank=L.rank+Number(retry)
 const label=retry?upgrade(rank):L.arc?L.arc.desc[2]+'  /  '+tiers[tier(rank)]:tiers[tier(rank)]
 const fade=ease(age*7)*(1-ease((age-1.84)*3.3))
 at(640,125-15*(1-fade));c.globalAlpha=fade
 plate(-210,-31,420,62,navy,12)
 box(-204,-21,5,42,retry?mint:gold,2)
 text(who+(retry?'   •   RESCUE':'   •   ON DUTY'),0,-7,18,retry?mint:gold,384)
 text(label,0,20,23,white,386)
 end()
}
function fall(x,y,s,i,d,boss=false,fly=false){
 let duration=boss?1.92:1.32,ground=399
 if(d>=duration)return
 const u=d/duration,{k,dx,dy,angle:tumble,squash}=motion.down(u,i,fly,boss)
 const xx=x+dx,yy=y+(ground-y)*k+dy-17*s*k
 if(fly)oval(xx,398,22+15*k,6,'#19172955')
 if(fly){
  const pivot=53*s
  at(xx+pivot*k,yy-pivot*(1-k),1,tumble)
  c.translate(0,pivot)
 }else{at(xx,yy,1,tumble);c.scale(1,squash)}
 c.globalAlpha*=1-ease((u-.73)/.27)
 zombie(0,0,s,i,boss,true,fly)
 end()
 if(u>.53&&u<.92){
  at(xx,395);c.globalAlpha*=1-(u-.53)/.39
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

// A discrete queue for one wave. All clocks here are virtual seconds.
// Replays use the identical enemy list and change only the available support.
const reserves='AU NZ NO CL PT FI SE PL NL ES AR ZA IT CH PE CO IE AT GR BE CZ RO DK IS HU UA BG LT EE LV KE NG EG MA SA PK IL BD KH LA LK EC VE CU PA CR GE UY RS SK TN DZ ZM GH MN NP HT JO AL'.split(' ')
// One clock for actor motion, damage, repairs and sound. Each enemy exists once.
const missions=[
 ['WEST GATE','BRACE','HOLD IT!'],['PIER NINE','BARRICADE','BEHIND US!'],['SKY RELAY','REWIRE','LOOK UP!'],
 ['DIVE LOCK','PATCH','BUBBLES?'],['BLAST DOOR','WELD','IT CRACKED!'],['TURBINE','RESTART','NO POWER!'],
 ['RADAR','RESCAN','DECOYS!'],['BALLAST','DRAIN','GO UP!'],['WALKWAY','REBUILD','THE FLOOR!'],
 ['ANTENNA','DEFROST','FROZEN!'],['AIRLOCK','PURGE','MASKS ON!'],['SONAR','RELIGHT','I CAN’T SEE!'],
 ['RELAY','GROUND','TOO HOT!'],['OUTER GATE','SEAL','BOTH SIDES!'],['HEART CORE','SYNC','ONE MORE!']
]
function continuous(l,wave,start,unavailable){
 const k=l.arc?.k??l.i%15, span=25-start
 const guest=l.ally||reserves.find(id=>!unavailable.has(id))
 const side=k===0?-1:k%2?-1:1
 const lane=lanes(l).includes(chapters[k][3])?chapters[k][3]:lanes(l)[0]
 const beat=start+span*[.48,.62,.45,.34,.57,.45,.64,.48,.55,.39,.61,.52,.41,.65,.59][k]
 const repair=beat+2.8
 const counts=[0,0,0],index=[0,0,0]
 for(const u of wave)counts[u.pack]++
 const units=wave.map(u=>{
  const j=index[u.pack]++,n=counts[u.pack],z=(j+.2)/(n+.1)
  const f=[.015,.285,.61][u.pack]+[.232,.278,.39][u.pack]*(z-.066*sin(z*tau*2))
  const raw=start+span*f
  const h=k===14&&raw>beat-1.6&&raw<beat+.5?beat+.5+(raw-beat+1.6)*.41:raw
  const run=(1.5+R(u.i+k)*1.26)*(l.type==='runner'?.78:1)
  return {...u,h,spawn:max(start-1.1,h-run),at:h+.47+R(u.i*3)*1.34}
 })
 // A vanguard breaks through. The same actors stay in the room until driven out.
 const group=units.slice().sort((a,b)=>abs(a.h-beat)-abs(b.h-beat))
 const intercept=[2,6,8,12].includes(k)
 const hits=[],capacity=100
 let health=capacity
 const n=min(l.count-1,k<2?1:k===13?4:2+k%2)
 for(let j=0;j<n;j++){
  const u=group[j],hit=beat+j*.26
  Object.assign(u,{spawn:hit-(l.type==='runner'?1.92:2.79)-.14*j,at:hit,side:k===13&&j%2?-side:side,lane,pattern:-1,breach:j===0,h:beat+1.96+j*.34,strikes:[hit]})
  if(intercept){
   u.at=hit+.38;u.h=hit+.24+j*.18;u.breach=false;delete u.strikes
   continue
  }
  const cost=Math.round((47+3*(k%5))/n)
  hits.push({i:u.i,at:hit,cost,health:health-=cost})
 }
 if(united(l)){
  const crowd=units.filter(u=>!u.strikes&&u.h>beat-1.8).sort((a,b)=>a.h-b.h)
  crowd.forEach((u,i)=>{
   const old=u.h
   const dt=i< crowd.length-2 ? beat-1.8+2.31*i/max(1,crowd.length-2) : beat+1.02+.43*(i-crowd.length+2)
   u.h=dt;u.spawn+=dt-old;u.at+=dt-old
  })
 }
 for(const u of units){
  const variant=kit(l,u.lane,u.i,u.side)
  const gap=variant===2||variant===5?.56:variant===1?.42:variant===3?.29:l.rank===0?.37:max(.092,.19-l.rank*.008)
  const limit=u.strikes?1.1:min(1.35,.66+.048*k)
  u.shots=[u.h]
  for(let a=u.h-gap;a>max(u.spawn+flight+.17,u.h-limit);a-=gap)if(k!==14||a<beat-1.56||a>beat+.29)u.shots.unshift(a)
 }
 const run={units,hits,begin:start,stop:25,boost:0,lost:null,capacity,health,moves:reliefPlan(units,start,25)}
 return {failed:false,flow:true,intercept,start,guest,split:beat,restart:repair,rejected:0,tries:[run],side,lane,k}
}
function wound(){
 const s=L.sim,age=t-s.split
 const y=s.lane==='land'?348:s.lane==='air'?(L.layout.air?210:310):510
 const x=640+s.side*L.layout.half
 const fix=ease((age-1.65)/1.15)
 return {age,x,y,fix,loss:(1-fix)*ease(age/.42),...s}
}
function rupture(){
 const {x,y,age,loss,fix,side,k,lane,intercept}=wound()
 if(intercept){
  if(age<-.6||age>1.8)return
  at(x,y);c.scale(side,1);c.globalAlpha=ease((age+.6)*3)*ease((1.8-age)*2)
  for(let i=0;i<4;i++){
   const u=(age+.6+i*.25)%1
   oval(20+u*102,0,9+17*u,53+41*u,'#5afafa1d');rim('#8fffffaa',3)
  }
  end();return
 }
 if(age<0||age>3.35)return
 at(x,y);c.scale(-side,1);c.globalAlpha=loss
 const wide=min(197,L.layout.half-4)
 if(lane==='sea'){
  const tide=58*loss
  for(let j=0;j<wide;j+=4)box(j,41,4,-tide+4*sin(j*.08+7*t),'#0bc5e3a6')
  for(let j=0;j<18;j++){
   let u=(t*1.7+j*.173)%1
   line(0,9*sin(j*7),u*96,24*u*u-23*u+11*sin(j*7),2,'#a4faffb3')
   dot(u*98,24*u*u-23*u+11*sin(j*7),1+j%3,white)
  }
 }else if(lane==='air'){
  for(let i=0;i<6;i++)line(0,-20+i*8,56+6*sin(i+t*14),i*7-20+sin(i*9+t*23)*14,3,k===9?aqua:'#ffbd62')
  for(let d of [-1,1]){at(0,0,1,d*.58*loss);rod(0,0,0,d*42,10,steel);end()}
 }else{
  poly([[-5,-40],[20,-47],[57,-24],[39,-13],[67,9],[28,44],[-5,46]],'#0e1527');rim()
  for(let i=0;i<4;i++){at(5+i*13,46,1,.3*sin(i*7));plate(-11,-10,23,14,i%2?wood:steel);end()}
 }
 for(let d of [-1,1]){
  poly([[0,0],[16,8*d],[13,18*d],[39,26*d],[28,31*d],[73,44*d],[30,35*d],[34,28*d],[9,23*d]],'#e9f9fa')
  for(let j=0;j<6;j++){let u=(t*.95+j/6)%1;dot(17+u*(j*8+5),-u*74+9*d,4+10*u,lane==='sea'?'#9afaff5c':'#27334c80')}
 }
 for(let j=0;j<4;j++){dot(j*29,-39,5,hot);if(sin(14*t)>0)glow(j*29,-39,25,'#ff4319d9')}
 end()
 burst(x,y,age,lane==='sea'?aqua:gold,24,.7)
 if(age<.86&&k!==14)bubble(640+side*(L.layout.half-57),y-77,missions[k][2])
 if(fix>0&&fix<1){
  const a=y+48-96*fix
  line(x,a,x-side*88,a,4,mint);star(x,a,17,white,7);glow(x,a,49,mint+'b0')
 }
}
function pilot(){
 const state=wound(),{x,y,side,fix,k,lane,guest}=state
 const age=state.age+(state.intercept?2:0)
 if(age<.65||t>25.96)return
 const u=ease((age-.65)/1.02),v=ease((age-2.8)/1.05),out=ease(t-25)
 const px=x+side*(92+(1-u+out)*594+v*69)
 const py=y-75+sin(t*6)*5-(lane==='sea'?-127:102)*(1-u)-v*(lane==='sea'?-119:lane==='air'?4:116)-64*sin(PI*u)
 if(age>1.48&&age<2.9){
  for(let j of [-1,1])line(px,py+26,x,y+j*45*(1-fix),3,mint)
  glow(x,y,66,'#71fff8be')
 }
 if(v>0)for(const unit of attempt.units){
  if(unit.i%4||unit.side!==side||unit.h<t||unit.h>t+.44)continue
  const a=1-(unit.h-t)/.44
  const target=640+side*(advance(unit.h,unit,640+L.layout.half+50+28*(unit.i%4))-640)
  const iy=routeAt(unit.h,unit.i,unit.lane,unit)-(unit.lane==='sea'?0:58)
  const X=px+(target-px)*a,Y=py+(iy-py)*a-48*sin(PI*a)
  glow(X,Y,25,'#4ef6ffe0');dot(X,Y,6,white)
 }
 at(px,py,.94,.09*sin(5*t))
 if(lane==='sea'){dot(0,0,42,'#80fff12e');rim(aqua,3)}
 for(const d of [-1,1]){
  rod(d*20,21,d*43,5,7,steel);oval(d*43,3,8+13*abs(sin(t*24)),4,ink)
  plate(d*35-8,15,16,18,steel)
  poly([[d*35-7,34],[d*35,47+6*sin(t*41)],[d*35+7,34]],mint)
 }
 plate(-38,22,76,14,steel)
 CountryballEngine.drawCountryball(c,{x:0,groundY:29,radius:30,time:t,lookDir:-side,flagImg:flags[guest]?.im,emotion:'angry',fallbackColor:steel})
 plate(-22,-54,44,21,ink);txt(guest,0,-38,17,mint)
 end()
}
function flowStatus(){
 if(t<attempt.begin-.22||t>=26)return
 const {age,fix,guest,k}=wound(),hit=attempt.hits.findLast(h=>h.at<=t)
 const pct=Math.round(100-(100-(hit?.health??100))*(1-fix))
 const col=!L.sim.intercept&&age>=0&&age<1.6?hot:mint
 const label=L.sim.intercept&&age>=-1.35&&age<=2.8?guest+' / COVER':age<0?'HARBOR':age<1.4?missions[k][0]:age<2.8?guest+' / '+missions[k][1]:'HARBOR'
 plate(427,19,385,46,navy,12)
 text(label,517,49,19,col,157)
 box(610,37,120,9,steel,4);box(610,37,1.2*pct,9,col,4)
 txt(pct+'%',772,49,19,white)
 if(L.sim.intercept)return
 if(age>.68&&age<3.53){
  at(640,682);c.globalAlpha=ease((age-.68)*4)*ease((3.53-age)*4)
  plate(-170,-24,340,48,navy,12)
  text(guest+'   /   '+(age<1.6?'INBOUND':age<2.8?missions[k][1]:'ONLINE'),0,8,23,age<1.6?gold:mint,310);end()
 }
}
// The final heart uses a common animation, damage and sound timeline.
const rallyStart=21.32
function united(l){return l?.flow&&l.arc?.k===14&&!!l.boss}
function nova(x,y,d,size){
 if(d<0||d>.52)return
 const f=d/.52
 at(x,y,size*(.48+.65*ease(f*4)))
 c.globalAlpha*=1-ease(f)
 glow(0,0,105,'#ff6514ca')
 dot(0,0,18+96*f,'#ff990912');rim('#ffdc78',4*(1-f))
 for(let i=0;i<8;i++){
  const a=i*2.4,r=(18+48*f)*(.72+.45*R(i))
  const X=r*cos(a),Y=r*sin(a)-f*f*42
  dot(X,Y,21+9*f,f>.42?'#343240':'#ac3423')
  dot(X,Y+4,20*(1-f),'#ff6b16')
  dot(X,Y+7,14*(1-f),gold)
 }
 star(0,0,67*(1-f),gold,9);star(0,0,48*(1-f),white,8)
 end()
 burst(x,y,d*1.8,gold,14,size*.8)
}
function thunderDeck(age,after,finish,shells){
 for(let j=0;j<3;j++){
  const a=ease((age-.48-j*.07)/.38)
  if(!a)continue
  const x=866-50*(1-a),y=179+182*j+4*sin(t*5+j)
  const angle=Math.atan2(kingY(min(t,finish))+77-y,kingX(t)+46-x)
  let kick=0
  for(const e of shells){
   if(e.j!==j)continue
   const u=1+(t-e.h)/.23
   if(u<0||u>1)continue
   kick=max(kick,sin(PI*min(1,2*u)))
   const dx=e.X-x,dy=e.Y-y,b=Math.atan2(dy,dx)
   const D=Math.hypot(dx,dy)
   at(x,y,1,b)
   const pos=83+(D-83)*u
   line(max(81,pos-88),0,pos,0,16,'#ff561caa')
   line(max(81,pos-70),0,pos,0,7,gold)
   glow(pos,0,36,'#ff8e20dc');dot(pos,0,10,gold);dot(pos,0,6,white)
   end()
  }
  at(x,y,a)
  plate(-37,20,82,17,navy,6,3);box(-29,26,66,5,aqua)
  for(const i of [-1,1])poly([[i*25-7,38],[i*25+7,38],[i*25,50+5*sin(t*43)]],aqua)
  at(0,0,1,angle+.46*ease(after))
  at(-12*kick,0)
  plate(0,-13,78,26,steel,4,4)
  box(16,-9,51,6,'#b0ccdb')
  for(const k of [26,38,66,78])plate(k,-18,9,36,gold,2,3)
  plate(-24,-21,48,42,navy,8,3);dot(0,0,16,steel);rim(ink,3);star(0,0,13,gold)
  if(kick>.01){glow(89,0,54*kick,'#ff7819c0');star(92,0,36*kick,gold,7);star(92,0,23*kick,white,6)}
  end();end();end()
 }
 for(const e of shells)if(e.h<finish)nova(e.X,e.Y,t-e.h,.66)
}

function assemble(l){
 const ids=[...new Set([...l.crew,...stages.slice(0,l.i+1).map(s=>s.sim?.guest).filter(Boolean)])]
 const rows=ids.length<=30?5:Math.ceil(Math.sqrt(ids.length*.77))
 const cols=Math.ceil(ids.length/rows)
 const gap=min(121,731/cols),dy=min(103,531/rows),r=min(30,dy*.32,gap*.255)
 const actors=ids.map((id,i)=>{
  const row=i%rows,col=Math.floor(i/rows)
  const home=l.layout.stations.find(p=>l.crew[p.i]===id)
  const x=766-col*gap-abs(row-(rows-1)/2)*14
  const y=365+(row-(rows-1)/2)*dy
  const shots=[]
  for(let h=21.69+.015*(i%11)+.12*R(i);h<25.21;h+=.21-.109*ease((h-21.7)/3)+.037*R(i*31+shots.length)) shots.push(h)
  shots.push(25.32)
  return {id,i,row,x,y,r,home,k:[1,6,2,3,4,5][(row+col)%6],shots}
 })
 const hits=actors.flatMap(p=>p.shots.map((h,n)=>({h,n,i:p.i}))).sort((a,b)=>a.h-b.h)
 const finish=hits[hits.length-1].h
 const shells=[22.49,22.80,23.08,23.34,23.57,23.78,23.97,24.15,24.32,24.48,24.63,24.77,24.90,25.02,25.13,finish,finish,finish].map((h,i)=>{
  const j=i%3,final=h===finish
  return {j,h,X:kingX(h)+(final?46:[-87,80,-44,93,18,-82][i%6]),Y:kingY(h,l)+(final?77:[-35,11,68,-49,86,29][i%6])}
 })
 return {actors,hits,finish,shells}
}
function finishAt(l){return l.rally?.finish??25}
function fallTime(l){return t-finishAt(l)}
function formation(){
 const {actors,hits,finish}=L.rally
 const age=t-rallyStart,after=t-finish
 const speed=.253
 const A=actors.map(p=>{
  const a=ease((age-.018*(p.i%11))/.86)
  const origin=p.home?.x??(p.id===L.sim.guest?984:-60)
  const height=p.home?.y??(p.id===L.sim.guest?596:p.y)
  const x=origin+(p.x-origin)*a
  const y=height+(p.y-height)*a-36*sin(a*PI)+sin(t*4+p.i)*3*a
  return {...p,x,y,a}
 })
 // Draw all trails behind the lineup, then faces and handheld props.
 for(const p of A){
  for(let n=0;n<p.shots.length;n++){
   const h=p.shots[n],u=1+(t-h)/speed
   if(u<0||u>1)continue
   const final=h===finish
   const X=kingX(h)+46+(final?7:39)*sin(p.i*6.65+n),Y=kingY(h)+77+(final?7:38)*cos(p.i*3.02+n)
   const x=p.x+p.r*1.25,y=p.y+10
   const v=final?u:u*u*.36+u*.64
   const a=x+(X-x)*v,b=y+(Y-y)*v-sin(v*PI)*(p.k===5?69:12)
   const q=final?gold:kitColors[p.k]
   at(a,b,1,Math.atan2(Y-y,X-x))
   if(combatOn()&&p.k!==5&&!final){
    end();spell(p.k,x,y,X,Y,v);continue
   }
   line(final?-86:-45,0,0,0,final?7:5,q)
   line(final?-72:-24,0,0,0,2,white)
   dot(0,0,final?6:4,white)
   end()
  }
 }
 for(const p of A){
  const {id,x,y,r,k,a}=p
  const dt=t-(p.shots.findLast(h=>h<=t+speed)??-5)+speed
  const flash=dt>=0&&dt<.078
  const kick=motion.impulse(dt,.145)
  const q=kitColors[k]
  at(x,y,r/30)
  plate(-37,26,74,9,steel,4,2)
  for(const d of [-1,1]){
   plate(d*24-8,32,16,6,navy,2,1)
   poly([[d*24-5,38],[d*24+5,38],[d*24,47+6*sin(25*t+p.i)]],aqua)
  }
  CountryballEngine.drawCountryball(c,{x:-3*kick,groundY:30,radius:30,time:t,lookDir:1,emotion:after>.53?'happy':'angry',flagImg:flags[id]?.im,fallbackColor:steel})
  plate(-16,-45,32,17,navy,5,1);txt(id,0,-32,14,white)
  at(7-6*kick,13,.58,Math.atan2(kingY(min(t,finish))+77-y,kingX(t)+46-x)*a+.46*ease(after-.1))
  rig(k,kick)
  for(const d of [7,43]){dot(d,12,10,white);rim(ink,2)}
  if(combatOn())combatMuzzle(k,[0,120,105,76,79,72,92][k],dt)
  else if(flash){const n=[0,120,105,76,79,72,92][k];star(n,0,22,q,7);star(n,0,12,white,6)}
  end();end()
 }
 thunderDeck(age,after,finish,L.rally.shells)
 const landed=hits.filter(hit=>hit.h<=t).length
 const x=kingX(min(t,finish))+46,y=kingY(min(t,finish))+77
 if(after<0&&landed){
  glow(x,y,44+sin(t*44)*12,'#ffbf3499')
  for(let j=0;j<6;j++){const a=t*21+j*1.047;line(x+21*cos(a),y+21*sin(a),x+34*cos(a),y+34*sin(a),2,gold)}
 }
 if(after>=0){
  for(let j=0;j<9;j++)nova(x+[0,-115,49,-73,-152,16,-62,56,-100][j],y+[0,-88,-103,-154,25,42,99,126,180][j],after-.089*j,j===0?1.75:1.21)
  for(let j=0;j<3;j++)burst(x-43*j,y-j*68,after-.11*j,j===1?hot:gold,28,1.43)
  at(0,0);c.globalAlpha=.21*(1-ease(after/.15));box(0,0,1280,720,white);end()
  for(let j=0;j<22;j++){
   at(x+sin(j*6.7)*after*219,y-after*(160+137*R(j))+390*after*after,1,j+after*7)
   poly([[-9,-5],[11,-4],[0,10]],j%2?gold:hot);rim(ink,2);end()
  }
 }
}
function rallyHUD(){
 const {actors,hits,finish}=L.rally
 const hp=(hits.filter(h=>h.h>t).length+12*L.rally.shells.filter(h=>h.h>t).length)/(hits.length+12*L.rally.shells.length)
 const n=actors.length
 const label=t<22.24?'ALL HANDS ON DECK':t<24.5?n+' COUNTRIES  /  FULL POWER':t<finish?'FINAL VOLLEY':'HEART SHATTERED'
 plate(411,20,568,58,navy,10)
 text(label,695,51,24,t<finish?gold:mint,524)
 box(434,59,522,9,steel,4)
 if(hp)box(434,59,522*hp,9,hot,4)
}

function kingBeat(l){return l.sim.split}
function kingX(u){return 1116+420*(1-ease((u-10.2)/2.8))-52*ease((u-18.6)/2.5)+12*sin(2*u)}
function kingY(u,l=L){
 const h=u-kingBeat(l)
 return 338+9*sin(u*2.8)+121*ease((h+1.62)/.89)-176*ease((h-.1)/.92)+510*ease((u-finishAt(l))/1.34)
}
function leviathan(fire){
 if(t<10.2)return
 const age=t-kingBeat(L),reborn=ease((age-.07)/.64),dead=ease(fallTime(L)/.54)
 const x=kingX(t),y=kingY(t),q=reborn>.45?'#ff5942':'#64fff6'
 const shell=grad(-110,138,'#175980','#1e355b','#0b233e')
 const sleep=ease((age+1.64)/.88)*(1-reborn)
 const hits=heartShots(L)
 for(let j=0;j<hits.length;j++){
  const h=hits[j]
  fire(1,j%2?'land':'air',kingX(h)+(h>kingBeat(L)?44:-44),kingY(h)+63,h,j,true)
  if(t>=h&&t-h<.25)burst(x+(h>kingBeat(L)?44:-44),y+63,t-h,gold,6,.32)
 }
 if(t>=finishAt(L))kills++
 if(t>finishAt(L)+1.46)return
 // Fins, segmented arms, eyes and two independent heart chambers.
 for(let i=0;i<6;i++){
  const d=i%2?1:-1
  const len=[156,134,127,110,147,144][i],dir=i<2?1:-1
  let a=x+d*19,b=y+48
  for(let j=1;j<=14;j++){
   const v=j/14,px=x+d*(v*len+32*sin(v*4+t*3+i)*v+24)
   const py=y+46+v*(dir*110+50*i+56*sin(t*2+i+v*4))-sin(v*PI)*39
   rod(a,b,px,py,31-26*v,i%3?'#136584':'#2e8cab')
   if(j%2)dot(px,py,6-4*v,q)
   a=px;b=py
  }
 }
 at(x,y,.94+.24*reborn,.056*sin(t*3)-.42*sleep+.68*dead)
 for(let d of [-1,1]){
  for(let j=0;j<4;j++){
   at(d*71,-49+j*25,1,.07*sin(5*t+j))
   poly([[0,-28],[d*(65-j*5),-46],[d*33,0],[d*43,18],[0,29]],'#0a8ea0');rim(ink,5)
   line(0,-11,d*42,-27,4,q);end()
  }
 }
 oval(0,-7,99,104,shell);rim(ink,7)
 oval(-7,-38,83,61,'#238095');rim()
 for(let d of [-1,1]){
  at(d*39,-34,1,-d*.32)
  oval(0,0,36,25,ink)
  if(sleep+dead<.91){
   const open=1-sleep-dead
   glow(0,0,46,q+'96');oval(0,0,26,17*open,q)
   oval(-6,0,6,15*open,ink);dot(-11,-7,4,white)
  }else line(-19,0,19,0,4,steel)
  end()
  poly([[0,-58],[d*83,-98],[d*76,-71],[0,-38]],'#468eb1');rim(ink,5)
 }
 const bite=11+10*sin(t*6)+17*reborn
 oval(-7,7,57,bite+5,ink)
 for(let j=-3;j<=3;j++){
  let a=j*13-7,b=5-bite*(1-j*j*.05)
  poly([[a-6,b],[a+5,b],[a-2,b+9+(abs(j)===3?9:0)]],white)
 }
 at(100*dead,-96-5*sin(t*4)+41*sleep-203*dead,1,.09-.45*sleep+dead*2.6)
 poly([[-65,9],[-83,-56],[-37,-30],[-4,-80],[32,-30],[75,-58],[62,8]],'#eba434');rim(ink,6)
 plate(-68,-9,134,24,gold,6,5)
 for(let j of [-44,0,44]){dot(j,3,j?6:14,ink);dot(j,3,j?4:10,q)}
 star(-4,-58,11,white);end()
 for(let d of [-1,1]){
  const bright=(d<0?1-ease((age+1.63)*3):reborn)*(1-dead)
  at(d*39,66,1+bright*.12*sin(t*11))
  dot(0,0,34,'#081830');rim('#477790',5)
  if(bright>.025){
   glow(0,0,61,q+'ac');c.globalAlpha=bright
   poly([[-23,-6],[-14,-17],[-6,-17],[0,-10],[8,-17],[16,-17],[23,-6],[19,5],[0,21],[-18,5]],q);rim(white,2)
   line(-12,-8,-7,-10,4,white)
  }else{line(-13,-9,4,-1,4,steel);line(4,-1,-2,6,4,steel);line(-2,6,12,14,4,steel)}
  end()
 }
 end()
 for(let j=0;j<24;j++){
  let u=(t*1.5+j*.171)%1,xx=x+(R(j*5)-.5)*325
  oval(xx,431+7*sin(j+t*5),9+15*R(j+2),4,'#c3fffdac')
  if(age<1.8&&age>0||t>24.9)dot(xx,435-sin(PI*u)*105*R(j),6*(1-u),white)
 }
 if(age>0&&age<.85)burst(x,y,age,hot,33,1.32)
 if(t>=finishAt(L))for(let j=-1;j<=1;j++)burst(x+j*45,255+54*j,fallTime(L)-.12*(j+1),gold,24,1.5)
 if(inHook||t>=25||t<11.6||L.rally&&t>=rallyStart)return
 const revive=age>=.08
 const phase=hits.filter(h=>(h>kingBeat(L))===revive)
 const hp=L.rally&&revive?1:1-phase.filter(h=>t>=h).length/phase.length
 plate(835,19,170,53,navy,10)
 text(sleep>.76?'NO PULSE':revive?'SEA KING  /  II':'SEA KING  /  I',920,42,17,sleep>.76?steel:white)
 box(847,52,146,8,steel,3);if(hp)box(847,52,146*hp,8,q,3)
}
function heartShots(l){
 const b=kingBeat(l)
 if(l.rally)return Array.from({length:10},(_,i)=>12.9+(b-1.62-12.9)*i/9)
 return Array.from({length:22},(_,i)=>i<10?12.9+(b-1.62-12.9)*i/9:b+1.15+(25-b-1.15)*(i-10)/11)
}
function currents(){
 // Foreground reef silhouettes, drifting schools and light behind the observation decks.
 for(const d of [-1,1]){
  at(d===1?0:1280,720);c.scale(d,1)
  for(let i=0;i<13;i++){
   const x=i*26,y=-12-39*R(i*3),q=i%3?'#0b4a60':'#116375'
   for(let j=-1;j<=1;j++){
    const a=x+9*j+5*sin(t*1.2+i),b=y-15*R(i+j)
    line(x,0,a,b,6,q);line(a,b,a+8*j,b-13,5,q)
    if(i%3===0)dot(a+8*j,b-13,3,'#60ffe48a')
   }
   oval(x,-2,30,13+9*R(i),'#05263b')
  }
  for(let i=0;i<9;i++){
   const x=(t*21+i*24+L.i*142)%580-100
   const y=-91-44*R(i)-8*sin(i+t*2)
   at(x,y,.75+R(i)*.56,.08*sin(t*4+i))
   oval(0,0,10,4,'#032c46');poly([[6,0],[16,4],[16,-5]],'#032c46');dot(-6,-1,1,aqua);end()
  }
  end()
 }
 if(!L.i||L.i===5||L.i===11||L.i===13){
  const u=(t-3)/22
  at(1520-1770*u,579+27*sin(t*.86),.63+.25*ease(L.i*.1),.08*sin(t))
  c.globalAlpha=.42
  oval(0,0,166,42,'#03182d')
  poly([[118,0],[234,-65],[196,0],[223,50]],'#03182d')
  for(let i=-2;i<4;i++)poly([[i*33-32,-15],[i*33+12,-61+4*i],[i*33+2,0]],'#03182d')
  dot(-111,-6,7,hot);glow(-111,-6,25,'#ff6847ab');end()
 }
}
function shipyard(x,y,w,h,sub){
 const grade=baseGrade(),wooden=grade<3
 const tone=sub?'#67ffff':wooden?'#f8c780':'#f4b742'
 for(let side of [-1,1]){
  at(640+side*(w/2-8),y+1)
  c.scale(-side,1)
  if(wooden){
   for(let j=0;j<5;j++){
    plate(-8,j*20,14,19,j%2?'#965031':'#b06d39',2,1.4)
    dot(-3,6+j*20,1.8,ink)
   }
   for(let j=0;j<3;j++)line(j*4+6,1,j*4+13,8,2,'#fbd387')
  }else{
   rod(4,5,4,h-9,5,sub?'#1a7993':'#778b9f')
   line(2,12,2,h-12,1,'#cff6ff')
   for(let b of [8,h-18]){
    plate(-13,b-4,27,14,'#385265',2,2)
    for(let k=0;k<3;k++)line(-10+k*7,b+4,-7+k*7,b,3,tone)
   }
   for(let i=0;i<3;i++){
    plate(-8,25+i*16,10,13,ink,2,1)
    box(-6,27+i*16,6,9,tone)
   }
  }
  const len=w/2-34
  for(let k=0;k<len-13;k+=18){
   box(k+10,h-9,16,4,wooden?'#ca7540':steel)
   dot(k+12,h-7,1.3,'#cce2ed')
  }
  for(let j=16;j<len;j+=47){
   line(j,9,j+3,19,3,ink)
   box(j-4,11,15,5,'#d9dccc',2)
  }
  end()
 }
}
function rigging(top,w){
 const stage=baseGrade()
 for(let d of [-1,1]){
  at(640,top);c.scale(d,1)
  for(let j=0;j<w/2-5;j+=26){
   plate(j,0,25,11,stage<3?'#804626':'#304a65',1,1)
   box(j+1,1,22,3,stage<3?'#ffbf76':'#95c9e1')
   dot(j+6,7,1.6,'#cbdae3')
  }
  if(stage>=5){
   let a=w/2-9
   rod(37,-46,66,-5,6,steel)
   for(let j=0;j<6;j++)line(40+j*3,-39+j*6,35+j*3,-38+j*6,2,ink)
   if(stage>=9){
    for(let j=0;j<5;j++){
     const x=a-j*22
     line(x,-5,x-8,-17,4,steel)
     line(x-8,-17,x-20,-5,4,steel)
     dot(x-8,-17,3,mint)
    }
   }
  }
  end()
 }
 for(let j=-2;j<=2;j++)line(640+j*10,top-60,640+j*17,top-74+abs(j)*6,2,'#7c3427')
 for(let d of [-1,1])rod(640+31*d,top-56,640+31*d,top-4,4,'#ba965a')
 if(stage>=6){
  for(let j=0;j<6;j++)box(612+10*j,top-11,7,6,j%2?gold:steel)
  for(let d of [-1,1]){dot(640+d*37,top-59,4,hot);glow(640+d*37,top-59,16,'#ff7555aa')}
 }
}

function simulate(l,unavailable){
 const g=l.groups
 const start=l.arc?l.arc.finish+1.22:1
 const strength=1+.17*l.rooms+.19*l.crew.length+.085*(g.gate.length+g.sea.length+g.roof.length)
 const hull=74+5*l.rooms+3*l.crew.length+11*g.repair.length+4*g.medic.length
 const armor={runner:1.18,sailor:1,armor:1.38,wing:1.14}[l.type]
 const twist=turnOf(l)
 const cut1=Math.max(1,Math.floor(l.count*(twist?twist[3]:.16+.16*R(l.i+4))))
 const finale=l.i>=10&&l.rush
 const cut2=Math.max(cut1+1,Math.floor(l.count*(twist?twist[4]:finale?.44+.04*R(l.i):.55+.22*R(l.i+9))))
 const wave=Array.from({length:l.count},(_,i)=>{
  const fs=lanes(l),pack=i<cut1?0:i<cut2?1:2
  const lo=[0,cut1,cut2][pack],hi=[cut1,cut2,l.count][pack]
  const slot=i-lo
  const surge=finale&&pack===2
  const motif=twist?l.arc.k:-1
  const order=twist?.[6]
  const swap=turnPack(motif)
  const type=({L:'land',A:'air',S:'sea'})[order?.[pack===swap?2:pack===2?swap:pack]]
  const special=motif>=0&&pack===turnPack(motif)&&fs.includes(type)
  const lane=twist&&fs.includes(type)&&!(surge&&(motif===14||slot%4===3))?type:fs[(l.i+pack+(surge?Math.floor(slot/3):slot%4===3?1:0))%fs.length]
  const side=motif===1?(pack===2?-1:1):motif===4&&special?(slot%2?-1:1):motif===13&&special?(slot%2?-1:1):(l.i+pack+(surge?Math.floor(slot/5):slot%6===5?1:0))%2?1:-1
  const guard=g[{sea:'sea',air:'roof',land:'gate'}[lane]].length
  const u=slot/max(1,hi-lo-1),end=twist?twist[5]:surge?6.45:8.8
  const curve=motif%3===0?u*u:motif%3===1?Math.sqrt(u):u
  const arrival=twist?[0,end*.45,end][pack]+[end*.31,end*.34,12-end][pack]*curve:[0,3.4+.65*R(l.i*3),end][pack]+[1.55,2.35,surge?5.5:3.1][pack]*u
  const work=(surge?1.32:1)*(l.rush?1.55+.035*l.i:1)*armor*(guard?1:1.13)*(l.boss?1.08:1)
  return {i,lane,side,pack,arrival,work,pattern:special&&lane===type?motif:-1}
 })
 if(l.flow)return continuous(l,wave,start,unavailable)
 function fight(boost,pressure=1){
  let free=0,health=hull+boost*42,capacity=health
  const hits=[],units=[]
  for(const enemy of wave){
   const {arrival,i,work}=enemy
   const row={land:0,air:1,sea:2}[enemy.lane]
   const nearby=units.filter(u=>u.lane===enemy.lane&&u.end>arrival-.4)
   const extra=nearby.some(u=>u.side!==enemy.side)?1:0
   const helped=l.layout.rows[row].length>=2+extra&&nearby.filter(u=>u.side===enemy.side).length>=1+extra
   const duration=(helped?.78:1)*work*1.32*pressure/(strength+boost*(l.rush?7:3.9))
   const end=Math.max(free,arrival)+duration
   free=end
   const contact=arrival+(l.type==='runner'?1.32:1.65)+.08*g.scout.length
   for(let x=contact;x<Math.min(19,end);x+=.84){
    hits.push({x,i,cost:Math.ceil(10*work/(1+.65*boost))})
   }
   units.push({...enemy,contact,end})
  }
  // Damage comes only from a living attacker at the wall.
  hits.sort((a,b)=>a.x-b.x)
  const history=[]
  let lost=null
  for(const h of hits){
   health=Math.max(0,health-h.cost)
   history.push({...h,health})
   if(!health){lost=h.x;break}
  }
  return {capacity,health,lost,history,units,boost,finish:lost??free}
 }
 let first=fight(0)
 // In the comeback preset, increase resistance until this same wave breaks through.
 if(l.rush)for(let p=1.35;first.lost===null&&p<500;p*=1.35)first=fight(0,p)
 if(l.rush&&first.lost===null)throw Error('Không thể tạo lượt thua ở cấp '+(l.i+1))
 if(l.simulation==='off')return null
 const failed=first.lost!==null
 let rescue=null,guest=null
 if(failed){
  const pool=reserves.filter(c=>!unavailable.has(c));guest=l.ally||pool[l.i%pool.length]||reserves.find(c=>!l.crew.includes(c))
  // Extra crews bring a shield and more energy. Compute the result again,
  // rather than assigning a victory or deleting enemies from the retry.
  for(let boost=1;boost<=(l.rush?32:6);boost++){
   rescue=fight(boost)
   if(rescue.lost===null)break
  }
  if(rescue.lost!==null)throw Error('Đội cứu viện không đủ sức ở cấp '+(l.i+1))
 }
 const split=start+(25-start)*(twist?[.35,.27,.31,.29,.36,.32,.26,.33,.29,.34,.28,.31,.3,.25,.26][l.arc.k]:.32)
 const restart=split+Math.min(3.6,(25-start)*.22)
 function schedule(attempt,begin,stop){
  const lead=l.rush?1.62:.82
  // Make the first breach readable even when several contacts are nearly simultaneous.
  const lastHit=attempt.lost==null?stop:stop-.23
  const origin=begin+lead,firstHit=attempt.history[0]?.x
  const stretch=attempt.lost!=null&&firstHit<attempt.finish
  const pivot=stretch?origin+(lastHit-origin)*min(.49,firstHit/attempt.finish):lastHit
  const time=x=>stretch?(x<firstHit?origin+(pivot-origin)*x/firstHit:
   pivot+(lastHit-pivot)*(x-firstHit)/(attempt.finish-firstHit)):origin+(lastHit-origin)*x/max(.01,attempt.finish)
  const units=attempt.units.map(u=>({...u,pattern:attempt.boost?u.pattern:-1,spawn:time(u.arrival)-.74,at:time(u.contact),
   h:u.end<=attempt.finish?time(u.end):Infinity}))
  if(l.rush){
   const rank=l.rank+Number(attempt.boost>0)
   const gap=rank===0?.35:max(.061,.124-.005*rank)
   for(const u of units){
    u.spawn=time(u.arrival)-1.56
    if(Number.isFinite(u.h)){
     const reach=.56+.27*R(u.i*7+l.i)
     u.at=min(u.at,u.spawn+(u.h-u.spawn)/reach)
    }
    const last=min(u.h,stop-.02)
    const first=max(u.spawn+flight+.03,last-(finale&&u.pack===2?1.98:rank?1.16:1.42))
    u.shots=[]
    if(u.spawn>=stop)continue
    for(let at=last-gap;at>first;at-=gap)u.shots.unshift(at)
    if(Number.isFinite(u.h))u.shots.push(u.h)
    else if(last>first)u.shots.push(last)
   }
  }
  const hits=attempt.history.map(h=>({...h,at:time(h.x)}))
  for(const hit of hits){
   const unit=units[hit.i]
   ;(unit.strikes??=[]).push(hit.at)
  }
  return {...attempt,begin,stop,units,hits,moves:reliefPlan(units,begin,stop)}
 }
 const tries=[schedule(first,start,failed?split:25)]
 if(failed)tries.push(schedule(rescue,restart,25))
 return {failed,guest,split,restart,tries,start}
}
let attempt=null,ruin=false
function stateAt(l,time){
 const s=l.sim
 if(!s)return {run:null,ruin:false}
 return {run:s.tries[s.failed&&time>=s.restart?1:0],ruin:s.failed&&time>=s.split&&time<s.restart}
}
function guestUnit(){
 if(L.flow)return pilot()
 const s=L.sim
 if(!s?.failed)return
 const since=t-s.split
 if(since<1.1||t>=26)return
 const u=ease((since-1.1)/1.35)
 const style=L.episode?[0,1,2,3,0,3,2,1,0,2,1,3,2,1,0][L.episode.k]:0
 const right=style===1
 const x=right?1335-u*242:style>=2?176:-55+u*242
 const y=(style===3?544+235*(1-u):style===2?149-215*(1-u):149)+6*sin(t*5)-18*sin(u*PI)
 const f=flags[s.guest]
 if(ruin&&since>1.27){
  const push=ease((since-1.42)/(s.restart-s.split-1.56))
  const alpha=ease((since-1.27)*6)*(1-ease(push*1.8))
  c.save();c.globalAlpha=alpha
  for(const side of [-1,1]){
   const edge=640+side*(L.layout.half+750*push)
   line(x,y,edge,369,9,'#47ffdf88');line(x,y,edge,369,3,mint)
   glow(edge,369,78,'#6cffeccc')
  }
  c.restore()
 }
 at(x+(right?270:-270)*ease(t-25),y)
 if(style===3){
  oval(0,0,55,41,'#6affff33');rim(mint,3)
  for(let i=0;i<6;i++)dot(-51+sin(t*6+i)*14,-(t*62+i*14)%90,3+i*.48,'#8feeff9c')
 }
 if(style===2&&since<2.9){
  for(let d of [-1,1])line(d*27,-5,d*53,-64,2,white)
  poly([[-57,-64],[-38,-87],[0,-96],[38,-87],[57,-64]],gold);rim()
 }
 for(let d of [-1,1]){
  rod(d*27,28,d*56,12,6,steel)
  oval(d*56,8,13+12*abs(sin(t*30)),4,ink)
  dot(d*56,12,5,mint)
 }
 plate(-45,23,90,16,steel,6)
 box(-29,28,58,4,mint)
 glow(0,0,70,'#50ffe978')
 CountryballEngine.drawCountryball(c,{x:0,groundY:30,radius:31,time:t,lookDir:right?-1:1,flagImg:f?.ok?f.im:null,emotion:'angry',fallbackColor:'#497df0'})
 plate(-50,-55,100,23,navy,7);txt(s.guest+'  RESCUE',0,-38,16,mint)
 end()
 if(!ruin&&t<25){
  const w=L.layout.half
  for(const side of [-1,1]){
   const x=640+side*(w+42)
   const k=(t-s.restart)*2%1
   line(x,200,x,395,6,'#64fff16b')
   dot(x,195+195*k,6,mint)
   dot(x,392-190*k,4,white)
   if(L.layout.water)line(x,466,x,593,5,'#64fff16b')
  }
  for(const e of attempt.units){
   if(e.i%3!==0||t<e.h-.39||t>e.h)continue
   const phase=1-(e.h-t)/.39,side=e.side
   const pos=640+side*(advance(e.h,e,640+w+50+28*(e.i%4))-640)
   const yy=routeAt(e.h,e.i,e.lane,e)-(e.lane==='sea'?0:70*(.78+.19*R(e.i)))
   const px=x+(pos-x)*phase,py=y+34+(yy-y-34)*phase-52*sin(phase*PI)
   glow(px,py,31,'#74fff6cc');star(px,py,13,mint);dot(px,py,5,white)
  }
 }
 if(!ruin&&t<s.restart+2.2){
  const a=1-ease((t-s.restart)/2.2)
  at(x,y+38);c.globalAlpha=a
  poly([[0,0],[640-x-85,283-y],[640-x+85,283-y]],'#57fff349')
  for(let i=0;i<5;i++){
   const k=(i/5+t*1.4)%1
   dot((640-x)*k,(283-y)*k,5,mint)
  }
  end()
 }
}
function wreckage(){
 const {split,restart}=L.sim
 const u=t-split,drop=ease(u/.93),rise=ease((t-restart+1.25)/1.25),half=L.layout.half
 // Render the current building as separate falling sections, keeping its actual geometry.
 const floor=401
 if(rise<1){
  const debris=surface('debris',L.i+'-'+t,()=>harbor('structure'))
  const w=(half+22)*.4
  for(let j=-2;j<=2;j++){
   const x=640+j*w
   at(x,floor+drop*(4+8*R(j+4)),1,drop*(j*.28+.12))
   c.scale(1,1-drop*.72);c.translate(-x,-floor)
   c.globalAlpha=1-rise
   c.beginPath();c.rect(x-w/2-1,80,w+2,606);c.clip()
   c.drawImage(debris,0,0,1280,720);end()
  }
 }
 battle()
 for(let i=0;i<44;i++){
  let v=Math.max(0,u-.006*i),x=640+(R(i*7)-.5)*half*2.6
  if(v<1.5){
   at(x+sin(i)*105*v,294-v*(105+R(i)*180)+280*v*v,1,i+v*6)
   plate(-10,-5,23,13,i%3?steel:wood,2,2);end()
  }
  at(x,395-((i*23+u*88)%195));c.globalAlpha=(1-rise)*.44;dot(0,0,13+R(i)*29,i%2?'#282a3a':'#484357');end()
 }
 for(let j=-1;j<=1;j++)burst(640+half*.72*j,345,u-.11*(j+1),gold,26,1.5)
 if(rise>0){
  const roof=401-rise*312,bed=401+rise*278
  c.save();c.beginPath();c.rect(0,roof,1280,bed-roof);c.clip()
  harbor('structure');installed();c.restore()
  for(const y of L.layout.water?[roof,bed]:[roof]){
   line(640-half,y,640+half,y,4,mint)
   for(const d of [-1,1]){
    const a=640+d*half
    plate(a-17,y-8,34,16,gold);star(a,y,13+5*sin(t*55),white,6)
   }
  }
 }
}
function hullOverlay(){
 if(L.flow&&attempt&&t>=attempt.begin-.22)return flowStatus()
 const ext=expansion()
 if(ext){
  const n=ext.impact.filter(at=>ext.time>=at).length
  const f=1-n/3*(1-ext.build)
  plate(397,15,298,41,navy,11)
  txt(ext.air?'ROOF':'PIER',432,41,16,white)
  box(465,30,151,11,steel,5)
  if(f>0)box(465,30,151*f,11,ext.build>0?mint:f<.5?hot:gold,5)
  txt(Math.round(100*f)+'%',655,42,21,white)
  return
 }
 const h=handoff()
 if(h&&h.k>=4&&h.damage>0){
  const q=h.restore>=1?mint:h.age>=2.1?gold:hot
  const label=h.restore>=1?L.crew[L.arc.id]+'  /  '+(h.lane==='air'?'ROOF':h.lane==='land'?'GATE':'HULL')+' ONLINE':consequences[h.k][0]
  plate(448,18,384,52,navy,11)
  txt(label,640,47,22,q)
  box(471,55,338,5,steel)
  box(471,55,338*(1-h.loss),5,q)
  return
 }
 if(!attempt)return
 const s=L.sim,boosted=!!attempt.boost
 const event=attempt.hits.findLast(e=>e.at<=t)
 const hp=ruin?Math.round(attempt.capacity*ease((t-s.restart+1.25)/1.25)):(event?.health??attempt.capacity)
 const frac=hp/attempt.capacity,q=frac>.5?mint:frac>.23?gold:hot
 if(event&&!ruin){
  for(const hit of attempt.hits){
   if(hit.at>t)break
   const unit=attempt.units[hit.i],x=640+unit.side*L.layout.half,y=unit.lane==='air'?(L.layout.air?205:290):unit.lane==='sea'?513:349
   at(x,y+(unit.i%3-1)*13);c.scale(-unit.side,1)
   for(let j=0;j<3;j++)line(j*8,j%2?8:-6,(j+1)*8,j%2?-6:8,3,ink)
   if(t-hit.at<.29){glow(0,0,52,'#ff6438cc');star(0,0,22*(1-ease((t-hit.at)/.29)),gold,8)}
   end()
  }
 }
 if(event&&t-event.at<.25&&!ruin){
  const d=t-event.at
  const a=event.i<0?(L.boss==='reef'?-1:1):attempt.units[event.i].side
  const lane=attempt.units[event.i]?.lane
  burst(640+a*L.layout.half,lane==='sea'?513:lane==='air'?(L.layout.air?205:290):349,d,hot,7,.52)
 }
 if(t<2.6||t>=26)return
 plate(397,15,298,41,navy,11)
 txt(ruin&&hp?'FIX':'BASE',432,41,16,white);box(465,30,151,11,steel,5)
 if(hp)box(465,30,151*frac,11,q,5)
 txt(Math.ceil(100*frac)+'%',655,42,21,q)
 if(ruin){
  const rescue=t-s.split>1.1
  if(rescue&&L.rush){
   const label=hp?'REBUILDING':t-s.split>1.42?'PUSHBACK':'RESCUE'
   plate(520,636,240,46,navy,11);txt(label,640,667,23,mint)
   return
  }
  const label=rescue?s.guest+'  •  REBUILDING':'BASE DOWN'
  plate(429,591,422,94,navy,14);txt(label,640,632,36,rescue?mint:hot)
  txt('LEVEL '+(L.i+1)+'   /   BREACH',640,664,22,white)
 }else if(boosted&&t<s.restart+1.85){
  plate(431,660,418,51,navy,10);txt('TRY 2   +   '+s.guest+'   /   '+L.count+' ZOMBIES',640,695,24,mint)
 }else if(t>=25&&t<26){
  plate(490,661,300,46,navy,9);txt(boosted?'SAVED BY '+s.guest:'WAVE CLEARED',640,692,23,mint)
 }
}

function install(data,which=0){
 if(data?.version!==1||!Array.isArray(data.levels)||data.levels.length<1||data.levels.length>50)throw Error('Cần JSON Survival version 1 với 1–50 cấp.')
 let start=0,crew=[],down=0
 const next=data.levels.map((l,i)=>{
  const valid=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b
  if(!l||typeof l.name!=='string'||!l.name.trim()||l.name.length>24||!valid(l.sec,4,90)||!valid(l.count,3,80)||!valid(l.rooms,0,9)||!['runner','sailor','wing','armor'].includes(l.type)||!['','reef','captain'].includes(l.boss))throw Error('Kiểm tra tên, thời lượng, phòng, zombie và boss ở cấp '+(i+1))
  if(!Array.isArray(l.add)||l.add.some(x=>typeof x!=='string'||!/^[A-Z]{2}$/.test(x)))throw Error('Mã nước ở cấp '+(i+1)+' phải có hai chữ in hoa.')
  crew=crew.concat(l.add)
  if(!crew.length||crew.length>50||new Set(crew).size!==crew.length)throw Error('Cần 1–50 nước, không trùng mã. Kiểm tra cấp '+(i+1))
  if(l.front!==undefined&&!['auto','mixed','land','air','sea'].includes(l.front))throw Error('Mặt trận không hợp lệ ở cấp '+(i+1))
  if(l.chapter!==undefined&&!valid(l.chapter,1,15))throw Error('Chương cần nằm trong 1–15.')
  let row={...l,crew,i,start,down,groups:positions(l,crew,i)}
  if(!data.keepRetry&&l.chapter===15&&l.boss==='captain'&&l.name.trim().toLowerCase()==='the second heart'&&l.simulation==='rush'){
   row.simulation='flow';row.incident='off'
  }
  row.arc=chapterPlan(row);row.story=story(row);row.layout=plan(row);start+=l.sec;down+=l.count+Number(!!l.boss)+(row.arc?specialCounts[row.arc.k]:0);return row
 })
 if(start>1200)throw Error('Tổng thời lượng vượt 20 phút.')
 let carried=0,rank=0
 for(const l of next){
  const prev=next[l.i-1]
  if(prev?.arc&&l.arc&&l.add.length){
   if(l.arc.k===2&&!prev.layout.air&&!prev.layout.rows[4].length)l.extension='air'
   if(l.arc.k===3&&!prev.layout.water&&l.layout.water)l.extension='sea'
  }
  l.linked=!!(prev?.arc&&l.arc&&l.arc.k===prev.arc.k+1&&l.add.length)
  l.down+=carried
  if(gateWave(l))carried+=rushFalls.length
  if(l.ally!==undefined&&(typeof l.ally!=='string'||!(/^[A-Z]{2}$/).test(l.ally)||l.crew.includes(l.ally)))throw Error('Cấp '+(l.i+1)+' cần mã cứu viện gồm hai chữ và chưa có trong đội.')
  if(l.simulation!==undefined&&!['rush','flow','auto','off'].includes(l.simulation))throw Error('Chế độ mô phỏng không hợp lệ.')
  l.flow=l.simulation==='flow'
  l.rush=l.flow||!l.simulation||l.simulation==='rush'
  l.rank=rank
  if(l.rush)rank++
  l.sim=simulate(l,new Set(crew))
  l.episode=episode(l)
  if(l.sim?.guest){
   loadFlag(l.sim.guest)
   l.sim.rejected=l.flow?0:l.sim.tries[0].units.filter(u=>Number.isFinite(u.h)).length
   carried+=l.sim.rejected
  }
 }
 surfaces.clear()
 roster=[...new Set([...crew,...next.map(l=>l.sim?.guest).filter(Boolean)])]
 allies=roster.slice(crew.length)
 wins=next.filter(l=>l.sim?.failed||l.flow).length
 if(!offThread)stop()
 project={...data,levels:data.levels.map((v,i)=>v.simulation!==next[i].simulation?{...v,simulation:next[i].simulation,incident:next[i].incident}:v)};stages=next;total=start;
 for(const l of stages)if(united(l)&&l===stages.at(-1))l.rally=assemble(l)
 current=-1;cache.clear()
 if(offThread)return
 crew.forEach(loadFlag)
 $('levels').replaceChildren(...next.map(l=>{let b=document.createElement('button');b.textContent=l.i+1;b.className=l.boss?'boss':'';if(l.sim?.failed)b.classList.add('retryLevel');b.title=l.name+' • '+clock(l.start)+(l.sim?.guest?' • Cứu viện '+l.sim.guest:'');b.onclick=()=>jump(l.start);return b}))
 $('seek').max=total;$('code').value=JSON.stringify(project,null,2)
 $('notice').style.color=mint;$('notice').textContent=next.length+' cấp • '+roster.length+' nước • '+clock(total)
 try{localStorage.setItem(key,$('code').value)}catch{$('notice').textContent+=' • Hãy tải JSON để lưu.'}
 $('jumpHeart').hidden=!stages.some(l=>l.flow&&l.arc?.k===14&&l.boss)
 arsenalButtons();resetRange();jump(which===0&&arguments.length===1&&$('withHook').checked?-10:next[which].start)
}
function ball(i,x,y,r,side=1,gaze=side){
 if(i>=L.crew.length)return
 const id=L.crew[i],f=flags[id]
 if(r>=16&&i<L.crew.length){
  const post=L.layout.stations.find(p=>p.i===i)
  if(post&&onSite(i)&&!post.inner&&post.row===3){
   pennant(id,x-side*(r+4),y+r*.77,-side,.91)
  }
 }
 if(crisis&&crisis.id===i&&crisis.age>=0){
  glow(x,y,r*1.75,'#60fddeaa')
  dot(x,y,r+4,'#6affee33');rim(mint,2)
 }
 CountryballEngine.drawCountryball(c,{x,groundY:y+r,radius:r,time:t,lookDir:gaze,flagImg:f?.ok?f.im:null,emotion:attempt?.moves?.some(m=>m.row===L.layout.stations.find(p=>p.i===i)?.row&&t>=m.start&&t<m.start+.44)||handoff()?.loss>.5?'shocked':t>26?'happy':crisis?.damage>.5?'shocked':'angry',fallbackColor:['#ef5036','#358fdc','#009668'][i%3]})
 if(r>=16){plate(x-17,y-r-17,34,18,navy,6,1);txt(id,x,y-r-3,15)}
}
// Introduce pauses between waves and concentrate arrivals in the last rush.
const timing=(l,j)=>{
 if(l.arc?.k){
  const first=l.arc.finish+1.85
  const f=j/max(1,l.count-1)
  return first+(24.95-first)*(f*.78+ease((f-.38)*5)*.22)
 }
 const u=j/max(1,l.count-1)
 if(l.count<8)return 3+21*u
 return 3+17*u+2*ease((u-.28)*24)+2*ease((u-.62)*24)
}
let inHook=false,perf
if(!offThread){
const guide=$('code').closest('.card')?.querySelector('details:last-child small')
if(guide)guide.textContent=guide.textContent.replace('15 phút','20 phút').replace('V2.1.1','V4.6')
const sceneTools=document.createElement('div')
sceneTools.style.cssText='margin:12px 0;padding:12px;border:1px solid #395260;border-radius:8px'
sceneTools.innerHTML='<b style="color:#ffe08a">Biến cố trong trận</b><p id="twistText"></p><div class="flex"><button id="twistJump">▶ Xem biến cố</button><button id="longCut">Dùng thời lượng V2.8</button></div>'
$('levels').after(sceneTools)
$('twistJump').onclick=()=>{
 if(!L.episode)return
 jump(L.start+max(L.flow?L.sim.start-.3:L.sim.restart-.2,L.episode.start-1)*L.sec/30);$('play').click()
}
$('longCut').onclick=()=>{
 const data=structuredClone(project)
 for(const l of data.levels)if(l.chapter)l.sec=max(l.sec,twists[l.chapter-1][2])
 try{install(data,current)}catch(e){error(e)}
}
perf=document.createElement('div')
perf.className='flex';perf.style.margin='8px 0'
perf.innerHTML='<button id="celebrate">▶ Xem chiến thắng</button><label>Xem thử <select id="renderSize"><option value="960">Nhanh · 540p</option><option value="1280" selected>HD · 720p</option></select></label><small id="fpsLive">V5.0</small>'
$('play').parentElement.after(perf)
$('renderSize').onchange=()=>{film.width=+$('renderSize').value;film.height=film.width*9/16;refresh()}
$('celebrate').onclick=()=>{jump(total-stages.at(-1).sec*5.6/30);$('play').click()}
const introTools=document.createElement('div')
introTools.className='flex'
introTools.style.margin='8px 0'
introTools.innerHTML='<button id="replayHook">▶ Xem hook 10s</button><label><input type="checkbox" id="withHook" checked> Mở đầu khi xuất toàn phim</label>'
$('play').parentElement.after(introTools)
$('scope').add(new Option('Hook 10 giây','hook'))
$('count').max=80
$('seek').min=-10
$('replayHook').onclick=()=>{$('seek').min=-10;jump(-10);$('play').click()}
$('withHook').onchange=()=>{
 $('seek').min=$('withHook').checked?-10:0
 if(pos<0)jump($('withHook').checked?-10:0)
}
}
function teaserFrame(s){
 const last=stages.at(-1),first=stages[0],failure=stages.findLast(l=>l.sim?.failed)
 const finale=last.flow&&last.arc?.k===14&&last.boss
 const collapse=!finale&&failure&&s>=2.6&&s<4.75
 const rewind=s>=6.5&&s<8.45
 const index=Math.round((1-ease((s-6.5)/1.95))*(stages.length-1))
 const stage=collapse?failure:rewind?stages[index]:s>=8.45?first:last
 let tick=20.7+s*1.25
 if(collapse)tick=stage.sim.split-.29+(s-2.6)*.84
 else if(rewind)tick=25.86
 else if(s>=8.45)tick=(stage.arc?.finish??1)+.95+(s-8.45)*.45
 else if(s>=4.75)tick=22+(s-4.75)*1.2
 else if(s>=2.6)tick=21+(s-2.6)*1.4
 if(finale&&s<6.5)tick=kingBeat(last)-2.48+s*.72
 const hero=finale?1070:stage.boss==='reef'?2:stage.boss?1278:640
 let zoom=s<2.6?1+.43*(1-ease(s/2.2)):collapse?1+.14*ease((s-2.6)/2):s>=8.45?1+.36*sin(PI*(s-8.45)/1.55):1
 let focus=s<2.6?hero:640, focusY=350
 if($('tracking').checked&&$('directedCamera')?.checked&&finale&&s<6.5){
  // Wide reveal → approach the second heart → restore the full harbor.
  const approach=ease(s/1.4),retreat=ease((s-3.65)/2.25)
  zoom=1+(.10+.40*approach)*(1-retreat)
  focus=640+(Math.min(1155,kingX(tick))-640)*(.58+.42*approach)*(1-retreat)
  focusY=350+62*approach*(1-retreat)
 }
 inHook=true
 try{draw(stage.start+stage.sec*tick/30,{zoom,focus,focusY})}finally{inHook=false}
 at(0,0)
 const n=roster.length
 if(rewind){
  for(let j=0;j<28;j++){
   const x=(j*173+12000-s*1250)%1600-120,y=R(j)*720
   line(x,y,x+74+R(j*3)*105,y,2,'#c3fff96b')
  }
 }
 const label=finale&&s<6.5?(s<2.6?'THE KING FELL.':s<4.75?'WAIT... TWO HEARTS?':roster.length+' COUNTRIES. ONE HARBOR.'):s<2.6?n+(n===1?' COUNTRY':' COUNTRIES')+'   /   ONE HARBOR':s<4.75?(failure?'BASE LOST':'UNDER SIEGE'):s<6.5?'CAN THEY SURVIVE?':rewind?'REWIND  /  LV '+(index+1):first.crew.length===1?'IT STARTED WITH ONE':'THE FIRST WATCH'
 const q=collapse?hot:rewind?mint:gold
 box(0,515,1280,206,grad(515,715,'#07172900','#071729e8','#061323'))
 const age=s<2.6?s:s<4.75?s-2.6:s<6.5?s-4.75:rewind?s-6.5:s-8.45
 at(640,633,1+.12*(1-ease(age/.27)))
 c.font='900 68px Arial, sans-serif';c.textAlign='center';c.lineWidth=11;c.strokeStyle=ink
 c.strokeText(label,0,8,1140);c.fillStyle=q;c.fillText(label,0,8,1140);end()
 box(390,678,500,5,'#53677b',2);box(390,678,500*s/10,5,q,2)
 if(age<.13&&s>.2){c.globalAlpha=.35*(1-age/.13);box(0,0,1280,720,white)}
 end()
 L=first;t=0;attempt=first.sim?.tries[0];ruin=false;crisis=null
}
function hookAudio(){
 if(cache.has(-2))return cache.get(-2)
 const b=new AudioBuffer({length:rate*10,sampleRate:rate,numberOfChannels:1}),a=b.getChannelData(0)
 function fx(at,len,hz,end,amp,noise=0){
  let seed=1+Math.floor(at*rate)
  for(let j=0;j<len*rate&&j+Math.round(at*rate)<a.length;j++){
   const v=j/rate,p=v/len
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   a[Math.round(at*rate)+j]+=amp*Math.min(1,v*145)*(1-p)**2*(sin(tau*v*(hz+(end-hz)*p*.5))*(1-noise)+noise*(seed/2147483648-1))
  }
 }
 if($('music').checked){
  for(let j=0;j<12;j++)fx(j*.215,.38,82,47,.28)
  for(const f of [110,165,220])fx(4.75,1.65,f,f*.95,.14)
  for(const f of [196,294,392])fx(8.45,1.55,f,f,.11)
 }
 if($('fx').checked){
  const shots=[]
  for(let j=0;j<30;j++)shots.push({at:.08+j*.082,id:j,style:5})
  mixVolley(a,shots,null)
  fx(2.6,1.8,108,22,.75,.25)
  for(let j=0;j<12;j++)fx(2.85+j*.096,.29,230+R(j)*300,58,.23,.62)
  fx(4.75,.95,140,42,.52)
  for(let j=0;j<16;j++)fx(6.5+j*.116,.19,175+j*55,510+j*55,.15,.12)
  fx(8.45,.85,170,32,.62)
 }
 for(let j=0;j<a.length;j++)a[j]=.93*Math.tanh(a[j])
 cache.set(-2,b);return b
}

let roster=[],allies=[],wins=0
function victory(){
 const age=t-(L.rally?26.83:26)
 if(age<=0)return
 const f=ease(age/.65),n=roster.length
 at(0,0);c.globalAlpha=f
 box(0,0,1280,720,grad(0,720,'#06162cce','#091d38f5','#051429f9'))
 for(let i=0;i<6;i++){
  const dt=(age+i*.67)%1.7,x=i%2?1100+95*sin(i*5):165+92*cos(i*7),y=92+85*R(i)
  at(x,y);c.globalAlpha*=1-dt/1.7
  for(let j=0;j<22;j++){
   const a=tau*j/22,r=114*(1-Math.exp(-2*dt))
   line(r*cos(a),r*sin(a)+dt*dt*19,(r+11)*cos(a),(r+11)*sin(a)+dt*dt*19,3,[gold,mint,'#ff8876'][i%3])
  }
  end()
 }
 at(640,65,1+.09*sin(age*6)*Math.exp(-age))
 glow(0,0,115,'#ffbd4060')
 for(const d of [-1,1]){
  oval(d*33,-10,18,19,'#0000');rim(gold,7)
  star(d*83,0,13,gold)
 }
 poly([[-32,-32],[32,-32],[24,3],[6,17],[6,28],[24,33],[24,40],[-24,40],[-24,33],[-6,28],[-6,17],[-24,3]],gold)
 star(0,-9,15,'#b96a1d');end()
 text('VICTORY!',640,181,79,gold)
 text(n+' '+(n===1?'COUNTRY':'COUNTRIES')+'  •  ONE HARBOR',640,225,30,white)
 const cols=n<=16?8:n<=30?10:n<=60?15:20
 const rows=Math.ceil(n/cols),cell=Math.min(108,1090/cols),h=Math.min(108,335/rows)
 const radius=min(35,h*.31,cell*.35)
 for(let i=0;i<n;i++){
  const id=roster[i],row=Math.floor(i/cols),size=Math.min(cols,n-row*cols)
  const x=640+(i%cols-(size-1)*.5)*cell,y=405+(row-(rows-1)*.5)*h
  const accent=i<L.crew.length?mint:gold
  const show=ease((age-.18-.68*i/n)/.37)
  if(show<.01)continue
  at(x,y+15*(1-show)+1.6*sin(i+age*4),show)
  dot(0,0,radius+4,navy);rim(accent,3)
  const img=flags[id]
  if(img?.ok){
   c.save();dot(0,0,radius,white);c.clip()
   const w=2*radius*img.im.naturalWidth/img.im.naturalHeight
   c.drawImage(img.im,-w/2,-radius,w,radius*2);c.restore()
  }else text(id,0,5,radius*.76,white)
  text(id,0,radius+min(24,h*.25),min(19,h*.21),accent)
  end()
 }
 text(L.crew.length+' MAIN TEAM',460,608,22,mint)
 text(allies.length+' RESCUE ALLIES',810,608,22,gold)
 plate(220,634,840,59,'#173453',18)
 text(stages.length+' LEVELS CLEARED     •     '+kills+' ZOMBIES DOWN     •     '+wins+(L.flow?' RESCUES':' COMEBACKS'),640,671,23,white,790)
 end()
}

const surfaces=new Map()
function surface(id,key,paint){
 let layer=surfaces.get(id)
 if(!layer||layer.canvas.width!==film.width){
  const canvas=makeCanvas();canvas.width=film.width;canvas.height=film.height
  layer={canvas,ctx:canvas.getContext('2d'),key:null};surfaces.set(id,layer)
 }
 if(layer.key!==key){
  const old=c;c=layer.ctx;c.save()
  try{
   c.clearRect(0,0,film.width,film.height)
   c.scale(film.width/1280,film.height/720);c.lineJoin=c.lineCap='round'
   paint();layer.key=key
  }finally{c.restore();c=old}
 }
 return layer.canvas
}
function draw(time,preview){
 if(time<0)return teaserFrame(10+time)
 L=stages.find(l=>time<l.start+l.sec)||stages.at(-1)
 t=(time-L.start)*30/L.sec;M=L.rooms>6||L.i>=9;kills=L.down
 if(L.linked&&t<L.arc.finish){
  const prev=stages[L.i-1],blend=ease((t-3.1)/(L.arc.finish-3.1))
  const lerp=(a,b)=>a+(b-a)*blend
  const layout={...L.layout,half:lerp(prev.layout.half,L.layout.half),
   stations:L.layout.stations.map(p=>{
    const a=prev.layout.stations.find(q=>q.i===p.i)
    return a?{...p,x:lerp(a.x,p.x),y:lerp(a.y,p.y),r:lerp(a.r,p.r)}:p
   })}
  L={...L,layout,rooms:Math.round(lerp(prev.rooms,L.rooms))}
  if(blend<.5)M=prev.rooms>6||prev.i>=9
 }
 if(gateWave(L))kills+=rushFalls.filter(d=>t>=d).length
 if(t>=26&&gateWave(stages[L.i+1]))kills+=rushFalls.filter(d=>t-30>=d).length
 const state=stateAt(L,t);attempt=state.run;ruin=state.ruin
 crisis=ruin?null:incidentState(L,t)
 if(L.arc){
  const {k,finish}=L.arc
  for(let j=0;j<specialCounts[k];j++)if(t>=finish+.31+j*(k===1||k===8?.15:.08))kills++
 }
 c.setTransform(film.width/1280,0,0,film.height/720,0,0)
 c.lineJoin=c.lineCap='round'
 let shake=0
 const strike=attempt?.hits.findLast(h=>h.at<=t)
 if(strike&&!ruin)shake+=7*(1-ease((t-strike.at)/.18))
 for(let h of [...L.story.map(e=>e.start),...(L.boss?[finishAt(L)]:[])])if(t>h)shake+=11*Math.exp(-6*(t-h))
 const link=handoff()
 if(link&&link.k>3&&link.age>=link.hit)shake+=10*Math.exp(-6*(link.age-link.hit))
 const raid=expansion()
 if(raid)for(const hit of raid.impact)if(raid.time>=hit)shake+=12*Math.exp(-6*(raid.time-hit))
 env=$('atmosphere').checked?atmosphere(time):null
 at(0,0)
 if(preview){
  const y=preview.focusY??350
  c.translate(preview.focus,y);c.scale(preview.zoom,preview.zoom);c.translate(-preview.focus,-y)
 }else frameScene(shake)
 sky()
 weather()
 if(!ruin)shieldSky()
 if(ruin){
  harbor('water')
  wreckage()
 }else{
  harbor()
  if(L.rally&&t>=rallyStart){
   kills+=L.count
   at(0,0);c.globalAlpha=.68*ease((t-rallyStart)/.81);box(-70,-45,1450,875,'#061831');end()
   const quake=L.rally.shells.reduce((m,e)=>max(m,t>=e.h?1-ease((t-e.h)/.17):0),0)
   at(6*quake*sin(t*79),5*quake*cos(t*88));leviathan(()=>{});end();formation()
  }else{
  gateStory();installed();battery();machineBanks();damageScene();scars();twistStage(L.episode);if(L.flow)rupture();battle();consequence(link);encounter();newBuild()
  }
 }
 if(env)finishLight()
 if(!preview&&!(L.rally&&t>=rallyStart))guestUnit()
 end()
 if(preview)return
 if(!ruin&&(!L.arc||t>L.arc.finish+2.2&&t<25)&&(!attempt?.boost||t>L.sim.restart+1.85))readout()
 if(L.arc)chapterHUD()
 if(ruin||attempt?.boost)kills+=L.sim.rejected
 plate(21,19,366,71,navy,13);plate(27,25,74,59,gold);txt('LV '+(L.i+1),64,63,26,ink)
 txt(L.name.toUpperCase(),243,51,min(27,475/L.name.length),white);const colors=joinedFlags(),seen=colors.length
 txt(seen+(seen===1?' COUNTRY':' COUNTRIES'),242,76,18,mint)
 plate(1025,19,230,65,navy,13);txt('ZOMBIES DOWN',1102,60,20);txt(String(kills),1203,62,31,gold)
 if(!(L.rally&&t>=rallyStart)&&(!L.flow||t<L.sim.split+.68||t>L.sim.split+3.53)&&!ruin&&(!attempt?.boost||t>=L.sim.restart+1.85)&&t>=(L.arc?L.arc.finish+2.2:2.6)&&t<25&&!crisis){
  const n=attempt?(attempt.units.findLast(u=>u.spawn<=t)?.pack??0):L.arc?.k?(t<16?0:t<20?1:2):t<9?0:t<16?1:2
  plate(510,665,260,42,navy,10)
  txt(['WAVE 1','WAVE 2','FINAL RUSH'][n],585,692,20,white)
  for(let j=0;j<3;j++)box(650+j*35,681,28,10,j<=n?gold:steel,3)
 }
 if(!L.arc&&(t<2.6||t>=27&&L.i!==stages.length-1)){
  const intro=t<2.6
  const title=intro?(L.add.slice(0,6).join(' + ')||'NEXT WAVE'):L.i===stages.length-1?'HARBOR SAVED':'WAVE CLEAR'
  const w=Math.min(480,Math.max(195,title.length*19+36))
  at(640,51);c.globalAlpha=intro?1-ease((t-2.1)*2):ease((t-27)*3)
  plate(-w/2,-27,w,56,navy,12);txt(title,0,11,Math.min(32,780/title.length),intro?gold:mint);end()
 }
 if(L.rally&&t>=rallyStart)rallyHUD();else{hullOverlay();flashCard();turnCard()}colorsAtPier(colors)
 if(t>(L.rally?26.83:26)&&L.i===stages.length-1)victory()
 if(t>(L.rally?26.83:26)&&L.i===stages.length-1)for(let j=0;j<58;j++){at((j%2?1160:0)+R(j)*120,(t-26)*194-R(j+4)*510,1,t*5+j);box(0,0,8,14,[mint,gold,hot][j%3]);end()}
 L=stages[L.i] // The editor always reads the configured room count.
}
// The same per-level PCM buffers drive preview and offline MP4 encoding.
const cache=new Map(),rate=48000
// Dedicated renderer uses this same timeline, including all effects and camera motion.
if(offThread){
 importScripts('ball.js')
 busy=true
 let config
 self.onmessage=({data})=>{
  try{
   if(data.project){
    config=data
    film.width=data.width;film.height=data.height
    Object.assign(settings,data.settings)
    for(const [id,im] of Object.entries(data.images)){
     // Match the image properties used by the shared Countryball renderer.
     Object.assign(im,{complete:true,naturalWidth:im.width,naturalHeight:im.height})
     flags[id]={im,ok:true}
    }
    install(data.project)
    postMessage({ready:true})
    return
   }
   const {FPS,prefix,pace,first}=config
   for(let i=data.from;i<data.to;i++){
    const s=i/FPS
    draw(s<prefix?s-prefix:first+(s-prefix)*pace)
    const frame=new VideoFrame(film,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)})
    postMessage({i,frame},[frame])
   }
  }catch(err){postMessage({error:err.message})}
 }
 return
}
let audio,source,gain,playingLevel=-1
// Original arcade percussion. Cache the short transients instead of synthesizing
// a new waveform for every projectile in a crowded frame.
const soundBank=new Map()
function clip26(style,variation){
 const key=style*4+variation
 if(soundBank.has(key))return soundBank.get(key)
 const out=new Float32Array(Math.round(rate*.39))
 const pitch=[1.18,.94,.85,.78,.71,.64][style]*(.955+.031*variation)
 let seed=12481+key*181,low=0,mid=0,prev=0
 for(let i=0;i<out.length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const x=seed/2147483648-1,u=i/rate
  low+=.075*(x-low);mid+=.36*(x-mid)
  const snap=(x-prev)*.19*Math.exp(-u*175);prev=x
  const grit=((mid-low)*.82+low*.75)*Math.exp(-u*(style===0?23:38))
  const kick=sin(tau*pitch*(91*u+2.9*(1-Math.exp(-u*94))))*.52*Math.exp(-u*27)
  const body=sin(tau*(51+variation)*u)*(.13+.022*style)*Math.exp(-u*15)
  const ring=sin(tau*pitch*(685*u+6*(1-Math.exp(-90*u))))*.11*Math.exp(-u*67)
  const zap=style>=2?.105*sin(tau*(u*(320+style*62)+17*(1-Math.exp(-u*29))))*Math.exp(-u*34):0
  const v=u-.044
  const click=v>0?(x*.18+sin(tau*1510*v)*.08)*Math.exp(-v*154):0
  out[i]=(snap+grit+kick+body+ring+zap+click)*min(1,u*3700)
 }
 soundBank.set(key,out)
 return out
}
const combatClips=new Map()
const cue50=[
 [165,42,0,.29,.14], [510,31,-240,.20,.12], [90,13,-140,.49,.31],
 [760,18,870,.16,.22], [295,11,420,.09,.24], [66,8,-76,.47,.42], [410,37,-730,.34,.19]
]
function clip50(k,v){
 const key=k*4+v
 if(combatClips.has(key))return combatClips.get(key)
 const [f,fall,slide,grain,len]=cue50[k],out=new Float32Array(Math.round(rate*len))
 let seed=9981+key*97,body=0
 for(let i=0;i<out.length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const x=seed/2147483648-1,u=i/rate
  body+=(x-body)*.13
  const tone=sin(tau*(f*(.96+v*.025)*u+slide*u*u/2))
  const beat=k===6&&u>.035?Math.exp(-42*(u-.035))*.15:0
  out[i]=min(1,u*3400)*(tone*(.28*Math.exp(-fall*u)+beat)+(k===4?body:x)*grain*Math.exp(-36*u))
 }
 combatClips.set(key,out)
 return out
}
function mixVolley(out,list,music){
 const level=Number($('punch').value)/100
 if(!list.length||!level)return
 list.sort((a,b)=>a.at-b.at)
 const duck=new Float32Array(Math.ceil(out.length/480))
 let last=-1,serial=0
 for(let i=0;i<list.length;){
  const e=list[i]
  let j=i+1
  while(j<list.length&&list[j].at-e.at<.033)j++
  const gap=e.at-last
  if(gap>.17)serial=0
  const v=(serial+e.id)%4
  const sample=combatOn()&&e.k!=null?clip50(e.k,v):clip26(e.style,v)
  const a=level*(gap>.105?.94:serial%4===0?.76:.56)*min(1.23,1+.05*(j-i-1))
  const start=Math.round(e.at*rate)
  for(let k=Math.max(0,Math.floor(start/480)-2);k<Math.floor(start/480)+19&&k<duck.length;k++)
    duck[k]=max(duck[k],min(1,(19-k+Math.floor(start/480))/12))
  for(let k=max(0,-start),n=min(sample.length,out.length-start);k<n;k++)out[start+k]+=sample[k]*a
  last=e.at;serial++;i=j
 }
 if(music)for(let i=0;i<out.length;i++)out[i]-=music[i]*duck[Math.floor(i/480)]*.58
}
const soundPanel=document.createElement('div')
soundPanel.className='flex'
soundPanel.style.margin='12px 0'
soundPanel.innerHTML='<label>Tiếng súng <b id="punchVal">100%</b><input id="punch" type="range" min="0" max="150" value="100"></label><button id="hearRush">▶ Nghe cao trào</button><button id="horde">Kéo dài + tăng đàn LV11–15</button>'
$('fx').parentElement.parentElement.after(soundPanel)
$('punch').oninput=()=>{$('punchVal').textContent=$('punch').value+'%'}
$('punch').onchange=()=>{cache.clear();silence();refresh()}
$('hearRush').onclick=()=>{
 const run=L.sim?.tries.at(-1)
 const start=run?.units.find(u=>u.pack===2)?.spawn??19
 jump(L.start+L.sec*max(0,start-.65)/30)
 $('play').click()
}
$('horde').onclick=()=>{
 const data=structuredClone(project)
 for(let i=10;i<min(15,data.levels.length);i++){
  const l=data.levels[i]
  l.count=max(l.count,52+4*(i-10));l.sec=max(l.sec,46+2*(i-10))
 }
 try{install(data,current)}catch(e){error(e)}
}

const clips29=new Map()
function score(l){
 if(cache.has(l.i))return cache.get(l.i)
 let b=new AudioBuffer({length:rate*l.sec,sampleRate:rate,numberOfChannels:1}),a=b.getChannelData(0)
 function note(start,d,f,v,slide=0,noise=false){
  let k=Math.round(start*rate),len=min(a.length-k,Math.round(d*rate)),seed=k+1
  const key=[d,f,slide,noise?Math.abs(k%4):'tone'].join('/')
  let pcm=clips29.get(key)
  if(!pcm){
   pcm=new Float32Array(Math.round(d*rate))
   const decay=Math.exp(-5/(rate*d)),pitch=tau*f/rate,delta=tau*slide/(2*rate*rate)
   let amp=1
   for(let j=0;j<pcm.length;j++){
    if(noise)seed=(Math.imul(seed,1664525)+1013904223)>>>0
    pcm[j]=amp*Math.min(1,j*(140/rate))*(noise?seed/2147483648-1:Math.sin(j*(pitch+delta*j)))
    amp*=decay
   }
   if(clips29.size>=320)clips29.delete(clips29.keys().next().value)
   clips29.set(key,pcm)
  }
  for(let j=Math.max(0,-k);j<len;j++)a[k+j]+=v*pcm[j]
 }
 const volley=[]
 const musical=$('music').checked
 if(musical)for(let j=0;j<4*l.sec;j++){
  let f=[73.42,58.27,65.41,55][(Math.floor(j/8)+l.i)%4],s=j*.25
  const tick=s*30/l.sec
  if(l.flow&&l.arc?.k===14&&tick>l.sim.split-1.65&&tick<l.sim.split+.25)continue
  const peak=tick>19&&tick<25
  if(l.sim?.failed&&tick>l.sim.split&&tick<l.sim.restart-.6)continue
  if(peak){
   note(s,.21,f*1.5,.089)
   if(j%2)note(s+.125,.08,0,.042,0,true)
  }
  if(j%2===0){note(s,.5,f,.19);note(s,.25,143,.23,-484)}
  if(j%4===2)note(s,.17,0,.075,0,true)
  if(l.boss||j%2)note(s,.32,f*[2,3,4,6,4,3,2,4][j%8],.086)
 }
 const bed=musical&&$('fx').checked?a.slice():null
 if($('fx').checked){
  let scale=l.sec/30
  const ping=h=>{
   volley.push({at:(h-flight)*scale,id:Math.floor(h*10),style:l.boss?5:tier(l.i)})
   note(h*scale,.22,178,.23,-660);note(h*scale,.16,0,.11,0,true)
   if(h<=24){note((h+.74)*scale,.24,100,.19,-320);note((h+.74)*scale,.15,0,.06,0,true)}
  }
  for(const run of (l.sim?.tries||[null])){
  for(let i=0;i<l.count;i++){
   let h=run?run.units[i].h:timing(l,i)
   if(l.rush)for(const hit of run.units[i].shots){
    const at=(hit-flight)*scale
    const unit=run.units[i],k=kit(l,unit.lane,i,unit.side)
    volley.push({at,k,style:k?[0,2,5,3,2,5,4][k]:tier(l.rank+Number(!!run.boost)),id:i})
    if(k===3)note(at+.27*scale,.19,735,.085,-2430)
    if(k===4)note(at,.22,240,.09,1040)
    if(k===2||k===5){note(at,.33,111,.24,-235);note(hit*scale,.51,68,.36,-74);note(hit*scale,.39,0,.21,0,true)}
    if(hit===h){
     note(hit*scale,.145,188,.14,-765)
     note(hit*scale,.055,0,.085,0,true)
     if(l.type==='armor')note(hit*scale,.12,1100,.052,-1850)
    }
   }
   if(!Number.isFinite(h))continue
   if(!l.rush)ping(h)
   const fs=lanes(l)
   if((run?.units[i].lane??fs[(Math.floor(i/2)+i%2)%fs.length])==='sea')for(let k=0;k<3;k++)note(h*scale+k*.051,.125,270+110*k,.096,1080)
  }
  if(l.boss&&l.flow&&l.arc?.k===14){
   for(const h of heartShots(l))ping(h)
   if(l.rally){
    for(const e of l.rally.hits)volley.push({at:(e.h-.253)*scale,id:e.i,k:l.rally.actors[e.i]?.k,style:(e.i%5)+1})
    for(let j=0;j<5;j++)note((21.37+.19*j)*scale,.48,196*2**(j/5),.14,82)
    for(const e of l.rally.shells){
     if(e.h===l.rally.finish&&e.j)continue
     const launch=(e.h-.23)*scale,boom=e.h*scale
     note(launch,.42,128,.33,-386);note(launch,.15,0,.24,0,true)
     note(boom,.86,70+e.j*8,.38,-70);note(boom,.39,0,.17,0,true)
    }
    for(let j=1;j<9;j++){
     const boom=(l.rally.finish+.089*j)*scale
     note(boom,1.15,54+13*(j%4),.41,-48);note(boom,.7,0,.2,0,true)
    }
    const q=l.rally.finish*scale
    note(q-.41*scale,.68,63,.51,-49)
    note(q,1.74,72,.71,-43);note(q+.13,.77,0,.43,0,true)
    for(let j=0;j<12;j++)note(q+j*.046,.34,863+j*95,.095,-657)
   }
  }
  else if(l.boss)for(let j=0;j<(run?.lost!=null?8:13);j++)ping(run?run.begin+(run.stop-run.begin)*(.44+.56*j/12):17.8+j*.6)
  if(run){
   for(let pack=0;pack<3;pack++){
    const first=run.units.find(u=>u.pack===pack)
    if(!first||first.spawn>=run.stop-.25)continue
    const onset=(first.spawn+.06)*scale
    const freq=l.boss?45:68+pack*7
    for(let n=1;n<=5;n++)note(onset,1.15,freq*n,.097/n,-n*23)
    note(onset,.68,0,.035,0,true)
   }
   if(l.boss){
    const boom=(run.begin+.22*(run.stop-run.begin))*scale
    note(boom,1.42,76,.32,-34);note(boom,.49,0,.13,0,true)
   }
  }
  if(run)for(const event of run.hits)note(event.at*scale,.2,95,.12,-220)
  }
  if(l.flow){
   const s=l.sim.split*scale
   if(l.sim.intercept){for(let j=0;j<5;j++)note(s-.68+j*.14,.42,230+65*j,.17,255)}
   else {
   note(s,.84,97,.46,-89);note(s,.42,0,.24,0,true)
   for(let j=0;j<6;j++){
    note(s+.04*j,.17,570+j*135,.065,-432)
    if(l.sim.lane==='sea')note(s+.2*j,.3,140+j*36,.13,944)
   }
   for(let j=0;j<3;j++)note((l.sim.restart-.27+.17*j)*scale,.48,[294,440,587][j],.13)
   }
   if(l.arc?.k===14&&l.boss){
    for(let j=0;j<3;j++){
     const a=s-(1.65-j*.58)*scale
     note(a,.41,77,.45,-69);note(a+.16,.28,61,.29,-44)
    }
    note(s+.13,1.9,42,.58,64);note(s+.21,1.2,0,.21,0,true)
   }
  }
  if(l.sim?.failed){
   if(l.episode){
    const cue=l.episode.start*scale,k=l.episode.k
    note(cue-.24,.37,295+19*k,.12,-420)
    note(cue,.65,85+5*k,.26,-83)
    if([3,5,7,11].includes(k))for(let j=0;j<8;j++)note(cue+j*.084,.23,186+93*j,.081,400)
    if(k===14)note(cue+.38,1.1,72,.45,-51)
   }
   const s=l.sim.split*scale
   note(s,1.48,65,.4,-28)
   for(let k=0;k<11;k++){
    const onset=s+.08+k*.075+.03*R(k)
    note(onset,.19,96+R(k)*240,.15,-310)
    note(onset,.115,0,.12,0,true)
   }
   note(s,.85,134,.55,-120);note(s,.68,0,.32,0,true)
   for(let j=0;j<4;j++)note((l.sim.restart-.87+.21*j)*scale,.48,[330,440,554,660][j],.17)
  }
  for(const e of l.story){
   for(let k=0;k<3;k++)note((e.start-1.85+.47*k)*scale,.19,480+k*110,.105)
   for(let k=0;k<4;k++)note(e.finish*scale+k*.09,.37,[392,494,587,784][k],.12)
   if(e.kind==='storm')note(e.start*scale,1.8,0,.19,0,true)
   if(e.kind==='flood')for(let j=0;j<13;j++)note((e.start+j*.27)*scale,.2,190+120*R(j),.11,930)
  }
  for(let s of [...l.story.map(e=>e.start),...(l.boss?[finishAt(l)]:[])]){note(s*scale,.8,96,.42,-89);note(s*scale,.58,0,.17,0,true)}
  if(l.arc){
   const a=l.arc
   const siege=gateWave(l)?l:stages[l.i+1]
   if(gateWave(siege)){
    for(const v of gateShots(siege.arc.finish)){
     if((v-flight<0)!==(l!==siege))continue
     const at=(v-flight+(l===siege?0:30))*scale
     volley.push({at,style:0,id:0})
     note(at+flight*scale,.15,159,.16,-520)
    }
   }
   for(const x of [l,stages[l.i+1]]){
    if(!x?.extension)continue
    for(let hit of x.extension==='air'?[-1.85,-.68,.62]:[-1.55,-.37,.85]){
     if((x===l)!==(hit>=0))continue
     const h=(hit<0?30+hit:hit)*scale
     note(h,.36,132,.32,-220);note(h,.29,0,.23,0,true)
    }
   }
   if(!a.k){note(29.08*scale,.53,118,.32,-180);note(29.08*scale,.32,0,.27,0,true)}
   for(let k=0;k<8;k++){
    const start=a.k?3.1:1
    const h=(start+(a.finish-start)*k/8)*scale
    note(h,.12,0,.14,0,true);note(h,.17,375+45*k,.09,-800)
   }
   for(let k=0;k<4;k++)note(a.finish*scale+.08*k,.57,[392,494,587,784][k],.14)
   note((a.finish+.32)*scale,.65,140,.38,-166)
   if(l.i<stages.length-1)for(let k=0;k<3;k++)note((27.3+k*.6)*scale,.36,372,.16,-180)
  }
  for(let i=0;i<4;i++){note(.08*i,.52,330+i*110,.14);if(!l.arc||l.i===stages.length-1)note(26*scale+.1*i,.8,[392,494,587,784][i],.19)}
 }
 if(musical&&l.i===stages.length-1){
  const rise=l.sec*(l.rally?26.83:26)/30
  for(let k=0;k<8;k++){
   const f=[196,247,294,392,494,587,784,988][k]
   note(rise+k*.16,1.25,f,.145);note(rise+k*.16,1.55,f*.5,.11)
  }
  for(const f of [196,294,392,494])note(rise+1.38,2.9,f,.125)
 }
 mixVolley(a,volley,bed)
 for(let i=0;i<a.length;i++){
  const v=a[i]*1.32
  a[i]=.94*v/Math.sqrt(1+v*v)
 }
 if(cache.size>2)cache.delete(cache.keys().next().value)
 cache.set(l.i,b);return b
}
function silence(){if(source){source.stop();source.disconnect();source=null}playingLevel=-1}
function stop(){cancelAnimationFrame(animation);playing=false;silence();$('play').textContent='▶ Phát'}
function refresh(){
 draw(pos)
 if(current!==L.i){
  current=L.i;inspect30()
  for(let id of ['name','sec','rooms','count','type','boss','add'])$(id).value=id==='add'?L.add.join(' '):L[id]
  Array.from($('levels').children).forEach((b,i)=>b.classList.toggle('pick',i===current))
  $('idx').textContent=(current+1)+' / '+stages.length
  $('twistJump').hidden=!L.episode
  $('longCut').hidden=!stages.some(l=>l.chapter&&l.sec<twists[l.chapter-1][2])
  $('twistText').textContent=L.episode?L.episode.row[1]:'Chọn chương và chế độ thua trước để xem biến cố.'
  $('horde').hidden=stages.length<11
  $('levelInfo').textContent=L.name+' • '+L.sec+'s'
  $('boss').querySelector('option[value="captain"]').textContent=L.flow&&L.arc?.k===14?'Vua Biển • Hai trái tim':'Thuyền trưởng'
  $('join').textContent=L.add.length?'Tham gia cấp này • '+L.add.join(', '):'Giữ đội hình'
  $('simulation').value=L.simulation||'rush'
  $('ally').value=L.ally||''
  $('outcome').textContent=!L.sim?'Kịch bản cố định':L.sim.failed?'Vỡ căn cứ → '+L.sim.guest+' cứu viện → thắng lượt 2':'Thắng lượt đầu'
  if(L.flow)$('outcome').textContent='Đánh liên tục • '+L.sim.guest+' hỗ trợ • '+missions[L.sim.k][0]
  else if(L.rush)$('outcome').textContent+=' • '+tiers[tier(L.rank)]+' → '+upgrade(L.rank+1)
  $('watchLoss').hidden=$('watchRescue').hidden=!L.sim?.failed&&!L.flow
  $('watchLoss').textContent=L.flow?(L.sim.intercept?'▶ Xem chặn đàn':'▶ Xem chỗ bị phá'):'▶ Xem lượt thua'
  $('chapter').value=L.chapter||''
  $('scriptInfo').textContent=L.arc?(L.linked?'V4.6 • LV '+L.i+' → '+(L.i+1)+' · ':'V4.6 • ')+L.arc.desc[5].replace(countries[L.arc.k]+' ',L.crew[L.arc.id]+' '):'Chọn chương để thêm cảnh xây dựng.'
  $('buildJump').textContent=L.linked?'▶ Xem từ lúc bị tấn công':'▶ Xem xây dựng'
  $('buildJump').hidden=!L.arc
  $('incident').value=L.incident||'auto'
  $('events').replaceChildren(...L.story.map(e=>{
   const button=document.createElement('button')
   const moment=L.start+(e.start-2.28)*L.sec/30
   button.textContent='▶ '+clock(moment)+'  '+incidents[e.kind][0]+(e.id===null?' · Tự động':' · '+L.crew[e.id])
   button.onclick=()=>{jump(moment);$('play').click()}
   return button
  }))
  $('front').value=L.front||'auto'
  $('frontInfo').textContent=lanes(L).map(f=>({land:'Trên cầu',air:'Trên không',sea:'Dưới biển'})[f]).join(' • ')
  renderJobs()
 }
 const shift=L.crew.slice(0,numbers(L)).join(' · ')+((L.sim?.failed||L.flow)&&t>=L.sim.split+(L.flow?(L.sim.intercept?-.7:1.55):1.1)?' + '+L.sim.guest+' (cứu viện)':'')
 if($('shift').textContent!==shift)$('shift').textContent=shift
 $('seek').value=pos;const label=pos<0?'HOOK '+clock(10+pos)+' / 0:10':clock(pos)+' / '+clock(total);if($('out').textContent!==label)$('out').textContent=label
 const keyNow=pos<0?-2:current
 if(playing&&playingLevel!==keyNow&&audio){silence();playingLevel=keyNow;source=audio.createBufferSource();const before=performance.now();source.buffer=pos<0?hookAudio():score(L);origin+=performance.now()-before;source.playbackRate.value=pos<0?1:speedFactor;source.connect(gain);source.start(0,pos<0?pos+10:max(0,pos-L.start))}
}
function jump(v){stop();pos=v;refresh()}
let frameEpoch=0,sampleFrames=0
function tick(now){
 if(!playing)return
 if(!frameEpoch||now-frameEpoch>2500){frameEpoch=now;sampleFrames=0}
 if(now-frameEpoch>=800){
  $('fpsLive').textContent=Math.round(sampleFrames*1000/(now-frameEpoch))+' FPS'
  sampleFrames=0;frameEpoch=now
 }
 sampleFrames++
 const elapsed=(now-origin)/1000
 pos=min(total,elapsed<0?elapsed:elapsed*speedFactor)
 if(pos>=total)stop()
 refresh();if(playing)animation=requestAnimationFrame(tick)
}
$('play').onclick=()=>{
 if(playing)return stop()
 if(pos>=total)pos=$('withHook').checked?-10:0
 if(!audio){audio=new AudioContext();gain=audio.createGain();gain.connect(audio.destination)}
 gain.gain.value=$('vol').value/100;audio.resume()
 frameEpoch=0;playing=true;origin=performance.now()-pos*1000/(pos<0?1:speedFactor);$('play').textContent='Ⅱ Dừng';refresh();animation=requestAnimationFrame(tick)
}
$('slow').onclick=()=>{
 const start=L.start+L.sec*((L.sim?.tries[0].units[0].shots?.[0]??L.sim?.tries[0].units[0].h??timing(L,0))-.72)/30
 jump(Number.isFinite(start)?max(L.start,start):L.start);speedFactor=.5
 $('speed').value='0.5';$('play').click()
}
$('speed').onchange=()=>{
 const resume=playing;stop();speedFactor=Number($('speed').value);if(resume)$('play').click()
}
$('vol').oninput=()=>{if(gain)gain.gain.value=$('vol').value/100}
for(let id of ['fx','music'])$(id).onchange=()=>{cache.clear();silence();refresh()}
function watchFailure(rescue){
 if(!L.sim?.failed&&!L.flow)return
 const a=L.sim.split+(rescue?(L.sim.intercept?-1.53:.52):-2.2)
 jump(L.start+a*L.sec/30);$('play').click()
}
$('allRush').onclick=()=>{
 const data=structuredClone(project)
 data.keepRetry=true;data.levels.forEach(l=>l.simulation='rush')
 install(data,current)
}
$('watchLoss').onclick=()=>watchFailure(false)
$('watchRescue').onclick=()=>watchFailure(true)
$('back').onclick=()=>jump(L.start)
$('climax').onclick=()=>jump(L.start+L.sec*.55)
$('seek').oninput=()=>jump(+$('seek').value)
$('full').onclick=()=>film.requestFullscreen()
$('apply').onclick=()=>{
 try{let data=structuredClone(project),l=data.levels[current]
 for(let id of ['sec','rooms','count'])l[id]=Number($(id).value)
 for(let id of ['name','type','boss','front','incident'])l[id]=$(id).value.trim()
 l.simulation=$('simulation').value
 if(l.chapter===15)data.keepRetry=true
 if($('ally').value.trim())l.ally=$('ally').value.trim().toUpperCase()
 else delete l.ally
 if($('chapter').value)l.chapter=Number($('chapter').value);else delete l.chapter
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
$('chapter').replaceChildren(new Option('Không dùng',''),...chapters.map((a,i)=>new Option((i+1)+' · '+a[2],i+1)))
$('buildJump').onclick=()=>{jump(L.linked||L.extension?L.start-stages[L.i-1].sec*4/30:L.start+L.sec*(L.arc.k?1.8:0)/30);$('play').click()}
$('campaign').onclick=()=>{
 if(!confirm('Mở chiến dịch 15 nước? Bản hiện tại được lưu vào mục Khôi phục.'))return
 try{localStorage.setItem(key+'.backup',JSON.stringify(project));install(campaign);$('restore').hidden=false}catch(e){error(e)}
}
$('restore').onclick=()=>{try{const b=JSON.parse(localStorage.getItem(key+'.backup'));if(b&&confirm('Đổi sang bản lưu trước?')){localStorage.setItem(key+'.backup',JSON.stringify(project));install(b)}}catch(e){error(e)}}
$('sample').onclick=()=>{if(confirm('Thay kịch bản hiện tại bằng bản mẫu?'))install(SAMPLE)}
$('open').onclick=()=>$('file').click()
$('file').onchange=async()=>{let f=$('file').files[0];if(!f)return;try{install(JSON.parse(await f.text()))}catch(e){error(e)}finally{$('file').value=''}}
const shortcut=document.createElement('button')
shortcut.textContent='V5.0 · Xuất video ↓'
shortcut.onclick=()=>{stop();$('scope').closest('.card').scrollIntoView({block:'center'});$('scope').focus({preventScroll:true})}
perf.append(shortcut)
const desk=document.createElement('div')
desk.style.cssText='margin:0 0 14px;padding:14px;background:#10151d;border:1px solid #34444f;border-radius:10px'
desk.innerHTML=`<div class="flex spread"><b style="color:#ffce75">V5.0 · Chuẩn bị xuất</b><div class="flex"><button id="draft30">720p · 30 FPS</button><button id="hd30">1080p · 30 FPS</button></div></div>
<div id="span30" hidden><div class="flex" style="margin-top:10px"><label>Từ cấp<select id="from30"></select></label><label>Đến cấp<select id="to30"></select></label></div></div>
<p id="length30" style="color:#91e1ce;font-weight:650;margin:12px 0 5px"></p>
<small id="report30" style="line-height:1.7;overflow-wrap:anywhere"></small> <button id="retry30" hidden>Thử tải lại cờ</button>
<details><summary>Mốc thời gian theo file MP4</summary><pre id="marks30" style="white-space:pre-wrap;max-height:180px;overflow:auto"></pre><button id="txt30">Tải mốc thời gian .txt</button></details>`
desk.insertAdjacentHTML('beforeend','<label style="display:block;margin-top:10px"><input type="checkbox" id="parallel45" checked> Tăng tốc dựng song song</label><small>Giữ nguyên FPS, độ phân giải và hiệu ứng. Tự chuyển về dựng tuần tự nếu cần.</small>')
$('scope').parentElement.before(desk)
$('scope').add(new Option('Chọn dải cấp','range'))
function resetRange(){
 for(const id of ['from30','to30']){
  const s=$(id),old=s.value
  s.replaceChildren(...stages.map(l=>new Option('LV '+(l.i+1),l.i)))
  s.value=old!==''&&stages[+old]?old:id==='to30'?stages.length-1:0
 }
 if(+$('from30').value>+$('to30').value)$('from30').value=$('to30').value
}
function exportPlan(){
 const mode=$('scope').value,only=mode==='hook',all=mode==='all',range=mode==='range'
 const selected=only?[]:all?stages:range?stages.slice(+$('from30').value,+$('to30').value+1):[stages[current]]
 const first=selected[0]?.start||0,last=selected.at(-1),duration=last?last.start+last.sec-first:0
 const prefix=only||all&&$('withHook').checked?10:0,FPS=+$('fps').value,pace=only?1:+$('exportRate').value
 const frames=prefix*FPS+Math.round(duration*FPS/pace)
 const tag=only?'Hook':all?'Full':'LV'+(selected[0].i+1)+(selected.length>1?'-'+(last.i+1):'')
 const name='Survival-'+tag+'-'+(+$('size').value*9/16)+'p-'+FPS+'fps-'+pace+'x'
 const ids=only||last===stages.at(-1)?roster:[...new Set(selected.flatMap(l=>l.crew.concat(l.sim?.guest||[])))]
 const marks=prefix?['00:00  Hook']:[]
 function mark(time,label){marks.push(clock(prefix+Math.ceil((time-first)*FPS/pace)/FPS).padStart(5,'0')+'  '+label)}
 for(const l of selected)mark(l.start,'LV '+(l.i+1)+' · '+l.name.replace(/[\r\n]/g,' ')+(l.sim?.guest?'  + '+l.sim.guest:''))
 if(last===stages.at(-1))mark(total-last.sec*(last.rally?3.17:4)/30,'Victory · '+roster.length+' countries')
 return {only,selected,first,prefix,FPS,pace,frames,name,ids,marks,range,tag}
}
function inspect30(){
 if(!stages?.length||current<0||busy)return
 const p=exportPlan(),missing=p.ids.filter(id=>flags[id]?.failed),pending=p.ids.filter(id=>!flags[id]?.failed&&!flags[id]?.ok)
 const sound=+$('vol').value&&($('fx').checked||$('music').checked)
 const mb=(+$('size').value===1920?14:7)*p.frames/p.FPS/8
 $('span30').hidden=!p.range
 $('length30').textContent=[p.tag,clock(Math.round(p.frames/p.FPS)),p.frames.toLocaleString('vi-VN')+' khung','≈ '+(mb<1000?Math.ceil(mb)+' MB':(mb/1000).toFixed(2)+' GB')].join('  ·  ')
 const notes=['Cờ '+(p.ids.length-missing.length-pending.length)+'/'+p.ids.length,sound?'Âm lượng '+$('vol').value+'%':'Video không có tiếng']
 if(pending.length)notes.push('Đang tải '+pending.length+' cờ')
 if(missing.length)notes.push('Thiếu cờ '+missing.join(', '))
 if(mb>1000)notes.push('File lớn, có thể chia theo dải cấp nếu thiếu RAM')
 if(!window.VideoEncoder||!window.AudioEncoder)notes.push('Cần trình duyệt hỗ trợ WebCodecs')
 $('report30').textContent=notes.join('  •  ')
 $('report30').style.color=missing.length||!sound||mb>1000?'#ffd48d':''
 $('retry30').hidden=!missing.length
 $('marks30').textContent=p.marks.join('\n')
}
$('retry30').onclick=()=>{for(const id of exportPlan().ids)if(flags[id]?.failed){delete flags[id];loadFlag(id)}inspect30()}
$('txt30').onclick=()=>{const p=exportPlan();download(new Blob([p.marks.join('\n')],{type:'text/plain;charset=utf-8'}),p.name+'.txt')}
for(const id of ['scope','fps','size','exportRate','withHook','music','fx','from30','to30'])$(id).addEventListener('change',()=>{
 if(+$('from30').value>+$('to30').value){
  if(id==='to30')$('from30').value=$('to30').value
  else $('to30').value=$('from30').value
 }
 inspect30()
})
$('vol').addEventListener('input',inspect30)
for(const id of ['draft30','hd30'])$(id).onclick=()=>{$('size').value=id==='hd30'?1920:1280;$('fps').value=30;inspect30()}

$('cancel').onclick=()=>{cancelled=true}
window.addEventListener('beforeunload',e=>{if(busy){e.preventDefault();e.returnValue=''}})
$('export').onclick=async()=>{
 const msg=$('msg')
 if(!window.VideoEncoder||!window.AudioEncoder){msg.textContent='Cần Chrome hoặc Edge hỗ trợ WebCodecs.';return}
 stop();busy=true;cancelled=false
 const buttons=document.querySelectorAll('input,textarea,select,button:not(#cancel)')
 buttons.forEach(b=>b.disabled=true);$('cancel').hidden=$('progress').hidden=false;$('progress').value=0
 const {selected,first,FPS,prefix,pace,frames,ids,name}=exportPlan()
 const chk=()=>{if(cancelled)throw Error('Đã hủy xuất video.')}
 try{
  msg.textContent='Chuẩn bị quốc kỳ…'
  const waitUntil=performance.now()+6000
  while(ids.some(id=>!flags[id]?.ok&&!flags[id]?.failed)&&performance.now()<waitUntil){chk();await new Promise(r=>setTimeout(r,70))}
  const missing=ids.filter(id=>!flags[id]?.ok)
  if(missing.length&&!confirm('Chưa tải được cờ '+missing.join(', ')+'. Xuất với mã nước thay thế?'))throw Error('Đã hủy xuất video.')
  msg.textContent='Chuẩn bị âm thanh…'
  let track=null
  if($('music').checked||$('fx').checked){
   // Supply channel views lazily, avoiding a full stereo PCM allocation for long films.

   // Read only the PCM block requested by the encoder.
   let cursor=0
   track={length:Math.round(frames*rate/FPS),sampleRate:rate,read(off,len,buf,vol){
    const boundary=prefix*rate
    let i=off
    if(i<boundary){
     const hook=hookAudio().getChannelData(0)
     for(;i<Math.min(off+len,boundary);i++)buf[i-off]=hook[i]*vol
    }
    while(i<off+len&&cursor<selected.length){
     const l=selected[cursor],offset=(l.start-first)*rate
     const limit=boundary+Math.ceil((offset+l.sec*rate)/pace)
     if(i>=limit){cursor++;continue}
     const samples=score(l).getChannelData(0)
     const until=Math.min(off+len,limit)
     for(;i<until;i++){
      const p=max(0,(i-boundary)*pace-offset),j=Math.floor(p)
      buf[i-off]=(samples[j]+(p-j)*((samples[j+1]??samples[j])-samples[j]))*vol
     }
    }
    buf.copyWithin(len,0,len)
   }}
  }
  film.width=+$('size').value;film.height=film.width*9/16
  const count=min(4,Math.floor((navigator.hardwareConcurrency||2)/2),navigator.deviceMemory<=4?2:4)
  const enabled=$('parallel45').checked&&count>=2&&window.Worker&&window.OffscreenCanvas&&window.createImageBitmap
  const parallel=enabled?{
   count,images:Object.entries(flags).filter(([,f])=>f.ok).map(([id,f])=>[id,f.im]),
   init:{project,prefix,first,pace,settings:{tracking:{checked:$('tracking').checked},directedCamera:{checked:$('directedCamera').checked},livingBase:{checked:$('livingBase').checked},actorReaction:{checked:$('actorReaction').checked},combatFx:{checked:$('combatFx').checked},atmosphere:{checked:$('atmosphere').checked}}}
  }:null
  surfaces.clear()
  let began=0
  const result=await renderSurvival({parallel,cv:film,draw:s=>draw(s<prefix?s-prefix:first+(s-prefix)*pace),track,FPS,N:frames,vol:+$('vol').value,chk,prog:(v,label)=>{
   const now=performance.now()
   if(!began&&v>=.05)began=now
   $('progress').value=v
   let status=label+' • '+Math.floor(v*100)+'%'
   if(v>.05&&v<.98&&now-began>1000){
    const ratio=(v-.05)/.92,speed=ratio*frames*1000/(now-began)
    status+=' • '+speed.toFixed(1)+' khung/giây • Còn khoảng '+clock(Math.ceil((1-ratio)*frames/speed))
   }
   msg.textContent=status
  }})
  download(result.blob,name+'.mp4');msg.textContent='Đã xuất '+clock(Math.round(frames/FPS))+' • '+pace+'× • '+FPS+' FPS • '+(result.blob.size/1e6).toFixed(1)+' MB'+result.warn
 }catch(e){msg.textContent=e.message}finally{
  surfaces.clear()
  film.width=+$('renderSize').value;film.height=film.width*9/16;busy=false;buttons.forEach(b=>b.disabled=false);$('cancel').hidden=$('progress').hidden=true;refresh();inspect30()
 }
}
if(opening71){
 $('scope').value='all'
 $('heartCut').textContent='Nạp lại tập 71'
 const studio=document.createElement('a')
 studio.className='tab';studio.href='survival.html';studio.textContent='← Về kịch bản cũ'
 $('heartCut').before(studio)
}
const arsenalTools=document.createElement('div')
arsenalTools.className='flex'
arsenalTools.style.margin='10px 0'
$('play').parentElement.after(arsenalTools)
function arsenalButtons(){
 arsenalTools.replaceChildren()
 if(opening71){
  const broken=stages.find(l=>l.arc?.k===8&&l.episode)
  const finale=stages.find(l=>l.rally)
  for(const [id,title,chapter,lane] of [['combatLand','Cận cảnh hỏa lực',4,'land'],['combatSea','Hiệu ứng dưới nước',3,'sea']]){
   const l=stages.find(l=>l.arc?.k===chapter&&l.flow)
   const u=l?.sim.tries.flatMap(r=>r.units).find(u=>u.lane===lane&&u.shots?.some(h=>h>=10&&h<23))
   const h=u?.shots.find(h=>h>=10&&h<23)
   if(h==null)continue
   const b=document.createElement('button')
   b.id=id;b.textContent='▶ V5.0 · '+title
   b.onclick=()=>{jump(l.start+(h-.68)*l.sec/30);$('play').click()}
   arsenalTools.append(b)
  }
  for(const [id,label,k] of [
   ['reactionGate','Va chạm ở cổng',0],
   ['reactionWater','Va chạm dưới biển',3]
  ]){
   const l=stages.find(l=>l.arc?.k===k&&l.flow&&l.sim.tries[0]?.hits?.length)
   if(!l)continue
   const b=document.createElement('button')
   const clockAt=l.sim.tries[0].hits[0].at
   b.id=id;b.textContent='▶ V4.9 · '+label
   b.onclick=()=>{jump(l.start+(clockAt-.7)*l.sec/30);$('play').click()}
   arsenalTools.append(b)
  }
  const power=stages.find(l=>l.arc?.k===5&&l.flow)
  const rooms=stages.find(l=>l.arc?.k===12&&l.flow)
  const shots=[
   ['baseSystems','Radar và thang máy',rooms?rooms.start+rooms.sec*.35:null],
   ['basePower','Mất điện và sửa máy',power?power.start+power.sec*(power.sim.split-.55)/30:null]
  ]
  for(const [id,label,time] of shots){
   if(time===null)continue
   const b=document.createElement('button')
   b.id=id;b.textContent='▶ V4.8 · '+label
   b.onclick=()=>{jump(time);$('play').click()}
   arsenalTools.append(b)
  }
  const cues=[
   ['cameraHook','Hook',-10],
   ['cameraMiddle','Sàn bật',broken?broken.start+broken.sec*(broken.episode.start-1.25)/30:null],
   ['cameraFinale','Vua Biển',finale?finale.start+finale.sec*rallyStart/30:null]
  ]
  for(const [id,label,time] of cues){
   if(time===null)continue
   const b=document.createElement('button')
   b.id=id;b.textContent='▶ V4.7 · '+label
   b.onclick=()=>{
    if(time<0)$('seek').min=-10
    jump(time);$('play').click()
   }
   arsenalTools.append(b)
  }
 }
 const run=stages.find(l=>l.chapter===1)
 const mixed=stages.find(l=>l.chapter===9)
 for(const [l,label,when] of [[run,'Đổi hướng',7.55],[mixed,'Phản lực & va chạm',14]]){
  if(!l)continue
  const b=document.createElement('button')
  b.textContent='▶ V4.6 · '+label
  b.onclick=()=>{jump(l.start+l.sec*when/30);$('play').click()}
  arsenalTools.append(b)
 }
 for(const [k,title,at] of [[2,'Giữ cổng',0],[3,'Tháp phòng không',13],[5,'Phá khiên',16.3],[8,'Tia điện',18],[14,'Vòm chắn',20],[15,'Tổng lực',20]]){
  const l=stages.find(l=>l.chapter===k)
  if(!l)continue
  const b=document.createElement('button');b.textContent='▶ '+title
  b.onclick=()=>{jump(k===2&&l.i?l.start-stages[l.i-1].sec*4/30:l.start+at*l.sec/30);$('play').click()}
  arsenalTools.append(b)
 }
}
const heartCut={"version": 1, "levels": [{"name": "The Last Ferry", "sec": 42, "add": ["US"], "chapter": 1, "rooms": 0, "count": 15, "type": "sailor", "front": "land", "boss": "", "incident": "off", "ally": "NZ", "simulation": "flow"}, {"name": "Pier Nine", "sec": 45, "add": ["PH"], "chapter": 2, "rooms": 0, "count": 22, "type": "runner", "front": "land", "boss": "", "incident": "off", "ally": "TH", "simulation": "flow"}, {"name": "Incoming Wings", "sec": 50, "add": ["JP"], "chapter": 3, "rooms": 0, "count": 29, "type": "wing", "front": "auto", "boss": "", "incident": "off", "ally": "FR", "simulation": "flow"}, {"name": "Below Sea Level", "sec": 66, "add": ["ID"], "chapter": 4, "rooms": 1, "count": 35, "type": "armor", "front": "sea", "boss": "", "incident": "off", "ally": "NO", "simulation": "flow"}, {"name": "Coral Shells", "sec": 50, "add": ["AU"], "chapter": 5, "rooms": 2, "count": 36, "type": "armor", "front": "mixed", "boss": "reef", "incident": "off", "ally": "DE", "simulation": "flow"}, {"name": "Blackout Bay", "sec": 76, "add": ["VN"], "chapter": 6, "rooms": 3, "count": 45, "type": "runner", "front": "sea", "boss": "", "incident": "off", "ally": "IT", "simulation": "flow"}, {"name": "Mirror Flock", "sec": 55, "add": ["GB"], "chapter": 7, "rooms": 4, "count": 44, "type": "wing", "front": "mixed", "boss": "", "incident": "off", "ally": "ES", "simulation": "flow"}, {"name": "Into the Vortex", "sec": 85, "add": ["IN"], "chapter": 8, "rooms": 5, "count": 60, "type": "armor", "front": "sea", "boss": "", "incident": "off", "ally": "SE", "simulation": "flow"}, {"name": "Broken Deck", "sec": 54, "add": ["BR"], "chapter": 9, "rooms": 6, "count": 48, "type": "runner", "front": "mixed", "boss": "", "incident": "off", "ally": "PL", "simulation": "flow"}, {"name": "Polar Wind", "sec": 65, "add": ["FI"], "chapter": 10, "rooms": 7, "count": 58, "type": "wing", "front": "mixed", "boss": "", "incident": "off", "ally": "AR", "simulation": "flow"}, {"name": "Spore Tide", "sec": 64, "add": ["CA"], "chapter": 11, "rooms": 8, "count": 62, "type": "sailor", "front": "mixed", "boss": "", "incident": "off", "ally": "TR", "simulation": "flow"}, {"name": "The Ink Curtain", "sec": 90, "add": ["KR"], "chapter": 12, "rooms": 9, "count": 75, "type": "armor", "front": "sea", "boss": "reef", "incident": "off", "ally": "ZA", "simulation": "flow"}, {"name": "Electric Skies", "sec": 80, "add": ["SG"], "chapter": 13, "rooms": 9, "count": 76, "type": "wing", "front": "mixed", "boss": "", "incident": "off", "ally": "PT", "simulation": "flow"}, {"name": "Vanishing Horde", "sec": 89, "add": ["MX"], "chapter": 14, "rooms": 9, "count": 80, "type": "armor", "front": "mixed", "boss": "", "incident": "off", "ally": "CL", "simulation": "flow"}, {"name": "The Second Heart", "sec": 90, "add": ["MY"], "chapter": 15, "rooms": 9, "count": 80, "type": "armor", "front": "mixed", "boss": "captain", "incident": "off", "ally": "NL", "simulation": "flow"}]}
$('heartCut').onclick=()=>{
 if(!opening71){location.href='survival.html?episode=71';return}
 try{localStorage.setItem(key+'.backup',JSON.stringify(project));install(heartCut);$('restore').hidden=false}catch(e){error(e)}
}
$('jumpHeart').onclick=()=>{
 const stage=stages.find(l=>l.flow&&l.arc?.k===14&&l.boss)
 if(!stage)return
 jump(stage.start+(stage.sim.split-3.25)*stage.sec/30);$('play').click()
}
try{$('restore').hidden=!localStorage.getItem(key+'.backup');install(JSON.parse(localStorage.getItem(key)||'null')||(opening71?heartCut:campaign))}catch(e){install(campaign);error(e)}

})();