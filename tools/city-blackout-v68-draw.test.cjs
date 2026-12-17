const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const state=require('../src/city-blackout-v68-state.js');
const dir=path.join(__dirname,'../src');
test('live board/rescue drawing uses exactly one ball draw per country on all 3,601 frames',()=>{
 const calls=[];
 const no=()=>{};
 const ctx={window:{V68_STATE:state}};
 vm.runInNewContext(fs.readFileSync(path.join(dir,'city-blackout-v68-rescue.js'),'utf8'),ctx);
 const A={c:{save:no,restore:no,translate:no,drawImage:no,beginPath:no,rect:no,clip:no},W:1280,H:720,ball:(i,x,y)=>calls.push([i,x,y]),
  between:(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a))),lerp:(a,b,u)=>a+(b-a)*u};
 for(const name of 'rect edged ellipse circ line poly label grad glow edgeLine tile bolts caution skyline rain rails floorDeck zombie sparks'.split(' '))A[name]=no;
 for(let f=0;f<=3600;f++){
  const t=360+f/30;
  calls.length=0;
  ctx.window.V68_RESCUE.draw(A,{t,crew:state.world(t)});
  assert.deepEqual(calls.map(a=>a[0]).sort((a,b)=>a-b),[0,1,2,3,4,5],t+' s');
  for(const [i,x,y] of calls)assert(Number.isFinite(x)&&Number.isFinite(y),'cast '+i+' at '+t);
 }
});
test('JP confirmation begins after jump, boarding and aisle settle',()=>{
 const ctx={window:{V68_STATE:state,V68_ACTION:{}}};
 vm.runInNewContext(fs.readFileSync(path.join(dir,'city-blackout-feature.js'),'utf8'),ctx);
 const show=JSON.parse(fs.readFileSync(path.join(dir,'city-blackout-episode.json'),'utf8'));
 const f=ctx.window.makeCityBlackoutFeature({},show),confirmed=f.cue(77);
 for(let t=confirmed.start;t<=confirmed.end;t+=1/30){
  const p=state.world(t).people.find(c=>c.code==='JP');
  assert.equal(p.action,'seated');
 }
});
