import assert from 'node:assert/strict'
import {levels,scenario,defaultStory,tankTech} from './levels.mjs'
import {bounds,point,loc} from './operations.mjs'
import {choreograph,outlet,hero,tankPos} from './field/action.mjs'
import {framing} from './relay.mjs'
import {boar,camera,choreograph as rescue,pos} from './prism/action.mjs'
const near=(a,b)=>assert.ok(Math.hypot(...a.map((n,i)=>n-b[i]))<1e-6,JSON.stringify([a,b]))
const world=(d,p)=>point(bounds[d.lanes[0]],...p)
assert.equal(new Set(levels.map(d=>d.bx+','+d.by)).size,15)
for(const d of levels){
 for(const site of levels){
  if(site.id>d.id)break
  near(world(d,outlet(d,site.id)),[site.bx,site.by])
  assert.ok(site.bx>1250&&site.bx<2750&&site.by>902&&site.by<1998)
 }
 if(d.id===1)continue
 const a=levels[d.id-2],old=framing({d:a},a.len,[0,0,1]),next=framing({d},0,[0,0,1])
 near([...world(a,old),old[2]],[...world(d,next),next[2]])
 for(let k=0;k<a.id*2;k++)near(world(a,hero(k,a.len,a.id*2)),world(d,hero(k,0,d.id*2)))
 for(let k=0;k<tankTech.length;k++)if(tankTech[k]<=a.id)near(world(a,tankPos(k,a.len,a)),world(d,tankPos(k,0,d)))
}
near(framing({d:levels[11]},35,[0,0,1]),camera(0))
let last=boar(-5.6)[0]
for(let f=-335;f<=0;f++){
 let x=boar(f/60)[0]
 assert.ok(Math.abs(x-last)<8)
 last=x
}
assert.ok(boar(-5.6)[0]<-1500&&boar(-3)[0]<-850&&boar(0)[0]===-510)
console.log('PASS 15 sites, 14 camera and unit transitions, continuous west road entry')
for(const seed of [defaultStory.seed,0,2147483647]){
 let shots=0,side=0,guards=0,early=0
 for(const d of scenario(defaultStory)){
  const s=choreograph(d,seed)
  for(const q of s.shots){
   assert.ok(q.target)
   if(q.dest==='boar')continue
   const e=q.target
   assert.ok(e.start<=q.t&&e.hit+1e-6>=q.landing,JSON.stringify([d.id,q.source,q.t,q.landing,e.hit]))
   near([q.X,q.Y],e.local(q.landing))
   if(q.source==='guard')guards++
   if(d.id===1&&q.t<15&&q.source==='guard'){
    assert.ok(Math.abs(q.Y)<195)
    early++
   }
   shots++
  }
  for(const q of s.ops?.shots??[]){
   assert.ok(q.target.hit+1e-6>=q.landing)
   near([q.x,q.y],loc(q.target,q.landing))
   side++
  }
 }
 assert.ok(early>8)
 console.log('PASS',seed,{shots,guards,side,early})
}
let count=0
for(const q of rescue().shots){
 if(q.dest==='boar'||q.t<0)continue
 const e=q.target??q.dest
 assert.ok(e.hit+1e-6>=q.landing)
 near([q.X,q.Y],pos(e,q.landing))
 count++
}
console.log('PASS rescue',count)
