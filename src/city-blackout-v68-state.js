/* City Blackout: deterministic blocking shared by playback, export, and QA. */
((host,factory)=>{
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else host.V68_STATE=api;
})(typeof globalThis!=='undefined'?globalThis:this,()=>{
 'use strict';
 const clamp=x=>Math.max(0,Math.min(1,x));
 const step=(t,a,b)=>clamp((t-a)/(b-a));
 const eased=(t,a,b)=>{const u=step(t,a,b);return u*u*(3-2*u)};
 const mix=(a,b,u)=>a+(b-a)*u;
 const codes=['VN','JP','BR','US','DE','KR'];
 // Permanent seats. Near-door seats go to the two who board last.
 const seatOrder=['DE','BR','US','KR','JP','VN'];
 const boardAt={BR:369.6,US:371.5,DE:373.4,KR:375.3,VN:377.05};
 const starts={BR:851,US:911,DE:972,KR:1034,VN:976};
 const lanes={BR:553,US:580,DE:541,KR:571,VN:611};
 const door=790, floorY=534, trainHome=67, trainY=337;
 const exitAt=398.9,vnBack=460.15,jpBack=464.6;
 const cues={exitAt,vnBack,jpBack,door,trainHome,trainY,floorY,release:434.4};
 const seatPos=(code,x)=>x+59+seatOrder.indexOf(code)*100;
 function world(t){
  t=Math.max(360,Math.min(480,Number(t)||360));
  const arrive=eased(t,360,368.2),depart=step(t,469.35,480),travel=1510*depart*depart;
  const trainX=trainHome-910*(1-arrive)-travel;
  const look=eased(t,469.35,475), doorOpen=eased(t,367.1,368.9)*(1-.36*eased(t,386,388)*(1-eased(t,391,394)))*(1-eased(t,465.25,468.55));
  const gate=eased(t,434.4,441.15);
  function person(code,x,y,dir,action,zone,aboard=false){
   return {code,index:codes.indexOf(code),x,y,dir,action,seat:seatOrder.indexOf(code),zone,aboard};
  }
  function seated(code){return person(code,seatPos(code,trainX),427,-1,'seated','train',true)}
  function settling(code,from,till){
   const u=eased(t,from,till);
   return u>=1?seated(code):person(code,mix(door-32,seatPos(code,trainX),u),mix(495,427,u),-1,'aisle','train',true);
  }
  function boarding(code,at,startX,tStart,startY=lanes[code]){
   if(t<at-.57){
    const u=eased(t,tStart,at-.57),x=mix(startX,door+43,u);
    return person(code,x,mix(startY,floorY+39,u),-1,t<tStart?'look':'run','platform');
   }
   if(t<at+.59){
    const u=step(t,at-.57,at+.59);
    return person(code,mix(door+43,door-32,u),floorY+39-76*u,-1,'step','threshold',t>=at);
   }
   return settling(code,at+.59,at+(code==='VN'&&at===vnBack?.83:1.17));
  }
  function vn(){
   if(t<396.35)return boarding('VN',boardAt.VN,starts.VN,374.25);
   if(t<397.85){
    const u=eased(t,396.95,397.85);
    return person('VN',mix(seatPos('VN',trainX),door-32,u),mix(427,497,u),1,u>.25?'aisle':'decide','train',true);
   }
   if(t<400.05){
    const u=step(t,397.85,400.05);
    return person('VN',mix(door-32,door+46,u),mix(497,floorY+39,u),1,'step','threshold',t<exitAt);
   }
   if(t<417.85){
    const u=eased(t,400.05,417.85);
    return person('VN',mix(door+46,1018,u),floorY+39-24*u,1,t<415?'run':'reach','platform');
   }
   if(t<441.15){
    return person('VN',1018+3*eased(t,423,429),floorY+15,1,t<425?'reach':t<434.4?'brace':'release','platform');
   }
   if(t<458.9){
    const x=mix(1021,door+43,eased(t,447.95,458.9));
    return person('VN',x,floorY+15+24*eased(t,452,458.9),t<448.2?1:-1,t<445.5?'reach':t<449?'support':'run','platform');
   }
   return boarding('VN',vnBack,door+43,458.9,floorY+39);
  }
  function jp(){
   if(t<441.15)return person('JP',1154,floorY-5,-1,t<425?'trapped':'brace','platform');
   if(t<463.78){
    const x=t<447.9?mix(1154,1053,eased(t,441.15,447.9)):mix(1053,door+52,eased(t,447.9,463.78)), stumble=Math.sin(Math.PI*step(t,445.6,448.2))*9;
    return person('JP',x,floorY-5+28*eased(t,441.15,444)+16*eased(t,453,462)+stumble,-1,t<445.6?'duck':t<448.2?'stumble':t<460.9?'run':'reach','platform');
   }
   if(t<465.04){
    const u=step(t,463.78,465.04);
    return person('JP',mix(door+52,door-32,u),floorY+39-78*u-30*Math.sin(u*Math.PI),-1,'jump','threshold',t>=jpBack);
   }
   return settling('JP',465.04,465.62);
  }
  const people=codes.map(code=>code==='JP'?jp():code==='VN'?vn():boarding(code,boardAt[code],starts[code],boardAt[code]-2.65));
  return {t,people,aboard:people.filter(p=>p.aboard).length,doorOpen,gate,trainX,trainY,travel,look,arrive};
 }
 return Object.freeze({world,codes,seatOrder,cues});
});
