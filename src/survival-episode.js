(()=>{
'use strict';
const $=id=>document.getElementById(id),cv=$('episodeFilm'),c=cv.getContext('2d',{alpha:false});
const FPS=30,SR=48000,LIMIT=900,PART=90,KEY='country-survival:studio:episode:v1';
const worlds={city:'survival-city.html',desert:'survival-desert.html',snow:'survival-snow.html',rescue:'survival-city.html',depart:'survival-city.html'};
const scenes=[
 ['city-road','city','Ngã tư mất điện',0,10],['city-platform','city','Sửa sàn ga',10,11.8],['city-lift','city','Dựng thang tời',21.8,7.1],['city-boss','city','Boss và chuyến tàu cuối',28.9,15.1],
 ['desert-storm','desert','Qua bão cát',0,10],['desert-bridge','desert','Nối cầu qua khe',10,13],['desert-oasis','desert','Giao nước ở Oasis',23,11],
 ['city-rescue','rescue','Chuyến tàu cuối: giữ tàu cứu JP',6.5,17.5],['city-depart','depart','Chuyến tàu cuối: rời ga ngay',6.5,17.5],
 ['snow-pass','snow','Tuyết vùi lối về',0,11],['snow-rescue','snow','Kéo đội cứu hộ lên',11,14],['snow-cabin','snow','Về trạm sưởi',25,11]
];
const byId=Object.fromEntries(scenes.map(s=>[s[0],s]));
const names={city:'Thành phố',desert:'Sa mạc',snow:'Núi tuyết',rescue:'Thành phố · Kết A',depart:'Thành phố · Kết B'};
const sample={city :'City Blackout',desert :'The Last Water Run',snow :'The Road to Snow Haven'};
const elements={title:$('epTitle'),select:$('epPreset'),seek:$('epSeek'),status:$('epStatus')};
let project,segments=[],total=0,pos=0,current=-1,playing=false,clockStart=0,handle=0,op=0,busy=false,cancel=false,ac,source,muting=false;
const mounted=new Map(), exported=new Map();
const safeWorld=k=>Object.hasOwn(sample,k)?k:'city';
const defaultWorld=safeWorld(new URLSearchParams(location.search).get('world'));
const compare=new URLSearchParams(location.search).get('compare')||'';
const textTime=t=>{const n=Math.floor(t+1e-6);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
function preset(world){
 const w=safeWorld(world);
 return {version:1,title:sample[w],scenes:scenes.filter(s=>s[1]===w).map(s=>({scene:s[0],seconds:s[4]}))};
}
function validate(value){
 if(!value||value.version!==1||typeof value.title!=='string'||!Array.isArray(value.scenes)||!value.scenes.length||value.scenes.length>100)throw Error('Tệp cần có tên tập và 1–100 cảnh của Studio.');
 const parts=value.scenes.map(z=>{
  if(!z||typeof z.scene!=='string'||!Object.hasOwn(byId,z.scene)||typeof z.seconds!=='number'||!Number.isFinite(z.seconds)||z.seconds<2||z.seconds>30)throw Error('Mỗi cảnh phải là cảnh mẫu và dài 2–30 giây.');
  return {scene:z.scene,seconds:Math.round(z.seconds*FPS)/FPS}
 });
 if(parts.reduce((sum,z)=>sum+z.seconds,0)>LIMIT+1e-6)throw Error('Tập tối đa 15 phút.');
 return {version:1,title:value.title.trim().slice(0,80)||'Tập không tên',scenes:parts}
}
function model(){
 let offset=0;segments=project.scenes.map(({scene,seconds})=>{const [id,world,name,from,len]=byId[scene],start=offset;offset+=Math.round(seconds*FPS);return{id,world,name,from,len,start,end:offset,frames:offset-start,seconds}});
 total=offset/FPS;elements.seek.max=total;pos=Math.min(pos,total);
}
function segmentAt(t){
 const f=Math.min(Math.floor(t*FPS+1e-6),Math.round(total*FPS)-1);
 let lo=0,hi=segments.length-1;
 while(lo<hi){const m=(lo+hi)>>1;if(f<segments[m].end)hi=m;else lo=m+1}
 return lo;
}
function locate(t){
 const i=segmentAt(t),s=segments[i],offset=Math.min(s.seconds,Math.max(0,t-s.start/FPS));
 return {i,s,source:s.from+offset*s.len/s.seconds}
}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(project));$('epSaved').textContent='Đã lưu trên trình duyệt'}
 catch{$('epSaved').textContent='Không lưu được trên trình duyệt. Tải JSON để giữ tập.'}
}
function frameFor(world){
 if(mounted.has(world))return mounted.get(world);
 const f=document.createElement('iframe');f.title='Nguồn cảnh: '+names[world];f.tabIndex=-1;
 const task=new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>{reject(Error('Chờ quá lâu khi tải map '+names[world]+'.'));f.remove();mounted.delete(world)},14000);
  f.onload=()=>{
   clearTimeout(timeout);
   const stage=f.contentWindow?.SurvivalStage;
   if(stage?.canvas&&typeof stage.draw==='function')resolve(stage);
   else{f.remove();mounted.delete(world);reject(Error('Chưa tải được map '+names[world]+'.'))}
  };
  f.onerror=()=>{clearTimeout(timeout);f.remove();mounted.delete(world);reject(Error('Không mở được map '+names[world]+'.'))};
  f.src=worlds[world]+'?stage='+(['rescue','depart'].includes(world)?world:'1');$('mounts').append(f);
 });
 const state={task,stage:null};mounted.set(world,state);task.then(stage=>state.stage=stage,()=>{});
 return state;
}
function message(msg){elements.status.textContent=msg}
function paint(t){
 const {i,s,source}=locate(t), state=frameFor(s.world);
 if(!state.stage){
  c.fillStyle='#101b2c';c.fillRect(0,0,cv.width,cv.height);
  c.font='800 29px system-ui';c.fillStyle='#a2dfd0';c.fillText('Đang mở cảnh '+s.name,30,57);
  state.task.then(()=>{if(!busy&&locate(pos).s.world===s.world)paint(pos)},e=>message(e.message));
 }else{state.stage.draw(source);c.drawImage(state.stage.canvas,0,0,cv.width,cv.height)}
 if(!busy&&i!==current){
  current=i;
  $('epRows').querySelectorAll('.scene').forEach((el,n)=>el.setAttribute('aria-current',n===i?'true':'false'));
  $('epTracks').querySelectorAll('button').forEach((el,n)=>el.setAttribute('aria-current',n===i?'true':'false'));
 }
}
function sync(){elements.seek.value=pos;$('epTime').textContent=textTime(pos)+' / '+textTime(total)}
function jump(t,resetSound=true){
 pos=Math.min(total,Math.max(0,Number(t)||0));
 if(playing){clockStart=performance.now()-pos*1000;if(resetSound)startSound()}
 paint(pos);sync();
}
function button(s,fn,title=''){const b=document.createElement('button');b.type='button';b.textContent=s;if(title){b.title=title;b.setAttribute('aria-label',title)}b.onclick=fn;return b}
function change(next,active=null){
 try{
  pause();project=validate(next);exported.clear();model();save();render();jump(active==null?pos:segments[Math.min(active,segments.length-1)].start/FPS);
  const now=locate(pos).i;$('epRows').children[now]?.scrollIntoView({block:'nearest',inline:'nearest'});
 }catch(e){message(e.message)}
}
function changeList(mut,idx){if(busy)return;const n=structuredClone(project);mut(n.scenes);change(n,idx)}
function render(){
 elements.title.value=project.title;$('epRows').replaceChildren();$('epTracks').replaceChildren();current=-1;
 segments.forEach((s,i)=>{
  const item=document.createElement('div');item.className='scene';
  const seek=()=>jump(s.start/FPS);
  const name=button((i+1)+'. '+s.name,seek,'Tới cảnh '+(i+1)+': '+s.name);name.className='name';
  const actions=document.createElement('div');actions.className='act row';actions.style.marginTop=0;
  const up=button('↑',()=>changeList(a=>{[a[i-1],a[i]]=[a[i],a[i-1]]},i-1),'Đưa cảnh '+(i+1)+' lên');up.disabled=i===0;
  const down=button('↓',()=>changeList(a=>{[a[i+1],a[i]]=[a[i],a[i+1]]},i+1),'Đưa cảnh '+(i+1)+' xuống');down.disabled=i===segments.length-1;
  const copy=button('＋',()=>changeList(a=>a.splice(i+1,0,{scene:s.id,seconds:s.seconds}),i+1),'Nhân bản cảnh '+(i+1));
  const remove=button('×',()=>changeList(a=>a.splice(i,1),i),'Bỏ cảnh '+(i+1));remove.disabled=segments.length===1;remove.className='warn';
  actions.append(up,down,copy,remove);
  const status=document.createElement('small');status.textContent=names[s.world]+' · '+textTime(s.start/FPS)+'–'+textTime(s.end/FPS);
  const dur=document.createElement('input');dur.type='number';dur.min='2';dur.max='30';dur.step='.1';dur.value=s.seconds.toFixed(1);dur.setAttribute('aria-label','Thời lượng cảnh '+(i+1)+' (giây)');
  dur.onchange=()=>{if(dur.value&&dur.checkValidity()){const n=Number(dur.value);if(Number.isFinite(n))changeList(z=>{z[i].seconds=n},i)}else{dur.value=s.seconds.toFixed(1);message('Thời lượng cảnh cần từ 2 đến 30 giây.')}};
  const span=document.createElement('label');span.append(dur,document.createTextNode(' giây'));
  item.append(name,actions,status,span);$('epRows').append(item);
  const bar=button(String(i+1)+' · '+textTime(s.start/FPS),seek,'Mốc '+(i+1)+': '+s.name);bar.style.width=Math.max(66,Math.min(190,s.seconds*5))+'px';$('epTracks').append(bar);
 });
 renderParts();
}
function cuts(){
 const allFrames=Math.round(total*FPS),f=PART*FPS,count=Math.ceil(allFrames/f);
 return Array.from({length:count},(_,i)=>({i,start:i*f,end:Math.min(allFrames,(i+1)*f),count}));
}
function renderParts(){
 $('epParts').replaceChildren();
 for(const p of cuts()){
  const b=button((exported.has(p.i)?'✓ ':'')+'Phần '+(p.i+1)+' · '+textTime(p.start/FPS)+'–'+textTime(p.end/FPS),()=>runExport(p));
  b.dataset.part=p.i;$('epParts').append(b);
 }
}
function download(blob,file){
 const href=URL.createObjectURL(blob),a=document.createElement('a');a.href=href;a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(href),30000);
}
let playingSources=[];
function clearSound(){for(const s of playingSources){try{s.stop()}catch{}s.disconnect()}playingSources=[];source=null}
async function prepareAudio(){
 const unique=[...new Set(segments.map(s=>s.world))],by={};
 await Promise.all(unique.map(async(w)=>{const st=await frameFor(w).task;const buf=st.audio();by[w]={buf,data:[buf.getChannelData(0),buf.getChannelData(Math.min(1,buf.numberOfChannels-1))]} }));
 return by;
}
async function startSound(){
 clearSound();const n=++op;if(muting||!$('epSound').checked||!playing)return;
 try{
  ac??=new AudioContext();await ac.resume();
  const banks=await prepareAudio();if(!playing||n!==op)return;
  const startPos=Math.max(0,(performance.now()-clockStart)/1000),base=ac.currentTime+.045;
  for(const s of segments){
   const enter=Math.max(s.start/FPS,startPos),end=s.end/FPS;
   if(end<=enter)continue;
   const rate=s.len/s.seconds,buf=banks[s.world].buf,off=s.from+(enter-s.start/FPS)*rate;
   const node=ac.createBufferSource(),g=ac.createGain();
   node.buffer=buf;node.playbackRate.value=rate;node.connect(g);g.gain.value=.68;g.connect(ac.destination);
   node.onended=()=>{node.disconnect();g.disconnect()};
   node.start(base+enter-startPos,off,Math.min(s.len,(end-enter)*rate));playingSources.push(node);
  }
 }catch(e){if(playing)message(e.message)}
}
function pause(){op++;cancelAnimationFrame(handle);playing=false;clearSound();$('epPlay').textContent='▶ Phát'}
function play(){
 if(busy||playing)return;
 if(pos>=total)pos=0;
 playing=true;clockStart=performance.now()-pos*1000;$('epPlay').textContent='Ⅱ Dừng';startSound();
 const tick=now=>{
  if(!playing)return;pos=Math.max(0,Math.min(total,(now-clockStart)/1000));paint(pos);sync();if(pos>=total)pause();else handle=requestAnimationFrame(tick)
 };
 handle=requestAnimationFrame(tick);
}
function partAudio(banks,part){
 const block=SR/FPS,start=part.start*block,length=(part.end-part.start)*block,fade=Math.round(SR*.026);
 return {sampleRate:SR,length,read(offset,n,dst,vol){
  let j=segmentAt((start+offset)/SR);
  for(let i=0;i<n;i++){
   const serial=start+offset+i;while(j<segments.length-1&&serial>=segments[j].end*block)j++;
   const s=segments[j],bank=banks[s.world],elapsed=serial-s.start*block;
   const f=(s.from+(elapsed/SR)*s.len/s.seconds)*bank.buf.sampleRate,at=Math.floor(f),mix=f-at;
   const a=Math.min(1,elapsed/fade,(s.end*block-1-serial)/fade)*vol;
   for(let ch=0;ch<2;ch++){const v=bank.data[ch],lo=v[at]??0,hi=v[at+1]??lo;dst[i+ch*n]=(lo+(hi-lo)*mix)*a}
  }
 }};
}
async function runExport(p,whole=false){
 if(busy)return;
 pause();busy=true;cancel=false;message(whole?'Chọn nơi lưu MP4…':'Đang chuẩn bị phần '+(p.i+1)+'…');
 const controls=[...document.querySelectorAll('main button,main input,main select')].filter(n=>n.id!=='epCancel');
 const old=controls.map(n=>n.disabled);controls.forEach(n=>n.disabled=true);
 const progress=$('epProgress');progress.hidden=false;progress.value=0;$('epCancel').hidden=false;
 const chk=()=>{if(cancel)throw Error('Đã hủy xuất.')};
 const base=project.title.replace(/[^\p{L}\p{N}\-_. ]/gu,'').trim()||'Country-Survival';
 const file=whole?base+'.mp4':base+'-P'+String(p.i+1).padStart(2,'0')+'-of-'+String(p.count).padStart(2,'0')+'.mp4';
 let sink,complete=false;
 try{
  if(whole&&typeof window.showSaveFilePicker==='function'){
   const handle=await window.showSaveFilePicker({suggestedName:file,types:[{description:'Video MP4',accept:{'video/mp4':['.mp4']}}]});
   chk();sink=await handle.createWritable();
  }else if(whole&&p.end-p.start>PART*FPS){
   $('epSplit').open=true;
   throw Error('Trình duyệt không hỗ trợ lưu trực tiếp tập dài. Dùng Chrome/Edge trên máy tính hoặc chọn Xuất từng phần.');
  }
  const required=segments.filter(s=>s.end>p.start&&s.start<p.end);
  const stages=[...new Set(required.map(s=>s.world))];await Promise.all(stages.map(w=>frameFor(w).task));chk();
  const banks={};
  if($('epSound').checked)for(const w of stages){const buf=mounted.get(w).stage.audio();banks[w]={buf,data:[buf.getChannelData(0),buf.getChannelData(Math.min(1,buf.numberOfChannels-1))]}}
  cv.width=Number($('epSize').value);cv.height=cv.width*9/16;
  const {blob,size,warn}=await window.renderSurvival({cv,draw:t=>paint(p.start/FPS+t),track:$('epSound').checked?partAudio(banks,p):null,FPS,N:p.end-p.start,vol:70,chk,sink,prog:(f,m)=>{progress.value=f;message(m+' · '+Math.round(f*100)+'%')}});
  chk();if(sink){await sink.close();complete=true}else download(blob,file);
  if(!whole)exported.set(p.i,file);
  message('Đã xuất '+file+' · '+((size??blob.size)/1048576).toFixed(1)+' MB'+warn);
 }catch(e){
  message(e?.name==='AbortError'?'Đã hủy xuất.':e?.message||'Không xuất được MP4.');
 }finally{
  if(sink&&!complete)try{await sink.abort()}catch{}

  cv.width=1280;cv.height=720;busy=false;controls.forEach((n,i)=>n.disabled=old[i]);$('epCancel').hidden=true;progress.hidden=true;renderParts();paint(pos);
 }
}
$('epCancel').onclick=()=>{cancel=true};
$('epFull').onclick=()=>runExport({i:0,start:0,end:Math.round(total*FPS),count:1},true);
$('epPlay').onclick=()=>playing?pause():play();
$('epSound').onchange=startSound;
elements.seek.oninput=e=>jump(e.target.value,false);
elements.seek.onchange=()=>{if(playing)startSound()};
elements.title.onchange=e=>{project.title=e.target.value.trim()||'Tập không tên';save()};
for(const s of scenes)elements.select.add(new Option(names[s[1]]+' · '+s[2],s[0]));
elements.select.value=scenes.find(s=>s[1]===defaultWorld)[0];
$('epAdd').onclick=()=>{const s=byId[elements.select.value];if(s)changeList(a=>a.push({scene:s[0],seconds:s[4]}),segments.length)};
$('epSave').onclick=()=>download(new Blob([JSON.stringify(project,null,2)],{type:'application/json'}),'Country-Survival-tap.json');
$('epLoad').onclick=()=>$('epFile').click();
$('epFile').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{if(f.size>300000)throw Error('Tệp JSON quá lớn.');const n=validate(JSON.parse(await f.text()));if(busy)return;change(n,0)}catch(err){message(err.message||'Không mở được tệp JSON.')}finally{e.target.value=''}
};
window.addEventListener('beforeunload',e=>{if(busy){e.preventDefault();e.returnValue=''}});
$('epReset').onclick=()=>{if(confirm('Thay danh sách cảnh hiện tại bằng tập mẫu? Tải JSON trước nếu muốn giữ bản cũ.'))change(preset(defaultWorld),0)};
try{project=validate(JSON.parse(localStorage.getItem(KEY)))}catch{project=preset(defaultWorld)}
if(compare==='62'){
 // A presentation-only comparison screen, without persisting its sample timeline.
 project=validate({version:1,title:'Kiểm tra xuất tập 7 phút',scenes:Array.from({length:14},(_,i)=>({scene:scenes[i%7][0],seconds:30}))});
}
model();render();jump(0);
})();
