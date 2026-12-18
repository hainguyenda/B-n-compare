(()=>{
'use strict';
const H=globalThis.HeliDefense,$=s=>document.getElementById(s),cv=$('film'),c=cv.getContext('2d',{alpha:false});
let playerTime=0,started=0,raf=0,playing=false,audio,context,node,buffer,busy=false,cancel=false;
function score(){return audio??=H.makeAudio()}
function show(t){H.paint(c,t,$('captions').checked);$('clock').value=t.toFixed(1)+' / '+H.duration+' s';$('seek').value=t}
function stopSound(){if(node){try{node.stop()}catch{}node=null;}}
async function startSound(){
 if(!$('sound').checked||!playing)return;
 try {
 context??=new AudioContext();await context.resume();if(!playing||!$('sound').checked)return;
 if(!buffer){const a=score();buffer=context.createBuffer(2,a.length,a.sampleRate);for(let j=0;j<2;j++)buffer.copyToChannel(a.getChannelData(j),j)}
 stopSound();
 node=context.createBufferSource();node.buffer=buffer;const volume=context.createGain();volume.gain.value=.78;node.connect(volume);volume.connect(context.destination);
 node.start(0,Math.min(H.duration-.05,playerTime));
 }catch(e){$('status').value='Không phát được âm thanh trong trình duyệt này.'}
}
function seek(t){pause();playerTime=Number(t);show(playerTime)}
function pause(){playing=false;cancelAnimationFrame(raf);stopSound();$('play').textContent='▶ Phát'}
function tick(now){if(!playing)return;playerTime=Math.min(H.duration,(now-started)/1000);show(playerTime);if(playerTime>=H.duration)pause();else raf=requestAnimationFrame(tick)}
$('play').onclick=()=>{if(busy)return;if(playing)return pause();if(playerTime>=H.duration)playerTime=0;playing=true;started=performance.now()-playerTime*1000;raf=requestAnimationFrame(tick);$('play').textContent='⏸ Dừng';void startSound()};
$('seek').oninput=e=>seek(e.target.value);
$('captions').onchange=()=>{if(!busy)show(playerTime)};
$('sound').onchange=()=>{$('sound').checked?void startSound():stopSound()};
for(const [at,slug,label] of H.marks){const a=document.createElement('a');a.className='action';a.href='?scene='+slug+(new URLSearchParams(location.search).get('art')==='old'?'&art=old':'')+(!$('captions').checked?'&captions=0':'');a.textContent=label;a.onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!busy){e.preventDefault();history.replaceState(null,'',a.href);seek(at)}};$('beats').append(a)}
$('cancel').onclick=()=>{cancel=true};
$('export').onclick=async()=>{
 if(busy)return;if(!window.VideoEncoder||!window.AudioEncoder){$('status').value='Cần Chrome hoặc Edge có WebCodecs.';return}
 pause();busy=true;cancel=false;const controls=['play','seek','captions','sound','export'].map($);
 controls.forEach(x=>x.disabled=true);$('progress').hidden=$('cancel').hidden=false;$('progress').value=0;
 const captions=$('captions').checked;
 try{
  const r=await renderSurvival({cv,draw:t=>H.paint(c,t,captions),track:$('sound').checked?score():null,FPS:30,N:Math.ceil(H.duration*30),vol:82,chk:()=>{if(cancel)throw Error('Đã hủy xuất')},prog:(p,label)=>{$('progress').value=p;$('status').value=label+' · '+Math.floor(p*100)+'%'}});
  const url=URL.createObjectURL(r.blob),a=document.createElement('a');a.href=url;a.download=cv.dataset.download||'Country-Survival-Hold-the-Helicopter.mp4';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);$('status').value='Đã xuất · '+Math.floor(H.duration/60)+':'+String(H.duration%60).padStart(2,'0')+(r.warn||'');
 }catch(e){$('status').value=e.message}
 finally{busy=false;controls.forEach(x=>x.disabled=false);$('progress').hidden=$('cancel').hidden=true;show(playerTime)}
};
const opts=new URLSearchParams(location.search);if(opts.get('captions')==='0')$('captions').checked=false;const slug=opts.get('scene');
const initial=H.marks.find(x=>x[1]===slug)?.[0]??0;
if(H.ready){$('export').disabled=$('play').disabled=true;seek(initial);$('status').value='Đang tải hình nhân vật…';
 H.ready.then(ok=>{
  if(!ok){$('status').value='Không tải được hình zombie mới. Có thể xem bằng hình cũ, không xuất MP4.';$('play').disabled=false;return}
  $('status').value='';$('export').disabled=$('play').disabled=false;show(playerTime);
 });
}else seek(initial);
})();
