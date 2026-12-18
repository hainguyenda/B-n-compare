const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const cut=require('../src/city-blackout-v69-cut.js');
const state=require('../src/city-blackout-v68-state.js');
const show=require('../src/city-blackout-episode.json');
const film=path.join(__dirname,'../src/city-blackout-feature.js');

const cameraAt=t=>cut.camera({ch:Math.min(7,Math.floor(t/60)),ct:t>=480?60:t%60});
const project=(t,x,y)=>{
 const a=cut.frame(cameraAt(t));
 return [a.x+x*a.z,a.y+y*a.z];
};
function visible(t,x,y,margin){
 const [sx,sy]=project(t,x,y);
 assert.ok(sx>=margin&&sx<=1280-margin&&sy>=103&&sy<=618,`at ${t}s: (${sx}, ${sy})`);
}
test('all 14,401 timeline samples cover the canvas and are seek-order independent',()=>{
 const timeline=Array.from({length:14401},(_,i)=>i/30);
 const before=timeline.map(t=>{
  const a=cut.frame(cameraAt(t));
  assert.ok(a.z>=1&&a.z<=1.61);
  assert.ok(a.x<=0&&a.y<=0&&a.x+1280*a.z>=1280&&a.y+720*a.z>=720);
  return a;
 });
 for(let i=timeline.length-1;i>=0;i--) assert.deepEqual(cut.frame(cameraAt(timeline[i])),before[i]);
});
test('cut follows lever contact, reveals the full rail surge, then holds important choices',()=>{
 const boss = [
  [339.9,1090,488], // JP approaches the switch
  [341.43,1115,490], // reaches and throws
  [341.47,775,434], // shield and rail in a wide shot
  [341.47,1115,490],
  [346.2,769,484], // giant loses balance
 ];
 for(const frame of boss)visible(...frame,38);
 assert.ok(cameraAt(341.43).z>1.5&&cameraAt(341.47).z<=1.05);
 const choice=[396.35,397.12,398.1,400.0];
 assert.equal(new Set(choice.map(t=>cameraAt(t).index)).size,1);
 for(const t of choice){
  const vn=state.world(t).people.find(p=>p.code==='VN');
  visible(t,vn.x,vn.y-26,30);
 }
 for(const t of [433.35,434.42,439.63,443.01,447.1]){
  const w=state.world(t);
  for(const p of w.people.slice(0,2))visible(t,p.x,p.y-26,26);
 }
 for(const t of [463.78,464.15,464.6,465.04]){
  const jp=state.world(t).people.find(p=>p.code==='JP');
  visible(t,jp.x,jp.y-26,35);
 }
});
test('last shot shows all six actual window positions while the count remains six',()=>{
 for(const t of [469.35,474.25,477,480]){
  const w=state.world(t);
  const u=Math.min(1,Math.max(0,(t-469.35)/(475-469.35))),end=Math.min(1,Math.max(0,(t-473)/(477.3-473)));
  assert.equal(w.aboard,6);
  for(const p of w.people)visible(t,p.x+w.travel*u+14*end,p.y,43);
 }
});
test('gate chapter renders JP exactly once on both sides of the crossing and signal turns green after BR pulls',()=>{
 const no=()=>{};
 const calls=[];
 const c=new Proxy({},{get:()=>no});
 const A=new Proxy({c,canvas:{width:1280,height:720},W:1280,H:720,
  between:(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),lerp:(a,b,t)=>a+(b-a)*t,
  ball:(...args)=>calls.push(['ball',...args]),label:(...args)=>calls.push(['label',...args]),
  paper:'#dbeafa',aqua:'#7ff2c5',gold:'#ffd773',pink:'#e5709b'},{get:(a,k)=>a[k]??no});
 const ctx={window:{V68_STATE:state,V68_ACTION:{},CityBlackoutCut:cut}};
 vm.runInNewContext(fs.readFileSync(film,'utf8'),ctx);
 const {draw}=ctx.window.makeCityBlackoutFeature(A,show);
 for(let i=0;i<1800;i++){
  calls.length=0;draw(60+i/30);
  assert.deepEqual(calls.filter(x=>x[0]==='ball').map(x=>x[1]).sort(),[0,1,2,3,4,5]);
 }
 function northLabel(t){
  calls.length=0;draw(t);
  return calls.find(e=>e[0]==='label'&&e[1]==='NORTH PLATFORM');
 }
 assert.equal(northLabel(222.26)[5],A.gold); // "Now!" precedes physical action.
 assert.equal(northLabel(225.1)[5],A.gold);
 assert.equal(northLabel(226.1)[5],A.aqua);
 assert.equal(northLabel(228.26)[5],A.aqua);
});
test('quick review keys resolve only named checkpoints',()=>{
 assert.equal(Object.keys(cut.keys).length,7);
 assert.ok(cut.hasKey('rescue'));
 for(const k of ['constructor','__proto__','unknown',null])assert.equal(cut.hasKey(k),false);
});
