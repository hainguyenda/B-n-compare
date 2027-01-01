// All coordinates are in map space until ui() is called.
export let c
export const setContext=ctx=>{c=ctx;c.lineCap='round';c.lineJoin='round'}
export const ink='#211d24',deep='#202422',gold='#ffcc6c',cream='#fff1c4',sea='#bcd392'
export const {cos,sin,PI,hypot,atan2,sqrt,abs,min,max,floor}=Math, tau=2*PI
export const clamp=x=>min(1,max(0,x)), mix=(a,b,u)=>a+(b-a)*u
export function ease(x,a=0,b=1){if(a===Infinity)return 0;let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
export function seed(s){return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
export function at(x,y,angle=0,sx=1,sy=sx){c.save();c.translate(x,y);if(angle)c.rotate(angle);if(sx!==1||sy!==1)c.scale(sx,sy)}
export function end(){c.restore()}
export function paint(f,l=ink,w=2.3){if(f){c.fillStyle=f;c.fill()}if(l&&w){c.strokeStyle=l;c.lineWidth=w;c.stroke()}}
export function rect(x,y,w,h,f,l=ink,r=0,lw=2){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,l,lw)}
export function oval(x,y,w,h,f,l=ink,lw=2,a=0){c.beginPath();c.ellipse(x,y,Math.max(.01,w),Math.max(.01,h),a,0,tau);paint(f,l,lw)}
export function dot(x,y,r,f,l=ink,w=2){oval(x,y,r,r,f,l,w)}
export function poly(p,f,l=ink,w=2,close=true){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);if(close)c.closePath();paint(f,l,w)}
export const line=(p,color=ink,w=2)=>poly(p,null,color,w,false)
export function curve(p,l=ink,w=2,f=null){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=6)c.bezierCurveTo(...p.slice(i,i+6));if(f)c.closePath();paint(f,l,w)}
export function arc(x,y,r,a,b,l,w=2){c.beginPath();c.arc(x,y,r,a,b);paint(null,l,w)}
export function ring(n,r,f,l=ink,w=2,a=PI/n,inner=0){let p=[];for(let i=0;i<(inner?2*n:n);i++){let t=a+tau*i/(inner?2*n:n),d=(inner&&i%2)?inner:r;p.push(d*cos(t),d*sin(t))}poly(p,f,l,w)}
export function star(x,y,r,f=gold,n=5,l=null){at(x,y);ring(n,r,f,l,1,-PI/2,r*.425);end()}
export function grad(x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
// Black silhouettes are drawn without light.
let lights=true
export const setLights=v=>{lights=v}
export function glow(x,y,r,color,alpha=1){if(alpha<=0||!lights)return;c.save();c.globalAlpha*=min(1,alpha);let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
export function txt(str,x,y,size,color=cream,align="left",family="Barlow Condensed",stroke=0){c.font='bold '+size+'px "'+family+'", sans-serif';c.textAlign=align;c.textBaseline="middle";if(stroke){c.strokeStyle=ink;c.lineWidth=stroke;c.strokeText(str,x,y)}c.fillStyle=color;c.fillText(str,x,y)}
export function screw(x,y,r=3){dot(x,y,r,'#eac793',ink,1);line([x-r*.6,y+r*.4,x+r*.6,y-r*.4],ink,.9)}
export function spark(x,y,s,f){at(x,y,0,s,s);poly([0,-1,.17,-.19,.7,0,.17,.19,0,1,-.17,.19,-.7,0,-.17,-.19],f,null);end()}
export const kinds=['VN','JP','ID','SE','FR','DE','FI','BR']
let atlas,flags
export function setFlags(b,list){atlas=b;flags=list}
export function fabric(code,w,h){
 let x=-w/2,y=-h/2
 if(atlas&&flags.includes(code)){let i=flags.indexOf(code);c.drawImage(atlas,i%5*180,Math.floor(i/5)*120,180,120,x,y,w,h);return}
 if(code==='BE'||code==='NL'||code==='UA'||code==='DK'){
 const col={BE:['#141415','#ffe341','#ec344b'],NL:['#ae1d2e','#fff','#214590'],UA:['#0756b1','#ffd500'],DK:['#c71637']}[code]
 col.forEach((a,i)=>{let v=code==='BE',W=v?w/3:w,H=v?h:h/col.length;rect(x+(v?W*i:0),y+(v?0:H*i),W+.5,H+.5,a,null)})
 if(code==='DK'){rect(-w*.226,y,w*.115,h,'#fff',null);rect(x,-h*.082,w,h*.164,'#fff',null)}
 return
 }
 const bands=(colors,vert=false)=>colors.forEach((a,i)=>{let u=vert?w/colors.length:w,v=vert?h:h/colors.length;rect(x+(vert?u*i:0),y+(vert?0:v*i),u+.45,v+.45,a,null)})
 if(code==='VN'){bands(['#ed3032']);star(0,0,h*.32,'#ffe441')}
 if(code==='JP'){bands(['#fffdf5']);dot(0,0,h*.29,'#d62b49',null)}
 if(code==='FR')bands(['#1451a1','#fffdf6','#e74141'],true)
 if(code==='DE')bands(['#171c25','#e53634','#ffcb27'])
 if(code==='ID')bands(['#ef342e','#fffef3'])
 if(code==='FI'||code==='SE'){let f=code==='SE'?'#ffd533':'#164780';bands([code==='SE'?'#0966ab':'#fffdf7']);rect(-w*.235,y,w*.125,h,f,null);rect(x,-h*.109,w,h*.218,f,null)}
 if(code==='BR'){bands(['#149358']);poly([x*.85,0,0,y*.78,-x*.85,0,0,-y*.78],'#ffe239',null);dot(0,0,h*.27,'#174083',null);curve([-.24*h,-.08*h,0,-.09*h,.16*h,.04*h,.23*h,.11*h],'#fff',max(1,h*.035));for(let i=0;i<9;i++)dot(sin(i*11)*h*.14,cos(5*i)*h*.12+h*.03,h*.012,cream,null)}
}
export function flag(code,x,y,w=41){at(x,y);rect(-w/2,-w*.333,w,w*.666,ink,ink,2,4);fabric(code,w,w*.666);rect(-w/2,-w*.333,w,w*.666,null,ink,1,1.8);end()}
