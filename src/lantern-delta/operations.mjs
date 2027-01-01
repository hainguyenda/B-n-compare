// Coordinates relative to the current camera's main gate. Every secondary
// front is attached to a physical entrance, independent of the camera.
import {PI,cos,sin,min,max,abs,hypot,clamp,ease as E,mix as M,seed} from './art.mjs'
export const bounds=[[1250,1450,0],[2750,1450,PI],[2000,902,PI/2],[2000,1998,-PI/2]]
export const gateNames=['WEST','EAST','NORTH','RIVER']
export function relative(d,i){
 const [gx,gy,a]=bounds[d.lanes[0]], [x,y,b]=bounds[i]
 return [(x-gx)*cos(a)+(y-gy)*sin(a),(y-gy)*cos(a)-(x-gx)*sin(a),b-a]
}
export function point([x,y,a],u,v){return [x+u*cos(a)-v*sin(a),y+v*cos(a)+u*sin(a)]}
import {routes as fronts} from './levels.mjs'
// The last ten seconds belong to the regroup, boss finish or evacuation.
const windows=[null,null,null,null,[27,49],[29,51],[40,63],[26,51],[29,53],[48,70],[28,53],[26,54],[14,34.6],[29,56],[30,57],[44,85]]
export const mobilized=(ops,k,t,tank=false)=>ops&&t>=ops.start&&t<ops.end&&(tank?ops.armor:ops.guards).has(k)
export function loc(e,t){
 const p=clamp((t-e.start)/e.travel),u=e.dist*(1-p)+e.stop*p
 let v=e.spread*(1-.54*p)+12*sin(8*p+e.phase)
 if(e.river&&!e.swim)v*=.27+.73*E(u,320,430)
 if(e.swim)v+=e.side*99*E(u,135,248)
 if(e.air)v+=34*sin(t*3+e.phase)
 return [-u,v]
}
// The camera now stays with these gates, so the crowd is thicker. Damage and fire are scaled to keep the same story.
const THICK=2,RANGE=240
function rush(d,gate,start,end,idx,rng,heavy){
 const a=relative(d,gate),waves=[],wall=[],shots=[]
 const rate=d.id<7?3.3:d.id<13?4.4:5.9
 const count=Math.floor((end-start-7.3)*rate*THICK*(heavy?1.52:1))
 for(let j=0;j<count;j++){
  const p=j/count,phase=rng()*6.28,fast=j%(9*THICK)===0
  const st=start+(end-start-7.3)*(p-.69*sin(4*PI*p)/(4*PI))
  const river=gate===3
  waves.push({id:j,start:st,phase,travel:j===0?3.15:fast?3.85:4.5+rng()*1.5,dist:470+220*rng(),
   spread:j===0?0:(rng()-.5)*390,stop:21+25*rng(),side:j%2?1:-1,river,swim:river&&j%4===2,air:gate===2&&d.id>=7&&j%5===2,
   variant:fast?7:Math.floor(rng()*7),lane:0,size:fast?25:17+6*rng(),hit:Infinity,contact:null,plated:j%(13*THICK)===0})
 }
 // A small second rush tests the repaired sentries just before recall.
 if(heavy)for(let k=0;k<9*THICK;k++){
  waves.push({...waves[k],id:waves.length,start:end-4.65+.09*(k%9)+(k<9?0:.85),spread:170*(k%3-1),
   travel:3.2,dist:316+48*(k%4),plated:false})
 }
 return {gate,a,start,end,idx,waves,wall,shots,heavy,fallen:Infinity,restored:Infinity}
}
export function vitality(g,t){
 let total=100
 for(let q of g.wall){if(q.t>t)break;total-=q.loss}
 if(t<g.fallen)return Math.round(M(max(1,total),100,E(t,g.end-3.25,g.end)))
 return max(0,Math.round(100*E(t,g.fallen+2,g.restored)))
}
export function pathAt(g,t){
 const u=t-g.fallen
 return {down:u>=0&&t<g.restored,repair:E(u,2,g.restored-g.fallen)}
}
export function operations(d,base){
 const ids=d.routes??fronts[d.id]
 if(!ids?.length)return null
 const [start,end]=windows[d.id],rng=seed(base+d.id*179)
 const count=ids.length,chosen=Math.floor(rng()*count)
 let gates=ids.map((lane,i)=>rush(d,lane,start+.46*i,end,i,rng,i===chosen))
 // Dispatch the reserve by predicted arrivals, rather than by compass order.
 gates.sort((a,b)=>b.waves.length-a.waves.length)
 const guards=new Set(),armor=new Set(),units=[],shots=[],events=[]
 const hospital=d.id>=5?relative(d,0):null
 const ops={start,end,gates,units,guards,armor,shots,events,casualty:null}
 function dispatch(g,k,tank,slot){
  const leave=start+.14*units.length,arrive=leave+3.74+(tank?.55:0)
  let pos=point(g.a,tank?191:68,tank?0:slot===0?-76:slot===1?76:0)
  let u={k,tank,leave,arrive,slot,g,pos,shots:[],recall:end-3.1}
  units.push(u);(tank?armor:guards).add(k)
 }
 // Keep VN and JP on the main line, reserve the new pair for construction.
 const pool=[2,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21].filter(k=>k<2*d.id-2)
 const offset=d.id%pool.length
 pool.push(...pool.splice(0,offset))
 gates.forEach((g,i)=>{
  dispatch(g,pool[i*2],false,0);dispatch(g,pool[i*2+1],false,1)
  dispatch(g,[3,2,0][i],true,0)
 })
 if(d.id>=7)dispatch(gates[0],pool[count*2],false,2)
 for(const g of gates){
  const team=units.filter(u=>u.g===g)
  const live=[],pending=[]
  let j=0,hp=100,turn=0,hold=g.start+1
  for(let frame=0;frame<(end-start)*20;frame++){
   let t=start+frame/20
   while(j<g.waves.length&&g.waves[j].start<=t)live.push(g.waves[j++])
   for(const e of live)if(e.hit>t){
    const [x,y]=loc(e,t);e.x=x;e.y=y
    if(x>=-48&&e.contact===null){
     e.contact=t
     if(t<g.fallen){
      let loss=e.plated?(g.heavy?42:12):(g.heavy?17:8)/THICK
      hp-=loss;g.wall.push({t,x,y,loss})
      if(hp<=0){
       g.fallen=t;g.restored=t+6.25
       if(g.heavy&&hospital&&[7,10,13,15].includes(d.id)&&t+11<end-3.1){
        const unit=team[0];ops.casualty={unit,at:t,back:t+10.8}
       }
      }
     }
    }
   }
   for(let q of pending)if(!q.done&&t>=q.landing-1e-6){
    q.done=true
    for(let e of live)if(e.hit>t&&(!e.reserved||q.target===e)&&hypot(e.x-q.x,e.y-q.y)<q.radius+e.size){
     if(e.plated&&e.contact===null&&t<end-6.7)continue
     e.hit=t;events.push({t,e,k:q.owner,gate:g.gate,q,x:e.x,y:e.y})
    }
   }
   function fire(unit,turret=false){
    const tank=unit.tank
    // Hold fire until they are close. The road fills up and every hit lands in view.
    let list=live.filter(e=>e.hit>t&&!e.reserved&&(e.x>-RANGE||t>end-6.2)&&(!e.plated||e.contact!==null||t>end-6.7))
    let e=list.sort((a,b)=>b.x-a.x)[0]
    if(!e)return
    const landing=t+(tank?.35:.2),[x,y]=loc(e,landing)
    const q={target:e,owner:tank?[6,4,7,2][unit.k]:unit.k,tank,t,landing,x,y,radius:tank?92:turret?36:22,turret,
      origin:turret?[0,turn%2?128:-128]:tank?[191,0]:[68,[-76,76,0][unit.slot]]}
    e.reserved=true;pending.push(q);g.shots.push(q);shots.push(q)
    if(!turret)unit.shots.push(q)
   }
   // A unit fresh from hospital goes first, then the sentries, then everyone else.
   const fresh=u=>ops.casualty?.unit===u&&t>=ops.casualty.back
   const serve=u=>{
    if(t<u.arrive||t>=u.recall-.4)return
    if(ops.casualty?.unit===u&&t>=ops.casualty.at&&t<ops.casualty.back)return
    if(!u.shots.length||t-u.shots.at(-1).t+1e-6>=(u.tank?.79:.29)/THICK)fire(u)
   }
   for(const u of team)if(fresh(u))serve(u)
   if(t>=hold&&!(t>=g.fallen&&t<g.restored)&&t<end-.4){
    fire({k:turn++%2,tank:false},true);hold=t+(t>end-5.6?.05:.76/THICK)
   }
   for(const u of team)if(!fresh(u))serve(u)
  }
 }
 shots.sort((a,b)=>a.t-b.t);events.sort((a,b)=>a.t-b.t)
 return ops
}
