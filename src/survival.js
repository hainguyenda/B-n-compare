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
// Every crew member owns one seat for the entire level. Overflow uses
// another deck instead of taking an existing country's place.
const terrain={land:['land'],air:['air'],sea:['sea'],mixed:['land','air','sea']}
function lanes(l){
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
  const start=mode==='chain'?5.8+n*7:10.5+(l.i*3)%7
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
 const water=l.story.some(e=>e.kind==='flood')||lanes(l).includes('sea')||rows[2].length||rows[3].length||l.rooms
 const wide=max(...rows.map(a=>a.length))
 const half=max(116+min(9,l.rooms)*13,wide*27+15,min(255,95+l.crew.length*8))
 const stations=rows.flatMap((group,row)=>group.map((p,j)=>{
  const r=min(33,Math.floor((half-9)/group.length)-4)
  let side=j%2?1:-1
  const x=640+side*(half-r-10-Math.floor(j/2)*((half-r-10)*2/max(1,group.length-1)))
  return {...p,inner:j>1,r,x,y:[399,209,548,648,303][row]-r,side}
 }))
 return {rows,stations,half,water,deep:rows[3].length||l.rooms>3,air:rows[1].length||lanes(l).includes('air')}
}
function harbor(){
 const {half,water,deep,air,rows}=L.layout,w=half*2,x=640-half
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
 for(let i=0;i<11;i++){
  const u=i*130
  rod(u,412,u,489,13,'#11394f');rod(u,413,u+36,451,7,'#144054')
 }
 for(let i=0;i<26;i++){plate(i*50,401,50,23,i%2?'#915039':'#ab623e',2);box(i*50+2,402,46,4,'#f5ba70');dot(i*50+9,415,2,ink)}
 for(let i=0;i<37;i++)line(i*36,431+3*sin(i+t*3),i*36+36,431+3*sin(i+1+t*3),3,'#92f6ff')
 function hall(y,h,sub,n){
  const shell=sub?'#427495':M?'#41536d':'#ab633b'
  plate(x,y,w,h,shell,12,5)
  plate(x+8,y+7,w-16,h-14,grad(y,y+h,navy,sub?'#056582':'#894440'),8)
  let count=min(9,max(1,n))
  for(let k=0;k<count;k++){
   const a=x+10+k*(w-20)/count,b=(w-20)/count
   line(a,y+8,a,y+h-8,3,ink)
   box(a+b*.2,y+10,b*.6,4,sub?mint:gold,3)
   for(let j=0;j<3;j++)box(a+6+j*7,y+h-27,4,12,j===Math.floor(t*3+k)%3?gold:'#557789')
   dot(a+2,y+4,2,white)
  }
  for(let j=0;j<5;j++)line(626,y+22+j*13,654,y+22+j*13,4,'#829caf')
  for(const d of [-1,1])line(640+d*13,y+15,640+d*13,y+h-8,3,ink)
 }
 if(water){
  // Sealed observation ports and animated ballast tanks.
  for(let side of [-1,1]){
   const u=640+side*(half-24)
   rod(u,424,u,459,15,'#286183')
   for(let j=0;j<3;j++)box(u-7,432+7*j,14,3,mint)
  }
  plate(609,420,62,70,steel);for(let i=0;i<3;i++)box(626,431+12*i,28,6,mint)
  hall(452,104,true,Math.ceil(L.rooms/2))
  if(deep)hall(555,102,true,Math.ceil(L.rooms/2))
  for(const d of [-1,1]){
   const a=640+d*half
   plate(a-9,466,18,78,steel,7);dot(a,478,4,mint)
   glow(a,478,23,'#7fffff77')
  }
 }
 hall(303,102,false,3)
 if(rows[4].length||air)hall(208,100,false,3)
 const top=air?210:rows[4].length?210:306
 plate(x-8,top,w+16,12,steel)
 plate(606,top-60,68,60,navy)
 for(let j=0;j<3;j++)box(611+20*j,top-54,17,48,'#ffa740',3)
 poly([[594,top-60],[640,top-88],[686,top-60]],hot);rim()
 glow(640,top-30,56,'#ffcc6699');dot(640,top-30,13,white)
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

function battle(){
 const {half,stations}=L.layout,fronts=lanes(L),effects=[]
 const guns=stations.filter(p=>!p.inner&&['gate','roof','sea'].includes(p.job)).map(p=>({...p,events:[]}))
 const base=half+640
 for(const lane of fronts)for(const side of [-1,1]){
  const job={land:'gate',air:'roof',sea:'sea'}[lane]
  if(!guns.some(g=>g.side===side&&g.job===job)){
   guns.push({auto:true,job,side,x:640+side*half,y:lane==='sea'?516:lane==='air'?214:374,events:[]})
  }
 }
 function fire(side,lane,X,Y,h,j){
  if(t<h-flight-1.3||t>h+.45)return
  const job={land:'gate',air:'roof',sea:'sea'}[lane]
  let gun=guns.find(g=>g.side===side&&g.job===job)
  if(!gun&&lane!=='sea')gun=guns.find(g=>g.side===side&&g.job==='gate')
  if(!gun){
   gun=guns.find(g=>g.auto&&g.side===side&&g.job===job)
   if(!gun){
    gun={auto:true,job,side,x:640+side*half,y:lane==='sea'?516:lane==='air'?214:374,events:[]}
    guns.push(gun)
   }
  }
  gun.events.push({X,Y,h})
  if(t>=h)effects.push([side,X,Y,t-h,lane==='sea'?mint:gold])
 }
 for(let j=L.count-1;j>=0;j--){
  const h=timing(L,j),d=t-h,side=j%2?1:-1
  const lane=fronts[(Math.floor(j/2)+j%2)%fronts.length]
  const fly=lane==='air',sea=lane==='sea',s=.78+.19*R(j),speed=L.type==='runner'?171:118
  if(d>=0)kills++
  if(d>1.32)continue
  const X=base+max(93,(1280-base)*(.24+.41*R(j+3)))
  const x=X+max(0,-d)*speed
  const height=u=>sea?556+52*sin(u*1.8+j):fly?249+33*sin(u*2+j):399
  const y=height(t),Y=height(h)
  if(x<1410){
   at(640,0);c.scale(side,1);c.translate(-640,0)
   if(d<0){
    if(sea)abyss(x,y,s,j)
    else{
     if(!fly)oval(x,399,24,5,'#1a223866')
     zombie(x,y,s,L.i+j,false,false,fly)
    }
    if(L.groups.scout.length&&d>-.95)star(x,y-(sea?51:135*s),8,gold)
   }else if(sea){
    c.save();c.globalAlpha=1-ease((d-.52)/.77);abyss(X+d*49,Y+77*ease(d),s,j,true);end()
   }else fall(X,Y,s,j+L.i,d,false,fly)
   end()
  }
  fire(side,lane,X,sea?Y:Y-70*s,h,j)
 }
 if(L.boss){
  const side=L.boss==='reef'?-1:1,size=L.boss==='reef'?1.92:2.07
  const bossX=u=>1450-(1450-base-214)*ease((u-3)/7)-12*ease((u-17)/6)
  let damage=0
  for(let j=0;j<13;j++){
   const h=(178+j*6)/10
   if(t>=h)damage++
   fire(side,'land',bossX(h)-16,399-size*(70+12*sin(j)),h,j)
  }
  at(640,0);c.scale(side,1);c.translate(-640,0)
  if(t<25)zombie(bossX(t),399,size,0,true)
  else{kills++;fall(bossX(25),399,size,0,t-25,true)}
  end()
  if(t>5&&t<25){plate(457,23,366,59,navy,13);txt(L.boss==='reef'?'CORAL TITAN':'DROWNED CAPTAIN',640,52,22);box(469,63,342*(1-damage/13),8,hot,4)}
 }
 for(const p of stations)if(p.inner||!['gate','roof','sea'].includes(p.job))helper(p)
 for(const p of guns)defender(p,p.job==='sea'?mint:p.job==='roof'?gold:aqua,p.events.sort((a,b)=>a.h-b.h))
 for(const [side,x,y,d,q] of effects)impact(640+side*(x-640),y,d,q)
}

function zombie(x,y,s,i,B=false,fallen=false,fly=false){
let p=t*(B?3:7)+i*9,f=fallen?.18:sin(p),skin=B?'#6bcab0':['#99d389','#5fc7ac','#b4a7dc'][i%3],coat=B?(L.boss==='reef'?'#ba4042':'#693957'):[steel,'#ac493b','#655184','#397975'][i%4],sm=B?sin(PI*ease((t-11.2)/1.6))+sin(PI*ease((t-16.2)/1.6)):0
at(x,y,s,B?.1*sm:.065*f)
for(let a of [-1,1]){let u=a*15*f,h=4+max(0,a*cos(p))*10;rod(a*6,-40,u,-22-h,11,navy);rod(u,-22-h,u*1.4,-h,10,steel);plate(u*1.4-13,-8-h,21,10,ink)}
c.translate(0,-abs(f)*4)
function arm(a){let j=-30+a*9-22*sm,v=-62+a*6+6*f-29*sm;rod(a*12,-61,j,-54+a*8,12,coat);rod(j,-54+a*8,j-19,v,10,skin);at(j-19,v,1,.2*f)
if(B){oval(-4,0,14,12,'#e95443');rim();for(let b of [-1,1]){poly([[-7,0],[-23,b*15],[-33,b*5],[-20,b*6]],'#ff8045');rim()}}
else for(let k=-1;k<=1;k++)rod(0,k*2,-9,k*5,3,skin)
end()}
if(B&&L.boss==='reef') for(let a of [-1,1]){rod(12,-98,44,-119+a*24,7,'#ff8350');dot(44,-119+a*24,6,gold)}
if(!B&&fly){for(let a of [-1,1]){at(8,-60,1,a*.63*sin(t*8));poly([[0,0],[60,-42],[47,-5],[65,5],[15,18]],'#a077ca');rim();end()}}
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
// Role groups are allocated once when loading the timeline.
const jobs={gate:'Giữ cổng',roof:'Canh mái',repair:'Sửa cổng',power:'Năng lượng',medic:'Cứu thương',scout:'Trinh sát',sea:'Phòng thủ biển'}
const keys=Object.keys(jobs)
function positions(l,crew,level){
 const chosen=l.roles??{}
 if(typeof chosen!=='object'||Array.isArray(chosen)||Object.entries(chosen).some(([id,job])=>!crew.includes(id)||!keys.includes(job)))throw Error('Phân công không hợp lệ ở cấp '+(level+1))
 const groups=Object.fromEntries(keys.map(k=>[k,[]]))
 const defaults=['gate','repair','roof','sea','scout','medic','gate','sea','roof','power']
 crew.forEach((id,i)=>{
  let role=chosen[id]??(crew.length===2&&i===1?'roof':defaults[i%defaults.length])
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
$('assign').onclick=()=>assign(false)
$('auto').onclick=()=>assign(true)
function defender(p,q,events){
 const {side,y}=p,x=640+side*(p.x-640)
 const scale=p.auto?.58:p.r/39
 const next=events.find(e=>e.h>=t)||events.at(-1)
 const tilt=next?Math.atan2(next.Y-y-13*scale,next.X-x-9*scale):0
 const age=next?t-next.h+flight:2
 const kick=age>=0&&age<.19?Math.sin(PI*age/.19):0
 const bob=1.5*sin(t*5)
 if(!p.auto)ball(p.i,p.x-side*2*kick,y+bob,p.r,side)
 else{plate(p.x-16,y-12,32,30,steel);dot(p.x,y,10,navy);dot(p.x,y,6,q)}
 at(640,0);c.scale(side,1);c.translate(-640,0)
 at(x+(9-6*kick)*scale,y+13*scale+bob,scale,tilt-kick*.06)
 poly([[-25,-9],[-4,-6],[15,-11],[23,9],[-7,7],[-24,15]],'#925536');rim(ink,4)
 plate(11,3,14,23,navy,4)
 plate(28,3,17,19,steel,4)
 plate(42,-7,38,14,'#495671',3)
 plate(69,-10,15,20,navy,4);box(75,-8,5,16,q)
 plate(-1,-13,57,26,grad(-13,13,'#677e99','#243454'),6,4)
 box(4,-9,47,4,'#afcee0',2);box(8,-2,32,5,q,2)
 for(let i=0;i<3;i++)line(41+i*4,-3,41+i*4,6,2,ink)
 plate(7,-24,29,10,navy,4);dot(32,-19,4,q)
 if(!p.auto)for(let u of [8,46]){oval(u,12,11,9,white);rim(ink,3);line(u+2,10,u+4,15,2,'#92a5bc')}
 if(age>=0&&age<.12){glow(90,0,50,q+'a0');star(91,0,26-90*age,gold,8);star(91,0,14,white)}
 end()
 for(const e of events){
  let d=t-e.h+flight
  if(d<0||d>flight)continue
  const a=Math.atan2(e.Y-y-13*scale,e.X-x-9*scale),u=d/flight
  const dist=min(86*scale,Math.hypot(e.X-x-9*scale,e.Y-y-13*scale)*.82)
  const sx=x+9*scale+dist*cos(a),sy=y+13*scale+dist*sin(a)
  at(sx+(e.X-sx)*u,sy+(e.Y-sy)*u,1,a)
  let length=min(66,Math.hypot(e.X-sx,e.Y-sy)*u)
  glow(0,0,27,q+'b0');line(-length,0,0,0,11,'#16233877');line(-length,0,0,0,7,q);line(-length*.6,0,0,0,3,white)
  oval(0,0,10,5,q);rim(ink,1.5);oval(2,-1,5,2,white);end()
 }
 end()
}
const flight=.44
function fall(x,y,s,i,d,boss=false,fly=false){
 let duration=boss?1.92:1.32,ground=399
 if(d>=duration)return
 const u=d/duration,k=ease((u-.06)/.5),bounce=sin(PI*min(1,max(0,(u-.56)/.18)))
 const xx=x+(boss?38:56)*ease(u*1.75),yy=y+(ground-y)*k-24*sin(k*PI)-bounce*7-17*s*k
 at(xx,yy,1,k*1.54-bounce*.11)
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

function install(data,which=0){
 if(data?.version!==1||!Array.isArray(data.levels)||data.levels.length<1||data.levels.length>50)throw Error('Cần JSON Survival version 1 với 1–50 cấp.')
 let start=0,crew=[],down=0
 const next=data.levels.map((l,i)=>{
  const valid=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b
  if(!l||typeof l.name!=='string'||!l.name.trim()||l.name.length>24||!valid(l.sec,4,90)||!valid(l.count,3,60)||!valid(l.rooms,0,9)||!['runner','sailor','wing','armor'].includes(l.type)||!['','reef','captain'].includes(l.boss))throw Error('Kiểm tra tên, thời lượng, phòng, zombie và boss ở cấp '+(i+1))
  if(!Array.isArray(l.add)||l.add.some(x=>typeof x!=='string'||!/^[A-Z]{2}$/.test(x)))throw Error('Mã nước ở cấp '+(i+1)+' phải có hai chữ in hoa.')
  crew=crew.concat(l.add)
  if(!crew.length||crew.length>50||new Set(crew).size!==crew.length)throw Error('Cần 1–50 nước, không trùng mã. Kiểm tra cấp '+(i+1))
  if(l.front!==undefined&&!['auto','mixed','land','air','sea'].includes(l.front))throw Error('Mặt trận không hợp lệ ở cấp '+(i+1))
  let row={...l,crew,i,start,down,groups:positions(l,crew,i)}
  row.story=story(row);row.layout=plan(row);start+=l.sec;down+=l.count+Number(!!l.boss);return row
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
function ball(i,x,y,r,side=1){
 if(i>=L.crew.length)return
 const id=L.crew[i],f=flags[id]
 if(crisis&&crisis.id===i&&crisis.age>=0){
  glow(x,y,r*1.75,'#60fddeaa')
  dot(x,y,r+4,'#6affee33');rim(mint,2)
 }
 CountryballEngine.drawCountryball(c,{x,groundY:y+r,radius:r,time:t,lookDir:side,flagImg:f?.ok?f.im:null,emotion:t>26?'happy':crisis?.damage>.5?'shocked':'angry',fallbackColor:['#ef5036','#358fdc','#009668'][i%3]})
 if(r>=16){plate(x-17,y-r-17,34,18,navy,6,1);txt(id,x,y-r-3,15)}
}
// Introduce pauses between waves and concentrate arrivals in the last rush.
const timing=(l,j)=>{
 const u=j/max(1,l.count-1)
 if(l.count<8)return 3+21*u
 return 3+17*u+2*ease((u-.28)*24)+2*ease((u-.62)*24)
}
function draw(time){
 L=stages.find(l=>time<l.start+l.sec)||stages.at(-1)
 t=(time-L.start)*30/L.sec;M=L.rooms>6||L.i>=9;kills=L.down
 crisis=incidentState(L,t)
 c.setTransform(film.width/1280,0,0,film.height/720,0,0)
 c.lineJoin=c.lineCap='round'
 let shake=0
 for(let h of [...L.story.map(e=>e.start),...(L.boss?[25]:[])])if(t>h)shake+=11*Math.exp(-6*(t-h))
 at(0,0);c.translate(shake*sin(t*60),shake*cos(t*75))
 sky();weather();harbor();damageScene();battle()
 end()
 readout()
 plate(21,19,366,71,navy,13);plate(27,25,74,59,gold);txt('LV '+(L.i+1),64,63,26,ink)
 txt(L.name.toUpperCase(),243,51,min(27,475/L.name.length),white);txt(L.crew.length+' COUNTRIES',242,76,18,mint)
 plate(1025,19,230,65,navy,13);txt('ZOMBIES DOWN',1102,60,20);txt(String(kills),1203,62,31,gold)
 if(t>=2.6&&t<26&&!crisis){
  const n=t<9?0:t<16?1:2
  plate(510,665,260,42,navy,10)
  txt(['WAVE 1','WAVE 2','FINAL RUSH'][n],585,692,20,white)
  for(let j=0;j<3;j++)box(650+j*35,681,28,10,j<=n?gold:steel,3)
 }
 if(t<2.6||t>=27){
  const intro=t<2.6
  const title=intro?(L.add.slice(0,6).join(' + ')||'NEXT WAVE'):L.i===stages.length-1?'HARBOR SAVED':'WAVE CLEAR'
  const w=Math.min(480,Math.max(195,title.length*19+36))
  at(640,51);c.globalAlpha=intro?1-ease((t-2.1)*2):ease((t-27)*3)
  plate(-w/2,-27,w,56,navy,12);txt(title,0,11,Math.min(32,780/title.length),intro?gold:mint);end()
 }
 if(t>26&&L.i===stages.length-1)for(let j=0;j<58;j++){at(R(j)*1280,(t-26)*194-R(j+4)*510,1,t*5+j);box(0,0,8,14,[mint,gold,hot][j%3]);end()}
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
  for(let i=0;i<l.count;i++){
   let h=timing(l,i);ping(h)
   const fs=lanes(l)
   if(fs[(Math.floor(i/2)+i%2)%fs.length]==='sea')for(let k=0;k<3;k++)note(h*scale+k*.051,.125,270+110*k,.096,1080)
  }
  if(l.boss)for(let j=0;j<13;j++)ping(17.8+j*.6)
  for(const e of l.story){
   for(let k=0;k<3;k++)note((e.start-1.85+.47*k)*scale,.19,480+k*110,.105)
   for(let k=0;k<4;k++)note(e.finish*scale+k*.09,.37,[392,494,587,784][k],.12)
   if(e.kind==='storm')note(e.start*scale,1.8,0,.19,0,true)
   if(e.kind==='flood')for(let j=0;j<13;j++)note((e.start+j*.27)*scale,.2,190+120*R(j),.11,930)
  }
  for(let s of [...l.story.map(e=>e.start),...(l.boss?[25]:[])]){note(s*scale,.8,96,.42,-89);note(s*scale,.58,0,.17,0,true)}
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
 const shift=L.crew.join(' · ')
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
 for(let id of ['name','type','boss','front','incident'])l[id]=$(id).value.trim()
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