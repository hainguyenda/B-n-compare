(()=>{
'use strict';
const $=id=>document.getElementById(id),cv=$('fullFilm'),c=cv.getContext('2d',{alpha:false});
const FPS=60,voiceRate=24000,exportRate=48000;
let stage,t=0,clock=0,playing=false,prepare=false,raf,ac,nodeToken=0,nodes=[],decoded=null,busy=false,cancel=false,current=-1;
const status=s=>$('fullStatus').textContent=s;
const controls=['fullPlay','fullSeek','fullSound','fullResolution','fullMP4','fullCaptions','fullChapterMP4'];
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function mute(){nodeToken++;for(const [s,g] of nodes){try{s.stop()}catch{}s.disconnect();g.disconnect()}nodes=[]}
function draw(at){
 const scene=stage.draw(at);c.drawImage(stage.canvas,0,0,cv.width,cv.height);
 if(!busy&&scene.ch!==current){current=scene.ch;Array.from($('fullChapters').children).forEach((b,i)=>b.setAttribute('aria-current',String(i===current)))}
}
function sync(){$('fullSeek').value=t;$('fullTime').value=fmt(t)+' / '+fmt(stage.D)}
function pause(){playing=false;prepare=false;cancelAnimationFrame(raf);mute();$('fullPlay').textContent='▶ Play'}
async function audioBank(){
 if(decoded)return decoded;
 const decoder=new OfflineAudioContext(1,1,voiceRate);
 decoded=Promise.all(stage.show.chapters.map(async(_,i)=>{
  const r=await fetch('city-blackout-audio/chapter-'+String(i+1).padStart(2,'0')+'.mp3?v=67-instrumental');
  if(!r.ok)throw Error('Music and effects for chapter '+(i+1)+' did not load.');
  return decoder.decodeAudioData(await r.arrayBuffer());
 }));
 decoded.catch(()=>{decoded=null});
 return decoded;
}
async function scheduleAudio(){
 mute();const token=nodeToken;
 if(!$('fullSound').checked||!playing)return;
 try{
  ac??=new AudioContext();await ac.resume();
  const all=await audioBank();if(!playing||token!==nodeToken)return;
  const pos=Math.min(stage.D,Math.max(0,(performance.now()-clock)/1000)),base=ac.currentTime+.055,len=stage.show.secondsPerShot*10;
  for(let i=0;i<all.length;i++){
   const from=i*len,end=from+len,at=Math.max(pos,from);
   if(at>=end)continue;
   const node=ac.createBufferSource(),gain=ac.createGain();
   node.buffer=all[i];gain.gain.value=.8;node.connect(gain);gain.connect(ac.destination);
   node.onended=()=>{node.disconnect();gain.disconnect()};
   node.start(base+at-pos,at-from,Math.min(end-at,node.buffer.duration-(at-from)));
   nodes.push([node,gain]);
  }
 }catch(e){if(token===nodeToken)status(e.message)}
}
function go(at,audio=true){t=Math.max(0,Math.min(stage.D,Number(at)||0));if(playing){clock=performance.now()-t*1000;if(audio)scheduleAudio()}draw(t);sync()}
async function play(){
 if(busy||playing||prepare||!stage)return;
 if(t>=stage.D)t=0;
 if($('fullSound').checked){
  prepare=true;const token=++nodeToken;
  try{ac??=new AudioContext();await ac.resume();status('Loading music and effects…');await audioBank();if(token!==nodeToken||!prepare)return}
  catch(e){if(token!==nodeToken)return;status(e.message);prepare=false;return}
  prepare=false;
 }
 playing=true;clock=performance.now()-t*1000;$('fullPlay').textContent='Ⅱ Pause';status('');
 scheduleAudio();
 const tick=now=>{if(!playing)return;t=Math.max(0,Math.min(stage.D,(now-clock)/1000));draw(t);sync();if(t>=stage.D)pause();else raf=requestAnimationFrame(tick)};
 raf=requestAnimationFrame(tick);
}
function download(blob,name){
 const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
const z=(x,n)=>String(x).padStart(n,'0');
function srtTime(value){let x=Math.round(value*1000);return z(Math.floor(x/3600000),2)+':'+z(Math.floor(x/60000)%60,2)+':'+z(Math.floor(x/1000)%60,2)+','+z(x%1000,3)}
function captions(){
 const S=stage.show.secondsPerShot;const lines=stage.show.chapters.flatMap(x=>x.shots);
 return lines.map(([speaker,words],i)=>(i+1)+'\n'+srtTime(i*S+.36)+' --> '+srtTime(i*S+5.66)+'\n'+speaker+': '+words+'\n').join('\n');
}
function trackFor(all,start,seconds){
 const length=Math.round(seconds*exportRate), offset=Math.round(start*exportRate), stride=stage.show.secondsPerShot*10*exportRate, rows=all.map(k=>k.getChannelData(0));
 return {length,sampleRate:exportRate,read(off,count,out,level){
  for(let i=0;i<count;i++){
   const frame=offset+off+i,which=Math.min(rows.length-1,Math.floor(frame/stride)),pct=(frame%stride)*voiceRate/exportRate;
   const j=Math.floor(pct),u=pct-j,a=rows[which],l=a[j]??0,r=a[j+1]??l;
   const v=(l+(r-l)*u)*level;out[i]=v;out[i+count]=v;
  }
 }};
}
async function runExport(chapter=null){
 if(!stage||busy)return;
 pause();busy=true;cancel=false;const singles=chapter==null,dur=singles?stage.D:stage.show.secondsPerShot*10,from=singles?0:chapter*dur;
 const name=singles?'Country-Survival-City-Blackout.mp4':'City-Blackout-Chapter-'+z(chapter+1,2)+'.mp4';
 let sink,closed=false;
 for(const id of controls)$(id).disabled=true;for(const b of $('fullChapters').children)b.disabled=true;
 $('fullCancel').hidden=false;const progress=$('fullProgress');progress.hidden=false;progress.value=0;
 const chk=()=>{if(cancel)throw Error('Đã hủy xuất.')};
 try{
  if(singles){
   if(typeof window.showSaveFilePicker!=='function')throw Error('Hãy mở Chrome/Edge trên máy tính để lưu cả tập, hoặc xuất từng chương.');
   status('Chọn nơi lưu video…');
   const h=await window.showSaveFilePicker({suggestedName:name,types:[{description:'MP4 video',accept:{'video/mp4':['.mp4']}}]});chk();sink=await h.createWritable();
  }
  status('Đang tải nhạc nền và hiệu ứng…');
  const track=$('fullSound').checked?trackFor(await audioBank(),from,dur):null;chk();
  cv.width=Number($('fullResolution').value);cv.height=cv.width*9/16;stage.canvas.width=cv.width;stage.canvas.height=cv.height;
  const {blob,size,warn}=await window.renderSurvival({cv,draw:local=>draw(from+local),track,FPS,N:Math.round(dur*FPS),vol:90,sink,chk,prog:(f,m)=>{progress.value=f;status(m+' · '+Math.round(f*100)+'%')}});
  chk();if(sink){await sink.close();closed=true}else download(blob,name);
  progress.value=1;status('Đã xuất '+name+' · '+((size??blob.size)/1048576).toFixed(1)+' MB'+warn);
 }catch(e){status(e.name==='AbortError'?'Đã hủy xuất.':e.message)}
 finally{
  if(sink&&!closed)try{await sink.abort()}catch{}
  cv.width=1280;cv.height=720;stage.canvas.width=1280;stage.canvas.height=720;
  busy=false;$('fullCancel').hidden=true;
  for(const id of controls)$(id).disabled=false;for(const b of $('fullChapters').children)b.disabled=false;draw(t);
 }
}
// Vertical Short: five real moments of the episode, in story order, stopping before anyone knows how it ends.
const CUTS=[[318.3,4,600],[378.4,3.6,776],[390.4,3.2,740],[396.5,3.6,710],[414.3,5.6,776]];
const SHORT=CUTS.reduce((a,x)=>a+x[1],0);
function moment(t){let k=0;for(const [from,len] of CUTS){if(t<k+len-1e-6||from===CUTS.at(-1)[0])return from+t-k;k+=len}}
function mountShort(){
 if(!window.SurvivalShort)return;
 const cam=[[0,790,430,1.25],[1.3,790,430,1.25],[2.7,600,360,1]];
 let k=0;CUTS.forEach(([,len,x],i)=>{if(i)cam.push([k-.002,CUTS[i-1][2],360,1],[k-.001,x,360,1]);k+=len});cam.push([SHORT,880,430,1.16]);
 SurvivalShort.mount({host:$('shorts'),vol:155,
  presets:[{label:'Chuyến tàu cuối · năm bạn đã lên tàu, một bạn còn kẹt lại',sub:'COUNTRY SURVIVAL · CITY BLACKOUT',title:'FIVE ON THE TRAIN. ONE LEFT BEHIND.',cta:'WILL THEY LEAVE WITHOUT JP?',
   end:[['CAN THEY SURVIVE?',84,'#ffd24a'],['WATCH THE FULL EPISODE!',68,'#ffffff'],['SUBSCRIBE FOR THE NEXT SURVIVAL!',62,'#ffd24a']],
   from:0,to:SHORT,file:'Short-City-Blackout-Last-Train',aspect:1.4,cam,
   // Bigger caption than in the 16:9 film: it has to be read on a phone.
   over(c,t,bottom){
    const words=stage.story(moment(t)).shot[1];let size=46;
    c.save();c.textAlign='center';c.textBaseline='middle';
    do{c.font='800 '+size+'px Inter, system-ui, sans-serif'}while(c.measureText(words).width>970&&--size>26);
    const half=c.measureText(words).width/2+26;
    c.fillStyle='rgba(8,14,30,.9)';c.beginPath();c.roundRect(540-half,bottom-92,half*2,72,16);c.fill();
    c.fillStyle='#fff';c.fillText(words,540,bottom-55);c.restore();
   }}],
  frame16(w){
   pause();
   const out=document.createElement('canvas'),o=out.getContext('2d',{alpha:false});out.width=w;out.height=w*9/16;
   return{cv:out,draw(t){
    const S=stage.canvas;
    if(S.width!==w){S.width=w;S.height=w*9/16}
    stage.draw(moment(t),true);o.drawImage(S,0,0);
   },done(){stage.canvas.width=1280;stage.canvas.height=720;draw(t);sync()}};
  },
  async track(from,seconds){
   const all=await audioBank(),span=stage.show.secondsPerShot*10,F=.06;
   const value=at=>{const i=Math.min(all.length-1,Math.floor(at/span)),a=all[i].getChannelData(0),q=(at-i*span)*voiceRate,j=Math.floor(q),l=a[j]??0;return l+((a[j+1]??l)-l)*(q-j)};
   return{sampleRate:exportRate,length:Math.round(seconds*exportRate),read(off,n,out,level){
    for(let i=0;i<n;i++){
     const at=from+(off+i)/exportRate;let k=0,v=0;
     for(const [start,len] of CUTS){
      // The film's own sound; neighbouring moments overlap for a blink so the cut does not click.
      const u=at-k,g=Math.min(1,k?(u+F)/(2*F):u/.02,k+len<SHORT-1e-6?(len+F-u)/(2*F):(len-u)/.35);
      if(g>0)v+=value(start+u)*g;
      k+=len;
     }
     out[i]=out[i+n]=v*level;
    }
   }};
  }});
 $('shorts').querySelector('[data-k="info"]').textContent='5 cảnh thật của tập: 5:18, 6:18, 6:30, 6:36, 6:54 · Short dài '+Math.round(SHORT)+' giây';
}
const showExport=()=>{$('fullTools').open=true};
$('fullExportLink').onclick=showExport;
if(location.hash==='#fullTools')showExport();
$('fullPlay').onclick=()=>playing||prepare?pause():play();
$('fullSeek').oninput=e=>{if(stage)go(e.target.value,false)};
$('fullSeek').onchange=()=>{if(playing)scheduleAudio()};
$('fullSound').onchange=scheduleAudio;
$('fullCancel').onclick=()=>{cancel=true};
$('fullMP4').onclick=()=>runExport();
$('fullChapterMP4').onclick=()=>runExport(Math.max(0,current));
$('fullCaptions').onclick=()=>download(new Blob([captions()],{type:'text/plain;charset=utf-8'}),'City-Blackout-English.srt');
window.addEventListener('beforeunload',e=>{if(busy){e.preventDefault();e.returnValue=''}});
$('fullSeek').disabled=true;
const f=document.createElement('iframe');f.title='Episode rendering stage';f.tabIndex=-1;f.src='survival-city.html?feature=1&v=68';
const timeout=setTimeout(()=>status('The episode did not load. Try refreshing.'),18000);
f.onload=async()=>{
 try{
  const renderer=await f.contentWindow?.CityFeatureReady;if(!renderer)throw Error('The episode could not load.');
  stage={...renderer,canvas:f.contentDocument.querySelector('#cityFilm')};if(!stage.canvas)throw Error('The episode canvas could not load.');
  clearTimeout(timeout);$('fullSeek').max=stage.D;
  stage.show.chapters.forEach((ch,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=fmt(i*stage.show.secondsPerShot*10)+' · '+ch.title;b.onclick=()=>go(i*stage.show.secondsPerShot*10);
   $('fullChapters').append(b);
  });
  for(const id of controls)$(id).disabled=false;go(0);status('');mountShort();
 }catch(e){clearTimeout(timeout);status(e.message)}
};
$('fullStage').append(f);
})();
