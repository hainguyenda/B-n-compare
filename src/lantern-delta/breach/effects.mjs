// Procedural cartoon sound effects for the browser. No recording or score is shipped here.
import {hit,smash,bounce} from './action.mjs'
export function effectsTrack(shots){
 const F=24000,N=F*40,samples=new Float32Array(N)
 let state=12798
 function noise(){state=1664525*state+1013904223>>>0;return state/2147483648-1}
 const {sin,exp,tanh,PI}=Math
 function sound(start,duration,volume,fn){
  let index=Math.round(start*F),end=Math.min(N,index+Math.round(duration*F))
  let smooth=0,phase=0
  for(let i=Math.max(0,index);i<end;i++){
   let t=(i-index)/F,u=t/duration,n=noise()
   smooth+=.061*(n-smooth)
   let sweep=h=>sin(phase+=2*PI*h/F)
   samples[i]+=volume*Math.min(1,t*500,(end-i)/200)*fn(t,u,sweep,smooth*5,n)
  }
 }
 function hitFx(a,v,big=false){
  sound(a,big?2.28:.64,v,(t,u,w,r,n)=>((w(47+126*exp(-32*t))*.67+r)*exp(-(big?2.18:8)*t)+n*exp(-21*t)))
  if(big)for(let j=0;j<17;j++){
   let pitch=400+1200*Math.abs(noise())
   sound(a+.06+j*.044,.2,.109,(t,u,w,r,n)=>(w(pitch)+n)*exp(-t*28))
  }
 }
 function fly(a,d,v){
  sound(a,d,v,(t,u,w,r,n)=>(r+.27*n+.48*w(454-348*u))*sin(PI*u)**2)
 }
 for(let q of shots){
  if(q.t<0)continue
  if(q.cost){
   hitFx(q.t,.067)
   hitFx(q.landing,q.source==='jet'?.32:q.dest==='boar'?.084:.042)
   if(q.source==='arc'||q.source==='tank'&&q.k===2)sound(q.t,.37,.058,(t,u,w)=>w(240+944*exp(-t*18))*exp(-10*t))
  }else sound(q.t,.17,.05,(t,u,w,r,n)=>(w(160+495*exp(-62*t))+n)*exp(-t*36))
 }
 for(let a of [hit,smash,bounce,36.02]){
  fly(a-.81,1,.207);hitFx(a,.72,true);hitFx(a+.11,.32)
 }
 for(let [a,d] of [[0,2.65],[6.8,1.7],[25.74,3.62],[37.4,2.6]]){
  sound(a,d,.198,(t,u,w,r)=>tanh(2*w(73+15*sin(29*t)+46*u)+r)*sin(PI*u))
  for(let p=a;p<a+d;p+=.26)hitFx(p,.12)
 }
 for(let a of [0,.65,1.3,1.95,3.15,3.88,8.9,9.51])sound(a,.46,.05,(t,u,w)=>w(432+109*u)*sin(u*PI))
 fly(4.08,.46,.19);hitFx(4.54,.11)
 sound(4.8,1.9,.057,(t,u,w,r,n)=>(w(256+360*sin(1.72*t))+.6*n)*sin(PI*u))
 sound(9.12,12.4,.16,(t,u,w,r,n)=>((.34+(.5+.5*sin(94*t))**4)*r+.6*w(86+9*sin(t)))*sin(PI*u))
 for(let a of [27.84,28.11,34.31])fly(a-1.34,2.8,.27)
 for(let a=20.69;a<24.8;a+=.315)sound(a,.19,.112,(t,u,w,r,n)=>(n+w(1490-t*367))*exp(-25*t))
 sound(20.6,4.15,.057,(t,u,w)=>w(135+515*u*u)*u)
 sound(24.5,12.9,.054,(t,u,w,r,n)=>(.36*n+w(97+21*sin(34*t)))*sin(PI*u))
 for(let a of [24.77,29.41])sound(a,2.8,.185,(t,u,w)=>w(280+731*exp(-t*4))*exp(-1.62*t))
 hitFx(16.55,.38,true);hitFx(37.4,.41)
 const data=new DataView(new ArrayBuffer(44+N*2))
 const string=(offset,v)=>{for(let i=0;i<v.length;i++)data.setUint8(offset+i,v.charCodeAt(i))}
 const int=(a,v)=>data.setUint32(a,v,true),short=(a,v)=>data.setInt16(a,v,true)
 string(0,'RIFF');int(4,36+2*N);string(8,'WAVEfmt ');int(16,16);short(20,1);short(22,1)
 int(24,F);int(28,F*2);short(32,2);short(34,16);string(36,'data');int(40,2*N)
 for(let i=0;i<N;i++)short(44+i*2,Math.round(tanh(samples[i]*1.55)*29500*Math.min(1,(N-i)/8500)))
 return new Blob([data],{type:'audio/wav'})
}
