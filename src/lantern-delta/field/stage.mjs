import {guns,ports,airflash,streaks,detonation,support} from './artillery.mjs'
import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from '../art.mjs'
export function burst(x,y,d,size,ice=false){
 if(d<0||d>1.5)return
 let col=ice?'#48f4ff':'#ffab39',p=E(d,0,.55)
 at(x,y,0,size/100)
 if(d<.39){c.globalAlpha=1-E(d,.03,.39);glow(0,0,212,col,.82);D(0,0,28+p*111,null,cream,9-8*p);star(0,0,75+p*46,ice?'#e0ffff':'#fff5b3',10);star(0,0,51,'#ffffff',8)}
 for(let i=0;i<14;i++){
 let a=i*2.399,distance=26+31*sin(i*431.1),r=(51+distance)*E(d,0,.74)
 let u=cos(a)*r,v=sin(a)*r-d*29
 c.globalAlpha=(1-E(d,.19,1.22+.2*sin(i)))*.62
 if(d>.1&&!ice){O(u,v,12+23*p,12+19*p,i%2?'#5b4b44':'#382d35','#3d2e31',1.5);O(u-5,v-7,9+14*p,7+12*p,'#c7b3956b',null)}
 c.globalAlpha=1-E(d,.12,.56)
 if(d<.5){D(u,v,24*(1-E(d,.13,.49)),col,null);D(u*.89,v*.89,16*(1-p),cream,null)}
 if(d<.72){c.globalAlpha=1-E(d,.14,.67);L([u*1.2,v*1.2,u*1.7,v*1.7],ice?'#acffff':gold,2.6);spark(u*1.72,v*1.72,5,cream)}}
 end()
}
export function effects(t,a,sim){
 for(let q of sim.shots){
 if(q.t>t)break
 if(q.cost||q.source==='counter')continue
 if(q.landing+.64<t)continue
 let d=t-q.t,k=clamp(d/q.span),s=q.source,cold=s==='arc'||s==='jet'||s==='tank'&&q.k===2,heavy=q.cost
 let {x,y,X,Y}=q,dx=X-x,dy=Y-y

 if(k<1){
 let off=s==='arc'?136:heavy?41:0,u=M(x,X,k),v=M(y,Y,k)-off*4*k*(1-k),w=max(0,k-(heavy?.09:.35))
 let fx=M(x,X,w),fy=M(y,Y,w)-off*4*w*(1-w)
 let tri=[fx,fy,u,v]
 if(s==='guard'){
  let ice=q.k%4===2
  L(tri,ice?'#60ebff70':'#ff9b3482',7)
  L(tri,ice?'#b3fcff':'#ffea99',2.7)
  L([M(fx,u,.68),M(fy,v,.68),u,v],'#fffeeb',3.4)
  D(u,v,3.1,'#fffbe7',null)
  continue
 }
 L(tri,cold?'#4ef9ff84':'#f9ac3065',heavy?13:6)
 L(tri,cold?'#bffffb':'#fff8b7',heavy?4:2)
 if(heavy){glow(u,v,33,cold?'#5eeeff':'#fe9926',.93);D(u,v,6,cream,ink,1)}
 if(d<.08&&s!=='rim'){
 at(x,y,atan2(dy,dx),heavy?1.12:.47);c.globalAlpha=1-d/.12
 c.drawImage(...a.blast);P([-1,0,34,19,21,6,70,0,29,-6,36,-16],cream,null);end()}
 }else if(heavy)burst(X,Y,t-q.landing,s==='jet'?103:s==='arc'?62:43,cold)
 else if(t-q.landing<.125){
 let p=clamp((t-q.landing)*8)
 at(X,Y,q.t*13);c.globalAlpha=1-p;glow(0,0,41,'#ffaf47',.78);star(0,0,14,cream,6)
 for(let i=0;i<4;i++){c.rotate(1.57);L([10+p*21,0,19+p*23,0],gold,2.4)}end()}
 }
}

