import assert from 'node:assert/strict'
import {levels,teams,garrison,tankTech,postTech,defaultStory,parseStory,END_AT,DURATION,HOOK} from './levels.mjs'
import {choreograph,roll,tankPos,outlet} from './field/action.mjs'
import {choreograph as rescue} from './prism/action.mjs'
import {marks,key} from './field/marks.mjs'
import {view} from './scene.mjs'
assert.equal(parseStory(defaultStory).levels.length,15)
assert.throws(()=>parseStory({...defaultStory,levels:[]}))
assert.equal(DURATION-END_AT,30)
assert.equal(HOOK,11)
assert.equal(DURATION,1187)
assert.equal(END_AT,1157)
assert.equal(teams.length,30)
assert.equal(new Set(teams).size,30)
assert.equal(new Set(marks.map(m=>m[1])).size,14)
let cursor=HOOK,all=new Set(),total=0,keys=new Set(),boss=[]
for(let d of levels){
 let s=choreograph(d,defaultStory.seed)
 assert.equal(d.start,cursor)
 cursor+=d.span
 assert.equal(s.n,2*d.id)
 assert.ok(d.bx>1250&&d.bx<2750&&d.by>902&&d.by<1998)
 assert.ok(d.arrival<d.dig&&d.dig<d.ready&&d.ready<d.deploy)
 assert.ok(s.failure>=0&&s.failure<d.arrival)
 assert.ok(s.raids.some(e=>!e.second&&e.contact===s.failure))
 if(d.id===11)assert.ok(s.raids.some(e=>e.kind===11&&e.contact<d.arrival&&e.local(e.contact)[0]>0))
 assert.equal(garrison(d,d.arrival-.01),d.id===1?1:2*d.id-2)
 assert.equal(garrison(d,d.arrival),s.n)
 assert.ok(s.enemies.every(e=>isFinite(e.hit)))
 if(d.id===1){
  assert.equal(garrison(d,-11),0)
  assert.ok(s.enemies.every(e=>e.start>=7))
  assert.equal(s.shots[0].source,'guard')
  assert.ok(s.shots.every(q=>q.source!=='guard'||q.k!==1||q.t>=d.deploy))
 }
 for(let q of s.shots){
  assert.ok(q.owner<garrison(d,q.t))
  if(q.source==='post')assert.ok(d.id>postTech[q.k]||d.id===postTech[q.k]&&q.t>=d.ready)
  if(q.source==='tank'){
   assert.ok(d.id>=tankTech[q.k]&&q.t>=roll(d,q.k)+4.37)
   if(d.id===tankTech[q.k])assert.deepEqual(tankPos(q.k,roll(d,q.k),d),outlet(d,[5,6].includes(q.k)?6:2))
  }
  if(q.source==='heli')assert.ok(d.id>7||d.id===7&&q.t>=d.ready)
  if(q.source==='jet')assert.ok(d.id>10||d.id===10&&q.t>=d.ready)
 }
 let claims=s.events.filter(q=>q.kind==='save')
 assert.equal(new Set(claims.map(q=>q.id)).size,claims.length)
 assert(claims.every(q=>q.distance<=q.range))
 assert(s.events.every(q=>q.t<d.len&&q.k>=0&&q.k<s.n))
 for(let e of s.events)all.add(e.k)
 for(let a of s.heavy)if(key(a)>=0)keys.add(key(a))
 assert(s.lanes.every((row,k)=>row.length>0||s.ops?.units.some(u=>!u.tank&&u.k===k&&u.shots.length>0)))
 for(let f=0;f<d.len*60;f+=6){
  if(d.id===12&&f>=2100)continue
  let [x,y,z]=view(d,f/60)
  assert([x,y,z].every(Number.isFinite)&&z>0)
 }
 if(s.boss){
  boss.push(d.id)
  assert(s.boss.hit<d.len&&s.boss.marks.at(-1)===s.boss.hit)
  assert(s.heavy.some(q=>q.finish&&Math.abs(q.landing-s.boss.hit)<1/60))
 }
 if(d.id===12){
  let v=rescue()
  assert(v.events.every(h=>h.distance<=h.range))
  assert(v.shots.some(a=>a.dest==='boar'&&a.landing>39.5&&a.landing<=40))
  assert(!v.lanes[1].some(q=>q.t>=2.65&&q.t<15.96))
  boss.push(d.id)
 }
 total+=s.events.length
 console.log(d.id,d.name,d.start,d.len,s.n,s.shots.length,claims.length,s.boss?.hit??'-')
}
assert.deepEqual(boss,[3,6,9,12,15])
assert.equal(cursor,END_AT)
assert.equal(keys.size,14)
assert.equal(all.size,30)
console.log('PASS',DURATION*60,'frames,',keys.size,'styles,',all.size,'contributors,',total,'contacts outside the rescue insert')
