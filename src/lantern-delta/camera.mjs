import {min,max,ease,mix,cos,sin} from './art.mjs'
import {levels} from './levels.mjs'
export function camera(i,t,portrait=false){
 let pts
 if(i===-1)pts=[[0,1430,810,3.3],[2.35,1430,810,2.74],[2.36,1430,1400,2.2],[5.16,1430,1210,1.43],[5.17,1231,836,2.4],[7.38,1381,813,1.86],[9.25,1440,808,2.77],[11,1440,808,2.55]]
 else if(i===15)pts=[[0,1430,830,1.05],[7,1430,830,1.05],[16,1430,816,.82],[29,1440,810,1.56]]
 else{
 let d=levels[i],{id,x,y,bx,by,a,len,boss}=d
 let start=id===1?[1410,810,2.16]:[bx,by,1.87]
 let focus=boss?220:id===8?97:117,dx=cos(a)*focus,dy=sin(a)*focus
 let z=id===8?1.06:boss?1.27:id>=13?1.01:1.36
 pts=[[0,...start],[3.3,bx,by,2.27],[6.8,x,y,1.58],[10.4,x+dx,y+dy,z],
 [len*.58,x+dx*.84,y+dy*.84,z+.16],[len-7.4,x+dx*1.42,y+dy*1.42,boss?1.52:z-.12],
 [len-4.6,x+dx,y+dy,z],[len,1430,843,.87]]
 if(id===1)pts[1]=[3.3,1430,810,2.42]
 if(id===11)pts.splice(1,4,[3,804,1080,1.64],[12,2014,995,1.36],[14,2014,995,1.5],[21,804,1080,1.29])
 if(id===15)pts.splice(-2,2,[len-5,1860,815,1.32],[len,1430,834,1.05])
 }
 let k=pts.findIndex(p=>p[0]>t);if(k<0)k=pts.length-1
 let [u,x,y,z]=pts[max(0,k-1)],[v,X,Y,Z]=pts[k],h=ease(t,u,v)
 x=mix(x,X,h);y=mix(y,Y,h);z=mix(z,Z,h)
 if(portrait)z*=1.13
 let w=(portrait?540:960)/z,hf=(portrait?960:540)/z
 return [max(w,min(2900-w,x)),max(hf,min(1900-hf,y)),z]
}
