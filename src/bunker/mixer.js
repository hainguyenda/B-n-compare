// One deterministic cue sheet for playback and WebCodecs.
window.bunkerMixer = film => {
  const rate=48000, source={story:'bunker/am-thanh.m4a?v=2', pilot:'bunker/railgun.mp3'}
  const base=mode=>source[mode==='pilot'?'pilot':'story']
  const map=[
    [[.28,'pop'],[.48,'tap'],[.62,'gel'],[.75,'lock']],
    [[.28,'pop'],[.325,'pop'],[.37,'pop'],[.56,'gel'],[.6,'gel']],
    [[.21,'spray'],[.34,'spray'],[.47,'spray'],[.6,'spray']],
    [[.22,'scan'],[.4,'tap'],[.48,'lock'],[.52,'tap'],[.6,'lock'],[.71,'tap']],
    [[.38,'spray'],[.46,'boom'],[.54,'pop'],[.88,'thud']],
    [[.35,'bell'],[.41,'thud'],[.59,'spray']],
    [[.22,'zap'],[.45,'tap'],[.68,'lock'],[.72,'motor'],[.84,'thud']],
    [[.06,'lock'],[.17,'scan'],[.36,'scan'],[.63,'tap']],
    [[.18,'thud'],[.24,'boom'],[.4,'lock'],[.53,'motor'],[.76,'zap'],[.79,'thud']],
    [[.18,'spray'],[.32,'spray'],[.46,'gel'],[.75,'tap'],[.79,'tap'],[.88,'lock']],
    [[.02,'motor'],[.12,'motor'],[.24,'lock'],[.29,'motor'],[.39,'motor'],[.49,'motor'],[.60,'motor'],[.74,'tap'],[.78,'motor'],[.94,'thud'],[.95,'lock']],
    [[.12,'tap'],[.17,'scan'],[.33,'scan'],[.48,'bell'],[.71,'gel'],[.86,'lock']]
  ]
  // Seconds, start/end frequency, noise component, peak.
  const voices={
    pop:[.24,460,75,.12,.29],gel:[.36,160,625,.19,.2],tap:[.31,2122,1570,.19,.17],
    lock:[.26,370,185,.55,.29],boom:[1.24,97,40,.79,.55],thud:[.57,127,38,.5,.45],
    scan:[1.52,180,670,.01,.097],motor:[1.33,102,145,.42,.15],spray:[1.23,320,122,.98,.22],
    bell:[2.37,259,246,.035,.28],zap:[.53,1310,175,.12,.19]
  }
  const effects={},cues=[],spans=[]
  function synth(kind){
    if(effects[kind])return effects[kind]
    let [length,f,end,noise,peak]=voices[kind],p=0,seed=13451,l=0
    const pcm=new Float32Array(Math.round(length*rate))
    for(let j=0;j<pcm.length;j++){
      const t=j/rate,q=t/length,motor=kind==='motor'
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      l+=(seed/2147483648-1-l)*(kind==='boom'?.052:.8)
      p+=Math.PI*2/rate*(f+(end-f)*(motor||kind==='scan'?q:1-(1-q)**6))
      const s=.62*Math.sin(p)+.23*Math.sin(p*2.013)+.15*Math.sin(p*(kind==='bell'?2.7:3))
      const env=Math.min(1,t*260)*(motor?(.67+.33*Math.cos(t*135))*Math.min(1,(1-q)*8):(1-q)**(kind==='spray'?1.45:3.1))
      pcm[j]=peak*env*((1-noise)*s+noise*l*(kind==='boom'?4:1.5))
    }
    return effects[kind]=pcm
  }
  function add(at,kind){
    const data=synth(kind)
    cues.push({at,kind,data,end:at+data.length/rate,off:Math.round(at*rate)})
  }
  function sequence(n,at,lo,hi) {
    const [t,d]=film.enhanced.timing(n)
    for(const [p,v]of map[n-1]){
      let u=t+d*p
      if(u>=lo&&u<hi)add(at+u,v)
    }
    if(t<hi&&t+d>lo)spans.push([at+Math.max(t,lo),at+Math.min(t+d,hi)])
  }
  for(const L of film.LV){
    sequence(L.n,L.at,0,L.sec)
    if(L.n>1){add(L.at+2.58,'motor');add(L.at+4.18,'lock')}
    if([3,5,7,8,9,11].includes(L.n))add(L.at+4.64,'motor')
    if(L.n===6)add(L.at+5.47,'thud')
  }
  let t=0
  for(const [n,u,d]of film.opening){sequence(n,t-u,u,u+d);t+=d}
  cues.sort((a,b)=>a.at-b.at)
  function volume(t){
    for(const [a,b]of spans)if(t>=a&&t<b)return 1-.68*Math.min(1,(t-a)*7,(b-t)*7)
    return 1
  }
  let ac,media,mode,cache,cacheKey,bed=1,fx=1,gain,last=0,nodes=[],buffers={}
  function stop(){
    if(media)media.pause()
    for(const node of nodes)try{node.stop()}catch{}
    nodes=[]
  }
  function select(m){
    stop()
    if(!media||base(m)!==base(mode)){
      if(media){media.removeAttribute('src');media.load()}
      media=new Audio(base(m))
      media.preload='metadata'
    }
    mode=m
  }
  function tick(){
    const at=media.currentTime
    media.volume=bed*(mode==='story'?volume(at):1)
    if(mode!=='story'||!ac||media.paused||media.seeking||media.readyState<2)return at
    const head=at+.18*media.playbackRate
    for(const c of cues)if(c.at>=last&&c.at<head&&at<c.end){
      const node=ac.createBufferSource()
      if(!buffers[c.kind]){
        let b=ac.createBuffer(1,c.data.length,rate)
        b.copyToChannel(c.data,0);buffers[c.kind]=b
      }
      node.buffer=buffers[c.kind];node.playbackRate.value=media.playbackRate
      node.connect(gain);nodes.push(node)
      node.onended=()=>{nodes=nodes.filter(n=>n!==node);node.disconnect()}
      node.start(ac.currentTime+Math.max(0,(c.at-at)/media.playbackRate),Math.max(0,at-c.at))
    }
    last=head
    return at
  }
  function play(at,speed){
    stop()
    if(!ac&&window.AudioContext){
      ac=new AudioContext();gain=ac.createGain();gain.gain.value=fx;gain.connect(ac.destination)
    }
    ac?.resume().catch(()=>{})
    last=at-2.5;media.currentTime=at;media.playbackRate=speed;media.preservesPitch=false
    media.volume=bed*(mode==='story'?volume(at):1)
    return media.play()
  }
  async function track(m,start,seconds){
    const key=base(m)
    if(cacheKey!==key){
      cache=null;cacheKey=null
      const ac=new OfflineAudioContext(2,1,rate),response=await fetch(key)
      if(!response.ok)throw Error('Không tải được nhạc nền.')
      cache=await ac.decodeAudioData(await response.arrayBuffer());cacheKey=key
    }
    const L=cache.getChannelData(0),R=cache.getChannelData(cache.numberOfChannels-1)
    const offset=Math.round(start*rate), length=Math.round(seconds*rate)
    const list=m==='story'?cues.filter(c=>c.end>start&&c.at<start+seconds):[]
    if(offset>=cache.length)throw Error('Đã vượt quá thời lượng âm thanh.')
    return {sampleRate:rate,length,read(o,n,d,vol){
      const a=offset+o
      for(let i=0;i<n;i+=64){
        const g=vol*bed*(m==='story'?volume((a+i)/rate):1)
        for(let j=i;j<Math.min(n,i+64);j++){d[j]=(L[a+j]||0)*g;d[n+j]=(R[a+j]||0)*g}
      }
      for(const c of list){
        let delta=a-c.off,end=Math.min(n,c.data.length-delta)
        for(let i=Math.max(0,-delta);i<end;i++){
          const v=c.data[i+delta]*vol*fx
          d[i]=Math.min(1,Math.max(-1,d[i]+v));d[n+i]=Math.min(1,Math.max(-1,d[n+i]+v))
        }
      }
    }}
  }
  function levels(a,b){
    bed=a;fx=b
    if(gain)gain.gain.value=fx
    if(media)media.volume=bed*(mode==='story'?volume(media.currentTime):1)
  }
  return {select,levels,play,stop,tick,track,get ended(){return media.ended}}
}
