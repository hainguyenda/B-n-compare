import {mix,ease,cos,sin,min,max,clamp,PI} from './art.mjs'
import {levels,hub,gates} from './levels.mjs'
import {loc} from './sim.mjs'
// Each key is a camera stop on the same physical map. Arrival and departure are eased.
function plan(d) {
 const {id,len,bx,by,lanes,bossAt:b}=d,l=lanes[0]
 const shots=[],pin=(t,x,y,z)=>shots.push([t,x,y,z])
 function road(t,m,r,z,dx=0){pin(t,...loc(m,r,dx),z)}
 pin(0,2000,1450,.87);pin(2,1960,1450,1.24)
 pin(5,bx-40,by+15,1.96);pin(9.2,bx,by,2.15);pin(12.8,bx+26,by-26,1.84)
 road(16.8,l,76,1.38);road(20.6,l,406,1.21);road(23.8,l,455,1.25)
 road(29,l,250,1.4);road(34,l,235,1.39)
 if(id===7){pin(38,1630,1055,1.26);pin(41.5,1050,1280,1.17);pin(46,935,1450,1.36)}
 if(id===8){pin(38,2330,2190,1.54);pin(43,2105,2220,1.6);pin(48,1895,2225,1.51);pin(53,2000,2225,1.2)}
 if(id===11){pin(35,2420,1530,1.19);pin(41,2070,1625,1.24);pin(45,2560,1550,1.1)}
 if(id===13||id===14){
 const order=id===13?[2,1,3,0]:[3,2,0,1]
 order.forEach((m,k)=>{road(31+k*10,m,100,1.04);road(36+k*10,m,200,1.16)})
 pin(70,2000,1450,.72)
 }else if(d.boss){
 if(id===15){
 pin(39,2000,1450,.78);pin(44,1920,1610,.79)
 road(49,l,418,1.13)
 }
 road(b,l,594,1.29);road(b+4,l,617,1.55);road(b+8,l,482,1.51)
 road(b+13,l,264,1.19);road(b+19,l,222,1.26)
 if(id===15){pin(75,2000,1450,.73);road(81,3,149,1.06);pin(86,1980,1450,.79);road(91,1,220,1.14);pin(96,1830,1450,.76);road(104,0,297,1.43);road(110,0,353,1.52);road(118,0,223,1.28);road(123,0,310,1.45)}
 else {road(len-25,l,417,1.61);road(len-20,l,311,1.35)}
 road(len-15,l,255,1.23);road(len-10,l,320,1.34)
 }else{
 if(![7,8,11].includes(id)){
 road(40,l,69,1.86,84);road(44,l,109,1.76,68);road(48,l,312,1.26)
 }
 road(len-18,l,345,1.25);road(len-11,l,194,1.31)}
 road(len-7,l,158,1.22)
 if([2,11,15].includes(id))pin(len-4,1820,1650,1.08)
 else road(len-4,l,-108,1.1)
 pin(len-.3,2000,1450,.87)
 return shots.sort((a,b)=>a[0]-b[0])
}
const scenes=levels.map(plan)
export function camera(i,t,vert=false){
 let x,y,z
 if(i<0){
 let p=ease(t,0,3.4),h=ease(t,3.5,7.4)
 x=1465-366*p+773*h;y=1440+47*p-31*h;z=vert?2.74-.49*p-.39*h:2.07-.59*p-.67*h
 }else if(i===15){x=2000+83*ease(t,30,50);y=1450;z=.716+.095*ease(t,28,50)}
 else{
 let list=scenes[i],j=list.findLastIndex(v=>v[0]<=t),a=list[max(j,0)],b=list[min(list.length-1,j+1)]
 let p=a===b?0:ease(t,a[0],b[0])
 x=mix(a[1],b[1],p);y=mix(a[2],b[2],p);z=mix(a[3],b[3],p)
 }
 const rx=(vert?540:960)/z,ry=(vert?960:540)/z
 return [max(rx+1,min(3999-rx,x)),max(ry+1,min(2899-ry,y)),z]
}
