import {c,ink,cream,gold,cos,sin,PI,abs,min,ease as E,mix as M,at,end,rect as R,dot as D,oval as O,poly as P,line as L,arc as A,glow,star,flag,txt} from './art.mjs'
import {teams} from './levels.mjs'
import {hero} from './field/action.mjs'
import {gateNames,bounds} from './operations.mjs'
import {plate,fit} from './ui.mjs'
// World positions and cast for the breathing room just after the last shot.
const scenes=[null,
 [0,1,'meal','HALF FOR YOU.',148,0],
 [2,3,'helmet','WRONG SIZE!',170,-74],
 [4,5,'horn','KEEP THE HORN.',150,71],
 [6,7,'radio','DID YOU HEAR THAT?',165,0],
 [0,9,'aid','GOOD AS NEW.',161,-46],
 [10,11,'egg','DON’T TOUCH THAT.',156,78],
 [11,12,'heart','THANKS FOR THE RIDE.',138,-52],
 [14,15,'fish','THAT’S NOT A ZOMBIE.',108,0],
 [16,17,'crab','LET GO!',125,47],
 [14,19,'plane','TRY THE SMALL ONE.',159,-61],
 [20,21,'crate','FOUND OUR AMMO.',167,0],
 [1,0,'salute','I OWE YOU ONE.',143,0],
 [17,25,'spade','NO MORE DIGGING.',170,62],
 [26,27,'lamp','YOU LEFT IT ON.',142,-76]]
