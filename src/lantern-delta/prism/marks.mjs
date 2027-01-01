import {c,ink,cos,sin,PI,tau,max,min,atan2,ease as E,mix as M,at,end,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,glow,star} from '../art.mjs'
// Art keys only. Keep choreographed starts, hit coordinates and damage intact.
export const marks=[
 ['US','Meteor','#ff992c','#ec4324','#fff4a1',.37,8],
 ['ID','Red twins','#ff6848','#dc2c30','#fff2c5',.31,4],
 ['GB','Arc lance','#4bdaff','#2871f4','#d5ffff',.42,6],
 ['FR','Blue core','#84b6ff','#495cdd','#ecfaff',.24,6],
 ['TH','Sun wheel','#ffbc48','#cf521d','#fffaba',.21,10],
 ['KR','Frost','#77f5ff','#247dbd','#d7ffff',.29,6],
 ['PH','Triple flare','#ffdf48','#fa731d','#fffcbc',.22,3],
 ['FI','Polar wave','#65f3cb','#129eaa','#edfff2',.27,6],
 ['JP','Solar ring','#ff5945','#d52f26','#ffecd1',.37,8],
 ['VN','Gold star','#ffcb30','#e34419','#fff6b1',.32,5],
 ['GB','Storm bolt','#6edfff','#2f6dd4','#ddffff',.42,7],
 ['US','Hammer','#ff8a28','#c63c1c','#fff498',.25,12],
 ['SE','Ice fork','#41d6ee','#1665bc','#e6ffff',.25,3],
 ['FR','Double helix','#91a9ff','#5268db','#ffffff',.24,8]
]
export const key=q=>q.source==='tank'?q.k:q.source==='post'?q.k+8:-1
const white='#fffdf0'
export function trace(q,t,path){
 const id=key(q),[,,color,edge,light,len]=marks[id],age=t-q.t
 let k=min(1,age/q.span),off=max(0,age-q.span),start=max(0,k-len+off*len/.15)
 let [x,y]=path(q,k),[a,b]=path(q,max(0,k-.018)),theta=k?atan2(y-b,x-a):q.heading
 let sc=id>=8?1.08:.98
 at(0,0);c.globalAlpha=1-E(off,.01,.15)
 function track(side=0,w=9,mode=0){
  let pts=[]
  for(let j=0;j<=20;j++){
   let u=j/20,[h,v]=path(q,M(start,k,u)),offset=side
   if(mode===1)offset*=sin(u*13-t*26)
   if(mode===2)offset*=sin(j*14.8+Math.floor(age*28))*sin(PI*u)
   if(mode===3)offset*=1-u
   if(mode===4)offset*=sin(u*6-t*16)
   pts.push(h-sin(theta)*offset,v+cos(theta)*offset)
  }
  L(pts,edge+'59',w+6);L(pts.slice(4),color+'d7',w);L(pts.slice(12),light,w*.41)
 }
 function pips(mode){
  for(let j=1;j<7;j++){
   let u=j/7,[h,v]=path(q,M(start,k,u))
   at(h,v,theta,u*.8+.28)
   if(mode===0)O(0,0,5,17,null,light,3.6)
   if(mode===1){at(0,9*sin(j*4+t*32),PI*.25);G(4,7,light,color,1.5,0);end()}
   if(mode===2)D(0,0,8,color,light,2.7)
   if(mode===3)O(0,0,10,16,'#62524d66',null)
   if(mode===4)for(let sign of [-1,1])L([-7,sign*(7+12*(1-u)),6,sign*6],light,3.8)
   if(mode===5)star(0,10*cos(j*7.8+t*20),9,light,4)
   end()
  }
 }
 switch(id){
  case 0:track(0,11);for(let s of [-1,1])track(s*14,2,3);break
  case 1:for(let s of [-1,1])track(10*s,5);break
  case 2:track();pips(0);break
  case 3:track(0,5);pips(2);break
  case 4:track(0,6);pips(4);break
  case 5:track(0,6);pips(1);break
  case 6:for(let s of [-1,0,1])track(s*14,4);break
  case 7:track(10,6,4);track(-10,6,4);break
  case 8:track(0,6);for(let s of [-1,1])track(s*13,3,4);break
  case 9:track(0,11);pips(5);break
  case 10:track(14,6,2);track(-9,3,2);break
  case 11:pips(3);track(0,14);break
  case 12:track(0,5);for(let s of [-1,1])track(s*21,4,3);break
  case 13:track(12,5,1);track(-12,5,1);break
 }
 if(k<1){
 at(x,y,theta,sc)
 glow(0,0,54,color,.94)
 const shape=p=>P(p,color,ink,2.4)
 const dart=(x,y,l,w)=>{at(x,y,0,l,w);shape([-30,-10,3,-7,19,0,3,7,-30,10,-14,0]);P([-19,-4,12,0,-19,4,-7,0],white,null);end()}
 switch(id){
 case 0:
 P([-82,-1,-26,-8,-47,-19,1,-14,11,0,1,14,-52,17,-25,6],edge,null)
 O(0,0,20,13,color,ink,2.6);P([-43,0,2,-8,15,0,1,8],light,null);D(6,0,6,white,null);break
 case 1:
 dart(0,-10,.84,.85);dart(-10,10,.84,.85);break
 case 2:
 shape([-60,0,-20,-5,-32,-16,31,0,-32,16,-20,5])
 P([-40,0,-15,-5,22,0,-15,5],white,null);O(-17,0,5,22,null,light,3);break
 case 3:
 G(6,21,color,ink,2.5,PI/6);G(6,15,edge,light,3,PI/6);D(0,0,9,white,null);break
 case 4:
 c.rotate(age*21);G(10,24,color,ink,2.3,0,15);D(0,0,13,edge,light,3);G(4,10,white,null);break
 case 5:
 shape([-29,0,0,-17,25,0,0,17]);P([-23,0,0,-12,19,0,0,3],light,null);P([0,3,19,0,0,12],edge,null);break
 case 6:
 for(let j of [-1,0,1]){at(-15*Math.abs(j),j*14);O(0,0,13,6,color,ink,2.5);O(0,0,9,3.5,white,null);end()}break
 case 7:
 C([-16,-24,31,-15,31,15,-16,24,2,13,2,-13,-16,-24],ink,2.5,color)
 C([-28,-18,6,-5,6,5,-28,18],light,5);D(-11,0,6,white,edge,2);break
 case 8:
 D(0,0,19,color,ink,2.5);D(0,0,14,edge,white,3.8);D(-3,-4,5,light,null)
 at(0,0,age*10);for(let j=0;j<3;j++)A(0,0,25,j*tau/3,j*tau/3+1.39,light,3.5);end();break
 case 9:
 at(0,0,-theta+age*4);G(5,25,color,ink,2.8,-PI/2,12);G(5,16,light,null,1,-PI/2,7);end();break
 case 10:
 shape([-39,12,-14,-5,-26,-14,33,-8,4,4,15,12])
 P([-25,8,0,-5,-12,-10,23,-7,-3,2,4,7],white,null);break
 case 11:
 shape([-25,-15,8,-15,23,-6,23,6,8,15,-25,15,-18,0])
 for(let j of [-17,-6,5])L([j,-11,j+6,0,j,11],light,4.8);L([11,-9,19,-4,19,4,11,9],white,4);break
 case 12:
 dart(2,0,.92,.75);for(let j of [-1,1]){at(-12,14*j,-.24*j);dart(0,0,.69,.55);end()}break
 case 13:
 c.rotate(age*16);for(let j=0;j<2;j++){c.rotate(PI);A(0,0,16,0,2.48,ink,12);A(0,0,16,0,2.48,color,8);D(16,0,5,white,null)}
 D(0,0,8,white,edge,2);break
 }
 end()}
 end()
}

