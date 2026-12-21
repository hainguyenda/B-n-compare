// Episode 03. A single render path is shared by the player, clips and full exports.
(async function(){
  const $=id=>document.getElementById(id)
  const paths={
    camera:'M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13',play:'M7 4L20 12 7 20Z',pause:'M6 4H10V20H6ZM14 4H18V20H14Z',
    prev:'M5 5V19 M19 5L9 12 19 19Z',next:'M19 5V19 M5 5L15 12 5 19Z',
    full:'M4 9V4H9 M15 4H20V9 M4 15V20H9 M20 15V20H15',
    download:'M12 3V15 M7 10L12 15 17 10 M4 15V20H20V15',
    close:'M6 6L18 18 M6 18L18 6',back:'M10 5L3 12 10 19 M3 12H21',
    sound:'M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15 M19 5Q25 12 19 19',
    muted:'M3 9H7L12 5V19L7 15H3Z M16 10L21 15 M16 15L21 10',
    reel:'M3 5H21V19H3ZM3 9H21M8 5L11 9M14 5L17 9',end:'M5 21V3L19 6 5 13'
  }
  function icon(el,k){
    el.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" fill="'+(['play','pause'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
    if(el.title)el.setAttribute('aria-label',el.title)
  }
  document.querySelectorAll('[data-icon]').forEach(el=>icon(el,el.dataset.icon))
  const pad=n=>String(n).padStart(2,'0')
  const fmt=t=>pad(Math.floor((t+.00001)/60))+':'+pad(Math.floor((t+.00001)%60))
  const fmtExact=t=>fmt(t)+'.'+pad(Math.floor((t+.00001)%1*100))
  const number=n=>Math.round(n*100)/100
  const ctx=$('film').getContext('2d',{alpha:false}),seek=$('seek'),dialog=$('output')
  const tabs=[...document.querySelectorAll('[data-mode]')]
  const build=scale=>makeFilm({base:'bunker/',scale,studio:true})
  const film=await build(2/3),mixer=window.bunkerMixer(film)
  const names=['Hố trú ẩn','Căn phòng đầu tiên','Radar dưới đất','Máy phát điện','Tháp canh đêm','Pháo nòng đôi','Tuyến lửa','Kho lạnh','Đường tiếp tế','Máy khoan khổng lồ','Cứu hộ tầng sâu','Ánh sáng cuối cùng']
  const bosses={wyrm:'Sâu khoan',exc:'Máy xúc',spider:'Nhện chúa',king:'Vua hầm ngầm'}
  const sample=[
    [0,'Vào vị trí'],[2.4,'Đưa pháo lên bệ'],[5.55,'Khóa bệ pháo'],[7.93,'Pháo điện khai hỏa'],
    [12.3,'Giữ cửa phía tây'],[17.3,'Máy nghiền xuất hiện'],[21.3,'Lá chắn trúng đòn'],
    [25.1,'Phóng tên lửa'],[27.18,'Đòn quyết định'],[28.52,'Giữ được căn cứ']
  ]
  const prefs=()=>({hud:$('hud').checked,speech:$('speech').checked})
  let custom=null,fpsStart=0,frames=0
  let mode,chapters,current,dur=0,at=0,playing=false,sound=true,busy=false,cancel=false
  let request,origin,time,token=0,live=false,version
  const url=new URL(location.href)
  function link(){
    if(location.protocol==='file:')return
    url.searchParams.delete('time');url.searchParams.delete('level')
    if(mode==='story')url.searchParams.delete('mode');else url.searchParams.set('mode',mode)
    if(at>0)url.searchParams.set('time',number(at))
    history.replaceState(null,'',url)
  }
  function parts(){
    const pilot=mode==='pilot',classic=mode==='classic'
    if(pilot)return sample.map(([start,title],i)=>({start,title,end:sample[i+1]?.[0]||30,no:pad(i+1),cuts:[[start,title]]}))
    const levels=film.LV.map((L,i)=>{
      const [t,,desc]=film.enhanced.timing(L.n)
      const points=[[0,'Bắt đầu'],[2.53,'Xây dựng'],[L.b+.2,'Giao chiến']]
      if(!classic)points.push([t,desc])
      if(L.boss)points.push([L.bi,bosses[L.boss]],[L.n===12?65.55:L.bo-1,L.n===12?'Phóng tên lửa':'Hạ boss'])
      else points.push([L.warnAt,'Báo động'])
      return {L,start:L.at,end:L.at+L.sec,title:names[i],no:pad(L.n),cuts:points.sort((a,b)=>a[0]-b[0]).map(([p,title])=>[L.at+p,title])}
    })
    return [{start:0,end:film.HT,no:'reel',title:'Mở đầu',cuts:[[0,classic?'Lá chắn':'Sập sàn'],[3.3,'Máy xúc'],[5.7,classic?'Nhện chúa':'Tời cứu hộ'],[8.1,'Tên lửa']]},...levels,
      {start:film.ending,end:film.DUR,title:'Tổng kết',no:'end',cuts:[[film.ending,'Toàn cảnh'],[film.ending+3.2,'Điểm danh'],[film.ending+10,'Kết phim']]}]
  }
  function choose(m,pos){
    pause();mode=m;current=null;custom=null;showRange();$('fxGroup').hidden=m!=='story';mixer.select(m)
    const pilot=m==='pilot'
    tabs.forEach(el=>{el.setAttribute('aria-pressed',el.dataset.mode===mode);if(el.dataset.mode===mode)version=el.textContent})
    dur=pilot?30:film.DUR;seek.max=dur;chapters=parts()
    $('summary').textContent=pilot?'10 MỐC':'12 CẤP'
    $('stripTitle').textContent=pilot?'Mẫu Level 15':'Danh sách cảnh'
    $('bosses').textContent=pilot?'1 boss':'4 boss';$('runtime').textContent=fmt(dur)
    $('steps').replaceChildren();$('ticks').replaceChildren();$('words').hidden=m==='classic'
    chapters.forEach((p,i)=>{
      const btn=document.createElement('button'),num=document.createElement('span'),text=document.createElement('span'),stamp=document.createElement('time')
      num.className='num';text.textContent=p.title
      if(paths[p.no])icon(num,p.no);else num.textContent=p.no
      const boss=p.L?.boss
      if(boss||pilot&&i===5){
        btn.className='boss'
        const tag=document.createElement('em');tag.textContent='BOSS · '+(boss?bosses[boss]:'Máy nghiền').toUpperCase()
        text.append(tag)
      }
      stamp.className='stamp';stamp.textContent=fmt(p.start)
      btn.append(num,text,stamp);btn.onclick=()=>go(p.start)
      p.btn=btn;$('steps').append(btn)
      if(i){let mark=document.createElement('b');mark.style.left=(100*p.start/dur)+'%';$('ticks').append(mark)}
    })
    go(pos)
  }
  function describe(p){
    current=p
    for(const c of chapters)c.btn.setAttribute('aria-current',p===c)
    const list=$('steps'),b=p.btn.getBoundingClientRect(),v=list.getBoundingClientRect()
    if(b.top<v.top||b.bottom>v.bottom)list.scrollTop+=b.top-v.top-(v.height-b.height)/2
    const L=p.L, pilot=mode==='pilot'
    $('now').textContent=(pilot?'Level 15 · ':L?'Cấp '+L.n+' · ':'')+p.title
    $('detail').textContent=L?L.add.map(([id,name])=>id.toUpperCase()+' · '+name).join('    /    ')+'    —    '+L.have.length+' quốc gia':
      pilot?'25 quốc gia · Pháo điện từ và máy nghiền · Mẫu độc lập':p.start===0?'25 quốc gia · 12 cấp phòng thủ · 4 trận boss':film.TOTAL.toLocaleString('vi-VN')+' zombie bị hạ · 25 quốc gia'
    $('flags').replaceChildren()
    if(L)for(const [id]of L.add){let im=new Image();im.alt=im.title=id.toUpperCase();im.src='bunker/fl/'+id+'.svg';$('flags').append(im)}
    $('cuts').replaceChildren()
    const points=pilot?sample.filter((_,i)=>[0,3,5,7,9].includes(i)):p.cuts
    points.forEach(([when,title],i)=>{
      const btn=document.createElement('button'),ts=document.createElement('time')
      ts.textContent=fmt(when);btn.append(ts,title);btn.onclick=()=>go(when)
      btn.dataset.at=i===0?0:when;$('cuts').append(btn)
    })
  }
  function paint(){
    film.render(at,mode,prefs());ctx.drawImage(film.cv,0,0)
    seek.value=at;seek.style.setProperty('--pos',(at/dur*100)+'%')
    $('clock').innerHTML=fmt(at)+' <span> / '+fmt(dur)+'</span>'
    $('clock').title=fmtExact(at)+' · '+Math.floor(at*60+.0001)
    const chapter=chapters.findLast(p=>at+.000001>=p.start)
    if(chapter!==current)describe(chapter)
    const items=[...$('cuts').children],active=items.findLast(b=>at+.0001>=Number(b.dataset.at))
    items.forEach(el=>el.classList.toggle('selected',el===active))
  }
  const speed=()=>Number($('speed').value)
  function sync(){
    const ticket=++token
    origin=at;time=performance.now();live=false;mixer.stop()
    if(playing&&sound){
      live=true
      mixer.play(at,speed()).catch(()=>{
        if(ticket!==token)return
        live=false;time=performance.now();origin=at
        $('notice').textContent='Không phát được tiếng. Anh kiểm tra trình duyệt hoặc bật lại âm thanh.'
      })
    }
  }
  function go(t){
    if(busy)return
    at=Math.max(0,Math.min(t,dur-1/60))
    if(playing)sync()
    paint();link()
  }
  function pause(){
    playing=false;cancelAnimationFrame(request);mixer.stop();token++
    $('play').title='Phát (Space)';icon($('play'),'play')
  }
  function tick(){
    if(!playing)return
    if($('debug').checked){
      const now=performance.now();frames++
      if(now-fpsStart>=500){$('timing').textContent=Math.round(1000*frames/(now-fpsStart))+' FPS · '+fmtExact(at)+' · f'+Math.round(at*60);frames=0;fpsStart=now}
    }
    const elapsed=live?mixer.tick():origin+(performance.now()-time)*speed()/1000
    at=Math.min(dur-1/60,Math.max(elapsed,origin))
    if(at>=dur-1/60||live&&mixer.ended){pause();at=dur-1/60;link()}else request=requestAnimationFrame(tick)
    paint()
  }
  function toggle(){
    if(busy)return
    if(playing){pause();link();return}
    if(at>=dur-.018)at=0
    fpsStart=performance.now();frames=0;playing=true;$('play').title='Dừng (Space)';icon($('play'),'pause')
    sync();request=requestAnimationFrame(tick)
  }
  function step(dir){pause();go((Math.round(at*60)+dir)/60)}
  function mute(){
    sound=!sound;$('sound').setAttribute('aria-pressed',sound)
    icon($('sound'),sound?'sound':'muted')
    if(playing)sync()
  }
  const wide=()=>{
    if(document.fullscreenElement)document.exitFullscreen()
    else if($('player').requestFullscreen)$('player').requestFullscreen().catch(()=>$('player').classList.toggle('wide'))
    else $('player').classList.toggle('wide')
  }
  $('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1)
  $('play').onclick=$('film').onclick=toggle;$('full').onclick=wide
  $('speed').onchange=()=>{if(playing)sync()};$('sound').onclick=mute
  seek.oninput=()=>go(+seek.value)
  for(const k of ['speech','hud'])$(k).onchange=paint
  tabs.forEach(el=>el.onclick=()=>{
    const next=el.dataset.mode
    if(next!==mode)choose(next,next==='pilot'||mode==='pilot'?0:at)
  })
  document.addEventListener('keydown',e=>{
    if(dialog.open||$('gallery').open||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('select,input:not([type=range])'))return
    const fn={Space:toggle,KeyM:mute,KeyS:()=>$('frame').click(),KeyI:()=>{$('tools').open=true;trim(0)},KeyO:()=>{$('tools').open=true;trim(1)},KeyF:wide,ArrowRight:()=>step(1),ArrowLeft:()=>step(-1),Escape:()=>$('player').classList.remove('wide')}[e.code]
    if(fn){e.preventDefault();fn()}
  })

  // A paused source clock owns the export interval. Playback speed never changes the exported duration.
  const scope=$('scope'),res=$('res'),progress=$('progress'),sampleCtx=$('sample').getContext('2d')
  let lookFrame,outHD,vertical
  const status=text=>{$('status').textContent=text}
  function cut(){
    const what=scope.value
    let a=0,b=dur
    if(what==='chapter'){a=current.start;b=current.end}
    if(what==='range'){a=$('start').valueAsNumber;b=$('end').valueAsNumber}
    if(what.startsWith('clip')){a=at;b=Math.min(dur,a+Number(what.slice(-2)))}
    if(what==='king'){a=film.LV.at(-1).at+16.8;b=a+60}
    const fps=Number($('fps').value)
    const valid=a>=0&&b<=dur+.00001&&b>a&&Math.round((b-a)*fps)>=1
    return {a,b,fps,valid,seconds:Math.round((b-a)*fps)/fps,short:res.value==='short'}
  }
  function preset(){
    const king=scope.value==='king'
    return {title:$('caption').value.trim()||'COUNTRY SURVIVAL',sub:'COUNTRY SURVIVAL · THE BUNKER',
      aspect:king?1.35:16/9,cam:[[0,king?740:640,360,1],[60,king?740:640,360,1]]}
  }
  function preview(t=1){
    const p=cut()
    if(!p.short||!p.valid)return
    vertical??=SurvivalShort.composer()
    const local=Math.min(p.seconds-1/p.fps,t)
    film.render(p.a+local,mode,prefs());vertical.draw(film.cv,local,p.seconds,preset())
    sampleCtx.drawImage(vertical.out,0,0,198,352)
  }
  function stopLook(){cancelAnimationFrame(lookFrame);lookFrame=null;$('look').textContent='Xem thử'}
  $('look').onclick=()=>{
    if(lookFrame){stopLook();return}
    const t0=performance.now(),p=cut()
    if(!p.valid)return
    $('look').textContent='Dừng xem'
    const play=()=>{
      const t=(performance.now()-t0)/1000
      if(t>=p.seconds){stopLook();return}
      preview(t);lookFrame=requestAnimationFrame(play)
    }
    play()
  }
  function refresh(){
    stopLook()
    const p=cut()
    $('range').hidden=scope.value!=='range';$('vertical').hidden=!p.short
    $('clipTime').textContent=p.valid?fmtExact(p.seconds):'Khoảng không hợp lệ'
    $('run').disabled=!p.valid
    status(p.valid?fmtExact(p.a)+' → '+fmtExact(p.b)+'  ·  '+Math.round(p.seconds*p.fps).toLocaleString('vi-VN')+' khung hình':'Chọn thời gian trong khoảng 0 đến '+number(dur)+' giây.')
    if(p.valid&&p.short)preview()
  }
  $('export').onclick=()=>{
    pause();link();$('edition').textContent=version
    scope.querySelector('[value="king"]').disabled=mode==='pilot'
    scope.querySelector('[value="chapter"]').textContent=current.title+' · '+fmtExact(current.end-current.start)
    scope.value=custom?'range':mode==='pilot'?'all':current.L?'chapter':'clip30'
    $('start').value=custom?custom[0]:number(at);$('end').value=custom?custom[1]:number(Math.min(at+30,dur))
    $('start').max=$('end').max=dur
    $('withSound').checked=sound
    $('caption').value=mode==='pilot'?'LEVEL 15 · RAILGUN':'25 COUNTRIES BUILD A BUNKER'
    res.value='1080';dialog.showModal();refresh()
  }
  scope.onchange=()=>{
    if(scope.value==='king'){
      res.value='short';$('caption').value='25 COUNTRIES VS THE BUNKER KING'
    }else if($('caption').value==='25 COUNTRIES VS THE BUNKER KING')$('caption').value='25 COUNTRIES BUILD A BUNKER'
    refresh()
  }
  res.onchange=()=>{
    if(scope.value==='king'&&res.value!=='short'){
      scope.value='range';$('start').value=number(film.LV.at(-1).at+16.8);$('end').value=number(film.LV.at(-1).at+76.8)
    }
    refresh()
  }
  for(const id of ['start','end','fps','caption'])$(id).oninput=refresh
  $('close').onclick=()=>dialog.close()
  dialog.oncancel=e=>{if(busy)e.preventDefault()}
  dialog.onclose=()=>{stopLook();paint()}
  $('cancel').onclick=()=>{cancel=true;status('Đang hủy xuất…')}
  $('run').onclick=async()=>{
    const {a,b,seconds,fps,valid,short}=cut()
    if(!valid||busy)return
    stopLook();busy=true;cancel=false
    const size=res.value,opts=prefs(),withSound=$('withSound').checked
    const name='Bunker-'+(mode==='pilot'?'LV15':mode==='story'?'EP03-v2':'EP03-original')+'-'+number(a)+'-'+number(b)+'s-'+(short?'Shorts':size+'p')+fps+'.mp4'
    const chk=()=>{if(cancel)throw Error('Đã hủy xuất.')}
    $('settings').disabled=$('close').disabled=$('run').disabled=true
    progress.value=0;progress.hidden=$('cancel').hidden=false
    let sink,closed=false
    try{
      if(!window.VideoEncoder)throw Error('Cần trình duyệt có WebCodecs và H.264. Anh dùng Chrome hoặc Edge trên máy tính.')
      if(seconds>120&&window.showSaveFilePicker){
        const handle=await showSaveFilePicker({suggestedName:name,types:[{description:'MP4',accept:{'video/mp4':['.mp4']}}]})
        chk();sink=await handle.createWritable()
      }
      status('Đang nạp hình và âm thanh…')
      const out=size==='720'?film:(outHD??=await build(1))
      chk()
      const track=withSound?await mixer.track(mode,a,seconds):null
      chk()
      const param=preset(),t0=performance.now()
      if(short)vertical??=SurvivalShort.composer()
      const result=await window.renderSurvival({
        cv:short?vertical.out:out.cv,FPS:fps,N:Math.round(seconds*fps),sink,chk,vol:100,track,
        draw(t){out.render(a+t,mode,opts);if(short)vertical.draw(out.cv,t,seconds,param)},
        prog(v,msg){
          progress.value=v
          const remaining=(performance.now()-t0)/1000*(.97-v)/Math.max(.001,v-.05)
          status(msg+' · '+Math.round(v*100)+'%'+(v>.075&&remaining>1?' · Còn khoảng '+fmt(remaining):''))
        }
      })
      chk()
      if(withSound&&result.warn)throw Error('Không mã hóa được tiếng. Dùng Chrome hoặc bỏ chọn âm thanh.')
      if(sink){await sink.close();closed=true}
      else {
        const el=document.createElement('a')
        el.href=URL.createObjectURL(result.blob);el.download=name;el.click()
        setTimeout(()=>URL.revokeObjectURL(el.href),60000)
      }
      status('Đã xuất '+name+' · '+((result.size??result.blob.size)/1048576).toFixed(1)+' MB')
    }catch(err){status(err.name==='AbortError'?'Đã hủy xuất.':err.message)}
    finally{
      if(sink&&!closed)try{await sink.abort()}catch{}
      busy=false;$('settings').disabled=$('close').disabled=$('run').disabled=false
      progress.hidden=$('cancel').hidden=true
      paint()
    }
  }
  // Versioned local projects. No imported string is executed or interpreted as HTML.
  const key='survival.bunker.v2'
  const saved=msg=>{$('saved').textContent=msg}
  function levels(){
    for(const id of ['bed','fx'])$(id+'Val').textContent=$(id).value+'%'
    mixer.levels(+$('bed').value/100,+$('fx').value/100)
  }
  $('bed').oninput=$('fx').oninput=levels
  function project(){
    return {schema:'bunker/studio/2',season:1,episode:3,mode,position:at,speed:speed(),...prefs(),sound,
      bed:+$('bed').value,fx:+$('fx').value,
      chapters:chapters.map(p=>({title:p.title,start:p.start,end:p.end})),
      range:custom}
  }
  function loadProject(data){
    let x=JSON.parse(data)
    if(!x||x.schema!=='bunker/studio/2'||x.season!==1||x.episode!==3||!tabs.some(t=>t.dataset.mode===x.mode))throw Error('Cần dự án Hầm ngầm v2, Mùa 1, Tập 3.')
    const limit=x.mode==='pilot'?30:film.DUR
    const inRange=(v,top)=>Number.isFinite(v)&&v>=0&&v<=top
    if(!inRange(x.position,limit)||!inRange(x.bed,100)||!inRange(x.fx,100)||![.5,1,1.5,2].includes(x.speed)
      ||['sound','hud','speech'].some(k=>typeof x[k]!=='boolean')
      ||x.range!==null&&(!Array.isArray(x.range)||x.range.length!==2||!x.range.every(t=>inRange(t,limit))||x.range[1]-x.range[0]<1/60-1e-7)){
      throw Error('Vị trí, khoảng xuất, tốc độ hoặc thiết lập không hợp lệ.')
    }
    pause()
    $('hud').checked=x.hud;$('speech').checked=x.speech;$('speed').value=x.speed===.5?'.5':String(x.speed)
    $('bed').value=x.bed;$('fx').value=x.fx;levels()
    if(sound!==x.sound)mute()
    choose(x.mode,x.position);custom=x.range;showRange()
    saved('Đã mở '+version+' tại '+fmtExact(at)+'.')
  }
  function download(blob,name){
    let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  }
  $('saveProject').onclick=()=>{
    try{localStorage.setItem(key,JSON.stringify(project()));saved('Đã lưu vị trí '+fmtExact(at)+' và thiết lập trên trình duyệt này.')}
    catch{saved('Trình duyệt không cho lưu. Anh có thể dùng Xuất JSON.')}
  }
  $('loadProject').onclick=()=>{
    try{const data=localStorage.getItem(key);if(data)loadProject(data);else saved('Máy này chưa lưu dự án.')}
    catch(e){saved(e.message)}
  }
  $('projectOut').onclick=()=>download(new Blob([JSON.stringify(project(),null,2)],{type:'application/json'}),'Bunker-EP03-'+mode+'.json')
  $('projectIn').onclick=()=>$('inputFile').click()
  $('inputFile').onchange=async()=>{
    const f=$('inputFile').files[0]
    if(!f)return
    try{
      if(f.size>65536)throw Error('Tệp vượt quá 64 KB.')
      const data=await f.text()
      if(!busy&&!dialog.open)loadProject(data)
    }catch(e){saved(e instanceof SyntaxError?'JSON sai cú pháp. Dự án đang mở vẫn giữ nguyên.':e.message)}
    finally{$('inputFile').value=''}
  }
  $('frame').onclick=async()=>{
    if(busy)return
    pause()
    const t=at,m=mode,o=prefs()
    try{
      $('frame').disabled=true
      const f=outHD??=await build(1)
      f.render(t,m,o)
      f.cv.toBlob(blob=>{
        if(blob)download(blob,'Bunker-'+m+'-'+Math.round(60*t)+'.png')
      })
    }catch(e){$('notice').textContent=e.message}
    finally{$('frame').disabled=false}
  }
  function showRange(){$('selection').textContent=custom?fmtExact(custom[0])+' → '+fmtExact(custom[1]):'Chưa chọn khoảng'}
  function trim(i){
    let next=custom?[...custom]:[0,dur]
    next[i]=Math.round(at*60)/60
    if(next[0]>=next[1]){next[1-i]=i?0:dur}
    if(next[1]-next[0]<.016)return
    custom=next;showRange()
  }
  $('in').onclick=()=>trim(0);$('out').onclick=()=>trim(1)
  $('clear').onclick=()=>{custom=null;showRange()}
  $('debug').onchange=()=>{$('timing').textContent=$('debug').checked?'Phát phim để đo FPS':''}
  // Public reference boards are lazy-loaded only when the original artwork is requested.
  const albums=[
    ['12-cap','12 cấp','levels'],['bien-co','Biến cố','events'],['boss','4 trận boss','boss'],
    ['do-hoa','Nhân vật và máy','crew'],['nen','Bối cảnh','sky']
  ]
  $('dismiss').onclick=()=>$('gallery').close()
  $('sheet').onclick=()=>$('sheet').classList.toggle('zoom')
  $('library').ontoggle=()=>{
    if(!$('library').open||$('albums').childElementCount)return
    for(const [key,title,kind] of albums){
      const btn=document.createElement('button'),im=new Image()
      im.src='thu-vien/ham-ngam-'+key+'.webp';im.alt=''
      btn.append(im,title)
      btn.onclick=()=>{
        pause();$('sheet').src=im.src;$('sheet').alt=$('albumTitle').textContent=title+' · Hình gốc'
        $('sheet').className='';$('links').replaceChildren('Xem bản mới')
        for(const L of film.LV){
          if(kind==='boss'&&!L.boss||kind==='sky'&&![1,4,5].includes(L.n))continue
          const jump=document.createElement('button')
          jump.textContent=kind==='boss'?bosses[L.boss]:kind==='sky'?({day:'Ban ngày',night:'Ban đêm',storm:'Mưa giông'})[L.sky]:'Cấp '+L.n
          jump.onclick=()=>{
            $('gallery').close()
            const t=kind==='boss'?L.bi+4:kind==='events'?film.enhanced.timing(L.n)[0]:kind==='crew'?2.64:kind==='sky'?12:0
            choose('story',L.at+t);$('player').scrollIntoView({block:'center'})
          }
          $('links').append(jump)
        }
        $('gallery').showModal();$('gallery').scrollTop=0
      }
      $('albums').append(btn)
    }
  }
  const m=url.searchParams.get('mode')
  const initial=film.LV.find(l=>l.n===Number(url.searchParams.get('level')))?.at
  choose(['classic','pilot'].includes(m)?m:'story',initial??(Number(url.searchParams.get('time'))||0))
  $('play').disabled=$('export').disabled=false;$('loading').hidden=true
})().catch(e=>{
  console.error(e)
  document.getElementById('loading').textContent='Không mở được phim. '+e.message
})
