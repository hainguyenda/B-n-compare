const test=require('node:test'),assert=require('node:assert/strict')
global.window={};require('../src/bunker/squad.js');const {fx,shots,mobs,counts,boom,guns,rocketPos,rails}=window.buildSiege()
test('full shot clock and magazine cadence',()=>{
 for(let g of guns){
  assert.equal(g.history.length,1800)
  let s=shots.filter(p=>p.id===g.id)
  assert.ok(s.length)
  for(let [i,p] of s.entries()){
   assert.ok(p.at>p.t && p.at<30)
   if(i>0)assert.ok(p.t-s[i-1].t>=g.dt*.89+(i%g.clip===0?g.pause:0)-.0001)
   assert.ok([p.X,p.Y,p.x,p.y].every(Number.isFinite))
  }
 }
})
test('the first pulse reaches a live wave, and the counter follows the simulation',()=>{
 assert.equal(counts.length,1800)
 let hits=mobs.filter(z=>Math.abs(z.dead-rails[0]-.05)<.012)
 assert.ok(hits.length>0)
 for(let [f,n] of counts.entries()){
  assert.equal(n,mobs.filter(z=>z.dead<=f/60).length+(f>=Math.round(boom*60)?1:0))
 }
 assert.equal(counts.at(-1),mobs.length+1)
})
test('silo shot meets the excavator at the arm joint',()=>{
 const [x,y,theta]=rocketPos(boom)
 const contact=fx.find(p=>p.type==='blast' && Math.abs(p.t-boom)<.009)
 assert.ok(Math.hypot(contact.x-1733,contact.y-116)<60)
 assert.ok(Math.hypot(x+117*Math.cos(theta)-contact.x,y+117*Math.sin(theta)-contact.y)<.01)
 assert.equal(rocketPos(25.13)[0],326)
})

require('../src/bunker/director.js')
test('every level has a distinct intervention before the finale',()=>{
 const {timing}=window.bunkerDirection({kit:{art:{}}})
 const lengths=[38,44,48,60,48,50,64,50,50,64,52,86]
 const titles=new Set()
 for(let i=1;i<=12;i++){
   const [at,duration,vi,title]=timing(i)
   assert.ok(vi.length && title.length)
   assert.ok(at>0 && duration>=8 && at+duration<lengths[i-1])
   titles.add(title)
 }
 assert.equal(titles.size,12)
 assert.equal(timing(11)[0]+timing(11)[1],31)
 assert.ok(timing(12)[0]+timing(12)[1]<66.5)
})
