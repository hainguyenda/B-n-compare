// The opening: four seconds of real trouble with no boss in sight, then LEVEL 1 ? 10 ? 14 ? as black shapes, then only eyes.
import {c,setContext,ink,gold,cream,cos,sin,PI,tau,max,min,abs,ease as E,mix as M,clamp,at,end,rect as R,glow} from './art.mjs'
import {stranded,strandedCam,say,shout} from './train.mjs'
export const CUTS=[4,6,8,9.4,11]
const shapes=[
 {i:0,t:-1.55,rim:'#ffb057',wash:'#c9702a',cam:[[0,262,-350,1.95],[2,254,-344,2.3]],tall:[[0,262,-338,2.1],[2,258,-336,2.4]],n:1},
 {i:9,t:39,rim:'#63e4ff',wash:'#2f7f98',cam:[[0,470,-60,1.12],[2,540,0,.93]],tall:[[0,470,-60,1.22],[2,540,0,1.02]],n:10},
 {i:13,t:49.5,rim:'#ff6f9b',wash:'#a23260',cam:[[0,520,0,.98],[1.4,548,0,.8]],tall:[[0,520,0,1.12],[1.4,548,0,.9]],n:14}]
let A=null,B=null
function eye(x,y,r,op,s,look){
 if(op<.01)return
 glow(x,y,r*3.2,'#ff8a1e',.42*op)
 at(x,y,s*.3)
 c.beginPath();c.ellipse(0,0,r*1.16,max(.5,r*.86*op),0,0,tau);c.save();c.clip()
 c.beginPath();c.rect(-r*2,-r*(.04+.3*op),r*4,r*3);c.clip()
 const g=c.createRadialGradient(0,0,2,0,0,r*1.15);g.addColorStop(0,'#fff6c9');g.addColorStop(.42,'#ffae2e');g.addColorStop(1,'#a92d14')
 c.fillStyle=g;c.fillRect(-r*1.3,-r*1.3,r*2.6,r*2.6)
 c.fillStyle='#07060c';c.beginPath();c.ellipse(look*r,r*.1,r*.15,r*.5,0,0,tau);c.fill()
 c.restore();end()
}
export function hook(ctx,art,make,fort,T){
 const W=ctx.canvas.width,H=ctx.canvas.height,tall=H>W,mx=W/2
 setContext(ctx);c.resetTransform();c.globalAlpha=1;c.globalCompositeOperation='source-over'
 R(0,0,W,H,'#0b0a12',null)
 const k=CUTS.findIndex(v=>T<v),q=T-(k?CUTS[k-1]:0)
 if(k===0){
  const [x,y,z]=strandedCam(q,false,tall),X=v=>mx+(v-x)*z,Y=v=>H/2+(v-y)*z
  at(mx-x*z,H/2-y*z,0,z);stranded(art,q,false);end()
  c.drawImage(art.v,0,0,W,H)
  const s=tall?62:58
  say("DON'T LET GO!",X(-70)-(tall?0:78),Y(tall?20:52)-(tall?60:0),s,q-.12,1.35,tall?0:-125)
  say("WE'RE STUCK! NO SIGNAL!",tall?mx+30:X(395),Y(-62),s,q-1.95,1.2)
  say('NO!!',X(-70)-90,Y(62),s*1.35,q-3.5,.6,-60)
  const f=E(q,.22,.42)
  if(q>.22&&q<3.55){
   at(0,0);c.globalAlpha=f*(1-E(q,3.38,3.55))
   if(tall){shout('THE LAST TRAIN',mx,300,150,gold,-.02,1.4-.4*f);shout('IS TRAPPED',mx,450,150,cream,-.02,1.4-.4*f)}
   else shout('THE LAST TRAIN IS TRAPPED',mx,120,134,gold,-.012,1.4-.4*f)
   end()
  }
 }else if(k<4){
  const o=shapes[k-1],keys=tall?o.tall:o.cam,p=clamp(q/keys[1][0]),[x,y,z]=[1,2,3].map(j=>M(keys[0][j],keys[1][j],E(p)))
  if(!A||A.width!==W||A.height!==H){A=make(W,H);B=make(W>>2,H>>2)}
  const a=A.getContext('2d'),b=B.getContext('2d')
  // Warm ground first, so the shape reads as a shape.
  fort.ground(o.i,x,y,z,W,H)
  c.save();c.globalCompositeOperation='multiply';R(0,0,W,H,o.wash,null);c.restore()
  glow(mx,H/2,max(W,H)*.62,o.rim,.42)
  a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,W,H)
  setContext(a);fort.shape(o.i,o.t+q,q,x,y,z,W,H);setContext(ctx)
  a.setTransform(1,0,0,1,0,0);a.globalAlpha=1;a.globalCompositeOperation='source-in';a.fillStyle='#0b0710';a.fillRect(0,0,W,H)
  b.globalCompositeOperation='source-over';b.clearRect(0,0,B.width,B.height);b.drawImage(A,0,0,B.width,B.height)
  b.globalCompositeOperation='source-in';b.fillStyle=o.rim;b.fillRect(0,0,B.width,B.height)
  c.save();c.globalCompositeOperation='lighter'
  for(const [r,al] of [[24,.09],[12,.16],[5,.4]])for(let i=0;i<8;i++){c.globalAlpha=al;c.drawImage(B,r*cos(i*PI/4),r*sin(i*PI/4),W,H)}
  c.restore();c.drawImage(A,0,0);c.drawImage(art.v,0,0,W,H)
  const u=clamp(q/.17),y0=tall?330:132
  at(mx,y0,-.02+.006*sin(q*9),1+.5*(1-u)**2);c.globalAlpha=u
  shout('LEVEL '+o.n,0,0,tall?210:176,gold);end()
  if(q>.3){const v=clamp((q-.3)/.3);at(mx+(tall?0:620),tall?1500:760,0,1+.45*sin(v*PI)*(1-v)+.05*sin(q*7));c.globalAlpha=clamp((q-.3)/.12);glow(0,0,230,o.rim,.5);shout('?',0,0,tall?400:330,cream);end()}
 }else{
  const op=E(q,.18,.5)*(1-.94*E(q,.92,.98)*(1-E(q,1,1.08))),r=tall?118:104,gap=tall?205:250,cy=H*(tall?.44:.42)
  R(0,0,W,H,'#05040b',null)
  const look=.16*sin(q*3.1)
  eye(mx-gap,cy,r,op,1,look);eye(mx+gap,cy,r,op,-1,look)
  const u=clamp((q-.35)/.17)
  if(u>0){at(mx,H*(tall?.74:.82),.004*sin(q*60),1+.6*(1-u)**2);c.globalAlpha=u;shout('LEVEL MAX ?',0,0,tall?205:210,'#ff6a3d');end()}
 }
 // Cuts flash. The last frames sink into the dark.
 const w=1-q/.13
 if(k&&w>0){at(0,0);c.globalAlpha=.92*w;R(0,0,W,H,'#fffaee',null);end()}
 const f=tall?0:E(T,10.84,10.99)
 if(f){at(0,0);c.globalAlpha=f;R(0,0,W,H,'#0b0a12',null);end()}
}
