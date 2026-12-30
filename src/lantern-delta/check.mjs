import assert from 'node:assert/strict'
import {levels,teams,defaultStory,parseStory,END_AT,DURATION,HOOK} from './levels.mjs'
import {choreograph} from './field/action.mjs'
import {choreograph as rescue} from './prism/action.mjs'
import {marks,key} from './field/marks.mjs'
import {view} from './scene.mjs'
assert.equal(parseStory(defaultStory).levels.length,15)
assert.throws(()=>parseStory({...defaultStory,levels:[]}))
assert.equal(HOOK,11)
assert.equal(DURATION,1060)
assert.equal(END_AT,1022)
assert.equal(teams.length,30)
assert.equal(new Set(teams).size,30)
assert.equal(new Set(marks.map(m=>m[1])).size,14)
let cursor=HOOK,all=new Set(),total=0,keys=new Set(),boss=[]
for(let d of levels){
 let s=choreograph(d,defaultStory.seed)
 assert.equal(d.start,cursor)
 cursor+=d.len
 assert.equal(s.n,2*d.id)
 let claims=s.events.filter(q=>q.kind==='save')
 assert.equal(new Set(claims.map(q=>q.id)).size,claims.length)
 assert(claims.every(q=>q.distance<=q.range))
 assert(s.events.every(q=>q.t<d.len&&q.k>=0&&q.k<s.n))
 for(let e of s.events)all.add(e.k)
 for(let a of s.heavy)if(key(a)>=0)keys.add(key(a))
 assert(s.lanes.every(row=>row.length>0))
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