// Distinct contact shapes, drawn with the same falloff as the approved blast.
export function contact(id,d,p,f){
 const [,,color,edge,light,,count]=marks[id]
 const r=39+37*p,halo=46+86*E(d,0,.37)
 at(0,0,d*(id===4?7:1.3));c.globalAlpha=1-E(d,.1,.43)
 switch(id){
 case 0:case 11:
  for(let j=0;j<count;j++){c.rotate(tau/count)
   P([r*.58,-5,halo*(j%2?.93:1.14),0,r*.58,5],light,null)}
  if(id===11)D(0,0,halo*.73,null,color,6)
  break
 case 1:
  for(let j of [-1,1])D(j*halo*.24,0,halo*.64,null,light,4)
  break
 case 2:case 8:case 13:
  for(let j=0;j<3;j++){
   if(id===2)O(0,0,halo*.46,halo,null,light,3)
   if(id===8)D(0,0,halo*(1-.18*j),null,j===1?color:light,3)
   if(id===13)A(0,0,halo*.91,0,1.5,light,6)
   c.rotate(tau/3)}
  break
 case 3:case 4:case 9:
  G(count,halo*.9,null,light,3.7,0,id===3?0:halo*(id===9?.5:.76));break
 case 5:case 6:case 12:
  for(let j=0;j<count;j++){
   c.rotate(tau/count)
   P([r*.37,0,r,-9,halo,0,r,9],light,color,2)
   if(id===12)P([r,16,r*.84,24,halo*.85,38],white,null)}
  break
 case 7:
  for(let j=0;j<3;j++){c.rotate(tau/3);A(0,0,halo,0,1.4,color,6);A(0,0,halo*.88,0,1.1,white,3)}
  break
 case 10:
  for(let j=0;j<6;j++){c.rotate(tau/6);L([15,0,r,-9,r*.84,8,halo,0],light,4)}
  break
 }
 c.globalAlpha=f
 if(id===1)for(let j of [-1,1])star(24*j,0,r*.64,white,5)
 else if(id===8||id===13||id===3){
  G(id===3?6:22,r*.64,white,light,5);D(0,0,r*.34,light,null)
 }else{
 star(0,0,r*1.16,light,count)
 star(0,0,r*.86,white,count)}
 end()
}

