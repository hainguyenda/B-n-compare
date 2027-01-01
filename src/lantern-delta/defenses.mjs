import {c,ink,cream,gold,cos,sin,PI,abs,max,min,floor,clamp,ease as E,at,end,rect as R,dot as D,oval as O,poly as P,line as L,arc as A,ring as G,glow,screw,spark} from './art.mjs'
import {stamp} from './actors.mjs'
import {stripes} from './field/fort.mjs'
import {powerOff} from './encounters.mjs'
export const tier=(d,t)=>1+floor((max(1,d.id-Number(t<d.ready))-1)/2)
const cyan='#72f4ff',mint='#71f4b4'
function panel(k){
 if(k===1){
  for(let i=-1;i<=1;i++){
   R(i*18-9,-17,18,36,i?'#925331':'#b27442',ink,3,2)
   L([i*18-4,10,i*18-4,-11],'#dca865',2)
  }
  R(-26,-5,52,10,'#6a4530',ink,2);screw(-18,0);screw(18,0);return
 }
 const top=['','','#bfb39b','#889198','#637880','#637880','#515b62','#3e5262','#354754'][k]
 R(-28,-21,56,46,'#343135',ink,4,3)
 R(-27,-24,54,40,top,ink,4,3)
 L([-22,8,-22,-18,19,-18],'#f9edcaaf',3)
 if(k===2){L([-6,-23,-11,-11,3,-4,0,11],'#716d62',2);return}
 R(-18,-11,36,18,'#252832',ink,3)
 if(k<5)stripes(-14,-9,28,14)
 else {L([-12,3,0,-5,12,3],k===5?gold:k===6?mint:cyan,4);if(k===8)L([-12,9,0,1,12,9],cyan,2)}
 for(let i of [-1,1])screw(i*21,10,2)
 if(k>=4)R(-27,-24,54,5,k<7?'#73d6df':cyan,ink,1,1)
}
function watch(k){
 D(7,8,56,'#33212b65',null)
 G(8,53,'#53534c',ink,4)
 G(8,43,k>6?'#324257':'#787359',ink,3);G(8,32,'#282835',ink,3)
 for(let i=0;i<8;i++)screw(37*cos(i*PI/4),37*sin(i*PI/4))
 for(let i of [-1,1]){R(-72,12*i-6,69,12,'#778892',ink,2);R(-76,12*i-9,20,18,'#475159',ink,2)}
 D(0,0,27,'#677689',ink,3);D(0,0,17,'#26303e',ink,2);D(0,0,10,k>=7?cyan:gold)
}
export function fortArt(make){
 return {walls:Array.from({length:8},(_,i)=>stamp(make,62,56,()=>panel(i+1),1.65)),
  towers:[4,7].map(i=>stamp(make,160,131,()=>watch(i),1.45)),
  pathBlock:stamp(make,96,60,()=>{
   for(let i of [-1,1]){
    at(i*23,0);L([-15,-15,15,15],ink,11);L([15,-15,-15,15],ink,11)
    L([-15,-15,15,15],'#858880',6);L([15,-15,-15,15],'#afb1a4',6);screw(0,0,5);end()
   }
  },1.4)}
}
// Each side has an unblocked road mouth and outward-facing defenses.
export function flank(art,k,d,t,T,length,river){
 if(k<2)return
 for(let side of [-1,1]){
  at(0,0,0,1,side)
  let y0=154,h=length-y0-28
  if(!river&&k>=5){
   R(-155,y0,76,h,'#594d40',ink,6,4)
   R(-146,y0+7,58,h-14,'#294552','#988165',5,4)
   for(let j=0;j<10;j++){
    let y=y0+17+(j*.1+T*.06)%1*(h-41),x=-133+23*cos(j*15)
    L([x,y,x+20,y+2],'#b6f5ec63',2)
   }
   for(let j=0;j<h-17;j+=46){at(-76,y0+22+j,PI/2,.84);c.drawImage(...art.walls[2]);end()}
  }
  if(!river&&k>=3){
   for(let j=0;j<3;j++){at(k>=5?-194:-113,196+j*98,PI/2,.8);c.drawImage(...art.pathBlock);end()}
  }
  if(k>=2&&!river){
   let x=k>=5?-172:-66
   for(let j=0;j<2;j++)L([x+9*j,y0,x+9*j,length-44],'#302932',3)
   for(let y=166;y<length-50;y+=22){O(x+4,y,9,13,null,'#beb49b',1.7);L([x-4,y-4,x+9,y+4],ink,2)}
  }
  if(k>=4){
   let on=!powerOff(d,t)||side===1
   if(on){
    let pts=[]
    for(let y=y0;y<length-25;y+=14)pts.push(-38+6*sin(T*18+y),y)
    L(pts,'#56e4ff66',8);L(pts,cyan,2)
    if(k>=7){
     R(-62,y0,32,h,'#68eff52d',null);L([-61,y0,-61,y0+h],cyan,3)
     for(let y=y0+18;y<length-25;y+=34){at(-47,y);G(6,17,null,'#75d9ff89',1);end()}
    }
   }
   at(-21,length-59,.61,.89);c.drawImage(...art.towers[Number(k>=7)])
   if(on){
    glow(0,0,29,cyan,.49)
    at(-50,0,.37*sin(T*1.6))
    P([0,-5,-221,-50,-240,45,0,5],'#fff5b728',null);end()
   }end()
  }
  if(k>=6){
   let y=208+(length-332)*(.5+.5*sin(T*.84+side))
   at(-35,y)
   for(let b of [-1,1])R(11*b-4,-17,8,34,ink,ink,2)
   R(-10,-15,20,30,'#d59534',ink,4);L([0,0,20,7],ink,5);spark(20,7,8+5*sin(T*29),mint);end()
  }
  end()
 }
}
export function canopy(T,d,t){
 if(t<d.ready||d.id!==15)return
 at(750,0)
 let p=E(t,d.ready,d.deploy)
 const flash=[9,22,35].some(u=>abs(t-d.bossAt-u)<1.1)
 const col=flash?'#eb87fa':cyan
 c.globalAlpha*=p
 O(0,0,1040,777,'#50e6ff09',col,4)
 for(let i=0;i<32;i++){
  const a=i*PI/16,x=1040*cos(a),y=777*sin(a)
  at(x,y,a);R(-4,-42,8,84,col,ink,3,1.2);end()
 }
 for(let j of [-1,1])for(let b of [-1,1]){
  L([j*745,b*501,j*814,b*514,j*860,b*463],col,4)
  glow(j*745,b*501,70,col,.6+.3*sin(T*5))
 }
 end()
}
