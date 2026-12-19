// Paint-only, deterministic extensions for the fictional Country Survival scene.
// Coordinates are in the original 1280 × 720 stage. No simulation state is mutated.
const ink='#202237', gold='#ffd79b', pale='#fff4d8';
const clamp=x=>Math.max(0,Math.min(1,x));
const mix=(a,b,x)=>a+(b-a)*x;
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const pulse=(t,a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)));
const roles=['PILOT','LOOKOUT','ENGINEER','MEDIC','RADIO'];
const kit=['#be843f','#547164','#96784c','#c2b5a0','#485e7f'];
export function planeCinematic(c,flags){
 const ellipse=(x,y,rx,ry,fill,edge=null,w=2)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);paint(fill,edge,w);};
 const stroke=(points,color,w=2)=>{c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);paint(null,color,w);};
 const shape=(points,fill,edge=ink,w=2)=>{c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();paint(fill,edge,w);};
 const paint=(fill,edge,w)=>{if(fill){c.fillStyle=fill;c.fill();}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke();}};
 const grad=(x,y,x2,y2,stops)=>{const g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([a,col])=>g.addColorStop(a,col));return g;};
 function crew(code,x,y,r,t,index,{contact=true,roleName=null,alarm:tense=null,relief:calm=null,look=null,lean=0}={}){
  c.save();c.translate(x,y);c.rotate(lean+.065*Math.sin(t*3+index*.77));c.scale(r/25,r/25);
  const role=roleName&&roles.includes(roleName)?roles.indexOf(roleName):index%roles.length, bl=1-pulse((t+index*.79)%3.7,2.82,2.92,2.98,3.11)*.9;
  const alarm=tense??pulse(t,9.4,10.3,12.7,14.3), relief=calm??pulse(t,13.2,14.2,21,24);
  const face=look?Math.max(-1,Math.min(1,look[0])):1;
  if(contact)ellipse(-2,24,27,8,'#1017266b');
  ellipse(-3,9,24.5,19,'#111926',ink,3.6);
  c.save();ellipse(0,1,23.5,23.9,null,ink,4);c.clip();
  const flag=flags.get(code); if(flag)c.drawImage(flag,-27,-23,54,50);
  ellipse(0,1,24,24,grad(-22,-23,25,25,[[0,'#fff2ce77'],[.42,'#fffdf000'],[.61,'#6661831a'],[1,'#171c3ada']]));
  shape([[-28,8],[-3,20],[17,18],[30,6],[31,28],[-31,28]],'#252a4545',null);
  for(let i=0;i<19;i++){const a=i*2.399;const d=4+17*((i*17)%19)/19;ellipse(d*Math.cos(a),d*Math.sin(a),.7,.55,'#ffedbb27');}
  c.restore();
  c.save();c.beginPath();c.ellipse(0,1,23.5,23.9,0,3.18,4.68);paint(null,'#ffe0a6',1.35);c.restore();
  for(const s of [-1,1]){
   const ex=9*s+2.7*(look?face*1.6:1),ey=-1+alarm*1.5,ew=6.0,eh=(5.4+2*alarm)*bl;
   c.save();c.translate(ex,ey);c.rotate(s*(.03+.22*alarm));
   ellipse(0,0,ew,eh,'#fff8e3',ink,1.65);
   if(bl>.28)ellipse(look?face*2.6:2+Math.sin(t*1.4+role)*.9,look?look[1]*1.9:0,look?2.4:2,Math.min(3,eh*.72),'#303549');
   stroke([[-6,-eh-2],[-1,-eh-3-s*alarm*2],[5,-eh-1]],'#211e2a',1.6);c.restore();
  }
  c.beginPath();c.moveTo(2,12);c.quadraticCurveTo(7,13+5*relief-3*alarm,12,11);paint(null,'#252237',1.8);
  const shell=grad(-18,-29,12,-10,[[0,'#f2c784'],[.52,kit[role]],[1,'#323348']]);
  shape([[-23,-11],[-24,-20],[-19,-26],[-9,-29],[9,-29],[20,-24],[23,-16],[21,-10],[0,-15]],shell,ink,2.6);
  stroke([[-20,-21],[-13,-26],[7,-27],[17,-24]],'#f9d292',1.3);
  if(role===0||role===2){
   for(const dx of [-8,8]){ellipse(dx,-19,6.3,4.7,'#303b49',ink,1.45);ellipse(dx+.6,-19.5,3.8,2.7,'#9ac6bd');stroke([[dx-2,-21],[dx+1,-22]],pale,1);}
  }else if(role===3){
   shape([[-8,-24],[6,-24],[6,-15],[-8,-15]],pale,ink,1);
   stroke([[-1,-23],[-1,-16]],'#a82e46',2);stroke([[-4,-19.5],[2,-19.5]],'#a82e46',2);
  }else{
   ellipse(-22,-5,4.4,8,role===4?'#56749b':'#434a57',ink,1.6);
   stroke([[-22,-4],[-20,7],[-10,8]],'#373850',2.3);
   if(role===4){stroke([[-23,-12],[-27,-32]],ink,2.2);ellipse(-27,-32,1.6,1.6,gold);}
  }
  c.restore();
 }
 function figure(x,y,kind,t,side,scale){
  const flyer=kind==='birds'||kind==='bats', rider=kind==='flak'||kind==='ground-air';
  const phase=t*(flyer?9:rider?5.8:10.8), s=Math.sin(phase), lift=Math.abs(s);
  c.save();c.translate(x,y);c.scale(side*scale,scale);
  if(!flyer&&!rider)ellipse(-3,29,22,4,'#20233369');
  c.translate(0,-2.5*lift);c.rotate((rider?.09:.15)+.05*Math.sin(phase*.5));
  if(flyer)for(const j of [-1,1]){
   c.save();c.scale(j,1);c.rotate(.14+.45*s);
   const wing=kind==='bats'?'#5b335c':'#3e5964';
   shape([[1,0],[16,-22],[44,-31],[36,-10],[29,1],[21,-4],[13,8],[4,6]],grad(8,-27,22,8,[[0,wing],[1,'#211f38']]),ink,2.6);
   stroke([[3,0],[18,-18],[37,-28]],'#c5a5a5',1.1);stroke([[18,-18],[21,-4]],'#25233d',1.2);c.restore();
  }
  for(const j of [-1,1]){
   const swing=j*s, knee=rider?18:6+8*swing;
   stroke([[-4,6],[knee,16],[knee-6+6*swing,26]],j<0?'#283545':'#3f5057',7);
   stroke([[knee-7+6*swing,27],[knee+1+6*swing,27]],ink,4);
  }
  for(const j of [-1,1]){
   const swing=j*s;
   stroke([[2,-9],[13,-3+swing*5],[22,-10+swing*4]],ink,6.6);
   stroke([[2,-9],[13,-3+swing*5],[22,-10+swing*4]],j<0?'#586965':'#8d9873',4.5);
   ellipse(24,-10+swing*4,3,2.8,'#a9a381',ink,1);
  }
  shape([[-13,-10],[-3,-15],[8,-13],[12,1],[4,12],[-10,9],[-12,3]],grad(-12,-15,7,11,[[0,'#8c6c58'],[.52,'#50485a'],[1,'#363848']]),ink,2.7);
  stroke([[-9,-6],[-2,-3],[-3,4],[4,7]],'#ba9982',1.2);
  c.save();c.translate(4,-14);c.rotate(.1+.1*Math.sin(phase*.67));
  shape([[-9,-9],[-4,-15],[5,-14],[12,-8],[14,0],[10,8],[2,10],[-7,5],[-10,-1]],grad(-10,-16,13,8,[[0,'#bdba87'],[.54,'#828c72'],[1,'#414d4b']]),ink,2.35);
  shape([[-8,-8],[-6,-13],[1,-16],[8,-12],[7,-10],[2,-11],[-2,-8]],'#3b4140',null);
  ellipse(7,-5,4.5,3.05,'#392c40');ellipse(8,-5,2.0,1.85,'#ffb773');
  shape([[4,4],[13,1],[10,6],[6,8]],'#433745',null);stroke([[7,4],[11,3]],pale,1.3);
  c.restore();c.restore();
 }
 function hull(half,h,t,stage,storyDamage=null){
  c.save();
  const lo=-half*.47,hi=half*.70,mark=h-8,damage=storyDamage?.strength??0;
  stroke([[lo,-h+6],[hi,-h+6]],'#f2d6a877',2);
  stroke([[lo,mark],[hi,mark-2]],'#2228389a',3);
  for(let i=0;i<23;i++){const x=mix(lo,hi,i/22);ellipse(x,-h+8,1,.8,'#efe2b4af');ellipse(x,mark,1.35,1,'#0f192bbd');}
  for(let i=0;i<7;i++){
   const x=lo+14+i*(hi-lo)/7;
   stroke([[x,mark-3],[x+17,mark-9],[x+27,mark-9]],'#2630468e',1.2);
  }
  const wx=storyDamage?.x??half*.34, wy=storyDamage?.y??h-12;
  if(damage>.01){
   c.save();c.globalAlpha=damage;shape([[wx-20,wy-13],[wx+6,wy-8],[wx+19,wy],[wx+3,wy+6],[wx-13,wy+1]],'#392e3d','#685454',1);
   stroke([[wx-16,wy-10],[wx-4,wy-7],[wx-5,wy-1],[wx+12,wy+1]],'#dc8065',1.5);
   for(let i=6;i>=0;i--){const a=((t*2.7+i*.145)%1);ellipse(wx-a*68,wy-15-a*52,4+a*12,4+a*9,'rgba(38,41,54,'+((1-a)*.18)+')');}
   c.restore();
  }
  const beacon=.5+.5*Math.sin(t*7+stage);ellipse(hi,h-5,2.4,2.4,beacon>.57?'#ffe8a1':'#a18354');
  c.restore();
 }
 function weather(t,sky){
  c.save();const warm=['sunset','desert','crimson'].includes(sky);
  const haze=grad(0,180,0,580,[[0,'#19274400'],[.51,warm?'#ed9b7125':'#a8c8cb1e'],[.82,'#ffdfbe11'],[1,'#242b4600']]);c.fillStyle=haze;c.fillRect(0,180,1280,400);
  const edges=c.createRadialGradient(646,382,215,646,382,768);
  edges.addColorStop(0,'#1a243500');edges.addColorStop(.76,'#1a243518');edges.addColorStop(1,'#1b1d414f');c.fillStyle=edges;c.fillRect(0,0,1280,720);
  for(let i=0;i<21;i++){const x=((i*97.33-t*(16+7*(i%4)))%1360+1360)%1360-40,y=82+(i*137)%513+.9*Math.sin(t+i);ellipse(x,y,1+(i%4)*.3,.7,'#fff0bf4d');}
  c.restore();
 }
 return {crew,figure,hull,weather};
}
