import {readyArt,director,warmup} from './engine.mjs'
import {defaultStory,levels,roster,END,END_AT,HOOK,DURATION,FPS,parseStory} from './levels.mjs'
import {PlayerSound,soundtrack} from './audio.mjs'
const $=s=>document.getElementById(s),canvas=$('canvas'),ctx=canvas.getContext('2d',{alpha:false})
const sound=new PlayerSound(),make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
let flags,terrain,film,art,story=defaultStory,short=false,seconds=DURATION,frame=0,playing=false,muted=false,busy=false,cancelled=false,epoch=0,chapter=-2,queued=0
let btns=[...document.querySelectorAll('button,input,select')].filter(b=>b.id!=='cancel')
function lock(on){for(let b of btns)b.disabled=on}
function message(s){$('message').textContent=s}
function fmt(time){return [Math.floor(time/60),Math.floor(time%60)].map(x=>String(x).padStart(2,'0')).join(':')}
function save(blob,name){
 const a=document.createElement('a'),url=URL.createObjectURL(blob)
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),120000)
}
function show(f,force=false){
 let n=Math.max(0,Math.min(seconds*60-1,Math.round(f)))
 if(n===frame&&!force)return
 frame=n
 let {i}=film.draw(n)
 $('seek').value=String(frame)
 $('time').textContent=fmt(n===seconds*60-1?seconds:n/60)+' / '+fmt(seconds)
 if(chapter!==i){
 chapter=i
 for(let el of $('chapters').children)el.setAttribute('aria-current',String(Number(el.dataset.i)===i))
 let el=$('chapters').querySelector('[aria-current=true]')
 if(el){let p=$('chapters');if(el.offsetTop<p.scrollTop||el.offsetTop+el.offsetHeight>p.scrollTop+p.clientHeight)p.scrollTop=Math.max(0,el.offsetTop-60)}
 }
}
function pause(){
 epoch++;playing=false;cancelAnimationFrame(queued);sound.stop();$('play').textContent='▶ Phát'
}
function volume(){
 if(sound.out)sound.out.gain.value=muted?0:Number($('vol').value)/100
 $('mute').textContent=muted?'Bật tiếng':'Tắt tiếng';$('mute').setAttribute('aria-pressed',String(muted))
}
async function play(){
 if(busy||!film)return
 if(playing){pause();return}
 if(frame===seconds*60-1)show(0)
 let id=++epoch
 playing=true;$('play').textContent='Ⅱ Dừng';$('cover').hidden=true
 try{
 if(!sound.bank)message('Đang tải nhạc gốc…')
 await sound.unlock()
 if(id!==epoch)return
 volume();sound.begin(frame/60,soundtrack(sound.bank,film.sims,short),Number($('speed').value));message('')
 }catch(e){
 if(id!==epoch)return
 let start=performance.now(),pos=frame/60
 sound.time=()=>pos+(performance.now()-start)*.001*Number($('speed').value)
 message('Chưa tải được tiếng. Đang xem hình. '+e.message)
 }
 function step(){
 if(id!==epoch||!playing)return
 let t=sound.time()
 show(Math.floor(t*60))
 if(t>=seconds){pause();$('play').textContent='↺ Xem lại';return}
 queued=requestAnimationFrame(step)
 }
 step()
}
function seek(f){
 if(!film||busy)return
 let resume=playing;pause();$('cover').hidden=true;show(f,true);if(resume)play()
}
function rebuild(){
 pause();chapter=-2
 seconds=short?HOOK:HOOK+END+story.levels.reduce((total,d)=>total+d.seconds,0)
 canvas.width=short?1080:1920;canvas.height=short?1920:1080
 $('studio').classList.toggle('vertical',short)
 $('film').setAttribute('aria-pressed',String(!short));$('short').setAttribute('aria-pressed',String(short))
 $('seek').max=seconds*60-1
 $('format').textContent=canvas.width+' × '+canvas.height+' · '+($('fps').value||60)+' fps'
 $('runtime').textContent=fmt(HOOK+END+story.levels.reduce((total,d)=>total+d.seconds,0))
 $('join').disabled=short
 $('count').textContent=short?'9:16':'15 MÀN'
 film=director(ctx,art,story);document.querySelector('h1').textContent=story.title
 let chapters=[[-1,0,'Mở đầu']]
 if(!short)chapters.push(...film.sims.map(({d},i)=>[i,film.clock.spans[i+1].at,d.name.toLowerCase().replace(/\b[a-z]/g,v=>v.toUpperCase())]),[15,film.clock.outro,'Kết quả'])
 $('chapters').replaceChildren();$('ticks').replaceChildren()
 for(let [i,t,name] of chapters){
 let el=document.createElement('button');el.dataset.i=i
 if(levels[i]?.boss)el.className='boss'
 let num=document.createElement('span'),time=document.createElement('span')
 num.textContent=i===-1?'▶':i===15?'✦':String(i+1).padStart(2,'0')
 time.textContent=fmt(t)
 el.append(num,document.createTextNode(name),time);el.onclick=()=>seek(t*60+(i>=0&&i<15?48:0))
 $('chapters').append(el)
 if(t>0){let tick=document.createElement('i');tick.style.left=100*t/seconds+'%';$('ticks').append(tick)}
 }
 show(0,true);$('screen').classList.remove('loading');$('cover').hidden=false
 $('cover').style.background=short?'#08182229':'linear-gradient(#1315110d,#13151122)'
}
async function download(){
 if(busy)return
 pause();busy=true;cancelled=false;lock(true);$('cancel').hidden=false;$('bar').hidden=false;$('bar').value=0
 let sink
 try{
 const fps=Number($('fps').value)||FPS
 const name='Kai-Outpost-17-'+(short?'Short':'V4')+'-'+fps+'fps.mp4'
 if(!window.VideoEncoder||!window.AudioEncoder)throw Error('Cần Chrome hoặc Edge hỗ trợ H.264 và âm thanh WebCodecs.')
 if(!short&&window.showSaveFilePicker){
 try{
 const handle=await window.showSaveFilePicker({suggestedName:name,types:[{description:'Video MP4',accept:{'video/mp4':['.mp4']}}]})
 sink=await handle.createWritable()
 }catch(e){
 // Cancellation is final. Some embedded browsers expose the API but forbid the picker.
 if(!['SecurityError','NotAllowedError','NotSupportedError'].includes(e.name))throw e
 message('Trình duyệt sẽ tải MP4 khi dựng xong.')
 }
 }
 message('Chuẩn bị tiếng và khung hình…')
 await sound.unlock()
 const track=soundtrack(sound.bank,film.sims,short),cv=make(canvas.width,canvas.height)
 const exp=director(cv.getContext('2d',{alpha:false}),art,story)
 function chk(){if(cancelled)throw new DOMException('Đã huỷ xuất.','AbortError')}
 const progress=(p,label)=>{$('bar').value=p;message(label+' · '+Math.round(p*100)+'%')}
 let out=await window.renderSurvival({cv,draw:time=>exp.draw(Math.round(time*FPS)),track,FPS:fps,N:seconds*fps,prog:progress,chk,vol:100,sink})
 chk()
 if(sink){await sink.close();sink=null}else save(out.blob,name)
 message('Đã xuất '+name+' · '+seconds*fps+' khung hình.'+(out.warn||''))
 }catch(e){if(sink)await sink.abort().catch(()=>{});message(e.name==='AbortError'?'Đã huỷ xuất.':'Chưa xuất được phim. '+e.message)}
 finally{busy=false;lock(false);$('join').disabled=short;$('bar').hidden=true;$('cancel').hidden=true}
}
$('play').onclick=$('cover').onclick=play
canvas.onclick=()=>{if(!busy)play()}
$('back').onclick=()=>seek(frame-300);$('next').onclick=()=>seek(frame+300)
$('seek').oninput=e=>seek(Number(e.target.value));$('speed').onchange=()=>seek(frame)
$('vol').oninput=()=>{muted=false;volume()}
$('mute').onclick=()=>{muted=!muted;volume()}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('studio').requestFullscreen()}catch{message('Thiết bị chưa hỗ trợ toàn màn hình.')}}
$('film').onclick=()=>{if(short){short=false;rebuild()}}
$('short').onclick=()=>{if(!short){short=true;rebuild()}}
$('fps').onchange=()=>{$('format').textContent=canvas.width+' × '+canvas.height+' · '+$('fps').value+' fps'}
$('join').onclick=()=>{
 if(short||busy)return
 const gate=film.clock.spans.slice(2).find(s=>s.at>frame/60+.1)??film.clock.spans[2]
 const resume=playing
 seek((gate.at-8)*60)
 if(!resume)play()
}
$('save').onclick=download;$('cancel').onclick=()=>{cancelled=true}
$('get').onclick=()=>save(new Blob([JSON.stringify(story,null,2)],{type:'application/json'}),'Outpost-17.json')
const progress=i=>message('Đang chuẩn bị màn '+i+' / 15…')
async function applyStory(next){
 pause();busy=true;lock(true)
 const previous=story
 try{
  await warmup(next,progress)
  if(previous.levels.flatMap(v=>v.countries).join()!==next.levels.flatMap(v=>v.countries).join()){
   roster(next);art=await readyArt(make,flags,terrain)
  }
  story=next;rebuild()
 }catch(e){
  roster(previous);story=previous;art=await readyArt(make,flags,terrain);rebuild();throw e
 }finally{busy=false;lock(false);$('join').disabled=short}
}
$('reset').onclick=async()=>{await applyStory(defaultStory);message('Đã khôi phục tập gốc.')}
$('load').onclick=()=>$('json').click()
$('json').onchange=async e=>{
 let f=e.target.files[0];e.target.value='';if(!f)return
 try{
 if(f.size>262144)throw Error('Tệp JSON tối đa 256 KB.')
 const incoming=parseStory(JSON.parse(await f.text()))
 await applyStory(incoming);$('cover').hidden=true;show(HOOK*60+60,true);message('Đã nhập kịch bản '+story.title+'.')
 }catch(e){message('Chưa nhập được. '+e.message)}
}
document.addEventListener('keydown',e=>{
 if(!film||busy||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,button,summary'))return
 if(e.code==='Space'){e.preventDefault();play()}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();seek(frame+(e.key==='ArrowLeft'?-300:300))}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()})
lock(true)
try{
 flags=new Image();terrain=new Image();flags.src='flags.png';terrain.src='terrain.webp'
 await Promise.all([terrain.decode(),flags.decode(),document.fonts.load('700 36px "Barlow Condensed"')])
 await warmup(story,progress);message('Đang nạp hình ảnh…');art=await readyArt(make,flags,terrain);rebuild();lock(false);volume();message('')
}catch(e){message('Chưa mở được phim. '+e.message);console.error(e)}

