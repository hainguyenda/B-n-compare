import assert from 'node:assert/strict'
import {levels,DURATION,HOOK,FPS,teams,defaultStory,parseStory,END_AT} from '../src/lantern-delta/levels.mjs'
import {timeline,state,simulate,socket} from '../src/lantern-delta/sim.mjs'
import {camera} from '../src/lantern-delta/camera.mjs'
let {sims,sums}=timeline(defaultStory)
assert.equal(DURATION*FPS,84000)
assert.equal(HOOK,9.5)
assert.equal(teams.length,30)
assert.equal(new Set(teams).size,30)
assert.deepEqual(parseStory(JSON.parse(JSON.stringify(defaultStory))),defaultStory)
for(let invalid of [{...defaultStory,seed:-1},{...defaultStory,levels:[]},{...defaultStory,version:3}])assert.throws(()=>parseStory(invalid))
let tally=Object.fromEntries(teams.map(k=>[k,0])),bosses=[],contacts=0,drains=0,released=0,enemyCount=0,rows=[]
for(let [i,s] of sims.entries()){
 const {d}=s
 assert.equal(d.id,i+1)
 assert.equal(d.start,i===0?HOOK:levels[i-1].start+levels[i-1].len)
 assert.equal(d.teams.length,d.id*2)
 assert.deepEqual(d.teams,teams.slice(0,2*d.id))
 let counted=new Set(),eventsSeen=0
 const final=state(s,d.len)
 for(let q of s.shots){
   assert.ok(Number.isFinite(q.end))
   if(!q.contact)continue
   let hit=q.contact
   assert.equal(hit.k,q.k)
   assert.equal(d.teams[q.k],hit.owner)
   // At point-blank range the very first simulation step can already contact.
   assert.ok(q.t<=hit.t)
   if(q.t===hit.t)assert.equal(q.path.length,1)
   const [x,y]=q.path.at(-1),[a,b]=socket(q.e,q.end)
   assert.ok(Math.hypot(a-x,b-y)<=(q.k%2?1690:1500)/FPS+(q.e.boss?30:q.e.size*.7)+1e-6)
   contacts++
 }
 for(let h of s.events){
   assert.ok(h.t>=0&&h.t<d.len)
   if(h.owner){tally[h.owner]++;eventsSeen++}
   if(h.kind==='shell')continue
   assert.ok(!counted.has(h.id))
   counted.add(h.id)
   if(h.kind==='drain')drains++
   if(h.kind==='release'){
     assert.ok(s.boss&&h.t>s.boss.hit);released++}
 }
 assert.equal(counted.size,s.enemies.length)
 enemyCount+=counted.size
 assert.equal(final.total,eventsSeen)
 assert.deepEqual(tally,final.saves)
 if(s.boss){assert.equal(s.boss.hp,0);assert.equal(s.boss.hit,s.boss.marks.at(-1));assert.equal(final.hits,s.boss.limit);bosses.push(d.id)}
 let off=simulate(i,{enabled:false,seed:defaultStory.seed})
 assert.equal(off.shots.length,0)
 assert.ok(off.events.every(h=>h.kind==='drain'))
 if(off.boss)assert.equal(off.boss.hp,off.boss.limit)
 let ready=sims[i+1]
 if(ready)assert.deepEqual(ready.previous,final.saves)
 rows.push({id:d.id,name:d.name,start:d.start,seconds:d.len,countries:d.teams.length,arrivals:s.enemies.length,hits:final.total,breaches:final.drains,hpAfterRepair:final.hp,boss:s.boss?.hit??null})
}
assert.deepEqual(bosses,[3,6,9,12,15])
assert.ok(Object.values(tally).every(v=>v>0))
assert.deepEqual(sums,tally)
assert.equal(contacts,Object.values(tally).reduce((a,b)=>a+b))
let cameras=0
for(let i=-1;i<=15;i++){
 for(let f=0;f<(i<0?HOOK:i===15?DURATION-END_AT:levels[i].len)*FPS;f++){
  const [x,y,z]=camera(i,f/FPS)
  assert.ok(x-960/z>=0&&x+960/z<=4000&&y-540/z>=0&&y+540/z<=2900)
  cameras++
 }
}
console.log(JSON.stringify({cameras,contacts,enemyCount,drains,released,bosses,sums,rows},null,2))
