/* Explicit blocking on the airship's deck grid; actors are not attached to the hull image. */
((g)=>{
'use strict';
const D=941,U=1672;
const cut=x=>Math.max(0,Math.min(1,x)), sm=x=>{x=cut(x);return x*x*(3-2*x)};
const lerp=(a,b,k)=>a+(b-a)*k;
const defs=[
 {id:'PL',x:497,y:345,r:32,band:0,col:'#e7ded2',dst:442,release:16.7,reachX:-48},
 {id:'BR',x:665,y:344,r:29,band:0,col:'#70a276',dst:545,release:15.5,reachX:-40},
 {id:'US',x:832,y:337,r:34,band:0,col:'#a4c4cb',dst:771,release:16.35,reachX:25},
 {id:'FR',x:682,y:470,r:35,band:1,col:'#aabeca',dst:598,release:17.6,reachX:-33},
 {id:'CN',x:976,y:478,r:35,band:1,col:'#d2a174',dst:912,release:16.1,reachX:-33},
 {id:'GB',x:1183,y:481,r:31,band:1,col:'#91aaba',dst:1115,release:19.0,reachX:34},
 {id:'JP',x:1400,y:466,r:34,band:1,col:'#e6ddc3',dst:1333,release:19.4,reachX:32},
 {id:'UY',x:380,y:552,r:32,band:2,col:'#9cc5d7',dst:513,release:40,reachX:36},
 {id:'KR',x:1188,y:581,r:34,band:2,col:'#aaaec6',dst:1107,release:18.25,reachX:-31},
 {id:'MX',x:839,y:692,r:35,band:3,col:'#a9a491',dst:873,release:18.05,reachX:24},
];
function actors(t){
 return defs.map((d,i)=>{
  const anticipation=sm((t-6.85-i%3*.15)/1.1)*(1-sm((t-8.36)/.3));
  const dt=t-(8.4+.052*(i%4)), shock=dt>=0&&dt<1.7?Math.exp(-dt*4.0)*Math.sin(dt*19.0):0;
  const leave=9.03+i*.24, arrive=leave+(d.id==='UY'?2.9:2.08+(i%3)*.24);
  const go=sm((t-leave)/(arrive-leave)), returning=d.release<30?sm((t-d.release)/(2.1+i%3*.23))*.56:0;
  const walk=(go>0&&go<1)||(returning>0&&returning<.56);
  const hold=sm((t-arrive+.22)/.4)*(1-sm((t-d.release)/.25));
  const work=t>arrive+.06&&t<24.8;
  const x=lerp(d.x,d.dst,go-returning)+shock*(i%2?17:-16)-anticipation*3,
   y=d.y+shock*11+(walk?Math.sin(t*19+i*.9)*4.3:Math.sin(t*2.9+i)*1.8)+7*anticipation;
  return {id:d.id,src:d,x,y,walk,hold,shock,work,anticipation,
   reach: (hold>0.02?d.reachX:Math.sin(t*7+i)*8)*(0.7+.3*hold)};
 });
}
function paint(c,im,t,width,ox,oy){
 const k=width/U,kn=im.naturalWidth/U,km=im.naturalHeight/D;
 function line(x,y,a,b,q,w){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=q;c.lineWidth=w;c.stroke()}
 function ellipse(x,y,rx,ry,q,stroke){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=q;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.35;c.stroke()}}
 for(const a of actors(t)){
  const s=a.src,r=s.r*k,x=ox+a.x*k,y=oy+a.y*k;
  c.save();c.translate(x,y);
  ellipse(0,r*.86,r*.77,r*.19,'#151b21a0');
  const angle=a.shock*.31+(a.walk?Math.sin(t*12+ s.x)*.13:Math.sin(t*3.1+s.x)*.046)-a.anticipation*.15;
  const squish=Math.abs(a.shock)*.13+a.anticipation*.04;
  const swing=a.walk?Math.sin(t*21+s.x)*.58:.13*Math.sin(t*7+s.x);
  // Arms and little boots are animated separately from the photographed-in head artwork.
  for (let side of [-1,1]){
   const limbY=r*.73,f=r*(.5+swing*side*.26),fx=side*f;
   line(side*r*.32,limbY,fx,r*.95,'#172028',3.25);
   ellipse(fx,r*.96,r*.17,r*.112,'#283743','#141b22');
  }
  c.save();c.rotate(angle);c.scale(1+squish,1-squish*.85);
  c.save();c.beginPath();c.ellipse(0,0,r,r*1.016,0,0,7);c.clip();
  c.drawImage(im,(s.x-s.r)*kn,(s.y-s.r)*km,2*s.r*kn,2*s.r*km,-r,-r,2*r,2*r);c.restore();
  c.beginPath();c.ellipse(0,0,r,r*1.016,0,0,7);c.strokeStyle='#121b22';c.lineWidth=.92;c.stroke();
  if(a.shock>.23 || a.anticipation>.45){
   const v=a.shock>.23?r*.31:r*.43;
   line(-r*.31,-r*.17,-r*.06,-r*.12,'#29303a',2);
   ellipse(r*.37,v,r*.11,r*.09,'#23242a');
  }
  c.restore();
  const reachX=(a.reach*k)+Math.sign(s.reachX)*r*.58;
  const reachY=(a.hold>0.1?r*.30:0)+r*.15*Math.sin(t*10+s.x);
  if(a.hold>.05||a.walk||a.work){
   const origin=Math.sign(reachX)*r*.69,elbow=origin+(reachX-origin)*.42;
   line(origin,0,elbow,r*.27,'#172028',4.65);line(elbow,r*.27,reachX,reachY,'#172028',4.5);
   line(origin,0,elbow,r*.27,s.col,2.6);line(elbow,r*.27,reachX,reachY,s.col,2.6);
   ellipse(reachX,reachY,r*.116,r*.122,s.col,'#263039');
   if(a.hold>.81&&a.work&&Math.sin(t*9+s.x)>.64)ellipse(reachX,reachY+r*.11,1.2,1.2,'#ffcf83');
  }
  c.restore();
 }
}
g.FortressCrew=Object.freeze({actors,paint});
if(typeof module==='object')module.exports=g.FortressCrew;
})(globalThis);
