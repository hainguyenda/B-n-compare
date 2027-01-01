import {c,ink,gold,cream,sin,cos,tau,at,end,rect,dot,poly,line,arc,glow,txt,ease} from './art.mjs'
// Local seconds from the boss entrance. The Tusker uses its own 40s clock.
export const patterns={
 3:[10,21,'IRON HIDE','DOUBLE RAM','ENGINE EXPOSED'],
 6:[13,29,'EGG CARRIERS','SPLIT BROOD','LAST HATCH'],
 9:[10,19,'BRIDGE HUNTER','DEEP DIVE','SHELL OPEN'],
 12:[8.48,29.36,'FIRST CHARGE','BUNKER BREAKER','BROKEN TUSK'],
 15:[13.6,39.6,'SIGNAL JAM','RELAY STORM','SIREN CORE']
}
export function phase(id,h){
 const [a,b]=patterns[id]
 return h<a?0:h<b?1:2
}
export function phaseStrip(id,h,y=144){
 let p=phase(id,h),col=['#e7bf7a','#ff8a5c','#7beacc'][p]
 at(960,y)
 rect(-210,0,420,49,'#1b1e25f5',ink,3,4)
 for(let i=0;i<3;i++)rect(-191+27*i,16,21,17,i<=p?col:'#4c4745',null,2)
 txt(patterns[id][p+2],43,24,26,col,'center')
 end()
}
// Record only landed rounds. Normalize to the scripted kill shot so that
// different shot distributions and seeds preserve the edit's running time.
export function impact(id,h,q,armor){
 const p=phase(id,h),heavy=!!q.cost
 if(id===9&&p===1&&!heavy)return 0
 const factor=({3:[.42,.81,1.7],6:[.88,1.2,1.6],9:[1,.28,1.4],12:[.65,.92,1.85],15:[.64,.92,2.1]})[id][p]
 return (p===2?1:armor==="reinforced"?.46:armor==="light"?1.55:1)*factor*(heavy?5:1)*(q.finish?5:1)
}
export function damageTrack(entries){
 let total=0
 const sums=[0,...entries.map(v=>total+=v)]
 return sums.map(v=>v/total)
}
const sites={3:[-42,0,1.48],6:[-39,0,1.37],9:[-17,0,1.37],12:[-77,0,1],15:[-16,0,1.56]}
export function weakSpot(id,h,t,[x,y,r=.05*sin(h*3)],k){
 const [dx,dy,m]=sites[id]
 return [x+m*(dx*cos(r)-dy*sin(r))+10*cos(t*7+k),y+m*(dy*cos(r)+dx*sin(r))+10*sin(t*4+k)]
}
export function broodVent(h){
 return h<13?[34,0]:h<29?[-126,h===15?-111:111]:[-43,0]
}
export function shell(id,h){
 let p=phase(id,h)
 if(id===9&&p===1){
  at(0,0);c.globalAlpha*=ease(h,10,11)*(1-ease(h,17.8,19))
  dot(0,0,150,'#17668eaa',null)
  for(let i=0;i<8;i++){
   let a=h*(i%2?1.6:-1.9)+i*1.7,r=40+i*16
   arc(0,0,r,a,a+2.9,i%2?'#7bdeed':'#eefeff',4)
   dot(r*cos(a),r*sin(a),5,cream,null)
  }
  end()
 }
 if(id===6&&p!==2){
  for(let j of [-1,1]){
   at(-92,j*81,0,1,.79)
   line([0,-30*j,0,0],ink,17)
   dot(0,0,31,'#563048',ink,4)
   for(let m=0;m<3;m++){
    let a=m*tau/3+h*.72,x=14*cos(a),y=14*sin(a)
    dot(x,y,12+3*sin(h*5+m),'#abd356',ink,2)
    dot(x-3,y-3,4,cream,null)
   }
   end()
  }
 }
 if(id===15){
  for(let i=0;i<3;i++){
   let u=h-[13.6,26.6,39.6][i]
   if(u>1)continue
   let f=ease(u,0,1),a=h*.47+i*tau/3
   at(0,0,a);c.globalAlpha*=1-f
   if(!f){arc(0,0,149,-.87,.87,'#b283ee99',10);arc(0,0,149,-.86,.86,'#f3d5ff',2)}
   at(149+104*f,0,f*5)
   glow(0,0,63,'#c773ff',.76)
   poly([-25,0,0,-30,25,0,0,30],'#502b62',ink,4)
   poly([-13,0,0,-21,13,0,0,21],'#f199ff','#fff1fa',2)
   if(u>=0)dot(0,0,22+74*f,null,cream,6)
   end();end()
  }
 }
 if(p!==2)return
 const v=ease(h-patterns[id][1],0,1.14),[x,y]=sites[id]
 at(x,y)
 if(v<1)for(let i=0;i<8;i++){
  const a=i*2.4,r=26+147*v
  at(r*cos(a),r*sin(a),a+v*6)
  c.globalAlpha*=1-v;rect(-18,-11,36,22,i%2?'#b19065':'#607380',ink,3);end()
 }
 const tint=id===6||id===15?'#cbfa64':id===9?'#78efff':'#ff884a'
 dot(0,0,31,'#353036',ink,3)
 for(let j=0;j<4;j++){let a=h*1.75+j*tau/4;arc(0,0,27,a,a+1.03,tint,5)}
 glow(0,0,62,tint,.6)
 dot(0,0,15+4*sin(9*h),tint,ink,2);dot(-3,-3,7,cream,null)
 end()
}
