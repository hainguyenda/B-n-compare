// Recalculate shots only on the first visit to the pilot. All time is frame indexed.
window.buildSiege = function(){
// Deterministic, 60 Hz. Impact events, sprite motion and the soundtrack share the same clock.
const {max,min,sin,cos,PI,abs,sqrt,hypot,atan2,round,floor}=Math
let seed=2482391;function R(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const u=(t,a,b)=>min(1,max(0,(t-a)/(b-a))),e=(t,a,b)=>{let f=u(t,a,b);return f*f*(3-2*f)}
const mobs=[],shots=[],fx=[],rails=[7.93,11.81,15.95,19.96,24.17],boom=27.18
const bossX=t=>2490-545*e(t,16.25,21.18)+29*(e(t,24.23,24.5)-e(t,24.75,25.6))
const bore=(s,t)=>s<0?-385+644*e(t,7.6,12.55):2230-752*e(t,10.25,15.45)
const boss=t=>[bossX(t)-141,224+sin(t*32)*1.8]
function wave(s,at,count,span,type='street',offset=0){
 for(let i=0;i<count;i++){
 let k=mobs.length,l=R(),kind=type==='street'?(l<.105?'br':l<.31?'z2':l<.5?'z0':l<.58?'ba':'z1'):type
 let air=kind==='bat',dig=kind==='dig',big=kind==='br',can=kind==='ba'
 let y=dig?726:air?12+R()*169:404+R()*14-6,h=(air?65:big?117:dig?63:can?83:78)*(.83+.26*R())
 let hp=air?1:big?9:dig?2:can?2:kind==='z2'?4:2
 mobs.push({k,s,kind,spawn:at+(i+R()*.6)*span/count,h,y,x:s<0?-60-offset:1980+offset,v:(air?294:dig?178:big?95:125)*(.77+.52*R()),hp,res:0,air,dig,can,big,
 stop:(s<0?(dig?195:163):(dig?1514:1673))+s*(R()**2*53),j:R()*7,fall:R()*.45+.8,dead:99,hit:-3,kb:0,dir:s,spin:(R()-.5)*12,dx:0,dy:0})
 }}
wave(-1,-1.8,45,6.95);wave(1,.46,47,6.13);wave(-1,4.98,96,6.89);wave(1,7.52,58,5.37)
wave(-1,9.48,23,3.5,'bat');wave(1,9.03,24,4.45,'bat');wave(-1,10.3,20,4.08,'dig',52);wave(1,12.62,24,5.04,'dig',80)
wave(-1,11.92,74,6.15);wave(1,13.13,58,5.46);wave(1,15.52,8,1.72,'bat');wave(-1,16.73,12,1.93,'bat')
wave(-1,18.5,75,6.45,'street',245);wave(1,18.46,40,5.22,'street',245);wave(-1,20.25,16,2.81,'dig',247);wave(1,20,17,2.22,'dig',175)
wave(-1,21.1,13,2.76,'bat',240)
const guns=[
 ['ca',229,374,-1,60,'mg',.10,8,.8],['us',425,350,-1,85,'heavy',.133,7,.72],
 ['fr',566,225,-1,76,'flak',.17,5,.63],['gb',692,366,-1,57,'mortar',2.02,1,0],
 ['kr',850,346,1,63,'rocket',.31,3,1.74],['br',952,366,1,61,'flak',.128,8,.72],
 ['au',1543,374,1,64,'mg',.096,10,.71],['mx',265,691,-1,52,'mine',.083,12,.44],['ng',1463,691,1,52,'mine',.081,12,.46]
].map(([id,x,y,d,len,mode,dt,clip,pause])=>({id,x,y,d,len,mode,dt,clip,pause,last:-4,cd:0,left:clip,reload:0,a:mode==='mortar'?-.93:mode==='rocket'?-.7:0,history:[]}))
let t=0,alive=[],pending=[],kills=0
function pos(z,t){return [z.x,z.py-z.h*(z.air?.46:.57)]}
function hit(z,d,x,y,power){
 if(z.dead<=t)return
 z.hp-=d;z.hit=t;z.kb=max(z.kb,power?138:52)
 if(z.hp<=0){
  z.dead=t;kills++;z.dx=z.s*(power?95+R()*314:R()*122+35);z.dy=power?-135-R()*484:-70-R()*131
  z.pow=power;z.spin=z.s*(power?3+R()*10:2.7+R()*2)
  fx.push({t,x:z.x,y:z.py-z.h*.61,type:'chip',s:z.s,r:z.big?1.53:1,k:z.k})
  if(z.can&&!power){blast(z.x,z.py-38,92,5)}
 }}
function blast(x,y,r,d){
 fx.push({t,x,y,r,type:'blast',k:fx.length})
 for(let z of alive){if(z.dead<=t)continue;let [X,Y]=pos(z);if(hypot(x-X,y-Y)<r+z.h*.25)hit(z,d,x,y,true)}
}
function target(g){
 let select=null,score=1e6
 for(let z of alive){
 if(z.dead<=t||z.res>=z.hp||z.dig!==(g.mode==='mine'))continue
 if(z.s!==g.d&&!(g.mode==='flak'&&z.air))continue
 if(g.mode==='flak'&&!z.air&&t<18.8)continue
 let dist=(z.x-g.x)*g.d
 if(!z.air&&dist<g.len-11)continue
 let out=g.d<0?-33:1953
 if(t>16.7)out+=g.d*199
 if((z.x-out)*g.d>0)continue
 if(z.air&&['mg','mortar','heavy'].includes(g.mode))continue
 if(g.mode==="flak"&&!z.air&&t<8)continue
 if(g.mode==='rocket'&&t<8.2)continue
 if(g.mode==='mine'&&(abs(bore(g.d,t)-g.x)>54||g.d===-1&&t<12.24))continue
 if(g.id==='br'&&(!z.air||abs(z.x-g.x)<110))continue
 if(g.id==='kr'&&z.air&&z.x<1400)continue
 let q=hypot(z.x-g.x,z.py-g.y)-(z.air?1950:0)+(z.s!==g.d?1100:0)+R()*25
 if(q<score){select=z;score=q}
 }
 return select
}
function operate(g){
 let z=target(g),useBoss=!z&&[1].includes(g.d)&&!['mine','flak'].includes(g.mode)&&t>=18.2&&t<26.97
 let explosive=['mortar','rocket'].includes(g.mode),arc=explosive?(g.mode==='rocket'?173:205):0
 let [X,Y]=z?pos(z,t):useBoss?boss(t):[g.x+g.d*540,g.y-(g.mode==='flak'?162:10)]
 let dist=hypot(X-g.x,Y-g.y)
 let duration=explosive?(.31+dist/1260):max(.025,(dist-g.len)/(g.mode==='mg'?1780:2230))
 if(z){let more=z.v*duration
 X=z.air?X-more*z.s:z.s>0?max(z.stop,X-more):min(z.stop,X+more)
 if(z.air)Y+=12*sin(t*6)
 }
 let d=X>g.x?1:-1
 let wanted=atan2(Y-g.y-arc*4,abs(X-g.x))
 if(g.mode==='flak'&&d!==g.d)wanted=-PI-wanted
 if(!z&&!useBoss)wanted=explosive?-.78:g.mode==='flak'?-.54:-.06
 let turn=wanted-g.a
 g.a+=Math.sign(turn)*min(.098,abs(turn));if(g.cd<=t&&abs(turn)<.067&&(z||useBoss)){
 let x=g.x+g.d*cos(g.a)*g.len,y=g.y+sin(g.a)*g.len
 let damage=explosive?7:g.mode==='heavy'?2:1
 let shot={t,at:t+duration,x,y,X,Y,arc,id:g.id,mode:g.mode,d:g.d,a:g.a,z,damage,k:shots.length}
 shots.push(shot);pending.push(shot)
 if(z)z.res+=damage
 g.left--;g.last=t;g.cd=t+g.dt*(.9+R()*.16)
 if(!g.left){g.cd+=g.pause;g.left=g.clip;g.reload=g.cd}
 }
 g.history.push({a:g.a,last:g.last,reload:g.reload})
}
const counts=[]
for(let f=0;f<1800;f++){
 t=f/60;alive=mobs.filter(z=>z.spawn<=t&&z.dead>t)
 for(let z of alive){
 let phase=t-z.spawn,advance=z.v*(1+.09*sin(phase*7+z.j))
 z.x-=z.s*(advance-z.kb)/60;z.kb*=.72
 let stop=z.stop
 if(z.air)stop=920+z.s*(280+sin(z.j)*151)
 if(z.dig)stop=z.s>0?max(stop,bore(1,t)+26):min(stop,bore(-1,t)-26)
 if(z.s*(z.x-stop)<0)z.x=stop
 z.atWall=abs(z.x-stop)<2
 z.py=z.air?z.y+132*e(phase,.3,3.2)+23*sin(phase*6+z.j)+8*sin(t*12):z.y
 z.seq??=[];z.seq[f]={x:z.x,y:z.py,hit:z.hit,wall:z.atWall}
 }
 let due=pending.filter(p=>p.at<=t);pending=pending.filter(p=>p.at>t)
 for(let p of due){
 let {X,Y,z}=p
 if(z)z.res-=p.damage
 if(p.arc)blast(X,Y,p.mode==='mortar'?112:95,p.damage)
 else if(z&&z.dead>t&&hypot(z.x-X,z.py-z.h*.54-Y)<z.h*.63+8){
 hit(z,p.damage,X,Y,false);fx.push({t,x:X,y:Y,type:'spark',s:z.s,r:.54,k:fx.length})
 }else fx.push({t,x:X,y:Y,type:'spark',s:p.d,r:.77,k:fx.length})
 }
 for(let a of rails)if(f===round(a*60)+3){
 let high=a>18;let [X,Y]=high?boss(t):[1810,367]
 let slope=(Y-342)/(X-1316)
 for(let z of alive)if(z.s===1&&!z.dig&&!z.air&&abs(z.py-z.h*.54-(342+slope*(z.x-1316)))<(high?110:79))hit(z,20,X,Y,true)
 blast(X,Y,high?133:123,12)
 }
 if(f===round(boom*60)){blast(...nose(),233,40);kills++}
 for(let g of guns)operate(g)
 counts.push(kills)
}
function rocketPos(t){
 // End the flight when the nose reaches the upper joint, ahead of the fuselage.
 const k=u(t,25.13,27.18)*.815,q=1-k
 const x=326+1478*k*k*(3-2*k),y=762*q**3-3*282*q*q*k-3*262*q*k*k+225*k**3
 const dx=6*1478*k*(1-k),dy=-3132*q*q+120*q*k+1461*k*k
 return [x,y,atan2(dy,dx)]
}
function nose(){let [x,y,a]=rocketPos(boom);return [x+117*cos(a),y+117*sin(a)]}
return {nose,mobs,shots,fx,guns,counts,rails,boom,bossX,boss,bore,rocketPos}
}
