// The breach, construction and counterattack share one clock, even after seeking.
import {clamp,ease as E,mix as M,cos,sin,PI,abs,min,max} from './art.mjs'
export const threats=[
 ['Runner','The runners broke through','Twin sentries',21,1.9],
 ['Armored','Rifle fire bounced off their armor','Blue Core tank',8,2.1],
 ['Bomber','Blast at the south turret','Red Twins tank',9,2.8],
 ['Stalker','The east patrol lost sight of them','Thermal scan',10,2.4],
 ['Spitter','Acid hit the front guard','Medical evacuation',8,2.5],
 ['Summoner','Eggs inside the wall','Heavy armor',10,3],
 ['Bat','They flew over the wall','Rotor patrol',8,2.4],
 ['Swimmer','The ferry is stranded','Drawbridge',11,3.2],
 ['Climber','Claws on the floodgates','Drain the crossing',9,2.6],
 ['Jumper','They jumped past our patrol','Falcon squadron',10,2.3],
 ['Thief','They stole our ammunition','Armored freight',9,2.7],
 ['Healer','The wounded horde is recovering','Rescue relay',7,2.2],
 ['Digger','They tunneled under the wall','Seismic patrol',11,3],
 ['Electric','The turrets lost power','Emergency grid',10,3.2],
 ['Shield','Their shields blocked the train','Flanking salvo',12,3.6]
]
export function planFor(id){
 const [type,challenge,unlock,arrival,delay]=threats[id-1]
 return {type,challenge,unlock,arrival,breach:arrival-delay}
}
export const powerOff=(d,t)=>d.id===14&&t>=d.breach&&t<44
export function offline(d,t,k){
 return powerOff(d,t)&&(k%2===0||t<d.ready)||d.id===3&&k===1&&t>=d.breach&&t<d.ready||
 d.id===11&&t>=d.breach&&t<d.ready&&k<2
}
export function clearRail(d,t,y){
 if(d.id!==15)return y
 let p=E(t,92.8,94.1)
 return M(y,(y<0?-1:1)*(80+.81*abs(y)),p)
}
// All positions use the active gate's coordinate space. The second wave
// repeats the attack against the completed countermeasure.
export function route(kind,u,j){
 const side=j%2?1:-1, spread=j===0?0:side*(54+Math.floor((j-1)/2)*54)
 const p=clamp(1+u/4.2), phase=u*3+j
 let x=M(-768,-40,p),y=spread+12*sin(phase)*p
 switch(kind){
 case 1:x=M(-705,-28,p**1.65);y+=45*sin(11*p+j)*(1-p);break
 case 2:x=M(-661,-43,p);y=spread*1.12;break
 case 3:x=M(-665,-36,p*p);y=184+spread*.65;break
 case 4:x=M(-745,115,p);y+=128*cos(p*7+j*.2);break
 case 5:x=M(-736,-282,E(p,0,.72));y-=83;break
 case 6:x=M(-685,-162,p);y+=56*cos(p*5);break
 case 7:x=M(-630,152,p);y+=99*sin(7*p+j);break
 case 8:x=M(-297,-102,p);y=side*M(480,62+abs(spread)*.54,p)+16*sin(phase);break
 case 9:x=M(-472,-38,p);y=side*(120+abs(spread)*.5);break
 case 10:x=M(-763,139,p);y+=spread*.6;break
 case 11:x=M(-730,173,p);y+=54*cos(p*9);break
 case 12:x=M(-670,-173,p);y*=1.28;break
 case 13:x=M(-604,182,p);y+=50*sin(5*p);break
 case 14:x=M(-654,-53,p);y=spread*1.6;break
 case 15:x=M(-656,-118,p);y=spread*.95;break
 }
 if(u>0){
  const step=E(u,0,2.6)
  if(kind===11)x-=step*430
  if(kind===9)x+=step*148
  if(kind===8)x+=step*59
  if([4,7,10,13].includes(kind))x+=step*78
  if(kind===1)x+=step*43
  y+=sin(j+u*3)*9
 }
 return [x,y]
}
export const high=(kind,u)=>kind===7?49+11*cos(u*7):kind===10?126*Math.sin(PI*clamp((u+1.95)/1.95)):0
export function specialUnit(kind,j,deadline,second){
 const size=j===0?39:27
 return {kind,deadline,second,j,size,variant:[0,6,7,4,3,2,5,0,2,4,6,3,2,7,4,7][kind],
  phase:j*2.4+kind,lane:0,hit:Infinity,start:deadline-4.2,blocks:[],heals:[],
  local(t){let [x,y]=route(kind,t-deadline,j);return [x,y-high(kind,t-deadline)]}}
}
export function resist(e,q,t){
 const u=t-e.deadline
 if(e.kind===13&&u<-.35||e.kind===4&&u<0&&!e.second)return true
 if(!e.second&&u<([0,.36,1.2,.05,1.45,1.4,1.6,1,1.3,1.8,1,1.9,1.6,1.2,1,1.6][e.kind]))return true
 if(e.kind===2&&q.source!=='tank'&&u<3)return true
 if(e.kind===15&&q.source==='guard'&&u<2.3)return true
 if(e.kind===7&&q.source==='guard'&&u<1.8)return true
 if(e.kind===10&&high(10,u)>25&&q.source==='guard')return true
 return false
}
export function damage(s,t){
 const {d,impacts}=s
 let lo=0,hi=impacts.length
 while(lo<hi){let m=(lo+hi)>>1;if(impacts[m]<=t)lo=m+1;else hi=m}
 const dent=[0,0,0,.39,0,0,0,0,.08,.28,0,0,0,0,.18,.11][d.id]
 const strike=t>=d.breach?dent:0
 const loaded=lo/(lo+7+d.id*1.7)
 const repair=E(t,d.ready,d.deploy+1.1)
 const barrier=d.buildingModule==='barrier'&&t>=d.ready?.58:1
 const ram=d.id===3?.79*E(t,50.9,51.15)*(1-E(t,55,58)):0
 // After the first repair the wall lives on what hit it in the last few seconds.
 let late=0
 if(t>d.deploy)for(let i=lo-1;i>=0&&t-impacts[i]<4&&impacts[i]>d.deploy;i--)late+=.02*(1-E(t-impacts[i],1,4))
 return min(.98,barrier*max(ram,(strike+loaded*.94)*(1-repair)+min(.72,late)))
}
export const trainProgress=(d,t)=>E(t,d.len-7.1,d.len-2.6)
// The rear deck of the last train has cleared the east gate.
export const escaped=(d,t)=>-360+430*(t-95.6)-1760>1500
