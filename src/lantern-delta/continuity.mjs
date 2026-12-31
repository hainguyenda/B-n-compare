import assert from 'node:assert/strict'
import {levels,parseStory,defaultStory,scenario,roster,schedule,teams,DURATION,HOOK,END_AT,garrison,openClock,openScreen} from './levels.mjs'
import {choreograph} from './field/action.mjs'
import {view} from './scene.mjs'
import {survey} from './compound.mjs'
import {framing,pair} from './relay.mjs'
import {wideView} from './response.mjs'
import {vitality,mobilized} from './operations.mjs'
import {camera,choreograph as rescue} from './prism/action.mjs'
import {soundtrack,rate} from './audio.mjs'
import {finaleCam} from './train.mjs'
import {impact,phase} from './phases.mjs'
import {escaped,offline} from './encounters.mjs'
const finale=(d,t,v)=>d.id===15?finaleCam(t,v):v
const story=parseStory(defaultStory)
assert.deepEqual(parseStory({...story,version:1}),story)
// A V2.1 file has no dialogue and a 100 second last level. It still loads and gets both.
const old={...structuredClone(story),version:2}
for(const d of old.levels)delete d.lines
old.levels[14].seconds=100
assert.deepEqual(parseStory(old),story)
for(const bad of [[{at:-1,who:'VN',text:'No.'}],[{at:3,who:'XX',text:'No.'}],[{at:3,who:'VN',text:''}],'none']){
 const data=structuredClone(story);data.levels[1].lines=bad
 assert.throws(()=>parseStory(data))
}
for(const d of scenario(story)){
 assert.ok(d.lines.length>=12)
 for(const [k,l] of d.lines.entries()){
  assert.ok(l.text.split(' ').length<=8,l.text)
  assert.ok(l.who==='TRAIN'||d.teams.includes(l.who),d.id+l.who)
  assert.ok(!k||l.at-d.lines[k-1].at>=1.2,JSON.stringify([d.id,l]))
  if(d.id<15)assert.ok(l.at<d.len-6.4,JSON.stringify([d.id,l]))
 }
}
for(let u=0;u<20;u+=.01)assert.ok(Math.abs(openClock(openScreen(openClock(u)))-openClock(u))<1e-6&&openClock(u+.01)>openClock(u))
const tweak=structuredClone(story)
tweak.levels[2].bossArmor='reinforced'
tweak.levels[1].countries.reverse()
assert.throws(()=>parseStory({...story,levels:story.levels.map(d=>({...d,countries:['VN','JP']}))}))
for(let [key,bad] of [['seconds',-1],['flanks',['east']],['incidentOffset',4],['buildingModule','unknown'],['extraWave','false'],['bossArmor',0]]){
 let data=structuredClone(story)
 data.levels[3][key]=bad
 assert.throws(()=>parseStory(data))
}
assert.ok(impact(3,4,{},'reinforced')<impact(3,4,{},'standard'))
for(const d of tweak.levels){
 d.incidentOffset=d.id%2?1:-1
 d.seconds+=d.id%2?7:-3
 d.buildingModule=d.id%2?'scanner':'barrier'
 d.extraWave=['runner','armored','stalker','bat','jumper','digger'][d.id%6]
 d.flanks.reverse()
}
tweak.levels[3].flanks=['north']
roster(parseStory(tweak))
assert.equal(teams[2],'DE')
async function custom(){
 const variants=scenario(tweak).map(d=>choreograph(d,tweak.seed))
 assert.equal(variants[3].ops.gates[0].gate,2)
 for(const s of variants){
  assert.ok(s.raids.filter(e=>e.bonus).length===4)
  assert.ok(s.raids.every(e=>isFinite(e.hit)))
  assert.ok(s.failure<s.d.arrival)
  if(s.enemies.some(e=>!isFinite(e.hit)))throw Error('Unresolved main wave at '+s.d.id)
 }
 const alt=schedule(variants)
 assert.equal(alt.seconds,1095)
 for(const {at,source} of alt.spans)assert.equal(alt.source(at),source)
 assert.equal(alt.source(alt.seconds),DURATION)
 variants[11].rescue=rescue()
 const track=soundtrack(Array.from({length:5},()=>[new Float32Array(12),new Float32Array(12)]),variants)
 assert.equal(track.length,alt.seconds*rate)
 for(let x of alt.spans.slice(1)){
  let out=new Float32Array(8192)
  track.read(x.at*rate-2211,4096,out)
  assert.ok(out.every(Number.isFinite))
 }
 console.log('Custom JSON / roster / 15 extra waves / clock / audio OK')
}
await custom()
roster(story)
for(let seed of [story.seed,0,2147483647]){
 const sims=scenario(story).map(d=>choreograph(d,seed))
 const clock=schedule(sims)
 let count=0,rescues=0,joined=0,peaks=[],bosses=[]
 assert.equal(clock.seconds,1060)
 assert.equal(clock.outro,1030)
 for(const s of sims){
  const {d,ops:o,boss}=s
  assert.ok(s.failure>=0&&s.failure<d.arrival)
  assert.equal(garrison(d,d.arrival),s.n)
  assert.equal(1+(o?.gates.length||0),d.id<4?1:d.id<10?2:d.id<13?3:4)
  assert.ok(s.enemies.every(e=>isFinite(e.hit)))
  assert.ok(s.shots.every(q=>q.owner<garrison(d,q.t)))
  assert.ok(!s.shots.some(q=>q.source==='post'&&offline(d,q.t,q.k)))
  if(o){
   assert.equal(new Set([d.lanes[0],...o.gates.map(g=>g.gate)]).size,o.gates.length+1)
   assert.ok(!s.shots.some(q=>['tank','guard'].includes(q.source)&&mobilized(o,q.k,q.t,q.source==='tank')))
   for(const g of o.gates){
    assert.ok(g.waves.every(e=>isFinite(e.hit)&&e.hit<o.end))
    if(isFinite(g.fallen)){
     assert.equal(vitality(g,g.fallen),0)
     assert.equal(vitality(g,g.restored),100)
     assert.ok(!g.shots.some(q=>q.turret&&q.t>=g.fallen&&q.t<g.restored))
     assert.ok(g.shots.some(q=>q.turret&&q.t>=g.restored))
    }
   }
   if(o.casualty){
    rescues++
    const {unit,at,back}=o.casualty
    assert.ok(unit.shots.some(q=>q.t>=back))
    assert.ok(!unit.shots.some(q=>q.t>=at&&q.t<back))
   }
  }
  if(boss){
   bosses.push(d.id)
   assert.equal(boss.damage.at(-1),1)
   assert.equal(new Set(boss.marks.map(u=>phase(d.id,u-d.bossAt))).size,3)
   assert.ok(s.heavy.some(q=>q.finish&&Math.abs(q.landing-boss.hit)<1/60))
  }
  if(d.id===12){
   const v=rescue()
   assert.ok(!v.lanes[1].some(q=>q.t>=2.65&&q.t<15.96))
   assert.equal(new Set(v.shots.filter(q=>q.dest==='boar').map(q=>phase(12,q.landing))).size,3)
   bosses.push(12)
  }
  if(d.id===15)assert.ok(!escaped(d,97)&&escaped(d,105))
  let prev=null,largest=[0,0]
  const a=pair(d,d.len-3)
  if(a){
   assert.ok(a.left<s.n&&a.right<s.n&&a.left!==a.right)
   for(const k of [a.left,a.right])assert.ok(s.lanes[k].every(q=>q.landing<d.len-5.55))
   joined++
  }
  for(let f=0;f<d.len*60;f++){
   const t=f/60
   const source=clock.source(d.start+t)
   assert.equal(Math.round(source*60),d.start*60+f)
   if(d.id===12&&t>=75){count++;continue}
   const v=d.id===12&&t>=35?camera(t-35):finale(d,t,framing(s,t,wideView(s,t,survey(d,t,view(d,t)))))
   assert.ok(v.every(Number.isFinite)&&v[2]>0)
   if(prev){
    let diff=Math.hypot(prev[0]-v[0],prev[1]-v[1])*v[2]+Math.abs(prev[2]-v[2])*500
    if(diff>largest[0])largest=[Math.round(diff*100)/100,+t.toFixed(3)]
   }
   prev=v;count++
  }
  assert.ok(largest[0]<90,JSON.stringify([d.id,largest]))
  peaks.push([d.id,...largest])
 }
 assert.equal(count,(END_AT-HOOK)*60)
 assert.equal(rescues,4)
 assert.equal(joined,14)
 assert.deepEqual(bosses,[3,6,9,12,15])
 console.log('Camera peaks',JSON.stringify(peaks))
 console.log('PASS',seed,count,'level frames',joined,'handoffs',rescues,'ambulance runs')
}
