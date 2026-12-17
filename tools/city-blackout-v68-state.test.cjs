const assert=require('node:assert/strict');
const {test}=require('node:test');
const {world,codes,seatOrder,cues}=require('../src/city-blackout-v68-state.js');
const onboard=w=>w.people.filter(p=>p.aboard).map(p=>p.code);
const milestones=[
 [379,['VN','BR','US','DE','KR']],[405,['BR','US','DE','KR']],[419,['BR','US','DE','KR']],[421,['BR','US','DE','KR']],
 [461,['VN','BR','US','DE','KR']],[466,codes],[477,codes]
];
test('every frame from 06:00, retain six fixed identities and one drawable zone each',()=>{
 for(let i=0;i<=120*30;i++){
  const t=360+i/30,w=world(t);
  assert.deepEqual(w.people.map(p=>p.code),codes);
  assert.equal(new Set(w.people.map(p=>p.seat)).size,6);
  assert.equal(w.aboard,onboard(w).length);
  assert(w.doorOpen>=0&&w.doorOpen<=1 && w.gate>=0&&w.gate<=1);
  for(const p of w.people){
   assert.equal(seatOrder[p.seat],p.code);
   assert(Number.isFinite(p.x)&&Number.isFinite(p.y)&&[-1,1].includes(p.dir));
   assert(['train','platform','threshold'].includes(p.zone));
   if(p.zone!=='threshold')assert.equal(p.aboard,p.zone==='train');
  }
 }
});
test('5→4, 4→5, 5→6 only at the threshold; gate and door continuity',()=>{
 for(const [t,from,to,code] of [[cues.exitAt,5,4,'VN'],[cues.vnBack,4,5,'VN'],[cues.jpBack,5,6,'JP']]){
  const before=world(t-.0001),after=world(t+.0001);
  assert.equal(before.aboard,from);assert.equal(after.aboard,to);
  for(const x of [before,after])assert.equal(x.people.find(p=>p.code===code).zone,'threshold');
 }
 const a=world(420-1/30),b=world(420);
 assert.equal(a.aboard,b.aboard);assert.equal(a.doorOpen,b.doorOpen);assert.equal(a.gate,b.gate);
 for(const code of codes){
  const p=a.people.find(p=>p.code===code),q=b.people.find(p=>p.code===code);
  assert.equal(p.dir,q.dir);assert.equal(p.action,q.action);
  assert(Math.hypot(p.x-q.x,p.y-q.y)<1);
 }
 assert(world(cues.release-.1).gate===0);
 assert(world(441.15).gate===1);
 assert(world(468.7).doorOpen===0);
 assert(world(469.1).travel===0&&world(477).travel>0);
});
test('published checkpoints and reverse/forward seeks yield identical state',()=>{
 const initial=milestones.map(([t,values])=>{const w=world(t);assert.deepEqual(onboard(w),values);return w});
 for(let i=milestones.length-1;i>=0;i--)assert.deepEqual(world(milestones[i][0]),initial[i]);
});
