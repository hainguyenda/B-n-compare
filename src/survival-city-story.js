(()=>{
'use strict';
const $=id=>document.getElementById(id),cv=$('storyFilm'),c=cv.getContext('2d',{alpha:false});
let stage,t=0,choice=null,raf,start=0,playing=false,busy=false,cancel=false,audio,source,op=0;
const say=s=>$('storyStatus').textContent=s;
const choices={rescue:$('branchRescue'),depart:$('branchDepart')};
const toggle=(what,off)=>$(what).disabled=off;
const maxTime=()=>choice?stage.duration:stage.decision;
function draw(time,outcome=choice){const s=stage.draw(time,outcome);c.drawImage(stage.canvas,0,0,cv.width,cv.height);return s}
function sync(){
 $('storySeek').max=maxTime();$('storySeek').value=t;
 $('storyTime').value='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:'+String(stage.duration).padStart(2,'0');
}
function silence(){op++;if(source){try{source.stop()}catch{}source.disconnect();source=null}}
async function sound(){
 silence();const n=op;if(!playing||!$('storySound').checked)return;
 try{audio??=new AudioContext();await audio.resume();if(!playing||n!==op)return;
 const buf=stage.audio(choice),g=audio.createGain();g.gain.value=.78;g.connect(audio.destination);
 source=audio.createBufferSource();source.buffer=buf;source.connect(g);source.onended=()=>g.disconnect();
 source.start(0,Math.max(0,Math.min(stage.duration-.005,(performance.now()-start)/1000)));
 }catch{}
}
function pause(){playing=false;cancelAnimationFrame(raf);silence();$('storyPlay').textContent='▶ Phát'}
function go(time){
 t=Math.min(maxTime(),Math.max(0,Number(time)||0));if(playing){start=performance.now()-t*1000;sound()}draw(t);sync();
}
function tick(now){
 if(!playing)return;
 t=Math.max(0,Math.min(maxTime(),(now-start)/1000));const s=draw(t);sync();
 if(!choice&&t>=stage.decision){pause();say('Tàu đang chờ. Chọn giữ tàu cứu JP hoặc cho tàu rời ga.');return}
 if(t>=stage.duration){pause();say(choice==='rescue'?'Kết A · Đã cứu JP. Cả 6 lên tàu.':'Kết B · 5 người rời ga. JP ở lại cửa kỹ thuật chờ cứu viện.');return}
 if(choice&&s.moving&&s.onboard===6)say('Tàu đã rời ga, đủ 6 người.');
 raf=requestAnimationFrame(tick);
}
function play(){
 if(!stage||busy||playing)return;
 if(!choice&&t>=stage.decision){say('Chọn một nhánh để xem tiếp.');return}
 if(t>=stage.duration)t=stage.decision;
 playing=true;start=performance.now()-t*1000;$('storyPlay').textContent='Ⅱ Dừng';sound();raf=requestAnimationFrame(tick);
}
function pick(which,autoplay=true){
 if(!stage||busy)return;
 pause();choice=which;for(const [k,b] of Object.entries(choices))b.setAttribute('aria-pressed',String(k===which));
 toggle('storyExport',false);
 go(stage.decision);say(choice==='rescue'?'Kết A · VN quay lại mở cửa kỹ thuật.':'Kết B · Cho đoàn tàu rời ga, JP giữ đèn tín hiệu.');
 if(autoplay)play();
}
function resetChoice(){
 if(!stage||busy)return;
 pause();choice=null;for(const b of Object.values(choices))b.setAttribute('aria-pressed','false');toggle('storyExport',true);
 go(stage.decision);say('Tàu đang chờ. Chọn cách xử lý tiếp theo.');
}
$('storyPlay').onclick=()=>playing?pause():play();
$('storySkip').onclick=resetChoice;
$('storySeek').oninput=e=>go(e.target.value);
$('storySound').onchange=sound;
choices.rescue.onclick=()=>pick('rescue');
choices.depart.onclick=()=>pick('depart');
$('storyCancel').onclick=()=>cancel=true;
$('storyExport').onclick=async()=>{
 if(!stage||!choice||busy)return;
 pause();busy=true;cancel=false;const selected=choice,p=$('storyProgress');p.value=0;p.hidden=false;$('storyCancel').hidden=false;
 const ids=['storyPlay','storySkip','storySeek','storySound','branchRescue','branchDepart','storyExport'];ids.forEach(id=>toggle(id,true));
 try{
  const r=await window.renderSurvival({cv,draw:t=>draw(t,selected),track:$('storySound').checked?stage.audio(selected):null,FPS:30,N:stage.duration*30,vol:70,chk:()=>{if(cancel)throw Error('Đã hủy xuất.')},prog:(f,m)=>{p.value=f;say(m+' · '+Math.round(f*100)+'%')}});
  const a=document.createElement('a'),u=URL.createObjectURL(r.blob);a.href=u;a.download='Mat-Dien-Chuyen-Tau-Cuoi-'+(selected==='rescue'?'Cuu-JP':'Roi-Ga')+'.mp4';a.click();setTimeout(()=>URL.revokeObjectURL(u),30000);p.value=1;say('Đã xuất '+a.download+r.warn);
 }catch(e){say(e.message||'Không xuất được MP4.')}
 finally{busy=false;$('storyCancel').hidden=true;ids.forEach(id=>toggle(id,false));draw(t);sync()}
};
const mount=document.createElement('iframe');mount.tabIndex=-1;mount.title='Nguồn hình Thành phố';mount.src='survival-city.html?stage=story';
const first=setTimeout(()=>say('Chưa tải được cảnh Thành phố. Hãy thử tải lại trang.'),14000);
mount.onload=()=>{
 clearTimeout(first);stage=mount.contentWindow?.SurvivalStoryStage;
 if(!stage){say('Chưa mở được cảnh Thành phố. Hãy thử tải lại trang.');return}
 for(const id of ['storyPlay','storySkip','branchRescue','branchDepart'])toggle(id,false);
 const q=new URLSearchParams(location.search).get('ending');
 if(q==='rescue'||q==='depart'){pick(q,false);go(22.2);const v=stage.state(t,q);say('Kết '+(q==='rescue'?'A':'B')+' · '+v.onboard+'/6 đã lên tàu.')}
 else{go(0);say('Xem cảnh mở đầu hoặc bấm Tới lựa chọn.');}
};
$('storyHost').append(mount);
})();
