// The last train: its passengers, the trouble outside the wall and the old whistle that brings it home.
import {c,ink,gold,cream,cos,sin,PI,tau,max,min,abs,floor,atan2,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,arc as A,ring as G,grad as gr,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {teams} from './levels.mjs'
import {stamp} from './actors.mjs'
import {hero,path} from './field/action.mjs'
import {burst} from './field/stage.mjs'
const red='#a33a2e',dark='#3c4147',brass='#f0b63e'
// ---------- art ----------
function civ(k,mood){
 O(0,19,17,6,'#1b152566',null)
 D(0,0,21,'#30262d',ink,2.6)
 c.save();c.beginPath();c.arc(0,0,20.5,0,tau);c.clip()
 // Keep the star above the eyes.
 if(teams[k]==='VN'){R(-23,-23,46,46,'#ed3032',null);star(0,-11,8.5,'#ffe441')}else fabric(teams[k],46,42)
 c.fillStyle=gr(-10,-18,8,22,'#fffbe04a','#fff4cf00','#17102666');c.fillRect(-22,-22,44,44);c.restore()
 D(0,0,21,null,ink,2.8)
 for(let j of [-1,1]){
  if(mood===2)A(7*j,2,5,PI*1.08,PI*1.92,ink,3.4)
  else{O(7*j,mood?0:1,mood?6.6:5,mood?8:6.5,'#ffffff',ink,2);if(mood)D(7*j,1,1.9,ink,null)}
 }
 if(mood===1){O(0,13,4,3.6,'#4a1d22',ink,1.6);L([-13,-10,-6,-13],ink,2.4);L([13,-10,6,-13],ink,2.4)}
 if(mood===2){c.beginPath();c.arc(0,8,5.5,0,PI);c.closePath();c.fillStyle='#4a1d22';c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke()}
}
function coachArt(k){
 R(-112,-38,232,88,'#1b152570',null,12)
 for(let j of [-1,1]){R(-96,j*41-7,56,14,'#2b2930',ink,4,3);R(42,j*41-7,56,14,'#2b2930',ink,4,3)}
 R(-114,-42,228,84,red,ink,12,4)
 R(-110,-38,220,9,'#d3614a',null,5);R(-110,29,220,9,'#6f231f',null,5)
 R(-108,-30,216,6,cream,null,2);R(-108,24,216,6,cream,null,2)
 for(let j=-2;j<=2;j++){R(j*42-20,-22,40,44,'#1d2a33',ink,7,3);R(j*42-17,-19,34,38,'#ffd98a',null,5);R(j*42-17,-19,34,38,'#8a5a2c55',null,5)}
 for(let x of [-109,109])for(let j of [-1,1])screw(x,j*35,2.4)
}
function engineArt(){
 R(-122,-34,262,84,'#1b152570',null,14)
 for(let j of [-1,1])for(let x=-96;x<100;x+=48){D(x+12,j*40,17,'#2c2a32',ink,4);D(x+12,j*40,6,'#a9a18c',ink,2)}
 for(let j of [-1,1]){R(-86,j*42-4,168,8,'#c9c2a8',ink,3,2)}
 P([104,-50,150,-16,162,0,150,16,104,50],'#d8a63a',ink,4)
 for(let j=-2;j<=2;j++)L([106,j*19,150-abs(j)*13,j*7],ink,5)
 R(-24,-31,140,62,dark,ink,16,4)
 R(-20,-27,132,12,'#6b7780',null,6)
 for(let x of [-4,34,72]){R(x,-31,9,62,brass,ink,2,2)}
 D(92,0,15,'#22242a',ink,4);D(92,0,8,'#0d0e12',null)
 D(54,0,13,brass,ink,3);D(51,-3,5,'#ffe9a6',null)
 D(17,0,10,'#8a3a30',ink,3)
 R(-122,-45,104,90,red,ink,10,4);R(-117,-40,94,10,'#d3614a',null,5)
 R(-112,-26,84,52,'#7d2a25',ink,6,3);txt('17',-70,2,46,cream,'center',undefined,5)
 for(let j of [-1,1]){D(121,j*30,9,'#fff6c8',ink,3)}
}
function cabooseArt(){
 R(-92,-36,190,84,'#1b152570',null,12)
 for(let j of [-1,1]){R(-76,j*40-7,46,14,'#2b2930',ink,4,3);R(34,j*40-7,46,14,'#2b2930',ink,4,3)}
 R(-94,-42,188,84,'#7a5a3a',ink,9,4)
 for(let j=-34;j<40;j+=11)L([-90,j,-6,j],'#5b412a',2)
 R(4,-38,86,76,red,ink,8,4);R(20,-20,54,40,'#7d2a25',ink,6,3);txt('17',47,1,32,cream,'center',undefined,4)
 for(let j of [-1,1])L([-92,j*39,-4,j*39],brass,5)
 L([-92,-39,-92,39],brass,5)
 for(let j of [-1,1]){D(-94,j*33,7,'#ff5b45',ink,2.5)}
}
export function trainArt(make){
 const s=(w,h,f,k=2.2)=>stamp(make,w,h,f,k)
 return {civs:teams.map((_,k)=>[0,1,2].map(m=>s(52,54,()=>civ(k,m),2.8))),
  coach:s(256,112,coachArt),engine:s(340,122,engineArt),caboose:s(212,112,cabooseArt)}
}
export function civilian(art,k,x,y,m=0,sc=1,a=0){at(x,y,a,sc);c.drawImage(...art.civs[k][m]);end()}
function coupler(x){R(x-16,-7,32,14,'#4b4a52',ink,3,3)}
// 28 passengers ride behind glass. Vietnam's and Japan's kids have the rear deck to themselves.
export function coach(art,j,x,T,mood,shake=0){
 at(x,sin(T*7+j*1.7)*1.6+shake*3*sin(T*31+j*2),shake*.012*sin(T*23+j))
 coupler(-126);c.drawImage(...art.coach)
 for(let i=-2;i<=2;i++){
  const k=2+(j*5+i+2)
  if(k>29){R(i*42-10,-9,20,20,'#8b5b34',ink,3,2.5);R(i*42-5,-13,10,5,null,ink,2,2.5);continue}
  const b=mood===2?abs(sin(T*9+k*1.3))*5:sin(T*(mood?17:4)+k)*(mood?2.2:1)
  at(i*42,2-b,0,.78);c.drawImage(...art.civs[k][mood]);end()
  L([i*42-14,-16,i*42-4,-16],'#ffffff99',3)
 }
 end()
}
export function engine(art,x,T,run,lights=1){
 at(x,sin(T*8)*1.4*run)
 if(lights>0)for(let j of [-1,1])P([120,j*30,520,j*30-120,520,j*30+120],gr(120,0,520,0,'#fff3b5'+Math.round(130*lights).toString(16).padStart(2,'0'),'#fff3b500'),null)
 coupler(-134);c.drawImage(...art.engine)
 if(lights>0)for(let j of [-1,1])glow(122,j*30,60,'#fff3b5',.8*lights)
 for(let i=0;i<9;i++){
  const f=(T*(run?1.5:.45)+i/9)%1,r=9+30*f
  O(92-(run?230:36)*f+12*sin(i*3+T),-(run?18:60)*f+16*sin(i*5)*f,r,r*.86,'rgba(222,214,200,'+(.5*(1-f)).toFixed(3)+')',null)
 }
 end()
}
function rails(a,b){
 for(let j=Math.ceil(a/32)*32;j<b;j+=32)R(j,-37,11,74,'#70523b',ink,2)
 for(let s of [-1,1]){L([a,s*23,b,s*23],ink,9);L([a,s*23,b,s*23],'#b0b1a1',4)}
}
export function whistle(x,y,s,a=0,shine=0){
 at(x,y,a,s)
 P([-4,-13,-17,-40,2,-52,20,-38,6,-13],null,'#1f1a20',7);P([-4,-13,-17,-40,2,-52,20,-38,6,-13],null,'#d8402f',4)
 R(-2,-14,46,17,brass,ink,4,3.4);D(0,3,18,brass,ink,3.4)
 R(8,-11,12,8,'#5a3a14',ink,2,2);D(0,3,8,'#c9882a',ink,2);L([4,-10,38,-10],'#fff0b0',3)
 A(-3,0,12,PI*1.05,PI*1.5,'#fff0b0',3.4)
 if(shine>0){spark(33,-17,16*shine,cream);spark(-14,-10,10*shine,cream)}
 end()
}
export function shout(str,x,y,size,color=cream,a=0,k=1){
 at(x,y,a,k);c.font='bold '+size+'px "Barlow Condensed", sans-serif';c.textAlign='center';c.textBaseline='middle'
 c.lineWidth=size*.2;c.strokeStyle='#1a151c';c.strokeText(str,0,0);c.fillStyle=color;c.fillText(str,0,0);end()
}
export function say(str,x,y,size,q,dur,dx=0){
 if(q<0||q>dur)return
 const u=E(q,0,.13)*(1-E(q,dur-.12,dur))
 c.font='bold '+size+'px "Barlow Condensed", sans-serif'
 const w=c.measureText(str).width+size*.95,h=size*1.55
 at(x,y,0,.7+.3*u);c.globalAlpha*=u
 P([-size*.35,-h*.3,size*.4,-h*.3,0,size*.62],'#fffbee',ink,size*.1)
 R(dx-w/2,-h-2,w,h,'#fffbee',ink,h*.36,size*.1)
 P([-size*.28,-h*.32,size*.33,-h*.32,0,size*.42],'#fffbee',null)
 txt(str,dx,-h/2,size,'#241d27','center');end()
}
// ---------- the stranded train: the film's opening and the picture Belgium receives in the last level ----------
const crowd=(()=>{
 const r=seed(4417),list=[]
 for(let i=0;i<210;i++){
  const top=i%2,x=-1000+1720*r(),near=r()**1.7,y=(top?-1:1)*(80+400*near)
  if(!top&&abs(x+70)<78&&y<260)continue
  list.push({x,y,ph:r()*6,size:15+7*r(),variant:floor(r()*8),a:top?PI/2:-PI/2})
 }
 for(let i=0;i<34;i++)list.push({x:600+250*r(),y:(r()-.5)*170,ph:r()*6,size:16+8*r(),variant:floor(r()*8),a:PI})
 return list.sort((a,b)=>a.y-b.y)
})()
function crawl(art,e,x,y,a,size,T,sp=12){
 at(x,y,a+.1*sin(T*sp+e.ph),size/18);c.drawImage(...art.walkers[e.variant][floor(((T*sp+e.ph)*1.3)%8+8)%8]);end()
}
function hand(x,y){D(x,y,7,cream,ink,2.6)}
const DX=-70
export function stranded(art,q,film){
 const T=q+3,pull=q
 // Another stretch of the same road, seen facing the other way.
 at(3230,-1450,0,-1,1);c.drawImage(art.raw,2000,300,2000,2300,2000,300,2000,2300);end()
 R(-1300,-1300,2600,2600,'#2a143c4d',null)
 rails(-1250,1250)
 for(let e of crowd)if(e.y<0)crawl(art,e,e.x,e.y+12*sin(T*2.2+e.ph),e.a,e.size,T)
 for(let j=0;j<4;j++)coach(art,j+1,160-244*j,T,1,1)
 engine(art,430,T,0,.45+.55*(sin(T*19)>.1))
 glow(430,0,210,'#ff3b22',.22+.2*sin(T*9))
 for(let e of crowd)if(e.y>=0)crawl(art,e,e.x+8*sin(T*1.7+e.ph),e.y+10*sin(T*2.4+e.ph),e.a,e.size,T)
 // The open door.
 const safe=film?E(q,2.35,2.75):0,shut=film?E(q,2.85,3.05):0
 R(DX-31,20,62,46,'#120f16',ink,4,4)
 if(shut<1){R(DX-27,24,54,38,'#f6bd5c',null,3)}
 const slip=film?0:E(q,3.42,3.98),tug=8*sin(T*8)+5*sin(T*13)
 const gx=DX+10*sin(T*3)+slip*6,gy=M(132+tug*.7,45,safe)+slip*74
 if(!film||q<2.6){
  // Three big ones have her by the feet.
  for(let j of [-1,0,1]){
   const x=gx+j*47,y=218+slip*70+7*sin(T*8+j)+safe*46-abs(j)*16
   if(safe<1)for(let s of [-1,1]){L([x+s*11,y-22,gx+j*9+s*4,gy+17],ink,12);L([x+s*11,y-22,gx+j*9+s*4,gy+17],'#8b9968',6.5)}
   crawl(art,{ph:j*2,variant:[6,4,1][j+1]},x,y,-PI/2-j*.3,31,T,9)
  }
 }
 if(film&&q>.9&&shut<1)for(let j of [-1,1])civilian(art,j<0?6:13,DX+j*19,34+tug*.3-6*E(q,.9,1.4),1,.72)
 const jy=57+tug*.22-safe*20
 if(shut<1){
  civilian(art,1,DX,jy,safe>.5?2:1,1.06,.05*sin(T*11))
  if(!film||q<2.55){
   if(slip<.25){L([DX-6,jy+16,gx-5,gy-17],ink,11);L([DX-6,jy+16,gx-5,gy-17],cream,5.5);hand(M(DX-6,gx-5,.5),M(jy+16,gy-17,.5))}
   else{hand(DX-3,jy+30);hand(gx-3,gy-31)}
  }
  civilian(art,0,gx,gy,safe>.5?2:1,1.06,.16*sin(T*9)*(1-safe)+slip*.7)
 }
 if(shut>0){R(DX-27,24,54*shut,38,red,ink,3,3);if(q<3.5){star(DX+20,70,30*(1-E(q,3.05,3.5)),cream,8);shout('SLAM!',DX+58,104,34,gold,-.12,1-E(q,3.2,3.5)+.001)}}
}
export function strandedCam(q,film,tall){
 const keys=film?[[0,DX,96,2.35],[1.5,DX,100,2.6],[3.15,DX,82,2.5],[4.1,140,10,1.32],[4.9,210,0,1.3]]
  :[[0,DX,104,2.75],[1.45,DX,108,2.9],[2.15,120,8,1.28],[2.95,150,8,1.32],[3.42,DX,112,2.75],[4,DX,134,3]]
 let [x,y,z]=path(q,keys)
 if(tall){z*=.93;if(!film&&q>1.4&&q<3.4)x=M(x,330,E(q,1.45,2.15)*(1-E(q,2.95,3.42)))}
 return [x+5*sin(q*23),y+4*cos(q*29),z]
}
// ---------- the finale, in level 15 seconds ----------
export const GRAB=86.4,BREATH=90.2,BLOW=91.95,CRACK=92.8,ENTER=93.4,IMPACT=95.6,TRAIN_V=430,OFF=1660
export const engineX=t=>-360+TRAIN_V*(t-IMPACT)
export const tailX=t=>engineX(t)-OFF-100
// Where Vietnam and Japan stand, in west gate coordinates.
export function stage15(k,t,n){
 if(t<84||k>1)return null
 const h=hero(k,84,n),home=hero(k,min(t,108),n)
 const keys=k===0?[[84,...h],[84.7,...h],[86.3,196,-214],[86.9,196,-214],[88.5,96,-14],[93.2,96,-14],[94.1,112,-112],[108,112,-112]]
  :[[84,...h],[85,...h],[87.9,176,46],[93,176,46],[94.1,186,-116],[108,186,-116]]
 return path(t,keys)
}
export function finaleBack(art,s,t){
 // Drawn on the ground, under the squad.
 if(t<ENTER||tailX(t)>3300)return
 const x=engineX(t),run=1
 for(let j=0;j<6;j++)coach(art,j,x-252-244*j,t,2)
 at(x-OFF,sin(t*7)*1.5);coupler(100);c.drawImage(...art.caboose)
 for(let k of [0,1]){const b=abs(sin(t*8+k*1.6))*9;civilian(art,k,-66+k*42,2-b,2,1.06);L([-66+k*42+(k?14:-14),-2-b,-66+k*42+(k?25:-25),-22-b+6*sin(t*14+k)],ink,8);L([-66+k*42+(k?14:-14),-2-b,-66+k*42+(k?25:-25),-22-b+6*sin(t*14+k)],cream,4)}
 end()
 engine(art,x,t,run,1)
}
export function finaleFront(art,s,t){
 if(t<84)return
 for(let k of [1,0]){
  const [x,y]=stage15(k,t,s.n),[u]=stage15(k,t+.05,s.n)
  const breath=k?0:E(t,BREATH,BLOW-.12)*(1-E(t,BLOW,BLOW+.9)),blow=k?0:E(t,BLOW,BLOW+.05)*(1-E(t,BLOW+1.1,BLOW+1.35))
  const sc=1.32*(1+.62*breath),walk=abs(x-u)>.4?abs(sin(t*13+k))*6:0,wave=t>96.4?abs(sin(t*8+k*2))*8:0
  at(x+(blow?3*sin(t*90):0),y-walk-wave)
  O(0,16+walk+wave,30*sc/1.3,11,'#22152388',null)
  at(0,0,.03*sin(t*5+k)-.12*breath,u>x+.4||t>96.4&&t%3<1.5?sc:-sc,sc);c.drawImage(...art.bodies[k][u>x+.4?0:2]);end()
  if(k===0&&t>GRAB){
   const lift=E(t,GRAB,GRAB+.35)
   if(t<88.7)whistle(6,-66,1.02*lift,-.15+.08*sin(t*6),E(t,GRAB+.2,GRAB+.6)*(.7+.3*sin(t*9)))
   else if(t<94.2){at(0,0,0,-1,1);whistle(26+21*breath,13,.86,.02+.05*sin(t*40)*blow,blow);end()}
   else whistle(0,28,.5,.1)
  }
  if(!(k===0&&t>GRAB&&t<88.7))flag(teams[k],0,-48*sc/1.3,38)
  end()
 }
 // The note itself: no radio, nothing for the Siren to jam.
 const w=t-BLOW
 if(w>0&&w<2.3){
  const [x,y]=stage15(0,BLOW,s.n)
  for(let i=0;i<8;i++){
   const r=(w-i*.11)*900
   if(r<20||r>1750)continue
   at(x-40,y);c.globalAlpha=(1-r/1750)*(1-E(w,1.7,2.3))
   A(0,0,r,PI-.62,PI+.62,'#2a1c12',19-r*.004);A(0,0,r,PI-.62,PI+.62,i%2?'#fff3c0':brass,12-r*.004);end()
  }
 }
}
export function finaleBoss(s,t){
 // She drops the moment the note reaches her. The train clears what is left.
 const [x,y]=s.boss.local(CRACK),h=t-CRACK
 if(h>=0&&h<1.4)for(let i=0;i<4;i++){const r=60+330*E(h,i*.1,.85+i*.12);at(x,y);c.globalAlpha=1-E(h,.3,1.1+i*.08);D(0,0,r,null,i%2?cream:'#cb80ff',9);end()}
 if(h>=0&&h<2.8)for(let i=0;i<6;i++){const a=t*3.2+i*tau/6;star(x+60+118*cos(a),y+66*sin(a),13+3*sin(t*9+i),i%2?gold:cream)}
 const u=t-IMPACT
 if(u>=0&&u<1.3){burst(x+10,y,u,140);for(let j=0;j<4;j++)burst(x+110*cos(j*1.6),y+95*sin(j*1.6),u-.06*j,80,j%2===1)}
}
export function finaleOver(t){
 // Screen space.
 const w=t-BLOW
 if(w>0&&w<1.75){
  const k=.5+.5*E(w,0,.12)+.16*sin(PI*clamp(w/.25)),a=1-E(w,1.4,1.75)
  at(0,0);c.globalAlpha=a;shout('FWEEEEEEEEE!',960+7*sin(t*70),222+5*cos(t*83),190,gold,-.045,k);end()
 }
 const u=t-IMPACT
 if(u>=0&&u<1.1){at(0,0);c.globalAlpha=1-E(u,.75,1.1);shout('BONK!',960,250,210,cream,.05,.6+.4*E(u,0,.1)+.2*sin(PI*clamp(u/.22)));end()}
}
export function finaleCam(t,v){
 if(t<84.4)return v
 const f=t=>engineX(t)
 const keys=[[84.4,...v],[86,190,-226,1.95],[86.9,190,-216,2.15],[88.5,110,-6,2.05],[90.2,86,-6,2.35],[91.9,70,-8,2.6],[92.5,-190,0,1.36],[94.1,-330,0,1.2],[95.6,-300,0,1.24],[96.9,150,0,1.3],[98.3,420,-8,1.6],[101.3,490,-10,1.62],[103.2,1160,0,1.5],[104.9,1800,0,1.3],[106.1,1960,0,1.15],[108,750,0,.92]]
 let r=path(t,keys)
 const h=t-IMPACT
 if(h>=0)r=[r[0]+22*Math.exp(-4*h)*sin(112*t),r[1]+22*Math.exp(-4*h)*cos(87*t),r[2]]
 if(t>BLOW&&t<BLOW+1.2)r=[r[0]+7*sin(t*97),r[1]+6*cos(t*113),r[2]]
 return r
}
