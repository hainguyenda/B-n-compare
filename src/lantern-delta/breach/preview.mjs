import {effectsTrack} from './effects.mjs'
import {init,movie} from './stage.mjs'
const $=q=>document.querySelector(q)
const cv=$('canvas'),audio=$('#audio'),play=$('#play'),seek=$('#seek'),clock=$('#time'),note=$('#status'),jumps=[...document.querySelectorAll('nav button')]
const image=async url=>{const im=new Image();im.src=url;await im.decode();return im}
const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
const ready=()=>audio.readyState>=1?Promise.resolve():new Promise((ok,bad)=>{
 audio.addEventListener('loadedmetadata',ok,{once:true})
 audio.addEventListener('error',bad,{once:true})
 if(audio.error)bad(audio.error)
})
async function start(){
 const [map,flags]=await Promise.all([image('../terrain.webp'),image('../flags.png'),document.fonts.load('bold 30px "Barlow Condensed"')])
 const {draw,sim}=movie(cv.getContext('2d',{alpha:false}),init(make,map,flags))
 if(!audio.src)audio.src=URL.createObjectURL(effectsTrack(sim.shots))
 await ready()
 let last=-1,handle=0
 function paint(t){
  const f=Math.min(2400,Math.max(0,Math.floor(t*60+.001)))
  if(f!==last){
   draw(Math.min(2399,f));last=f
   seek.value=f;clock.textContent='0:'+String(Math.floor(f/60)).padStart(2,'0')+' / 0:40'
   for(const [i,b] of jumps.entries())b.setAttribute('aria-current',String(t>=+b.dataset.at&&t<+(jumps[i+1]?.dataset.at??41)))
  }
 }
 function tick(){paint(audio.currentTime);if(!audio.paused)handle=requestAnimationFrame(tick)}
 function go(t){
  t=Math.min(40,Math.max(0,t));audio.currentTime=t;paint(t)
  if(audio.paused)play.textContent=t>=39.999?'↻ Phát lại':'▶ Phát'
 }
 async function toggle(){
  if(!audio.paused){audio.pause();return}
  if(audio.ended||audio.currentTime>=39.999)go(0)
  try{await audio.play();note.hidden=true}
  catch(e){note.textContent='Chạm Phát để bật âm thanh.';note.hidden=false}
 }
 audio.onplaying=()=>{play.textContent='Ⅱ Tạm dừng';cancelAnimationFrame(handle);tick()}
 audio.onpause=()=>{cancelAnimationFrame(handle);play.textContent='▶ Phát';paint(audio.currentTime)}
 audio.onended=()=>{paint(40);play.textContent='↻ Phát lại'}
 $('#stage').onclick=play.onclick=toggle
 $('#sound').onclick=()=>{audio.muted=!audio.muted;$('#sound').textContent=audio.muted?'Bật tiếng':'Tắt tiếng'}
 const wrapper=$('#player')
 if(wrapper.requestFullscreen)$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():wrapper.requestFullscreen()
 else $('#full').hidden=true
 seek.oninput=()=>go(+seek.value/60)
 for(const b of jumps)b.onclick=()=>go(+b.dataset.at)
 document.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}
  if(e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();go(audio.currentTime+(e.code==='ArrowRight'?1:-1)*(e.shiftKey?1/60:2))}
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()})
 paint(0);play.disabled=false;note.hidden=true
}
start().catch(err=>{console.error(err);note.textContent='Chưa tải được cảnh. Vui lòng tải lại trang.'})