export function pair(d,t){
 const a=scenes[d.id],h=t-d.len+5.55
 if(!a||h<0)return null
 const [left,right,prop,line,x,y]=a
 return {left,right,prop,line,x,y,h,close:E(h,0,1.16)*(1-E(h,3.47,5.32))}
}
const blend=(a,b,p)=>a.map((v,i)=>M(v,b[i],p))
export function framing(s,t,v){
 const d=s.d,m=pair(d,t),wide=[d.lanes[0]>1?548:750,0,.79]
 if(m){
  let {x,y,h}=m,move=E(h,1.2,3.45)
  v=blend(v,[x+(move-.5)*24*cos(d.id),y-7,2.49+.36*move+.19*sin(d.id)],E(h,0,1.25)*(1-E(h,3.56,5.45)))
  v=blend(v,wide,E(h,3.6,5.4))
 }
 if(d.id>1)v=blend(wide,v,E(t,0,2.1))
 if(d.id===12&&t>29&&t<=35){
  const approach=pathOfTusker(t)
  v=blend(v,approach,E(t,29,31.68))
 }
 if(d.id===8&&t<5.7){
  v=blend(v,[-221,0,1.21],E(t,.08,1.78)*(1-E(t,4.17,5.7)))
 }
 return v
}
function pathOfTusker(t){
 const a=[31.68,-478,0,1.3],b=[33.55,-382,0,1.47],c=[35,-204,7,1.83]
 return t<b[0]?blend(a.slice(1),b.slice(1),E(t,a[0],b[0])):blend(b.slice(1),c.slice(1),E(t,b[0],c[0]))
}
function heart(x,y,u){
 if(u<.01)return
 at(x,y,0,u)
 P([0,15,-16,-1,-15,-10,-7,-14,0,-8,7,-14,15,-10,16,-1],'#ef574e',ink,2)
 L([-11,-5,-8,-9,-5,-8],cream,2);end()
}
function hand(x,y){D(x,y,8,'#544e3b',ink,2);D(x,y-3,5,'#b09468',null)}
const cyan='#83f3e7'
function item(p,h,u,b){
 const z=-34*sin(PI*u)
 switch(p){
 case 'meal':
  for(let j of [-1,1]){
   at(j*(14+b*22),-9*b,j*b*.38)
   R(-14,-10,28,20,'#ba7336',ink,3);R(-12,-8,24,11,'#ffdb78',null,2)
   for(let n of [-6,3])L([n,-8,n+4,-3],'#91562e',2);end()
  }
  heart(10,-51-19*b,b);break
 case 'helmet':
  at(36*u,-26+z-8*u,u*6.28)
  A(0,0,28,PI,2*PI,'#71804f',22);R(-39,-8,78,14,'#858966',ink,3)
  star(0,-23,8,gold);end();break
 case 'horn':
  at(0,z,.45+.5*u);P([-26,9,-23,-11,0,-7,32,-20,13,1,-6,8],cream,ink,3)
  L([-14,-9,-12,8],gold,5);end();break
 case 'radio':
  R(-12,-16,24,34,'#5c6d52',ink,3);L([-8,-16,-8,-39],ink,4)
  R(-8,-11,16,8,cyan,ink,1);for(let j=0;j<3;j++)L([-6,3+j*4,6,3+j*4],ink,2)
  for(let i=0;i<3;i++)A(-8,-37,7+i*6+3*sin(h*9),-2.4,-.7,cyan,2.4)
  break
 case 'aid':case 'crate':
  at(0,z*.5,.3*sin(u*6.28));R(-21,-15,42,30,p==='aid'?'#fcf2cf':'#667345',ink,4)
  if(p==='aid'){L([-10,0,10,0],'#c62e24',7);L([0,-10,0,10],'#c62e24',7)}
  else for(let j of [-10,0,10]){R(j-3,-8,6,16,gold,ink,2);P([j-3,-8,j,-13,j+3,-8],gold,ink,1)}
  end();break
 case 'egg':
  at(0,0,.18*sin(h*26));O(0,0,18,24,'#90ba54',ink,3)
  D(-7,-9,5,'#d9fa75',null);L([-15,-6,-6,1,2,-7,9,4,17,0],ink,3)
  if(b>.1)for(let j of [-1,1])D(6*j,7,4,'#ff7744');end();break
 case 'heart':case 'salute':heart(0,-14-37*u,(1-b*.4)*min(1,u*2));break
 case 'fish':case 'crab':
  at(0,z,.6*sin(h*13))
  if(p==='fish')P([-9,0,-28,-16,-28,14],'#67bece',ink,3)
  else for(let j of [-1,1]){L([j*8,0,j*21,-11],ink,5);D(j*22,-13,10,'#ca4932')
   P([j*15,-24,j*22,-13,j*28,-25],cream,null)}
  O(0,0,18,12,p==='fish'?'#72c7d0':'#e65d40',ink,3);D(8,-3,4,cream);end();break
 case 'plane':
  at(0,z,.57*cos(u*6.28));P([-25,-19,30,0,-25,15,-11,0],'#f6f6d7',ink,2.6)
  L([-11,0,27,0],ink,2);end();break
 case 'spade':
  at(0,z*.6,u*6.28+.6);L([0,-30,0,18],ink,8);L([0,-30,0,18],'#e3ae66',4)
  P([-13,12,13,12,11,29,0,36,-11,29],'#839099',ink,3);end();break
 case 'lamp':
  R(-18,-9,33,18,'#42515a',ink,3);R(7,-14,10,28,gold,ink,2)
  if(u>.38){P([15,-9,142,-55,142,55,15,9],'#fff98a7a',null);glow(34,0,58,'#fffead',.96)}
 }
}
export function interaction(art,s,t){
 const a=pair(s.d,t)
 if(!a)return
 const {h,left,right,prop:p,x:xx,y:yy,close}=a
 const u=E(h,1.34,2.47),b=E(h,2.26,2.89)
 const funny=['egg','crab','fish','helmet','plane','lamp'].includes(p)
 const pop=sin(PI*E(h,2.26,2.98))
 const turn=bounds[s.d.lanes[0]][2]
 at(xx,yy,-turn)
 at(0,0);c.globalAlpha=close;O(0,13,147,63,'#1c17296b',null);end()
 for(let j of [-1,1]){
  let k=j<0?left:right,[x,y]=hero(k,t,s.n)
  let recoil=funny&&(j>0||p==='egg')?pop:0
  const X=M((x-xx)*cos(turn)-(y-yy)*sin(turn),j*(69+31*recoil),close),Y=M((y-yy)*cos(turn)+(x-xx)*sin(turn),-22*recoil,close)-abs(7*sin(h*13))*close*(1-close)*4
  at(X,Y)
  O(0,22+22*recoil,34,12,'#22182780',null)
  const sc=M(k>=s.n-2?1.18:1,1.62,close)
  const dir=j<0&&close>.28?1:-1
  at(0,0,j*(recoil*.35-.14*sin(h*5)*close),dir*sc,sc)
  c.drawImage(...art.bodies[k][(dir<0?2:0)+Number(recoil>.38||h>2.87&&h<3.01)])
  end()
  if(close>.12){
   hand(-j*35,p==='salute'?-18*u:12-11*sin(PI*u))
   if(recoil>.18)txt('!',j*34,-37,35,gold,'center',undefined,3)
   flag(teams[k],0,-54,40)
  }
  end()
 }
 const alpha=E(h,.78,1.17)*(1-E(h,3.15,3.64))
 if(alpha>0){
  let x=['egg','salute','heart','meal','lamp'].includes(p)?0:M(-32,32,u)
  if(p==='aid')x=-x
  at(x,6);c.globalAlpha=alpha;item(p,h,u,b);end()
 }
 end()
}
export function handover(s,next,t){
 const d=s.d,m=pair(d,t)
 if(m&&m.h>.84&&m.h<3.75){
  at(0,0);c.globalAlpha=E(m.h,.84,1.12)*(1-E(m.h,3.3,3.75))
  plate(666,790,588,81);fit(m.line,960,830,38,546,cream);end()
 }
 const target=t<1.6&&d.id>1?d:next,dt=target===d?t:t-d.len
 if(!target||dt< -1.83||dt>1.6)return
 const a=E(dt,-1.83,-1.28)*(1-E(dt,1.03,1.6)),g=target.lanes[0]
 at(0,0);c.globalAlpha=a;plate(600,795,720,136)
 const angle=[PI,0,-PI/2,PI/2][g]
 at(683,863);D(0,0,50,'#122729','#6a8780',2);D(0,0,31,null,'#528c7a',1.4)
 for(let j=0;j<4;j++){at(0,0,j*PI/2);L([11,0,47,0],'#649686',1);end()}
 R(-12,-10,24,20,'#69957f',cream,2);at(0,0,angle)
 for(let j=0;j<3;j++){let r=42+4*sin(dt*7+j*2);D(r,12*(j-1),4.5,'#ff6f45',null)}
 end();A(0,0,46,dt*3,dt*3+.74,cyan,3);end()
 fit('LV '+String(target.id).padStart(2,'0')+'    /    '+gateNames[g]+' GATE',1006,838,35,520,gold)
 fit(target.type.toUpperCase()+' ZOMBIES INBOUND',1006,885,31,523,cream)
 end()
}
