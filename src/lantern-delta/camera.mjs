import {mix,ease,cos,sin,min,max,clamp,PI} from './art.mjs'
import {levels,hub,gates} from './levels.mjs'
import {loc} from './sim.mjs'
export function camera(i,t,vert=false){
 let x,y,z
 if(i<0){
 let p=ease(t,0,3.7),h=ease(t,3.7,7.4),d=ease(t,7.4,11)
 x=1350-252*p-78*h+560*d;y=1440+41*p-21*h;z=(vert?2.35:2.9)-.66*p-.52*h-.46*d
 }else if(i===15){x=2000;y=1450;z=.73+.04*cos(t*.6)}
 else{
 let d=levels[i],n=d.id,wide=d.lanes.length>1,open=ease(t,0,1.66),battle=ease(t,4.1,7.4),ret=ease(t,d.len-6,d.len-.6)
 let [u,v]=loc(d.lanes[0],302+49*sin(.46*t),43*sin(t*.54))
 let to=wide&&n!==15
 if(to||n===15){
 let h=ease(t,8,11)*(1-ease(t,d.len-10,d.len-7))
 let order=n===11?[0,1]:d.lanes,phase=clamp((t-9)/(d.len-17))
 let a=(order.length-1)*phase,j=Math.floor(a),k=Math.min(order.length-1,j+1)
 let A=loc(order[j],190,0),B=loc(order[k],190,0)
 let px=mix(A[0],B[0],ease(a-j,.24,.83)),py=mix(A[1],B[1],ease(a-j,.24,.83))
 if(n===15){h=1-ease(t,13,16)+ease(t,21,25);px=u;py=v}
 u=mix(2000,px,h);v=mix(1450,py,h)
 z=mix(.714,n===15?1.36:1.04,h)
 }else z=d.lanes[0]>1?.99+.076*cos(t*.65):1.27+.13*cos(t*.43)
 if(d.boss){
 let focus=ease(t,6.4,8.4)*(1-ease(t,10.3,13.4))
 let [a,b]=loc(d.lanes[0],718-206*ease(t,7,11),0)
 u=mix(u,a,focus);v=mix(v,b,focus);z=mix(z,1.86,focus)}
 x=mix(d.bx-86*(1-open),u,battle);y=mix(d.by+38*(1-open),v,battle);z=mix(1.85+.65*open,z,battle)
 if(i<14){
 let b=levels[i+1],r=ease(t,d.len-2.89,d.len-.15)
 x=mix(x,b.bx-86,r);y=mix(y,b.by+38,r)
 z=mix(mix(z,.9,ret),1.85,r*r)
 }else{x=mix(x,2000,ret);y=mix(y,1450,ret);z=mix(z,.77,ret)}
 }
 const rx=(vert?540:960)/z,ry=(vert?960:540)/z
 return [max(rx+1,min(3999-rx,x)),max(ry+1,min(2899-ry,y)),z]
}
