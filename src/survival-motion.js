// Stateless poses. All clocks are sampled, never accumulated across frames.
// This keeps seeks, independently scheduled worker chunks and preview in sync.
globalThis.SurvivalMotion = (() => {
 const {sin,cos,PI,min,max,abs}=Math
 function smooth(x){x=min(1,max(0,x));return x*x*(3-2*x)}
 function impulse(age,duration){
  const f=age/duration
  return f<=0||f>=1?0:smooth(f/.22)*(1-smooth((f-.22)/.78))
 }
 function travel(p,delta,f,phase){
  const strength=Math.min(1,abs(delta)/55)
  const weight=4*f*(1-f)*strength
  const stride=sin(phase)
  p.x+=delta*f
  p.y-=weight*(3+7*stride*stride)
  p.roll=Math.sign(delta)*weight*(.22+.075*stride)
  p.squash=.075*weight*cos(phase*2)
 }
 function pose(t,id,age,rest,heavy){
  const recoil=impulse(age,heavy?.26:.155)
  const reload=rest?smooth((age-.24)/.16)*(1-smooth((age-.55)/.22)):0
  const breathe=sin(t*(4.1+.13*(id%6))+id*2.4)
  return {recoil,reload,bob:1.7*breathe+5*reload-1.7*recoil,
          lean:.032*breathe-(heavy?.15:.092)*recoil+.09*reload}
 }
 function down(u,variant,fly,boss){
  const v=boss||fly?0:variant%3
  const k=smooth((u-.03)/.53),bounce=sin(PI*smooth((u-.56)/.18))
  const kneel=v===1?sin(PI*smooth(u/.55)):0
  const offset=boss?38:fly?56:[56,19,80][v]
  return {k,dx:offset*smooth(u*1.75),dy:-(v===2?39:v===1?0:24)*sin(k*PI)-bounce*(v===2?12:6),
          angle:fly?1.54*k+2*PI*smooth(u*1.75):1.54*k-bounce*.12-.36*kneel,
          squash:1-.42*kneel}
 }
 return Object.freeze({travel,pose,impulse,down})
})()
